/* global describe, it, beforeEach -- Mocha BDD globals injected by the WebdriverIO test runner */
import { browser } from '@wdio/globals';
import { assert } from '../helpers/assert';
import {
  appendToNote,
  createNote,
  readNote,
  waitForKey,
} from '../helpers/vault';
import { setSettings } from '../helpers/settings';
import {
  awaitRename,
  setFrontmatterValue,
  setLinkConfig,
  startRename,
  updatedOf,
  waitForCleanCache,
} from '../helpers/rename';
import { fmValue } from '../helpers/frontmatter';
import { renameUi } from '../pageobjects/renameUi';
import {
  holdBufferDirty,
  openAndFocus,
  releaseBufferDirty,
} from '../helpers/editorProbe';
import { linkUpdateModal } from '../pageobjects/linkUpdateModal';
import {
  appendToExternalNote,
  createExternalNote,
  openExternalNote,
  readExternalNote,
} from '../helpers/externalFile';

const SETTLE_MS = 4500;
const OLD = '2020-06-01T10:00:00';

/** A note the plugin already knows, with an old date and links to nothing. */
async function knownNote(prefix: string, body = 'text'): Promise<string> {
  const path = await createNote(
    prefix,
    `---\ncreated: 2019-01-01T00:00:00\n---\n${body}\n`,
  );
  await appendToNote(path, 'seed\n');
  await waitForKey(path, 'updated');
  await browser.pause(800);
  await setFrontmatterValue(path, 'updated', OLD);
  await browser.pause(SETTLE_MS);
  assert.equal(await updatedOf(path), OLD);
  return path;
}

async function waitForDate(path: string): Promise<void> {
  await browser.waitUntil(async () => (await updatedOf(path)) !== OLD, {
    timeout: 15_000,
    interval: 250,
    timeoutMsg: `${path} never got the date of its rename`,
  });
}

describe('the date of a rename', function () {
  beforeEach(async function () {
    await setSettings({
      enableAutoUpdate: true,
      enableCreateTime: true,
      enableModifiedTime: true,
      headerCreated: 'created',
      headerUpdated: 'updated',
      dateFormat: "yyyy-MM-dd'T'HH:mm:ss",
      timezone: '',
      enableContentHashCheck: true,
      hashTrackingMode: 'body',
      minSecondsBetweenSaves: 0,
      delayForNewFiles: 0,
      filterRules: '',
      countUpdatesEnabled: true,
      headerUpdateCount: 'updated_count',
      enableLastViewed: false,
      countRenameAsEdit: true,
    });
    await setLinkConfig({ alwaysUpdateLinks: false, useMarkdownLinks: false });
  });

  // Why the plugin waits: Obsidian puts the new links at the offsets it
  // remembered before the rename and compares nothing.
  for (const write of [true, false]) {
    it(`P${write ? 1 : 2}: a note that links to itself, ${write ? 'written into' : 'left alone'} while the prompt is open`, async function () {
      await setSettings({ enableAutoUpdate: false });
      const prefix = write ? 'p1-self' : 'p2-self';
      const path = await createNote(prefix, '');
      const base = path.replace(/\.md$/, '');
      await browser.executeObsidian(
        async ({ app }, p, c) => {
          await app.vault.modify(app.vault.getFileByPath(p)!, c);
        },
        path,
        `---\ntag: a\n---\nx [[${base}]] y\nTAIL\n`,
      );
      await waitForCleanCache();

      await startRename(path, `${prefix}-new.md`);
      await linkUpdateModal.waitForOpen();
      if (write) {
        await setFrontmatterValue(`${prefix}-new.md`, 'extra', '1234567890');
      }
      await linkUpdateModal.choose('Just once');
      await awaitRename();
      await browser.pause(500);

      const text = await readNote(`${prefix}-new.md`);
      const intact = `x [[${prefix}-new]] y\nTAIL\n`;
      assert.equal(text.endsWith(intact), !write, text);
    });
  }

  // What the plugin builds on: inside the event the queue's promise is there,
  // and the rename has not moved the file's time.
  it('P3: the rename event offers the promise and keeps the time', async function () {
    const path = await createNote('p3-canary', 'text\n');
    await waitForCleanCache();
    const seen = await browser.executeObsidian(async ({ app }, p) => {
      const file = app.vault.getFileByPath(p)!;
      const before = file.stat.mtime;
      let promise = false;
      let after = 0;
      const ref = app.vault.on('rename', () => {
        const { updateQueue } = app.fileManager as unknown as {
          updateQueue?: { promise?: unknown };
        };
        promise = updateQueue?.promise instanceof Promise;
        after = file.stat.mtime;
      });
      await app.fileManager.renameFile(file, 'p3-canary-new.md');
      app.vault.offref(ref);
      return { promise, same: before === after };
    }, path);
    assert.deepEqual(seen, { promise: true, same: true });
  });

  it('S1: renamed in the file explorer, only that note is dated', async function () {
    const path = await knownNote('s1');
    const other = await knownNote('s1-other');
    const before = Number(fmValue(await readNote(path), 'updated_count'));

    await renameUi.inFileExplorer(path, 's1 new name');
    await waitForDate('s1 new name.md');
    await browser.pause(SETTLE_MS);

    const text = await readNote('s1 new name.md');
    assert.equal(fmValue(text, 'updated_count'), String(before + 1));
    assert.ok(text.endsWith('---\ntext\nseed\n'), text);
    assert.equal(await updatedOf(other), OLD);
  });

  it('S2: renamed in the inline title while the text is not saved yet', async function () {
    const path = await knownNote('s2');
    const other = await knownNote('s2-other');
    await openAndFocus(path);
    await holdBufferDirty(path);
    await renameUi.inInlineTitle('s2 new name');
    await browser.pause(SETTLE_MS);
    assert.equal(await updatedOf('s2 new name.md'), OLD, 'written too early');
    await releaseBufferDirty();
    await waitForDate('s2 new name.md');
    await browser.pause(SETTLE_MS);
    assert.equal(await updatedOf(other), OLD);
  });

  it('S3: a move alone is no edit, a bare Vault.rename is', async function () {
    const path = await knownNote('s3');
    await browser.executeObsidian(async ({ app }, p) => {
      await app.vault.createFolder('s3-dir');
      await app.fileManager.renameFile(
        app.vault.getFileByPath(p)!,
        `s3-dir/${p}`,
      );
    }, path);
    await browser.pause(SETTLE_MS);
    assert.equal(await updatedOf(`s3-dir/${path}`), OLD);

    // With a link: were this rename taken for a broken Obsidian, a note with
    // links would go without the date.
    await appendToNote(`s3-dir/${path}`, '[[somewhere]]\n');
    await waitForDate(`s3-dir/${path}`);
    await browser.pause(800);
    await setFrontmatterValue(`s3-dir/${path}`, 'updated', OLD);
    await browser.pause(SETTLE_MS);
    await browser.executeObsidian(async ({ app }, p) => {
      await app.vault.rename(app.vault.getFileByPath(p)!, 's3-script.md');
    }, `s3-dir/${path}`);
    await waitForDate('s3-script.md');
  });

  it('S4: a note that links to itself waits for the answer, then gets one date', async function () {
    // The counter comes on last: its first number shifts every link after it.
    await setSettings({ countUpdatesEnabled: false });
    const path = await knownNote('s4');
    const base = path.replace(/\.md$/, '');
    await appendToNote(path, `x [[${base}]] y\nTAIL\n`);
    await waitForDate(path);
    await browser.pause(800);
    await setFrontmatterValue(path, 'updated', OLD);
    await browser.pause(SETTLE_MS);
    await setSettings({ countUpdatesEnabled: true });
    await waitForCleanCache();
    const before = await readNote(path);

    await startRename(path, 's4-new.md');
    await linkUpdateModal.waitForOpen();
    await browser.pause(2 * SETTLE_MS);
    assert.equal(
      await readNote('s4-new.md'),
      before,
      'written into before the answer',
    );
    await linkUpdateModal.choose('Just once');
    await awaitRename();
    await waitForDate('s4-new.md');
    await browser.pause(SETTLE_MS);
    const text = await readNote('s4-new.md');
    assert.ok(text.endsWith('\nx [[s4-new]] y\nTAIL\n'), text);
    assert.equal(fmValue(text, 'updated_count'), '1');
  });

  it('S5: with the setting off nothing is written', async function () {
    const path = await knownNote('s5');
    await setSettings({ countRenameAsEdit: false });
    const before = await readNote(path);
    await renameUi.inFileExplorer(path, 's5 new name');
    await browser.pause(SETTLE_MS);
    assert.equal(await readNote('s5 new name.md'), before);
  });

  it('S6: next to the option that keeps the date of linking notes', async function () {
    await setSettings({ experimentalSkipRenameLinkUpdates: true });
    const target = await knownNote('s6-target');
    const source = await knownNote(
      's6-source',
      `see [[${target.replace(/\.md$/, '')}]] here`,
    );
    await waitForCleanCache();
    await startRename(target, 's6-new.md');
    await linkUpdateModal.choose('Just once');
    await awaitRename();
    await waitForDate('s6-new.md');
    await browser.pause(SETTLE_MS);
    assert.match(await readNote(source), /\[\[s6-new]] here/);
    assert.equal(await updatedOf(source), OLD);
    await setSettings({ experimentalSkipRenameLinkUpdates: false });
  });

  // Obsidian 1.14+ opens such a file from the desktop. It is not the vault's.
  it('F1: a file outside the vault is dated by the command only', async function () {
    await setSettings({ enableLastViewed: true, headerLastViewed: 'viewed' });
    const path = await createExternalNote('outside.md', 'text\n');
    const opened = await openExternalNote(path);
    assert.ok(opened.startsWith('file:'), opened);
    await appendToExternalNote(path, 'more\n');
    await browser.pause(SETTLE_MS);
    assert.equal(await readExternalNote(path), 'text\nmore\n');

    await browser.executeObsidianCommand(
      'frontmatter-date-manager:update-timestamps-current-file',
    );
    await browser.waitUntil(
      async () => /^updated: /m.test(await readExternalNote(path)),
      { timeout: 5000, timeoutMsg: 'the command wrote nothing' },
    );
    await setSettings({ enableLastViewed: false });
  });
});
