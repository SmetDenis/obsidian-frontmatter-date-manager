import { vi } from 'vitest';
import { TFile, getFrontMatterInfo, parseYaml } from 'obsidian';
import { sha256 } from 'js-sha256';
import type { FrontmatterDateManagerSettings } from '../Settings';
import type FrontmatterDateManagerPlugin from '../main';
import { createPlugin } from './helpers';

// One note, one adapter, one Sync - close enough to the real ones for the order
// of events to matter:
// - the adapter runs reads and writes one at a time, in the order they were
//   issued, and emits `modify` from inside the write (so a read issued by the
//   listener runs after it);
// - Sync puts a revision into `newServerFiles`, writes it with the sender's
//   mtime, and removes the entry only after the write;
// - processFrontMatter reads, mutates and writes as one step of the adapter.
export const NOW = Date.UTC(2026, 0, 1, 10, 0, 0);
export const MINUTE = 60_000;

export interface SyncQueueEntry {
  path: string;
  hash: string;
  mtime: number;
  deleted?: boolean;
  folder?: boolean;
}

export function note(updated: string | number | null, body: string): string {
  return updated === null
    ? `---\ntag: a\n---\n${body}\n`
    : `---\nupdated: ${updated}\n---\n${body}\n`;
}

/** A moment in the default date format, in the harness's time zone (UTC). */
export function stamp(ms: number): string {
  return new Date(ms).toISOString().slice(0, 19);
}

export function syncHarness(
  settings: Partial<FrontmatterDateManagerSettings> = {},
  initial = note(stamp(NOW - 24 * 60 * MINUTE), 'text'),
) {
  const plugin = createPlugin({
    enableCreateTime: false,
    countUpdatesEnabled: true,
    minSecondsBetweenSaves: 30,
    timezone: 'UTC',
    ...settings,
  });
  const notices: string[] = [];
  plugin._noticeFactory = (message) => void notices.push(message);

  const file = new TFile();
  file.path = file.name = 'Note.md';
  file.extension = 'md';
  let bytes = new TextEncoder().encode(initial);
  file.stat = {
    ctime: NOW - 48 * 60 * MINUTE,
    mtime: NOW - 24 * 60 * MINUTE,
    size: bytes.length,
  };

  const sync = {
    vaultId: 'remote' as string | null,
    pause: false,
    // Not read by the plugin; here so that the stand-in matches the engine.
    syncingPath: null as string | null,
    newServerFiles: [] as SyncQueueEntry[],
  };
  const core = { enabled: true, instance: sync as unknown };

  const listeners: Record<string, ((...args: unknown[]) => void)[]> = {};
  const on = (name: string, fn: (...args: unknown[]) => void) => {
    (listeners[name] ??= []).push(fn);
    return {};
  };
  const emit = (name: string, ...args: unknown[]) => {
    for (const fn of listeners[name] ?? []) fn(...args);
  };

  let tail: Promise<unknown> = Promise.resolve();
  const queue = <T>(op: () => T | Promise<T>): Promise<T> => {
    const run = tail.then(op, op);
    tail = run.catch(() => undefined);
    return run;
  };
  const put = (
    next: Uint8Array<ArrayBuffer>,
    mtime: number,
    event: 'modify' | 'create' = 'modify',
  ) => {
    bytes = next;
    file.stat = { ...file.stat, mtime, size: next.length };
    emit(event, file);
  };
  // Vault.read drops a byte order mark, TextDecoder does the same by default.
  const text = () => new TextDecoder().decode(bytes);

  const readBinary = vi.fn((_file: TFile) => queue(() => bytes.slice().buffer));
  const processFrontMatter = vi.fn(
    (_file: TFile, change: (fm: Record<string, unknown>) => void) =>
      queue(() => {
        const content = text();
        const info = getFrontMatterInfo(content);
        const fm = (info.exists ? parseYaml(info.frontmatter) : {}) as Record<
          string,
          unknown
        >;
        change(fm);
        const block = Object.entries(fm)
          .map(([key, value]) => `${key}: ${String(value)}\n`)
          .join('');
        const body = info.exists ? content.slice(info.contentStart) : content;
        put(new TextEncoder().encode(`---\n${block}---\n${body}`), Date.now());
      }),
  );

  let active: TFile | null = null;
  Object.assign(plugin.app, {
    internalPlugins: { getPluginById: () => core },
    vault: {
      on,
      read: vi.fn(() => queue(text)),
      readBinary,
      adapter: { write: vi.fn(async () => undefined) },
      getAbstractFileByPath: (path: string) =>
        path === file.path ? file : null,
    },
    workspace: {
      on,
      getLeavesOfType: () => [],
      getActiveFile: () => active,
    },
    metadataCache: {
      // As fresh as the file, unless a test says otherwise.
      getFileCache: () => {
        const info = getFrontMatterInfo(text());
        return {
          frontmatter: info.exists ? parseYaml(info.frontmatter) : undefined,
        };
      },
    },
    fileManager: { processFrontMatter },
  });
  const internals = plugin as unknown as {
    setupFileOpenHandler(): void;
    processFileWithLock(
      file: TFile,
      origin?: 'auto' | 'manual',
    ): ReturnType<FrontmatterDateManagerPlugin['handleFileChange']>;
  };
  plugin.setupOnEditHandler();
  internals.setupFileOpenHandler();

  /** A save in the editor, or by any other local program. */
  const edit = (content: string) =>
    queue(() => put(new TextEncoder().encode(content), Date.now()));

  /** Sync announces a revision without applying it yet. */
  const announce = (
    content: string | Uint8Array<ArrayBuffer>,
    mtime: number,
  ) => {
    const data =
      typeof content === 'string' ? new TextEncoder().encode(content) : content;
    const entry = { path: file.path, hash: sha256(data), mtime };
    sync.newServerFiles.push(entry);
    return { entry, data };
  };

  /** Sync brings a revision made on another device at `mtime`. */
  const download = async (
    content: string | Uint8Array<ArrayBuffer>,
    mtime = Date.now() - 3000,
    event: 'modify' | 'create' = 'modify',
  ) => {
    const { entry, data } = announce(content, mtime);
    sync.syncingPath = file.path;
    await queue(() => put(data, mtime, event));
    sync.newServerFiles.splice(sync.newServerFiles.indexOf(entry), 1);
    sync.syncingPath = null;
  };

  return {
    plugin,
    file,
    sync,
    core,
    notices,
    readBinary,
    processFrontMatter,
    emit,
    queue,
    edit,
    announce,
    download,
    /** The same for a note this device did not have. */
    create: (content: string, mtime: number) =>
      download(content, mtime, 'create'),
    text,
    frontmatter: () =>
      parseYaml(getFrontMatterInfo(text()).frontmatter) as Record<
        string,
        unknown
      >,
    wait: (ms: number) => vi.advanceTimersByTimeAsync(ms),
    /** The "Update timestamps for current file" command. */
    command: () => internals.processFileWithLock(file, 'manual'),
    open: () => {
      active = file;
      emit('file-open', file);
    },
    setActive: (next: TFile | null) => {
      active = next;
    },
  };
}
