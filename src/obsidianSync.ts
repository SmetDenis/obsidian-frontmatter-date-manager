// What the plugin needs to know from Obsidian's built-in Sync, read from its
// internal state. The public API has no origin flag on vault events (typings
// checked up to 1.16.0), so this is the only way to tell a downloaded revision
// from a local edit.
//
// Sync keeps every revision it has not applied yet in `newServerFiles`, and
// removes an entry only after the file is on disk - after the adapter has
// emitted `modify`. Read in the 1.13.4, 1.15.0, 1.15.1 and 1.16.2 bundles, on
// the desktop and the mobile adapter. `hash` is the hex SHA-256 of the raw file
// bytes (Sync compares it with the hash of the local file itself), `mtime` is
// the time of the edit on the device that made it.
//
// Every read is defensive: with Sync off, not set up, or changed beyond
// recognition, callers get "nothing pending" and ordinary processing goes on.
import type { App } from 'obsidian';

export interface PendingRevision {
  hash: string;
  mtime: number;
}

interface SyncEntry {
  path: string;
  hash?: unknown;
  mtime?: unknown;
  deleted?: boolean;
  folder?: boolean;
}

interface SyncInstance {
  /** Set once Sync is connected to a remote vault, null until then. */
  vaultId?: unknown;
  pause?: unknown;
  newServerFiles?: unknown;
}

// The built-in Sync plugin when it is on, whatever state it is in.
function enabledSync(app: App): { instance?: SyncInstance } | null {
  try {
    const plugins = (
      app as unknown as {
        internalPlugins?: {
          getPluginById(
            id: string,
          ): { enabled: boolean; instance?: SyncInstance } | null;
        };
      }
    ).internalPlugins;
    const sync = plugins?.getPluginById('sync');
    return sync?.enabled === true ? sync : null;
  } catch {
    return null;
  }
}

function syncInstance(app: App): SyncInstance | null {
  return enabledSync(app)?.instance ?? null;
}

function pendingEntries(sync: SyncInstance | null, path: string): SyncEntry[] {
  const queue = sync?.newServerFiles;
  if (!Array.isArray(queue)) return [];
  return (queue as SyncEntry[]).filter((entry) => entry.path === path);
}

/**
 * The revisions of this note Sync has received and not finished applying. A
 * file whose bytes hash to one of them is that revision, not a local edit.
 */
export function pendingRevisions(app: App, path: string): PendingRevision[] {
  const out: PendingRevision[] = [];
  for (const entry of pendingEntries(syncInstance(app), path)) {
    const { hash, mtime } = entry;
    if (entry.deleted || entry.folder) continue;
    if (typeof hash !== 'string' || typeof mtime !== 'number') continue;
    out.push({ hash, mtime });
  }
  return out;
}

/**
 * True while a revision of this note waits to be applied. A paused Sync
 * applies nothing until the user resumes it, so its queue does not count.
 */
export function isRevisionQueued(app: App, path: string): boolean {
  const sync = syncInstance(app);
  return sync?.pause !== true && pendingEntries(sync, path).length > 0;
}

/**
 * True when Sync is connected to a remote vault but its queue does not look
 * the way this module reads it, i.e. downloads cannot be recognized. Sync is on
 * by default in every vault, so "enabled" alone says nothing about its use; but
 * when the very field that tells whether it is connected is gone, that counts as
 * unreadable too: a false alarm costs less than a protection lost in silence.
 */
export function isSyncUnreadable(app: App): boolean {
  const core = enabledSync(app);
  if (!core) return false;
  const sync = core.instance;
  if (!sync || !('vaultId' in sync)) return true;
  if (!sync.vaultId) return false;
  const queue = sync.newServerFiles;
  if (!Array.isArray(queue)) return true;
  // Entries share one shape, so the first one that describes a file is enough;
  // this runs on every `modify`, and the queue can hold a whole vault.
  const sample = (queue as SyncEntry[]).find(
    (entry) => !entry.deleted && !entry.folder,
  );
  return (
    sample !== undefined &&
    (typeof sample.path !== 'string' ||
      typeof sample.hash !== 'string' ||
      typeof sample.mtime !== 'number')
  );
}
