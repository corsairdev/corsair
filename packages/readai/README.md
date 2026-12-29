# @corsair-dev/readai

Read AI meetings, summaries, transcripts and live transcripts, plus signed webhooks (3 operations).

## Install

```bash
pnpm add @corsair-dev/readai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `meetings.get` | `readai.api.meetings.get` | `read` | Returns one meeting by its ULID: title, start and end (Unix milliseconds), scheduled times, participants, owner, platform and platform meeting id, folders, report URL, `live_enabled` and your `access_level`. `expand` adds the summary, chapter summaries, action items, key questions, topics, the transcript (speakers, timed turns and the whole text) and metrics (Read Score, sentiment, engagement); those are made after the meeting ends. For a live-enabled meeting still in progress, use meetings.getLive. An id you can't open answers 404. `metrics` came back on a 0-100 scale live (Read Score 88.8), while the article's example shows fractions (0.9); `action_items`, `key_questions` and `topics` came back as plain strings, while the webhook payload sends `{ text }` objects. Both shapes are accepted. `recording_download` (a pre-signed link to the recording file, with its own AWS security token) is not offered, and the plugin removes it from any answer that carries it. |
| `meetings.getLive` | `readai.api.meetings.getLive` | `read` | Returns a meeting while it runs, with its live transcript and chapter summaries so far (`expand`: `transcript`, `chapter_summaries`; the other fields are refused here). Pass `start_time_ms_gt` or `start_time_ms_gte` to get only what was said after a moment, for polling. Live data exists only when the meeting is live-enabled: turn on Live Transcription in Read AI's account settings, or someone must have the live meeting dashboard open. Live (2026-12-08): an ended live-enabled meeting answers too, with its final transcript; a meeting that isn't live-enabled answers 404 (`Meeting <id> not a live meeting`). |
| `meetings.list` | `readai.api.meetings.list` | `read` | Lists the meetings whose reports you can open in Read AI, newest first, 10 per page at most (`limit`, 10 by default). For the next page pass the `id` of the last meeting as `cursor`, until `has_more` is false. Filter by start time in Unix milliseconds with `start_time_ms_gt`, `_gte`, `_lt` and `_lte`. Each meeting has its title, start and end, participants (name, email, invited, attended), owner, platform, folders, report URL and `live_enabled`; a meeting still in progress has no `end_time_ms`. `expand` adds `summary`, `chapter_summaries`, `action_items`, `key_questions`, `topics`, `transcript` or `metrics` to every meeting on the page, which makes the call noticeably slower. Admins see every report in the workspace only with Global Report Access on. Live (2026-12-08): a new account lists the five sample reports Read AI adds, in no time order; with a `cursor`, or any `start_time_ms_*` filter other than `start_time_ms_gt: 0`, the same account answered an empty page, even for bounds around the start times of the reports. `recording_download` (a pre-signed link to the recording file, with its own AWS security token) is not offered, and the plugin removes it from any answer that carries it. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/readai

## License

Apache-2.0
