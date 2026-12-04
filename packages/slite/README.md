# @corsair-dev/slite

Slite plugin for Corsair: notes, search, Ask, tags, change requests, users and groups.

## Install

```bash
pnpm add @corsair-dev/slite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `slite.api.account.me` | `read` | The user the API key belongs to and their workspace. |
| `ask.deleteContent` | `slite.api.ask.deleteContent` | `destructive` | Delete a custom content from AskX usage. |
| `ask.getThread` | `slite.api.ask.getThread` | `read` | Read an ask/agent thread back as question / answer rounds. This is both the poll endpoint for a `processing` answer (`GET /ask` returns the `threadId` to poll) and a general way to read a past conversation: it returns every round's question and answer, without the intermediate events. While the run is still working the response is `202` with `status: "processing"` — poll again after `retryAfter... |
| `ask.indexContent` | `slite.api.ask.indexContent` | `write` | Add or replace a custom document (markdown or HTML) that ask.question can answer from, under a root id you choose. |
| `ask.listContent` | `slite.api.ask.listContent` | `read` | List custom content ids from AskX usage. |
| `ask.question` | `slite.api.ask.question` | `read` | Ask a question in natural language; Slite answers from the notes the key's user can see, with sources. With wait=false a long answer returns a threadId to poll with ask.getThread. Uses the workspace's AI quota. |
| `changeRequests.create` | `slite.api.changeRequests.create` | `write` | Open a change request: an agent reads the docs you name, turns your command into proposed changes, and leaves them for review. Nothing is applied until a reviewer approves it in Slite. The response comes back as soon as the request is queued, with `status: "processing"` and the `url` to hand to the reviewers. **Beta:** change requests are not yet available to every workspace. Where they are not... |
| `changeRequests.get` | `slite.api.changeRequests.get` | `read` | Read a change request you opened or review. While the agent is still working the response is `202` with `status: "processing"` — check again after `retryAfterSeconds` / the `Retry-After` header. `status: "completed"` means no change waits for review, whether the reviewers approved or rejected them. To learn what they decided, read `changes`: one entry per proposed change, with its `outcome` and... |
| `groups.get` | `slite.api.groups.get` | `read` | Get a group by ID |
| `groups.search` | `slite.api.groups.search` | `read` | Search for groups by name |
| `knowledgeManagement.emptyNotes` | `slite.api.knowledgeManagement.emptyNotes` | `read` | List empty notes for knowledge management. |
| `knowledgeManagement.inactiveNotes` | `slite.api.knowledgeManagement.inactiveNotes` | `read` | List inactive notes for knowledge management. |
| `knowledgeManagement.notes` | `slite.api.knowledgeManagement.notes` | `read` | List notes for knowledge management. |
| `knowledgeManagement.publicNotes` | `slite.api.knowledgeManagement.publicNotes` | `read` | List public notes for knowledge management. |
| `notes.archive` | `slite.api.notes.archive` | `write` | Update the archived state of a note |
| `notes.children` | `slite.api.notes.children` | `read` | Return note children by parent note id |
| `notes.create` | `slite.api.notes.create` | `write` | Create a note from markdown, html, or sliteml content, with a templateId or just an empty one. If no parentNoteId is specified, it will be created in your personal channel. |
| `notes.delete` | `slite.api.notes.delete` | `destructive` | Delete a note and all its child notes. Cannot be undone. |
| `notes.flagOutdated` | `slite.api.notes.flagOutdated` | `write` | Set Outdated status on a note with optional reason |
| `notes.get` | `slite.api.notes.get` | `read` | Get a note with its content as Markdown, HTML or SliteML. |
| `notes.list` | `slite.api.notes.list` | `read` | List notes, optionally by owner or parent, 50 at a time with a cursor. |
| `notes.owner` | `slite.api.notes.owner` | `write` | Update the owner of a note, it can be a user or a group |
| `notes.search` | `slite.api.notes.search` | `read` | Search notes based on a query. The scope of the notes is restricted to the authenticated user. Various optional filters are available to restrict the scope of the search even more. |
| `notes.tile` | `slite.api.notes.tile` | `write` | Update or create tile. A tile is rendered with a structured header and a markdown content. You can create a tile by copying a tile id from Slite by clicking on `Copy block id` on an empty line setting in the editor. |
| `notes.update` | `slite.api.notes.update` | `write` | Update note content with markdown, html, or sliteml, its title, and/or its tags |
| `notes.verify` | `slite.api.notes.verify` | `write` | Set Verified status on a note with optional verification expiration |
| `tags.create` | `slite.api.tags.create` | `write` | Create a tag in the workspace. Members can, unless an admin allowed only admins to. |
| `tags.delete` | `slite.api.tags.delete` | `destructive` | Delete a tag; it is removed from every note. |
| `tags.list` | `slite.api.tags.list` | `read` | List the workspace's tags |
| `tags.merge` | `slite.api.tags.merge` | `destructive` | Merge tags into one: notes get the target tag and the merged tags are deleted. |
| `tags.update` | `slite.api.tags.update` | `write` | Update a tag. Members can, unless an admin allowed only admins to. |
| `users.get` | `slite.api.users.get` | `read` | Get a user by ID |
| `users.search` | `slite.api.users.search` | `read` | Search for users by email, name, or username |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/slite

## License

Apache-2.0
