# Obsidian Folder Switcher

A minimal, zero-dependency Obsidian plugin for fuzzy-searching folders and jumping directly to them in the sidebar File Explorer.

## Behavior

Running **Folder Switcher: Jump to folder** opens a native Quick Switcher-style modal listing all folders in the vault. Choosing a folder:

1. Opens the File Explorer sidebar if collapsed or inactive.
2. Collapses all other folders in the File Explorer.
3. Reveals and expands the chosen folder.
4. Moves keyboard focus to that folder in the sidebar so you can navigate its contents with arrow keys.

## Installation

No build step is required.

1. Copy `main.js` and `manifest.json` into `<your-vault>/.obsidian/plugins/folder-switcher/`.
2. In Obsidian, disable **Restricted mode** under **Settings → Community plugins** and enable **Folder Switcher**.
3. Bind a shortcut to **Folder Switcher: Jump to folder** under **Settings → Hotkeys**.

## Maintenance

The plugin relies on Obsidian's internal File Explorer view methods (`fileItems`, `revealInFolder`, `setCollapsed`, and `tree.setFocusedItem`), as Obsidian's public plugin API does not expose tree manipulation. See the header comment in [`main.js`](main.js) for the full requirements and internal API notes.
