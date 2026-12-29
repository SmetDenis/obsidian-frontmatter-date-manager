import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { TFile } from 'obsidian';
import { sha256 } from 'js-sha256';
import { MODIFY_DEBOUNCE_MS, SYNC_SETTLE_MS } from '../constants';
import { applyFrontmatterWrite, BulkSkipped } from '../bulk/write';
import { strings } from '../i18n';
import { MINUTE, NOW, note, stamp, syncHarness } from './syncHarness';

const OLD = stamp(NOW - 24 * 60 * MINUTE);
// The edit on the other device, three seconds before the note arrives here.
const EDITED = NOW - 3000;
const HOUR = 60 * MINUTE;

const BOM = new Uint8Array([0xef, 0xbb, 0xbf]);
function withBom(content: string): Uint8Array<ArrayBuffer> {
  const body = new TextEncoder().encode(content);
  const out = new Uint8Array(BOM.length + body.length);
  out.set(BOM);
  out.set(body, BOM.length);
  return out;
}

async function known(h: ReturnType<typeof syncHarness>) {
  await h.plugin.populateCacheForFile(h.file);
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
});
afterEach(() => {
  vi.useRealTimers();
});

describe('a revision downloaded by Obsidian Sync is left as it came', () => {
  it('writes nothing, whatever dates are missing or stale', async () => {
    const h = syncHarness({ enableCreateTime: true });
    await known(h);
    const arrived = note(OLD, 'text from the phone');
    await h.download(arrived);
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    expect(h.text()).toBe(arrived);
  });

  it('dates the next local edit once', async () => {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'text from the phone'));
    await h.wait(MINUTE);
    await h.edit(note(OLD, 'text from the phone, and mine'));
    const editedAt = Date.now();
    await h.wait(MINUTE);
    expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
    expect(h.frontmatter()).toEqual({
      updated: stamp(editedAt),
      updated_count: 1,
    });
  });

  it('recognizes a note with a byte order mark, and invites no write into it', async () => {
    const h = syncHarness();
    await known(h);
    await h.download(withBom(note(OLD, 'text from the phone')));
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    h.open();
    expect(h.notices).toEqual([]);
    // A write would put a second properties block above the first.
    expect(await h.command()).toEqual({
      status: 'ignored',
      reason: 'unchanged',
    });
  });

  it('recognizes the revision being applied while a newer one is waiting', async () => {
    const h = syncHarness();
    await known(h);
    h.announce(note(OLD, 'second'), EDITED);
    // Pushed while the second one is being fetched.
    h.announce(note(OLD, 'third'), NOW);
    await h.edit(note(OLD, 'second'));
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('is recognized when only properties are tracked and the body is new', async () => {
    const h = syncHarness({ hashTrackingMode: 'frontmatter' });
    await known(h);
    await h.edit(`---\nupdated: ${stamp(NOW)}\ntag: mine\n---\ntext\n`);
    await h.wait(MODIFY_DEBOUNCE_MS);
    await h.download(`---\nupdated: ${stamp(NOW)}\ntag: mine\n---\nnew text\n`);
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('leaves a merge to the usual change detection', async () => {
    const h = syncHarness();
    await known(h);
    h.announce(note(OLD, 'theirs'), EDITED);
    await h.edit(note(OLD, 'theirs and mine'));
    h.sync.newServerFiles.length = 0;
    await h.wait(MINUTE);
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  it('does not touch the plugin state of notes synced by other means', async () => {
    const h = syncHarness();
    h.core.enabled = false;
    await known(h);
    await h.download(note(OLD, 'text from the phone'));
    await h.wait(MINUTE);
    expect(h.readBinary).not.toHaveBeenCalled();
    expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
  });
});

describe("the plugin's own writes next to a download", () => {
  it('recognizes its own last-viewed write with change detection off', async () => {
    const h = syncHarness({
      enableContentHashCheck: false,
      enableLastViewed: true,
    });
    await h.download(note(OLD, 'text from the phone'));
    await h.wait(SYNC_SETTLE_MS);
    h.open();
    await h.wait(HOUR);
    expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
    expect(h.frontmatter()).toEqual({
      updated: OLD,
      viewed: stamp(NOW + SYNC_SETTLE_MS),
    });
  });

  it('does not answer for the command: a date is still owed after a bulk write', async () => {
    const h = syncHarness({ enableLastViewed: true });
    await known(h);
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(SYNC_SETTLE_MS);
    // A bulk tool leaves the token of its own write behind: no pass runs.
    h.plugin.bulkRunning = true;
    await h.edit(`---\nupdated: ${OLD}\ntag: b\n---\ntext from the phone\n`);
    h.plugin.lastPluginWriteMtime.set(h.file.path, h.file.stat.mtime);
    h.plugin.bulkRunning = false;
    expect(await h.command()).toMatchObject({ status: 'ok', wrote: true });
    expect(h.frontmatter().updated).toBe(stamp(EDITED));
  });

  it('are still recognized when the command comes between the write and its pass', async () => {
    const h = syncHarness({
      enableContentHashCheck: false,
      enableLastViewed: true,
    });
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(SYNC_SETTLE_MS);
    h.open();
    await h.wait(100);
    expect(await h.command()).toMatchObject({ wrote: true });
    await h.wait(HOUR);
    // Neither write was taken for an edit made here.
    expect(h.frontmatter()).toEqual({
      updated: stamp(EDITED),
      viewed: stamp(NOW + SYNC_SETTLE_MS),
    });
  });

  it('reschedules a pass a download has overtaken, even during a bulk run', async () => {
    const h = syncHarness();
    await known(h);
    await h.edit(note(OLD, 'mine'));
    // The download lands while the pass is already waiting for the adapter.
    h.processFrontMatter.mockImplementationOnce(async (_file, change) => {
      h.plugin.bulkRunning = true;
      // Not the announced bytes: Sync merged both texts.
      h.announce(note(OLD, 'theirs'), EDITED);
      await h.edit(note(OLD, 'mine and theirs'));
      h.sync.newServerFiles.length = 0;
      change({ updated: OLD });
    });
    await h.wait(MODIFY_DEBOUNCE_MS);
    expect(h.text()).toBe(note(OLD, 'mine and theirs'));
    h.plugin.bulkRunning = false;
    await h.wait(MINUTE);
    expect(h.frontmatter()).toMatchObject({ updated_count: 1 });
    expect(h.frontmatter().updated).not.toBe(OLD);
  });

  it('does not take a downloaded text it has just read for a local edit', async () => {
    const h = syncHarness();
    await known(h);
    await h.edit(note(stamp(NOW - 20_000), 'mine'));
    // Sync's write is ahead of the pass's own read in the adapter's queue.
    let sent: Promise<void> | undefined;
    vi.mocked(h.plugin.app.vault.read).mockImplementationOnce(async () => {
      sent = h.download(note(stamp(NOW - 20_000), 'theirs'), NOW + 1000);
      await sent;
      return h.text();
    });
    await h.wait(HOUR);
    await sent;
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });
});

describe('the last-opened date', () => {
  it.each([
    ['only the body counts as a change', 'body'],
    ['properties count, too', 'both'],
  ] as const)(
    'is not written for a minute after the note arrived, nor is the refusal lifted (%s)',
    async (_name, hashTrackingMode) => {
      const h = syncHarness({ hashTrackingMode, enableLastViewed: true });
      await known(h);
      const arrived = `---\nupdated: ${OLD}\ntag: a\n---\ntext from the phone\n`;
      await h.download(arrived, EDITED);
      await h.wait(1000);
      h.open();
      await h.wait(1000);
      expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
      expect(h.text()).toBe(arrived);
      await h.wait(SYNC_SETTLE_MS);
      h.open();
      await h.wait(1);
      expect(h.frontmatter().viewed).toBe(stamp(Date.now()));
    },
  );

  it('is not written while a newer revision is on its way, or announced during the write', async () => {
    const h = syncHarness({ enableLastViewed: true });
    await known(h);
    h.announce(note(OLD, 'theirs'), NOW);
    h.open();
    await h.wait(1000);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    h.sync.newServerFiles.length = 0;
    const write = h.processFrontMatter.getMockImplementation()!;
    h.processFrontMatter.mockImplementationOnce((file, change) => {
      h.announce(note(OLD, 'theirs'), NOW);
      return write(file, change);
    });
    h.open();
    await h.wait(1000);
    expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
    expect(h.text()).toBe(note(OLD, 'text'));
  });
});

describe('a local edit whose date was still pending', () => {
  // The edit waits for the minimum interval; the other device changes only a
  // property of the same text.
  async function overtakenEdit() {
    const recent = stamp(NOW - 10_000);
    const h = syncHarness({}, note(recent, 'text'));
    await known(h);
    await h.edit(note(recent, 'text and mine'));
    await h.wait(MODIFY_DEBOUNCE_MS);
    const touchedAt = Date.now();
    await h.download(
      `---\nupdated: ${recent}\nviewed: x\n---\ntext and mine\n`,
      touchedAt,
    );
    return { h, touchedAt };
  }

  it('is not written into the revision that has arrived', async () => {
    const { h } = await overtakenEdit();
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('is not lost either: the command sets it', async () => {
    const { h, touchedAt } = await overtakenEdit();
    await h.wait(HOUR);
    expect(await h.command()).toMatchObject({ status: 'ok', wrote: true });
    expect(h.frontmatter().updated).toBe(stamp(touchedAt));
  });
});

describe('the manual command on a note from another device', () => {
  async function arrived(
    settings: Parameters<typeof syncHarness>[0] = {},
    content = note(OLD, 'text from the phone'),
  ) {
    const h = syncHarness(settings);
    await known(h);
    await h.download(content, EDITED);
    await h.wait(SYNC_SETTLE_MS);
    return h;
  }

  it('sets the time of the edit and nothing else', async () => {
    const h = await arrived({
      enableCreateTime: false,
      inversionFixStrategy: 'updated-to-created',
    });
    expect(await h.command()).toMatchObject({ status: 'ok', wrote: true });
    expect(h.frontmatter()).toEqual({ updated: stamp(EDITED) });
    await h.wait(HOUR);
    expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
  });

  it('does not undo it when run twice in a row with change detection off', async () => {
    const h = await arrived({ enableContentHashCheck: false });
    await h.command();
    expect(await h.command()).toEqual({ status: 'ok', wrote: false });
    expect(h.frontmatter()).toEqual({ updated: stamp(EDITED) });
  });

  it('is done after that: a second run finds nothing to do', async () => {
    const h = await arrived();
    await h.command();
    await h.wait(MINUTE);
    expect(await h.command()).toEqual({
      status: 'ignored',
      reason: 'unchanged',
    });
  });

  it('fills a missing date with the time of the edit', async () => {
    const h = await arrived(
      { enableCreateTime: true },
      note(null, 'text from the phone'),
    );
    await h.command();
    expect(h.frontmatter()).toEqual({
      tag: 'a',
      created: stamp(h.file.stat.ctime),
      updated: stamp(EDITED),
    });
  });

  it('works with change detection and automatic dates off', async () => {
    const h = syncHarness({
      enableContentHashCheck: false,
      enableAutoUpdate: false,
    });
    await h.download(note(OLD, 'text from the phone'), EDITED);
    // Something else moved the file's own time since.
    await h.wait(HOUR);
    h.file.stat.mtime = Date.now();
    await h.command();
    expect(h.frontmatter()).toEqual({ updated: stamp(EDITED) });
  });

  it('keeps a date corrected by hand after the note arrived', async () => {
    const h = await arrived();
    const byHand = stamp(NOW - 2 * HOUR);
    await h.edit(note(byHand, 'text from the phone'));
    await h.wait(HOUR);
    expect(await h.command()).toEqual({
      status: 'ignored',
      reason: 'unchanged',
    });
    expect(h.frontmatter().updated).toBe(byHand);
  });

  it('keeps a date it cannot read', async () => {
    const h = await arrived({}, note('last Tuesday', 'text from the phone'));
    await h.command();
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it("does nothing when the other device's own date followed", async () => {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(5000);
    await h.download(note(stamp(EDITED), 'text from the phone'), NOW);
    await h.wait(HOUR);
    expect(await h.command()).toEqual({
      status: 'ignored',
      reason: 'unchanged',
    });
  });

  it('keeps the date owed through property-only revisions', async () => {
    const h = await arrived();
    await h.download(
      `---\nupdated: ${OLD}\ntag: b\n---\ntext from the phone\n`,
      Date.now(),
    );
    await h.wait(SYNC_SETTLE_MS);
    await h.command();
    expect(h.frontmatter()).toEqual({ updated: stamp(EDITED), tag: 'b' });
  });

  it("takes the time of the edit from Sync, not from the file (a merge leaves the file's own)", async () => {
    const h = syncHarness();
    await known(h);
    const { data } = h.announce(note(OLD, 'text from the phone'), EDITED);
    await h.edit(new TextDecoder().decode(data));
    h.sync.newServerFiles.length = 0;
    await h.wait(HOUR);
    await h.command();
    expect(h.frontmatter().updated).toBe(stamp(EDITED));
  });

  it('refuses for a minute after the note arrived, with the reason', async () => {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(SYNC_SETTLE_MS - 1);
    expect(await h.command()).toEqual({
      status: 'ignored',
      reason: 'just-arrived',
    });
    expect(h.notices).toEqual([strings.notices.ignoredJustArrived]);
    await h.wait(1);
    expect(await h.command()).toMatchObject({ wrote: true });
  });

  it('refuses even when the hash cache has lost the note', async () => {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(1000);
    // Evicted, or replaced by the copy on disk when settings arrive by Sync.
    h.plugin.hashCache = {};
    expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('refuses while another revision waits in the queue, unless Sync is paused', async () => {
    const h = await arrived();
    h.announce(note(OLD, 'newer'), NOW);
    expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
    h.sync.pause = true;
    expect(await h.command()).toMatchObject({ wrote: true });
  });

  it('still dates a local edit made right after the note arrived', async () => {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.edit(note(OLD, 'text from the phone and mine'));
    expect(await h.command()).toMatchObject({ wrote: true });
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  it('drops a deferred request when a newer revision arrives, and says so', async () => {
    const h = syncHarness({}, note(stamp(NOW - 10_000), 'text'));
    await known(h);
    await h.edit(note(stamp(NOW - 10_000), 'mine'));
    expect(await h.command()).toMatchObject({ deferred: true });
    await h.download(note(stamp(NOW - 10_000), 'theirs'), NOW);
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    expect(h.notices).toContain(strings.notices.ignoredJustArrived);
  });

  it.each([
    ['automatic dates are off', { enableAutoUpdate: false }, false],
    ['a bulk run is on', {}, true],
  ])(
    'drops a deferred request while %s, too',
    async (_name, settings, bulk) => {
      const h = syncHarness(
        { minSecondsBetweenSaves: 300, ...settings },
        note(stamp(NOW - 10_000), 'text'),
      );
      await known(h);
      await h.edit(note(stamp(NOW - 10_000), 'mine'));
      expect(await h.command()).toMatchObject({ deferred: true });
      await h.wait(MINUTE);
      h.plugin.bulkRunning = bulk;
      await h.download(note(stamp(NOW - 10_000), 'theirs'), Date.now());
      h.plugin.bulkRunning = false;
      await h.wait(1);
      expect(h.notices).toEqual([strings.notices.ignoredJustArrived]);
      await h.wait(HOUR);
      expect(h.processFrontMatter).not.toHaveBeenCalled();
    },
  );

  it('gives up when a revision overtakes the write itself', async () => {
    const h = await arrived();
    h.processFrontMatter.mockImplementationOnce(async (_file, change) => {
      await h.download(note(OLD, 'newer text'), Date.now());
      change({ updated: OLD });
    });
    expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
    await h.wait(HOUR);
    expect(h.text()).toBe(note(OLD, 'newer text'));
  });
});

describe('a note that is new on this device', () => {
  async function created() {
    const h = syncHarness({ delayForNewFiles: 0 }, '');
    h.plugin.setupCreateHandler();
    await h.create(note(null, 'text from the phone'), EDITED);
    return h;
  }

  it('is not read when it arrives', async () => {
    const h = await created();
    await h.wait(HOUR);
    expect(h.readBinary).not.toHaveBeenCalled();
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('is refused by the command for a minute, then gets the time of the edit', async () => {
    const h = await created();
    expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
    await h.wait(SYNC_SETTLE_MS - 1);
    expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
    await h.wait(1);
    expect(await h.command()).toMatchObject({ wrote: true });
    expect(h.frontmatter()).toEqual({ tag: 'a', updated: stamp(EDITED) });
  });

  it('is not written into when it is opened, and gets both dates a minute later', async () => {
    const h = syncHarness({ delayForNewFiles: 0, enableLastViewed: true }, '');
    h.plugin.setupCreateHandler();
    const arrived = note(OLD, 'text from the phone');
    await h.create(arrived, EDITED);
    h.open();
    await h.wait(SYNC_SETTLE_MS - 1);
    expect(h.text()).toBe(arrived);
    await h.wait(1);
    h.open();
    await h.wait(5000);
    await h.command();
    expect(h.frontmatter()).toEqual({
      updated: stamp(EDITED),
      viewed: stamp(NOW + SYNC_SETTLE_MS),
    });
  });

  it('is refused and then dated even if the hash cache was rebuilt', async () => {
    const h = syncHarness({ delayForNewFiles: 0 }, '');
    h.plugin.setupCreateHandler();
    await h.create(note(OLD, 'text from the phone'), EDITED);
    await h.plugin.populateCacheForFileDirect(h.file);
    await h.wait(5000);
    expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
    await h.wait(SYNC_SETTLE_MS);
    await h.command();
    expect(h.frontmatter().updated).toBe(stamp(EDITED));
  });

  it('is dated as usual when it is edited here', async () => {
    const h = await created();
    await h.edit(note(null, 'text from the phone, and mine'));
    await h.wait(MINUTE);
    expect(h.frontmatter()).toMatchObject({
      updated: stamp(NOW),
      updated_count: 1,
    });
  });
});

describe('a local edit while a newer revision is on its way', () => {
  it('is dated only after the revision has come', async () => {
    const h = syncHarness();
    await known(h);
    await h.edit(note(OLD, 'mine'));
    h.announce(note(OLD, 'theirs'), NOW);
    await h.wait(5 * MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    // Sync merges it with the local edit.
    await h.edit(note(OLD, 'mine and theirs'));
    h.sync.newServerFiles.length = 0;
    const mergedAt = Date.now();
    await h.wait(MINUTE);
    expect(h.frontmatter()).toEqual({
      updated: stamp(mergedAt),
      updated_count: 1,
    });
  });

  it('is not dated when the revision is announced during the write', async () => {
    const h = syncHarness();
    await known(h);
    await h.edit(note(OLD, 'mine'));
    const write = h.processFrontMatter.getMockImplementation()!;
    h.processFrontMatter.mockImplementationOnce((file, change) => {
      h.announce(note(OLD, 'theirs'), NOW);
      return write(file, change);
    });
    await h.wait(MINUTE);
    expect(h.text()).toBe(note(OLD, 'mine'));
  });

  it('keeps waiting when a deferred command ends with the refusal', async () => {
    const h = syncHarness({}, note(stamp(NOW - 10_000), 'text'));
    await known(h);
    await h.edit(note(stamp(NOW - 10_000), 'mine'));
    expect(await h.command()).toMatchObject({ deferred: true });
    h.announce(note(OLD, 'theirs'), NOW);
    await h.wait(MINUTE);
    expect(h.notices).toEqual([strings.notices.ignoredJustArrived]);
    // Sync drops the revision: this device's own upload was confirmed first.
    h.sync.newServerFiles.length = 0;
    await h.wait(MODIFY_DEBOUNCE_MS);
    expect(h.frontmatter()).toMatchObject({ updated_count: 1 });
  });

  it('is dated at once while Sync is paused', async () => {
    const h = syncHarness();
    await known(h);
    h.sync.pause = true;
    h.announce(note(OLD, 'theirs'), NOW);
    await h.edit(note(OLD, 'mine'));
    await h.wait(MODIFY_DEBOUNCE_MS);
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });
});

describe('a bulk write', () => {
  const bulk = (h: ReturnType<typeof syncHarness>) =>
    applyFrontmatterWrite(h.plugin.app, h.plugin, h.file, (frontmatter) => {
      frontmatter.tag = 'bulk';
    });
  const skipped = new BulkSkipped(strings.bulkChrome.skippedJustArrived);

  it('skips a note for a minute after it arrived', async () => {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(SYNC_SETTLE_MS - 1);
    await expect(bulk(h)).rejects.toEqual(skipped);
    await h.wait(1);
    await bulk(h);
    expect(h.frontmatter().tag).toBe('bulk');
  });

  it('skips a note that is new on this device', async () => {
    const h = syncHarness({ delayForNewFiles: 0 }, '');
    h.plugin.setupCreateHandler();
    await h.create(note(null, 'text from the phone'), EDITED);
    await expect(bulk(h)).rejects.toEqual(skipped);
  });

  it('skips a note whose newer revision is on its way, or comes during the write', async () => {
    const h = syncHarness();
    await known(h);
    h.announce(note(OLD, 'theirs'), NOW);
    await expect(bulk(h)).rejects.toEqual(skipped);
    h.sync.newServerFiles.length = 0;
    const write = h.processFrontMatter.getMockImplementation()!;
    h.processFrontMatter.mockImplementationOnce(async (file, change) => {
      await h.download(note(OLD, 'theirs'), NOW);
      return write(file, change);
    });
    await expect(bulk(h)).rejects.toEqual(skipped);
    expect(h.text()).toBe(note(OLD, 'theirs'));
  });

  it('goes on for the notes Sync merged and those edited here', async () => {
    const h = syncHarness();
    await known(h);
    h.announce(note(OLD, 'theirs'), EDITED);
    await h.edit(note(OLD, 'theirs and mine'));
    h.sync.newServerFiles.length = 0;
    await h.wait(1);
    await bulk(h);
    expect(h.frontmatter().tag).toBe('bulk');
  });
});

describe('when the comparison cannot run in time', () => {
  it('counts a download that arrived while automatic dates were off', async () => {
    const h = syncHarness({}, note(stamp(NOW - 10_000), 'text'));
    await known(h);
    // The pass of this edit is waiting for the minimum interval.
    await h.edit(note(stamp(NOW - 10_000), 'mine'));
    await h.wait(MODIFY_DEBOUNCE_MS);
    h.plugin.settings.enableAutoUpdate = false;
    await h.download(note(stamp(NOW - 10_000), 'theirs'), NOW);
    h.plugin.settings.enableAutoUpdate = true;
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('waits for a comparison that is still running', async () => {
    const h = syncHarness({ enableContentHashCheck: false });
    h.readBinary.mockImplementationOnce(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10_000));
      return new TextEncoder().encode(h.text()).buffer;
    });
    await h.download(note(OLD, 'text from the phone'));
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('tries again, then leaves the note alone if it still cannot be read', async () => {
    const h = syncHarness();
    await known(h);
    const before = h.plugin.hashCache[h.file.path]?.hash;
    h.readBinary.mockRejectedValue(new Error('EIO'));
    await h.download(note(OLD, 'text from the phone'));
    await h.wait(MINUTE);
    expect(h.readBinary).toHaveBeenCalledTimes(2);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    // The hash is not refreshed, so the note's next edit is still noticed.
    expect(h.plugin.hashCache[h.file.path]?.hash).toBe(before);
  });

  it('dates a local edit that lands before the comparison ends', async () => {
    const h = syncHarness();
    await known(h);
    const done = h.download(note(OLD, 'text from the phone'));
    const edited = h.edit(note(OLD, 'text from the phone and mine'));
    await Promise.all([done, edited]);
    await h.wait(MINUTE);
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  it('touches nothing after the plugin is unloaded', async () => {
    const h = syncHarness();
    await known(h);
    const before = { ...h.plugin.hashCache };
    const done = h.download(note(OLD, 'text from the phone'));
    h.readBinary.mockImplementationOnce(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      h.plugin.onunload();
      return new TextEncoder().encode(h.text()).buffer;
    });
    await done;
    await h.wait(MINUTE);
    expect(h.plugin.hashCache).toEqual(before);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('what is not read at all', () => {
  it.each([
    [
      'an attachment',
      { path: 'Photo.png', name: 'Photo.png', extension: 'png' },
      '',
    ],
    ['a note excluded by a rule', { path: 'Skip/Note.md' }, 'Skip'],
  ])('%s', async (_what, patch: Partial<TFile>, filterRules) => {
    const h = syncHarness({ filterRules });
    h.plugin.recompileFilterRules();
    Object.assign(h.file, patch);
    await h.download(note(OLD, 'x'));
    await h.wait(MINUTE);
    expect(h.readBinary).not.toHaveBeenCalled();
    expect(h.plugin.hashCache).toEqual({});
  });
});

describe('a note received in an excluded folder and moved out of it at once', () => {
  async function moved() {
    const h = syncHarness({ filterRules: 'Skip' });
    h.plugin.recompileFilterRules();
    h.file.path = 'Skip/Note.md';
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(1000);
    h.file.path = 'Note.md';
    h.emit('rename', h.file, 'Skip/Note.md');
    return h;
  }

  it('is not dated', async () => {
    const h = await moved();
    await h.wait(HOUR);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('is refused by the command for the rest of the minute', async () => {
    const h = await moved();
    expect(await h.command()).toMatchObject({ reason: 'just-arrived' });
    await h.wait(MINUTE);
    await h.command();
    expect(h.frontmatter()).toEqual({ updated: stamp(EDITED) });
  });
});

describe('the owed date in the hash cache', () => {
  async function owing() {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'text from the phone'), EDITED);
    await h.wait(SYNC_SETTLE_MS);
    return h;
  }

  it('survives a new hash recorded without an edit', async () => {
    const h = await owing();
    // What the experimental rename suppression and a cache rebuild do.
    await h.edit(note(OLD, 'text from the phone [[renamed]]'));
    await h.plugin.populateCacheForFile(h.file);
    await h.wait(MINUTE);
    await h.plugin.populateCacheForFileDirect(h.file);
    await h.command();
    expect(h.frontmatter().updated).toBe(stamp(EDITED));
  });

  it('is dropped when the next revision adds a byte order mark', async () => {
    const h = await owing();
    await h.download(withBom(note(OLD, 'text from the phone')), Date.now());
    await h.wait(HOUR);
    await h.command();
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('is written to disk and read back', async () => {
    const h = await owing();
    const stored = JSON.parse(JSON.stringify(h.plugin.hashCache)) as object;
    expect(stored).toEqual({
      'Note.md': {
        hash: expect.any(String) as string,
        lastAccessed: expect.any(Number) as number,
        owed: { at: EDITED, seen: OLD },
      },
    });
    Object.assign(h.plugin.app.vault.adapter, {
      read: async () => JSON.stringify(stored),
    });
    await h.plugin.loadHashCache();
    await h.command();
    expect(h.frontmatter().updated).toBe(stamp(EDITED));
  });

  it.each([
    ['a string', 'soon'],
    ['a missing time', { seen: null }],
    ['a time that is not a number', { at: 'x', seen: null }],
    ['a wrong-typed value', { at: 1, seen: 5 }],
  ])('is dropped when malformed (%s), its hash is kept', async (_n, owed) => {
    const h = syncHarness();
    const entry = { hash: sha256('x'), lastAccessed: 1 };
    Object.assign(h.plugin.app.vault.adapter, {
      read: async () => JSON.stringify({ 'Note.md': { ...entry, owed } }),
    });
    await h.plugin.loadHashCache();
    expect(h.plugin.hashCache).toEqual({ 'Note.md': entry });
  });
});

describe('the hint about a date that was kept', () => {
  async function received(
    settings: Parameters<typeof syncHarness>[0] = {},
    updated: string | number = OLD,
  ) {
    const h = syncHarness(settings);
    await known(h);
    await h.download(note(updated, 'text from the phone'), EDITED);
    return h;
  }
  const hints = (h: ReturnType<typeof syncHarness>) =>
    h.notices.filter((text) =>
      text.includes(strings.commands.updateCurrentFile),
    );

  it('appears when the note is opened, once per session', async () => {
    const h = await received();
    await h.wait(SYNC_SETTLE_MS);
    h.open();
    h.open();
    expect(hints(h)).toHaveLength(1);
    expect(hints(h)[0]).toContain('Note.md');
  });

  it('waits a minute for a note that is already open', async () => {
    const h = syncHarness();
    h.open();
    await known(h);
    await h.download(note(OLD, 'one'), EDITED);
    await h.wait(30_000);
    await h.download(note(OLD, 'two'), Date.now());
    await h.wait(SYNC_SETTLE_MS - 1);
    h.open();
    expect(hints(h)).toHaveLength(0);
    await h.wait(1);
    expect(hints(h)).toHaveLength(1);
  });

  it('comes later when the note is opened before it has settled', async () => {
    const h = syncHarness();
    await known(h);
    await h.download(note(OLD, 'one'), EDITED);
    await h.wait(30_000);
    await h.download(note(OLD, 'two'), Date.now());
    // The timer of the first arrival finds no open note.
    await h.wait(40_000);
    h.open();
    expect(hints(h)).toHaveLength(0);
    await h.wait(MINUTE);
    expect(hints(h)).toHaveLength(1);
  });

  it.each<[string, (h: ReturnType<typeof syncHarness>, on: boolean) => void]>([
    ['a bulk run', (h, on) => void (h.plugin.bulkRunning = on)],
    [
      'a pause',
      (h, on) =>
        void vi
          .spyOn(h.plugin, 'isPaused' as never)
          .mockReturnValue(on as never),
    ],
    [
      'a revision in the queue',
      (h, on) =>
        void (on
          ? h.announce(note(OLD, 'newer'), NOW)
          : h.sync.newServerFiles.splice(0)),
    ],
  ])('waits for the end of %s', async (_name, set) => {
    const h = await received();
    h.setActive(h.file);
    set(h, true);
    await h.wait(5 * MINUTE);
    expect(hints(h)).toHaveLength(0);
    set(h, false);
    await h.wait(MINUTE);
    expect(hints(h)).toHaveLength(1);
  });

  it('stays silent about a note nobody has open', async () => {
    const h = await received();
    await h.wait(HOUR);
    expect(h.notices).toEqual([]);
  });

  it.each([
    ['a date without a time of day', 'yyyy-MM-dd', '2026-01-01'],
    ['an all-digit date', 'yyyyMMdd', 20260101],
  ])('stays silent when %s is already right', async (_n, dateFormat, value) => {
    const h = await received({ dateFormat }, value);
    await h.wait(SYNC_SETTLE_MS);
    h.open();
    expect(h.notices).toEqual([]);
    expect(await h.command()).toMatchObject({ reason: 'unchanged' });
  });

  it('stays silent about a small lag or an unreadable date', async () => {
    for (const updated of [stamp(EDITED - 90_000), 'last Tuesday']) {
      const h = await received({}, updated);
      await h.wait(SYNC_SETTLE_MS);
      h.open();
      expect(h.notices).toEqual([]);
      vi.setSystemTime(NOW);
    }
  });

  it.each([
    ['no date at all', note(null, 'text from the phone')],
    ['an empty date', note("''", 'text from the phone')],
  ])('appears for a note with %s', async (_name, content) => {
    const h = syncHarness();
    await known(h);
    await h.download(content, EDITED);
    await h.wait(SYNC_SETTLE_MS);
    h.open();
    expect(hints(h)).toHaveLength(1);
    await h.command();
    expect(h.frontmatter().updated).toBe(stamp(EDITED));
  });

  it('stays silent while the metadata cache still holds the previous text', async () => {
    const h = await received();
    await h.wait(SYNC_SETTLE_MS);
    vi.spyOn(h.plugin.app.metadataCache, 'getFileCache').mockReturnValue({
      frontmatter: { updated: stamp(NOW - 48 * HOUR) },
    } as never);
    h.open();
    expect(h.notices).toEqual([]);
  });

  it.each([
    ['automatic dates are off', { enableAutoUpdate: false }],
    ['the modified date is off', { enableModifiedTime: false }],
  ])('stays silent when %s', async (_name, settings) => {
    const h = await received(settings);
    await h.wait(SYNC_SETTLE_MS);
    h.open();
    expect(h.notices).toEqual([]);
  });
});

describe('the warning that downloads cannot be recognized', () => {
  it('is shown once when the queue is not where it was', async () => {
    const h = syncHarness();
    h.core.instance = { vaultId: 'remote', queue: [] };
    await h.edit(note(OLD, 'mine'));
    await h.edit(note(OLD, 'mine again'));
    await h.wait(MINUTE);
    expect(h.notices).toEqual([strings.notices.syncNotRecognized]);
    // Dates go on as before.
    expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['the field that tells whether Sync is connected', { newServerFiles: [] }],
    ['its whole state', undefined],
  ])('is shown when Sync has lost %s', async (_what, instance) => {
    const h = syncHarness();
    h.core.instance = instance;
    await h.edit(note(OLD, 'mine'));
    expect(h.notices).toEqual([strings.notices.syncNotRecognized]);
  });

  it('is shown when a queue entry has lost its hash', async () => {
    const h = syncHarness();
    h.sync.newServerFiles.push({ path: 'Other.md', mtime: 1 } as never);
    await h.edit(note(OLD, 'mine'));
    expect(h.notices).toEqual([strings.notices.syncNotRecognized]);
  });

  it.each([
    ['Sync is not connected to a vault', { vaultId: null }, true, true],
    ['Sync is off', { vaultId: 'remote' }, false, true],
    ['Sync is off and unlike itself', {}, false, true],
    ['automatic dates are off', { vaultId: 'remote' }, true, false],
  ])('is not shown when %s', async (_n, instance, enabled, automatic) => {
    const h = syncHarness({ enableAutoUpdate: automatic });
    Object.assign(h.core, { enabled, instance });
    await h.edit(note(OLD, 'mine'));
    expect(h.notices).toEqual([]);
  });
});
