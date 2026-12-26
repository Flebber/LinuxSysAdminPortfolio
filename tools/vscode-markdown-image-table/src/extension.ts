import * as path from "path";
import * as vscode from "vscode";

const imageExtensions = new Set([
  ".apng",
  ".avif",
  ".bmp",
  ".gif",
  ".jpeg",
  ".jpg",
  ".png",
  ".svg",
  ".webp",
]);

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.languages.registerDocumentDropEditProvider(
      { language: "markdown", scheme: "file" },
      new MarkdownImageTableDropProvider()
    )
  );
}

class MarkdownImageTableDropProvider implements vscode.DocumentDropEditProvider {
  async provideDocumentDropEdits(
    document: vscode.TextDocument,
    _position: vscode.Position,
    dataTransfer: vscode.DataTransfer
  ): Promise<vscode.DocumentDropEdit | undefined> {
    const imageUris: vscode.Uri[] = [];

    for (const [_mimeType, item] of dataTransfer) {
      if (item.value instanceof vscode.Uri) {
        addImageUri(item.value);
      } else if (typeof item.value === "string") {
        for (const line of item.value.split(/\r?\n/)) {
          if (line.startsWith("file:")) {
            addImageUri(vscode.Uri.parse(line));
          }
        }
      }
    }

    if (imageUris.length === 0) {
      return undefined;
    }

    const width = vscode.workspace
      .getConfiguration("markdownImageTable")
      .get<number>("imageWidth", 100);
    const documentDirectory = path.dirname(document.uri.fsPath);

    const cells = imageUris.map((uri) => {
      const relativePath = path
        .relative(documentDirectory, uri.fsPath)
        .replace(/\\/g, "/");
      const encodedPath = encodeUriPath(relativePath);
      const fileName = path.basename(relativePath);
      const alt = path.basename(fileName, path.extname(fileName));

      return [
        "    <td>",
        `      <a href="${encodedPath}"><img src="${encodedPath}" alt="${escapeHtml(alt)}" width="${width}"></a>`,
        "    </td>",
      ].join("\n");
    });

    const insertedText = [
      "",
      "  <tr>",
      ...cells,
      "  </tr>",
    ].join("\n");

    return new vscode.DocumentDropEdit(insertedText);

    function addImageUri(uri: vscode.Uri): void {
      if (uri.scheme === "file" && imageExtensions.has(path.extname(uri.fsPath).toLowerCase())) {
        if (!imageUris.some((existing) => existing.toString() === uri.toString())) {
          imageUris.push(uri);
        }
      }
    }
  }
}

function encodeUriPath(value: string): string {
  return value
    .split("/")
    .map((segment) => encodeURIComponent(segment).replace(/%2F/g, "/"))
    .join("/");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
