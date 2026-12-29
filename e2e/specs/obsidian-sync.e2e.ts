/* global describe, it, before -- Mocha BDD globals injected by the WebdriverIO test runner */
import { browser } from '@wdio/globals';
import { obsidianPage } from 'wdio-obsidian-service';
import { assert } from '../helpers/assert';
import { appendToNote, createNote, readNote } from '../helpers/vault';
import { bulkModal } from '../pageobjects/bulkModal';
import { settingsTab } from '../pageobjects/settingsTab';
import { setSettings } from '../helpers/settings';
import { fmValue, getBody } from '../helpers/frontmatter';
import { awaitRename, setLinkConfig, startRename } from '../helpers/rename';
import { linkUpdateModal } from '../pageobjects/linkUpdateModal';
import {
  connectToServer,
  letUpload,
  modifiesOf,
  revisionsOf,
  signIn,
  uploadFromElsewhere,
} from '../helpers/syncServer';

// Issue #34: a note brought by Obsidian Sync stays as it came. Everything here
// rests on internals of the built-in Sync, so these scenarios are also the alarm
// for an Obsidian release that changes them.

const COMMAND_ID = 'frontmatter-date-manager:update-timestamps-current-file';
const PLUGIN_ID = 'frontmatter-date-manager';
const DEBOUNCE_MS = 2000;
const STALE = '2026-01-01T10:00:00';
const BOM = String.fromCharCode(0xfeff);

const withDate = (body: string, updated = STALE) =>
  `---\nupdated: ${updated}\n---\n${body}\n`;

/** `ms` the way the running plugin formats dates. */
function asDate(ms: number): Promise<string> {
  return browser.executeObsidian(
    ({ app }, id, at) =>
      String(
        (
          app as unknown as {
            plugins: {
              plugins: Record<string, { formatDate(date: Date): unknown }>;
            };
          }
        ).plugins.plugins[id]!.formatDate(new Date(at)),
      ),
    PLUGIN_ID,
    ms,
  );
}

/** A note both devices have: created here, uploaded, and settled. */
async function sharedNote(prefix: string, content: string): Promise<string> {
  const path = await createNote(prefix, content);
  await browser.waitUntil(
    async () => {
      await letUpload(path);
      return (await revisionsOf(path)).length > 0;
    },
    { timeout: 20_000, timeoutMsg: `${path} was never uploaded` },
  );
  return path;
}

async function waitForBody(path: string, text: string): Promise<void> {
  await browser.waitUntil(
    async () => getBody(await readNote(path)).includes(text),
    { timeout: 20_000, timeoutMsg: `"${text}" never arrived in ${path}` },
  );
}

describe('Notes that arrive through Obsidian Sync', function () {
  this.timeout(150_000);

  before(async () => {
    await signIn();
    await connectToServer('here', 50);
    await setSettings({
      enableAutoUpdate: true,
      enableCreateTime: true,
      enableModifiedTime: true,
      enableLastViewed: false,
      countUpdatesEnabled: true,
      headerCreated: 'created',
      headerUpdated: 'updated',
      headerUpdateCount: 'updated_count',
      dateFormat: "yyyy-MM-dd'T'HH:mm:ss",
      timezone: '',
      enableContentHashCheck: true,
      hashTrackingMode: 'body',
      minSecondsBetweenSaves: 0,
      delayForNewFiles: 0,
      countRenameAsEdit: false,
    });
  });

  it('OS1 sends nothing back, and dates the next local edit once', async () => {
    const path = await sharedNote('os1', withDate('text'));
    const before = (await revisionsOf(path)).length;

    const arrived = withDate('text from the phone');
    await uploadFromElsewhere(path, arrived, Date.now() - 3000);
    await waitForBody(path, 'from the phone');
    await browser.pause(3 * DEBOUNCE_MS);
    await letUpload(path);
    assert.equal(await readNote(path), arrived, 'the note was written into');
    assert.equal(
      (await revisionsOf(path)).length,
      before + 1,
      'this device sent a revision of its own',
    );

    // The recognition rests on this: the queue still holds the revision when
    // the vault reports the change.
    const seen = (await modifiesOf(path)).at(-1);
    assert.equal(seen?.queuedHash, (await revisionsOf(path)).at(-1)?.hash);

    await appendToNote(path, 'and mine\n');
    await browser.pause(3 * DEBOUNCE_MS);
    const mine = await readNote(path);
    assert.notEqual(fmValue(mine, 'updated'), STALE, 'local edit not dated');
    assert.equal(fmValue(mine, 'updated_count'), '1');
    assert.equal(getBody(mine), 'text from the phone\nand mine\n');
  });

  it('OS2 leaves an open editor and a note with a byte order mark alone', async () => {
    const open = await sharedNote('os2-open', withDate('text'));
    await obsidianPage.openFile(open);
    const bom = await sharedNote('os2-bom', BOM + withDate('text'));

    const arrivedOpen = withDate('text from the phone');
    const arrivedBom = BOM + withDate('text from the phone');
    await uploadFromElsewhere(open, arrivedOpen, Date.now() - 3000);
    await uploadFromElsewhere(bom, arrivedBom, Date.now() - 3000);
    await waitForBody(open, 'from the phone');
    await browser.pause(4 * DEBOUNCE_MS);
    await letUpload(open);
    await letUpload(bom);
    assert.equal(await readNote(open), arrivedOpen);
    // On the server, because reading a note through the vault hides the mark.
    const last = (await revisionsOf(bom)).at(-1);
    assert.equal(last?.device, 'elsewhere', 'the note was sent back');
    assert.equal(last?.text, arrivedBom);
  });

  it('OS3 the command refuses for a minute, then sets the time of the edit', async () => {
    const path = await sharedNote('os3', withDate('text'));
    await obsidianPage.openFile(path);
    const editedAt = Date.now() - 3000;
    await uploadFromElsewhere(path, withDate('text from the phone'), editedAt);
    await waitForBody(path, 'from the phone');
    await browser.pause(2 * DEBOUNCE_MS);

    await browser.executeObsidianCommand(COMMAND_ID);
    await browser.$('.notice*=just arrived').waitForExist({ timeout: 5000 });
    assert.equal(fmValue(await readNote(path), 'updated'), STALE);

    await browser.pause(61_000);
    // The note has been open all along, so the hint comes to it.
    await browser
      .$('.notice*=edited on another device')
      .waitForExist({ timeout: 15_000 });
    await browser.executeObsidianCommand(COMMAND_ID);
    const expected = await asDate(editedAt);
    await browser.waitUntil(
      async () => fmValue(await readNote(path), 'updated') === expected,
      { timeout: 10_000, timeoutMsg: 'the command did not set the date' },
    );
    assert.equal(fmValue(await readNote(path), 'updated_count'), undefined);
  });

  // The setting that counts a rename as an edit, on the device the note came to.
  it('OS5 renamed right after it came: nothing is written', async () => {
    await setSettings({ countRenameAsEdit: true });
    const path = await sharedNote('os5', withDate('text'));
    const arrived = withDate('text from the phone');
    await uploadFromElsewhere(path, arrived, Date.now() - 3000);
    await waitForBody(path, 'from the phone');
    await startRename(path, 'os5-new.md');
    await awaitRename();
    await browser.pause(4 * DEBOUNCE_MS);
    assert.equal(await readNote('os5-new.md'), arrived);
  });

  it('OS6 comes while the "Update links" prompt is open: nothing is written', async () => {
    await setSettings({ countRenameAsEdit: true });
    await setLinkConfig({ alwaysUpdateLinks: false });
    const path = await sharedNote('os6', withDate('text'));
    const linked = withDate(`text [[${path.replace(/\.md$/, '')}]]`);
    await uploadFromElsewhere(path, linked, Date.now() - 90_000);
    await waitForBody(path, '[[os6');

    await startRename(path, 'os6-new.md');
    await linkUpdateModal.waitForOpen();
    await browser.waitUntil(
      async () => {
        await letUpload('os6-new.md');
        return (await revisionsOf('os6-new.md')).length > 0;
      },
      { timeout: 20_000, timeoutMsg: 'the rename was never uploaded' },
    );
    const arrived = withDate('text from the phone');
    await uploadFromElsewhere('os6-new.md', arrived, Date.now() - 3000);
    await waitForBody('os6-new.md', 'from the phone');
    await linkUpdateModal.choose('Do not update');
    await awaitRename();
    await browser.pause(4 * DEBOUNCE_MS);
    await letUpload('os6-new.md');
    assert.equal(await readNote('os6-new.md'), arrived);
    assert.equal(
      (await revisionsOf('os6-new.md')).at(-1)?.device,
      'elsewhere',
      'the note was sent back',
    );
  });

  it('OS4 writes nothing into a note new on this device: opened, by command, in bulk', async () => {
    await setSettings({
      enableLastViewed: true,
      headerLastViewed: 'viewed',
    });
    const path = 'os4-new.md';
    const arrived = '---\ntag: a\n---\ntext from the phone\n';
    await uploadFromElsewhere(path, arrived, Date.now() - 3000);
    await browser.waitUntil(
      () =>
        browser.executeObsidian(
          ({ app }, p) => app.vault.getFileByPath(p) !== null,
          path,
        ),
      { timeout: 20_000, timeoutMsg: `${path} never arrived` },
    );
    await obsidianPage.openFile(path);
    await browser.executeObsidianCommand(COMMAND_ID);
    await browser.$('.notice*=just arrived').waitForExist({ timeout: 5000 });

    await settingsTab.open();
    await settingsTab.openModal('frontmatter-date-manager-open-populate');
    await bulkModal.clickPrimary(); // Scan & preview
    await bulkModal.waitForPreview();
    await bulkModal.clickPrimary(); // Run
    await bulkModal.waitForDone();
    const skipped = browser.$('.frontmatter-date-manager-bulk-skipped');
    await skipped.waitForExist({ timeout: 5000 });
    assert.match(await skipped.getText(), /os4-new/);
    assert.equal(await readNote(path), arrived);
    await bulkModal.close();
    await settingsTab.close();
  });
});
