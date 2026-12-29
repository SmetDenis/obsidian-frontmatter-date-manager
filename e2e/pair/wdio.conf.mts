import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config as base } from '../wdio.conf.mjs';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Two real Obsidian processes on one stand-in Sync server: one types, the other
// sits idle, and no typed word may disappear (issue #34). Not part of
// `make test-e2e`: it takes minutes and answers one question. Run it with
// `make test-e2e-pair` after touching anything that writes into a note on its
// own, and before a release.
//
// The launcher makes the server's directory; the two workers inherit it through
// the environment (this file is evaluated in every process).
process.env.FDM_PAIR_DIR ??= mkdtempSync(path.join(tmpdir(), 'fdm-pair-'));

export const config: WebdriverIO.Config = {
  ...base,
  specs: [
    path.join(dirname, 'specs/typing.e2e.ts'),
    path.join(dirname, 'specs/idle.e2e.ts'),
  ],
  // One download of Obsidian for both configs.
  cacheDir: path.resolve(dirname, '../.obsidian-cache'),
  // Both at once - each waits for the other.
  maxInstances: 2,
  mochaOpts: { ui: 'bdd', timeout: 600_000 },
};
