import obsidianmd from 'eslint-plugin-obsidianmd';
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments';
import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';

// For src/ this config is deliberately at least as strict as the Obsidian review bot:
//   1. `...obsidianmd.configs.recommended` is the bot's ruleset. It treats e2e/ as
//      test code and does not apply the rules about code running in Obsidian
//      there; we follow it rather than list those rules by hand. Only genuinely
//      un-lintable files (build scripts, the .mts runner config,
//      tsconfig-excluded test/mock dirs) are ignored below.
//   2. The `**/*.ts` block then promotes/adds rules the bot does not run.
// Keep it that way: never weaken an obsidianmd rule here, and never add a
// global that would hide a bot failure. Mocha's describe/it stay OUT of the
// shared globals: each spec declares them inline with
// `/* global describe, it -- <reason> */`, which also holds up if the review
// lints e2e/ with `no-undef` on. The description is required by
// require-description (below).
// `defineConfig` (eslint core), not the deprecated `tseslint.config` wrapper -
// typescript-eslint now recommends it and flags its own helper as deprecated.
export default defineConfig(
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        __DEV_MODE__: 'readonly',
      },
      parserOptions: {
        projectService: {
          allowDefaultProject: ['eslint.config.mts', 'manifest.json'],
        },
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: ['.json'],
      },
    },
  },
  ...obsidianmd.configs.recommended,
  {
    files: ['**/*.ts'],
    plugins: {
      // Provides require-description below; obsidianmd does not bundle it.
      '@eslint-community/eslint-comments': { rules: eslintComments.rules },
    },
    rules: {
      // Stricter than the obsidianmd bot: every directive comment (e.g. the
      // specs' `/* global describe, it */`) must explain itself via `-- ...`,
      // matching the Obsidian review's own require-description finding.
      '@eslint-community/eslint-comments/require-description': 'error',

      // Mirror the Obsidian review SCANNER: it ignores this config and wraps the recommended ruleset with
      // a "this rule cannot be disabled" check, so an `eslint-disable
      // obsidianmd/<rule>` that passes a naive `make lint` still FAILS review
      // with "Disabling 'obsidianmd/<rule>' is not allowed". You cannot
      // silence an obsidianmd finding by disabling it - fix the code instead.
      '@eslint-community/eslint-comments/no-restricted-disable': [
        'error',
        'obsidianmd/*',
      ],

      // Stricter than the obsidianmd bot: extra real-bug catchers it omits.
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
      '@typescript-eslint/no-confusing-void-expression': [
        'error',
        { ignoreVoidOperator: true },
      ],
      '@typescript-eslint/prefer-nullish-coalescing': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      'eqeqeq': ['error', 'always', { null: 'ignore' }],
      'prefer-const': 'error',

      // Promote warn -> error (clean output)
      '@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
      'no-self-compare': 'error',

      // Off in the plugin's recommended set since 0.5.0, so the review no longer
      // runs it; kept here because sentence case is this project's convention.
      'obsidianmd/ui/sentence-case': ['error', { enforceCamelCaseLower: true }],
    },
  },
  {
    files: ['package.json'],
    rules: {
      // builtin-modules and dotenv are dev-only build tools, not bundled with the plugin
      'depend/ban-dependencies': 'off',
      // In recommended 0.3.0 this type-aware rule leaks into the global rule set, so it
      // also runs on package.json (parsed by the JSON language, not @typescript-eslint/
      // parser) and crashes in getParserServices(). It only makes sense on TS files.
      'obsidianmd/no-plugin-as-component': 'off',
    },
  },
  globalIgnores([
    'node_modules',
    'dist',
    'esbuild.config.mjs',
    'version-bump.mjs',
    'versions.json',
    'main.js',
    'src/__tests__/**',
    'src/__mocks__/**',
    'vitest.config.ts',
    // wdio runner configs (TS-typed .mts); the obsidianmd TS parser only covers
    // **/*.ts, so .mts is treated like the other excluded runner/build configs.
    'e2e/wdio.conf.mts',
    'e2e/pair/wdio.conf.mts',
    'tmp/**',
    // Downloaded Obsidian builds and third-party community plugins the e2e
    // runner installs (Excalidraw); generated, gitignored, and not ours to lint.
    'e2e/.obsidian-cache/**',
  ]),
);
