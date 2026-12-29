# Documentation Index - Frontmatter Date Manager

> Generated: 2026-06-14 - initial scan (deep). This is the primary entry point for AI-assisted development. For a brownfield PRD, point the PRD workflow here.

## Project overview

- **Type:** Obsidian plugin (editor extension) - monolith, single part
- **Primary language:** TypeScript (strict)
- **Architecture:** event-driven plugin with a hash-gated write pipeline + opt-in dry-run-gated bulk subsystem
- **Version:** 1.2.1 - **Min Obsidian:** 1.13.0 - **Mobile:** supported

## Quick reference

- **Entry point:** `src/main.ts` (`FrontmatterDateManagerPlugin extends Plugin`)
- **Settings UI:** `src/Settings.ts` (`FrontmatterDateManagerSettingsTab.getSettingDefinitions()`, declarative)
- **Bulk tools:** five `*Modal.ts` files composing `src/bulk/` blocks
- **Tech stack:** TypeScript 6, date-fns 4 + @date-fns/tz, js-sha256, picomatch 4, esbuild, vitest, WebdriverIO
- **Build:** esbuild -> `dist/main.js` (CJS, ES2018)
- **Persistence:** `data.json` (settings) + `hash-cache.json` (content hashes)
- **Mandatory gate:** `make pre-commit`

## Generated documentation

- [Project Overview](./project-overview.md) - purpose, executive summary, tech stack, doc map
- [Architecture](./architecture.md) - safety invariant, file-modification pipeline, hash cache, bulk subsystem, testing, review compliance
- [Source Tree Analysis](./source-tree-analysis.md) - annotated directory layout, critical dirs, entry points
- [Component Inventory](./component-inventory.md) - modules, modals, pure helpers, commands, selector contract
- [Development Guide](./development-guide.md) - prerequisites, env vars, commands, build, testing, CI
- [Deployment Guide](./deployment-guide.md) - release pipeline, tag convention, version bump checklist
- [Contribution Guide](./contribution-guide.md) - workflow, commit conventions, store constraints, scope

## Decision records

Investigations and the decisions they led to - built, agreed or rejected, with exactly why. Read one before re-opening the question it settles.

- [Rename-induced link rewrites and `updated`](./decisions/rename-induced-link-updates.md) - why the plugin stamps `updated` on notes it only link-rewrote after a rename, six candidate designs (five rejected, one - R2 - built), the zero-code workaround, and the reopening criteria (issue #18)
- [The "Automatic dates" master switch](./decisions/automatic-dates-master-switch.md) - why `created` was not decoupled from the switch, how the switch is enforced at write time with auto/manual work origin, the manual fill-missing mode, the new-file window fixes, and the deferred opt-in "stamp when a note appears" mode (issue #24)
- [Nested property paths](./decisions/nested-property-paths.md) - why nesting is written in the name with `>` (not a dot, no toggle, no migration), what happens when a parent is not a group or a group sits where a date goes, the name-conflict rules (equal date names refused only in the form), invalid stored paths, and the byte-identical hash filter (issue #28)
- [Notes that arrive through Obsidian Sync](./decisions/obsidian-sync-incoming-revisions.md) - why the plugin never dates a downloaded note on its own, how a download is recognized, the owed date and the command that writes it, the rejected alternatives and the measurements (issue #34)
- [Stamp `updated` when a note is renamed](./decisions/rename-as-edit.md) - **BUILT (2026-12-30)**: Obsidian 1.12.7/1.13.4 rename internals read from the bundles (a rename arriving through Sync or made outside Obsidian never fires `rename`; the link rewrite splices at pre-rename offsets, so no write may land before it finishes), why the reporter's patch was rejected, the pipeline-based design and its marker state machine, the maintainer's decisions, and why a much simpler version was shipped (issue #26)

## Plans

Original briefs, kept after the fact. Each names its own kill criteria.

- [Experimental "skip the date after a rename" option](./plans/experimental-rename-link-suppression.md) - **BUILT (2026-09-04)**; narrow forward prediction with exact byte comparison, opt-in and default off, failing open to today's behaviour (issue #18). Maintained record: `CLAUDE.md` -> "Experimental rename-link suppression"

## Existing documentation (repo root)

- [CLAUDE.md](../CLAUDE.md) - **authoritative** engineering memory (safety, key patterns, review requirements, UI/CSS conventions). Source of truth; this generated set summarizes and indexes it.
- [README.md](../README.md) - user-facing features, settings table, screenshots
- [CONTRIBUTING.md](../CONTRIBUTING.md) - full contribution hub
- [SECURITY.md](../SECURITY.md) - security policy / reporting
- [CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md)
- [e2e/README.md](../e2e/README.md) - e2e scenario list
- [.bmad/project-context.md](../.bmad/project-context.md) - lean LLM-optimized rule digest

## Getting started (for an AI agent or new contributor)

1. Read [CLAUDE.md](../CLAUDE.md) first - it carries the non-obvious invariants that gate every change.
2. Skim [Architecture](./architecture.md) to understand the two subsystems (automatic pipeline + bulk tools) and the core safety invariant.
3. Use [Component Inventory](./component-inventory.md) to locate where code belongs.
4. Follow [Development Guide](./development-guide.md) to set up, then always finish with `make pre-commit`.

## How this set was generated

BMad `document-project` workflow, initial scan, **deep** level (read critical `src/` files). Scan state: `docs/project-scan-report.json`. Focus areas: architecture & patterns, data safety, dev workflow & tests. Regenerate or deep-dive a specific area by re-running the `bmad-document-project` skill.
