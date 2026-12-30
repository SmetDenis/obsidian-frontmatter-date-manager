# Obsidian - Frontmatter Date Manager

**English** | [简体中文](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/main/README.zh-CN.md) | [Русский](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/main/README.ru.md) | [Deutsch](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/main/README.de.md) | [日本語](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/main/README.ja.md)

[![CI](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/actions/workflows/ci.yml/badge.svg)](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/SmetDenis/obsidian-frontmatter-date-manager)](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/releases/latest)
[![Obsidian](https://img.shields.io/badge/Obsidian-v1.13.0+-7C3AED)](https://obsidian.md)
[![Obsidian downloads](https://img.shields.io/badge/dynamic/json?logo=obsidian&color=7C3AED&label=downloads&query=%24%5B%22frontmatter-date-manager%22%5D.downloads&url=https://raw.githubusercontent.com/obsidianmd/obsidian-releases/master/community-plugin-stats.json)](https://community.obsidian.md/plugins/frontmatter-date-manager)
[![License: MIT](https://img.shields.io/github/license/SmetDenis/obsidian-frontmatter-date-manager)](LICENSE)

Automatically update `created`, `updated`, and `viewed` dates in YAML frontmatter when editing notes in Obsidian.

## Why this plugin?

- **Manual timestamp maintenance is tedious.** Updating `created` and `updated` in frontmatter by hand every time you edit a note is error-prone and breaks your writing flow.
- **Obsidian has no built-in frontmatter date management.** It tracks `ctime`/`mtime` at the filesystem level but doesn't automatically write or maintain date properties inside your notes.
- **Sync tools cause false updates.** Obsidian Sync, iCloud, Syncthing, Dropbox, and Git-based sync modify files without real content changes. Without content hashing, every sync would trigger a timestamp update - creating noise and potentially infinite sync loops.
- **Templates and automation plugins conflict.** Templater, Daily Notes, QuickAdd, and similar plugins create and immediately modify files. Without a configurable delay, timestamps get written before the template is fully applied, resulting in incorrect dates.
- **Existing vaults lack timestamps.** When you adopt the plugin on a vault with hundreds or thousands of notes, you need a way to bulk-populate timestamps from filesystem dates - not update each note one by one.
- **Manual entry leads to inconsistent formats.** Different notes end up with `2024-01-15`, `Jan 15, 2024`, `15.01.2024`, and other variations. The plugin enforces a single configurable format across the entire vault.
- **No automatic "last opened" tracking.** Obsidian tracks when a file was modified but has no concept of when you last *read* it - and no other plugin writes this into frontmatter. This plugin can optionally stamp a `viewed` date every time you open a note, making it queryable via Dataview for spaced repetition, review workflows, and "what haven't I looked at in months?" dashboards.

## Features

- Auto-update `updated` field on file modification (syncs with `mtime`)
- Auto-set a missing `created` field on a note's first edit (syncs with `ctime`)
- Auto-set `viewed` field when a file is opened - unique feature not found in other plugins (disabled by default)
- Count how often you edit each note (`updated_count`, disabled by default) - an approximate activity signal you can sort or filter in Bases/Dataview to find your most-edited notes
- Keep any date or the edit count inside a group (`meta > updated`), mixed freely with top-level properties
- Customizable date format (uses [date-fns](https://date-fns.org/v4.1.0/docs/format) syntax)
- Timezone support with IANA timezone autocomplete
- String and number property types (number useful for Unix timestamps)
- Gitignore-style file filter rules with preview and validation
- Configurable minimum interval between updates
- Delay for newly created files (compatibility with Templater, Daily Notes, etc.)
- SHA-256 content hashing to detect real changes (prevents false updates from sync tools)
- Change detection mode: note body only, properties only, or both
- Property exclusion from change detection
- Run a command after dates are updated
- Bulk-fill dates from each file's own dates on disk, with dry-run preview
- Rename a property across all notes (migrate old names with preview)
- Reformat existing dates from one format to another (parse old, write new, with preview)
- Every bulk preview is paginated (Prev/Next), shows all affected files (no row cap), and can download the full diff as a TSV file on desktop (saved to your system downloads, never written into your vault)
- One "Automatic dates" switch for all automatic writes, from settings, the command palette, or the status bar (with a clear hint in settings while it is off)
- Pause automatic dates for 5 minutes with automatic resume
- Multilingual UI following Obsidian's app language - English and Russian hand-checked, plus 19 baseline translations, all with per-key fallback to English
- Works on desktop and mobile

## Screenshots

![Created, updated, and last-opened dates maintained automatically in a note](screenshots/01-automatic-dates.png)

![Bulk-fill dates for an existing vault from each file's own history, with a dry-run preview](screenshots/02-populate-vault.png)

![Reformat mixed date formats to one standard, with a guard for ambiguous day/month dates](screenshots/03-reformat-dates.png)

![Organised, plain-language settings](screenshots/04-settings.png)

![Gitignore-style filter rules that choose exactly which notes get dates](screenshots/05-filter-rules.png)

## Installation

Requires Obsidian **1.13.0 or newer**.

### Community plugins

In Obsidian, open Settings > Community plugins > Browse, search for **Frontmatter Date Manager**, and click Install.

### Manual installation

Download `main.js`, `manifest.json`, and `styles.css` from the
[latest release](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/releases/latest)
into `<vault>/.obsidian/plugins/frontmatter-date-manager/`.

## Usage

The plugin runs automatically after installation. When you edit a markdown file, it updates the `updated` property with the current modification time. If the `created` property is missing, it sets it to the file's creation time - on that first edit, not at the moment the file appears (a note created with content and never edited, e.g. by a web clipper, gets `created` on its first edit or from the command below). Optionally, enable the `viewed` date in settings to record when you last opened each note.

All of this is controlled by one switch, **Automatic dates**, at the top of the settings. With it off the plugin never writes on its own - not `created`, `updated`, or `viewed` - and dates change only through the command below or the bulk tools. Turning it off also stops writes that were already waiting (for example, the short delay after an edit). Settings show a hint while it is off.

Configure behavior in **Settings -> Frontmatter Date Manager**.

### Commands

| Command                                | Description                                             |
|----------------------------------------|---------------------------------------------------------|
| **Update timestamps for current file** | Update the active note's dates now. Works even while automatic dates are off. If the note has not changed since the last update, it only adds dates that are missing and keeps the existing ones. A note edited on another device and brought by Obsidian Sync gets the date of that edit |
| **Turn automatic dates on or off**     | Turn the "Automatic dates" switch on or off              |
| **Pause automatic dates for 5 minutes** | Temporarily pause automatic dates with automatic resume |

**Status bar indicator** - shows `FDM: off` or `FDM: paused (Xm)` (and `FDM: on` if you choose "Always"); click it to turn automatic dates on or off. The "Status bar indicator" setting chooses when it appears. Mobile has no status bar - use the settings hint instead.

## Settings

Every option is findable through Obsidian's settings search. The gitignore-style skip rules and the advanced options (new file delay, cache, post-update command) live on their own sub-pages inside the plugin's settings tab.

| Setting                            | Default                 | Description                                                                      |
|------------------------------------|-------------------------|----------------------------------------------------------------------------------|
| Automatic dates                    | `true`                  | Let the plugin add and update the dates below on its own; when off, only the command and bulk tools write |
| Track creation date                | `true`                  | Add a creation date to notes that don't have one yet, on the note's first edit   |
| Created property                   | `created`               | Property name where the creation date is saved; `>` puts it in a group, e.g. `meta > created` (see [Nested properties](#nested-properties)) |
| Track last-edited date             | `true`                  | Update this date whenever you edit the note                                      |
| Updated property                   | `updated`               | Property name where the last-edited date is saved; `>` puts it in a group        |
| Count edits                        | `false`                 | Add a number property that goes up by one on each edit (an approximate activity count, not an exact history) |
| Edit count property                | `updated_count`         | Property name where the edit count is saved; `>` puts it in a group               |
| Count a rename as an edit | `false` | Renaming a note in Obsidian updates its last-edited date, like an edit of the text; see the FAQ |
| Track last-opened date             | `false`                 | Save the date each time you open the note                                        |
| Viewed property                    | `viewed`                | Property name where the last-opened date is saved; `>` puts it in a group        |
| Date format                        | `yyyy-MM-dd'T'HH:mm:ss` | Date & time format ([date-fns syntax](https://date-fns.org/v4.1.0/docs/format))  |
| Timezone                           | `""` (system)           | IANA timezone identifier; empty uses the system timezone                         |
| Save number-only dates without quotes | `false`              | Output numbers instead of quoted text for digit-only formats                     |
| Status bar indicator               | `Only when off or paused` | When to show the automatic dates state in the status bar (`Always` / `Only when off or paused` / `Never`) |
| Minimum seconds between updates    | `30`                    | Minimum interval between date updates                                            |
| Include Excalidraw drawings        | `true`                  | Add dates to Excalidraw drawings too; turn off to leave drawings alone           |
| Files and folders to skip          | `""` (all files)        | Gitignore-style rules: lines exclude, `!` re-includes, `#` comments (own sub-page) |
| Change detection (content hashing) | `true`                  | Write the date only when content actually changes (SHA-256 hashing)             |
| What counts as a change            | `body`                  | What triggers updates: `body`, `frontmatter`, or `both`                          |
| Ignore these properties            | `[]`                    | Properties to ignore in change detection; add several at once, comma-separated; nested names with `>` work too |
| New file delay                     | `5000` ms               | Wait before processing newly created notes                                       |
| Auto-populate cache on startup     | `true`                  | Build change-detection data for uncached notes when the plugin loads             |
| Maximum cache entries              | `10000`                 | Oldest unused entries are removed when the cache exceeds this limit              |
| Experimental: skip date update after renaming a note | `false` | Notes linking to a renamed note keep their existing date. `[[wikilink]]` links and single-note renames only; needs change detection on |
| Command after update               | `""` (none)             | Obsidian command to run after each date update                                   |

### Modified-before-created dates

| Setting                          | Default    | Description                                                                                                                       |
|----------------------------------|------------|----------------------------------------------------------------------------------------------------------------------------------|
| `How to fix out-of-order dates`  | `disabled` | What to do when the last-edited date is earlier than the creation date. Applies to automatic edits; `disabled` means detect-only. |
| `Ignore tiny differences (seconds)` | `0`     | Ignore out-of-order dates when the gap is smaller than this. Useful to suppress sub-second clock skew.                            |
| `Find out-of-order dates`        | _(action)_ | Scans your notes (respects skip rules) and lists ones where the last-edited date is earlier than the creation date. Apply the fix in the modal. |

Available strategies: `Set creation date to the last-edited date`, `Set last-edited date to the creation date`, `Set both to the most recent date`.

## Date format examples

| Format string           | Example output            |
|-------------------------|---------------------------|
| `yyyy-MM-dd'T'HH:mm:ss` | 2026-04-12T14:30:00       |
| `yyyy-MM-dd HH:mm:ss`   | 2026-04-12 14:30:00       |
| `dd.MM.yyyy HH:mm`      | 12.04.2026 14:30          |
| `t`                     | 1776268200 (Unix seconds) |
| `T`                     | 1776268200000 (Unix ms)   |

> **Note:** This plugin uses **date-fns**, not Moment.js. Common migration: `YYYY` -> `yyyy`, `DD` -> `dd`.

## Nested properties

Any of the four property names - creation date, last-edited date, last-opened date and edit count - can point inside a group: separate the levels with `>`. Mix top-level and nested names freely, at any depth:

| Setting          | Value                    |
|------------------|--------------------------|
| Created property | `created`                |
| Updated property | `meta > updated`         |
| Viewed property  | `parent > meta > viewed` |

```yaml
created: 2026-10-21T09:00:00
meta:
  source: web
  updated: 2026-10-21T10:30:00
parent:
  meta:
    viewed: 2026-10-21T10:35:00
```

- A name without `>` works as before, with one exception for safety: a group or list sitting where a date goes is no longer replaced (see below). A dot stays part of the name: `meta.updated` is one top-level property, and the settings say so under the field.
- A missing group is created at the end of the properties, and a new date goes at the end of its group. Other keys of the group and their order are never touched; an empty `meta:` simply becomes the group.
- Only groups are supported, not lists of items (`meta:` followed by `- updated: ...`).
- If the group's place holds something else (`meta: draft`, a list, a number), only that date is skipped, and the plugin tells you why: the **Update timestamps for current file** command in its notice, the bulk tools in a table, automatic updates once per session. A group or list sitting where a date goes is never replaced - for top-level names too.
- A group shared with another property through a YAML reference (`base: &shared` and `meta: *shared`) is never written into - a date there would also appear under the other property. That date is skipped, and the plugin says why. Obsidian itself turns such a reference into two separate copies whenever it saves any other property of the note; after that, the date is written as usual.
- Two names can't sit inside one another (`meta` and `meta > updated`) - the settings show an error.
- **Ignore these properties** understands the same syntax (`meta > lastSync`).
- Obsidian's Properties panel can't edit nested values - edit them in source mode. Bases and Dataview read them with a dot: `meta.updated`.
- Changing a name doesn't move dates already written under the old one.
- Update the plugin on all your devices before switching to a nested name: an older version writes `meta > updated` as one top-level property with that literal name.

## Finding your most-edited notes (optional)

Once **Count edits** is on, the `updated_count` property is a plain number you can sort and filter however you like. The plugin only writes the number - composing a view is up to you. For example, a Dataview query for the notes you edit most:

````markdown
```dataview
TABLE updated_count, updated
WHERE updated_count
SORT updated_count DESC
LIMIT 20
```
````

Or in Obsidian **Bases**, sort by `updated_count` descending (optionally filter by a recent `updated`). The count is an approximate activity signal, not an exact history - it starts from the moment you enable the feature. It goes up once per edit *session*, not per keystroke: rapid edits within your **Minimum seconds between updates** window count as one. Running the **Update timestamps for current file** command also counts, unless it only sets the date of an edit made on another device; bulk operations (populate/reformat/rename) rewrite dates without changing the count.

## FAQ

### First installation

> Will the plugin modify all my existing notes when I first enable it?

No. The plugin only processes a file when you edit it. On first load it builds a background hash cache of your existing files to prepare for change detection, but it never writes timestamps during this process. Your vault stays untouched until you actually edit a note.

> How do I add timestamps to notes I wrote before installing?

Use Settings → Bulk operations → Set dates from the file's own dates. It reads each file's own creation and modification dates on disk and writes them into your note's properties, with a dry-run preview so you can review before committing. Default mode is "Fill missing only" - existing dates are not overwritten. If your vault syncs via iCloud or Obsidian Sync, those on-disk dates may have been reset by the sync service - review the preview carefully.

> I use Templater / Daily Notes / QuickAdd. Will the plugin conflict with them?

No. The plugin waits 5 seconds (configurable: Settings → Advanced → New file delay) before processing newly created files, giving template plugins time to finish.

> Do I need to add properties to every note manually first?

No. If a note has no properties yet, the plugin creates the `---` block and inserts the dates on the next edit. If properties already exist, it adds the date properties alongside your existing ones.

> What date format works best with Dataview?

The default `yyyy-MM-dd'T'HH:mm:ss` (ISO 8601) works out of the box. Dataview can parse, sort, and compare it natively.

> The plugin uses date-fns, not Moment.js. Does that affect me?

Only if you customize the date format. Key difference: use `yyyy` (not `YYYY`) for year, `dd` (not `DD`) for day. The plugin shows a hint in settings if it detects a Moment.js-style format.

### Everyday usage

> I only want the creation date. Which settings do I need?

Keep **Automatic dates** on, keep **Track creation date** on, and turn off **Track last-edited date** and **Track last-opened date**. **Automatic dates** is the switch for everything the plugin writes on its own, including `created`: with it off, no date is added automatically, and the settings show a hint saying so. `created` is added on a note's first edit; for notes that are never edited, run **Update timestamps for current file** or the bulk "Set dates from the file's own dates" tool.

> I enabled "viewed" timestamps but they don't appear in some notes.

The viewed timestamp is only written when you open a file. Notes you haven't opened since enabling the feature won't have the field yet. The same filter rules and minimum-interval setting apply to viewed writes, and the stamp is skipped for that opening if the note has unsaved changes or a focused table in another open editor. Note that writing this date does change the file, so with the feature enabled, opening a note updates its modification time on disk.

> What about Excalidraw drawings?

Excalidraw drawings are ordinary notes with an `excalidraw-plugin` property, so they get dates like any other note. Turn off **Include Excalidraw drawings** in the settings to leave them alone. Two details are deliberate: the plugin never writes into a drawing that has unsaved changes (Excalidraw would reload the file from disk and discard your strokes) - the date lands right after Excalidraw saves; and the last-opened date is never written to drawings, because that write happens at the riskiest moment (opening an idle drawing). Rename key and Reformat dates always cover every Markdown note, drawings included, regardless of the toggle.

> While I type, `updated` doesn't change right away. Why?

The plugin never writes into a note that has unsaved changes in an open editor - Obsidian would merge that write into your live text and show a "modified externally" popup. In Live Preview, a table can keep focus after autosave. The plugin waits until you leave the table so the date update won’t close the cell you’re editing. Outside tables, the date update waits until the note is saved (Obsidian saves on its own a couple of seconds after you stop typing) and then lands by itself. For the same reason, a bulk operation skips notes with unsaved changes and lists them at the end: save or close those notes and run the preview again.

> I edited tags or aliases, but `updated` didn't change. Is that a bug?

No. By default, change detection only looks at the note body - only changes below the properties block trigger a date update. To include property changes, switch Settings → Change detection → What counts as a change to "Both".

> Will syncing (iCloud / Obsidian Sync / Dropbox) cause false timestamps?

With the default change detection, rewriting a file without changing the tracked content leaves its dates alone.

A note that **Obsidian Sync** brings from another device is left exactly as it came: the plugin does not add dates to it, does not count the edit, and does not run the post-update command. Writing a date there would send the note back, and that can overwrite text still being typed on the other device. If the other device has no plugin, the note keeps its previous date - the plugin tells you so once per session. To set the date of that edit, open the note and run **Update timestamps for current file**; for a minute after the note arrives the command refuses and says why.

What to know:

- **Update the plugin on every device that runs it.** The protection works on the device that receives the note.
- If you turn on the last-opened date, it is not written either when you open a note that arrived less than a minute ago or is still downloading.
- Your own edits are dated as usual, and so is a note Sync had to merge because it was edited on both devices. While a newer version of the note is still downloading, the date waits for it.
- Bulk operations skip a note that arrived less than a minute ago or is still downloading, and list it at the end.
- For a note that did not exist on this device before there is no hint, and after a restart the command keeps its date.
- The plugin recognizes these notes by the internals of Obsidian Sync. If a new Obsidian version changes them, the plugin tells you that the protection does not work.
- iCloud, Syncthing, Dropbox, and Git give the plugin no way to tell a synced note from your own edit. There, turn on **Automatic dates** only on the devices where you edit.

> I renamed or moved a note. Does the plugin lose track of it?

No. The hash cache entry is automatically migrated to the new path, and the dates stay as they are.

> Can renaming a note count as an edit?

Yes: turn on **Count a rename as an edit**, under **Track last-edited date**. A new name then updates the date with the same rules as an edit of the text: filter rules, the minimum interval, the edit count if it is on.

- Only a change of the name counts, not a move to another folder. A rename made on another device or in the system's file manager does not count: Obsidian sees it as one note deleted and another created.
- If Obsidian asks whether to update links, the date appears after you answer. Writing earlier could damage the text. The date is still the moment of the rename; only a note that links to itself gets the moment of your answer.
- A new note renamed within the delay for new files is still being created, so that does not count. With a delay of 0 it does.
- Excalidraw drawings and notes that start with a byte order mark (BOM) are not dated for a rename.
- A note that **Obsidian Sync** brought less than a minute before the rename keeps its old date.
- The post-update command runs only if the renamed note is the one in front.
- Update the plugin on every device. An older version on another device may replace the date and count one more edit. With sync tools other than Obsidian Sync this can happen once even with the current version, if the date had to wait long.
- Checked on desktop, not yet on phones.

> Does the plugin change files outside my vault?

Only when you ask. Obsidian 1.14 and newer can open a Markdown file from outside the vault on a computer. The plugin does not add dates to it by itself when you edit or open it. The **Update timestamps for current file** command does.

> I changed the date format. Will old timestamps be converted?

Not automatically. Use Settings → Bulk operations → Reformat dates to standardize all values. The plugin auto-detects existing formats (ISO 8601, European, US, numeric timestamps) and rewrites them using your current format. Preview all changes before applying.

> A date like `01/05/2024` could mean January 5 or May 1. What happens?

Such ambiguous day/month dates are left unchanged by default - the plugin never guesses. The preview shows how many were found and offers a one-click choice (day first or month first), pre-suggested from your system region, so you decide before anything is rewritten. Dates with only one valid reading (e.g. `25/12/2024`) are always converted.

> Renaming a note bumps `updated` on every note that links to it. Can I stop that?

Partly, and it is off by default. When you rename a note, Obsidian rewrites the links pointing at it inside other notes - those notes really do change on disk, so they get a fresh date even though you never opened them. Turn on **Settings -> Advanced -> Experimental: skip date update after renaming a note** and those notes keep their existing date instead. It works through the plugin's change detection, so it needs **Change detection (content hashing)** left on - with hashing off the toggle is hidden rather than offered as a switch that could not do anything.

It is deliberately conservative, because a date that is wrongly kept is lost silently while an extra one is merely cosmetic. The plugin predicts the exact text Obsidian is about to write and keeps the date only when the file matches it byte for byte. So it does **not** apply to: `[text](note.md)` Markdown links, links inside properties, moving or renaming a whole folder, notes with unsaved changes in an open editor, renames that touch more than 50 notes, and unusually large notes. In all of those the date updates exactly as it does today. If you edit a note yourself while Obsidian's "Update links" prompt is open, that edit is always recorded.

> I renamed the property (e.g. `created` → `date_created`). What about existing files?

Use Settings → Bulk operations → Rename property. Enter the old and new property names, preview affected notes, then apply. You can choose whether to delete the old property or keep both.

> I changed the timezone. Will old timestamps be recalculated?

No. Same principle - old values are left untouched. New writes use the new timezone.

> What happens if a note has broken YAML frontmatter?

The plugin skips that file and shows a notice with the file path and error details. It never writes to a file with malformed YAML. Fix the syntax and the plugin will pick it up on the next edit.

> I'm saving rapidly. Will the timestamp update on every save?

No. There is a minimum 30-second interval between updates (configurable: 5-300 seconds) plus a 2-second debounce, so rapid edits are consolidated into a single timestamp write.

## Sync and version control

The plugin stores a local cache file `hash-cache.json` inside its data directory (`.obsidian/plugins/frontmatter-date-manager/`). This file contains SHA-256 hashes used for content change detection. It rebuilds automatically on startup, so excluding it is safe and recommended. Deleting it loses one thing: the dates of notes edited on another device that you have not set yet (see the question about syncing above).

**Why exclude:** the cache updates on every file edit, so multiple devices modify it independently - causing frequent sync conflicts and unnecessary traffic. Since it rebuilds automatically, syncing provides no benefit.

Add to your `.gitignore`:

```
.obsidian/plugins/frontmatter-date-manager/hash-cache.json
```

For **Obsidian Sync**: the file is already excluded automatically (Sync does not sync plugin data files beyond `data.json`).

For **iCloud, Syncthing, Dropbox, or other file-based sync**: add `hash-cache.json` to your sync tool's ignore/exclusion list for the plugin directory.

## Privacy & capabilities

This plugin is fully local. It has no backend, makes no network requests, and collects no telemetry or analytics of any kind. The community plugin scorecard lists the capabilities a plugin's code can use; here is exactly what this plugin uses each one for:

- **Reads markdown files in your vault.** The bulk tools (fill dates, rename a property, reformat dates, find out-of-order dates, rebuild the change-detection cache) operate across the whole vault, so they list your markdown notes via Obsidian's `getMarkdownFiles()`. The plugin never enumerates non-markdown files (`getFiles()` is not used), so attachments, images, and other binaries are never touched.
- **Writes only the configured date properties.** All changes go through Obsidian's `processFrontMatter()`, which touches only the `created` / `updated` / `viewed` properties you configure (top-level or inside a group you name) and leaves the note body, key order, comments, unrelated properties - and any group or list sitting where a date would go - untouched.
- **Never writes into a note you are editing.** If a note has unsaved changes in an open editor, the plugin waits (or, for bulk operations, skips it and tells you) instead of writing - so a date update can never be merged into the text you are typing.
- **Writes one sidecar file in its own plugin folder.** The SHA-256 change-detection cache (`hash-cache.json`) is written inside `.obsidian/plugins/frontmatter-date-manager/`, never into your notes.
- **Local export only.** The "Download full preview" button saves the diff as a local `.tsv` file via the browser and writes no file into your vault. File download is desktop only - on mobile the full diff stays readable in the on-screen table.

## Languages

The plugin's interface follows Obsidian's own language setting automatically - there is no separate language option to set. It ships translations for 21 languages (Arabic, German, English, Spanish, Persian, French, Indonesian, Italian, Japanese, Korean, Dutch, Polish, Portuguese, Brazilian Portuguese, Russian, Thai, Turkish, Ukrainian, Vietnamese, and Simplified/Traditional Chinese), and any text a translation has not covered falls back to English, so the UI is never left blank. English and Russian are hand-checked; the rest are baseline translations and **improvements are very welcome** - see "Translations" in [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Development

```bash
make              # Show all available commands
make install      # Install dependencies
make pre-commit   # Run all checks (format, lint, test, build)
make local-test   # Build and copy plugin to local vault
```

To use `make local-test`, set `OBSIDIAN_VAULT_TEST` in your shell environment, or pass it directly: `make local-test OBSIDIAN_VAULT_TEST=/path/to/vault`.

## License

[MIT](LICENSE)
