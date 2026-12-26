# Markdown Image Table

Drag image files from the VS Code Explorer into a Markdown document to insert a table row:

```html
  <tr>
    <td>
      <a href="imgs/example.png"><img src="imgs/example.png" alt="example" width="100"></a>
    </td>
  </tr>
```

Multiple selected images are inserted as separate table cells in the same row.

## Test locally

1. Open this extension folder in VS Code.
2. Run `npm install`.
3. Press `F5`.
4. In the Extension Development Host, open a Markdown file and drag an image into it.

## Package

```powershell
npm run compile
npm run package
```
