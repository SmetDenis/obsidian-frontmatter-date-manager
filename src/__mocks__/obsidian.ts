// Minimal stubs for Obsidian API types used across the codebase.
// Only shapes needed for imports to resolve - no real behavior.

export class TAbstractFile {
  vault: any;
  path = '';
  name = '';
  parent = null;
}

export class TFile extends TAbstractFile {
  stat = { ctime: 0, mtime: 0, size: 0 };
  basename = '';
  extension = '';
}

export class TFolder extends TAbstractFile {
  children: any[] = [];
  isRoot() {
    return false;
  }
}

export class App {
  vault: any = {};
  workspace: any = {};
}

// Stand-in so `leaf.view instanceof FileView` (the Excalidraw write guard's
// identity check in main.ts) resolves in unit tests. Excalidraw views extend
// the shared TextFileView, so a test drawing view is built from this class;
// anything else (a deferred or ghost pane) is a plain object.
export class FileView {
  file: any = null;
}

// Minimal stand-in so `leaf.view instanceof MarkdownView` (used by
// markdownViewsFor in main.ts) resolves in unit tests. Tests construct one and
// assign `.file` (plus `dirty` / `getViewData` for the unsaved-changes guard)
// to simulate an open editor leaf.
export class MarkdownView extends FileView {
  contentEl = { querySelector: () => null };
  dirty: any = false;
  getViewData(): string {
    return '';
  }
}

export class Plugin {
  app: any = {};
  manifest: any = { dir: '' };
  loadData = async () => ({});
  saveData = async () => {};
  addSettingTab = () => {};
  addCommand = () => {};
  addStatusBarItem = () => ({
    setText: () => {},
    setAttribute: () => {},
    addClass: () => {},
    toggleClass: () => {},
    onClickEvent: () => {},
  });
  registerEvent = () => {};
  registerInterval = (id: number) => id;
}

export function normalizePath(path: string): string {
  return path;
}

// Real Obsidian splits a link target into its path and subpath at the first
// `#` that is not the leading character. Reimplemented here (rather than
// stubbed) because the rename-suppression tests depend on the split.
export function parseLinktext(linktext: string): {
  path: string;
  subpath: string;
} {
  const i = linktext.indexOf('#');
  if (i > 0) {
    return { path: linktext.slice(0, i), subpath: linktext.slice(i) };
  }
  if (i === 0) return { path: '', subpath: linktext };
  return { path: linktext, subpath: '' };
}

// The same block Obsidian's own function finds: `---` at offset 0, closed by a
// line of its own.
export function getFrontMatterInfo(content: string): {
  exists: boolean;
  frontmatter: string;
  from: number;
  to: number;
  contentStart: number;
} {
  const open = /^---\r?\n/.exec(content);
  const close = /\n(---[ \t]*)(\r?\n|$)/.exec(content);
  if (!open || !close) {
    return { exists: false, frontmatter: '', from: 0, to: 0, contentStart: 0 };
  }
  const from = open[0].length;
  const to = close.index + 1;
  return {
    exists: true,
    frontmatter: content.slice(from, to),
    from,
    to,
    contentStart: close.index + close[0].length,
  };
}

// Just enough YAML for the tests' notes: scalars, and groups by indentation.
// Anything else throws, like the real parser on a malformed block.
export function parseYaml(yaml: string): any {
  const root: Record<string, unknown> = {};
  const stack = [{ indent: -1, group: root }];
  for (const line of yaml.split(/\r?\n/)) {
    if (line.trim() === '') continue;
    const match = /^( *)([^\s:][^:]*):(?: +(.*))?$/.exec(line);
    if (!match) throw new Error(`parseYaml mock: ${line}`);
    const indent = match[1]!.length;
    while (stack[stack.length - 1]!.indent >= indent) stack.pop();
    const { group } = stack[stack.length - 1]!;
    const key = match[2]!.trim();
    const raw = (match[3] ?? '').trim();
    if (raw === '') {
      const child: Record<string, unknown> = {};
      group[key] = child;
      stack.push({ indent, group: child });
    } else {
      group[key] = /^-?\d+$/.test(raw)
        ? Number(raw)
        : raw.replace(/^(["'])(.*)\1$/, '$2');
    }
  }
  return root;
}

export class Modal {
  app: any;
  contentEl: any = {
    empty: () => {},
    createEl: () => ({}),
    createDiv: () => ({}),
    addClass: () => {},
    removeChild: () => {},
  };
  modalEl: any = {
    addClass: () => {},
    removeClass: () => {},
  };
  containerEl: any = {};
  constructor(app: any) {
    this.app = app;
  }
  open() {}
  close() {}
}

export class Notice {
  constructor(_message: string, _timeout?: number) {}
}

export class PluginSettingTab {
  app: any;
  containerEl: any = { empty: () => {}, createEl: () => ({}) };
  constructor(app: any, _plugin: any) {
    this.app = app;
  }
  // 1.13 declarative-settings surface: no-ops so tab code (onDelete handlers,
  // render callbacks) can call them in unit tests.
  update() {}
  refreshDomState() {}
}

export class Setting {
  settingEl: any = {};
  constructor(_el: any) {}
  setName(_n: string) {
    return this;
  }
  setDesc(_d: any) {
    return this;
  }
  addText(_cb: any) {
    return this;
  }
  addToggle(_cb: any) {
    return this;
  }
  addSlider(_cb: any) {
    return this;
  }
  addButton(_cb: any) {
    return this;
  }
  addSearch(_cb: any) {
    return this;
  }
  addDropdown(_cb: any) {
    return this;
  }
}

export class SearchComponent {
  inputEl: any = {};
  getValue() {
    return '';
  }
  setValue(_v: string) {
    return this;
  }
  setPlaceholder(_p: string) {
    return this;
  }
}

export class AbstractInputSuggest<T> {
  app: any;
  constructor(app: any, _inputEl: any) {
    this.app = app;
  }
  setValue(_v: string) {}
  close() {}
}

export function getLanguage(): string {
  return 'en';
}
