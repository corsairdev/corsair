# @corsair-dev/googlekeep

Read and create Google Keep notes, manage permissions, and download attachments.

## Install

```bash
pnpm add @corsair-dev/googlekeep
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.download` | `googlekeep.api.attachments.download` | `read` | Download the attachment in one of its available MIME types. |
| `attachments.get` | `googlekeep.api.attachments.get` | `read` | Get the MIME types Google Keep provides for an attachment. |
| `notes.create` | `googlekeep.api.notes.create` | `write` | Create a new text or checklist note. Checklist items support one level of nesting. |
| `notes.delete` | `googlekeep.api.notes.delete` | `destructive` | Permanently delete a note by its resource name. |
| `notes.get` | `googlekeep.api.notes.get` | `read` | Get a note with its text or list, attachments, and permission IDs. |
| `notes.list` | `googlekeep.api.notes.list` | `read` | List a page of notes. Pass the returned nextPageToken as pageToken to continue. The filter supports create_time, update_time, trash_time, and trashed. |
| `permissions.createMany` | `googlekeep.api.permissions.createMany` | `destructive` | Grant the WRITER role to one or more members. Writers can read, edit, and share the note. If one grant fails, Google applies none of them. |
| `permissions.deleteMany` | `googlekeep.api.permissions.deleteMany` | `destructive` | Remove one or more permissions from a note. Google applies the changes together and refuses to remove the owner. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googlekeep

## License

Apache-2.0
