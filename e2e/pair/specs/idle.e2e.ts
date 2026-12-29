/* global describe, it, before -- Mocha BDD globals injected by the WebdriverIO test runner */
import { browser } from '@wdio/globals';
import { assert } from '../../helpers/assert';
import { setSettings } from '../../helpers/settings';
import { connectToServer, revisionsOf, signIn } from '../../helpers/syncServer';
import { readNote } from '../../helpers/vault';
import {
  FINAL_PATHS,
  LATENCY_MS,
  missingWords,
  PATHS,
  raise,
  RENAMED,
  serverDir,
  SETTINGS,
  waitFor,
} from '../shared';

// The device nobody touches: it only receives, with automatic dates on. Before
// issue #34 was fixed it dated what it received and sent it back, over the text
// still being typed on the other one.

describe('The device nobody touches', () => {
  let dir: string;
  before(async () => {
    await signIn();
    dir = await serverDir();
    await connectToServer('idle', LATENCY_MS, dir);
    await setSettings(SETTINGS);
  });

  it('receives everything and sends nothing back', async () => {
    await browser.waitUntil(
      () =>
        browser.executeObsidian(
          ({ app }, all) => all.every((p) => app.vault.getFileByPath(p)),
          PATHS,
        ),
      { timeout: 60_000, interval: 250 },
    );
    await raise(dir, 'received');
    const typed = (await waitFor(dir, 'done')) as number[];

    assert.deepEqual(
      (await revisionsOf(RENAMED.from)).filter((r) => r.device === 'idle'),
      [],
      'the old name was sent back',
    );
    for (const [i, path] of FINAL_PATHS.entries()) {
      const revisions = await revisionsOf(path);
      assert.deepEqual(
        revisions.filter((r) => r.device === 'idle').map((r) => r.uid),
        [],
        `${path} was sent back`,
      );
      const text = await readNote(path);
      assert.equal(text, revisions.at(-1)!.text, `${path} is out of date`);
      assert.deepEqual(
        missingWords(text, typed[i]!),
        [],
        `${path} has lost words`,
      );
    }
  });
});
