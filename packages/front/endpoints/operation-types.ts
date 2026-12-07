// Generated from Front's OpenAPI spec (https://dev.frontapp.com/reference/introduction,
// fetched 2026-12-08); front-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type FrontJsonValue =
	| null
	| boolean
	| number
	| string
	| FrontJsonValue[]
	| { [key: string]: FrontJsonValue | undefined };

export const FRONT_OPERATION_IDS = [
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.listCustomFields',
	'accounts.update',
	'analyticsExports.create',
	'analyticsExports.get',
	'analyticsReports.create',
	'analyticsReports.get',
	'applications.createEvents',
	'articles.create',
	'articles.createByLocales',
	'articles.list',
	'articles.listByKnowledgeBaseCategories',
	'assignee.update',
	'attachments.downloadByLink',
	'categories.create',
	'categories.createByLocales',
	'categories.list',
	'channels.createByInboxes',
	'channels.get',
	'channels.list',
	'channels.listByInboxes',
	'channels.listByTeammates',
	'channels.listByTeams',
	'channels.update',
	'channels.validate',
	'children.create',
	'children.list',
	'comments.add',
	'comments.get',
	'comments.list',
	'comments.update',
	'contactLists.create',
	'contactLists.createByTeammates',
	'contactLists.createByTeams',
	'contactLists.delete',
	'contactLists.list',
	'contactLists.listByTeammates',
	'contactLists.listByTeams',
	'contacts.addByAccounts',
	'contacts.addByContactLists',
	'contacts.create',
	'contacts.createByTeammates',
	'contacts.createByTeams',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.listByAccounts',
	'contacts.listByContactLists',
	'contacts.listByTeammates',
	'contacts.listByTeams',
	'contacts.listCustomFields',
	'contacts.merge',
	'contacts.removeManyByAccounts',
	'contacts.removeManyByContactGroups',
	'contacts.removeManyByContactLists',
	'contacts.update',
	'content.list',
	'content.listByKnowledgeBaseArticles',
	'content.listByKnowledgeBaseCategories',
	'content.update',
	'content.updateByKnowledgeBaseArticles',
	'content.updateByKnowledgeBaseCategories',
	'conversations.create',
	'conversations.delete',
	'conversations.get',
	'conversations.list',
	'conversations.listByContacts',
	'conversations.listByInboxes',
	'conversations.listByLinks',
	'conversations.listByTags',
	'conversations.listByTeammates',
	'conversations.listCustomFields',
	'conversations.listEvents',
	'conversations.update',
	'download.get',
	'download.getByKnowledgeBaseArticles',
	'download.getByMessageTemplates',
	'download.getByMessages',
	'drafts.create',
	'drafts.createByConversations',
	'drafts.delete',
	'drafts.list',
	'drafts.update',
	'events.get',
	'events.list',
	'followers.add',
	'followers.deleteMany',
	'followers.list',
	'handles.add',
	'handles.deleteMany',
	'inboxes.addByTeammateGroups',
	'inboxes.create',
	'inboxes.createByTeams',
	'inboxes.get',
	'inboxes.list',
	'inboxes.listByConversations',
	'inboxes.listByTeammateGroups',
	'inboxes.listByTeams',
	'inboxes.listCustomFields',
	'inboxes.removeManyByTeammateGroups',
	'inboxes.update',
	'knowledgeBaseArticles.delete',
	'knowledgeBaseArticles.get',
	'knowledgeBaseArticles.getContent',
	'knowledgeBaseArticles.updateContent',
	'knowledgeBaseCategories.delete',
	'knowledgeBaseCategories.get',
	'knowledgeBaseCategories.getContent',
	'knowledgeBaseCategories.updateContent',
	'knowledgeBases.create',
	'knowledgeBases.get',
	'knowledgeBases.getContent',
	'knowledgeBases.list',
	'knowledgeBases.updateContent',
	'linkedConversations.create',
	'linkedConversations.list',
	'links.addByConversations',
	'links.create',
	'links.get',
	'links.list',
	'links.listCustomFields',
	'links.removeManyByConversations',
	'links.update',
	'mentions.list',
	'messageTemplateFolders.create',
	'messageTemplateFolders.createByMessageTemplateFolders',
	'messageTemplateFolders.createByTeammates',
	'messageTemplateFolders.createByTeams',
	'messageTemplateFolders.delete',
	'messageTemplateFolders.get',
	'messageTemplateFolders.list',
	'messageTemplateFolders.listByMessageTemplateFolders',
	'messageTemplateFolders.listByTeammates',
	'messageTemplateFolders.listByTeams',
	'messageTemplateFolders.update',
	'messageTemplates.create',
	'messageTemplates.createByMessageTemplateFolders',
	'messageTemplates.createByTeammates',
	'messageTemplates.createByTeams',
	'messageTemplates.delete',
	'messageTemplates.get',
	'messageTemplates.list',
	'messageTemplates.listByMessageTemplateFolders',
	'messageTemplates.listByTeammates',
	'messageTemplates.listByTeams',
	'messageTemplates.update',
	'messages.createSeen',
	'messages.get',
	'messages.import',
	'messages.list',
	'messages.listSeen',
	'messages.receive',
	'messages.reply',
	'messages.send',
	'notes.add',
	'notes.list',
	'privateInboxes.create',
	'privateInboxes.list',
	'reminders.update',
	'replies.add',
	'rules.get',
	'rules.list',
	'rules.listByCompany',
	'rules.listByTeammates',
	'rules.listByTeams',
	'search.search',
	'shifts.create',
	'shifts.createByTeams',
	'shifts.get',
	'shifts.list',
	'shifts.listByTeammates',
	'shifts.listByTeams',
	'shifts.update',
	'signatures.create',
	'signatures.createByTeams',
	'signatures.delete',
	'signatures.get',
	'signatures.list',
	'signatures.listByTeams',
	'signatures.update',
	'statuses.get',
	'statuses.list',
	'tags.addByConversations',
	'tags.create',
	'tags.createByCompany',
	'tags.createByTeammates',
	'tags.createByTeams',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.listByCompany',
	'tags.listByTeammates',
	'tags.listByTeams',
	'tags.removeManyByConversations',
	'tags.update',
	'teammateGroups.create',
	'teammateGroups.delete',
	'teammateGroups.get',
	'teammateGroups.list',
	'teammateGroups.update',
	'teammates.addByInboxes',
	'teammates.addByShifts',
	'teammates.addByTeammateGroups',
	'teammates.addByTeams',
	'teammates.addByViews',
	'teammates.deleteManyByInboxes',
	'teammates.get',
	'teammates.list',
	'teammates.listByInboxes',
	'teammates.listByShifts',
	'teammates.listByTeammateGroups',
	'teammates.listCustomFields',
	'teammates.removeManyByShifts',
	'teammates.removeManyByTeammateGroups',
	'teammates.removeManyByTeams',
	'teammates.update',
	'teams.addByTeammateGroups',
	'teams.get',
	'teams.list',
	'teams.listByTeammateGroups',
	'teams.removeManyByTeammateGroups',
	'timeOffs.create',
	'timeOffs.delete',
	'timeOffs.get',
	'timeOffs.list',
	'timeOffs.listByTeams',
	'timeOffs.update',
	'token.get',
	'views.createByTeams',
	'views.get',
	'views.list',
	'views.listByTeams',
	'views.update',
] as const;

export type FrontOperationId = (typeof FRONT_OPERATION_IDS)[number];

export type FrontAccountIdsInput = {
	account_ids: Array<FrontResourceIDInput>;
};

export type FrontAnalyticsActivitiesColumnsInput =
	| 'Activity ID'
	| 'Type'
	| 'Source'
	| 'Message ID'
	| 'Segment ID'
	| 'Conversation ID'
	| 'Ticket IDs'
	| 'Segment'
	| 'Segment start'
	| 'Segment end'
	| 'Direction'
	| 'Status'
	| 'Status at activity time'
	| 'Inbox'
	| 'Inbox API ID'
	| 'Inbox at activity time'
	| 'Inbox API IDs at activity time'
	| 'Previous inbox IDs'
	| 'Message date'
	| 'Autoreply'
	| 'Reaction time'
	| 'Total reply time'
	| 'Handle time'
	| 'Response time'
	| 'Stage resolution time'
	| 'Replies to resolution'
	| 'Ticket resolution time'
	| 'Ticket replies to resolution'
	| 'Attributed to'
	| 'Assignee'
	| 'Author'
	| 'Contact name'
	| 'Contact handle'
	| 'Account names'
	| 'From'
	| 'To'
	| 'Cc'
	| 'Bcc'
	| 'Extract'
	| 'Tags'
	| 'Tag API IDs'
	| 'Tags at activity time'
	| 'Tag API IDs at activity time'
	| 'Tag application duration'
	| 'Activity API ID'
	| 'Message API ID'
	| 'Comment API ID'
	| 'Conversation API ID'
	| 'Message original ID'
	| 'New Conversation'
	| 'First response'
	| 'Business hours'
	| 'Subject'
	| 'Account name'
	| 'Survey rating'
	| 'Survey comment'
	| 'Segment closed'
	| 'Segment contains messages'
	| 'Last segment activity'
	| 'Added tag'
	| 'Added tag API ID'
	| 'Removed tag'
	| 'Removed tag API ID'
	| 'Segment cumulative teammates'
	| 'Ticket status name'
	| 'Ticket status category'
	| 'Time spent in Ticket Status'
	| 'Transitions to Ticket Status'
	| 'Smart QA score'
	| 'Custom Field'
	| 'Updated Custom Field'
	| 'Attributed teammates';

export type FrontAnalyticsActivitiesNumericParameterizedColumnInput = {
	name:
		| 'Time spent in Ticket Status'
		| 'Transitions to Ticket Status'
		| 'Custom Field'
		| 'Updated Custom Field';
	/** Public API string ID (e.g., sts_123 for ticket statuses, fld_456 for custom fields) or legacy numeric ID */
	id: string | number;
};

export type FrontAnalyticsActivitiesSmartQAParameterizedColumnInput = {
	name: 'Smart QA score';
	id: FrontAnalyticsActivitiesSmartQAScoreParametersInput;
};

export type FrontAnalyticsActivitiesSmartQAScoreParametersInput =
	| 'Comprehension'
	| 'Solution_Offered'
	| 'Professionalism'
	| 'Professional_Behavior'
	| 'Professional_Relationship'
	| 'Readability'
	| 'Grammar_Spelling'
	| 'General_Empathy'
	| 'Cognitive_Empathy'
	| 'Emotional_Empathy'
	| 'Compassionate_Empathy'
	| 'Tone'
	| 'Adaptive_Tone'
	| 'Neutral_Tone'
	| 'Positive_Tone'
	| 'Brevity'
	| 'Demo_Offered'
	| 'Information_Gathering'
	| 'Upsell'
	| 'Friendly'
	| 'Greeting_Offered'
	| 'Personalisation'
	| 'Adaptability';

/** Resources to compute the analytics for. Defaults to all. */
export type FrontAnalyticsFiltersInput =
	| FrontTagIdsInput
	| FrontTeammateIdsInput
	| FrontChannelIdsInput
	| FrontInboxIdsInput
	| FrontTeamIdsInput
	| FrontAccountIdsInput;

export type FrontAnalyticsMessagesColumnsInput =
	| 'Message ID'
	| 'Segment ID'
	| 'Conversation ID'
	| 'Ticket IDs'
	| 'Segment'
	| 'Direction'
	| 'Status'
	| 'Inbox'
	| 'Inbox API ID'
	| 'Inbox at activity time'
	| 'Inbox API IDs at activity time'
	| 'Message date'
	| 'Autoreply'
	| 'Reaction time'
	| 'Total reply time'
	| 'Handle time'
	| 'Response time'
	| 'Attributed to'
	| 'Assignee'
	| 'Author'
	| 'Contact name'
	| 'Contact handle'
	| 'Account names'
	| 'From'
	| 'To'
	| 'Cc'
	| 'Bcc'
	| 'Extract'
	| 'Tags'
	| 'Tag API IDs'
	| 'Message API ID'
	| 'Conversation API ID'
	| 'New Conversation'
	| 'First response'
	| 'Business hours'
	| 'Subject'
	| 'Segment start'
	| 'Segment end'
	| 'Segment closed'
	| 'Last segment activity'
	| 'Segment cumulative teammates'
	| 'Ticket status name'
	| 'Ticket status category'
	| 'Custom Field'
	| 'Attributed teammates';

export type FrontAnalyticsMetricIdInput =
	| 'num_new_segments'
	| 'num_active_accounts'
	| 'num_active_segments_full'
	| 'num_moved_into_inbox'
	| 'num_moved_out_of_inbox'
	| 'pct_tagged_conversations'
	| 'num_messages_sent'
	| 'num_messages_received'
	| 'avg_response_time'
	| 'avg_first_response_time'
	| 'avg_handle_time'
	| 'avg_total_reply_time'
	| 'avg_reaction_time'
	| 'num_replies_sent'
	| 'num_non_replies_sent'
	| 'num_segments_with_outbounds'
	| 'avg_first_reaction_time'
	| 'num_message_templates_sent'
	| 'pct_messages_with_message_templates'
	| 'pct_messages_with_customer_reply'
	| 'avg_resolution_time'
	| 'avg_replies_to_resolution'
	| 'pct_resolved_on_first_reply'
	| 'num_archived_segments'
	| 'num_archived_segments_with_reply'
	| 'num_resolved_segments'
	| 'num_unresolved_active_segments'
	| 'num_reopened_segments'
	| 'num_assigned_segments'
	| 'num_touched_segments'
	| 'avg_time_spent_open'
	| 'avg_time_spent_waiting'
	| 'avg_time_spent_resolved'
	| 'pct_csat_survey_satisfaction_overall'
	| 'pct_csat_survey_satisfaction'
	| 'avg_csat_survey_response_overall'
	| 'avg_csat_survey_response'
	| 'num_csat_survey_response_overall'
	| 'num_csat_survey_response'
	| 'num_smart_qa_reviews'
	| 'avg_smart_qa_score'
	| 'num_touched_segments_agent'
	| 'num_segments_with_agent_reply'
	| 'pct_segments_with_agent_reply'
	| 'num_agent_escalated_segments'
	| 'pct_agent_escalated_segments'
	| 'num_resolved_segments_standard'
	| 'num_resolved_segments_agent_only'
	| 'pct_resolved_segments_agent_only'
	| 'num_resolved_segments_teammate_only'
	| 'num_resolved_segments_hybrid'
	| 'avg_resolution_time_standard'
	| 'avg_resolution_time_agent_only'
	| 'avg_resolution_time_teammate_only'
	| 'avg_resolution_time_hybrid'
	| 'avg_replies_to_resolution_standard'
	| 'avg_replies_to_resolution_agent_only'
	| 'avg_replies_to_resolution_teammate_only'
	| 'avg_replies_to_resolution_hybrid'
	| 'pct_conversations_automated_by_agent'
	| 'avg_smart_qa_score_agent_only'
	| 'avg_smart_qa_score_teammate_only'
	| 'avg_smart_qa_score_hybrid'
	| 'num_smart_qa_reviews_agent_only'
	| 'num_smart_qa_reviews_teammate_only'
	| 'num_smart_qa_reviews_hybrid'
	| 'pct_csat_survey_satisfaction_agent_only'
	| 'pct_csat_survey_satisfaction_teammate_only'
	| 'pct_csat_survey_satisfaction_hybrid'
	| 'num_messages_with_reply_time_goal'
	| 'pct_met_reply_time_goals'
	| 'num_at_risk_reply_time_goals'
	| 'num_overdue_reply_time_goals'
	| 'avg_overdue_reply_time'
	| 'num_overdue_segments_at_end'
	| 'num_messages_with_resolution_time_goal'
	| 'pct_met_resolution_time_goals'
	| 'num_at_risk_resolution_time_goals'
	| 'num_overdue_resolution_time_goals'
	| 'avg_overdue_resolution_time'
	| 'num_segments_with_tag_changes'
	| 'num_tags_added'
	| 'num_tags_removed'
	| 'avg_tag_duration'
	| 'num_active_teammates'
	| 'num_open_segments_start'
	| 'num_workload_segments'
	| 'num_closed_segments'
	| 'num_open_segments_end'
	| 'num_new_tasks'
	| 'num_resolved_segments_task'
	| 'avg_resolution_time_task'
	| 'num_inbound_calls'
	| 'num_outbound_calls'
	| 'num_abandoned_calls'
	| 'num_missed_calls'
	| 'avg_call_talk_time'
	| 'avg_call_on_hold_time'
	| 'avg_call_queue_time';

export type FrontChannelIdsInput = {
	channel_ids: Array<FrontResourceIDInput>;
};

export type FrontContactHandleInput = {
	/** Handle used to reach the contact. */
	handle: string;
	/** Source of the handle. Can be `email`, `phone`, `twitter`, `facebook`, `intercom`, `front_chat`, or `custom`. */
	source:
		| 'twitter'
		| 'email'
		| 'phone'
		| 'facebook'
		| 'intercom'
		| 'front_chat'
		| 'custom';
};

/** An object whose key is the `name` property defined for the custom field in the Front UI. The value of the key must use the same `type` specified for the custom field, as described in https://dev.frontapp.com/reference/custom-fields */
export type FrontCustomFieldParameterInput = Record<string, FrontJsonValue>;

export type FrontInboxIdsInput = {
	inbox_ids: Array<FrontResourceIDInput>;
};

export type FrontResourceIDInput = string;

export type FrontShiftIntervalInput = {
	/** Start of shift */
	start: string;
	/** End of shift */
	end: string;
};

export type FrontShiftIntervalsInput = {
	mon?: FrontShiftIntervalInput;
	tue?: FrontShiftIntervalInput;
	wed?: FrontShiftIntervalInput;
	thu?: FrontShiftIntervalInput;
	fri?: FrontShiftIntervalInput;
	sat?: FrontShiftIntervalInput;
	sun?: FrontShiftIntervalInput;
};

export type FrontTagIdsInput = {
	tag_ids: Array<FrontResourceIDInput>;
};

export type FrontTeamIdsInput = {
	team_ids: Array<FrontResourceIDInput>;
};

export type FrontTeammateIdsInput = {
	teammate_ids: Array<FrontResourceIDInput>;
};

export type FrontAccountIds = {
	account_ids?: Array<FrontResourceID> | null;
};

export type FrontAccountResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to contacts associated to the account */
			contacts?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the account */
	id?: string | null;
	/** Account name */
	name?: string | null;
	/** URL of the Account's logo */
	logo_url?: string | null;
	/** Account Description */
	description?: string | null;
	/** List of domains associated to the Account */
	domains?: Array<string> | null;
	/** ID of the Account in an External system, such as your backoffice system or CRM */
	external_id?: string | null;
	/** Custom fields for this account */
	custom_fields?: FrontCustomFieldParameter | null;
	/** Timestamp when the account was created */
	created_at?: number | null;
	/** Timestamp when the account was updated */
	updated_at?: number | null;
};

export type FrontAnalyticsExportResponse = {
	_links?: {
		/** Link to analytics export */
		self?: string | null;
	} | null;
	/** The public ID of the analytics export */
	id?: string | null;
	/** Status of the analytics */
	status?: string | null;
	/** Number ranging from 0 to 100 corresponding to the percentage of the analytics processed. */
	progress?: number | null;
	/** The URL from which the export data can be downloaded. Only displays after you make a GET request to the link included in the POST response. */
	url?: string | null;
	/** The filename of the export with extension included. Only displays after you make a GET request to the link included in the POST response. */
	filename?: string | null;
	/** Size (in bytes) of the export data. Only displays after you make a GET request to the link included in the POST response. */
	size?: number | null;
	/** Timestamp (in seconds) at which the export was requested. */
	created_at?: number | null;
	filters?: FrontAnalyticsFilters | null;
};

/** Resources to compute the analytics for. Defaults to all. */
export type FrontAnalyticsFilters =
	| FrontTagIds
	| FrontTeammateIds
	| FrontChannelIds
	| FrontInboxIds
	| FrontTeamIds
	| FrontAccountIds;

export type FrontAnalyticsMetricId = string;

export type FrontAnalyticsReportResponse = {
	_links?: {
		/** Link to analytics job. */
		self?: string | null;
	} | null;
	/** The UID of the analytics report */
	uid?: string | null;
	/** Status of the report. */
	status?: string | null;
	/** Number ranging from 0 to 100 corresponding to the percentage of the analytics processed. */
	progress?: number | null;
	/** The metrics computed for the report. */
	metrics?: Array<FrontAnalyticsScalar> | null;
};

export type FrontAnalyticsScalar = {
	id?: FrontAnalyticsMetricId | null;
	type?: FrontAnalyticsScalarType | null;
	value?: FrontAnalyticsScalarValue | null;
};

export type FrontAnalyticsScalarType = string;

/** The value of a scalar metric. */
export type FrontAnalyticsScalarValue =
	| (
			| number
			| string
			| {
					label?: string | null;
					resource?: {
						id?: string | null;
						_links?: {
							/** Link to a resource. */
							self?: string | null;
						} | null;
					} | null;
			  }
	  )
	| null;

export type FrontAttachment = {
	/** The unique identifier of the attachment. */
	id?: string | null;
	/** Name of the attached file */
	filename?: string | null;
	/** URL to download the attached file */
	url?: string | null;
	/** Content type of the attached file in [MIME format](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types). Note that some attachments types may not be supported. */
	content_type?: string | null;
	/** Size (in byte) of the attached file */
	size?: number | null;
	/** Attachment metadata */
	metadata?: {
		/** Whether or not the attachment is part of the message body */
		is_inline?: boolean | null;
		/** Unique identifier used to link an attachment to where it is used in the message body */
		cid?: string | null;
	} | null;
};

export type FrontChannelIds = {
	channel_ids?: Array<FrontResourceID> | null;
};

export type FrontChannelResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to channel inbox */
			inbox?: string | null;
			/** Link to channel owner */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier for the channel */
	id?: string | null;
	/** The name of the channel */
	name?: string | null;
	/** Address receiving the messages */
	address?: string | null;
	/** Type of the channel */
	type?: string | null;
	/** Address which appears as the sender for messages sent from Front */
	send_as?: string | null;
	/** Channel settings */
	settings?: {
		/** The time (measured in seconds) that users have to undo a send operation in the channel. */
		undo_send_time?: number | null;
		/** Whether teammates without inbox access can reply on this channel. Only present for shared channels; omitted for private channels. */
		all_teammates_can_reply?: boolean | null;
	} | null;
	/** Whether or not the channel is individual */
	is_private?: boolean | null;
	/** Whether or not the channel configuration is valid */
	is_valid?: boolean | null;
};

export type FrontCommentResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to comment's conversation */
			conversation?: string | null;
			/** Link to comment mentions */
			mentions?: string | null;
			/** Link to the comment that is being replied to. */
			comment_replied_to?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the comment */
	id?: string | null;
	/** Teammate who wrote the comment */
	author?: FrontTeammateResponse | null;
	/** Content of the comment */
	body?: string | null;
	/** The timestamp when the comment was posted */
	posted_at?: number | null;
	/** List of files attached to the comment */
	attachments?: Array<FrontAttachment> | null;
	/** Whether or not the comment is pinned in its conversation */
	is_pinned?: boolean | null;
};

export type FrontContactHandle = {
	/** Handle used to reach the contact. */
	handle?: string | null;
	/** Source of the handle. Can be `email`, `phone`, `twitter`, `facebook`, `intercom`, `front_chat`, or `custom`. */
	source?: string | null;
};

export type FrontContactListResponses = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to contact list contacts */
			contacts?: string | null;
			/** Link to list owner */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the list */
	id?: string | null;
	/** Name of the list */
	name?: string | null;
	/** Whether or not the contact is individual */
	is_private?: boolean | null;
};

export type FrontContactNoteResponses = {
	_links?: {
		related?: {
			/** Link to the teammate who wrote the note */
			author?: string | null;
			/** Link to the owner of the note */
			owner?: string | null;
		} | null;
	} | null;
	/** Teammate who wrote the note */
	author?: FrontTeammateResponse | null;
	/** Content of the note */
	body?: string | null;
	/** The timestamp when the note was created */
	created_at?: number | null;
};

export type FrontContactResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to contact notes */
			notes?: string | null;
			/** Link to contact conversations */
			conversations?: string | null;
			/** Link to contact owner */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the contact */
	id?: string | null;
	/** Contact name */
	name?: string | null;
	/** Contact description */
	description?: string | null;
	/** URL of the contact's avatar */
	avatar_url?: string | null;
	/** List of all the links of the contact */
	links?: Array<string> | null;
	/** List of the groups the contact belongs to. ⚠️ Deprecated. use `lists` instead. */
	groups?: Array<FrontContactListResponses> | null;
	/** List of the contact lists the contact belongs to. */
	lists?: Array<FrontContactListResponses> | null;
	/** List of the handles and sources with which the contact is reachable. */
	handles?: Array<FrontContactHandle> | null;
	/** Custom fields for this contact. */
	custom_fields?: FrontCustomFieldParameter | null;
	/** Whether or not the contact is individual */
	is_private?: boolean | null;
};

export type FrontConversationResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to conversation events */
			events?: string | null;
			/** Link to conversation followers */
			followers?: string | null;
			/** Link to conversation messages */
			messages?: string | null;
			/** Link to conversation comments */
			comments?: string | null;
			/** Link to conversation inboxes */
			inboxes?: string | null;
			/** Link to the conversations linked to this conversation's group. Only present when the conversation belongs to one. */
			linked_conversations?: string | null;
			/** Link to the original conversation of the group. Only present on a conversation that is linked to one. */
			original_conversation?: string | null;
			/** Link to last message of the conversation */
			last_message?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the conversation */
	id?: string | null;
	/** Type of the conversation */
	type?: string | null;
	/** Subject of the message for email message */
	subject?: string | null;
	/** Status of the conversation */
	status?: string | null;
	/** Unique identifier of the conversation status category, only present if ticketing is enabled */
	status_id?: string | null;
	/** Status category of the conversation */
	status_category?: string | null;
	/** List of ticket ids associated with the conversation */
	ticket_ids?: Array<string> | null;
	/** Partial representation of the teammate assigned to the conversation */
	assignee?: FrontTeammateResponse | null;
	/** Main recipient of the conversation */
	recipient?: FrontRecipientResponse | null;
	/** List of the tags for this conversation */
	tags?: Array<FrontTagResponse> | null;
	/** List of the links for this conversation */
	links?: Array<FrontLinkResponse> | null;
	/** Custom fields for this conversation */
	custom_fields?: FrontCustomFieldParameter | null;
	/** Timestamp at which the conversation was created. */
	created_at?: number | null;
	/** Timestamp at which the conversation was last updated. */
	updated_at?: number | null;
	/** Timestamp of the oldest unreplied message. */
	waiting_since?: number | null;
	/** Whether or not the conversation is private */
	is_private?: boolean | null;
	/** Whether the conversation is closed. Closed conversations cannot be reopened, and replies or drafts on them are rejected. */
	is_closed?: boolean | null;
	/** List of scheduled (non-expired and non-canceled) reminders for this conversation */
	scheduled_reminders?: Array<FrontReminder> | null;
	/** Description of the task. Only present on task conversations. */
	description?: string | null;
	/** Unix timestamp in seconds when the task is due. Only present on task conversations. */
	due_at?: number | null;
	/** Optional metadata about the conversation */
	metadata?: {
		/** List of external_ids for partner channel associated with the conversation. Only present for partner channel token authenticated requests. */
		external_conversation_ids?: Array<string> | null;
	} | null;
};

/** An object whose key is the `name` property defined for the custom field in the Front UI. The value of the key must use the same `type` specified for the custom field, as described in https://dev.frontapp.com/reference/custom-fields */
export type FrontCustomFieldParameter = Record<string, FrontJsonValue>;

export type FrontCustomFieldResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
	} | null;
	/** Unique identifier of the custom field */
	id?: string | null;
	/** Name of the custom field */
	name?: string | null;
	/** Description of the custom field */
	description?: string | null;
	/** Type of the custom field */
	type?: string | null;
	/** List of possible values for a custom field of type `enum`. */
	values?: Array<{
		/** Value of the custom field */
		value?: string | null;
		/** Human readable label for the value */
		label?: string | null;
	}> | null;
};

/** An event is created every time something interesting is happening in Front. */
export type FrontEventResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
	} | null;
	/** Unique identifier of the event */
	id?: string | null;
	/** Type of event */
	type?: string | null;
	/** The timestamp when the event has been emitted */
	emitted_at?: number | null;
	/** Event source */
	source?: {
		/** Metadata about the resource */
		_meta?: {
			/** Type of resource */
			type?: string | null;
		} | null;
		/** The resource which triggered the event */
		data?:
			| (FrontRuleResponse | FrontTeammateResponse | Array<FrontInboxResponse>)
			| null;
	} | null;
	/** Partial representation (type & id) of the event's target */
	target?: {
		/** Metadata about the resource */
		_meta?: {
			/** Type of resource */
			type?: string | null;
		} | null;
		/** The resource which received the event */
		data?:
			| (
					| FrontTeammateResponse
					| FrontInboxResponse
					| FrontTagResponse
					| FrontCommentResponse
					| FrontMessageResponse
					| FrontLinkResponse
			  )
			| null;
	} | null;
	/** The conversation on which the event happened */
	conversation?: FrontConversationResponse | null;
};

export type FrontIdentityResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
	} | null;
	/** Unique ID of company */
	id?: string | null;
	/** Name of company */
	name?: string | null;
};

export type FrontInboxIds = {
	inbox_ids?: Array<FrontResourceID> | null;
};

export type FrontInboxResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to inbox teammates */
			teammates?: string | null;
			/** Link to inbox conversations */
			conversations?: string | null;
			/** Link to inbox channels */
			channels?: string | null;
			/** Link to inbox owner */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier for the inbox */
	id?: string | null;
	/** Name of the inbox */
	name?: string | null;
	/** Whether or not the inbox is individual */
	is_private?: boolean | null;
	/** Whether or not the inbox is available to all members of a team by default */
	is_public?: boolean | null;
	/** Custom fields for this inbox */
	custom_fields?: FrontCustomFieldParameter | null;
};

export type FrontKnowledgeBaseArticleResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to the article's knowledge base */
			knowledge_base?: string | null;
			/** Link to the article's category */
			category?: string | null;
			/** Link to the article's last editor */
			last_editor?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the knowledge base article */
	id?: string | null;
	/** URL slug of the article. Construct the full URL using the template of protocol/knowledge base domain/locale/slug, such as https://yourDomain.com/en/articles/5 */
	slug?: string | null;
	/** Name of the article */
	name?: string | null;
	/** Status of the article */
	status?: string | null;
	/** Article keywords */
	keywords?: Array<string> | null;
	/** Article HTML content */
	content?: string | null;
	/** Locale of the article */
	locale?: string | null;
	/** List of files attached to the article */
	attachments?: Array<FrontAttachment> | null;
	/** Timestamp when the article was last edited */
	last_edited_at?: number | null;
	/** Timestamp when the article was created */
	created_at?: number | null;
	/** Timestamp when the article was updated */
	updated_at?: number | null;
};

export type FrontKnowledgeBaseArticleSlimResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to the article's knowledge base */
			knowledge_base?: string | null;
			/** Link to the article's category */
			category?: string | null;
			/** Link to the article's content */
			content?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the knowledge base article */
	id?: string | null;
	/** URL slug of the article. Construct the full URL using the template of protocol/knowledge base domain/locale/slug, such as https://yourDomain.com/en/articles/5 */
	slug?: string | null;
	/** List of the locales the article supports */
	locales?: Array<string> | null;
	/** Timestamp when the article was created */
	created_at?: number | null;
	/** Timestamp when the article was updated */
	updated_at?: number | null;
};

export type FrontKnowledgeBaseCategoryResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to the category's knowledge base */
			knowledge_base?: string | null;
			/** Link to the category's parent */
			parent_category?: string | null;
			/** Link to articles in this category */
			articles?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the knowledge base category */
	id?: string | null;
	/** Category name */
	name?: string | null;
	/** Description of the category */
	description?: string | null;
	/** Is the category hidden */
	is_hidden?: boolean | null;
	/** Locale of this category */
	locale?: string | null;
	/** Timestamp when the category was created */
	created_at?: number | null;
	/** Timestamp when the category was updated */
	updated_at?: number | null;
};

export type FrontKnowledgeBaseCategorySlimResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to the category's knowledge base */
			knowledge_base?: string | null;
			/** Link to the category's parent */
			parent_category?: string | null;
			/** Link to articles in this category */
			articles?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the knowledge base category */
	id?: string | null;
	/** URL slug of the category. Construct the full URL using the template of protocol/knowledge base domain/locale/slug, such as https://yourDomain.com/en/categories/2 */
	slug?: string | null;
	/** Is the category hidden from navigation and breadcrumbs (topics are accessed as direct links) */
	is_hidden?: boolean | null;
	/** List of the locales the category supports */
	locales?: Array<string> | null;
	/** Timestamp when the category was created */
	created_at?: number | null;
	/** Timestamp when the category was updated */
	updated_at?: number | null;
};

export type FrontKnowledgeBaseResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to articles associated to the knowledge base */
			articles?: string | null;
			/** Link to categories associated to the knowledge base */
			categories?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the knowledge base */
	id?: string | null;
	/** Knowledge base name */
	name?: string | null;
	/** Status of the KB */
	status?: string | null;
	/** Type of the KB */
	type?: string | null;
	/** Locale of this requested KB */
	locale?: string | null;
	/** Timestamp when the knowledge base was created */
	created_at?: number | null;
	/** Timestamp when the knowledge base was updated */
	updated_at?: number | null;
};

export type FrontKnowledgeBaseSlimResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to articles associated to the knowledge base */
			articles?: string | null;
			/** Link to categories associated to the knowledge base */
			categories?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the knowledge base */
	id?: string | null;
	/** Type of the KB */
	type?: string | null;
	/** List of the KB's possible locales */
	locales?: Array<string> | null;
	/** Timestamp when the knowledge base was created */
	created_at?: number | null;
	/** Timestamp when the knowledge base was updated */
	updated_at?: number | null;
};

/** A link used to connect a Front conversation to an external resource. */
export type FrontLinkResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
	} | null;
	/** Unique identifier of the link */
	id?: string | null;
	/** Display name of the link */
	name?: string | null;
	/** Type of the link. Typically associated with the underlying link provider (if known) */
	type?: string | null;
	/** Underlying identifying external URL of the link */
	external_url?: string | null;
	/** Custom fields for this link */
	custom_fields?: FrontCustomFieldParameter | null;
};

export type FrontMessageResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to message conversation */
			conversation?: string | null;
			/** Link to message this message replied to */
			message_replied_to?: string | null;
			/** Link to message seen information */
			message_seen?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the message */
	id?: string | null;
	/** Secondary unique identifier of a message. Generated by Front on message creation. Learn more at about the [message UID](https://dev.frontapp.com/reference/messages#creating-a-new-message). */
	message_uid?: string | null;
	/** Type of the message */
	type?: string | null;
	/** Whether or not the message has been received or sent */
	is_inbound?: boolean | null;
	/** If the message is a draft, describes the draft mode. Can be 'private' (draft is visible to the author only) or 'shared' (draft is visible to all teammates with access to the conversation). */
	draft_mode?: string | null;
	/** Type of the error when the draft failed to be sent */
	error_type?: string | null;
	/** The current version of the message in Front */
	version?: string | null;
	/** The timestamp when the message was sent or received */
	created_at?: number | null;
	/** Subject of the message */
	subject?: string | null;
	/** Preview of the message body */
	blurb?: string | null;
	/** Front teammate who sent this message */
	author?: FrontTeammateResponse | null;
	recipients?: Array<FrontRecipientResponse> | null;
	/** Body of the message */
	body?: string | null;
	/** Text version of the body for email messages */
	text?: string | null;
	/** List of files attached to the message */
	attachments?: Array<FrontAttachment> | null;
	/** The signature attached to this message */
	signature?: FrontSignatureResponse | null;
	/** Optional metadata about the message */
	metadata?: {
		/** For `intercom` messages only. URL of the Intercom conversation the message is coming from. */
		intercom_url?: string | null;
		/** For `truly-call` messages only. Length of the call in seconds. */
		duration?: number | null;
		/** For `truly-call` messages only. Whether or not the call have been answered. */
		have_been_answered?: boolean | null;
		/** For `tweet` or 'custom' (partner channel token authenticated) messages only. Unique message identifier in the underlying provider (Twitter or Partner). For custom messages, only present for partner channel token authenticated requests. */
		external_id?: string | null;
		/** For `email` messages only. RFC 5322 Message-ID the email was sent or received with. `null` for drafts and for emails whose Message-ID Front doesn't know, such as API-imported emails. */
		rfc5322_message_id?: string | null;
		/** For `tweet` messages only. URL of the tweet. */
		twitter_url?: string | null;
		/** For `tweet` messages only. Whether or not the tweet is a retweet. */
		is_retweet?: boolean | null;
		/** For `tweet` messages only. Whether or not the tweet have been retweeted. */
		have_been_retweeted?: boolean | null;
		/** For `tweet` messages only. Whether or not the tweet have been favorited. */
		have_been_favorited?: boolean | null;
		/** For `custom` messages only. Custom reference which is used to thread messages. */
		thread_ref?: string | null;
		/** For `custom` messages only. Custom object holding internal information. */
		headers?: Record<string, FrontJsonValue> | null;
		/** For `front_chat` messages only. Source URL from the chat widget when sending a message. */
		chat_visitor_url?: string | null;
	} | null;
};

export type FrontMessageTemplateFolderResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to resource's owner. Null if the current folder does not have an owner. */
			owner?: string | null;
			/** Link to parent folder. Null if the current folder does not have a parent. */
			parent_folder?: string | null;
			/** Link to child folders. Null if the current folder does not have children. */
			child_folders?: string | null;
			/** Link to message templates contained within this folder or children folders. Null if the current folder does not have any message templates. */
			child_answers?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the message template folder */
	id?: string | null;
	/** Name of the message template folder */
	name?: string | null;
	/** Timestamp at which the message template folder was created. */
	created_at?: number | null;
	/** Timestamp at which the message template folder was updated. */
	updated_at?: number | null;
};

export type FrontMessageTemplateResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to resource's owner */
			owner?: string | null;
			/** Link to the parent folder that contains the message template */
			parent_folder?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the message template */
	id?: string | null;
	/** Name of the message template */
	name?: string | null;
	/** Subject of the message template */
	subject?: string | null;
	/** Body of the message template */
	body?: string | null;
	/** List of files attached to the response */
	attachments?: Array<FrontAttachment> | null;
	/** Whether or not the template is available in all inboxes. */
	is_available_for_all_inboxes?: boolean | null;
	/** List of inboxes the template is available in. Null if there are no restrictions. */
	inbox_ids?: Array<string> | null;
};

export type FrontRecipientResponse = {
	_links?: {
		related?: {
			/** Link to recipient contact */
			contact?: string | null;
		} | null;
	} | null;
	/** Name of the recipient. */
	name?: string | null;
	/** Handle of the contact. Can be any string used to uniquely identify the contact */
	handle?: string | null;
	/** Role of the recipient */
	role?: string | null;
};

export type FrontReminder = {
	_links?: {
		related?: {
			/** Link to conversation owner */
			owner?: string | null;
		} | null;
	} | null;
	/** Timestamp at which the conversation reminder has been created */
	created_at?: number | null;
	/** Timestamp that the conversation reminder has been scheduled for */
	scheduled_at?: number | null;
	/** Timestamp at which the conversation reminder has been updated */
	updated_at?: number | null;
};

export type FrontResourceID = string;

export type FrontRuleResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to rule owner */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the rule */
	id?: string | null;
	/** Name of the rule */
	name?: string | null;
	/** List of the rule's actions description */
	actions?: Array<string> | null;
	/** Whether or not the rule is individual */
	is_private?: boolean | null;
};

export type FrontSeenReceiptResponse = {
	_links?: {
		/** Link to self */
		self?: string | null;
		related?: {
			/** Link to message associated with the seen record */
			message?: string | null;
		} | null;
	} | null;
	/** Unix timestamp in milliseconds when message was seen */
	first_seen_at?: number | null;
	seen_by?: FrontContactHandle | null;
};

export type FrontSharedViewResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to the team that owns the view */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the shared view */
	id?: string | null;
	/** Name of the shared view */
	name?: string | null;
	/** Color highlight for the view */
	highlight?: string | null;
	/** List of inbox IDs included in the view */
	inbox_ids?: Array<string> | null;
	/** List of tag IDs to filter by */
	tag_ids?: Array<string> | null;
	/** List of tag IDs to exclude */
	not_tag_ids?: Array<string> | null;
	/** Whether to filter for conversations without tags */
	no_tags?: boolean | null;
	/** List of assignee IDs to filter by */
	assignee_ids?: Array<string> | null;
	/** List of assignee IDs to exclude */
	not_assignee_ids?: Array<string> | null;
};

export type FrontShiftInterval = {
	/** Start of shift */
	start?: string | null;
	/** End of shift */
	end?: string | null;
};

export type FrontShiftIntervals = {
	mon?: FrontShiftInterval | null;
	tue?: FrontShiftInterval | null;
	wed?: FrontShiftInterval | null;
	thu?: FrontShiftInterval | null;
	fri?: FrontShiftInterval | null;
	sat?: FrontShiftInterval | null;
	sun?: FrontShiftInterval | null;
};

export type FrontShiftResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to shift teammates */
			teammates?: string | null;
			/** Link to shift owner */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the shift */
	id?: string | null;
	/** Name of the shift */
	name?: string | null;
	/** Color of the shift */
	color?: string | null;
	/** A timezone name as defined in the IANA tz database */
	timezone?: string | null;
	/** The shift intervals per day of the week */
	times?: FrontShiftIntervals | null;
	/** The timestamp when the shift was created. */
	created_at?: number | null;
	/** The timestamp when the shift was updated. */
	updated_at?: number | null;
};

export type FrontSignatureResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to signature's owner (either a team or teammate) */
			owner?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the signature */
	id?: string | null;
	/** Name of the signature */
	name?: string | null;
	/** Body of the signature */
	body?: string | null;
	/** Sender info of the signature */
	sender_info?: string | null;
	/** Whether or not the signature is available in teammate channels. */
	is_visible_for_all_teammate_channels?: boolean | null;
	/** Whether the signature is the default signature for the team or teammate. */
	is_default?: boolean | null;
	/** Whether the signature is private to the teammate. */
	is_private?: boolean | null;
	channel_ids?: Array<string> | null;
};

/** A ticket status of a conversation. */
export type FrontStatusResponse = {
	_links?: {
		/** Link to ticket status */
		self?: string | null;
	} | null;
	/** Unique identifier of the ticket status */
	id?: string | null;
	/** The name of the ticket status. Default statuses match the category name. Custom statuses have a unique name. */
	name?: string | null;
	/** Category of the ticket status. */
	category?: string | null;
	/** Description of the ticket status */
	description?: string | null;
	/** Timestamp of ticket status creation */
	created_at?: number | null;
	/** Timestamp of the last ticket status update */
	updated_at?: number | null;
};

export type FrontTagIds = {
	tag_ids?: Array<FrontResourceID> | null;
};

/** A tag is a label that can be used to classify conversations. */
export type FrontTagResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to tag conversations */
			conversations?: string | null;
			/** Link to tag owner */
			owner?: string | null;
			/** Link to parent tag */
			parent_tag?: string | null;
			/** Link to tag children */
			children?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the tag */
	id?: string | null;
	/** Name of the tag */
	name?: string | null;
	/** Description of the tag */
	description?: string | null;
	/** Highlight color or emoji of the tag. Null if the tag does not have a highlight. */
	highlight?: string | null;
	/** Whether or not the tag is individual */
	is_private?: boolean | null;
	/** Whether the tag is visible in conversation lists. */
	is_visible_in_conversation_lists?: boolean | null;
	/** Timestamp of tag create creation */
	created_at?: number | null;
	/** Timestamp of the last tag update */
	updated_at?: number | null;
};

export type FrontTeamIds = {
	team_ids?: Array<FrontResourceID> | null;
};

export type FrontTeamPreviewResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
	} | null;
	/** Unique identifier of the team */
	id?: string | null;
	/** Name of the team */
	name?: string | null;
};

export type FrontTeamResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
	} | null;
	/** Unique identifier of the team */
	id?: string | null;
	/** Name of the team */
	name?: string | null;
	/** List of the inboxes in the team */
	inboxes?: Array<FrontInboxResponse> | null;
	/** List of the teammates that have access to the team */
	members?: Array<FrontTeammateResponse> | null;
};

/** A teammate group is a group of teammates in Front. */
export type FrontTeammateGroupResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to list of teammate members */
			teammates?: string | null;
			/** Link to list of associated teams */
			teams?: string | null;
			/** Link to list of inboxes that teammate members can access */
			inboxes?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the teammate group */
	id?: string | null;
	/** The name of the teammate group */
	name?: string | null;
	/** Description of the teammate group */
	description?: string | null;
	/** Is teammate group managed by SCIM or by Front */
	is_managed_by_scim?: boolean | null;
	/** Permissions for the teammate group */
	permissions?: {
		/** Permissions for teammate group access to contact lists */
		contacts?: {
			/** Level of access for the teammate group to contact lists. Must be one of 'all', 'contact_lists', or 'none'. */
			access?: string | null;
			/** List of contact lists the teammate group is allowed to access. May only be specified if 'access' is set to 'contact_lists'. */
			contact_list_ids?: Array<string> | null;
		} | null;
	} | null;
};

export type FrontTeammateIds = {
	teammate_ids?: Array<FrontResourceID> | null;
};

/** A teammate is a user in Front. */
export type FrontTeammateResponse = {
	_links?: {
		/** Link to resource */
		self?: string | null;
		related?: {
			/** Link to teammate's inboxes */
			inboxes?: string | null;
			/** Link to teammate's conversations */
			conversations?: string | null;
			/** Link to the source resource of the bot (e.g. rule) */
			botSource?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the teammate */
	id?: string | null;
	/** Email address of the teammate */
	email?: string | null;
	/** Username of the teammate (used for "@" mentions) */
	username?: string | null;
	/** First name of the teammate */
	first_name?: string | null;
	/** Last name of the teammate */
	last_name?: string | null;
	/** Whether or not the teammate is an admin in your company */
	is_admin?: boolean | null;
	/** Whether or not the teammate is available */
	is_available?: boolean | null;
	/** Whether or not the teammate account has been blocked */
	is_blocked?: boolean | null;
	/** Type of the teammate, normal teammates are denoted as "user", while visitors are denoted as "visitor". Bot users are denoted by their parent resource type. The following bot types are available: * ai: acting on behalf of an AI * api: acting on behalf of OAuth clients * application: acting on… */
	type?: string | null;
	/** Custom fields for this teammate */
	custom_fields?: FrontCustomFieldParameter | null;
};

export type FrontTimeOffResponse = {
	_links?: {
		/** Link to the time off resource */
		self?: string | null;
		related?: {
			/** Link to the teammate this time off belongs to */
			teammate?: string | null;
		} | null;
	} | null;
	/** Unique identifier of the time off */
	id?: string | null;
	/** Name of the time off */
	name?: string | null;
	/** Timestamp when the time off starts */
	start_at?: number | null;
	/** Timestamp when the time off ends, or null if open-ended */
	end_at?: number | null;
	/** Timestamp when the time off was created */
	created_at?: number | null;
	/** Timestamp when the time off was last updated */
	updated_at?: number | null;
	auto_responder?: {
		/** Whether the auto-responder is enabled */
		is_enabled?: boolean | null;
		/** List of channel IDs the auto-responder applies to */
		channel_ids?: Array<string> | null;
		/** Whether the auto-responder only replies to known contacts */
		is_contacts_only?: boolean | null;
		/** The auto-reply message body */
		body?: string | null;
	} | null;
};

export type FrontOperationInputs = {
	'accounts.create': {
		/** Name of the Account */
		name?: string;
		/** Account description */
		description?: string;
		/** List of domains associated with the Account */
		domains?: Array<string>;
		/** ID of the Account in an external system */
		external_id?: string;
		/** Custom fields for this account */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'accounts.delete': {
		/** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		account_id: string;
	};
	'accounts.get': {
		/** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		account_id: string;
	};
	'accounts.list': {
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the accounts. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'accounts.listCustomFields': Record<string, never>;
	'accounts.update': {
		/** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		account_id: string;
		/** Name of the Account */
		name?: string;
		/** Account description */
		description?: string;
		/** List of domains associated with the Account */
		domains?: Array<string>;
		/** Custom fields for this account. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only… */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'analyticsExports.create': {
		/** The type of export to create. The type you specify determines which columns are available for the export. */
		type: 'messages' | 'events';
		/** Start time of the data to include in the export (seconds since 1970-01-01T00:00:00+00). Will be rounded down to the start of the day. */
		start: number;
		/** End time of the data to include in the export (seconds since 1970-01-01T00:00:00+00). Will be rounded up to the end of the day. */
		end: number;
		/** [IANA name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the timezone to format the dates with. If omitted, the export will use Etc/UTC. */
		timezone?: string;
		filters?: FrontAnalyticsFiltersInput;
		columns:
			| Array<FrontAnalyticsMessagesColumnsInput>
			| Array<
					| FrontAnalyticsActivitiesColumnsInput
					| FrontAnalyticsActivitiesSmartQAParameterizedColumnInput
					| FrontAnalyticsActivitiesNumericParameterizedColumnInput
			  >;
	};
	'analyticsExports.get': {
		/** The export ID. */
		export_id: string;
	};
	'analyticsReports.create': {
		/** Start time of the data to include in the export (seconds since 1970-01-01T00:00:00+00). Will be rounded down to the start of the day. */
		start: number;
		/** End time of the data to include in the export (seconds since 1970-01-01T00:00:00+00). Will be rounded up to the end of the day. */
		end: number;
		/** [IANA name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the timezone to format the dates with. If omitted, the export will use Etc/UTC. */
		timezone?: string;
		filters?: FrontAnalyticsFiltersInput;
		/** List of the metrics required. */
		metrics: Array<FrontAnalyticsMetricIdInput>;
	};
	'analyticsReports.get': {
		/** The report UID. */
		report_uid: string;
	};
	'applications.createEvents': {
		/** The application UID */
		application_uid: string;
		/** The type of event this application should handle */
		event_type: string;
		/** Identifier for the app object to which the event is related. Either an ID or an external link is required. If both are provided, the ID will be favored. */
		app_object: {
			/** ID of the app object */
			id?: string;
			/** External link of the app object */
			ext_link?: string;
		};
	};
	'articles.create': {
		/** The ID of the knowledge base to create the article in */
		knowledge_base_id: string;
		/** ID of the category this article belongs to */
		category_id?: string;
		/** Teammate ID of the article author */
		author_id?: string;
		/** Subject of the article */
		subject?: string;
		/** HTML content of the article */
		content?: string;
		/** Article status */
		status?: 'draft' | 'published';
	};
	'articles.createByLocales': {
		/** The ID of the knowledge base to create the article in */
		knowledge_base_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the article's content */
		locale: string;
		/** ID of the category this article belongs to */
		category_id?: string;
		/** Teammate ID of the article author */
		author_id?: string;
		/** Subject of the article */
		subject?: string;
		/** HTML content of the article */
		content?: string;
		/** Article status */
		status?: 'draft' | 'published';
	};
	'articles.list': {
		/** The ID of the knowledge base */
		knowledge_base_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'articles.listByKnowledgeBaseCategories': {
		/** The ID of the category */
		category_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'assignee.update': {
		/** The conversation ID */
		conversation_id: string;
		/** ID of the teammate to assign the conversation to. Set it to null to unassign. */
		assignee_id: string | null;
	};
	'attachments.downloadByLink': {
		/** The Attachment ID */
		attachment_link_id: string;
	};
	'categories.create': {
		/** The ID of the knowledge base to create the category in */
		knowledge_base_id: string;
		/** ID of the parent category */
		parent_category_id?: string;
		/** Name of the knowledge base category */
		name: string;
		/** Description of the knowledge base category */
		description?: string;
	};
	'categories.createByLocales': {
		/** The ID of the knowledge base to create the category in */
		knowledge_base_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the category's content */
		locale: string;
		/** ID of the parent category */
		parent_category_id?: string;
		/** Name of the knowledge base category */
		name: string;
		/** Description of the knowledge base category */
		description?: string;
	};
	'categories.list': {
		/** The ID of the knowledge base */
		knowledge_base_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'channels.createByInboxes': {
		/** The Inbox ID */
		inbox_id: string;
		/** Name of the channel */
		name?: string;
		/** Settings of the channel */
		settings?: {
			/** The time (measured in seconds) that users have to undo a send operation in the channel. */
			undo_send_time?: 0 | 5 | 10 | 15 | 30 | 60;
			/** Whether teammates without inbox access can reply on this channel. Only allowed for shared channels. */
			all_teammates_can_reply?: boolean;
			/** The webhook URL outbound messages should be sent to. Only allowed for "custom" type channels. */
			webhook_url?: string;
			/** The SID of the Twilio channel. Only allowed for "twilio" type channels. */
			sid?: string;
			/** The auth token for the Twilio account. Only allowed for "twilio" type channels. */
			auth_token?: string;
		};
		/** Type of the channel */
		type: 'custom' | 'smtp' | 'twilio';
		/** Sending address of your channel. Required for SMTP and Twilio channels. */
		send_as?: string;
		/** The UID of a developer app that defines a channel. When provided, an application channel bound to that app is created (the channel `type` must be "custom"). */
		application_uid?: string;
		/** Credentials used to authenticate requests to the application's service. Only used with `application_uid`, and its shape depends on the application server's authentication type: - `none`: omit. - `api_key`: `{ "api_key": string }`. - `basic`: `{ "username": string, "password": string }`. -… */
		credentials?: Record<string, FrontJsonValue>;
	};
	'channels.get': {
		/** The Channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id: string;
	};
	'channels.list': Record<string, never>;
	'channels.listByInboxes': {
		/** The Inbox ID */
		inbox_id: string;
	};
	'channels.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
	};
	'channels.listByTeams': {
		/** The team ID */
		team_id: string;
	};
	'channels.update': {
		/** The Channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id: string;
		/** Name of the channel */
		name?: string;
		/** ID of the inbox to move this channel to. Will also move corresponding conversations. */
		inbox_id?: string;
		/** Settings to replace. For custom channels, all settings may be replaced. For all other channels, only `undo_send_time` and `all_teammates_can_reply` may be replaced. */
		settings?: {
			/** The time (measured in seconds) that users have to undo a send operation in the channel. */
			undo_send_time?: 0 | 5 | 10 | 15 | 30 | 60;
			/** Whether teammates without inbox access can reply on this channel. Only allowed for shared channels. */
			all_teammates_can_reply?: boolean;
			/** The webhook URL outbound messages should be sent to. Only allowed for "custom" type channels. */
			webhook_url?: string;
		};
	};
	'channels.validate': {
		/** The Channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id: string;
	};
	'children.create': {
		/** The tag ID */
		tag_id: string;
		/** Name of the tag */
		name: string;
		/** Description of the tag */
		description?: string;
		/** Highlight color of the tag. */
		highlight?:
			| 'grey'
			| 'pink'
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'light-blue'
			| 'blue'
			| 'purple';
		/** Whether the tag is visible in conversation lists. */
		is_visible_in_conversation_lists?: boolean;
	};
	'children.list': {
		/** The tag ID */
		tag_id: string;
	};
	'comments.add': {
		/** The conversation ID */
		conversation_id: string;
		/** ID of the teammate creating the comment. Alternatively, you can supply the author as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or OAuth client of the requester. */
		author_id?: string;
		/** Content of the comment. Can include markdown formatting. */
		body: string;
		/** Whether or not the comment is pinned in its conversation. */
		is_pinned?: boolean;
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
	};
	'comments.get': {
		/** The Comment ID */
		comment_id: string;
	};
	'comments.list': {
		/** The conversation ID */
		conversation_id: string;
	};
	'comments.update': {
		/** The Comment ID */
		comment_id: string;
		/** Content of the comment. Can include markdown formatting. Can only be updated if the comment was created using the same token. */
		body?: string;
		/** Whether or not the comment is pinned in its conversation. */
		is_pinned?: boolean;
	};
	'contactLists.create': {
		/** Name of the contact list */
		name: string;
	};
	'contactLists.createByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Name of the contact list */
		name: string;
	};
	'contactLists.createByTeams': {
		/** The team ID */
		team_id: string;
		/** Name of the contact list */
		name: string;
	};
	'contactLists.delete': {
		/** The contact list ID */
		contact_list_id: string;
	};
	'contactLists.list': Record<string, never>;
	'contactLists.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
	};
	'contactLists.listByTeams': {
		/** The team ID */
		team_id: string;
	};
	'contacts.addByAccounts': {
		/** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		account_id: string;
		/** The contact IDs to include. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_ids: Array<FrontResourceIDInput>;
	};
	'contacts.addByContactLists': {
		/** The contact list ID */
		contact_list_id: string;
		/** List of IDs of the contacts to add in the requested contact list. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_ids: Array<FrontResourceIDInput>;
	};
	'contacts.create': {
		/** Contact name */
		name?: string;
		/** Contact description */
		description?: string;
		/** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		avatar?: FileInput;
		/** List of all the links of the contact */
		links?: Array<string>;
		/** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
		group_names?: Array<string>;
		/** List of all the contact list names the contact belongs to. It will automatically create missing groups */
		list_names?: Array<string>;
		/** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only… */
		custom_fields?: FrontCustomFieldParameterInput;
		/** List of the handles for this contact. Each handle object should include `handle` and `source` fields. */
		handles?: Array<FrontContactHandleInput>;
	};
	'contacts.createByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Contact name */
		name?: string;
		/** Contact description */
		description?: string;
		/** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		avatar?: FileInput;
		/** List of all the links of the contact */
		links?: Array<string>;
		/** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
		group_names?: Array<string>;
		/** List of all the contact list names the contact belongs to. It will automatically create missing groups */
		list_names?: Array<string>;
		/** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only… */
		custom_fields?: FrontCustomFieldParameterInput;
		/** List of the handles for this contact. Each handle object should include `handle` and `source` fields. */
		handles?: Array<FrontContactHandleInput>;
	};
	'contacts.createByTeams': {
		/** The team ID */
		team_id: string;
		/** Contact name */
		name?: string;
		/** Contact description */
		description?: string;
		/** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		avatar?: FileInput;
		/** List of all the links of the contact */
		links?: Array<string>;
		/** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
		group_names?: Array<string>;
		/** List of all the contact list names the contact belongs to. It will automatically create missing groups */
		list_names?: Array<string>;
		/** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only… */
		custom_fields?: FrontCustomFieldParameterInput;
		/** List of the handles for this contact. Each handle object should include `handle` and `source` fields. */
		handles?: Array<FrontContactHandleInput>;
	};
	'contacts.delete': {
		/** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
	};
	'contacts.get': {
		/** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
	};
	'contacts.list': {
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `updated_after` and `updated_before`, whose value should be a timestamp in seconds with up to 3 decimal places. */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the contacts. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'contacts.listByAccounts': {
		/** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		account_id: string;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Field used to sort the contacts. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'contacts.listByContactLists': {
		/** The contact list ID */
		contact_list_id: string;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
	};
	'contacts.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `updated_after` and `updated_before`, whose value should be a timestamp in seconds with up to 3 decimal places. */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the contacts. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'contacts.listByTeams': {
		/** The team ID */
		team_id: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `updated_after` and `updated_before`, whose value should be a timestamp in seconds with up to 3 decimal places. */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the contacts. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'contacts.listCustomFields': Record<string, never>;
	'contacts.merge': {
		/** Optional contact ID to merge the other contacts into. */
		target_contact_id?: string;
		/** Array of all the contact IDs of the contacts to be merged. If a target contact id is provided and that contact id is not in this array, the length of this array must be between 1 and 49. If no target contact id is provided or it is contained in this array, the length must be between 2 and 50. */
		contact_ids: Array<string>;
	};
	'contacts.removeManyByAccounts': {
		/** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		account_id: string;
		/** The contact IDs to include. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_ids: Array<FrontResourceIDInput>;
	};
	'contacts.removeManyByContactGroups': {
		/** The contact group ID */
		contact_group_id: string;
		/** List of IDs of the contacts to remove from the requested contact list. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_ids: Array<FrontResourceIDInput>;
	};
	'contacts.removeManyByContactLists': {
		/** The contact list ID */
		contact_list_id: string;
		/** List of IDs of the contacts to remove from the requested contact list. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_ids: Array<FrontResourceIDInput>;
	};
	'contacts.update': {
		/** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
		/** Contact name */
		name?: string;
		/** Contact description */
		description?: string;
		/** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		avatar?: FileInput;
		/** List of all the links of the contact */
		links?: Array<string>;
		/** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
		group_names?: Array<string>;
		/** List of all the contact list names the contact belongs to. It will automatically create missing groups */
		list_names?: Array<string>;
		/** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only… */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'content.list': {
		/** The ID of the knowledge base to fetch */
		knowledge_base_id: string;
	};
	'content.listByKnowledgeBaseArticles': {
		/** The ID of the article to fetch */
		article_id: string;
	};
	'content.listByKnowledgeBaseCategories': {
		/** The ID of the category to fetch */
		category_id: string;
	};
	'content.update': {
		/** The ID of the knowledge base to update */
		knowledge_base_id: string;
		/** Name of the knowledge base */
		name?: string;
	};
	'content.updateByKnowledgeBaseArticles': {
		/** The ID of the article to update */
		article_id: string;
		/** Teammate ID of the article author */
		author_id?: string;
		/** Subject of the article */
		subject?: string;
		/** HTML content of the article */
		content?: string;
		/** Article status */
		status?: 'draft' | 'published';
	};
	'content.updateByKnowledgeBaseCategories': {
		/** The ID of the category to update */
		category_id: string;
		/** Name of the knowledge base category */
		name?: string;
		/** Description of the knowledge base category */
		description?: string;
	};
	'conversations.create': {
		/** Conversation type */
		type: 'discussion' | 'task';
		/** Inbox ID for the conversation. Either `inbox_id` OR `teammate_ids` must be provided (not both). */
		inbox_id?: string;
		/** Teammates to add to the conversation. Either `inbox_id` OR `teammate_ids` must be provided (not both). */
		teammate_ids?: Array<string>;
		/** Subject of the conversation. Used as the title for tasks. */
		subject: string;
		/** Details for the starter comment. Required for discussions, optional for tasks. */
		comment?: {
			/** ID of the teammate creating the comment. If omitted, will post as the API Token or OAuth client of the requester. */
			author_id?: string;
			/** Content of the comment */
			body: string;
			/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). */
			attachments?: Array<FileInput>;
		};
		/** Description of the task. Only allowed when type is `task`. */
		description?: string;
		/** Unix timestamp in seconds when the task is due. Must be in the future and within 50 years. Only allowed when type is `task`. */
		due_at?: number;
		/** Custom fields for this conversation */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'conversations.delete': {
		/** The conversation ID */
		conversation_id: string;
	};
	'conversations.get': {
		/** The conversation ID */
		conversation_id: string;
	};
	'conversations.list': {
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`,… */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the conversations. Only supports `date`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'conversations.listByContacts': {
		/** The Contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`,… */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'conversations.listByInboxes': {
		/** The Inbox ID */
		inbox_id: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`,… */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'conversations.listByLinks': {
		/** The Link ID */
		link_id: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`,… */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the conversations. Only supports `date`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'conversations.listByTags': {
		/** The ID of the tag */
		tag_id: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`,… */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'conversations.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`,… */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'conversations.listCustomFields': Record<string, never>;
	'conversations.listEvents': {
		/** The conversation ID */
		conversation_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'conversations.update': {
		/** The conversation ID */
		conversation_id: string;
		/** ID of the teammate to assign the conversation to. Set it to null to unassign. */
		assignee_id?: string | null;
		/** ID of the inbox to move the conversation to. */
		inbox_id?: string;
		/** New status of the conversation */
		status?: 'archived' | 'open' | 'deleted' | 'spam';
		/** Unique identifier of the status to set the conversation to. Only one of status and status_id should be provided. Ticketing must be enabled for the company to use this field. */
		status_id?: string;
		/** List of all the tag IDs replacing the old conversation tags */
		tag_ids?: Array<FrontResourceIDInput>;
		/** Description of the task. Only allowed on task conversations. Set to null to clear. */
		description?: string | null;
		/** Unix timestamp in seconds when the task is due. Must be in the future and within 50 years. Only allowed on task conversations. Set to null to clear. */
		due_at?: number | null;
		/** Custom fields for this conversation. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send… */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'download.get': {
		/** The Comment ID */
		comment_id: string;
		/** The Attachment ID */
		attachment_link_id: string;
	};
	'download.getByKnowledgeBaseArticles': {
		/** The ID of the article */
		article_id: string;
		/** The ID of the file to download */
		attachment_id: string;
	};
	'download.getByMessageTemplates': {
		/** The Message Template ID */
		message_template_id: string;
		/** The Attachment ID */
		attachment_link_id: string;
	};
	'download.getByMessages': {
		/** The Message ID */
		message_id: string;
		/** The Attachment ID */
		attachment_link_id: string;
	};
	'drafts.create': {
		/** The channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id: string;
		/** ID of the teammate on behalf of whom the draft will be created. Alternatively, you can supply the author ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or Application making the request. */
		author_id?: string;
		/** List of recipient handles who will receive the message once the draft is sent */
		to?: Array<string>;
		/** List of recipient handles who will receive a copy of the message once the draft is sent */
		cc?: Array<string>;
		/** List of the recipient handles who will receive a blind copy of the message once the draft is sent */
		bcc?: Array<string>;
		/** Subject of the draft. */
		subject?: string;
		/** Body of the draft */
		body: string;
		/** Body for the quote that the message is referencing. Only available on email channels. */
		quote_body?: string;
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
		/** Mode of the draft to create. Can be 'private' (draft is visible to the author only) or 'shared' (draft is visible to all teammates with access to the conversation). */
		mode?: 'private' | 'shared';
		/** ID of the signature to attach to this draft. If null, no signature is attached. */
		signature_id?: string;
		/** Whether or not Front should try to resolve a signature for the message. Is ignored if signature_id is included. Default false; */
		should_add_default_signature?: boolean;
	};
	'drafts.createByConversations': {
		/** The conversation ID */
		conversation_id: string;
		/** ID of the teammate on behalf of whom the draft will be created. Alternatively, you can supply the author ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or Application making the request. */
		author_id?: string;
		/** List of recipient handles who will receive the message once the draft is sent */
		to?: Array<string>;
		/** List of recipient handles who will receive a copy of the message once the draft is sent */
		cc?: Array<string>;
		/** List of the recipient handles who will receive a blind copy of the message once the draft is sent */
		bcc?: Array<string>;
		/** Subject of the draft. */
		subject?: string;
		/** Body of the draft */
		body: string;
		/** Body for the quote that the message is referencing. Only available on email channels. */
		quote_body?: string;
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
		/** Mode of the draft to create. Can be 'private' (draft is visible to the author only) or 'shared' (draft is visible to all teammates with access to the conversation). */
		mode?: 'private' | 'shared';
		/** ID of the signature to attach to this draft. If null, no signature is attached. */
		signature_id?: string;
		/** Whether or not Front should try to resolve a signature for the message. Is ignored if signature_id is included. Default false; */
		should_add_default_signature?: boolean;
		/** ID of the channel from which the draft will be sent. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id?: string;
	};
	'drafts.delete': {
		/** The draft ID */
		draft_id: string;
		/** Version of the draft */
		version: string;
	};
	'drafts.list': {
		/** The conversation ID */
		conversation_id: string;
	};
	'drafts.update': {
		/** The draft ID */
		message_id: string;
		/** ID of the teammate on behalf of whom the draft will be created. Alternatively, you can supply the author ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or Application making the request. */
		author_id?: string;
		/** List of recipient handles who will receive the message once the draft is sent */
		to?: Array<string>;
		/** List of recipient handles who will receive a copy of the message once the draft is sent */
		cc?: Array<string>;
		/** List of the recipient handles who will receive a blind copy of the message once the draft is sent */
		bcc?: Array<string>;
		/** Subject of the draft. */
		subject?: string;
		/** Body of the draft */
		body: string;
		/** Body for the quote that the message is referencing. Only available on email channels. */
		quote_body?: string;
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
		/** Mode of the draft to update. Can only be 'shared' (draft is visible to all teammates with access to the conversation). */
		mode?: 'shared';
		/** ID of the signature to attach to this draft. If null, no signature is attached. */
		signature_id?: string;
		/** Whether or not Front should try to resolve a signature for the message. Is ignored if signature_id is included. Default false; */
		should_add_default_signature?: boolean;
		/** ID of the channel from which the draft will be sent. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id?: string;
		/** Version of the draft */
		version?: string;
	};
	'events.get': {
		/** The event ID */
		event_id: string;
	};
	'events.list': {
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with optional properties `before`, `after`, `types`, or `inboxes`. `before` and `after` should be a timestamp in seconds with up to 3 decimal places. `types` should be a list of [event… */
		q?: string;
		/** Max number of results per page (max 15) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the events. Only supports `created_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'followers.add': {
		/** The conversation ID */
		conversation_id: string;
		/** Whether to ignore invalid teammate IDs and continue adding valid ones. */
		ignore_errors?: boolean;
		/** IDs of the teammate to add to the followers list. Alternatively, you can supply the teammates as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_ids: Array<string>;
	};
	'followers.deleteMany': {
		/** The conversation ID */
		conversation_id: string;
		/** IDs of the teammate to remove from the followers list. Alternatively, you can supply the teammates as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_ids: Array<string>;
	};
	'followers.list': {
		/** The conversation ID */
		conversation_id: string;
	};
	'handles.add': {
		/** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
		/** Handle used to reach the contact. */
		handle: string;
		/** Source of the handle. Can be `email`, `phone`, `twitter`, `facebook`, `intercom`, `front_chat`, or `custom`. */
		source:
			| 'twitter'
			| 'email'
			| 'phone'
			| 'facebook'
			| 'intercom'
			| 'front_chat'
			| 'custom';
	};
	'handles.deleteMany': {
		/** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
		/** Handle used to reach the contact. */
		handle: string;
		/** Source of the handle. Can be `email`, `phone`, `twitter`, `facebook`, `intercom`, `front_chat`, or `custom`. */
		source:
			| 'twitter'
			| 'email'
			| 'phone'
			| 'facebook'
			| 'intercom'
			| 'front_chat'
			| 'custom';
		/** Force the deletetion of the contact if the handle is the last one */
		force?: boolean;
	};
	'inboxes.addByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
		inbox_ids: Array<FrontResourceIDInput>;
	};
	'inboxes.create': {
		/** The name of the inbox */
		name: string;
		/** An array of teammate IDs that should have access to the inbox. Alternatively, you can supply teammate emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_ids?: Array<FrontResourceIDInput>;
		/** Whether the inbox is public or not */
		is_public?: boolean;
		/** Custom fields for this inbox */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'inboxes.createByTeams': {
		/** The team ID */
		team_id: string;
		/** The name of the inbox */
		name: string;
		/** An array of teammate IDs that should have access to the inbox. Alternatively, you can supply teammate emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_ids?: Array<FrontResourceIDInput>;
		/** Whether the inbox is public or not */
		is_public?: boolean;
		/** Custom fields for this inbox */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'inboxes.get': {
		/** The Inbox ID */
		inbox_id: string;
	};
	'inboxes.list': Record<string, never>;
	'inboxes.listByConversations': {
		/** The conversation ID */
		conversation_id: string;
	};
	'inboxes.listByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
	};
	'inboxes.listByTeams': {
		/** The team ID */
		team_id: string;
	};
	'inboxes.listCustomFields': Record<string, never>;
	'inboxes.removeManyByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
		inbox_ids: Array<FrontResourceIDInput>;
	};
	'inboxes.update': {
		/** The Inbox ID */
		inbox_id: string;
		/** Name of the inbox */
		name?: string;
		/** Custom fields for this inbox. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only… */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'knowledgeBaseArticles.delete': {
		/** The ID of the article to delete */
		article_id: string;
	};
	'knowledgeBaseArticles.get': {
		/** The ID of the article to fetch */
		article_id: string;
	};
	'knowledgeBaseArticles.getContent': {
		/** The ID of the article to fetch */
		article_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the content to fetch */
		locale: string;
	};
	'knowledgeBaseArticles.updateContent': {
		/** The ID of the article to update */
		article_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the updated content */
		locale: string;
		/** Teammate ID of the article author */
		author_id?: string;
		/** Subject of the article */
		subject?: string;
		/** HTML content of the article */
		content?: string;
		/** Article status */
		status?: 'draft' | 'published';
	};
	'knowledgeBaseCategories.delete': {
		/** The ID of the category to delete */
		category_id: string;
	};
	'knowledgeBaseCategories.get': {
		/** The ID of the category to fetch */
		category_id: string;
	};
	'knowledgeBaseCategories.getContent': {
		/** The ID of the category to fetch */
		category_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the content to fetch */
		locale: string;
	};
	'knowledgeBaseCategories.updateContent': {
		/** The ID of the category to update */
		category_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the updated content */
		locale: string;
		/** Name of the knowledge base category */
		name?: string;
		/** Description of the knowledge base category */
		description?: string;
	};
	'knowledgeBases.create': {
		/** Name of the knowledge base */
		name: string;
		/** Determines if the knowledge base is publicly available or private only to your company */
		type?: 'internal' | 'external';
	};
	'knowledgeBases.get': {
		/** The ID of the knowledge base to fetch */
		knowledge_base_id: string;
	};
	'knowledgeBases.getContent': {
		/** The ID of the knowledge base to fetch */
		knowledge_base_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the content to fetch */
		locale: string;
	};
	'knowledgeBases.list': Record<string, never>;
	'knowledgeBases.updateContent': {
		/** The ID of the knowledge base to update */
		knowledge_base_id: string;
		/** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the updated content */
		locale: string;
		/** Name of the knowledge base */
		name?: string;
	};
	'linkedConversations.create': {
		/** The conversation ID */
		conversation_id: string;
		/** IDs of the conversations to link to the conversation in the path. */
		conversation_ids: Array<string>;
	};
	'linkedConversations.list': {
		/** The conversation ID */
		conversation_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'links.addByConversations': {
		/** The conversation ID */
		conversation_id: string;
		/** Link IDs to add. Either link_ids or link_external_urls must be specified but not both */
		link_ids?: Array<string>;
		/** Link external URLs to add. Creates links if necessary. Either link_ids or link_external_urls must be specified but not both */
		link_external_urls?: Array<string>;
	};
	'links.create': {
		/** Name of the link. If none is specified, the external_url is used as a default */
		name?: string;
		/** Underlying identifying url of the link */
		external_url?: string;
		/** The string that application object configurations will match on to update a specific application object. For example, if you've configured an application object to match on ORDER-{Digits}, and you want to specifically update the application objects for ORDER-777 to retrieve the latest… */
		pattern?: string;
	};
	'links.get': {
		/** The link ID */
		link_id: string;
	};
	'links.list': {
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `types`, whose value should be a list of link types. Links created via the API have type `web` and links created by application objects have type `app_<uid>`, matching the app UID where the object is configured.… */
		q?: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the links. Only supports `id`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'links.listCustomFields': Record<string, never>;
	'links.removeManyByConversations': {
		/** The conversation ID */
		conversation_id: string;
		/** Link IDs to remove. */
		link_ids: Array<string>;
	};
	'links.update': {
		/** The Link ID */
		link_id: string;
		/** Name of the link */
		name?: string;
	};
	'mentions.list': {
		/** The Comment ID */
		comment_id: string;
	};
	'messageTemplateFolders.create': {
		/** Name of the message template folder */
		name: string;
		/** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
		parent_folder_id?: string;
	};
	'messageTemplateFolders.createByMessageTemplateFolders': {
		/** The parent message template folder ID */
		message_template_folder_id: string;
		/** Name of the message template folder */
		name: string;
	};
	'messageTemplateFolders.createByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Name of the message template folder */
		name: string;
		/** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
		parent_folder_id?: string;
	};
	'messageTemplateFolders.createByTeams': {
		/** The team ID */
		team_id: string;
		/** Name of the message template folder */
		name: string;
		/** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
		parent_folder_id?: string;
	};
	'messageTemplateFolders.delete': {
		/** The message template folder id */
		message_template_folder_id: string;
	};
	'messageTemplateFolders.get': {
		/** The message template folder ID */
		message_template_folder_id: string;
	};
	'messageTemplateFolders.list': {
		/** Field used to sort the message template folders. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'messageTemplateFolders.listByMessageTemplateFolders': {
		/** The message template folder ID */
		message_template_folder_id: string;
	};
	'messageTemplateFolders.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Field used to sort the message template folders. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'messageTemplateFolders.listByTeams': {
		/** The team ID */
		team_id: string;
		/** Field used to sort the message template folders. Either `created_at` or `updated_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'messageTemplateFolders.update': {
		/** The message template folder ID */
		message_template_folder_id: string;
		/** Name of the message template folder */
		name?: string;
		/** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
		parent_folder_id?: string;
	};
	'messageTemplates.create': {
		/** Name of the message template */
		name: string;
		/** Subject of the message template. */
		subject?: string;
		/** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
		body: string;
		/** ID of the message template folder to place this message template in */
		folder_id?: string;
		/** The specific inboxes this template is available in. If unspecified or null, then it will be available in all inboxes. Array should be non-empty. */
		inbox_ids?: Array<string>;
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
	};
	'messageTemplates.createByMessageTemplateFolders': {
		/** The parent message template folder ID */
		message_template_folder_id: string;
		/** Name of the message template */
		name: string;
		/** Subject of the message template. */
		subject?: string;
		/** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
		body: string;
		/** The specific inboxes this template is available in. If unspecified or null, then it will be available in all inboxes. Array should be non-empty. */
		inbox_ids?: Array<string>;
	};
	'messageTemplates.createByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Name of the message template */
		name: string;
		/** Subject of the message template. */
		subject?: string;
		/** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
		body: string;
		/** ID of the message template folder to place this message template in */
		folder_id?: string;
	};
	'messageTemplates.createByTeams': {
		/** The team ID */
		team_id: string;
		/** Name of the message template */
		name: string;
		/** Subject of the message template. */
		subject?: string;
		/** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
		body: string;
		/** ID of the message template folder to place this message template in */
		folder_id?: string;
		/** The specific inboxes this template is available in. If unspecified or null, then it will be available in all inboxes. Array should be non-empty. */
		inbox_ids?: Array<string>;
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
	};
	'messageTemplates.delete': {
		/** The message template ID */
		message_template_id: string;
	};
	'messageTemplates.get': {
		/** The message template ID */
		message_template_id: string;
	};
	'messageTemplates.list': {
		/** Field used to sort the message templates. Either `created_at`, `updated_at`, or `sort_order`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'messageTemplates.listByMessageTemplateFolders': {
		/** The message template folder ID */
		message_template_folder_id: string;
	};
	'messageTemplates.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Field used to sort the message templates. Either `created_at`, `updated_at`, or `sort_order`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'messageTemplates.listByTeams': {
		/** The team ID */
		team_id: string;
		/** Field used to sort the message templates. Either `created_at`, `updated_at`, or `sort_order`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'messageTemplates.update': {
		/** The message template ID */
		message_template_id: string;
	};
	'messages.createSeen': {
		/** The message ID */
		message_id: string;
		body: Record<string, FrontJsonValue>;
	};
	'messages.get': {
		/** The message ID */
		message_id: string;
	};
	'messages.import': {
		/** The Inbox ID */
		inbox_id: string;
		/** Data of the sender */
		sender: {
			/** ID of the teammate who is the author of the message. Ignored if the message is inbound. */
			author_id?: string;
			/** Name of the sender */
			name?: string;
			/** Handle of the sender. It can be any string used to uniquely identify the sender. **Important:** When sending a phone number, include a country code preceded by a plus (+) sign. For example, +33 for France. If you do not send a country code or include a plus sign, Front will normalize your phone… */
			handle: string;
		};
		/** List of the recipient handles who will receive this message */
		to: Array<string>;
		/** List of the recipient handles who will receive a copy of this message */
		cc?: Array<string>;
		/** List of the recipient handles who will receive a blind copy of this message */
		bcc?: Array<string>;
		/** Subject of the message */
		subject?: string;
		/** Body of the message */
		body: string;
		/** Format of the message body. Can be `markdown` (default) or `html`, and can only be specified for `email` type. */
		body_format?: 'html' | 'markdown';
		/** External identifier of the message. Front won't import two messages with the same external ID. */
		external_id: string;
		/** Date at which the message as been sent or received. */
		created_at: number;
		/** Type of the message to import. Default is `email`. */
		type?: 'email' | 'sms' | 'intercom' | 'custom';
		/** ID of the teammate who will be assigned to the conversation. */
		assignee_id?: string;
		/** List of tag names to add to the conversation */
		tags?: Array<string>;
		/** If supplied, Front will thread this message into conversation with the given ID. Note that including this parameter nullifies the `thread_ref` parameter _completely_. */
		conversation_id?: string;
		metadata: {
			/** Reference which will be used to thread messages. If omitted, Front threads by sender instead. This reference is unique to importing historical messages. If you supply a reference generated by another endpoint, the message will not thread into the same conversation. */
			thread_ref?: string;
			/** Determines if message is received (inbound) or sent (outbound) by you. */
			is_inbound: boolean;
			/** Determines if message is archived after import. */
			is_archived?: boolean;
			/** Determines if rules should be skipped. `true` by default. */
			should_skip_rules?: boolean;
		};
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
	};
	'messages.list': {
		/** The conversation ID */
		conversation_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the messages. Only supports `created_at`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'messages.listSeen': {
		/** The message ID */
		message_id: string;
	};
	'messages.receive': {
		/** The channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id: string;
		/** Data of the sender */
		sender: {
			/** ID of the contact in Front corresponding to the sender */
			contact_id?: string;
			/** Name of the sender */
			name?: string;
			/** Handle of the sender. It can be any string used to uniquely identify the sender. **Important:** When sending a phone number, include a country code preceded by a plus (+) sign. For example, +33 for France. If you do not send a country code or include a plus sign, Front will normalize your phone… */
			handle: string;
		};
		/** Subject of the message */
		subject?: string;
		/** Body of the message */
		body: string;
		/** Format of the message body. Can be `markdown` (default) or `html`. */
		body_format?: 'html' | 'markdown';
		metadata?: {
			/** Reference which will be used to thread messages. If omitted, Front threads by sender instead. This reference is unique to custom channels. If you supply a reference generated by another endpoint, the message will not thread into the same conversation. */
			thread_ref?: string;
			/** Custom object where any internal information can be stored */
			headers?: Record<string, FrontJsonValue>;
		};
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
	};
	'messages.reply': {
		/** The conversation ID */
		conversation_id: string;
		/** List of the recipient handles who will receive this message */
		to?: Array<string>;
		/** List of the recipient handles who will receive a copy of this message */
		cc?: Array<string>;
		/** List of the recipient handles who will receive a copy of this message */
		bcc?: Array<string>;
		/** Name used for the sender info of the message */
		sender_name?: string;
		/** Subject of the message for email message */
		subject?: string;
		/** ID of the teammate on behalf of whom the answer is sent */
		author_id?: string;
		/** Channel ID the message is sent from */
		channel_id?: string;
		/** Body of the message */
		body: string;
		/** Text version of the body for email messages */
		text?: string;
		/** Body for the quote that the message is referencing. Only available on email channels. */
		quote_body?: string;
		options?: {
			/** List of tag IDs to add to the conversation */
			tag_ids?: Array<string>;
			/** Archive the conversation right when sending the message. `true` by default */
			archive?: boolean;
		};
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
		/** ID of the signature to attach to this draft. Only supported for email channels; using this on other channel types returns a 403 forbidden error. If null, no signature is attached. */
		signature_id?: string;
		/** Whether or not Front should try to resolve a signature for the message. Only applies to email channels and is ignored if signature_id is included or if author_id is omitted. Default false; */
		should_add_default_signature?: boolean;
	};
	'messages.send': {
		/** The sending channel ID. Alternatively, you can supply the sending channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_id: string;
		/** List of the recipient handles who will receive this message. One of `to`, `cc`, or `bcc` is required. */
		to: Array<string>;
		/** List of the recipient handles who will receive a copy of this message. One of `to`, `cc`, or `bcc` is required. */
		cc?: Array<string>;
		/** List of the recipient handles who will receive a blind copy of this message. One of `to`, `cc`, or `bcc` is required. */
		bcc?: Array<string>;
		/** Name used for the sender info of the message */
		sender_name?: string;
		/** Subject of the message for email message */
		subject?: string;
		/** ID of the teammate on behalf of whom the answer is sent */
		author_id?: string;
		/** Body of the message */
		body: string;
		/** Text version of the body for email messages */
		text?: string;
		options?: {
			/** List of tag IDs to add to the conversation */
			tag_ids?: Array<string>;
			/** Archive the conversation right when sending the message */
			archive?: boolean;
		};
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
		/** ID of the signature to attach to this draft. Only supported for email channels; using this on other channel types returns a 403 forbidden error. If null, no signature is attached. */
		signature_id?: string;
		/** Whether or not Front should try to resolve a signature for the message. Only applies to email channels and is ignored if signature_id is included or if author_id is omitted. Default false. */
		should_add_default_signature?: boolean;
	};
	'notes.add': {
		/** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
		/** ID of teammate creating the note */
		author_id: string;
		/** Content of the note */
		body: string;
	};
	'notes.list': {
		/** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		contact_id: string;
	};
	'privateInboxes.create': {
		/** The teammate ID */
		teammate_id: string;
		/** The name of the inbox */
		name: string;
		/** Custom fields for this inbox */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'privateInboxes.list': {
		/** The teammate ID */
		teammate_id: string;
	};
	'reminders.update': {
		/** The conversation ID */
		conversation_id: string;
		/** ID of the teammate to create a reminder for. For a private conversation, specify the id of the teammate that owns the conversation. For a shared conversation, use the id of any teammate that has access to the conversation's shared inbox. Alternatively, you can supply an email as a [resource… */
		teammate_id: string;
		/** Unix timestamp in seconds to schedule the reminder for. Must be in the future and within 50 years. Set to null to cancel. */
		scheduled_at: number | null;
		/** ID of the waiting status to which the conversation will be set. Ticketing must be enabled for the company to use this field. If no status is supplied and ticket is enabled, the default waiting status will be used. */
		status_id?: string;
	};
	'replies.add': {
		/** The comment ID to reply to */
		comment_id: string;
		/** ID of the teammate creating the comment. Alternatively, you can supply the author as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or OAuth client of the requester. */
		author_id?: string;
		/** Content of the comment. Can include markdown formatting. */
		body: string;
		/** Whether or not the comment is pinned in its conversation. */
		is_pinned?: boolean;
		/** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
		attachments?: Array<FileInput>;
	};
	'rules.get': {
		/** The Rule ID */
		rule_id: string;
	};
	'rules.list': Record<string, never>;
	'rules.listByCompany': Record<string, never>;
	'rules.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
	};
	'rules.listByTeams': {
		/** The team ID */
		team_id: string;
	};
	'search.search': {
		/** Search query string. See [Search](https://dev.frontapp.com/docs/search-1) topic for usage details. */
		query: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'shifts.create': {
		/** Name of the shift */
		name: string;
		/** Color of the shift */
		color:
			| 'black'
			| 'grey'
			| 'pink'
			| 'purple'
			| 'blue'
			| 'teal'
			| 'green'
			| 'yellow'
			| 'orange'
			| 'red';
		/** A timezone name as defined in the IANA tz database */
		timezone: string;
		/** The shift intervals per day of the week */
		times: FrontShiftIntervalsInput;
		/** List of all the teammate ids who will be part of this shift. Alternatively, you can supply emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'shifts.createByTeams': {
		/** The Team ID */
		team_id: string;
		/** Name of the shift */
		name: string;
		/** Color of the shift */
		color:
			| 'black'
			| 'grey'
			| 'pink'
			| 'purple'
			| 'blue'
			| 'teal'
			| 'green'
			| 'yellow'
			| 'orange'
			| 'red';
		/** A timezone name as defined in the IANA tz database */
		timezone: string;
		/** The shift intervals per day of the week */
		times: FrontShiftIntervalsInput;
		/** List of all the teammate ids who will be part of this shift. Alternatively, you can supply emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'shifts.get': {
		/** The Shift ID */
		shift_id: string;
	};
	'shifts.list': Record<string, never>;
	'shifts.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
	};
	'shifts.listByTeams': {
		/** The team ID */
		team_id: string;
	};
	'shifts.update': {
		/** The Shift ID */
		shift_id: string;
		/** Name of the shift */
		name?: string;
		/** Color of the shift */
		color?:
			| 'black'
			| 'grey'
			| 'pink'
			| 'purple'
			| 'blue'
			| 'teal'
			| 'green'
			| 'yellow'
			| 'orange'
			| 'red';
		/** A timezone name as defined in the IANA tz database */
		timezone?: string;
		/** The shift intervals per day of the week */
		times?: FrontShiftIntervalsInput;
		/** List of all the teammate ids who will be part of this shift. Alternatively, you can supply emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_ids?: Array<FrontResourceIDInput>;
	};
	'signatures.create': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Name of the signature */
		name: string;
		/** Sender info of the signature that will appear in the From line of emails sent. */
		sender_info?: string;
		/** Body of the signature */
		body: string;
		/** If true, the signature will be set as the default signature for the teammate. */
		is_default?: boolean;
		/** The specific channels this signature is available in. If omitted or null, the signature will be available in all channels the teammate has access to. Alternatively, you can specify channels using a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_ids?: Array<string>;
	};
	'signatures.createByTeams': {
		/** The team ID */
		team_id: string;
		/** Name of the signature */
		name: string;
		/** Sender info of the signature that will appear in the From line of emails sent. */
		sender_info?: string;
		/** Body of the signature */
		body: string;
		/** Whether or not the signature is visible in all individual channels for teammates in the given team. */
		is_visible_for_all_teammate_channels?: boolean;
		/** If true, the signature will be set as the default signature for the team. */
		is_default?: boolean;
		/** The specific channels this signature is available in. If omitted or null, the signature will be available in all channels the team has access to. Alternatively, you can specify channels using a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_ids?: Array<string>;
	};
	'signatures.delete': {
		/** The signature ID */
		signature_id: string;
	};
	'signatures.get': {
		/** The signature ID */
		signature_id: string;
	};
	'signatures.list': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
	};
	'signatures.listByTeams': {
		/** The team ID */
		team_id: string;
	};
	'signatures.update': {
		/** The signature ID */
		signature_id: string;
		/** Name of the signature */
		name?: string;
		/** Sender info of the signature that will appear in the From line of emails sent. */
		sender_info?: string;
		/** Body of the signature */
		body?: string;
		/** Whether or not the signature is visible in all individual channels for teammates in the given team. Can only be set for shared signatures. */
		is_visible_for_all_teammate_channels?: boolean;
		/** If true, the signature will be set as the default signature for the team or teammate. */
		is_default?: boolean;
		/** The specific shared channels this signature if available in. If null, then it will be available in all channels. If unspecified, will retain previous value. Alternatively, you can specify channels using a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		channel_ids?: Array<string>;
	};
	'statuses.get': {
		/** The ticket status ID */
		status_id: string;
	};
	'statuses.list': Record<string, never>;
	'tags.addByConversations': {
		/** The conversation ID */
		conversation_id: string;
		tag_ids: Array<FrontResourceIDInput>;
	};
	'tags.create': {
		/** Name of the tag */
		name: string;
		/** Description of the tag */
		description?: string;
		/** Highlight color of the tag. */
		highlight?:
			| 'grey'
			| 'pink'
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'light-blue'
			| 'blue'
			| 'purple';
		/** Whether the tag is visible in conversation lists. */
		is_visible_in_conversation_lists?: boolean;
	};
	'tags.createByCompany': {
		/** Name of the tag */
		name: string;
		/** Description of the tag */
		description?: string;
		/** Highlight color of the tag. */
		highlight?:
			| 'grey'
			| 'pink'
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'light-blue'
			| 'blue'
			| 'purple';
		/** Whether the tag is visible in conversation lists. */
		is_visible_in_conversation_lists?: boolean;
	};
	'tags.createByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Name of the tag */
		name: string;
		/** Description of the tag */
		description?: string;
		/** Highlight color of the tag. */
		highlight?:
			| 'grey'
			| 'pink'
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'light-blue'
			| 'blue'
			| 'purple';
		/** Whether the tag is visible in conversation lists. */
		is_visible_in_conversation_lists?: boolean;
	};
	'tags.createByTeams': {
		/** The team ID */
		team_id: string;
		/** Name of the tag */
		name: string;
		/** Description of the tag */
		description?: string;
		/** Highlight color of the tag. */
		highlight?:
			| 'grey'
			| 'pink'
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'light-blue'
			| 'blue'
			| 'purple';
		/** Whether the tag is visible in conversation lists. */
		is_visible_in_conversation_lists?: boolean;
	};
	'tags.delete': {
		/** The ID of the tag to delete */
		tag_id: string;
	};
	'tags.get': {
		/** The tag ID */
		tag_id: string;
	};
	'tags.list': {
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the tags. Only supports `id`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'tags.listByCompany': {
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the tags. Only supports `id`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'tags.listByTeammates': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the tags. Only supports `id`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'tags.listByTeams': {
		/** The team ID */
		team_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** Field used to sort the tags. Only supports `id`. */
		sort_by?: string;
		/** Order by which results should be sorted */
		sort_order?: 'asc' | 'desc';
	};
	'tags.removeManyByConversations': {
		/** The conversation ID */
		conversation_id: string;
		tag_ids: Array<FrontResourceIDInput>;
	};
	'tags.update': {
		/** The tag ID */
		tag_id: string;
		/** Name of the tag */
		name?: string;
		/** Description of the tag */
		description?: string;
		/** Highlight color of the tag. */
		highlight?:
			| 'grey'
			| 'pink'
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'light-blue'
			| 'blue'
			| 'purple';
		/** ID of the parent of this tag. Set to `null` to remove the parent tag. */
		parent_tag_id?: string;
		/** Whether the tag is visible in conversation lists. */
		is_visible_in_conversation_lists?: boolean;
	};
	'teammateGroups.create': {
		/** Name of the teammate group */
		name: string;
		/** Description of the teammate group */
		description?: string;
		/** Permissions for the teammate group */
		permissions?: {
			/** Permissions for accessing contact lists. This only applies if shared contacts permissions are enabled. */
			contacts?: {
				/** One of 'all', 'contact_groups', 'contact_lists', or 'none'. */
				access: string;
				/** List of contact group ids. Can only be specified if access is set to 'contact_groups'. ⚠️ Deprecated. Use access 'contact_lists' and 'contact_list_ids' instead. */
				contact_group_ids?: Array<string>;
				/** List of contact list ids. Can only be specified if access is set to 'contact_lists'. */
				contact_list_ids?: Array<string>;
			};
		};
	};
	'teammateGroups.delete': {
		/** The teammate group ID. */
		teammate_group_id: string;
	};
	'teammateGroups.get': {
		/** The teammate group ID. */
		teammate_group_id: string;
	};
	'teammateGroups.list': Record<string, never>;
	'teammateGroups.update': {
		/** The teammate group ID. */
		teammate_group_id: string;
		/** Name of the teammate group */
		name?: string;
		/** Description of the teammate group */
		description?: string;
		/** Permissions for the teammate group */
		permissions?: {
			/** Permissions for accessing contact lists. This only applies if shared contacts permissions are enabled. */
			contacts?: {
				/** One of 'all', 'contact_groups', 'contact_lists', or 'none'. */
				access: string;
				/** List of contact group ids. Can only be specified if access is set to 'contact_groups'. ⚠️ Deprecated. Use access 'contact_lists' and 'contact_list_ids' instead. */
				contact_group_ids?: Array<string>;
				/** List of contact list ids. Can only be specified if access is set to 'contact_lists'. */
				contact_list_ids?: Array<string>;
			};
		};
	};
	'teammates.addByInboxes': {
		/** The Inbox ID */
		inbox_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.addByShifts': {
		/** The Shift ID */
		shift_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.addByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.addByTeams': {
		/** The Team ID */
		team_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.addByViews': {
		/** The view ID */
		view_id: string;
		teammate_ids: Array<string>;
	};
	'teammates.deleteManyByInboxes': {
		/** The Inbox ID */
		inbox_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.get': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
	};
	'teammates.list': Record<string, never>;
	'teammates.listByInboxes': {
		/** The Inbox ID */
		inbox_id: string;
	};
	'teammates.listByShifts': {
		/** The Shift ID */
		shift_id: string;
	};
	'teammates.listByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
	};
	'teammates.listCustomFields': Record<string, never>;
	'teammates.removeManyByShifts': {
		/** The Shift ID */
		shift_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.removeManyByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.removeManyByTeams': {
		/** The Team ID */
		team_id: string;
		teammate_ids: Array<FrontResourceIDInput>;
	};
	'teammates.update': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** New username. It must be unique and can only contains lowercase letters, numbers and underscores. */
		username?: string;
		/** New first name */
		first_name?: string;
		/** New last name */
		last_name?: string;
		/** New availability status */
		is_available?: boolean;
		/** Custom fields for this teammate. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send… */
		custom_fields?: FrontCustomFieldParameterInput;
	};
	'teams.addByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
		team_ids: Array<FrontResourceIDInput>;
	};
	'teams.get': {
		/** The Team ID */
		team_id: string;
	};
	'teams.list': Record<string, never>;
	'teams.listByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
	};
	'teams.removeManyByTeammateGroups': {
		/** The teammate group ID. */
		teammate_group_id: string;
		team_ids: Array<FrontResourceIDInput>;
	};
	'timeOffs.create': {
		/** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
		teammate_id: string;
		/** Name of the time off */
		name: string;
		/** Timestamp when the time off starts (in seconds) */
		start_at: number;
		/** Timestamp when the time off ends (in seconds), or null if open-ended */
		end_at?: number | null;
		auto_responder?: {
			/** The auto-reply message body */
			body?: string;
			/** Whether the auto-responder is enabled */
			is_enabled?: boolean;
			/** Whether the auto-responder only replies to known contacts */
			is_contacts_only?: boolean;
			/** List of channel IDs the auto-responder applies to */
			channel_ids?: Array<FrontResourceIDInput>;
		};
	};
	'timeOffs.delete': {
		/** The time off ID */
		time_off_id: string;
	};
	'timeOffs.get': {
		/** The time off ID */
		time_off_id: string;
	};
	'timeOffs.list': {
		/** The teammate ID */
		teammate_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `active_from` and `active_until`, whose value should be a timestamp in seconds with up to 3 decimal places. */
		q?: string;
	};
	'timeOffs.listByTeams': {
		/** The team ID */
		team_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
		/** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `active_from` and `active_until`, whose value should be a timestamp in seconds with up to 3 decimal places. */
		q?: string;
	};
	'timeOffs.update': {
		/** The time off ID */
		time_off_id: string;
		/** Name of the time off */
		name?: string;
		/** Timestamp when the time off starts (in seconds) */
		start_at?: number;
		/** Timestamp when the time off ends (in seconds), or null to clear it */
		end_at?: number | null;
		auto_responder?: {
			/** The auto-reply message body */
			body?: string;
			/** Whether the auto-responder is enabled */
			is_enabled?: boolean;
			/** Whether the auto-responder only replies to known contacts */
			is_contacts_only?: boolean;
			/** List of channel IDs the auto-responder applies to */
			channel_ids?: Array<FrontResourceIDInput>;
		};
	};
	'token.get': Record<string, never>;
	'views.createByTeams': {
		/** The team ID */
		team_id: string;
		/** Name of the view */
		name: string;
		/** List of inbox IDs to filter by */
		inbox_ids: Array<FrontResourceIDInput>;
		/** List of tag IDs to filter by */
		tag_ids?: Array<FrontResourceIDInput>;
		/** List of tag IDs to exclude */
		not_tag_ids?: Array<FrontResourceIDInput>;
		/** Whether to filter for conversations without tags */
		no_tags?: boolean;
		/** List of assignee IDs to filter by */
		assignee_ids?: Array<FrontResourceIDInput>;
		/** List of assignee IDs to exclude */
		not_assignee_ids?: Array<FrontResourceIDInput>;
		/** Color highlight for the view */
		highlight?: string;
	};
	'views.get': {
		/** The view ID */
		view_id: string;
	};
	'views.list': {
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'views.listByTeams': {
		/** The team ID */
		team_id: string;
		/** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
		limit?: number;
		/** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
		page_token?: string;
	};
	'views.update': {
		/** The view ID */
		view_id: string;
		/** Name of the view */
		name?: string;
		/** List of inbox IDs to filter by */
		inbox_ids?: Array<FrontResourceIDInput>;
		/** List of tag IDs to filter by */
		tag_ids?: Array<FrontResourceIDInput>;
		/** List of tag IDs to exclude */
		not_tag_ids?: Array<FrontResourceIDInput>;
		/** Whether to filter for conversations without tags */
		no_tags?: boolean;
		/** List of assignee IDs to filter by */
		assignee_ids?: Array<FrontResourceIDInput>;
		/** List of assignee IDs to exclude */
		not_assignee_ids?: Array<FrontResourceIDInput>;
		/** Color highlight for the view */
		highlight?: string;
	};
};

export type FrontOperationOutputs = {
	'accounts.create': FrontAccountResponse;
	'accounts.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': FrontAccountResponse;
	'accounts.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontAccountResponse> | null;
	};
	'accounts.listCustomFields': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontCustomFieldResponse> | null;
	};
	'accounts.update': FrontAccountResponse;
	'analyticsExports.create': FrontAnalyticsExportResponse;
	'analyticsExports.get': FrontAnalyticsExportResponse;
	'analyticsReports.create': FrontAnalyticsReportResponse;
	'analyticsReports.get': FrontAnalyticsReportResponse;
	'applications.createEvents': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'articles.create': FrontKnowledgeBaseArticleResponse;
	'articles.createByLocales': FrontKnowledgeBaseArticleResponse;
	'articles.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontKnowledgeBaseArticleSlimResponse> | null;
	};
	'articles.listByKnowledgeBaseCategories': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontKnowledgeBaseArticleSlimResponse> | null;
	};
	'assignee.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.downloadByLink': FileOutput;
	'categories.create': FrontKnowledgeBaseCategoryResponse;
	'categories.createByLocales': FrontKnowledgeBaseCategoryResponse;
	'categories.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontKnowledgeBaseCategorySlimResponse> | null;
	};
	'channels.createByInboxes': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'channels.get': FrontChannelResponse;
	'channels.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontChannelResponse> | null;
	};
	'channels.listByInboxes': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontChannelResponse> | null;
	};
	'channels.listByTeammates': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontChannelResponse> | null;
	};
	'channels.listByTeams': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontChannelResponse> | null;
	};
	'channels.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'channels.validate': {
		status?: string | null;
	};
	'children.create': FrontTagResponse;
	'children.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTagResponse> | null;
	};
	'comments.add': FrontCommentResponse;
	'comments.get': FrontCommentResponse;
	'comments.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontCommentResponse> | null;
	};
	'comments.update': FrontCommentResponse;
	'contactLists.create': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contactLists.createByTeammates': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contactLists.createByTeams': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contactLists.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contactLists.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactListResponses> | null;
	};
	'contactLists.listByTeammates': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactListResponses> | null;
	};
	'contactLists.listByTeams': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactListResponses> | null;
	};
	'contacts.addByAccounts': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.addByContactLists': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.create': FrontContactResponse;
	'contacts.createByTeammates': FrontContactResponse;
	'contacts.createByTeams': FrontContactResponse;
	'contacts.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': FrontContactResponse;
	'contacts.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactResponse> | null;
	};
	'contacts.listByAccounts': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactResponse> | null;
	};
	'contacts.listByContactLists': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactResponse> | null;
	};
	'contacts.listByTeammates': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactResponse> | null;
	};
	'contacts.listByTeams': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactResponse> | null;
	};
	'contacts.listCustomFields': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontCustomFieldResponse> | null;
	};
	'contacts.merge': FrontContactResponse;
	'contacts.removeManyByAccounts': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.removeManyByContactGroups': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.removeManyByContactLists': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'content.list': FrontKnowledgeBaseResponse;
	'content.listByKnowledgeBaseArticles': FrontKnowledgeBaseArticleResponse;
	'content.listByKnowledgeBaseCategories': FrontKnowledgeBaseCategoryResponse;
	'content.update': FrontKnowledgeBaseResponse;
	'content.updateByKnowledgeBaseArticles': FrontKnowledgeBaseArticleResponse;
	'content.updateByKnowledgeBaseCategories': FrontKnowledgeBaseCategoryResponse;
	'conversations.create': FrontConversationResponse;
	'conversations.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.get': FrontConversationResponse;
	'conversations.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'conversations.listByContacts': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'conversations.listByInboxes': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'conversations.listByLinks': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'conversations.listByTags': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'conversations.listByTeammates': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'conversations.listCustomFields': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontCustomFieldResponse> | null;
	};
	'conversations.listEvents': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontEventResponse> | null;
	};
	'conversations.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'download.get': FileOutput;
	'download.getByKnowledgeBaseArticles': FileOutput;
	'download.getByMessageTemplates': FileOutput;
	'download.getByMessages': FileOutput;
	'drafts.create': FrontMessageResponse;
	'drafts.createByConversations': FrontMessageResponse;
	'drafts.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'drafts.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageResponse> | null;
	};
	'drafts.update': FrontMessageResponse;
	'events.get': FrontEventResponse;
	'events.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontEventResponse> | null;
	};
	'followers.add': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'followers.deleteMany': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'followers.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeammateResponse> | null;
	};
	'handles.add': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'handles.deleteMany': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'inboxes.addByTeammateGroups': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'inboxes.create': FrontInboxResponse;
	'inboxes.createByTeams': FrontInboxResponse;
	'inboxes.get': FrontInboxResponse;
	'inboxes.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontInboxResponse> | null;
	};
	'inboxes.listByConversations': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontInboxResponse> | null;
	};
	'inboxes.listByTeammateGroups': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontInboxResponse> | null;
	};
	'inboxes.listByTeams': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontInboxResponse> | null;
	};
	'inboxes.listCustomFields': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontCustomFieldResponse> | null;
	};
	'inboxes.removeManyByTeammateGroups': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'inboxes.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBaseArticles.delete': FrontKnowledgeBaseArticleSlimResponse;
	'knowledgeBaseArticles.get': FrontKnowledgeBaseArticleSlimResponse;
	'knowledgeBaseArticles.getContent': FrontKnowledgeBaseArticleResponse;
	'knowledgeBaseArticles.updateContent': FrontKnowledgeBaseArticleResponse;
	'knowledgeBaseCategories.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBaseCategories.get': FrontKnowledgeBaseCategorySlimResponse;
	'knowledgeBaseCategories.getContent': FrontKnowledgeBaseCategoryResponse;
	'knowledgeBaseCategories.updateContent': FrontKnowledgeBaseCategoryResponse;
	'knowledgeBases.create': FrontKnowledgeBaseResponse;
	'knowledgeBases.get': FrontKnowledgeBaseSlimResponse;
	'knowledgeBases.getContent': FrontKnowledgeBaseResponse;
	'knowledgeBases.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontKnowledgeBaseSlimResponse> | null;
	};
	'knowledgeBases.updateContent': FrontKnowledgeBaseResponse;
	'linkedConversations.create': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'linkedConversations.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'links.addByConversations': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'links.create': FrontLinkResponse;
	'links.get': FrontLinkResponse;
	'links.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontLinkResponse> | null;
	};
	'links.listCustomFields': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontCustomFieldResponse> | null;
	};
	'links.removeManyByConversations': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'links.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'mentions.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeammateResponse> | null;
	};
	'messageTemplateFolders.create': FrontMessageTemplateFolderResponse;
	'messageTemplateFolders.createByMessageTemplateFolders': FrontMessageTemplateFolderResponse;
	'messageTemplateFolders.createByTeammates': FrontMessageTemplateFolderResponse;
	'messageTemplateFolders.createByTeams': FrontMessageTemplateFolderResponse;
	'messageTemplateFolders.delete': {
		status?: string | null;
		/** id of the message template to be deleted */
		message_template_folder_id?: string | null;
	};
	'messageTemplateFolders.get': FrontMessageTemplateFolderResponse;
	'messageTemplateFolders.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateFolderResponse> | null;
	};
	'messageTemplateFolders.listByMessageTemplateFolders': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateFolderResponse> | null;
	};
	'messageTemplateFolders.listByTeammates': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateFolderResponse> | null;
	};
	'messageTemplateFolders.listByTeams': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateFolderResponse> | null;
	};
	'messageTemplateFolders.update': FrontMessageTemplateFolderResponse;
	'messageTemplates.create': FrontMessageTemplateResponse;
	'messageTemplates.createByMessageTemplateFolders': FrontMessageTemplateResponse;
	'messageTemplates.createByTeammates': FrontMessageTemplateResponse;
	'messageTemplates.createByTeams': FrontMessageTemplateResponse;
	'messageTemplates.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'messageTemplates.get': FrontMessageTemplateResponse;
	'messageTemplates.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateResponse> | null;
	};
	'messageTemplates.listByMessageTemplateFolders': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateFolderResponse> | null;
	};
	'messageTemplates.listByTeammates': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateResponse> | null;
	};
	'messageTemplates.listByTeams': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageTemplateResponse> | null;
	};
	'messageTemplates.update': FrontMessageTemplateResponse;
	'messages.createSeen': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'messages.get': FrontMessageResponse;
	'messages.import': {
		/** The status of the incoming message. Should return 'accepted' if successful. */
		status?: string | null;
		/** Message unique identifier. Use the message UID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1) to check whether the [message is created successfully](https://dev.frontapp.com/reference/messages#creating-a-new-message). */
		message_uid?: string | null;
	};
	'messages.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontMessageResponse> | null;
	};
	'messages.listSeen': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontSeenReceiptResponse> | null;
	};
	'messages.receive': {
		/** The status of the incoming message. Should return 'accepted' if successful. */
		status?: string | null;
		/** Message unique identifier. Use the message UID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1) to check whether the [message is created successfully](https://dev.frontapp.com/reference/messages#creating-a-new-message). */
		message_uid?: string | null;
	};
	'messages.reply': {
		/** The status of the incoming message. Should return 'accepted' if successful. */
		status?: string | null;
		/** Message unique identifier. Use the message UID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1) to check whether the [message is created successfully](https://dev.frontapp.com/reference/messages#creating-a-new-message). */
		message_uid?: string | null;
	};
	'messages.send': {
		/** The status of the incoming message. Should return 'accepted' if successful. */
		status?: string | null;
		/** Message unique identifier. Use the message UID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1) to check whether the [message is created successfully](https://dev.frontapp.com/reference/messages#creating-a-new-message). */
		message_uid?: string | null;
	};
	'notes.add': FrontContactNoteResponses;
	'notes.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontContactNoteResponses> | null;
	};
	'privateInboxes.create': FrontInboxResponse;
	'privateInboxes.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontInboxResponse> | null;
	};
	'reminders.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'replies.add': FrontCommentResponse;
	'rules.get': FrontRuleResponse;
	'rules.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontRuleResponse> | null;
	};
	'rules.listByCompany': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontRuleResponse> | null;
	};
	'rules.listByTeammates': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontRuleResponse> | null;
	};
	'rules.listByTeams': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontRuleResponse> | null;
	};
	'search.search': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		/** Total number of matching conversations */
		_total?: number | null;
		_results?: Array<FrontConversationResponse> | null;
	};
	'shifts.create': FrontShiftResponse;
	'shifts.createByTeams': FrontShiftResponse;
	'shifts.get': FrontShiftResponse;
	'shifts.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontShiftResponse> | null;
	};
	'shifts.listByTeammates': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontShiftResponse> | null;
	};
	'shifts.listByTeams': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontShiftResponse> | null;
	};
	'shifts.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'signatures.create': FrontSignatureResponse;
	'signatures.createByTeams': FrontSignatureResponse;
	'signatures.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'signatures.get': FrontSignatureResponse;
	'signatures.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontSignatureResponse> | null;
	};
	'signatures.listByTeams': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontSignatureResponse> | null;
	};
	'signatures.update': FrontSignatureResponse;
	'statuses.get': FrontStatusResponse;
	'statuses.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontStatusResponse> | null;
	};
	'tags.addByConversations': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'tags.create': FrontTagResponse;
	'tags.createByCompany': FrontTagResponse;
	'tags.createByTeammates': FrontTagResponse;
	'tags.createByTeams': FrontTagResponse;
	'tags.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': FrontTagResponse;
	'tags.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTagResponse> | null;
	};
	'tags.listByCompany': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTagResponse> | null;
	};
	'tags.listByTeammates': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTagResponse> | null;
	};
	'tags.listByTeams': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTagResponse> | null;
	};
	'tags.removeManyByConversations': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'tags.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammateGroups.create': FrontTeammateGroupResponse;
	'teammateGroups.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammateGroups.get': FrontTeammateGroupResponse;
	'teammateGroups.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeammateGroupResponse> | null;
	};
	'teammateGroups.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.addByInboxes': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.addByShifts': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.addByTeammateGroups': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.addByTeams': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.addByViews': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.deleteManyByInboxes': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.get': FrontTeammateResponse;
	'teammates.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeammateResponse> | null;
	};
	'teammates.listByInboxes': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeammateResponse> | null;
	};
	'teammates.listByShifts': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeammateResponse> | null;
	};
	'teammates.listByTeammateGroups': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeammateResponse> | null;
	};
	'teammates.listCustomFields': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontCustomFieldResponse> | null;
	};
	'teammates.removeManyByShifts': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.removeManyByTeammateGroups': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.removeManyByTeams': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teammates.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teams.addByTeammateGroups': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': FrontTeamResponse;
	'teams.list': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeamPreviewResponse> | null;
	};
	'teams.listByTeammateGroups': {
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTeamPreviewResponse> | null;
	};
	'teams.removeManyByTeammateGroups': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'timeOffs.create': FrontTimeOffResponse;
	'timeOffs.delete': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'timeOffs.get': FrontTimeOffResponse;
	'timeOffs.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTimeOffResponse> | null;
	};
	'timeOffs.listByTeams': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontTimeOffResponse> | null;
	};
	'timeOffs.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
	'token.get': FrontIdentityResponse;
	'views.createByTeams': FrontSharedViewResponse;
	'views.get': FrontSharedViewResponse;
	'views.list': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontSharedViewResponse> | null;
	};
	'views.listByTeams': {
		_pagination?: {
			/** Link to next [page of results](https://dev.frontapp.com/docs/pagination) */
			next?: string | null;
		} | null;
		_links?: {
			/** Link to resource */
			self?: string | null;
		} | null;
		_results?: Array<FrontSharedViewResponse> | null;
	};
	'views.update': {
		/** Front accepted the call; it answered with no body. */
		success: true;
	};
};
