# Obsidian Folder Switcher

- Keep the plugin buildless and zero-dependency: plain CommonJS `main.js` and `manifest.json` only, compatible with desktop and mobile Obsidian.
- Keep `await this.app.workspace.revealLeaf(leaf)` before focusing the tree so focus is applied after `FuzzySuggestModal` finishes closing.
