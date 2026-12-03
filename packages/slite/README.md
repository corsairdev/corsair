# @corsair-dev/slite

Slite plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/slite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `slite.api.account.me` | `read` | Get the authenticated user. Email addresses are not stored. |
| `ask.question` | `slite.api.ask.question` | `read` | Ask a question. The answer is not stored. |
| `groups.search` | `slite.api.groups.search` | `read` | Search groups by name. |
| `notes.archive` | `slite.api.notes.archive` | `write` | Archive or unarchive a note. |
| `notes.children` | `slite.api.notes.children` | `read` | List child notes. |
| `notes.create` | `slite.api.notes.create` | `write` | Create a note. Note content is not stored. |
| `notes.delete` | `slite.api.notes.delete` | `destructive` | Delete a note and its children. |
| `notes.flagOutdated` | `slite.api.notes.flagOutdated` | `write` | Flag a note as outdated. |
| `notes.get` | `slite.api.notes.get` | `read` | Get a note by id. Note content is not stored. |
| `notes.list` | `slite.api.notes.list` | `read` | List notes. |
| `notes.owner` | `slite.api.notes.owner` | `write` | Change the owner of a note. |
| `notes.search` | `slite.api.notes.search` | `read` | Search notes. Note content is not stored. |
| `notes.tile` | `slite.api.notes.tile` | `write` | Update a tile. Tile content is not stored. |
| `notes.update` | `slite.api.notes.update` | `write` | Update a note. Note content is not stored. |
| `notes.verify` | `slite.api.notes.verify` | `write` | Verify a note. |
| `users.search` | `slite.api.users.search` | `read` | Search users. Email addresses are not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/slite

## License

Apache-2.0
