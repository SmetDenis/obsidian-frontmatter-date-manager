# Architecture - Frontmatter Date Manager

> Generated: 2026-06-14 - initial scan (deep). Single-part monolith, Obsidian plugin.

## 1. Executive summary

The plugin is an event-driven Obsidian extension bundled to a single CJS file. Its job is to keep three frontmatter date properties (`created`, `updated`, `viewed`) accurate while never corrupting or churning note data. Two subsystems make up the codebase:

1. **The automatic pipeline** (`src/main.ts`) - reacts to vault events, detects real content changes via SHA-256 hashing, and writes only the minimal frontmatter mutation needed.
2. **The bulk operations subsystem** (`src/bulk/` + five `*Modal.ts` files) - opt-in, dry-run-gated tools for retrofitting dates across an entire vault.

Pure, Obsidian-free logic (date parsing/formatting, filter rules, inversion detection, pagination, export, the `{token}` string formatter) is factored into standalone modules so it can be unit-tested without the Obsidian runtime. The entire UI ships in 21 languages, following Obsidian's app language automatically (`src/i18n/`).

## 2. Core safety invariant (the overriding principle)

> The user's notes are irreplaceable. Every change to a vault file must be the smallest, safest mutation that achieves the goal; when a write is uncertain or unnecessary, do nothing. This outranks any feature.

Concrete rules enforced throughout the code:

- **Mutate frontmatter only through `app.fileManager.processFrontMatter()`** - never whole-file `vault.modify`, never string-replaced YAML. This preserves the body, key order, comments, and unrelated keys.
- **Touch only the configured keys** (`created`/`updated`/`viewed` or their renamed equivalents). Everything else is left byte-for-byte intact.
- **Write only on a real, detected change** - no unconditional or no-op writes. Needless writes churn `mtime` and fight sync.
- **Never guess-and-overwrite an unparseable value.** Ambiguous input is disambiguated (epoch seconds-vs-ms via `epochNumberToDate`; day/month ambiguity via `detectSlashDateReadings`) or left unchanged.
- **New mutation / bulk paths are opt-in and safe-by-default:** new fix strategies default to `disabled`; bulk operations default to fill-missing (not overwrite); destructive operations require a mandatory dry-run preview plus a red, irreversibility-worded Run button.

## 3. Technology stack & rationale

| Category | Technology | Version | Why |
| --- | --- | --- | --- |
| Language | TypeScript (strict, `noUncheckedIndexedAccess`) | 6.0.3 | Type safety; `noUncheckedIndexedAccess` forces `arr[i]` to be `T \| undefined`. |
| Plugin API | obsidian | ~1.13.1 | Pinned with tilde; any API newer than this must be verified against both the published npm types and the current public Obsidian release before use. Target `minAppVersion` 1.13.0 (raised from 1.11.0 for the declarative `getSettingDefinitions()` settings API). |
| Dates | date-fns v4 + @date-fns/tz | 4.4.0 / ^1.5.0 | Timezone-anchored formatting/parsing via `TZDate`. |
| Hashing | js-sha256 | ^1.1.0 | Content hashing for change detection. |
| Glob | picomatch v4 (`picomatch/posix`) | ^4.0.7 | Gitignore-style filter rules. |
| Bundler | esbuild | 0.28.2 | `src/main.ts` -> `dist/main.js` (CJS, ES2018). `__DEV_MODE__` global gates logging. |

## 4. Architecture pattern

**Event-driven plugin with a hash-gated write pipeline.** There is no framework, router, or store - the plugin is a single `Plugin` subclass that registers event handlers in `onload()` and tears down timers in `onunload()`. State is held in instance fields (Maps/Sets for per-file bookkeeping) plus two on-disk JSON files.

Persistent state:

- **`data.json`** - settings (via `Plugin.loadData()`/`saveData()`), validated at load by `sanitizeSettings()`.
- **`hash-cache.json`** - `Record<path, {hash, lastAccessed, owed?}>`, written through `vault.adapter` to the plugin dir.

## 5. The file-modification pipeline (`src/main.ts`)

The heart of the plugin. Flow for an automatic edit:

```
vault 'modify' event
  -> is a TFile?
  -> trackIncomingRevision(): a revision of this note waiting in Obsidian
     Sync's queue? hash the file's raw bytes at once; a match adopts the
     revision (tracked hash + owed date into the cache, no write)
  -> automaticDatesAllowed(): switch on and not paused?
  -> recentlyCreated? remember it for the new-file window (even mid-bulk)
  -> not bulkRunning?
  -> per-file debounce (MODIFY_DEBOUNCE_MS = 2000ms)   [src/constants.ts]
  -> processFileWithLock(file, origin)  (processingFiles Set prevents concurrent writes)
  -> handleFileChange(file, origin)
       -> origin 'auto' and automaticDatesAllowed() false? drop (re-checked
          again right before the write)
       -> self-trigger check: lastPluginWriteMtime matches file.stat.mtime? skip
       -> a newer Sync revision of this note still downloading? an automatic
          pass waits for it (rescheduled before the file is read)
       -> wait for a comparison with a Sync revision still running; an adopted
          one ends an automatic pass here (section 5.1b)
       -> shouldFileBeIgnored(): extension, Canvas.md, Excalidraw (only when
          trackExcalidraw is off), filter rules, empty file, then SHA-256 hash
          vs cache - returns a typed { ignored, reason } the manual command
          turns into a per-cause notice (ignoreReasonToNotice)
       -> getWriteBlock(): 'markdown' (a dirty Markdown leaf or focused table in this file) or
          'excalidraw-busy' (a drawing mid-save; short-lived)
          -> defer the whole pass (no write, no hash refresh), reschedule
          'excalidraw' (an open drawing view that is dirty, or whose state
          cannot be established)
          -> DROP the pass (no write, no hash refresh, NO timer); Excalidraw's
             own next save fires `modify` and re-triggers processing
       -> computeFrontmatterUpdates(): decide created/updated values, reading
          each configured name as a path (`meta > updated`) via propertyPaths();
          a property that cannot be written (parent not a group, a group
          shared through a YAML reference, a group or list in its place,
          invalid name) is skipped with a reason
       -> processFrontMatter() writes ONLY changed keys (no write options),
          through writePath() on the live frontmatter; a callback that
          writes nothing throws NothingWritten, so the note is not
          re-serialized. A Sync revision that overtakes the pass cancels it
          the same way, and the pass is scheduled again
       -> store lastPluginWriteMtime, re-hash file, mark cache dirty
       -> debounced flush to hash-cache.json
```

### 5.1 Self-triggered modify suppression

After every automated write the code stores `file.stat.mtime` in `lastPluginWriteMtime`, and `handleFileChange` skips the next event whose mtime matches. This breaks the write -> modify -> write loop and applies to `handleFileChange`, `handleFileOpen`, **and every bulk write**. The guard holds whether or not mtime was preserved on the write - it stores whatever `file.stat.mtime` is post-write, which is exactly what the self-triggered event carries.

### 5.1a Dirty-editor-buffer write guard (issue #10)

Obsidian's `TextFileView` 3-way-merges any vault write of its own file into the live buffer - fuzzy diff-match-patch, per-hunk failure flags discarded - and shows "modified externally, merging changes automatically", **iff the view's private `dirty` flag is set** when the `modify` arrives. mtime is never consulted there. So `hasUnsavedEditorChanges(file)` - the Markdown half of the `getWriteBlock(file)` gate every write path consults - works like this: it checks **every** Markdown leaf showing the file (one can be clean while another is dirty), reads `dirty` through an `unknown` cast, and **fails closed** - a non-boolean `dirty` falls back to `getViewData() !== cachedRead()`, and an unreadable buffer counts as dirty. The other half, `excalidrawWriteBlock(file)`, does the same for open Excalidraw drawing views, identity first: leaves that cannot be tied to a file (a deferred background tab, a ghost pane, a FileView before `loadFile`) are skipped, and it is not consulted at all for a file the metadataCache knows is not a drawing (issue #22). For a view proven to show the file, idle and mounted must be PROVEN (both semaphores exactly `false`, `excalidrawAPI` an object, `isDirty()` returning exactly `false`), all read through `unknown` casts and failing closed - a dirty drawing reloads from disk on an external write and would lose the user's unsaved strokes.

Even after autosave, updating frontmatter can close the active cell in a native Live Preview table (reproduced on Obsidian 1.16.2). `getWriteBlock` checks for `.cm-table-widget:focus-within` in every Markdown pane showing the target file. While focus remains in the table, the retry timer checks focus without rereading or hashing the file. The next retry after focus leaves runs the normal checks.

Per path: `handleFileChange` defers the whole pass (no write, no hash refresh, one coalesced timer, no cap - Obsidian's 2 s autosave clears `dirty` shortly after typing stops); `handleFileOpen` **drops** the `viewed` stamp (it means "at open", so a later write would record a false time); bulk throws `BulkSkipped` and the modal reports the file as skipped. The manual command routes through `processFileWithLock` (which returns the result) so it cannot race the automatic path.

### 5.1b Revisions brought by Obsidian Sync (issue #34)

A note downloaded by Obsidian Sync is adopted as it is, because a date written into it goes back over text still being typed on the other device. It is recognized by content only: the SHA-256 of its raw bytes equals an entry of Sync's internal queue (`src/obsidianSync.ts`). When the text changed and `updated` did not follow, the cache entry keeps an *owed date* - the time of the edit on the other device - which the manual command writes, after refusing for the first minute. Bulk writes skip the note for that minute, the last-opened date is not written, and nothing writes into the note while a newer revision is downloading. A note that is new on this device is not read at the event; its revision is remembered and compared by the first pass that reaches it. A hint and, should the internals move, a warning appear once per session. Merges and every other kind of sync go through the usual change detection. Decisions and rejected alternatives: [`decisions/obsidian-sync-incoming-revisions.md`](decisions/obsidian-sync-incoming-revisions.md).

**No write path passes `{ ctime, mtime }`.** An earlier version pinned them for a note open in an editor, on the theory that this prevented the reload - it did not (the merge is gated on `dirty`), and it caused a real defect: a size-neutral re-stamp changed neither mtime nor size, Obsidian emitted no event, the open editor never learned about the write, and its next save reverted the stamp. Consequence accepted with the removal: with last-viewed enabled, opening a note now moves its `mtime`.

### 5.2 Change detection (content hashing)

`getContentForHashing()` extracts the part of the file that counts as a "change" per `hashTrackingMode` (`body` | `frontmatter` | `both`). The `created`/`updated`/`viewed` keys (plus any user-excluded keys) are stripped from the frontmatter before hashing, so the plugin's own writes cannot re-trigger detection. The hash is compared against `hash-cache.json`; equal hash => ignore the event.

### 5.3 Rate limiting & deferred retry

`minSecondsBetweenSaves` throttles `updated`. When a needed `updated` bump is rate-limited, `computeFrontmatterUpdates` returns `retryAfterMs`; `handleFileChange` checks this **before** writing anything, defers the WHOLE update (including a missing-`created` fill) to a scheduled retry, and deliberately does NOT cache the hash. This preserves the proven no-write retry path and avoids permanently losing the pending bump.

### 5.3a Freshness / no-op-write guard

The `updated` branch of `computeFrontmatterUpdates` (and the `viewed` write in `handleFileOpen`) is skipped when re-stamping would be a near-no-op - stopping the delayed redundant write that "shook" notes an external script had already stamped. Two checks: **(a) raw value-identity** - if `String(candidate) === String(existing)` the value FDM would write already equals the on-disk value; compared **raw, before `parseDate`**, so all-digit non-epoch formats (e.g. `yyyyMMdd`) that `parseDate` misreads as an epoch are still covered. **(b) asymmetric freshness** - if `(mtime - parseDate(updated)) / 1000 <= FRESHNESS_SEC` (= 5s, `src/constants.ts`) the stored value already covers mtime or is ahead of it, so it is preserved; signed, so a deliberately future-dated value is never clobbered and sub-window drift is absorbed (an accepted ≤5s precision loss). On a skip no `updatedValue`/`retryAfterMs`/`countedEdit` is produced, so `handleFileChange` takes its "no changes" branch: refresh the hash cache and stop - no write, no retry, no counter increment. `handleFileChange`'s ok result is `{ status: 'ok'; wrote: boolean; deferred?: boolean; blocked?: 'excalidraw'; skipped?: PropertySkip[] }` - `wrote` is true only when at least one property was written - so the manual command reports "already up to date" on a guarded skip with nothing skipped, "will update shortly" when the write is merely rate-limited/deferred (a real change is pending on the retry), one line per property left unwritten with its reason, and "updated" only on a real write.

### 5.4 Inversion prevention

After computing candidate values, the final `created`/`updated` pair is checked with `isInversion()` (symmetric, tolerance-aware). If inverted and a non-`disabled` strategy is configured, `applyInversionFix()` rewrites the pair and a one-time-per-session Notice is shown. Default strategy is `disabled` (no-op for existing users until opt-in).

### 5.4a Automatic dates master switch and work origin (issue #24)

`enableAutoUpdate` (UI: "Automatic dates", first row of the settings) is the switch for every automatic write: `created`, `updated`, `viewed`, and rename suppression. `automaticDatesAllowed()` (switch on and not paused) is checked when an event arrives AND when queued work runs, so switching off or pausing also stops writes already waiting on a debounce or retry timer. Every pass carries a `WorkOrigin`: `'auto'` for event-driven work, `'manual'` for the "Update timestamps for current file" command. All deferral paths (dirty buffer, Excalidraw mid-save, rate limit, file lock) go through one `scheduleRetry(file, delay, origin)`; because a single per-file timer serves both origins, manual requests are recorded in `manualPending` so an automatic re-arm never downgrades a manual retry. Manual work ignores the switch. There is no catch-up when the switch turns back on: a dropped pass does not refresh the hash, so the next edit detects the change. `created` is filled on a note's first processed edit, never on the `create` event itself.

A manual pass on content whose hash still matches the cache runs in **fill-missing-only** mode: it adds a missing `created`/`updated`, keeps an existing `updated`, does not move the edit counter, schedules no rate-limit retry, and skips the out-of-order fix.

The status bar indicator (`FDM: on` / `FDM: off` / `FDM: paused (Xm)`) follows `statusBarMode` (`always` / `when-inactive` / `never`); clicks and the toggle command go through `setAutomaticDates()`, which also refreshes the declarative settings snapshot. While the switch is off and any date is enabled, settings show a hint row (the only signal on mobile).

### 5.5 New-file delay

Template plugins (Templater, Daily Notes) populate a file right after creation. `delayForNewFiles` (default 5000ms) suppresses processing during a window; a deferred modify is replayed once the window expires, so template-populated files still get stamped without capturing the empty initial state. The `create` listener is registered inside `workspace.onLayoutReady`, because Obsidian fires `create` for every existing file while the vault loads. Renaming a note inside the window re-arms it under the new path with the remaining time (`migratePendingWork`, which also moves a pending retry); a window that expires during a bulk run is extended until the run ends.

### 5.6 Hash cache lifecycle

Loaded on startup with runtime type validation (mirrors `sanitizeSettings`) + GC of orphaned entries + optional auto-population. Capped-debounce flush (30s debounce, 300s max delay). LRU eviction past `hashCacheMaxSize` (default 10,000).

### 5.7 Experimental rename-link suppression (opt-in, default off)

Renaming note `A` makes Obsidian rewrite the `[[A]]` links inside every note that pointed at it. Those notes really change on disk, so the pipeline stamps `updated` on notes the user never opened (issue #18). The rewrite is a plain `vault.process` - no flag, no operation id, no dedicated event - so it cannot be detected. `experimentalSkipRenameLinkUpdates` instead **predicts** it:

1. **Arm** synchronously inside the existing `vault.on('rename')` listener, the only moment before any link is rewritten. Two undocumented internals gate it, both read through `unknown` casts in `try/catch`: `fileManager.inProgressUpdates` must be an **array** (it is `null` for a plain `Vault.rename`, which never rewrites links - verified on a live Obsidian 1.13.4), and `fileManager.updateQueue.promise` is captured **once** (it is a mutable field, reassigned on every `queue()` call). The candidate scan (`resolvedLinks`), the `getFileCache` reference snapshots and the `vault.read` calls are all issued before the first await, so the snapshot wins the race when Obsidian's "Automatically update internal links" is on. At most one rename is armed; a second `rename` event cancels the batch, which is how folder moves are excluded.
2. **Wait** on the captured promise - it settles after the rewrites land, however long the "Update links" modal stayed open. A rejection means suppress nothing.
3. **Verify** per note: rebuild the exact bytes Obsidian should have written (`fileToLinktext` is Obsidian's own link-form chooser and is always called, never reimplemented; the pure grammar lives in `src/renamePrediction.ts`) and compare the whole file byte for byte. Only an exact match calls `populateCacheForFile(file, actual.trim())`, which makes the already-scheduled debounced pass find `unchanged` and stamp nothing. No timer is cleared - `modifyTimers` serves four unrelated purposes with no record of which is which.

The governing rule is **fail toward stamping**: an extra `updated` is cosmetic, a missing one is silent and gone. A wrong prediction therefore costs coverage, never data. v1 covers wikilinks and wiki-embeds only (embeds carrying dimensions included - the alias rule leaves the pipe segment alone); Markdown links, frontmatter links, folder moves, notes with unsaved editor changes, and renames exceeding `RENAME_SUPPRESSION_MAX_SOURCES` (50 notes) or `RENAME_SUPPRESSION_MAX_BYTES` (4 MB of snapshots) all keep today's behaviour. The whole feature is gated on `enableContentHashCheck`, since the hash cache is the only channel it acts through. See `CLAUDE.md` -> "Experimental rename-link suppression" for the full decision record.

### 5.7a A rename counted as an edit (issue #26, opt-in, default off)

`countRenameAsEdit` makes a change of a note's NAME an edit of that note. A rename changes neither the text nor the mtime, so the `rename` listener remembers it (`noteRename`, a map keyed by the `TFile` object) and an ordinary `handleFileChange` pass writes the date with every guard of an edit.

Obsidian puts updated links at the offsets it remembered BEFORE the rename and compares nothing, so a write in between corrupts the note (proven by e2e P1). `waitForLinks` therefore waits for `fileManager.updateQueue.promise`, and the pass checks that no newer link update has started. Only the date of the rename waits; other writes behave as without the setting.

When something stands in the way - the internal field is missing, Obsidian Sync has just brought the note, it is a drawing, starts with a byte order mark or is not indexed yet - the note goes without that date.

The lock of a running pass (`processingFiles`) moves to the new path on a rename, whatever the setting. Files outside the vault (`file:` paths, Obsidian 1.14+) are written into by the manual command only and never enter `hash-cache.json`. Decision record: `docs/decisions/rename-as-edit.md`.

### 5.8 Nested property paths (issue #28)

Each of the four property names may be a path with `>` between levels (`meta > updated`, `parent > meta > viewed`), mixed freely with flat names; a dotted name stays one flat property. `src/propertyPath.ts` (pure) parses, reads and writes paths; `propertyPaths()` in `main.ts` is the single write-boundary resolution used by the pipeline, the `viewed` stamp and the date-writing bulk tools. Writes run inside the `processFrontMatter` callback against the live frontmatter: a missing group is appended at the end, `meta:` becomes a group in place, and a parent that is not a group - or a group shared with another property through a YAML reference (`&`/`*`; Obsidian itself expands such a reference into independent copies whenever it rewrites the block for any other write), or a group/list where a value goes, for flat names too - is never replaced; only that property is skipped, with a reason (manual command notice, bulk tables, one automatic notice per session). Keys are read and written as own properties only, so a name like `__proto__ > updated` cannot reach `Object.prototype`. When the live frontmatter refuses every value, nothing is re-serialized: the automatic pass throws the internal `NothingWritten` marker, bulk throws `BulkSkipped` (`writeTargetsOrSkip`), so the note is listed as skipped. The out-of-order fix writes both dates or neither. Two names nested in one another are refused in the form, at load and at write time; two equal date names only in the form. The hash filter keeps the original line filter byte for byte for flat names (golden-tested) and removes nested paths with an indentation-aware second pass, which also drops a group left holding only the plugin's keys and an empty group on a plugin key's path (`meta:`, `meta: {}`), so the plugin's first write - creating or filling the group - never changes the hash. Decision record: `docs/decisions/nested-property-paths.md`.

## 6. Bulk operations subsystem (`src/bulk/` + modals)

Shared building blocks (no `BaseBulkModal`; composition over inheritance):

| Module | Responsibility |
| --- | --- |
| `bulk/PhaseModal.ts` | Thin `Modal` host: phase navigation (`goTo`/`back`) + open-state lifecycle only. No operation logic. |
| `bulk/write.ts` | `applyFrontmatterWrite` - the single canonical safe bulk write (skips a note with unsaved changes or one Obsidian Sync is bringing, no `{ctime,mtime}`, set `lastPluginWriteMtime`, refresh hash). |
| `bulk/scan.ts` | `runBatchedScan` - batched per-file compute (yields every 50 files) with progress + abort. |
| `bulk/executePhase.ts` | `runExecutePhase` - execute loop owning `bulkRunning`, per-file error capture into `result.failures` (label + message), abort + `onComplete`. |
| `bulk/chrome.ts` | Shared render helpers (header, button bar, warning, summary, paginated diff table, download button, failure table, progress). `PREVIEW_MAX_ROWS = 100`. |
| `bulk/pagination.ts` | Pure page math (`getPageCount`/`clampPage`/`getPageSlice`). Unit-tested. |
| `bulk/export.ts` | Pure `toTSV` + `downloadPreviewAsFile` (local TSV download via transient object URL; desktop-only; no clipboard). |

The five modals (each extends `PhaseModal`, composes the blocks):

| Modal | Flow | Destructive? |
| --- | --- | --- |
| `BulkPopulateTimestampsModal` | configure -> preview -> execute | Red iff overwrite-all; blue for fill-missing |
| `RenameKeyModal` | configure -> preview -> execute | Red iff delete/overwrite; blue for pure copy |
| `ReformatDateModal` | configure -> preview -> execute | Always red (rewrites existing values in place) |
| `FindInversionsModal` | detection-first (auto-scan -> table + inline strategy -> execute) | Red (fixes existing values) |
| `UpdateAllCacheData` | confirm -> execute | Blue (non-destructive sidecar rebuild) |

### Destructive operation UX (invariant)

Every data-mutating bulk op presents a **mandatory dry-run preview** showing **every** changed row (paginated, not truncated) before Run is reachable, plus a neutral "Download full preview" (TSV). Run button color is the contract: **red** iff the op replaces/deletes existing user values; **blue** iff it only adds missing values or touches sidecar data. Use `.setDestructive()` for red (`ButtonComponent.setWarning()` is deprecated as of the 1.13 API). On per-file failure the modal shows a `File | Error` table - never "check the console" (the console is empty in production; `logError` is gated behind `__DEV_MODE__`).

## 7. Settings & the ingestion boundary

`data.json` is external input (hand-editable, sync-rewritten). `loadSettings()` runs the raw object through pure `sanitizeSettings(raw)`, which coerces every wrong-typed known field back to its `DEFAULT_SETTINGS` default (finite-number checks, `Array.isArray` for the exclude-keys array, explicit enum membership for `hashTrackingMode`/`inversionFixStrategy`) while preserving unknown keys. This single boundary prevents a whole class of "corrupt settings crash onload" bugs. `parseFilterRules` additionally hardens its own input (accepts `unknown`).

The settings tab itself (`FrontmatterDateManagerSettingsTab`) builds a **declarative** tree via `getSettingDefinitions()` instead of an imperative `display()` render - every control is a plain definition object (`type: 'toggle' | 'text' | 'number' | 'dropdown' | 'list' | 'page' | ...`) that Obsidian renders and diffs itself, which makes every setting searchable from the app's own settings search. All value reads/writes funnel through one `setControlValue` helper so validation and persistence stay centralized. The former "Ignore these properties" chip list is now a native `type: 'list'` control; because a list cannot nest inside a group, it sits at top level and carries its own heading so the entries stay visibly tied to the input row that feeds them. The old Advanced/filter-rules collapsible sections became declarative sub-pages (`type: 'page'`) reached by clicking a named row; rows inside a sub-page are left unnamed where the page header already states the title. The plugin keeps the built tab instance on `this.settingsTab`; because the declarative tree is a point-in-time snapshot, `onExternalSettingsChange()` calls `settingsTab.update()` to rebuild it after settings change outside the UI (e.g. sync rewriting `data.json`).

## 8. Date handling - parse must invert format

`formatDate` always renders in the configured timezone (`{ in: tz(timezone) }`). Any code that parses a stored date back must use the **same** zone, or values silently shift by the host<->settings offset on round-trip. `parseDateValueWithZone` (`src/utils.ts`) threads one `tzOptions` through every deterministic strategy. Numeric epochs are disambiguated by magnitude (`epochNumberToDate`, `< 1e11` => seconds) because `new Date(n)` assumes ms.

## 9. Internationalization (`src/i18n/`)

The whole UI ships in 21 languages and follows Obsidian's app language automatically (no plugin setting). The locale is resolved **once at module load**:

```
getLanguage()  [obsidian]
  -> code in LANGUAGE_MAP? use it, else 'en'   [src/i18n/index.ts]
  -> deep-merge the locale over STRINGS_EN (per-key fallback to English)
  -> exported read-only `strings`
  -> read by settings tab / the five modals / bulk chrome / main.ts (commands, notices, status bar)
```

- **`i18n/locales/en.ts`** (`STRINGS_EN`) is both the source-of-truth string object **and** the type shape (`type Strings = typeof STRINGS_EN`; never `as const`, so leaves infer as `string` and each locale's `Strings` stays assignable). `ru.ts` is hand-verified; the other 19 (`ar de es fa fr id it ja ko nl pl pt pt_br th tr uk vi zh_cn zh_tw`) are AI-generated baselines. Every locale is a COMPLETE `Strings` object (all keys declared, untranslated leaves seeded with the English value); completeness is enforced by the type and the `locale completeness` test, and the per-key English fallback is kept only as runtime defense.
- **`i18n/format.ts`** is the pure `{token}` substituter (no Obsidian dependency, unit-tested). Static strings are plain properties; dynamic ones are `{token}` templates resolved by `format()` (unknown/missing tokens render the literal `{key}` - loud, not silent).
- **`i18n/index.ts`** owns detection + the deep-merge and re-exports `format` + `LANGUAGE_MAP`. `LANGUAGE_MAP` keys on exact codes plus explicit aliases (`zh`/`zh-CN`/`zh_cn` -> Simplified, `zh-TW`/`zh_tw` -> Traditional, `pt-BR` -> Brazilian); codes are never "normalized". `strings` is **read-only** - merge returns untouched subtrees by reference from `STRINGS_EN`, so assigning to `strings.*` would mutate the English source.
- **RTL:** `styles.css` uses logical CSS properties (`*-inline-start`/`-end`, `text-align: start`) so the `ar`/`fa` locales mirror correctly; they ship as written and follow the element's `direction`, which Obsidian sets on its modals.
- **Floor:** detection relies on `getLanguage()` (`@since 1.8.7`), comfortably below the current `minAppVersion` floor of 1.13.0 (raised `1.11.0 -> 1.13.0` for the declarative settings API, not for i18n).
- **Out of scope (kept English):** `manifest.json` name/description, note content/frontmatter values (safety invariant), the marketing-screenshots pipeline, and `filterRules.ts` parse-error messages (the module is Obsidian-free; only its error *wrapper* is translated). The three files that already import date-fns `format` (`main.ts`, `ReformatDateModal.ts`, `Settings.ts`) import the i18n helper aliased as `t`.

## 10. Testing strategy

- **Unit (vitest, 48 spec files in `src/__tests__/`, incl. `bulk/`):** all pure logic and testable seams - date parse/format, filter rules, nested property paths (incl. a golden test pinning the flat-name hash filter byte for byte), inversion detect/prevent, sanitizeSettings, hash cache, debounce, `handleFileChange` entry point, each modal's `compute*`/`rebuildAll`, the bulk blocks (`write`, `scan`, `executePhase`, `pagination`, `export`), and the i18n layer (`format.test.ts`; `i18n.test.ts` adds locale key-coverage plus value-integrity guards - no empty-string overrides, every translated value keeps English's exact `{token}` set). The `obsidian` module is mocked (`src/__mocks__/obsidian.ts`, now including a `getLanguage()` stub); DOM rendering is not unit-tested (the mock no-ops DOM).
- **E2E (WebdriverIO + real Obsidian, pinned 1.16.2, in `e2e/`):** only the seams the unit mock cannot reach - real `processFrontMatter` serialization (body/key-order/comments survive; nested groups created and appended to, a parent that is not a group and a group shared through a YAML reference left untouched), number-vs-string on disk, self-trigger suppression on real `mtime`, the five bulk modals via real DOM clicks, the native settings exclude-list UI, and the experimental rename-link suppression (11 scenarios - its gates are Obsidian internals plus the blocking "Update links" prompt, none of which the mock can reproduce). Manual/pre-release, not in CI. Requires Node 22.23.4+, 24.22.1+ or 26.12.1+ (WebdriverIO 10).

See [Development Guide](./development-guide.md) for commands.

## 11. Build & distribution

esbuild bundles to `dist/`; `manifest.json` is copied; `styles.css` -> `dist/styles.css` via lightningcss. Release is driven by pushing a bare `N.N.N` tag (no `v` prefix - Obsidian requires this) which triggers `.github/workflows/release.yml` to build and publish assets. See [Deployment Guide](./deployment-guide.md).

## 12. Community review compliance (a hard constraint)

The plugin targets the Obsidian community store, whose automated scanner runs `eslint-plugin-obsidianmd` (recommended ruleset), **ignores this repo's eslint config**, and **forbids disabling its rules** (`Disabling '<rule>' is not allowed`). `eslint.config.mts` mirrors that with `no-restricted-disable: obsidianmd/*`; `src/` is linted at least as strictly as by the scanner, while `e2e/` follows the plugin's exemptions for test code. The 2026 safety scorecard adds **capability disclosures** (informational, non-failing): this plugin keeps Vault Enumeration (irreducible - `getMarkdownFiles()` only) and removed Clipboard Access (replaced clipboard export with a file download). See `CLAUDE.md` -> "Obsidian Community Plugin Review Requirements" for the full ruleset.
