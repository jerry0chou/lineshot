# LineShot

Copy the current selection in the editor as a line reference in the form `@filename:start-end` and put it on the clipboard.

## Usage

1. Select one or more lines in a text editor.
2. Run **Copy Line Reference (@file:lines)** from the editor context menu, or use the keyboard shortcut (see below).
3. The clipboard contains a string like `@app.ts:12-23` (basename of the file and 1-based line range).

If nothing is selected, the command shows a hint and does nothing.

## Commands

| Command                         | ID                            |
| ------------------------------- | ----------------------------- |
| Copy Line Reference (@file:lines) | `lineshot.copyLineReference` |

You can bind your own shortcut under **Keyboard Shortcuts** for `lineshot.copyLineReference`.

## Default keybindings

| OS              | Key              |
| --------------- | ---------------- |
| macOS           | `Cmd+Shift+R`    |
| Windows / Linux | `Ctrl+Shift+R` |

## Development

```bash
npm install
npm run compile
```

Press **F5** in VS Code to launch the Extension Development Host.

Build a `.vsix` (bumps minor version, then packages):

```bash
npm run package
```

## License

MIT — see [LICENSE](LICENSE).
