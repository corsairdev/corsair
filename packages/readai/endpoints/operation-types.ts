// Generated from Read AI's API Reference article (https://support.read.ai/hc/en-us/articles/49381161088659-API-Reference,
// fetched 2026-12-08); readai-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The generator is kept outside this repository:
// to change an operation, edit its entry in readai-manifest.json (the runtime
// contract) and its types here to match; schema.test.ts checks both list the
// same operations, not their fields.

export type ReadaiJsonValue =
	| null
	| boolean
	| number
	| string
	| ReadaiJsonValue[]
	| { [key: string]: ReadaiJsonValue | undefined };

export const READAI_OPERATION_IDS = [
	'meetings.get',
	'meetings.getLive',
	'meetings.list',
] as const;

export type ReadaiOperationId = (typeof READAI_OPERATION_IDS)[number];

export type ReadaiChapterSummary = {
	title?: string | null;
	description?: string | null;
	topics?: Array<
		| string
		| {
				text?: string | null;
		  }
	> | null;
};

export type ReadaiMeeting = {
	/** The meeting's ULID. */
	id?: string | null;
	/** Start, in Unix milliseconds. */
	start_time_ms?: number | null;
	/** End, in Unix milliseconds; missing or null while the meeting is in progress. */
	end_time_ms?: number | null;
	scheduled_start_time_ms?: number | null;
	scheduled_end_time_ms?: number | null;
	participants?: Array<ReadaiParticipant> | null;
	owner?: ReadaiPerson | null;
	title?: string | null;
	/** The meeting report in the Read AI web app. */
	report_url?: string | null;
	/** Where it was recorded, such as `zoom`, `meet` or `teams`. */
	platform?: string | null;
	/** The meeting's id on that platform. */
	platform_id?: string | null;
	/** Names of the folders the meeting is in. */
	folders?: Array<string> | null;
	/** Live data (transcript, chapter summaries) is captured while the meeting runs. */
	live_enabled?: boolean | null;
	/** Your access to the report, such as `viewer_full` (seen live on single meetings; not in the article). */
	access_level?: string | null;
	/** Expandable: the meeting summary. */
	summary?: string | null;
	/** Expandable. */
	chapter_summaries?: Array<ReadaiChapterSummary> | null;
	/** Expandable. */
	action_items?: Array<
		| string
		| {
				text?: string | null;
		  }
	> | null;
	/** Expandable. */
	key_questions?: Array<
		| string
		| {
				text?: string | null;
		  }
	> | null;
	/** Expandable. */
	topics?: Array<
		| string
		| {
				text?: string | null;
		  }
	> | null;
	transcript?: ReadaiTranscript | null;
	metrics?: ReadaiMetrics | null;
};

export type ReadaiMeetingList = {
	/** Typically `list`. */
	object?: string | null;
	/** The request path. */
	url?: string | null;
	/** More pages exist. */
	has_more?: boolean | null;
	data?: Array<ReadaiMeeting> | null;
};

/** Read Score, sentiment and engagement. The article's example shows fractions (0.9); live answers are on a 0-100 scale (88.77). */
export type ReadaiMetrics = {
	read_score?: number | null;
	sentiment?: number | null;
	engagement?: number | null;
};

export type ReadaiParticipant = {
	name?: string | null;
	/** Left out or null when Read AI has no email for the participant. */
	email?: string | null;
	/** On the calendar invite. */
	invited?: boolean | null;
	/** Joined the meeting. */
	attended?: boolean | null;
};

export type ReadaiPerson = {
	name?: string | null;
	/** Left out or null when Read AI has no email for the person. */
	email?: string | null;
};

export type ReadaiTranscript = {
	speakers?: Array<{
		name?: string | null;
	}> | null;
	turns?: Array<ReadaiTranscriptTurn> | null;
	/** The whole transcript as `[Speaker]: words` lines. */
	text?: string | null;
};

export type ReadaiTranscriptTurn = {
	speaker?: {
		name?: string | null;
	} | null;
	text?: string | null;
	start_time_ms?: number | null;
	end_time_ms?: number | null;
};

export type ReadaiOperationInputs = {
	'meetings.get': {
		/** The meeting's ULID. */
		id: string;
		/** Fields to add to the answer (`expand[]`), any of `summary`, `chapter_summaries`, `action_items`, `key_questions`, `topics`, `transcript`, `metrics`. */
		expand?: Array<
			| 'summary'
			| 'chapter_summaries'
			| 'action_items'
			| 'key_questions'
			| 'topics'
			| 'transcript'
			| 'metrics'
		>;
	};
	'meetings.getLive': {
		/** The meeting's ULID. */
		id: string;
		/** Return live data where start_time_ms is greater than this value. */
		start_time_ms_gt?: number;
		/** Return live data where start_time_ms is greater than or equal to this value. */
		start_time_ms_gte?: number;
		/** Fields to add to the answer (`expand[]`), any of `transcript`, `chapter_summaries`. Only these two are available for live meetings. */
		expand?: Array<'transcript' | 'chapter_summaries'>;
	};
	'meetings.list': {
		/** Number of results to return. Default 10, max 10. */
		limit?: number;
		/** Return meetings where start_time_ms is greater than this value. */
		start_time_ms_gt?: number;
		/** Return meetings where start_time_ms is greater than or equal to this value. */
		start_time_ms_gte?: number;
		/** Return meetings where start_time_ms is less than this value. */
		start_time_ms_lt?: number;
		/** Return meetings where start_time_ms is less than or equal to this value. */
		start_time_ms_lte?: number;
		/** Cursor for pagination; use the ID of the last object from the previous page. */
		cursor?: string;
		/** Fields to add to the answer (`expand[]`), any of `summary`, `chapter_summaries`, `action_items`, `key_questions`, `topics`, `transcript`, `metrics`. Expanding several fields, or expanding on a list, makes the answer noticeably slower. */
		expand?: Array<
			| 'summary'
			| 'chapter_summaries'
			| 'action_items'
			| 'key_questions'
			| 'topics'
			| 'transcript'
			| 'metrics'
		>;
	};
};

export type ReadaiOperationOutputs = {
	'meetings.get': ReadaiMeeting;
	'meetings.getLive': ReadaiMeeting;
	'meetings.list': ReadaiMeetingList;
};
