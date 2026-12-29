// Generated from Pylon's OpenAPI spec (https://docs.usepylon.com/pylon-docs/llms.txt (API reference pages, one OpenAPI block per operation),
// fetched 2026-12-08); pylon-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type PylonJsonValue =
	| null
	| boolean
	| number
	| string
	| PylonJsonValue[]
	| { [key: string]: PylonJsonValue | undefined };

export const PYLON_OPERATION_IDS = [
	'accountActivities.create',
	'accountActivities.list',
	'accountActivities.listEmails',
	'accountFiles.list',
	'accountFiles.upload',
	'accountHighlights.create',
	'accountHighlights.delete',
	'accountHighlights.update',
	'accountNotebooks.createNote',
	'accountNotebooks.listNotes',
	'accountRelationships.create',
	'accountRelationships.delete',
	'accountRelationships.list',
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.merge',
	'accounts.search',
	'accounts.update',
	'accounts.updateMany',
	'activityTypes.list',
	'articleFeedback.list',
	'articles.create',
	'articles.delete',
	'articles.get',
	'articles.list',
	'articles.requestReview',
	'articles.update',
	'attachments.create',
	'auditLogs.list',
	'auditLogs.search',
	'broadcasts.createDraft',
	'broadcasts.get',
	'callRecordings.create',
	'callRecordings.delete',
	'callRecordings.get',
	'callRecordings.search',
	'callRecordings.update',
	'collections.create',
	'collections.delete',
	'collections.get',
	'collections.list',
	'collections.update',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.merge',
	'contacts.search',
	'contacts.sendPortalInvitation',
	'contacts.update',
	'customFields.create',
	'customFields.createSelectOption',
	'customFields.deleteSelectOption',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'customFields.updateSelectOption',
	'customObjects.create',
	'customObjects.delete',
	'customObjects.get',
	'customObjects.list',
	'customObjects.search',
	'customObjects.update',
	'customObjects.updateMany',
	'emailSuppressions.delete',
	'emailSuppressions.list',
	'featureRequests.addEvidence',
	'featureRequests.create',
	'featureRequests.delete',
	'featureRequests.get',
	'featureRequests.linkExternalIssue',
	'featureRequests.merge',
	'featureRequests.search',
	'featureRequests.setPortalVisibility',
	'featureRequests.update',
	'issueGroups.addChildren',
	'issueGroups.create',
	'issueGroups.removeChild',
	'issueStatuses.list',
	'issues.create',
	'issues.createAiResponse',
	'issues.createNote',
	'issues.createThread',
	'issues.delete',
	'issues.get',
	'issues.linkExternalIncident',
	'issues.linkExternalIssues',
	'issues.list',
	'issues.listFollowers',
	'issues.listSurveyResponses',
	'issues.listThreads',
	'issues.listVoiceCalls',
	'issues.markSpam',
	'issues.merge',
	'issues.reply',
	'issues.saveDraftReply',
	'issues.search',
	'issues.snooze',
	'issues.update',
	'issues.updateFollowers',
	'issues.updateMany',
	'knowledgeBaseThemes.get',
	'knowledgeBaseThemes.publish',
	'knowledgeBaseThemes.updateDraft',
	'knowledgeBases.get',
	'knowledgeBases.list',
	'macroGroups.list',
	'macros.create',
	'macros.delete',
	'macros.get',
	'macros.list',
	'macros.update',
	'me.get',
	'messages.addReaction',
	'messages.delete',
	'messages.get',
	'messages.list',
	'messages.redact',
	'messages.removeReaction',
	'messages.update',
	'milestones.create',
	'milestones.delete',
	'milestones.get',
	'milestones.search',
	'milestones.update',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.search',
	'projects.update',
	'routeRedirects.create',
	'routeRedirects.delete',
	'routeRedirects.list',
	'surveys.get',
	'surveys.list',
	'surveys.listResponses',
	'surveys.search',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.search',
	'tags.update',
	'taskComments.create',
	'taskComments.delete',
	'taskComments.list',
	'taskComments.update',
	'taskStatuses.list',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.linkExternalIssue',
	'tasks.linkIssue',
	'tasks.list',
	'tasks.search',
	'tasks.update',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.update',
	'ticketForms.get',
	'ticketForms.list',
	'ticketForms.submit',
	'trainingData.create',
	'trainingData.deleteDocuments',
	'trainingData.get',
	'trainingData.list',
	'trainingData.uploadContent',
	'trainingData.uploadFiles',
	'userRoles.list',
	'userStatuses.list',
	'users.get',
	'users.invite',
	'users.list',
	'users.search',
	'users.update',
] as const;

export type PylonOperationId = (typeof PYLON_OPERATION_IDS)[number];

export type PylonArticleTranslationInputInput = {
	/** The translated HTML body of the article. Required unless body_markdown is set. */
	body_html?: string;
	/** The translated body of the article in markdown, instead of body_html. */
	body_markdown?: string;
	/** The language code of the translation, for example `fr`, `pt-br`, or `zh-cn`. See https://docs.usepylon.com/pylon-docs/knowledge-base/translations. */
	language: string;
	/** The translated title of the article. */
	title: string;
};

export type PylonArticleVisibilityConfigInput = {
	/** AI agent access control. Defaults to inherit from the parent scope when omitted. */
	ai_agent_access?: 'inherit' | 'none' | 'specific_agents';
	/** List of AI agent IDs that may access this resource when ai_agent_access is set to "specific_agents". */
	allowed_agent_ids?: Array<string>;
	customer_visibility_condition?: PylonFilterInput;
	/** Read-only. True when the article's customer visibility condition cannot be expressed in the API filter format. The condition still applies, but customer_visibility_condition is omitted. */
	customer_visibility_condition_unsupported?: boolean;
	/** The visibility setting. */
	visibility?: 'public' | 'customer' | 'internal_only';
};

export type PylonBroadcastLeftOutAccountInput = {
	account_id: string;
	reason: string;
};

export type PylonChannelInput = {
	/** The ID of the channel. If this is a Microsoft Teams channel, the ID must be in the format of `{team_id}|{channel_id}`. */
	channel_id?: string;
	/** The human-readable name of the channel. On account create or update, it is saved only for channels from a custom issue source and ignored for all other sources. */
	channel_name?: string;
	/** The direct URL to the channel in its source app, if available. */
	channel_url?: string;
	/** Whether this is an internal channel (e.g., a triage channel) as opposed to a customer-facing channel. */
	is_internal?: boolean;
	/** Whether this channel is the primary channel for the account. */
	is_primary?: boolean;
	mirror_to?: PylonMirrorChannelInput;
	/** The channel source. This can be any supported integration source, or a custom issue source's slug or ID. A custom issue source ID is stored and returned as the source's slug. */
	source?: string;
};

export type PylonCollectionVisibilityConfigInput = {
	/** AI agent access control. Defaults to inherit from the parent scope when omitted. */
	ai_agent_access?: 'inherit' | 'none' | 'specific_agents';
	/** List of AI agent IDs that may access this resource when ai_agent_access is set to "specific_agents". */
	allowed_agent_ids?: Array<string>;
	/** The visibility setting. */
	visibility?: 'public' | 'customer' | 'internal_only';
};

export type PylonCreateCallRecordingMessageRequestInput = {
	/** When the message starts, in milliseconds from start_time. Must be zero or greater. */
	message_at_ms?: number;
	/** What the speaker said. Must not be empty. */
	message_content: string;
	/** The speaker's email. Must appear in participant_emails or match primary_user_email (case-insensitive). Each message needs speaker_email, speaker_name, or both. */
	speaker_email?: string;
	/** The speaker's display name. Each message needs speaker_email, speaker_name, or both. */
	speaker_name?: string;
};

/** Recipient information for notes posted to an internal email thread. Provide at least one address across to_emails, cc_emails, and bcc_emails. Recipients are not inferred from the thread. */
export type PylonCreateIssueNoteEmailInfoInput = {
	/** The blind-carbon-copy recipients of the email. */
	bcc_emails?: Array<string>;
	/** The carbon-copy recipients of the email. */
	cc_emails?: Array<string>;
	/** The primary recipients of the email. */
	to_emails?: Array<string>;
};

/** Recipient information for replies to email conversations. Provide at least one address across to_emails, cc_emails, and bcc_emails. Recipients are not inferred from the referenced message. */
export type PylonCreateIssueReplyEmailInfoInput = {
	/** The blind-carbon-copy recipients of the email reply. */
	bcc_emails?: Array<string>;
	/** The carbon-copy recipients of the email reply. */
	cc_emails?: Array<string>;
	/** The primary recipients of the email reply. */
	to_emails?: Array<string>;
};

export type PylonCustomFieldDefinitionSelectOptionInput = {
	/** The AI description of the option. This is used to help the AI understand when to select this option. */
	ai_description?: string;
	/** The label of the option. */
	label?: string;
	/** The slug of the option. */
	slug?: string;
};

/** A custom field value to set. Custom fields not listed in a write request are left unchanged. */
export type PylonCustomFieldValueInput = {
	/** The slug of the custom field. */
	slug?: string;
	/** The value of the custom field. Only to be used for single-valued custom fields. If unset, the custom field will be unset. If the custom field is a select field, the value must be the select option slug, which you can find from the GET /custom-fields endpoint. If the custom field is a… */
	value?: string;
	/** The values of the custom field. Only to be used for multi-valued custom fields (ex. multiselect). Replaces the full selection; it does not add to or remove from the existing values. If unset, the custom field will be unset. If the custom field is a multiselect field, the values must be the… */
	values?: Array<string>;
};

export type PylonCustomSourceInfoInput = {
	/** The timestamp of when the message was created in the external system. (RFC3339) */
	created_at?: string;
	/** The external ID of this message in the custom system. Unique per custom source: retrying a reply with the same external_id on the same issue returns the existing message instead of creating a duplicate. */
	external_id: string;
	/** Arbitrary metadata to store with the message. */
	metadata?: Record<string, PylonJsonValue>;
};

/** Specifies if/how communication will be delivered to the customer. You can configure the issue to contact the requester via email, Slack, in-app chat, SMS, WhatsApp, make it available only in the customer portal, or keep it internal. If an external destination is specified, a message with the… */
export type PylonDestinationMetadataInput = {
	/** The ID of the chat widget app to use for in-app chat. */
	chat_widget_app_id?: string;
	/** The destination type of the issue. Can be "email", "slack", "in_app_chat", "customer_portal", "sms", "whatsapp", or "internal". Required when destination_metadata is provided. Use "customer_portal" for a customer-visible issue with no external delivery; Customer Portal must be enabled for the… */
	destination:
		| 'slack'
		| 'email'
		| 'in_app_chat'
		| 'customer_portal'
		| 'internal'
		| 'sms'
		| 'whatsapp';
	/** The email that emails to the requester will be sent from. You must configure an email app in Pylon with this address. */
	email?: string;
	/** Emails that will be BCCed on emails to the requester. */
	email_bccs?: Array<string>;
	/** Emails that will be CCed on emails to the requester. */
	email_ccs?: Array<string>;
	/** The Pylon phone number to send SMS from, in E.164 format. Required if destination is "sms" unless from_sms_phone_number_id is provided. */
	from_sms_phone_number?: string;
	/** The ID of the Pylon phone number to send SMS from. Required if destination is "sms" unless from_sms_phone_number is provided. Deprecated: Use from_sms_phone_number instead. */
	from_sms_phone_number_id?: string;
	/** The configured WhatsApp phone number to send messages from. Required if destination is "whatsapp" unless whatsapp_app_id is provided. The number is normalized and used to resolve the WhatsApp app within the organization. */
	from_whatsapp_phone_number?: string;
	/** The ID of the Slack channel to start the conversation in, as returned in the account's `channels[].channel_id`. Only valid when destination is "slack". Must be a non-internal Slack channel connected to the issue's account. Defaults to the account's primary Slack channel. */
	slack_channel_id?: string;
	/** The ID of the WhatsApp app to send messages from. Required if destination is "whatsapp" unless from_whatsapp_phone_number is provided. Deprecated: Use from_whatsapp_phone_number instead. */
	whatsapp_app_id?: string;
	/** The language of the WhatsApp message template to use. Required if destination is "whatsapp". */
	whatsapp_message_template_language?: string;
	/** The name of the WhatsApp message template to use. Required if destination is "whatsapp". */
	whatsapp_message_template_name?: string;
};

export type PylonExternalIDInput = {
	/** The external ID. Must be unique per object type (ex. account). */
	external_id?: string;
	/** The label of the external ID. Must be unique per object. */
	label?: string;
};

export type PylonFilterInput = {
	/** The field for this filter. For allowed fields, see the documentation for the specific endpoint you are using. For non-compound filters (any operators other than "and", "or", or "not"), field must be set, along with either value or values, depending on the operator. */
	field?: string;
	/** The operator for this filter. Required unless related_object is set. */
	operator?:
		| 'equals'
		| 'not_equals'
		| 'contains'
		| 'does_not_contain'
		| 'in'
		| 'not_in'
		| 'and'
		| 'or'
		| 'not'
		| 'time_is_after'
		| 'time_is_before'
		| 'time_range'
		| 'string_contains'
		| 'string_does_not_contain'
		| 'is_set'
		| 'is_unset'
		| 'greater_than'
		| 'less_than'
		| 'greater_than_or_equals'
		| 'less_than_or_equals'
		| 'includes_all_of'
		| 'starts_with'
		| 'ends_with'
		| 'time_is_in_last'
		| 'time_is_not_in_last'
		| 'time_is_in_next'
		| 'time_is_not_in_next'
		| 'includes_exactly'
		| 'belongs_to'
		| 'not_belongs_to';
	related_object?: PylonFilterRelatedObjectInput;
	/** Sub-filters for this filter. Valid only when operator is "and", "or", or "not"; "not" takes exactly one subfilter. The maximum allowed depth for a tree of filters is 5, counting the top-level filter. */
	subfilters?: Array<PylonFilterInput>;
	/** The value for this filter. Used by single-valued operators: "equals", "not_equals", "contains", "does_not_contain", "string_contains", "string_does_not_contain", "starts_with", "ends_with", "time_is_after", "time_is_before", "time_is_in_last", "time_is_not_in_last", "time_is_in_next",… */
	value?: string;
	/** The values for this filter. Used by multi-valued operators: "in", "not_in", "includes_all_of", "includes_exactly", "belongs_to", and "not_belongs_to". For "time_range", set to [start, end]. */
	values?: Array<string>;
};

export type PylonFilterRelatedObjectInput = {
	/** The slug of a relationship custom field to follow. Returned when reading stored filters, such as ticket form conditions; search filters don't accept it yet. */
	custom_field?: string;
	filter: PylonFilterInput;
	/** The built-in relationship to follow, such as "account". Each search endpoint lists the relationships its filter accepts. Exactly one of relationship and custom_field is set. */
	relationship?: string;
};

export type PylonMirrorChannelInput = {
	/** The ID of the channel. If this is a Microsoft Teams channel, the ID must be in the format of `{team_id}|{channel_id}`. */
	channel_id?: string;
	/** The channel source. This can be any supported integration source. */
	source?: string;
};

export type PylonSearchAccountsSortInput = {
	/** The field to sort by. */
	field:
		| 'name'
		| 'created_at'
		| 'last_customer_activity_at'
		| 'last_vendor_activity_at'
		| 'issue_count_last_90_days';
	/** The sort direction. Defaults to desc. */
	order?: 'asc' | 'desc';
};

export type PylonSearchIssuesSortInput = {
	/** The field to sort by. response_breach_time uses the latest issue-level response SLA (first response, next reply, or follow-up); resolution_breach_time uses the latest issue-level resolution SLA. Issues without a breach time sort last in either direction. Use asc for earliest deadlines first. */
	field:
		| 'created_at'
		| 'updated_at'
		| 'latest_message_time'
		| 'response_breach_time'
		| 'resolution_breach_time';
	/** The sort direction. Defaults to desc. */
	order?: 'asc' | 'desc';
};

export type PylonSubmitTicketFormFieldInput = {
	/** The field slug returned by GET /ticket-forms/{id}. */
	slug: string;
	/** The submitted value for a single-value field. */
	value?: string;
	/** The submitted values for a multi-value field, or HTTPS URLs for a file-upload field. File-upload URLs are copied into durable Pylon storage before the submission is persisted. */
	values?: Array<string>;
};

export type PylonTaskStatusInput = string;

export type PylonTeamAssignmentConfigurationInputInput = {
	/** The slugs of the user statuses members must show to be assigned. See GET /user-statuses. A non-empty list takes precedence over only_assign_if_user_active; an empty list clears the allow-list so only_assign_if_user_active decides. */
	assignable_user_statuses?: Array<string>;
	/** How issues are routed to team members. Setting schedule routes from this team's own schedule, so the team must already have one or be given one in the same request. */
	assignment_method?: 'routing' | 'schedule' | 'manual';
	/** Whether issues are only assigned to members with an Active status. Setting this without assignable_user_statuses clears any status allow-list. */
	only_assign_if_user_active?: boolean;
	/** Whether assignment replaces an existing assignee. */
	override_existing_assignee?: boolean;
};

export type PylonTeamScheduleBlockInputInput = {
	/** The days this block covers, for example ["monday","tuesday"]. Required unless recurrence is daily, which covers every day. */
	days?: Array<string>;
	/** When the block ends, as HH:MM in the schedule's timezone. An end at or before the start means the next day, so 22:00 to 10:00 is an overnight shift and 00:00 to 00:00 is a full day. A block cannot run longer than 24 hours. */
	end_time: string;
	/** How often the block repeats. Defaults to weekly. A block recurs indefinitely; to change a rotation, send the new set of blocks. */
	recurrence?: 'weekly' | 'biweekly' | 'daily';
	/** When the block starts, as HH:MM in the schedule's timezone. */
	start_time: string;
	/** The ID of the sub-team that receives issues during this block. Must already be a sub-team of the team that owns the schedule. */
	team_id?: string;
	/** The ID of the team member who receives issues during this block. Exactly one of user_id or team_id is required. */
	user_id?: string;
	/** Which of the two alternating weeks a biweekly block falls on, 0 or 1. */
	week_offset?: number;
};

export type PylonTeamScheduleInputInput = {
	/** Who receives issues and when. If provided, the schedule's blocks will be updated to be exactly the given blocks. */
	blocks?: Array<PylonTeamScheduleBlockInputInput>;
	/** The IANA timezone the block start times are read in. Defaults to America/Los_Angeles. */
	timezone?: string;
};

export type PylonUpdateContactEmailInput = {
	/** The email address. */
	email: string;
	/** Whether this is the primary email address. */
	is_primary?: boolean;
};

export type PylonUpdateCustomFieldRequirementInput = {
	filter?: PylonFilterInput;
	/** Must be false. A requirement whose conditions can't be expressed as an API filter can't be saved through the API; edit it in the app. */
	filter_unsupported?: boolean;
	/** When the custom field is required. "required_for_closed" requires it when closing an issue (only issues that match filter, when set), and "required_under_certain_conditions" requires it on issues that match filter, which is then required. Both are only supported on issue fields, issue and… */
	setting:
		| 'not_required'
		| 'required'
		| 'required_for_closed'
		| 'required_under_certain_conditions';
};

export type PylonUpdateKnowledgeBaseThemeAssetInput = {
	/** The type of theme asset. One of article, collection, css, footer, header, homepage, not_found, or scripts. */
	asset_type: string;
	/** The complete replacement content for the asset. */
	content: string;
};

export type PylonVisibilityInputInput = {
	/** Team IDs who can access the resource. Required when type is "team" or "users_and_teams". */
	team_ids?: Array<string>;
	/** The visibility type: "org" (entire organization), "user" (specific users), "team" (specific teams), or "users_and_teams" (specific users and teams). */
	type: 'org' | 'user' | 'team' | 'users_and_teams';
	/** User IDs who can access the resource. Required when type is "user" or "users_and_teams". */
	user_ids?: Array<string>;
};

export type PylonAPICustomObject = {
	/** When the object was created. */
	created_at?: string | null;
	/** Custom field values keyed by field slug. Relationship-typed fields are excluded here and returned in the `relations` field instead. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The ID of the custom object. */
	id?: string | null;
	/** The name of the custom object. */
	name?: string | null;
	/** Relationships from this object to other objects, sourced from relationship-typed custom fields. */
	relations?: Array<PylonAPIObjectRelation> | null;
	/** The type slug of the custom object. */
	type?: string | null;
	/** When the object was last updated. */
	updated_at?: string | null;
};

export type PylonAPIObjectRelation = {
	/** The ID of the related object. */
	object_id?: string | null;
	/** The type of the related object (e.g. "account", "contact", "issue"). */
	object_type?: string | null;
};

export type PylonAccount = {
	/** The IDs of accounts associated with this partner that the caller can read. Present only for partner accounts; an empty array indicates no visible associated accounts. */
	associated_account_ids?: Array<string> | null;
	/** Channels associated with the account. */
	channels?: Array<PylonChannel> | null;
	/** The creation time of the account. */
	created_at?: string | null;
	crm_settings?: PylonCRMSettings | null;
	/** Custom fields associated with the account. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The primary domain of the account. */
	domain?: string | null;
	/** The list of domains associated with the account. */
	domains?: Array<string> | null;
	/** External IDs associated with the account. */
	external_ids?: Array<PylonExternalID> | null;
	/** The ID of the account. */
	id?: string | null;
	/** Whether the account is disabled. */
	is_disabled?: boolean | null;
	/** The time of the latest customer activity. */
	latest_customer_activity_time?: string | null;
	/** The time of the latest vendor activity. */
	latest_vendor_activity_time?: string | null;
	/** The logo URL of the account. */
	logo_url?: string | null;
	/** The name of the account. */
	name?: string | null;
	owner?: PylonMiniUser | null;
	/** The ID of this account's parent account, or null if it has no parent. */
	parent_account_id?: string | null;
	/** The primary domain of the account. */
	primary_domain?: string | null;
	/** The IDs of the subaccounts belonging to this account. */
	subaccount_ids?: Array<string> | null;
	/** Tags associated with the account. */
	tags?: Array<string> | null;
	/** The type of the account. Known values: `customer`, `internal`, `community`, `partner`. This list is not exhaustive. */
	type?: string | null;
	/** The time the account was last updated. */
	updated_at?: string | null;
};

export type PylonAccountFile = {
	/** When the file was uploaded, in RFC 3339 format. */
	created_at?: string | null;
	/** The file's MIME type. */
	file_type?: string | null;
	/** The ID of the file. */
	id?: string | null;
	/** The file name. */
	name?: string | null;
	/** When the file was last replaced or renamed, in RFC 3339 format. */
	updated_at?: string | null;
	/** The URL to download the file from. */
	url?: string | null;
};

export type PylonAccountHighlight = {
	/** The ID of the account this highlight belongs to. */
	account_id?: string | null;
	/** The HTML content of the highlight. */
	content_html?: string | null;
	/** The timestamp of when the highlight was created. */
	created_at?: string | null;
	/** The timestamp of when the highlight expires, if set. */
	expires_at?: string | null;
	/** The ID of the account highlight. */
	id?: string | null;
	/** The timestamp of when the highlight was last updated. */
	updated_at?: string | null;
};

export type PylonAccountNotebookNote = {
	/** The ID of the account that the note belongs to. */
	account_id?: string | null;
	/** The ID of the notebook block that contains the note. */
	block_id?: string | null;
	/** The HTML content of the note. */
	content_html?: string | null;
	/** The creation time of the note in RFC3339 format. */
	created_at?: string | null;
	/** The ID of the user who created the note, if available. */
	created_by_user_id?: string | null;
	/** The ID of the note. */
	id?: string | null;
	/** The optional title of the note. */
	title?: string | null;
	/** The last update time of the note in RFC3339 format. */
	updated_at?: string | null;
};

export type PylonAccountRelationship = {
	/** The ID of the account on the child or client side of the relationship. */
	child_account_id?: string | null;
	/** The creation time of the relationship. */
	created_at?: string | null;
	/** The ID of the relationship. */
	id?: string | null;
	/** The ID of the account on the parent or partner side of the relationship. */
	parent_account_id?: string | null;
	/** The ID of the related parent or partner account. */
	related_object_id?: string | null;
	/** The relationship type. One of "parent_account" or "partner_account". */
	relationship_type?: string | null;
	/** The time the relationship was last updated. */
	updated_at?: string | null;
};

export type PylonActiveTimeByUser = {
	/** The user's active time on the issue in seconds. */
	active_time_seconds?: number | null;
	/** The user's business-hours active time on the issue in seconds. */
	business_hours_active_time_seconds?: number | null;
	/** The ID of the user who spent the time. */
	user_id?: string | null;
};

export type PylonActivityType = {
	/** The icon url of the activity type. */
	icon_url?: string | null;
	/** The ID of the activity type. */
	id?: string | null;
	/** The label of the activity type. */
	label?: string | null;
	/** The slug of the activity type. */
	slug?: string | null;
};

export type PylonActor = {
	contact?: PylonMiniContact | null;
	user?: PylonMiniUser | null;
};

export type PylonAddIssueFollowersResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonFollower> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonArticle = {
	approval_info?: PylonArticleApprovalInfo | null;
	/** The ID of the user who authored the article. */
	author_user_id?: string | null;
	/** The ID of the collection this article belongs to, if any. */
	collection_id?: string | null;
	/** The time the article was created. */
	created_at?: string | null;
	/** The current draft content of the article in HTML. This is the latest version, which may differ from the published version. */
	current_draft_content_html?: string | null;
	/** The current draft content of the article in markdown. This is the latest version, which may differ from the published version. */
	current_draft_content_markdown?: string | null;
	/** The current published content of the article in HTML. */
	current_published_content_html?: string | null;
	/** The current published content of the article in markdown. */
	current_published_content_markdown?: string | null;
	/** The ID of the article. */
	id?: string | null;
	/** The identifier of the article */
	identifier?: string | null;
	/** IsPublished indicates if the article is published. */
	is_published?: boolean | null;
	/** Whether the article is accessible only via a direct link. */
	is_unlisted?: boolean | null;
	/** The time the article content was last edited. */
	last_edited_at?: string | null;
	/** The last published at time of the article. */
	last_published_at?: string | null;
	/** The slug of the article. */
	slug?: string | null;
	/** Tags assigned to the article. */
	tags?: Array<PylonTag> | null;
	/** The name of the article. */
	title?: string | null;
	/** The URL of the article. */
	url?: string | null;
	visibility_config?: PylonArticleVisibilityConfig | null;
};

export type PylonArticleApprovalInfo = {
	/** The time a review was requested. Null if no review has been requested. */
	requested_at?: string | null;
	/** The time the current review decision was made. Null if no review decision has been made. */
	reviewed_at?: string | null;
	/** The ID of the user who made the current review decision. Null if no review decision has been made. */
	reviewed_by_user_id?: string | null;
	/** The approval status. Possible values: needs_review, changes_requested, approved. */
	status?: string | null;
};

export type PylonArticleFeedback = {
	/** The ID of the article that received the feedback. */
	article_id?: string | null;
	/** The optional comment submitted with the feedback. */
	comment?: string | null;
	/** The ID of the feedback submission. */
	id?: string | null;
	/** The ID of the knowledge base containing the article. */
	knowledge_base_id?: string | null;
	/** The feedback score, from 1 (very unhelpful) to 5 (very helpful). */
	score?: number | null;
	/** The time the feedback was submitted, in RFC 3339 format. */
	submitted_at?: string | null;
	submitter?: PylonActor | null;
	/** The time the feedback was last updated, in RFC 3339 format. */
	updated_at?: string | null;
};

export type PylonArticleVisibilityConfig = {
	/** AI agent access control. Defaults to inherit from the parent scope when omitted. */
	ai_agent_access?: string | null;
	/** List of AI agent IDs that may access this resource when ai_agent_access is set to "specific_agents". */
	allowed_agent_ids?: Array<string> | null;
	customer_visibility_condition?: PylonFilter | null;
	/** Read-only. True when the article's customer visibility condition cannot be expressed in the API filter format. The condition still applies, but customer_visibility_condition is omitted. */
	customer_visibility_condition_unsupported?: boolean | null;
	/** The visibility setting. */
	visibility?: string | null;
};

export type PylonAttachment = {
	/** The description of the attachment. */
	description?: string | null;
	/** The ID of the attachment. */
	id?: string | null;
	/** The name of the attachment. */
	name?: string | null;
	/** The URL of the attachment. */
	url?: string | null;
};

export type PylonAuditLog = {
	/** The action that was performed. */
	action?: string | null;
	/** The time at which the action happened. */
	action_happened_at?: string | null;
	/** The ID of the contact who performed the action, if applicable. */
	actor_contact_id?: string | null;
	/** The ID of the user who performed the action, if applicable. */
	actor_user_id?: string | null;
	/** Key-value attributes associated with the audit log. */
	attributes?: Record<string, string> | null;
	/** The time at which the audit log was created. */
	created_at?: string | null;
	/** The ID of the audit log. */
	id?: string | null;
	/** The link associated with the audit log, if applicable. */
	link?: string | null;
	/** Additional metadata associated with the audit log. The structure varies based on the action type. */
	metadata?: Record<string, PylonJsonValue> | null;
	/** The ID of the object that the audit log is for. */
	object_id?: string | null;
	/** The type of object that the audit log is for. */
	object_type?: string | null;
	/** The source of the audit log. */
	source?: string | null;
};

/** recurring/series steps, branching, enrollment rules, and dynamic audience rules are not exposed. */
export type PylonBroadcast = {
	/** Explicitly selected account IDs. Does not expand dynamic audiences or channel IDs. */
	account_ids?: Array<string> | null;
	/** Explicitly selected contact IDs. Does not expand dynamic audiences. */
	contact_ids?: Array<string> | null;
	created_at?: string | null;
	/** Delivery channel, such as email, channel (Slack/Teams), or telegram. Clients must tolerate additional delivery methods. */
	delivery_method?: string | null;
	id?: string | null;
	/** Exclusion reasons for accounts the caller can read. */
	left_out_accounts?: Array<PylonBroadcastLeftOutAccount> | null;
	/** Parent message HTML. For recurring/series broadcasts this does not describe every step. */
	message_html?: string | null;
	name?: string | null;
	/** Next campaign kickoff, when set. Does not describe the recurrence rules. */
	next_kickoff_at?: string | null;
	owner_id?: string | null;
	/** Scheduled time for a one-off broadcast, when set. */
	scheduled_for?: string | null;
	/** Campaign kind: send_once, recurring, or series. Clients must tolerate additional kinds. */
	send_method?: string | null;
	sender_email_app_id?: string | null;
	sent_at?: string | null;
	/** Current lifecycle state, such as draft, scheduled, pending, sent, error, active, or paused. Clients must tolerate additional states. */
	state?: string | null;
	subject?: string | null;
	/** Last modification time; not a concurrency token. */
	updated_at?: string | null;
	/** Editor link for an unscheduled draft; detail link otherwise. */
	url?: string | null;
};

export type PylonBroadcastLeftOutAccount = {
	account_id?: string | null;
	reason?: string | null;
};

export type PylonBulkIssueResult = {
	/** The issues the operation was not applied to, with the reason for each. */
	skipped_issues?: Array<PylonSkippedIssue> | null;
	/** The issues the operation was applied to. */
	succeeded_issue_ids?: Array<string> | null;
};

export type PylonCRMDetails = {
	/** The ID of the CRM for that source. */
	id?: string | null;
	/** The source of the CRM. */
	source?: string | null;
};

export type PylonCRMSettings = {
	/** List of all CRM details for the account. */
	details?: Array<PylonCRMDetails> | null;
};

export type PylonCSATResponse = {
	/** The comment of the CSAT response. */
	comment?: string | null;
	/** The score of the CSAT response. */
	score?: number | null;
};

export type PylonCallRecording = {
	/** The account ID associated with the call recording. */
	account_id?: string | null;
	/** The calendar event ID associated with the call recording. */
	calendar_event_id?: string | null;
	/** The creation time of the call recording in RFC3339 format. */
	created_at?: string | null;
	/** Custom fields associated with the call recording. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The duration of the call recording in milliseconds. */
	duration_ms?: number | null;
	/** The end time of the call recording in RFC3339 format. */
	end_time?: string | null;
	/** The external ID of the call recording from the source system. */
	external_id?: string | null;
	/** The ID of the call recording. */
	id?: string | null;
	/** The participant emails of the call recording. */
	participant_emails?: Array<string> | null;
	/** The source of the call recording (e.g. fathom, gong, grain, granola, custom_call_recorder). */
	source?: string | null;
	/** The start time of the call recording in RFC3339 format. */
	start_time?: string | null;
	/** The summary of the call recording. */
	summary?: string | null;
	/** The title of the call recording. */
	title?: string | null;
	/** The last update time of the call recording in RFC3339 format. */
	updated_at?: string | null;
	/** The URL of the call recording. */
	url?: string | null;
};

export type PylonChannel = {
	/** The ID of the channel. If this is a Microsoft Teams channel, the ID must be in the format of `{team_id}|{channel_id}`. */
	channel_id?: string | null;
	/** The human-readable name of the channel. On account create or update, it is saved only for channels from a custom issue source and ignored for all other sources. */
	channel_name?: string | null;
	/** The direct URL to the channel in its source app, if available. */
	channel_url?: string | null;
	/** Whether this is an internal channel (e.g., a triage channel) as opposed to a customer-facing channel. */
	is_internal?: boolean | null;
	/** Whether this channel is the primary channel for the account. */
	is_primary?: boolean | null;
	mirror_to?: PylonMirrorChannel | null;
	/** The channel source. This can be any supported integration source, or a custom issue source's slug or ID. A custom issue source ID is stored and returned as the source's slug. */
	source?: string | null;
};

export type PylonCollection = {
	/** The created at time of the collection. */
	created_at?: string | null;
	/** The description of the collection. */
	description?: string | null;
	/** The icon of the collection. */
	icon?: string | null;
	/** The ID of the collection. */
	id?: string | null;
	/** The ID of the parent collection. */
	parent_collection_id?: string | null;
	/** The slug of the collection. */
	slug?: string | null;
	/** The name of the collection. */
	title?: string | null;
	visibility_config?: PylonCollectionVisibilityConfig | null;
};

export type PylonCollectionVisibilityConfig = {
	/** AI agent access control. Defaults to inherit from the parent scope when omitted. */
	ai_agent_access?: string | null;
	/** List of AI agent IDs that may access this resource when ai_agent_access is set to "specific_agents". */
	allowed_agent_ids?: Array<string> | null;
	/** The visibility setting. */
	visibility?: string | null;
};

export type PylonContact = {
	account?: PylonMiniAccount | null;
	/** Avatar URL of the contact. */
	avatar_url?: string | null;
	/** Custom field values associated with the contact. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The primary email of the contact, if it exists. */
	email?: string | null;
	/** The list of all emails of the contact. */
	emails?: Array<string> | null;
	/** External IDs associated with the contact. */
	external_ids?: Array<PylonExternalID> | null;
	/** The ID of the contact. */
	id?: string | null;
	/** Integration user IDs linking this contact to external systems. */
	integration_user_ids?: Array<PylonIntegrationUserID> | null;
	/** The name of the contact. */
	name?: string | null;
	/** The list of all phone numbers of the contact. */
	phone_numbers?: Array<string> | null;
	/** Portal role slug assigned to the contact. For backwards compatibility. Known values: `no_access`, `member`, `admin`. This list is not exhaustive. */
	portal_role?: string | null;
	/** The ID of the custom portal role assigned to the contact. */
	portal_role_id?: string | null;
	/** The primary phone number of the contact, if it exists. */
	primary_phone_number?: string | null;
	/** The time the contact was last updated. Omitted for Patchwork requests. */
	updated_at?: string | null;
};

export type PylonCreateAccountHighlightResponseBody = {
	data?: PylonAccountHighlight | null;
	request_id?: string | null;
};

export type PylonCreateAccountNotebookNoteResponseBody = {
	data?: PylonAccountNotebookNote | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateAccountRelationshipResponseBody = {
	data?: PylonAccountRelationship | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateAccountResponseBody = {
	data?: PylonAccount | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateActivityResponseBody = {
	data?: PylonCreateActivityResponseData | null;
	request_id?: string | null;
};

export type PylonCreateActivityResponseData = {
	success?: boolean | null;
};

export type PylonCreateArticleResponseBody = {
	data?: PylonArticle | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateAttachmentResponseBody = {
	data?: PylonAttachment | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateBroadcastDraftResponseBody = {
	data?: PylonCreateBroadcastDraftResult | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateBroadcastDraftResult = {
	/** Number of selected account or contact IDs, not a delivery count. */
	audience_count?: number | null;
	delivery_method?: string | null;
	id?: string | null;
	owner_id?: string | null;
	/** True when the original broadcast was returned. No edits or sends occurred. */
	reused?: boolean | null;
	/** Current campaign kind, including changes made in the editor since creation. */
	send_method?: string | null;
	/** Current lifecycle state. Clients must tolerate additional states. */
	state?: string | null;
	/** Editor link for a draft, or detail link if the original broadcast has progressed. */
	url?: string | null;
	warning?: string | null;
};

export type PylonCreateCallRecordingResponseBody = {
	data?: PylonCallRecording | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateCollectionResponseBody = {
	data?: PylonCollection | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateContactResponseBody = {
	data?: PylonContact | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateCustomFieldResponseBody = {
	data?: PylonCustomFieldDefinition | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateCustomFieldSelectOptionResponseBody = {
	data?: PylonCustomFieldDefinitionSelectOption | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateCustomObjectResponseBody = {
	data?: PylonAPICustomObject | null;
	request_id?: string | null;
};

export type PylonCreateFeatureRequestEvidenceResponseBody = {
	data?: PylonFeatureRequestEvidence | null;
	request_id?: string | null;
};

export type PylonCreateFeatureRequestResponseBody = {
	data?: PylonFeatureRequest | null;
	request_id?: string | null;
};

export type PylonCreateIssueAIResponseResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
	/** The HTML content of the AI response. */
	response_html?: string | null;
	/** Whether the AI was able to answer the question. */
	response_valid?: boolean | null;
};

export type PylonCreateIssueDraftReplyResponseBody = {
	data?: PylonCreateIssueDraftReplyResponseData | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateIssueDraftReplyResponseData = {
	/** The ID of the draft. */
	id?: string | null;
	/** The ID of the issue. */
	issue_id?: string | null;
	/** Whether the endpoint created or updated the draft. Known values: `created`, `updated`. This list is not exhaustive. */
	status?: string | null;
	/** The time the draft was last updated. */
	updated_at?: string | null;
	/** The ID of the Pylon user who owns and can see the draft. */
	user_id?: string | null;
};

export type PylonCreateIssueGroupResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateIssueNoteResponseBody = {
	data?: PylonCreateIssueNoteResponseData | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateIssueNoteResponseData = {
	/** The ID of the message. */
	id?: string | null;
	/** The ID of the issue. */
	issue_id?: string | null;
};

export type PylonCreateIssueReplyResponseBody = {
	data?: PylonCreateIssueReplyResponseData | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateIssueReplyResponseData = {
	/** The ID of the message. */
	id?: string | null;
	/** The ID of the issue. */
	issue_id?: string | null;
};

export type PylonCreateIssueResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateIssueThreadResponseBody = {
	data?: PylonIssueThread | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateMacroResponseBody = {
	data?: PylonMacro | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateMilestoneResponseBody = {
	data?: PylonMilestone | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateProjectResponseBody = {
	data?: PylonProject | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateRouteRedirectResponseBody = {
	data?: PylonRouteRedirect | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateTagResponseBody = {
	data?: PylonTag | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateTaskCommentResponseBody = {
	data?: PylonTaskComment | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateTaskResponseBody = {
	data?: PylonTask | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateTeamResponseBody = {
	data?: PylonTeam | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonCreateTrainingDataResponseBody = {
	data?: PylonTrainingData | null;
	request_id?: string | null;
};

export type PylonCustomActivity = {
	/** The ID of the account that the activity belongs to. */
	account_id?: string | null;
	activity_type?: PylonActivityType | null;
	/** The HTML content displayed in the activity. */
	body_html?: string | null;
	/** The ID of the contact who performed the activity, if applicable. */
	contact_id?: string | null;
	/** The creation time of the activity in RFC3339 format. */
	created_at?: string | null;
	/** The timestamp (RFC3339) when the activity happened. */
	happened_at?: string | null;
	/** The ID of the activity. */
	id?: string | null;
	/** The link associated with the activity. */
	link?: string | null;
	/** The text displayed for the activity link. */
	link_text?: string | null;
	/** The last update time of the activity in RFC3339 format. */
	updated_at?: string | null;
	/** The ID of the user who performed the activity, if applicable. */
	user_id?: string | null;
};

export type PylonCustomFieldActor = {
	/** "user" for a change made by a user, "system" for an automated change, such as AI-generated option descriptions, and "unknown" for a change made before authors were recorded. Known values: `user`, `system`, `unknown`. This list is not exhaustive. */
	type?: string | null;
	user?: PylonMiniUser | null;
};

export type PylonCustomFieldDefinition = {
	/** When the custom field was created. */
	created_at?: string | null;
	created_by?: PylonCustomFieldActor | null;
	/** The default value for single-valued custom fields. */
	default_value?: string | null;
	/** The default values for multi-valued custom fields. */
	default_values?: Array<string> | null;
	/** The description of the custom field. */
	description?: string | null;
	/** The ID of the custom field. */
	id?: string | null;
	/** Field-wide instructions for how AI populates the field. */
	instructions?: string | null;
	/** Whether AI is enabled for the field. */
	is_ai_enabled?: boolean | null;
	/** Whether the custom field is read only. Fields synced from apps and integrations are read-only. */
	is_read_only?: boolean | null;
	/** JSON schema for structured web research results, when configured. */
	json_schema?: string | null;
	/** The label of the custom field. */
	label?: string | null;
	number_metadata?: PylonNumberMetadata | null;
	/** The type of object this custom field is for. This can be a built-in or custom object type. */
	object_type?: string | null;
	requirement?: PylonCustomFieldRequirement | null;
	select_metadata?: PylonSelectMetadata | null;
	/** The slug of the custom field. */
	slug?: string | null;
	/** The source of the custom field. */
	source?: string | null;
	/** The type of the custom field. */
	type?: string | null;
	/** When the custom field was last updated. */
	updated_at?: string | null;
	updated_by?: PylonCustomFieldActor | null;
	/** Whether the custom field shows on records in Pylon by default. When false, it shows only where a field visibility condition makes it visible. */
	visible_by_default?: boolean | null;
};

export type PylonCustomFieldDefinitionSelectOption = {
	/** The AI description of the option. This is used to help the AI understand when to select this option. */
	ai_description?: string | null;
	/** The label of the option. */
	label?: string | null;
	/** The slug of the option. */
	slug?: string | null;
};

export type PylonCustomFieldRequirement = {
	filter?: PylonFilter | null;
	/** Whether the requirement has conditions that can't be expressed as an API filter. When true, filter is omitted. */
	filter_unsupported?: boolean | null;
	/** When the custom field is required. "required_for_closed" requires it when closing an issue, and "required_under_certain_conditions" requires it on issues that match filter. Known values: `not_required`, `required`, `required_for_closed`, `required_under_certain_conditions`. This list is not… */
	setting?: string | null;
};

/** A custom field value to set. Custom fields not listed in a write request are left unchanged. */
export type PylonCustomFieldValue = {
	/** The slug of the custom field. */
	slug?: string | null;
	/** The value of the custom field. Only to be used for single-valued custom fields. If unset, the custom field will be unset. If the custom field is a select field, the value must be the select option slug, which you can find from the GET /custom-fields endpoint. If the custom field is a… */
	value?: string | null;
	/** The values of the custom field. Only to be used for multi-valued custom fields (ex. multiselect). Replaces the full selection; it does not add to or remove from the existing values. If unset, the custom field will be unset. If the custom field is a multiselect field, the values must be the… */
	values?: Array<string> | null;
};

export type PylonCustomerPortalInvitationResult = {
	/** Whether the invitation was accepted for sending. This does not guarantee email delivery. */
	accepted?: boolean | null;
};

export type PylonDeleteAccountHighlightResponseBody = {
	data?: PylonDeleteAccountHighlightResponseData | null;
	request_id?: string | null;
};

export type PylonDeleteAccountHighlightResponseData = {
	success?: boolean | null;
};

export type PylonDeleteAccountRelationshipResponseBody = {
	data?: PylonAccountRelationship | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteAccountResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteArticleResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteCallRecordingResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteCollectionResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteContactResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteCustomFieldSelectOptionResponseBody = {
	data?: PylonDeleteCustomFieldSelectOptionResponseData | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteCustomFieldSelectOptionResponseData = {
	success?: boolean | null;
};

export type PylonDeleteCustomObjectResponseBody = {
	request_id?: string | null;
};

export type PylonDeleteEmailSuppressionResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteFeatureRequestResponseBody = {
	request_id?: string | null;
};

export type PylonDeleteIssueResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteMacroResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteMessageResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteMilestoneResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteProjectResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteRouteRedirectResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteTagResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteTaskCommentResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteTaskResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteTeamResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonDeleteTrainingDataDocumentsResponseBody = {
	deleted_count?: number | null;
	request_id?: string | null;
};

export type PylonEmailActivity = {
	/** The ID of the account that the activity belongs to. */
	account_id?: string | null;
	/** The timestamp (RFC3339) when the thread's latest email was sent. A thread moves forward as it gets replies. */
	happened_at?: string | null;
	/** The ID of the activity. */
	id?: string | null;
	/** The thread's emails sent from or to an account you can read, oldest first. Emails only between teammates are omitted. */
	messages?: Array<PylonEmailActivityMessage> | null;
};

export type PylonEmailActivityMessage = {
	/** The ID of the contact who sent the email, if the sender is a contact. */
	contact_id?: string | null;
	email_info?: PylonEmailMessageInfo | null;
	/** The ID of the email message. */
	id?: string | null;
	/** The ID of the issue this email is on, if any. The issue messages endpoint also returns issue emails; match them by email_info.message_id. */
	issue_id?: string | null;
	/** The HTML body of the email. */
	message_html?: string | null;
	/** The subject of the email. */
	subject?: string | null;
	/** The time the email was sent. */
	timestamp?: string | null;
	/** The ID of the user who sent the email, if the sender is a Pylon user. */
	user_id?: string | null;
};

export type PylonEmailEvent = {
	/** The email address of the recipient the event applies to. */
	email?: string | null;
	/** When the event happened, in RFC 3339 format. */
	time?: string | null;
};

export type PylonEmailMessageInfo = {
	/** The email addresses of the BCC recipients of the message. */
	bcc_emails?: Array<string> | null;
	/** The email addresses of the CC recipients of the message. */
	cc_emails?: Array<string> | null;
	/** The email address of the sender of the message. */
	from_email?: string | null;
	/** The RFC 5322 Message-ID header value for this email. This is a provider-specific identifier, not the top-level Pylon message ID, and cannot be used as message_id when posting a reply or internal note. */
	message_id?: string | null;
	/** When each recipient first opened an email Pylon sent, at most one entry per recipient. Always empty for inbound mail and for mail sent through a connected personal email account. Open tracking is approximate: clients that prefetch images (such as Apple Mail Privacy Protection) can report opens… */
	opens?: Array<PylonEmailEvent> | null;
	/** The SPF/DKIM sender authentication result recorded by Pylon's inbound mail provider. One of "pass", "fail", or "unknown". "fail" means SPF failed outright, or the message carried a DKIM signature that did not validate. "pass" means SPF passed, or a DKIM signature validated. "unknown" means… */
	sender_authentication_status?: string | null;
	/** The email addresses of the recipients of the message. */
	to_emails?: Array<string> | null;
};

export type PylonEmailSuppression = {
	/** The SMTP diagnostic from the receiving server, when Pylon observed the bounce. */
	bounce_details?: string | null;
	/** When the address was suppressed, in RFC3339 format. */
	created_at?: string | null;
	/** The suppressed email address. */
	email?: string | null;
	/** The ID of the email suppression. */
	id?: string | null;
	/** Why the address is suppressed. Known values: `hard_bounce`, `manual`, `spam_complaint`. This list is not exhaustive. */
	reason?: string | null;
};

export type PylonExternalID = {
	/** The external ID. Must be unique per object type (ex. account). */
	external_id?: string | null;
	/** The label of the external ID. Must be unique per object. */
	label?: string | null;
};

export type PylonExternalIncident = {
	/** The incident system's own ID for the incident, when known. */
	external_id?: string | null;
	/** Link to the incident, when known. */
	link?: string | null;
	/** The incident's reference in the incident system, such as INC-123 or ROOT-123. */
	reference?: string | null;
	/** The incident system the incident belongs to. Known values: `incident_io`, `rootly`. This list is not exhaustive. */
	source?: string | null;
};

export type PylonExternalIssue = {
	/** The external ID of the external issue. Jira: ID of the issue (autoincrementing number from 10000). GitHub: Owner/Repo/IssueID. Linear: ID of the issue (UUID). Asana: ID of the task (Long number). */
	external_id?: string | null;
	/** The human-readable key of the external issue, such as ENG-123 for Linear or Jira. */
	key?: string | null;
	/** Link to the product issue. */
	link?: string | null;
	/** The source of the external issue. */
	source?: string | null;
	/** Whether the external issue is open, closed (done), or canceled, as last synced from the source. Known values: `open`, `closed`, `canceled`. This list is not exhaustive. */
	state?: string | null;
};

export type PylonFeatureRequest = {
	/** The time the feature request was created (RFC3339). */
	created_at?: string | null;
	/** Custom field values associated with the feature request, keyed by custom field slug. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The description of the feature request. */
	description?: string | null;
	/** Evidence items linked to this feature request. Only populated when fetch_evidence=true. */
	evidence?: Array<PylonFeatureRequestEvidence> | null;
	/** The number of evidence items (excluding irrelevant) linked to this feature request. */
	evidence_count?: number | null;
	/** The external product issues associated with the feature request, if any. */
	external_issues?: Array<PylonExternalIssue> | null;
	/** The ID of the feature request. */
	id?: string | null;
	/** Account IDs that can see this feature request in the customer portal. Empty means hidden from all accounts. Only takes effect when the Feature Requests tab is enabled in portal settings. */
	portal_visible_to_account_ids?: Array<string> | null;
	/** The status of the feature request. Can be a built-in status (new, in_progress, closed, archived) or a custom status slug. */
	request_status?: string | null;
	/** The title of the feature request. */
	title?: string | null;
	/** The time the feature request was last updated (RFC3339). */
	updated_at?: string | null;
};

export type PylonFeatureRequestEvidence = {
	/** The ID of the customer account that submitted this evidence (e.g. the account whose issue or call recording is linked), if available. */
	account_id?: string | null;
	/** The time when the evidence was created, in RFC 3339 format. */
	created_at?: string | null;
	/** The URL of the evidence in the external system (e.g. Fathom, Gong). Only included for call recording evidence when the value is known; omitted for other evidence sources. */
	external_url?: string | null;
	/** The ID of the evidence record. */
	id?: string | null;
	/** The ID of the linked issue. Only present for issue evidence. */
	source_id?: string | null;
	/** The source type of the evidence (e.g. 'issue', 'call_recording', 'survey_response', 'manual'). */
	source_type?: string | null;
	/** A summary of why this evidence supports the feature request. */
	summary?: string | null;
};

export type PylonFeatureRequestSearchResult = {
	/** IDs of customer accounts that have requested this feature, resolved via the evidence chain. */
	account_ids?: Array<string> | null;
	/** The time the feature request was created (RFC3339). */
	created_at?: string | null;
	/** Custom field values associated with the feature request, keyed by custom field slug. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The description of the feature request. */
	description?: string | null;
	/** The number of evidence items (excluding irrelevant) linked to this feature request. */
	evidence_count?: number | null;
	/** The external product issues associated with the feature request, if any. */
	external_issues?: Array<PylonExternalIssue> | null;
	/** The ID of the feature request. */
	id?: string | null;
	/** Account IDs that can see this feature request in the customer portal. Empty means hidden from all accounts. Only takes effect when the Feature Requests tab is enabled in portal settings. */
	portal_visible_to_account_ids?: Array<string> | null;
	/** The status of the feature request. Can be a built-in status (new, in_progress, closed, archived) or a custom status slug. */
	request_status?: string | null;
	/** The title of the feature request. */
	title?: string | null;
	/** The time the feature request was last updated (RFC3339). */
	updated_at?: string | null;
};

export type PylonFilter = {
	/** The field for this filter. For allowed fields, see the documentation for the specific endpoint you are using. For non-compound filters (any operators other than "and", "or", or "not"), field must be set, along with either value or values, depending on the operator. */
	field?: string | null;
	/** The operator for this filter. Required unless related_object is set. */
	operator?: string | null;
	related_object?: PylonFilterRelatedObject | null;
	/** Sub-filters for this filter. Valid only when operator is "and", "or", or "not"; "not" takes exactly one subfilter. The maximum allowed depth for a tree of filters is 5, counting the top-level filter. */
	subfilters?: Array<PylonFilter> | null;
	/** The value for this filter. Used by single-valued operators: "equals", "not_equals", "contains", "does_not_contain", "string_contains", "string_does_not_contain", "starts_with", "ends_with", "time_is_after", "time_is_before", "time_is_in_last", "time_is_not_in_last", "time_is_in_next",… */
	value?: string | null;
	/** The values for this filter. Used by multi-valued operators: "in", "not_in", "includes_all_of", "includes_exactly", "belongs_to", and "not_belongs_to". For "time_range", set to [start, end]. */
	values?: Array<string> | null;
};

export type PylonFilterRelatedObject = {
	/** The slug of a relationship custom field to follow. Returned when reading stored filters, such as ticket form conditions; search filters don't accept it yet. */
	custom_field?: string | null;
	filter?: PylonFilter | null;
	/** The built-in relationship to follow, such as "account". Each search endpoint lists the relationships its filter accepts. Exactly one of relationship and custom_field is set. */
	relationship?: string | null;
};

export type PylonFollower = {
	/** The ID of the follower. Either a user or contact ID. */
	id?: string | null;
	/** The type of follower. Either "user" or "contact". Known values: `user`, `contact`. This list is not exhaustive. */
	type?: string | null;
};

export type PylonGetAccountFilesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonAccountFile> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetAccountNotebookNotesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonAccountNotebookNote> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetAccountRelationshipsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonAccountRelationship> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetAccountResponseBody = {
	data?: PylonAccount | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetAccountsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonAccount> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetActivitiesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonCustomActivity> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetActivityTypesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonActivityType> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetArticleFeedbackResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonArticleFeedback> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetArticleResponseBody = {
	data?: PylonArticle | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetArticlesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonArticle> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetAuditLogsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonAuditLog> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetBroadcastResponseBody = {
	data?: PylonBroadcast | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetCallRecordingResponseBody = {
	data?: PylonCallRecording | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetCollectionResponseBody = {
	data?: PylonCollection | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetCollectionsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonCollection> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetContactResponseBody = {
	data?: PylonContact | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetContactsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonContact> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetCustomFieldResponseBody = {
	data?: PylonCustomFieldDefinition | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetCustomFieldsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonCustomFieldDefinition> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetCustomObjectResponseBody = {
	data?: PylonAPICustomObject | null;
	request_id?: string | null;
};

export type PylonGetCustomObjectsResponseBody = {
	data?: Array<PylonAPICustomObject> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonGetEmailActivitiesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonEmailActivity> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetEmailSuppressionsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonEmailSuppression> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetFeatureRequestResponseBody = {
	data?: PylonFeatureRequest | null;
	request_id?: string | null;
};

export type PylonGetIssueFollowersResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonFollower> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssueMessageResponseBody = {
	data?: PylonMessageWithFullBody | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssueMessagesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonMessage> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssueResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssueStatusesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonIssueStatus> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssueSurveyResponsesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonSurveyResponse> | null;
	/** The canonical issue ID. */
	issue_id?: string | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssueThreadsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonIssueThread> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssueVoiceCallsResponseBody = {
	/** The voice calls associated with the issue, including recordings and transcripts. */
	data?: Array<PylonVoiceCall> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetIssuesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonIssue> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetKnowledgeBaseResponseBody = {
	data?: PylonKnowledgeBase | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetKnowledgeBaseThemeResponseBody = {
	data?: PylonKnowledgeBaseTheme | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetKnowledgeBasesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonKnowledgeBase> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetMacroGroupsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonMacroGroup> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetMacroResponseBody = {
	data?: PylonMacro | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetMacrosResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonMacro> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetMeResponseBody = {
	data?: PylonMe | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetMilestoneResponseBody = {
	data?: PylonMilestone | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetProjectResponseBody = {
	data?: PylonProject | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetRouteRedirectsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonRouteRedirect> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetSurveyResponseBody = {
	data?: PylonSurvey | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetSurveyResponsesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonSurveyResponse> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetSurveysResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonSurvey> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTagResponseBody = {
	data?: PylonTag | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTagsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonTag> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTaskCommentsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonTaskComment> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTaskResponseBody = {
	data?: PylonTask | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTaskStatusesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonTaskStatusDetails> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTasksResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonTask> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTeamResponseBody = {
	data?: PylonTeam | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTeamsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonTeam> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTicketFormResponseBody = {
	data?: PylonTicketForm | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTicketFormsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonTicketForm> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetTrainingDataResponseBody = {
	data?: PylonTrainingData | null;
	request_id?: string | null;
};

export type PylonGetUserResponseBody = {
	data?: PylonUser | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetUserRolesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonUserRole> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetUserStatusesResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonUserStatus> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGetUsersResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonUser> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonGoogleChatInfo = {
	/** The Google Chat resource name of the message, such as spaces/AAAA/messages/BBBB. */
	message_id?: string | null;
	/** The Google Chat resource name of the space the message was posted in, such as spaces/AAAA. */
	space_id?: string | null;
	/** The Google Chat resource name of the message's thread, such as spaces/AAAA/threads/CCCC. Omitted when the message has no thread. */
	thread_id?: string | null;
};

export type PylonIntegrationUserID = {
	/** The user ID in the external system. */
	id?: string | null;
	/** The integration source (e.g., "slack", "intercom", "hubspot"). */
	source?: string | null;
};

export type PylonIssue = {
	account?: PylonMiniAccount | null;
	/** Active time spent on the issue broken down per user, if any. */
	active_time_by_user?: Array<PylonActiveTimeByUser> | null;
	/** The total active time spent on the issue in seconds, if any. Equals the sum of the per-user active time. */
	active_time_seconds?: number | null;
	assignee?: PylonMiniUser | null;
	/** The attachment URLs attached to this issue, if any. Signed download URLs. Fetch with a plain GET, no Authorization header. */
	attachment_urls?: Array<string> | null;
	/** Whether any message on the issue has an unverified author identity. True if any message author's identity has NOT been verified (e.g., from public forms). */
	author_unverified?: boolean | null;
	/** The body of the issue in HTML format. */
	body_html?: string | null;
	/** The total business-hours active time spent on the issue in seconds, if any. Equals the sum of the per-user business-hours active time. */
	business_hours_active_time_seconds?: number | null;
	/** The business hours time in seconds it took for the first response to the issue, if any. */
	business_hours_first_response_seconds?: number | null;
	/** The business hours time in seconds it took for the issue to be resolved, if any. */
	business_hours_resolution_seconds?: number | null;
	/** A map of status slug to the business hours time in seconds the issue has spent in that status. Keys match the issue's state field and GET /issue-statuses. Includes both base statuses (e.g. "new", "waiting_on_you") and custom statuses. */
	business_hours_time_in_state_seconds?: Record<string, number> | null;
	/** Deprecated: Use business_hours_time_in_state_seconds. Keys use the same legacy names as time_in_status_seconds. */
	business_hours_time_in_status_seconds?: Record<string, number> | null;
	chat_widget_info?: PylonIssueChatWidgetInfo | null;
	/** The child issues in this group, if this issue is an issue group. */
	child_issues?: Array<PylonMiniIssue> | null;
	/** The time the issue was created. */
	created_at?: string | null;
	/** The CSAT responses of the issue, if any. */
	csat_responses?: Array<PylonCSATResponse> | null;
	/** Custom field values associated with the issue. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The customer-facing title displayed in the customer portal, separate from the internal issue title. */
	customer_portal_title?: string | null;
	/** Whether the issue is visible in the customer portal. */
	customer_portal_visible?: boolean | null;
	/** Incidents from incident.io or Rootly linked to this issue. */
	external_incidents?: Array<PylonExternalIncident> | null;
	/** The external issues associated with the issue, if any. */
	external_issues?: Array<PylonExternalIssue> | null;
	/** The time of the first resolution of the issue, if any. Frozen at the issue's first resolution and never updated on reopen/re-resolve. */
	first_resolution_time?: string | null;
	/** The ID of the user the issue was assigned to when its first response SLA breached, if it breached. */
	first_response_assignee_id_at_breach?: string | null;
	/** The time by which the issue's first response SLA will breach, if any. Only present for issues with an active first response SLA. */
	first_response_breach_time?: string | null;
	/** The ID of the user whose action resolved the issue's first response SLA. Absent when resolved by a contact or automation. */
	first_response_resolving_user_id?: string | null;
	/** The time in seconds it took for the first response to the issue, if any. */
	first_response_seconds?: number | null;
	/** The time of the first response to the issue, if any. */
	first_response_time?: string | null;
	follow_up?: PylonSLATimes | null;
	google_chat?: PylonGoogleChatInfo | null;
	/** The ID of the issue. */
	id?: string | null;
	/** Whether this issue is an issue group. */
	is_issue_group?: boolean | null;
	/** The time of the latest message in the issue, if any. */
	latest_message_time?: string | null;
	/** The link to the issue in Pylon. */
	link?: string | null;
	microsoft_teams?: PylonMicrosoftTeamsInfo | null;
	next_reply?: PylonSLATimes | null;
	/** The number of the issue. */
	number?: number | null;
	/** The number of times the issue has been touched. */
	number_of_touches?: number | null;
	parent_issue_group?: PylonMiniIssue | null;
	requester?: PylonMiniContact | null;
	/** The ID of the user the issue was assigned to when its resolution SLA breached, if it breached. */
	resolution_assignee_id_at_breach?: string | null;
	/** The time by which the issue's resolution SLA will breach, if any. Only present for open issues with an active resolution SLA. */
	resolution_breach_time?: string | null;
	/** The ID of the user whose action resolved the issue's resolution SLA. Absent when resolved by a contact or automation. */
	resolution_resolving_user_id?: string | null;
	/** The time in seconds it took for the issue to be resolved, if any. */
	resolution_seconds?: number | null;
	/** The time of the resolution of the issue, if any. */
	resolution_time?: string | null;
	slack?: PylonSlackInfo | null;
	/** The time the issue was snoozed until in RFC3339 format, if any. */
	snoozed_until_time?: string | null;
	/** The source of the issue. Known values: `slack`, `microsoft_teams`, `microsoft_teams_chat`, `chat_widget`, `customer_portal`, `email`, `manual`, `form`, `discord`, `google_chat`, `whatsapp`, `sms`, `telegram`, `phone`, `support_api`. This list is not exhaustive. */
	source?: string | null;
	/** The state of the issue. Standard values are `new`, `waiting_on_you`, `waiting_on_customer`, `on_hold`, and `closed`; custom status slugs are also supported. */
	state?: string | null;
	/** Tags associated with the issue. */
	tags?: Array<string> | null;
	team?: PylonMiniTeam | null;
	/** The team-scoped SLAs on the issue, if any. One entry per team, mirroring the issue-level first response and resolution SLA fields. */
	team_slas?: Array<PylonTeamSLA> | null;
	/** A map of status slug to the time in seconds the issue has spent in that status. Keys match the issue's state field and GET /issue-statuses. Includes both base statuses (e.g. "new", "waiting_on_you") and custom statuses. */
	time_in_state_seconds?: Record<string, number> | null;
	/** Deprecated: Use time_in_state_seconds. Base statuses use legacy keys that differ from status slugs: "open" (New), "in_progress" (Waiting on You), "on_hold" (Waiting on Customer), "waiting_on_action" (On Hold), and "closed" (Closed). Custom statuses use their slug. */
	time_in_status_seconds?: Record<string, number> | null;
	/** The title of the issue. */
	title?: string | null;
	/** The type of the issue. Known values: `conversation`, `ticket`. This list is not exhaustive. */
	type?: string | null;
	/** The time the issue was last updated. */
	updated_at?: string | null;
	/** Whether a WhatsApp issue's conversation is a direct message or a group chat. Only set for WhatsApp issues; unknown when it cannot be determined. Known values: `direct`, `group`, `unknown`. This list is not exhaustive. */
	whatsapp_conversation_type?: string | null;
	/** The email address connected to the Pylon workspace through which the issue's email conversation is routed. For inbound issues, this is the address that received the original email. */
	workspace_email?: string | null;
	/** The WhatsApp, SMS, or voice phone number connected to the Pylon workspace through which the issue's conversation is routed. For inbound issues, this is the number the customer messaged or called. */
	workspace_phone_number?: string | null;
};

export type PylonIssueChatWidgetInfo = {
	/** The URL of the page that the user was on when they started the chat widget issue. */
	page_url?: string | null;
};

export type PylonIssueGroupMutationResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
	/** Whether the mutation succeeded. */
	success?: boolean | null;
};

export type PylonIssueStatus = {
	/** The category of the issue status. */
	category?: string | null;
	/** Indicates if the issue status is archived. */
	is_archived?: boolean | null;
	/** Indicates if the issue status is a default status. */
	is_default_status?: boolean | null;
	/** The label of the issue status. */
	label?: string | null;
	/** The slug of the issue status. */
	slug?: string | null;
};

/** A thread of notes on an issue, for internal discussions not visible to the customer. Threads can be created manually through the UI or from triggers. If a channel ID is set, this thread is being synced with a chat platform. */
export type PylonIssueThread = {
	/** The ID of the channel that the thread belongs to, if the thread is being synced with a chat platform. */
	channel_id?: string | null;
	/** The destination for messages in this thread, such as slack, email, or linear. None for Pylon-only threads. Known values: `email`, `slack`, `chat_widget`, `customer_portal`, `none`, `microsoft_teams`, `microsoft_teams_chat`, `discord`, `google_chat`, `whatsapp`, `telegram`, `sms`, `linear`,… */
	delivery_mode?: string | null;
	/** The ID of the thread. */
	id?: string | null;
	/** The issue ID that the thread belongs to. */
	issue_id?: string | null;
	/** The name of the thread. */
	name?: string | null;
	/** The source of the thread. */
	source?: string | null;
	/** The ID of the thread that the thread belongs to, if the thread is being synced with a chat platform. A thread ID for Slack would be the thread timestamp. */
	thread_id?: string | null;
};

export type PylonKnowledgeBase = {
	/** The ID of the theme currently used by the knowledge base. Omitted when the knowledge base uses a preset theme. */
	active_theme_id?: string | null;
	/** The default language of the knowledge base. */
	default_language?: string | null;
	/** The ID of the knowledge base. */
	id?: string | null;
	/** The slug of the knowledge base. */
	slug?: string | null;
	/** The list of supported languages for the knowledge base. */
	supported_languages?: Array<string> | null;
	/** The name of the knowledge base. */
	title?: string | null;
};

export type PylonKnowledgeBaseTheme = {
	/** The editable files in the theme. */
	assets?: Array<PylonKnowledgeBaseThemeAsset> | null;
	/** Whether any theme asset has changes that have not been published. */
	has_unpublished_changes?: boolean | null;
	/** The ID of the theme. */
	id?: string | null;
	/** The ID of the knowledge base that owns the theme. */
	knowledge_base_id?: string | null;
	/** The name of the theme. */
	name?: string | null;
};

export type PylonKnowledgeBaseThemeAsset = {
	/** The type of theme asset. One of article, collection, css, footer, header, homepage, or scripts. */
	asset_type?: string | null;
	/** The complete current content, including unpublished changes. */
	content?: string | null;
	/** Whether this asset has changes that have not been published. */
	has_unpublished_changes?: boolean | null;
	/** The complete published content. Omitted if the asset has never been published. */
	published_content?: string | null;
};

export type PylonLinkExternalIncidentResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonLinkExternalIssueResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonLinkFeatureRequestExternalIssueResponseBody = {
	data?: PylonFeatureRequest | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonLinkTaskExternalIssueResponseBody = {
	data?: PylonTask | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonLinkTaskIssueResponseBody = {
	data?: PylonTask | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonListTrainingDataResponseBody = {
	data?: Array<PylonTrainingData> | null;
	request_id?: string | null;
};

export type PylonMacro = {
	/** The actions that execute when this macro is applied. */
	actions?: Array<PylonMacroAction> | null;
	/** The time the macro was created. */
	created_at?: string | null;
	edit_visibility?: PylonVisibility | null;
	/** Whether this macro has actions that execute when applied. */
	has_actions?: boolean | null;
	/** The ID of the macro. */
	id?: string | null;
	/** The ID of the macro group this macro belongs to. */
	macro_group_id?: string | null;
	/** The name of the macro. */
	name?: string | null;
	/** The HTML content of the macro. */
	text_html?: string | null;
	/** The type of text: "reply", "note", or "email". */
	text_type?: string | null;
	/** The time the macro was last updated. */
	updated_at?: string | null;
	visibility?: PylonVisibility | null;
};

export type PylonMacroAction = {
	/** The action type identifier (e.g. "set_issue_state", "set_issue_tags"). */
	type?: string | null;
};

export type PylonMacroGroup = {
	/** The time the macro group was created. */
	created_at?: string | null;
	/** The ID of the macro group. */
	id?: string | null;
	/** The title of the macro group. */
	title?: string | null;
	/** The time the macro group was last updated. */
	updated_at?: string | null;
};

export type PylonMarkIssuesAsSpamResponseBody = {
	data?: PylonBulkIssueResult | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonMe = {
	/** The ID of the organization. */
	id?: string | null;
	/** The name of the organization. */
	name?: string | null;
	user?: PylonMeUser | null;
};

export type PylonMeUser = {
	/** The primary login email of the authenticated user. API users do not have a login email. */
	email?: string | null;
	/** The stable Pylon ID of the authenticated user. */
	id?: string | null;
};

export type PylonMergeAccountsResponseBody = {
	data?: PylonAccount | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonMergeContactsResponseBody = {
	data?: PylonContact | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonMergeFeatureRequestsResponseBody = {
	data?: PylonFeatureRequest | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonMergeIssuesResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonMessage = {
	author?: PylonMessageAuthor | null;
	/** Whether this message's author identity has NOT been verified. True for public form submissions, unverified chat widget visitors, and emails that failed sender authentication. For emails, read email_info.sender_authentication_status to tell an authentication failure apart from the other cases. */
	author_unverified?: boolean | null;
	email_info?: PylonEmailMessageInfo | null;
	/** The URLs of the files in the message, if any. Signed download URLs. Fetch with a plain GET, no Authorization header. */
	file_urls?: Array<string> | null;
	google_chat_info?: PylonGoogleChatInfo | null;
	/** Whether the full original email has visible text that message_html omits, such as quoted history or answers typed inline inside it. Fetch the full email with GET /issues/{id}/messages/{message_id}. Always false for messages that are not emails. Some older emails read false here; the… */
	has_full_body?: boolean | null;
	/** The top-level Pylon message ID. Use this value as message_id when replying or when targeting an internal note's thread. */
	id?: string | null;
	/** Whether the message is an internal note. If true, the message is not visible to the requester; if false, it is customer-visible. */
	is_private?: boolean | null;
	/** The HTML body of the message. For emails, this is the newest reply only; quoted history below it is removed. */
	message_html?: string | null;
	microsoft_teams_info?: PylonMicrosoftTeamsInfo | null;
	/** The emoji reactions currently on the message, grouped by emoji. */
	reactions?: Array<PylonMessageReaction> | null;
	slack_info?: PylonSlackMessageInfo | null;
	/** The source of the message. */
	source?: string | null;
	/** The Pylon internal thread ID. This is set only for internal notes and can be passed as thread_id when creating an internal note. */
	thread_id?: string | null;
	/** The time at which the message was created. */
	timestamp?: string | null;
};

export type PylonMessageAuthor = {
	avatar_url?: string | null;
	contact?: PylonMiniContact | null;
	name?: string | null;
	user?: PylonMiniUser | null;
};

export type PylonMessageReaction = {
	/** The number of people who reacted with this emoji. */
	count?: number | null;
	/** The emoji's Slack-style shortcode name without colons, such as thumbsup. */
	name?: string | null;
};

export type PylonMessageReactionResponseBody = {
	data?: PylonMessage | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonMessageWithFullBody = {
	author?: PylonMessageAuthor | null;
	/** Whether this message's author identity has NOT been verified. True for public form submissions, unverified chat widget visitors, and emails that failed sender authentication. For emails, read email_info.sender_authentication_status to tell an authentication failure apart from the other cases. */
	author_unverified?: boolean | null;
	email_info?: PylonEmailMessageInfo | null;
	/** The URLs of the files in the message, if any. Signed download URLs. Fetch with a plain GET, no Authorization header. */
	file_urls?: Array<string> | null;
	/** The full original email HTML as received, including the quoted history that message_html omits. Present only when has_full_body is true. This HTML is not sanitized. */
	full_message_html?: string | null;
	google_chat_info?: PylonGoogleChatInfo | null;
	/** Whether the full original email has visible text that message_html omits, such as quoted history or answers typed inline inside it. Fetch the full email with GET /issues/{id}/messages/{message_id}. Always false for messages that are not emails. Some older emails read false here; the… */
	has_full_body?: boolean | null;
	/** The top-level Pylon message ID. Use this value as message_id when replying or when targeting an internal note's thread. */
	id?: string | null;
	/** Whether the message is an internal note. If true, the message is not visible to the requester; if false, it is customer-visible. */
	is_private?: boolean | null;
	/** The HTML body of the message. For emails, this is the newest reply only; quoted history below it is removed. */
	message_html?: string | null;
	microsoft_teams_info?: PylonMicrosoftTeamsInfo | null;
	/** The emoji reactions currently on the message, grouped by emoji. */
	reactions?: Array<PylonMessageReaction> | null;
	slack_info?: PylonSlackMessageInfo | null;
	/** The source of the message. */
	source?: string | null;
	/** The Pylon internal thread ID. This is set only for internal notes and can be passed as thread_id when creating an internal note. */
	thread_id?: string | null;
	/** The time at which the message was created. */
	timestamp?: string | null;
};

export type PylonMicrosoftTeamsInfo = {
	/** The ID of the Microsoft Teams channel or group chat the message was posted in. */
	channel_id?: string | null;
	/** The Microsoft Teams message ID. */
	message_id?: string | null;
	/** A link that opens the message in Microsoft Teams. Omitted when unknown. */
	permalink?: string | null;
	/** The Microsoft Teams team ID. Set only for messages posted in a team channel. */
	team_id?: string | null;
};

export type PylonMilestone = {
	account?: PylonMiniAccount | null;
	created_at?: string | null;
	due_date?: string | null;
	/** When true, due_date represents a calendar date in UTC without timezone conversion. */
	due_date_is_date_only?: boolean | null;
	id?: string | null;
	name?: string | null;
	project?: PylonMiniProject | null;
	updated_at?: string | null;
};

export type PylonMiniAccount = {
	/** External IDs associated with the account. */
	external_ids?: Array<PylonExternalID> | null;
	/** The ID of the account. */
	id?: string | null;
};

export type PylonMiniContact = {
	/** The email of the contact. */
	email?: string | null;
	/** The ID of the contact. */
	id?: string | null;
};

export type PylonMiniIssue = {
	/** The ID of the issue. */
	id?: string | null;
	/** The number of the issue. */
	number?: number | null;
	/** The title of the issue. */
	title?: string | null;
};

export type PylonMiniMilestone = {
	/** The ID of the milestone. */
	id?: string | null;
};

export type PylonMiniProject = {
	/** The ID of the project. */
	id?: string | null;
};

export type PylonMiniProjectTemplate = {
	/** The ID of the project template. */
	id?: string | null;
};

export type PylonMiniRole = {
	/** The ID of the role. */
	id?: string | null;
	/** The name of the role. */
	name?: string | null;
	/** The slug of the role. */
	slug?: string | null;
};

export type PylonMiniTeam = {
	/** The ID of the team. */
	id?: string | null;
};

export type PylonMiniUser = {
	/** The email of the user. */
	email?: string | null;
	/** The ID of the user. */
	id?: string | null;
};

export type PylonMirrorChannel = {
	/** The ID of the channel. If this is a Microsoft Teams channel, the ID must be in the format of `{team_id}|{channel_id}`. */
	channel_id?: string | null;
	/** The channel source. This can be any supported integration source. */
	source?: string | null;
};

export type PylonNumberMetadata = {
	/** The currency of the number custom field. */
	currency?: string | null;
	/** The decimal places of the number custom field. */
	decimal_places?: number | null;
	/** The display format for duration format (auto, minutes, hours, days, months, years). */
	duration_display_format?: string | null;
	/** The input unit for duration format (seconds, minutes, hours, days). */
	duration_input_unit?: string | null;
	/** The format of the number custom field. Known values: `with_commas`, `percent`, `currency`, `duration`. This list is not exhaustive. */
	format?: string | null;
};

/** Pagination information for list responses. Absent when there are no more results. */
export type PylonPagination = {
	/** The cursor for the next page of results. */
	cursor?: string | null;
	/** Indicates if there is a next page of results. */
	has_next_page?: boolean | null;
};

export type PylonProject = {
	account?: PylonMiniAccount | null;
	/** Instructions the AI follows when keeping this smart project up to date. */
	ai_instructions?: string | null;
	/** The archived at time of the project in RFC3339 format. */
	archived_at?: string | null;
	/** The created at time of the project. */
	created_at?: string | null;
	/** Custom fields for this project, keyed by slug. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The customer portal visible of the project. */
	customer_portal_visible?: boolean | null;
	/** The description of the project in HTML format. */
	description_html?: string | null;
	/** The end date of the project in RFC3339 format. */
	end_date?: string | null;
	/** The ID of the project. */
	id?: string | null;
	/** Whether the project is archived. */
	is_archived?: boolean | null;
	/** The name of the project. */
	name?: string | null;
	/** The owner ID of the project. */
	owner_id?: string | null;
	/** The fraction of completed tasks, from 0 to 1. */
	progress?: number | null;
	project_template?: PylonMiniProjectTemplate | null;
	/** The start date of the project in RFC3339 format. */
	start_date?: string | null;
	/** The status of the project. One of not_started, in_progress, or completed. Known values: `not_started`, `in_progress`, `completed`. This list is not exhaustive. */
	status?: string | null;
	/** The updated at time of the project. */
	updated_at?: string | null;
};

export type PylonPublishKnowledgeBaseThemeResponseBody = {
	data?: PylonKnowledgeBaseTheme | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonRedactMessageResponseBody = {
	data?: PylonMessage | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonRequestArticleReviewData = {
	/** The approval status of the article version after the request. */
	approval_status?: string | null;
	/** The ID of the article the review was requested for. */
	article_id?: string | null;
	/** The ID of the article version the review was requested for. */
	article_version_id?: string | null;
};

export type PylonRequestArticleReviewResponseBody = {
	data?: PylonRequestArticleReviewData | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonRouteRedirect = {
	/** The time at which the route redirect was created. */
	created_at?: string | null;
	/** The path to redirect from. */
	from_path?: string | null;
	/** The ID of the route redirect. */
	id?: string | null;
	/** The language of the object to redirect to. */
	language?: string | null;
	/** The ID of the object to redirect to. Empty when object_type is knowledgebase. */
	object_id?: string | null;
	/** The type of the object to redirect to: article, collection, or knowledgebase for the knowledge base homepage. */
	object_type?: string | null;
};

export type PylonSLATimes = {
	/** The ID of the user the issue was assigned to when the breach was detected, if it breached. */
	assignee_id_at_breach?: string | null;
	/** The time at which it breaches (or has breached), if any. */
	breach_time?: string | null;
	/** The part of `seconds` that falls within support hours, if any. */
	business_hours_seconds?: number | null;
	/** The ID of the user whose action resolved it, if any. Absent when it was resolved by a contact or automation. */
	resolving_user_id?: string | null;
	/** The elapsed time in seconds, counting only time the issue spent in states that count toward this SLA. May be less than the time between the SLA's start and `time`. */
	seconds?: number | null;
	/** The time it was reached, if any. */
	time?: string | null;
};

export type PylonSearchAccountsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonAccount> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSearchCallRecordingsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonCallRecording> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSearchContactsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonContact> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSearchCustomObjectsResponseBody = {
	data?: Array<PylonAPICustomObject> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonSearchFeatureRequestsResponseBody = {
	data?: Array<PylonFeatureRequestSearchResult> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonSearchIssuesResponseBody = {
	data?: Array<PylonIssue> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonSearchMilestonesResponseBody = {
	data?: Array<PylonMilestone> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonSearchProjectsResponseBody = {
	data?: Array<PylonProject> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonSearchSurveysResponseBody = {
	data?: Array<PylonSurvey> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonSearchTagsResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonTag> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSearchTasksResponseBody = {
	data?: Array<PylonTask> | null;
	pagination?: PylonPagination | null;
	request_id?: string | null;
};

export type PylonSearchUsersResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonUser> | null;
	pagination?: PylonPagination | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSelectMetadata = {
	/** The list options of the select custom field. This is only present for select and multiselect custom fields. */
	options?: Array<PylonCustomFieldDefinitionSelectOption> | null;
};

export type PylonSendCustomerPortalInvitationResponseBody = {
	data?: PylonCustomerPortalInvitationResult | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSetFeatureRequestPortalVisibilityResponseBody = {
	data?: PylonFeatureRequest | null;
	request_id?: string | null;
};

export type PylonSkippedIssue = {
	/** The issue ID as given in the request. */
	issue_id?: string | null;
	/** Why the operation was not applied to this issue. Known values: `not_found`, `forbidden`, `unsupported_source`, `failed`. This list is not exhaustive. */
	reason?: string | null;
};

export type PylonSlackInfo = {
	/** The Slack channel ID associated with the issue. */
	channel_id?: string | null;
	/** The root message ID of slack message that started issue. */
	message_ts?: string | null;
	/** The Slack workspace ID associated with the issue. */
	workspace_id?: string | null;
};

export type PylonSlackMessageInfo = {
	/** The Slack channel ID the message was posted in. */
	channel_id?: string | null;
	/** The Slack timestamp of this message, which is its Slack message ID. */
	message_ts?: string | null;
	/** A link that opens this specific message in Slack. Omitted when the workspace's Slack domain is unknown. */
	permalink?: string | null;
	/** The timestamp of the thread's root message. Equal to message_ts for the root message itself. */
	thread_ts?: string | null;
};

export type PylonSnoozeIssueResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSubmitTicketFormResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonSurvey = {
	/** The unique identifier of the survey. */
	id?: string | null;
	/** The name of the survey. */
	name?: string | null;
	/** The type of the survey. Known values: `nps`, `csat`, `custom`. This list is not exhaustive. */
	type?: string | null;
	/** When the survey was last updated (RFC3339 format). */
	updated_at?: string | null;
};

export type PylonSurveyResponse = {
	/** The ID of the account associated with the response. */
	account_id?: string | null;
	/** The answers submitted in this response. */
	answers?: Array<PylonSurveyResponseAnswer> | null;
	/** The ID of the contact who submitted the response. */
	contact_id?: string | null;
	/** When the response was excluded from analytics. */
	excluded_at?: string | null;
	/** The unique identifier of the survey response. */
	id?: string | null;
	/** The ID of the issue associated with this response, when applicable. */
	issue_id?: string | null;
	/** When the response was submitted. */
	submitted_at?: string | null;
	/** The ID of the survey template associated with this response. */
	survey_id?: string | null;
	/** The ID of the individual survey delivery that produced this response. */
	survey_instance_id?: string | null;
	/** The type of survey associated with this response. Known values: `nps`, `csat`, `custom`. This list is not exhaustive. */
	survey_type?: string | null;
};

export type PylonSurveyResponseAnswer = {
	/** The prompt/question that was answered. */
	prompt?: string | null;
	/** The ID of the survey question, when applicable. */
	question_id?: string | null;
	/** The type of question (score or comment). */
	question_type?: string | null;
	/** The value of the answer. */
	value?: string | null;
};

export type PylonTag = {
	/** The hex code of the tag's color. */
	hex_color?: string | null;
	/** The ID of the tag. */
	id?: string | null;
	/** The object type of the tagged object. Known values: `account`, `article`, `issue`. This list is not exhaustive. */
	object_type?: string | null;
	/** The value of the Tag. */
	value?: string | null;
};

export type PylonTask = {
	account?: PylonMiniAccount | null;
	/** Instructions the AI follows when evaluating this task in a smart project. */
	ai_instructions?: string | null;
	assignee?: PylonActor | null;
	/** The IDs of tasks that block this task. */
	blocked_by_task_ids?: Array<string> | null;
	/** The IDs of tasks that this task blocks. */
	blocks_task_ids?: Array<string> | null;
	/** The body of the task in HTML format. */
	body_html?: string | null;
	/** The completion time of the task in RFC3339 format. */
	completed_at?: string | null;
	/** The created at time of the task. */
	created_at?: string | null;
	/** Custom field values associated with the task, keyed by custom field slug. */
	custom_fields?: Record<string, PylonCustomFieldValue> | null;
	/** The customer portal visible of the task. */
	customer_portal_visible?: boolean | null;
	/** Due date in RFC3339 format. Date-only deadlines use UTC midnight; interpret the UTC calendar day when due_date_is_date_only is true. */
	due_date?: string | null;
	/** Whether due_date is a calendar date without a specific time or timezone. */
	due_date_is_date_only?: boolean | null;
	/** The external product issues associated with the task, if any. */
	external_issues?: Array<PylonExternalIssue> | null;
	/** The ID of the task. */
	id?: string | null;
	/** The link to the task in the Pylon app. Requires Pylon app access. */
	link?: string | null;
	/** The Pylon issues linked to the task that the current user can access, if any. */
	linked_issues?: Array<PylonMiniIssue> | null;
	milestone?: PylonMiniMilestone | null;
	/** The ID of the parent task, if this is a subtask. */
	parent_task_id?: string | null;
	project?: PylonMiniProject | null;
	status?: PylonTaskStatus | null;
	/** The IDs of subtasks belonging to this task. */
	subtask_ids?: Array<string> | null;
	/** The title of the task. */
	title?: string | null;
	/** The updated at time of the task. */
	updated_at?: string | null;
};

export type PylonTaskComment = {
	author?: PylonActor | null;
	/** The body of the comment in HTML format. */
	body_html?: string | null;
	/** The created at time of the comment. */
	created_at?: string | null;
	/** The ID of the comment. */
	id?: string | null;
	/** Whether the comment is visible only to internal users. */
	is_internal?: boolean | null;
	/** The time the comment was last edited, in RFC3339 format. */
	last_edited_at?: string | null;
	/** The ID of the task this comment belongs to. */
	task_id?: string | null;
	/** The updated at time of the comment. */
	updated_at?: string | null;
};

export type PylonTaskStatus = string;

export type PylonTaskStatusDetails = {
	/** The category of the task status. */
	category?: string | null;
	/** Indicates if the task status is archived. */
	is_archived?: boolean | null;
	/** Indicates if the task status is a default status. */
	is_default_status?: boolean | null;
	/** The label of the task status. */
	label?: string | null;
	/** The slug of the task status. */
	slug?: string | null;
};

export type PylonTeam = {
	assignment_configuration?: PylonTeamAssignmentConfiguration | null;
	/** The ID of the team. */
	id?: string | null;
	/** The name of the team. */
	name?: string | null;
	schedule?: PylonTeamSchedule | null;
	/** The users in the team. */
	users?: Array<PylonMiniUser> | null;
};

export type PylonTeamAssignmentConfiguration = {
	/** The slugs of the user statuses members must show to be assigned. See GET /user-statuses. Empty defers to only_assign_if_user_active. */
	assignable_user_statuses?: Array<string> | null;
	/** How issues are routed to team members. One of routing, schedule, manual, pull_queue. */
	assignment_method?: string | null;
	/** Whether automatic assignment is restricted by user status. When assignable_user_statuses is empty, true means only members with an Active status; when it is non-empty, this is always true and the list decides. */
	only_assign_if_user_active?: boolean | null;
	/** Whether assignment replaces an existing assignee. */
	override_existing_assignee?: boolean | null;
	/** The ID of the schedule this team assigns from. Read-only; a team has at most one schedule. */
	team_schedule_id?: string | null;
};

export type PylonTeamSLA = {
	first_resolution?: PylonSLATimes | null;
	first_response?: PylonSLATimes | null;
	follow_up?: PylonSLATimes | null;
	next_reply?: PylonSLATimes | null;
	resolution?: PylonSLATimes | null;
	/** The ID of the team these are scoped to. */
	team_id?: string | null;
};

export type PylonTeamSchedule = {
	/** Who receives issues and when. */
	blocks?: Array<PylonTeamScheduleBlock> | null;
	/** The ID of the schedule. */
	id?: string | null;
	/** The IANA timezone the block hours are read in. */
	timezone?: string | null;
};

export type PylonTeamScheduleBlock = {
	/** The days this block covers. Empty when the recurrence is daily. */
	days?: Array<string> | null;
	/** When the block ends, as HH:MM in the schedule's timezone. An end at or before the start means the next day. */
	end_time?: string | null;
	/** How often the block repeats: weekly, biweekly, or daily. A block configured in the Pylon app with a recurrence these fields cannot express reads as custom, with the fields above omitted. */
	recurrence?: string | null;
	/** When the block starts, as HH:MM in the schedule's timezone. */
	start_time?: string | null;
	/** The sub-team that receives issues during this block. */
	team_id?: string | null;
	/** The team member who receives issues during this block. */
	user_id?: string | null;
	/** Which of the two alternating weeks a biweekly block falls on. */
	week_offset?: number | null;
};

export type PylonTicketForm = {
	/** Whether the form offers AI search before submission. */
	ai_search_enabled?: boolean | null;
	/** The description of the ticket form in HTML. */
	description_html?: string | null;
	/** The layout of the ticket form. */
	fields?: Array<PylonTicketFormLayoutField> | null;
	/** The ID of the ticket form. */
	id?: string | null;
	/** Indicates if the ticket form is public. */
	is_public?: boolean | null;
	/** The name of the ticket form. */
	name?: string | null;
	/** The preferred portal domain ID, if configured. */
	portal_domain_id?: string | null;
	/** The slug of the ticket form. */
	slug?: string | null;
	/** The URL of the ticket form. */
	url?: string | null;
};

export type PylonTicketFormLayoutField = {
	/** The ID of the custom field definition. Set only when type is custom_field. */
	custom_field_id?: string | null;
	/** The description of the ticket form layout field in HTML. */
	description_html?: string | null;
	/** Indicates whether the field starts hidden. A hidden field is only shown when a visibility condition on another field lists it as visible. */
	hidden?: boolean | null;
	/** The name of the ticket form layout field. */
	name?: string | null;
	/** The URL query parameter used to prefill this field on the public form. Derived from the form's display label and changes when that label is renamed. */
	prefill_key?: string | null;
	/** Indicates whether the field is required when submitting the ticket form. */
	required?: boolean | null;
	/** The field identifier used for API submissions and visibility conditions. For custom fields, this is the underlying custom-field slug. */
	slug?: string | null;
	/** The type of the ticket form layout field. */
	type?: string | null;
	/** Visibility conditions triggered by this field's value. Each condition reveals or requires other fields when its filter matches. Follow affected_fields slugs to other fields' visibility_conditions to reconstruct nested rules. */
	visibility_conditions?: Array<PylonTicketFormVisibilityCondition> | null;
};

export type PylonTicketFormVisibilityAffectedField = {
	/** Whether the field is required while the condition matches. */
	required?: boolean | null;
	/** The slug of the affected ticket form field. */
	slug?: string | null;
	/** The type of the affected ticket form field. */
	type?: string | null;
	/** Whether the field is shown while the condition matches. */
	visible?: boolean | null;
};

export type PylonTicketFormVisibilityCondition = {
	/** The fields revealed or required when the condition matches. */
	affected_fields?: Array<PylonTicketFormVisibilityAffectedField> | null;
	filter?: PylonFilter | null;
	/** True when the condition's filter cannot be expressed in the API filter format. The condition still applies when the form is submitted, but its filter is omitted here. */
	filter_unsupported?: boolean | null;
	/** The ID of the visibility condition. */
	id?: string | null;
};

export type PylonTrainingData = {
	created_at?: string | null;
	documents?: Array<PylonTrainingDataDocument> | null;
	exclude_from_kb_search?: boolean | null;
	id?: string | null;
	name?: string | null;
	scrape_status?: PylonTrainingDataScrapeStatus | null;
	type?: string | null;
	updated_at?: string | null;
	/** Known values: `everyone`, `user_only`, `ai_agent_only`. This list is not exhaustive. */
	visibility?: string | null;
};

export type PylonTrainingDataDocument = {
	external_id?: string | null;
	file_name?: string | null;
	file_size?: number | null;
	file_type?: string | null;
	id?: string | null;
	s3_key?: string | null;
};

export type PylonTrainingDataScrapeStatus = {
	last_scraped_at?: string | null;
	pages_scraped?: number | null;
	status?: string | null;
	total_pages?: number | null;
};

export type PylonTrainingDataUploadResponseBody = {
	data?: PylonTrainingData | null;
	request_id?: string | null;
};

export type PylonUpdateAccountHighlightResponseBody = {
	data?: PylonAccountHighlight | null;
	request_id?: string | null;
};

export type PylonUpdateAccountResponseBody = {
	data?: PylonAccount | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateAccountsResponseBody = {
	/** The request ID for tracking. */
	request_id?: string | null;
	/** Whether the update was successfully initiated. */
	success?: boolean | null;
};

export type PylonUpdateArticleResponseBody = {
	data?: PylonArticle | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateCallRecordingResponseBody = {
	data?: PylonCallRecording | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateCollectionResponseBody = {
	data?: PylonCollection | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateContactResponseBody = {
	data?: PylonContact | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateCustomFieldResponseBody = {
	data?: PylonCustomFieldDefinition | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateCustomFieldSelectOptionResponseBody = {
	data?: PylonCustomFieldDefinitionSelectOption | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateCustomObjectResponseBody = {
	data?: PylonAPICustomObject | null;
	request_id?: string | null;
};

export type PylonUpdateCustomObjectsResponseBody = {
	request_id?: string | null;
	success?: boolean | null;
	updated_ids?: Array<string> | null;
};

export type PylonUpdateFeatureRequestResponseBody = {
	data?: PylonFeatureRequest | null;
	request_id?: string | null;
};

export type PylonUpdateIssueResponseBody = {
	data?: PylonIssue | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateIssuesResponseBody = {
	data?: PylonBulkIssueResult | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateKnowledgeBaseThemeResponseBody = {
	data?: PylonKnowledgeBaseTheme | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateMacroResponseBody = {
	data?: PylonMacro | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateMessageResponseBody = {
	data?: PylonMessage | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateMilestoneResponseBody = {
	data?: PylonMilestone | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateProjectResponseBody = {
	data?: PylonProject | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateTagResponseBody = {
	data?: PylonTag | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateTaskCommentResponseBody = {
	data?: PylonTaskComment | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateTaskResponseBody = {
	data?: PylonTask | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUpdateTeamResponseBody = {
	data?: PylonTeam | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUploadAccountFileResponseBody = {
	/** The data payload of the response. */
	data?: Array<PylonAttachment> | null;
	/** The request ID for tracking. */
	request_id?: string | null;
};

export type PylonUser = {
	/** The avatar URL of the user. */
	avatar_url?: string | null;
	/** The primary email of the user. */
	email?: string | null;
	/** The list of all emails of the user. */
	emails?: Array<string> | null;
	/** The ID of the user. */
	id?: string | null;
	/** Whether the user is deactivated. */
	is_deactivated?: boolean | null;
	/** The name of the user. */
	name?: string | null;
	/** Deprecated: Use roles to retrieve all assigned roles. This field returns only one assignment for backwards compatibility, not a primary role. */
	role?: PylonMiniRole | null;
	/** Deprecated: Use role_ids to retrieve all assigned roles. This field returns only one assignment for backwards compatibility, not a primary role. */
	role_id?: string | null;
	/** All assigned role IDs, sorted by ID. The order does not imply precedence. */
	role_ids?: Array<string> | null;
	/** All assigned roles, including SCIM-derived roles, sorted by ID. Empty when no roles are assigned. */
	roles?: Array<PylonMiniRole> | null;
	/** The user's routing skills. Null when the caller lacks permission to read team settings. */
	skills?: Array<PylonUserSkill> | null;
	/** The status of the user. Standard values are `active`, `away`, and `out_of_office`; custom status slugs are also supported. See GET /user-statuses for each status's category. */
	status?: string | null;
	/** The latest update timestamp stored on the user record. Changes confined to role assignments or routing skills can leave this value unchanged. */
	updated_at?: string | null;
};

export type PylonUserRole = {
	/** The ID of the role. */
	id?: string | null;
	issue_access_policy?: PylonUserRoleIssueAccessPolicy | null;
	/** The name of the role. */
	name?: string | null;
	/** The actions the role grants. An action with a filter applies only to the objects that match it. */
	permissions?: Array<PylonUserRolePermission> | null;
	/** The slug of the role. */
	slug?: string | null;
	/** When the role last changed, in RFC 3339 format. Pass it as expected_updated_at when updating the role. */
	updated_at?: string | null;
};

export type PylonUserRoleIssueAccessPolicy = {
	/** The actions granted on an issue that matches no rule. */
	default_actions?: Array<string> | null;
	/** Rules checked in order. An issue gets only the actions of the first rule that matches it, even when they are fewer than default_actions. */
	rules?: Array<PylonUserRoleIssueAccessRule> | null;
};

export type PylonUserRoleIssueAccessRule = {
	/** The actions granted on issues for which this is the first matching rule. */
	actions?: Array<string> | null;
	filter?: PylonFilter | null;
	/** True when the rule has a filter that the API can't represent, so filter is absent. */
	filter_unsupported?: boolean | null;
	/** The ID of the rule. */
	id?: string | null;
};

export type PylonUserRolePermission = {
	/** The action, for example "read:issue". */
	action?: string | null;
	/** True when the action also hides or locks fields through restrictions that the API can't represent. */
	field_restrictions_unsupported?: boolean | null;
	filter?: PylonFilter | null;
	/** True when the action is limited by a filter that the API can't represent, so filter is absent. */
	filter_unsupported?: boolean | null;
};

export type PylonUserSkill = {
	/** The issue custom field ID when attribute_type is `custom_field`, or the issue property, such as `language`, when attribute_type is `default_field`. */
	attribute?: string | null;
	/** The kind of attribute the skill routes on. Known values: `custom_field`, `default_field`. This list is not exhaustive. */
	attribute_type?: string | null;
	/** The attribute values the user is skilled in, with their levels. */
	values?: Array<PylonUserSkillValue> | null;
};

export type PylonUserSkillValue = {
	/** The skill level, where 1 is the lowest. Pylon assigns levels 1 to 3. */
	level?: number | null;
	/** The attribute value, such as a select option slug, a user ID, or a language code. */
	value?: string | null;
};

export type PylonUserStatus = {
	/** The category of the user status. One of active, away, out_of_office. */
	category?: string | null;
	/** Indicates if the user status is archived. */
	is_archived?: boolean | null;
	/** Indicates if the user status is a built-in status. */
	is_default_status?: boolean | null;
	/** The label of the user status. */
	label?: string | null;
	/** The slug of the user status. Use it in a team's assignment_configuration.assignable_user_statuses. */
	slug?: string | null;
};

export type PylonVisibility = {
	/** Team IDs who can access the resource. */
	team_ids?: Array<string> | null;
	/** The visibility type. */
	type?: string | null;
	/** User IDs who can access the resource. */
	user_ids?: Array<string> | null;
};

export type PylonVoiceCall = {
	/** RFC3339 timestamp of when the call record was created. */
	created_at?: string | null;
	/** The duration of the call in seconds. */
	duration_sec?: number | null;
	/** The phone number that originated the call. */
	from_phone_number?: string | null;
	/** The ID of the voice call. */
	id?: string | null;
	/** Everyone who was dialed into the call, one entry per call leg, so a person who is redialed appears again. Empty when the call has no participant records. */
	participants?: Array<PylonVoiceCallParticipant> | null;
	/** Recordings produced for this call. */
	recordings?: Array<PylonVoiceCallRecording> | null;
	/** The phone number that was dialed. */
	to_phone_number?: string | null;
};

export type PylonVoiceCallParticipant = {
	/** The ID of the contact, for a customer. */
	contact_id?: string | null;
	/** The ID of the participant. */
	id?: string | null;
	/** RFC3339 timestamp of when the participant joined the call. */
	joined_at?: string | null;
	/** RFC3339 timestamp of when the participant left the call. */
	left_at?: string | null;
	/** The phone number of a customer or external participant. */
	phone_number?: string | null;
	/** Whether the participant was asked to consent to recording, and their answer: `not_asked`, `granted` or `declined`. */
	recording_consent?: string | null;
	/** The participant's role: `customer`, `agent` or `external`. */
	role?: string | null;
	/** The participant's status: `dialing`, `joined`, `left`, `failed` or `voicemail`. */
	status?: string | null;
	/** The ID of the user, for an agent. */
	user_id?: string | null;
};

export type PylonVoiceCallRecording = {
	/** A presigned URL to download the audio file. Expires 1 hour after this response is generated; refetch the voice call to get a new URL. Empty when the audio was deleted under a retention policy. */
	download_url?: string | null;
	/** The ID of the recording. */
	id?: string | null;
	/** Parsed transcript with one entry per spoken segment. */
	transcript_segments?: Array<PylonVoiceCallTranscriptSegment> | null;
};

export type PylonVoiceCallTranscriptSegment = {
	/** The speaker label for this segment. */
	speaker?: string | null;
	/** The text spoken in this segment. */
	text?: string | null;
};

export type PylonOperationInputs = {
	'accountActivities.create': {
		/** The ID or external ID of the account to create the activity for. */
		id: string;
		/** Optional HTML content to display in the activity. */
		body_html?: string;
		/** Optional contact ID of the actor of the activity. */
		contact_id?: string;
		/** Timestamp (RFC3339) of when the activity happened. Defaults to the current time if empty. */
		happened_at?: string;
		/** Optional link to add to the activity. */
		link?: string;
		/** Optional link text to display on the activity. Defaults to "Open link" if not provided. Applies only if a link is provided. */
		link_text?: string;
		/** The slug of the activity to create. */
		slug: string;
		/** Optional user ID of the actor of the activity. */
		user_id?: string;
	};
	'accountActivities.list': {
		/** The ID or external ID of the account to fetch activities for. */
		id: string;
		/** The custom activity type slug to filter by. */
		activity_type?: string;
		/** The start time (RFC3339) of the activity time range. */
		start_time?: string;
		/** The end time (RFC3339) of the activity time range. */
		end_time?: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of activities to fetch. Defaults to 100. Must be greater than 0 and less than or equal to 1000. */
		limit?: number;
	};
	'accountActivities.listEmails': {
		/** The ID or external ID of the account to fetch email activities for. */
		id: string;
		/** The start time (RFC3339) of the activity time range, compared against each thread's latest email. */
		start_time?: string;
		/** The end time (RFC3339) of the activity time range, compared against each thread's latest email. */
		end_time?: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of email activities to fetch. Defaults to 20. Must be greater than 0 and less than or equal to 50. */
		limit?: number;
	};
	'accountFiles.list': {
		/** The ID or external ID of the account. */
		id: string;
	};
	'accountFiles.upload': {
		/** The ID or external ID of the account to upload files to. */
		id: string;
		/** The file to upload. */
		file?: FileInput;
		/** The URL to fetch the file from, if the file is not provided. */
		file_url?: string;
	};
	'accountHighlights.create': {
		/** The ID or external ID of the account that the highlight belongs to. */
		account_id: string;
		/** Optional ID or external ID of a contact to associate the resulting memory with. The contact must belong to the account. */
		contact_id?: string;
		/** The HTML content for this highlight. */
		content_html: string;
		/** Optional RFC3339 timestamp of when this highlight will expire. */
		expires_at?: string;
	};
	'accountHighlights.delete': {
		/** The ID or external ID of the account that the highlight belongs to. */
		account_id: string;
		/** The ID of the highlight to delete. */
		highlight_id: string;
	};
	'accountHighlights.update': {
		/** The ID of the highlight to update. */
		highlight_id: string;
		/** The ID or external ID of the account that the highlight belongs to. */
		account_id: string;
		/** The updated HTML content for this highlight. */
		content_html?: string;
		/** The updated expires at timestamp (RFC3339). Omit it to keep the current expiry, or set it to an empty string to clear it. */
		expires_at?: string;
	};
	'accountNotebooks.createNote': {
		/** The ID or external ID of the account. */
		account_id: string;
		/** The ID of the Notes block, copied from the notebook UI. */
		block_id: string;
		/** The note body as HTML. */
		content_html: string;
		/** An optional title for the note. */
		title?: string;
	};
	'accountNotebooks.listNotes': {
		/** The ID or external ID of the account. */
		account_id: string;
		/** The ID of the Notes block, copied from the notebook UI. */
		block_id: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of notes to fetch. Defaults to 20. Must be greater than 0 and less than or equal to 20. */
		limit?: number;
	};
	'accountRelationships.create': {
		/** The ID of the child or client account. */
		account_id: string;
		/** The ID of the related parent or partner account. */
		related_object_id: string;
		/** The relationship type. Must be "parent_account" or "partner_account". */
		relationship_type: string;
	};
	'accountRelationships.delete': {
		/** The ID of the child or client account. */
		account_id: string;
		/** The ID of the account relationship to delete. */
		relationship_id: string;
	};
	'accountRelationships.list': {
		/** The ID of the child or client account whose relationships should be returned. */
		account_id: string;
	};
	'accounts.create': {
		/** The type of the account. Must be one of "customer", "internal", "community", or "partner". Defaults to "customer" if not specified. */
		account_type?: 'customer' | 'internal' | 'community' | 'partner';
		/** An array of channels to be linked to this account. */
		channels?: Array<PylonChannelInput>;
		/** An array of custom fields to be used on this account. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** Deprecated. Please use Domains and PrimaryDomain instead. */
		domain?: string;
		/** The domains of the account, without any leading scheme, for example stripe.com. Must specify one domain as primary. */
		domains?: Array<string>;
		/** An array of external IDs to be used on this account. If provided, the account's external IDs will be updated to the given external IDs. */
		external_ids?: Array<PylonExternalIDInput>;
		/** The logo URL of the account. Must be a square .png, .jpg or .jpeg. */
		logo_url?: string;
		/** The name of the account. */
		name: string;
		/** The ID of the owner of the account. */
		owner_id?: string;
		/** Must be in the list of domains. If there are any domains, there must be exactly one primary domain. */
		primary_domain?: string;
		/** An array of account IDs to be added as subaccounts to this account. For normal accounts, these represent subaccounts. For partner accounts, these represent associated accounts. */
		subaccount_ids?: Array<string>;
		/** An array of strings to use as tags on this account. If provided, the accounts tags will be updated to the given tags. */
		tags?: Array<string>;
	};
	'accounts.delete': {
		/** The ID or external ID of the account to delete. */
		id: string;
	};
	'accounts.get': {
		/** The ID or external ID of the account to fetch. */
		id: string;
	};
	'accounts.list': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of accounts to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'accounts.merge': {
		/** The IDs of the accounts to merge into the surviving account. These accounts are permanently deleted after their data is transferred. The number of accounts to merge must be between 1 and 100. */
		merge_account_ids: Array<string>;
		/** The ID of the account that will survive the merge and receive the merged data. */
		merge_into_account_id: string;
	};
	'accounts.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `account_id`: `equals`, `in`, `not_in`, `does_not_contain`, `is_set`, `is_unset`; `created_at`: `time_is_after`, `time_is_before`, `time_range`, `time_is_in_last`, `time_is_not_in_last`; `domains`: `equals`, `contains`, `does_not_contain`, `in`,… */
		filter?: PylonFilterInput;
		/** The number of accounts to fetch. Defaults to 100. Must be between 1 and 1000. */
		limit?: number;
		/** Fuzzy text search. Results are intersected with any provided filter. */
		search_text?: string;
		/** The order of results, as a list of sort keys. Only one sort key is supported right now. Omit for the default order. Send the same sort with every page of a cursor. */
		sort?: Array<PylonSearchAccountsSortInput>;
	};
	'accounts.update': {
		/** The ID or external ID of the account to update. */
		id: string;
		/** The type of the account. Can only be changed to "customer" or "partner". */
		account_type?: 'customer' | 'partner';
		/** An array of channels to be linked to this account. If provided, replaces the account's linked channels; channels you leave out are unlinked. */
		channels?: Array<PylonChannelInput>;
		/** An array of custom fields to be used on this account. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** Domains of the account. Replaces the account's domains. Must specify one domain as primary. */
		domains?: Array<string>;
		/** An array of external IDs to be used on this account. If provided, the account's external IDs will be updated to the given external IDs. */
		external_ids?: Array<PylonExternalIDInput>;
		/** Whether the account is disabled. */
		is_disabled?: boolean;
		/** Logo URL of the account. */
		logo_url?: string;
		/** The name of the account. */
		name?: string;
		/** The ID of the owner of the account. If empty string is passed in, the owner will be removed. */
		owner_id?: string;
		/** Must be in the list of domains. If there are any domains, there must be exactly one primary domain. */
		primary_domain?: string;
		/** An array of account IDs to set as this account's subaccounts. If provided, the account's subaccounts become exactly this list; accounts you leave out are detached. */
		subaccount_ids?: Array<string>;
		/** An array of strings to use as tags on this account, applied according to tags_apply_mode. By default the account's tags will be updated to the given tags. */
		tags?: Array<string>;
		/** The mode for applying tags. Valid values: "append_only", "remove_only", "replace". Defaults to "replace". */
		tags_apply_mode?: 'append_only' | 'remove_only' | 'replace';
	};
	'accounts.updateMany': {
		/** The account IDs to update. The number of accounts to update must be between 1 and 100. */
		account_ids: Array<string>;
		/** The type of the account. Can only be changed to "customer" or "partner". */
		account_type?: 'customer' | 'partner';
		/** An array of custom fields to be updated on the accounts. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** Whether the accounts are disabled. */
		is_disabled?: boolean;
		/** The ID of the new owner. If empty string is passed in, the owner will be removed. */
		owner_id?: string;
		/** An array of tags to be updated on the accounts. */
		tags?: Array<string>;
		/** The mode for applying tags. Valid values: "append_only", "remove_only", "replace". Defaults to "replace". */
		tags_apply_mode?: 'append_only' | 'remove_only' | 'replace';
	};
	'activityTypes.list': Record<string, never>;
	'articleFeedback.list': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of feedback submissions to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
		/** The ID of the knowledge base to filter by. */
		knowledge_base_id?: string;
		/** The ID of the article to filter by. */
		article_id?: string;
	};
	'articles.create': {
		/** The ID of the knowledge base the article is being added to. */
		id: string;
		/** The ID of the user attributed as the author of the article. */
		author_user_id: string;
		/** The HTML body of the article. Required unless body_markdown is set. */
		body_html?: string;
		/** The body of the article in markdown, instead of body_html. */
		body_markdown?: string;
		/** The ID of the collection containing the article. */
		collection_id?: string;
		/** Whether the article should be published. Defaults to false. */
		is_published?: boolean;
		/** Whether the article is accessible only via a direct link. Defaults to false. */
		is_unlisted?: boolean;
		/** The zero-based position among the parent's articles and subcollections. Defaults to the end. Positions beyond the end append the article. */
		position?: number;
		/** The slug of the article. Defaults to a slug based on the title. */
		slug?: string;
		/** The title of the article. */
		title: string;
		/** Translations of the article content in different languages */
		translations?: Array<PylonArticleTranslationInputInput>;
		visibility_config?: PylonArticleVisibilityConfigInput;
	};
	'articles.delete': {
		/** The KnowledgeBaseID of the article to delete. */
		id: string;
		/** The ID of the article to delete. */
		article_id: string;
	};
	'articles.get': {
		/** The KnowledgeBaseID of the article to fetch. */
		id: string;
		/** The ID of the article to fetch. */
		article_id: string;
		/** The language code to fetch the article in. If not provided, returns the default language. */
		language?: string;
	};
	'articles.list': {
		/** The ID of the knowledge base the articles are being fetched from. */
		id: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of articles to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
		/** The language code to fetch articles in. If not provided, returns the default language. */
		language?: string;
		/** Controls whether embedded media is included in article HTML. Valid values are all (default) and none. When set to none, embedded images, video, audio, and inline media are removed while descriptive text and standard links are preserved. */
		media?: 'all' | 'none';
	};
	'articles.requestReview': {
		/** The ID of the knowledge base the article belongs to. */
		id: string;
		/** The ID of the article to request review for. */
		article_id: string;
		/** When true, also queue an AI review. Requires the organization to have AI article review enabled. */
		request_ai_review?: boolean;
		/** IDs of users to request a human review from. Each user must already be a configured reviewer for the article's knowledge base. */
		reviewer_user_ids?: Array<string>;
	};
	'articles.update': {
		/** The KnowledgeBaseID of the article to update. */
		id: string;
		/** The ID of the article to update. */
		article_id: string;
		/** The ID of the user in this organization attributed as the author of the article. Does not change version authorship. */
		author_user_id?: string;
		/** The HTML body of the article. Saved as a new draft; the published article changes only if publish_updated_body_html or is_published is true. */
		body_html?: string;
		/** The body of the article in markdown, instead of body_html. Saved and published the same way. */
		body_markdown?: string;
		/** The ID of the collection containing the article. */
		collection_id?: string;
		/** Whether the article should be published or unpublished. */
		is_published?: boolean;
		/** Whether the article is accessible only via a direct link. */
		is_unlisted?: boolean;
		/** The language code of the translation to update. If not provided, the default language (original article) will be updated. */
		language?: string;
		/** The zero-based position among the parent's articles and subcollections. Omit to keep the current position, or append when moving to another collection. Positions beyond the end append the article. When collection_id is provided, applies within the destination collection. */
		position?: number;
		/** Whether to publish the updated body_html. Defaults to false, which leaves the change as a draft. */
		publish_updated_body_html?: boolean;
		/** IDs of article tags to assign, applied according to tags_apply_mode. By default replaces all tags currently assigned to the article. */
		tag_ids?: Array<string>;
		/** The mode for applying tag_ids. Valid values: "append_only", "remove_only", "replace". Defaults to "replace". */
		tags_apply_mode?: 'append_only' | 'remove_only' | 'replace';
		/** The title of the article. For the default language, applies to the live article immediately. */
		title?: string;
		visibility_config?: PylonArticleVisibilityConfigInput;
	};
	'attachments.create': {
		/** The description of the file. */
		description?: string;
		/** The file to upload. Send either `file` or `file_url`; if both are sent, `file` is used and `file_url` is ignored. Files up to 100 MB (104,857,600 bytes) are supported. Larger files may be rejected and should be shared using an externally hosted link. */
		file?: FileInput;
		/** The URL to fetch the file from. Ignored when `file` is also sent. Fetched files up to 100 MB (104,857,600 bytes) are supported. Larger files may be rejected and should be shared using an externally hosted link. */
		file_url?: string;
	};
	'auditLogs.list': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of audit logs to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'auditLogs.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `action`: `equals`, `in`, `not_in`, `string_contains`, `string_does_not_contain`; `action_happened_at`: `time_is_after`, `time_is_before`, `time_range`; `object_id`: `equals`, `in`, `not_in`. Timestamp values use RFC 3339 format, such as… */
		filter?: PylonFilterInput;
		/** The number of audit logs to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'broadcasts.createDraft': {
		/** Required for channel delivery: 1–1000 account IDs. Omit for email. */
		account_ids?: Array<string>;
		/** Required for email delivery: 1–1000 contact IDs. Omit for channel. */
		contact_ids?: Array<string>;
		/** Delivery channel. Channel delivery uses connected Slack or Teams channels. */
		delivery_method: 'email' | 'channel';
		/** Stable retry key scoped to the organization and authenticated caller, at most 128 bytes. Reuse the original details and key to return the existing broadcast without overwriting edits. */
		idempotency_key: string;
		/** Optional accounts excluded from a channel audience, with reasons for the reviewer. */
		left_out_accounts?: Array<PylonBroadcastLeftOutAccountInput>;
		/** Finished message body as HTML. */
		message_html: string;
		/** Internal broadcast name. */
		name: string;
		/** Enabled teammate who owns the draft. Defaults to the authenticated teammate. Required for an API token that is not linked to a teammate. */
		owner_id?: string;
		/** Campaign kind, independent of lifecycle state. Omission always means send_once. Only send_once is currently supported for creation. Creation always saves a draft. */
		send_method?: 'send_once';
		/** Optional email support inbox. If omitted, select an inbox in the editor before sending. */
		sender_email_app_id?: string;
		/** Required for email; omit for channel broadcasts. */
		subject?: string;
	};
	'broadcasts.get': {
		/** The broadcast ID. */
		id: string;
	};
	'callRecordings.create': {
		/** The ID of the account to link this call recording to. If provided, the participant emails are not used for account matching, and an unknown ID returns 400. If omitted, Pylon matches an account from the participant emails, ignoring your organization's own domains; the recording is created without… */
		account_id?: string;
		/** The source of the recording. Must be `custom_call_recorder`, which requires the Custom Call Recorder integration to be enabled. */
		app_type: 'custom_call_recorder';
		/** The transcript, one entry per utterance. `custom_call_recorder` takes its transcript only from this field and ignores a plain-text transcript. */
		call_recording_messages: Array<PylonCreateCallRecordingMessageRequestInput>;
		/** Custom fields to set on the call recording. Use slugs from GET /custom-fields?object_type=meeting. Each entry needs a slug and either value or values, not both. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** When the call ended, in RFC3339 format (e.g. 2025-01-01T01:00:00Z). */
		end_time: string;
		/** Comma-separated emails of everyone on the call (e.g. "alice@customer.com,bob@yourcompany.com"). Used to match the account when account_id is omitted. Every speaker_email in call_recording_messages must be in this list or match primary_user_email. */
		participant_emails?: string;
		/** The email of the Pylon user who owns the recording. Counted as a participant, so it does not need to be repeated in participant_emails. */
		primary_user_email?: string;
		/** Your unique ID for this recording. Pylon deduplicates on recording_id and app_type: a request that reuses a recording_id returns the existing recording unchanged. Send a unique value for every call; if you omit it, every request after the first returns the same recording. Maximum 191 characters. */
		recording_id?: string;
		/** A link to the recording in your call recorder. Maximum 255 characters. */
		recording_url?: string;
		/** When the call started, in RFC3339 format (e.g. 2025-01-01T00:00:00Z). */
		start_time: string;
		/** The title of the call recording. */
		title?: string;
	};
	'callRecordings.delete': {
		/** The Pylon ID of the call recording to delete. */
		id: string;
	};
	'callRecordings.get': {
		/** The ID of the call recording to fetch. */
		id: string;
	};
	'callRecordings.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `account_id`: `equals`, `in`, `not_in`, `is_set`, `is_unset`; `source`: `equals`, `in`, `not_in`; `title`: `equals`, `string_contains`; `start_time`: `time_is_after`, `time_is_before`, `time_range`. Timestamp values use RFC 3339 format, such as… */
		filter?: PylonFilterInput;
		/** The number of call recordings to fetch. Defaults to 100. Must be greater than 0 and less than or equal to 1000. */
		limit?: number;
	};
	'callRecordings.update': {
		/** The ID of the call recording to update. */
		id: string;
		/** The account ID to associate with the call recording. Pass an empty string to remove the account association. */
		account_id?: string;
		/** An array of custom fields to set on the call recording. Only passed in fields will be modified. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
	};
	'collections.create': {
		/** The ID of the knowledge base the article is being added to. */
		id: string;
		/** Description of the collection. */
		description?: string;
		/** The ID of the parent collection. */
		parent_collection_id?: string;
		/** The slug of the collection. Defaults to a slug based on the title. */
		slug?: string;
		/** The title of the collection. */
		title: string;
		visibility_config?: PylonCollectionVisibilityConfigInput;
	};
	'collections.delete': {
		/** The ID of the knowledge base that the collection belongs to. */
		id: string;
		/** The ID of the collection to delete. */
		collection_id: string;
	};
	'collections.get': {
		/** The ID of the knowledge base */
		id: string;
		/** The ID of the collection */
		collection_id: string;
	};
	'collections.list': {
		/** The ID of the knowledge base */
		id: string;
	};
	'collections.update': {
		/** The ID of the knowledge base that the collection belongs to. */
		id: string;
		/** The ID of the collection to update. */
		collection_id: string;
		/** The description of the collection. */
		description?: string;
		/** The slug of the collection. */
		slug?: string;
		/** The title of the collection. */
		title?: string;
		visibility_config?: PylonCollectionVisibilityConfigInput;
	};
	'contacts.create': {
		/** The external ID of the account that this contact belongs to. Cannot be used together with account_id. */
		account_external_id?: string;
		/** The account that this contact belongs to. */
		account_id?: string;
		/** The avatar URL of the contact. Must be a square .png, .jpg or .jpeg. */
		avatar_url?: string;
		/** An array of custom fields to be applied to this contact. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** The email of the contact. */
		email?: string;
		/** An array of external IDs to be used on this contact. */
		external_ids?: Array<PylonExternalIDInput>;
		/** The name of the contact. */
		name: string;
		/** The phone numbers of the contact. Must contain only digits 0-9, optionally preceded by + (E.164, e.g. +4365446231), and be 15 digits or less. Include the + and country code for non-US numbers; a 10-digit number without + is treated as US. */
		phone_numbers?: Array<string>;
		/** The portal role to assign to the contact. If not provided uses the default portal role from the portal settings. Known values: `no_access`, `member`, `admin`. This list is not exhaustive. */
		portal_role?: string;
		/** The ID of the custom portal role to assign to the contact. Takes precedence over portal_role if provided. */
		portal_role_id?: string;
		/** The primary phone number. Must be in the list of phone_numbers. If there are any phone_numbers and this is not specified, the first phone number will be primary. */
		primary_phone_number?: string;
	};
	'contacts.delete': {
		/** The ID or external ID of the contact to delete. */
		id: string;
	};
	'contacts.get': {
		/** The ID or external ID of the contact. */
		id: string;
	};
	'contacts.list': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of contacts to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'contacts.merge': {
		/** The ID of the contact to merge into the surviving contact. This contact is permanently deleted after its data is transferred. */
		merge_contact_id: string;
		/** The ID of the contact that will survive the merge and receive the merged data. If the merged contact belongs to an account, this contact must belong to the same account. */
		merge_into_contact_id: string;
	};
	'contacts.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `id`: `equals`, `in`, `not_in`; `email`: `equals`, `in`, `not_in`, `string_contains`, `string_does_not_contain`; `name`: `equals`, `in`, `not_in`, `string_contains`, `string_does_not_contain`; `account_id`: `equals`, `in`, `not_in`; `updated_at`:… */
		filter?: PylonFilterInput;
		/** The number of contacts to fetch. Defaults to 100. Must be between 1 and 1000. */
		limit?: number;
		/** Text search across contact name, primary email, secondary emails, primary phone number, and secondary phone numbers. Results are intersected with any provided filter. */
		search_text?: string;
	};
	'contacts.sendPortalInvitation': {
		/** The ID of the contact to invite. */
		id: string;
	};
	'contacts.update': {
		/** The ID or external ID of the contact to update. */
		id: string;
		/** The external ID of the account to move the contact to. Cannot be used together with account_id. */
		account_external_id?: string;
		/** The account to move the contact to. If empty string is passed in, the contact will be removed from its account. */
		account_id?: string;
		/** The avatar URL of the contact. Must be a square .png, .jpg or .jpeg. */
		avatar_url?: string;
		/** An array of custom fields to be applied to this contact. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** The email of the contact. Replaces all of the contact's emails with this single email. Cannot be used together with the `emails` array field. */
		email?: string;
		/** The emails of the contact as an array. Cannot be used together with the singular `email` field. Each entry must include an `email` string and an optional `is_primary` boolean. If no email is marked as primary, the first email becomes the primary. */
		emails?: Array<PylonUpdateContactEmailInput>;
		/** An array of external IDs to be used on this contact. If provided, the contact's external IDs will be updated to the given external IDs. */
		external_ids?: Array<PylonExternalIDInput>;
		/** The name of the contact. */
		name?: string;
		/** The phone numbers of the contact. Must contain only digits 0-9, optionally preceded by + (E.164, e.g. +4365446231), and be 15 digits or less. Include the + and country code for non-US numbers; a 10-digit number without + is treated as US. */
		phone_numbers?: Array<string>;
		/** The portal role to assign to the contact. Can be one of `no_access`, `member`, or `admin`, or a custom role slug. Known values: `no_access`, `member`, `admin`. This list is not exhaustive. */
		portal_role?: string;
		/** The ID of the custom portal role to assign to the contact. Takes precedence over portal_role if provided. */
		portal_role_id?: string;
		/** The primary phone number. Must be in the list of phone_numbers. If there are any phone_numbers and this is not specified, the first phone number will be primary. */
		primary_phone_number?: string;
	};
	'customFields.create': {
		/** The default value for single-valued custom fields. */
		default_value?: string;
		/** The default values for multi-valued custom fields. */
		default_values?: Array<string>;
		/** The description of the custom field. */
		description?: string;
		/** Field-wide instructions for how AI should populate the field. For AI-enabled fields, an empty value falls back to description. */
		instructions?: string;
		/** Whether AI should populate the field. Web research fields are always AI-enabled. */
		is_ai_enabled?: boolean;
		/** JSON schema for structured web research results. Required for contact web research fields. */
		json_schema?: string;
		/** The label of the custom field. */
		label: string;
		/** The object type of the custom field. Can be "account", "issue", "contact", "task", "project", "meeting", "opportunity", or "feature_request". */
		object_type:
			| 'account'
			| 'issue'
			| 'contact'
			| 'task'
			| 'project'
			| 'meeting'
			| 'opportunity'
			| 'feature_request';
		/** The list of options for the select or multiselect custom field. Option slugs may contain only letters, numbers, and underscores. */
		select_options?: Array<PylonCustomFieldDefinitionSelectOptionInput>;
		/** The slug of the custom field. May contain only lowercase letters, numbers, and underscores. Derived from the label when omitted. */
		slug?: string;
		/** The type of the custom field. Can be one of `text`, `number`, `boolean`, `date`, `datetime`, `user`, `url`, `select`, `multiselect`, or `web_research`. Number fields accept integers and fractional values, such as 7.4; decimal is not a separate field type. Web research is supported for accounts… */
		type: string;
	};
	'customFields.createSelectOption': {
		/** The ID of the custom field. */
		id: string;
		/** The AI description used to help AI-enabled fields select this option. */
		ai_description?: string;
		/** The display label of the option. */
		label: string;
		/** The API slug stored as the option value. May contain only letters, numbers, and underscores. */
		slug: string;
	};
	'customFields.deleteSelectOption': {
		/** The ID of the custom field. */
		id: string;
		/** The current option slug. */
		current_slug: string;
	};
	'customFields.get': {
		/** The ID of the custom field. */
		id: string;
	};
	'customFields.list': {
		/** The object type of the custom fields. Can be "account", "issue", "contact", "task", "project", "meeting", "opportunity", or "feature_request". */
		object_type:
			| 'account'
			| 'issue'
			| 'contact'
			| 'task'
			| 'project'
			| 'meeting'
			| 'opportunity'
			| 'feature_request';
	};
	'customFields.update': {
		/** The ID of the custom field. */
		id: string;
		/** Options to add without replacing existing options or changing existing labels and AI criteria. New slugs may contain only letters, numbers, and underscores. Cannot be combined with select_options. */
		add_select_options?: Array<PylonCustomFieldDefinitionSelectOptionInput>;
		/** The default value for single-valued custom fields. */
		default_value?: string;
		/** The default values for multi-valued custom fields. */
		default_values?: Array<string>;
		/** The description of the custom field. */
		description?: string;
		/** Field-wide instructions for how AI should populate the field. An empty string clears saved instructions when AI is disabled. */
		instructions?: string;
		/** Whether AI should populate the field. Omit to preserve the current setting. */
		is_ai_enabled?: boolean;
		/** The label of the custom field. */
		label?: string;
		/** AI selection criteria keyed by exact option slug. Omitted options are preserved; an empty string clears an option's criteria. */
		option_descriptions?: Record<string, string>;
		requirement?: PylonUpdateCustomFieldRequirementInput;
		/** The complete list of options for a select or multiselect custom field. New slugs may contain only letters, numbers, and underscores. Options missing from the list are deleted and their stored values are cleared asynchronously. Prefer the dedicated select option endpoints, which can rename an… */
		select_options?: Array<PylonCustomFieldDefinitionSelectOptionInput>;
		/** The slug of the custom field. */
		slug?: string;
		/** Whether the custom field shows on records in Pylon by default. When false, it shows only where a field visibility condition makes it visible. Omit to keep the current setting. */
		visible_by_default?: boolean;
	};
	'customFields.updateSelectOption': {
		/** The ID of the custom field. */
		id: string;
		/** The current option slug. */
		current_slug: string;
		/** A replacement AI description. Pass an empty string to clear it. */
		ai_description?: string;
		/** A replacement display label. */
		label?: string;
		/** A replacement API slug. New slugs may contain only letters, numbers, and underscores. Existing object values and persisted filters are migrated to this slug. */
		slug?: string;
	};
	'customObjects.create': {
		/** The type slug of the custom object (e.g. "companies"). */
		type: string;
		/** Custom field values to set on the object, keyed by field slug. To link the object to an account, pass the built-in Account relationship field as `custom_fields.account.value`, for example `{"custom_fields":{"account":{"value":"account_uuid"}}}`. */
		custom_fields?: Record<string, PylonCustomFieldValueInput>;
		/** The name of the custom object. */
		name: string;
	};
	'customObjects.delete': {
		/** The type slug of the custom object (e.g. "companies"). */
		type: string;
		/** The ID of the custom object. */
		id: string;
	};
	'customObjects.get': {
		/** The type slug of the custom object (e.g. "companies"). */
		type: string;
		/** The ID of the custom object. */
		id: string;
	};
	'customObjects.list': {
		/** The type slug of the custom object (e.g. "companies"). */
		type: string;
		/** Pagination cursor for the next page. */
		cursor?: string;
		/** Number of results per page. Defaults to 25, max 100. */
		limit?: number;
	};
	'customObjects.search': {
		/** The type slug of the custom object (e.g. "companies"). */
		type: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `name`: `equals`, `in`, `not_in`, `string_contains`, `string_does_not_contain`, `is_set`, `is_unset`; `account`: `equals`, `in`, `not_in`, `is_set`, `is_unset`; `created_at`: `time_is_after`, `time_is_before`, `time_range`; `updated_at`:… */
		filter?: PylonFilterInput;
		/** The number of results to fetch. Defaults to 25, max 100. */
		limit?: number;
	};
	'customObjects.update': {
		/** The type slug of the custom object (e.g. "companies"). */
		type: string;
		/** The ID of the custom object. */
		id: string;
		/** Custom field values to set on the object, keyed by field slug. To update the linked account, pass the built-in Account relationship field as `custom_fields.account.value`, for example `{"custom_fields":{"account":{"value":"account_uuid"}}}`. */
		custom_fields?: Record<string, PylonCustomFieldValueInput>;
		/** The name of the custom object. */
		name?: string;
	};
	'customObjects.updateMany': {
		/** The type slug of the custom object (e.g. "opportunity"). */
		type: string;
		/** Custom field values to apply to every listed custom object, keyed by field slug. To unset a field, pass its slug with an empty value. */
		custom_fields?: Record<string, PylonCustomFieldValueInput>;
		/** The IDs of the custom objects to update. Must be between 1 and 100 IDs. */
		ids: Array<string>;
	};
	'emailSuppressions.delete': {
		/** The ID of the email suppression to remove. */
		id: string;
	};
	'emailSuppressions.list': {
		/** Only return the suppression for this email address, if one exists. */
		email?: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of suppressions to fetch. Defaults to 100. Must be greater than 0 and less than or equal to 1000. */
		limit?: number;
	};
	'featureRequests.addEvidence': {
		/** The ID of the feature request. */
		id: string;
		/** The ID of the customer account to link to the feature request. */
		account_id: string;
		/** A summary explaining why this account is linked. Defaults to "Account manually linked via API." */
		summary?: string;
	};
	'featureRequests.create': {
		/** The description of the feature request. Ignored when should_auto_fetch_evidence is true, since the description is then generated from gathered evidence. */
		description?: string;
		/** When true, asynchronously gathers supporting evidence and generates a description, mirroring the in-app experience. Defaults to false, which creates the feature request as-is. */
		should_auto_fetch_evidence?: boolean;
		/** The title of the feature request. */
		title: string;
	};
	'featureRequests.delete': {
		/** The ID of the feature request to delete. */
		id: string;
	};
	'featureRequests.get': {
		/** The ID of the feature request to fetch. */
		id: string;
		/** Whether to include evidence items in the response. Defaults to false. */
		fetch_evidence?: boolean;
	};
	'featureRequests.linkExternalIssue': {
		/** The ID of the feature request to link an external issue to. */
		id: string;
		/** The ID or human-readable key of the external issue in the source system. */
		external_issue_id: string;
		/** Operation to perform. Use "link" to link the issue (default) or "unlink" to unlink it. */
		operation?: string;
		/** The source system of the external issue (e.g., "linear", "asana", "jira", "github", "shortcut"). */
		source: string;
	};
	'featureRequests.merge': {
		/** The IDs of the Feature Requests to merge into the surviving Feature Request. Must contain between 1 and 100 unique IDs. */
		merge_feature_request_ids: Array<string>;
		/** The ID of the Feature Request that will survive the merge. */
		merge_into_feature_request_id: string;
	};
	'featureRequests.search': {
		/** Filter by one or more account IDs. Returns only feature requests with evidence linked to any of the given accounts. */
		account_ids?: Array<string>;
		/** The pagination cursor returned by the previous page. Reuse the same query and filters. */
		cursor?: string;
		/** The maximum number of feature requests to return. Defaults to 100, max 1000. */
		limit?: number;
		/** A search query string for keyword matching. Pagination covers the ranked search results when a query is provided. Omit the query to list all feature requests matching the filters. */
		query?: string;
		/** Filter by one or more request statuses. Each value can be a built-in status (new, in_progress, closed, archived) or a custom status slug. */
		request_statuses?: Array<string>;
	};
	'featureRequests.setPortalVisibility': {
		/** The ID of the feature request. */
		id: string;
		/** The account IDs to add or remove portal visibility for. */
		account_ids: Array<string>;
		/** Whether the specified accounts should be able to see this feature request in the portal. True to add visibility, false to remove. */
		visible: boolean;
	};
	'featureRequests.update': {
		/** The ID of the feature request to update. */
		id: string;
		/** An array of custom fields to set. Only passed-in fields will be modified. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** The new request status. Can be a built-in status (new, in_progress, closed, archived) or a custom status slug. */
		request_status?: string;
	};
	'issueGroups.addChildren': {
		/** The ID of the issue group. */
		issue_group_id: string;
		/** The IDs of the issues to add to the group. At least one is required. */
		child_issue_ids: Array<string>;
	};
	'issueGroups.create': {
		/** The IDs of the issues to include in the group. At least one is required. */
		child_issue_ids: Array<string>;
		/** The title of the issue group. */
		title: string;
	};
	'issueGroups.removeChild': {
		/** The ID of the issue group. */
		issue_group_id: string;
		/** The ID of the child issue to remove. */
		child_issue_id: string;
	};
	'issueStatuses.list': Record<string, never>;
	'issues.create': {
		/** The account that this issue belongs to. If requester_id is also provided, the requester must belong to this account. If requester_email is provided, the contact is found or created in this account. */
		account_id?: string;
		/** The user the issue should be assigned to. */
		assignee_id?: string;
		/** URLs of files to attach to the issue's first message. */
		attachment_urls?: Array<string>;
		/** Whether the requester's identity has NOT been verified. Defaults to false (verified). */
		author_unverified?: boolean;
		/** The HTML content of the body of the issue. */
		body_html: string;
		/** The contact to attribute the first message to. This controls the message author, not the issue requester. Makes the message appear as a customer message rather than an internal note. Only one of user_id or contact_id can be provided. Requires destination_metadata. */
		contact_id?: string;
		/** Timestamp of when the issue was created. If not specified, the current time will be used. (RFC3339) */
		created_at?: string;
		/** An array of custom fields to be used on this issue. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** The ID of a custom issue source (created in the App Directory under Chat > Add Custom Chat App). Sets the issue source to the custom source's slug. Use this for channels Pylon doesn't natively support (e.g. WeChat). Cannot be combined with destination_metadata. */
		custom_issue_source_id?: string;
		/** Whether the issue should be visible in the customer portal. When destination is "customer_portal", this is set to true and cannot be false. */
		customer_portal_visible?: boolean;
		destination_metadata?: PylonDestinationMetadataInput;
		/** The priority of the issue. Can be one of: urgent, high, medium, or low. */
		priority?: 'urgent' | 'high' | 'medium' | 'low';
		/** The URL of an avatar of the requester. */
		requester_avatar_url?: string;
		/** The email of the customer this issue is for. Used when requester_id is omitted. If no matching contact exists, one will be created. When account_id is provided, the contact is found or created in that account. This does not control who authored the first message. */
		requester_email?: string;
		/** The customer this issue is for. Sets the "Requester" shown in the issue sidebar but does not control who authored the first message. If account_id is omitted, the requester's primary account is used when available. If requester_email is also provided, requester_id takes precedence. */
		requester_id?: string;
		/** The optional full name of the requester. Used when creating a new contact via requester_email. */
		requester_name?: string;
		/** The phone number of a new requester. Only supported for direct WhatsApp delivery and cannot be combined with requester_id, requester_email, requester_name, or requester_avatar_url. The number is normalized to E.164 format and used to create a phone-only contact in the same transaction as the issue. */
		requester_phone_number?: string;
		/** An array of strings to use as tags on this issue. If provided, the issue tags will be updated to the given tags. */
		tags?: Array<string>;
		/** The ID of the team this issue should be assigned to. */
		team_id?: string;
		/** The title of the issue. */
		title: string;
		/** Set to "ticket" to create the issue as a ticket. Issues with destination "slack" are otherwise created as conversations so that new top-level channel messages can be grouped into them; all other issues are created as tickets. */
		type?: 'ticket';
		/** The internal Pylon user to attribute the first message to. This does not assign the user as the requester. Only one of user_id or contact_id can be provided. If neither is set, the API token's user is used. */
		user_id?: string;
	};
	'issues.createAiResponse': {
		/** The ID or number of the issue to create an AI response for. */
		id: string;
		/** The ID of the AI agent to use to create the AI response. */
		ai_agent_id: string;
		/** Whether to post the AI response as an internal note on the issue. */
		post_as_internal_note?: boolean;
	};
	'issues.createNote': {
		/** The ID of the issue. */
		id: string;
		/** URLs of files to attach to this internal note. */
		attachment_urls?: Array<string>;
		/** The body of the message in HTML. */
		body_html: string;
		email_info?: PylonCreateIssueNoteEmailInfoInput;
		/** The ID of an internal note whose thread should receive the new note. Use the top-level `id` from GET /issues/{id}/messages. Cannot be combined with thread_id. */
		message_id?: string;
		/** The ID of the internal thread to post the note to. Use the `id` field (not `thread_id`) from GET /issues/{id}/threads. Cannot be combined with message_id. */
		thread_id?: string;
		/** Optional name for a new Pylon-only internal thread. Used only when neither thread_id nor message_id is provided and no Slack-backed internal thread exists. */
		thread_name?: string;
		/** Optional user ID to post the message as. If not provided, the API token user will be used. */
		user_id?: string;
	};
	'issues.createThread': {
		/** The ID of the issue to create a thread for. */
		id: string;
		/** The name of the thread. */
		name?: string;
		/** The Slack channel ID to sync the thread to. When slack_thread_ts is also provided, links that existing Slack thread. Otherwise, creates a new Slack-backed thread. Linking an existing Slack thread imports its message history and enables ongoing synchronization. Creating or linking a Slack-backed… */
		slack_channel_id?: string;
		/** The root message timestamp of an existing Slack thread to link. Requires slack_channel_id. */
		slack_thread_ts?: string;
	};
	'issues.delete': {
		/** The ID of the issue to delete. */
		id: string;
	};
	'issues.get': {
		/** The ID or number of the issue to fetch. */
		id: string;
	};
	'issues.linkExternalIncident': {
		/** The ID or number of the issue to link the incident to. */
		id: string;
		/** The incident's reference (such as INC-123 or ROOT-123) or its ID in the incident system. */
		incident_id: string;
		/** Operation to perform. Use "link" to link the incident (default) or "unlink" to unlink it. */
		operation?: string;
		/** The incident system the incident belongs to. It must be connected to the organization. Valid values: "incident_io", "rootly" */
		source: 'incident_io' | 'rootly';
	};
	'issues.linkExternalIssues': {
		/** The ID or number of the issue to link external issues to. */
		id: string;
		/** The ID of the external issue in the source system. */
		external_issue_id: string;
		/** Operation to perform. Use "link" to link issues (default) or "unlink" to unlink issues. */
		operation?: string;
		/** The source system of the external issue (e.g., "linear", "asana", "jira", "github", "shortcut"). */
		source: string;
	};
	'issues.list': {
		/** The start of the time range, filtering on the issue's created_at (inclusive). Use RFC 3339 with Z or an offset such as +01:00 (the SDK URL-encodes it). The duration between start_time and end_time must be less than or equal to 365 days. */
		start_time: string;
		/** The end of the time range, filtering on the issue's created_at (exclusive). Use RFC 3339 with Z or an offset such as +01:00 (the SDK URL-encodes it). The duration between start_time and end_time must be less than or equal to 365 days. */
		end_time: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of issues to fetch. Defaults to 20000. Set to 0 or omit to use the default. Must be between 0 and 20000. */
		limit?: number;
	};
	'issues.listFollowers': {
		/** The ID or number of the issue to get followers for. */
		id: string;
	};
	'issues.listSurveyResponses': {
		/** The ID or number of the issue. */
		id: string;
		/** Filter responses by survey template ID. */
		survey_id?: string;
		/** Filter responses submitted after this time (RFC3339 format). */
		submitted_after?: string;
		/** Filter responses submitted before this time (RFC3339 format). */
		submitted_before?: string;
		/** The cursor for pagination. */
		cursor?: string;
		/** The number of responses to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'issues.listThreads': {
		/** The ID of the issue to fetch threads for. */
		id: string;
	};
	'issues.listVoiceCalls': {
		/** The ID of the issue to fetch voice calls for. */
		id: string;
	};
	'issues.markSpam': {
		/** The IDs of the issues to mark as spam. Must contain between 1 and 100 IDs. */
		issue_ids: Array<string>;
	};
	'issues.merge': {
		/** Optional plain-text message sent to the customer on each merged Slack or form issue before it is merged. */
		closing_message?: string;
		/** The IDs or numbers of the issues to merge into the primary issue. Must contain between 1 and 50 issues, all in the same account as the primary issue. */
		duplicate_issue_ids: Array<string>;
		/** The ID or number of the issue to merge into. It keeps its ID and receives the messages of the merged issues. */
		primary_issue_id: string;
	};
	'issues.reply': {
		/** The ID of the issue. */
		id: string;
		/** URLs of files to attach to this reply. */
		attachment_urls?: Array<string>;
		/** The body of the message in HTML. */
		body_html: string;
		/** Optional contact ID to post the message as. Only one of user_id or contact_id can be provided. */
		contact_id?: string;
		custom_source?: PylonCustomSourceInfoInput;
		email_info?: PylonCreateIssueReplyEmailInfoInput;
		/** The top-level Pylon message ID to reply to, from the `id` field returned by GET /issues/{id}/messages. The message must belong to the issue in the request path and must be customer-visible, not an internal note. This selects the external conversation or thread where the reply is delivered. For… */
		message_id: string;
		/** Optional user ID to post the message as. Only one of user_id or contact_id can be provided. */
		user_id?: string;
	};
	'issues.saveDraftReply': {
		/** The ID of the issue. */
		id: string;
		/** The draft's BCC recipients. See to_emails. */
		bcc_emails?: Array<string>;
		/** The draft body in HTML. */
		body_html: string;
		/** The draft's CC recipients. See to_emails. */
		cc_emails?: Array<string>;
		/** The draft's To recipients. If any of to_emails, cc_emails, or bcc_emails is provided, the draft uses exactly those lists and an omitted list is saved empty; omit all three to use the composer's default recipients. */
		to_emails?: Array<string>;
		/** The active Pylon user who should own and see the draft. Defaults to the API-token user when it is a human Pylon user; required for unlinked or service API tokens. */
		user_id?: string;
	};
	'issues.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `created_at`: `time_is_after`, `time_is_before`, `time_range`; `account_id`: `equals`, `in`, `not_in`, `is_set`, `is_unset`; `customer_portal_visible`: `equals`, `in`, `not_in`; `ticket_form_id`: `equals`, `in`, `not_in`, `is_set`, `is_unset`;… */
		filter?: PylonFilterInput;
		/** The number of issues to fetch. Defaults to 100. Must be between 1 and 1000. */
		limit?: number;
		/** Fuzzy text search. Results are intersected with any provided filter. */
		search_text?: string;
		/** The order of results, as a list of sort keys. Only one sort key is supported right now. Omit for the default order. Send the same sort with every page of a cursor. */
		sort?: Array<PylonSearchIssuesSortInput>;
	};
	'issues.snooze': {
		/** The ID or number of the issue to snooze. */
		id: string;
		/** The date and time to snooze the issue until. (RFC3339) */
		snooze_until: string;
	};
	'issues.update': {
		/** The ID of the issue to update. */
		id: string;
		/** The ID of the account that this issue belongs to. To remove the account, pass an empty string and also provide requester_id. The requester can be cleared with an empty string or retained if it has no account memberships. Account removal is supported only for manual, form, and email issues. */
		account_id?: string;
		/** The ID of the user who should be assigned to this issue. If empty string is passed in, the issue assignee will be removed. */
		assignee_id?: string;
		/** An array of custom fields to be used on this issue. Only passed in fields will be modified. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** The customer-facing title displayed in the customer portal, separate from the internal issue title. At most 191 characters. Pass an empty string to clear it. Omit to leave unchanged. */
		customer_portal_title?: string;
		/** Whether the issue should be visible in the customer portal. */
		customer_portal_visible?: boolean;
		/** The ID of the requester that this issue is on behalf of. If an empty string is passed, the requester will be removed. This field must be provided when removing the issue's account, and a retained requester must not belong to any account. */
		requester_id?: string;
		/** Deprecated: Use requester_id instead. */
		requestor_id?: string;
		/** The state this issue should be moved to. Standard values are `new`, `waiting_on_you`, `waiting_on_customer`, `on_hold`, and `closed`; custom status slugs are also supported. */
		state?: string;
		/** An array of strings to use as tags on this issue, applied according to tags_apply_mode. By default the issue tags will be updated to be exactly the given tags. */
		tags?: Array<string>;
		/** The mode for applying tags. Valid values: "append_only", "remove_only", "replace". Defaults to "replace". */
		tags_apply_mode?: 'append_only' | 'remove_only' | 'replace';
		/** The ID of the team this issue should be assigned to. If empty string is passed in, any assigned team will be removed. */
		team_id?: string;
		/** The title of the issue. */
		title?: string;
		/** The type of the issue. Set to "ticket" to upgrade a conversation to a support ticket. Cannot be downgraded from "ticket" to "conversation". */
		type?: 'conversation' | 'ticket';
	};
	'issues.updateFollowers': {
		/** The ID or number of the issue to add followers to. */
		id: string;
		/** The IDs of contacts to add as followers. */
		contact_ids?: Array<string>;
		/** Operation to perform. Use "add" to add followers (default) or "remove" to remove followers. */
		operation?: string;
		/** The IDs of users to add as followers. */
		user_ids?: Array<string>;
	};
	'issues.updateMany': {
		/** The ID of the user to assign the issues to. If empty string is passed in, the issues will be unassigned. */
		assignee_id?: string;
		/** Custom fields to set on the issues. Only passed in fields are modified. Clearing a custom field is not supported in bulk; use PATCH /issues/{id}. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** Whether the issues should be visible in the customer portal. */
		customer_portal_visible?: boolean;
		/** The IDs of the issues to update. Must contain between 1 and 100 IDs. */
		issue_ids: Array<string>;
		/** The state to move the issues to. Standard values are `new`, `waiting_on_you`, `waiting_on_customer`, `on_hold`, and `closed`; custom status slugs are also supported. */
		state?: string;
		/** Tags to apply to the issues, according to tags_apply_mode. */
		tags?: Array<string>;
		/** The mode for applying tags. Valid values: "append_only", "remove_only", "replace". Defaults to "replace". */
		tags_apply_mode?: 'append_only' | 'remove_only' | 'replace';
		/** The ID of the team to assign the issues to. If empty string is passed in, the team will be removed. Team assignment is applied asynchronously. */
		team_id?: string;
	};
	'knowledgeBaseThemes.get': {
		/** The ID of the knowledge base. */
		id: string;
		/** The ID of the theme. */
		theme_id: string;
	};
	'knowledgeBaseThemes.publish': {
		/** The ID of the knowledge base. */
		id: string;
		/** The ID of the theme. */
		theme_id: string;
	};
	'knowledgeBaseThemes.updateDraft': {
		/** The ID of the knowledge base. */
		id: string;
		/** The ID of the theme. */
		theme_id: string;
		/** The complete theme files to replace. Changes are saved as drafts and are not published. */
		assets: Array<PylonUpdateKnowledgeBaseThemeAssetInput>;
	};
	'knowledgeBases.get': {
		/** The ID of the knowledge base. */
		id: string;
	};
	'knowledgeBases.list': Record<string, never>;
	'macroGroups.list': Record<string, never>;
	'macros.create': {
		conditions?: PylonFilterInput;
		edit_visibility?: PylonVisibilityInputInput;
		/** The ID of the macro group this macro belongs to. */
		macro_group_id: string;
		/** The name of the macro. */
		name: string;
		/** The HTML content of the macro. */
		text_html: string;
		/** The type of text: "reply", "note", or "email". Defaults to "reply". */
		text_type?: string;
		visibility?: PylonVisibilityInputInput;
	};
	'macros.delete': {
		/** The ID of the macro to delete. */
		id: string;
	};
	'macros.get': {
		/** The ID of the macro. */
		id: string;
	};
	'macros.list': {
		/** Filter macros by macro group ID. */
		macro_group_id?: string;
	};
	'macros.update': {
		/** The ID of the macro to update. */
		id: string;
		conditions?: PylonFilterInput;
		edit_visibility?: PylonVisibilityInputInput;
		/** The ID of the macro group this macro belongs to. */
		macro_group_id?: string;
		/** The name of the macro. */
		name?: string;
		/** The HTML content of the macro. */
		text_html?: string;
		/** The type of text: "reply", "note", or "email". */
		text_type?: string;
		visibility?: PylonVisibilityInputInput;
	};
	'me.get': Record<string, never>;
	'messages.addReaction': {
		/** The ID or number of the issue that the message belongs to. */
		id: string;
		/** The ID of the message to react to. */
		message_id: string;
		/** The emoji name without colons, as Slack names it, such as "eyes" or "white_check_mark". Slack workspace custom emoji names are accepted too. */
		name: string;
	};
	'messages.delete': {
		/** The ID of the issue that the message belongs to. */
		id: string;
		/** The ID of the message to delete. */
		message_id: string;
	};
	'messages.get': {
		/** The ID of the issue that the message belongs to. */
		id: string;
		/** The top-level Pylon message ID, from the `id` field returned by GET /issues/{id}/messages. */
		message_id: string;
	};
	'messages.list': {
		/** The ID of the issue to fetch messages for. */
		id: string;
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of messages to fetch. Must be greater than 0 and at most 1000. If omitted, all messages are returned for backward compatibility. */
		limit?: number;
		/** Return only customer-visible messages, excluding internal notes and hidden messages. Clears BCC recipients, email-open tracking, Slack, Microsoft Teams, and Google Chat metadata, internal thread IDs, and the author's internal user email. Defaults to false. This does not enforce a portal… */
		public_only?: boolean;
	};
	'messages.redact': {
		/** The ID of the issue that the message belongs to. */
		id: string;
		/** The ID of the message to redact. */
		message_id: string;
		/** Whether to permanently delete the message's attachments. Defaults to true. */
		redact_attachments?: boolean;
		/** Replacement message body in HTML. The caller is responsible for replacing any sensitive portions. Defaults to "This message has been redacted." */
		redacted_body_message?: string;
	};
	'messages.removeReaction': {
		/** The ID or number of the issue that the message belongs to. */
		id: string;
		/** The ID of the message to remove the reaction from. */
		message_id: string;
		/** The emoji name without colons, such as "eyes". */
		name: string;
	};
	'messages.update': {
		/** The ID of the issue that the message belongs to. */
		id: string;
		/** The ID of the message to edit. */
		message_id: string;
		/** The new message body in HTML. Replaces the existing body. */
		body_html: string;
	};
	'milestones.create': {
		/** Account ID for this project */
		account_id?: string;
		/** Due date for this milestone, in RFC 3339 format */
		due_date?: string;
		/** Interpret due_date as a calendar date in UTC, without timezone conversion. Must be supplied with a nonempty due_date when true. */
		due_date_is_date_only?: boolean;
		/** Name for this milestone */
		name: string;
		/** Project ID for this milestone */
		project_id: string;
	};
	'milestones.delete': {
		/** The ID of the milestone to delete. */
		id: string;
	};
	'milestones.get': {
		/** The ID of the milestone to fetch. */
		id: string;
	};
	'milestones.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `project_id`: `equals`, `in`, `not_in`; `account_id`: `equals`, `in`, `not_in`, `is_set`, `is_unset`; `due_date`: `time_is_after`, `time_is_before`, `time_range`, `is_set`, `is_unset`; `created_at`: `time_is_after`, `time_is_before`, `time_range`;… */
		filter?: PylonFilterInput;
		/** The number of milestones to fetch. Defaults to 100. Must be between 1 and 1000. */
		limit?: number;
	};
	'milestones.update': {
		/** The ID of the milestone to update. */
		id: string;
		/** Due date for this milestone, in RFC 3339 format. Set to an empty string to clear it. */
		due_date?: string;
		/** Interpret due_date as a calendar date in UTC, without timezone conversion. Must be supplied with a nonempty due_date when true. */
		due_date_is_date_only?: boolean;
		/** Name for this milestone */
		name?: string;
	};
	'projects.create': {
		/** Account ID for this project */
		account_id: string;
		/** Instructions the AI follows when keeping this smart project up to date. Overrides the template's instructions when provided. */
		ai_instructions?: string;
		/** Customer portal visible for this project */
		customer_portal_visible?: boolean;
		/** Description HTML for this project */
		description_html?: string;
		/** End date for this project, in RFC 3339 format */
		end_date?: string;
		/** Name for this project. Required unless project_template_id is provided. When both are provided, this name overrides the template's name. */
		name?: string;
		/** Owner ID for this project */
		owner_id?: string;
		/** Project template ID for this project. When provided, it supplies defaults; non-empty name and description_html values and supplied ai_instructions, customer_portal_visible, and owner_id values override them. Supplying either start_date or end_date replaces both template dates. */
		project_template_id?: string;
		/** Start date for this project, in RFC 3339 format */
		start_date?: string;
	};
	'projects.delete': {
		/** The ID of the project to delete. */
		id: string;
	};
	'projects.get': {
		/** The ID of the project to fetch. */
		id: string;
	};
	'projects.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `account_id`: `equals`, `in`, `not_in`, `is_set`; `status`: `equals`, `in`, `not_in`; `owner_id`: `equals`, `in`, `not_in`, `is_set`, `is_unset`; `is_archived`: `equals`; `created_at`: `time_is_after`, `time_is_before`, `time_range`; `updated_at`:… */
		filter?: PylonFilterInput;
		/** The number of projects to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'projects.update': {
		/** The ID of the project to update. */
		id: string;
		/** Instructions the AI follows when keeping this smart project up to date. Set to an empty string to clear them. */
		ai_instructions?: string;
		/** An array of custom fields to be used on this project. Only passed in fields will be modified. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** Customer portal visible for this project */
		customer_portal_visible?: boolean;
		/** Description HTML for this project */
		description_html?: string;
		/** End date for this project, in RFC 3339 format. Set to an empty string to clear it. */
		end_date?: string;
		/** Whether the project is archived */
		is_archived?: boolean;
		/** Name for this project */
		name?: string;
		/** Owner ID for this project */
		owner_id?: string;
		/** Start date for this project, in RFC 3339 format. Set to an empty string to clear it. */
		start_date?: string;
	};
	'routeRedirects.create': {
		/** The ID of the knowledge base the route redirect is being added to. */
		id: string;
		/** The path to redirect from. */
		from_path: string;
		/** Language of the object to redirect to. If not specified, the default language of the knowledge base will be used. */
		language?: string;
		/** The ID of the article or collection to redirect to. Omit when object_type is "knowledgebase". */
		object_id?: string;
		/** The type of the object to redirect to: "article", "collection", or "knowledgebase" for the knowledge base homepage. */
		object_type: string;
	};
	'routeRedirects.delete': {
		/** The ID of the knowledge base. */
		id: string;
		/** The ID of the route redirect. */
		redirect_id: string;
	};
	'routeRedirects.list': {
		/** The ID of the knowledge base. */
		id: string;
	};
	'surveys.get': {
		/** The ID of the survey. */
		id: string;
	};
	'surveys.list': Record<string, never>;
	'surveys.listResponses': {
		/** The ID of the survey. */
		id: string;
		/** Filter responses submitted after this time (RFC3339 format). */
		submitted_after?: string;
		/** Filter responses submitted before this time (RFC3339 format). */
		submitted_before?: string;
		/** Filter responses by account ID. Required with contact_id when the caller has scoped account or contact access. */
		account_id?: string;
		/** Filter responses by contact ID. Required with account_id when the caller has scoped account or contact access. */
		contact_id?: string;
		/** The cursor for pagination. */
		cursor?: string;
		/** The number of responses to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'surveys.search': {
		/** The pagination cursor returned by the previous page. Reuse the same filter. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `updated_at`: `time_is_after`, `time_is_before`, `time_range`. Timestamp values use RFC 3339 format, such as `2026-10-01T00:00:00Z`. */
		filter?: PylonFilterInput;
		/** The number of surveys to fetch. Defaults to 100. Must be between 1 and 1000. */
		limit?: number;
	};
	'tags.create': {
		/** The hex code of the tag's color. */
		hex_color?: string;
		/** The object type of the associated object. Can be "account", "article", or "issue". */
		object_type: 'account' | 'article' | 'issue';
		/** The tag value. */
		value: string;
	};
	'tags.delete': {
		/** The ID of the tag to update. */
		id: string;
	};
	'tags.get': {
		/** The ID of the tag. */
		id: string;
	};
	'tags.list': Record<string, never>;
	'tags.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of tags to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
		/** Only return tags of this object type. Omit to search every type the caller can read. */
		object_type?: 'account' | 'article' | 'issue';
		/** Only return tags whose value contains this text. Spaces, hyphens, and underscores match each other. */
		search_text?: string;
	};
	'tags.update': {
		/** The ID of the tag to update. */
		id: string;
		/** The hex code of the tag's color. */
		hex_color?: string;
		/** The name of the tag. */
		value?: string;
	};
	'taskComments.create': {
		/** The ID of the task to add a comment to. */
		id: string;
		/** The body of the comment in HTML format. */
		body_html: string;
		/** Whether the comment is visible only to internal users. */
		is_internal?: boolean;
	};
	'taskComments.delete': {
		/** The ID of the task. */
		id: string;
		/** The ID of the comment to delete. */
		comment_id: string;
	};
	'taskComments.list': {
		/** The ID of the task to fetch comments for. */
		id: string;
	};
	'taskComments.update': {
		/** The ID of the task. */
		id: string;
		/** The ID of the comment to update. */
		comment_id: string;
		/** The updated body of the comment in HTML format. */
		body_html: string;
	};
	'taskStatuses.list': Record<string, never>;
	'tasks.create': {
		/** Account ID for this task */
		account_id?: string;
		/** Instructions the AI follows when evaluating this task in a smart project */
		ai_instructions?: string;
		/** Assignee ID for this task */
		assignee_id?: string;
		/** IDs of existing tasks that block this task */
		blocked_by_task_ids?: Array<string>;
		/** Body HTML for this task */
		body_html?: string;
		/** An array of custom fields to be used on this task. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** Customer portal visible for this task */
		customer_portal_visible?: boolean;
		/** Due date for this task, in RFC 3339 format */
		due_date?: string;
		/** Interpret due_date as a calendar date in UTC, without timezone conversion. Must be supplied with a nonempty due_date when true. */
		due_date_is_date_only?: boolean;
		/** Milestone ID for this task */
		milestone_id?: string;
		/** Parent task ID, to create this task as a subtask */
		parent_task_id?: string;
		/** Project ID for this task */
		project_id?: string;
		status?: PylonTaskStatusInput;
		/** Title for this task */
		title: string;
	};
	'tasks.delete': {
		/** The ID of the task to delete. */
		id: string;
	};
	'tasks.get': {
		/** The ID of the task to fetch. */
		id: string;
	};
	'tasks.linkExternalIssue': {
		/** The ID of the task to link an external issue to. */
		id: string;
		/** The ID or human-readable key of the external issue in the source system. */
		external_issue_id: string;
		/** Operation to perform. Use "link" to link the issue (default) or "unlink" to unlink it. */
		operation?: string;
		/** The source system of the external issue (e.g., "linear", "asana", "jira", "github", "shortcut"). */
		source: string;
	};
	'tasks.linkIssue': {
		/** The ID of the task to link a Pylon issue to. */
		id: string;
		/** The ID of the Pylon issue. */
		issue_id: string;
		/** Operation to perform. Use "link" to link the issue (default) or "unlink" to unlink it. */
		operation?: string;
	};
	'tasks.list': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The number of tasks to fetch. Defaults to 100. Must be greater than 0 and less than 1000. */
		limit?: number;
	};
	'tasks.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `account_id`: `equals`, `in`, `not_in`, `is_set`; `project_id`: `equals`, `in`, `not_in`, `is_set`, `is_unset`; `status`: `equals`, `in`, `not_in`; `assignee_id`: `equals`, `in`, `not_in`, `is_set`; `milestone_id`: `equals`, `in`, `not_in`,… */
		filter?: PylonFilterInput;
		/** The number of tasks to fetch. Defaults to 100. Must be between 1 and 1000. */
		limit?: number;
	};
	'tasks.update': {
		/** The ID of the task to update. */
		id: string;
		/** Instructions the AI follows when evaluating this task in a smart project. Set to an empty string to clear them. */
		ai_instructions?: string;
		/** Assignee ID for this task */
		assignee_id?: string;
		/** IDs of the tasks that block this task. If provided, replaces the task's current blocking tasks; pass an empty array to remove them all. */
		blocked_by_task_ids?: Array<string>;
		/** Body HTML for this task */
		body_html?: string;
		/** Completed at time for this task, in RFC 3339 format. The task must already have a completed status and completion date. */
		completed_at?: string;
		/** An array of custom fields to be used on this task. Only passed in fields will be modified. */
		custom_fields?: Array<PylonCustomFieldValueInput>;
		/** Customer portal visible for this task */
		customer_portal_visible?: boolean;
		/** Due date for this task, in RFC 3339 format. Set to an empty string to clear it. */
		due_date?: string;
		/** Interpret due_date as a calendar date in UTC, without timezone conversion. Must be supplied with a nonempty due_date when true. */
		due_date_is_date_only?: boolean;
		/** Milestone ID for this task */
		milestone_id?: string;
		/** Project ID for this task */
		project_id?: string;
		status?: PylonTaskStatusInput;
		/** Title for this task */
		title?: string;
	};
	'teams.create': {
		assignment_configuration?: PylonTeamAssignmentConfigurationInputInput;
		/** The name of the team. */
		name: string;
		schedule?: PylonTeamScheduleInputInput;
		/** The list of user IDs to add to the team. */
		user_ids?: Array<string>;
	};
	'teams.delete': {
		/** The ID of the team to delete. */
		id: string;
	};
	'teams.get': {
		/** The ID of the team to fetch. */
		id: string;
	};
	'teams.list': Record<string, never>;
	'teams.update': {
		/** The ID of the team to update. */
		id: string;
		assignment_configuration?: PylonTeamAssignmentConfigurationInputInput;
		/** The name of the team. */
		name?: string;
		schedule?: PylonTeamScheduleInputInput;
		/** The list of user IDs to add to the team. If provided, the team members will be updated to be exactly the given users. */
		user_ids?: Array<string>;
	};
	'ticketForms.get': {
		/** The ID of the ticket form to fetch. */
		id: string;
	};
	'ticketForms.list': Record<string, never>;
	'ticketForms.submit': {
		/** The ID of the ticket form to submit. */
		id: string;
		/** HTTPS URLs to attach to the initial ticket message. URLs are copied into durable Pylon storage before the submission is persisted. */
		attachment_urls?: Array<string>;
		/** The submitted ticket form fields. Use the slugs returned by GET /ticket-forms/{id}, excluding name and email, which are supplied through the requester fields above. */
		fields?: Array<PylonSubmitTicketFormFieldInput>;
		/** The requester's email address. Must be provided with requester_name and cannot be combined with requester_id. */
		requester_email?: string;
		/** The ID of an existing contact to use as the requester. Provide either requester_id or both requester_email and requester_name. */
		requester_id?: string;
		/** The requester's full name. Must be provided with requester_email and cannot be combined with requester_id. */
		requester_name?: string;
	};
	'trainingData.create': {
		/** The name of the training data container. */
		training_data_name?: string;
		/** The visibility of the training data. Defaults to "everyone". Valid values: "everyone", "user_only", "ai_agent_only" */
		visibility?: 'everyone' | 'user_only' | 'ai_agent_only';
	};
	'trainingData.deleteDocuments': {
		/** The ID of the training data. */
		id: string;
		/** Document IDs to delete. */
		document_ids?: Array<string>;
		/** External IDs to delete. */
		external_ids?: Array<string>;
	};
	'trainingData.get': {
		/** The ID of the training data. */
		id: string;
	};
	'trainingData.list': Record<string, never>;
	'trainingData.uploadContent': {
		/** The text content to upload. */
		content?: string;
		/** External ID for idempotent operations (optional). */
		external_id?: string;
		/** The name for the uploaded file. */
		file_name?: string;
		/** The ID of an existing training data container to upload to (optional). */
		training_data_id?: string;
		/** The name of a new training data container (required if training_data_id not provided). */
		training_data_name?: string;
		/** Visibility of the training data. Defaults to "everyone". */
		visibility?: 'everyone' | 'user_only' | 'ai_agent_only';
	};
	'trainingData.uploadFiles': {
		/** External IDs for idempotent operations. Must match the number of files if provided. Used for duplicate detection and updates. */
		external_ids?: Array<string>;
		/** Custom names for the uploaded files. Must match the number of files if provided. If not provided, original filenames will be used. */
		file_names?: Array<string>;
		/** The files to upload (minimum 1, maximum 10). Supported types: PDF, plain text, markdown, CSV, JSON, and images (JPEG, PNG, GIF, WebP). Maximum size: 50MB per file, 100MB total. */
		files: Array<FileInput>;
		/** The ID of an existing training data container to upload files to. Required if not creating new training data. */
		training_data_id?: string;
		/** The name of a new training data container. Required when creating new training data (if training_data_id is not provided). */
		training_data_name?: string;
		/** Visibility of the training data. Defaults to "everyone". Valid values: "everyone", "user_only", "ai_agent_only" */
		visibility?: 'everyone' | 'user_only' | 'ai_agent_only';
	};
	'userRoles.list': Record<string, never>;
	'userStatuses.list': Record<string, never>;
	'users.get': {
		/** The ID of the user to fetch. */
		id: string;
	};
	'users.invite': {
		/** The email address to send the invitation to. */
		email: string;
		/** The name of the user to invite. */
		name: string;
		/** The ID of the role to give the user. See GET /user-roles. Defaults to the organization's default role. */
		role_id?: string;
	};
	'users.list': {
		/** Whether to include deactivated users. Defaults to false. */
		include_deactivated?: boolean;
	};
	'users.search': {
		/** The cursor to use for pagination. */
		cursor?: string;
		/** The filter to apply. Fields and their operators: `email`: `equals`, `in`, `not_in`; `updated_at`: `time_is_after`, `time_is_before`, `time_range`, `time_is_in_last`, `time_is_not_in_last`. Use `updated_at` to filter on the user record's stored update timestamp. Timestamp values use RFC 3339… */
		filter?: PylonFilterInput;
		/** The number of users to fetch. Defaults to 100. Must be between 1 and 1000. */
		limit?: number;
	};
	'users.update': {
		/** The ID of the user to update. */
		id: string;
		/** The avatar URL of the user. Must be a square .png, .jpg or .jpeg. */
		avatar_url?: string;
		/** Whether the user is deactivated. Changing it requires admin permissions. Deactivating revokes the user's API tokens, removes their team schedules and skills, disconnects their calendars, and reassigns their open issues in the background. Reactivating does not restore any of these. Users… */
		is_deactivated?: boolean;
		/** The name of the user. */
		name?: string;
		/** The ID of the user to reassign the deactivated user's open issues to. Only valid with `is_deactivated: true`. If omitted, the issues are unassigned. */
		reassign_open_issues_to_user_id?: string;
		/** The role_id of the user. */
		role_id?: string;
		/** The new status for the user: `active`, `away`, `out_of_office`, or a custom status slug from GET /user-statuses. */
		status?: string;
	};
};

export type PylonOperationOutputs = {
	'accountActivities.create': PylonCreateActivityResponseBody;
	'accountActivities.list': PylonGetActivitiesResponseBody;
	'accountActivities.listEmails': PylonGetEmailActivitiesResponseBody;
	'accountFiles.list': PylonGetAccountFilesResponseBody;
	'accountFiles.upload': PylonUploadAccountFileResponseBody;
	'accountHighlights.create': PylonCreateAccountHighlightResponseBody;
	'accountHighlights.delete': PylonDeleteAccountHighlightResponseBody;
	'accountHighlights.update': PylonUpdateAccountHighlightResponseBody;
	'accountNotebooks.createNote': PylonCreateAccountNotebookNoteResponseBody;
	'accountNotebooks.listNotes': PylonGetAccountNotebookNotesResponseBody;
	'accountRelationships.create': PylonCreateAccountRelationshipResponseBody;
	'accountRelationships.delete': PylonDeleteAccountRelationshipResponseBody;
	'accountRelationships.list': PylonGetAccountRelationshipsResponseBody;
	'accounts.create': PylonCreateAccountResponseBody;
	'accounts.delete': PylonDeleteAccountResponseBody;
	'accounts.get': PylonGetAccountResponseBody;
	'accounts.list': PylonGetAccountsResponseBody;
	'accounts.merge': PylonMergeAccountsResponseBody;
	'accounts.search': PylonSearchAccountsResponseBody;
	'accounts.update': PylonUpdateAccountResponseBody;
	'accounts.updateMany': PylonUpdateAccountsResponseBody;
	'activityTypes.list': PylonGetActivityTypesResponseBody;
	'articleFeedback.list': PylonGetArticleFeedbackResponseBody;
	'articles.create': PylonCreateArticleResponseBody;
	'articles.delete': PylonDeleteArticleResponseBody;
	'articles.get': PylonGetArticleResponseBody;
	'articles.list': PylonGetArticlesResponseBody;
	'articles.requestReview': PylonRequestArticleReviewResponseBody;
	'articles.update': PylonUpdateArticleResponseBody;
	'attachments.create': PylonCreateAttachmentResponseBody;
	'auditLogs.list': PylonGetAuditLogsResponseBody;
	'auditLogs.search': PylonGetAuditLogsResponseBody;
	'broadcasts.createDraft': PylonCreateBroadcastDraftResponseBody;
	'broadcasts.get': PylonGetBroadcastResponseBody;
	'callRecordings.create': PylonCreateCallRecordingResponseBody;
	'callRecordings.delete': PylonDeleteCallRecordingResponseBody;
	'callRecordings.get': PylonGetCallRecordingResponseBody;
	'callRecordings.search': PylonSearchCallRecordingsResponseBody;
	'callRecordings.update': PylonUpdateCallRecordingResponseBody;
	'collections.create': PylonCreateCollectionResponseBody;
	'collections.delete': PylonDeleteCollectionResponseBody;
	'collections.get': PylonGetCollectionResponseBody;
	'collections.list': PylonGetCollectionsResponseBody;
	'collections.update': PylonUpdateCollectionResponseBody;
	'contacts.create': PylonCreateContactResponseBody;
	'contacts.delete': PylonDeleteContactResponseBody;
	'contacts.get': PylonGetContactResponseBody;
	'contacts.list': PylonGetContactsResponseBody;
	'contacts.merge': PylonMergeContactsResponseBody;
	'contacts.search': PylonSearchContactsResponseBody;
	'contacts.sendPortalInvitation': PylonSendCustomerPortalInvitationResponseBody;
	'contacts.update': PylonUpdateContactResponseBody;
	'customFields.create': PylonCreateCustomFieldResponseBody;
	'customFields.createSelectOption': PylonCreateCustomFieldSelectOptionResponseBody;
	'customFields.deleteSelectOption': PylonDeleteCustomFieldSelectOptionResponseBody;
	'customFields.get': PylonGetCustomFieldResponseBody;
	'customFields.list': PylonGetCustomFieldsResponseBody;
	'customFields.update': PylonUpdateCustomFieldResponseBody;
	'customFields.updateSelectOption': PylonUpdateCustomFieldSelectOptionResponseBody;
	'customObjects.create': PylonCreateCustomObjectResponseBody;
	'customObjects.delete': PylonDeleteCustomObjectResponseBody;
	'customObjects.get': PylonGetCustomObjectResponseBody;
	'customObjects.list': PylonGetCustomObjectsResponseBody;
	'customObjects.search': PylonSearchCustomObjectsResponseBody;
	'customObjects.update': PylonUpdateCustomObjectResponseBody;
	'customObjects.updateMany': PylonUpdateCustomObjectsResponseBody;
	'emailSuppressions.delete': PylonDeleteEmailSuppressionResponseBody;
	'emailSuppressions.list': PylonGetEmailSuppressionsResponseBody;
	'featureRequests.addEvidence': PylonCreateFeatureRequestEvidenceResponseBody;
	'featureRequests.create': PylonCreateFeatureRequestResponseBody;
	'featureRequests.delete': PylonDeleteFeatureRequestResponseBody;
	'featureRequests.get': PylonGetFeatureRequestResponseBody;
	'featureRequests.linkExternalIssue': PylonLinkFeatureRequestExternalIssueResponseBody;
	'featureRequests.merge': PylonMergeFeatureRequestsResponseBody;
	'featureRequests.search': PylonSearchFeatureRequestsResponseBody;
	'featureRequests.setPortalVisibility': PylonSetFeatureRequestPortalVisibilityResponseBody;
	'featureRequests.update': PylonUpdateFeatureRequestResponseBody;
	'issueGroups.addChildren': PylonIssueGroupMutationResponseBody;
	'issueGroups.create': PylonCreateIssueGroupResponseBody;
	'issueGroups.removeChild': PylonIssueGroupMutationResponseBody;
	'issueStatuses.list': PylonGetIssueStatusesResponseBody;
	'issues.create': PylonCreateIssueResponseBody;
	'issues.createAiResponse': PylonCreateIssueAIResponseResponseBody;
	'issues.createNote': PylonCreateIssueNoteResponseBody;
	'issues.createThread': PylonCreateIssueThreadResponseBody;
	'issues.delete': PylonDeleteIssueResponseBody;
	'issues.get': PylonGetIssueResponseBody;
	'issues.linkExternalIncident': PylonLinkExternalIncidentResponseBody;
	'issues.linkExternalIssues': PylonLinkExternalIssueResponseBody;
	'issues.list': PylonGetIssuesResponseBody;
	'issues.listFollowers': PylonGetIssueFollowersResponseBody;
	'issues.listSurveyResponses': PylonGetIssueSurveyResponsesResponseBody;
	'issues.listThreads': PylonGetIssueThreadsResponseBody;
	'issues.listVoiceCalls': PylonGetIssueVoiceCallsResponseBody;
	'issues.markSpam': PylonMarkIssuesAsSpamResponseBody;
	'issues.merge': PylonMergeIssuesResponseBody;
	'issues.reply': PylonCreateIssueReplyResponseBody;
	'issues.saveDraftReply': PylonCreateIssueDraftReplyResponseBody;
	'issues.search': PylonSearchIssuesResponseBody;
	'issues.snooze': PylonSnoozeIssueResponseBody;
	'issues.update': PylonUpdateIssueResponseBody;
	'issues.updateFollowers': PylonAddIssueFollowersResponseBody;
	'issues.updateMany': PylonUpdateIssuesResponseBody;
	'knowledgeBaseThemes.get': PylonGetKnowledgeBaseThemeResponseBody;
	'knowledgeBaseThemes.publish': PylonPublishKnowledgeBaseThemeResponseBody;
	'knowledgeBaseThemes.updateDraft': PylonUpdateKnowledgeBaseThemeResponseBody;
	'knowledgeBases.get': PylonGetKnowledgeBaseResponseBody;
	'knowledgeBases.list': PylonGetKnowledgeBasesResponseBody;
	'macroGroups.list': PylonGetMacroGroupsResponseBody;
	'macros.create': PylonCreateMacroResponseBody;
	'macros.delete': PylonDeleteMacroResponseBody;
	'macros.get': PylonGetMacroResponseBody;
	'macros.list': PylonGetMacrosResponseBody;
	'macros.update': PylonUpdateMacroResponseBody;
	'me.get': PylonGetMeResponseBody;
	'messages.addReaction': PylonMessageReactionResponseBody;
	'messages.delete': PylonDeleteMessageResponseBody;
	'messages.get': PylonGetIssueMessageResponseBody;
	'messages.list': PylonGetIssueMessagesResponseBody;
	'messages.redact': PylonRedactMessageResponseBody;
	'messages.removeReaction': PylonMessageReactionResponseBody;
	'messages.update': PylonUpdateMessageResponseBody;
	'milestones.create': PylonCreateMilestoneResponseBody;
	'milestones.delete': PylonDeleteMilestoneResponseBody;
	'milestones.get': PylonGetMilestoneResponseBody;
	'milestones.search': PylonSearchMilestonesResponseBody;
	'milestones.update': PylonUpdateMilestoneResponseBody;
	'projects.create': PylonCreateProjectResponseBody;
	'projects.delete': PylonDeleteProjectResponseBody;
	'projects.get': PylonGetProjectResponseBody;
	'projects.search': PylonSearchProjectsResponseBody;
	'projects.update': PylonUpdateProjectResponseBody;
	'routeRedirects.create': PylonCreateRouteRedirectResponseBody;
	'routeRedirects.delete': PylonDeleteRouteRedirectResponseBody;
	'routeRedirects.list': PylonGetRouteRedirectsResponseBody;
	'surveys.get': PylonGetSurveyResponseBody;
	'surveys.list': PylonGetSurveysResponseBody;
	'surveys.listResponses': PylonGetSurveyResponsesResponseBody;
	'surveys.search': PylonSearchSurveysResponseBody;
	'tags.create': PylonCreateTagResponseBody;
	'tags.delete': PylonDeleteTagResponseBody;
	'tags.get': PylonGetTagResponseBody;
	'tags.list': PylonGetTagsResponseBody;
	'tags.search': PylonSearchTagsResponseBody;
	'tags.update': PylonUpdateTagResponseBody;
	'taskComments.create': PylonCreateTaskCommentResponseBody;
	'taskComments.delete': PylonDeleteTaskCommentResponseBody;
	'taskComments.list': PylonGetTaskCommentsResponseBody;
	'taskComments.update': PylonUpdateTaskCommentResponseBody;
	'taskStatuses.list': PylonGetTaskStatusesResponseBody;
	'tasks.create': PylonCreateTaskResponseBody;
	'tasks.delete': PylonDeleteTaskResponseBody;
	'tasks.get': PylonGetTaskResponseBody;
	'tasks.linkExternalIssue': PylonLinkTaskExternalIssueResponseBody;
	'tasks.linkIssue': PylonLinkTaskIssueResponseBody;
	'tasks.list': PylonGetTasksResponseBody;
	'tasks.search': PylonSearchTasksResponseBody;
	'tasks.update': PylonUpdateTaskResponseBody;
	'teams.create': PylonCreateTeamResponseBody;
	'teams.delete': PylonDeleteTeamResponseBody;
	'teams.get': PylonGetTeamResponseBody;
	'teams.list': PylonGetTeamsResponseBody;
	'teams.update': PylonUpdateTeamResponseBody;
	'ticketForms.get': PylonGetTicketFormResponseBody;
	'ticketForms.list': PylonGetTicketFormsResponseBody;
	'ticketForms.submit': PylonSubmitTicketFormResponseBody;
	'trainingData.create': PylonCreateTrainingDataResponseBody;
	'trainingData.deleteDocuments': PylonDeleteTrainingDataDocumentsResponseBody;
	'trainingData.get': PylonGetTrainingDataResponseBody;
	'trainingData.list': PylonListTrainingDataResponseBody;
	'trainingData.uploadContent': PylonTrainingDataUploadResponseBody;
	'trainingData.uploadFiles': PylonTrainingDataUploadResponseBody;
	'userRoles.list': PylonGetUserRolesResponseBody;
	'userStatuses.list': PylonGetUserStatusesResponseBody;
	'users.get': PylonGetUserResponseBody;
	'users.invite': PylonGetUserResponseBody;
	'users.list': PylonGetUsersResponseBody;
	'users.search': PylonSearchUsersResponseBody;
	'users.update': PylonGetUserResponseBody;
};
