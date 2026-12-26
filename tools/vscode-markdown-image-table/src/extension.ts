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
  const output = vscode.window.createOutputChannel("Markdown Image Table");
  context.subscriptions.push(output);

  context.subscriptions.push(
    vscode.commands.registerCommand(
      "markdownImageTable.insertSelectedImage",
      async (firstUri: vscode.Uri, selectedUris: vscode.Uri[] | undefined) => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== "markdown") {
          vscode.window.showWarningMessage("Open a Markdown file first.");
          return;
        }

        const uris = selectedUris && selectedUris.length > 0
          ? selectedUris
          : firstUri
            ? [firstUri]
            : [];

        if (uris.length === 0) {
          vscode.window.showWarningMessage("Select an image in the Explorer.");
          return;
        }

        const text = buildTableRow(editor.document, uris);
        await editor.edit((editBuilder) => {
          editBuilder.insert(editor.selection.active, text);
        });
      }
    )
  );

  context.subscriptions.push(
    vscode.languages.registerDocumentDropEditProvider(
      { language: "markdown", scheme: "file" },
      new MarkdownImageTableDropProvider(output),
      {
        dropMimeTypes: ["text/uri-list", "files", "image/*"],
      }
    )
  );
}

class MarkdownImageTableDropProvider implements vscode.DocumentDropEditProvider {
  constructor(private readonly output: vscode.OutputChannel) {}

  async provideDocumentDropEdits(
    document: vscode.TextDocument,
    _position: vscode.Position,
    dataTransfer: vscode.DataTransfer,
    _token: vscode.CancellationToken
  ): Promise<vscode.DocumentDropEdit | undefined> {
    const imageUris: vscode.Uri[] = [];
    this.output.appendLine("Image table drop provider invoked.");

    const uriList = dataTransfer.get("text/uri-list");
    if (uriList) {
      const text = typeof uriList.value === "string"
        ? uriList.value
        : await uriList.asString();
      addUrisFromText(text);
      this.output.appendLine(`text/uri-list: ${text}`);
    }

    for (const [mimeType, item] of dataTransfer) {
      if (mimeType !== "text/uri-list") {
        continue;
      }

      if (item.value instanceof vscode.Uri) {
        addImageUri(item.value);
      } else if (typeof item.value === "string") {
        addUrisFromText(item.value);
      } else {
        const text = await item.asString();
        addUrisFromText(text);
      }
    }

    if (imageUris.length === 0) {
      this.output.appendLine("No supported image URIs found.");
      return undefined;
    }
    this.output.appendLine(`Inserting ${imageUris.length} image(s).`);
    const insertedText = buildTableRow(document, imageUris);

    return new vscode.DocumentDropEdit(
      insertedText,
      `Insert ${imageUris.length === 1 ? "image" : `${imageUris.length} images`} as a table row`
    );

    function addUrisFromText(text: string): void {
      for (const line of text.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) {
          continue;
        }

        try {
          addImageUri(vscode.Uri.parse(trimmed, true));
        } catch {
          if (/^[A-Za-z]:[\\/]/.test(trimmed)) {
            addImageUri(vscode.Uri.file(trimmed));
          }
        }
      }
    }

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

function buildTableRow(document: vscode.TextDocument, imageUris: vscode.Uri[]): string {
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

  return ["", "  <tr>", ...cells, "  </tr>"].join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
