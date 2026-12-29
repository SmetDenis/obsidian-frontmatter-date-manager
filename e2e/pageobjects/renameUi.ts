import { $, browser } from '@wdio/globals';

// The two places people rename a note in. Both end in Obsidian's own
// FileManager.renameFile, so the "Update links" prompt may follow.

async function typeName(name: string): Promise<void> {
  await browser.execute(() => {
    const field = activeDocument.activeElement;
    if (field) activeWindow.getSelection()?.selectAllChildren(field);
  });
  await browser.keys(name);
  await browser.keys('Enter');
}

async function waitForNote(path: string): Promise<void> {
  await browser.waitUntil(
    () =>
      browser.executeObsidian(
        ({ app }, p) => app.vault.getFileByPath(p) !== null,
        path,
      ),
    { timeout: 10_000, timeoutMsg: `the note was not renamed to ${path}` },
  );
}

export const renameUi = {
  /** "Rename" of the file explorer's context menu, then the new name. */
  async inFileExplorer(path: string, name: string): Promise<void> {
    await browser.executeObsidian(async ({ app }, p) => {
      const leaf = app.workspace.getLeavesOfType('file-explorer')[0];
      if (!leaf) throw new Error('no file explorer');
      await app.workspace.revealLeaf(leaf);
      // What the menu item calls (an internal method of the view).
      const view = leaf.view as unknown as {
        startRenameFile(file: unknown): Promise<void> | void;
      };
      await view.startRenameFile(app.vault.getFileByPath(p));
    }, path);
    await $('.nav-file-title.is-being-renamed').waitForExist({
      timeout: 5000,
    });
    await typeName(name);
    await waitForNote(`${name}.md`);
  },

  /** The title above the text of the note in front. */
  async inInlineTitle(name: string): Promise<void> {
    const title = $('.workspace-leaf.mod-active .inline-title');
    await title.click();
    await typeName(name);
    await waitForNote(`${name}.md`);
  },
};
