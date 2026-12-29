import { browser } from '@wdio/globals';

// A stand-in Obsidian Sync server for the REAL built-in Sync engine: its queue,
// downloads, merges and upload hold all run unchanged; only the object it talks
// to the network through is replaced, so no socket is opened and no account is
// needed.
//
// The "server" is a directory. A revision is a numbered pair of files, so every
// client sees the same total order, and several Obsidian processes can share
// one server (e2e/pair).
//
// ASSUMPTION: revisions are accepted in the order they arrive and are not
// compared with the revision they were based on - the client does not send one.
// How the real server behaves is not known.

export interface Revision {
  uid: number;
  path: string;
  hash: string;
  mtime: number;
  device: string;
  text: string;
}

export interface SyncProbe {
  /** Every vault `modify`, with what Sync's queue held at that moment. */
  modifies: { path: string; queuedHash: string | null; mtime: number }[];
}

interface ServerHandle {
  accept(
    meta: { path: string; mtime: number; device: string },
    text: string,
  ): Promise<void>;
  revisions(): Revision[];
  skipUploadHold(path: string): Promise<void>;
  probe: SyncProbe;
  stop(): void;
}

declare global {
  interface Window {
    __fdmSyncServer?: ServerHandle;
  }
}

/** Sync refuses to run signed out; the reload makes it read the account. */
export async function signIn(): Promise<void> {
  await browser.execute(() => {
    // The account belongs to the app, not to a vault: App#saveLocalStorage,
    // which prefixes keys with the vault, would put it where nobody looks.
    window.localStorage.setItem(
      'obsidian-account',
      JSON.stringify({
        email: 'e2e@example.invalid',
        name: 'e2e',
        token: 'e2e',
        license: '',
        key: '',
      }),
    );
  });
  await browser.reloadObsidian();
}

/**
 * Connect this Obsidian to the stand-in server. `dir` null creates a private
 * one. `latency` is one way, in milliseconds.
 */
export async function connectToServer(
  device: string,
  latency: number,
  dir: string | null = null,
): Promise<void> {
  await browser.executeObsidian(
    async ({ app }, deviceName, oneWay, sharedDir) => {
      interface Entry {
        uid: number;
        path: string;
        hash: string;
        ctime: number;
        mtime: number;
        size: number;
        folder: boolean;
        deleted: boolean;
        device: string;
        at: number;
      }
      interface Engine {
        newServerFiles: { path: string; hash: string }[];
        localFiles: Record<string, { synctime: number } | undefined>;
        scanFiles?: () => void;
        requestSync(): Promise<void>;
        onPushedFile(
          entry: Entry & { user: number; wasJustPushed: boolean },
        ): void;
      }
      interface NodeFs {
        mkdtempSync(prefix: string): string;
        readdirSync(dir: string): string[];
        existsSync(path: string): boolean;
        readFileSync(path: string): Uint8Array<ArrayBuffer>;
        writeFileSync(
          path: string,
          data: string | Uint8Array,
          options?: { flag: string },
        ): void;
        renameSync(from: string, to: string): void;
      }
      const node = window as unknown as {
        require(name: 'fs'): NodeFs;
        require(name: 'os'): { tmpdir(): string };
      };
      const fs = node.require('fs');
      const root =
        sharedDir ??
        fs.mkdtempSync(`${node.require('os').tmpdir()}/fdm-sync-server-`);

      const core = (
        app as unknown as {
          internalPlugins: {
            getPluginById(id: string): {
              enabled: boolean;
              enable(user: boolean): Promise<void>;
              instance: Engine;
            };
          };
        }
      ).internalPlugins.getPluginById('sync');
      if (!core.enabled) await core.enable(false);
      const engine = core.instance;

      const accept = (meta: Omit<Entry, 'uid' | 'at'>, data: Uint8Array) => {
        // The exclusive create of the lock file orders concurrent clients.
        let uid =
          fs.readdirSync(root).filter((f) => f.endsWith('.lock')).length + 1;
        for (;;) {
          try {
            fs.writeFileSync(`${root}/${uid}.lock`, '', { flag: 'wx' });
            break;
          } catch {
            uid++;
          }
        }
        fs.writeFileSync(`${root}/${uid}.bin`, data);
        const entry: Entry = { ...meta, uid, at: Date.now() };
        fs.writeFileSync(`${root}/${uid}.tmp`, JSON.stringify(entry));
        fs.renameSync(`${root}/${uid}.tmp`, `${root}/${uid}.json`);
      };
      const readEntry = (uid: number): Entry | null =>
        fs.existsSync(`${root}/${uid}.json`)
          ? (JSON.parse(
              new TextDecoder().decode(fs.readFileSync(`${root}/${uid}.json`)),
            ) as Entry)
          : null;
      const content = (uid: number) =>
        new Uint8Array(fs.readFileSync(`${root}/${uid}.bin`));

      const server = {
        userId: 1,
        perFileMax: 5_000_000,
        lastNetworkRequestTs: 0,
        hasConnection: () => true,
        isConnected: () => true,
        isConnecting: () => false,
        disconnect: () => undefined,
        pull: async (uid: number) => {
          await sleep(2 * oneWay);
          return content(uid).buffer;
        },
        // On the wire: the request, the server's answer, then the data. A one-step
        // upload would hide most of the crossings this stand-in exists for.
        push: async (
          path: string,
          _previousPath: string,
          folder: boolean,
          deleted: boolean,
          ctime: number,
          mtime: number,
          hash: string,
          data: ArrayBuffer | null,
        ) => {
          await sleep(3 * oneWay);
          accept(
            {
              path,
              folder,
              deleted,
              ctime,
              mtime,
              hash,
              // The server knows the encrypted size, 28 bytes more.
              size: data ? data.byteLength + 28 : 0,
              device: deviceName,
            },
            new Uint8Array(data ?? new ArrayBuffer(0)),
          );
          await sleep(oneWay);
        },
      };
      Object.assign(engine, {
        vaultId: 'e2e',
        userId: 1,
        pause: false,
        initial: false,
        ready: true,
        error: false,
        deviceName,
        server,
        getServer: async () => server,
        saveData: async () => undefined,
      });
      engine.scanFiles?.();

      const probe: SyncProbe = { modifies: [] };
      app.vault.on('modify', (file) => {
        probe.modifies.push({
          path: file.path,
          queuedHash:
            engine.newServerFiles.find((e) => e.path === file.path)?.hash ??
            null,
          mtime: (file as unknown as { stat: { mtime: number } }).stat.mtime,
        });
      });

      let seen = 0;
      const poll = window.setInterval(() => {
        for (;;) {
          const entry = readEntry(seen + 1);
          if (!entry || Date.now() - entry.at < oneWay) return;
          seen++;
          engine.onPushedFile({
            ...entry,
            user: 1,
            wasJustPushed: entry.device === deviceName,
          });
        }
      }, 20);

      window.__fdmSyncServer = {
        probe,
        accept: async (meta, text) => {
          const data = new TextEncoder().encode(text);
          const digest = await crypto.subtle.digest('SHA-256', data);
          const hash = Array.from(new Uint8Array(digest), (byte) =>
            byte.toString(16).padStart(2, '0'),
          ).join('');
          accept(
            {
              ...meta,
              hash,
              ctime: meta.mtime,
              size: data.byteLength + 28,
              folder: false,
              deleted: false,
            },
            data,
          );
        },
        revisions: () => {
          const out: Revision[] = [];
          for (let uid = 1; ; uid++) {
            const entry = readEntry(uid);
            if (!entry) return out;
            if (entry.folder || entry.deleted) continue;
            const { path, hash, mtime, device } = entry;
            const text = new TextDecoder('utf-8', { ignoreBOM: true }).decode(
              content(uid),
            );
            out.push({ uid, path, hash, mtime, device, text });
          }
        },
        skipUploadHold: async (path) => {
          const local = engine.localFiles[path];
          if (local) local.synctime = 0;
          await engine.requestSync();
        },
        stop: () => {
          window.clearInterval(poll);
        },
      };
      await engine.requestSync();
    },
    device,
    latency,
    dir,
  );
}

/** Another device uploads a revision it made at `mtime`. */
export async function uploadFromElsewhere(
  path: string,
  text: string,
  mtime: number,
): Promise<void> {
  await browser.executeObsidian(
    (_obsidian, p, t, m) =>
      window.__fdmSyncServer!.accept(
        { path: p, mtime: m, device: 'elsewhere' },
        t,
      ),
    path,
    text,
    mtime,
  );
}

/** The revisions of a note the server has accepted, oldest first. */
export async function revisionsOf(path: string): Promise<Revision[]> {
  return browser.executeObsidian(
    (_obsidian, p) =>
      window.__fdmSyncServer!.revisions().filter((r) => r.path === p),
    path,
  );
}

/**
 * Let Sync upload whatever this device has changed in a note, without the
 * 10-30 s it normally holds a note back after the previous transfer.
 */
export async function letUpload(path: string): Promise<void> {
  // Twice: the first call can find Sync in the middle of a round.
  for (let i = 0; i < 2; i++) {
    await browser.executeObsidian(
      (_obsidian, p) => window.__fdmSyncServer!.skipUploadHold(p),
      path,
    );
    await browser.pause(500);
  }
}

export async function modifiesOf(path: string): Promise<SyncProbe['modifies']> {
  return browser.executeObsidian(
    (_obsidian, p) =>
      window.__fdmSyncServer!.probe.modifies.filter((m) => m.path === p),
    path,
  );
}
