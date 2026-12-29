import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MarkdownView } from 'obsidian';
import type { FrontmatterDateManagerSettings } from '../Settings';
import { MODIFY_DEBOUNCE_MS } from '../constants';
import { MINUTE, NOW, note, stamp, syncHarness } from './syncHarness';

// A rename counted as an edit (issue #26). Obsidian fires `rename` while its own
// link update is still queued; the harness lets a test decide when that update
// ends.

const DAY = 24 * 60 * MINUTE;
const PASS = MODIFY_DEBOUNCE_MS + 100;
const OLD = stamp(NOW - DAY);

interface Internals {
  renames: Map<unknown, unknown>;
  processingFiles: Set<string>;
  recentlyCreated: Set<string>;
}

function setup(
  settings: Partial<FrontmatterDateManagerSettings> = {},
  initial = note(OLD, 'text'),
) {
  const h = syncHarness({ countRenameAsEdit: true, ...settings }, initial);
  const inner = h.plugin as unknown as Internals;
  const updates: { promise: unknown } = { promise: Promise.resolve() };
  const app = h.plugin.app as unknown as {
    fileManager: { updateQueue?: unknown };
    metadataCache: { getFileCache: () => unknown };
    workspace: { getLeavesOfType: (type: string) => unknown[] };
  };
  app.fileManager.updateQueue = updates;

  /** Queue a link update; the returned function ends it. */
  const startUpdate = (fail = false) => {
    let end!: () => void;
    updates.promise = new Promise<void>((resolve, reject) => {
      end = () => (fail ? reject(new Error('link update failed')) : resolve());
    });
    return end;
  };
  const renameTo = (path: string) => {
    const old = h.file.path;
    h.file.path = path;
    h.file.name = path.slice(path.lastIndexOf('/') + 1);
    h.file.extension = path.slice(path.lastIndexOf('.') + 1);
    h.emit('rename', h.file, old);
  };
  /** The plugin already knows this text, as after its first pass. */
  const know = () => h.plugin.populateCacheForFile(h.file);
  return { ...h, inner, app, updates, startUpdate, renameTo, know };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
  vi.stubGlobal('window', globalThis);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('a rename counted as an edit', () => {
  it('writes nothing while the setting is off', async () => {
    const h = setup({ countRenameAsEdit: false });
    await h.know();
    h.renameTo('New.md');
    await h.wait(MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it.each([true, false])(
    'dates the note once, its text known: %s',
    async (known) => {
      const h = setup({ enableCreateTime: true });
      if (known) await h.know();
      h.renameTo('New.md');
      await h.wait(MINUTE);
      expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
      expect(h.frontmatter()).toEqual({
        created: stamp(NOW - 2 * DAY),
        updated: stamp(NOW),
        updated_count: 1,
      });
      expect(h.inner.renames.size).toBe(0);
    },
  );

  it.each([
    ['a new name in another folder', 'dir/New.md', true],
    ['letter case only', 'note.md', true],
    ['a suffix Obsidian added on a move', 'dir/Note 1.md', true],
    ['a move alone', 'dir/Note.md', false],
    ['another extension', 'Note.txt', false],
    ['a file outside the vault', 'file:/tmp/New.md', false],
    ['a place the filter rules exclude', 'skip/New.md', false],
  ])('%s', async (_name, path, dated) => {
    const h = setup({ filterRules: 'skip/' });
    h.plugin.recompileFilterRules();
    await h.know();
    h.renameTo(path);
    await h.wait(MINUTE);
    expect(h.processFrontMatter).toHaveBeenCalledTimes(dated ? 1 : 0);
  });

  it('is no edit within the window for new files', async () => {
    const h = setup();
    await h.know();
    h.inner.recentlyCreated.add('Note.md');
    h.renameTo('New.md');
    expect(h.inner.renames.size).toBe(0);
  });

  it('keeps a date that already covers the rename', async () => {
    const h = setup({}, note(stamp(NOW + DAY), 'text'));
    await h.know();
    h.renameTo('New.md');
    await h.wait(MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('the command right after it sets the date, too', async () => {
    const h = setup();
    await h.know();
    h.renameTo('New.md');
    await h.wait(10);
    expect(await h.command()).toEqual({ status: 'ok', wrote: true });
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  it('waits for text that is not saved yet', async () => {
    const h = setup();
    await h.know();
    const view = new (MarkdownView as unknown as new () => MarkdownView)();
    Object.assign(view, { file: h.file, dirty: true });
    h.app.workspace.getLeavesOfType = (type) =>
      type === 'markdown' ? [{ view }] : [];
    h.renameTo('New.md');
    await h.wait(MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    Object.assign(view, { dirty: false });
    await h.wait(PASS);
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  it('waits for the minimum interval between updates', async () => {
    const h = setup({}, note(stamp(NOW - 10_000), 'text'));
    await h.know();
    h.renameTo('New.md');
    await h.wait(15_000);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    await h.wait(15_000);
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  it.each([
    ['countRenameAsEdit', {}],
    ['enableModifiedTime', { enableCreateTime: true }],
    ['enableAutoUpdate', {}],
  ] as const)('is forgotten when %s goes off', async (key, settings) => {
    const h = setup(settings);
    await h.know();
    h.renameTo('New.md');
    h.plugin.settings[key] = false;
    await h.wait(MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    expect(h.inner.renames.size).toBe(0);
  });

  it('does not count while automatic dates are off', async () => {
    const h = setup({ enableAutoUpdate: false });
    await h.know();
    h.renameTo('New.md');
    expect(h.inner.renames.size).toBe(0);
  });

  it.each([
    [true, 1],
    [false, 0],
  ])('post-update command, note in front: %s', async (inFront, calls) => {
    const h = setup({ postUpdateCommand: 'format' });
    const executeCommandById = vi.fn();
    Object.assign(h.plugin.app, { commands: { executeCommandById } });
    await h.know();
    h.setActive(inFront ? h.file : null);
    h.renameTo('New.md');
    await h.wait(MINUTE);
    expect(h.processFrontMatter).toHaveBeenCalledTimes(1);
    expect(executeCommandById).toHaveBeenCalledTimes(calls);
  });
});

describe('the wait for Obsidian to update the links', () => {
  it.each([false, true])('writes after it, rejected: %s', async (fail) => {
    const h = setup();
    await h.know();
    const end = h.startUpdate(fail);
    h.renameTo('New.md');
    await h.wait(10 * MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    end();
    await h.wait(PASS);
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  it.each(['Newer.md', 'dir/New.md'])('starts over: then %s', async (path) => {
    const h = setup();
    await h.know();
    const endFirst = h.startUpdate();
    h.renameTo('New.md');
    await h.wait(1000);
    const endSecond = h.startUpdate();
    h.renameTo(path);
    endFirst();
    await h.wait(MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    endSecond();
    await h.wait(PASS);
    const moved = path.endsWith('/New.md');
    expect(h.frontmatter()).toEqual({
      updated: stamp(moved ? NOW : NOW + 1000),
      updated_count: 1,
    });
  });

  it.each([false, true])(
    'starts over when another note is renamed, mid-write: %s',
    async (midWrite) => {
      const h = setup();
      await h.know();
      h.renameTo('New.md');
      let end!: () => void;
      if (midWrite) {
        const write = h.processFrontMatter.getMockImplementation()!;
        h.processFrontMatter.mockImplementationOnce((file, change) => {
          end = h.startUpdate();
          return write(file, change);
        });
      } else {
        await h.wait(1000);
        end = h.startUpdate();
      }
      await h.wait(MINUTE);
      expect(h.frontmatter().updated).toBe(OLD);
      end();
      await h.wait(PASS);
      expect(h.frontmatter().updated).toBe(stamp(NOW));
    },
  );

  it('an edit of the text while it lasts keeps its own later time', async () => {
    const h = setup();
    await h.know();
    const end = h.startUpdate();
    h.renameTo('New.md');
    await h.wait(20_000);
    await h.edit(note(OLD, 'edited'));
    end();
    await h.wait(PASS);
    expect(h.frontmatter()).toEqual({
      updated: stamp(NOW + 20_000),
      updated_count: 1,
    });
  });
});

describe('a rename that goes without its date', () => {
  const DRAWING = `---\nexcalidraw-plugin: parsed\nupdated: ${OLD}\n---\nx\n`;
  type Harness = ReturnType<typeof setup>;

  it.each<[string, string | undefined, (h: Harness) => void]>([
    ['a drawing', DRAWING, () => undefined],
    ['a byte order mark', `\uFEFF${note(OLD, 'text')}`, () => undefined],
    [
      'not indexed yet',
      undefined,
      (h) => (h.app.metadataCache.getFileCache = () => null),
    ],
    [
      'no sign of when the links are done',
      undefined,
      (h) => (h.updates.promise = undefined),
    ],
  ])('%s', async (_name, text, prepare) => {
    for (const known of [true, false]) {
      const h = setup({}, text);
      if (known) await h.know();
      prepare(h);
      h.renameTo('New.md');
      await h.wait(MINUTE);
      expect(h.processFrontMatter).not.toHaveBeenCalled();
      expect(h.notices).toEqual([]);
    }
  });

  it('a drawing still gets the date of its own edit', async () => {
    const h = setup({}, DRAWING);
    await h.know();
    h.renameTo('New.md');
    await h.edit(DRAWING.replace('x\n', 'y\n'));
    await h.wait(PASS);
    expect(h.frontmatter().updated).toBe(stamp(NOW));
  });

  // Obsidian Sync: a date written then could undo text still being typed on the
  // other device, however long the write waited.
  it.each([
    ['less than a minute before', 50_000, false],
    ['earlier', MINUTE + 1000, true],
  ])('a note that came %s', async (_name, pause, dated) => {
    const h = setup();
    await h.know();
    await h.download(note(OLD, 'from the phone'), NOW - 3000);
    await h.wait(pause);
    h.renameTo('New.md');
    await h.wait(10 * MINUTE);
    expect(h.processFrontMatter).toHaveBeenCalledTimes(dated ? 1 : 0);
  });

  it('a note that came while the links were updated', async () => {
    const h = setup();
    await h.know();
    const end = h.startUpdate();
    h.renameTo('New.md');
    await h.wait(5000);
    await h.download(note(OLD, 'from the phone'), NOW - 3000);
    await h.wait(5 * MINUTE);
    end();
    await h.wait(5 * MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
  });

  it('a note that came and was edited here gets the date of the edit', async () => {
    const h = setup();
    await h.know();
    await h.download(note(OLD, 'from the phone'), NOW - 3000);
    await h.wait(5000);
    await h.edit(note(OLD, 'from the phone, and from here'));
    h.renameTo('New.md');
    await h.wait(PASS);
    expect(h.frontmatter().updated).toBe(stamp(NOW + 5000));
  });
});

it('an ordinary edit still runs the post-update command for a note not in front', async () => {
  const h = setup({ countRenameAsEdit: false, postUpdateCommand: 'format' });
  const executeCommandById = vi.fn();
  Object.assign(h.plugin.app, { commands: { executeCommandById } });
  await h.know();
  await h.edit(note(OLD, 'edited'));
  await h.wait(PASS);
  expect(executeCommandById).toHaveBeenCalledTimes(1);
});

// These two hold with the setting off as well.
describe('the lock of a running pass', () => {
  it('follows the note, so its old path is free again', async () => {
    const h = setup({ countRenameAsEdit: false });
    await h.edit(note(OLD, 'edited'));
    let free!: () => void;
    void h.queue(() => new Promise<void>((resolve) => (free = resolve)));
    await h.wait(PASS);
    h.renameTo('New.md');
    expect([...h.inner.processingFiles]).toEqual(['New.md']);
    free();
    await h.wait(PASS);
    expect(h.inner.processingFiles.size).toBe(0);
  });
});

describe('a file outside the vault', () => {
  const outside = (settings = {}) => {
    const h = setup({ countRenameAsEdit: false, ...settings });
    h.file.path = 'file:/tmp/Note.md';
    return h;
  };

  it('is not dated when edited or opened', async () => {
    const h = outside({ enableLastViewed: true });
    await h.edit(note(OLD, 'edited'));
    h.open();
    await h.wait(MINUTE);
    expect(h.processFrontMatter).not.toHaveBeenCalled();
    expect(await h.plugin.handleFileChange(h.file)).toEqual({
      status: 'ignored',
      reason: 'automatic-dates-off',
    });
  });

  it('is dated by the command, every time it is asked', async () => {
    const h = outside();
    await h.edit(note(OLD, 'edited'));
    expect(await h.command()).toEqual({ status: 'ok', wrote: true });
    expect(h.frontmatter().updated).toBe(stamp(NOW));
    expect(h.plugin.hashCache).toEqual({});

    h.plugin.settings.enableCreateTime = true;
    expect(await h.command()).toEqual({ status: 'ok', wrote: true });
    expect(h.frontmatter().created).toBe(stamp(NOW - 2 * DAY));
  });

  it('leaves the cache it once got into', async () => {
    const h = outside();
    const entry = { hash: 'x', lastAccessed: 1 };
    Object.assign(h.plugin.app.vault.adapter, {
      read: async () =>
        JSON.stringify({ 'file:/tmp/Note.md': entry, 'Kept.md': entry }),
    });
    await h.plugin.loadHashCache();
    expect(Object.keys(h.plugin.hashCache)).toEqual(['Kept.md']);
  });
});
