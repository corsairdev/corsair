# @corsair-dev/word

Word plugin for Corsair: read, write and edit Word documents in OneDrive through Microsoft Graph, or .docx files you hand over, with no sign-in.

## Install

```bash
pnpm add @corsair-dev/word
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.add` | `word.api.comments.add` | `write` | Add a comment on a paragraph or on some text in it |
| `comments.list` | `word.api.comments.list` | `read` | List comments with the text they are attached to, replies and resolved state |
| `documents.create` | `word.api.documents.create` | `write` | Create a Word document from Markdown (headings, lists, tables, links) |
| `documents.deleteBlocks` | `word.api.documents.deleteBlocks` | `write` | Delete paragraphs or tables (OneDrive keeps the earlier version) |
| `documents.download` | `word.api.documents.download` | `read` | Get the .docx file itself, to hand to another app |
| `documents.exportPdf` | `word.api.documents.exportPdf` | `read` | Convert a document to PDF |
| `documents.fillTemplate` | `word.api.documents.fillTemplate` | `write` | Fill {{placeholders}} in a template, in place or as a new copy |
| `documents.insertContent` | `word.api.documents.insertContent` | `write` | Insert Markdown content at the start, end, or before or after a block |
| `documents.list` | `word.api.documents.list` | `read` | List .docx documents in the drive, or find them by words in their name or text |
| `documents.read` | `word.api.documents.read` | `read` | Read a document as numbered paragraphs and tables, with its eTag, comment count and {{placeholders}} |
| `documents.replaceText` | `word.api.documents.replaceText` | `write` | Find and replace text everywhere in a document, keeping its formatting |
| `documents.updateParagraph` | `word.api.documents.updateParagraph` | `write` | Rewrite one paragraph's text, keeping its style |
| `documents.upload` | `word.api.documents.upload` | `write` | Save a .docx file (a fileId or link) to the drive |
| `files.create` | `word.api.files.create` | `write` | Make a new .docx file from Markdown and return it, with no Microsoft sign-in |
| `files.edit` | `word.api.files.edit` | `write` | Edit a .docx file given as a fileId or link and return a new file, with no Microsoft sign-in |
| `files.read` | `word.api.files.read` | `read` | Read a .docx file given as a fileId or link, with no Microsoft sign-in |
| `tables.addRows` | `word.api.tables.addRows` | `write` | Add rows to a table, copying a row's formatting |
| `tables.deleteRows` | `word.api.tables.deleteRows` | `write` | Delete rows from a table |
| `tables.updateCell` | `word.api.tables.updateCell` | `write` | Set one table cell's text |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/word

## License

Apache-2.0
