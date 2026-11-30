# @corsair-dev/heypocket

Pocket (heypocket.com) AI recorder for Corsair: recordings, transcripts, summaries, search, uploads, signed webhooks and organization administration (35 operations).

## Install

```bash
pnpm add @corsair-dev/heypocket
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `folders.list` | `heypocket.api.folders.list` | `read` | List your folders and spaces as a tree, with recording counts per folder. |
| `organization.apiKeys.create` | `heypocket.api.organization.apiKeys.create` | `destructive` | Create an organization API key; the key is returned only in this reply. Without scopes it gets every scope. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.apiKeys.delete` | `heypocket.api.organization.apiKeys.delete` | `destructive` | Revoke an organization API key at once. Cannot be undone. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.apiKeys.get` | `heypocket.api.organization.apiKeys.get` | `read` | Get one organization API key's name, scopes and dates. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.apiKeys.list` | `heypocket.api.organization.apiKeys.list` | `read` | List the organization's API keys (names, scopes, dates; never the key). Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.getAnalytics` | `heypocket.api.organization.getAnalytics` | `read` | Recording counts, durations and summarizations per member for a date range (default the last 30 days). Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.invites.accept` | `heypocket.api.organization.invites.accept` | `write` | Accept an invitation with the token from its email; the caller joins with the invited role. |
| `organization.invites.resend` | `heypocket.api.organization.invites.resend` | `destructive` | Email a pending invitation again. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.invites.revoke` | `heypocket.api.organization.invites.revoke` | `destructive` | Revoke a pending invitation; its link stops working. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.invites.send` | `heypocket.api.organization.invites.send` | `destructive` | Email an invitation to join the organization. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.members.update` | `heypocket.api.organization.members.update` | `destructive` | Change a member's role (owner, admin, member, viewer) or status (active, pending, removed). Removing a member revokes their access. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.recordings.delete` | `heypocket.api.organization.recordings.delete` | `destructive` | Delete a recording: a soft delete, or with permanent: true the recording and all its data for good. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.recordings.get` | `heypocket.api.organization.recordings.get` | `read` | Get one organization recording; include adds transcript, summary or action items. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.recordings.list` | `heypocket.api.organization.recordings.list` | `read` | List the organization's recordings by date, tags or recorder (page or cursor). Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.recordings.update` | `heypocket.api.organization.recordings.update` | `write` | Change a recording's title, description or tags (tags are replaced). Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.templates.create` | `heypocket.api.organization.templates.create` | `write` | Create a shared summary template (name and ordered sections, each a title and a prompt); it shows up for every member. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.templates.delete` | `heypocket.api.organization.templates.delete` | `destructive` | Delete a shared template; summaries made with it stay. Cannot be undone. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.templates.get` | `heypocket.api.organization.templates.get` | `read` | Get one shared summary template with its sections. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.templates.list` | `heypocket.api.organization.templates.list` | `read` | List the organization's shared summary templates. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.templates.update` | `heypocket.api.organization.templates.update` | `write` | Change a shared template; sections, when given, replace all sections. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.webhooks.create` | `heypocket.api.organization.webhooks.create` | `write` | Add an organization webhook: Pocket posts recording events of every member to the URL. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.webhooks.delete` | `heypocket.api.organization.webhooks.delete` | `destructive` | Remove an organization webhook integration. Cannot be undone. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.webhooks.get` | `heypocket.api.organization.webhooks.get` | `read` | Get one organization webhook integration. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.webhooks.list` | `heypocket.api.organization.webhooks.list` | `read` | List the organization's webhook integrations. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.webhooks.test` | `heypocket.api.organization.webhooks.test` | `write` | Send a sample event to an organization webhook's URL. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `organization.webhooks.update` | `heypocket.api.organization.webhooks.update` | `write` | Change an organization webhook integration. Needs an organization API key (Pocket Enterprise); a personal key is refused. |
| `recordings.createUploadUrl` | `heypocket.api.recordings.createUploadUrl` | `write` | Create a recording and a pre-signed URL to PUT its audio file to (valid for expires_in seconds). Pocket transcribes and summarizes it after the upload. Needs a personal key with recordings:write; organization keys are refused. |
| `recordings.get` | `heypocket.api.recordings.get` | `read` | Get one recording with its transcript segments (speaker, text, start, end) and summarizations (summary, action items, mind maps), keyed by summarization ID. |
| `recordings.getAudioUrl` | `heypocket.api.recordings.getAudioUrl` | `read` | Get a pre-signed download URL for a recording's audio (60 s to 24 h). The URL carries its own access: keep it out of logs. |
| `recordings.list` | `heypocket.api.recordings.list` | `read` | List your recordings, newest first, by UTC date range or tags (page and limit, up to 100). Transcripts and summaries come with recordings.get. |
| `recordings.search` | `heypocket.api.recordings.search` | `read` | Semantic search across your transcripts, summaries and action items; returns the relevant passages (relevantMemories). |
| `tags.list` | `heypocket.api.tags.list` | `read` | List your tags with their usage counts. |
| `users.getSettings` | `heypocket.api.users.getSettings` | `read` | Get a member's settings and notifications, and on request their profile, learned preferences and tags. Needs an organization API key with the users scope; a personal key is refused. |
| `users.list` | `heypocket.api.users.list` | `read` | List active members of the organization the key belongs to, sorted by email; q matches email or name. Needs an organization API key with the users scope; a personal key is refused. |
| `users.updateSettings` | `heypocket.api.users.updateSettings` | `destructive` | Change a member's settings, notifications, profile or learned preferences; a preference with delete: true is removed for good. Needs an organization API key with the users scope; a personal key is refused. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 14 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heypocket

## License

Apache-2.0
