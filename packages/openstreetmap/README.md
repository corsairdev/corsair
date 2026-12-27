# @corsair-dev/openstreetmap

OpenStreetMap plugin for Corsair: map data, history, notes, GPS traces and edits.

## Install

```bash
pnpm add @corsair-dev/openstreetmap
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `changesets.close` | `openstreetmap.api.changesets.close` | `destructive` | Close your changeset. Nothing can be added to it after that. An open one closes by itself after an hour without edits. |
| `changesets.comment` | `openstreetmap.api.changesets.comment` | `destructive` | Write a public comment on a closed changeset. The mapper gets it by email, and it can't be deleted. |
| `changesets.get` | `openstreetmap.api.changesets.get` | `read` | Read one changeset. include_discussion true adds the comments on it. |
| `changesets.getChanges` | `openstreetmap.api.changesets.getChanges` | `read` | Read what a changeset changed, as an osmChange XML document with create, modify and delete. |
| `changesets.list` | `openstreetmap.api.changesets.list` | `read` | Find changesets, newest first: by mapper, area or time. Each is a group of edits with a comment. |
| `changesets.listComments` | `openstreetmap.api.changesets.listComments` | `read` | List comments on changesets, newest first, by their author or time. |
| `changesets.open` | `openstreetmap.api.changesets.open` | `destructive` | Open a changeset, which every edit needs. Its comment is public and stays, so take the words of the person: what they change and why. source says how they know, such as survey. Close it when you are done. |
| `changesets.subscribe` | `openstreetmap.api.changesets.subscribe` | `write` | Get an email for new comments on a changeset. |
| `changesets.unsubscribe` | `openstreetmap.api.changesets.unsubscribe` | `write` | Get no more emails for comments on a changeset. |
| `changesets.upload` | `openstreetmap.api.changesets.upload` | `destructive` | Create, change and delete up to 50 elements of the public map in one go: all of it works or nothing does, apart from deletes that skip_used leaves out. Best for a new way with its new nodes. Edit by hand only: changes to many places need the agreement of the community first. |
| `elements.create` | `openstreetmap.api.elements.create` | `destructive` | Put a new point, line, area or group on the public map. Look with map.getArea first whether it is there already. Everybody sees it at once. |
| `elements.delete` | `openstreetmap.api.elements.delete` | `destructive` | Delete an element from the public map, only when the thing is really gone. It is refused while others use it: elements.listWays and elements.listRelations show them. The history keeps it, and a new version can bring it back. Everybody sees it at once. |
| `elements.get` | `openstreetmap.api.elements.get` | `read` | Read one element of the map with its tags, version and last editor. |
| `elements.getFull` | `openstreetmap.api.elements.getFull` | `read` | Read a way or relation together with the elements in it, so that you have its shape. |
| `elements.getHistory` | `openstreetmap.api.elements.getHistory` | `read` | Read all versions of an element: who changed what and when. |
| `elements.getNodes` | `openstreetmap.api.elements.getNodes` | `read` | Read up to 200 nodes by ID. A deleted one comes back with visible false. When one never existed, the whole call is refused. |
| `elements.getRelations` | `openstreetmap.api.elements.getRelations` | `read` | Read up to 200 relations by ID. A deleted one comes back with visible false. When one never existed, the whole call is refused. |
| `elements.getVersion` | `openstreetmap.api.elements.getVersion` | `read` | Read an old version of an element. |
| `elements.getWays` | `openstreetmap.api.elements.getWays` | `read` | Read up to 200 ways by ID. A deleted one comes back with visible false. When one never existed, the whole call is refused. |
| `elements.listRelations` | `openstreetmap.api.elements.listRelations` | `read` | List the relations an element belongs to, such as bus routes. Look here before you delete something. |
| `elements.listWays` | `openstreetmap.api.elements.listWays` | `read` | List the ways that use a node. |
| `elements.update` | `openstreetmap.api.elements.update` | `destructive` | Change an element of the public map. It replaces the whole element: read it with elements.get, change what is wrong, and send all of it with its version. Everybody sees it at once. |
| `map.getArea` | `openstreetmap.api.map.getArea` | `read` | Read everything in a small area: points, lines, areas and what they are. At most 50,000 points. Take a smaller area when it is refused. Wherever you show the data, credit © OpenStreetMap contributors. Data you change or build on it may only be passed on under the same license (ODbL). |
| `notes.close` | `openstreetmap.api.notes.close` | `destructive` | Close a note, once the map has been corrected or the note turned out to be wrong. Everybody who follows it gets an email, its author included, and you follow it from then on. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents. |
| `notes.comment` | `openstreetmap.api.notes.comment` | `destructive` | Write a public comment on an open note. Everybody who follows it gets an email, its author included, and you follow it from then on. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents. |
| `notes.create` | `openstreetmap.api.notes.create` | `destructive` | Leave a public note on the map for mappers, when you know that something is wrong but can't fix it. Say what you saw and when, without personal data. It can't be deleted. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents. |
| `notes.get` | `openstreetmap.api.notes.get` | `read` | Read one note with its comments. |
| `notes.list` | `openstreetmap.api.notes.list` | `read` | Read the notes in an area: what people report as wrong or missing on the map. |
| `notes.reopen` | `openstreetmap.api.notes.reopen` | `destructive` | Open a closed note again, when the map is still wrong. Everybody who follows it gets an email, its author included, and you follow it from then on. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents. |
| `notes.search` | `openstreetmap.api.notes.search` | `read` | Search notes by words, author, area or time. |
| `notes.subscribe` | `openstreetmap.api.notes.subscribe` | `write` | Get an email for new comments on a note. |
| `notes.unsubscribe` | `openstreetmap.api.notes.unsubscribe` | `write` | Get no more emails for comments on a note. |
| `server.getCapabilities` | `openstreetmap.api.server.getCapabilities` | `read` | Read the limits of the server and whether reading and editing work now. |
| `server.getPermissions` | `openstreetmap.api.server.getPermissions` | `read` | List what this connection may do: allow_write_api for edits, allow_write_notes for notes. |
| `traces.delete` | `openstreetmap.api.traces.delete` | `destructive` | Delete a GPS trace of yours. It cannot be undone. |
| `traces.download` | `openstreetmap.api.traces.download` | `read` | Download a GPS trace as a GPX file: a public one, or one of yours. |
| `traces.get` | `openstreetmap.api.traces.get` | `read` | Read the name, description and visibility of a GPS trace: a public one, or one of yours. |
| `traces.listMine` | `openstreetmap.api.traces.listMine` | `read` | List the GPS traces you uploaded. |
| `traces.listPoints` | `openstreetmap.api.traces.listPoints` | `read` | Read the GPS points people recorded in a small area, 5,000 a page, as GPX. |
| `traces.upload` | `openstreetmap.api.traces.upload` | `destructive` | Upload a GPS trace as a GPX file. Others can see where and when somebody was: ask the person first. identifiable shows your name with it, trackable only the points with their times. What you choose also becomes the default of the account for later uploads. The server reads the file afterwards: traces.get says pending until then, and a file without times has no points. |
| `users.get` | `openstreetmap.api.users.get` | `read` | Read the public profile of a mapper: since when, how many edits, and whether they are blocked. |
| `users.getMe` | `openstreetmap.api.users.getMe` | `read` | Read your own profile, with your home area, languages and unread messages. |
| `users.list` | `openstreetmap.api.users.list` | `read` | Read the public profiles of up to 100 mappers. Those who left are missing. |
| `users.listMyBlocks` | `openstreetmap.api.users.listMyBlocks` | `read` | List blocks on your account. A blocked account can't edit until its owner reads the message on openstreetmap.org. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openstreetmap

## License

Apache-2.0
