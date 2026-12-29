# @corsair-dev/jiminny

Read and import Jiminny conversations, transcripts, and coaching results.

## Install

```bash
pnpm add @corsair-dev/jiminny
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actionItems.get` | `jiminny.api.actionItems.get` | `read` | Get action items for a given activity. |
| `activities.downloadTrack` | `jiminny.api.activities.downloadTrack` | `read` | Download one recorded media track using its activity and track IDs. The file must fit within 25 MiB. |
| `activities.get` | `jiminny.api.activities.get` | `read` | Same representation as one item of /getActivities (fixed include set — tracks, comments, coaching feedback, notes, participants, stats, topic triggers, CRM data). |
| `activities.import` | `jiminny.api.activities.import` | `destructive` | Unlike /uploadActivity this takes no file — the recording is fetched from a publicly reachable recordingUrl. Full analysis is always skipped for this variant. Idempotent on externalId — re-sending the same externalId for the same host returns the existing activityId with HTTP 200 (whereas /uploadActivity rejects externalId reuse with a 422). |
| `activities.list` | `jiminny.api.activities.list` | `read` | Get activities data based on filters. Returns only completed and processed activities. All date-time values are UTC. Time range shall be less than six months. You must provide either from & to date range or updated date range. updatedFrom default to current time if not provided. |
| `activities.upload` | `jiminny.api.activities.upload` | `destructive` | Upload an audio or video file for a conversation. The plugin accepts files up to 25 MiB. Jiminny may analyze the recording and notify the host. |
| `callScoring.list` | `jiminny.api.callScoring.list` | `read` | Gets automated call scoring data. |
| `coaching.list` | `jiminny.api.coaching.list` | `read` | Gets coaching feedback bulk data. |
| `comments.list` | `jiminny.api.comments.list` | `read` | Gets comment data. |
| `listens.list` | `jiminny.api.listens.list` | `read` | Gets listened activities data. |
| `organizations.get` | `jiminny.api.organizations.get` | `read` | Return the current authenticated Organization |
| `questions.list` | `jiminny.api.questions.list` | `read` | Gets questions based on activityId. |
| `reports.download` | `jiminny.api.reports.download` | `read` | Download the requested report artifact as a file. The report can include private conversations available to its creator. |
| `reports.get` | `jiminny.api.reports.get` | `read` | Returns 404 for reports outside your organization, soft-deleted reports, or reports not shared with any team. Report results can include private conversations visible to the report creator. |
| `reports.getStatus` | `jiminny.api.reports.getStatus` | `read` | Return the generation status of a report's latest result (poll endpoint) |
| `reports.list` | `jiminny.api.reports.list` | `read` | Only reports shared with at least one TEAM are exposed — reports shared solely with individual team members, or not shared at all, are never returned. Each item includes the latest generation result. Report results can include private conversations visible to the report creator. |
| `scorecards.get` | `jiminny.api.scorecards.get` | `read` | Return the AI scorecards for one activity |
| `scorecards.list` | `jiminny.api.scorecards.list` | `read` | Filtered by the date the scoring was completed (`created_at`), not the call date. `fromDate` and `toDate` are both required. |
| `summaries.get` | `jiminny.api.summaries.get` | `read` | Gets summary data based on activityId. In the `text` format an ampersand surrounded by spaces is returned as the word "and", so that consumers which HTML-escape the text before displaying it do not show "&amp;". Ampersands inside abbreviations such as "R&D" are returned unchanged. |
| `transcripts.get` | `jiminny.api.transcripts.get` | `read` | Get transcription segments for a given activity. |
| `triggers.list` | `jiminny.api.triggers.list` | `read` | Gets topic triggers data based on team. Team is taken from authentication. |
| `triggers.listMatches` | `jiminny.api.triggers.listMatches` | `read` | Gets topic triggers data based on activity. |
| `users.list` | `jiminny.api.users.list` | `read` | Gets users data based on team. Responses are cached for up to one hour — very recent user or team changes may take up to an hour to appear. Team is taken from authentication. |
| `webhooks.create` | `jiminny.api.webhooks.create` | `destructive` | No webhook is sent about a private conversation, whatever the trigger. |
| `webhooks.delete` | `jiminny.api.webhooks.delete` | `destructive` | Delete a webhook |
| `webhooks.list` | `jiminny.api.webhooks.list` | `read` | List the webhooks registered for your team |
| `webhooks.sample` | `jiminny.api.webhooks.sample` | `read` | Built from your organization's most recent public conversation; a private one is never used. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jiminny

## License

Apache-2.0
