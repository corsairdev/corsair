// Generated from LaGrowthMachine's OpenAPI spec (https://developers.lagrowthmachine.com/openapi.yaml,
// fetched 2026-12-11); lagrowthmachine-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type LaGrowthMachineJsonValue =
	| null
	| boolean
	| number
	| string
	| LaGrowthMachineJsonValue[]
	| { [key: string]: LaGrowthMachineJsonValue | undefined };

export const LAGROWTHMACHINE_OPERATION_IDS = [
	'audiences.create',
	'audiences.get',
	'audiences.importFromLinkedIn',
	'audiences.list',
	'audiences.listLeads',
	'campaigns.duplicate',
	'campaigns.duplicateShared',
	'campaigns.get',
	'campaigns.getShared',
	'campaigns.getStats',
	'campaigns.launch',
	'campaigns.leadMessages.delete',
	'campaigns.leadMessages.get',
	'campaigns.leadMessages.list',
	'campaigns.leadMessages.upsert',
	'campaigns.leadMessages.upsertMany',
	'campaigns.list',
	'campaigns.listLeadStats',
	'campaigns.listMessages',
	'campaigns.listPublic',
	'campaigns.listSteps',
	'campaigns.messages.update',
	'campaigns.share',
	'campaigns.steps.addMessage',
	'campaigns.stopSharing',
	'campaigns.updateSettings',
	'campaigns.updateStatus',
	'conversations.listMessages',
	'conversations.search',
	'credits.get',
	'crm.search',
	'identities.list',
	'identities.preferences.delete',
	'identities.preferences.list',
	'identities.preferences.save',
	'inbox.archive',
	'inbox.sendEmail',
	'inbox.sendLinkedIn',
	'inbox.snooze',
	'inbox.unarchive',
	'inbox.unsnooze',
	'inbox.updateNote',
	'inboxWebhooks.create',
	'inboxWebhooks.delete',
	'inboxWebhooks.list',
	'leads.enrich',
	'leads.getEnrichment',
	'leads.importVisitor',
	'leads.listConversations',
	'leads.listLogs',
	'leads.removeFromAudiences',
	'leads.search',
	'leads.updateStatus',
	'leads.upsert',
	'manualTasks.completeCall',
	'manualTasks.completeMessage',
	'manualTasks.list',
	'members.list',
	'posts.enrich',
	'profile.get',
	'workspaces.list',
] as const;

export type LaGrowthMachineOperationId =
	(typeof LAGROWTHMACHINE_OPERATION_IDS)[number];

export type LaGrowthMachineOperationInputs = {
	'audiences.create': {
		/** Audience name. Must be unique in the workspace. */
		name: string;
	};
	'audiences.get': {
		/** The audience ID (24-char hex ObjectId). */
		audienceId: string;
	};
	'audiences.importFromLinkedIn': {
		/** Name (or ID) of the audience to populate. Created if it does not exist. */
		audience: string;
		/** HTTPS LinkedIn URL. Global "All results" search URLs are rejected; use a "People" search. */
		linkedinUrl: string;
		/** ID of the identity whose LinkedIn account runs the import (see `GET /flow/identities`). */
		identityId: string;
		/** For a post URL, which engagement to import. */
		linkedinPostCategory?: 'like' | 'comment';
		/** Skip leads already contacted in one of your campaigns. */
		excludeContactedLeads?: boolean;
		/** Keep importing new matching leads into the audience over time. */
		autoImport?: boolean;
	};
	'audiences.list': Record<string, never>;
	'audiences.listLeads': {
		/** The audience ID (24-char hex ObjectId). */
		audienceId: string;
		/** Number of leads to skip. */
		skip?: number;
		/** Max leads to return. */
		limit?: number;
	};
	'campaigns.duplicate': {
		/** ID of the campaign to duplicate (24-character hex string). */
		campaignId: string;
	};
	'campaigns.duplicateShared': {
		/** The access code received from the campaign owner. */
		code: string;
	};
	'campaigns.get': {
		/** Campaign ID (24-character hex string). */
		campaignId: string;
	};
	'campaigns.getShared': {
		/** The access code received from the campaign owner. */
		code: string;
	};
	'campaigns.getStats': {
		/** Campaign ID (24-character hex string). */
		campaignId: string;
	};
	'campaigns.launch': {
		/** Campaign ID (24-character hex string). */
		campaignId: string;
	};
	'campaigns.leadMessages.delete': {
		/** ID of the campaign (24-character hex string). */
		campaignId: string;
		/** ID of the step, the `stepId` returned by _Get Campaign Steps_. */
		stepId: string;
		/** ID of the lead (24-character hex string). The lead must be in the campaign's audience. */
		leadId: string;
	};
	'campaigns.leadMessages.get': {
		/** ID of the campaign (24-character hex string). */
		campaignId: string;
		/** ID of the step, the `stepId` returned by _Get Campaign Steps_. */
		stepId: string;
		/** ID of the lead (24-character hex string). The lead must be in the campaign's audience. */
		leadId: string;
	};
	'campaigns.leadMessages.list': {
		/** ID of the campaign (24-character hex string). */
		campaignId: string;
		/** ID of the step, the `stepId` returned by _Get Campaign Steps_. */
		stepId: string;
		/** Rows per page, from 1 to 500. */
		limit?: number;
		/** The `nextCursor` of the previous page. Omit it for the first page. */
		cursor?: string;
	};
	'campaigns.leadMessages.upsert': {
		/** ID of the campaign (24-character hex string). */
		campaignId: string;
		/** ID of the step, the `stepId` returned by _Get Campaign Steps_. */
		stepId: string;
		/** ID of the lead (24-character hex string). The lead must be in the campaign's audience. */
		leadId: string;
		/** The lead's version of the message body, in the `newHtml` format. */
		newHtml: string;
		/** Email steps only, optional: the lead's version of the subject, as a single `<p>…</p>`. Omit it to keep the shared subject. */
		subjectNewHtml?: string;
	};
	'campaigns.leadMessages.upsertMany': {
		/** ID of the campaign (24-character hex string). */
		campaignId: string;
		/** The versions to write, at most one per lead and step. */
		messages: Array<{
			/** ID of the step, the `stepId` returned by _Get Campaign Steps_. */
			stepId: string;
			/** ID of the lead (24-character hex string). The lead must be in the campaign's audience. */
			leadId: string;
			/** The lead's version of the message body, in the `newHtml` format. */
			newHtml: string;
			/** Email steps only, optional: the lead's version of the subject, as a single `<p>…</p>`. Omit it to keep the shared subject. */
			subjectNewHtml?: string;
		}>;
	};
	'campaigns.list': {
		/** Number of campaigns to return (25 max). */
		limit: number;
		/** Number of campaigns to skip (0 minimum). */
		skip?: number;
		/** Comma-separated list of statuses to keep, among `RUNNING`, `READY`, `PAUSED`, `CANCELED`. Values are not validated, an unknown status simply matches nothing. */
		status?: string;
		/** Case-insensitive search on the campaign name. */
		search?: string;
	};
	'campaigns.listLeadStats': {
		/** Campaign ID (24-character hex string). */
		campaignId: string;
		/** Lead ID. Returns the leads that come after this one (next page). */
		getLeadsAfter?: string;
		/** Lead ID. Returns leads that come before this one, starting from the first lead of the campaign (see the known issue in the description of `hasLess`). */
		getLeadsBefore?: string;
	};
	'campaigns.listMessages': {
		/** The campaign ID (24-character hex string). */
		campaignId: string;
	};
	'campaigns.listPublic': {
		/** Which set of campaigns to return. */
		type?: 'public' | 'recommended' | 'featured';
	};
	'campaigns.listSteps': {
		/** The campaign ID (24-character hex string). */
		campaignId: string;
	};
	'campaigns.messages.update': {
		/** ID of the campaign the message belongs to (24-character hex string). */
		campaignId: string;
		/** ID of the message to edit (24-character hex string), the `id` returned by `GET /campaigns/{campaignId}/messages`. */
		templateId: string;
		/** The new message body, in the `newHtml` format described above. */
		newHtml: string;
		/** Email steps only: the subject, as a single `<p>…</p>` containing text, `<var/>` or `<spin>` (no lists, images, headings or signature). Omit it for LinkedIn and Twitter steps. An empty string is accepted. Not accepted on a same-thread follow-up, except its current value or an empty string. */
		subjectNewHtml?: string;
	};
	'campaigns.share': {
		/** ID of the campaign to share (24-character hex string). */
		campaignId: string;
	};
	'campaigns.steps.addMessage': {
		/** ID of the campaign the step belongs to (24-character hex string). */
		campaignId: string;
		/** ID of the step, the `stepId` returned by `GET /campaigns/{campaignId}/steps`. */
		stepId: string;
		/** The message body, in the `newHtml` format. */
		newHtml: string;
		/** Email steps only: the subject, as a single `<p>…</p>` containing text, `<var/>` or `<spin>`. Ignored for LinkedIn and Twitter steps. */
		subjectNewHtml?: string;
	};
	'campaigns.stopSharing': {
		/** ID of the campaign (24-character hex string). */
		campaignId: string;
	};
	'campaigns.updateSettings': {
		/** Campaign ID (24-character hex string). */
		campaignId: string;
		/** New campaign name, unique in your workspace. */
		name?: string;
		/** Audience to attach (campaign `READY` only). */
		audienceId?: string;
		/** Sending identity to use, from _List identities_ (campaign `READY` only). */
		identityId?: string;
		/** Legacy *Enrich Leads* setting. Only `false` is accepted, and only while the campaign is `READY`. */
		enrich?: boolean;
		/** Reschedule actions when a lead is detected out of office. */
		autoRescheduleOutOfOffice?: boolean;
		/** Sync the campaign with HubSpot. */
		hubspot?: boolean;
		/** Sync the campaign with Pipedrive. */
		pipedrive?: boolean;
		/** Skip leads you have already contacted in another campaign. */
		skipAlreadyContacted?: boolean;
		/** A reply made only of emojis (e.g. 👍) does not stop the sequence. */
		ignoreEmojiOnlyReply?: boolean;
	};
	'campaigns.updateStatus': {
		/** Campaign ID (24-character hex string). */
		campaignId: string;
		/** Target status. */
		status: 'PAUSED' | 'RUNNING';
	};
	'conversations.listMessages': {
		/** The conversation ID (24-char hex ObjectId). */
		conversationId: string;
		/** Accepted (integer, 0 or more) but currently has no effect: the 25 most recent messages are always returned. */
		page?: number;
	};
	'conversations.search': {
		/** Full-text search on leads (name, company...). Only conversations of the matching leads are returned. */
		q?: string;
		/** Identity IDs, comma-separated. */
		identityIds?: Array<string>;
		/** Lead IDs, comma-separated. */
		leadIds?: Array<string>;
		/** Audience IDs, comma-separated. */
		audienceIds?: Array<string>;
		/** Campaign IDs, comma-separated. A campaign filters on its audience and its identity; ignored for each of these when `audienceIds` or `identityIds` is also set. */
		campaignIds?: Array<string>;
		/** Conversation status, comma-separated. */
		status?: Array<'OPEN' | 'SNOOZED' | 'ARCHIVED'>;
		/** Status of the last message, comma-separated. `RECEIVED` = the lead spoke last, `SENT` = you spoke last. */
		lastMessageStatus?: Array<
			'RECEIVED' | 'SENDING' | 'SENT' | 'SEND_FAILED' | 'INFO'
		>;
		/** Channel of the last message, comma-separated. `EMAIL` and `LINKEDIN` are the useful values. */
		lastMessageType?: Array<
			| 'LINKEDIN'
			| 'EMAIL'
			| 'INFO_TEMPLATE_SNOOZE'
			| 'LGM'
			| 'COMMENT'
			| 'MANUAL_TASK'
			| 'AUTO_QUALIFY'
		>;
		/** Last message at or after this date (Unix timestamp in milliseconds). */
		lastMessageAtFrom?: number;
		/** Last message at or before this date (Unix timestamp in milliseconds). */
		lastMessageAtTo?: number;
		/** Call task completed at or after this date (Unix timestamp in milliseconds). */
		callCompletedAtFrom?: number;
		/** Call task completed at or before this date (Unix timestamp in milliseconds). */
		callCompletedAtTo?: number;
		/** Only conversations where the lead has replied (`true`) or not (`false`). */
		leadReplied?: boolean;
		/** Filter on unsubscribed leads. */
		unsubscribed?: boolean;
		/** `true`: only the conversations starred by the member. `false` has no effect. */
		favourite?: boolean;
		/** `false`: unread conversations only; `true`: read ones only. */
		read?: boolean;
		/** Reply manager follow-up filter. `PERSEVERED` = conversations already followed up; `TO_PERSEVERE` = open or curious replies still to follow up. */
		perseverance?: 'PERSEVERED' | 'TO_PERSEVERE';
		/** `true`: only the conversations the reply manager closed (goodbye, closed door, silence), even if a human took them over afterwards. `false`: only the ones it never closed. */
		closedByReplyManager?: boolean;
		/** Page size. */
		limit?: number;
		/** Pagination cursor, the `nextToken` of the previous page. Not a conversation ID. */
		searchAfter?: string;
		/** Sort field. */
		sortField?: 'lastMessageAt' | 'callCompletedAt' | 'snoozeUntil';
		/** `-1` descending (newest first), `1` ascending. */
		sortDirection?: 1 | -1;
	};
	'credits.get': Record<string, never>;
	'crm.search': {
		email?: string;
		proEmail?: string;
		persoEmail?: string;
		firstname?: string;
		lastname?: string;
		companyName?: string;
		linkedinUrl?: string;
		linkedinLongPublicId?: string;
		hubspotId?: string;
		pipedriveId?: string;
	};
	'identities.list': Record<string, never>;
	'identities.preferences.delete': {
		/** ID of the identity (24-character hex string). */
		identityId: string;
		/** ID of the preference to delete (24-character hex string). */
		preferenceId: string;
	};
	'identities.preferences.list': {
		/** ID of the identity (24-character hex string). */
		identityId: string;
		/** Only return the preferences of this category. */
		category?: string;
	};
	'identities.preferences.save': {
		/** ID of the identity (24-character hex string). */
		identityId: string;
		/** Preference category, for example `tone`, `language` or `style`. */
		category: string;
		/** Preference key within the category. */
		key: string;
		/** Preference value. */
		value: string;
		/** Optional channel scope, for example `linkedin` or `email`. Omit it for a preference that applies to every channel. */
		channel?: string;
	};
	'inbox.archive': {
		/** ID of the conversation (from *Search conversations*). */
		conversationId?: string;
		/** ID of the lead, alternative to `conversationId`. */
		leadId?: string;
		/** Email of the lead, alternative to `conversationId`. */
		email?: string;
		/** LinkedIn profile URL of the lead (must contain `linkedin.com`), alternative to `conversationId`. */
		linkedinUrl?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this identity. */
		identityId?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this campaign's identity. */
		campaignId?: string;
		/** Same as `campaignId`, by campaign name. */
		campaignName?: string;
	};
	'inbox.sendEmail': {
		message: {
			/** HTML version of the email body. */
			html: string;
			/** Plain-text version of the email body. */
			text: string;
		};
		/** ID of the email identity that sends the message. */
		identityId: string;
		/** ID of the target lead. Required if `leadEmail` is not provided. */
		leadId?: string;
		/** Email address of an existing lead. Required if `leadId` is not provided. */
		leadEmail?: string;
		/** Reply in the most recent email thread of the conversation. */
		replyInLastThread?: boolean;
		/** ID of the message to reply to. */
		replyToMessageId?: string;
		/** Email subject. Ignored when `replyInLastThread` finds a thread (the subject becomes `Re:` + the thread subject). */
		subject?: string;
		/** Comma-separated list of CC recipients. */
		cc?: string;
		/** Comma-separated list of BCC recipients. */
		bcc?: string;
		/** Optional source identifier, used to tag the call in your API logs. */
		source?: 'api' | 'make' | 'n8n' | 'zapier';
	};
	'inbox.sendLinkedIn': {
		/** ID of the LinkedIn identity that sends the message. */
		identityId: string;
		/** ID of the member performing the action, used for attribution. Ignored when `x-lgm-workspace` targets another of your workspaces. */
		memberId: string;
		/** ID of the lead to message. Required if `linkedinUrl` is not provided. */
		leadId?: string;
		/** LinkedIn profile URL of an existing lead. Required if `leadId` is not provided. */
		linkedinUrl?: string;
		/** Text message to send. Required if `audioUrl` is not provided. */
		message?: string;
		/** Public URL of a hosted voice message (MP3). Required if `message` is not provided. When set, a voice message is sent. */
		audioUrl?: string;
		/** Public URLs of files to attach (direct download links, `http` or `https`). Each file is downloaded before sending: 10 MB max per file, 25 MB max in total, 15 seconds max per download. A link to an HTML page (sharing page, login page) is refused: provide a direct download link. If a file cannot… */
		attachments?: Array<string>;
		/** Optional source identifier, used to tag the call in your API logs. Any other value is rejected. */
		source?: 'api' | 'make' | 'n8n' | 'zapier';
	};
	'inbox.snooze': {
		/** ID of the conversation (from *Search conversations*). */
		conversationId?: string;
		/** ID of the lead, alternative to `conversationId`. */
		leadId?: string;
		/** Email of the lead, alternative to `conversationId`. */
		email?: string;
		/** LinkedIn profile URL of the lead (must contain `linkedin.com`), alternative to `conversationId`. */
		linkedinUrl?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this identity. */
		identityId?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this campaign's identity. */
		campaignId?: string;
		/** Same as `campaignId`, by campaign name. */
		campaignName?: string;
		/** ISO 8601 date, in the future, until which the conversation stays snoozed. */
		snoozeUntil: string;
	};
	'inbox.unarchive': {
		/** ID of the conversation (from *Search conversations*). */
		conversationId?: string;
		/** ID of the lead, alternative to `conversationId`. */
		leadId?: string;
		/** Email of the lead, alternative to `conversationId`. */
		email?: string;
		/** LinkedIn profile URL of the lead (must contain `linkedin.com`), alternative to `conversationId`. */
		linkedinUrl?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this identity. */
		identityId?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this campaign's identity. */
		campaignId?: string;
		/** Same as `campaignId`, by campaign name. */
		campaignName?: string;
	};
	'inbox.unsnooze': {
		/** ID of the conversation (from *Search conversations*). */
		conversationId?: string;
		/** ID of the lead, alternative to `conversationId`. */
		leadId?: string;
		/** Email of the lead, alternative to `conversationId`. */
		email?: string;
		/** LinkedIn profile URL of the lead (must contain `linkedin.com`), alternative to `conversationId`. */
		linkedinUrl?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this identity. */
		identityId?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this campaign's identity. */
		campaignId?: string;
		/** Same as `campaignId`, by campaign name. */
		campaignName?: string;
	};
	'inbox.updateNote': {
		/** ID of the conversation (from *Search conversations*). */
		conversationId?: string;
		/** ID of the lead, alternative to `conversationId`. */
		leadId?: string;
		/** Email of the lead, alternative to `conversationId`. */
		email?: string;
		/** LinkedIn profile URL of the lead (must contain `linkedin.com`), alternative to `conversationId`. */
		linkedinUrl?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this identity. */
		identityId?: string;
		/** When the lead is identified without `conversationId`, picks the conversation with this campaign's identity. */
		campaignId?: string;
		/** Same as `campaignId`, by campaign name. */
		campaignName?: string;
		/** Note content. An empty string clears the note in `replace` mode. */
		note: string;
		/** Replace the existing note or append to it. */
		mode?: 'replace' | 'append';
	};
	'inboxWebhooks.create': {
		/** URL that receives the events. Must be a valid, publicly accessible URL accepting POST. */
		url: string;
		/** Name of the webhook, returned as `key`. */
		name: string;
		/** Accepted but not stored. */
		description?: string;
		/** IDs of the campaigns to follow. Omit it to receive every campaign (`["all"]`). An empty array disables the webhook. */
		campaigns?: Array<string>;
	};
	'inboxWebhooks.delete': {
		/** Webhook `id` returned at creation or by the list. */
		webhookId: string;
	};
	'inboxWebhooks.list': Record<string, never>;
	'leads.enrich': {
		/** ID of an existing lead. */
		leadId?: string;
		/** HTTPS LinkedIn profile URL. */
		linkedinUrl?: string | null;
		/** Requires `lastname`. */
		firstname?: string;
		lastname?: string;
		companyName?: string;
		companyUrl?: string;
		enrichType?:
			| 'EMAIL_ENRICH'
			| 'LINKEDIN_ENRICH'
			| 'FULL_ENRICH'
			| 'PHONE_ENRICH';
		mode?: 'polling' | 'sync' | 'webhook';
		/** Public HTTPS URL. Required when `mode` is `webhook`. */
		webhookUrl?: string;
		source?: 'api' | 'extension';
		/** With `PHONE_ENRICH` and a `leadId`, keep the lead's current phone number. Set to `false` to search a new one and replace it with the number found. */
		keepExistingPhone?: boolean;
	};
	'leads.getEnrichment': {
		/** ID returned by `POST /flow/leads/enrich`. */
		enrichRequestId: string;
	};
	'leads.importVisitor': {
		/** The visitor identification tool. */
		provider: 'rb2b' | 'warmly' | 'vector';
		/** Name of the audience (matched first) or its ID. Created with this name if it does not exist. Pass the name with spaces as written. */
		audienceId: string;
		/** RB2B, Warmly. */
		'LinkedIn URL'?: string;
		/** RB2B, Warmly. */
		'First Name'?: string;
		/** RB2B, Warmly. */
		'Last Name'?: string;
		/** RB2B, Warmly. */
		Title?: string;
		/** RB2B, Warmly. */
		'Company Name'?: string;
		/** RB2B, Warmly. */
		'Business Email'?: string;
		/** RB2B, Warmly. */
		Website?: string;
		/** RB2B, Warmly. */
		Industry?: string;
		/** RB2B, Warmly. */
		'Employee Count'?: string | number;
		/** RB2B, Warmly. */
		'Estimate Revenue'?: string;
		/** RB2B, Warmly. */
		City?: string;
		/** RB2B, Warmly. */
		State?: string;
		/** RB2B. */
		Zipcode?: string;
		/** Warmly. */
		Country?: string;
		/** RB2B, Warmly. */
		'Seen At'?: string;
		/** RB2B, Warmly. */
		Referrer?: string;
		/** RB2B. */
		'Captured URL'?: string;
		/** RB2B. */
		Tags?: string;
		/** Warmly. */
		'Session Identification Confidence'?: string;
		/** Warmly. */
		'Pages Viewed'?: string | number;
		/** Vector. */
		contact?: {
			first_name?: string;
			last_name?: string;
			email?: string;
			title?: string;
			company?: string;
			linkedin_url?: string;
		};
		/** Vector. */
		segment?: {
			id?: string;
			name?: string;
		};
	};
	'leads.listConversations': {
		/** The lead ID (24-char hex ObjectId). */
		leadId: string;
		/** Filter conversations by identity ID (24-char hex ObjectId). */
		identityId?: string;
	};
	'leads.listLogs': {
		/** The lead ID (24-char hex ObjectId). */
		leadId: string;
		/** Filter logs by identity ID (24-char hex ObjectId). */
		identityId?: string;
		/** Number of logs to skip. */
		skip?: number;
		/** Max logs to return. */
		limit?: number;
	};
	'leads.removeFromAudiences': {
		/** `all`, an audience name or ID, or an array of them. */
		audience: string | Array<string>;
		crm_id?: string;
		firstname?: string;
		lastname?: string;
		persoEmail?: string;
		proEmail?: string;
		linkedinUrl?: string;
		twitter?: string;
		companyName?: string;
		companyUrl?: string;
	};
	'leads.search': {
		/** Lead id (24 chars). */
		leadId?: string;
		/** Contact id in the connected CRM. */
		crmId?: string;
		/** Lead firstname (with `lastname` and `companyName` or `companyUrl`). */
		firstname?: string;
		/** Lead lastname. */
		lastname?: string;
		/** Lead company name. */
		companyName?: string;
		/** Lead company URL. */
		companyUrl?: string;
		/** Lead LinkedIn profile URL (with or without trailing slash). */
		linkedinUrl?: string;
		/** Lead LinkedIn numeric id. */
		linkedinId?: string;
		/** Lead LinkedIn public id (slug). */
		linkedinPublicId?: string;
		/** Lead LinkedIn long public id. */
		linkedinLongPublicId?: string;
		/** Lead email (pro or perso). */
		email?: string;
	};
	'leads.updateStatus': {
		/** Campaign name or ID, array of them, or `all`. */
		campaign: string | Array<string>;
		status:
			| 'RESUME'
			| 'PAUSED'
			| 'STOPPED'
			| 'CONVERTED'
			| 'SUBSCRIBED'
			| 'COMPLETED_NO_REPLY'
			| 'REPLIED'
			| 'CANNOT_CONTACT'
			| 'NOT_ACTIVATED'
			| 'SKIPPED'
			| 'ACTIVATED'
			| 'ENRICHED'
			| 'CONTACTED'
			| 'COMPLETED_WITHOUT_REPLY'
			| 'TO_QUALIFY'
			| 'UNSUBSCRIBED'
			| 'OUT_OF_OFFICE'
			| 'WRONG_TIMING'
			| 'INTERESTED'
			| 'NOT_INTERESTED'
			| 'CALL_BOOKED'
			| 'NEGOTIATING'
			| 'READY_TO_BUY'
			| 'WRONG_TARGET'
			| 'ALREADY_EQUIPPED';
		leadId?: string;
		crm_id?: string;
		firstname?: string;
		lastname?: string;
		persoEmail?: string;
		proEmail?: string;
		linkedinUrl?: string;
		twitter?: string;
		companyName?: string;
		companyUrl?: string;
		/** Member on whose behalf a `SUBSCRIBED` change is made. */
		memberEmail?: string;
		from?: 'lead' | 'member';
	};
	'leads.upsert': {
		/** Name (or ID) of the target audience, created if it does not exist. */
		audience?: string;
		/** ID of an existing lead to update. */
		leadId?: string;
		firstname?: string;
		lastname?: string;
		gender?: 'man' | 'woman';
		bio?: string;
		/** Free-text note shown on the lead profile. Replaces the existing note. */
		note?: string;
		companyName?: string;
		companyUrl?: string;
		jobTitle?: string;
		/** URL of the profile picture. */
		profilePicture?: string;
		linkedinUrl?: string;
		twitter?: string;
		proEmail?: string;
		persoEmail?: string;
		industry?: string;
		phone?: string;
		/** Contact ID in the connected CRM. */
		crm_id?: string;
		location?: string;
		relationsCount?: number;
		excludeContactedLeads?: boolean;
		/** Enrichment data keyed by field name. */
		enrichData?: Record<
			string,
			{
				status: string;
				found?: (string | number) | null;
				provider?: string;
				date?: number;
				errorDataMessage?: string;
				errorStatus?: string;
			}
		>;
		enrichStatus?: string;
		/** Lead custom attribute 1. */
		customAttribute1?: string;
		/** Lead custom attribute 2. */
		customAttribute2?: string;
		/** Lead custom attribute 3. */
		customAttribute3?: string;
		/** Lead custom attribute 4. */
		customAttribute4?: string;
		/** Lead custom attribute 5. */
		customAttribute5?: string;
		/** Lead custom attribute 6. */
		customAttribute6?: string;
		/** Lead custom attribute 7. */
		customAttribute7?: string;
		/** Lead custom attribute 8. */
		customAttribute8?: string;
		/** Lead custom attribute 9. */
		customAttribute9?: string;
		/** Lead custom attribute 10. */
		customAttribute10?: string;
		/** Lead custom attribute 11. */
		customAttribute11?: string;
		/** Lead custom attribute 12. */
		customAttribute12?: string;
		/** Lead custom attribute 13. */
		customAttribute13?: string;
		/** Lead custom attribute 14. */
		customAttribute14?: string;
		/** Lead custom attribute 15. */
		customAttribute15?: string;
		/** Lead custom attribute 16. */
		customAttribute16?: string;
		/** Lead custom attribute 17. */
		customAttribute17?: string;
		/** Lead custom attribute 18. */
		customAttribute18?: string;
		/** Lead custom attribute 19. */
		customAttribute19?: string;
		/** Lead custom attribute 20. */
		customAttribute20?: string;
	};
	'manualTasks.completeCall': {
		/** ID of the call manual task. */
		manualTaskId: string;
		/** `DECISIVE` if you reached the lead, `UNREACHABLE` otherwise. */
		callStatus: 'DECISIVE' | 'UNREACHABLE';
		/** Status to give the lead in the campaign. */
		tag?:
			| 'NOT_ACTIVATED'
			| 'SKIPPED'
			| 'ACTIVATED'
			| 'ENRICHED'
			| 'CONTACTED'
			| 'COMPLETED_WITHOUT_REPLY'
			| 'TO_QUALIFY'
			| 'UNSUBSCRIBED'
			| 'OUT_OF_OFFICE'
			| 'WRONG_TIMING'
			| 'INTERESTED'
			| 'NOT_INTERESTED'
			| 'CALL_BOOKED'
			| 'NEGOTIATING'
			| 'READY_TO_BUY'
			| 'CONVERTED'
			| 'WRONG_TARGET'
			| 'ALREADY_EQUIPPED';
	};
	'manualTasks.completeMessage': {
		/** ID of the custom message manual task. */
		manualTaskId: string;
		/** Message to send. Plain text for LinkedIn, HTML for email. */
		message: string;
		/** Email subject (email steps only). */
		subject?: string;
		/** Comma-separated CC recipients (email steps only). */
		cc?: string;
		/** Comma-separated BCC recipients (email steps only). */
		bcc?: string;
		/** Files attached to the email (email steps only). */
		attachments?: Array<{
			/** File name. */
			name: string;
			/** Size in bytes. */
			size: number;
			/** Upload status of the file. */
			status: string;
			/** Public URL of the file. */
			url: string;
		}>;
	};
	'manualTasks.list': {
		/** Only this type of task. */
		type?: 'CALL' | 'CUSTOM_MESSAGE';
		/** Only the tasks of this lead. */
		leadId?: string;
		/** Only the tasks of this campaign. A campaign that is not running returns no task. */
		campaignId?: string;
		/** Number of tasks to skip. */
		skip?: number;
		/** Page size. */
		limit?: number;
	};
	'members.list': Record<string, never>;
	'posts.enrich': {
		/** HTTPS URL of the LinkedIn post (must contain `linkedin.com`). Query parameters such as `utm_source` are tolerated. */
		postUrl: string;
	};
	'profile.get': Record<string, never>;
	'workspaces.list': Record<string, never>;
};

export type LaGrowthMachineOperationOutputs = {
	'audiences.create': {
		statusCode?: number | null;
		audience?: {
			id?: string | null;
			name?: string | null;
		} | null;
	};
	'audiences.get': {
		statusCode?: number | null;
		data?: {
			/** Audience ID. */
			id?: string | null;
			name?: string | null;
			description?: string | null;
			/** Number of leads in the audience. */
			size?: number | null;
			/** Audience type (`CLASSIC`, `LINKEDIN`, `SALES_NAV`, `LIST_SALES_NAV`, `LIKE_POST`, `COMMENT_POST`, `FOLLOW_MY_COMPANY`, `ATTEND_AN_EVENT`, `CSV`, `HUBSPOT`, `PIPEDRIVE`…). */
			type?: string | null;
			/** ISO 8601 creation date, empty string when unknown. */
			createdAt?: string | null;
			/** ISO 8601 last modification date, empty string when never modified. */
			modifiedAt?: string | null;
			/** Progress of the last import, or an empty string when the audience was never imported. */
			importStatus?:
				| (
						| {
								leadsScreened?: number | null;
								totalLeadToScreen?: number | null;
								leadsScreenedPercent?: number | null;
								excludedLeadsCount?: number | null;
								lastAutoImportLeadCount?: number | null;
						  }
						| string
				  )
				| null;
		} | null;
	};
	'audiences.importFromLinkedIn': {
		statusCode?: number | null;
	};
	'audiences.list': {
		statusCode?: number | null;
		audiences?: Array<{
			/** Audience ID (24-char hex ObjectId). */
			id?: string | null;
			name?: string | null;
			description?: string | null;
			/** Workspace ID. */
			userId?: string | null;
			/** How the audience was built. */
			type?: string | null;
			/** Number of leads in the audience. */
			size?: number | null;
			/** LinkedIn URL the audience was imported from, if any. */
			sourceUrl?: string | null;
			/** Creation date, Unix timestamp in milliseconds. */
			createdAt?: number | null;
			/** Last modification date, Unix timestamp in milliseconds. */
			modifiedAt?: number | null;
			/** `true` while a LinkedIn import is running. */
			importationPending?: boolean | null;
			/** Progress of the last import, `null` for an audience created empty. */
			importStatus?: {
				leadsScreened?: number | null;
				totalLeadToScreen?: number | null;
				leadsScreenedPercent?: number | null;
				excludedLeadsCount?: number | null;
				lastAutoImportLeadCount?: number | null;
			} | null;
			excludeContactedLeads?: boolean | null;
			/** `true` when new matching leads are imported automatically. */
			hasAutoImport?: boolean | null;
			signals?: Array<Record<string, LaGrowthMachineJsonValue>> | null;
		}> | null;
	};
	'audiences.listLeads': {
		statusCode?: number | null;
		data?: Array<{
			/** Lead ID. */
			id?: string | null;
			firstname?: string | null;
			lastname?: string | null;
			companyName?: string | null;
			/** Company website. */
			companyUrl?: string | null;
			jobTitle?: string | null;
			location?: string | null;
			industry?: string | null;
			/** LinkedIn headline / short bio. */
			shortBio?: string | null;
			/** Empty string when unknown. */
			gender?: string | null;
			linkedinUrl?: string | null;
			twitter?: string | null;
			/** Number of LinkedIn relations, `null` when unknown. */
			relationsCount?: number | null;
			proEmail?: string | null;
			persoEmail?: string | null;
			phone?: string | null;
			/** Deliverability of `proEmail`, `null` when `proEmail` was not enriched. */
			emailStatus?: string | null;
			/** Enrichment provider that found `proEmail`, `null` when not enriched. */
			emailFoundBy?: string | null;
			enrichStatus?: string | null;
			/** Signal(s) the lead was imported from, comma-separated; empty for a regular import. */
			signal?: string | null;
			/** Contact ID in the connected CRM (HubSpot or Pipedrive), empty when not synced. */
			crm_id?: string | null;
			/** Names of every audience the lead belongs to. */
			audiences?: Array<string> | null;
			/** Lead status in campaign (`STARTED`, `READY`, `PAUSED`, `STOPPED`, `COMPLETED`, `CONVERTED`, `UNSUBSCRIBED`, `SUBSCRIBED`, `NOT_PAUSED`), or `unknown` when the lead is in no campaign. */
			status?: string | null;
		}> | null;
		/** Total number of leads in the audience. */
		total?: number | null;
	};
	'campaigns.duplicate': {
		statusCode?: number | null;
		data?: {
			/** ID of the new campaign. */
			id?: string | null;
			/** Name of the new campaign. */
			name?: string | null;
			/** Always `READY` for a fresh copy. */
			status?: string | null;
		} | null;
	};
	'campaigns.duplicateShared': {
		statusCode?: number | null;
		data?: {
			/** ID of the new campaign in your workspace. */
			id?: string | null;
			name?: string | null;
			/** Always `READY` for a fresh copy. */
			status?: string | null;
		} | null;
	};
	'campaigns.get': {
		statusCode?: number | null;
		campaign?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			language?: string | null;
			/** Creation date (Unix timestamp in milliseconds). */
			createdAt?: number | null;
			/** Last modification date (Unix timestamp in milliseconds). */
			modifiedAt?: number | null;
			/** First launch date (Unix timestamp in milliseconds), `null` if never launched. */
			launchedAt?: number | null;
			/** Workspace ID. */
			userId?: string | null;
			status?: string | null;
			/** Absent when no audience is attached. */
			audienceName?: string | null;
			/** Absent when no audience is attached. */
			audienceSize?: number | null;
			/** Channels used by the sequence (`LINKEDIN`, `GOOGLE` for email, `TWITTER`, `LGM`, `CALL`…). */
			channels?: Array<string> | null;
			/** Sending identity ID. */
			identityId?: string | null;
			identityFirstname?: string | null;
			identityLastname?: string | null;
			/** ID of the member who launched the campaign. */
			launchedByMemberId?: string | null;
			converted?: number | null;
			activated?: number | null;
			/** HubSpot sync enabled. */
			hubspot?: boolean | null;
			/** Pipedrive sync enabled. */
			pipedrive?: boolean | null;
			/** Legacy *Enrich Leads* setting. It can no longer be turned on; the enrichment of the campaign is `preEnrichActivated` / `preEnrich`. */
			enrich?: boolean | null;
			/** Auto-enrichment is on, i.e. at least one channel of `preEnrich` is `true`. */
			preEnrichActivated?: boolean | null;
			/** Channels of the auto-enrichment run on the leads of the campaign. All `false` when auto-enrichment is off. Auto-enrichment is set in the app. */
			preEnrich?: {
				/** LinkedIn profile data (name, job title, company…). */
				linkedinEnrich?: boolean | null;
				/** Verified professional email. */
				emailEnrich?: boolean | null;
				/** Phone number. */
				phoneEnrich?: boolean | null;
			} | null;
			/** Actions are rescheduled when a lead is detected out of office. */
			autoRescheduleOutOfOffice?: boolean | null;
			/** A reply made only of emojis does not stop the sequence. */
			ignoreEmojiOnlyReply?: boolean | null;
			/** Campaign category, `null` when not set. */
			objective?: string | null;
		} | null;
	};
	'campaigns.getShared': {
		statusCode?: number | null;
		data?: {
			name?: string | null;
			description?: string | null;
			language?: string | null;
			/** Total number of actions in the sequence (start node excluded). */
			stepCount?: number | null;
			/** Count of each action type in the sequence. */
			actions?: Array<{
				/** Action type, for example `LINKEDIN_ADD_CONTACT_WITH_NOTE` or `GOOGLE_SEND_EMAIL`. */
				type?: string | null;
				/** Channel of the action (`LINKEDIN`, `GOOGLE` for email, `TWITTER`, `CALL`…), `null` when it has none. */
				channel?: string | null;
				count?: number | null;
			}> | null;
			/** Text messages of the sequence. */
			messages?: Array<{
				type?: string | null;
				channel?: string | null;
				/** Rendered subject (email only, empty otherwise). */
				subjectHtml?: string | null;
				/** Rendered body. */
				contentHtml?: string | null;
				/** Subject in the editable `newHtml` format. */
				subjectNewHtml?: string | null;
				/** Body in the editable `newHtml` format. */
				newHtml?: string | null;
			}> | null;
			/** Number of call scripts in the sequence (their content is not returned). */
			callScriptCount?: number | null;
			/** Number of LinkedIn voice messages in the sequence (their content is not returned). */
			voiceMessageCount?: number | null;
		} | null;
	};
	'campaigns.getStats': {
		statusCode?: number | null;
		engagementStats?: {
			campaignId?: string | null;
			/** Campaign category, `null` when not set. */
			objective?: string | null;
			/** Number of leads that entered the campaign. */
			audienceSize?: number | null;
			/** Leads excluded by the CRM exclusion rules. */
			notActivated?: number | null;
			converted?: number | null;
			completed?: number | null;
			started?: number | null;
			/** Leads skipped (already contacted…). */
			skipped?: number | null;
			skippedPercent?: number | null;
			replies?: {
				contacted?: number | null;
				replied?: number | null;
				linkedinContacted?: number | null;
				emailContacted?: number | null;
				linkedinReplied?: number | null;
				emailReplied?: number | null;
				contactedPercent?: number | null;
				totalReplyPercent?: number | null;
				contactedReplyPercent?: number | null;
				linkedinContactedReplyPercent?: number | null;
				emailContactedReplyPercent?: number | null;
			} | null;
			relations?: {
				activated?: boolean | null;
				requestSent?: number | null;
				relations?: number | null;
				newRelations?: number | null;
				alreadyConnected?: number | null;
				requestSentPercent?: number | null;
				relationsPercent?: number | null;
				totalRelationsPercent?: number | null;
				newRelationsPercent?: number | null;
				alreadyConnectedPercent?: number | null;
			} | null;
			channel?: {
				email?: {
					activated?: boolean | null;
					sent?: number | null;
					received?: number | null;
					opened?: number | null;
					replied?: number | null;
					clicked?: number | null;
					bounced?: number | null;
					/** Leads won after an email reply. */
					won?: number | null;
					sentPercent?: number | null;
					receivedPercent?: number | null;
					openedPercent?: number | null;
					repliedPercent?: number | null;
					clickedPercent?: number | null;
					bouncedPercent?: number | null;
					wonPercent?: number | null;
				} | null;
				linkedin?: {
					activated?: boolean | null;
					contactRequest?: {
						activated?: boolean | null;
						sent?: number | null;
						newRelations?: number | null;
						alreadyContact?: number | null;
						sentPercent?: number | null;
						newRelationsPercent?: number | null;
						alreadyContactPercent?: number | null;
					} | null;
					message?: {
						sent?: number | null;
						replied?: number | null;
						/** Leads won after a LinkedIn reply. */
						won?: number | null;
						sentPercent?: number | null;
						repliedPercent?: number | null;
						wonPercent?: number | null;
					} | null;
				} | null;
				twitter?: {
					activated?: boolean | null;
					sent?: number | null;
					retweet?: number | null;
					favorited?: number | null;
					followed?: number | null;
					followBack?: number | null;
					followedPercent?: number | null;
					followBackPercent?: number | null;
				} | null;
				enrich?: {
					activated?: boolean | null;
					proUpgrade?: boolean | null;
					businessUpgrade?: boolean | null;
					enriched?: number | null;
					enrichedPercent?: number | null;
					found?: {
						profile?: number | null;
						profileSearch?: number | null;
						website?: number | null;
						proEmail?: number | null;
						persoEmail?: number | null;
						phone?: number | null;
						companyPhone?: number | null;
						twitter?: number | null;
						profilePercent?: number | null;
						profileSearchPercent?: number | null;
						profileOnProfileSearchPercent?: number | null;
						websitePercent?: number | null;
						proEmailPercent?: number | null;
						persoEmailPercent?: number | null;
						phonePercent?: number | null;
						companyPhonePercent?: number | null;
						twitterPercent?: number | null;
					} | null;
				} | null;
				call?: {
					activated?: boolean | null;
					contacted?: number | null;
					decisive?: number | null;
					unreachable?: number | null;
					won?: number | null;
					decisivePercent?: number | null;
					unreachablePercent?: number | null;
				} | null;
			} | null;
			status?: {
				activated?: {
					total?: number | null;
					activated?: number | null;
					enriched?: number | null;
					contacted?: number | null;
					completed?: number | null;
					outOfOffice?: number | null;
					notActivated?: number | null;
					activatedPercent?: number | null;
					enrichedPercent?: number | null;
					contactedPercent?: number | null;
					completedPercent?: number | null;
					audiencePercent?: number | null;
					contactedAudiencePercent?: number | null;
					outOfOfficePercent?: number | null;
					notActivatedPercent?: number | null;
				} | null;
				replied?: {
					total?: number | null;
					toQualify?: number | null;
					wrongTiming?: number | null;
					/** Manual tasks to review (0 when the campaign is paused or canceled). */
					toReview?: number | null;
					/** Calls to make (0 when the campaign is paused or canceled). */
					toCall?: number | null;
					inviteNote?: number | null;
					customMessage?: number | null;
					toQualifyPercent?: number | null;
					wrongTimingPercent?: number | null;
					audiencePercent?: number | null;
					activatedPercent?: number | null;
					contactedPercent?: number | null;
					toReviewPercent?: number | null;
					inviteNotePercent?: number | null;
					customMessagePercent?: number | null;
				} | null;
				won?: {
					total?: number | null;
					interested?: number | null;
					callBooked?: number | null;
					negotiating?: number | null;
					readyToBuy?: number | null;
					converted?: number | null;
					interestedPercent?: number | null;
					callBookedPercent?: number | null;
					negotiatingPercent?: number | null;
					readyToBuyPercent?: number | null;
					convertedPercent?: number | null;
					audiencePercent?: number | null;
					repliedPercent?: number | null;
				} | null;
				lost?: {
					total?: number | null;
					wrongTarget?: number | null;
					notInterested?: number | null;
					alreadyEquipped?: number | null;
					unsubscribed?: number | null;
					wrongTargetPercent?: number | null;
					notInterestedPercent?: number | null;
					alreadyEquippedPercent?: number | null;
					unsubscribedPercent?: number | null;
					audiencePercent?: number | null;
					repliedPercent?: number | null;
				} | null;
			} | null;
			/** One item per message of the sequence. For an A/B tested step, `alternatives` holds the stats of version A and version B. */
			templates?: Array<{
				/** Message (template) ID. */
				templateId?: string | null;
				name?: string | null;
				type?: string | null;
				/** `GOOGLE` (email), `LINKEDIN`, `TWITTER`, `CALL`… */
				channel?: string | null;
				createdAt?: number | null;
				position?: number | null;
				/** Message body (LGM editor format). */
				newHtml?: string | null;
				/** Email subject (LGM editor format). */
				subjectNewHtml?: string | null;
				note?: string | null;
				isCustomMessage?: boolean | null;
				sent?: number | null;
				opened?: number | null;
				clicked?: number | null;
				replied?: number | null;
				bounced?: number | null;
				won?: number | null;
				openedPercent?: number | null;
				clickedPercent?: number | null;
				repliedPercent?: number | null;
				bouncedPercent?: number | null;
				/** A/B tested step only, stats of version A and version B (each item has the same fields plus `alternative`, `abTestIsPaused`, `requestAccepted` and `requestAcceptedPercent`). */
				alternatives?: Array<Record<string, LaGrowthMachineJsonValue>> | null;
				/** A/B tested step only, winning version when the A/B test is configured. */
				alternativeWinner?: LaGrowthMachineJsonValue | null;
			}> | null;
		} | null;
	};
	'campaigns.launch': {
		statusCode?: number | null;
		data?: {
			id?: string | null;
			name?: string | null;
			/** Always `RUNNING` after a launch. */
			status?: string | null;
			/** Launch date (Unix timestamp in milliseconds). */
			launchedAt?: number | null;
		} | null;
	};
	'campaigns.leadMessages.delete': {
		statusCode?: number | null;
		data?: {
			campaignId?: string | null;
			stepId?: string | null;
			leadId?: string | null;
			deleted?: boolean | null;
		} | null;
	};
	'campaigns.leadMessages.get': {
		statusCode?: number | null;
		data?: {
			campaignId?: string | null;
			stepId?: string | null;
			leadId?: string | null;
			/** Type of the step when the version was written. `GOOGLE_SEND_EMAIL` is any email step. */
			stepType?: string | null;
			/** State of the version, see _List the leads with their own message on a step_. */
			status?: string | null;
			/** The version as written, in the `newHtml` format. */
			newHtml?: string | null;
			/** The version of the subject, `null` when the shared subject is kept. */
			subjectNewHtml?: string | null;
			writtenAt?: string | null;
			/** When the version was handed over or left unused, `null` while it is to send. */
			endedAt?: string | null;
			/** The text handed over, variables filled, when `SENT`. */
			sentMessage?: string | null;
			/** The subject handed over, when `SENT` on an email step. */
			sentSubject?: string | null;
			/** Whether the step is now an A/B test, where versions are not sent. */
			abTest?: boolean | null;
		} | null;
	};
	'campaigns.leadMessages.list': {
		statusCode?: number | null;
		data?: Array<{
			/** ID of the lead. */
			leadId?: string | null;
			/** State of the version. */
			status?: string | null;
			/** When the version was last written. */
			writtenAt?: string | null;
			/** When the version was handed over or left unused, `null` while it is to send. */
			endedAt?: string | null;
			/** Whether the step is now an A/B test, where versions are not sent. */
			abTest?: boolean | null;
		}> | null;
		/** Number of versions listed on the step, all pages included. */
		total?: number | null;
		/** Pass it as `cursor` to get the next page, `null` on the last page. */
		nextCursor?: string | null;
	};
	'campaigns.leadMessages.upsert': {
		statusCode?: number | null;
		data?: {
			campaignId?: string | null;
			stepId?: string | null;
			leadId?: string | null;
			/** Type of the step when the version was written. `GOOGLE_SEND_EMAIL` is any email step. */
			stepType?: string | null;
			/** State of the version, see _List the leads with their own message on a step_. */
			status?: string | null;
			/** The version as written, in the `newHtml` format. */
			newHtml?: string | null;
			/** The version of the subject, `null` when the shared subject is kept. */
			subjectNewHtml?: string | null;
			writtenAt?: string | null;
			/** When the version was handed over or left unused, `null` while it is to send. */
			endedAt?: string | null;
			/** The text handed over, variables filled, when `SENT`. */
			sentMessage?: string | null;
			/** The subject handed over, when `SENT` on an email step. */
			sentSubject?: string | null;
			/** Whether the step is now an A/B test, where versions are not sent. */
			abTest?: boolean | null;
		} | null;
	};
	'campaigns.leadMessages.upsertMany': {
		statusCode?: number | null;
		data?: Array<{
			stepId?: string | null;
			/** ID of the lead, in lower case. */
			leadId?: string | null;
			/** Whether the version was written. */
			written?: boolean | null;
			/** The version as stored when written, `null` when refused. */
			version?: {
				campaignId?: string | null;
				stepId?: string | null;
				leadId?: string | null;
				/** Type of the step when the version was written. `GOOGLE_SEND_EMAIL` is any email step. */
				stepType?: string | null;
				/** State of the version, see _List the leads with their own message on a step_. */
				status?: string | null;
				/** The version as written, in the `newHtml` format. */
				newHtml?: string | null;
				/** The version of the subject, `null` when the shared subject is kept. */
				subjectNewHtml?: string | null;
				writtenAt?: string | null;
				/** When the version was handed over or left unused, `null` while it is to send. */
				endedAt?: string | null;
				/** The text handed over, variables filled, when `SENT`. */
				sentMessage?: string | null;
				/** The subject handed over, when `SENT` on an email step. */
				sentSubject?: string | null;
				/** Whether the step is now an A/B test, where versions are not sent. */
				abTest?: boolean | null;
			} | null;
			/** Why the version was refused, `null` when written. Same text as the single endpoint. */
			error?: string | null;
			/** Status code the single endpoint would have answered for this version, `null` when written: `404` when the step or the lead does not exist, or when the campaign's identity no longer exists for an invitation note; `400` for any other refusal. */
			errorStatusCode?: number | null;
		}> | null;
		/** Number of versions written. */
		written?: number | null;
		/** Number of versions refused. */
		refused?: number | null;
	};
	'campaigns.list': {
		statusCode?: number | null;
		/** Number of campaigns matching the filters (all pages). */
		total?: number | null;
		campaigns?: Array<{
			/** Campaign ID. */
			id?: string | null;
			name?: string | null;
			description?: string | null;
			/** Campaign category, `null` when not set. */
			objective?: string | null;
			language?: string | null;
			status?: string | null;
			/** Creation date (Unix timestamp in milliseconds). */
			createdAt?: number | null;
			/** Last modification date (Unix timestamp in milliseconds). */
			modifiedAt?: number | null;
			/** First launch date (Unix timestamp in milliseconds), `null` if never launched. */
			launchedAt?: number | null;
			/** ID of the member who launched the campaign. */
			launchedByMemberId?: string | null;
			/** Workspace ID. */
			userId?: string | null;
			/** Channels used by the sequence (`LINKEDIN`, `GOOGLE` for email, `TWITTER`, `LGM`, `CALL`…). */
			channels?: Array<string> | null;
			/** Audience attached to the campaign, `null` if none. */
			audience?: {
				id?: string | null;
				name?: string | null;
				size?: number | null;
				description?: string | null;
			} | null;
			/** Sending identity of the campaign. */
			identity?: {
				id?: string | null;
				firstname?: string | null;
				lastname?: string | null;
				gender?: string | null;
				jobTitle?: string | null;
				profilePicture?: string | null;
			} | null;
			/** HubSpot sync enabled. */
			hubspot?: boolean | null;
			/** Pipedrive sync enabled. */
			pipedrive?: boolean | null;
			/** Auto-enrichment enabled. */
			enrich?: boolean | null;
			isPrioritised?: boolean | null;
			/** Last event that happened in the campaign. */
			lastActivity?: {
				date?: number | null;
				leadName?: string | null;
				logMessage?: string | null;
			} | null;
			/** Number of leads that entered the campaign. */
			leadsCount?: number | null;
			/** Replies / contacted leads, in percent. */
			replyRatePercent?: number | null;
		}> | null;
	};
	'campaigns.listLeadStats': {
		statusCode?: number | null;
		/** Total number of leads in the campaign audience. */
		count?: number | null;
		/** More leads follow the last one returned. */
		hasMore?: boolean | null;
		/** Leads precede the first one returned. With `getLeadsBefore`, the page always starts from the first lead of the campaign, not just before the cursor. */
		hasLess?: boolean | null;
		leads?: Array<{
			/** Lead ID, to use as pagination cursor. */
			id?: string | null;
			firstname?: string | null;
			lastname?: string | null;
			companyName?: string | null;
			companyUrl?: string | null;
			phone?: string | null;
			companyPhone?: string | null;
			jobTitle?: string | null;
			profilePicture?: string | null;
			note?: string | null;
			/** Professional email. */
			email?: string | null;
			linkedinUrl?: string | null;
			gender?: string | null;
			industry?: string | null;
			/** Status of the lead in this campaign. */
			status?: string | null;
			unsubscribed?: boolean | null;
			/** Unix timestamp in milliseconds. */
			unsubscribedAt?: number | null;
			/** LinkedIn relation status. */
			relationStatus?: string | null;
			/** Date the LinkedIn relation was accepted, or else the date the invitation was sent (Unix timestamp in milliseconds). */
			acceptationDate?: number | null;
			/** Date of a reply (Unix timestamp in milliseconds), `0` if the lead has not replied. Not a count. */
			replied?: number | null;
			/** Pending action on this lead. */
			action_todo?: string | null;
			email_sent?: number | null;
			email_opened?: number | null;
			email_clicked?: number | null;
			email_replied?: number | null;
			linkedin_visit?: number | null;
			linkedin_dm_sent?: number | null;
			linkedin_audio_sent?: number | null;
			linkedin_replied?: number | null;
			/** Whether a LinkedIn invitation was sent. */
			linkedin_relation_status?: string | null;
			twitter_tweeted?: number | null;
			twitter_retweeted?: number | null;
			twitter_favourited?: number | null;
			twitter_followed?: number | null;
			twitter_unfollowed?: number | null;
			twitter_dm_sent?: number | null;
			tweet_sent?: number | null;
			/** Lead tag in this campaign. */
			tag?: string | null;
			outOfOfficeReturnDate?: string | null;
			outOfOfficeNextActionDate?: string | null;
		}> | null;
	};
	'campaigns.listMessages': {
		statusCode?: number | null;
		total?: number | null;
		data?: Array<{
			/** Message (template) ID. */
			id?: string | null;
			/** Step that carries the message (the `stepId` of _Get Campaign Steps_), `null` if no step of the sequence carries it. */
			stepId?: string | null;
			/** `position` of that step, as in _Get Campaign Steps_. `null` when `stepId` is `null`. */
			position?: number | null;
			/** Template type, always `TEXT` here. */
			type?: string | null;
			/** `GOOGLE` for email. */
			channel?: string | null;
			/** Rendered message body. */
			contentHtml?: string | null;
			/** Rendered email subject, empty for other channels. */
			subjectHtml?: string | null;
			/** Editable message body (LGM editor format). */
			newHtml?: string | null;
			/** Editable email subject (LGM editor format). */
			subjectNewHtml?: string | null;
			/** `true` for an email follow-up sent in the same thread as an earlier email: it is sent as a reply and has no subject of its own. */
			sameThread?: boolean | null;
			/** Index in this list, which follows the sequence order. */
			order?: number | null;
			/** Always `true`. */
			active?: boolean | null;
		}> | null;
	};
	'campaigns.listPublic': {
		statusCode?: number | null;
		campaigns?: Array<{
			/** Campaign ID, to pass to _Duplicate Campaign_. */
			id?: string | null;
			name?: string | null;
			description?: string | null;
			channels?: Array<string> | null;
			/** Display labels. */
			tags?: Array<string> | null;
			/** Display order (1 by default). */
			order?: number | null;
			origin?: string | null;
		}> | null;
	};
	'campaigns.listSteps': {
		statusCode?: number | null;
		total?: number | null;
		data?: Array<{
			/** Step ID in the sequence. */
			stepId?: string | null;
			type?: string | null;
			/** `GOOGLE` for email. */
			channel?: string | null;
			/** Distance of the step from the start of the sequence (`2` for a step right after the start). Steps are sorted by it; steps of different branches can share it. */
			position?: number | null;
			/** A message is attached to the step. */
			hasMessage?: boolean | null;
			/** ID of the attached message, `null` if none. */
			templateId?: string | null;
			templateName?: string | null;
			/** `true` for an email follow-up sent in the same thread as an earlier email: it has no subject of its own. */
			sameThread?: boolean | null;
			/** Message steps just before this one, or `START`. */
			previousSteps?: Array<{
				/** ID of the neighbouring message step, or `START`. */
				stepId?: string | null;
				/** Conditions of the arrows on the path, each once, in the order met. Empty for a plain _And then_. */
				conditions?: Array<{
					/** Type of the arrow, e.g. `IF_AFTER_DELAY`, `DURING_DELAY`, `IF_BOUNCED`, `LGM_HAS_ATTRIBUTE`, `LGM_HAS_NOT_ATTRIBUTE`, `LINKEDIN_IS_ACTIVE`, `LINKEDIN_IS_NOT_ACTIVE`. Older sequences can hold other values. */
					type?: string | null;
					/** What is checked, e.g. `LINKEDIN_HAS_NOT_REPLY` or `GOOGLE_NO_REPLY-AND-GOOGLE_NOT_OPENED`; `null` when it only repeats `type`. */
					condition?: string | null;
					/** Delay of an `IF_AFTER_DELAY` or `DURING_DELAY` arrow, in minutes; `null` otherwise. */
					delayMinutes?: number | null;
				}> | null;
				/** Types of the blocks crossed on the way that are not message steps, e.g. `LINKEDIN_VISIT_PROFILE`. */
				via?: Array<string> | null;
			}> | null;
			/** Message steps just after this one. */
			nextSteps?: Array<{
				/** ID of the neighbouring message step. */
				stepId?: string | null;
				/** Conditions of the arrows on the path, each once, in the order met. Empty for a plain _And then_. */
				conditions?: Array<{
					/** Type of the arrow, e.g. `IF_AFTER_DELAY`, `DURING_DELAY`, `IF_BOUNCED`, `LGM_HAS_ATTRIBUTE`, `LGM_HAS_NOT_ATTRIBUTE`, `LINKEDIN_IS_ACTIVE`, `LINKEDIN_IS_NOT_ACTIVE`. Older sequences can hold other values. */
					type?: string | null;
					/** What is checked, e.g. `LINKEDIN_HAS_NOT_REPLY` or `GOOGLE_NO_REPLY-AND-GOOGLE_NOT_OPENED`; `null` when it only repeats `type`. */
					condition?: string | null;
					/** Delay of an `IF_AFTER_DELAY` or `DURING_DELAY` arrow, in minutes; `null` otherwise. */
					delayMinutes?: number | null;
				}> | null;
				/** Types of the blocks crossed on the way that are not message steps, e.g. `LINKEDIN_VISIT_PROFILE`. */
				via?: Array<string> | null;
			}> | null;
		}> | null;
	};
	'campaigns.messages.update': {
		statusCode?: number | null;
		data?: {
			/** ID of the message (unchanged). */
			id?: string | null;
			/** Channel of the step. `GOOGLE` is email. */
			channel?: string | null;
			/** Rendered body (read-only representation of `newHtml`). */
			contentHtml?: string | null;
			/** Rendered subject, empty for non-email steps. */
			subjectHtml?: string | null;
		} | null;
	};
	'campaigns.share': {
		statusCode?: number | null;
		data?: {
			campaignId?: string | null;
			/** The access code to give to the people you share the campaign with. */
			code?: string | null;
			/** `true` when the campaign is shared by code. */
			shared?: boolean | null;
		} | null;
	};
	'campaigns.steps.addMessage': {
		statusCode?: number | null;
		data?: {
			/** ID of the new message. Use it as `templateId` to edit it later. */
			id?: string | null;
			/** The step the message is linked to. */
			stepId?: string | null;
			/** Channel inferred from the step. `GOOGLE` is email. */
			channel?: string | null;
			/** Rendered body. */
			contentHtml?: string | null;
			/** Rendered subject, empty for non-email steps. */
			subjectHtml?: string | null;
		} | null;
	};
	'campaigns.stopSharing': {
		statusCode?: number | null;
		data?: {
			campaignId?: string | null;
			/** Always `null`. */
			code?: string | null;
			/** Always `false`. */
			shared?: boolean | null;
		} | null;
	};
	'campaigns.updateSettings': {
		statusCode?: number | null;
		data?: {
			id?: string | null;
			name?: string | null;
			/** Attached audience, `null` if none. */
			audience?: {
				id?: string | null;
				name?: string | null;
				size?: number | null;
			} | null;
			/** Sending identity ID. */
			identityId?: string | null;
			identityFirstname?: string | null;
			identityLastname?: string | null;
			/** Number of email addresses the campaign sends from. */
			senderEmailAddressesCount?: number | null;
			/** Legacy *Enrich Leads* setting. */
			enrich?: boolean | null;
			/** Auto-enrichment is on. */
			preEnrichActivated?: boolean | null;
			/** Channels of the auto-enrichment, as in _Get Campaign_. */
			preEnrich?: {
				linkedinEnrich?: boolean | null;
				emailEnrich?: boolean | null;
				phoneEnrich?: boolean | null;
			} | null;
			autoRescheduleOutOfOffice?: boolean | null;
			hubspot?: boolean | null;
			pipedrive?: boolean | null;
			skipAlreadyContacted?: boolean | null;
			ignoreEmojiOnlyReply?: boolean | null;
			status?: string | null;
		} | null;
	};
	'campaigns.updateStatus': {
		statusCode?: number | null;
		data?: {
			id?: string | null;
			name?: string | null;
			status?: string | null;
		} | null;
	};
	'conversations.listMessages': {
		statusCode?: number | null;
		data?: Array<{
			/** Message ID (usable as `replyToMessageId` in *Send an email*). */
			id?: string | null;
			channel?: string | null;
			status?: string | null;
			/** Message content. */
			content?: string | null;
			/** Email address (email) or LinkedIn public ID (LinkedIn). */
			sender?: string | null;
			createdAt?: string | null;
			/** `sent` for statuses `SENT` and `SENDING`, `received` otherwise. */
			direction?: string | null;
			attachments?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			/** Incoming message flagged as dangerous by the reply manager (manipulation attempt...). */
			isUnsafe?: boolean | null;
			/** Why the message was flagged. Only set when `isUnsafe` is `true`. */
			unsafeReason?: string | null;
			/** Outgoing message sent automatically by the reply manager. */
			sentByReplyManager?: boolean | null;
		}> | null;
		/** Number of messages in `data` (not the size of the conversation). */
		total?: number | null;
		/** Only present when your plan does not include the Inbox and the lead has replied. The lead's replies are left out of `data`. */
		restricted?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'conversations.search': {
		statusCode?: number | null;
		data?: Array<{
			/** Conversation ID. */
			id?: string | null;
			leadId?: string | null;
			identityId?: string | null;
			/** Unix timestamp in milliseconds. */
			lastMessageAt?: number | null;
			lastMessageStatus?: string | null;
			lastMessageType?: string | null;
			status?: string | null;
		}> | null;
		/** Total number of matching conversations, first page only (`null` on the next pages). */
		total?: number | null;
		hasMore?: boolean | null;
		/** Cursor of the next page, to pass as `searchAfter`. `null` on the last page. */
		nextToken?: string | null;
	};
	'credits.get': {
		statusCode?: number | null;
		credits?: {
			total?: number | null;
			perishable?: number | null;
		} | null;
		permissions?: {
			/** The workspace can sync with a CRM. */
			crmAccess?: boolean | null;
			/** The workspace can use the LGM Chrome extension. */
			extensionAccess?: boolean | null;
		} | null;
	};
	'crm.search': {
		statusCode?: number | null;
		results?: Array<{
			crm?: string | null;
			found?: boolean | null;
			tooManyResults?: boolean | null;
			contact?: {
				id?: string | null;
				firstname?: string | null;
				lastname?: string | null;
				email?: string | null;
				phone?: string | null;
				company?: string | null;
				jobTitle?: string | null;
				lifecycleStage?: string | null;
				leadStatus?: (string | Array<string>) | null;
				owner?: string | null;
				deals?: Array<{
					name?: string | null;
					amount?: string | null;
					currency?: string | null;
					closeDate?: string | null;
					stage?: string | null;
					pipeline?: string | null;
					owner?: string | null;
				}> | null;
				activities?: Array<{
					type?: string | null;
					subject?: string | null;
					date?: string | null;
					done?: boolean | null;
				}> | null;
				createdAt?: string | null;
				city?: string | null;
				industry?: string | null;
				lists?: Array<string> | null;
				companyInfo?: {
					name?: string | null;
					industry?: string | null;
					owner?: string | null;
					lifecycleStage?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'identities.list': {
		statusCode?: number | null;
		identities?: Array<{
			/** Identity ID. */
			id?: string | null;
			/** Full name of the identity. */
			name?: string | null;
			/** `true` when a LinkedIn account is attached to the identity. */
			linkedinConnected?: boolean | null;
			/** `true` when the LinkedIn account of the identity is a Sales Navigator account. */
			isSalesNav?: boolean | null;
			/** `true` when the LinkedIn account of the identity must be reconnected in the app. */
			linkedinReconnectRequired?: boolean | null;
			/** Last known event of the LinkedIn login of the identity, or `null`. It is a stored state, not a live check. */
			linkedinLoginState?: string | null;
			companyName?: string | null;
			companyUrl?: string | null;
			location?: string | null;
			jobTitle?: string | null;
		}> | null;
	};
	'identities.preferences.delete': {
		statusCode?: number | null;
		data?: {
			success?: boolean | null;
		} | null;
	};
	'identities.preferences.list': {
		statusCode?: number | null;
		data?: Array<{
			/** Preference ID, used to delete it. */
			id?: string | null;
			category?: string | null;
			key?: string | null;
			value?: string | null;
			/** Channel scope, `null` when the preference applies to every channel. */
			channel?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
		/** Number of preferences returned. */
		total?: number | null;
	};
	'identities.preferences.save': {
		statusCode?: number | null;
		data?: {
			success?: boolean | null;
		} | null;
	};
	'inbox.archive': {
		success?: boolean | null;
		data?: {
			conversationId?: string | null;
			leadId?: string | null;
			archived?: boolean | null;
			timestamp?: string | null;
		} | null;
	};
	'inbox.sendEmail': {
		statusCode?: number | null;
		/** The lead the message was sent to. Internal fields (`text`, `linkedinPublicId`, `salesNavId`, `birthDate`, `lastActions`, `campaigns`) are removed. */
		lead?: {
			id?: string | null;
			firstname?: string | null;
			lastname?: string | null;
			gender?: string | null;
			shortBio?: string | null;
			jobTitle?: string | null;
			companyName?: string | null;
			companyUrl?: string | null;
			industry?: string | null;
			location?: string | null;
			linkedinUrl?: string | null;
			salesNavUrl?: string | null;
			proEmail?: string | null;
			persoEmail?: string | null;
			twitter?: string | null;
			phone?: string | null;
			companyPhone?: string | null;
			note?: string | null;
			userId?: string | null;
			/** IDs of the audiences the lead belongs to. */
			audiences?: Array<string> | null;
			involvedCampaigns?: Array<{
				_id?: string | null;
				name?: string | null;
				status?: string | null;
				launchedAt?: number | null;
				tag?: string | null;
			}> | null;
			/** Status of the lead in each campaign. */
			tags?: Array<{
				campaignId?: string | null;
				tag?: string | null;
				status?: string | null;
			}> | null;
			/** Last reply of the lead. */
			reply?: {
				repliedAt?: number | null;
				/** Text of the last reply. Empty when, with `x-lgm-workspace` on another of your workspaces, your role cannot read the messages of this identity. */
				content?: string | null;
				identityId?: string | null;
				channel?: string | null;
			} | null;
			/** Unix timestamp in milliseconds. */
			lastMessageSentAt?: number | null;
			/** Unix timestamp in milliseconds. */
			createdAt?: number | null;
			/** Unix timestamp in milliseconds. */
			modifiedAt?: number | null;
			/** Custom attributes go from `customAttribute1` to `customAttribute20`. */
			customAttribute1?: string | null;
		} | null;
	};
	'inbox.sendLinkedIn': {
		statusCode?: number | null;
		/** The lead the message was sent to. Internal fields (`text`, `linkedinPublicId`, `salesNavId`, `birthDate`, `lastActions`, `campaigns`) are removed. */
		lead?: {
			id?: string | null;
			firstname?: string | null;
			lastname?: string | null;
			gender?: string | null;
			shortBio?: string | null;
			jobTitle?: string | null;
			companyName?: string | null;
			companyUrl?: string | null;
			industry?: string | null;
			location?: string | null;
			linkedinUrl?: string | null;
			salesNavUrl?: string | null;
			proEmail?: string | null;
			persoEmail?: string | null;
			twitter?: string | null;
			phone?: string | null;
			companyPhone?: string | null;
			note?: string | null;
			userId?: string | null;
			/** IDs of the audiences the lead belongs to. */
			audiences?: Array<string> | null;
			involvedCampaigns?: Array<{
				_id?: string | null;
				name?: string | null;
				status?: string | null;
				launchedAt?: number | null;
				tag?: string | null;
			}> | null;
			/** Status of the lead in each campaign. */
			tags?: Array<{
				campaignId?: string | null;
				tag?: string | null;
				status?: string | null;
			}> | null;
			/** Last reply of the lead. */
			reply?: {
				repliedAt?: number | null;
				/** Text of the last reply. Empty when, with `x-lgm-workspace` on another of your workspaces, your role cannot read the messages of this identity. */
				content?: string | null;
				identityId?: string | null;
				channel?: string | null;
			} | null;
			/** Unix timestamp in milliseconds. */
			lastMessageSentAt?: number | null;
			/** Unix timestamp in milliseconds. */
			createdAt?: number | null;
			/** Unix timestamp in milliseconds. */
			modifiedAt?: number | null;
			/** Custom attributes go from `customAttribute1` to `customAttribute20`. */
			customAttribute1?: string | null;
		} | null;
	};
	'inbox.snooze': {
		success?: boolean | null;
		data?: {
			conversationId?: string | null;
			leadId?: string | null;
			snoozed?: boolean | null;
			/** `null` after an unsnooze. */
			snoozeUntil?: string | null;
			timestamp?: string | null;
		} | null;
	};
	'inbox.unarchive': {
		success?: boolean | null;
		data?: {
			conversationId?: string | null;
			leadId?: string | null;
			archived?: boolean | null;
			timestamp?: string | null;
		} | null;
	};
	'inbox.unsnooze': {
		success?: boolean | null;
		data?: {
			conversationId?: string | null;
			leadId?: string | null;
			snoozed?: boolean | null;
			/** `null` after an unsnooze. */
			snoozeUntil?: string | null;
			timestamp?: string | null;
		} | null;
	};
	'inbox.updateNote': {
		success?: boolean | null;
		data?: {
			conversationId?: string | null;
			leadId?: string | null;
			/** The note as saved. */
			note?: string | null;
			mode?: string | null;
			/** `true` when the oldest part of the note was dropped to stay under 1,500 characters. */
			truncated?: boolean | null;
			noteLength?: number | null;
			timestamp?: string | null;
		} | null;
	};
	'inboxWebhooks.create': {
		/** Webhook ID, to use with *Delete inbox webhook*. */
		id?: string | null;
		url?: string | null;
		/** The `name` sent at creation. */
		key?: string | null;
		type?: string | null;
		campaigns?: Array<string> | null;
		/** Always `["all"]`. */
		audiences?: Array<string> | null;
		/** Always empty. */
		tags?: Array<string> | null;
		createdAt?: string | null;
	};
	'inboxWebhooks.delete': {
		success?: boolean | null;
	};
	'inboxWebhooks.list': Array<{
		/** Webhook ID, to use with *Delete inbox webhook*. */
		id?: string | null;
		url?: string | null;
		/** Name given at creation. */
		key?: string | null;
		type?: string | null;
		/** Campaign filter. `["all"]` means every campaign. */
		campaigns?: Array<string> | null;
		createdAt?: string | null;
	}>;
	'leads.enrich': {
		statusCode?: number | null;
		/** ID to poll with `GET /flow/leads/enrich/{enrichRequestId}` (UUID). */
		enrichRequestId?: string | null;
		/** `pending` (polling), `accepted` (webhook), or the result in sync mode: `enriched`, `not_found`, `error`, `pending`. */
		status?: string | null;
		email?: string | null;
		/** Email status from the provider (e.g. `valid`, `catch_all`). */
		emailStatus?: string | null;
		phone?: string | null;
		linkedinProfile?: {
			firstname?: string | null;
			lastname?: string | null;
			linkedinPublicId?: string | null;
			linkedinLongPublicId?: string | null;
			linkedinId?: string | null;
			jobTitle?: string | null;
			companyName?: string | null;
			companyUrl?: string | null;
			industry?: string | null;
			location?: string | null;
			shortBio?: string | null;
			profilePicture?: string | null;
			relationsCount?: number | null;
		} | null;
		provider?: string | null;
	};
	'leads.getEnrichment': {
		statusCode?: number | null;
		status?: string | null;
		email?: string | null;
		emailStatus?: string | null;
		phone?: string | null;
		/** LinkedIn profile fields (same shape as in `POST /flow/leads/enrich`). */
		linkedinProfile?: Record<string, LaGrowthMachineJsonValue> | null;
		provider?: string | null;
		/** Unix timestamp in milliseconds. */
		enrichedAt?: number | null;
		/** Why the result is incomplete, e.g. a late email could not be paid for. Present only in that case. */
		message?: string | null;
	};
	'leads.importVisitor': {
		leadId?: string | null;
		/** What happened to the lead (`merged` = merged into an existing duplicate). */
		status?: string | null;
		/** `true` when `status` is `created`. */
		isNewLead?: boolean | null;
	};
	'leads.listConversations': {
		statusCode?: number | null;
		data?: Array<{
			/** Conversation ID. */
			id?: string | null;
			/** Identity ID that owns the conversation. */
			identityId?: string | null;
			status?: string | null;
			/** ISO 8601 timestamp of the last message, empty if unknown. */
			lastMessageAt?: string | null;
			/** Preview of the last message, or the number of messages (`3 messages`) when your plan does not include the Inbox. */
			lastMessagePreview?: string | null;
			/** Whether the lead has replied. */
			leadReplied?: boolean | null;
			/** Channel of the last message (`LINKEDIN`, `EMAIL`, `COMMENT`, `MANUAL_TASK`…), empty if unknown. */
			channel?: string | null;
		}> | null;
		/** Number of conversations returned. */
		total?: number | null;
		/** Present only when your plan does not include the Inbox and the lead has replied in at least one conversation. The replies are hidden. */
		restricted?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'leads.listLogs': {
		statusCode?: number | null;
		data?: Array<{
			/** Log ID. */
			id?: string | null;
			/** Action type (e.g. `GOOGLE_SEND_EMAIL`, `LINKEDIN_VISIT_PROFILE`). */
			type?: string | null;
			status?: string | null;
			/** Channel (`LINKEDIN`, `GOOGLE` for email, `LGM`, `CALL`, `HUBSPOT`, `PIPEDRIVE`…). */
			channel?: string | null;
			/** Log message content. Empty when your key targets another of your workspaces with `x-lgm-workspace` and your role there cannot read the messages of this log's identity. */
			message?: string | null;
			/** ISO 8601 timestamp. */
			createdAt?: string | null;
			/** Associated campaign ID, empty if none. */
			campaignId?: string | null;
			/** Associated step ID, empty if none. */
			stepId?: string | null;
			/** Associated template ID, empty if none. */
			templateId?: string | null;
			/** Whether this log is a reply. */
			reply?: boolean | null;
			/** `true` when the message sent was the lead's own version of the step (see [lead messages](/guides/lead-messages/)) instead of the step's shared message. */
			personalizedMessage?: boolean | null;
		}> | null;
		/** Total number of logs for the lead. */
		total?: number | null;
	};
	'leads.removeFromAudiences': {
		statusCode?: number | null;
	};
	'leads.search': {
		statusCode?: number | null;
		/** The lead record. Main fields are listed; other internal fields may be present. */
		lead?: {
			id?: string | null;
			firstname?: string | null;
			lastname?: string | null;
			gender?: string | null;
			companyName?: string | null;
			companyUrl?: string | null;
			jobTitle?: string | null;
			location?: string | null;
			industry?: string | null;
			shortBio?: string | null;
			linkedinUrl?: string | null;
			linkedinId?: number | null;
			linkedinLongPublicId?: string | null;
			salesNavUrl?: string | null;
			profilePicture?: string | null;
			twitter?: string | null;
			proEmail?: string | null;
			persoEmail?: string | null;
			phone?: string | null;
			relationsCount?: number | null;
			note?: string | null;
			/** Last reply of the lead, absent if the lead never replied. `content` is empty when your key targets another of your workspaces and your role there cannot read the replies of this identity. */
			reply?: {
				/** Unix timestamp in milliseconds. */
				repliedAt?: number | null;
				content?: string | null;
				/** Identity that received the reply. */
				identityId?: string | null;
				channel?: string | null;
			} | null;
			/** IDs of the audiences the lead belongs to. */
			audiences?: Array<string> | null;
			involvedCampaigns?: Array<{
				_id?: string | null;
				name?: string | null;
				status?: string | null;
				launchedAt?: number | null;
				tag?: string | null;
			}> | null;
			enrichStatus?: string | null;
			createdAt?: number | null;
			modifiedAt?: number | null;
		} | null;
		recentLogs?: Array<{
			/** Action type. */
			type?: string | null;
			status?: string | null;
			/** Unix timestamp in milliseconds. */
			date?: number | null;
			channel?: string | null;
			campaignId?: string | null;
		}> | null;
	};
	'leads.updateStatus': {
		statusCode?: number | null;
		logs?: Array<{
			/** Campaign name. */
			campaign?: string | null;
			leadUpdated?: boolean | null;
			leadStatus?: string | null;
			/** Why the lead was not updated. */
			reason?: string | null;
		}> | null;
	};
	'leads.upsert': {
		statusCode?: number | null;
		/** What happened to the lead and to the audience. */
		message?: string | null;
		/** ID of the created or updated lead. Absent when the lead was skipped by `excludeContactedLeads`. */
		leadId?: string | null;
	};
	'manualTasks.completeCall': {
		manualTaskId?: string | null;
		callStatus?: string | null;
		/** Only present when sent in the request. */
		tag?: string | null;
		status?: string | null;
	};
	'manualTasks.completeMessage': {
		manualTaskId?: string | null;
		status?: string | null;
	};
	'manualTasks.list': {
		statusCode?: number | null;
		data?: Array<{
			/** ID to pass to *Complete call manual task* or *Complete message manual task*. */
			manualTaskId?: string | null;
			type?: string | null;
			/** Channel of the message to write. `null` for a call task. */
			channel?: string | null;
			/** `true` when the task is a LinkedIn invitation note. */
			inviteNote?: boolean | null;
			/** Maximum length of the invitation note for this identity (for example 300). `null` when `inviteNote` is `false`. */
			inviteNoteMaxLength?: number | null;
			createdAt?: string | null;
			leadId?: string | null;
			campaignId?: string | null;
			campaignName?: string | null;
			/** Identity that runs the step. */
			identityId?: string | null;
			conversationId?: string | null;
			/** Main fields of the lead, empty strings when unknown. `null` if the lead no longer exists. */
			lead?: {
				firstname?: string | null;
				lastname?: string | null;
				companyName?: string | null;
				jobTitle?: string | null;
				phone?: string | null;
				companyPhone?: string | null;
				proEmail?: string | null;
				linkedinUrl?: string | null;
			} | null;
		}> | null;
		/** Number of matching tasks, all pages included. */
		total?: number | null;
	};
	'members.list': {
		statusCode?: number | null;
		members?: Array<{
			/** Member ID. */
			id?: string | null;
			/** Full name of the member. */
			name?: string | null;
			/** Same value as `name`. */
			label?: string | null;
		}> | null;
	};
	'posts.enrich': {
		statusCode?: number | null;
		post?: {
			text?: string | null;
			isBrandPartnership?: boolean | null;
			totalReactionCount?: number | null;
			likeCount?: number | null;
			appreciationCount?: number | null;
			empathyCount?: number | null;
			interestCount?: number | null;
			praiseCount?: number | null;
			funnyCount?: number | null;
			commentsCount?: number | null;
			repostsCount?: number | null;
			shareUrl?: string | null;
			postUrl?: string | null;
			postedAt?: string | null;
			postedDate?: string | null;
			/** Unix timestamp in milliseconds. */
			postedDateTimestamp?: number | null;
			urn?: string | null;
			shareUrn?: string | null;
			author?: {
				firstname?: string | null;
				lastname?: string | null;
				headline?: string | null;
				url?: string | null;
				avatar?: string | null;
			} | null;
			image?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
		} | null;
	};
	'profile.get': {
		/** Member ID, stable even if the email changes. */
		id?: string | null;
		email?: string | null;
	};
	'workspaces.list': {
		/** `true` when the account has more than one workspace. */
		multiWorkspace?: boolean | null;
		workspaces?: Array<{
			/** Value to send in the `X-LGM-Workspace` header. */
			workspaceId?: string | null;
			/** Workspace name (falls back to the company name). */
			name?: string | null;
			companyName?: string | null;
			slug?: string | null;
			/** Plan of the workspace. */
			plan?: string | null;
			/** Number of identities connected in the workspace. */
			identitiesCount?: number | null;
			/** URL of the workspace logo, when set. */
			logo?: string | null;
			/** `true` for the workspace this call acted in. */
			isCurrent?: boolean | null;
		}> | null;
	};
};
