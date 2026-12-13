# @corsair-dev/hackmd

Organize HackMD folders, create and revise notes, name versions and restore trashed notes.

## Install

```bash
pnpm add @corsair-dev/hackmd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `hackmd.api.account.me` | `read` | Read account status |
| `folders.create` | `hackmd.api.folders.create` | `write` | Create a personal folder |
| `folders.get` | `hackmd.api.folders.get` | `read` | Get a folder |
| `folders.list` | `hackmd.api.folders.list` | `read` | List personal folders |
| `folders.rename` | `hackmd.api.folders.rename` | `destructive` | Rename a folder |
| `notes.create` | `hackmd.api.notes.create` | `destructive` | Create a personal note |
| `notes.delete` | `hackmd.api.notes.delete` | `destructive` | Trash a note |
| `notes.get` | `hackmd.api.notes.get` | `read` | Read note metadata and optional revision |
| `notes.list` | `hackmd.api.notes.list` | `read` | List personal note metadata |
| `notes.restore` | `hackmd.api.notes.restore` | `destructive` | Restore a trashed note |
| `notes.update` | `hackmd.api.notes.update` | `destructive` | Replace note content |
| `teamNotes.create` | `hackmd.api.teamNotes.create` | `destructive` | Create a team note |
| `teamNotes.list` | `hackmd.api.teamNotes.list` | `read` | List team note metadata |
| `teams.list` | `hackmd.api.teams.list` | `read` | List teams |
| `versions.create` | `hackmd.api.versions.create` | `write` | Name a saved revision |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hackmd

## License

Apache-2.0
