const { FuzzySuggestModal, Plugin, TFolder } = require("obsidian");

class FolderSwitcherModal extends FuzzySuggestModal {
  constructor(app, onSelect) {
    super(app);
    this.onSelect = onSelect;
    this.setPlaceholder("Jump to folder...");
    this.setInstructions([
      { command: "↑↓", purpose: "to navigate" },
      { command: "↵", purpose: "to jump to folder" },
      { command: "esc", purpose: "to dismiss" },
    ]);
  }

  getItems() {
    return this.app.vault
      .getAllLoadedFiles()
      .filter((file) => file instanceof TFolder && !file.isRoot())
      .sort((a, b) => a.path.localeCompare(b.path));
  }

  getItemText(folder) {
    return folder.path;
  }

  onChooseItem(folder) {
    this.onSelect(folder);
  }
}

class FolderSwitcherPlugin extends Plugin {
  onload() {
    this.addCommand({
      id: "jump-to-folder",
      name: "Jump to folder",
      callback: () => {
        new FolderSwitcherModal(this.app, (folder) => {
          void this.jumpToFolder(folder);
        }).open();
      },
    });
  }

  async jumpToFolder(folder) {
    const leaf = await this.getFileExplorerLeaf();
    if (!leaf) return;

    await this.app.workspace.revealLeaf(leaf);

    const view = leaf.view;
    this.collapseAllFolders(view);

    if (typeof view.revealInFolder === "function") {
      view.revealInFolder(folder);
    }

    const item = view.fileItems?.[folder.path];
    if (item?.setCollapsed) {
      item.setCollapsed(false);
    }

    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    if (item && view.tree?.setFocusedItem) {
      view.tree.setFocusedItem(item, true);
    }
  }

  collapseAllFolders(view) {
    for (const item of Object.values(view.fileItems ?? {})) {
      if (item?.file instanceof TFolder && !item.file.isRoot() && item.setCollapsed) {
        item.setCollapsed(true);
      }
    }
  }

  async getFileExplorerLeaf() {
    const existing = this.app.workspace.getLeavesOfType("file-explorer")[0];
    if (existing) return existing;

    const leaf = this.app.workspace.getLeftLeaf(false);
    if (!leaf) return null;

    await leaf.setViewState({ type: "file-explorer", active: true });
    return leaf;
  }
}

module.exports = FolderSwitcherPlugin;
