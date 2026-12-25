# @corsair-dev/toodledo

Manage tasks, notes, outlines, custom lists, folders, contexts, goals and locations in Toodledo.

## Install

```bash
pnpm add @corsair-dev/toodledo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `toodledo.api.account.get` | `read` | Read your account, with the time each section last changed. Check these times before you read a section again. |
| `contexts.create` | `toodledo.api.contexts.create` | `write` | Add a context. Its name must be new. Set private to hide it from people you share with. |
| `contexts.delete` | `toodledo.api.contexts.delete` | `destructive` | Delete a context for good. What was in it stays, without a context. |
| `contexts.list` | `toodledo.api.contexts.list` | `read` | List contexts. |
| `contexts.setPrivate` | `toodledo.api.contexts.setPrivate` | `destructive` | Choose whether a context stays private. When it is not, the people you share with can see it. |
| `contexts.update` | `toodledo.api.contexts.update` | `write` | Edit a context. Fields left out keep their values. Sending the values it already has is refused. |
| `folders.create` | `toodledo.api.folders.create` | `write` | Add a folder. Its name must be new. Set private to hide it from people you share with. |
| `folders.delete` | `toodledo.api.folders.delete` | `destructive` | Delete a folder for good. What was in it stays, without a folder. |
| `folders.list` | `toodledo.api.folders.list` | `read` | List folders. |
| `folders.setPrivate` | `toodledo.api.folders.setPrivate` | `destructive` | Choose whether a folder stays private. When it is not, the people you share with can see it. |
| `folders.update` | `toodledo.api.folders.update` | `write` | Edit a folder. Fields left out keep their values. Sending the values it already has is refused. |
| `goals.create` | `toodledo.api.goals.create` | `write` | Add a goal. Its name must be new. Set private to hide it from people you share with. |
| `goals.delete` | `toodledo.api.goals.delete` | `destructive` | Delete a goal for good. What was in it stays, without a goal. |
| `goals.list` | `toodledo.api.goals.list` | `read` | List goals. |
| `goals.setPrivate` | `toodledo.api.goals.setPrivate` | `destructive` | Choose whether a goal stays private. When it is not, the people you share with can see it. |
| `goals.update` | `toodledo.api.goals.update` | `write` | Edit a goal. Fields left out keep their values. Sending the values it already has is refused. |
| `lists.create` | `toodledo.api.lists.create` | `write` | Add custom lists with their columns. Column type 19 is short text, 1 a checkbox, 3 a date, 13 a whole number and 21 a web address. Give each list a ref of your own, so it is not added twice. You can send 50 at once. The reply lists what was saved and what was not. |
| `lists.delete` | `toodledo.api.lists.delete` | `destructive` | Delete lists for good. You can send 50 at once. |
| `lists.list` | `toodledo.api.lists.list` | `read` | List lists. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more. |
| `lists.listDeleted` | `toodledo.api.lists.listDeleted` | `read` | List the IDs of lists deleted since a time. |
| `lists.setColumns` | `toodledo.api.lists.setColumns` | `destructive` | Replace the columns of lists. Leaving a column out deletes what the rows hold in it, so send the id of each one you keep. Read it first and send its version, so you do not write over a newer one. |
| `lists.update` | `toodledo.api.lists.update` | `write` | Edit the title, note or keywords of lists. Read it first and send its version, so you do not write over a newer one. Use lists.setColumns for the columns. |
| `locations.create` | `toodledo.api.locations.create` | `write` | Add a location. Its name must be new. |
| `locations.delete` | `toodledo.api.locations.delete` | `destructive` | Delete a location for good. What was in it stays, without a location. |
| `locations.list` | `toodledo.api.locations.list` | `read` | List locations. |
| `locations.update` | `toodledo.api.locations.update` | `write` | Edit a location. Fields left out keep their values. Sending the values it already has is refused. |
| `notes.create` | `toodledo.api.notes.create` | `write` | Add notes. You can send 50 at once. The reply lists what was saved and what was not. |
| `notes.delete` | `toodledo.api.notes.delete` | `destructive` | Delete notes for good. You can send 50 at once. |
| `notes.list` | `toodledo.api.notes.list` | `read` | List notes. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more. |
| `notes.listDeleted` | `toodledo.api.notes.listDeleted` | `read` | List the IDs of notes deleted since a time. |
| `notes.update` | `toodledo.api.notes.update` | `write` | Edit notes. Fields left out keep their values, and text replaces the whole text. You can send 50 at once. The reply lists what was saved and what was not. |
| `outlines.create` | `toodledo.api.outlines.create` | `write` | Add outlines. Give each one a ref of your own, so it is not added twice. You can send 50 at once. The reply lists what was saved and what was not. |
| `outlines.delete` | `toodledo.api.outlines.delete` | `destructive` | Delete outlines for good. You can send 50 at once. |
| `outlines.list` | `toodledo.api.outlines.list` | `read` | List outlines. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more. |
| `outlines.listDeleted` | `toodledo.api.outlines.listDeleted` | `read` | List the IDs of outlines deleted since a time. |
| `outlines.replaceNodes` | `toodledo.api.outlines.replaceNodes` | `destructive` | Replace all the lines of outlines. Lines you leave out are deleted. Read it first and send its version, so you do not write over a newer one. |
| `outlines.update` | `toodledo.api.outlines.update` | `write` | Edit the title, note or keywords of outlines. Read it first and send its version, so you do not write over a newer one. Use outlines.replaceNodes for the lines. |
| `rows.create` | `toodledo.api.rows.create` | `write` | Add rows to custom lists. A cell key is c and the column ID, such as c1. Give each row a ref of your own, so it is not added twice. You can send 50 at once. The reply lists what was saved and what was not. |
| `rows.delete` | `toodledo.api.rows.delete` | `destructive` | Delete rows of custom lists for good. You can send 50 at once. |
| `rows.list` | `toodledo.api.rows.list` | `read` | List rows. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more. |
| `rows.listDeleted` | `toodledo.api.rows.listDeleted` | `read` | List the IDs of rows deleted since a time. |
| `rows.update` | `toodledo.api.rows.update` | `destructive` | Replace the cells of rows. Toodledo does not say what happens to cells you leave out, so read the row first and send them all with its version. |
| `tasks.create` | `toodledo.api.tasks.create` | `write` | Add tasks. You can send 50 at once. The reply lists what was saved and what was not. |
| `tasks.delete` | `toodledo.api.tasks.delete` | `destructive` | Delete tasks for good. You can send 50 at once. |
| `tasks.list` | `toodledo.api.tasks.list` | `read` | List tasks. Set comp to 0 for open ones or 1 for finished ones, and after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more. |
| `tasks.listDeleted` | `toodledo.api.tasks.listDeleted` | `read` | List the IDs of tasks deleted since a time. |
| `tasks.listSavedSearches` | `toodledo.api.tasks.listSavedSearches` | `read` | List the searches you saved in Toodledo, with their rules. |
| `tasks.update` | `toodledo.api.tasks.update` | `write` | Edit tasks. Fields left out keep their values. To finish one, set completed, and set reschedule so that a repeating task moves to its next date. You can send 50 at once. The reply lists what was saved and what was not. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/toodledo

## License

Apache-2.0
