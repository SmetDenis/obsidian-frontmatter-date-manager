import {
  FileView,
  MarkdownView,
  Notice,
  Plugin,
  TAbstractFile,
  TFile,
  getFrontMatterInfo,
  normalizePath,
  parseLinktext,
  parseYaml,
} from 'obsidian';
import { format, parse, add, isAfter } from 'date-fns';
import { tz } from '@date-fns/tz';
import {
  FrontmatterDateManagerSettings,
  FrontmatterDateManagerSettingsTab,
  sanitizeSettings,
} from './Settings';
import {
  coerceCount,
  epochNumberToDate,
  errorToMessage,
  isTFile,
} from './utils';
import { sha256 } from 'js-sha256';
import {
  PATH_SEPARATOR,
  PropertySkip,
  PropertyTarget,
  formatPropertyPath,
  parsePropertyPath,
  pathConflict,
  readTarget,
  removeNestedKeyLines,
  writeTarget,
} from './propertyPath';
import { propertySkipMessage } from './propertySkip';
import { FilterRule, isFileExcluded, parseFilterRules } from './filterRules';
import { strings, format as t } from './i18n';
import {
  applyInversionFix,
  isInversion,
  InversionFixStrategy,
} from './inversionDetection';
import {
  EXCALIDRAW_FRONTMATTER_KEY,
  EXCALIDRAW_VIEW_TYPE,
  FRESHNESS_SEC,
  MODIFY_DEBOUNCE_MS,
  RENAME_SUPPRESSION_MAX_BYTES,
  RENAME_SUPPRESSION_MAX_SOURCES,
  STALE_DATE_HINT_SEC,
  SYNC_SETTLE_MS,
} from './constants';
import {
  isRevisionQueued,
  isSyncUnreadable,
  PendingRevision,
  pendingRevisions,
} from './obsidianSync';
import {
  RefSnapshot,
  Replacement,
  hasOverlappingRefs,
  isPredictable,
  linkpathTargetsPath,
  predictContent,
  rewriteWikilink,
} from './renamePrediction';

export interface HashCacheEntry {
  hash: string;
  lastAccessed: number;
  owed?: OwedDate;
}

// The date of an edit made on another device and brought by Obsidian Sync
// without a fresh `updated`. The plugin never writes into such a note on its
// own (the write would travel back and can overwrite text still being typed
// there); it remembers the date, and the "Update timestamps for current file"
// command writes it. Kept in the hash cache because it cannot be recomputed:
// the file's own mtime moves with the next write.
export interface OwedDate {
  /** When the note was edited, by the clock of the device that edited it. */
  at: number;
  /** `updated` as it stood then; null when missing. Any other value on disk
   *  means somebody has set the date since, and nothing is owed any more. */
  seen: string | null;
}

// A rename that counts as an edit (issue #26), waiting for its date.
interface RenameStamp {
  at: number;
  /** Obsidian's link updates, as this rename last saw them (linkUpdateQueue). */
  queue: Promise<unknown> | null;
  /** They are over: writing no longer damages the text. */
  ready: boolean;
}

// A revision Obsidian Sync was applying when `modify` fired, and what the
// comparison of the file with it has shown.
// - 'adopted': the file is that revision, byte for byte.
// - 'differs': a local edit or a merge - the ordinary pipeline dates it.
// - 'unverified': the file could not be read, or was not read on purpose (its
//   path is excluded, or it is new here); nothing may be written yet.
interface IncomingRevision {
  candidates: PendingRevision[];
  receivedAt: number;
  state: 'checking' | 'adopted' | 'differs' | 'unverified';
  check: Promise<void>;
}

// Thrown from a processFrontMatter callback when a download has overtaken the
// pass: the values were computed for a text that is no longer there.
class SupersededBySync extends Error {}

// Why shouldFileBeIgnored skipped a file. Carried up to the manual command so
// the user sees the actual cause instead of a one-size "ignored by settings"
// notice (issue #15: the shared text implied a configurable exclusion where
// none existed).
export type IgnoreReason =
  | 'no-path'
  | 'not-markdown'
  | 'canvas'
  | 'excalidraw'
  | 'filter-rule'
  | 'empty'
  | 'unchanged';

// IgnoreReason plus the causes handleFileChange itself can produce before/after
// the shouldFileBeIgnored check.
export type FileChangeIgnoreReason =
  | IgnoreReason
  | 'not-a-file'
  | 'no-date-keys'
  | 'invalid-property-name'
  | 'invalid-file-times'
  | 'automatic-dates-off'
  | 'just-arrived';

// Thrown from a processFrontMatter callback that ended up writing nothing.
// Obsidian re-serializes the whole frontmatter after the callback returns, so
// returning normally would rewrite the note (comments dropped, formatting
// normalised) for a write that never happened; throwing stops it before the
// file is touched. Caught by the caller, never surfaced as an error.
class NothingWritten extends Error {
  constructor() {
    super('nothing written');
    this.name = 'NothingWritten';
  }
}

// Who asked for a pass. Automatic work ('auto': vault events, their debounce,
// and every retry they schedule) is subject to the "Automatic dates" master
// switch and the timed pause at EXECUTION time, not only when the event
// arrives. Work the user requested explicitly ('manual': the "Update
// timestamps for current file" command, including its own deferred retries)
// runs regardless - the command is the documented way to date a note while
// automatic dates are off.
export type WorkOrigin = 'auto' | 'manual';

// What blocked a write this pass.
// - 'markdown': a Markdown editor has unsaved changes or a focused table.
//   Retry after autosave or when focus leaves the table.
// - 'excalidraw-busy': the drawing is mid-save (saving/autosaving) -> also a
//   short-lived state, so defer with the same timer rather than dropping: the
//   in-flight save's own `modify` may already have been delivered, so waiting
//   for "the next one" could strand the update until the user edits again.
// - 'excalidraw': the drawing is dirty (or its state cannot be established) ->
//   DROP the pass without a timer; that state can last hours, and Excalidraw's
//   own next save fires `modify` and re-triggers the pipeline.
export type WriteBlock = 'markdown' | 'excalidraw-busy' | 'excalidraw';

// One linking note snapshotted for the experimental "skip the date after a
// rename" feature: its content and link references as they were BEFORE
// Obsidian rewrote the links.
interface RenameSuppressionSource {
  path: string;
  /** UNTRIMMED file text - metadata-cache offsets index into it. */
  content: string;
  refs: RefSnapshot[];
}

// One armed rename. Created synchronously inside the vault `rename` listener
// (so a second event in the same batch can cancel it), then filled in
// asynchronously. `generation` is bumped by cancelRenameSuppression, so every
// async step can tell whether the world moved on.
interface ArmedRename {
  generation: number;
  oldPath: string;
  newPath: string;
  sources: RenameSuppressionSource[];
  // A batch that must suppress nothing, but still OCCUPIES the slot until the
  // rename's queue settles. Clearing the slot instead would make the exclusion
  // a toggle rather than a latch: a folder move fires one rename event per
  // moved child, so the third child would arm again, the fourth cancel, and an
  // odd number of children would leave the last one armed.
  blocked: boolean;
}

// Result of one handleFileChange pass. `wrote` is true only when at least one
// property was actually written; `deferred` is true only when a real change
// is pending and will be written by a scheduled retry (rate limit, dirty
// editor buffer, or a concurrent pass holding the lock). `blocked` is set when
// a dirty/busy Excalidraw view blocked the pass: no write happened and no
// retry timer exists - the next Excalidraw save re-triggers processing.
// `skipped` lists the properties this pass deliberately left unwritten (see
// PropertySkip); the other properties of the note are written as usual.
export type FileChangeResult =
  | {
      status: 'ok';
      wrote: boolean;
      deferred?: boolean;
      blocked?: 'excalidraw';
      skipped?: PropertySkip[];
    }
  | { status: 'error'; error: unknown }
  | { status: 'ignored'; reason: FileChangeIgnoreReason };

// Maps an ignore reason to the notice string shown by the manual
// "Update timestamps for current file" command. Exhaustive on purpose - a new
// reason must get its own honest text, never a generic fallback (issue #15).
export function ignoreReasonToNotice(reason: FileChangeIgnoreReason): string {
  switch (reason) {
    case 'excalidraw':
      return strings.notices.ignoredExcalidraw;
    case 'filter-rule':
      return strings.notices.ignoredByFilterRule;
    case 'canvas':
      return strings.notices.ignoredCanvas;
    case 'empty':
      return strings.notices.ignoredEmpty;
    case 'unchanged':
      return strings.notices.ignoredUnchanged;
    case 'no-date-keys':
      return strings.notices.ignoredNoDateKeys;
    case 'invalid-property-name':
      return strings.notices.ignoredInvalidPropertyName;
    case 'invalid-file-times':
      return strings.notices.ignoredInvalidFileTimes;
    case 'automatic-dates-off':
      return strings.notices.automaticDatesOffSkipped;
    case 'just-arrived':
      return strings.notices.ignoredJustArrived;
    case 'no-path':
    case 'not-markdown':
    case 'not-a-file':
      return strings.notices.ignoredNotMarkdown;
  }
}

// hash-cache.json is external input like data.json: a malformed owed date must
// not reach formatDate, nor cost the entry its hash.
function isOwedDate(value: unknown): value is OwedDate {
  if (typeof value !== 'object' || value === null) return false;
  const { at, seen } = value as Record<string, unknown>;
  return (
    typeof at === 'number' &&
    Number.isFinite(at) &&
    (seen === null || typeof seen === 'string')
  );
}

function hasByteOrderMark(bytes: ArrayBuffer): boolean {
  const [a, b, c] = new Uint8Array(bytes, 0, Math.min(3, bytes.byteLength));
  return a === 0xef && b === 0xbb && c === 0xbf;
}

// Obsidian 1.14+ can open a Markdown file from outside the vault, as a TFile
// whose path starts with `file:` (its own test; a vault path cannot hold a
// colon). It is somebody else's document: only the user's command writes into
// it, and its absolute path is not cached - the cache can travel to other
// devices.
function isOutsideVault(path: string): boolean {
  return path.startsWith('file:');
}

const HASH_CACHE_FILE = 'hash-cache.json';
const HASH_CACHE_DEFAULT_MAX_SIZE = 10_000;
// Capped debounce pair: DEBOUNCE resets on each dirty event,
// but MAX_DELAY guarantees a flush even under continuous edits.
const HASH_CACHE_DEBOUNCE_MS = 30_000;
const HASH_CACHE_MAX_DELAY_MS = 300_000;

export default class FrontmatterDateManagerPlugin extends Plugin {
  settings!: FrontmatterDateManagerSettings;
  hashCache: Record<string, HashCacheEntry> = {};
  statusBarEl!: HTMLElement;
  private recentlyCreated = new Set<string>();
  // New files whose modify events were suppressed during the delay window.
  // After the window expires these are processed once, so template-populated
  // files still get stamped (see setupOnEditHandler).
  private newFileModified = new Set<string>();
  // Per-path delay timers for newly created files. Tracked so they can be
  // cleared on delete/unload before the deferred processing fires, and
  // re-armed with the remaining time when the file is renamed inside the
  // window (the deadline is what makes "remaining" computable).
  private newFileTimers = new Map<
    string,
    { timer: number; deadline: number }
  >();
  // Timers are managed manually (not via registerInterval) because they need
  // individual clearing/re-setting. All are cleaned up in onunload().
  private modifyTimers = new Map<string, number>();
  // Paths whose pending pass (a timer in modifyTimers, or the pass that
  // timer's coalescing absorbed) was requested by the manual command. One
  // per-file timer serves both origins, so the origin cannot live in the
  // timer's closure: an automatic debounce re-arming the timer must never
  // downgrade a manual retry into automatic work that the master switch drops.
  private manualPending = new Set<string>();
  private processingFiles = new Set<string>();
  // The revision Obsidian Sync brought with the file's LATEST modify event. Any
  // later event replaces or removes it, so its identity doubles as "nothing has
  // happened to this note since". Keyed by file identity, so a rename keeps it
  // and a replacement at the same path cannot inherit it.
  private incoming = new WeakMap<TFile, IncomingRevision>();
  // The last adopted revision: when it arrived and the hash of its tracked text.
  // Outlives `incoming`, which any later event removes, and does not depend on
  // the hash cache, which can lose an entry at any moment.
  private arrivals = new WeakMap<TFile, { at: number; hash: string }>();
  // Tracks the mtime set by the last plugin write per file.
  // Used to detect self-triggered modify events (processFrontMatter fires modify
  // after writing). Checked before shouldFileBeIgnored to avoid unnecessary
  // file reads and to break the infinite write loop when content hash checking
  // is disabled.
  lastPluginWriteMtime = new Map<string, number>();
  // Experimental "skip the date after a rename" state. At most one rename is
  // ever armed: a second rename event (i.e. a folder move, which fires one
  // event per moved child) cancels instead of queueing.
  private renameSuppression: ArmedRename | null = null;
  private renameGeneration = 0;
  private renames = new Map<TAbstractFile, RenameStamp>();
  private _hashCacheDirty = false;
  private _hashCacheSaveTimer: number | null = null;
  private _hashCacheFirstDirtyAt: number | null = null;
  private _pausedUntil: number = 0;
  private _pauseResumeTimer: number | null = null;
  private _pauseCountdownTimer: number | null = null;
  private _compiledRules: FilterRule[] = [];
  // Kept so onExternalSettingsChange (and the e2e settings helper) can refresh
  // the declarative definitions snapshot via update().
  settingsTab: FrontmatterDateManagerSettingsTab | null = null;
  bulkRunning = false;
  private _sessionInversionNoticeShown = false;
  private _sessionSkipNoticeShown = false;
  private _sessionStaleDateHintShown = false;
  private _sessionSyncWarningShown = false;
  private _staleDateHintTimer: number | null = null;
  private unloaded = false;
  // Injected in tests; in prod uses real Notice.
  _noticeFactory: (message: string, timeout?: number) => void = (m, t) => {
    new Notice(m, t);
  };

  private showInversionNoticeOnce(): void {
    if (this._sessionInversionNoticeShown) return;
    this._sessionInversionNoticeShown = true;
    this._noticeFactory(strings.notices.inversionDetectedAndFixed, 8000);
  }

  // An automatic pass reports a property it could not write (a parent that is
  // not a group, a group or list in the value's place) once per session: the
  // notice arrives without a user action, and repeating it on every edit of
  // such a note would be noise. An invalid name stays silent here - the
  // settings field shows that error. The manual command reports every skip.
  private showSkipNoticeOnce(file: TFile, skips: PropertySkip[]): void {
    if (this._sessionSkipNoticeShown) return;
    const first = skips.find((skip) => skip.reason !== 'invalid-name');
    if (!first) return;
    this._sessionSkipNoticeShown = true;
    this._noticeFactory(
      t(strings.notices.propertySkippedOnce, {
        file: file.path,
        reason: propertySkipMessage(first),
      }),
      10000,
    );
  }

  // Downloads are recognized by Sync's internal queue. Should a future Obsidian
  // change it, the protection would silently stop working - say so instead,
  // once per session. No timeout: it concerns the user's text, and nobody may
  // be at this device right now.
  private warnIfSyncUnreadable(): void {
    if (this._sessionSyncWarningShown) return;
    if (!this.automaticDatesAllowed() || !isSyncUnreadable(this.app)) return;
    this._sessionSyncWarningShown = true;
    this._noticeFactory(strings.notices.syncNotRecognized, 0);
  }

  // Tells the user, once per session, that the note in front of them was edited
  // on another device and the date of that edit is not set, and how to set it.
  // Only for a clear lag: a device with the plugin may still be sending its own.
  private hintStaleDateOnce(file: TFile): void {
    if (this._sessionStaleDateHintShown) return;
    if (!this.settings.enableAutoUpdate) return;
    const owed = this.hashCache[file.path]?.owed;
    if (!owed) return;
    if (this.ignoreReasonByPath(file) !== null) return;
    // Not now, but the note may stay open: look again later. While the note is
    // settling or a revision is queued the command would refuse, so advising it
    // would be wrong.
    const settlesIn = this.settlesIn(file);
    if (
      settlesIn > 0 ||
      this.bulkRunning ||
      this.isPaused() ||
      isRevisionQueued(this.app, file.path)
    ) {
      this.scheduleStaleDateHint(settlesIn || SYNC_SETTLE_MS);
      return;
    }

    // The metadata cache can lag behind the download; a value other than the
    // recorded one proves nothing either way, so stay silent.
    const cached: Record<string, unknown> | undefined =
      this.app.metadataCache.getFileCache(file)?.frontmatter;
    const value = readTarget(cached, this.propertyPaths().updated).value as
      string | number | null | undefined;
    if ((value == null ? null : String(value)) !== owed.seen) return;
    // A note with no date (an empty one counts as none) has no lag to weigh.
    if (value) {
      const lag = this.updatedLagSec(value, owed.at) ?? 0;
      if (lag <= STALE_DATE_HINT_SEC + this.settings.minSecondsBetweenSaves) {
        return;
      }
    }

    this._sessionStaleDateHintShown = true;
    // No timeout: the note may sit open on a device nobody is looking at.
    this._noticeFactory(
      t(strings.notices.syncedNoteKeptDate, {
        file: file.path,
        command: strings.commands.updateCurrentFile,
      }),
      0,
    );
  }

  // For a note that is already open, `file-open` never fires: look again once
  // the note has been quiet long enough for the command to accept it. One timer
  // is enough, since only the active note can get the hint; it stops by itself
  // when that note is owed nothing.
  private scheduleStaleDateHint(delayMs = SYNC_SETTLE_MS): void {
    if (this._sessionStaleDateHintShown || this._staleDateHintTimer !== null) {
      return;
    }
    this._staleDateHintTimer = window.setTimeout(() => {
      this._staleDateHintTimer = null;
      const file = this.app.workspace.getActiveFile();
      if (file) this.hintStaleDateOnce(file);
    }, delayMs);
  }

  parseDate(input: number | string): Date | undefined {
    if (typeof input === 'string') {
      try {
        const options = this.settings.timezone
          ? { in: tz(this.settings.timezone) }
          : {};
        const parsedDate = parse(
          input,
          this.settings.dateFormat,
          new Date(),
          options,
        );

        if (isNaN(parsedDate.getTime())) {
          this.log('NAN DATE', parsedDate);
          return undefined;
        }

        return parsedDate;
      } catch (e) {
        this.logError('parseDate error:', e);
        return undefined;
      }
    }
    const date = epochNumberToDate(input);
    if (isNaN(date.getTime())) {
      this.log('NAN DATE from numeric input', input);
      return undefined;
    }
    return date;
  }

  formatDate(input: Date): string | number | undefined {
    const options = this.settings.timezone
      ? { in: tz(this.settings.timezone) }
      : {};
    try {
      const output = format(input, this.settings.dateFormat, options);
      // Returning a number (not string) causes processFrontMatter to write
      // unquoted YAML: `updated: 1712930400` instead of `updated: "1712930400"`.
      if (/^\d+$/.test(output) && this.settings.enableNumberProperties) {
        return parseInt(output);
      }
      return output;
    } catch (e) {
      this.logError('formatDate error:', this.settings.dateFormat, e);
      return undefined;
    }
  }

  async onload() {
    this.log('loading plugin IN DEV');

    await this.loadSettings();

    this.setupOnEditHandler();
    // Obsidian fires `create` for EVERY existing file while the vault loads
    // (Vault.on('create') typings). Registering after layout-ready keeps
    // startup from arming a new-file window per note in the vault. Runs the
    // callback at once when the layout is already ready (plugin enabled later).
    this.app.workspace.onLayoutReady(() => {
      this.setupCreateHandler();
      this.warnIfSyncUnreadable();
    });
    this.setupFileOpenHandler();
    this.setupStatusBar();
    this.setupCommands();

    this.settingsTab = new FrontmatterDateManagerSettingsTab(this.app, this);
    this.addSettingTab(this.settingsTab);

    if (this.settings.enableContentHashCheck) {
      this.app.workspace.onLayoutReady(() => {
        this.garbageCollectHashCache();
        if (this.settings.enableAutoPopulateCache) {
          void this.autoPopulateHashCache();
        }
      });
    }
  }

  private async autoPopulateHashCache(): Promise<void> {
    const allFiles = this.app.vault.getMarkdownFiles();
    const uncached = allFiles.filter((f: TFile) => !this.hashCache[f.path]);

    if (uncached.length === 0) return;

    this.log(`Auto-populating hash cache for ${uncached.length} files`);

    const BATCH_SIZE = 50;
    for (let i = 0; i < uncached.length; i += BATCH_SIZE) {
      const batch = uncached.slice(i, i + BATCH_SIZE);
      for (const file of batch) {
        try {
          await this.populateCacheForFileDirect(file);
        } catch (e) {
          this.log('Error hashing file during auto-populate:', file.path, e);
        }
      }
      if (i + BATCH_SIZE < uncached.length) {
        await new Promise((resolve) => window.setTimeout(resolve, 0));
      }
    }

    this.evictOldestCacheEntries();
    this.markHashCacheDirty();
    await this.flushHashCache();
    this.log('Auto-populate complete');
  }

  setupStatusBar() {
    this.statusBarEl = this.addStatusBarItem();
    this.statusBarEl.addClass('frontmatter-date-manager-status');
    this.statusBarEl.setAttribute('aria-label', strings.statusBar.tooltip);
    this.statusBarEl.onClickEvent(() => {
      void this.setAutomaticDates(!this.settings.enableAutoUpdate);
    });
    this.updateStatusBar();
  }

  // The status bar is shared by every plugin, so its text carries the short
  // "FDM" prefix to say whose indicator it is. The persistent off state wins
  // over the timed pause: a pause is meaningless while automatic dates are off.
  updateStatusBar() {
    let text: string;
    let active = false;
    if (!this.settings.enableAutoUpdate) {
      text = strings.statusBar.off;
    } else if (this.isPaused()) {
      const remaining = Math.ceil((this._pausedUntil - Date.now()) / 60000);
      text = t(strings.statusBar.pausedWithMinutes, { remaining });
    } else {
      text = strings.statusBar.on;
      active = true;
    }
    const mode = this.settings.statusBarMode;
    const visible = mode === 'always' || (mode !== 'never' && !active);
    this.statusBarEl.setText(visible ? text : '');
    this.statusBarEl.toggleClass(
      'frontmatter-date-manager-status-hidden',
      !visible,
    );
  }

  // The single gate for automatic writes: the "Automatic dates" master switch
  // plus the timed pause. Checked when an event arrives AND again when queued
  // work executes (handleFileChange, handleFileOpen), so switching off or
  // pausing stops writes already waiting on a debounce/retry timer, not just
  // future events. Deliberately no catch-up when it turns back on: a skipped
  // pass does not refresh the hash, so the note's next edit still detects the
  // change.
  automaticDatesAllowed(): boolean {
    return this.settings.enableAutoUpdate && !this.isPaused();
  }

  private isPaused(): boolean {
    return this._pausedUntil > 0 && Date.now() < this._pausedUntil;
  }

  // One write funnel for the master switch outside the settings tab (status
  // bar click, toggle command). Refreshes the declarative settings tree too:
  // it is a snapshot, so without update() an open settings tab keeps showing
  // the old toggle position.
  async setAutomaticDates(enabled: boolean): Promise<void> {
    this.settings.enableAutoUpdate = enabled;
    this.onAutomaticDatesChanged();
    this.settingsTab?.update();
    await this.saveSettings();
  }

  // Side effects of a master-switch change, shared with the settings tab's
  // setControlValue funnel. An armed rename suppression holds a snapshot taken
  // while automatic dates were on - drop it so "off" takes effect at once.
  onAutomaticDatesChanged(): void {
    if (!this.settings.enableAutoUpdate) this.cancelRenameSuppression();
    this.updateStatusBar();
  }

  setupCommands() {
    this.addCommand({
      id: 'update-timestamps-current-file',
      name: strings.commands.updateCurrentFile,
      checkCallback: (checking: boolean) => {
        const file = this.app.workspace.getActiveFile();
        if (file) {
          if (!checking) {
            // Through the lock, not handleFileChange directly - the command
            // must never run concurrently with an in-flight automatic pass on
            // the same file. No view.save() flush either: with several leaves
            // on one file flushing one proves nothing about the others, and it
            // would write the user's content without being asked.
            this.processFileWithLock(file, 'manual')
              .then((result) => {
                if (result.status === 'ok') {
                  // Every property the pass left unwritten gets its own line
                  // with the reason; "already up to date" would be false then.
                  const skips = (result.skipped ?? []).map(propertySkipMessage);
                  const status = result.wrote
                    ? strings.notices.timestampsUpdated
                    : result.deferred
                      ? strings.notices.timestampsUpdateScheduled
                      : result.blocked === 'excalidraw'
                        ? strings.notices.excalidrawHasUnsavedChanges
                        : skips.length > 0
                          ? null
                          : strings.notices.timestampsAlreadyCurrent;
                  new Notice(
                    [status, ...skips]
                      .filter((line) => line !== null)
                      .join('\n'),
                  );
                } else if (result.status === 'ignored') {
                  // refuseJustArrived has already said why.
                  if (result.reason !== 'just-arrived') {
                    new Notice(ignoreReasonToNotice(result.reason));
                  }
                } else {
                  // handleFileChange already shows a detailed Notice for
                  // malformed YAML; for any other failure surface the real
                  // reason instead of pointing at a console that is empty in
                  // production (logError is a no-op there).
                  const err = result.error;
                  if (!(
                    err instanceof Error && err.name === 'YAMLParseError'
                  )) {
                    new Notice(
                      t(strings.notices.failedToUpdateWithReason, {
                        reason: errorToMessage(err),
                      }),
                    );
                  }
                }
              })
              .catch(() => {
                new Notice(strings.notices.failedToUpdate);
              });
          }
          return true;
        }
        return false;
      },
    });

    this.addCommand({
      id: 'toggle-auto-update',
      name: strings.commands.toggleAutomaticDates,
      callback: () => {
        const enabled = !this.settings.enableAutoUpdate;
        void this.setAutomaticDates(enabled);
        new Notice(
          enabled
            ? strings.notices.automaticDatesOn
            : strings.notices.automaticDatesOff,
        );
      },
    });

    this.addCommand({
      id: 'pause-auto-update',
      name: strings.commands.pauseAutomaticDates,
      callback: () => {
        // Pausing something that is already off would do nothing, and its
        // later "resumed" notice would claim the opposite of the real state.
        if (!this.settings.enableAutoUpdate) {
          new Notice(strings.notices.nothingToPause);
          return;
        }
        const PAUSE_MINUTES = 5;
        this._pausedUntil = Date.now() + PAUSE_MINUTES * 60 * 1000;
        this.updateStatusBar();
        new Notice(
          t(strings.notices.automaticDatesPausedForMinutes, {
            minutes: PAUSE_MINUTES,
          }),
        );

        if (this._pauseResumeTimer) window.clearTimeout(this._pauseResumeTimer);
        if (this._pauseCountdownTimer)
          window.clearInterval(this._pauseCountdownTimer);

        this._pauseCountdownTimer = this.registerInterval(
          window.setInterval(() => {
            this.updateStatusBar();
          }, 30_000),
        );

        this._pauseResumeTimer = window.setTimeout(
          () => {
            this._pauseResumeTimer = null;
            this._pausedUntil = 0;
            if (this._pauseCountdownTimer) {
              window.clearInterval(this._pauseCountdownTimer);
              this._pauseCountdownTimer = null;
            }
            this.updateStatusBar();
            // Unsolicited (fires minutes later), so the text names the plugin.
            // Skipped when automatic dates were switched off meanwhile.
            if (this.settings.enableAutoUpdate) {
              new Notice(strings.notices.automaticDatesResumed);
            }
          },
          PAUSE_MINUTES * 60 * 1000,
        );
      },
    });
  }

  recompileFilterRules(): void {
    const { rules } = parseFilterRules(this.settings.filterRules ?? '');
    this._compiledRules = rules;
  }

  getCompiledRules(): FilterRule[] {
    return this._compiledRules;
  }

  hashString(str: string): string {
    return sha256(str);
  }

  stripFrontmatter(content: string): string {
    const match = content.match(/^---\r?\n(?:[\s\S]*?\r?\n)?---\r?\n?/);
    return match ? content.slice(match[0].length) : content;
  }

  getContentForHashing(fileContent: string): string {
    const mode = this.settings.hashTrackingMode ?? 'body';

    if (mode === 'body') {
      return this.stripFrontmatter(fileContent);
    }

    const fmMatch = fileContent.match(/^---\r?\n([\s\S]*?\r?\n)?---\r?\n?/);
    if (!fmMatch) {
      return mode === 'frontmatter' ? '' : fileContent;
    }

    const frontmatterBlock = fmMatch[1] ?? '';
    const body = fileContent.slice(fmMatch[0].length);

    // Exclude created/updated keys from hash to prevent infinite loop:
    // plugin writes timestamp -> hash changes -> plugin detects change -> writes again.
    //
    // A name without `>` goes through the original flat line filter exactly as
    // before - its output must stay byte-identical, or every note tracked in
    // frontmatter/both mode would hash differently after an update and get a
    // spurious re-stamp. A nested path (`meta > updated`) is removed by a
    // second, indentation-aware pass instead; an invalid path excludes nothing
    // (the plugin never writes to it either).
    const excludedKeys = new Set<string>();
    const excludedPaths: string[][] = [];
    const exclude = (name: string) => {
      if (!name.includes(PATH_SEPARATOR)) {
        const trimmed = name.trim();
        if (trimmed) excludedKeys.add(trimmed);
        return;
      }
      const parsed = parsePropertyPath(name);
      if (parsed.ok) excludedPaths.push(parsed.segments);
    };
    exclude(this.settings.headerCreated);
    exclude(this.settings.headerUpdated);
    exclude(this.settings.headerLastViewed ?? 'viewed');
    // The edit-activity counter is plugin-managed too; exclude its configured key
    // UNCONDITIONALLY (regardless of countUpdatesEnabled). Two reasons: (1) the
    // counter's own write must never re-dirty the tracked hash, or it would drive
    // a self-amplifying increment loop under frontmatter/both mode; (2) gating the
    // exclusion on the enabled flag made toggling the counter on/off flip whether
    // the key is hashed - a one-time spurious `updated` re-stamp on already-counted
    // notes. Always excluding a key the plugin owns keeps the toggle hash-neutral.
    exclude(this.settings.headerUpdateCount ?? '');
    for (const key of this.settings.frontmatterHashExcludeKeys ?? []) {
      exclude(key);
    }

    const filteredFrontmatter = removeNestedKeyLines(
      this.filterFrontmatterKeys(frontmatterBlock, excludedKeys),
      excludedPaths,
    );

    if (mode === 'frontmatter') {
      return filteredFrontmatter;
    }

    return filteredFrontmatter + body;
  }

  // Line-by-line YAML key filter. The regex intentionally supports Unicode
  // (CJK, Cyrillic) and dotted keys (app.version). skipCurrent carries forward
  // to skip continuation lines of multi-line YAML values (arrays, nested objects).
  private filterFrontmatterKeys(
    frontmatter: string,
    excludedKeys: Set<string>,
  ): string {
    if (excludedKeys.size === 0) return frontmatter;

    const lines = frontmatter.split(/\r?\n/);
    const result: string[] = [];
    let skipCurrent = false;

    for (const line of lines) {
      const keyMatch = line.match(/^([^\s:][^:]*?)\s*:/);
      if (keyMatch) {
        skipCurrent = excludedKeys.has(keyMatch[1]!);
      } else if (/^\S/.test(line) && line.trim().length > 0) {
        skipCurrent = false;
      }

      if (!skipCurrent) {
        result.push(line);
      }
    }

    return result.join('\n');
  }

  // ---------------------------------------------------------------------------
  // Revisions brought by Obsidian Sync (issue #34)
  //
  // Sync uploads a note without saying which revision it was based on. A date
  // written into a note that has just been downloaded therefore goes back as a
  // new revision of the OLD text, and can win over what is being typed on the
  // other device. So a downloaded revision is adopted as it is: no `updated`, no
  // `created`, no counter, no post-update command.
  //
  // A download is proven only by its content: the file's raw bytes hash to a
  // revision waiting in Sync's queue (see obsidianSync.ts). The comparison runs
  // at once, in the `modify` event, because Sync drops the queue entry long
  // before the 2 s debounce ends.
  // ---------------------------------------------------------------------------

  // Called synchronously for every `modify`, whether or not automatic dates are
  // on: a pass queued earlier, or the manual command, may still meet the note.
  //
  // `created`: the note is new on this device. It is not read then - a first sync
  // brings the whole vault -, the revision is only remembered.
  private trackIncomingRevision(file: TFile, created = false): void {
    this.warnIfSyncUnreadable();
    const candidates = pendingRevisions(this.app, file.path);
    if (candidates.length === 0) {
      this.incoming.delete(file);
      return;
    }
    // An attachment or an excluded note is not read either. The revision is
    // remembered all the same: the note can be moved to a tracked folder before
    // its pass runs. Whichever pass comes first makes the comparison.
    const skip = created || this.ignoreReasonByPath(file) !== null;
    const revision: IncomingRevision = {
      candidates,
      receivedAt: Date.now(),
      state: skip ? 'unverified' : 'checking',
      check: Promise.resolve(),
    };
    this.incoming.set(file, revision);
    if (!skip) revision.check = this.checkIncomingRevision(file, revision);
  }

  // readBinary, not read: Obsidian strips a byte order mark from text, while
  // Sync hashes the bytes as they are. The read joins the adapter's queue behind
  // Sync's own write.
  private async checkIncomingRevision(
    file: TFile,
    revision: IncomingRevision,
  ): Promise<void> {
    let bytes: ArrayBuffer;
    try {
      bytes = await this.app.vault.readBinary(file);
    } catch (e) {
      this.logError('Could not verify a synced revision:', file.path, e);
      revision.state = 'unverified';
      return;
    }
    // A newer event has made this revision irrelevant, or the plugin is gone:
    // the cache and its flush timer must not be touched after an unload.
    if (this.unloaded || this.incoming.get(file) !== revision) return;
    // Synchronous from here on: an await would let a local edit slip in between
    // the comparison and its consequences.
    const hash = sha256(bytes);
    const match = revision.candidates.find((item) => item.hash === hash);
    revision.state = match ? 'adopted' : 'differs';
    if (match) this.adoptRevision(file, bytes, match.mtime, revision);
  }

  // Waits for the comparison of the file with the revision Sync brought, and
  // makes the one that was not made at the event or failed then. Everything that
  // writes into the note or records its hash goes through here first: both make
  // the plugin forget an uncompared revision, and the time of the edit with it.
  private async compareIncoming(
    file: TFile,
  ): Promise<IncomingRevision | undefined> {
    const revision = this.incoming.get(file);
    if (!revision) return undefined;
    await revision.check;
    if (
      revision.state === 'unverified' &&
      this.incoming.get(file) === revision
    ) {
      revision.check = this.checkIncomingRevision(file, revision);
      await revision.check;
    }
    return revision;
  }

  private adoptRevision(
    file: TFile,
    bytes: ArrayBuffer,
    editedAt: number,
    revision: IncomingRevision,
  ): void {
    // A command waiting for its turn was given for the text this revision has
    // replaced: end it here, or its timer would write into the new one later.
    if (this.manualPending.delete(file.path)) this.refuseJustArrived();

    // TextDecoder drops a byte order mark, exactly like Vault.read.
    const content = new TextDecoder().decode(bytes).trim();
    if (content.length === 0) return;
    if (
      !(this.settings.trackExcalidraw ?? true) &&
      this.isExcalidrawFile(file, content)
    ) {
      return;
    }

    const hash = this.hashString(this.getContentForHashing(content));
    this.arrivals.set(file, { at: revision.receivedAt, hash });
    const previous = this.hashCache[file.path];
    // A note with a byte order mark gets a second properties block from any
    // write, so the plugin must not invite one: no date is owed there.
    const updated = hasByteOrderMark(bytes) ? null : this.readUpdated(content);
    let owed: OwedDate | undefined;
    if (updated && previous?.hash === hash) {
      // Only properties changed: nothing new to date. An earlier debt stands
      // until `updated` changes, whoever changes it.
      if (previous.owed?.seen === updated.seen) owed = previous.owed;
    } else if (updated && this.isUpdatedStale(updated.value, editedAt)) {
      owed = { at: editedAt, seen: updated.seen };
    }
    this.setHashCacheEntry(file.path, hash, owed);
    this.evictOldestCacheEntries();
    this.markHashCacheDirty();
    if (owed) this.scheduleStaleDateHint();
  }

  // `updated` as the note's own text holds it - the metadata cache lags behind a
  // download. null when the plugin does not manage it, or could not write it
  // there (see PropertySkip), or the block is malformed.
  private readUpdated(
    content: string,
  ): { value: string | number | null; seen: string | null } | null {
    if (!(this.settings.enableModifiedTime ?? true)) return null;
    const target = this.propertyPaths().updated;
    if (!target.path) return null;
    try {
      const info = getFrontMatterInfo(content);
      const parsed: unknown = info.exists ? parseYaml(info.frontmatter) : null;
      const read = readTarget(
        parsed as Record<string, unknown> | null | undefined,
        target,
      );
      if (read.skip) return null;
      const value = (read.value ?? null) as string | number | null;
      return { value, seen: value === null ? null : String(value) };
    } catch {
      return null;
    }
  }

  // Seconds `updated` is behind an edit; null when that cannot be told: the
  // value is unreadable, or already reads the way the plugin would write it
  // (compared raw first, as in computeFrontmatterUpdates: a format without a
  // time of day, or an all-digit one, says nothing once parsed).
  private updatedLagSec(value: string | number, editedAt: number) {
    if (String(this.formatDate(new Date(editedAt))) === String(value)) {
      return null;
    }
    const date = this.parseDate(value);
    return date ? (editedAt - date.getTime()) / 1000 : null;
  }

  private isUpdatedStale(
    value: string | number | null,
    editedAt: number,
  ): boolean {
    if (!value) return true;
    return (this.updatedLagSec(value, editedAt) ?? 0) > FRESHNESS_SEC;
  }

  // The owed date the manual command may write now: the tracked text is still
  // the one that arrived, and nobody has set `updated` since.
  private owedDateFor(file: TFile, content: string): number | undefined {
    const owed = this.hashCache[file.path]?.owed;
    if (!owed || !this.matchesCachedHash(file, content)) return undefined;
    const updated = this.readUpdated(content);
    if (updated?.seen !== owed.seen) return undefined;
    return this.isUpdatedStale(updated.value, owed.at) ? owed.at : undefined;
  }

  // How long until the note counts as settled, in milliseconds; 0 when it does.
  private settlesIn(file: TFile): number {
    const at = this.arrivals.get(file)?.at;
    if (at === undefined) return 0;
    return Math.max(0, SYNC_SETTLE_MS - (Date.now() - at));
  }

  /**
   * Whether somebody may be typing in this note on another device: Obsidian Sync
   * brought it less than a minute ago, or a newer revision is on its way. For
   * bulk writes and the last-opened date, which leave such a note alone.
   */
  isArriving(file: TFile): boolean {
    const revision = this.incoming.get(file);
    return (
      this.settlesIn(file) > 0 ||
      (revision !== undefined &&
        revision.state !== 'differs' &&
        Date.now() - revision.receivedAt < SYNC_SETTLE_MS) ||
      isRevisionQueued(this.app, file.path)
    );
  }

  // Whether this very text arrived less than a minute ago. A local edit on top
  // of it does not match.
  private hasJustArrived(file: TFile, content: string): boolean {
    return (
      this.settlesIn(file) > 0 &&
      this.arrivals.get(file)?.hash ===
        this.hashString(this.getContentForHashing(content))
    );
  }

  private setHashCacheEntry(path: string, hash: string, owed?: OwedDate): void {
    const entry: HashCacheEntry = { hash, lastAccessed: Date.now() };
    if (owed) entry.owed = owed;
    this.hashCache[path] = entry;
  }

  // The reasons that need nothing but the path and the metadata cache - checked
  // before any file is read.
  private ignoreReasonByPath(file: TFile): IgnoreReason | null {
    if (!file.path) return 'no-path';
    if (file.extension !== 'md') return 'not-markdown';
    // Canvas files are created as 'Canvas.md',
    // so the plugin will update "frontmatter" and break the file when it gets created
    if (file.name.toLowerCase() === 'canvas.md') return 'canvas';

    // Excalidraw drawings are tracked by default (they are regular Markdown
    // notes); the toggle is the one-click opt-out. A glob filter rule is not a
    // substitute for it: the `.excalidraw.md` suffix is an Excalidraw setting,
    // while the frontmatter marker is how Excalidraw itself classifies files.
    //
    // Only the CACHED classification is consulted here. A cache miss is
    // resolved by the callers from the file text instead of guessing: guessing
    // "drawing" would silently stop dating an ordinary note that Obsidian has
    // not indexed yet.
    if (
      !(this.settings.trackExcalidraw ?? true) &&
      this.classifyExcalidraw(file) === 'drawing'
    ) {
      return 'excalidraw';
    }

    if (
      this._compiledRules.length > 0 &&
      isFileExcluded(file.path, this._compiledRules)
    ) {
      return 'filter-rule';
    }
    return null;
  }

  async shouldFileBeIgnored(
    file: TFile,
    options?: { skipHashCheck?: boolean },
  ): Promise<
    | { ignored: true; reason: IgnoreReason }
    | { ignored: false; fileContent: string }
  > {
    const byPath = this.ignoreReasonByPath(file);
    if (byPath !== null) return { ignored: true, reason: byPath };

    // All path-based checks passed - now read the file
    const fileContent = (await this.app.vault.read(file)).trim();

    if (fileContent.length === 0) {
      return { ignored: true, reason: 'empty' };
    }

    // Cache-miss resolution for the opt-out: now that the text is in hand, the
    // marker can be read directly instead of trusting an index that has not
    // caught up yet.
    if (
      !(this.settings.trackExcalidraw ?? true) &&
      this.isExcalidrawFile(file, fileContent)
    ) {
      return { ignored: true, reason: 'excalidraw' };
    }

    if (!options?.skipHashCheck && this.isContentUnchanged(file, fileContent)) {
      this.log('Ignoring file - SHA is the same');
      return { ignored: true, reason: 'unchanged' };
    }

    return { ignored: false, fileContent };
  }

  // True when change detection is on and the tracked content still hashes to
  // the cached value, i.e. nothing changed since the plugin last looked. A
  // missing cache entry is NOT "unchanged" (an unprocessed edit may be
  // pending). Shared by shouldFileBeIgnored and the manual command's
  // fill-missing path.
  private isContentUnchanged(file: TFile, fileContent: string): boolean {
    if (!this.settings.enableContentHashCheck) return false;
    return this.matchesCachedHash(file, fileContent);
  }

  // The comparison alone, whatever the change-detection switch says: an adopted
  // revision is recorded in the cache with the switch off, too.
  private matchesCachedHash(file: TFile, fileContent: string): boolean {
    const entry = this.hashCache[file.path];
    if (!entry) return false;
    entry.lastAccessed = Date.now();
    const sha = this.hashString(this.getContentForHashing(fileContent));
    return sha === entry.hash;
  }

  shouldUpdateValue(currentMtime: Date, updateHeader: Date): boolean {
    const nextUpdate = add(updateHeader, {
      seconds: this.settings.minSecondsBetweenSaves,
    });
    return isAfter(currentMtime, nextUpdate);
  }

  // A drawing is a note whose frontmatter carries a truthy `excalidraw-plugin`
  // marker - the exact check Excalidraw's own FileManager.isExcalidrawFile
  // performs (its `.excalidraw`-extension branch is unreachable here: the
  // extension gate above admits only .md files). Read from metadataCache
  // directly instead of the ExcalidrawAutomate global so classification is
  // sync, unit-testable, and independent of whether/when the Excalidraw plugin
  // loads.
  //
  // Three-valued on purpose. A metadataCache MISS ('unknown') is NOT "not a
  // drawing": right after startup, or for a file Obsidian has not indexed yet,
  // the marker is invisible - and treating that as "ordinary note" would let
  // the `viewed` stamp (the one write aimed at an idle drawing) or a
  // toggle-off write through. Callers resolve 'unknown' explicitly: from the
  // file text when they have it (isExcalidrawContent), or by failing closed.
  classifyExcalidraw(file: TFile): 'drawing' | 'not-drawing' | 'unknown' {
    const cache = this.app.metadataCache.getFileCache(file);
    if (!cache) return 'unknown';
    const frontmatter: Record<string, unknown> | undefined = cache.frontmatter;
    return frontmatter?.[EXCALIDRAW_FRONTMATTER_KEY]
      ? 'drawing'
      : 'not-drawing';
  }

  // Resolve an 'unknown' classification from the raw file text: the same
  // truthy-marker rule, applied to the frontmatter block. Deliberately
  // conservative - a key with an empty value is not a drawing, exactly like
  // the cached check.
  isExcalidrawContent(fileContent: string): boolean {
    const fm = fileContent.match(/^---\r?\n([\s\S]*?\r?\n)?---/);
    if (!fm?.[1]) return false;
    for (const line of fm[1].split(/\r?\n/)) {
      const match = line.match(
        new RegExp(`^${EXCALIDRAW_FRONTMATTER_KEY}\\s*:\\s*(.*)$`),
      );
      if (match) {
        const value = (match[1] ?? '').trim().replace(/^["']|["']$/g, '');
        return value.length > 0 && value !== 'false' && value !== 'null';
      }
    }
    return false;
  }

  // True when this file is known to be an Excalidraw drawing. `fileContent`
  // resolves a metadataCache miss precisely; without it an unindexed file is
  // treated as a drawing (fail closed) - the caller is about to skip a write,
  // and a skipped write is always recoverable.
  isExcalidrawFile(file: TFile, fileContent?: string): boolean {
    const classified = this.classifyExcalidraw(file);
    if (classified !== 'unknown') return classified === 'drawing';
    return fileContent === undefined
      ? true
      : this.isExcalidrawContent(fileContent);
  }

  async getAllFilesPossiblyAffected(options?: { skipHashCheck?: boolean }) {
    const allFiles = this.app.vault.getMarkdownFiles();
    const result = [];

    for (const file of allFiles) {
      const check = await this.shouldFileBeIgnored(file, options);
      if (!check.ignored) {
        result.push(file);
      }
    }

    return result;
  }

  async populateCacheForFile(file: TFile, content?: string): Promise<void> {
    await this.populateCacheForFileDirect(file, content);
    this.evictOldestCacheEntries();
    this.markHashCacheDirty();
  }

  // Keeps an owed date: a new hash is recorded for many reasons (a bulk write, a
  // rename's link rewrite, a rebuild), and none of them sets `updated`. A date
  // set by anyone is noticed by its value (see OwedDate.seen).
  async populateCacheForFileDirect(
    file: TFile,
    content?: string,
  ): Promise<void> {
    if (isOutsideVault(file.path)) return;
    // Let a revision being verified record itself first, or its text would be
    // mistaken for one the plugin already knows.
    await this.compareIncoming(file);
    const fileContent = content ?? (await this.app.vault.read(file)).trim();
    this.setHashCacheEntry(
      file.path,
      this.hashString(this.getContentForHashing(fileContent)),
      this.hashCache[file.path]?.owed,
    );
  }

  // Where the four plugin-managed properties are written - the single
  // write-boundary view of the configured names. A path is null when nothing
  // may be written there: the name is blank or not a valid path, or
  // (defense-in-depth - sanitizeSettings and the settings form already prevent
  // it) one date name is a group another writes into (`meta` and
  // `meta > updated`), where the longer one is dropped, as sanitizeSettings
  // resets it. Two date names that are EQUAL stay allowed: the form rejects
  // new ones, but a stored configuration keeps working as it always has.
  //
  // The counter is null when it is off, or when it equals or nests with ANY of
  // the three date names - enabled or not, because the inversion fix can write
  // a disabled date and last-viewed can be re-enabled later. sanitizeSettings
  // disables it on the same rule, so the setting never reads as enabled while
  // this boundary silently refuses it.
  propertyPaths(): Record<
    'created' | 'updated' | 'viewed' | 'counter',
    PropertyTarget
  > {
    const target = (raw: string): PropertyTarget => {
      const parsed = parsePropertyPath(raw);
      return parsed.ok
        ? {
            name: formatPropertyPath(parsed.segments),
            path: parsed.segments,
            invalid: false,
          }
        : {
            name: raw.trim(),
            path: null,
            invalid: parsed.reason === 'empty-segment',
          };
    };
    const created = target(this.settings.headerCreated);
    const updated = target(this.settings.headerUpdated);
    const viewed = target(this.settings.headerLastViewed ?? 'viewed');
    const datePaths = [created.path, updated.path, viewed.path];

    const dates = [created, updated, viewed];
    for (let i = 0; i < dates.length; i++) {
      for (let j = i + 1; j < dates.length; j++) {
        const a = dates[i]!;
        const b = dates[j]!;
        if (a.path && b.path && pathConflict(a.path, b.path) === 'prefix') {
          if (a.path.length > b.path.length) a.path = null;
          else b.path = null;
        }
      }
    }

    const counter = target(this.settings.headerUpdateCount ?? '');
    const counterPath = counter.path;
    if (
      this.settings.countUpdatesEnabled !== true ||
      (counterPath !== null &&
        datePaths.some(
          (p) => p !== null && pathConflict(p, counterPath) !== null,
        ))
    ) {
      counter.path = null;
    }

    return { created, updated, viewed, counter };
  }

  // Every Markdown editor view currently showing this file. Deferred/unloaded
  // leaves are skipped naturally: their view is not a MarkdownView instance.
  private markdownViewsFor(file: TFile): MarkdownView[] {
    const views: MarkdownView[] = [];
    for (const leaf of this.app.workspace.getLeavesOfType('markdown')) {
      if (
        leaf.view instanceof MarkdownView &&
        leaf.view.file?.path === file.path
      ) {
        views.push(leaf.view);
      }
    }
    return views;
  }

  // Even a frontmatter-only reload closes Obsidian's native cell editor
  // after autosave has cleared dirty. Scope focus to this file's panes.
  private hasFocusedTable(file: TFile): boolean {
    return this.markdownViewsFor(file).some((view) =>
      view.contentEl.querySelector('.cm-table-widget:focus-within'),
    );
  }

  // True when ANY editor view of this file holds unsaved changes. Obsidian's
  // TextFileView reacts to a vault write of its own file by 3-way-merging the
  // new content into the live buffer (fuzzy diff-match-patch) and showing
  // "<file> has been modified externally, merging changes automatically" - and
  // that branch is gated on the view's `dirty` flag, never on mtime. So the
  // plugin must not call processFrontMatter while any leaf showing the file is
  // dirty; EVERY matching leaf is checked because one can be clean while
  // another holds unsaved changes.
  //
  // `dirty` has no public typings - it is read through an `unknown` cast, the
  // established pattern for internal APIs here (see app.commands). The guard
  // fails CLOSED: when `dirty` is not a boolean (API drift), fall back to
  // comparing the buffer with the file on disk, and treat an unreadable buffer
  // as unsafe. A delayed stamp is recoverable; a merge into the user's live
  // buffer is not.
  async hasUnsavedEditorChanges(file: TFile): Promise<boolean> {
    for (const view of this.markdownViewsFor(file)) {
      const flag = (view as unknown as { dirty?: unknown }).dirty;
      if (typeof flag === 'boolean') {
        if (flag) return true;
        continue;
      }
      try {
        if (view.getViewData() !== (await this.app.vault.cachedRead(file))) {
          return true;
        }
      } catch {
        return true;
      }
    }
    return false;
  }

  // Excalidraw-side write block. An open drawing view of this file blocks the
  // write unless it is provably mounted, idle, and clean. The danger this
  // guards is NOT the Markdown merge popup: when a drawing had no save for
  // > 5 minutes, Excalidraw reacts to an external vault write with a full
  // reload(true) + clearDirty() (FileManager.modifyEventHandler in
  // obsidian-excalidraw-plugin) - discarding the user's unsaved strokes. A
  // drawing CAN stay dirty that long: Excalidraw skips autosave while a text
  // element / new element / freedraw is active, and autosave can be disabled.
  // A CLEAN open drawing is safe to write to: Obsidian core refreshes the
  // view's buffer (TextFileView.onModify -> loadFileInternal -> setData,
  // verified in obsidian-1.13.7.asar) and Excalidraw only syncs scene
  // elements.
  //
  // isDirty()/semaphores are public members of ExcalidrawView (2.26.4) but not
  // a stable cross-plugin API, so every read goes through `unknown` casts and
  // fails CLOSED on any drift: semaphores missing/malformed, isDirty missing /
  // throwing / returning a non-boolean, or the view not mounted yet
  // (excalidrawAPI null) all count as blocked.
  //
  // Identity first, safety second (issue #22). Fail-closed applies only to a
  // view PROVEN to show this file; a leaf that cannot be tied to any file is
  // skipped, never a block for the whole vault. getLeavesOfType matches on
  // getViewType(), so it also returns leaves with no file and no scene:
  // - a DEFERRED leaf (public `isDeferred`, 1.7.2): every background tab that
  //   was not shown when the layout was restored stays a DeferredView until
  //   the user activates it - for days, not milliseconds;
  // - a ghost pane ("This pane doesn't look like anything to me"), left in
  //   place of a drawing tab when Excalidraw is disabled or fails to load;
  // - a FileView between construction and loadFile() (`file` is null).
  // None of them can lose strokes, and Excalidraw's own modifyEventHandler
  // acts only on views whose `file.path` equals the written file - so a write
  // cannot reach them. ExcalidrawView extends the shared TextFileView (the
  // plugin requires the same `obsidian` module), so `instanceof FileView`
  // holds across plugin bundles.
  private excalidrawWriteBlock(file: TFile): 'dirty' | 'busy' | null {
    for (const leaf of this.app.workspace.getLeavesOfType(
      EXCALIDRAW_VIEW_TYPE,
    )) {
      if (leaf.isDeferred) continue;
      const candidate = leaf.view;
      if (!(candidate instanceof FileView)) continue;
      if (candidate.file?.path !== file.path) continue;

      const view = candidate as unknown as {
        isDirty?: unknown;
        semaphores?: unknown;
        excalidrawAPI?: unknown;
      };

      // Idle must be PROVEN: both semaphores exactly false. `{}` (partial API
      // drift) leaves them undefined - "not true" is not the same as "false",
      // and treating it as idle is exactly the fail-open this guard exists to
      // prevent.
      const sem = view.semaphores;
      if (sem === null || typeof sem !== 'object') return 'dirty';
      const { saving, autosaving } = sem as {
        saving?: unknown;
        autosaving?: unknown;
      };
      if (saving === true || autosaving === true) return 'busy';
      if (saving !== false || autosaving !== false) return 'dirty';

      // Mounted must be proven too: the API is an object, not just non-null.
      const api = view.excalidrawAPI;
      if (api === null || typeof api !== 'object') return 'dirty';

      if (typeof view.isDirty !== 'function') return 'dirty';
      try {
        const dirty = (view.isDirty as () => unknown).call(leaf.view);
        if (dirty !== false) return 'dirty';
      } catch {
        return 'dirty';
      }
    }
    return null;
  }

  // The single write-safety gate every write path consults. 'markdown' means a
  // Markdown editor has unsaved changes or a table still has focus.
  // 'excalidraw' means an open drawing view is dirty/busy/unknown; callers
  // must DROP the pass without a retry timer: Excalidraw can stay dirty for
  // hours, and its own next save fires `modify`, which re-triggers the
  // pipeline (the hash is not refreshed on a blocked pass, so the pending
  // change stays detectable). Public because bulk writes (src/bulk/write.ts)
  // share it.
  async getWriteBlock(file: TFile): Promise<WriteBlock | null> {
    if (
      this.hasFocusedTable(file) ||
      (await this.hasUnsavedEditorChanges(file))
    ) {
      return 'markdown';
    }
    // Second layer (issue #22): a note known NOT to be a drawing never
    // consults Excalidraw views, so a future defect in the leaf scan cannot
    // silently stop dating ordinary notes again. 'unknown' (metadataCache
    // miss) still runs the scan - fail closed. A live drawing view of a file
    // the cache calls 'not-drawing' needs something to have written the file
    // without the marker - a write that already triggers Excalidraw's own
    // reload - or a plain note forced into an Excalidraw view (accepted
    // residual, see CLAUDE.md "Excalidraw drawings").
    if (this.classifyExcalidraw(file) === 'not-drawing') return null;
    const excalidraw = this.excalidrawWriteBlock(file);
    if (excalidraw === 'busy') return 'excalidraw-busy';
    if (excalidraw === 'dirty') return 'excalidraw';
    return null;
  }

  // `fillMissingOnly` (manual command on a note whose content has not changed
  // since the last pass): add a missing `created`/`updated` and nothing else.
  // Without a content change there is no edit to date, so an existing
  // `updated` is kept, the edit counter never moves, no rate-limit retry is
  // scheduled, and the out-of-order fix is not applied (it would rewrite an
  // existing value with no change to justify it - "Find out-of-order dates"
  // stays the explicit tool for that).
  //
  // `owedAt` (with fillMissingOnly): the edit was made on another device at that
  // moment, so `updated` is set to it - and still nothing else is touched.
  //
  // `renamedAt`: the note was renamed at that moment, which leaves its mtime
  // alone. A later edit of the text wins.
  private computeFrontmatterUpdates(
    file: TFile,
    options?: {
      fillMissingOnly?: boolean;
      owedAt?: number;
      renamedAt?: number;
    },
  ): {
    createdValue?: string | number;
    updatedValue?: string | number;
    retryAfterMs?: number;
    // True only when this pass writes `updated` for a real user edit (a Counted
    // edit), NOT for a created-only fill or the inversion-fix service write. The
    // edit-activity counter increments iff this is true - so a service rewrite of
    // `updated` (which sets `updatedValue` with no edit) never moves the counter.
    countedEdit?: boolean;
    // True when the inversion-fix strategy rewrote the candidate values. The
    // caller shows the "detected and fixed" notice AFTER the successful write -
    // never here, or a deferred/failed pass would announce a fix that did not
    // happen. This keeps the compute pure (no user-visible side effects).
    inversionFixed?: boolean;
    // The values before the inversion fix replaced them (set with it).
    unfixed?: {
      createdValue?: string | number;
      updatedValue?: string | number;
    };
    // Properties this pass cannot write (see PropertySkip), read from the
    // metadata cache. The write callback re-checks against the live
    // frontmatter, since the cache can lag behind the file.
    skipped: PropertySkip[];
  } | null {
    const fillMissingOnly = options?.fillMissingOnly === true;
    const paths = this.propertyPaths();
    const createdPath = paths.created.path;
    const updatedPath = paths.updated.path;

    // Blank keys are pre-checked in handleFileChange (-> 'no-date-keys'), so a
    // null return here means exactly one thing: unparseable file timestamps.
    const mTime = this.parseDate(
      Math.max(file.stat.mtime, options?.renamedAt ?? 0),
    );
    const cTime = this.parseDate(file.stat.ctime);

    if (!mTime || !cTime) {
      this.log('Something went wrong, skipping');
      return null;
    }

    const cached: Record<string, unknown> | undefined =
      this.app.metadataCache.getFileCache(file)?.frontmatter;

    const result: {
      createdValue?: string | number;
      updatedValue?: string | number;
      retryAfterMs?: number;
      countedEdit?: boolean;
      inversionFixed?: boolean;
      unfixed?: {
        createdValue?: string | number;
        updatedValue?: string | number;
      };
      skipped: PropertySkip[];
    } = { skipped: [] };

    // A date that can be written reads as its stored value (undefined when
    // absent); one that cannot - a parent that is not a group, a shared group,
    // or a group or list in its place - carries `skip`. Both dates are read
    // whether or not they are enabled, because the inversion fix below needs
    // the pair.
    const readDate = (target: PropertyTarget) => {
      const read = readTarget(cached, target);
      return {
        value: read.value as string | number | undefined,
        skip: read.skip,
      };
    };
    const createdRead = readDate(paths.created);
    const updatedRead = readDate(paths.updated);

    if (this.settings.enableCreateTime) {
      if (createdRead.skip) {
        result.skipped.push(createdRead.skip);
      } else if (createdPath && !createdRead.value) {
        result.createdValue = this.formatDate(cTime);
      }
    }

    if (this.settings.enableModifiedTime ?? true) {
      if (updatedRead.skip) result.skipped.push(updatedRead.skip);
    }
    if (
      (this.settings.enableModifiedTime ?? true) &&
      updatedPath &&
      !updatedRead.skip
    ) {
      const existingUpdated = updatedRead.value;
      const candidate = this.formatDate(mTime);

      if (options?.owedAt !== undefined) {
        result.updatedValue = this.formatDate(new Date(options.owedAt));
      } else if (!existingUpdated) {
        // No prior value: write `updated` for this edit. Falsy 0/'' are treated
        // as "no value" too (pre-existing semantics; both are degenerate as a
        // stored date and converge to a write via the paths below regardless).
        result.updatedValue = candidate;
        if (!fillMissingOnly) result.countedEdit = true;
      } else if (fillMissingOnly) {
        // An existing value is kept: no content change, nothing to date.
      } else if (
        candidate !== undefined &&
        String(candidate) === String(existingUpdated)
      ) {
        // (a) Raw value-identity: the value we would write already equals the
        // on-disk value -> a no-op write. Compared raw (NOT through parseDate) on
        // purpose so all-digit non-epoch formats (e.g. yyyyMMdd) that parseDate
        // misreads as an epoch are still covered. No updatedValue/retryAfterMs/
        // countedEdit -> handleFileChange refreshes the hash and stops.
      } else {
        const currentMTimeOnFile = this.parseDate(existingUpdated);
        if (!currentMTimeOnFile) {
          // Unparseable prior value: overwrite it (never leave garbage).
          result.updatedValue = candidate;
          result.countedEdit = true;
        } else if (
          (mTime.getTime() - currentMTimeOnFile.getTime()) / 1000 <=
          FRESHNESS_SEC
        ) {
          // (b) Freshness (asymmetric/signed): `updated` already covers mtime, or
          // is ahead of it. Preserve the existing value - never clobber a
          // deliberately future-dated value, and absorb sub-FRESHNESS_SEC drift
          // (an accepted precision loss; the value stays at most FRESHNESS_SEC
          // stale, well inside the plugin's tolerance).
        } else if (this.shouldUpdateValue(new Date(), currentMTimeOnFile)) {
          result.updatedValue = candidate;
          result.countedEdit = true;
        } else {
          // Rate-limited: signal the caller to retry after the limit expires
          const nextUpdate = add(currentMTimeOnFile, {
            seconds: this.settings.minSecondsBetweenSaves,
          });
          result.retryAfterMs =
            Math.max(0, nextUpdate.getTime() - Date.now()) + 200;
        }
      }
    }

    // An enabled counter whose name is not a valid path is reported where the
    // count would have moved, like an invalid date name.
    if (
      result.countedEdit === true &&
      this.settings.countUpdatesEnabled === true &&
      paths.counter.invalid
    ) {
      result.skipped.push({ name: paths.counter.name, reason: 'invalid-name' });
    }

    // The out-of-order fix rewrites both dates, so it runs only when both can
    // be written.
    const strategy: InversionFixStrategy =
      this.settings.inversionFixStrategy ?? 'disabled';
    if (
      !fillMissingOnly &&
      strategy !== 'disabled' &&
      createdPath &&
      updatedPath &&
      !createdRead.skip &&
      !updatedRead.skip
    ) {
      const finalCreatedRaw = result.createdValue ?? createdRead.value;
      const finalUpdatedRaw = result.updatedValue ?? updatedRead.value;

      if (finalCreatedRaw != null && finalUpdatedRaw != null) {
        const finalCreated = this.parseDate(finalCreatedRaw);
        const finalUpdated = this.parseDate(finalUpdatedRaw);
        const tolerance = this.settings.inversionToleranceSec ?? 0;
        if (
          finalCreated &&
          finalUpdated &&
          isInversion(finalCreated, finalUpdated, tolerance)
        ) {
          const fixed = applyInversionFix(strategy, {
            created: finalCreated,
            updated: finalUpdated,
            mtime: mTime,
            ctime: cTime,
          });
          const newCreated = this.formatDate(fixed.created);
          const newUpdated = this.formatDate(fixed.updated);
          // Kept so the write can fall back to the ordinary values when the
          // live frontmatter refuses one date of the fixed pair.
          result.unfixed = {
            createdValue: result.createdValue,
            updatedValue: result.updatedValue,
          };
          if (newCreated !== undefined) result.createdValue = newCreated;
          if (newUpdated !== undefined) result.updatedValue = newUpdated;
          result.inversionFixed = true;
        }
      }
    }

    return result;
  }

  async handleFileChange(
    file: TAbstractFile,
    origin: WorkOrigin = 'auto',
  ): Promise<FileChangeResult> {
    if (!isTFile(file)) {
      return { status: 'ignored', reason: 'not-a-file' };
    }

    const stamp = this.renames.get(file);
    if (!stamp?.ready) return this.runPass(file, origin);
    const result = await this.runPass(
      file,
      origin,
      this.countsRenames() ? stamp : undefined,
    );
    const putOff = result.status === 'ok' && result.deferred === true;
    if (!putOff && this.renames.get(file) === stamp) this.renames.delete(file);
    return result;
  }

  // `rename`: the pass dates it, unless something stands in the way - then the
  // note goes without that date.
  private async runPass(
    file: TFile,
    origin: WorkOrigin,
    rename?: RenameStamp,
  ): Promise<FileChangeResult> {
    // Execution-time gate (see automaticDatesAllowed): automatic work queued
    // before the switch went off or the pause started must not write now.
    if (
      origin === 'auto' &&
      (!this.automaticDatesAllowed() || isOutsideVault(file.path))
    ) {
      return { status: 'ignored', reason: 'automatic-dates-off' };
    }

    // Another rename has started a link update since. This note may link to it.
    if (rename && rename.queue !== this.linkUpdateQueue()) {
      this.waitForLinks(file, rename);
      return { status: 'ok', wrote: false, deferred: true };
    }

    // Detect self-triggered modify events: after processFrontMatter writes,
    // the file's mtime is updated. We stored that mtime right after the write
    // and compare here. Skip early to avoid unnecessary file reads and loops.
    // Not for the command on a note that is owed a date: the token says nothing
    // about that date, and the automatic pass still needs it. Nor for a rename,
    // which does not change the mtime.
    const lastMtime = this.lastPluginWriteMtime.get(file.path);
    const owes =
      origin === 'manual' && this.hashCache[file.path]?.owed !== undefined;
    if (!owes && !rename && lastMtime !== undefined) {
      this.lastPluginWriteMtime.delete(file.path);
      if (lastMtime === file.stat.mtime) {
        return { status: 'ok', wrote: false };
      }
    }

    const byPath = this.ignoreReasonByPath(file);
    if (byPath !== null) return { status: 'ignored', reason: byPath };

    // A newer revision of this note is on its way: somebody is typing on another
    // device. A date written now would make Sync give up the download, merge and
    // send the note back over that text. Checked before the file is read, since
    // the wait lasts as long as the download does.
    const queued = () => isRevisionQueued(this.app, file.path);
    if (origin === 'auto' && queued()) {
      this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, origin);
      return { status: 'ok', wrote: false, deferred: true };
    }

    // A revision Obsidian Sync brought: wait for the comparison with the file. An
    // automatic pass leaves the adopted revision alone, and one that cannot be
    // verified as well - without refreshing the hash, so the note's next edit is
    // still detected.
    const revision = await this.compareIncoming(file);
    // Brought by Sync less than a minute before the rename, or since: no date.
    const arrival = this.arrivals.get(file);
    if (rename && arrival && arrival.at > rename.at - SYNC_SETTLE_MS) {
      rename = undefined;
    }
    if (revision) {
      if (this.incoming.get(file) !== revision) {
        return this.overtakenResult(file, origin);
      }
      if (revision.state === 'unverified' || revision.state === 'checking') {
        return origin === 'manual'
          ? this.refuseJustArrived()
          : { status: 'ok', wrote: false };
      }
      if (origin === 'auto' && revision.state === 'adopted' && !rename) {
        return { status: 'ignored', reason: 'unchanged' };
      }
    }
    // Any later event replaces or removes the revision this pass started with.
    // So does a link update started before a rename is dated.
    const overtaken = () =>
      this.incoming.get(file) !== revision ||
      (rename !== undefined && rename.queue !== this.linkUpdateQueue());

    // The manual command must be able to add a missing date even when the
    // content has not changed (e.g. `created` deleted by hand, or never added
    // while automatic dates were off) - the hash gate would stop it before any
    // compute. It therefore skips the gate and, when the content IS unchanged,
    // computes in fill-missing-only mode instead.
    const checkResult = await this.shouldFileBeIgnored(
      file,
      origin === 'manual' || rename ? { skipHashCheck: true } : undefined,
    );
    if (overtaken()) return this.overtakenResult(file, origin);
    if (checkResult.ignored) {
      return { status: 'ignored', reason: checkResult.reason };
    }

    if (rename) {
      // Any write gives a note that starts with a byte order mark a second
      // properties block. Vault.read drops the mark, so look at the bytes.
      const marked = hasByteOrderMark(await this.app.vault.readBinary(file));
      if (overtaken()) return this.overtakenResult(file, origin);
      if (
        marked ||
        // Not indexed yet: its dates are unknown, and would be overwritten.
        !this.app.metadataCache.getFileCache(file) ||
        // Like `viewed`: Excalidraw answers such a write with a full reload.
        this.isExcalidrawFile(file, checkResult.fileContent)
      ) {
        rename = undefined;
        // An edit of the text in the same pass is still dated.
        const edited =
          this.hashCache[file.path] !== undefined &&
          !this.matchesCachedHash(file, checkResult.fileContent);
        if (origin === 'auto' && !edited) {
          return { status: 'ignored', reason: 'unchanged' };
        }
      }
    }

    // The command is an explicit request, but a write into a note that has just
    // arrived is as dangerous as an automatic one: refuse with the reason. A
    // local edit on top of it is dated as usual.
    let owedAt: number | undefined;
    if (origin === 'manual') {
      if (queued() || this.hasJustArrived(file, checkResult.fileContent)) {
        // This pass may carry the pending date of a local edit, too (one timer
        // serves both): the refusal ends the request, not that date.
        if (queued()) this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, 'auto');
        return this.refuseJustArrived();
      }
      if (!rename) owedAt = this.owedDateFor(file, checkResult.fileContent);
    }
    const fillMissingOnly =
      origin === 'manual' &&
      !rename &&
      (owedAt !== undefined ||
        this.isContentUnchanged(file, checkResult.fileContent));

    // Never write while an editor buffer of this file has unsaved changes -
    // Obsidian would merge the write into the live buffer and pop the
    // "modified externally" notice (see hasUnsavedEditorChanges) - or while an
    // open Excalidraw view of it is dirty/busy (an external write into a
    // drawing idle > 5 min triggers Excalidraw's reload(true) + clearDirty(),
    // discarding unsaved strokes; see excalidrawWriteBlock). Placed BEFORE
    // computeFrontmatterUpdates: the compute would be wasted work for a pass
    // that must not write. Neither branch refreshes the hash - the pending
    // change must stay detectable.
    //
    // 'markdown' defers via one coalesced 2 s timer: Obsidian's own autosave
    // clears `dirty` shortly after typing stops. A table can keep focus
    // longer. Never force a write that would interrupt the editor.
    //
    // 'excalidraw-busy' (a save in flight) defers on the same timer - a
    // short-lived state, and the in-flight save's own `modify` may already
    // have been delivered, so waiting for "the next one" could strand the
    // update.
    //
    // 'excalidraw' (dirty, or a state that cannot be established) is dropped
    // WITHOUT a timer: a drawing can stay dirty for hours (autosave pauses
    // during text editing/freedraw and can be disabled entirely), so a
    // fixed-interval retry would read+hash the file forever. Excalidraw's own
    // next save fires `modify`, which re-triggers this pipeline and lands the
    // stamp then.
    const block = await this.getWriteBlock(file);
    if (overtaken()) return this.overtakenResult(file, origin);
    if (block === 'markdown' || block === 'excalidraw-busy') {
      this.log(
        block === 'markdown'
          ? 'Markdown editor busy - deferring'
          : 'Excalidraw view is mid-save - deferring',
      );
      this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, origin);
      return { status: 'ok', wrote: false, deferred: true };
    }
    if (block === 'excalidraw') {
      this.log('Open Excalidraw view is dirty or busy - dropping this pass');
      return { status: 'ok', wrote: false, blocked: 'excalidraw' };
    }

    // Blank date-property names mean there is nothing to compute or write.
    // Checked here (not inside the compute) so the compute's null return keeps
    // a single meaning: unparseable file timestamps. An invalid path (`meta >`)
    // writes nothing either, and is reported as such.
    const paths = this.propertyPaths();
    if (!paths.created.path && !paths.updated.path) {
      return {
        status: 'ignored',
        reason:
          paths.created.invalid || paths.updated.invalid
            ? 'invalid-property-name'
            : 'no-date-keys',
      };
    }

    const updates = this.computeFrontmatterUpdates(file, {
      fillMissingOnly,
      owedAt,
      renamedAt: rename?.at,
    });

    if (updates === null) {
      return { status: 'ignored', reason: 'invalid-file-times' };
    }

    // A pending rate-limit retry takes precedence over writing this pass.
    // `updated` is blocked by minSecondsBetweenSaves, but another change (a
    // missing `created` fill) could otherwise be written now - which would drop
    // the retry and refresh the hash, permanently losing the still-pending
    // `updated` bump. Defer the WHOLE update (the created fill is non-urgent) to
    // the proven retry path: don't write, don't cache the hash, then re-detect
    // and apply everything once the limit expires.
    if (updates.retryAfterMs != null && updates.retryAfterMs > 0) {
      this.log('Update rate-limited - deferring to retry');
      this.scheduleRetry(file, updates.retryAfterMs, origin);
      // deferred: a real change IS pending - it will be written on the retry once
      // the rate limit expires. Distinct from a guard-skip no-op (wrote:false with
      // no `deferred`) so the manual command can report it honestly rather than a
      // false "already up to date".
      return { status: 'ok', wrote: false, deferred: true };
    }

    const hasChanges =
      updates.createdValue !== undefined || updates.updatedValue !== undefined;

    if (!hasChanges && fillMissingOnly && updates.skipped.length === 0) {
      // Every date is present and the content has not changed: report it the
      // way the hash gate always has. The cached hash already matches.
      return { status: 'ignored', reason: 'unchanged' };
    }

    if (!hasChanges) {
      // Genuinely no changes needed - cache hash to skip future events. A
      // property that cannot be written (see PropertySkip) lands here too: the
      // note keeps its other dates, and its next edit is detected as usual.
      this.log('Skipping processFrontMatter - no changes needed');
      if (checkResult.fileContent) {
        await this.populateCacheForFile(file, checkResult.fileContent);
      }
      return this.withSkips(file, origin, {
        status: 'ok',
        wrote: false,
        skipped: updates.skipped,
      });
    }

    // Re-check right before writing: the read and the write-block probe above
    // awaited, and the switch or the pause can change in between.
    if (origin === 'auto' && !this.automaticDatesAllowed()) {
      return { status: 'ignored', reason: 'automatic-dates-off' };
    }

    // Filled by the write callback: whether any property was actually written,
    // whether the inversion fix was applied, and what the live frontmatter
    // refused (the cache read can lag behind). Widened on purpose: assigned
    // inside the callback, which control-flow narrowing cannot see.
    let wroteAny = false as boolean;
    let inversionApplied = false as boolean;
    let updatedWritten = false as boolean;
    const skipped = [...updates.skipped];

    try {
      await this.app.fileManager.processFrontMatter(
        file,
        (frontmatter: Record<string, unknown>) => {
          // A download can overtake a pass already waiting on the adapter.
          if (overtaken() || queued()) throw new SupersededBySync();
          this.log('current metadata: ', frontmatter);
          this.log('current stat: ', file.stat);

          // A refusal is reported once, however many writes meet it.
          const skip = (refusal: PropertySkip) => {
            if (
              !skipped.some(
                (s) => s.name === refusal.name && s.reason === refusal.reason,
              )
            ) {
              skipped.push(refusal);
            }
          };
          const write = (target: PropertyTarget, value: unknown): boolean => {
            const outcome = writeTarget(frontmatter, target, value);
            if (outcome.skip) skip(outcome.skip);
            if (outcome.written) wroteAny = true;
            return outcome.written;
          };

          // The out-of-order fix rewrites both dates or neither. The cache said
          // both can be written, but the live frontmatter may disagree: then
          // the ordinary values are written instead, no fix is announced, and
          // the refusal is reported like any other.
          let createdValue = updates.createdValue;
          let updatedValue = updates.updatedValue;
          if (updates.inversionFixed === true) {
            const refused =
              readTarget(frontmatter, paths.created).skip ??
              readTarget(frontmatter, paths.updated).skip;
            if (refused) {
              skip(refused);
              createdValue = updates.unfixed?.createdValue;
              updatedValue = updates.unfixed?.updatedValue;
            } else {
              inversionApplied = true;
            }
          }

          if (createdValue !== undefined) write(paths.created, createdValue);
          updatedWritten =
            updatedValue !== undefined && write(paths.updated, updatedValue);
          // The edit-activity counter rides ONLY the `updated` write of a Counted
          // edit - never a created-only fill or the inversion-fix service write,
          // and never when `updated` itself could not be written. Read the base
          // from THIS callback's frontmatter (the authoritative on-disk value,
          // not the possibly-stale metadataCache) so a sync-merged value is
          // respected. A native number writes unquoted YAML. A group or list in
          // the counter's place is never replaced.
          const counter = paths.counter;
          if (counter.path && updates.countedEdit === true && updatedWritten) {
            const base = readTarget(frontmatter, counter);
            if (base.skip) {
              skip(base.skip);
            } else {
              write(counter, coerceCount(base.value) + 1);
            }
          }

          // Nothing changed: stop before Obsidian re-serializes the block,
          // which alone would rewrite the note (comments dropped, formatting
          // normalised) for a write that did not happen.
          if (!wroteAny) throw new NothingWritten();
        },
        // No { ctime, mtime } pin - deliberately. The write only happens on a
        // clean buffer (guard above), where Obsidian replaces just the
        // frontmatter lines in an open editor without disturbing the cursor.
        // Pinning mtime here proved harmful: a size-neutral re-stamp (fixed
        // width dateFormat) then emitted NO event, the editor never learned
        // about the write, and its next save silently reverted the stamp.
      );
      // After write, Obsidian updates file.stat.mtime. Store it so the
      // self-triggered modify event is detected and skipped.
      // Outside the vault nobody would use the token up, and the next command
      // would mistake the file for one already dated.
      if (!isOutsideVault(file.path)) {
        this.lastPluginWriteMtime.set(file.path, file.stat.mtime);
      }
      // The write above actually landed - only now may the inversion fix be
      // announced (computeFrontmatterUpdates is pure and never notifies).
      if (inversionApplied) {
        this.showInversionNoticeOnce();
      }
      if (updatedWritten) delete this.hashCache[file.path]?.owed;
      // Re-read after processFrontMatter modified the file
      await this.populateCacheForFile(file);

      // The command gets no file and works on the active note; a renamed one is
      // often another.
      const reachesNote =
        !rename || this.app.workspace.getActiveFile()?.path === file.path;
      if (this.settings.postUpdateCommand && reachesNote) {
        try {
          // Obsidian internal API - no public typings available
          const internalApp = this.app as unknown as {
            commands: { executeCommandById: (id: string) => void };
          };
          internalApp.commands.executeCommandById(
            this.settings.postUpdateCommand,
          );
        } catch (cmdErr) {
          this.logError(
            'Post-update command failed:',
            this.settings.postUpdateCommand,
            cmdErr,
          );
        }
      }
    } catch (e: unknown) {
      if (e instanceof SupersededBySync) {
        return this.overtakenResult(file, origin);
      }
      if (e instanceof NothingWritten) {
        // The live frontmatter refused every value: the file is untouched, so
        // no self-write token is recorded. Cache the hash like any pass with
        // nothing to write - the note's next edit is detected as usual.
        if (checkResult.fileContent) {
          await this.populateCacheForFile(file, checkResult.fileContent);
        }
        return this.withSkips(file, origin, {
          status: 'ok',
          wrote: false,
          skipped,
        });
      }
      if (e instanceof Error && e.name === 'YAMLParseError') {
        const errorMessage = t(strings.notices.malformedFrontmatter, {
          filePath: file.path,
          message: e.message,
        });
        new Notice(errorMessage, 4000);
        this.logError(errorMessage);
      } else {
        this.logError('Error processing', file.path, e);
      }
      return {
        status: 'error',
        error: e,
      };
    }
    return this.withSkips(file, origin, {
      status: 'ok',
      wrote: true,
      skipped,
    });
  }

  // A pass whose note changed under it writes nothing and records nothing. It is
  // scheduled again here rather than left to the event that overtook it: during
  // a bulk run that event schedules nothing. A manual request is not carried
  // over to a revision the user had not seen; it ends with the reason instead.
  private overtakenResult(file: TFile, origin: WorkOrigin): FileChangeResult {
    if (origin === 'manual' && this.incoming.has(file)) {
      return this.refuseJustArrived();
    }
    this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, origin);
    return { status: 'ok', wrote: false, deferred: true };
  }

  // The manual command does not write into a note that has just arrived. The
  // reason is shown here, not by the command: the pass may be a deferred one,
  // whose command has long returned with "will update shortly".
  private refuseJustArrived(): FileChangeResult {
    const reason = 'just-arrived';
    this._noticeFactory(ignoreReasonToNotice(reason));
    return { status: 'ignored', reason };
  }

  // ---------------------------------------------------------------------------
  // A rename counted as an edit (opt-in, issue #26)
  // ---------------------------------------------------------------------------

  private countsRenames(): boolean {
    return (
      this.settings.countRenameAsEdit === true &&
      (this.settings.enableModifiedTime ?? true)
    );
  }

  // The promise of the last link update Obsidian has queued. An undocumented
  // field, reassigned by every update, so it is compared by identity.
  private linkUpdateQueue(): Promise<unknown> | null {
    try {
      const { updateQueue } = this.app.fileManager as unknown as {
        updateQueue?: { promise?: unknown };
      };
      const promise = updateQueue?.promise;
      return promise instanceof Promise ? promise : null;
    } catch {
      return null;
    }
  }

  // Runs inside the `rename` listener, after the new-file window has moved to
  // the new path: a note renamed within it is still being created.
  private noteRename(file: TAbstractFile, oldPath: string): void {
    if (!isTFile(file) || file.extension !== 'md') return;
    if (isOutsideVault(file.path) || this.recentlyCreated.has(file.path))
      return;
    if (!this.countsRenames() || !this.automaticDatesAllowed()) return;
    // A move alone is no edit, but one that follows a rename keeps its date.
    const renamed = oldPath.slice(oldPath.lastIndexOf('/') + 1) !== file.name;
    const at = renamed ? Date.now() : this.renames.get(file)?.at;
    if (at === undefined) return;
    const stamp: RenameStamp = { at, queue: null, ready: false };
    this.renames.set(file, stamp);
    this.waitForLinks(file, stamp);
  }

  // Obsidian puts the updated links at the positions it remembered before the
  // rename, so a date written earlier damages the text. The promise settles when
  // that is over, however long the "Update links" prompt stayed open. Without
  // the promise there is no telling, and the rename gets no date.
  private waitForLinks(file: TFile, stamp: RenameStamp): void {
    const queue = this.linkUpdateQueue();
    if (!queue) {
      this.renames.delete(file);
      return;
    }
    stamp.queue = queue;
    stamp.ready = false;
    const done = () => {
      if (this.unloaded || this.renames.get(file) !== stamp) return;
      stamp.ready = true;
      this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, 'auto');
    };
    queue.then(done, done);
  }

  // Finish an ok result that may carry skipped properties: drop an empty list
  // (so a plain pass reads as before), and let an automatic pass announce the
  // first skip once per session.
  private withSkips(
    file: TFile,
    origin: WorkOrigin,
    result: { status: 'ok'; wrote: boolean; skipped: PropertySkip[] },
  ): FileChangeResult {
    if (result.skipped.length === 0) {
      return { status: 'ok', wrote: result.wrote };
    }
    if (origin === 'auto') this.showSkipNoticeOnce(file, result.skipped);
    return result;
  }

  // processingFiles Set prevents concurrent processFrontMatter on the same file.
  // If another modify fires mid-processing, we re-schedule instead of dropping
  // it. Returns the pass result so the manual command (which routes through
  // this lock too, so it can never race the automatic path) can report
  // honestly: a locked file maps to `deferred` - the rescheduled pass IS
  // pending and will apply the change shortly.
  private async processFileWithLock(
    file: TFile,
    origin: WorkOrigin = 'auto',
  ): Promise<FileChangeResult> {
    if (this.processingFiles.has(file.path)) {
      // Already processing this file - re-schedule (coalesced per-file timer).
      this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, origin);
      return { status: 'ok', wrote: false, deferred: true };
    }
    this.processingFiles.add(file.path);
    try {
      this.log('TRIGGER FROM MODIFY (debounced)');
      return await this.handleFileChange(file, origin);
    } finally {
      this.processingFiles.delete(file.path);
    }
  }

  // The one coalesced per-file retry timer shared by every deferral path
  // (dirty buffer / Excalidraw mid-save, rate limit, file lock, rename
  // re-arm). An already-pending timer is kept, never pushed back; a manual
  // request is recorded in manualPending either way, so the pass that finally
  // runs keeps the manual origin.
  private scheduleRetry(
    file: TFile,
    delayMs: number,
    origin: WorkOrigin,
  ): void {
    if (origin === 'manual') this.manualPending.add(file.path);
    if (this.modifyTimers.has(file.path)) return;
    const timer = window.setTimeout(() => {
      this.modifyTimers.delete(file.path);
      // A cell can stay focused indefinitely. Avoid reading and hashing
      // the note on every retry while the editor is still active.
      const pending = this.takePendingOrigin(file.path);
      if (
        (pending === 'manual' || this.automaticDatesAllowed()) &&
        this.hasFocusedTable(file)
      ) {
        this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, pending);
        return;
      }
      void this.processFileWithLock(file, pending);
    }, delayMs);
    this.modifyTimers.set(file.path, timer);
  }

  // Consumes the pending manual request for a path, if any. If that pass
  // defers again, handleFileChange re-schedules it with the same origin.
  private takePendingOrigin(path: string): WorkOrigin {
    return this.manualPending.delete(path) ? 'manual' : 'auto';
  }

  private setupFileOpenHandler() {
    this.registerEvent(
      this.app.workspace.on('file-open', (file: TFile | null) => {
        if (!file) return;
        this.hintStaleDateOnce(file);
        if (!(this.settings.enableLastViewed ?? false)) return;
        if (!this.automaticDatesAllowed()) return;
        if (this.bulkRunning) return;
        void this.handleFileOpen(file);
      }),
    );
  }

  private async handleFileOpen(file: TFile): Promise<void> {
    if (isOutsideVault(file.path)) return;
    const viewed = this.propertyPaths().viewed;
    const viewedPath = viewed.path;
    if (!viewedPath) return;

    // Somebody may be typing in this note on another device: the stamp would
    // travel back over that text. Dropped for this open, like the one that meets
    // a write block below.
    if (this.isArriving(file)) return;

    // Single source of truth for ignore checks (extension, Canvas.md,
    // Excalidraw, filter rules, empty files) - never re-implement a subset here,
    // it drifts out of sync with shouldFileBeIgnored. skipHashCheck is required:
    // opening a file does not change its content, so the hash would always match
    // the cache and the file would be wrongly ignored. The viewed stamp is
    // rate-limited via shouldUpdateValue below instead.
    const check = await this.shouldFileBeIgnored(file, { skipHashCheck: true });
    if (check.ignored) {
      return;
    }

    // Excalidraw drawings never get a `viewed` stamp, even when tracking is
    // on: the file-open write is the ONLY FDM write that can land on a drawing
    // idle > 5 minutes, and Excalidraw reacts to that with a full reload(true)
    // (flash, scene re-parse). `updated` never hits that path - it always
    // follows a fresh Excalidraw save. Deliberate scope cut; revisit on user
    // demand. The file text from the ignore check resolves a metadataCache
    // miss precisely, so a drawing Obsidian has not indexed yet is recognized
    // too (without it, the very first open of a drawing after startup could
    // stamp it).
    if (this.isExcalidrawFile(file, check.fileContent)) return;

    // Any write block (dirty Markdown buffer OR a dirty/busy Excalidraw view
    // of this file) drops the viewed stamp - DROPPED for this open, not
    // retried: `viewed` means "at open", so a deferred write would record a
    // false time and fire after the user moved on. The just-opened leaf is
    // clean by definition, but ANOTHER leaf showing the same file can hold
    // unsaved changes (the D4 scenario).
    if ((await this.getWriteBlock(file)) !== null) return;

    // A parent that is not a group, or a group or list where the date goes:
    // the stamp is not written, and the reason is announced once per session.
    const cached: Record<string, unknown> | undefined =
      this.app.metadataCache.getFileCache(file)?.frontmatter;
    const read = readTarget(cached, viewed);
    if (read.skip) {
      this.showSkipNoticeOnce(file, [read.skip]);
      return;
    }

    // Rate-limiting via shouldUpdateValue
    const existingViewed = read.value as string | number | undefined;
    if (existingViewed) {
      const existingDate = this.parseDate(existingViewed);
      if (existingDate && !this.shouldUpdateValue(new Date(), existingDate)) {
        return;
      }
    }

    // Share processingFiles lock - skip if file is mid-write
    if (this.processingFiles.has(file.path)) return;

    // This write makes the plugin forget a revision it has not compared yet.
    await this.compareIncoming(file);

    // The live frontmatter can disagree with the cache read above. Widened on
    // purpose: assigned inside the callback, which narrowing cannot see.
    let liveSkip = null as PropertySkip | null;
    this.processingFiles.add(file.path);
    try {
      const now = new Date();
      const formattedNow = this.formatDate(now);
      if (formattedNow === undefined) return;

      // Skip a no-op `viewed` write: under a coarse format (e.g. yyyy-MM-dd),
      // re-opening the same note the same day would otherwise rewrite the same
      // value. Compared raw for the same parse-agnostic reason as the `updated`
      // guard in computeFrontmatterUpdates.
      if (
        existingViewed != null &&
        String(formattedNow) === String(existingViewed)
      ) {
        return;
      }

      // Same execution-time gate as handleFileChange: the checks above
      // awaited, and the switch or the pause may have changed meanwhile.
      if (!this.automaticDatesAllowed()) return;

      await this.app.fileManager.processFrontMatter(
        file,
        (frontmatter: Record<string, unknown>) => {
          // A revision can come while this write waits for the adapter.
          if (this.isArriving(file)) throw new NothingWritten();
          const outcome = writeTarget(frontmatter, viewed, formattedNow);
          liveSkip = outcome.skip;
          // A refusal must not let Obsidian re-serialize the block (see
          // NothingWritten).
          if (!outcome.written) throw new NothingWritten();
        },
        // No { ctime, mtime } pin (see handleFileChange): the buffer is clean
        // (guard above), so the editor absorbs the write without a merge.
        // Accepted consequence: with the last-viewed feature enabled, opening a
        // note moves its mtime. If that ever becomes unacceptable as a product
        // property, the answer is to move `viewed` out of frontmatter - not to
        // fake timestamps.
      );
      // After write, Obsidian updates file.stat.mtime. Store it so the
      // self-triggered modify event is detected and skipped.
      this.lastPluginWriteMtime.set(file.path, file.stat.mtime);

      // Update hash cache so subsequent modify event finds matching hash
      if (this.settings.enableContentHashCheck) {
        await this.populateCacheForFile(file);
      }
    } catch (e: unknown) {
      if (e instanceof NothingWritten) {
        if (liveSkip) this.showSkipNoticeOnce(file, [liveSkip]);
      } else if (e instanceof Error && e.name === 'YAMLParseError') {
        this.logError(
          'Malformed frontmatter, skipping viewed update:',
          file.path,
          e.message,
        );
      } else {
        this.logError('Error updating viewed timestamp:', file.path, e);
      }
    } finally {
      this.processingFiles.delete(file.path);
    }
  }

  // ---------------------------------------------------------------------------
  // Experimental: skip the date update caused by a rename's link rewrites
  //
  // When a note is renamed, Obsidian rewrites the [[wikilinks]] that pointed at
  // it inside every other note. Those notes genuinely change on disk, so the
  // normal pipeline stamps `updated` on notes the user never opened (issue #18).
  //
  // The rewrite is applied with a plain `vault.process` - no flag, no dedicated
  // event - so it cannot be DETECTED. It can, however, be PREDICTED: snapshot
  // each linking note before the rewrite, compute the exact bytes Obsidian is
  // about to write, and compare the result byte for byte. Only an exact match
  // refreshes the content hash (which makes the already-scheduled pass find
  // "unchanged" and stamp nothing).
  //
  // The governing rule is that this must fail toward stamping: an extra
  // `updated` is cosmetic and visible, a missing one is silent and gone. Every
  // branch below therefore does nothing on the slightest doubt - a wrong
  // prediction costs coverage, never data.
  // ---------------------------------------------------------------------------

  // Drop any armed rename and invalidate the in-flight async steps. Called on
  // unload, on a second rename event, and whenever the setting changes.
  cancelRenameSuppression(): void {
    this.renameGeneration++;
    this.renameSuppression = null;
  }

  // The `updateQueue.promise` to wait on, or null when this rename will not
  // rewrite any link.
  //
  // Both reads are undocumented internals, so both go through an `unknown` cast
  // inside try/catch and fail toward "do nothing":
  // - `fileManager.inProgressUpdates` is null at rest and an ARRAY for the span
  //   of a link-updating rename, so it distinguishes `FileManager.renameFile`
  //   (rewrites links) from a plugin calling `Vault.rename` (never does).
  //   Verified on a live Obsidian 1.13.4, not just read from the bundle.
  // - `updateQueue.promise` is a MUTABLE field reassigned by every queue() call,
  //   so it must be read exactly once, here, at arming time. The whole rename
  //   operation - including an indefinite wait on the "update links?" modal - is
  //   queued onto it, so the value read now settles after the rewrites land.
  //   It can reject; callers must await it inside try/catch.
  private renameLinkUpdatePromise(): Promise<unknown> | null {
    try {
      const fileManager = this.app.fileManager as unknown as {
        inProgressUpdates?: unknown;
      };
      if (!Array.isArray(fileManager.inProgressUpdates)) return null;
      return this.linkUpdateQueue();
    } catch {
      return null;
    }
  }

  // Notes that linked to `oldPath`, read from the still-pre-rename
  // resolvedLinks index. null means "too many - arm nothing".
  private renameCandidateSources(oldPath: string): TFile[] | null {
    try {
      return this.scanRenameCandidates(oldPath);
    } catch {
      // Called synchronously from the rename listener, and it runs BEFORE the
      // handler's own hash-cache migration. An unguarded throw here would skip
      // that migration and leave the renamed note with a stale entry under the
      // old path.
      return null;
    }
  }

  private scanRenameCandidates(oldPath: string): TFile[] | null {
    const out: TFile[] = [];
    const resolved = this.app.metadataCache.resolvedLinks;
    for (const sourcePath of Object.keys(resolved)) {
      // The renamed note's own self-links are not worth the machinery.
      if (sourcePath === oldPath) continue;
      if ((resolved[sourcePath]?.[oldPath] ?? 0) <= 0) continue;
      const file = this.app.vault.getAbstractFileByPath(sourcePath);
      if (file === null || !isTFile(file) || file.extension !== 'md') continue;
      out.push(file);
      if (out.length > RENAME_SUPPRESSION_MAX_SOURCES) return null;
    }
    return out;
  }

  // Link + embed references with their source offsets, read synchronously so
  // the snapshot cannot drift while the rewrite runs. null when the file has no
  // cache entry or any reference lacks offsets.
  private snapshotRefs(file: TFile): RefSnapshot[] | null {
    try {
      const cache = this.app.metadataCache.getFileCache(file);
      if (!cache) return null;
      const out: RefSnapshot[] = [];
      for (const ref of [...(cache.links ?? []), ...(cache.embeds ?? [])]) {
        const start = ref.position.start.offset;
        const end = ref.position.end.offset;
        if (!Number.isInteger(start) || !Number.isInteger(end)) return null;
        out.push({ original: ref.original, link: ref.link, start, end });
      }
      return out;
    } catch {
      // Called synchronously from the rename listener - a shape drift here must
      // not break the handler's own cache bookkeeping.
      return null;
    }
  }

  // Phase A. Runs synchronously inside the vault `rename` listener, which fires
  // BEFORE any link has been rewritten - that is the only window in which the
  // pre-rewrite state can be captured. Everything that must not race the
  // rewrite (the internals read, the candidate scan, the reference snapshots,
  // and issuing the file reads) happens before the first await.
  armRenameSuppression(file: TAbstractFile, oldPath: string): void {
    if (this.settings.experimentalSkipRenameLinkUpdates !== true) return;
    if (!this.automaticDatesAllowed()) return;
    // Suppression works ONLY by refreshing the content hash, and
    // shouldFileBeIgnored consults that cache only when content-hash change
    // detection is on. With it off the whole snapshot/predict/verify pass would
    // run and change nothing, so bail before doing any work. The settings tab
    // hides the toggle in that configuration for the same reason - an enabled
    // setting that can never act is worse than an absent one.
    if (!this.settings.enableContentHashCheck) return;
    if (this.bulkRunning) return;

    // A second rename event in the same batch means a folder move (Obsidian
    // fires one per moved child). LATCH the batch shut rather than clearing the
    // slot - see ArmedRename.blocked.
    const current = this.renameSuppression;
    if (current !== null) {
      current.blocked = true;
      return;
    }

    // Read the queue promise before the file-kind check: a blocked batch needs
    // it too, since that promise is the only signal for when the batch ends.
    const queuePromise = this.renameLinkUpdatePromise();
    if (queuePromise === null) return;

    // A folder (or non-Markdown) rename. Its moved children each fire their own
    // event, so hold the slot blocked until the batch settles.
    if (!isTFile(file) || file.extension !== 'md') {
      this.blockRenameBatch(queuePromise);
      return;
    }

    const candidates = this.renameCandidateSources(oldPath);
    // Nothing to suppress for this file - but the slot is still taken, or a
    // sibling child of the same folder move would arm on its own.
    if (candidates === null || candidates.length === 0) {
      this.blockRenameBatch(queuePromise);
      return;
    }

    // Issue every read now, before any await: with Obsidian's "Automatically
    // update internal links" turned on the rewrite follows immediately, and a
    // snapshot taken after it would simply fail the byte comparison later.
    // Oversized notes are skipped BEFORE the read: the contents are held in
    // memory for as long as the "Update links" prompt stays open, which can be
    // hours, and a handful of multi-megabyte notes (an Excalidraw drawing is an
    // ordinary .md file) would otherwise be pinned there.
    let budget = RENAME_SUPPRESSION_MAX_BYTES;
    const pending = candidates.flatMap((source) => {
      const size = source.stat.size;
      if (!Number.isFinite(size) || size > budget) return [];
      const refs = this.snapshotRefs(source);
      if (refs === null) return [];
      budget -= size;
      return [
        {
          file: source,
          refs,
          content: this.app.vault.read(source).catch(() => null),
        },
      ];
    });
    if (pending.length === 0) {
      this.blockRenameBatch(queuePromise);
      return;
    }

    const armed: ArmedRename = {
      generation: this.renameGeneration,
      oldPath,
      newPath: file.path,
      sources: [],
      blocked: false,
    };
    this.renameSuppression = armed;
    void this.runRenameSuppression(armed, pending, queuePromise);
  }

  // Occupy the rename slot with a batch that suppresses nothing, releasing it
  // when the rename's own queue settles. This is what makes the folder-move
  // exclusion a latch instead of a toggle.
  private blockRenameBatch(queuePromise: Promise<unknown>): void {
    const blocked: ArmedRename = {
      generation: this.renameGeneration,
      oldPath: '',
      newPath: '',
      sources: [],
      blocked: true,
    };
    this.renameSuppression = blocked;
    void this.releaseRenameBatch(blocked, queuePromise);
  }

  private async releaseRenameBatch(
    batch: ArmedRename,
    queuePromise: Promise<unknown>,
  ): Promise<void> {
    try {
      await queuePromise;
    } catch {
      // Settled either way - the batch is over.
    } finally {
      if (this.renameSuppression === batch) this.renameSuppression = null;
    }
  }

  // Phases A (tail) + B + C.
  private async runRenameSuppression(
    armed: ArmedRename,
    pending: Array<{
      file: TFile;
      refs: RefSnapshot[];
      content: Promise<string | null>;
    }>,
    queuePromise: Promise<unknown>,
  ): Promise<void> {
    try {
      for (const entry of pending) {
        const content = await entry.content;
        if (content === null) continue;
        if (this.processingFiles.has(entry.file.path)) continue;
        if ((await this.getWriteBlock(entry.file)) !== null) continue;
        // The snapshot is only a usable baseline if it is the state the plugin
        // already knows about: a stale or missing hash-cache entry means an
        // unprocessed edit is pending, which must still be stamped.
        const cached = this.hashCache[entry.file.path];
        if (!cached) continue;
        const hash = this.hashString(this.getContentForHashing(content.trim()));
        if (hash !== cached.hash) continue;
        armed.sources.push({
          path: entry.file.path,
          content,
          refs: entry.refs,
        });
      }

      if (!this.isRenameStillArmed(armed) || armed.sources.length === 0) return;
      // A sibling rename event arriving while the snapshots were being read
      // latched this batch shut (a folder move).
      if (armed.blocked) return;

      // Phase B. Settles once the link rewrites are on disk - however long the
      // "update links?" modal stayed open. It can reject; a rejection just means
      // suppress nothing.
      await queuePromise;
      if (!this.isRenameStillArmed(armed)) return;

      const renamed = this.app.vault.getAbstractFileByPath(armed.newPath);
      if (renamed === null || !isTFile(renamed)) return;

      // The batch deliberately stays armed for the whole verify loop: nulling
      // the slot first would make isRenameStillArmed permanently false, so an
      // unload or a settings change could no longer stop a loop already in
      // flight - and a suppression landing after onunload would re-arm the
      // hash-cache flush timer that unload had just cleared.
      for (const source of armed.sources) {
        if (!this.isRenameStillArmed(armed)) return;
        await this.verifyRenameSuppression(armed, source, renamed);
      }
    } catch (e) {
      this.logError('Rename suppression aborted', e);
    } finally {
      // Every early return above (no usable source, a rejected queue, a thrown
      // internal) must still disarm, or the NEXT rename would see a stale
      // armed batch, read it as a folder move, and cancel itself - silently
      // costing the feature every other rename.
      if (this.renameSuppression === armed) this.renameSuppression = null;
    }
  }

  private isRenameStillArmed(armed: ArmedRename): boolean {
    return (
      this.renameSuppression === armed &&
      this.renameGeneration === armed.generation
    );
  }

  // Phase C, one linking note. Rebuilds the exact bytes Obsidian should have
  // written and only refreshes the hash on an exact match.
  private async verifyRenameSuppression(
    armed: ArmedRename,
    source: RenameSuppressionSource,
    renamed: TFile,
  ): Promise<void> {
    try {
      const file = this.app.vault.getAbstractFileByPath(source.path);
      if (file === null || !isTFile(file)) return;
      if (this.processingFiles.has(file.path)) return;
      if ((await this.getWriteBlock(file)) !== null) return;

      // `links` and `embeds` concatenated are not in document order, and an
      // overlap (or a span that no longer holds its own text) means the
      // metadata cache disagrees with the snapshot - no prediction built from
      // it can be trusted.
      if (hasOverlappingRefs(source.refs)) return;
      for (const ref of source.refs) {
        if (source.content.slice(ref.start, ref.end) !== ref.original) return;
      }

      const replacements: Replacement[] = [];
      for (const ref of source.refs) {
        const parsed = parseLinktext(ref.link);
        const targetsRenamed = linkpathTargetsPath(parsed.path, armed.oldPath);
        if (!isPredictable(ref, source.content)) {
          // Out-of-scope shapes (Markdown links, escaped pipes, embed
          // dimensions) are harmless unless Obsidian would have rewritten
          // them - then the whole file is unpredictable.
          if (targetsRenamed) return;
          continue;
        }
        if (!targetsRenamed) continue;

        // fileToLinktext is Obsidian's own shortest/relative/absolute chooser -
        // reimplementing it would need the whole vault. Called here, after the
        // rewrite, so the metadata cache has settled.
        const newLinktext =
          this.app.metadataCache.fileToLinktext(renamed, file.path, true) +
          parsed.subpath;
        // Obsidian skips a reference whose text would not change; so must the
        // prediction, or the byte comparison drifts.
        if (ref.link === newLinktext) continue;

        const text = rewriteWikilink(ref.original, newLinktext);
        if (text === null) return;
        replacements.push({ start: ref.start, end: ref.end, text });
      }
      if (replacements.length === 0) return;

      const predicted = predictContent(source.content, replacements);
      if (predicted === null) return;

      const actual = await this.app.vault.read(file);
      if (actual !== predicted) return;

      // Last checkpoint before the only mutation this feature performs. Every
      // await above could have straddled an unload or a settings change.
      if (!this.isRenameStillArmed(armed) || armed.blocked) return;

      // The only difference is the rewrite. Refresh the hash so the pass the
      // `modify` event already scheduled sees "unchanged" and stamps nothing.
      //
      // Deliberately no timer is cleared: modifyTimers is one map serving four
      // unrelated purposes with no record of which is which, so cancelling one
      // blindly could drop a real pending update. Passing the content matters
      // too - without it populateCacheForFile re-reads the file and would hash
      // a version that was never validated. If a human edit lands after this
      // refresh, the hash will not match and the note is stamped, which is
      // exactly right.
      await this.populateCacheForFile(file, actual.trim());
      this.log('Rename link rewrite matched prediction, date kept', file.path);
    } catch (e) {
      this.logError('Rename suppression check failed', source.path, e);
    }
  }

  // Registered from onload inside workspace.onLayoutReady - see there.
  setupCreateHandler() {
    // Template plugins (Templater, Daily Notes) modify files immediately after
    // creation. Without this delay, the plugin captures template content as the
    // initial file state, producing a false "content changed" detection.
    this.registerEvent(
      this.app.vault.on('create', (file) => {
        if (!isTFile(file)) return;
        this.trackIncomingRevision(file, true);
        if (this.settings.delayForNewFiles > 0) {
          this.armNewFileWindow(file, this.settings.delayForNewFiles);
        }
      }),
    );
  }

  // The timer captures the TFile, not its path: Obsidian renames a file by
  // mutating the same instance, and the rename handler re-keys the window
  // state (re-arming this timer with the remaining time) under the new path.
  private armNewFileWindow(file: TFile, delayMs: number): void {
    const path = file.path;
    this.recentlyCreated.add(path);
    const existing = this.newFileTimers.get(path);
    if (existing) window.clearTimeout(existing.timer);
    const timer = window.setTimeout(() => {
      this.onNewFileWindowExpired(file);
    }, delayMs);
    this.newFileTimers.set(path, { timer, deadline: Date.now() + delayMs });
  }

  private onNewFileWindowExpired(file: TFile): void {
    const path = file.path;
    this.newFileTimers.delete(path);
    // A bulk run is writing right now: keep the window open a little longer
    // instead of processing mid-run (bulk has no per-file lock shared with
    // this pipeline). The remembered modify is kept.
    if (this.bulkRunning && this.newFileModified.has(path)) {
      this.armNewFileWindow(file, MODIFY_DEBOUNCE_MS);
      return;
    }
    this.recentlyCreated.delete(path);
    // The delay only suppresses processing - it must not cancel it. If a
    // template/editor populated the file during the window, a modify event was
    // deferred; process the settled state now so the file gets stamped. Files
    // with no deferred modify are left untouched, matching the
    // delayForNewFiles === 0 behavior. The pass is automatic work, so the
    // master switch and the pause are re-checked when it runs.
    if (this.newFileModified.delete(path)) {
      const current = this.app.vault.getAbstractFileByPath(path);
      if (current !== null && isTFile(current)) {
        void this.processFileWithLock(current, this.takePendingOrigin(path));
      }
    }
  }

  // Moves per-path pending work to the renamed path so it is not lost: the
  // new-file window (with its remaining time and its remembered modify) and a
  // pending retry/debounce pass (with its manual origin). The hash cache entry
  // is migrated separately by the rename handler.
  private migratePendingWork(file: TAbstractFile, oldPath: string): void {
    if (!isTFile(file)) return;
    const newPath = file.path;
    if (newPath === oldPath) return;

    const manual = this.manualPending.delete(oldPath);
    const oldTimer = this.modifyTimers.get(oldPath);
    if (oldTimer !== undefined) {
      window.clearTimeout(oldTimer);
      this.modifyTimers.delete(oldPath);
      this.scheduleRetry(file, MODIFY_DEBOUNCE_MS, manual ? 'manual' : 'auto');
    } else if (manual) {
      this.manualPending.add(newPath);
    }

    const windowState = this.newFileTimers.get(oldPath);
    const inWindow = this.recentlyCreated.delete(oldPath);
    const remembered = this.newFileModified.delete(oldPath);
    if (windowState) {
      window.clearTimeout(windowState.timer);
      this.newFileTimers.delete(oldPath);
    }
    if (inWindow || windowState) {
      if (remembered) this.newFileModified.add(newPath);
      const remaining = windowState
        ? Math.max(0, windowState.deadline - Date.now())
        : 0;
      this.armNewFileWindow(file, remaining);
    }
  }

  setupOnEditHandler() {
    this.log('Setup handler');

    this.registerEvent(
      this.app.vault.on('modify', (file) => {
        if (!isTFile(file) || isOutsideVault(file.path)) return;
        this.trackIncomingRevision(file);
        if (!this.automaticDatesAllowed()) return;
        if (this.recentlyCreated.has(file.path)) {
          // Within the new-file delay window. Remember that the file changed
          // so its settled state is processed when the window expires, instead
          // of dropping the event and leaving the file unstamped. Checked
          // before bulkRunning on purpose: a template landing during a bulk
          // run must still be remembered (a bulk write's own self-triggered
          // modify is recognized later by the lastPluginWriteMtime token).
          this.newFileModified.add(file.path);
          return;
        }
        if (this.bulkRunning) return;

        // Debounce per file: coalesce a typing burst into one pass instead of
        // one per keystroke. NOT a corruption guard - Obsidian serializes
        // processFrontMatter through a single adapter promise chain
        // (vault.process -> queue), so concurrent calls interleave as whole
        // read-mutate-write units, never as torn YAML. What the debounce (and
        // processingFiles) actually prevent is redundant writes and one pass
        // clobbering another's value.
        const existing = this.modifyTimers.get(file.path);
        if (existing) window.clearTimeout(existing);

        const timer = window.setTimeout(() => {
          this.modifyTimers.delete(file.path);
          void this.processFileWithLock(
            file,
            this.takePendingOrigin(file.path),
          );
        }, MODIFY_DEBOUNCE_MS);
        this.modifyTimers.set(file.path, timer);
      }),
    );

    this.registerEvent(
      this.app.vault.on('rename', (file, oldPath) => {
        // Experimental: capture the pre-rewrite state of every note linking to
        // the renamed one. Must run FIRST and synchronously - this listener is
        // the only moment before Obsidian rewrites those links.
        this.armRenameSuppression(file, oldPath);

        this.migratePendingWork(file, oldPath);
        this.lastPluginWriteMtime.delete(oldPath);
        // The lock of a running pass follows the note; the pass frees whatever
        // path the note has by then.
        if (this.processingFiles.delete(oldPath)) {
          this.processingFiles.add(file.path);
        }
        this.noteRename(file, oldPath);

        const entry = this.hashCache[oldPath];
        if (!entry) {
          return;
        }
        entry.lastAccessed = Date.now();
        this.hashCache[file.path] = entry;
        delete this.hashCache[oldPath];
        this.markHashCacheDirty();
      }),
    );

    this.registerEvent(
      this.app.vault.on('delete', (file) => {
        // Clear pending debounce for the deleted file
        const timer = this.modifyTimers.get(file.path);
        if (timer) {
          window.clearTimeout(timer);
          this.modifyTimers.delete(file.path);
        }
        // Cancel any pending new-file delay so it doesn't process a dead path
        const newFileTimer = this.newFileTimers.get(file.path);
        if (newFileTimer) {
          window.clearTimeout(newFileTimer.timer);
          this.newFileTimers.delete(file.path);
        }
        this.recentlyCreated.delete(file.path);
        this.newFileModified.delete(file.path);
        this.manualPending.delete(file.path);
        this.lastPluginWriteMtime.delete(file.path);
        this.renames.delete(file);

        const entry = this.hashCache[file.path];
        if (!entry) {
          return;
        }
        delete this.hashCache[file.path];
        this.markHashCacheDirty();
      }),
    );
  }

  onunload() {
    for (const timer of this.modifyTimers.values()) {
      window.clearTimeout(timer);
    }
    this.modifyTimers.clear();
    for (const { timer } of this.newFileTimers.values()) {
      window.clearTimeout(timer);
    }
    this.newFileTimers.clear();
    this.newFileModified.clear();
    this.recentlyCreated.clear();
    this.manualPending.clear();
    this.processingFiles.clear();
    this.lastPluginWriteMtime.clear();
    this.unloaded = true;
    if (this._staleDateHintTimer !== null) {
      window.clearTimeout(this._staleDateHintTimer);
      this._staleDateHintTimer = null;
    }
    this.cancelRenameSuppression();
    if (this._pauseResumeTimer) {
      window.clearTimeout(this._pauseResumeTimer);
      this._pauseResumeTimer = null;
    }
    if (this._pauseCountdownTimer) {
      window.clearInterval(this._pauseCountdownTimer);
      this._pauseCountdownTimer = null;
    }
    if (this._hashCacheSaveTimer) {
      window.clearTimeout(this._hashCacheSaveTimer);
      this._hashCacheSaveTimer = null;
    }
    void this.flushHashCache();
    this.log('unloading Frontmatter Date Manager plugin');
  }

  async onExternalSettingsChange() {
    await this.loadSettings();
    this.updateStatusBar();
    // The experimental rename suppression may have just been switched off (or
    // its baseline invalidated) by the synced settings - drop anything armed.
    this.cancelRenameSuppression();
    // The declarative settings tree (and its search index) is a snapshot taken
    // by update() - without this, externally-synced settings leave the tab
    // showing stale definitions (e.g. the exclude-keys list items). Safe to
    // call with the settings modal closed.
    this.settingsTab?.update();
  }

  log(...data: unknown[]) {
    if (!__DEV_MODE__) return;
    console.debug('[FDM]:', ...data);
  }

  logError(...data: unknown[]) {
    if (!__DEV_MODE__) return;
    console.error('[FDM]:', ...data);
  }

  async loadSettings() {
    // sanitizeSettings validates field types: data.json is external (hand-edited
    // or sync-rewritten), so a wrong-typed value must be coerced to its default
    // here at the boundary - otherwise it crashes recompileFilterRules below
    // (and onload), exactly as a malformed hash-cache.json is handled in
    // loadHashCache.
    const data: unknown = await this.loadData();
    this.settings = sanitizeSettings(data);

    this.recompileFilterRules();
    await this.loadHashCache();
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  private getHashCachePath(): string {
    return normalizePath(`${this.manifest.dir}/${HASH_CACHE_FILE}`);
  }

  async loadHashCache() {
    try {
      const raw = await this.app.vault.adapter.read(this.getHashCachePath());
      const parsed: unknown = JSON.parse(raw);

      if (
        typeof parsed !== 'object' ||
        parsed === null ||
        Array.isArray(parsed)
      ) {
        this.hashCache = {};
        return;
      }

      const record = parsed as Record<string, unknown>;
      const validated: Record<string, HashCacheEntry> = {};
      for (const key of Object.keys(record)) {
        const entry = record[key];
        if (
          !isOutsideVault(key) &&
          entry &&
          typeof entry === 'object' &&
          typeof (entry as Record<string, unknown>).hash === 'string' &&
          typeof (entry as Record<string, unknown>).lastAccessed === 'number'
        ) {
          const valid = entry as HashCacheEntry;
          if (!isOwedDate(valid.owed)) delete valid.owed;
          validated[key] = valid;
        }
      }
      // Invalid/old-format entries are pruned above; dirty flag ensures
      // the cleaned cache is persisted on next flush.
      if (Object.keys(validated).length < Object.keys(record).length) {
        this._hashCacheDirty = true;
      }
      this.hashCache = validated;
    } catch {
      this.hashCache = {};
    }
  }

  private garbageCollectHashCache(): void {
    const keys = Object.keys(this.hashCache);
    let removed = 0;
    for (const path of keys) {
      if (!this.app.vault.getAbstractFileByPath(path)) {
        delete this.hashCache[path];
        removed++;
      }
    }
    if (removed > 0) {
      this.log(`GC: removed ${removed} orphaned hash cache entries`);
      this._hashCacheDirty = true;
    }
  }

  evictOldestCacheEntries(): void {
    const maxSize =
      this.settings.hashCacheMaxSize ?? HASH_CACHE_DEFAULT_MAX_SIZE;
    if (maxSize <= 0) return;
    const keys = Object.keys(this.hashCache);
    const excess = keys.length - maxSize;
    if (excess <= 0) return;
    const sorted = keys.sort(
      (a, b) =>
        this.hashCache[a]!.lastAccessed - this.hashCache[b]!.lastAccessed,
    );
    for (let i = 0; i < excess; i++) {
      delete this.hashCache[sorted[i]!];
    }
    this.log(`LRU: evicted ${excess} oldest cache entries`);
  }

  // Capped debounce: each call resets the debounce timer, but
  // _hashCacheFirstDirtyAt (set only on the first dirty in a burst)
  // caps the total delay at HASH_CACHE_MAX_DELAY_MS via remainingCap.
  markHashCacheDirty() {
    this._hashCacheDirty = true;

    this._hashCacheFirstDirtyAt ??= Date.now();

    if (this._hashCacheSaveTimer) {
      window.clearTimeout(this._hashCacheSaveTimer);
      this._hashCacheSaveTimer = null;
    }

    const elapsed = Date.now() - this._hashCacheFirstDirtyAt;
    const remainingCap = Math.max(0, HASH_CACHE_MAX_DELAY_MS - elapsed);
    const delay = Math.min(HASH_CACHE_DEBOUNCE_MS, remainingCap);

    this._hashCacheSaveTimer = window.setTimeout(() => {
      this._hashCacheSaveTimer = null;
      this.flushHashCache().catch((err) => {
        this.logError('Failed to flush hash cache:', err);
        this._hashCacheDirty = true;
      });
    }, delay);
  }

  async flushHashCache() {
    if (!this._hashCacheDirty) return;
    const json = JSON.stringify(this.hashCache);
    await this.app.vault.adapter.write(this.getHashCachePath(), json);
    // Reset flags only after successful write to avoid data loss on failure
    this._hashCacheDirty = false;
    this._hashCacheFirstDirtyAt = null;
  }
}
