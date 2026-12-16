# @corsair-dev/granolamcp

Sign in with any Granola account to use [Granola MCP](https://www.granola.ai/mcp). Free accounts can read their own notes from the last 30 days. For API keys, webhooks and workspace administration on Business or Enterprise, use [Granola](https://docs.corsair.dev/plugins/granola/overview).

## Install

```bash
pnpm add @corsair-dev/granolamcp
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getAgentBrief` | `granolamcp.api.account.getAgentBrief` | `read` | Get the user's Granola work profile (role, priorities, collaborators, team glossary) built from their meetings. Needs a paid Granola plan. |
| `account.getInfo` | `granolamcp.api.account.getInfo` | `read` | Get the connected Granola account: email, Granola MCP plan and workspace. |
| `folders.addNote` | `granolamcp.api.folders.addNote` | `destructive` | Add a Granola note to a folder, which gives everyone with access to the folder access to the note. Needs a paid Granola plan. |
| `folders.create` | `granolamcp.api.folders.create` | `write` | Create a top-level Granola folder, private or shared with the workspace. Needs a paid Granola plan. |
| `folders.list` | `granolamcp.api.folders.list` | `read` | List or search Granola meeting folders, with visibility, audience, note counts and the user’s role. |
| `folders.removeNote` | `granolamcp.api.folders.removeNote` | `destructive` | Remove a Granola note from a folder, which can take away other people’s access to it. Needs a paid Granola plan. |
| `folders.update` | `granolamcp.api.folders.update` | `destructive` | Rename a Granola folder or change its description. Needs a paid Granola plan. |
| `meetings.createFromTranscript` | `granolamcp.api.meetings.createFromTranscript` | `write` | Create a Granola meeting note from a transcript recorded elsewhere; Granola then writes its summary. Long transcripts can be sent in parts. |
| `meetings.generateSummary` | `granolamcp.api.meetings.generateSummary` | `write` | Generate a meeting's AI summary in Granola, optionally with a template from templates.list. Needs a paid Granola plan. |
| `meetings.get` | `granolamcp.api.meetings.get` | `read` | Read up to 10 Granola meetings by ID: AI summary, private notes, attendees, attachments and metadata. |
| `meetings.getAttachment` | `granolamcp.api.meetings.getAttachment` | `read` | Read the attachments of a Granola meeting (slides and screen snapshots), with descriptions and optional images. |
| `meetings.getTranscript` | `granolamcp.api.meetings.getTranscript` | `read` | Read the verbatim transcript of one or more Granola meetings, paged by offset or by chunk. Needs a paid Granola plan. |
| `meetings.list` | `granolamcp.api.meetings.list` | `read` | Deprecated by Granola: use meetings.search instead, which also lists meetings by date range (from_date/to_date, no query needed). Still works: lists the user's Granola meetings in a time range (last 7 days by default), with titles and metadata. |
| `meetings.query` | `granolamcp.api.meetings.query` | `read` | Deprecated by Granola: use meetings.search to find meetings and meetings.get to read them. Still works: asks Granola Chat a natural-language question about the user's meetings; the answer cites the source notes. |
| `meetings.search` | `granolamcp.api.meetings.search` | `read` | Search or browse Granola meetings by keywords, participant, folder and date range, with note headers for each match. Use this to list meetings too: omit query and keywords to browse by date. Replaces the deprecated meetings.list. |
| `meetings.updatePrivateNotes` | `granolamcp.api.meetings.updatePrivateNotes` | `destructive` | Append, prepend or replace text in a Granola meeting's private notes. Needs a paid Granola plan. |
| `meetings.updateSummary` | `granolamcp.api.meetings.updateSummary` | `destructive` | Replace text in a Granola meeting's AI summary. Needs a paid Granola plan. |
| `meetings.updateTitle` | `granolamcp.api.meetings.updateTitle` | `destructive` | Rename a Granola meeting. Needs a paid Granola plan. |
| `templates.list` | `granolamcp.api.templates.list` | `read` | List the user's Granola note templates, for use with meetings.generateSummary. |
| `transcripts.search` | `granolamcp.api.transcripts.search` | `read` | Search the text of Granola meeting transcripts by keywords, participant, folder and date range. Needs a paid Granola plan. |

## Auth

OAuth 2.0 with PKCE is the default. [Register a client](https://docs.corsair.dev/plugins/granolamcp/overview) for your exact callback URL and save its client ID and secret. Managed OAuth requires a separately configured Corsair app.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/granolamcp

## License

Apache-2.0
