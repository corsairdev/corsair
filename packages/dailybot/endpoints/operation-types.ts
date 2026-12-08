// Generated from Dailybot's API reference pages (https://www.dailybot.com/developers/api/,
// fetched as Markdown 2026-12-08; Dailybot publishes no OpenAPI file); dailybot-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DailybotJsonValue =
	| null
	| boolean
	| number
	| string
	| DailybotJsonValue[]
	| { [key: string]: DailybotJsonValue | undefined };

export const DAILYBOT_OPERATION_IDS = [
	'agentClaim.getLink',
	'agentEmails.send',
	'agentHealth.get',
	'agentHealth.report',
	'agentMessages.list',
	'agentMessages.markRead',
	'agentMessages.send',
	'agentReports.create',
	'agentWebhooks.deregister',
	'agentWebhooks.register',
	'checkinQuestions.create',
	'checkinQuestions.delete',
	'checkinQuestions.reorder',
	'checkinQuestions.update',
	'checkinResponses.create',
	'checkinResponses.list',
	'checkinResponses.replace',
	'checkinResponses.update',
	'checkins.archive',
	'checkins.create',
	'checkins.get',
	'checkins.getDetail',
	'checkins.list',
	'checkins.listPending',
	'checkins.setLabels',
	'checkins.setLabelsMany',
	'checkins.updateConfig',
	'conversations.open',
	'dashboardPreferences.clear',
	'dashboardPreferences.get',
	'dashboardPreferences.save',
	'emails.send',
	'featured.list',
	'featured.set',
	'featured.setMany',
	'formQuestions.create',
	'formQuestions.delete',
	'formQuestions.reorder',
	'formQuestions.update',
	'formResponses.create',
	'formResponses.decide',
	'formResponses.delete',
	'formResponses.get',
	'formResponses.list',
	'formResponses.transition',
	'formResponses.update',
	'forms.archive',
	'forms.create',
	'forms.get',
	'forms.list',
	'forms.listOwners',
	'forms.setLabels',
	'forms.setLabelsMany',
	'forms.updateConfig',
	'importantDates.create',
	'importantDates.get',
	'importantDates.list',
	'invitations.cancel',
	'invitations.cancelGuest',
	'invitations.create',
	'invitations.get',
	'invitations.getGuest',
	'invitations.list',
	'invitations.listAll',
	'invitations.listGuests',
	'kudos.boost',
	'kudos.give',
	'kudos.list',
	'kudos.listOrganization',
	'kudos.wallOfFame',
	'labels.archive',
	'labels.create',
	'labels.delete',
	'labels.get',
	'labels.getEntitlement',
	'labels.list',
	'labels.listItems',
	'labels.update',
	'me.get',
	'messages.send',
	'mood.list',
	'mood.track',
	'organization.get',
	'reportChannels.list',
	'savedViews.create',
	'savedViews.delete',
	'savedViews.get',
	'savedViews.list',
	'savedViews.update',
	'teamMembers.add',
	'teamMembers.get',
	'teamMembers.list',
	'teamMembers.remove',
	'teams.get',
	'teams.list',
	'templates.get',
	'templates.list',
	'users.get',
	'users.list',
	'users.update',
	'webhookSubscriptions.create',
	'webhookSubscriptions.sendSample',
	'workflows.create',
	'workflows.delete',
	'workflows.duplicate',
	'workflows.get',
	'workflows.list',
	'workflows.listExecutionLogs',
	'workflows.setLabels',
	'workflows.setLabelsMany',
	'workflows.trigger',
	'workflows.update',
] as const;

export type DailybotOperationId = (typeof DAILYBOT_OPERATION_IDS)[number];

/** A check-in or form question. Dailybot also takes logic and variations here. */
export type DailybotQuestionInput = {
	/** Question type: text, boolean, multiple_choice or numeric. */
	type: string;
	/** The question as people see it. */
	label: string;
	/** Short title used in reports. Required unless the create call sets generate_short_question. */
	short_question?: string;
	/** Marks the question as the blocker question. */
	is_blocker?: boolean;
	/** Choices for a multiple_choice question. */
	options?: Array<DailybotJsonValue>;
};

/** A page of results. */
export type DailybotPage = {
	/** Total number of matching items across all pages. */
	count?: number | null;
	/** URL of the next page, or null on the last page. */
	next?: string | null;
	/** URL of the previous page, or null on the first page. */
	previous?: string | null;
	/** The items on this page. */
	results?: Array<Record<string, DailybotJsonValue>> | null;
};

export type DailybotOperationInputs = {
	'agentClaim.getLink': Record<string, never>;
	'agentEmails.send': {
		/** The agent name. */
		agent_name: string;
		/** Recipient emails; at most 50. */
		to: Array<string>;
		/** Subject (up to 512 characters). */
		subject: string;
		/** HTML body. */
		body_html: string;
		/** Key-value pairs for tracking. */
		metadata?: Record<string, DailybotJsonValue>;
	};
	'agentHealth.get': {
		/** Name of the agent whose health status will be returned. */
		agent_name: string;
	};
	'agentHealth.report': {
		/** The agent name used in every report. */
		agent_name: string;
		/** False when the agent is degraded. */
		ok?: boolean;
		/** Short description of the current state. */
		message?: string;
	};
	'agentMessages.list': {
		/** Name of the agent to list messages for. */
		agent_name: string;
		/** If true, only delivered messages; if false, only undelivered. Omit for all. */
		delivered?: boolean;
		/** Page number (1-indexed). Default: 1. */
		page?: number;
		/** Items per page. Default: 25, max: 100. */
		page_size?: number;
	};
	'agentMessages.markRead': {
		/** UUIDs of the messages the agent has processed (at least one). */
		message_ids: Array<string>;
	};
	'agentMessages.send': {
		/** The agent the message is for (up to 128 characters). */
		agent_name: string;
		/** The message. */
		content: string;
		/** Kind of message. */
		message_type?: 'text' | 'command' | 'system';
		/** Key-value pairs. */
		metadata?: Record<string, DailybotJsonValue>;
		/** When the message expires, ISO 8601. */
		expires_at?: string;
		/** Who sends it. The skill docs also list system, but the public API refuses it (live: 400 "System messages cannot be sent through the public API."). */
		sender_type?: 'human' | 'agent';
		/** Sender name shown to the agent. */
		sender_name?: string;
	};
	'agentReports.create': {
		/** The agent name (up to 128 characters). */
		agent_name: string;
		/** What the agent did, in plain words. */
		content: string;
		/** Structured details of the report. */
		structured?: Record<string, DailybotJsonValue>;
		/** Key-value pairs for tracking. */
		metadata?: Record<string, DailybotJsonValue>;
		/** Marks the report as a milestone. */
		is_milestone?: boolean;
		/** People who worked on it with the agent. */
		co_authors?: Array<string>;
	};
	'agentWebhooks.deregister': {
		/** The agent name. */
		agent_name: string;
	};
	'agentWebhooks.register': {
		/** The agent name. */
		agent_name: string;
		/** HTTPS URL Dailybot POSTs the agent's messages to. */
		webhook_url: string;
		/** Sent back as the X-Webhook-Secret header on each delivery. */
		webhook_secret?: string;
	};
	'checkinQuestions.create': {
		/** Check-in UUID. */
		uuid: string;
		/** Question type: text, boolean, multiple_choice or numeric. */
		type: string;
		/** The question as people see it. */
		label: string;
		/** Short title used in reports. Required unless the create call sets generate_short_question. */
		short_question?: string;
		/** Marks the question as the blocker question. */
		is_blocker?: boolean;
		/** Choices for a multiple_choice question. */
		options?: Array<DailybotJsonValue>;
	};
	'checkinQuestions.delete': {
		/** Check-in UUID. */
		uuid: string;
		/** Question UUID. */
		q_uuid: string;
	};
	'checkinQuestions.reorder': {
		/** Check-in UUID. */
		uuid: string;
		/** Every question UUID of the item, each once, in the new order. */
		question_uuids: Array<string>;
	};
	'checkinQuestions.update': {
		/** Check-in UUID. */
		uuid: string;
		/** Question UUID. */
		q_uuid: string;
		/** Question type: text, boolean, multiple_choice or numeric. */
		type?: string;
		/** The question as people see it. */
		label?: string;
		/** Short title used in reports. Required unless the create call sets generate_short_question. */
		short_question?: string;
		/** Marks the question as the blocker question. */
		is_blocker?: boolean;
		/** Choices for a multiple_choice question. */
		options?: Array<DailybotJsonValue>;
	};
	'checkinResponses.create': {
		/** Check-in UUID. */
		uuid: string;
		/** One answer per question. */
		responses: Array<{
			/** Question UUID. */
			uuid?: string;
			/** Question position, from 0. */
			index: number;
			/** The answer. */
			response: string;
		}>;
		/** Index of the last question answered. */
		last_question_index?: number;
	};
	'checkinResponses.list': {
		/** Check-in UUID. */
		uuid: string;
		/** Inclusive start date (caller's timezone). Default: today. */
		start_date?: string;
		/** Inclusive end date, 23:59:59 in caller's timezone. Default: today. */
		end_date?: string;
		/** Case-insensitive substring search on response content. Max 256 chars. */
		search?: string;
		/** Admin/manager: filter responses to a specific user. Must be a valid UUID (returns 400 invalid_user_identifier otherwise). Member callers are restricted to their own responses regardless of this parameter. */
		user?: string;
		/** Page number (1-indexed). Default: 1. */
		page?: number;
		/** Items per page. Default: 50, max: 200. */
		page_size?: number;
	};
	'checkinResponses.replace': {
		/** Check-in UUID. */
		uuid: string;
		/** One answer per question. */
		responses: Array<{
			/** Question UUID. */
			uuid?: string;
			/** Question position, from 0. */
			index: number;
			/** The answer. */
			response: string;
		}>;
		/** Index of the last question answered. */
		last_question_index?: number;
	};
	'checkinResponses.update': {
		/** Check-in UUID. */
		uuid: string;
		/** One answer per question. */
		responses: Array<{
			/** Question UUID. */
			uuid?: string;
			/** Question position, from 0. */
			index: number;
			/** The answer. */
			response: string;
		}>;
		/** Index of the last question answered. */
		last_question_index?: number;
	};
	'checkins.archive': {
		/** Check-in UUID. */
		uuid: string;
	};
	'checkins.create': {
		/** Check-in name. */
		name: string;
		/** The questions, in order. */
		questions: Array<DailybotQuestionInput>;
		/** Who answers: at least one user or team. */
		participants: {
			/** Users who answer. */
			user_uuids?: Array<string>;
			/** Teams whose members answer. */
			team_uuids?: Array<string>;
		};
		/** When the check-in runs (days, time, time zone). */
		schedule?: Record<string, DailybotJsonValue>;
		/** Report channel ids (reportChannels.list); at most 3. */
		report_channels?: Array<string>;
	};
	'checkins.get': {
		/** Check-in UUID. */
		uuid: string;
	};
	'checkins.getDetail': {
		/** Check-in UUID. */
		uuid: string;
	};
	'checkins.list': {
		/** Page number (1-indexed). Default: 1. */
		page?: number;
		/** Items per page. Default: 50, max: 200. */
		page_size?: number;
		/** Case-insensitive substring search on check-in name. Max 256 chars. */
		search?: string;
		/** Date for context. When provided, used for summary and pending users context. */
		date?: string;
		/** Filter to check-ins belonging to a specific team. */
		team_uuid?: string;
		/** Filter to check-ins associated with a specific user. */
		user_uuid?: string;
		/** Include AI-generated summary in the response. */
		include_summary?: boolean;
		/** Include list of users who have not yet responded. */
		include_pending_users?: boolean;
		/** Comma-separated Label UUIDs (max 50). Returns items that have at least one of the selected Labels (match-any OR within the comma-separated set). Requires Labels entitlement (feature enabled). When list enrichment is temporarily unavailable → 503 dashboard_enrichment_temporarily_unavailable. */
		labels?: string;
		/** Filter by caller's private Featured state: true or false. */
		featured?: boolean;
		/** When true, Featured rows first before pagination. */
		prioritize_featured?: boolean;
	};
	'checkins.listPending': Record<string, never>;
	'checkins.setLabels': {
		/** Check-in UUID. */
		uuid: string;
		/** The labels the item ends up with (replaces its current labels). */
		label_uuids: Array<string>;
	};
	'checkins.setLabelsMany': {
		/** Items to change. */
		entity_uuids: Array<string>;
		/** Labels to add, remove or set. */
		label_uuids: Array<string>;
		/** add, remove, or replace (sets exactly these labels). */
		mode: 'add' | 'remove' | 'replace';
	};
	'checkins.updateConfig': {
		/** Check-in UUID. */
		uuid: string;
		/** Check-in name. */
		name?: string;
		/** When the check-in runs. */
		schedule?: Record<string, DailybotJsonValue>;
		/** Replaces the whole participant set. */
		participants?: {
			user_uuids?: Array<string>;
			team_uuids?: Array<string>;
		};
		/** Who sees the answers, such as everyone. */
		privacy?: string;
		/** Most reminders sent per run. */
		reminders_max_count?: number;
		/** Report channel ids; replaces the current set (at most 3). */
		report_channels?: Array<string>;
	};
	'conversations.open': {
		/** Users to put in the group DM with the Dailybot bot. */
		users_uuids: Array<string>;
	};
	'dashboardPreferences.clear': {
		/** Dashboard surface. */
		surface: 'forms_home' | 'workflows_home' | 'followups_home';
	};
	'dashboardPreferences.get': {
		/** Dashboard surface. */
		surface: 'forms_home' | 'workflows_home' | 'followups_home';
	};
	'dashboardPreferences.save': {
		/** Dashboard surface. */
		surface: 'forms_home' | 'workflows_home' | 'followups_home';
		/** Filter schema version; 1. */
		schema_version?: number;
		/** The filters to save. */
		filters?: Record<string, DailybotJsonValue>;
		/** Legacy name for filters; filters wins when both are sent. */
		payload?: Record<string, DailybotJsonValue>;
	};
	'emails.send': {
		/** Recipient email addresses. */
		to: Array<string>;
		/** Subject line. */
		subject: string;
		/** HTML body. */
		body_html?: string;
		/** Plain-text body. */
		body_text?: string;
	};
	'featured.list': {
		/** Required. One of forms, automations, or checkins. */
		entity_type: 'forms' | 'automations' | 'checkins';
	};
	'featured.set': {
		/** Kind of item. */
		entity_type: 'forms' | 'automations' | 'checkins';
		/** UUID of the form, automation or check-in. */
		entity_uuid: string;
		/** True to feature the item, false to unfeature it. */
		featured: boolean;
	};
	'featured.setMany': {
		/** Kind of item. */
		entity_type: 'forms' | 'automations' | 'checkins';
		/** Items to feature or unfeature. */
		items: Array<{
			/** Item UUID. */
			entity_uuid: string;
			featured: boolean;
		}>;
	};
	'formQuestions.create': {
		/** Form UUID. */
		uuid: string;
		/** Question type: text, boolean, multiple_choice or numeric. */
		type: string;
		/** The question as people see it. */
		label: string;
		/** Short title used in reports. Required unless the create call sets generate_short_question. */
		short_question?: string;
		/** Marks the question as the blocker question. */
		is_blocker?: boolean;
		/** Choices for a multiple_choice question. */
		options?: Array<DailybotJsonValue>;
	};
	'formQuestions.delete': {
		/** Form UUID. */
		uuid: string;
		/** Question UUID. */
		q_uuid: string;
	};
	'formQuestions.reorder': {
		/** Form UUID. */
		uuid: string;
		/** Every question UUID of the item, each once, in the new order. */
		question_uuids: Array<string>;
	};
	'formQuestions.update': {
		/** Form UUID. */
		uuid: string;
		/** Question UUID. */
		q_uuid: string;
		/** Question type: text, boolean, multiple_choice or numeric. */
		type?: string;
		/** The question as people see it. */
		label?: string;
		/** Short title used in reports. Required unless the create call sets generate_short_question. */
		short_question?: string;
		/** Marks the question as the blocker question. */
		is_blocker?: boolean;
		/** Choices for a multiple_choice question. */
		options?: Array<DailybotJsonValue>;
	};
	'formResponses.create': {
		/** Form UUID. */
		uuid: string;
		/** Answers keyed by question UUID: strings, booleans, numbers, or arrays for multiple choice. */
		content: Record<string, DailybotJsonValue>;
		/** Submit as an automation: channel notifications show no submitter. */
		automation?: boolean;
		/** Submit anonymously: notifications show a random name. */
		anonymous?: boolean;
		/** External person behind an automation submission (used only with automation true). */
		guest_user?: {
			full_name?: string;
			email?: string;
		};
		/** Provenance label, such as zapier:feedback-sync (up to 512 characters). */
		submission_source?: string;
	};
	'formResponses.decide': {
		/** Form UUID. */
		uuid: string;
		/** Form response UUID. */
		response_uuid: string;
		/** The decision: approved or denied. */
		action_status: 'approved' | 'denied';
		/** Short comment for the requester; only when the form has approval_flow_comments_enabled (over-limit comments are refused). */
		comment?: string;
	};
	'formResponses.delete': {
		/** Form UUID. */
		uuid: string;
		/** Form response UUID. */
		response_uuid: string;
	};
	'formResponses.get': {
		/** Form UUID. */
		uuid: string;
		/** Form response UUID. */
		response_uuid: string;
	};
	'formResponses.list': {
		/** Form UUID. */
		uuid: string;
		/** Return all responses. Requires VIEW_REPORTS permission on the form. Default: false (own responses only). */
		all?: boolean;
		/** Filter by specific submitter UUID. Requires VIEW_REPORTS permission. Invalid UUIDs return 400 invalid_user_identifier. */
		user?: string;
		/** Full-text search across response content, submitter name, and submitter email. Anonymous member identities are not searchable (privacy). Max 256 chars. */
		search?: string;
		/** Filter by submission origin. Comma-separated, OR semantics. Values: member, anonymous, automation, public. Requires VIEW_REPORTS permission. */
		submission_sources?: string;
		/** Filter by submitter UUIDs. Comma-separated (max 50), OR semantics. Requires VIEW_REPORTS permission. */
		submitter_user_ids?: string;
		/** Approval flow status. One of: pending, approved, denied. Silently ignored if the form has no approval flow. Requires VIEW_REPORTS permission. */
		flow_status?: 'pending' | 'approved' | 'denied';
		/** Workflow state key (e.g. draft, in_review, done). Returns 400 invalid_workflow_state if the form has no workflow. */
		state?: string;
		/** Sort direction. One of: recent (newest first), oldest. Default: recent. */
		order?: 'recent' | 'oldest';
		/** When true, equivalent to order=oldest. Default: false. */
		is_ascend?: boolean;
		/** Filter by creation date range start. Inclusive, caller's timezone. */
		start_date?: string;
		/** Filter by creation date range end. Inclusive, caller's timezone. */
		end_date?: string;
		/** Pagination offset. Default: 0. */
		offset?: number;
		/** Page size. Default: 25, max: 50. */
		limit?: number;
	};
	'formResponses.transition': {
		/** Form UUID. */
		uuid: string;
		/** Form response UUID. */
		response_uuid: string;
		/** Workflow state to move to (one of the response's allowed_transitions). */
		to_state: string;
		/** Note stored with the transition. */
		note?: string;
	};
	'formResponses.update': {
		/** Form UUID. */
		uuid: string;
		/** Form response UUID. */
		response_uuid: string;
		/** Answers (keyed by question UUID, as on create). */
		content?: Record<string, DailybotJsonValue> | Array<DailybotJsonValue>;
		/** Marks the response complete. */
		response_completed?: boolean;
	};
	'forms.archive': {
		/** Form UUID. */
		uuid: string;
	};
	'forms.create': {
		/** Form name (at least 3 characters). */
		name: string;
		/** At least one question. */
		questions: Array<DailybotQuestionInput>;
		/** Report channel ids; at most 3. */
		report_channels?: Array<string>;
		/** Let Dailybot write each short_question. */
		generate_short_question?: boolean;
	};
	'forms.get': {
		/** Form UUID. */
		uuid: string;
	};
	'forms.list': {
		/** Case-insensitive search on form name. Matches system forms and user-created forms. Max 200 chars. */
		search?: string;
		/** Scope filter. One of: all, public, approval, workflow, archived. Default: all org forms. Deprecated value: me — use owner_user_ids with your own UUID instead. */
		filter?: 'all' | 'public' | 'approval' | 'workflow' | 'archived' | 'me';
		/** Filter by form owner UUIDs. Comma-separated (max 50), OR semantics. ANDs with every other param (search, filter, pagination, ordering). Cross-org UUIDs never match. Replaces the deprecated filter=me. */
		owner_user_ids?: string;
		/** Sort field. One of: alphabetical, recent, total. Default: recent. */
		order?: 'alphabetical' | 'recent' | 'total';
		/** Sort direction. true for ascending, false for descending. Default: false. */
		is_ascend?: boolean;
		/** Comma-separated list of extra fields to include. Currently supports: questions (returns each form's questions with UUID, label, type, options). */
		include?: string;
		/** When true, includes archived forms in results. Not needed when using filter=archived. Default: false. */
		include_archived?: boolean;
		/** Filter forms created on or after this date. Inclusive, caller's timezone. */
		start_date?: string;
		/** Filter forms created on or before this date. Inclusive, caller's timezone. */
		end_date?: string;
		/** Pagination offset. Default: 0. */
		offset?: number;
		/** Page size. Default: 25, max: 50. */
		limit?: number;
		/** Comma-separated Label UUIDs (max 50). Returns items that have at least one of the selected Labels (match-any OR within the comma-separated set). Requires Labels entitlement (feature enabled). When list enrichment is temporarily unavailable → 503 dashboard_enrichment_temporarily_unavailable. */
		labels?: string;
		/** Filter by the caller's private Featured state: true or false. */
		featured?: boolean;
		/** When true, Featured rows first; order/is_ascend apply as secondary sort before pagination. */
		prioritize_featured?: boolean;
	};
	'forms.listOwners': {
		/** Case-insensitive search on member name and email. Email is matched server-side for all callers but the email value is only returned to callers with email visibility (admins, managers, team admins). */
		search?: string;
		/** Pagination offset. Default: 0. */
		offset?: number;
		/** Page size. Default: 20, max: 50. */
		limit?: number;
	};
	'forms.setLabels': {
		/** Form UUID. */
		uuid: string;
		/** The labels the item ends up with (replaces its current labels). */
		label_uuids: Array<string>;
	};
	'forms.setLabelsMany': {
		/** Items to change. */
		entity_uuids: Array<string>;
		/** Labels to add, remove or set. */
		label_uuids: Array<string>;
		/** add, remove, or replace (sets exactly these labels). */
		mode: 'add' | 'remove' | 'replace';
	};
	'forms.updateConfig': {
		/** Form UUID. */
		uuid: string;
		/** Form name. */
		name?: string;
		/** Response state machine (states and transitions). */
		workflow?: Record<string, DailybotJsonValue>;
		/** Who may edit the form; replaces the current audience. */
		who_can_edit?: Record<string, DailybotJsonValue>;
		/** Report channel ids; replaces the current set (at most 3). */
		report_channels?: Array<string>;
		/** Opens the form to anyone with its public link. */
		allow_public_responses?: boolean;
	};
	'importantDates.create': {
		/** time_off for PTO or leave; also birthday, anniversary, holiday, reminder or custom. */
		important_date_type:
			| 'time_off'
			| 'birthday'
			| 'anniversary'
			| 'holiday'
			| 'reminder'
			| 'custom';
		/** Title shown in Dailybot, such as Vacation. */
		name: string;
		/** Inclusive start date, YYYY-MM-DD. */
		start_date: string;
		/** Inclusive end date, YYYY-MM-DD (the start date for one day). */
		end_date: string;
		/** True attaches the date to user_uuid; false or left out makes it organization-wide. */
		scope_user?: boolean;
		/** The member the date belongs to. Required when scope_user is true. */
		user_uuid?: string;
		/** Free-form JSON, such as your own calendar event id. */
		metadata?: Record<string, DailybotJsonValue>;
	};
	'importantDates.get': {
		/** Important-date entry UUID (not a user UUID). */
		uuid: string;
	};
	'importantDates.list': {
		/** User UUID whose dates to list. Required. Resolve members via `GET /v1/users/`. */
		uuid: string;
		/** Page number (page-number pagination). */
		page?: number;
		/** Page size (defaults follow the platform page-number pagination). */
		page_size?: number;
	};
	'invitations.cancel': {
		/** Pending invitation id (an integer). */
		id: number;
	};
	'invitations.cancelGuest': {
		/** Pending guest invitation id (an integer). */
		id: number;
	};
	'invitations.create': {
		/** Emails (or chat-platform ids) of the people to invite; at most 100. */
		users_identifiers: Array<string>;
		/** Invite them as guests. */
		is_guest_account_invite?: boolean;
		/** Teams they join on accepting. */
		joinable_team_uuids?: Array<string>;
		/** Check-ins they join on accepting. */
		joinable_followup_uuids?: Array<string>;
	};
	'invitations.get': {
		/** Pending invitation id (an integer). */
		id: number;
	};
	'invitations.getGuest': {
		/** Pending guest invitation id (an integer). */
		id: number;
	};
	'invitations.list': {
		/** Page number, from 1. */
		page?: number;
		/** Items per page. */
		page_size?: number;
	};
	'invitations.listAll': {
		/** Page number, from 1. */
		page?: number;
		/** Items per page. */
		page_size?: number;
	};
	'invitations.listGuests': Record<string, never>;
	'kudos.boost': {
		/** Kudo id (UUID). */
		id: string;
	};
	'kudos.give': {
		/** User UUIDs, emails or external ids. Required unless users_receivers or teams_receivers is set. */
		receivers?: Array<string>;
		/** User UUIDs. */
		users_receivers?: Array<string>;
		/** Team UUIDs; every active member receives it. */
		teams_receivers?: Array<string>;
		/** Kudo message (HTML-safe). */
		content?: string;
		/** Hide the sender. */
		is_anonymous?: boolean;
		/** Send as Dailybot. Ignored for CLI tokens. */
		by_dailybot?: boolean;
		/** Company value UUID to attach. */
		company_value?: string;
		/** Admin only: UUID of the member who gives the kudo. */
		send_as_user?: string;
	};
	'kudos.list': {
		/** Filter type: kudos_received or kudos_given (lowercase). Invalid values return 400 invalid_kudos_filter. */
		filter?: 'kudos_received' | 'kudos_given';
		/** Filter to kudos sent by a specific user. */
		sender_uuid?: string;
		/** Filter to kudos received by a specific user. */
		receiver_uuid?: string;
		/** Inclusive start date (caller's timezone). */
		start_date?: string;
		/** Inclusive end date, 23:59:59 in caller's timezone. */
		end_date?: string;
		/** Case-insensitive substring search on the kudos message. Max 256 chars. */
		search?: string;
		/** Page number (1-indexed). Default: 1. */
		page?: number;
		/** Items per page. Default: 50, max: 200. */
		page_size?: number;
	};
	'kudos.listOrganization': {
		/** Filter type: 'kudos_received' or 'kudos_given' (lowercase). Invalid values return 400 invalid_kudos_filter. */
		filter?: 'kudos_received' | 'kudos_given';
		/** Filter by sender (user who gave the kudo). Must be a valid UUID v4 or the request returns 400 invalid_sender_uuid. */
		sender_uuid?: string;
		/** Filter by receiver (user who received the kudo). Must be a valid UUID v4 or the request returns 400 invalid_receiver_uuid. */
		receiver_uuid?: string;
		/** Timezone-aware inclusive start date (caller's timezone). Preferred over the legacy date_start. */
		start_date?: string;
		/** Timezone-aware inclusive end date, 23:59:59 in caller's timezone. Preferred over the legacy date_end. */
		end_date?: string;
		/** Legacy naive-day start filter (always available). Stacks with start_date if both are provided. */
		date_start?: string;
		/** Legacy naive-day end filter (always available). Stacks with end_date if both are provided. */
		date_end?: string;
		/** Case-insensitive substring match on kudos content. Max 256 chars. */
		search?: string;
		/** Page number (1-indexed). Default: 1. */
		page?: number;
		/** Items per page. Default: 25, max: 100. */
		page_size?: number;
		/** Offset-based pagination (accepted for backward compatibility). */
		offset?: number;
	};
	'kudos.wallOfFame': {
		/** Default: month. */
		period?: 'week' | 'month' | 'quarter' | 'year' | 'all_time';
		team_uuid?: string;
		/** Page number (1-indexed). Default: 1. */
		page?: number;
		/** Items per page. Default: 50, max: 200. */
		page_size?: number;
	};
	'labels.archive': {
		/** Label UUID. */
		label_uuid: string;
	};
	'labels.create': {
		/** Label name, unique per organization (case-insensitive). */
		name: string;
		/** Hex color such as #4F46E5; a system color when left out. */
		color?: string;
		/** Label description. */
		description?: string | null;
	};
	'labels.delete': {
		/** Label UUID. */
		label_uuid: string;
	};
	'labels.get': {
		/** Label UUID. */
		label_uuid: string;
	};
	'labels.getEntitlement': Record<string, never>;
	'labels.list': {
		/** Case-insensitive substring on label name. */
		search?: string;
		/** Filter by creator UUIDs (max 50). */
		owner_user_ids?: string;
		/** When true, list archived labels. Default false. */
		is_archived?: boolean;
		/** Sort field: name, usage, last_applied_at, created_at. Default name. */
		order?: 'name' | 'usage' | 'last_applied_at' | 'created_at';
		/** Sort direction. Default ascending for name. */
		is_ascend?: boolean;
		/** Page size. Default 20, min 1, max 100. */
		limit?: number;
		/** Pagination offset. Default 0. */
		offset?: number;
	};
	'labels.listItems': {
		/** Label UUID. */
		label_uuid: string;
		/** Filter by item type: forms, automations, checkins. */
		type?: 'forms' | 'automations' | 'checkins';
		/** Case-insensitive search on item name. */
		search?: string;
		/** Page size. Default 20, max 100. */
		limit?: number;
		/** Pagination offset. */
		offset?: number;
	};
	'labels.update': {
		/** Label UUID. */
		label_uuid: string;
		/** Label name, unique per organization (case-insensitive). */
		name?: string;
		/** Hex color such as #4F46E5; a system color when left out. */
		color?: string;
		/** Label description. */
		description?: string | null;
		/** Archive or restore the label. */
		is_archived?: boolean;
	};
	'me.get': {
		/** Include email in response. Default false. */
		include_email?: boolean;
	};
	'messages.send': {
		/** User UUIDs, emails or external ids. At least one of target_users, target_channels or target_teams. */
		target_users?: Array<string>;
		/** Channel ids, or {id, channel_type?, thread?} objects. */
		target_channels?: Array<
			| string
			| {
					/** Channel id. */
					id: string;
					channel_type?: string;
					/** Parent message timestamp or id to reply in its thread. */
					thread?: string;
			  }
		>;
		/** Team UUIDs; every member receives it. */
		target_teams?: Array<string>;
		/** Skip people on time off. */
		skip_users_on_time_off?: boolean;
		/** Text (or a small HTML-safe subset). Required unless messages is set. */
		message?: string;
		/** Platform-specific payloads. Required unless message is set. */
		messages?: Array<Record<string, DailybotJsonValue>>;
		/** HTTPS image URL to attach. */
		image_url?: string;
		/** Echoed in callback bodies. */
		metadata?: Record<string, DailybotJsonValue>;
		/** Id from an earlier send: re-sending it within 72 hours edits that message. */
		bot_message_id?: string;
		/** Up to 10 replies posted under the message. */
		thread_responses?: Array<{
			message: string;
		}>;
		/** Slack, admin only: UUID of the member whose name and avatar the message uses. */
		send_as_user?: string;
		/** Up to 25 buttons. */
		buttons?: Array<{
			/** Text on the button (up to 40 characters). */
			label: string;
			/** Replaces label after the click (up to 40 characters). */
			label_after_click?: string;
			/** `link` opens url; `interactive` runs one callback. */
			button_type: 'link' | 'interactive';
			/** HTTPS URL a link button opens. Required for link buttons. */
			url?: string;
			/** Echoed in the click callback (up to 2000 characters). Required for interactive buttons. */
			value?: string;
			/** HTTPS URL Dailybot POSTs a signed button_click (and modal_submit) event to. */
			callback_url?: string;
			/** Opens a modal on click; pairs with callback_url or callback_workflow. */
			modal_body?: {
				/** Modal title. */
				title: string;
				/** Submit button label; "Submit" by default. */
				submit_label?: string;
				/** 1 to 10 blocks. */
				blocks: Array<{
					/** Block kind. */
					type: 'text' | 'input' | 'divider';
					/** Display text (text blocks). */
					text?: string;
					/** Field name (input blocks): lowercase letters, digits and underscores. */
					name?: string;
					/** Field label (input blocks). */
					label?: string;
					multiline?: boolean;
					required?: boolean;
					placeholder?: string;
					max_length?: number;
					default?: string;
				}>;
			};
			/** Form UUID to open (internal callback). */
			callback_form?: string;
			/** A Dailybot command run as the clicker (internal callback). */
			callback_command?: string;
			/** An AI prompt run as the clicker, using their quota (internal callback). */
			callback_prompt?: string;
			/** UUID of an active api_trigger workflow to fire (internal callback). */
			callback_workflow?: string;
			/** Auto-reply shown to the clicker. */
			response?: {
				/** Auto-reply shown to the clicker. */
				message: string;
				/** Nested buttons, same shape. */
				buttons?: Array<Record<string, DailybotJsonValue>>;
				/** Replace the source message. */
				replace_original?: boolean;
				/** Slack only. */
				ephemeral?: boolean;
			};
			/** Static credentials added to the callback POST (only with callback_url). Write-only. */
			callback_auth?: {
				type: 'bearer' | 'basic' | 'custom_header';
				token?: string;
				username?: string;
				password?: string;
				header_name?: string;
				header_value?: string;
			};
			/** Default true. False keeps the button clickable. */
			destroy_button?: boolean;
			/** Legacy per-platform overrides. */
			platform_settings?: Record<string, DailybotJsonValue>;
			/** Free-form opaque payload. */
			payload?: Record<string, DailybotJsonValue>;
		}>;
		/** Slack-only identity and ephemeral overrides. */
		platform_settings?: {
			bot_username?: string;
			bot_icon_url?: string;
			bot_icon_emoji?: string;
			/** With target_users: visible only to them (Slack). */
			is_ephemeral?: boolean;
		};
	};
	'mood.list': {
		/** Only this user's entries. */
		user_uuid?: string;
		/** Start date, YYYY-MM-DD. */
		date_start?: string;
		/** End date, YYYY-MM-DD. */
		date_end?: string;
		/** Number of results; 250 by default and at most. */
		limit?: number;
		/** Pagination offset. */
		offset?: number;
	};
	'mood.track': {
		/** Mood from 1 (very low) to 5 (excellent). */
		score: number;
		/** Note about the mood. */
		note?: string;
		/** YYYY-MM-DD; today when left out. */
		date?: string;
	};
	'organization.get': Record<string, never>;
	'reportChannels.list': {
		/** Prefix filter by channel name */
		name?: string;
		/** Max channels to return */
		limit?: number;
	};
	'savedViews.create': {
		/** Dashboard surface. */
		surface: 'forms_home' | 'workflows_home' | 'followups_home';
		/** View name. */
		name: string;
		/** Filter schema version; 1. */
		schema_version?: number;
		/** The filters to save. */
		filters?: Record<string, DailybotJsonValue>;
		/** Legacy name for filters; filters wins when both are sent. */
		payload?: Record<string, DailybotJsonValue>;
	};
	'savedViews.delete': {
		/** Saved view UUID. */
		view_uuid: string;
	};
	'savedViews.get': {
		/** Saved view UUID. */
		view_uuid: string;
	};
	'savedViews.list': {
		/** Filter by surface. */
		surface?: 'forms_home' | 'workflows_home' | 'followups_home';
	};
	'savedViews.update': {
		/** Saved view UUID. */
		view_uuid: string;
		/** View name. */
		name?: string;
		/** The filters to save. */
		filters?: Record<string, DailybotJsonValue>;
		/** Legacy name for filters; filters wins when both are sent. */
		payload?: Record<string, DailybotJsonValue>;
	};
	'teamMembers.add': {
		/** Team UUID. */
		team_uuid: string;
		/** UUID of the user to add. */
		user_uuid: string;
		/** Role in the team; member by default. */
		role?: 'member' | 'lead';
	};
	'teamMembers.get': {
		/** Team UUID. */
		team_uuid: string;
		/** User UUID. */
		user_uuid: string;
	};
	'teamMembers.list': {
		/** Team UUID. */
		team_uuid: string;
	};
	'teamMembers.remove': {
		/** Team UUID. */
		team_uuid: string;
		/** User UUID. */
		user_uuid: string;
	};
	'teams.get': {
		/** Team UUID. */
		uuid: string;
	};
	'teams.list': {
		/** Number of results; 250 by default. */
		limit?: number;
		/** Pagination offset. */
		offset?: number;
	};
	'templates.get': {
		/** Template UUID. */
		id: string;
	};
	'templates.list': {
		/** Render placeholders inline. */
		render_special_vars?: boolean;
		/** Only templates for this check-in. */
		followup_id?: string;
	};
	'users.get': {
		/** User UUID. */
		uuid: string;
		/** Include the email field. */
		include_email?: boolean;
	};
	'users.list': {
		/** Filter by name, email, or external ID (case-insensitive). */
		search?: string;
		/** If set, return only active users. */
		only_active?: boolean;
		/** Include email in each user object. */
		include_email?: boolean;
		/** Page number (page-number pagination). */
		page?: number;
		/** Page size (default 20, max 100). */
		page_size?: number;
	};
	'users.update': {
		/** User UUID. */
		uuid: string;
		/** User's first name. */
		first_name?: string;
		/** User's last name. */
		last_name?: string;
		/** IANA time zone such as America/New_York. */
		timezone?: string;
		/** Custom key-value metadata for the user. */
		metadata?: Record<string, DailybotJsonValue>;
	};
	'webhookSubscriptions.create': {
		/** HTTPS URL that receives the events. */
		url: string;
		/** Event types, such as FOLLOWUPS_DAILY_FINISHED or FORMS_RESPONSE_CREATED. */
		subscriptions: Array<string>;
	};
	'webhookSubscriptions.sendSample': {
		/** Event type to send a sample of, such as FORMS_RESPONSE_CREATED. */
		event_type: string;
		/** HTTPS URL that receives the sample. */
		url: string;
	};
	'workflows.create': {
		/** Workflow name. */
		name: string;
		/** Whether it runs; true by default. */
		is_active?: boolean;
		/** api_trigger (fired by workflows.trigger or a button), event, schedule or manual. */
		trigger_type: string;
		/** Trigger settings; depends on trigger_type ({} for api_trigger). */
		trigger_config: Record<string, DailybotJsonValue>;
		/** Steps to run, such as {type: "send_message", target_type, target_uuid, message}. */
		actions: Array<Record<string, DailybotJsonValue>>;
	};
	'workflows.delete': {
		/** Workflow UUID. */
		uuid: string;
	};
	'workflows.duplicate': {
		/** Workflow UUID. */
		uuid: string;
		/** Name of the copy. */
		name?: string;
	};
	'workflows.get': {
		/** Workflow UUID. */
		uuid: string;
	};
	'workflows.list': {
		/** Case-insensitive substring search on workflow name. Max 256 chars. */
		search?: string;
		/** Inclusive start date (caller's timezone). */
		start_date?: string;
		/** Inclusive end date, 23:59:59 in caller's timezone. */
		end_date?: string;
		/** Page number (1-indexed). Default: 1. */
		page?: number;
		/** Items per page. Default: 25, max: 100. */
		page_size?: number;
		/** Offset-based pagination (accepted for backward compatibility). */
		offset?: number;
		/** Comma-separated Label UUIDs (max 50). Returns items that have at least one of the selected Labels (match-any OR within the comma-separated set). Requires Labels entitlement (feature enabled). When list enrichment is temporarily unavailable → 503 dashboard_enrichment_temporarily_unavailable. */
		labels?: string;
		/** Filter by caller's private Featured state: true or false. */
		featured?: boolean;
		/** When true, Featured rows first before pagination. */
		prioritize_featured?: boolean;
	};
	'workflows.listExecutionLogs': {
		/** Workflow UUID. */
		uuid: string;
		/** Start date, YYYY-MM-DD. */
		date_start?: string;
		/** End date, YYYY-MM-DD. */
		date_end?: string;
		/** success, failure or pending. */
		status?: 'success' | 'failure' | 'pending';
		/** Number of results; 50 by default. */
		limit?: number;
	};
	'workflows.setLabels': {
		/** Workflow UUID. */
		uuid: string;
		/** The labels the item ends up with (replaces its current labels). */
		label_uuids: Array<string>;
	};
	'workflows.setLabelsMany': {
		/** Items to change. */
		entity_uuids: Array<string>;
		/** Labels to add, remove or set. */
		label_uuids: Array<string>;
		/** add, remove, or replace (sets exactly these labels). */
		mode: 'add' | 'remove' | 'replace';
	};
	'workflows.trigger': {
		/** Workflow UUID. */
		uuid: string;
		/** Free-form JSON (up to 8 KiB) the steps read as {{trigger.body.*}}. */
		payload?: Record<string, DailybotJsonValue>;
	};
	'workflows.update': {
		/** Workflow UUID. */
		uuid: string;
		/** Workflow name. */
		name?: string;
		/** Whether it runs. */
		is_active?: boolean;
		/** Trigger type. */
		trigger_type?: string;
		/** Trigger settings. */
		trigger_config?: Record<string, DailybotJsonValue>;
		/** Steps to run; replaces the current list. */
		actions?: Array<Record<string, DailybotJsonValue>>;
	};
};

export type DailybotOperationOutputs = {
	'agentClaim.getLink': {
		/** Link the human opens to claim the organization. */
		claim_url?: string | null;
		/** When the link expires (ISO 8601, UTC). */
		expires_at?: string | null;
	};
	'agentEmails.send':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'agentHealth.get': {
		agent_name?: string | null;
		/** Healthy|unhealthy|stale */
		status?: string | null;
		/** ISO 8601 */
		last_check_at?: string | null;
		history?: Array<DailybotJsonValue> | null;
		pending_messages?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'agentHealth.report':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'agentMessages.list': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'agentMessages.markRead':
		| {
				/** How many messages were marked read. */
				updated?: number | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'agentMessages.send':
		| {
				/** Uuid; same value as uuid, kept for backward compatibility */
				id?: string | null;
				/** Uuid */
				uuid?: string | null;
				agent_name?: string | null;
				content?: string | null;
				message_type?: string | null;
				sender_type?: string | null;
				sender_name?: string | null;
				metadata?: Record<string, DailybotJsonValue> | null;
				delivered?: boolean | null;
				delivered_via?: string | null;
				/** ISO 8601 */
				delivered_at?: string | null;
				/** ISO 8601 */
				created_at?: string | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'agentReports.create':
		| {
				agent_avatar?: string | null;
				url?: string | null;
				pending_messages?: Array<Record<string, DailybotJsonValue>> | null;
				/** Uuid; same value as uuid, kept for backward compatibility */
				id?: string | null;
				/** Uuid */
				uuid?: string | null;
				agent_name?: string | null;
				content?: string | null;
				structured?: Record<string, DailybotJsonValue> | null;
				metadata?: Record<string, DailybotJsonValue> | null;
				is_milestone?: boolean | null;
				co_authors?: Array<DailybotJsonValue> | null;
				/** ISO 8601 */
				created_at?: string | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'agentWebhooks.deregister': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'agentWebhooks.register':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkinQuestions.create':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkinQuestions.delete': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'checkinQuestions.reorder':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkinQuestions.update':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkinResponses.create':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkinResponses.list': DailybotPage;
	'checkinResponses.replace':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkinResponses.update':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkins.archive': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'checkins.create':
		| {
				id?: string | null;
				name?: string | null;
				schedule?: Record<string, DailybotJsonValue> | null;
				questions?: Array<DailybotJsonValue> | null;
				participants?: Record<string, DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkins.get': Record<string, DailybotJsonValue>;
	'checkins.getDetail': {
		id?: string | null;
		schedule?: Record<string, DailybotJsonValue> | null;
		questions?: Array<DailybotJsonValue> | null;
		participants?: Record<string, DailybotJsonValue> | null;
		report_channels?: Array<DailybotJsonValue> | null;
	};
	'checkins.list': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'checkins.listPending': {
		/** How many check-ins wait for your answer. */
		count?: number | null;
		/** The check-ins that wait for your answer today. */
		pending_checkins?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'checkins.setLabels':
		| {
				uuid?: string | null;
				labels?: Array<Record<string, DailybotJsonValue>> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkins.setLabelsMany':
		| {
				updated?: number | null;
				results?: Array<DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'checkins.updateConfig':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.open':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'dashboardPreferences.clear': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'dashboardPreferences.get': {
		/** Forms_home | workflows_home | followups_home */
		surface?: string | null;
		schema_version?: number | null;
		filters?: Record<string, DailybotJsonValue> | null;
		/** ISO-8601 */
		updated_at?: string | null;
	};
	'dashboardPreferences.save':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'emails.send':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'featured.list': {
		/** Forms | automations | checkins */
		entity_type?: string | null;
		/** Array<string (uuid)> */
		entity_uuids?: Array<string> | null;
	};
	'featured.set':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'featured.setMany':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'formQuestions.create':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'formQuestions.delete': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'formQuestions.reorder':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'formQuestions.update':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'formResponses.create':
		| {
				/** Uuid */
				uuid?: string | null;
				/** Uuid */
				form?: string | null;
				/** Question UUID → answer value */
				content?: Record<string, DailybotJsonValue> | null;
				response_completed?: boolean | null;
				has_issue?: boolean | null;
				blockers_status?: string | null;
				is_anonymous?: boolean | null;
				/** True when submitted as automation */
				is_dailybot_bot?: boolean | null;
				/** True when guest identity was recorded */
				is_guest_user?: boolean | null;
				/** { full_name, email } when guest identity exists */
				guest_user?: Record<string, DailybotJsonValue> | null;
				/** Provenance label from metadata */
				submission_source?: string | null;
				/** ISO 8601 */
				created_at?: string | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'formResponses.decide':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'formResponses.delete': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'formResponses.get': {
		/** Uuid */
		uuid?: string | null;
		/** Uuid */
		form?: string | null;
		content?: Array<DailybotJsonValue> | null;
		current_state?: string | null;
		allowed_transitions?: Array<string> | null;
		response_completed?: boolean | null;
		has_issue?: boolean | null;
		blockers_status?: string | null;
		is_anonymous?: boolean | null;
		is_dailybot_bot?: boolean | null;
		is_guest_user?: boolean | null;
		/** { full_name, email } */
		guest_user?: Record<string, DailybotJsonValue> | null;
		submission_source?: string | null;
		/** Approval status: approved, denied, or null (pending/no flow) */
		flow_status?: string | null;
		/** ISO 8601 */
		created_at?: string | null;
		/** ISO 8601 */
		updated_at?: string | null;
	};
	'formResponses.list': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'formResponses.transition':
		| {
				/** Uuid */
				uuid?: string | null;
				/** Uuid */
				form?: string | null;
				current_state?: string | null;
				allowed_transitions?: Array<string> | null;
				content?: Array<DailybotJsonValue> | null;
				/** ISO 8601 */
				updated_at?: string | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'formResponses.update':
		| {
				/** Uuid */
				uuid?: string | null;
				/** Uuid */
				form?: string | null;
				content?: Array<DailybotJsonValue> | null;
				current_state?: string | null;
				allowed_transitions?: Array<string> | null;
				response_completed?: boolean | null;
				/** ISO 8601 */
				updated_at?: string | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'forms.archive': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'forms.create':
		| {
				/** Uuid */
				uuid?: string | null;
				name?: string | null;
				questions?: Array<DailybotJsonValue> | null;
				report_channels?: Array<DailybotJsonValue> | null;
				public_url?: string | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'forms.get': {
		/** Uuid */
		uuid?: string | null;
		name?: string | null;
		is_active?: boolean | null;
		collect_responses_anonymously?: boolean | null;
		privacy?: string | null;
		approval_flow_comments_enabled?: boolean | null;
		labels?: Array<Record<string, DailybotJsonValue>> | null;
		/** Caller-private Featured state */
		is_featured?: boolean | null;
		questions?: Array<DailybotJsonValue> | null;
		workflow?: Record<string, DailybotJsonValue> | null;
		/** ISO 8601 */
		created_at?: string | null;
	};
	'forms.list': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'forms.listOwners': DailybotPage & {
		/** Array<{ uuid, full_name, image, role, email (conditional; present only for admin/manager/team-admin-scoped callers) }> */
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'forms.setLabels':
		| {
				uuid?: string | null;
				labels?: Array<Record<string, DailybotJsonValue>> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'forms.setLabelsMany':
		| {
				updated?: number | null;
				results?: Array<DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'forms.updateConfig':
		| {
				id?: string | null;
				name?: string | null;
				questions?: Array<DailybotJsonValue> | null;
				workflow?: Record<string, DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'importantDates.create':
		| {
				/** Created entry ID. */
				uuid?: string | null;
				/** Echo of the title. */
				name?: string | null;
				/** Echo of the type (for time off: `time_off`). */
				important_date_type?: string | null;
				/** Inclusive start date. */
				start_date?: string | null;
				/** Inclusive end date. */
				end_date?: string | null;
				/** Small user object when `scope_user` was true; otherwise null. */
				user?: Record<string, DailybotJsonValue> | null;
				/** Server-set flag for the entry. */
				is_specific_date?: boolean | null;
				/** Stored metadata, if any. */
				metadata?: Record<string, DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'importantDates.get': {
		/** Important-date entry ID. */
		uuid?: string | null;
		/** Title / label. */
		name?: string | null;
		/** `time_off`|`birthday`|`anniversary`|`holiday`|`reminder`|`custom`. */
		important_date_type?: string | null;
		/** Inclusive start date. */
		start_date?: string | null;
		/** Inclusive end date. */
		end_date?: string | null;
		/** User object when scoped to a member; `null` for org-wide dates. */
		user?: Record<string, DailybotJsonValue> | null;
		/** Whether the entry is a one-off specific date. */
		is_specific_date?: boolean | null;
		/** Optional free-form metadata. */
		metadata?: Record<string, DailybotJsonValue> | null;
	};
	'importantDates.list': DailybotPage & {
		/** Important-date objects for this page (see fields on each row). */
		results?: Array<{
			/** Important-date entry ID. */
			uuid?: string | null;
			/** Title / label of the date entry. */
			name?: string | null;
			/** One of: `time_off`, `birthday`, `anniversary`, `holiday`, `reminder`, `custom`. */
			important_date_type?: string | null;
			/** Inclusive start date. */
			start_date?: string | null;
			/** Inclusive end date. */
			end_date?: string | null;
			/** Small user object when the date is user-scoped; `null` for organization-wide dates. */
			user?: Record<string, DailybotJsonValue> | null;
			/** Whether the entry is treated as a one-off specific date. */
			is_specific_date?: boolean | null;
			/** Optional free-form metadata (for example calendar sync IDs). */
			metadata?: Record<string, DailybotJsonValue> | null;
		}> | null;
	};
	'invitations.cancel': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.cancelGuest': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.create':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'invitations.get': Record<string, DailybotJsonValue>;
	'invitations.getGuest': Record<string, DailybotJsonValue>;
	'invitations.list': DailybotPage;
	'invitations.listAll': DailybotPage;
	'invitations.listGuests': Record<string, DailybotJsonValue>;
	'kudos.boost':
		| {
				id?: string | null;
				boosts?: number | null;
				boosted_by?: Array<Record<string, DailybotJsonValue>> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'kudos.give':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'kudos.list': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'kudos.listOrganization': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'kudos.wallOfFame': DailybotPage;
	'labels.archive':
		| {
				uuid?: string | null;
				name?: string | null;
				is_archived?: boolean | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'labels.create':
		| {
				uuid?: string | null;
				name?: string | null;
				color?: string | null;
				description?: string | null;
				is_archived?: boolean | null;
				usage?: Record<string, DailybotJsonValue> | null;
				permissions?: Record<string, DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'labels.delete': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'labels.get': {
		uuid?: string | null;
		name?: string | null;
		color?: string | null;
		description?: string | null;
		is_archived?: boolean | null;
		usage?: Record<string, DailybotJsonValue> | null;
		created_by?: Record<string, DailybotJsonValue> | null;
		/** String (ISO 8601) | null */
		last_applied_at?: string | null;
		permissions?: Record<string, DailybotJsonValue> | null;
	};
	'labels.getEntitlement': {
		entitled?: boolean | null;
		feature?: string | null;
		/** Feature_not_enabled | guest_not_allowed | organization_ */
		reason?: string | null;
		is_guest?: boolean | null;
		can_create?: boolean | null;
		can_manage_all?: boolean | null;
		can_hard_delete?: boolean | null;
		/** Same as can_create when entitled */
		can_manage?: boolean | null;
	};
	'labels.list': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'labels.listItems': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'labels.update':
		| {
				uuid?: string | null;
				name?: string | null;
				color?: string | null;
				is_archived?: boolean | null;
				usage?: Record<string, DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'me.get': {
		/** Your user UUID. */
		uuid?: string | null;
		full_name?: string | null;
		image?: string | null;
		/** Your role, such as admin, manager or member. */
		role?: string | null;
		is_active?: boolean | null;
		bot_enabled?: boolean | null;
		timezone?: string | null;
		occupation?: string | null;
		birth_date?: string | null;
		/** Your chat-platform identity. */
		chat_platform_data?: {
			/** Your user id on the chat platform. */
			user_external_id?: string | null;
			/** Enterprise grid id on Slack; null elsewhere. */
			external_grid_id?: string | null;
		} | null;
		/** Working days, 1 (Monday) to 7. */
		work_days?: Array<number> | null;
		timeoff_start?: string | null;
		timeoff_end?: string | null;
		hour_init_work?: string | null;
		hour_end_work?: string | null;
		language?: string | null;
		/** Chat platform. */
		platform?: string | null;
		organization?: Record<string, DailybotJsonValue> | null;
		user?: string | null;
		/** Your organization UUID (organization.get uuid). */
		organization_uuid?: string | null;
		organization_name?: string | null;
		/** Your email; only with include_email true. */
		email?: string | null;
	};
	'messages.send':
		| {
				/** The ID you sent, or a server-generated `$db/<uuid>`. Reuse within 72h to edit. */
				bot_message_id?: string | null;
				/** IDs of thread replies (only when `thread_responses` was sent). Each can be edited the same way as `bot_message_id`. */
				thread_responses?: Array<string> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'mood.list': DailybotPage;
	'mood.track':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'organization.get': {
		/** Organization UUID: store it as the webhook organization_id. */
		uuid?: string | null;
		image?: string | null;
		/** Chat platform. */
		platform?: string | null;
		/** The organization's chat-platform link. */
		chat_platform_data?: {
			/** Whether the chat-platform link is active. */
			is_active?: boolean | null;
			/** Workspace or tenant id on the chat platform. */
			organization_external_id?: string | null;
			/** Linked chat-platform teams. */
			organization_external_teams?: Array<DailybotJsonValue> | null;
			/** Enterprise grid id on Slack; null elsewhere. */
			external_grid_id?: string | null;
		} | null;
		supported_domains?: Array<string> | null;
		has_email_password_enabled?: boolean | null;
		name?: DailybotJsonValue | null;
		slug?: DailybotJsonValue | null;
		plan?: DailybotJsonValue | null;
		chat_platform?: DailybotJsonValue | null;
		timezone?: DailybotJsonValue | null;
		language?: DailybotJsonValue | null;
		daily_reports_enabled?: DailybotJsonValue | null;
		kudos_enabled?: DailybotJsonValue | null;
		mood_enabled?: DailybotJsonValue | null;
		created_at?: DailybotJsonValue | null;
	};
	'reportChannels.list': {
		channels?: Array<DailybotJsonValue> | null;
		total?: number | null;
	};
	'savedViews.create':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'savedViews.delete': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'savedViews.get': {
		/** Uuid */
		uuid?: string | null;
		surface?: string | null;
		name?: string | null;
		schema_version?: number | null;
		filters?: Record<string, DailybotJsonValue> | null;
		/** ISO-8601 */
		created_at?: string | null;
		/** ISO-8601 */
		updated_at?: string | null;
	};
	'savedViews.list': {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'savedViews.update':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'teamMembers.add':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'teamMembers.get': Record<string, DailybotJsonValue>;
	'teamMembers.list': Record<string, DailybotJsonValue>;
	'teamMembers.remove': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': Record<string, DailybotJsonValue>;
	'teams.list': DailybotPage;
	'templates.get': Record<string, DailybotJsonValue>;
	'templates.list': DailybotPage;
	'users.get': Record<string, DailybotJsonValue>;
	'users.list': DailybotPage;
	'users.update':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'webhookSubscriptions.create':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'webhookSubscriptions.sendSample':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.create':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.delete': {
		/** Dailybot accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.duplicate':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.get': Record<string, DailybotJsonValue>;
	'workflows.list': DailybotPage & {
		results?: Array<Record<string, DailybotJsonValue>> | null;
	};
	'workflows.listExecutionLogs': DailybotPage;
	'workflows.setLabels':
		| {
				uuid?: string | null;
				labels?: Array<Record<string, DailybotJsonValue>> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.setLabelsMany':
		| {
				updated?: number | null;
				results?: Array<DailybotJsonValue> | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.trigger':
		| {
				/** Human-readable acceptance message */
				detail?: string | null;
				/** Uuid; the triggered workflow */
				workflow_uuid?: string | null;
				/** Always true on 202; the run is queued, not executed inline */
				queued?: boolean | null;
		  }
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.update':
		| Record<string, DailybotJsonValue>
		| {
				/** Dailybot accepted the call; it answered with no body. */ success: true;
		  };
};
