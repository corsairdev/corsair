# @corsair-dev/heypocket

HeyPocket plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/heypocket
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `folders.list` | `heypocket.api.folders.list` | `read` | List the Pocket folder hierarchy and recording counts. |
| `organizationRecordings.delete` | `heypocket.api.organizationRecordings.delete` | `destructive` | Delete an organization recording, optionally permanently. |
| `organizationRecordings.get` | `heypocket.api.organizationRecordings.get` | `read` | Get an organization recording and selected related resources. |
| `organizationRecordings.list` | `heypocket.api.organizationRecordings.list` | `read` | List organization recordings by page or cursor. |
| `organizationRecordings.update` | `heypocket.api.organizationRecordings.update` | `write` | Update organization recording metadata. |
| `organizations.getAnalytics` | `heypocket.api.organizations.getAnalytics` | `read` | Get recording statistics for the organization and its members. |
| `recordings.createUploadUrl` | `heypocket.api.recordings.createUploadUrl` | `write` | Create a temporary upload URL using a user key with recordings:write. |
| `recordings.get` | `heypocket.api.recordings.get` | `read` | Read a recording with optional transcript segments and summaries. |
| `recordings.getAudioUrl` | `heypocket.api.recordings.getAudioUrl` | `read` | Get a temporary audio download URL. |
| `recordings.list` | `heypocket.api.recordings.list` | `read` | List recordings by date or tags with page-based pagination. |
| `recordings.search` | `heypocket.api.recordings.search` | `read` | Search recording transcripts, summaries, and action items. |
| `tags.list` | `heypocket.api.tags.list` | `read` | List recording tags and usage counts. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heypocket

## License

Apache-2.0
