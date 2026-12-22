# @corsair-dev/sidetracker

Manage Sidetracker lists and rows, review sessions and conversions, add notes, and run saved triggers.

## Install

```bash
pnpm add @corsair-dev/sidetracker
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `lists.create` | `sidetracker.api.lists.create` | `write` | Create a list. |
| `lists.delete` | `sidetracker.api.lists.delete` | `destructive` | Delete list by id. |
| `lists.get` | `sidetracker.api.lists.get` | `read` | Retrieve list by id. |
| `lists.list` | `sidetracker.api.lists.list` | `read` | Retrieve all lists. |
| `notes.add` | `sidetracker.api.notes.add` | `write` | Add a note. |
| `notes.delete` | `sidetracker.api.notes.delete` | `destructive` | Delete a note. |
| `notes.get` | `sidetracker.api.notes.get` | `read` | Retrieve tracker note by id. |
| `notes.list` | `sidetracker.api.notes.list` | `read` | Retrieve all notes for tracker. |
| `rows.add` | `sidetracker.api.rows.add` | `write` | Add row to list. |
| `rows.delete` | `sidetracker.api.rows.delete` | `destructive` | Delete row from list. |
| `rows.deleteBySession` | `sidetracker.api.rows.deleteBySession` | `destructive` | Delete row from list by session id. |
| `rows.get` | `sidetracker.api.rows.get` | `read` | Get row from list. |
| `rows.update` | `sidetracker.api.rows.update` | `destructive` | Update the selected columns in an existing list row. The supplied values overwrite saved data. |
| `sessions.delete` | `sidetracker.api.sessions.delete` | `destructive` | Delete tracker session by id. |
| `sessions.get` | `sidetracker.api.sessions.get` | `read` | Retrieve tracker session by id. |
| `sessions.list` | `sidetracker.api.sessions.list` | `read` | Retrieve all sessions for domain tracker. |
| `sessions.listConversions` | `sidetracker.api.sessions.listConversions` | `read` | List converted sessions. Page size is capped at 100 with attribution (default), or 500 with attribution set to 0. |
| `sessions.update` | `sidetracker.api.sessions.update` | `destructive` | Change the name, description or metadata of a session. Send the complete metadata map to avoid losing existing fields. |
| `triggers.execute` | `sidetracker.api.triggers.execute` | `destructive` | Run a configured trigger for a session. This can send messages or start external workflows. |
| `visits.delete` | `sidetracker.api.visits.delete` | `destructive` | Delete session visit by id. |
| `visits.get` | `sidetracker.api.visits.get` | `read` | Retrieve session visit by id. |
| `visits.list` | `sidetracker.api.visits.list` | `read` | Retrieve all visits for a session. |

## Auth

API key from Sidetracker Settings → API.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sidetracker

## License

Apache-2.0
