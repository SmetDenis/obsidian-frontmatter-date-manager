# Notes that arrive through Obsidian Sync are never dated automatically

Status: accepted, 2026-12-28; details settled 2026-12-29. Issue #34; the recognition itself came with PR #35.

## The problem

Somebody types a note on a phone while a computer with the same note sits idle. Obsidian Sync brings the new text to the computer, the plugin sees changed text with an old `updated` and writes a date, and Sync sends that revision back. If more words were typed meanwhile, the older text can land on top of the newer one. The words disappear on both devices, with no warning.

Three properties of the Sync client make it possible (read in the 1.13.4, 1.15.0, 1.15.1 and 1.16.2 bundles):

- An upload carries the path, hash, times and size, but not the revision it was based on.
- A device whose file equals what it last sent applies an incoming revision without merging, even one built on older text.
- After its own upload is confirmed, the client drops revisions of that note it has received and not applied yet.

On top of that every transfer of a note holds back its next upload for 10-30 seconds, so the uploads of two devices cross regularly rather than by chance.

Measured on 1.16.2 with two real Obsidian processes, the real Sync engine and a stand-in server: words were lost in 24 of 36 notes with the plugin as released (1.6.0), in 0 of 12 with PR #35, in 0 of 4 with no plugin. The scripted run that came out of this (`make test-e2e-pair`, 2026-12-29): 7 of 8 notes lose words on 1.6.0, none with the rules below. A second probe the same day covered the writes that are not automatic dates on a received note: a pending date of a local edit written while a newer revision was downloading lost words in 3 notes of 4 (the moment was forced), a bulk write in 2 of 4, the command in a note new to the device in 1 of 7, and in none of 4 without such a write. **Assumption:** the server accepts revisions in the order they arrive. How the real one behaves is not known for certain. The reporter of #34 saw it accept a revision made from an older copy 20 seconds after a newer one, and ran PR #35 for two weeks on macOS and iOS without trouble; the rules added after PR #35 were not tested on it or on a phone.

## Decision

1. **The plugin never writes into a downloaded revision on its own**: no `updated`, no missing `created`, no counter, no post-update command. This also holds when a local edit of the same text was still waiting for its date. A local edit whose date comes due while a newer revision is still downloading waits for that revision.
2. **Always on, no setting.** A switch would be a switch that brings the text loss back.
3. **The date is not lost silently.** The plugin remembers when the note was edited on the other device (the *owed date*) and says once per session that a note kept its previous date. The "Update timestamps for current file" command writes it.
4. **The command changes the date and nothing else** - no counter, no out-of-order fix, no minimum interval - and leaves alone a date it cannot read or that somebody has set since.
5. **The command refuses for a minute after the note arrived**, a note new to this device included, and while another revision of it waits in Sync's queue. A device where somebody is still typing usually delivers a revision every 30 seconds or so. A paused Sync is the exception: its queue does not move, so the command would refuse for as long as the pause lasts; after the pause Sync merges both texts.
6. **Bulk operations skip such a note** for the same time and list it with the reason. **The last-opened date** of an opening that falls into this time is not written; it means "at the time of opening", so it is not made up for later.
7. **If Sync's internals are not where the plugin reads them, it says so** once per session instead of losing the protection unnoticed. That includes the field that tells whether Sync is connected at all: if only that one is ever renamed, people without Sync see the warning too, until the plugin is updated.

**Addition, 2026-12-30 (issue #26).** With "Count a rename as an edit" on, a rename made HERE is an action of this device, not a date for the other one's edit. If the note's text came less than a minute before the rename, or after it, the rename gets no date. Otherwise it is dated, also in a note whose text is still the one that came.

## How a download is recognized

There is no public signal (typings checked up to 1.16.0). Sync keeps a revision in `newServerFiles` until the file is on disk, so during `modify` the entry is still there. The plugin compares the SHA-256 of the file's **raw bytes** with it - raw, because `vault.read` strips a byte order mark and Sync does not. One differing byte means a local edit or a merge, which is dated as usual. So the check can miss a download, but cannot take a local edit for one.

The comparison runs at the event, not after the 2 s debounce. PR #35 kept the hash for two seconds and compared it in the ordinary pass; most of its gaps came from what can happen in those two seconds.

`syncingPath` is not used: it is also set for uploads and stays set after an error, and the hash already proves everything.

## Rejected

- **Wait for quiet, then write.** A trial with 30 seconds still lost words in 1 note of 16. A longer wait makes the crossing rarer, not impossible.
- **Write when the user comes back to this device.** Breaks in shared vaults, with headless sync, and when switching quickly from phone to computer.
- **Date only what is typed into the editor.** Leaves scripts, other editors and devices without the plugin undated.
- **Write the date into the editor's buffer.** Risks the text and breaks the rule that notes are written only through `processFrontMatter`.
- **Write a pending date of one's own over a revision with the same text** (first promised in PR #35's discussion). The other device is certainly in use at that moment, and what is gained is at most the minimum interval of accuracy, 30 seconds by default.
- **Let the command write at once.** It is an explicit act, but the danger is the same, and the plugin's own hint suggests the command.
- **Keep the owed date in a file of its own.** More storage format to maintain for a value that matters for a short time. It lives in `hash-cache.json` as an optional field that older versions ignore.
- **Read a note that is new on this device when it arrives** (`create`, not `modify`). A first sync would read the whole vault. The revision is only remembered, so that the command and bulk operations hold back; there is no hint, and after a restart nothing is known about the note. Documented as a limit.

## Price

- Edits made on a device without the plugin keep their old date until the command is run. For people with the plugin on one computer only, this removes something that worked.
- The owed date disappears with the hash cache (deleted, or evicted above its maximum size). The command then takes the note for one edited here: it writes the file's own time and counts the edit.
- iCloud, Syncthing, Dropbox and Git give no signal, so nothing changes there.
- A download that hangs (no network, a repeated error) holds back the date of a local edit and the command for that note until it ends.
- What is remembered about an arrival lives in memory: a restart within the minute lifts the refusal, and closing Obsidian within 30 seconds can lose the owed date.
- The check for changed internals does not notice a field that keeps its name and changes its meaning, nor the plugin registry itself moving; the e2e scenarios do.
- A merge is dated as before. Sync has to send the merged text back anyway, and the date usually goes with it.

## Revisit when

- The real server turns out to refuse revisions built on outdated text: a date could then be added safely after a pause.
- Obsidian offers a public origin for vault events, or a write conditional on a revision.

Covered by `syncRevisions.test.ts`, `syncDownload.test.ts`, and on real Obsidian by `e2e/specs/obsidian-sync.e2e.ts` and `make test-e2e-pair`.
