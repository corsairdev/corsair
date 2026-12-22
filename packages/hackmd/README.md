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

Sign up at [HackMD](https://hackmd.io/). In personal or team Settings, open Webhooks and create a workspace or folder subscription pointing to your HTTPS endpoint. On the same Corsair account, use `set_webhook_id` for the public hook ID and `set_webhook_secret` for the one-time signing secret. Use a distinct subscription per account. Preserve the raw JSON and HackMD headers. Reject repeated headers before SDK normalization.

`events.received` accepts `ping`, `note.created`, `note.updated`, `note.moved`, `note.deleted`, `note.published`, `note.unpublished`, `folder.created`, `folder.updated`, `folder.moved` and `folder.deleted`. The result includes only event metadata and the resource ID. Deduplicate by eventId. Direct requests require a raw-body HMAC-SHA256 and a matching hook ID and event header. Corsair applies a five-minute window to the delivery timestamp and signed creation time. Trusted Hub retries still require the hook ID. See the [setup guide](https://hackmd.io/@docs/webhooks-guide) and [event catalog](https://hackmd.io/@docs/webhooks-events).

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hackmd

## License

Apache-2.0
