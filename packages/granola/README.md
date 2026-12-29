# @corsair-dev/granola

Granola plugin for Corsair: meeting notes, summaries, transcripts and search, folders and spaces, webhook endpoints and signed note events, legal holds, audit events and workspace analytics.

## Install

```bash
pnpm add @corsair-dev/granola
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `folders.list` | `granola.api.folders.list` | `read` | Lists the folders the API key can read, ordered by name. |
| `legalHolds.addCustodians` | `granola.api.legalHolds.addCustodians` | `write` | Names users on a hold, by email or by Granola user id. Idempotent: the response carries the request's full resolved set, whether each entry was newly added or already present. |
| `legalHolds.create` | `granola.api.legalHolds.create` | `write` | Places a named legal hold on custodians in your workspace. Granola preserves a custodian's notes, transcripts and attachments while any hold covering them is active. Custodians see no change in the product. |
| `legalHolds.get` | `granola.api.legalHolds.get` | `read` | Returns one legal hold. A released hold is still returned, carrying `released_at`. |
| `legalHolds.list` | `granola.api.legalHolds.list` | `read` | Lists every legal hold in your workspace, newest first. Released holds are returned alongside active ones, each carrying `released_at`. |
| `legalHolds.listCustodians` | `granola.api.legalHolds.listCustodians` | `read` | Lists the users a hold names, oldest first. Removed custodians are returned alongside active ones, each carrying `removed_at`. |
| `legalHolds.release` | `granola.api.legalHolds.release` | `destructive` | Release a legal hold, ending its preservation of the custodians' notes. Release is final: there is no un-release, and a reopened matter needs a new hold. |
| `legalHolds.removeCustodian` | `granola.api.legalHolds.removeCustodian` | `destructive` | Remove a custodian from a hold, so this hold no longer preserves that person's notes. The entry stays listed with removed_at. |
| `legalHolds.update` | `granola.api.legalHolds.update` | `destructive` | Rename or re-describe a hold, or widen or narrow its workspace-wide coverage. Narrowing ends this hold's preservation for members it covered only through that coverage, so the operation is destructive: in cautious permission mode it waits for approval, and strict mode refuses it. The custodians the hold names are never touched. A released hold cannot be updated. |
| `notes.delete` | `granola.api.notes.delete` | `destructive` | Move a note to the trash, as deleting it in Granola does. permanent=true deletes it now with its transcript and attachments, which cannot be undone. Needs a key with the delete permission. |
| `notes.get` | `granola.api.notes.get` | `read` | Get one note: its AI summary (text and Markdown), private notes, attendees, calendar event, folders and attachments. Pass include="transcript" to add the transcript; a very long one returns TRANSCRIPT_TOO_LARGE, so read it with transcripts.get. |
| `notes.list` | `granola.api.notes.list` | `read` | List the notes the key can read, newest first, with filters for creation and update dates, folder and space. Only notes with a generated summary are listed. Page with cursor while hasMore is true. |
| `notes.search` | `granola.api.notes.search` | `read` | Search notes by keywords in titles and summaries, or filter by participant (name, email, company or domain on the invite), folder, space or date. Private notes and transcripts are not searched. |
| `spaces.list` | `granola.api.spaces.list` | `read` | Lists the spaces the API key can access, ordered by name. |
| `transcripts.delete` | `granola.api.transcripts.delete` | `destructive` | Permanently delete a note's transcript; the note and its summary stay. Cannot be undone. |
| `transcripts.get` | `granola.api.transcripts.get` | `read` | Read a meeting transcript in pages, each line with its speaker and start and end time. Pass from_time (for example an excerpt start_time from transcripts.search) to start partway through. |
| `transcripts.search` | `granola.api.transcripts.search` | `read` | Search meeting transcripts for where something was said. Each result is a note with up to two short excerpts; pass an excerpt start_time to transcripts.get as from_time to read on from there. |
| `webhookEndpoints.create` | `granola.api.webhookEndpoints.create` | `write` | Register an HTTPS URL to receive note events (note.generated, note.edited, note.access_granted). The signing secret is returned only in this response. |
| `webhookEndpoints.delete` | `granola.api.webhookEndpoints.delete` | `destructive` | Delete a webhook endpoint; Granola stops sending it events at once. |
| `webhookEndpoints.list` | `granola.api.webhookEndpoints.list` | `read` | Lists the webhook endpoints the API key can manage, oldest first. A Workspace API key limited to selected spaces only lists endpoints created with that exact key. An unrestricted Workspace API key can also list endpoints created by other keys in the same workspace. |
| `webhookEndpoints.update` | `granola.api.webhookEndpoints.update` | `write` | Changes an endpoint's URL, scopes, events, folder filter or enabled state. Fields you leave out stay as they are. A space-limited Workspace API key can only update endpoints created with that exact key. A workspace-managed endpoint keeps its creating key's space limits, regardless of which authorized key edits it. |
| `workspace.analytics` | `granola.api.workspace.analytics` | `read` | Usage snapshot of the workspace's current members over the last 30, 90 or 120 days. Needs an analytics API key. include_users=true adds a page of members with their activity counts. |
| `workspace.auditEvents` | `granola.api.workspace.auditEvents` | `read` | List the workspace's audit events, newest first, filtered by action or date. Needs an Audit API key. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/granola

## License

Apache-2.0
