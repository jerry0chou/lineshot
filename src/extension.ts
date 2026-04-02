import * as path from "node:path";
import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext): void {
  const disposable = vscode.commands.registerCommand(
    "lineshot.copyLineReference",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        return;
      }
      const sel = editor.selection;
      if (sel.isEmpty) {
        await vscode.window.showInformationMessage(
          "Select one or more lines first."
        );
        return;
      }
      const startLine = Math.min(sel.start.line, sel.end.line) + 1;
      const endLine = Math.max(sel.start.line, sel.end.line) + 1;
      const base = path.basename(editor.document.fileName);
      const text = `@${base}:${startLine}-${endLine}`;
      await vscode.env.clipboard.writeText(text);
      await vscode.window.setStatusBarMessage(`Copied: ${text}`, 2500);
    }
  );
  context.subscriptions.push(disposable);
}

export function deactivate(): void {}
