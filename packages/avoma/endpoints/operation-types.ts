// Generated from Avoma's OpenAPI spec (https://dev.avoma.com/openapi.yml,
// fetched 2026-12-08); avoma-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type AvomaJsonValue =
	| null
	| boolean
	| number
	| string
	| AvomaJsonValue[]
	| { [key: string]: AvomaJsonValue | undefined };

export const AVOMA_OPERATION_IDS = [
	'calls.create',
	'calls.get',
	'calls.list',
	'calls.update',
	'customCategories.get',
	'customCategories.list',
	'engagement.get',
	'engagement.getSummary',
	'engagement.getUserSummary',
	'engagement.list',
	'meetingOutcomes.create',
	'meetingOutcomes.delete',
	'meetingOutcomes.get',
	'meetingOutcomes.list',
	'meetingOutcomes.update',
	'meetingSegments.list',
	'meetingSentiments.list',
	'meetingTypes.create',
	'meetingTypes.delete',
	'meetingTypes.get',
	'meetingTypes.list',
	'meetingTypes.update',
	'meetings.drop',
	'meetings.get',
	'meetings.getInsights',
	'meetings.list',
	'notes.list',
	'recordings.get',
	'recordings.list',
	'revenueIntel.getTimeline',
	'revenueIntel.listTimelineDetails',
	'scorecardEvaluations.list',
	'scorecards.get',
	'scorecards.list',
	'smartCategories.create',
	'smartCategories.get',
	'smartCategories.list',
	'smartCategories.update',
	'snippets.list',
	'templates.create',
	'templates.get',
	'templates.list',
	'templates.update',
	'transcriptions.get',
	'transcriptions.list',
	'users.get',
	'users.list',
	'webhooks.clearSigningSecret',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.getSigningSecret',
	'webhooks.list',
	'webhooks.rotateSigningSecret',
	'webhooks.setSigningSecret',
] as const;

export type AvomaOperationId = (typeof AVOMA_OPERATION_IDS)[number];

/** A transcript with speakers, in any provider's terms: who spoke, what they said and when. Phrases must be sorted by start and may not end more than 60 seconds after the meeting ends (24 hours when the call has no end_at). The text of all phrases together may have at most 2,000,000 characters. */
export type AvomaExternalExternalTranscriptInput = {
	/** Language code of the transcript. Must be one of the language codes Avoma transcription supports (for example en, es, fr, de, pt, ja); other values return 400. Regional English codes (en-US, en-GB, ...) are stored as en. */
	language?: string;
	speakers: Array<AvomaExternalExternalTranscriptSpeakerInput>;
	phrases: Array<AvomaExternalExternalTranscriptPhraseInput>;
};

/** One continuous stretch of speech by one speaker. */
export type AvomaExternalExternalTranscriptPhraseInput = {
	/** The id of a speaker in speakers. */
	speaker_id: string;
	/** Seconds from the start of the recording when the phrase starts. */
	start: number;
	/** Seconds from the start of the recording when the phrase ends. Not before start. */
	end: number;
	/** What was said. */
	text: string;
};

/** A person who speaks in the transcript. Give an email, a name, or both. */
export type AvomaExternalExternalTranscriptSpeakerInput = {
	/** Your own label for the speaker, unique within speakers. Phrases refer to it. */
	id: string;
	/** The speaker's email. Links the speaker to a person and adds them as a meeting participant. */
	email?: string | null;
	/** The speaker's display name. */
	name?: string | null;
};

export type AvomaExternalCallResponse = {
	/** Unique id of the call from the dialer system like hubspot, twilio, zoom, etc. */
	external_id?: string | null;
	/** Email of the user who made or received the call. This should be an Avoma user's email. License for this user will be used to process the call. */
	user_email?: string | null;
	organization?: {
		id?: number | null;
		created?: string | null;
		modified?: string | null;
		uuid?: string | null;
		name?: string | null;
		domain?: string | null;
		timezone?: string | null;
		is_marked_for_deletion?: boolean | null;
	} | null;
	state?: string | null;
	/** Phone number from which call was made. */
	frm?: string | null;
	/** Name of the caller who made the call. */
	frm_name?: string | null;
	/** Phone number to which call was made. */
	to?: string | null;
	/** Name of the person to whom call was made. */
	to_name?: string | null;
	/** Start time of the call. */
	start_at?: string | null;
	/** End time of the call. */
	end_at?: string | null;
	/** URL of the recording of the call. This will be used to download the recording by avoma for processing, so should be a public URL. */
	recording_url?: string | null;
	/** Direction of the call, e.g. Inbound, Outbound */
	direction?: string | null;
	/** Whether the call was answered, e.g true, false */
	answered?: boolean | null;
	/** Additional details of the call. This should be a JSON object. */
	additional_details?: string | null;
	meeting?: {
		id?: number | null;
		created?: string | null;
		modified?: string | null;
		uuid?: string | null;
		subject?: string | null;
		organizer_email?: string | null;
		external_id?: string | null;
		state?: string | null;
		start_at?: string | null;
		end_at?: string | null;
		location?: string | null;
		meeting_url?: string | null;
		is_call?: boolean | null;
		is_internal?: boolean | null;
		is_dummy?: boolean | null;
		is_impromptu?: boolean | null;
		is_private?: boolean | null;
		is_disclaimer_added?: boolean | null;
		is_original?: boolean | null;
		is_split_processed?: boolean | null;
		original_model_counts?: Record<string, AvomaJsonValue> | null;
		original_org_count?: number | null;
		org_not_found?: boolean | null;
		organization?: number | null;
		recurring_master?: number | null;
		original_meeting?: number | null;
	} | null;
	/** Indicates if the call is a voicemail. */
	is_voicemail?: boolean | null;
	/** Lowercase string indicating the source of the call, e.g. zoom, zoomphone, twilio, phoneburner, ringcentral, aircall, etc. */
	source?: string | null;
	/** Subject of the meeting associated with the call. */
	subject?: string | null;
	/** UUID of the meeting purpose/type associated with the call. */
	meeting_purpose_uuid?: string | null;
	/** UUID of the meeting outcome associated with the call. */
	meeting_outcome_uuid?: string | null;
	/** List of participants in the call. First entry should be of the prospect or lead with whom the call happened. This will be used in formulating the subject of the call in Avoma. */
	participants?: Array<{
		email?: string | null;
		name?: string | null;
		/** CRM association object */
		crm_association?: Array<{
			/** Unique identifier for the CRM object */
			crm_obj_id?: string | null;
			/** Type of CRM object */
			crm_obj_type?: string | null;
		}> | null;
	}> | null;
	/** CRM association object */
	crm_association?: Array<{
		/** Unique identifier for the CRM object */
		crm_obj_id?: string | null;
		/** Type of CRM object */
		crm_obj_type?: string | null;
	}> | null;
	/** Optional transcript of the call with speakers. When given, Avoma stores it instead of transcribing the recording, then generates notes from it. The user in user_email must have the recording feature and recording minutes left; otherwise the request fails with 403. Not supported when source is… */
	transcript?: AvomaExternalExternalTranscript | null;
	required?: AvomaJsonValue | null;
};

/** Reason why recording was disabled (if applicable). Possible values: ### **General states:** - `"None"`: No disable reason (recording enabled) - `"User Enabled"`: User enabled recording - `"User Disabled"`: User disabled recording - `"Automation Enabled"`: Automation enabled recording -… */
export type AvomaExternalDisableReason = string | null;

/** Detailed disable reason payload. - `reason`: Human-readable disable reason. - `detail`: Additional explanation to reduce confusion and help users take action where possible. - `null`: No disable reason details available. */
export type AvomaExternalDisabledReasonDetail = {
	/** User-friendly disable reason. */
	reason?: string | null;
	/** Detailed explanation for why recording was disabled and any actionable context if available. */
	detail?: string | null;
} | null;

/** User engagement metrics */
export type AvomaExternalEngagementListItem = {
	/** Email address of the user */
	user_email?: string | null;
	conversations_listened?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	snippets_listened?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_shared?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_commented?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	total_comments?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_listened_duration?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_listened_percent?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
};

export type AvomaExternalEngagementListResponse =
	AvomaExternalPaginationData & {
		/** Array of engagement metrics */
		results?: Array<
			AvomaExternalEngagementListItem | AvomaExternalEngagementUserItem
		> | null;
	};

/** Base engagement metric with value */
export type AvomaExternalEngagementMetricBase = {
	/** Metric value */
	value?: number | null;
};

/** Summary statistics for engagement metrics */
export type AvomaExternalEngagementSummaryResponse = {
	conversations_listened?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	snippets_listened?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_shared?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_commented?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	total_comments?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	avg_playback_speed?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_listened_duration?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_listened_percent?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
};

/** Participant engagement metrics for a specific user */
export type AvomaExternalEngagementUserItem = {
	/** Email address of the participant */
	participant_email?: string | null;
	conversations_listened?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	snippets_listened?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_shared?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_commented?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	total_comments?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	avg_playback_speed?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_listened_duration?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
	conversations_listened_percent?:
		| (number | (AvomaExternalEngagementMetricBase & AvomaJsonValue))
		| null;
};

/** Meeting snippet object */
export type AvomaExternalExternalSnippet = {
	/** UUID of the meeting this snippet belongs to. */
	meeting_uuid?: string | null;
	/** Title of the snippet. */
	title?: string | null;
	/** Description/content of the snippet. */
	description?: string | null;
	/** Start time of the snippet in seconds from the beginning of the recording. */
	start_time?: number | null;
	/** End time of the snippet in seconds from the beginning of the recording. */
	end_time?: number | null;
	/** Duration of the snippet in seconds. */
	duration?: number | null;
	/** Source of the snippet: - `ai_generated`: Snippet was automatically generated by AI. - `user_created`: Snippet was manually created by a user. */
	source?: string | null;
	/** Object containing speakers associated with this snippet, keyed by speaker number. */
	speakers?: {
		[key: string]: {
			/** Email of the speaker. */
			email?: string | null;
			/** Name of the speaker. */
			name?: string | null;
			/** Speaker number identifier. */
			speaker_number?: number | null;
			/** Whether the speaker is a representative. */
			is_rep?: boolean | null;
		};
	} | null;
	/** All participants in the meeting. */
	all_participants?: Array<{
		/** Name of the participant. */
		name?: string | null;
		/** Email of the participant. */
		email?: string | null;
	}> | null;
	/** Creation date-time(UTC) of the snippet. */
	created?: string | null;
	/** Last modification date-time(UTC) of the snippet. */
	modified?: string | null;
};

/** A transcript with speakers, in any provider's terms: who spoke, what they said and when. Phrases must be sorted by start and may not end more than 60 seconds after the meeting ends (24 hours when the call has no end_at). The text of all phrases together may have at most 2,000,000 characters. */
export type AvomaExternalExternalTranscript = {
	/** Language code of the transcript. Must be one of the language codes Avoma transcription supports (for example en, es, fr, de, pt, ja); other values return 400. Regional English codes (en-US, en-GB, ...) are stored as en. */
	language?: string | null;
	speakers?: Array<AvomaExternalExternalTranscriptSpeaker> | null;
	phrases?: Array<AvomaExternalExternalTranscriptPhrase> | null;
};

/** One continuous stretch of speech by one speaker. */
export type AvomaExternalExternalTranscriptPhrase = {
	/** The id of a speaker in speakers. */
	speaker_id?: string | null;
	/** Seconds from the start of the recording when the phrase starts. */
	start?: number | null;
	/** Seconds from the start of the recording when the phrase ends. Not before start. */
	end?: number | null;
	/** What was said. */
	text?: string | null;
};

/** A person who speaks in the transcript. Give an email, a name, or both. */
export type AvomaExternalExternalTranscriptSpeaker = {
	/** Your own label for the speaker, unique within speakers. Phrases refer to it. */
	id?: string | null;
	/** The speaker's email. Links the speaker to a person and adds them as a meeting participant. */
	email?: string | null;
	/** The speaker's display name. */
	name?: string | null;
};

/** Meeting Outcome Object */
export type AvomaExternalMeetingOutcomeResponse = {
	/** Unique ID of the meeting outcome. */
	uuid?: string | null;
	/** Label/name of the meeting outcome. */
	label?: string | null;
	/** Description of the meeting outcome. */
	description?: string | null;
};

/** Meeting Type Object */
export type AvomaExternalMeetingTypeResponse = {
	/** Unique ID of the meeting type. */
	uuid?: string | null;
	/** Label/name of the meeting type. */
	label?: string | null;
	/** Description of the meeting type. */
	description?: string | null;
};

export type AvomaExternalPaginationData = {
	/** Total number of records in result. */
	count?: number | null;
	/** URL to the next page if available. */
	next?: string | null;
	/** URL to the previous page if available. */
	previous?: string | null;
};

type AvomaMeetingSelection =
	| { meeting_uuid: string; from_date?: never; to_date?: never }
	| { meeting_uuid?: string; from_date: string; to_date: string };

export type AvomaOperationInputs = {
	'calls.create': {
		/** Additional details of the call. This should be a JSON object. */
		additional_details?: string | null;
		/** Whether the call was answered, e.g true, false */
		answered?: boolean | null;
		/** CRM association object */
		crm_association?: Array<{
			/** Unique identifier for the CRM object */
			crm_obj_id?: string;
			/** Type of CRM object */
			crm_obj_type?: string;
		}>;
		/** Direction of the call, e.g. Inbound, Outbound */
		direction: string | null;
		/** End time of the call. */
		end_at?: string | null;
		/** Unique id of the call from the dialer system like hubspot, twilio, zoom, etc. */
		external_id: string;
		/** Phone number from which call was made. */
		frm: string | null;
		/** Name of the caller who made the call. */
		frm_name?: string | null;
		/** Indicates if the call is a voicemail. */
		is_voicemail?: boolean;
		/** List of participants in the call. First entry should be of the prospect or lead with whom the call happened. This will be used in formulating the subject of the call in Avoma. */
		participants: Array<{
			/** CRM association object */
			crm_association?: Array<{
				/** Unique identifier for the CRM object */
				crm_obj_id?: string;
				/** Type of CRM object */
				crm_obj_type?: string;
			}>;
			email: string;
			name?: string;
		}>;
		/** URL of the recording of the call. This will be used to download the recording by avoma for processing, so should be a public URL. */
		recording_url: string | null;
		/** Lowercase string indicating the source of the call, e.g. zoom, zoomphone, twilio, phoneburner, ringcentral, aircall, etc. */
		source: string | null;
		/** Start time of the call. */
		start_at: string | null;
		/** Phone number to which call was made. */
		to: string | null;
		/** Name of the person to whom call was made. */
		to_name?: string | null;
		/** Optional transcript of the call with speakers. When given, Avoma stores it instead of transcribing the recording, then generates notes from it. The user in user_email must have the recording feature and recording minutes left; otherwise the request fails with 403. Not supported when source is… */
		transcript?: AvomaExternalExternalTranscriptInput;
		/** Email of the user who made or received the call. This should be an Avoma user's email. License for this user will be used to process the call. */
		user_email: string;
	};
	'calls.get': {
		external_id: string;
	};
	'calls.list': {
		/** To retrieve calls started at or started after given date-time(UTC). */
		from_date: string;
		/** To retrieve calls started at or started before given date-time(UTC). */
		to_date: string;
		/** - `inbound`: Get only inbound calls. - `outbound`: Get only outbound calls. */
		direction?: string;
		/** Page number from the next link. */
		page?: number;
	};
	'calls.update': {
		/** External ID of the call to update */
		external_id: string;
		/** Additional call metadata in JSON format */
		additional_details?: string;
		/** Whether the call is a voicemail */
		is_voicemail?: boolean;
		/** Whether the call was answered */
		answered?: boolean;
		/** Name of the caller (from participant) */
		frm_name?: string;
		/** Name of the callee (to participant) */
		to_name?: string;
		/** Meeting subject/topic */
		subject?: string;
		/** Unique ID of the meeting purpose/type */
		meeting_purpose_uuid?: string;
		/** Unique ID of the meeting outcome */
		meeting_outcome_uuid?: string;
		/** CRM association object */
		crm_association?: Array<{
			/** Unique identifier for the CRM object */
			crm_obj_id?: string;
			/** Type of CRM object */
			crm_obj_type?: string;
		}>;
	};
	'customCategories.get': {
		/** Unique ID of the custom category. */
		uuid: string;
	};
	'customCategories.list': {
		/** To specify the ordering of the custom category list. Default is descending order. */
		o?:
			| 'start_at'
			| '-start_at'
			| 'modified'
			| '-modified'
			| 'name'
			| '-name'
			| 'background_color'
			| '-background_color';
		/** Page number from the next link. */
		page?: number;
	};
	'engagement.get': {
		/** UUID of the user to get engagement metrics for */
		user_uuid: string;
		/** To retrieve engagement data for meetings started at or started after given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-01T00:00:00Z". */
		from_date: string;
		/** To retrieve engagement data for meetings started at or started before given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-31T23:59:59Z". */
		to_date: string;
		/** Page number for pagination */
		page?: number;
		/** Number of items per page (max 100) */
		page_size?: number;
		/** Field to order results by. Prefix with `-` for descending order. Example: `o=-conversations_listened` for descending order by conversations listened. */
		o?:
			| 'participant_email'
			| '-participant_email'
			| 'conversations_listened'
			| '-conversations_listened'
			| 'snippets_listened'
			| '-snippets_listened'
			| 'conversations_shared'
			| '-conversations_shared'
			| 'conversations_commented'
			| '-conversations_commented'
			| 'total_comments'
			| '-total_comments'
			| 'avg_playback_speed'
			| '-avg_playback_speed'
			| 'conversations_listened_duration'
			| '-conversations_listened_duration'
			| 'conversations_listened_percent'
			| '-conversations_listened_percent';
		/** Filter by participant email(s). Can be passed multiple times. */
		participant_email?: Array<string>;
		/** Filter by call type: - `true`: Only voice calls - `false`: Only video meetings */
		is_call?: boolean;
		/** Filter by meeting type: - `true`: Only internal meetings (no external attendees) - `false`: Only external meetings (has external attendees) */
		is_internal?: boolean;
		/** Filter by meeting outcome UUID(s). Can be passed multiple times. */
		meeting_outcome_uuid?: Array<string>;
		/** Filter by meeting type UUID(s). Can be passed multiple times. */
		meeting_type_uuid?: Array<string>;
		/** Filter meetings with recording duration greater than or equal to specified seconds */
		recording_duration__gte?: number;
		/** Filter meetings with recording duration less than or equal to specified seconds */
		recording_duration__lte?: number;
		/** If true, only include shared meetings */
		shared_meetings_only?: boolean;
		/** Filter by impromptu meetings (unscheduled/ad-hoc) */
		is_impromptu?: boolean;
	};
	'engagement.getSummary': {
		/** To retrieve engagement summary for meetings started at or started after given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-01T00:00:00Z". */
		from_date: string;
		/** To retrieve engagement summary for meetings started at or started before given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-31T23:59:59Z". */
		to_date: string;
		/** Filter by specific user email(s). Can be passed multiple times. */
		user_email?: Array<string>;
		/** Filter by call type (true=voice calls, false=video meetings) */
		is_call?: boolean;
		/** Filter by meeting type (true=internal only, false=external only) */
		is_internal?: boolean;
		/** Filter by meeting outcome UUID(s) */
		meeting_outcome_uuid?: Array<string>;
		/** Filter by meeting type UUID(s) */
		meeting_type_uuid?: Array<string>;
		/** Filter meetings with recording duration >= specified seconds */
		recording_duration__gte?: number;
		/** Filter meetings with recording duration <= specified seconds */
		recording_duration__lte?: number;
		/** If true, only include shared meetings */
		shared_meetings_only?: boolean;
		/** Filter by impromptu meetings (unscheduled/ad-hoc) */
		is_impromptu?: boolean;
	};
	'engagement.getUserSummary': {
		/** UUID of the user to get participant summary for */
		user_uuid: string;
		/** To retrieve engagement summary for meetings started at or started after given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-01T00:00:00Z". */
		from_date: string;
		/** To retrieve engagement summary for meetings started at or started before given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-31T23:59:59Z". */
		to_date: string;
		/** Filter by participant email(s). Can be passed multiple times. */
		participant_email?: Array<string>;
		/** Filter by call type (true=voice calls, false=video meetings) */
		is_call?: boolean;
		/** Filter by meeting type (true=internal only, false=external only) */
		is_internal?: boolean;
		/** Filter by meeting outcome UUID(s) */
		meeting_outcome_uuid?: Array<string>;
		/** Filter by meeting type UUID(s) */
		meeting_type_uuid?: Array<string>;
		/** Filter meetings with recording duration >= specified seconds */
		recording_duration__gte?: number;
		/** Filter meetings with recording duration <= specified seconds */
		recording_duration__lte?: number;
		/** If true, only include shared meetings */
		shared_meetings_only?: boolean;
		/** Filter by impromptu meetings (unscheduled/ad-hoc) */
		is_impromptu?: boolean;
	};
	'engagement.list': {
		/** To retrieve engagement data for meetings started at or started after given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-01T00:00:00Z". */
		from_date: string;
		/** To retrieve engagement data for meetings started at or started before given date-time(UTC). Format: ISO 8601 datetime string e.g. "2024-01-31T23:59:59Z". */
		to_date: string;
		/** Page number for pagination */
		page?: number;
		/** Number of items per page (max 100) */
		page_size?: number;
		/** Field to order results by. Prefix with `-` for descending order. Example: `o=-conversations_listened` for descending order by conversations listened. */
		o?:
			| 'user_email'
			| '-user_email'
			| 'conversations_listened'
			| '-conversations_listened'
			| 'snippets_listened'
			| '-snippets_listened'
			| 'conversations_shared'
			| '-conversations_shared'
			| 'conversations_commented'
			| '-conversations_commented'
			| 'total_comments'
			| '-total_comments'
			| 'conversations_listened_duration'
			| '-conversations_listened_duration'
			| 'conversations_listened_percent'
			| '-conversations_listened_percent';
		/** Filter by specific user email(s). Can be passed multiple times. */
		user_email?: Array<string>;
		/** Filter by call type: - `true`: Only voice calls - `false`: Only video meetings */
		is_call?: boolean;
		/** Filter by meeting type: - `true`: Only internal meetings (no external attendees) - `false`: Only external meetings (has external attendees) */
		is_internal?: boolean;
		/** Filter by meeting outcome UUID(s). Can be passed multiple times. */
		meeting_outcome_uuid?: Array<string>;
		/** Filter by meeting type UUID(s). Can be passed multiple times. */
		meeting_type_uuid?: Array<string>;
		/** Filter meetings with recording duration greater than or equal to specified seconds */
		recording_duration__gte?: number;
		/** Filter meetings with recording duration less than or equal to specified seconds */
		recording_duration__lte?: number;
		/** If true, only include shared meetings */
		shared_meetings_only?: boolean;
		/** Filter by impromptu meetings (unscheduled/ad-hoc) */
		is_impromptu?: boolean;
	};
	'meetingOutcomes.create': {
		/** Label/name of the meeting outcome. */
		label: string;
		/** Description of the meeting outcome. */
		description: string;
	};
	'meetingOutcomes.delete': {
		/** Unique ID of the meeting outcome. */
		uuid: string;
	};
	'meetingOutcomes.get': {
		/** Unique ID of the meeting outcome. */
		uuid: string;
	};
	'meetingOutcomes.list': Record<string, never>;
	'meetingOutcomes.update': {
		/** Unique ID of the meeting outcome. */
		uuid: string;
		/** Label/name of the meeting outcome. */
		label?: string;
		/** Description of the meeting outcome. */
		description?: string;
	};
	'meetingSegments.list': {
		/** Unique ID of the meeting. */
		uuid: string;
	};
	'meetingSentiments.list': {
		/** Unique ID of the meeting for which sentiments will be fetched. */
		meeting_uuid: string;
	};
	'meetingTypes.create': {
		/** Label/name of the meeting type. */
		label: string;
		/** Description of the meeting type. */
		description: string;
	};
	'meetingTypes.delete': {
		/** Unique ID of the meeting type. */
		uuid: string;
	};
	'meetingTypes.get': {
		/** Unique ID of the meeting type. */
		uuid: string;
	};
	'meetingTypes.list': Record<string, never>;
	'meetingTypes.update': {
		/** Unique ID of the meeting type. */
		uuid: string;
		/** Label/name of the meeting type. */
		label?: string;
		/** Description of the meeting type. */
		description?: string;
	};
	'meetings.drop': {
		/** Unique ID of the meeting */
		uuid: string;
	};
	'meetings.get': {
		/** Unique ID of the meeting. */
		uuid: string;
		/** Whether to include CRM associations in the response. */
		include_crm_associations?: boolean;
	};
	'meetings.getInsights': {
		/** Unique ID of the meeting */
		meeting_uuid: string;
	};
	'meetings.list': {
		/** Number of records returned per response. */
		page_size?: number;
		/** To retrieve meetings with recording duration(in seconds) greater than or equal to given value. Sending this filter will by default exclude meetings without recordings. */
		recording_duration__gte?: number;
		/** To retrieve meetings started at or started after given date-time(UTC). */
		from_date: string;
		/** To retrieve meetings started at or started before given date-time(UTC). */
		to_date: string;
		/** - `true`: Get only voice call meetings. - `false`: Get only video call meetings. */
		is_call?: boolean;
		/** - `true`: Get meetings where no attendee is from outside the organization. - `false`: Get meetings where there are attendees from outside the organization. */
		is_internal?: boolean;
		/** Comma-separated list of attendee emails to filter meetings by. <br>Meetings with ***any*** of the attendees will be returned. */
		attendee_emails?: string;
		/** Comma-separated list of CRM account external IDs to filter by. */
		crm_account_ids?: string;
		/** Comma-separated list of CRM opportunity external IDs to filter by. */
		crm_opportunity_ids?: string;
		/** Comma-separated list of CRM contact external IDs to filter by. */
		crm_contact_ids?: string;
		/** Comma-separated list of CRM lead external IDs to filter by. */
		crm_lead_ids?: string;
		/** Whether to include CRM associations in the response. */
		include_crm_associations?: boolean;
		/** To specify the ordering of the meetings list. Default is descending order. Ordering by modified is deprecated */
		o?: 'start_at' | '-start_at';
		/** Page number from the next link. */
		page?: number;
	};
	'notes.list': {
		/** Number of records returned per response. */
		page_size?: number;
		/** To retrieve notes for meetings started at or started after given date-time(UTC). */
		from_date: string;
		/** To retrieve notes for meetings started at or started before given date-time(UTC). */
		to_date: string;
		/** To specify the ordering of the notes list. Default is descending order. */
		o?: 'start_at' | '-start_at' | 'modified' | '-modified';
		/** To specify format of notes. Default is json. */
		output_format?: 'json' | 'html' | 'markdown';
		/** Unique ID of the meeting for which notes will be fetched. */
		meeting_uuid?: string;
		/** Unique ID of the custom category. Only part of notes belonging to this custom category will be fetched. */
		custom_category?: string;
		/** Page number from the next link. */
		page?: number;
	};
	'recordings.get': {
		/** Unique ID of the recording. */
		uuid: string;
	};
	'recordings.list': {
		/** Unique ID of the meeting. */
		meeting_uuid: string;
	};
	'revenueIntel.getTimeline': {
		/** Type of CRM entity to query */
		object_type: 'opportunity' | 'account' | 'contact' | 'lead';
		/** External ID of the specific CRM entity to filter by (e.g., Salesforce Opportunity ID) */
		crm_entity_id?: string;
		/** Start date for timeline data (ISO 8601 format, e.g., 2024-01-01T00:00:00Z) */
		start_at: string;
		/** End date for timeline data (defaults to current time if not provided) */
		end_at?: string;
		/** Time interval for data aggregation */
		date_interval?: 'day' | 'week' | 'month';
	};
	'revenueIntel.listTimelineDetails': {
		/** Type of CRM entity to query */
		object_type: 'opportunity' | 'account' | 'contact' | 'lead';
		/** External ID of the specific CRM entity to filter by */
		crm_entity_id?: string;
		/** Start date for timeline data */
		start_at: string;
		/** End date for timeline data (defaults to current time) */
		end_at?: string;
		/** Type of engagement to retrieve */
		type: 'meeting' | 'call' | 'email';
		/** Filter by specific participant email address */
		email?: string;
		/** Filter by engagement host (rep or customer initiated) */
		host?: 'rep' | 'customer';
		/** Page number for pagination */
		page?: number;
		/** Number of records per page */
		page_size?: number;
	};
	'scorecardEvaluations.list': {
		/** Number of results to return per page. */
		page_size?: number;
		/** Start date for filtering scorecard evaluations (UTC) */
		from_date?: string;
		/** End date for filtering scorecard evaluations (UTC) */
		to_date?: string;
		/** Array of scorecard template UUIDs to filter evaluations */
		scorecard_uuids?: Array<string>;
		/** UUID of the meeting for which to fetch scorecard evaluations. */
		meeting_uuid?: string;
		/** Array of user emails for who the scorecard evaluations are for. */
		user_emails?: Array<string>;
		/** Page number from the next link. */
		page?: number;
	};
	'scorecards.get': {
		/** UUID of the scorecard template */
		uuid: string;
	};
	'scorecards.list': Record<string, never>;
	'smartCategories.create': {
		/** Keywords of the smart category */
		keywords: Array<string>;
		/** Name of the smart category */
		name: string;
		/** Prompts of the smart category */
		prompts: Array<string>;
		/** Settings of the smart category */
		settings: {
			/** Bookmark and transcript snippet */
			aug_notes_enabled?: boolean;
			/** Keyword notes enabled */
			keyword_notes_enabled?: boolean;
			/** Prompt extract length */
			prompt_extract_length?: 'short' | 'medium' | 'long';
			/** Prompt extract strategy */
			prompt_extract_strategy?: 'after' | 'before' | 'contains';
		};
	};
	'smartCategories.get': {
		/** Unique ID of the smart category. */
		uuid: string;
	};
	'smartCategories.list': {
		/** To specify the ordering of the custom category list. Default is descending order. */
		o?:
			| 'start_at'
			| '-start_at'
			| 'modified'
			| '-modified'
			| 'name'
			| '-name'
			| 'background_color'
			| '-background_color';
		/** Page number from the next link. */
		page?: number;
	};
	'smartCategories.update': {
		/** Unique ID of the Smart Category */
		uuid: string;
		/** Keywords of the smart category */
		keywords?: Array<string>;
		/** Prompts of the smart category */
		prompts?: Array<string>;
		/** Settings of the smart category */
		settings?: {
			/** Bookmark and transcript snippet */
			aug_notes_enabled?: boolean;
			/** Keyword notes enabled */
			keyword_notes_enabled?: boolean;
			/** Prompt extract length */
			prompt_extract_length?: 'short' | 'medium' | 'long';
			/** Prompt extract strategy */
			prompt_extract_strategy?: 'after' | 'before' | 'contains';
		};
	};
	'snippets.list': {
		/** Unique ID of the meeting for which snippets will be fetched. Either `meeting_uuid` or both `from_date` and `to_date` must be provided. */
		meeting_uuid?: string;
		/** To retrieve snippets for meetings started at or after given date-time(UTC). **Required when `meeting_uuid` is not provided**. When querying without `meeting_uuid`, the date range cannot exceed 180 days. Must be provided together with `to_date`. */
		from_date?: string;
		/** To retrieve snippets for meetings started at or before given date-time(UTC). **Required when `meeting_uuid` is not provided**. When querying without `meeting_uuid`, the date range cannot exceed 180 days. Must be provided together with `from_date`. */
		to_date?: string;
		/** Filter snippets by source: - `true`: Get only AI-generated snippets. - `false`: Get only user-created snippets. - Omit to get all snippets regardless of source. */
		is_ai_generated?: boolean;
		/** Page number for pagination. */
		page?: number;
		/** Number of records returned per response. */
		page_size?: number;
	} & AvomaMeetingSelection;
	'templates.create': {
		/** List of custom category uuids. */
		categories: Array<string>;
		/** Email of the user. If email user is part of organization, template will be associated with the user or it will be associated with the oldest admin user. */
		email?: string;
		/** Is default template. */
		is_default?: boolean;
		/** List of meeting type uuids. */
		meeting_type_uuids: Array<string>;
		/** Name of the template. */
		name: string;
		/** Privacy of the template. */
		privacy?: 'private' | 'organization';
	};
	'templates.get': {
		/** Unique ID of the template. */
		uuid: string;
	};
	'templates.list': Record<string, never>;
	'templates.update': {
		/** Unique ID of the Template */
		uuid: string;
		/** List of custom category uuids. */
		categories: Array<string>;
		/** Email of the user. If email user is part of organization, template will be associated with the user or it will be associated with the oldest admin user. */
		email?: string;
		/** Is default template. */
		is_default?: boolean;
		/** List of meeting type uuids. */
		meeting_type_uuids: Array<string>;
		/** Name of the template. */
		name: string;
		/** Privacy of the template. */
		privacy?: 'private' | 'organization';
	};
	'transcriptions.get': {
		/** Unique ID of the transcription. */
		uuid: string;
	};
	'transcriptions.list': {
		/** To retrieve transcriptions for meetings started at or started after given date-time(UTC). Not required when `meeting_uuid' is provided */
		from_date?: string;
		/** To retrieve transcriptions for meetings started at or started before given date-time(UTC). Not required when `meeting_uuid' is provided */
		to_date?: string;
		/** Unique ID of the meeting for which transcriptions will be fetched. */
		meeting_uuid?: string;
		/** Page number for pagination (only used when meeting_uuid is not provided) */
		page?: number;
		/** Number of items per page (max 100, only used when meeting_uuid is not provided) */
		page_size?: number;
		/** Comma-separated list of attendee emails to filter meetings by. <br>Meetings with ***any*** of the attendees will be returned. */
		attendee_emails?: string;
		/** Comma-separated list of CRM account external IDs to filter by. */
		crm_account_ids?: string;
		/** Comma-separated list of CRM opportunity external IDs to filter by. */
		crm_opportunity_ids?: string;
		/** Comma-separated list of CRM contact external IDs to filter by. */
		crm_contact_ids?: string;
		/** Comma-separated list of CRM lead external IDs to filter by. */
		crm_lead_ids?: string;
	} & AvomaMeetingSelection;
	'users.get': {
		uuid: string;
	};
	'users.list': Record<string, never>;
	'webhooks.clearSigningSecret': Record<string, never>;
	'webhooks.create': {
		/** The event to subscribe to. See `POST /v1/webhooks/` for the full list and descriptions of each event type per `target_type`. */
		event_type:
			| 'AINOTE'
			| 'MEETING_BOOKED_VIA_SCHEDULER'
			| 'MEETING_BOOKED_VIA_SCHEDULER_CANCELED'
			| 'MEETING_BOOKED_VIA_SCHEDULER_RESCHEDULED';
		/** `2` for direct organization webhooks. `1` for Zapier-managed webhooks (requires Zapier integration feature). */
		target_type?: 2;
		/** HTTPS URL that Avoma will POST the event payload to. Must use the `https://` scheme. */
		target_url: string;
		/** Optional list of team UUIDs. When provided, the webhook only fires for meetings whose attributed user belongs to one of these teams. Only applicable when `target_type` is `2`. Omit or pass an empty list to receive events for all meetings in the organization. */
		teams?: Array<string>;
	};
	'webhooks.delete': {
		/** UUID of the webhook subscription to deactivate. */
		uuid: string;
	};
	'webhooks.getSigningSecret': Record<string, never>;
	'webhooks.list': Record<string, never>;
	'webhooks.rotateSigningSecret': Record<string, never>;
	'webhooks.setSigningSecret': {
		/** HMAC signing secret used to sign outbound webhook payloads. An empty string means no secret is configured and deliveries will not include the `X-Avoma-Signature` header. */
		signing_secret: string;
	};
};

export type AvomaOperationOutputs = {
	'calls.create': {
		/** Additional details of the call. This should be a JSON object. */
		additional_details?: string | null;
		/** Whether the call was answered, e.g true, false */
		answered?: boolean | null;
		/** CRM association object */
		crm_association?: Array<{
			/** Unique identifier for the CRM object */
			crm_obj_id?: string | null;
			/** Type of CRM object */
			crm_obj_type?: string | null;
		}> | null;
		/** Direction of the call, e.g. Inbound, Outbound */
		direction?: string | null;
		/** End time of the call. */
		end_at?: string | null;
		/** Unique id of the call from the dialer system like hubspot, twilio, zoom, etc. */
		external_id?: string | null;
		/** Phone number from which call was made. */
		frm?: string | null;
		/** Name of the caller who made the call. */
		frm_name?: string | null;
		/** Indicates if the call is a voicemail. */
		is_voicemail?: boolean | null;
		meeting?: {
			created?: string | null;
			end_at?: string | null;
			external_id?: string | null;
			id?: number | null;
			is_call?: boolean | null;
			is_disclaimer_added?: boolean | null;
			is_dummy?: boolean | null;
			is_impromptu?: boolean | null;
			is_internal?: boolean | null;
			is_original?: boolean | null;
			is_private?: boolean | null;
			is_split_processed?: boolean | null;
			location?: string | null;
			meeting_url?: string | null;
			modified?: string | null;
			org_not_found?: boolean | null;
			organization?: number | null;
			organizer_email?: string | null;
			original_meeting?: number | null;
			original_model_counts?: Record<string, AvomaJsonValue> | null;
			original_org_count?: number | null;
			recurring_master?: number | null;
			start_at?: string | null;
			state?: string | null;
			subject?: string | null;
			uuid?: string | null;
		} | null;
		organization?: {
			created?: string | null;
			domain?: string | null;
			id?: number | null;
			is_marked_for_deletion?: boolean | null;
			modified?: string | null;
			name?: string | null;
			timezone?: string | null;
			uuid?: string | null;
		} | null;
		/** List of participants in the call. First entry should be of the prospect or lead with whom the call happened. This will be used in formulating the subject of the call in Avoma. */
		participants?: Array<{
			/** CRM association object */
			crm_association?: Array<{
				/** Unique identifier for the CRM object */
				crm_obj_id?: string | null;
				/** Type of CRM object */
				crm_obj_type?: string | null;
			}> | null;
			email?: string | null;
			name?: string | null;
		}> | null;
		/** URL of the recording of the call. This will be used to download the recording by avoma for processing, so should be a public URL. */
		recording_url?: string | null;
		/** Lowercase string indicating the source of the call, e.g. zoom, zoomphone, twilio, phoneburner, ringcentral, aircall, etc. */
		source?: string | null;
		/** Start time of the call. */
		start_at?: string | null;
		state?: string | null;
		/** Phone number to which call was made. */
		to?: string | null;
		/** Name of the person to whom call was made. */
		to_name?: string | null;
		/** Email of the user who made or received the call. This should be an Avoma user's email. License for this user will be used to process the call. */
		user_email?: string | null;
	};
	'calls.get': {
		/** Additional details of the call. This should be a JSON object. */
		additional_details?: string | null;
		/** Whether the call was answered, e.g true, false */
		answered?: boolean | null;
		/** CRM association object */
		crm_association?: Array<{
			/** Unique identifier for the CRM object */
			crm_obj_id?: string | null;
			/** Type of CRM object */
			crm_obj_type?: string | null;
		}> | null;
		/** Direction of the call, e.g. Inbound, Outbound */
		direction?: string | null;
		/** End time of the call. */
		end_at?: string | null;
		/** Unique id of the call from the dialer system like hubspot, twilio, zoom, etc. */
		external_id?: string | null;
		/** Phone number from which call was made. */
		frm?: string | null;
		/** Name of the caller who made the call. */
		frm_name?: string | null;
		/** Indicates if the call is a voicemail. */
		is_voicemail?: boolean | null;
		meeting?: {
			created?: string | null;
			end_at?: string | null;
			external_id?: string | null;
			id?: number | null;
			is_call?: boolean | null;
			is_disclaimer_added?: boolean | null;
			is_dummy?: boolean | null;
			is_impromptu?: boolean | null;
			is_internal?: boolean | null;
			is_original?: boolean | null;
			is_private?: boolean | null;
			is_split_processed?: boolean | null;
			location?: string | null;
			meeting_url?: string | null;
			modified?: string | null;
			org_not_found?: boolean | null;
			organization?: number | null;
			organizer_email?: string | null;
			original_meeting?: number | null;
			original_model_counts?: Record<string, AvomaJsonValue> | null;
			original_org_count?: number | null;
			recurring_master?: number | null;
			start_at?: string | null;
			state?: string | null;
			subject?: string | null;
			uuid?: string | null;
		} | null;
		organization?: {
			created?: string | null;
			domain?: string | null;
			id?: number | null;
			is_marked_for_deletion?: boolean | null;
			modified?: string | null;
			name?: string | null;
			timezone?: string | null;
			uuid?: string | null;
		} | null;
		/** List of participants in the call. First entry should be of the prospect or lead with whom the call happened. This will be used in formulating the subject of the call in Avoma. */
		participants?: Array<{
			/** CRM association object */
			crm_association?: Array<{
				/** Unique identifier for the CRM object */
				crm_obj_id?: string | null;
				/** Type of CRM object */
				crm_obj_type?: string | null;
			}> | null;
			email?: string | null;
			name?: string | null;
		}> | null;
		/** URL of the recording of the call. This will be used to download the recording by avoma for processing, so should be a public URL. */
		recording_url?: string | null;
		/** Lowercase string indicating the source of the call, e.g. zoom, zoomphone, twilio, phoneburner, ringcentral, aircall, etc. */
		source?: string | null;
		/** Start time of the call. */
		start_at?: string | null;
		state?: string | null;
		/** Phone number to which call was made. */
		to?: string | null;
		/** Name of the person to whom call was made. */
		to_name?: string | null;
		/** Email of the user who made or received the call. This should be an Avoma user's email. License for this user will be used to process the call. */
		user_email?: string | null;
	};
	'calls.list': {
		/** Total number of records in result. */
		count?: number | null;
		/** URL to the next page if available. */
		next?: string | null;
		/** URL to the previous page if available. */
		previous?: string | null;
	} & {
		/** Actual response. */
		results?: Array<{
			/** Additional details of the call. This should be a JSON object. */
			additional_details?: string | null;
			/** Whether the call was answered, e.g true, false */
			answered?: boolean | null;
			/** CRM association object */
			crm_association?: Array<{
				/** Unique identifier for the CRM object */
				crm_obj_id?: string | null;
				/** Type of CRM object */
				crm_obj_type?: string | null;
			}> | null;
			/** Direction of the call, e.g. Inbound, Outbound */
			direction?: string | null;
			/** End time of the call. */
			end_at?: string | null;
			/** Unique id of the call from the dialer system like hubspot, twilio, zoom, etc. */
			external_id?: string | null;
			/** Phone number from which call was made. */
			frm?: string | null;
			/** Name of the caller who made the call. */
			frm_name?: string | null;
			/** Indicates if the call is a voicemail. */
			is_voicemail?: boolean | null;
			meeting?: {
				created?: string | null;
				end_at?: string | null;
				external_id?: string | null;
				id?: number | null;
				is_call?: boolean | null;
				is_disclaimer_added?: boolean | null;
				is_dummy?: boolean | null;
				is_impromptu?: boolean | null;
				is_internal?: boolean | null;
				is_original?: boolean | null;
				is_private?: boolean | null;
				is_split_processed?: boolean | null;
				location?: string | null;
				meeting_url?: string | null;
				modified?: string | null;
				org_not_found?: boolean | null;
				organization?: number | null;
				organizer_email?: string | null;
				original_meeting?: number | null;
				original_model_counts?: Record<string, AvomaJsonValue> | null;
				original_org_count?: number | null;
				recurring_master?: number | null;
				start_at?: string | null;
				state?: string | null;
				subject?: string | null;
				uuid?: string | null;
			} | null;
			organization?: {
				created?: string | null;
				domain?: string | null;
				id?: number | null;
				is_marked_for_deletion?: boolean | null;
				modified?: string | null;
				name?: string | null;
				timezone?: string | null;
				uuid?: string | null;
			} | null;
			/** List of participants in the call. First entry should be of the prospect or lead with whom the call happened. This will be used in formulating the subject of the call in Avoma. */
			participants?: Array<{
				/** CRM association object */
				crm_association?: Array<{
					/** Unique identifier for the CRM object */
					crm_obj_id?: string | null;
					/** Type of CRM object */
					crm_obj_type?: string | null;
				}> | null;
				email?: string | null;
				name?: string | null;
			}> | null;
			/** URL of the recording of the call. This will be used to download the recording by avoma for processing, so should be a public URL. */
			recording_url?: string | null;
			/** Lowercase string indicating the source of the call, e.g. zoom, zoomphone, twilio, phoneburner, ringcentral, aircall, etc. */
			source?: string | null;
			/** Start time of the call. */
			start_at?: string | null;
			state?: string | null;
			/** Phone number to which call was made. */
			to?: string | null;
			/** Name of the person to whom call was made. */
			to_name?: string | null;
			/** Email of the user who made or received the call. This should be an Avoma user's email. License for this user will be used to process the call. */
			user_email?: string | null;
			/** Subject of the meeting associated with the call. */
			subject?: string | null;
			/** UUID of the meeting purpose/type associated with the call. */
			meeting_purpose_uuid?: string | null;
			/** UUID of the meeting outcome associated with the call. */
			meeting_outcome_uuid?: string | null;
		}> | null;
	};
	'calls.update': AvomaExternalCallResponse;
	'customCategories.get': {
		/** AV field mapping of the custom category. */
		av_field_mapping?: Record<string, AvomaJsonValue> | null;
		/** Background color of the custom category. */
		background_color?: string | null;
		/** Is default custom category. */
		is_default?: boolean | null;
		/** Key of the custom category. */
		key?: string | null;
		/** Keywords of the custom category. */
		keywords?: Array<string> | null;
		/** Name of the custom category. */
		name?: string | null;
		/** Order of the custom category. */
		order?: number | null;
		/** Prompts of the custom category. */
		prompts?: Array<string> | null;
		/** Settings of the custom category. */
		settings?: {
			/** Augmented notes enabled. */
			aug_notes_enabled?: boolean | null;
			/** Keyword notes enabled. */
			keyword_notes_enabled?: boolean | null;
			/** Keyword tracking enabled. */
			keyword_tracking_enabled?: boolean | null;
			/** Meeting type rule. */
			meeting_type_rule?: number | null;
			/** Meeting types blacklisted. */
			meeting_types_blacklisted?: Array<string> | null;
			/** Meeting types whitelisted. */
			meeting_types_whitelisted?: Array<string> | null;
			/** Prompt extract length. */
			prompt_extract_length?: string | null;
			/** Prompt extract strategy. */
			prompt_extract_strategy?: string | null;
			/** Prompt notes enabled. */
			prompt_notes_enabled?: boolean | null;
		} | null;
		/** UUID of the custom category. */
		uuid?: string | null;
	};
	'customCategories.list': {
		/** Total number of records in result. */
		count?: number | null;
		/** URL to the next page if available. */
		next?: string | null;
		/** URL to the previous page if available. */
		previous?: string | null;
	} & {
		/** Actual response. */
		results?: Array<{
			/** AV field mapping of the custom category. */
			av_field_mapping?: Record<string, AvomaJsonValue> | null;
			/** Background color of the custom category. */
			background_color?: string | null;
			/** Is default custom category. */
			is_default?: boolean | null;
			/** Key of the custom category. */
			key?: string | null;
			/** Keywords of the custom category. */
			keywords?: Array<string> | null;
			/** Name of the custom category. */
			name?: string | null;
			/** Order of the custom category. */
			order?: number | null;
			/** Prompts of the custom category. */
			prompts?: Array<string> | null;
			/** Settings of the custom category. */
			settings?: {
				/** Augmented notes enabled. */
				aug_notes_enabled?: boolean | null;
				/** Keyword notes enabled. */
				keyword_notes_enabled?: boolean | null;
				/** Keyword tracking enabled. */
				keyword_tracking_enabled?: boolean | null;
				/** Meeting type rule. */
				meeting_type_rule?: number | null;
				/** Meeting types blacklisted. */
				meeting_types_blacklisted?: Array<string> | null;
				/** Meeting types whitelisted. */
				meeting_types_whitelisted?: Array<string> | null;
				/** Prompt extract length. */
				prompt_extract_length?: string | null;
				/** Prompt extract strategy. */
				prompt_extract_strategy?: string | null;
				/** Prompt notes enabled. */
				prompt_notes_enabled?: boolean | null;
			} | null;
			/** UUID of the custom category. */
			uuid?: string | null;
		}> | null;
	};
	'engagement.get': AvomaExternalEngagementListResponse;
	'engagement.getSummary': AvomaExternalEngagementSummaryResponse;
	'engagement.getUserSummary': AvomaExternalEngagementSummaryResponse;
	'engagement.list': AvomaExternalEngagementListResponse;
	'meetingOutcomes.create': AvomaExternalMeetingOutcomeResponse;
	'meetingOutcomes.delete': {
		/** Avoma accepted the call; it answered with no body. */
		success: true;
	};
	'meetingOutcomes.get': AvomaExternalMeetingOutcomeResponse;
	'meetingOutcomes.list': Array<AvomaExternalMeetingOutcomeResponse>;
	'meetingOutcomes.update': AvomaExternalMeetingOutcomeResponse;
	'meetingSegments.list': {
		agenda?: Array<Array<number>> | null;
		demo?: Array<Array<number>> | null;
		intro?: Array<Array<number>> | null;
		meeting?: Array<Array<number>> | null;
		next_steps?: Array<Array<number>> | null;
		objection?: Array<Array<number>> | null;
		overview?: Array<Array<number>> | null;
		pain_point?: Array<Array<number>> | null;
		pricing?: Array<Array<number>> | null;
	};
	'meetingSentiments.list': Array<{
		/** Overall sentiment of the meeting. */
		sentiment?: number | null;
		/** Sentiment over time. */
		sentiment_ranges?: Array<{
			/** sentiment score of the given time range. */
			score?: number | null;
			/** Time range of the sentiment. */
			time_range?: Array<number> | null;
		}> | null;
	}>;
	'meetingTypes.create': AvomaExternalMeetingTypeResponse;
	'meetingTypes.delete': {
		/** Avoma accepted the call; it answered with no body. */
		success: true;
	};
	'meetingTypes.get': AvomaExternalMeetingTypeResponse;
	'meetingTypes.list': Array<AvomaExternalMeetingTypeResponse>;
	'meetingTypes.update': AvomaExternalMeetingTypeResponse;
	'meetings.drop': {
		/** Message for the user. */
		message?: string | null;
	};
	'meetings.get': {
		attendees?: Array<{
			/** Email of the meeting attendee. */
			email?: string | null;
			/** Full name of the attendee. */
			name?: string | null;
			/** Response received from the attendee for a meeting. */
			response_status?: string | null;
			/** Unique ID of the meeting attendee. */
			uuid?: string | null;
		}> | null;
		/** Indicates if the audio is ready. */
		audio_ready?: boolean | null;
		/** Details of call linked with the meeting. */
		call_details?: {
			/** Unique ID from the dialer integration. */
			external_id?: string | null;
			/** Phone number from which call was made. */
			frm?: string | null;
			/** Phone number to which call was made. */
			to?: string | null;
		} | null;
		/** Creation date-time(UTC). */
		created?: string | null;
		/** CRM association objects */
		crm_associations?: Array<{
			/** Unique identifier for the CRM object */
			crm_obj_id?: string | null;
			/** Type of CRM object */
			crm_obj_type?: string | null;
		}> | null;
		/** Actual meeting duration in Seconds. **Note**: This may not match with scheduled `start_at` to `end_at` window, because actual meeting may start/end sooner/later of the scheduled time. */
		duration?: number | null;
		/** Scheduled end date-time(UTC) of the meeting. */
		end_at?: string | null;
		/** Whether meeting is a voice call. */
		is_call?: boolean | null;
		/** - `true`: Meeting does not have any attendee from outside organization. - `false`: Meeting has attendees from outside organization. */
		is_internal?: boolean | null;
		/** - `true`: Meeting visible to only attendees. - `false`: Meeting visible to whole organization. */
		is_private?: boolean | null;
		/** Last modification date-time(UTC). */
		modified?: string | null;
		/** Indicates if the AI notes are ready. */
		notes_ready?: boolean | null;
		/** Email of the meeting organizer. There will always be a entry for organizer in the `attendees` field. */
		organizer_email?: string | null;
		/** Outcome of the meeting assigned by user. */
		outcome?: {
			/** Label of the the meeting attribute. */
			label?: string | null;
			/** Unique ID of the meeting attribute. */
			uuid?: string | null;
		} | null;
		/** Indicates the processing status of the meeting. */
		processing_status?: string | null;
		/** Purpose/type of the meeting assigned by system (based on meeting subject) or user. */
		purpose?: {
			/** Label of the the meeting attribute. */
			label?: string | null;
			/** Unique ID of the meeting attribute. */
			uuid?: string | null;
		} | null;
		/** Unique ID of the Recording. */
		recording_uuid?: string | null;
		/** Recording state of the meeting: - `enabled`: Recording is enabled for the meeting. - `disabled`: Recording is disabled for the meeting. - `null`: No recording state information available. */
		recording_state?: string | null;
		disable_reason?: AvomaExternalDisableReason | null;
		disabled_reason_detail?: AvomaExternalDisabledReasonDetail | null;
		/** Scheduled start date-time(UTC) of the meeting. */
		start_at?: string | null;
		/** State of the meeting: - `scheduled`: Meeting is scheduled. - `in_progress`: Meeting is happening or recording is getting processed. - `completed`: Meeting is recorded in Avoma and transcription is available. - `not_recorded`: Meeting was not recorded due to disablement or recording issues. -… */
		state?: string | null;
		/** Subject of the Meeting. */
		subject?: string | null;
		/** Indicates if transcription of the meeting is ready. */
		transcript_ready?: boolean | null;
		/** Transcription UUID of the meeting. It will be available once `state` of the meeting is `completed`. */
		transcription_uuid?: string | null;
		/** Purpose/type of the meeting assigned by system (based on meeting subject) or user. */
		type?: {
			/** Label of the the meeting attribute. */
			label?: string | null;
			/** Unique ID of the meeting attribute. */
			uuid?: string | null;
		} | null;
		/** URL of the meeting room. ex: 1. Google meet: https://meet.google.com/abc-def 2. Zoom: https://avoma.zoom.us/j/123456?pwd=abcdefg, 3. MSTeam: https://teams.live.com/meet/123456 */
		url?: string | null;
		/** Unique ID of the Meeting. */
		uuid?: string | null;
		/** Indicates if the video is ready. */
		video_ready?: boolean | null;
	};
	'meetings.getInsights': {
		ai_notes?: Array<{
			/** End time (in seconds) of the note with respect to start of the recording. */
			end?: number | null;
			/** Type of the note. */
			note_type?: string | null;
			/** ID of the speaker for whom note has been extracted. */
			speaker_id?: number | null;
			/** Start time (in seconds) of the note with respect to start of the recording. */
			start?: number | null;
			/** Actual note's text. */
			text?: string | null;
			/** Unique ID of the note. */
			uuid?: string | null;
		}> | null;
		keywords?: {
			occurrences?: Array<{
				/** Name of the custom category for which keywords are tracked. Custom Categories for the organization can be managed at https://app.avoma.com/settings/custom_categories by user with admin role. */
				category?: string | null;
				/** Total count of the keyword occurrences. */
				count?: number | null;
				/** - `true`: Speaker is a representative (any speaker from the organization). - `false`: Speaker is a customer/prospect. */
				is_rep?: boolean | null;
				/** Distribution for each keyword under the category. */
				keywords?: Array<{
					/** Number of occurrences. */
					count?: number | null;
					/** Word for which occurrunces are tracked for. */
					word?: string | null;
				}> | null;
				/** ID of the speaker whom keywords are tracked for. */
				speaker_id?: number | null;
			}> | null;
			popular?: Array<{
				/** Number of occurrences. */
				count?: number | null;
				/** Score of the popularity. */
				score?: number | null;
				/** Word for which popularity is tracked. */
				word?: string | null;
			}> | null;
		} | null;
		speakers?: Array<{
			/** Email of the speaker. */
			email?: string | null;
			/** ID of the speaker. */
			id?: number | null;
			/** - `true`: Speaker is a representative (any speaker from the organization) - `false`: Speaker is a customer/prospect. */
			is_rep?: boolean | null;
			/** Name of the speaker. */
			name?: string | null;
		}> | null;
	};
	'meetings.list': {
		/** Total number of records in result. */
		count?: number | null;
		/** URL to the next page if available. */
		next?: string | null;
		/** URL to the previous page if available. */
		previous?: string | null;
	} & {
		/** Actual response. */
		results?: Array<{
			attendees?: Array<{
				/** Email of the meeting attendee. */
				email?: string | null;
				/** Full name of the attendee. */
				name?: string | null;
				/** Response received from the attendee for a meeting. */
				response_status?: string | null;
				/** Unique ID of the meeting attendee. */
				uuid?: string | null;
			}> | null;
			/** Indicates if the audio is ready. */
			audio_ready?: boolean | null;
			/** Details of call linked with the meeting. */
			call_details?: {
				/** Unique ID from the dialer integration. */
				external_id?: string | null;
				/** Phone number from which call was made. */
				frm?: string | null;
				/** Phone number to which call was made. */
				to?: string | null;
			} | null;
			/** Creation date-time(UTC). */
			created?: string | null;
			/** CRM association objects */
			crm_associations?: Array<{
				/** Unique identifier for the CRM object */
				crm_obj_id?: string | null;
				/** Type of CRM object */
				crm_obj_type?: string | null;
			}> | null;
			/** Actual meeting duration in Seconds. **Note**: This may not match with scheduled `start_at` to `end_at` window, because actual meeting may start/end sooner/later of the scheduled time. */
			duration?: number | null;
			/** Scheduled end date-time(UTC) of the meeting. */
			end_at?: string | null;
			/** Whether meeting is a voice call. */
			is_call?: boolean | null;
			/** - `true`: Meeting does not have any attendee from outside organization. - `false`: Meeting has attendees from outside organization. */
			is_internal?: boolean | null;
			/** - `true`: Meeting visible to only attendees. - `false`: Meeting visible to whole organization. */
			is_private?: boolean | null;
			/** Last modification date-time(UTC). */
			modified?: string | null;
			/** Indicates if the AI notes are ready. */
			notes_ready?: boolean | null;
			/** Email of the meeting organizer. There will always be a entry for organizer in the `attendees` field. */
			organizer_email?: string | null;
			/** Outcome of the meeting assigned by user. */
			outcome?: {
				/** Label of the the meeting attribute. */
				label?: string | null;
				/** Unique ID of the meeting attribute. */
				uuid?: string | null;
			} | null;
			/** Indicates the processing status of the meeting. */
			processing_status?: string | null;
			/** Purpose/type of the meeting assigned by system (based on meeting subject) or user. */
			purpose?: {
				/** Label of the the meeting attribute. */
				label?: string | null;
				/** Unique ID of the meeting attribute. */
				uuid?: string | null;
			} | null;
			/** Unique ID of the Recording. */
			recording_uuid?: string | null;
			/** Recording state of the meeting: - `enabled`: Recording is enabled for the meeting. - `disabled`: Recording is disabled for the meeting. - `null`: No recording state information available. */
			recording_state?: string | null;
			disable_reason?: AvomaExternalDisableReason | null;
			disabled_reason_detail?: AvomaExternalDisabledReasonDetail | null;
			/** Scheduled start date-time(UTC) of the meeting. */
			start_at?: string | null;
			/** State of the meeting: - `scheduled`: Meeting is scheduled. - `in_progress`: Meeting is happening or recording is getting processed. - `completed`: Meeting is recorded in Avoma and transcription is available. - `not_recorded`: Meeting was not recorded due to disablement or recording issues. -… */
			state?: string | null;
			/** Subject of the Meeting. */
			subject?: string | null;
			/** Indicates if transcription of the meeting is ready. */
			transcript_ready?: boolean | null;
			/** Transcription UUID of the meeting. It will be available once `state` of the meeting is `completed`. */
			transcription_uuid?: string | null;
			/** Purpose/type of the meeting assigned by system (based on meeting subject) or user. */
			type?: {
				/** Label of the the meeting attribute. */
				label?: string | null;
				/** Unique ID of the meeting attribute. */
				uuid?: string | null;
			} | null;
			/** URL of the meeting room. ex: 1. Google meet: https://meet.google.com/abc-def 2. Zoom: https://avoma.zoom.us/j/123456?pwd=abcdefg, 3. MSTeam: https://teams.live.com/meet/123456 */
			url?: string | null;
			/** Unique ID of the Meeting. */
			uuid?: string | null;
			/** Indicates if the video is ready. */
			video_ready?: boolean | null;
		}> | null;
	};
	'notes.list':
		| (
				| ({
						/** Total number of records in result. */
						count?: number | null;
						/** URL to the next page if available. */
						next?: string | null;
						/** URL to the previous page if available. */
						previous?: string | null;
				  } & {
						/** Actual response. */
						results?: Array<{
							/** Last modification date-time(UTC). */
							created?: string | null;
							/** Notes data. */
							data?: (Record<string, AvomaJsonValue> | string) | null;
							/** Last modification date-time(UTC). */
							modified?: string | null;
						}> | null;
				  })
				| {
						/** Error details */
						detail?: string | null;
				  }
		  )
		| {
				/** Avoma accepted the call; it answered with no body. */ success: true;
		  };
	'recordings.get': {
		/** Signed url of audio recording file. */
		audio_url?: string | null;
		/** Unique ID of the meeting. */
		meeting_uuid?: string | null;
		/** Response message */
		message?: string | null;
		/** expiry date of the video and audio recording download url */
		valid_till?: string | null;
		/** Signed url of video recording file. */
		video_url?: string | null;
	};
	'recordings.list':
		| {
				/** Signed url of audio recording file. */
				audio_url?: string | null;
				/** Unique ID of the meeting. */
				meeting_uuid?: string | null;
				/** Unique ID of the recording. */
				uuid?: string | null;
				/** expiry date of the video and audio recording download url */
				valid_till?: string | null;
				/** Signed url of video recording file. */
				video_url?: string | null;
		  }
		| {
				/** Unique ID of the meeting. */
				meeting_uuid?: string | null;
				/** Response message */
				message?: string | null;
				/** Unique ID of the recording. */
				uuid?: string | null;
		  };
	'revenueIntel.getTimeline': {
		/** Time series of rep meeting time (non-calls) */
		total_rep_time_meeting?: Array<Array<string | number>> | null;
		/** Count of unrecorded rep meetings */
		time_series_rep_meetings_not_recorded?: Array<
			Array<string | number>
		> | null;
		/** Total count of rep meetings */
		time_series_rep_all_meetings_count?: Array<Array<string | number>> | null;
		/** Time series of rep call time */
		total_rep_time_call?: Array<Array<string | number>> | null;
		/** Count of unrecorded rep calls */
		time_series_rep_calls_not_recorded?: Array<Array<string | number>> | null;
		/** Total count of rep calls */
		time_series_rep_all_calls_count?: Array<Array<string | number>> | null;
		/** Time series of customer meeting time */
		total_customer_time_meeting?: Array<Array<string | number>> | null;
		/** Time series of customer call time */
		total_customer_time_call?: Array<Array<string | number>> | null;
		/** Count of emails sent by customers */
		total_customer_email_sent?: Array<Array<string | number>> | null;
		/** Count of emails sent by reps */
		total_rep_email_sent?: Array<Array<string | number>> | null;
	};
	'revenueIntel.listTimelineDetails': {
		/** Total number of records */
		count?: number | null;
		/** URL for next page */
		next?: string | null;
		/** URL for previous page */
		previous?: string | null;
		/** Total duration of all recordings in seconds */
		total_duration?: number | null;
		/** Array of engagement records (format varies by object_type) */
		results?: Array<Record<string, AvomaJsonValue>> | null;
	};
	'scorecardEvaluations.list': {
		/** Total number of records in result. */
		count?: number | null;
		/** URL to the next page if available. */
		next?: string | null;
		/** URL to the previous page if available. */
		previous?: string | null;
	} & {
		/** Actual response. */
		results?: Array<{
			/** The name of the company associated with the meeting */
			company_name?: string | null;
			/** The date and time when the scorecard was created */
			created?: string | null;
			/** The names of all deals associated with the meeting */
			deal_names?: Array<string> | null;
			/** The individual question evaluations for this scorecard */
			evaluations?: Array<{
				/** The text of the answer */
				answer_text?: string | null;
				/** The UUID of the chosen answer (maps the response of 'Get Scorecards') */
				answer_uuid?: string | null;
				/** The justification of the answer */
				justification?: string | null;
				/** The order of the question within the scorecard */
				order?: number | null;
				/** The text of the question */
				question_text?: string | null;
				/** The UUID of the question being answered (maps the response of 'Get Scorecards') */
				question_uuid?: string | null;
			}> | null;
			/** Information about the meeting associated with a scorecard evaluation */
			meeting?: {
				/** The end time of the meeting */
				end_at?: string | null;
				/** The email of the organizer of the meeting */
				organizer_email?: string | null;
				/** The start time of the meeting */
				start_at?: string | null;
				/** The subject or title of the meeting */
				subject?: string | null;
				/** The unique identifier of the meeting */
				uuid?: string | null;
			} | null;
			/** The date and time when the scorecard was last modified */
			modified?: string | null;
			/** The overall score of the evaluation */
			overall_score?: number | null;
			/** The name of the scorecard template */
			scorecard_template_name?: string | null;
			/** The unique identifier of the scorecard template */
			scorecard_uuid?: string | null;
			/** The user who performed the evaluation */
			scored_by?: {
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				uuid?: string | null;
			} | null;
			/** The user who was evaluated */
			scored_for?: {
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				uuid?: string | null;
			} | null;
			/** The unique identifier for the scorecard evaluation */
			uuid?: string | null;
		}> | null;
	};
	'scorecards.get': {
		/** The date and time when the template was created */
		created?: string | null;
		/** The user who created the scorecard template */
		created_by?: {
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			uuid?: string | null;
		} | null;
		/** A description of the scorecard template */
		description?: string | null;
		/** Indicates if this is an AI scorecard template */
		is_ai?: boolean | null;
		/** The date and time when the template was last modified */
		modified?: string | null;
		/** The user who last modified the scorecard template */
		modified_by?: {
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			uuid?: string | null;
		} | null;
		/** The name of the scorecard template */
		name?: string | null;
		/** The list of questions in this scorecard template */
		questions?: Array<{
			/** The date and time when the question was created */
			created?: string | null;
			/** The date and time when the question was last modified */
			modified?: string | null;
			/** The order of the question within the scorecard */
			order?: number | null;
			/** The text of the question */
			question?: string | null;
			/** The available choices for the question */
			question_choices?: Array<{
				/** The text of the choice */
				choice_text?: string | null;
				/** The order of the choice within the question */
				order?: number | null;
				uuid?: string | null;
			}> | null;
			/** The type of question in a scorecard: * `bool` - Boolean (Yes/No) * `int` - Interval (1-5 Rating Scale) */
			question_type?: string | null;
			/** Tags associated with the question */
			tags?: Array<{
				/** The text of the tag */
				tag?: string | null;
			}> | null;
			/** The unique identifier of the question */
			uuid?: string | null;
		}> | null;
		/** The state of a scorecard template: * `draft` - Draft (not yet finalized) * `live` - Live (available for use) * `inactive` - Inactive (disable for auto-scoring) */
		state?: string | null;
		/** The unique identifier of the scorecard template */
		uuid?: string | null;
	};
	'scorecards.list': Array<{
		/** The date and time when the template was created */
		created?: string | null;
		/** The user who created the scorecard template */
		created_by?: {
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			uuid?: string | null;
		} | null;
		/** A description of the scorecard template */
		description?: string | null;
		/** Indicates if this is an AI scorecard template */
		is_ai?: boolean | null;
		/** The date and time when the template was last modified */
		modified?: string | null;
		/** The user who last modified the scorecard template */
		modified_by?: {
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			uuid?: string | null;
		} | null;
		/** The name of the scorecard template */
		name?: string | null;
		/** The list of questions in this scorecard template */
		questions?: Array<{
			/** The date and time when the question was created */
			created?: string | null;
			/** The date and time when the question was last modified */
			modified?: string | null;
			/** The order of the question within the scorecard */
			order?: number | null;
			/** The text of the question */
			question?: string | null;
			/** The available choices for the question */
			question_choices?: Array<{
				/** The text of the choice */
				choice_text?: string | null;
				/** The order of the choice within the question */
				order?: number | null;
				uuid?: string | null;
			}> | null;
			/** The type of question in a scorecard: * `bool` - Boolean (Yes/No) * `int` - Interval (1-5 Rating Scale) */
			question_type?: string | null;
			/** Tags associated with the question */
			tags?: Array<{
				/** The text of the tag */
				tag?: string | null;
			}> | null;
			/** The unique identifier of the question */
			uuid?: string | null;
		}> | null;
		/** The state of a scorecard template: * `draft` - Draft (not yet finalized) * `live` - Live (available for use) * `inactive` - Inactive (disable for auto-scoring) */
		state?: string | null;
		/** The unique identifier of the scorecard template */
		uuid?: string | null;
	}>;
	'smartCategories.create': {
		/** Keywords of the smart category */
		keywords?: Array<string> | null;
		/** Name of the smart category */
		name?: string | null;
		/** Prompts of the smart category */
		prompts?: Array<string> | null;
		/** Settings of the smart category */
		settings?: {
			/** Bookmark and transcript snippet */
			aug_notes_enabled?: boolean | null;
			/** Keyword notes enabled */
			keyword_notes_enabled?: boolean | null;
			/** Prompt extract length */
			prompt_extract_length?: string | null;
			/** Prompt extract strategy */
			prompt_extract_strategy?: string | null;
			/** UUID of the smart category */
			uuid?: string | null;
		} | null;
	};
	'smartCategories.get': {
		/** Is default custom category. */
		is_default?: boolean | null;
		/** Key of the custom category. */
		key?: string | null;
		/** Keywords of the custom category. */
		keywords?: Array<{
			/** Creation date-time(UTC). */
			created?: string | null;
			/** Unique ID of the custom category. */
			custom_category?: string | null;
			/** Is primary keyword. */
			is_primary?: boolean | null;
			/** Label of the the keyword. */
			label?: string | null;
			/** Unique ID of the keyword. */
			uuid?: string | null;
			/** Variations of the keyword. */
			variations?: Array<string> | null;
		}> | null;
		/** Name of the custom category. */
		name?: string | null;
		/** Prompts of the custom category. */
		prompts?: Array<{
			/** Creation date-time(UTC). */
			created?: string | null;
			/** Unique ID of the custom category. */
			custom_category?: string | null;
			/** Label of the the prompt. */
			label?: string | null;
			/** Unique ID of the prompt. */
			uuid?: string | null;
			/** Variations of the prompt. */
			variations?: Array<string> | null;
		}> | null;
		/** Settings of the custom category. */
		settings?: {
			/** Augmented notes enabled. */
			aug_notes_enabled?: boolean | null;
			/** Keyword notes enabled. */
			keyword_notes_enabled?: boolean | null;
			/** Keyword tracking enabled. */
			keyword_tracking_enabled?: boolean | null;
			/** Prompt extract length. */
			prompt_extract_length?: string | null;
			/** Prompt extract strategy. */
			prompt_extract_strategy?: string | null;
			/** Prompt notes enabled. */
			prompt_notes_enabled?: boolean | null;
		} | null;
		/** UUID of the custom category. */
		uuid?: string | null;
	};
	'smartCategories.list': {
		/** Total number of records in result. */
		count?: number | null;
		/** URL to the next page if available. */
		next?: string | null;
		/** URL to the previous page if available. */
		previous?: string | null;
	} & {
		/** Actual response. */
		results?: Array<{
			/** Is default custom category. */
			is_default?: boolean | null;
			/** Key of the custom category. */
			key?: string | null;
			/** Keywords of the custom category. */
			keywords?: Array<{
				/** Creation date-time(UTC). */
				created?: string | null;
				/** Unique ID of the custom category. */
				custom_category?: string | null;
				/** Is primary keyword. */
				is_primary?: boolean | null;
				/** Label of the the keyword. */
				label?: string | null;
				/** Unique ID of the keyword. */
				uuid?: string | null;
				/** Variations of the keyword. */
				variations?: Array<string> | null;
			}> | null;
			/** Name of the custom category. */
			name?: string | null;
			/** Prompts of the custom category. */
			prompts?: Array<{
				/** Creation date-time(UTC). */
				created?: string | null;
				/** Unique ID of the custom category. */
				custom_category?: string | null;
				/** Label of the the prompt. */
				label?: string | null;
				/** Unique ID of the prompt. */
				uuid?: string | null;
				/** Variations of the prompt. */
				variations?: Array<string> | null;
			}> | null;
			/** Settings of the custom category. */
			settings?: {
				/** Augmented notes enabled. */
				aug_notes_enabled?: boolean | null;
				/** Keyword notes enabled. */
				keyword_notes_enabled?: boolean | null;
				/** Keyword tracking enabled. */
				keyword_tracking_enabled?: boolean | null;
				/** Prompt extract length. */
				prompt_extract_length?: string | null;
				/** Prompt extract strategy. */
				prompt_extract_strategy?: string | null;
				/** Prompt notes enabled. */
				prompt_notes_enabled?: boolean | null;
			} | null;
			/** UUID of the custom category. */
			uuid?: string | null;
		}> | null;
	};
	'smartCategories.update': {
		/** Keywords of the smart category */
		keywords?: Array<string> | null;
		/** Prompts of the smart category */
		prompts?: Array<string> | null;
		/** Settings of the smart category */
		settings?: {
			/** Bookmark and transcript snippet */
			aug_notes_enabled?: boolean | null;
			/** Keyword notes enabled */
			keyword_notes_enabled?: boolean | null;
			/** Prompt extract length */
			prompt_extract_length?: string | null;
			/** Prompt extract strategy */
			prompt_extract_strategy?: string | null;
		} | null;
	};
	'snippets.list': AvomaExternalPaginationData & {
		/** Actual response. */
		results?: Array<AvomaExternalExternalSnippet> | null;
	};
	'templates.create': {
		/** Email of the user. */
		email?: string | null;
		/** Is default template. */
		is_default?: boolean | null;
		/** List of meeting type uuids and label. */
		meeting_types?: Array<{
			/** Label of the meeting type. */
			label?: string | null;
			/** Unique ID of the meeting type. */
			uuid?: string | null;
		}> | null;
		/** Name of the template. */
		name?: string | null;
		/** Privacy of the template. */
		privacy?: string | null;
		/** Text slate of the template. */
		text_slate?: string | null;
		/** UUID of the template. */
		uuid?: string | null;
	};
	'templates.get': {
		/** Email of the user. */
		email?: string | null;
		/** Is default template. */
		is_default?: boolean | null;
		/** List of meeting type uuids and label. */
		meeting_types?: Array<{
			/** Label of the meeting type. */
			label?: string | null;
			/** Unique ID of the meeting type. */
			uuid?: string | null;
		}> | null;
		/** Name of the template. */
		name?: string | null;
		/** Privacy of the template. */
		privacy?: string | null;
		/** Text slate of the template. */
		text_slate?: string | null;
		/** UUID of the template. */
		uuid?: string | null;
	};
	'templates.list': Array<{
		/** Email of the user. */
		email?: string | null;
		/** Is default template. */
		is_default?: boolean | null;
		/** List of meeting type uuids and label. */
		meeting_types?: Array<{
			/** Label of the meeting type. */
			label?: string | null;
			/** Unique ID of the meeting type. */
			uuid?: string | null;
		}> | null;
		/** Name of the template. */
		name?: string | null;
		/** Privacy of the template. */
		privacy?: string | null;
		/** Text slate of the template. */
		text_slate?: string | null;
		/** UUID of the template. */
		uuid?: string | null;
	}>;
	'templates.update': {
		/** Email of the user. */
		email?: string | null;
		/** Is default template. */
		is_default?: boolean | null;
		/** List of meeting type uuids and label. */
		meeting_types?: Array<{
			/** Label of the meeting type. */
			label?: string | null;
			/** Unique ID of the meeting type. */
			uuid?: string | null;
		}> | null;
		/** Name of the template. */
		name?: string | null;
		/** Privacy of the template. */
		privacy?: string | null;
		/** Text slate of the template. */
		text_slate?: string | null;
		/** UUID of the template. */
		uuid?: string | null;
	};
	'transcriptions.get': {
		/** Unique ID of the meeting that this transcription belongs to. */
		meeting_uuid?: string | null;
		speakers?: Array<{
			/** Email of the speaker. */
			email?: string | null;
			/** ID of the speaker. */
			id?: number | null;
			/** - `true`: Speaker is a representative (any speaker from the organization) - `false`: Speaker is a customer/prospect. */
			is_rep?: boolean | null;
			/** Name of the speaker. */
			name?: string | null;
		}> | null;
		transcript?: Array<{
			/** Id of the speaker whom transcript paragraph belongs. Use Speakers Array to get more information like email/name based on the 'id' of the speaker. */
			speaker_id?: number | null;
			/** List of timestamps(in seconds) for each word in the `transcript` field. These timestamps are relative to actual (not scheduled) start of the meeting. */
			timestamps?: Array<number> | null;
			/** Actual textual transcript. */
			transcript?: string | null;
		}> | null;
		/** Signed url of the transcription vtt file. */
		transcription_vtt_url?: string | null;
		/** Unique ID of the transcription. */
		uuid?: string | null;
	};
	'transcriptions.list':
		| Array<{
				/** Unique ID of the meeting that this transcription belongs to. */
				meeting_uuid?: string | null;
				speakers?: Array<{
					/** Email of the speaker. */
					email?: string | null;
					/** ID of the speaker. */
					id?: number | null;
					/** - `true`: Speaker is a representative (any speaker from the organization) - `false`: Speaker is a customer/prospect. */
					is_rep?: boolean | null;
					/** Name of the speaker. */
					name?: string | null;
				}> | null;
				transcript?: Array<{
					/** Id of the speaker whom transcript paragraph belongs. Use Speakers Array to get more information like email/name based on the 'id' of the speaker. */
					speaker_id?: number | null;
					/** List of timestamps(in seconds) for each word in the `transcript` field. These timestamps are relative to actual (not scheduled) start of the meeting. */
					timestamps?: Array<number> | null;
					/** Actual textual transcript. */
					transcript?: string | null;
				}> | null;
				/** Signed url of the transcription vtt file. */
				transcription_vtt_url?: string | null;
				/** Unique ID of the transcription. */
				uuid?: string | null;
		  }>
		| {
				/** Total number of items */
				count?: number | null;
				/** URL for the next page of results */
				next?: string | null;
				/** URL for the previous page of results */
				previous?: string | null;
				/** Array of transcription objects */
				results?: Array<{
					/** Unique ID of the meeting that this transcription belongs to. */
					meeting_uuid?: string | null;
					speakers?: Array<{
						/** Email of the speaker. */
						email?: string | null;
						/** ID of the speaker. */
						id?: number | null;
						/** - `true`: Speaker is a representative (any speaker from the organization) - `false`: Speaker is a customer/prospect. */
						is_rep?: boolean | null;
						/** Name of the speaker. */
						name?: string | null;
					}> | null;
					transcript?: Array<{
						/** Id of the speaker whom transcript paragraph belongs. Use Speakers Array to get more information like email/name based on the 'id' of the speaker. */
						speaker_id?: number | null;
						/** List of timestamps(in seconds) for each word in the `transcript` field. These timestamps are relative to actual (not scheduled) start of the meeting. */
						timestamps?: Array<number> | null;
						/** Actual textual transcript. */
						transcript?: string | null;
					}> | null;
					/** Signed url of the transcription vtt file. */
					transcription_vtt_url?: string | null;
					/** Unique ID of the transcription. */
					uuid?: string | null;
				}> | null;
		  };
	'users.get': {
		active?: string | null;
		is_admin?: boolean | null;
		position?: string | null;
		role?: {
			description?: string | null;
			display_name?: string | null;
			name?: string | null;
			role_type?: string | null;
			uuid?: string | null;
		} | null;
		status?: string | null;
		teams?: string | null;
		user?: {
			email?: string | null;
			first_name?: string | null;
			/** Designates whether this user should be treated as active. Unselect this instead of deleting accounts. */
			is_active?: boolean | null;
			job_function?: string | null;
			last_name?: string | null;
			position?: string | null;
			profile_pic?: string | null;
		} | null;
		uuid?: string | null;
	};
	'users.list': Array<{
		active?: string | null;
		is_admin?: boolean | null;
		position?: string | null;
		role?: {
			description?: string | null;
			display_name?: string | null;
			name?: string | null;
			role_type?: string | null;
			uuid?: string | null;
		} | null;
		status?: string | null;
		teams?: string | null;
		user?: {
			email?: string | null;
			first_name?: string | null;
			/** Designates whether this user should be treated as active. Unselect this instead of deleting accounts. */
			is_active?: boolean | null;
			job_function?: string | null;
			last_name?: string | null;
			position?: string | null;
			profile_pic?: string | null;
		} | null;
		uuid?: string | null;
	}>;
	'webhooks.clearSigningSecret': {
		/** Avoma accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.create': {
		/** The event type this subscription fires on. */
		event_type?: string | null;
		/** Whether the subscription is currently active. */
		is_active?: boolean | null;
		/** Subscription target. `2` = Organization webhook (use this for direct API-key integrations). `1` = Zapier. */
		target_type?: number | null;
		/** HTTPS URL that Avoma will POST the event payload to. */
		target_url?: string | null;
		/** Unique identifier of the subscription. */
		uuid?: string | null;
	};
	'webhooks.delete': {
		/** Avoma accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.getSigningSecret': {
		/** HMAC signing secret used to sign outbound webhook payloads. An empty string means no secret is configured and deliveries will not include the `X-Avoma-Signature` header. */
		signing_secret?: string | null;
	};
	'webhooks.list': {
		/** Total number of subscriptions. */
		count?: number | null;
		results?: Array<{
			/** The event type this subscription fires on. */
			event_type?: string | null;
			/** Whether the subscription is currently active. */
			is_active?: boolean | null;
			/** Subscription target. `2` = Organization webhook (use this for direct API-key integrations). `1` = Zapier. */
			target_type?: number | null;
			/** HTTPS URL that Avoma will POST the event payload to. */
			target_url?: string | null;
			/** Unique identifier of the subscription. */
			uuid?: string | null;
		}> | null;
	};
	'webhooks.rotateSigningSecret': {
		/** HMAC signing secret used to sign outbound webhook payloads. An empty string means no secret is configured and deliveries will not include the `X-Avoma-Signature` header. */
		signing_secret?: string | null;
	};
	'webhooks.setSigningSecret': {
		/** HMAC signing secret used to sign outbound webhook payloads. An empty string means no secret is configured and deliveries will not include the `X-Avoma-Signature` header. */
		signing_secret?: string | null;
	};
};
