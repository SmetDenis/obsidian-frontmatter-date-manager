/* global describe, it, before -- Mocha BDD globals injected by the WebdriverIO test runner */
import { browser } from '@wdio/globals';
import { assert } from '../../helpers/assert';
import { setSettings } from '../../helpers/settings';
import { connectToServer, signIn } from '../../helpers/syncServer';
import { readNote } from '../../helpers/vault';
import {
  FINAL_PATHS,
  LATENCY_MS,
  missingWords,
  NOTES,
  PATHS,
  raise,
  RENAMED,
  serverDir,
  SETTLE_MS,
  TYPING_MS,
  TYPING_SETTINGS,
  waitFor,
} from '../shared';

// The device somebody types on. See idle.e2e.ts for the other one.

/** Types ` w1w w2w ...` into every note at once; returns the words per note. */
async function typeIntoAll(): Promise<number[]> {
  // Detached from the call: a WebDriver command must not run for minutes.
  await browser.executeObsidian(
    ({ app }, notes, withoutBreaks, duration, renamed) => {
      const state = window as unknown as { __fdmTyped?: number[] | null };
      state.__fdmTyped = null;
      const typeNote = async (path: string, index: number) => {
        const leaf = app.workspace.getLeaf('split');
        await leaf.openFile(app.vault.getFileByPath(path)!);
        const { editor } = leaf.view as unknown as {
          editor: {
            lastLine(): number;
            getLine(line: number): string;
            replaceRange(text: string, at: { line: number; ch: number }): void;
          };
        };
        // Bursts of 4-9 s with pauses of 8-26 s, the same in every run.
        let seed = 11_000 + index;
        const random = () => {
          seed = (seed * 48_271) % 2_147_483_647;
          return seed / 2_147_483_647;
        };
        const end = Date.now() + duration;
        let words = 0;
        while (Date.now() < end) {
          const stop = withoutBreaks[index]
            ? end
            : Date.now() + 4000 + random() * 5000;
          while (Date.now() < stop) {
            const line = editor.lastLine();
            const ch = editor.getLine(line).length;
            editor.replaceRange(` w${++words}w`, { line, ch });
            await sleep(450);
          }
          if (!withoutBreaks[index]) await sleep(8000 + random() * 18_000);
        }
        return words;
      };
      window.setTimeout(() => {
        void app.fileManager.renameFile(
          app.vault.getFileByPath(renamed.from)!,
          renamed.to,
        );
      }, duration / 3);
      void Promise.all(notes.map(typeNote)).then((words) => {
        state.__fdmTyped = words;
      });
    },
    PATHS,
    NOTES.map((note) => note.steady),
    TYPING_MS,
    RENAMED,
  );
  const typed = () =>
    browser.executeObsidian(
      () =>
        (window as unknown as { __fdmTyped?: number[] | null }).__fdmTyped ??
        null,
    );
  await browser.waitUntil(async () => (await typed()) !== null, {
    timeout: TYPING_MS + 60_000,
    interval: 500,
  });
  return (await typed())!;
}

describe('The device somebody types on', () => {
  let dir: string;
  before(async () => {
    await signIn();
    dir = await serverDir();
    await connectToServer('typing', LATENCY_MS, dir);
    await setSettings(TYPING_SETTINGS);
  });

  it('keeps every typed word', async () => {
    await browser.executeObsidian(async ({ app }, all) => {
      for (const path of all) {
        await app.vault.create(
          path,
          '---\nupdated: 2026-01-01T10:00:00\n---\nstart\n',
        );
      }
    }, PATHS);
    await waitFor(dir, 'received');

    const typed = await typeIntoAll();
    await browser.pause(SETTLE_MS);
    const lost: Record<string, number[]> = {};
    for (const [i, path] of FINAL_PATHS.entries()) {
      const missing = missingWords(await readNote(path), typed[i]!);
      if (missing.length > 0) lost[path] = missing;
    }
    await raise(dir, 'done', typed);
    assert.ok(
      typed.every((words) => words > 20),
      `hardly anything was typed: ${JSON.stringify(typed)}`,
    );
    assert.deepEqual(lost, {});
  });
});
