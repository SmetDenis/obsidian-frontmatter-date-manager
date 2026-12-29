import { browser } from '@wdio/globals';

// What the two Obsidians agree on. They talk through files in the server's
// directory, which `wdio.conf.mts` puts into the environment.

/**
 * The typing device leaves these notes alone (a filter rule), as if it had no
 * plugin - the usual setup behind issue #34, since Obsidian Sync does not carry
 * community plugins over by default. The rest it dates itself.
 */
const UNDATED = 'undated';
const DATED = 'dated';

export interface PairNote {
  path: string;
  /** Typed without a break; the others in bursts. */
  steady: boolean;
}

export const NOTES: PairNote[] = [UNDATED, DATED].flatMap((folder) =>
  [true, false, true, false].map((steady, i) => ({
    path: `${folder}-${i}.md`,
    steady,
  })),
);
export const PATHS = NOTES.map((note) => note.path);

/** Renamed on the typing device in the middle of the typing, which counts as an
 *  edit there (issue #26). */
export const RENAMED = { from: `${DATED}-2.md`, to: `${DATED}-renamed.md` };
export const FINAL_PATHS = PATHS.map((path) =>
  path === RENAMED.from ? RENAMED.to : path,
);

/** How long the typing lasts, and how long the last transfers may take. */
export const TYPING_MS = 90_000;
export const SETTLE_MS = 45_000;
/** One way, in milliseconds. */
export const LATENCY_MS = 150;

export const SETTINGS = {
  enableAutoUpdate: true,
  enableCreateTime: false,
  enableModifiedTime: true,
  headerUpdated: 'updated',
  enableContentHashCheck: true,
  hashTrackingMode: 'body',
  minSecondsBetweenSaves: 30,
  delayForNewFiles: 0,
  countRenameAsEdit: true,
};
export const TYPING_SETTINGS = { ...SETTINGS, filterRules: `${UNDATED}-*.md` };

export function serverDir(): Promise<string> {
  return browser.executeObsidian(() => {
    const node = window as unknown as {
      process: { env: Record<string, string | undefined> };
    };
    const dir = node.process.env.FDM_PAIR_DIR;
    if (!dir) throw new Error('run this through `make test-e2e-pair`');
    return dir;
  });
}

interface NodeFs {
  existsSync(path: string): boolean;
  readFileSync(path: string, encoding: 'utf8'): string;
  writeFileSync(path: string, data: string): void;
  renameSync(from: string, to: string): void;
}

/** Tells the other Obsidian that this one got to `flag`, with a message. */
export async function raise(
  dir: string,
  flag: string,
  message: unknown = null,
): Promise<void> {
  await browser.executeObsidian(
    (_obsidian, path, data) => {
      const fs = (window as unknown as { require(name: 'fs'): NodeFs }).require(
        'fs',
      );
      // Renamed into place, so that nobody reads half a message.
      fs.writeFileSync(`${path}.tmp`, data);
      fs.renameSync(`${path}.tmp`, path);
    },
    `${dir}/${flag}.flag`,
    JSON.stringify(message),
  );
}

/** Waits for the other Obsidian to raise `flag`; returns its message. */
export async function waitFor(dir: string, flag: string): Promise<unknown> {
  let message: string | null = null;
  await browser.waitUntil(
    async () => {
      message = await browser.executeObsidian((_obsidian, path) => {
        const fs = (
          window as unknown as { require(name: 'fs'): NodeFs }
        ).require('fs');
        return fs.existsSync(path) ? fs.readFileSync(path, 'utf8') : null;
      }, `${dir}/${flag}.flag`);
      return message !== null;
    },
    {
      timeout: TYPING_MS + SETTLE_MS + 60_000,
      interval: 250,
      timeoutMsg: `the other Obsidian never got to "${flag}"`,
    },
  );
  return JSON.parse(message!);
}

/** Which of the words w1..wN a note has lost. */
export function missingWords(text: string, typed: number): number[] {
  const present = new Set(
    [...text.matchAll(/ w(\d+)w/g)].map((match) => Number(match[1])),
  );
  return Array.from({ length: typed }, (_, i) => i + 1).filter(
    (n) => !present.has(n),
  );
}
