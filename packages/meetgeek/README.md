# @corsair-dev/meetgeek

Read MeetGeek meetings, transcripts, highlights, and recording jobs.

## Install

```bash
pnpm add @corsair-dev/meetgeek
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `meetings.delete` | `meetgeek.api.meetings.delete` | `destructive` | Deletes a meeting given a meeting id |
| `meetings.downloadRecording` | `meetgeek.api.meetings.downloadRecording` | `read` | Download meeting media as a file. The plugin fetches the temporary URL internally. The file must fit within 25 MiB. |
| `meetings.get` | `meetgeek.api.meetings.get` | `read` | Get meeting details given a meeting id |
| `meetings.getHighlights` | `meetgeek.api.meetings.getHighlights` | `read` | Get all highlights by meeting id |
| `meetings.getInsights` | `meetgeek.api.meetings.getInsights` | `read` | Get all insights by meeting id |
| `meetings.getSummary` | `meetgeek.api.meetings.getSummary` | `read` | Get summary given the meeting id |
| `meetings.getTranscript` | `meetgeek.api.meetings.getTranscript` | `read` | Get all transcript sentences by meeting id |
| `meetings.list` | `meetgeek.api.meetings.list` | `read` | Retrieves paginated past meetings of a user |
| `recordings.submit` | `meetgeek.api.recordings.submit` | `destructive` | Submit a publicly downloadable recording for analysis. MeetGeek acknowledges submission and sends the result later via a webhook. |
| `teams.list` | `meetgeek.api.teams.list` | `read` | Get teams of user |
| `teams.listMeetings` | `meetgeek.api.teams.listMeetings` | `read` | Retrieves paginated past meetings of a user |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/meetgeek

## License

Apache-2.0
