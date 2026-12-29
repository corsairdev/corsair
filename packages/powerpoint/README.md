# @corsair-dev/powerpoint

PowerPoint plugin for Corsair: read, create and edit PowerPoint presentations in OneDrive through Microsoft Graph.

## Install

```bash
pnpm add @corsair-dev/powerpoint
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.add` | `powerpoint.api.comments.add` | `write` | Add a comment to a slide |
| `comments.list` | `powerpoint.api.comments.list` | `read` | List the comments on every slide, with replies and resolved state |
| `files.create` | `powerpoint.api.files.create` | `write` | Make a new .pptx file from a list of slides and return it, with no Microsoft sign-in |
| `files.edit` | `powerpoint.api.files.edit` | `write` | Edit a .pptx file given as a fileId or link and return a new file, with no Microsoft sign-in: slides, text, tables, pictures, notes, comments, templates |
| `files.read` | `powerpoint.api.files.read` | `read` | Read a .pptx file given as a fileId or link, with no Microsoft sign-in: slides, text, tables, chart numbers, notes, comments and {{placeholders}} |
| `presentations.create` | `powerpoint.api.presentations.create` | `write` | Create a PowerPoint presentation from a list of slides: titles, Markdown text, tables, pictures and speaker notes, in your colour and font |
| `presentations.download` | `powerpoint.api.presentations.download` | `read` | Get the .pptx file itself, to hand to another app |
| `presentations.edit` | `powerpoint.api.presentations.edit` | `write` | Make many edits to a presentation in one save, all or none: slides, text, tables, pictures, notes and comments |
| `presentations.exportPdf` | `powerpoint.api.presentations.exportPdf` | `read` | Convert a presentation to PDF |
| `presentations.fillTemplate` | `powerpoint.api.presentations.fillTemplate` | `write` | Fill {{placeholders}} in a template deck, in place or as a new copy |
| `presentations.list` | `powerpoint.api.presentations.list` | `read` | List the .pptx presentations and subfolders of a folder, or search the drive by words |
| `presentations.read` | `powerpoint.api.presentations.read` | `read` | Read a presentation slide by slide: titles, text, tables, chart numbers, speaker notes, and where each shape is, with its eTag, layouts and {{placeholders}} |
| `presentations.replaceText` | `powerpoint.api.presentations.replaceText` | `write` | Find and replace text on all slides or some, keeping its formatting |
| `presentations.upload` | `powerpoint.api.presentations.upload` | `write` | Save a .pptx file (a fileId or link) to the drive |
| `shapes.addImage` | `powerpoint.api.shapes.addImage` | `write` | Add a picture to a slide from a fileId or link |
| `shapes.addText` | `powerpoint.api.shapes.addText` | `write` | Add a text box to a slide |
| `shapes.delete` | `powerpoint.api.shapes.delete` | `write` | Delete a shape from a slide (OneDrive keeps the earlier version) |
| `shapes.setText` | `powerpoint.api.shapes.setText` | `write` | Rewrite the text of a title, text box or other shape, keeping its look |
| `shapes.update` | `powerpoint.api.shapes.update` | `write` | Move or resize a shape, or set its alternative text |
| `slides.add` | `powerpoint.api.slides.add` | `write` | Add a slide with a title, Markdown text, a table, a picture and speaker notes |
| `slides.delete` | `powerpoint.api.slides.delete` | `write` | Delete a slide (OneDrive keeps the earlier version) |
| `slides.duplicate` | `powerpoint.api.slides.duplicate` | `write` | Copy a slide with everything on it |
| `slides.move` | `powerpoint.api.slides.move` | `write` | Move a slide to another place in the deck |
| `slides.setNotes` | `powerpoint.api.slides.setNotes` | `write` | Write a slide's speaker notes |
| `tables.add` | `powerpoint.api.tables.add` | `write` | Add a table to a slide |
| `tables.addRows` | `powerpoint.api.tables.addRows` | `write` | Add rows to a table, copying a row's look |
| `tables.deleteRows` | `powerpoint.api.tables.deleteRows` | `write` | Delete rows from a table |
| `tables.updateCell` | `powerpoint.api.tables.updateCell` | `write` | Set one table cell's text |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/powerpoint

## License

Apache-2.0
