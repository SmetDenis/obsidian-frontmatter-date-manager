import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TFile } from 'obsidian';
import { MODIFY_DEBOUNCE_MS } from '../constants';
import { createPlugin } from './helpers';

const NOW = Date.UTC(2026, 0, 1, 10, 10);
const UPDATED = NOW - 20_000;
const NOTE = `---\nupdated: ${UPDATED}\n---\n- [x] Café ☕\n`;

function setup() {
  const plugin = createPlugin({
    enableCreateTime: false,
    countUpdatesEnabled: true,
    minSecondsBetweenSaves: 30,
  });
  const file = new TFile();
  file.path = file.name = 'Example.md';
  file.extension = 'md';
  file.stat = { ctime: NOW - 60_000, mtime: NOW, size: NOTE.length };
  let text = NOTE;
  const sync = {
    newServerFiles: [] as { path: string; hash: string; mtime: number }[],
  };
  const lookup = vi.fn(() => ({ enabled: true, instance: sync }));
  let modify: (f: TFile) => void;
  const writes: Record<string, unknown>[] = [];
  const processFrontMatter = vi.fn(
    async (_file: TFile, change: (fm: Record<string, unknown>) => void) => {
      const fm = { updated: UPDATED };
      change(fm);
      writes.push(fm);
    },
  );
  Object.assign(plugin.app, {
    internalPlugins: { getPluginById: lookup },
    vault: {
      on: (event: string, handler: typeof modify) => {
        if (event === 'modify') modify = handler;
      },
      read: async () => text,
      readBinary: async () => new TextEncoder().encode(text).buffer,
    },
    metadataCache: {
      getFileCache: () => ({ frontmatter: { updated: UPDATED } }),
    },
    fileManager: { processFrontMatter },
  });
  plugin.setupOnEditHandler();

  function edit(content: string) {
    text = content;
    modify(file);
  }

  // Sync removes the pending entry before the debounce timer fires.
  function receive(content = NOTE, remote = content, path = file.path) {
    sync.newServerFiles.push({
      path,
      hash: plugin.hashString(remote),
      mtime: file.stat.mtime,
    });
    edit(content);
    sync.newServerFiles.length = 0;
  }

  return { plugin, file, edit, receive, writes, lookup, processFrontMatter };
}

describe('Obsidian Sync downloads (#34)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('adopts the downloaded body without a delayed write and still dates the next local edit', async () => {
    const { plugin, file, receive, edit, writes, processFrontMatter } = setup();
    await plugin.populateCacheForFile(file, '- [ ] Café ☕');
    receive();
    await vi.advanceTimersByTimeAsync(15_000);
    expect(processFrontMatter).not.toHaveBeenCalled();
    expect(plugin.hashCache[file.path]?.hash).toBe(
      plugin.hashString('- [x] Café ☕'),
    );

    edit(NOTE + 'Local edit');
    await vi.advanceTimersByTimeAsync(MODIFY_DEBOUNCE_MS);
    expect(writes).toEqual([
      { updated: plugin.formatDate(new Date(NOW)), updated_count: 1 },
    ]);
  });

  it('uses the latest of two incoming revisions even without a cached body', async () => {
    const { plugin, file, receive, processFrontMatter } = setup();
    receive();
    receive(NOTE + 'Second revision\n');
    await vi.advanceTimersByTimeAsync(15_000);
    expect(processFrontMatter).not.toHaveBeenCalled();
    expect(plugin.hashCache[file.path]?.hash).toBe(
      plugin.hashString('- [x] Café ☕\nSecond revision'),
    );
  });

  it('keeps a local edit made inside the download debounce window', async () => {
    const { receive, edit, writes } = setup();
    receive();
    edit(NOTE + 'Local edit');
    await vi.advanceTimersByTimeAsync(15_000);
    expect(writes).toHaveLength(1);
  });

  it('does not suppress a merge that differs from the remote bytes, even just in frontmatter', async () => {
    const { receive, writes } = setup();
    receive(NOTE.replace('updated:', 'tag: local\nupdated:'), NOTE);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(writes).toHaveLength(1);
  });

  it('does not mistake a transfer of an identical note at another path for this edit', async () => {
    const { receive, writes } = setup();
    receive(NOTE, NOTE, 'Elsewhere.md');
    await vi.advanceTimersByTimeAsync(15_000);
    expect(writes).toHaveLength(1);
  });

  it('does not suppress a local save while the same path is uploading', async () => {
    const { file, lookup, edit, writes } = setup();
    lookup.mockReturnValue({
      enabled: true,
      instance: { newServerFiles: [] },
    });
    edit(NOTE);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(writes).toHaveLength(1);
  });

  it('identifies an incoming revision even with ordinary hash checks disabled', async () => {
    const { plugin, file, receive, processFrontMatter } = setup();
    plugin.settings.enableContentHashCheck = false;
    plugin.lastPluginWriteMtime.set(file.path, file.stat.mtime);
    receive();
    await vi.advanceTimersByTimeAsync(15_000);
    expect(processFrontMatter).not.toHaveBeenCalled();
    expect(plugin.hashCache[file.path]?.hash).toBe(
      plugin.hashString('- [x] Café ☕'),
    );
  });

  it('keeps normal processing if the internal Sync lookup throws', async () => {
    const { lookup, edit, writes } = setup();
    lookup.mockImplementation(() => {
      throw new Error('unavailable');
    });
    edit(NOTE);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(writes).toHaveLength(1);
  });

  it('supersedes a pending rate-limit retry with the incoming baseline', async () => {
    const { plugin, file, receive, edit, processFrontMatter } = setup();
    edit('Earlier local version');
    await vi.advanceTimersByTimeAsync(MODIFY_DEBOUNCE_MS);
    expect(processFrontMatter).not.toHaveBeenCalled();
    receive();
    await vi.advanceTimersByTimeAsync(15_000);
    expect(processFrontMatter).not.toHaveBeenCalled();
    expect(plugin.hashCache[file.path]?.hash).toBe(
      plugin.hashString('- [x] Café ☕'),
    );
  });

  it('abandons a stale write if Sync wins the adapter queue', async () => {
    const { plugin, file, edit, receive, writes, processFrontMatter } = setup();
    processFrontMatter.mockImplementationOnce(async (_file, change) => {
      receive();
      const fm = { updated: UPDATED };
      change(fm);
      writes.push(fm);
    });
    vi.setSystemTime(NOW + 60_000);
    edit('Earlier local version');
    await vi.advanceTimersByTimeAsync(2 * MODIFY_DEBOUNCE_MS);
    expect(processFrontMatter).toHaveBeenCalledTimes(1);
    expect(writes).toEqual([]);
    expect(plugin.hashCache[file.path]?.hash).toBe(
      plugin.hashString('- [x] Café ☕'),
    );
  });

  it('refuses the manual command while the revision has just arrived', async () => {
    const { plugin, file, receive, writes } = setup();
    receive();
    expect(await plugin.handleFileChange(file, 'manual')).toEqual({
      status: 'ignored',
      reason: 'just-arrived',
    });
    await vi.advanceTimersByTimeAsync(15_000);
    expect(writes).toEqual([]);
  });
});
