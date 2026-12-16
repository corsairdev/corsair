# @corsair-dev/checkvist

Manage Checkvist checklists, tasks, notes, imports, and outline exports.

## Install

```bash
pnpm add @corsair-dev/checkvist
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checklists.create` | `checkvist.api.checklists.create` | `destructive` | Create a checklist. |
| `checklists.delete` | `checkvist.api.checklists.delete` | `destructive` | Marks the list (with all its data) for deletion. Actual deletion happens later, once a day. Returns the deleted checklist representation. |
| `checklists.exportMarkdown` | `checkvist.api.checklists.exportMarkdown` | `read` | Export a checklist as Markdown. |
| `checklists.exportOpml` | `checkvist.api.checklists.exportOpml` | `read` | Export a checklist as OPML. |
| `checklists.exportText` | `checkvist.api.checklists.exportText` | `read` | Export a checklist as plain text. |
| `checklists.get` | `checkvist.api.checklists.get` | `read` | Get the list record and its current metadata. |
| `checklists.list` | `checkvist.api.checklists.list` | `read` | Sorted the same way as in the Checkvist UI (most recently updated first by default). |
| `checklists.update` | `checkvist.api.checklists.update` | `destructive` | Updates the checklist name, public status and/or tags. Only the parameters you send are changed; omitted ones keep their current value. |
| `notes.create` | `checkvist.api.notes.create` | `write` | Create a note. |
| `notes.delete` | `checkvist.api.notes.delete` | `destructive` | Delete a note. |
| `notes.list` | `checkvist.api.notes.list` | `read` | Get notes of a list item. |
| `notes.update` | `checkvist.api.notes.update` | `write` | Update a note. |
| `tasks.create` | `checkvist.api.tasks.create` | `write` | Create a list item. |
| `tasks.delete` | `checkvist.api.tasks.delete` | `destructive` | Deletes the item including its children. Returns the deleted item. |
| `tasks.get` | `checkvist.api.tasks.get` | `read` | Returns the requested item first, followed by its parents up to the root. |
| `tasks.import` | `checkvist.api.tasks.import` | `destructive` | Imports list items (in the format supported by Checkvist's import function), organised into a hierarchy according to the input. Items are added to the beginning of the target list. Returns the created items. When OPML is imported into a list that has no items — an empty list, or any list imported with `replace_existing=true` — the list is renamed to the OPML `/opml/head/title`. The list's tags are also taken from that title: `#tags` in it replace the list's current tags, and a title without `#tags` leaves the list untagged. Large imports are slow: allow at least a minute for the request to return, and do not retry it before then — a retry can import the same items twice. Files can be attached to the import by sending the request as `multipart/form-data` and adding one file part per attachment, named `add_files[1]`, `add_files[2]`, … . All the files are attached to the first imported item. Attachments require a PRO account and available upload space; for non-PRO users the files are silently ignored and the items are still imported. |
| `tasks.importWithFiles` | `checkvist.api.tasks.importWithFiles` | `destructive` | Import outline items and attach files to the first new item. This PRO operation can replace every existing item when replace_existing is true. |
| `tasks.list` | `checkvist.api.tasks.list` | `read` | List items are sorted by `parent_id, position`. |
| `tasks.setRepeat` | `checkvist.api.tasks.setRepeat` | `write` | Set repeating-task information. |
| `tasks.setStatus` | `checkvist.api.tasks.setStatus` | `write` | Changes the status of the item. For non-leaf items, the status of their children is changed (the parent status is the cumulative status of its children). Returns the changed item and its children. |
| `tasks.update` | `checkvist.api.tasks.update` | `destructive` | Updates the item. This method does not change task status. |
| `tasks.updateTags` | `checkvist.api.tasks.updateTags` | `destructive` | When `delete_tag` is given, that tag is removed from the list item (and from every item listed in `task_ids`). Otherwise the item's tags are set from the `tags` parameter. Returns the affected list item(s) with their new tags. A request without a `.json`/`.xml` suffix returns the JavaScript response used by the Checkvist web UI instead of a JSON/XML body. |
| `users.getCurrent` | `checkvist.api.users.getCurrent` | `read` | Get the current user. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/checkvist

## License

Apache-2.0
