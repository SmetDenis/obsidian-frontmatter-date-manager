import { browser } from '@wdio/globals';

// A Markdown file that lies OUTSIDE the vault. Obsidian 1.14+ opens such a file
// from the desktop app, gives it a path that starts with `file:`, and watches it
// while it is open. Node's fs is reached through the `require` Obsidian exposes,
// because e2e code may not import node builtins.

interface NodeFs {
  mkdtempSync(prefix: string): string;
  readFileSync(path: string, encoding: 'utf8'): string;
  writeFileSync(path: string, data: string): void;
}

/** Create the file in a temporary directory; returns its absolute path. */
export function createExternalNote(
  name: string,
  content: string,
): Promise<string> {
  return browser.executeObsidian(
    (_obsidian, n, c) => {
      const node = window as unknown as {
        require(name: 'fs'): NodeFs;
        require(name: 'os'): { tmpdir(): string };
      };
      const fs = node.require('fs');
      const dir = fs.mkdtempSync(`${node.require('os').tmpdir()}/fdm-outside-`);
      fs.writeFileSync(`${dir}/${n}`, c);
      return `${dir}/${n}`;
    },
    name,
    content,
  );
}

/** Open it in front; returns the path Obsidian gave it. */
export async function openExternalNote(absolute: string): Promise<string> {
  return await browser.executeObsidian(async ({ app }, p) => {
    const file = app.vault.getFileByPath(`file:${p}`);
    if (!file) throw new Error('this Obsidian cannot open a file outside');
    const leaf = app.workspace.getMostRecentLeaf();
    if (!leaf) throw new Error('no leaf to open the file in');
    await leaf.openFile(file, { active: true });
    return app.workspace.getActiveFile()?.path ?? '';
  }, absolute);
}

/** Append to it the way the open editor or another program does: on disk. */
export async function appendToExternalNote(
  absolute: string,
  text: string,
): Promise<void> {
  await browser.executeObsidian(
    async ({ app }, p, t) => {
      const file = app.vault.getFileByPath(`file:${p}`);
      if (!file) throw new Error('the file outside the vault is gone');
      await app.vault.append(file, t);
    },
    absolute,
    text,
  );
}

export function readExternalNote(absolute: string): Promise<string> {
  return browser.executeObsidian(
    (_obsidian, p) =>
      (window as unknown as { require(name: 'fs'): NodeFs })
        .require('fs')
        .readFileSync(p, 'utf8'),
    absolute,
  );
}
