// Generated with endpoints/operation-types.ts from Read AI's API Reference article:
// one entry per operation in readai-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { readaiSchemaEntry } from './openapi-schema';
import { createReadaiOperation as op } from './operations';

export const readaiEndpointsNested = {
	meetings: {
		get: op('meetings.get'),
		getLive: op('meetings.getLive'),
		list: op('meetings.list'),
	},
} as const;

export const readaiEndpointSchemas = {
	'meetings.get': readaiSchemaEntry('meetings.get'),
	'meetings.getLive': readaiSchemaEntry('meetings.getLive'),
	'meetings.list': readaiSchemaEntry('meetings.list'),
} satisfies RequiredPluginEndpointSchemas<typeof readaiEndpointsNested>;

export const readaiEndpointMeta = {
	'meetings.get': {
		riskLevel: 'read',
		description:
			"Returns one meeting by its ULID: title, start and end (Unix milliseconds), scheduled times, participants, owner, platform and platform meeting id, folders, report URL, `live_enabled` and your `access_level`. `expand` adds the summary, chapter summaries, action items, key questions, topics, the transcript (speakers, timed turns and the whole text) and metrics (Read Score, sentiment, engagement); those are made after the meeting ends. For a live-enabled meeting still in progress, use meetings.getLive. An id you can't open answers 404. `metrics` came back on a 0-100 scale live (Read Score 88.8), while the article's example shows fractions (0.9); `action_items`, `key_questions` and `topics` came back as plain strings, while the webhook payload sends `{ text }` objects. Both shapes are accepted. `recording_download` (a pre-signed link to the recording file, with its own AWS security token) is not offered, and the plugin removes it from any answer that carries it.",
	},
	'meetings.getLive': {
		riskLevel: 'read',
		description:
			"Returns a meeting while it runs, with its live transcript and chapter summaries so far (`expand`: `transcript`, `chapter_summaries`; the other fields are refused here). Pass `start_time_ms_gt` or `start_time_ms_gte` to get only what was said after a moment, for polling. Live data exists only when the meeting is live-enabled: turn on Live Transcription in Read AI's account settings, or someone must have the live meeting dashboard open. Live (2026-12-08): an ended live-enabled meeting answers too, with its final transcript; a meeting that isn't live-enabled answers 404 (`Meeting <id> not a live meeting`).",
	},
	'meetings.list': {
		riskLevel: 'read',
		description:
			'Lists the meetings whose reports you can open in Read AI, newest first, 10 per page at most (`limit`, 10 by default). For the next page pass the `id` of the last meeting as `cursor`, until `has_more` is false. Filter by start time in Unix milliseconds with `start_time_ms_gt`, `_gte`, `_lt` and `_lte`. Each meeting has its title, start and end, participants (name, email, invited, attended), owner, platform, folders, report URL and `live_enabled`; a meeting still in progress has no `end_time_ms`. `expand` adds `summary`, `chapter_summaries`, `action_items`, `key_questions`, `topics`, `transcript` or `metrics` to every meeting on the page, which makes the call noticeably slower. Admins see every report in the workspace only with Global Report Access on. Live (2026-12-08): a new account lists the five sample reports Read AI adds, in no time order; with a `cursor`, or any `start_time_ms_*` filter other than `start_time_ms_gt: 0`, the same account answered an empty page, even for bounds around the start times of the reports. `recording_download` (a pre-signed link to the recording file, with its own AWS security token) is not offered, and the plugin removes it from any answer that carries it.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof readaiEndpointsNested>;
