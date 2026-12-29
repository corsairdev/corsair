// Generated from Smartlead's OpenAPI spec (https://api.smartlead.ai/openapi.json,
// fetched 2026-12-08); smartlead-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type SmartleadJsonValue =
	| null
	| boolean
	| number
	| string
	| SmartleadJsonValue[]
	| { [key: string]: SmartleadJsonValue | undefined };

export const SMARTLEAD_OPERATION_IDS = [
	'account.get',
	'account.getKeyInfo',
	'account.sendSingleEmail',
	'analytics.campaignList',
	'analytics.campaignPerformance',
	'analytics.campaignResponseStats',
	'analytics.campaignStatusStats',
	'analytics.clientList',
	'analytics.clientPerformance',
	'analytics.dayWisePositiveReply',
	'analytics.dayWisePositiveSentTime',
	'analytics.dayWiseSentTime',
	'analytics.dayWiseStats',
	'analytics.domainWiseHealth',
	'analytics.emailWiseHealth',
	'analytics.followupReplyRate',
	'analytics.leadCategoryResponse',
	'analytics.leadStats',
	'analytics.leadToReplyTime',
	'analytics.leadsForFirstReply',
	'analytics.mailboxHealth',
	'analytics.monthWiseClientCount',
	'analytics.overview',
	'analytics.providerPerformance',
	'analytics.teamBoardStats',
	'blockList.add',
	'blockList.delete',
	'blockList.deleteMany',
	'blockList.export',
	'blockList.list',
	'campaignLeads.addMany',
	'campaignLeads.delete',
	'campaignLeads.deleteMany',
	'campaignLeads.list',
	'campaignLeads.listMessageHistory',
	'campaignLeads.pause',
	'campaignLeads.resume',
	'campaignLeads.update',
	'campaignStats.get',
	'campaignStats.getByDateRange',
	'campaignStats.leadStatistics',
	'campaignStats.mailboxStatistics',
	'campaignStats.sequenceAnalytics',
	'campaignStats.topLevel',
	'campaignStats.topLevelByDate',
	'campaignWebhooks.delete',
	'campaigns.addEmailAccounts',
	'campaigns.addEmailAccountsByTag',
	'campaigns.addTags',
	'campaigns.allLeadsActivities',
	'campaigns.assignClient',
	'campaigns.bulkUpdateStatus',
	'campaigns.create',
	'campaigns.createPromptTemplate',
	'campaigns.createSubsequence',
	'campaigns.delete',
	'campaigns.diagnostics',
	'campaigns.duplicate',
	'campaigns.exportLeads',
	'campaigns.get',
	'campaigns.getEmailAccounts',
	'campaigns.getLeadHistory',
	'campaigns.getPromptTemplate',
	'campaigns.getSequences',
	'campaigns.getWebhookSummary',
	'campaigns.getWebhooks',
	'campaigns.list',
	'campaigns.markLeadComplete',
	'campaigns.reallocateMailboxes',
	'campaigns.removeEmailAccounts',
	'campaigns.removeTags',
	'campaigns.replyEmailThread',
	'campaigns.retriggerWebhooks',
	'campaigns.saveWebhooks',
	'campaigns.searchLeads',
	'campaigns.sendTestEmail',
	'campaigns.unsubscribeLead',
	'campaigns.updateFolder',
	'campaigns.updateLeadCategory',
	'campaigns.updateLeadEmailAccount',
	'campaigns.updatePromptTemplate',
	'campaigns.updateSchedule',
	'campaigns.updateSequences',
	'campaigns.updateSettings',
	'campaigns.updateSpintaxDistribution',
	'campaigns.updateStatus',
	'campaigns.updateTeamMember',
	'clients.createApiKey',
	'clients.createCodeIntegration',
	'clients.delete',
	'clients.deleteApiKey',
	'clients.get',
	'clients.list',
	'clients.listApiKeys',
	'clients.resetApiKey',
	'clients.update',
	'emailAccounts.addOauth',
	'emailAccounts.addSmtp',
	'emailAccounts.bulkUpdateConfig',
	'emailAccounts.bulkWarmup',
	'emailAccounts.bulkWarmupStats',
	'emailAccounts.delete',
	'emailAccounts.dnsCheck',
	'emailAccounts.domainDeliverability',
	'emailAccounts.get',
	'emailAccounts.getByEmail',
	'emailAccounts.list',
	'emailAccounts.listTags',
	'emailAccounts.reconnectFailed',
	'emailAccounts.sendWarmupUnblockOtp',
	'emailAccounts.suspend',
	'emailAccounts.unsuspend',
	'emailAccounts.update',
	'emailAccounts.verifyWarmupUnblockOtp',
	'emailAccounts.warmupSettings',
	'emailAccounts.warmupStats',
	'inbox.associateUntrackedReply',
	'inbox.blockDomains',
	'inbox.createNote',
	'inbox.createSavedView',
	'inbox.createTask',
	'inbox.forward',
	'inbox.get',
	'inbox.getArchived',
	'inbox.getAssigned',
	'inbox.getImportant',
	'inbox.getMessages',
	'inbox.getReminders',
	'inbox.getScheduled',
	'inbox.getSent',
	'inbox.getSnoozed',
	'inbox.getUnread',
	'inbox.getUnreadCount',
	'inbox.getUntracked',
	'inbox.getViews',
	'inbox.ignoreReply',
	'inbox.markRead',
	'inbox.pushToSubsequence',
	'inbox.replyStatus',
	'inbox.resumeLead',
	'inbox.setReminder',
	'inbox.updateCategory',
	'inbox.updateRevenue',
	'inbox.updateTeamMember',
	'leadCategories.create',
	'leadCategories.delete',
	'leadCategories.list',
	'leadCategories.update',
	'leadLists.assignTags',
	'leadLists.create',
	'leadLists.delete',
	'leadLists.get',
	'leadLists.getLeads',
	'leadLists.getStats',
	'leadLists.importLeads',
	'leadLists.list',
	'leadLists.pushBetweenLists',
	'leadLists.pushToCampaign',
	'leadLists.update',
	'leads.bulkPauseResume',
	'leads.campaignOverview',
	'leads.deleteMany',
	'leads.get',
	'leads.getByEmail',
	'leads.resubscribe',
	'leads.sequenceDetails',
	'leads.unsubscribe',
	'mailboxTags.assign',
	'mailboxTags.create',
	'mailboxTags.list',
	'mailboxTags.remove',
	'mailboxTags.update',
	'prospecting.cities',
	'prospecting.company',
	'prospecting.countries',
	'prospecting.departments',
	'prospecting.domain',
	'prospecting.fetchContacts',
	'prospecting.fetchProgress',
	'prospecting.fetchedSearches',
	'prospecting.findEmails',
	'prospecting.getContacts',
	'prospecting.headCounts',
	'prospecting.industries',
	'prospecting.jobTitle',
	'prospecting.keywords',
	'prospecting.levels',
	'prospecting.recentSearches',
	'prospecting.replyAnalytics',
	'prospecting.revenue',
	'prospecting.reviewContacts',
	'prospecting.saveSearch',
	'prospecting.savedSearches',
	'prospecting.searchAnalytics',
	'prospecting.searchContacts',
	'prospecting.states',
	'prospecting.subIndustries',
	'prospecting.topup',
	'prospecting.updateFetchedLead',
	'prospecting.updateSavedSearch',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.disableSigning',
	'webhooks.enableSigning',
	'webhooks.eventLogs',
	'webhooks.get',
	'webhooks.listDeliveries',
	'webhooks.listEventTypes',
	'webhooks.test',
	'webhooks.update',
] as const;

export type SmartleadOperationId = (typeof SMARTLEAD_OPERATION_IDS)[number];

export type SmartleadOperationInputs = {
	'account.get': Record<string, never>;
	'account.getKeyInfo': Record<string, never>;
	'account.sendSingleEmail': {
		/** Recipient email address */
		to: string;
		/** Email subject line */
		subject: string;
		/** Email body content (HTML or plain text) */
		body: string;
		/** Sender email address. Either `fromEmail` or `fromEmailId` is required */
		fromEmail?: string;
		/** ID of the sender email account. Either `fromEmail` or `fromEmailId` is required */
		fromEmailId?: number;
		/** Display name for the sender (optional) */
		fromName?: string;
		/** Reply-to email address (optional) */
		replyTo?: string;
		/** Array of attachment objects (optional). Each attachment requires: - `filename` (string): Name of the file - `content` (string): Base64-encoded file content - `mimeType` (string): MIME type of the file (e.g., "application/pdf") */
		attachments?: Array<{
			filename: string;
			content: string;
			mimeType: string;
		}>;
	};
	'analytics.campaignList': {
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
	};
	'analytics.campaignPerformance': {
		/** Start date in YYYY-MM-DD format */
		start_date: string;
		/** End date in YYYY-MM-DD format */
		end_date: string;
		/** Timezone string (e.g. "America/New_York"), optional */
		timezone?: string;
		/** Comma-separated client IDs (optional) Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs (optional) Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Max number of results to return (optional) */
		limit?: string;
		/** Pagination offset (optional) */
		offset?: string;
		/** Set to "true" to return full data set (optional) */
		full_data?: string;
	};
	'analytics.campaignResponseStats': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Set to "true" to return full data set */
		full_data?: string;
		/** Up to 10 comma-separated campaign tag IDs (each 1 to 2147483647); limits the stats to campaigns with these tags */
		campaignTagId?: string;
	};
	'analytics.campaignStatusStats': {
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
	};
	'analytics.clientList': {
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
	};
	'analytics.clientPerformance': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Filter value for client results */
		filter?: string;
		/** Set to "true" to return full data set */
		full_data?: string;
		/** Max number of results to return */
		limit?: string;
		/** Pagination offset */
		offset?: string;
	};
	'analytics.dayWisePositiveReply': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
	};
	'analytics.dayWisePositiveSentTime': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
	};
	'analytics.dayWiseSentTime': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Up to 10 comma-separated campaign tag IDs (each 1 to 2147483647); limits the stats to campaigns with these tags */
		campaignTagId?: string;
	};
	'analytics.dayWiseStats': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Up to 10 comma-separated campaign tag IDs (each 1 to 2147483647); limits the stats to campaigns with these tags */
		campaignTagId?: string;
	};
	'analytics.domainWiseHealth': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Set to "true" to return full data set */
		full_data?: string;
		/** Max number of results to return */
		limit?: string;
		/** Pagination offset */
		offset?: string;
	};
	'analytics.emailWiseHealth': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Set to "true" to return full data set */
		full_data?: string;
		/** Max number of results to return */
		limit?: string;
		/** Pagination offset */
		offset?: string;
		/** Set to "true" or "false" to filter by bounce status */
		is_bounced?: boolean;
	};
	'analytics.followupReplyRate': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Up to 10 comma-separated campaign tag IDs (each 1 to 2147483647); limits the stats to campaigns with these tags */
		campaignTagId?: string;
	};
	'analytics.leadCategoryResponse': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
	};
	'analytics.leadStats': {
		/** Start date in YYYY-MM-DD format */
		start_date: string;
		/** End date in YYYY-MM-DD format */
		end_date: string;
		/** Timezone string (e.g. "America/New_York"), optional */
		timezone?: string;
		/** Comma-separated client IDs (optional) Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs (optional) Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
	};
	'analytics.leadToReplyTime': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Up to 10 comma-separated campaign tag IDs (each 1 to 2147483647); limits the stats to campaigns with these tags */
		campaignTagId?: string;
	};
	'analytics.leadsForFirstReply': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Up to 10 comma-separated campaign tag IDs (each 1 to 2147483647); limits the stats to campaigns with these tags */
		campaignTagId?: string;
	};
	'analytics.mailboxHealth': {
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
	};
	'analytics.monthWiseClientCount': {
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
	};
	'analytics.overview': {
		/** Start date in YYYY-MM-DD format */
		start_date: string;
		/** End date in YYYY-MM-DD format */
		end_date: string;
		/** Timezone string (e.g. "America/New_York"), optional */
		timezone?: string;
		/** Comma-separated client IDs (optional) Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs (optional) Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Set to "true" to filter for agency accounts (optional) */
		is_agency?: string;
		/** Set to "true" to return full data set (optional) */
		full_data?: string;
		/** Up to 10 comma-separated campaign tag IDs (each 1 to 2147483647); limits the stats to campaigns with these tags */
		campaignTagId?: string;
	};
	'analytics.providerPerformance': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Set to "true" to return full data set */
		full_data?: string;
	};
	'analytics.teamBoardStats': {
		/** Start date (YYYY-MM-DD format) */
		start_date: string;
		/** End date (YYYY-MM-DD format) */
		end_date: string;
		/** IANA timezone string (e.g., "America/New_York") */
		timezone?: string;
		/** Comma-separated client IDs Comma-separated, at most 50 IDs. */
		client_ids?: string;
		/** Comma-separated campaign IDs Comma-separated, at most 100 IDs. */
		campaign_ids?: string;
		/** Set to "true" to return full data set */
		full_data?: string;
	};
	'blockList.add': {
		/** Domains or email addresses to block */
		domain_block_list: Array<string>;
		/** Associate the entries with this client */
		client_id?: number | null;
	};
	'blockList.delete': {
		/** ID of the block list entry to delete */
		id: number;
	};
	'blockList.deleteMany': {
		/** Block list entry IDs (positive integers, no duplicates). 1 to 1000 IDs. */
		ids: Array<SmartleadJsonValue>;
	};
	'blockList.export': {
		/** Only entries assigned to this client. Leave it out for every entry in your account. */
		filter_client_id?: number;
		/** Entries per page, 1 to 5000 */
		limit?: number;
		/** `next_cursor` from the previous page. Leave it out for the first page. */
		cursor?: string;
	};
	'blockList.list': {
		/** Paging offset */
		offset?: number | null;
		/** Number of records (1-1000) */
		limit?: number | null;
		/** Filter by client ID */
		filter_client_id?: number | null;
		/** Search by email or domain name */
		filter_email_or_domain?: string | null;
		/** Search by email with domain */
		filter_email_with_domain?: string | null;
	};
	'campaignLeads.addMany': {
		/** Campaign ID */
		campaign_id: number;
		/** Array of lead objects, up to 1000 per request */
		lead_list: Array<{
			/** Lead email address (required) */
			email: string;
			/** First name (optional) */
			first_name?: string | null;
			/** Last name (optional) */
			last_name?: string | null;
			/** Company name (optional) */
			company_name?: string | null;
			/** Phone number (optional) */
			phone_number?: string | null;
			/** Website URL (optional) */
			website?: string | null;
			/** Geographic location (optional) */
			location?: string | null;
			/** LinkedIn profile URL (optional) */
			linkedin_profile?: string | null;
			/** Company website (optional) */
			company_url?: string | null;
			/** Custom field key-value pairs (max 200 fields) Example: `{"job_title": "CEO", "industry": "SaaS", "company_size": "50-200"}` */
			custom_fields?: Record<string, SmartleadJsonValue> | null;
		}>;
		/** Array of lead list IDs (if importing from existing lists) */
		lead_list_ids?: Array<number> | null;
		/** Import type (optional) */
		type?: string | null;
		/** Validation and duplicate handling settings */
		settings?: {
			/** Skip global block list validation (default: false) */
			ignore_global_block_list?: boolean | null;
			/** Skip unsubscribe list check (default: false) */
			ignore_unsubscribe_list?: boolean | null;
			/** Allow leads that exist in other campaigns (default: false) */
			ignore_duplicate_leads_in_other_campaign?: boolean | null;
			/** Skip community bounce list validation (default: false) */
			ignore_community_bounce_list?: boolean | null;
			/** Add an `emailToLeadIdMap` object to the response: `newlyAddedLeads`, `existingLeads` and `existingLeadsInOtherCampaigns`, each mapping email to lead ID */
			return_lead_ids?: boolean | null;
			integration_id?: number | null;
			push_to_integration?: boolean | null;
			integration_filters?: {
				list_id?: (string | number) | null;
				group_name?: string | null;
				field_mappings?: { [key: string]: string } | null;
			} | null;
		} | null;
	};
	'campaignLeads.delete': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID to delete */
		lead_id: number;
	};
	'campaignLeads.deleteMany': {
		/** Lead ids (positive integers), 1 to 2000. These are lead ids, not campaign-lead mapping ids. */
		lead_ids: Array<number>;
		/** Campaign ids (positive integers) to remove the leads from, 1 to 100. */
		campaign_ids: Array<number>;
		/** `true` returns the counts that a real run would produce and changes nothing. */
		dry_run?: boolean;
	};
	'campaignLeads.list': {
		/** Campaign ID */
		campaign_id: number;
		/** Pagination offset (minimum 0) */
		offset?: number;
		/** Records per page (minimum 1, maximum 100) */
		limit?: number;
		/** Filter leads created after this date (ISO 8601 format) */
		created_at_gt?: string;
		/** Filter leads with last email sent after this date (ISO 8601 format) */
		last_sent_time_gt?: string;
		/** Filter by last event time (ISO 8601 format) */
		event_time_gt?: string;
		/** Lead status filter Valid values: - `STARTED` - Lead added, sequence not started - `INPROGRESS` - Currently in sequence - `COMPLETED` - Sequence completed - `PAUSED` - Lead paused - `STOPPED` - Lead stopped */
		status?: 'STARTED' | 'INPROGRESS' | 'COMPLETED' | 'PAUSED' | 'STOPPED';
		/** Filter by specific category ID */
		lead_category_id?: number;
		/** Filter by email engagement status Valid values: - `is_opened` - Email was opened - `is_clicked` - Link was clicked - `is_bounced` - Email bounced - `is_replied` - Lead replied - `is_unsubscribed` - Lead unsubscribed - `is_spam` - Marked as spam - `is_accepted` - Email accepted by server -… */
		emailStatus?:
			| 'is_opened'
			| 'is_clicked'
			| 'is_bounced'
			| 'is_replied'
			| 'is_unsubscribed'
			| 'is_accepted'
			| 'not_replied'
			| 'is_sender_bounced';
	};
	'campaignLeads.listMessageHistory': {
		/** Campaign ID */
		campaign_id: number;
		/** Filter messages after this timestamp */
		event_time_gt?: string;
		/** Array of lead IDs (nullable - if null, returns for all leads) */
		lead_ids?: Array<number> | null;
	};
	'campaignLeads.pause': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID to pause */
		lead_id: number;
	};
	'campaignLeads.resume': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID to resume */
		lead_id: number;
		/** Optional delay in days before resuming (nullable) */
		resume_lead_with_delay_days?: number | null;
	};
	'campaignLeads.update': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID */
		lead_id: number;
		/** Lead email address */
		email: string;
		/** First name */
		first_name?: string | null;
		/** Last name */
		last_name?: string | null;
		/** Company name */
		company_name?: string | null;
		/** Phone number */
		phone_number?: string | null;
		/** Website URL */
		website?: string | null;
		/** Geographic location */
		location?: string | null;
		/** LinkedIn profile URL */
		linkedin_profile?: string | null;
		/** Company website */
		company_url?: string | null;
		/** Custom field key-value pairs (max 200 fields) */
		custom_fields?: Record<string, SmartleadJsonValue> | null;
	};
	'campaignStats.get': {
		/** Campaign ID */
		campaign_id: number;
		/** List offset */
		offset?: number;
		/** Max number of stats to return (max 1000) */
		limit?: number;
		/** Single sequence number (min: 1, max: 20) */
		email_sequence_number?: number;
		/** Filter by email status. Possible values: `opened`, `clicked`, `replied`, `unsubscribed`, `bounced` */
		email_status?:
			| 'opened'
			| 'clicked'
			| 'replied'
			| 'unsubscribed'
			| 'bounced';
		/** Filters campaign stats with sent time greater than this date. Format: `2023-10-16 10:33:02.000Z` */
		sent_time_start_date?: string;
		/** Filters campaign stats with sent time less than this date. Format: `2023-10-16 10:33:02.000Z` */
		sent_time_end_date?: string;
	};
	'campaignStats.getByDateRange': {
		/** The ID of the campaign */
		campaign_id: number;
		/** Start date in YYYY-MM-DD format */
		start_date: string;
		/** End date in YYYY-MM-DD format */
		end_date: string;
		/** IANA timezone string (e.g. "America/New_York") */
		time_zone?: string;
	};
	'campaignStats.leadStatistics': {
		/** The ID of the campaign */
		campaign_id: number;
		/** The number of leads you want to fetch in one go (optional, max 100) */
		limit?: number;
		/** Replied/Sent at date in YYYY-MM-DD format. If you want to filter by when the last event for the lead was received by. This can be a reply event, send event etc (optional) */
		event_time_gt?: string;
		/** Used to paginate lead data (optional) */
		offset?: number;
	};
	'campaignStats.mailboxStatistics': {
		/** The ID of the campaign */
		campaign_id: number;
		/** The ID of your client if this campaign is client specific */
		client_id?: number;
		/** Pagination offset */
		offset?: number;
		/** Number of results to return. Min 1, max 20. */
		limit?: number;
		/** Start date for filtering in YYYY-MM-DD format. Both start_date and end_date must be provided, otherwise data will be for the full campaign length. */
		start_date?: string;
		/** End date for filtering in YYYY-MM-DD format. Both start_date and end_date must be provided, otherwise data will be for the full campaign length. */
		end_date?: string;
		/** The campaign timezone, e.g. `America/Los_Angeles`. Same format as shown in your campaign UI next to the date filter. */
		time_zone?: string;
	};
	'campaignStats.sequenceAnalytics': {
		/** The campaign ID */
		campaign_id: number;
		/** Start of the reporting window, ISO 8601 (e.g. `2026-09-01T00:00:00.000Z`). */
		start_date: string;
		/** End of the reporting window, ISO 8601 (e.g. `2026-09-30T23:59:59.999Z`). */
		end_date: string;
		/** IANA timezone used to bucket the dates, e.g. `America/New_York`. Defaults to `UTC`. */
		time_zone?: string;
	};
	'campaignStats.topLevel': {
		/** Campaign ID */
		campaign_id: number;
	};
	'campaignStats.topLevelByDate': {
		/** The ID of the campaign */
		campaign_id: number;
		/** Start date in YYYY-MM-DD format */
		start_date: string;
		/** End date in YYYY-MM-DD format */
		end_date: string;
	};
	'campaignWebhooks.delete': {
		/** Campaign ID */
		campaign_id: number;
		/** ID of the campaign webhook to delete */
		id: number;
	};
	'campaigns.addEmailAccounts': {
		/** The campaign ID */
		campaign_id: number;
		max_limit?: boolean;
		/** Array of email account IDs to add to the campaign Example: `[456, 457, 458]` */
		email_account_ids: Array<number>;
		auto_adjust_warmup?: boolean | null;
	};
	'campaigns.addEmailAccountsByTag': {
		/** The campaign ID */
		campaign_id: number;
		/** Tag IDs to expand. Every mailbox on your account carrying any of these tags is attached. **Between 1 and 5 tags per call.** Only tags you own are accepted - passing a tag ID belonging to another account returns `400`. A tag you own that has no mailboxes is not an error: it returns `200` with… */
		tag_ids: Array<number>;
		/** When `true`, tagged mailboxes that are not fully connected (`is_smtp_success` and `is_imap_success` both true) are skipped instead of attached. The number skipped is returned as `tag_resolution.skipped_disconnected_count`. The default is `false` so that attaching by tag behaves exactly like… */
		only_connected?: boolean;
		/** When `true`, enables warmup auto-adjust on the mailboxes that were attached. */
		auto_adjust_warmup?: boolean | null;
	};
	'campaigns.addTags': {
		/** Campaign IDs to tag. 1–100 positive integers. */
		campaignIds: Array<number>;
		/** Tag IDs to attach. 1–100 positive integers. */
		tagIds: Array<number>;
	};
	'campaigns.allLeadsActivities': {
		/** Pagination offset (min 0) */
		offset?: number;
		/** Records per page (min 1, max 1000) */
		limit?: number;
		/** Filter activities from this date (ISO 8601) */
		event_time_from?: string;
		/** Filter activities until this date (ISO 8601) */
		event_time_to?: string;
	};
	'campaigns.assignClient': {
		/** Campaign ID */
		campaignId: number;
		/** Client ID to assign. Use `null` to remove the campaign's client. */
		clientId?: number | null;
		/** When `true` and `clientId` is set, the client's DNC (block list) is applied to the campaign */
		applyClientDNC?: boolean | null;
	};
	'campaigns.bulkUpdateStatus': {
		/** Campaign IDs (positive integers, no duplicates). 1 to 100 IDs. */
		campaign_ids: Array<SmartleadJsonValue>;
		/** `PAUSED` to pause, `STOPPED` to stop. Any other value returns 400 and changes nothing. */
		status: string;
	};
	'campaigns.create': {
		/** Campaign name. If not provided, defaults to "Untitled Campaign". Can be changed later via update settings. */
		name?: string | null;
		/** Associate campaign with a specific client (for agency/white-label accounts). If not provided and user has client_id, automatically uses that value. */
		client_id?: number | null;
	};
	'campaigns.createPromptTemplate': {
		/** Campaign ID */
		campaign_id: number;
		/** The categorisation prompt (at least 1 character) */
		prompt_content: string;
		/** Lead category IDs the AI can assign to replies. Get IDs from [Get Lead Categories](/api-reference/leads/categories). */
		categories: Array<number>;
	};
	'campaigns.createSubsequence': {
		/** ID of the parent campaign this subsequence belongs to */
		parent_campaign_id: number;
		/** Name for the subsequence campaign. Defaults to `"Untitled Subsequence"` if not provided. */
		name?: string | null;
		/** Array of trigger conditions that move a lead into this subsequence. Pass `[]` to create a subsequence with no conditions. */
		conditionEvents?: Array<{
			/** The trigger event type. Must be one of: - `OPEN_AN_EMAIL` — Lead opened an email - `CLICK_ON_AN_EMAIL_LINK` — Lead clicked a link in an email - `REPLY_AN_EMAIL` — Lead replied to an email - `REPLY_MESSAGE_BODY_TEXT` — Lead replied with specific text in the body - `CATEGORY` — Lead was… */
			eventType:
				| 'OPEN_AN_EMAIL'
				| 'CLICK_ON_AN_EMAIL_LINK'
				| 'REPLY_AN_EMAIL'
				| 'REPLY_MESSAGE_BODY_TEXT'
				| 'CATEGORY';
			/** Category ID. Required when `eventType` is `CATEGORY`. */
			categoryId?: number | null;
			/** Text to match in the reply body. Used when `eventType` is `REPLY_MESSAGE_BODY_TEXT`. */
			text?: string | null;
			/** Optional sub-type for the event. */
			eventSubType?: string | null;
			id?: number | null;
		}> | null;
		/** Client ID (for agency/white-label accounts) */
		client_id?: number | null;
		custom_fields_map?: Record<string, SmartleadJsonValue> | null;
		email_field_added?: Record<string, SmartleadJsonValue> | null;
		delayForNewLeads?: number | null;
		stopLeadOnParentCampaignReply?: boolean | null;
	};
	'campaigns.delete': {
		/** The ID of the campaign to delete */
		campaign_id: number;
	};
	'campaigns.diagnostics': {
		/** Campaign ID (positive integer) */
		campaignId: number;
	};
	'campaigns.duplicate': {
		/** ID of the campaign to duplicate */
		campaign_id: number;
		/** Whether to also duplicate sub-sequences (conditional follow-up sequences) attached to the campaign. Defaults to `false` if not provided. */
		duplicate_sub_sequence?: boolean;
		/** Whether to retain the same client association on the duplicated campaign. Useful for agency accounts that want the copy assigned to the same client. Defaults to `false` if not provided. */
		duplicate_client_label?: boolean;
	};
	'campaigns.exportLeads': {
		/** Campaign ID */
		campaign_id: number;
	};
	'campaigns.get': {
		/** The ID of the campaign to retrieve */
		campaign_id: number;
		/** Include campaign tags in the response */
		include_tags?: boolean;
	};
	'campaigns.getEmailAccounts': {
		/** The campaign ID */
		campaign_id: number;
		/** Include email account tags in response */
		include_tags?: boolean;
	};
	'campaigns.getLeadHistory': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID */
		lead_id: number;
		/** Filter messages after this timestamp (ISO 8601) */
		event_time_gt?: string;
		/** Include plain text version of emails */
		show_plain_text_response?: boolean;
	};
	'campaigns.getPromptTemplate': {
		/** Campaign ID */
		campaign_id: number;
	};
	'campaigns.getSequences': {
		/** The campaign ID */
		campaign_id: number;
	};
	'campaigns.getWebhookSummary': {
		/** Campaign ID */
		campaignId: number;
		/** Start date in ISO format (e.g. `2024-01-01T00:00:00.000Z`) */
		fromTime: string;
		/** End date in ISO format (e.g. `2024-01-31T23:59:59.999Z`) */
		toTime: string;
	};
	'campaigns.getWebhooks': {
		/** Campaign ID */
		campaign_id: number;
	};
	'campaigns.list': {
		/** Filter campaigns by specific client ID */
		client_id?: number | string;
		/** Include campaign tags in the response */
		include_tags?: boolean;
		/** Return only campaigns whose name matches this text */
		name?: string;
		/** Return only campaigns with this status */
		status?:
			| 'ACTIVE'
			| 'PAUSED'
			| 'DRAFTED'
			| 'COMPLETED'
			| 'STOPPED'
			| 'ARCHIVED';
		/** Maximum number of campaigns to return (1-100). Without limit every campaign is returned. */
		limit?: number;
		/** Number of campaigns to skip (for paging) */
		offset?: number;
	};
	'campaigns.markLeadComplete': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead map ID (campaign_lead_map_id from other endpoints) */
		lead_map_id: number;
	};
	'campaigns.reallocateMailboxes': {
		/** The campaign ID */
		campaign_id: number;
		/** **Optional.** Only move leads that are on these email accounts. 1 to 100 unique email account IDs. Every ID must be an account that is **no longer attached** to the campaign, otherwise the request fails with `400`. Omit this field (or send an empty body `{}`) to move leads off **all** removed… */
		from_email_account_ids?: Array<number>;
	};
	'campaigns.removeEmailAccounts': {
		/** The campaign ID */
		campaign_id: number;
		/** Array of email account IDs to remove Example: `[456, 457]` */
		email_account_ids: Array<number>;
	};
	'campaigns.removeTags': {
		/** Campaign IDs to untag. 1–100 positive integers. */
		campaignIds: Array<number>;
		/** Tag IDs to detach. 1–100 positive integers. */
		tagIds: Array<number>;
	};
	'campaigns.replyEmailThread': {
		/** Campaign ID */
		campaign_id: number;
		/** Email statistics ID of the message to reply to */
		email_stats_id: string;
		/** Reply email body content */
		email_body: string;
		/** Recipient email (optional, defaults to lead email) */
		to_email?: string | null;
		/** Recipient first name */
		to_first_name?: string | null;
		/** Recipient last name */
		to_last_name?: string | null;
		/** Schedule reply for later (ISO 8601) */
		scheduled_time?: string | null;
		/** Message ID being replied to */
		reply_message_id?: string | null;
		/** Original email body (for context) */
		reply_email_body?: string | null;
		/** Original email timestamp */
		reply_email_time?: string | null;
		/** CC recipients (comma-separated) */
		cc?: string | null;
		/** BCC recipients (comma-separated) */
		bcc?: string | null;
		/** Scheduling condition */
		schedule_condition?: string | null;
		/** Include email signature */
		add_signature?: boolean | null;
		/** Sequence type */
		seq_type?: string | null;
		/** File attachments */
		attachments?: Array<{
			/** File name */
			file_name?: string | null;
			/** File URL */
			file_url: string;
			/** MIME type */
			file_type?: string | null;
			/** File size in bytes */
			file_size?: number | null;
		}> | null;
	};
	'campaigns.retriggerWebhooks': {
		/** Campaign ID */
		campaignId: number;
		/** Start date in ISO format (e.g. `2024-01-01T00:00:00.000Z`) */
		fromTime: string;
		/** End date in ISO format (e.g. `2024-01-31T23:59:59.999Z`) */
		toTime: string;
	};
	'campaigns.saveWebhooks': {
		/** Campaign ID */
		campaign_id: number;
		/** Webhook ID (null for new webhook, number to update existing) */
		id?: number | null;
		/** Webhook name for identification */
		name: string;
		/** http(s) URL that receives the webhook POST */
		webhook_url: string;
		/** Events that trigger the webhook */
		event_types: Array<
			| 'EMAIL_SENT'
			| 'FIRST_EMAIL_SENT'
			| 'EMAIL_OPEN'
			| 'EMAIL_LINK_CLICK'
			| 'EMAIL_REPLY'
			| 'LEAD_UNSUBSCRIBED'
			| 'LEAD_CATEGORY_UPDATED'
			| 'EMAIL_ACCOUNT_DISCONNECTED'
			| 'LINKEDIN_DISCONNECTED'
			| 'EMAIL_BOUNCE'
			| 'CAMPAIGN_STATUS_CHANGED'
			| 'UNTRACKED_REPLIES'
			| 'MANUAL_STEP_REACHED'
			| 'MANUAL_REPLY_SENT'
		>;
		/** Lead category names (for example `Interested`). Used with `LEAD_CATEGORY_UPDATED`. An unknown name returns 400 `Invalid category - `. */
		categories?: Array<string> | null;
	};
	'campaigns.searchLeads': {
		/** Campaign ID */
		campaignId: number;
		/** Text search on the lead's email, first name and last name. The text is split on spaces, and every word must match (case-insensitive, partial match) at least one of those fields. For example, `"Doe John"` matches first name John and last name Doe. */
		searchText?: string;
		/** Number of leads to return (minimum: 1, maximum: 100) */
		limit?: number;
		/** Cursor: the `lastSeenEclmId` from the previous page */
		lastSeenLeadId?: number;
		/** ISO date. Second half of the cursor, used with `lastSeenLeadId` when `fieldSet` is `active_table` and `statusFilter` is `replied` (those results are sorted by latest reply time) */
		lastSeenReplyTime?: string;
		/** Lead statuses. Valid values: `STARTED`, `INPROGRESS`, `COMPLETED`, `STOPPED`, `PAUSED`, `BLOCKED` */
		leadStatuses?: Array<
			'STARTED' | 'INPROGRESS' | 'COMPLETED' | 'STOPPED' | 'PAUSED' | 'BLOCKED'
		>;
		/** Email statuses. Valid values: `is_opened`, `is_clicked`, `is_bounced`, `is_replied`, `is_unsubscribed`, `is_accepted`, `not_replied`, `is_sender_bounced`, `got_reply` */
		emailStatuses?: Array<
			| 'is_opened'
			| 'is_clicked'
			| 'is_bounced'
			| 'is_replied'
			| 'is_unsubscribed'
			| 'is_accepted'
			| 'not_replied'
			| 'is_sender_bounced'
			| 'got_reply'
		>;
		/** Lead category IDs. Include `-1` to also match leads with no category. */
		leadCategoryIds?: Array<number>;
		/** Only leads with no lead category */
		leadCategoryIsNull?: boolean;
		/** Email account IDs the leads are assigned to */
		emailAccountIds?: Array<number>;
		/** ESP domain types (integers 0–2) */
		espDomainTypes?: Array<number>;
		/** Segment types (integers 0–10) */
		segTypes?: Array<number>;
		/** Sequence step numbers (1–999) */
		sequenceNumbers?: Array<number>;
		/** Sequence IDs */
		sequenceIds?: Array<number>;
		/** Sequence variant IDs */
		seqVariantIds?: Array<number>;
		/** `MANUAL` or `AUTO` */
		seqScheduleType?: 'MANUAL' | 'AUTO';
		/** Status tab, matching the keys returned by `GET /campaigns/{campaign_id}/lead-status-summary`: `all`, `active`, `replied`, `failed`, `scheduled`, `manual_followups`, `completed`, `paused` */
		statusFilter?:
			| 'all'
			| 'active'
			| 'replied'
			| 'failed'
			| 'scheduled'
			| 'manual_followups'
			| 'completed'
			| 'paused';
		/** Fields returned per lead: `drafted_table` (compact) or `active_table` (full, including category, stats and `mappingExists`) */
		fieldSet?: 'active_table' | 'drafted_table';
		/** Email addresses (max 320 characters each) */
		deletedEmailAddresses?: Array<string>;
		/** Filter leads for manual completion */
		filterLeadsForManualCompletion?: boolean;
		/** Manual sequence IDs, used with `filterLeadsForManualCompletion` */
		filterManualSeqIds?: Array<number>;
		/** Include sender-bounced leads */
		includeSenderBounce?: boolean;
	};
	'campaigns.sendTestEmail': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID to use for personalization variables */
		leadId: number;
		/** Which sequence to test (1, 2, 3, etc.) */
		sequenceNumber: number;
		/** Specific email account to send from (optional) */
		selectedEmailAccountId?: number | null;
		/** Custom recipient email (if different from lead's email) */
		customEmailAddress?: string | null;
	};
	'campaigns.unsubscribeLead': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID to unsubscribe */
		lead_id: number;
	};
	'campaigns.updateFolder': {
		/** Campaign IDs to move (1–200 positive integers) */
		campaign_ids: Array<number>;
		/** Target folder ID. Use `null` to remove the campaigns from their current folder. */
		folder_id: number | null;
	};
	'campaigns.updateLeadCategory': {
		/** Campaign ID */
		campaign_id: number;
		/** Lead ID */
		lead_id: number;
		/** Category ID to assign (use `null` to remove category) */
		category_id?: number | null;
		/** Pause the lead after categorizing */
		pause_lead?: boolean;
	};
	'campaigns.updateLeadEmailAccount': {
		/** New email account ID to use */
		email_account_id: number;
		/** Campaign ID */
		email_campaign_id: number;
		/** Lead ID */
		email_lead_id: number;
		/** Force override even if lead has specific account assigned */
		override_lead_email_account?: boolean | null;
	};
	'campaigns.updatePromptTemplate': {
		/** Campaign ID */
		campaign_id: number;
		/** Prompt template ID */
		template_id: number;
		/** The categorisation prompt (at least 1 character) */
		prompt_content?: string;
		/** Lead category IDs the AI can assign to replies (replaces the current list) */
		categories?: Array<number>;
		/** Whether the template is active */
		is_active?: boolean;
	};
	'campaigns.updateSchedule': {
		/** The ID of the campaign to update */
		campaign_id: number;
		/** IANA timezone, for example "America/New_York" */
		timezone: string;
		/** Days to send on: 0 = Sunday ... 6 = Saturday */
		days_of_the_week: Array<number>;
		/** Start of the sending window, 24-hour HH:mm, for example "09:00" */
		start_hour: string;
		/** End of the sending window, 24-hour HH:mm, for example "17:00" */
		end_hour: string;
		/** Minimum minutes between two emails from the campaign (3 or more) */
		min_time_btw_emails: number;
		/** Maximum number of new leads contacted per day */
		max_new_leads_per_day: number;
		/** ISO 8601 date-time to start sending from; null to start right away */
		schedule_start_time?: string | null;
	};
	'campaigns.updateSequences': {
		/** The campaign ID */
		campaign_id: number;
		/** Array of sequence objects */
		sequences: Array<{
			/** Sequence ID (null for new, number for update) */
			id?: number | null;
			/** Sequence position (1, 2, 3, etc.) */
			seq_number: number;
			/** Email subject line (can include {{variables}}) */
			subject?: string | null;
			/** Email content (supports HTML and {{variables}}) */
			email_body?: string | null;
			/** Delay configuration */
			seq_delay_details: {
				/** Days to wait before sending. Delays are set in days only: there is no hours or minutes field, and `delay_in_hours` is rejected with a 400. */
				delay_in_days?: number;
				delayInDays?: number;
			};
			seq_type?: 'EMAIL' | 'MANUAL' | null;
			variant_distribution_type?:
				| 'MANUAL_EQUAL'
				| 'MANUAL_PERCENTAGE'
				| 'AI_EQUAL'
				| null;
			lead_distribution_percentage?: number | null;
			winning_metric_property?: string | null;
			/** A/B variants of this step */
			seq_variants?: Array<{
				id?: number | null;
				subject?: string | null;
				email_body: string;
				variant_label: string;
				variant_distribution_percentage?: number | null;
				is_deleted?: boolean | null;
			}> | null;
		}>;
	};
	'campaigns.updateSettings': {
		/** The ID of the campaign to update */
		campaign_id: number;
		/** Campaign name */
		name?: string | null;
		/** Email tracking configuration. Pass an array of string values to disable specific tracking. Allowed values: `DONT_TRACK_EMAIL_OPEN`, `DONT_TRACK_LINK_CLICK`, `DONT_TRACK_REPLY_TO_AN_EMAIL`. Pass an empty array `[]` to enable all tracking. */
		track_settings?: Array<
			| 'DONT_TRACK_EMAIL_OPEN'
			| 'DONT_TRACK_LINK_CLICK'
			| 'DONT_TRACK_REPLY_TO_AN_EMAIL'
			| 'DONT_EMAIL_OPEN'
			| 'DONT_LINK_CLICK'
			| 'DONT_REPLY_TO_AN_EMAIL'
		> | null;
		/** When to stop emailing a lead. Allowed values: `REPLY_TO_AN_EMAIL`, `CLICK_ON_A_LINK`, `OPEN_AN_EMAIL` */
		stop_lead_settings?:
			| 'REPLY_TO_AN_EMAIL'
			| 'CLICK_ON_A_LINK'
			| 'OPEN_AN_EMAIL'
			| null;
		/** Unsubscribe text to append to emails */
		unsubscribe_text?: string | null;
		/** Send emails as plain text (no HTML) */
		send_as_plain_text?: boolean | null;
		/** Force convert all emails to plain text */
		force_plain_text?: boolean | null;
		/** Follow-up percentage (0-100) */
		follow_up_percentage?: number | null;
		/** Client ID. Leave as null if not needed */
		client_id?: number | null;
		/** Use AI to match leads with best email accounts */
		enable_ai_esp_matching?: boolean | null;
		/** Company-level auto-pause: when a lead replies, pause the other leads in this campaign with the same company email domain. Personal domains (gmail.com, outlook.com, yahoo.com and similar) are never matched. */
		auto_pause_domain_leads_on_reply?: boolean | null;
		/** Which replies trigger company-level auto-pause. Applies only when `auto_pause_domain_leads_on_reply` is on. Send `null` to pause on any reply (except Out of Office replies, when Out of Office is one of the campaign's AI categories). This is the default. The reply's category is its lead category… */
		auto_pause_domain_leads_reply_categories?: {
			/** Lead category ids that pause the company. Get ids from [Fetch Lead Categories](/api-reference/leads/categories). Unique positive integers, at most 100. The Out of Office category is rejected. Can be empty when `include_uncategorised` is `true`. */
			category_ids: Array<number>;
			/** Also pause when the reply has no category (for example, AI categorisation is off or the AI could not match a category). */
			include_uncategorised: boolean;
		} | null;
		/** Ignore SmartSenders mailbox sending limit */
		ignore_ss_mailbox_sending_limit?: boolean | null;
		/** Bounce auto-pause threshold */
		bounce_autopause_threshold?: string | null;
		/** Enable domain-level rate limiting */
		domain_level_rate_limit?: boolean | null;
		/** Out of office detection configuration */
		out_of_office_detection_settings?: {
			/** When true, out-of-office responses are not counted as replies and will not stop the sequence */
			ignoreOOOasReply?: boolean | null;
			/** Automatically reactivate leads after their out-of-office period ends */
			autoReactivateOOO?: boolean | null;
			/** Number of days to wait before reactivating a lead after an out-of-office response */
			reactivateOOOwithDelay?: number | null;
			/** Automatically categorize out-of-office replies using AI */
			autoCategorizeOOO?: boolean | null;
		} | null;
		/** Add an unsubscribe tag to outgoing emails */
		add_unsubscribe_tag?: boolean | null;
		/** AI categorisation options */
		ai_categorisation_options?: Array<number> | null;
	};
	'campaigns.updateSpintaxDistribution': {
		/** Campaign ID */
		campaignId: number;
		/** Spintax distribution mode. Valid values: - `1` - Incremental - `2` - Random */
		spintaxDistributionMode: 1 | 2;
	};
	'campaigns.updateStatus': {
		/** The ID of the campaign to update */
		campaign_id: number;
		/** New campaign status Valid values (from API_EMAIL_CAMPAIGN_STATUS): - `START` - Start or resume campaign (not "ACTIVE") - `PAUSED` - Temporarily pause sending - `STOPPED` - Permanently stop campaign - `ARCHIVED` - Archive the campaign Note: Use "START" not "ACTIVE" when activating a campaign */
		status: 'START' | 'PAUSED' | 'STOPPED' | 'ARCHIVED' | 'ACTIVE' | 'PAUSE';
	};
	'campaigns.updateTeamMember': {
		/** Campaign ID */
		campaign_id: number;
		/** Team member ID to assign (use `null` to unassign) */
		teamMemberId: number | null;
	};
	'clients.createApiKey': {
		/** The ID of the client to create the API key for */
		clientId: number;
		/** A descriptive name for the API key. Must match pattern: letters, numbers, spaces, hyphens, and underscores only. */
		keyName: string;
	};
	'clients.createCodeIntegration': {
		/** Client ID */
		client_id: number;
		/** Snippet name (1–255 characters) */
		snippet_name: string;
		/** Snippet code (at least 1 character) */
		snippet_code: string;
	};
	'clients.delete': {
		/** ID of the client to delete. Must belong to your account. */
		id: number;
		/** Email address of the client you are deleting. It must match the email of the client with this `id` on your account (case-insensitive). This guards against deleting the wrong client: on a mismatch the request returns `400` and nothing is deleted. */
		confirm_email: string;
		/** Also reduce your paid client add-on subscription by one seat. Ignored for accounts with grandfathered whitelabel pricing. Rejected with `406` if it would take you below the clients included free in your plan. */
		downgradeClientAddOn?: boolean;
	};
	'clients.deleteApiKey': {
		/** The ID of the API key to delete */
		id: number;
	};
	'clients.get': {
		/** Client ID */
		id: number;
		/** Include `client_permissions` */
		includePermissions?: boolean;
		/** Include `user_client_credit` */
		includeCredits?: boolean;
		/** Include `client_code_integrations` */
		includeCodeIntegrations?: boolean;
		/** Include `user` (your account's whitelabel details) */
		includeWhitelabel?: boolean;
	};
	'clients.list': Record<string, never>;
	'clients.listApiKeys': {
		/** Filter by client ID */
		clientId?: number;
		/** Filter by key status */
		status?: 'active' | 'inactive';
		/** Filter by key name (partial match) */
		keyName?: string;
	};
	'clients.resetApiKey': {
		/** The ID of the API key to reset */
		id: number;
	};
	'clients.update': {
		/** The ID of the client to update. This makes the request an update instead of a create. */
		id?: number | null;
		/** Client email address */
		email: string;
		/** Client display name */
		name: string;
		/** New login password for the client */
		password?: string | null;
		/** Base64 encoded logo image */
		logo?: string | null;
		/** URL to the client logo image */
		logo_url?: string | null;
		/** Unique identifier for the client */
		uuid?: string | null;
		/** Array of permission strings */
		permission?: Array<string> | null;
		/** Lead category IDs hidden from the client. The saved list is replaced with the value sent; omitting it clears the client's hidden categories (`[]`). */
		restrictedCategory?: Array<number> | null;
		/** Whether credits are assigned to this client */
		is_credit_assigned?: boolean | null;
		/** Email credits allocated */
		email_credits?: number | null;
		/** Lead credits allocated */
		lead_credits?: number | null;
	};
	'emailAccounts.addOauth': {
		/** Display name for outgoing emails */
		from_name: string;
		/** Email address (must match OAuth account) */
		from_email: string;
		/** Email username (typically same as from_email) */
		username: string;
		/** Provider type. Valid values: `GMAIL`, `OUTLOOK` */
		type: 'GMAIL' | 'OUTLOOK';
		/** OAuth token object obtained from provider */
		token?: {
			/** OAuth scopes granted (e.g., "https://mail.google.com/") */
			scope: string;
			/** Token type, must be `Bearer` */
			token_type: 'Bearer';
			/** OAuth access token */
			access_token?: string;
			/** OAuth refresh token for automatic renewal */
			refresh_token?: string;
			/** Token expiry timestamp (Unix timestamp in milliseconds) */
			expiry_date: number;
			/** OpenID Connect ID token (optional) */
			id_token?: string;
			/** Token expiry ISO string (optional) */
			expiry?: string;
			/** Seconds until token expires (optional) */
			expires_in?: number;
			/** Extended expiry time for Microsoft tokens (optional) */
			ext_expires_in?: number;
		} | null;
		/** Whether to enable email warmup for this account */
		warmup_enabled: boolean;
		/** Whether to use whitelabel OAuth credentials. Must be `true` or `false` */
		use_whitelabel_credentials: true | false;
		/** Email account ID (only for updates, null for new accounts) */
		id?: number | null;
		/** Maximum emails allowed per day (including warmup and campaigns) */
		max_email_per_day?: number;
		/** Custom domain for tracking links */
		custom_tracking_url?: string | null;
		/** BCC email address for all outgoing emails */
		bcc?: string | null;
		/** Minimum time to wait between emails in minutes */
		time_to_wait_in_mins?: number | null;
		/** Email signature HTML */
		signature?: string | null;
		/** Number of warmup emails per day (if warmup_enabled is true) */
		total_warmup_per_day?: number | null;
		/** Daily increase in warmup email count */
		daily_rampup?: number | null;
		/** Target reply rate percentage for warmup */
		reply_rate_percentage?: number | null;
		/** Client ID for multi-tenant accounts */
		client_id?: number | null;
	};
	'emailAccounts.addSmtp': {
		/** Display name for outgoing emails (e.g., "John Doe") */
		from_name: string;
		/** Email address (must be valid email format) */
		from_email: string;
		/** SMTP username (usually the email address) */
		user_name: string;
		/** SMTP password or app-specific password */
		password: string;
		/** SMTP server hostname (e.g., "smtp.gmail.com") */
		smtp_host: string;
		/** SMTP server port (common ports: 587 for TLS, 465 for SSL, 25 for plain) */
		smtp_port: number;
		/** IMAP server hostname (e.g., "imap.gmail.com") */
		imap_host: string;
		/** IMAP server port (common ports: 993 for SSL, 143 for plain) */
		imap_port: number;
		/** Whether to enable email warmup for this account */
		warmup_enabled: boolean;
		/** Email account ID (only for updates, null for new accounts) */
		id?: number | null;
		/** Email provider type. Valid values: `GMAIL`, `OUTLOOK`, `SMTP` */
		type?: 'SMTP' | 'GMAIL' | 'OUTLOOK' | '' | null;
		/** OAuth token object (for Gmail/Outlook OAuth accounts) */
		token?: {
			/** OAuth scope granted */
			scope: string;
			/** OAuth access token */
			access_token?: string;
			/** OAuth refresh token */
			refresh_token?: string;
			/** OAuth ID token */
			id_token?: string;
			/** Token expiry timestamp */
			expiry_date: number;
		} | null;
		/** Custom reply-to email address (if different from from_email) */
		different_reply_to_address?: string | null;
		/** IMAP username (if different from SMTP username) */
		imap_user_name?: string | null;
		/** IMAP password (if different from SMTP password) */
		imap_password?: string | null;
		/** Maximum emails allowed per day (including warmup and campaign emails) */
		max_email_per_day?: number;
		/** Custom domain for tracking links */
		custom_tracking_url?: string | null;
		/** BCC email address for all outgoing emails */
		bcc?: string | null;
		/** Minimum time to wait between emails in minutes */
		time_to_wait_in_mins?: number | null;
		/** Email signature HTML */
		signature?: string | null;
		/** Number of warmup emails to send per day (if warmup_enabled is true) */
		total_warmup_per_day?: number | null;
		/** Daily increase in warmup email count */
		daily_rampup?: number | null;
		/** Target reply rate percentage for warmup emails */
		reply_rate_percentage?: number | null;
		/** Client ID for multi-tenant accounts */
		client_id?: number | null;
		/** Whether the account should be suspended upon creation */
		is_suspended?: boolean | null;
	};
	'emailAccounts.bulkUpdateConfig': {
		/** Email account IDs to update (positive integers, 1–1000 per request) */
		emailAccountIds: Array<number>;
		/** Fields to update (at least one) */
		updateData: {
			/** Maximum campaign emails per day */
			messagePerDay?: number | null;
			/** Minimum gap between campaign emails, in minutes */
			minTimeToWaitInMins?: number | null;
			/** Sender name */
			fromName?: string | null;
			/** Email signature (HTML) */
			signature?: string | null;
			/** Custom tracking domain. `http://` / `https://` is removed and the CNAME and SSL are verified. */
			customTrackingDomain?: string | null;
			/** Warmup status: `ACTIVE` or `INACTIVE`. Accounts whose warmup is blocked are set back to `INACTIVE` when `ACTIVE` is sent. */
			status?: 'ACTIVE' | 'INACTIVE' | '' | null;
			/** Warmup emails per day (1–250). When `warmupMinCount` / `warmupMaxCount` are not sent, they are set to `maxEmailPerDay - 5` (or `maxEmailPerDay` if that is 5 or less) and `maxEmailPerDay`. */
			maxEmailPerDay?: number | null;
			/** Minimum warmup emails per day (1–50). Can't be greater than `warmupMaxCount`, or, when `warmupMaxCount` isn't sent, `maxEmailPerDay`. */
			warmupMinCount?: number | null;
			/** Maximum warmup emails per day (1–250) */
			warmupMaxCount?: number | null;
			/** Warmup reply rate percentage (1–100) */
			replyRate?: number | null;
			/** Enable warmup ramp-up (`true` / `false`) */
			isRampupEnabled?: boolean | null;
			/** Daily ramp-up increase */
			rampupValue?: number | null;
			/** Send warmup emails only on weekdays */
			sendWarmupsOnlyOnWeekdays?: boolean | null;
			/** Automatically adjust warmup volume */
			autoAdjustWarmup?: boolean | null;
			/** Warm up the custom domain tracking link */
			useCustomDomain?: boolean | null;
			/** Warmup key ID (letters, numbers, `_` and `-` only) */
			warmupTagIdentifier?: string | null;
			/** Daily warmup reply limit (8–80) */
			dailyReplyLimit?: number | null;
			/** Tag IDs (at least one). Replaces each account's current tags with this list. To remove tags, use [Remove Tags from Email Accounts](/api-reference/email-account-tags/remove). */
			tags?: Array<number> | null;
			/** Client ID to assign the accounts to */
			clientId?: number | null;
		};
	};
	'emailAccounts.bulkWarmup': {
		/** Email account ids (positive integers, no duplicates). 1 to 1000 ids. */
		email_account_ids: Array<number>;
		/** `true` turns warmup on with `settings`; `false` turns it off (status `INACTIVE`) and ignores `settings`. Must be a real boolean, not the string `"true"`. */
		warmup_enabled: boolean;
		/** Required when `warmup_enabled` is `true`. Fields you leave out use the default shown. */
		settings?: {
			/** Warmup emails per day, 1 to 50. Default 40. */
			total_warmup_per_day?: number;
			/** Ramp up the daily volume gradually. Default `false`. */
			is_rampup_enabled?: boolean;
			/** Daily ramp-up increase, 5 to 20. Used only when `is_rampup_enabled` is `true`. Default 5. */
			daily_rampup?: number;
			/** Warmup reply rate, 20 to 100. Default 20. */
			reply_rate_percentage?: number;
			/** Automatically adjust warmup volume based on performance. Left unchanged when omitted. */
			auto_adjust_warmup?: boolean;
			/** Warm up the account's custom domain tracking link. Left unchanged when omitted. */
			use_custom_domain?: boolean;
			/** Send warmup emails on weekdays only. Left unchanged when omitted. */
			send_warmups_only_on_weekdays?: boolean;
			/** Warmup service key identifier, 5 to 36 characters. Left unchanged when omitted. */
			warmup_key_id?: string;
		};
	};
	'emailAccounts.bulkWarmupStats': {
		/** Email account IDs (positive integers). 1 to 50 IDs. A repeated ID is read once. */
		email_account_ids: Array<SmartleadJsonValue>;
		/** Start of the window, an ISO 8601 date or date-time (for example `2026-11-01` or `2026-11-01T00:00:00Z`). Default: 7 days before `end_date`. */
		start_date?: string;
		/** End of the window, an ISO 8601 date or date-time. Default: now. Must be on or after `start_date` and at most 90 days after it. */
		end_date?: string;
	};
	'emailAccounts.delete': {
		/** The email account ID to delete */
		email_account_id: number;
	};
	'emailAccounts.dnsCheck': {
		/** Email account IDs (positive integers). 1 to 50 IDs. A repeated ID is read once. */
		email_account_ids: Array<SmartleadJsonValue>;
	};
	'emailAccounts.domainDeliverability': {
		/** Sending domain, for example `example.com` (not an email address) */
		domain: string | number;
	};
	'emailAccounts.get': {
		/** The email account ID to retrieve */
		email_account_id: number;
		/** If `true`, includes array of campaign IDs using this email account */
		fetch_campaigns?: boolean;
		fetch_tags?: boolean;
	};
	'emailAccounts.getByEmail': {
		/** The email address to look up, matched against the account's `from_email`. Case-insensitive for addresses stored in lowercase; otherwise pass the address exactly as it appears in `from_email`. */
		email: string;
		/** If `true`, includes array of campaign IDs using this email account */
		fetch_campaigns?: boolean;
		/** If `true`, includes the tags assigned to this email account */
		fetch_tags?: boolean;
	};
	'emailAccounts.list': {
		/** Pagination offset (minimum: 0) */
		offset?: number;
		/** Number of accounts to return per page (1-500) */
		limit?: number;
		/** Filter by usage status. Valid values: `true` (used in campaigns), `false` (not used in campaigns) */
		isInUse?: boolean;
		/** Filter by warmup status. Valid values: `ACTIVE`, `INACTIVE` */
		emailWarmupStatus?: 'ACTIVE' | 'INACTIVE';
		/** Filter by SMTP connection status. Valid values: `true` (connected), `false` (failed) */
		isSmtpSuccess?: boolean;
		/** Filter by warmup blocked status. Valid values: `true` (blocked), `false` (not blocked) */
		isWarmupBlocked?: boolean;
		/** Filter by email service provider. Valid values: `GMAIL`, `OUTLOOK`, `SMTP` */
		esp?: 'GMAIL' | 'OUTLOOK' | 'SMTP';
		/** Filter by email username (partial match supported) */
		username?: string;
		/** Filter by client ID (for multi-tenant accounts) */
		client_id?: number;
		/** If `true`, includes an array of campaign IDs for each email account. Returns a `campaign_ids` field on each account object. */
		fetch_campaigns?: boolean;
		fetch_tags?: boolean;
	};
	'emailAccounts.listTags': Record<string, never>;
	'emailAccounts.reconnectFailed': Record<string, never>;
	'emailAccounts.sendWarmupUnblockOtp': {
		/** Email account ID */
		account_id: number;
	};
	'emailAccounts.suspend': {
		/** The email account ID to suspend */
		email_account_id: number;
	};
	'emailAccounts.unsuspend': {
		/** The email account ID to unsuspend */
		email_account_id: number;
	};
	'emailAccounts.update': {
		/** The email account ID to update */
		email_account_id: number;
		/** Maximum emails allowed per day (including warmup and campaign emails) */
		max_email_per_day?: number;
		/** Display name for outgoing emails */
		from_name?: string | null;
		/** Custom domain for tracking links (e.g., "track.yourdomain.com") */
		custom_tracking_url?: string | null;
		/** BCC email address for all outgoing emails */
		bcc?: string | null;
		/** Email signature HTML */
		signature?: string | null;
		/** Client ID to associate this email account with (for multi-tenant accounts) */
		client_id?: number | null;
		/** Minimum time to wait between emails in minutes */
		time_to_wait_in_mins?: number | null;
		/** Whether to suspend or unsuspend the account */
		is_suspended?: boolean | null;
		different_reply_to_address?: string | null;
		expected_reply_to_address?: string | null;
	};
	'emailAccounts.verifyWarmupUnblockOtp': {
		/** Email account ID */
		account_id: number;
		/** The OTP from the unblock email */
		otp: string;
	};
	'emailAccounts.warmupSettings': {
		/** The email account ID to configure warmup for */
		email_account_id: number;
		/** Whether to enable or disable warmup for this account */
		warmup_enabled: boolean;
		/** Number of warmup emails to send per day (minimum: 1, maximum: 50) */
		total_warmup_per_day?: number | null;
		/** Daily ramp-up increase (5-20 while ramp-up is on; 0-20 when is_rampup_enabled is false) */
		daily_rampup?: number | null;
		/** Target reply rate percentage for warmup emails (minimum: 20, maximum: 100) */
		reply_rate_percentage?: number | null;
		/** Warmup service key identifier */
		warmup_key_id?: string | null;
		/** Whether to automatically adjust warmup volume based on performance */
		auto_adjust_warmup?: boolean | null;
		/** Whether to enable gradual rampup of warmup volume */
		is_rampup_enabled?: boolean | null;
		/** Minimum warmup emails per day (integer, minimum: 1, maximum: 50). Cannot exceed the resolved `warmup_max_count`. When omitted, it is set to `warmup_max_count - 5` (or `warmup_max_count` if that is 5 or less). Applied only when `warmup_enabled` is `true`. */
		warmup_min_count?: number | null;
		/** Maximum warmup emails per day (integer, minimum: 1, maximum: 50). Cannot exceed the daily warmup cap set by `total_warmup_per_day`. When omitted, it is set to that cap. Applied only when `warmup_enabled` is `true`. */
		warmup_max_count?: number | null;
		/** Send warmup emails only on weekdays. When omitted, the account's current value is kept. Applied only when `warmup_enabled` is `true`. */
		send_warmups_only_on_weekdays?: boolean;
		/** Warm up the account's custom domain tracking link. When omitted, the account's current value is kept. Applied only when `warmup_enabled` is `true`. */
		use_custom_domain?: boolean;
		/** Daily warmup reply limit (3-80). Omit or send null to keep the automatic limit. */
		daily_reply_limit?: number | null;
	};
	'emailAccounts.warmupStats': {
		/** The email account ID to retrieve warmup stats for */
		email_account_id: number;
	};
	'inbox.associateUntrackedReply': {
		/** Campaign ID (minimum: 1) */
		emailCampaignId: number;
		/** The lead's campaign mapping ID in that campaign (minimum: 1) */
		leadMapId: number;
		/** Untracked reply ID */
		untrackedReplyId: string;
	};
	'inbox.blockDomains': {
		/** Array of domain strings to block (minimum 1 domain) Examples: `["spam.com", "invalid.com", "bounces.net"]` */
		domains: Array<string>;
		/** Block source for tracking: `manual`, `bounce`, `complaint`, or `invalid` */
		source?: string;
	};
	'inbox.createNote': {
		/** Lead-campaign mapping ID */
		email_lead_map_id: string | number;
		/** Note content */
		note_message: string;
	};
	'inbox.createSavedView': {
		/** View name (1–255 characters) */
		name: string;
		/** The view's filters. Accepts exactly the same `filters` object as [Get Custom View Emails](/api-reference/inbox/get-views): `search`, `leadCategories`, `emailStatus`, `campaignId`, `emailAccountId`, `campaignTeamMemberId`, `campaignTagId`, `campaignClientId`, `replyTimeBetween`, `subSequenceId`.… */
		filters: {
			search?: string | null;
			leadCategories?: {
				unassigned?: boolean | null;
				isAssigned?: boolean | null;
				categoryIdsNotIn?: Array<number> | null;
				categoryIdsIn?: Array<number> | null;
			} | null;
			emailStatus?:
				| 'Opened'
				| 'Clicked'
				| 'Replied'
				| 'Unsubscribed'
				| 'Bounced'
				| 'Accepted'
				| 'Not Replied'
				| ''
				| null;
			campaignId?: number | null;
			emailAccountId?: number | null;
			campaignTeamMemberId?: number | null;
			campaignTagId?: number | null;
			campaignClientId?: number | null;
			replyTimeBetween?: Array<string> | null;
			subSequenceId?: number | null;
		};
		/** Limited access flag stored on the view */
		limitedAccess?: boolean;
	};
	'inbox.createTask': {
		/** Lead-campaign mapping ID */
		email_lead_map_id: string | number;
		/** Task title/name */
		name: string;
		/** Detailed task notes (optional) */
		description?: string | null;
		/** Task priority: `LOW`, `MEDIUM`, or `HIGH` */
		priority?: 'LOW' | 'MEDIUM' | 'HIGH';
		/** Due date in ISO 8601 format (optional) */
		due_date?: string | null;
	};
	'inbox.forward': {
		/** Campaign ID */
		campaign_id: number;
		/** Message ID to forward */
		message_id: string;
		/** Email stats ID */
		stats_id: string;
		/** Comma-separated recipient email addresses. */
		to_emails: string;
		/** Custom HTML or plain-text body prepended above the auto-generated forwarded message chain. Mirrors the "compose" textbox in the Global Inbox UI when forwarding from the app. When omitted, only the auto-generated forwarded chain is sent. */
		forward_email_body?: string;
		/** Custom subject line for the forwarded email. Overrides the original campaign's subject when provided. When omitted, the original campaign subject is used. */
		forward_email_subject?: string;
		/** Optional comma-separated CC recipient email addresses. */
		cc_emails?: string;
		/** Optional comma-separated BCC recipient email addresses. */
		bcc_emails?: string;
		from_email_account_id?: number;
		from_email?: string;
	};
	'inbox.get': {
		/** The unique identifier of the master inbox item. This is the `campaign_lead_map_id` from other inbox endpoints. */
		id: number;
	};
	'inbox.getArchived': {
		/** Include full thread history */
		fetch_message_history?: boolean;
		/** Pagination offset */
		offset?: number;
		/** Records per page (1-20) */
		limit?: number;
		/** Standard inbox filters - campaignId max 5, emailAccountId max 10 */
		filters?: {
			search?: string | null;
			leadCategories?: {
				unassigned?: boolean | null;
				isAssigned?: boolean | null;
				categoryIdsNotIn?: Array<number> | null;
				categoryIdsIn?: Array<number> | null;
			} | null;
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			campaignId?: (number | Array<number>) | null;
			emailAccountId?: (number | Array<number>) | null;
			campaignTeamMemberId?: (number | Array<number>) | null;
			campaignTagId?: (number | Array<number>) | null;
			campaignClientId?: (number | Array<number>) | null;
			replyTimeBetween?: Array<string> | null;
		};
		/** `REPLY_TIME_DESC` or `SENT_TIME_DESC` */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.getAssigned': {
		/** Include full email thread history. Set to `true` to get complete conversation context. */
		fetch_message_history?: boolean;
		/** Number of records to skip for pagination. Must be non-negative. */
		offset?: number;
		/** Number of records to return per page. Must be between 1 and 20. */
		limit?: number;
		/** Advanced filtering options */
		filters?: {
			/** Search term to filter emails by lead email, name, or content. Max 30 characters. */
			search?: string | null;
			/** Filter by lead category assignment */
			leadCategories?: {
				/** Include leads without category assignment */
				unassigned?: boolean | null;
				/** Include leads with category assignment */
				isAssigned?: boolean | null;
				/** Exclude specific category IDs (max 10 items) */
				categoryIdsNotIn?: Array<number> | null;
				/** Include only specific category IDs (max 10 items) */
				categoryIdsIn?: Array<number> | null;
			} | null;
			/** Filter by email engagement status. Valid values: `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied` */
			emailStatus?:
				| 'Opened'
				| 'Clicked'
				| 'Replied'
				| 'Unsubscribed'
				| 'Bounced'
				| 'Accepted'
				| 'Not Replied'
				| ''
				| null;
			/** Filter by specific campaign ID (single value only for this endpoint) */
			campaignId?: number | null;
			/** Filter by specific email account ID (single value only) */
			emailAccountId?: number | null;
			/** Filter by specific team member ID (single value only) */
			campaignTeamMemberId?: number | null;
			/** Filter by campaign tag ID (single value only) */
			campaignTagId?: number | null;
			/** Filter by client ID (single value only) */
			campaignClientId?: number | null;
			/** Date range filter for reply times. Array of 2 ISO 8601 datetime strings: `["2025-01-01T00:00:00Z", "2025-01-31T23:59:59Z"]` */
			replyTimeBetween?: Array<string> | null;
		};
		/** Sort order for results - `REPLY_TIME_DESC`: Most recent replies first (default) - `SENT_TIME_DESC`: Most recently sent emails first */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.getImportant': {
		/** Include full email thread history - `false`: Only latest message (recommended for list views) - `true`: Complete conversation thread */
		fetch_message_history?: boolean;
		/** Number of records to skip for pagination */
		offset?: number;
		/** Number of records per page (1-20) */
		limit?: number;
		/** Advanced filtering options */
		filters?: {
			/** Search term (max 30 characters) */
			search?: string | null;
			/** Filter by lead category */
			leadCategories?: {
				/** Include uncategorized leads */
				unassigned?: boolean | null;
				/** Include categorized leads */
				isAssigned?: boolean | null;
				/** Exclude categories (max 10) */
				categoryIdsNotIn?: Array<number> | null;
				/** Include only specific categories (max 10) */
				categoryIdsIn?: Array<number> | null;
			} | null;
			/** Email engagement status: `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied` */
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			/** Campaign ID(s) - max 5 campaigns */
			campaignId?: (number | Array<number>) | null;
			/** Email account ID(s) - max 10 accounts */
			emailAccountId?: (number | Array<number>) | null;
			/** Team member ID(s) - max 10 members */
			campaignTeamMemberId?: (number | Array<number>) | null;
			/** Campaign tag ID(s) - max 10 tags */
			campaignTagId?: (number | Array<number>) | null;
			/** Client ID(s) - max 10 clients */
			campaignClientId?: (number | Array<number>) | null;
			/** Date range: `["start_datetime", "end_datetime"]` in ISO 8601 format */
			replyTimeBetween?: Array<string> | null;
		};
		/** Sort order: `REPLY_TIME_DESC` or `SENT_TIME_DESC` */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.getMessages': {
		/** Include full email thread history. - `true`: Returns complete conversation thread (slower, more data) - `false`: Returns only latest message (faster, recommended for list views) **Performance tip**: Use `false` for list views, `true` only when viewing individual conversations. */
		fetch_message_history?: boolean;
		/** Number of records to skip for pagination. Must be non-negative. */
		offset?: number;
		/** Number of records to return per page. Must be between 1 and 20. */
		limit?: number;
		/** Advanced filtering options */
		filters?: {
			/** Search term to filter replies by lead email, name, or message content. Maximum 30 characters. */
			search?: string | null;
			/** Filter by lead category assignment */
			leadCategories?: {
				/** Include leads without category assignment */
				unassigned?: boolean | null;
				/** Include leads with category assignment */
				isAssigned?: boolean | null;
				/** Exclude specific category IDs (max 10 items) */
				categoryIdsNotIn?: Array<number> | null;
				/** Include only specific category IDs (max 10 items) */
				categoryIdsIn?: Array<number> | null;
			} | null;
			/** Filter by email engagement status. Can be a single status or array. Valid values: `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied` Examples: - Single: `"Replied"` - Multiple: `["Replied", "Clicked"]` */
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			/** Filter by campaign ID(s). - Single: `12345` - Multiple: `[12345, 12346, 12347]` (max 5 campaigns for this endpoint) */
			campaignId?: (number | Array<number>) | null;
			/** Filter by email account ID(s). - Single: `789` - Multiple: `[789, 790, 791, ...]` (max 20 accounts) */
			emailAccountId?: (number | Array<number>) | null;
			/** Filter by assigned team member(s). - Single: `456` - Multiple: `[456, 457, 458]` (max 10 members) */
			campaignTeamMemberId?: (number | Array<number>) | null;
			/** Filter by campaign tag(s). - Single: `5` - Multiple: `[5, 6, 7]` (max 10 tags) */
			campaignTagId?: (number | Array<number>) | null;
			/** Filter by client ID(s). - Single: `100` - Multiple: `[100, 101, 102]` (max 10 clients) */
			campaignClientId?: (number | Array<number>) | null;
			/** Filter by reply date range. Array of 2 ISO 8601 datetime strings. Format: `["start_datetime", "end_datetime"]` Example: `["2025-01-01T00:00:00Z", "2025-01-31T23:59:59Z"]` */
			replyTimeBetween?: Array<string> | null;
		};
		/** Sort order for results - `REPLY_TIME_DESC`: Most recent replies first (default) - `SENT_TIME_DESC`: Most recently sent emails first */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.getReminders': {
		/** Pagination offset */
		offset?: number;
		/** Records per page (1-20) */
		limit?: number;
		/** Filter object with the following optional fields: `search` (string), `campaignId` (number or array, max 5), `emailAccountId` (number or array, max 10), `emailStatus` (string or array — valid values: `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied`),… */
		filters?: {
			search?: string | null;
			leadCategories?: {
				unassigned?: boolean | null;
				isAssigned?: boolean | null;
				categoryIdsNotIn?: Array<number> | null;
				categoryIdsIn?: Array<number> | null;
			} | null;
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			campaignId?: (number | Array<number>) | null;
			emailAccountId?: (number | Array<number>) | null;
			campaignTeamMemberId?: (number | Array<number>) | null;
			campaignTagId?: (number | Array<number>) | null;
			campaignClientId?: (number | Array<number>) | null;
			replyTimeBetween?: Array<string> | null;
		};
		/** **Unique Sort Options:** - `REMINDER_TIME_ASC`: Earliest reminders first (overdue → upcoming) - `REMINDER_TIME_DESC`: Latest reminders first (upcoming → overdue) */
		sortBy?: 'REMINDER_TIME_DESC' | 'REMINDER_TIME_ASC' | null;
	};
	'inbox.getScheduled': {
		/** Include full thread history */
		fetch_message_history?: boolean;
		/** Pagination offset */
		offset?: number;
		/** Records per page (1-20) */
		limit?: number;
		/** Standard inbox filters - campaignId max 5, emailAccountId max 10 */
		filters?: {
			search?: string | null;
			leadCategories?: {
				unassigned?: boolean | null;
				isAssigned?: boolean | null;
				categoryIdsNotIn?: Array<number> | null;
				categoryIdsIn?: Array<number> | null;
			} | null;
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			campaignId?: (number | Array<number>) | null;
			emailAccountId?: (number | Array<number>) | null;
			campaignTeamMemberId?: (number | Array<number>) | null;
			campaignTagId?: (number | Array<number>) | null;
			campaignClientId?: (number | Array<number>) | null;
			replyTimeBetween?: Array<string> | null;
		};
		/** **Unique Options**: `SCHEDULED_TIME_ASC` or `SCHEDULED_TIME_DESC` */
		sortBy?: 'SCHEDULED_TIME_DESC' | 'SCHEDULED_TIME_ASC' | null;
	};
	'inbox.getSent': {
		/** Number of records to skip for pagination. Must be non-negative. */
		offset?: number;
		/** Number of records to return per page. Must be between 1 and 20. */
		limit?: number;
		/** Advanced filtering options to segment your sent emails */
		filters?: {
			/** Search term to filter emails (lead email, name or message content). Maximum 50 characters. */
			search?: string | null;
			/** Filter by lead category assignment status and specific categories */
			leadCategories?: {
				/** Include leads without category assignment. Set to `true` to include uncategorized leads. */
				unassigned?: boolean | null;
				/** Include leads with category assignment. Set to `true` to include categorized leads. */
				isAssigned?: boolean | null;
				/** Exclude specific category IDs. Array of numbers, maximum 10 items. Example: `[3, 4]` to exclude "Not Interested" and "Do Not Contact" */
				categoryIdsNotIn?: Array<number> | null;
				/** Include only specific category IDs. Array of numbers, maximum 10 items. Example: `[1, 2]` to show only "Interested" and "Meeting Request" */
				categoryIdsIn?: Array<number> | null;
			} | null;
			/** Filter by email engagement status. Can be a single status or array of statuses. **Valid statuses**: - `Opened`: Email was opened by recipient - `Clicked`: Recipient clicked a link in the email - `Replied`: Recipient sent a reply - `Unsubscribed`: Recipient unsubscribed - `Bounced`: Email bounced… */
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			/** Filter by campaign ID(s). Can be a single campaign or array of campaigns. - Single campaign: `12345` - Multiple campaigns: `[12345, 12346, 12347]` (max 15 campaigns) */
			campaignId?: (number | Array<number>) | null;
			/** Filter by email account ID(s). Can be a single account or array of accounts. - Single account: `789` - Multiple accounts: `[789, 790, 791]` (no limit on array size) */
			emailAccountId?: (number | Array<number>) | null;
			/** Filter by team member assignment. Can be a single member or array of members. - Single member: `456` - Multiple members: `[456, 457, 458]` (no limit on array size) */
			campaignTeamMemberId?: (number | Array<number>) | null;
			/** Filter by campaign tag. Can be a single tag or array of tags. - Single tag: `5` - Multiple tags: `[5, 6, 7]` (no limit on array size) */
			campaignTagId?: (number | Array<number>) | null;
			/** Filter by client ID. Can be a single client or array of clients. - Single client: `100` - Multiple clients: `[100, 101, 102]` (no limit on array size) */
			campaignClientId?: (number | Array<number>) | null;
			/** Filter by reply time date range. Array of 2 ISO 8601 datetime strings. Format: `["start_datetime", "end_datetime"]` Example: `["2025-01-01T00:00:00Z", "2025-01-31T23:59:59Z"]` */
			replyTimeBetween?: Array<string> | null;
		};
		/** Sort order for results - `REPLY_TIME_DESC`: Most recent replies first (default, best for active conversations) - `SENT_TIME_DESC`: Most recently sent emails first (best for tracking recent outreach) */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.getSnoozed': {
		/** Include full email thread history */
		fetch_message_history?: boolean;
		/** Pagination offset */
		offset?: number;
		/** Records per page (1-20) */
		limit?: number;
		/** Filter object with the following optional fields: `search` (string), `campaignId` (number or array, max 5), `emailAccountId` (number or array, max 10), `emailStatus` (string or array — valid values: `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied`),… */
		filters?: {
			search?: string | null;
			leadCategories?: {
				unassigned?: boolean | null;
				isAssigned?: boolean | null;
				categoryIdsNotIn?: Array<number> | null;
				categoryIdsIn?: Array<number> | null;
			} | null;
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			campaignId?: (number | Array<number>) | null;
			emailAccountId?: (number | Array<number>) | null;
			campaignTeamMemberId?: (number | Array<number>) | null;
			campaignTagId?: (number | Array<number>) | null;
			campaignClientId?: (number | Array<number>) | null;
			replyTimeBetween?: Array<string> | null;
		};
		/** `REPLY_TIME_DESC` or `SENT_TIME_DESC` */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.getUnread': {
		/** Include full email thread history - `false`: Only latest message (recommended for list views) - `true`: Complete conversation thread (use for detail views) */
		fetch_message_history?: boolean;
		/** Number of records to skip for pagination. Must be non-negative. */
		offset?: number;
		/** Number of records to return per page. Must be between 1 and 20. */
		limit?: number;
		/** Advanced filtering options to segment unread replies */
		filters?: {
			/** Search term to filter by lead email, name, or message content. Maximum 30 characters. */
			search?: string | null;
			/** Filter by lead category assignment */
			leadCategories?: {
				/** Include leads without category assignment */
				unassigned?: boolean | null;
				/** Include leads with category assignment */
				isAssigned?: boolean | null;
				/** Exclude specific category IDs (max 10 items) */
				categoryIdsNotIn?: Array<number> | null;
				/** Include only specific category IDs (max 10 items) */
				categoryIdsIn?: Array<number> | null;
			} | null;
			/** Filter by email engagement status. Can be a single status or array. Valid values: `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied` **Note**: For unread endpoint, typically use `Replied` status */
			emailStatus?:
				| (
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
						| Array<
								| 'Opened'
								| 'Clicked'
								| 'Replied'
								| 'Unsubscribed'
								| 'Bounced'
								| 'Accepted'
								| 'Not Replied'
						  >
						| ''
				  )
				| null;
			/** Filter by campaign ID(s) - Single: `12345` - Multiple: `[12345, 12346, 12347]` (max 5 campaigns) */
			campaignId?: (number | Array<number>) | null;
			/** Filter by email account ID(s) - Single: `789` - Multiple: `[789, 790, 791, ...]` (max 10 accounts) */
			emailAccountId?: (number | Array<number>) | null;
			/** Filter by assigned team member(s) - Single: `456` - Multiple: `[456, 457, 458]` (max 10 members) */
			campaignTeamMemberId?: (number | Array<number>) | null;
			/** Filter by campaign tag(s) - Single: `5` - Multiple: `[5, 6, 7]` (max 10 tags) */
			campaignTagId?: (number | Array<number>) | null;
			/** Filter by client ID(s) - Single: `100` - Multiple: `[100, 101, 102]` (max 10 clients) */
			campaignClientId?: (number | Array<number>) | null;
			/** Filter by reply date range. Array of 2 ISO 8601 datetime strings. Format: `["start_datetime", "end_datetime"]` Example: `["2025-01-01T00:00:00Z", "2025-01-31T23:59:59Z"]` */
			replyTimeBetween?: Array<string> | null;
		};
		/** Sort order for results - `REPLY_TIME_DESC`: Most recent replies first (default, recommended) - `SENT_TIME_DESC`: Most recently sent emails first */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.getUnreadCount': {
		/** Optional. Send `{}` (or no `filters`) to count every unread reply you can see. */
		filters?: {
			/** Category filter: `unassigned` (boolean), `isAssigned` (boolean), `categoryIdsIn` (up to 10 ids), `categoryIdsNotIn` (up to 10 ids) */
			leadCategories?: {
				unassigned?: boolean | null;
				isAssigned?: boolean | null;
				categoryIdsIn?: Array<number> | null;
				categoryIdsNotIn?: Array<number> | null;
			} | null;
			/** One or more of `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied` */
			emailStatus?:
				| 'Opened'
				| 'Clicked'
				| 'Replied'
				| 'Unsubscribed'
				| 'Bounced'
				| 'Accepted'
				| 'Not Replied'
				| ''
				| null
				| Array<
						| 'Opened'
						| 'Clicked'
						| 'Replied'
						| 'Unsubscribed'
						| 'Bounced'
						| 'Accepted'
						| 'Not Replied'
				  >;
			/** Campaign id, or up to 5 ids */
			campaignId?: number | null | Array<number>;
			/** Email account id, or up to 20 ids */
			emailAccountId?: number | null | Array<number>;
			/** Team member id, or up to 10 ids */
			campaignTeamMemberId?: number | null | Array<number>;
			/** Campaign tag id, or up to 10 ids */
			campaignTagId?: number | null | Array<number>;
			/** Client id, or up to 10 ids */
			campaignClientId?: number | null | Array<number>;
		};
	};
	'inbox.getUntracked': {
		/** Results per page (1-100) */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Include attachment metadata. **Performance tip**: Keep false for list views */
		fetchAttachments?: boolean;
		/** Include full email body. **Performance tip**: Keep false for list views */
		fetchBody?: boolean;
		/** Filter by sender email address */
		from_email?: string;
		/** Filter by recipient email address */
		to_email?: string;
		/** Filter by email subject line (partial match) */
		subject_line?: string;
	};
	'inbox.getViews': {
		/** Include full email thread history */
		fetch_message_history?: boolean;
		/** Number of records to skip for pagination */
		offset?: number;
		/** Number of records per page (1-20) */
		limit?: number;
		/** Custom view filter configuration */
		filters?: {
			/** Search term (max 30 characters) */
			search?: string | null;
			/** Lead category filters */
			leadCategories?: {
				/** Include uncategorized leads */
				unassigned?: boolean | null;
				/** Include categorized leads */
				isAssigned?: boolean | null;
				/** Exclude specific category IDs (max 10) */
				categoryIdsNotIn?: Array<number> | null;
				/** Include only specific category IDs (max 10) */
				categoryIdsIn?: Array<number> | null;
			} | null;
			/** Email engagement status: `Opened`, `Clicked`, `Replied`, `Unsubscribed`, `Bounced`, `Accepted`, `Not Replied` */
			emailStatus?:
				| 'Opened'
				| 'Clicked'
				| 'Replied'
				| 'Unsubscribed'
				| 'Bounced'
				| 'Accepted'
				| 'Not Replied'
				| ''
				| null;
			/** Filter by campaign ID (single value only for views) */
			campaignId?: number | null;
			/** Filter by email account ID (single value) */
			emailAccountId?: number | null;
			/** Filter by team member assignment (single value) */
			campaignTeamMemberId?: number | null;
			/** Filter by campaign tag (single value) */
			campaignTagId?: number | null;
			/** Filter by client ID (single value) */
			campaignClientId?: number | null;
			/** **Unique to views**: Filter by subsequence ID to track leads in specific child campaigns */
			subSequenceId?: number | null;
			/** Date range for reply times: `["start_date", "end_date"]` in ISO 8601 format */
			replyTimeBetween?: Array<string> | null;
		};
		/** Sort order: `REPLY_TIME_DESC` or `SENT_TIME_DESC` */
		sortBy?: 'REPLY_TIME_DESC' | 'SENT_TIME_DESC' | null;
	};
	'inbox.ignoreReply': {
		/** The reply's email stats ID (UUID), for example the `stats_id` from [Get Lead Message History](/api-reference/campaigns/get-lead-history) */
		id: string;
		/** `true` to ignore the reply, `false` to count it again */
		ignore_reply: boolean;
	};
	'inbox.markRead': {
		/** The ID of the lead-campaign mapping. This is the `campaign_lead_map_id` from inbox endpoints. */
		email_lead_map_id: string | number;
		/** Target read status: - `true`: Mark as read - `false`: Mark as unread */
		read_status: boolean;
	};
	'inbox.pushToSubsequence': {
		/** Lead-campaign mapping ID from parent campaign */
		email_lead_map_id: string | number;
		/** Target subsequence (child campaign) ID */
		sub_sequence_id: number;
		/** Delay in seconds before starting subsequence (min 0, default: immediate) */
		sub_sequence_delay_time?: number;
		/** If `true`, stop subsequence if lead replies to parent campaign */
		stop_lead_on_parent_campaign_reply?: boolean;
	};
	'inbox.replyStatus': {
		/** The email Message-ID header value of the reply you want to check. This is the RFC 5322 Message-ID assigned to the email, typically in angle bracket format: `` Example: `` */
		message_id: string;
	};
	'inbox.resumeLead': {
		/** Campaign ID to resume lead in */
		campaign_id: number;
		/** Lead-campaign mapping ID */
		email_lead_map_id: string | number;
		/** Optional delay in days before resuming (min 0, default immediate) */
		resume_delay_days?: number | null;
	};
	'inbox.setReminder': {
		/** Lead-campaign mapping ID */
		email_lead_map_id: string | number;
		/** Specific email/message ID to set reminder for */
		email_stats_id: string;
		/** Reminder note/description */
		message: string;
		/** Reminder timestamp in ISO 8601 format */
		reminder_time: string;
	};
	'inbox.updateCategory': {
		/** The ID of the lead-campaign mapping to update. This is the `campaign_lead_map_id` from inbox or campaign leads endpoints. */
		email_lead_map_id: string | number;
		/** The category ID to assign. Use `null` to remove category assignment. **Common Categories**: - `1` - Interested - `2` - Meeting Request - `3` - Not Interested - `4` - Do Not Contact - `5` - Information Request - Custom categories (your defined IDs) */
		category_id: number | null;
	};
	'inbox.updateRevenue': {
		/** Lead-campaign mapping ID */
		email_lead_map_id: string | number;
		/** Revenue amount (must be non-negative). Currency based on account settings. */
		revenue: number;
	};
	'inbox.updateTeamMember': {
		/** The ID of the lead-campaign mapping to update. This is the `campaign_lead_map_id` from inbox or campaign leads endpoints. */
		email_lead_map_id: string | number;
		/** The ID of the team member to assign this lead to. Get team member IDs from your team management settings. */
		team_member_id: number;
	};
	'leadCategories.create': {
		/** Category name (max 255 characters, surrounding spaces are trimmed). Must not match an existing global or custom category name (case-insensitive). */
		name: string;
		/** Sentiment of the category. Values: `positive`, `negative`, or `null` (neutral). Defaults to `null`. */
		sentiment_type?: 'positive' | 'negative' | null;
		/** Hex colour used for the category in the app, e.g. `#4CAF50`. Defaults to `#f9f1e9`. */
		colour_code?: string | null;
	};
	'leadCategories.delete': {
		/** The ID of the custom category to delete */
		category_id: number;
	};
	'leadCategories.list': Record<string, never>;
	'leadCategories.update': {
		/** The ID of the custom category to update */
		category_id: number;
		/** New category name (max 255 characters, surrounding spaces are trimmed). Must not match another global or custom category name (case-insensitive). */
		name?: string;
		/** Values: `positive`, `negative`, or `null` (neutral) */
		sentiment_type?: 'positive' | 'negative' | null;
		/** Hex colour, e.g. `#FFC107` */
		colour_code?: string | null;
	};
	'leadLists.assignTags': {
		/** Array of lead list IDs to tag. 1-10 lists allowed. */
		listIds: Array<number>;
		/** Array of tag IDs to assign. 1-10 tags allowed. */
		tagIds: Array<number>;
		/** Array of tag IDs to remove. 1-10 tags allowed. */
		removeTagIds?: Array<number>;
	};
	'leadLists.create': {
		/** Name for the new lead list */
		listName: string;
	};
	'leadLists.delete': {
		/** The unique ID of the lead list to delete */
		id: number;
	};
	'leadLists.get': {
		/** The unique ID of the lead list */
		id: number;
	};
	'leadLists.getLeads': {
		/** The lead list ID (a positive integer) */
		id: number;
		/** Leads per page, 1 to 1000 */
		limit?: number;
		/** Paging cursor: the `lastSeenLeadId` of the previous page. Leave it out for the first page. Leads come newest first (highest `id` first). */
		lastSeenLeadId?: number;
		/** `true` or `false`. Same meaning as on `GET /api/v1/leads/all`. */
		includeCampaignInCategory?: string;
	};
	'leadLists.getStats': {
		/** The lead list ID (a positive integer) */
		id: number;
	};
	'leadLists.importLeads': {
		/** The ID of the lead list to import into */
		id: number;
		/** Array of lead objects to import. Each lead should contain at minimum an email field, plus any additional fields like first_name, last_name, company, etc. */
		leadList: Array<SmartleadJsonValue>;
		/** A name to identify this import batch (e.g., the source CSV filename) */
		fileName: string;
		/** Mapping of email fields in your data */
		emailFieldsAdded?: Record<string, SmartleadJsonValue>;
		/** Custom field definitions for your lead data */
		customFields?: Record<string, SmartleadJsonValue> | null;
		/** Import settings including `ignoreGlobalBlockList` (boolean) to skip blocked domain checking */
		csvSettings?: {
			ignoreGlobalBlockList?: boolean;
		};
	};
	'leadLists.list': {
		/** Filter by list name (partial match) */
		listName?: string;
		/** Comma-separated tag IDs to filter by (e.g., `1,2,3`) */
		tagIds?: string;
		/** Number of lists to return. Range: 1-1000. Default: 10 */
		limit?: number;
		/** Number of records to skip for pagination. Minimum: 0. Default: 0 */
		offset?: number;
	};
	'leadLists.pushBetweenLists': {
		/** Operation type: `copy` or `move` */
		action: 'copy' | 'move';
		/** Specific lead IDs to transfer. Array of numbers, 1-10,000 items. Provide either `leadIds` or `fromListId`. */
		leadIds?: Array<number>;
		/** Source list ID to transfer all leads from. Provide either `leadIds` or `fromListId`. */
		fromListId?: number;
		/** Destination list ID to transfer leads to */
		toListId: number;
	};
	'leadLists.pushToCampaign': {
		/** Target campaign ID. Either `campaignId` or `campaignName` must be provided. */
		campaignId?: number;
		/** Target campaign name. If campaign doesn't exist, a new one is created. */
		campaignName?: string;
		/** Whether to `copy` or `move` leads. Move removes them from the source. */
		action: 'copy' | 'move';
		/** Lead selection criteria */
		leadList: {
			/** Source list ID to push leads from */
			listId?: number;
			/** Specific lead IDs to push. Array of numbers, 1-10,000 items. */
			leadIds?: Array<number>;
			/** Set to `true` to push all leads. When true, `listId` and `leadIds` should not be provided. */
			allLeads?: boolean;
		};
		/** Import settings for the campaign (e.g., block list handling) */
		csvSettings?: Record<string, SmartleadJsonValue> | null;
		/** Additional filters to apply when selecting leads */
		filters?: Record<string, SmartleadJsonValue>;
	};
	'leadLists.update': {
		/** The unique ID of the lead list to update */
		id: number;
		/** New name for the lead list */
		listName: string;
	};
	'leads.bulkPauseResume': {
		/** The campaign ID containing the leads (positive whole number) */
		campaign_id: number;
		/** What to do with every lead in `lead_ids`: `pause` or `resume` (lower case). */
		action: 'pause' | 'resume';
		/** Lead ids (positive integers, no duplicates), 1 to 100. For more leads, send several requests. */
		lead_ids: Array<number>;
		/** Used by `resume` only; ignored by `pause`. Number of days (0 or more) to wait before sending the next email, applied to every lead in the request. If omitted or `null`, each lead uses the default delay from the sequence configuration. The next email timestamp is calculated as `last_sent_time +… */
		resume_lead_with_delay_days?: number | null;
	};
	'leads.campaignOverview': {
		/** Lead ID */
		leadId: number;
	};
	'leads.deleteMany': {
		/** Lead ids to delete, 1 to 10,000. Required unless `allLeads` is `true`. */
		leadIds?: Array<number>;
		/** `true` deletes the leads that match `filters` (the All Leads list filters), newest first, up to 10,000 per call. With no `filters` it deletes up to 10,000 of your leads. */
		allLeads?: boolean;
		/** All Leads list filters, used only with `allLeads: true`. */
		filters?: Record<string, SmartleadJsonValue>;
	};
	'leads.get': {
		/** Lead ID */
		lead_id: number;
	};
	'leads.getByEmail': {
		/** The email address to search for */
		email: string;
		sort_by_latest_reply?: boolean;
	};
	'leads.resubscribe': {
		/** Where to clear the unsubscribe: `account`, `campaign` or `client`. - `account`: the unsubscribe on your main account (campaigns without a client). Not available with a client API key. - `campaign`: the unsubscribe that applies to this campaign, which is its client's when the campaign belongs to… */
		level: 'account' | 'campaign' | 'client';
		/** Lead ids (positive integers, no duplicates), 1 to 100. */
		lead_ids: Array<number>;
		/** Required when `level` is `campaign`; not allowed otherwise. */
		campaign_id?: number;
		/** Required when `level` is `client`; not allowed otherwise. */
		client_id?: number;
	};
	'leads.sequenceDetails': {
		/** Lead map ID (positive integer) */
		leadMapId: number;
		/** Campaign ID to restrict the results to (positive integer) */
		campaignId?: number;
	};
	'leads.unsubscribe': {
		/** The lead ID to unsubscribe globally */
		lead_id: number;
	};
	'mailboxTags.assign': {
		/** Array of email account IDs to tag. Minimum 1, maximum 25 accounts. */
		email_account_ids: Array<number>;
		/** Array of tag IDs to assign. Minimum 1 tag required. */
		tag_ids: Array<number>;
	};
	'mailboxTags.create': {
		/** Display name for the tag */
		name: string;
		/** Hex color code for the tag (e.g., `#FF5733`). Must be a valid 6-character hex color with `#` prefix. If not provided, a default color will be assigned. */
		color?: string | null;
	};
	'mailboxTags.list': {
		/** Array of email address strings to look up. Minimum 1 email required. */
		email_ids: Array<string>;
	};
	'mailboxTags.remove': {
		/** Array of email account IDs to remove tags from. Minimum 1 required. */
		email_account_ids: Array<number>;
		/** Array of tag IDs to remove. Minimum 1 required. */
		tag_ids: Array<number>;
	};
	'mailboxTags.update': {
		/** Tag ID of the existing tag to update. Get tag IDs from [Get All Tags](/api-reference/email-account-tags/get-all). */
		id: number;
		/** Tag display name */
		name: string;
		/** Hex color code for the tag (e.g., `#FF5733`). Must be a valid 6-character hex color with `#` prefix. */
		color: string;
	};
	'prospecting.cities': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match city names starting with this value (1–255 characters). */
		search?: string;
		/** Filter by state name(s). Comma-separated values (e.g. california,texas,florida). 1–255 chars. */
		state?: string;
		/** Filter by country name(s), comma-separated (e.g. india,united states). Works with or without state. 1 to 8000 characters. */
		country?: string;
	};
	'prospecting.company': {
		/** Number of companies to return, 1 to 1000, sent as a string (default 100). */
		limit?: string;
		/** Number of companies to skip, 0 or more, sent as a string (default 0). */
		offset?: string;
		/** Search string to filter companies by name (optional). */
		search?: string;
	};
	'prospecting.countries': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match country names starting with this value (1–255 characters). */
		search?: string;
	};
	'prospecting.departments': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match department names starting with this value (1–255 characters). */
		search?: string;
	};
	'prospecting.domain': {
		/** Number of domains to return, 1 to 1000, sent as a string (default 100). */
		limit?: string;
		/** Number of domains to skip, 0 or more, sent as a string (default 0). */
		offset?: string;
		/** Search string to filter domains by name (optional). */
		search?: string;
	};
	'prospecting.fetchContacts': {
		/** Filter ID (positive number). */
		filter_id: number;
		/** Adapt IDs to fetch (use with filter_id; no limit check). Required when not using limit. */
		id?: Array<string>;
		/** Number of contacts to fetch for the filter (1–10000 or 1–30000 for some users). Required when not using id. */
		limit?: number;
		/** Page size for visual pagination (1–1000, default 10). */
		visual_limit?: number;
		/** Offset for visual pagination (≥ 0, default 0). */
		visual_offset?: number;
	};
	'prospecting.fetchProgress': {
		/** ID of your search (the `filter_id` you fetched with). Only your own searches are visible; another user's search returns `404`. */
		filter_id: number;
	};
	'prospecting.fetchedSearches': {
		/** Number of fetched searches to return (positive integer string). Pattern: ^[1-9][0-9]*$. Default: "10". */
		limit?: string;
		/** Number of fetched searches to skip for pagination (non-negative integer string). Pattern: ^[0-9]+$. Default: "0". */
		offset?: string;
	};
	'prospecting.findEmails': {
		/** Array of contacts (max 10 items) */
		contacts: Array<{
			/** First name of the contact */
			firstName: string;
			/** Last name of the contact */
			lastName: string;
			/** Company domain (e.g. example.com) */
			companyDomain: string;
		}>;
	};
	'prospecting.getContacts': {
		/** Array of adapt_ids (max 200). Required when not using filter_id. */
		id?: Array<string>;
		/** Filter ID to get data for. Required when not using id. */
		filter_id?: number;
		/** Number of records to return (1–1000, optional when using filter_id). */
		limit?: number;
		/** Number of records to skip (≥ 0, optional when using filter_id). */
		offset?: number;
		/** Search string to filter by first_name, last_name, or full_name. */
		search?: string;
		/** Filter by email verification status: valid, catch_all, or invalid. */
		verification_status?: 'valid' | 'catch_all' | 'invalid';
		/** Filter by catch-all status: catch_all_verified, catch_all_soft_bounced, catch_all_hard_bounced, catch_all_unknown, catch_all_bounced. */
		catch_all_status?:
			| 'catch_all_verified'
			| 'catch_all_soft_bounced'
			| 'catch_all_hard_bounced'
			| 'catch_all_unknown'
			| 'catch_all_bounced';
		/** Filter by phone status: found or unavailable. */
		phone_status?: 'found' | 'unavailable';
	};
	'prospecting.headCounts': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match head count values starting with this value (1–255 characters). */
		search?: string;
	};
	'prospecting.industries': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match industry names starting with this value (1–255 characters). */
		search?: string;
		/** Include sub-industries for each industry. Values: true or false. With `true` each item also has `sub_industry_list` (an array of `{ "sub_industry_name": "..." }`); without it each item has only `id` and `industry_name`. */
		withSubIndustry?: boolean;
	};
	'prospecting.jobTitle': {
		/** Number of job titles to return, 1 to 1000, sent as a string (default 100). */
		limit?: string;
		/** Number of job titles to skip, 0 or more, sent as a string (default 0). */
		offset?: string;
		/** Search string to filter job titles by name (optional). */
		search?: string;
	};
	'prospecting.keywords': {
		/** Number of keywords to return, 1 to 1000, sent as a string (default 100). */
		limit?: string;
		/** Number of keywords to skip, 0 or more, sent as a string (default 0). */
		offset?: string;
		/** Search string to filter keywords by name (optional). */
		search?: string;
	};
	'prospecting.levels': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match level names starting with this value (1–255 characters). */
		search?: string;
	};
	'prospecting.recentSearches': {
		/** Number of recent searches to return (positive integer string). Pattern: ^[1-9][0-9]*$. Default: "10". */
		limit?: string;
		/** Number of recent searches to skip for pagination (non-negative integer string). Pattern: ^[0-9]+$. Default: "0". */
		offset?: string;
	};
	'prospecting.replyAnalytics': Record<string, never>;
	'prospecting.revenue': Record<string, never>;
	'prospecting.reviewContacts': {
		/** Filter ID to review contacts for (positive integer string, e.g. 327105). Pattern: ^[0-9]+$. */
		filter_id: string | number;
	};
	'prospecting.saveSearch': {
		/** Human-readable name for the saved search (min length 1). */
		search_string: string;
		/** Full name(s) to search. */
		name?: Array<string>;
		/** First name(s). */
		firstName?: Array<string>;
		/** Last name(s). */
		lastName?: Array<string>;
		/** Job title(s). */
		title?: Array<string>;
		/** Titles to exclude. */
		excludeTitle?: Array<string>;
		/** Titles to include. */
		includeTitle?: Array<string>;
		/** Companies to exclude. */
		excludeCompany?: Array<string>;
		/** Company domains to exclude. */
		excludeCompanyDomain?: Array<string>;
		/** Companies to include. */
		includeCompany?: Array<string>;
		/** Company domains to include. */
		includeCompanyDomain?: Array<string>;
		/** Department(s). */
		department?: Array<string>;
		/** Seniority level(s). */
		level?: Array<string>;
		/** Company name(s). */
		companyName?: Array<string>;
		/** Company domain(s). */
		companyDomain?: Array<string>;
		/** Company keyword(s). */
		companyKeyword?: Array<string>;
		/** Company headcount(s). */
		companyHeadCount?: Array<string>;
		/** Company revenue range(s). */
		companyRevenue?: Array<string>;
		/** Industry(ies). */
		companyIndustry?: Array<string>;
		/** Sub-industry(ies). */
		companySubIndustry?: Array<string>;
		/** City(ies). */
		city?: Array<string>;
		/** State(s). */
		state?: Array<string>;
		/** Country(ies). */
		country?: Array<string>;
		/** Whether to hide owned contacts. */
		dontDisplayOwnedContact?: boolean;
		/** Result limit (1–10000). */
		limit?: number;
		/** Match title exactly. */
		titleExactMatch?: boolean;
		/** Match company exactly. */
		companyExactMatch?: boolean;
		/** Match company domain exactly. */
		companyDomainExactMatch?: boolean;
	};
	'prospecting.savedSearches': {
		/** Number of saved searches to return (positive integer string). Pattern: ^[1-9][0-9]*$. Default: "10". */
		limit?: string;
		/** Number of saved searches to skip for pagination (non-negative integer string). Pattern: ^[0-9]+$. Default: "0". */
		offset?: string;
	};
	'prospecting.searchAnalytics': {
		/** Optional filter ID to get analytics for a specific filter (leads found, emails fetched for that filter). Pattern: ^[0-9]+$. Only when it is sent does the response include `data.filterData`. */
		filter_id?: string;
	};
	'prospecting.searchContacts': {
		/** Number of contacts to return, 1 to 500. Required for a new search; may be left out when filter_id is sent. */
		limit?: number;
		/** Filter by full name (max 2000 items) */
		name?: Array<string>;
		/** Filter by first name (max 2000 items) */
		firstName?: Array<string>;
		/** Filter by last name (max 2000 items) */
		lastName?: Array<string>;
		/** Filter by job title (max 2000 items) */
		title?: Array<string>;
		/** Exclude contacts with these titles (max 2000 items) */
		excludeTitle?: Array<string>;
		/** Exclude these companies (max 2000 items) */
		excludeCompany?: Array<string>;
		/** Exclude these company domains (max 2000 items) */
		excludeCompanyDomain?: Array<string>;
		/** Include only these titles (max 2000 items) */
		includeTitle?: Array<string>;
		/** Include only these companies (max 2000 items) */
		includeCompany?: Array<string>;
		/** Include only these company domains (max 2000 items) */
		includeCompanyDomain?: Array<string>;
		/** Filter by department (max 2000 items) */
		department?: Array<string>;
		/** Filter by seniority level (max 2000 items) */
		level?: Array<string>;
		/** Filter by company name (max 2000 items) */
		companyName?: Array<string>;
		/** Filter by company domain (max 2000 items) */
		companyDomain?: Array<string>;
		/** Filter by company keyword (max 2000 items) */
		companyKeyword?: Array<string>;
		/** Filter by company headcount range (max 2000 items) */
		companyHeadCount?: Array<string>;
		/** Filter by company revenue (max 2000 items) */
		companyRevenue?: Array<string>;
		/** Filter by industry (max 2000 items) */
		companyIndustry?: Array<string>;
		/** Filter by sub-industry (max 2000 items) */
		companySubIndustry?: Array<string>;
		/** Filter by city (max 2000 items) */
		city?: Array<string>;
		/** Filter by state (max 2000 items) */
		state?: Array<string>;
		/** Filter by country (max 2000 items) */
		country?: Array<string>;
		/** Exclude contacts already owned */
		dontDisplayOwnedContact?: boolean;
		/** Pagination scroll ID for next page */
		scroll_id?: string;
		/** Match title exactly */
		titleExactMatch?: boolean;
		/** Match company exactly */
		companyExactMatch?: boolean;
		/** Match company domain exactly */
		companyDomainExactMatch?: boolean;
		/** Re-run a saved or recent search by its id. When sent, only dontDisplayOwnedContact, limit and scroll_id may accompany it; any other field returns 400. */
		filter_id?: number;
		/** Leave out contacts that bounced for you. Default on; send false to include them. */
		exclude_bounced?: boolean;
		/** Leave out contacts that unsubscribed from you. Default on; send false to include them. */
		exclude_unsubscribed?: boolean;
		/** Leave out contacts on your do-not-contact list. Default on; send false to include them. */
		exclude_my_dnc?: boolean;
		/** Leave out contacts already in your lists. Default on; overrides dontDisplayOwnedContact when set. */
		exclude_contacts_in_my_lists?: boolean;
	};
	'prospecting.states': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match state names starting with this value (1–255 characters). */
		search?: string;
		/** Filter by country name(s). Comma-separated values (e.g. india,usa,canada). 1–255 chars. */
		country?: string;
	};
	'prospecting.subIndustries': {
		/** Number of results to return, 1 to 100, sent as a string (default "10"). */
		limit?: string;
		/** Number of results to skip, 0 or more, sent as a string (default "0"). */
		offset?: string;
		/** Search string to match sub-industry names starting with this value (1–255 characters). */
		search?: string;
		/** Filter by industry ID (positive integer string). */
		industry_id?: string;
	};
	'prospecting.topup': Record<string, never>;
	'prospecting.updateFetchedLead': {
		/** The ID of the fetched lead to update (positive integer string, e.g. 327107). Pattern: ^[1-9][0-9]*$. */
		id: string | number;
		/** The new search string/name for the fetched lead (1–255 characters). */
		search_string: string;
	};
	'prospecting.updateSavedSearch': {
		/** The ID of the saved search to update (positive integer string, e.g. 327105). Pattern: ^[1-9][0-9]*$. */
		id: string | number;
		/** The new search string/name for the saved search (1–255 characters). */
		search_string: string;
	};
	'webhooks.create': {
		/** The URL where webhook notifications will be sent via HTTP POST */
		webhook_url: string;
		/** What the webhook is attached to: `user`, `client` or `campaign` */
		association_type: 'user' | 'client' | 'campaign' | number;
		/** Campaign ID (required when association_type=3) */
		email_campaign_id?: number;
		/** Webhook name for identification */
		name?: string;
		/** Map of events to subscribe to. Set each event key to `true` to enable. Available events: - `EMAIL_SENT` - Email sent - `FIRST_EMAIL_SENT` - First email of sequence sent - `EMAIL_OPEN` - Email opened - `EMAIL_LINK_CLICK` - Link clicked - `EMAIL_REPLY` - Lead replied - `EMAIL_BOUNCE` - Email… */
		event_type_map?: Record<string, SmartleadJsonValue>;
		/** Map of category IDs to filter events by lead category */
		category_id_map?: Record<string, SmartleadJsonValue>;
		/** Client ID (required when association_type=2) */
		client_id?: number;
		/** Specific event type to subscribe to */
		event_type?: string;
		/** Specific lead category ID to filter events by */
		category_id?: number;
		/** Webhook type identifier */
		webhook_type?: string;
		/** Force creation even if a similar webhook exists */
		force_create?: boolean;
	};
	'webhooks.delete': {
		/** ID of the webhook to delete */
		webhook_id: number;
	};
	'webhooks.disableSigning': {
		/** Webhook id */
		webhook_id: number;
	};
	'webhooks.enableSigning': {
		/** Webhook id (positive integer) */
		webhook_id: number;
		/** POST only. `true` replaces a secret that is already set. Without it, a webhook that already has a secret returns 409. */
		rotate?: boolean;
		/** Your own secret instead of a generated one. Must be `whsec_` followed by standard base64 that decodes to 24 to 64 bytes. */
		signing_secret?: string;
		/** A webhook uses either a signing secret or JWT, never both. If JWT is on, `true` turns JWT off and the secret on in one step; without it you get 409 `AUTH_METHOD_CONFLICT`. */
		replace_other_method?: boolean;
	};
	'webhooks.eventLogs': {
		/** Window start, ISO 8601 with a UTC offset (for example `2025-12-01T00:00:00Z`) or a bare date (`2025-12-01`). Must be no earlier than 3 days (72 hours) before the time of the request, otherwise the API answers 400. Compute it from the current time rather than hard-coding a date. */
		start_date: string;
		/** Window end (exclusive), same format. Must be after `start_date`. */
		end_date: string;
		/** `pagination.next_cursor` from the previous page. Leave it out for the first page. */
		cursor?: string;
	};
	'webhooks.get': {
		/** The webhook id */
		webhook_id: number;
	};
	'webhooks.listDeliveries': {
		/** The webhook ID (a positive integer, at most 2147483647) */
		webhook_id: number;
		/** Only deliveries with this status: `pending`, `succeeded`, `failed` or `skipped` */
		status?: string;
		/** Deliveries per page, 1 to 100 */
		limit?: number;
		/** The `pagination.next_cursor` of the previous page. Leave it out for the first page. */
		cursor?: string;
	};
	'webhooks.listEventTypes': Record<string, never>;
	'webhooks.test': {
		/** The webhook ID (a positive integer, at most 2147483647) */
		webhook_id: number;
		/** The event to send a sample of. One of `EMAIL_SENT`, `FIRST_EMAIL_SENT`, `EMAIL_OPEN`, `EMAIL_LINK_CLICK`, `EMAIL_REPLY`, `LEAD_UNSUBSCRIBED`, `LEAD_CATEGORY_UPDATED`, `EMAIL_BOUNCE`, `CAMPAIGN_STATUS_CHANGED`, `UNTRACKED_REPLIES`, `MANUAL_STEP_REACHED`, `MANUAL_REPLY_SENT`. Default: the first… */
		event_type?: string;
	};
	'webhooks.update': {
		/** The webhook ID to update */
		webhook_id: number;
		/** A descriptive name for the webhook */
		name?: string;
		/** The URL to receive webhook events */
		webhook_url?: string;
		/** Event that triggers the webhook */
		event_type?: string;
		/** Map of event types to enable */
		event_type_map?: Record<string, SmartleadJsonValue>;
		/** Lead category ID (for category events) */
		category_id?: number;
		/** Map of lead category IDs */
		category_id_map?: Record<string, SmartleadJsonValue>;
		/** Webhook type */
		webhook_type?: string;
		/** Target the webhook is attached to */
		selected_target?: SmartleadJsonValue;
		/** Campaign ID the webhook is attached to */
		email_campaign_id?: number;
		/** Client ID the webhook is attached to */
		client_id?: number;
	};
};

export type SmartleadOperationOutputs = {
	'account.get': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			id?: number | null;
			name?: string | null;
			email?: string | null;
			uuid?: string | null;
			provider?: string | null;
			access_info?: Record<string, SmartleadJsonValue> | null;
			plan_details?: {
				id?: number | null;
				plan_type?: string | null;
				trial_start_date?: string | null;
				trial_end_date?: string | null;
				new_feature_access?: Record<string, SmartleadJsonValue> | null;
			} | null;
		} | null;
	};
	'account.getKeyInfo':
		| {
				ok?: boolean | null;
				key_type?: string | null;
				key_id?: number | null;
				key_name?: string | null;
				user_id?: number | null;
				client_id?: SmartleadJsonValue | null;
				name?: string | null;
				email?: string | null;
				access?: string | null;
				can_spend?: boolean | null;
		  }
		| {
				ok?: boolean | null;
				key_type?: string | null;
				key_id?: SmartleadJsonValue | null;
				key_name?: SmartleadJsonValue | null;
				user_id?: number | null;
				client_id?: number | null;
				name?: string | null;
				email?: string | null;
				access?: string | null;
				can_spend?: boolean | null;
		  };
	'account.sendSingleEmail': {
		message?: string | null;
		data?: {
			trackId?: string | null;
		} | null;
	};
	'analytics.campaignList': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			campaign_list?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
		} | null;
	};
	'analytics.campaignPerformance': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			campaign_wise_performance?: Array<{
				id?: number | null;
				campaign_name?: string | null;
				sent?: number | null;
				opened?: number | null;
				replied?: number | null;
				bounced?: number | null;
				open_rate?: string | null;
				reply_rate?: string | null;
				bounce_rate?: string | null;
				positive_reply_rate?: string | null;
				positive_replied?: number | null;
				unique_lead_count?: number | null;
				unique_open_count?: number | null;
			}> | null;
		} | null;
	};
	'analytics.campaignResponseStats': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			campaign_wise_response_stats?: Array<{
				total_response?: number | null;
				unrecognised_response?: number | null;
				total_positive_response?: number | null;
				total_negative_response?: number | null;
				total_neutral_response?: number | null;
			}> | null;
		} | null;
	};
	'analytics.campaignStatusStats': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			campaign_status_stats?: Array<{
				status?: string | null;
				total_count?: SmartleadJsonValue | null;
			}> | null;
		} | null;
	};
	'analytics.clientList': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			client_list?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
		} | null;
	};
	'analytics.clientPerformance': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			client_wise_performance?: Array<{
				client_id?: number | null;
				client_name?: string | null;
				total_campaigns_count?: number | null;
				campaign_stats?: {
					sent?: number | null;
					opened?: number | null;
					replied?: number | null;
					positive_replied?: number | null;
					client_health?: string | null;
					open_rate?: string | null;
					reply_rate?: string | null;
					positive_reply_rate?: string | null;
					unique_open_count?: number | null;
					unique_lead_count?: number | null;
				} | null;
			}> | null;
		} | null;
	};
	'analytics.dayWisePositiveReply': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			day_wise_stats?: Array<{
				date?: string | null;
				day_name?: string | null;
				email_engagement_metrics?: {
					positive_replied?: number | null;
				} | null;
			}> | null;
		} | null;
	};
	'analytics.dayWisePositiveSentTime': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			day_wise_stats?: Array<{
				date?: string | null;
				day_name?: string | null;
				email_engagement_metrics?: {
					positive_replied?: SmartleadJsonValue | null;
				} | null;
			}> | null;
		} | null;
	};
	'analytics.dayWiseSentTime': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			day_wise_stats?: Array<{
				date?: string | null;
				day_name?: string | null;
				email_engagement_metrics?: {
					sent?: SmartleadJsonValue | null;
					opened?: SmartleadJsonValue | null;
					replied?: SmartleadJsonValue | null;
					bounced?: SmartleadJsonValue | null;
					unsubscribed?: SmartleadJsonValue | null;
					unique_lead_reached?: SmartleadJsonValue | null;
				} | null;
			}> | null;
		} | null;
	};
	'analytics.dayWiseStats': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			day_wise_stats?: Array<{
				date?: string | null;
				day_name?: string | null;
				email_engagement_metrics?: {
					sent?: number | null;
					opened?: number | null;
					replied?: number | null;
					bounced?: number | null;
					unsubscribed?: number | null;
				} | null;
			}> | null;
		} | null;
	};
	'analytics.domainWiseHealth': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			domain_health_metrics?: Array<{
				domain?: string | null;
				sent?: number | null;
				opened?: number | null;
				replied?: number | null;
				bounced?: number | null;
			}> | null;
		} | null;
	};
	'analytics.emailWiseHealth': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			email_health_metrics?: Array<{
				from_email?: string | null;
				sent?: number | null;
				opened?: number | null;
				clicked?: number | null;
				replied?: number | null;
				unsubscribed?: number | null;
				bounced?: number | null;
			}> | null;
		} | null;
	};
	'analytics.followupReplyRate': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			followup_reply_rate?: string | null;
		} | null;
	};
	'analytics.leadCategoryResponse': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			lead_responses_by_category?: {
				filter?: Array<{
					sentiment_type?: string | null;
				}> | null;
				leadResponseGrouping?: Array<{
					total_response?: number | null;
					name?: string | null;
					percentage?: string | null;
					sentiment_type?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'analytics.leadStats': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			lead_stats?: {
				count?: {
					total?: number | null;
					new?: number | null;
					follow_up?: number | null;
				} | null;
				percentage?: {
					new?: string | null;
					follow_up?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'analytics.leadToReplyTime': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			lead_to_reply_time?: {
				average_time_diff?: string | null;
				median_time_diff?: string | null;
			} | null;
		} | null;
	};
	'analytics.leadsForFirstReply': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			leads_take_for_first_reply?: number | null;
		} | null;
	};
	'analytics.mailboxHealth': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			overall_mailbox_stats?: {
				total_connected?: number | null;
				in_use?: number | null;
				disconnected?: number | null;
				enabled_without_warmup?: number | null;
			} | null;
		} | null;
	};
	'analytics.monthWiseClientCount': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			monthly_stats?: Array<{
				month?: string | null;
				count?: string | null;
			}> | null;
		} | null;
	};
	'analytics.overview':
		| {
				success?: boolean | null;
				message?: string | null;
				data?: {
					overall_stats?: {
						sent?: number | null;
						opened?: number | null;
						replied?: number | null;
						bounced?: number | null;
					} | null;
					data_as_of?: string | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				message?: string | null;
				data?: {
					overall_stats?: {
						sent?: string | null;
						opened?: string | null;
						replied?: string | null;
						bounced?: string | null;
						unique_lead_count?: string | null;
						unique_open_count?: string | null;
						positive_replied?: number | null;
						open_rate?: string | null;
						reply_rate?: string | null;
						positive_reply_rate?: string | null;
						bounce_rate?: string | null;
					} | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				message?: string | null;
				data?: {
					overall_stats?: {
						sent?: number | null;
						opened?: number | null;
						replied?: number | null;
						bounced?: number | null;
						unique_lead_count?: number | null;
						unique_open_count?: number | null;
						positive_replied?: number | null;
						open_rate?: string | null;
						reply_rate?: string | null;
						positive_reply_rate?: string | null;
						bounce_rate?: string | null;
					} | null;
					data_as_of?: SmartleadJsonValue | null;
				} | null;
		  };
	'analytics.providerPerformance': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			email_providers_performance_overview?: {
				overall?: Array<{
					email_provider?: string | null;
					sent?: number | null;
					opened?: number | null;
					clicked?: number | null;
					replied?: number | null;
					unsubscribed?: number | null;
					bounced?: number | null;
				}> | null;
				tag_wise?: Array<{
					email_provider?: string | null;
					tag_name?: string | null;
					sent?: number | null;
					opened?: number | null;
					clicked?: number | null;
					replied?: number | null;
					unsubscribed?: number | null;
					bounced?: number | null;
				}> | null;
			} | null;
		} | null;
	};
	'analytics.teamBoardStats': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			team_board_stats?: Array<{
				id?: number | null;
				name?: string | null;
				profile_pic_url?: string | null;
				lead_count?: number | null;
				campaign_count?: number | null;
				reply_count?: number | null;
				positive_reply_count?: number | null;
				reply_rate?: string | null;
				positive_reply_rate?: string | null;
				average_reply_time?: string | null;
				unique_open_count?: number | null;
			}> | null;
		} | null;
	};
	'blockList.add': Record<string, SmartleadJsonValue>;
	'blockList.delete': Record<string, SmartleadJsonValue>;
	'blockList.deleteMany': {
		message?: string | null;
		data?: {
			deleted_count?: number | null;
		} | null;
	};
	'blockList.export': {
		ok?: boolean | null;
		data?: Array<{
			id?: number | null;
			email_or_domain?: string | null;
			client_id?: SmartleadJsonValue | null;
			source?: string | null;
			created_at?: string | null;
		}> | null;
		next_cursor?: string | null;
	};
	'blockList.list': Record<string, SmartleadJsonValue>;
	'campaignLeads.addMany':
		| {
				ok?: boolean | null;
				upload_count?: number | null;
				total_leads?: number | null;
				already_added_to_campaign?: number | null;
				duplicate_count?: number | null;
				invalid_email_count?: number | null;
				invalid_emails?: Array<SmartleadJsonValue> | null;
				block_count?: number | null;
				unsubscribed_leads?: number | null;
				bounce_count?: number | null;
				skipped_in_other_campaign_count?: number | null;
				is_lead_limit_exhausted?: boolean | null;
				lead_import_stopped_count?: number | null;
		  }
		| {
				ok?: boolean | null;
				upload_count?: number | null;
				total_leads?: number | null;
				already_added_to_campaign?: number | null;
				duplicate_count?: number | null;
				invalid_email_count?: number | null;
				invalid_emails?: Array<SmartleadJsonValue> | null;
				block_count?: number | null;
				unsubscribed_leads?: number | null;
				bounce_count?: number | null;
				skipped_in_other_campaign_count?: number | null;
				is_lead_limit_exhausted?: boolean | null;
				lead_import_stopped_count?: number | null;
				warnings?: Array<string> | null;
				blocked_emails?: Array<string> | null;
		  };
	'campaignLeads.delete': {
		ok?: boolean | null;
		deletedLeadsCount?: number | null;
	};
	'campaignLeads.deleteMany': {
		ok?: boolean | null;
		dry_run?: boolean | null;
		scope?: string | null;
		summary?: {
			lead_ids_processed?: Array<number> | null;
			lead_ids_not_found?: Array<SmartleadJsonValue> | null;
			campaign_mappings_deleted?: number | null;
			campaign_stats_stopped?: number | null;
			list_mappings_deleted?: number | null;
			tag_mappings_deleted?: number | null;
			client_mappings_deleted?: number | null;
			lead_rows_deleted?: number | null;
		} | null;
		request_id?: string | null;
	};
	'campaignLeads.list': {
		total_leads?: string | null;
		data?: Array<{
			campaign_lead_map_id?: number | null;
			lead_category_id?: number | null;
			status?: string | null;
			created_at?: string | null;
			lead?: {
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: SmartleadJsonValue | null;
				company_name?: string | null;
				website?: string | null;
				location?: SmartleadJsonValue | null;
				custom_fields?: {
					job_title?: string | null;
				} | null;
				linkedin_profile?: SmartleadJsonValue | null;
				company_url?: SmartleadJsonValue | null;
				is_unsubscribed?: boolean | null;
				unsubscribed_client_id_map?: Record<string, SmartleadJsonValue> | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'campaignLeads.listMessageHistory': {
		'789'?: {
			history?: Array<{
				stats_id?: string | null;
				from?: string | null;
				to?: string | null;
				type?: string | null;
				message_id?: string | null;
				time?: string | null;
				email_body?: string | null;
				subject?: string | null;
				email_seq_number?: string | null;
				open_count?: number | null;
				click_count?: number | null;
				click_details?: Record<string, SmartleadJsonValue> | null;
			}> | null;
			from?: string | null;
			to?: string | null;
		} | null;
	};
	'campaignLeads.pause': {
		ok?: boolean | null;
		data?: string | null;
	};
	'campaignLeads.resume': {
		ok?: boolean | null;
		data?: string | null;
	};
	'campaignLeads.update': {
		ok?: boolean | null;
	};
	'campaignStats.get': {
		total_stats?: string | null;
		data?: Array<{
			lead_name?: string | null;
			lead_email?: string | null;
			lead_category?: SmartleadJsonValue | null;
			sequence_number?: number | null;
			stats_id?: string | null;
			email_campaign_seq_id?: number | null;
			seq_variant_id?: SmartleadJsonValue | null;
			email_subject?: string | null;
			email_message?: string | null;
			sent_time?: string | null;
			open_time?: SmartleadJsonValue | null;
			click_time?: SmartleadJsonValue | null;
			reply_time?: SmartleadJsonValue | null;
			open_count?: number | null;
			click_count?: number | null;
			is_unsubscribed?: boolean | null;
			is_bounced?: boolean | null;
			sender_bounce?: boolean | null;
			ignore_reply?: boolean | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'campaignStats.getByDateRange': {
		id?: number | null;
		user_id?: number | null;
		created_at?: string | null;
		status?: string | null;
		name?: string | null;
		start_date?: string | null;
		end_date?: string | null;
		sent_count?: string | null;
		unique_sent_count?: string | null;
		open_count?: string | null;
		unique_open_count?: string | null;
		click_count?: string | null;
		unique_click_count?: string | null;
		reply_count?: string | null;
		total_reply_count?: string | null;
		non_ooo_reply_count?: string | null;
		block_count?: string | null;
		bounce_count?: string | null;
		unsubscribed_count?: string | null;
		total_count?: string | null;
		drafted_count?: string | null;
	};
	'campaignStats.leadStatistics': {
		hasMore?: boolean | null;
		data?: Array<{
			lead_id?: number | null;
			email_lead_map_id?: number | null;
			from?: string | null;
			to?: string | null;
			status?: string | null;
			created_at?: string | null;
			last_seq_num?: number | null;
			history?: Array<{
				stats_id?: string | null;
				type?: string | null;
				message_id?: string | null;
				time?: string | null;
				email_body?: string | null;
				subject?: string | null;
				email_seq_number?: string | null;
				open_count?: number | null;
				click_count?: number | null;
				click_details?: Record<string, SmartleadJsonValue> | null;
			}> | null;
		}> | null;
		skip?: number | null;
		limit?: number | null;
	};
	'campaignStats.mailboxStatistics': {
		ok?: boolean | null;
		data?: Array<{
			user_id?: number | null;
			email_campaign_id?: string | null;
			email_account_id?: number | null;
			from_email?: string | null;
			sent_time?: string | null;
			sent_count?: number | null;
			open_count?: number | null;
			click_count?: number | null;
			reply_count?: number | null;
			bounce_count?: number | null;
			unsubscribed_count?: number | null;
			sender_bounce_count?: number | null;
		}> | null;
	};
	'campaignStats.sequenceAnalytics': {
		ok?: boolean | null;
		data?: {
			campaign_id?: number | null;
			sequences?: Array<{
				id?: number | null;
				email_campaign_seq_id?: number | null;
				seq_number?: number | null;
				seq_type?: string | null;
				seq_schedule_type?: string | null;
				subject_line?: string | null;
				seq_title?: SmartleadJsonValue | null;
				total_stats?: {
					sent_count?: number | null;
					open_count?: number | null;
					click_count?: number | null;
					reply_count?: number | null;
					bounce_count?: number | null;
					sender_bounce_count?: number | null;
					unsubscribed_count?: number | null;
					skipped_count?: number | null;
					positive_reply_count?: number | null;
					open_percentage?: number | null;
					click_percentage?: number | null;
					reply_percentage?: number | null;
					bounce_percentage?: number | null;
				} | null;
				engagement_level?: string | null;
				variants?: Array<{
					id?: number | null;
					variant_label?: string | null;
					is_baseline?: boolean | null;
					created_at?: string | null;
					change_description?: SmartleadJsonValue | null;
					stats?: {
						sent_count?: number | null;
						open_count?: number | null;
						open_percentage?: number | null;
						click_count?: number | null;
						click_percentage?: number | null;
						reply_count?: number | null;
						reply_percentage?: number | null;
						bounce_count?: number | null;
						sender_bounce_count?: number | null;
						bounce_percentage?: number | null;
						unsubscribed_count?: number | null;
						positive_reply_count?: number | null;
					} | null;
				}> | null;
				linkedin_stats?: SmartleadJsonValue | null;
				manual_step_stats?: SmartleadJsonValue | null;
			}> | null;
		} | null;
	};
	'campaignStats.topLevel': {
		id?: number | null;
		user_id?: number | null;
		created_at?: string | null;
		status?: string | null;
		name?: string | null;
		sent_count?: string | null;
		open_count?: string | null;
		click_count?: string | null;
		reply_count?: string | null;
		block_count?: string | null;
		total_count?: string | null;
		sequence_count?: string | null;
		drafted_count?: string | null;
		tags?: Array<SmartleadJsonValue> | null;
		unique_sent_count?: string | null;
		unique_open_count?: string | null;
		unique_click_count?: string | null;
		client_id?: SmartleadJsonValue | null;
		bounce_count?: string | null;
		parent_campaign_id?: SmartleadJsonValue | null;
		unsubscribed_count?: string | null;
		campaign_lead_stats?: {
			total?: number | null;
			inprogress?: number | null;
			notStarted?: number | null;
			completed?: number | null;
			blocked?: number | null;
			paused?: number | null;
			stopped?: number | null;
			interested?: number | null;
			revenue?: number | null;
		} | null;
		team_member_id?: SmartleadJsonValue | null;
		send_as_plain_text?: boolean | null;
		client_name?: SmartleadJsonValue | null;
		client_email?: SmartleadJsonValue | null;
		client_company_name?: SmartleadJsonValue | null;
		sender_bounce_count?: string | null;
	};
	'campaignStats.topLevelByDate': {
		id?: number | null;
		user_id?: number | null;
		created_at?: string | null;
		status?: string | null;
		name?: string | null;
		start_date?: string | null;
		end_date?: string | null;
		total_count?: string | null;
		sent_count?: string | null;
		skipped_count?: string | null;
		open_count?: string | null;
		click_count?: string | null;
		reply_count?: string | null;
		bounce_count?: string | null;
		sender_bounce_count?: string | null;
		failed_count?: string | null;
		stopped_count?: string | null;
		unsubscribed_count?: string | null;
		ln_connection_req_pending_count?: string | null;
		ln_connection_req_accepted_count?: string | null;
		ln_connection_req_skipped_sent_msg_count?: string | null;
		positive_reply_count?: string | null;
	};
	'campaignWebhooks.delete': {
		ok?: boolean | null;
	};
	'campaigns.addEmailAccounts': {
		ok?: boolean | null;
		result?: Array<{
			id?: number | null;
			email_campaign_id?: number | null;
			email_account_id?: number | null;
		}> | null;
		added_count?: number | null;
		already_associated_count?: number | null;
	};
	'campaigns.addEmailAccountsByTag':
		| {
				ok?: boolean | null;
				result?: Array<{
					id?: number | null;
					email_campaign_id?: number | null;
					email_account_id?: number | null;
				}> | null;
				added_count?: number | null;
				already_associated_count?: number | null;
				tag_resolution?: {
					matched_tags?: Array<{
						id?: number | null;
						name?: string | null;
					}> | null;
					resolved_account_count?: number | null;
					disconnected_account_count?: number | null;
					skipped_disconnected_count?: number | null;
				} | null;
		  }
		| {
				ok?: boolean | null;
				result?: Array<SmartleadJsonValue> | null;
				added_count?: number | null;
				already_associated_count?: number | null;
				tag_resolution?: {
					matched_tags?: Array<{
						id?: number | null;
						name?: string | null;
					}> | null;
					resolved_account_count?: number | null;
					disconnected_account_count?: number | null;
					skipped_disconnected_count?: number | null;
				} | null;
				message?: string | null;
		  };
	'campaigns.addTags': {
		ok?: boolean | null;
		message?: string | null;
		campaign_ids?: Array<number> | null;
		tag_ids?: Array<number> | null;
		requested?: number | null;
		added?: number | null;
		already_present?: number | null;
	};
	'campaigns.allLeadsActivities': {
		ok?: boolean | null;
		data?: Array<{
			lead_id?: number | null;
			email_lead_map_id?: number | null;
			campaign_id?: number | null;
			status?: string | null;
			created_at?: string | null;
			current_seq_num?: number | null;
			campaign_name?: string | null;
			campaign_status?: string | null;
			activities?: Array<{
				stats_id?: string | null;
				message_id?: string | null;
				subject?: string | null;
				email_body?: string | null;
				sent_time?: string | null;
				from_email?: string | null;
				to_email?: string | null;
				email_seq_number?: string | null;
				open_count?: number | null;
				click_count?: number | null;
				click_details?: Record<string, SmartleadJsonValue> | null;
				reply_details?: {
					time?: string | null;
					reply_email_body?: string | null;
					message_id?: string | null;
				} | null;
				thread_replies?: Array<SmartleadJsonValue> | null;
			}> | null;
		}> | null;
		pagination?: {
			offset?: number | null;
			limit?: number | null;
			has_more?: boolean | null;
			returned_count?: number | null;
		} | null;
	};
	'campaigns.assignClient':
		| {
				ok?: boolean | null;
				message?: string | null;
				client?: {
					id?: number | null;
					email?: string | null;
				} | null;
		  }
		| {
				ok?: boolean | null;
				message?: string | null;
				client?: SmartleadJsonValue | null;
		  };
	'campaigns.bulkUpdateStatus': {
		ok?: boolean | null;
		status?: string | null;
		updated?: Array<number> | null;
		failed?: Array<{
			campaign_id?: number | null;
			status_code?: number | null;
			error?: string | null;
		}> | null;
	};
	'campaigns.create': {
		ok?: boolean | null;
		id?: number | null;
		name?: string | null;
		created_at?: string | null;
	};
	'campaigns.createPromptTemplate': {
		success?: boolean | null;
		data?: {
			template?: {
				id?: number | null;
				categories?: Array<number> | null;
				prompt_content?: string | null;
				is_active?: boolean | null;
			} | null;
		} | null;
	};
	'campaigns.createSubsequence': {
		ok?: boolean | null;
		id?: number | null;
		name?: string | null;
		parent_campaign_id?: number | null;
		created_at?: string | null;
	};
	'campaigns.delete': {
		ok?: boolean | null;
	};
	'campaigns.diagnostics': {
		success?: boolean | null;
		data?: {
			campaign?: {
				id?: number | null;
				name?: string | null;
				status?: string | null;
				createdAt?: string | null;
				startedAt?: string | null;
				completedAt?: SmartleadJsonValue | null;
				tracking?: {
					openTrackingDisabled?: boolean | null;
					clickTrackingDisabled?: boolean | null;
					sendAsPlainText?: boolean | null;
					forcePlainText?: boolean | null;
					trackSettings?: Array<SmartleadJsonValue> | null;
				} | null;
				user?: {
					id?: number | null;
					email?: string | null;
					name?: string | null;
				} | null;
			} | null;
			stats?: {
				leads?: {
					total?: number | null;
					completed?: number | null;
					scheduled?: number | null;
					paused?: number | null;
				} | null;
				emails?: {
					sent?: number | null;
					opened?: number | null;
					clicked?: number | null;
					replied?: number | null;
					bounced?: number | null;
					unsubscribed?: number | null;
				} | null;
				rates?: {
					openRate?: string | null;
					clickRate?: string | null;
					replyRate?: string | null;
					bounceRate?: string | null;
				} | null;
			} | null;
			emailAccounts?: {
				total?: number | null;
				connected?: number | null;
				disconnected?: Array<{
					id?: number | null;
					email?: string | null;
					isSmtpConnected?: boolean | null;
					isImapConnected?: boolean | null;
					dailyLimit?: number | null;
				}> | null;
			} | null;
			sequences?: number | null;
			errors?: Array<{
				error_message?: string | null;
				error_type?: string | null;
				error_count?: string | null;
				last_occurred?: string | null;
			}> | null;
			leadIntegrity?: {
				leadIntegrity?: {
					total_in_progress?: string | null;
					leads_with_no_emails?: string | null;
					stuck_leads?: string | null;
					total_bounces?: string | null;
					total_failed?: string | null;
					total_stopped?: string | null;
				} | null;
				bounceAnalysis?: {
					bounced_leads?: string | null;
					gmail_bounces?: string | null;
					outlook_bounces?: string | null;
					smtp_bounces?: string | null;
					unknown_type_bounces?: string | null;
					sender_bounces?: number | null;
					estimatedHardBounces?: number | null;
					estimatedSoftBounces?: number | null;
					sampleSize?: number | null;
					bounceTypeEstimationNote?: string | null;
					hardBounceContent?: Array<SmartleadJsonValue> | null;
					softBounceContent?: Array<SmartleadJsonValue> | null;
				} | null;
			} | null;
			diagnostics?: {
				isHealthy?: boolean | null;
				hasEmailAccounts?: boolean | null;
				hasActiveAccounts?: boolean | null;
				hasHighBounceRate?: boolean | null;
				hasRecentErrors?: boolean | null;
				tracking?: {
					openTrackingEnabled?: boolean | null;
					clickTrackingEnabled?: boolean | null;
					lowOpenRateAcceptable?: boolean | null;
					lowClickRateAcceptable?: boolean | null;
				} | null;
				recommendation?: Array<string> | null;
			} | null;
		} | null;
	};
	'campaigns.duplicate': {
		ok?: boolean | null;
		newCampaignId?: number | null;
	};
	'campaigns.exportLeads': FileOutput;
	'campaigns.get': {
		id?: number | null;
		user_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		status?: string | null;
		name?: string | null;
		track_settings?: Array<string> | null;
		scheduler_cron_value?: {
			tz?: string | null;
			days?: Array<number> | null;
			startHour?: string | null;
			endHour?: string | null;
		} | null;
		min_time_btwn_emails?: number | null;
		max_leads_per_day?: number | null;
		stop_lead_settings?: string | null;
		schedule_start_time?: SmartleadJsonValue | null;
		enable_ai_esp_matching?: boolean | null;
		send_as_plain_text?: boolean | null;
		follow_up_percentage?: number | null;
		unsubscribe_text?: string | null;
		parent_campaign_id?: SmartleadJsonValue | null;
		client_id?: number | null;
		add_unsubscribe_tag?: boolean | null;
		force_plain_text?: boolean | null;
		domain_level_rate_limit?: boolean | null;
		ai_categorisation_options?: Array<SmartleadJsonValue> | null;
		bounce_autopause_threshold?: number | null;
		auto_pause_domain_leads_on_reply?: boolean | null;
		auto_pause_domain_leads_reply_categories?: SmartleadJsonValue | null;
		ignore_ss_mailbox_sending_limit?: boolean | null;
		out_of_office_detection_settings?: SmartleadJsonValue | null;
		tags?: Array<{
			tag_id?: number | null;
			tag_name?: string | null;
			tag_color?: string | null;
		}> | null;
	};
	'campaigns.getEmailAccounts': Array<{
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		user_id?: number | null;
		from_name?: string | null;
		from_email?: string | null;
		username?: string | null;
		password?: string | null;
		smtp_host?: string | null;
		smtp_port?: number | null;
		smtp_port_type?: string | null;
		message_per_day?: number | null;
		different_reply_to_address?: string | null;
		is_different_imap_account?: boolean | null;
		imap_username?: string | null;
		imap_password?: string | null;
		imap_host?: string | null;
		imap_port?: number | null;
		imap_port_type?: string | null;
		signature?: string | null;
		custom_tracking_domain?: SmartleadJsonValue | null;
		bcc_email?: SmartleadJsonValue | null;
		is_smtp_success?: boolean | null;
		is_imap_success?: boolean | null;
		smtp_failure_error?: SmartleadJsonValue | null;
		imap_failure_error?: SmartleadJsonValue | null;
		type?: string | null;
		daily_sent_count?: number | null;
		client_id?: SmartleadJsonValue | null;
		warmup_details?: {
			id?: number | null;
			status?: string | null;
			total_sent_count?: number | null;
			total_spam_count?: number | null;
			warmup_reputation?: string | null;
		} | null;
		tags?: Array<{
			tag_id?: number | null;
			tag_name?: string | null;
			tag_color?: string | null;
		}> | null;
	}>;
	'campaigns.getLeadHistory': {
		history?: Array<{
			stats_id?: string | null;
			from?: string | null;
			to?: string | null;
			attachments?: SmartleadJsonValue | null;
			type?: string | null;
			message_id?: string | null;
			time?: string | null;
			email_body?: string | null;
			subject?: string | null;
			email_seq_number?: string | null;
			open_count?: number | null;
			click_count?: number | null;
			click_details?: Record<string, SmartleadJsonValue> | null;
			cc?: SmartleadJsonValue | null;
		}> | null;
		from?: string | null;
		to?: string | null;
	};
	'campaigns.getPromptTemplate':
		| {
				success?: boolean | null;
				data?: {
					template?: {
						id?: number | null;
						categories?: Array<number> | null;
						prompt_content?: string | null;
						is_active?: boolean | null;
					} | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				data?: {
					template?: SmartleadJsonValue | null;
				} | null;
		  };
	'campaigns.getSequences': Array<{
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		email_campaign_id?: number | null;
		seq_number?: number | null;
		seq_delay_details?: {
			delayInDays?: number | null;
			delay_in_days?: number | null;
		} | null;
		subject?: string | null;
		follow_up_subject?: SmartleadJsonValue | null;
		email_body?: string | null;
		sequence_variants?: SmartleadJsonValue | null;
	}>;
	'campaigns.getWebhookSummary': {
		success?: boolean | null;
		data?: {
			summary?: Array<{
				event_name?: string | null;
				status?: string | null;
				http_status?: string | null;
				status_text?: string | null;
				webhook_url?: string | null;
				count?: string | null;
			}> | null;
			timeRange?: {
				from?: string | null;
				to?: string | null;
			} | null;
		} | null;
	};
	'campaigns.getWebhooks': Array<{
		id?: number | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		webhook_url?: string | null;
		email_campaign_id?: number | null;
		event_types?: Array<string> | null;
		categories?: Array<string> | null;
	}>;
	'campaigns.list': Array<{
		id?: number | null;
		user_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		status?: string | null;
		name?: string | null;
		track_settings?: Array<string> | null;
		scheduler_cron_value?: {
			tz?: string | null;
			days?: Array<number> | null;
			endHour?: string | null;
			startHour?: string | null;
		} | null;
		min_time_btwn_emails?: number | null;
		max_leads_per_day?: number | null;
		stop_lead_settings?: string | null;
		schedule_start_time?: SmartleadJsonValue | null;
		enable_ai_esp_matching?: boolean | null;
		send_as_plain_text?: boolean | null;
		follow_up_percentage?: number | null;
		unsubscribe_text?: string | null;
		parent_campaign_id?: SmartleadJsonValue | null;
		client_id?: SmartleadJsonValue | null;
		tags?: Array<{
			tag_id?: number | null;
			tag_name?: string | null;
			tag_color?: string | null;
		}> | null;
	}>;
	'campaigns.markLeadComplete': {
		ok?: boolean | null;
		status?: {
			isLastSequence?: boolean | null;
			nextSequence?: {
				id?: number | null;
				delayInDays?: number | null;
			} | null;
		} | null;
	};
	'campaigns.reallocateMailboxes': {
		ok?: boolean | null;
		leads_reallocated?: number | null;
		to_email_account_ids?: Array<number> | null;
	};
	'campaigns.removeEmailAccounts': {
		ok?: boolean | null;
		result?: number | null;
	};
	'campaigns.removeTags': {
		ok?: boolean | null;
		message?: string | null;
		campaign_ids?: Array<number> | null;
		tag_ids?: Array<number> | null;
		requested?: number | null;
		removed?: number | null;
		not_present?: number | null;
	};
	'campaigns.replyEmailThread': {
		/** The response body as text. */
		text: string;
		/** The content type Smartlead answered with. */
		contentType: string | null;
	};
	'campaigns.retriggerWebhooks': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			affectedRows?: number | null;
			alreadyQueued?: boolean | null;
			timeRange?: {
				from?: string | null;
				to?: string | null;
			} | null;
		} | null;
	};
	'campaigns.saveWebhooks': {
		ok?: boolean | null;
		id?: number | null;
		name?: string | null;
		webhook_url?: string | null;
		email_campaign_id?: number | null;
		event_type_map?: {
			EMAIL_REPLY?: boolean | null;
			EMAIL_OPEN?: boolean | null;
		} | null;
		category_id_map?: {
			Interested?: boolean | null;
		} | null;
		user_id?: number | null;
	};
	'campaigns.searchLeads': {
		leads?: Array<{
			id?: number | null;
			current_seq_num?: number | null;
			status?: string | null;
			email_account_id?: number | null;
			spintax_modulo_index?: number | null;
			email_lead?: {
				id?: number | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				company_name?: string | null;
				phone_number?: SmartleadJsonValue | null;
				company_url?: string | null;
				website?: string | null;
				linkedin_profile?: SmartleadJsonValue | null;
				location?: SmartleadJsonValue | null;
				custom_fields?: Record<string, SmartleadJsonValue> | null;
				esp_domain_type?: number | null;
			} | null;
			email_account?: {
				username?: string | null;
			} | null;
		}> | null;
		lastSeenEclmId?: number | null;
		count?: number | null;
	};
	'campaigns.sendTestEmail': {
		success?: boolean | null;
		message?: string | null;
	};
	'campaigns.unsubscribeLead': {
		ok?: boolean | null;
	};
	'campaigns.updateFolder': {
		ok?: boolean | null;
		requested?: number | null;
		updated?: number | null;
		updated_campaign_ids?: Array<number> | null;
		not_found_campaign_ids?: Array<SmartleadJsonValue> | null;
	};
	'campaigns.updateLeadCategory': {
		ok?: boolean | null;
	};
	'campaigns.updateLeadEmailAccount': {
		ok?: boolean | null;
	};
	'campaigns.updatePromptTemplate': {
		success?: boolean | null;
		data?: {
			id?: number | null;
		} | null;
	};
	'campaigns.updateSchedule': {
		ok?: boolean | null;
	};
	'campaigns.updateSequences': {
		ok?: boolean | null;
		data?: {
			sequences?: Array<{
				seqNumber?: number | null;
				id?: number | null;
			}> | null;
		} | null;
	};
	'campaigns.updateSettings':
		| {
				ok?: boolean | null;
		  }
		| {
				ok?: boolean | null;
				ignored_fields?: Array<string> | null;
				message?: string | null;
		  };
	'campaigns.updateSpintaxDistribution': {
		ok?: boolean | null;
	};
	'campaigns.updateStatus': {
		ok?: boolean | null;
	};
	'campaigns.updateTeamMember': {
		ok?: boolean | null;
	};
	'clients.createApiKey': {
		message?: string | null;
		data?: {
			id?: number | null;
			key_name?: string | null;
			client_id?: number | null;
			user_id?: number | null;
			api_key?: string | null;
			status?: string | null;
			rate_limit_per_minute?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			client?: {
				id?: number | null;
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
				logo?: SmartleadJsonValue | null;
				user_id?: number | null;
				created_at?: string | null;
				logo_url?: SmartleadJsonValue | null;
				is_credit_assigned?: boolean | null;
				mobile_device_id?: SmartleadJsonValue | null;
				ga_view_access?: SmartleadJsonValue | null;
				client_preferences?: SmartleadJsonValue | null;
				plan_details?: {
					id?: number | null;
					plan_type?: string | null;
					trial_end_date?: SmartleadJsonValue | null;
					trial_start_date?: SmartleadJsonValue | null;
				} | null;
			} | null;
		} | null;
	};
	'clients.createCodeIntegration': {
		success?: boolean | null;
		data?: {
			id?: number | null;
		} | null;
	};
	'clients.delete': {
		ok?: boolean | null;
		clientId?: number | null;
		apiKeysRevoked?: number | null;
	};
	'clients.deleteApiKey': Record<string, SmartleadJsonValue>;
	'clients.get': {
		ok?: boolean | null;
		data?: {
			id?: number | null;
			uuid?: string | null;
			name?: string | null;
			email?: string | null;
			logo?: SmartleadJsonValue | null;
			user_id?: number | null;
			created_at?: string | null;
			logo_url?: SmartleadJsonValue | null;
			is_credit_assigned?: boolean | null;
			mobile_device_id?: SmartleadJsonValue | null;
			ga_view_access?: boolean | null;
			client_preferences?: Record<string, SmartleadJsonValue> | null;
			client_permissions?: Array<{
				permission?: Array<string> | null;
				retricted_category?: Array<number> | null;
			}> | null;
			client_code_integrations?: Array<{
				id?: number | null;
				snippet_name?: string | null;
				snippet_code?: string | null;
			}> | null;
		} | null;
	};
	'clients.list': Array<{
		id?: number | null;
		name?: string | null;
		email?: string | null;
		uuid?: string | null;
		created_at?: string | null;
		user_id?: number | null;
		logo?: SmartleadJsonValue | null;
		logo_url?: SmartleadJsonValue | null;
		client_permision?: {
			permission?: Array<string> | null;
			retricted_category?: Array<SmartleadJsonValue> | null;
		} | null;
	}>;
	'clients.listApiKeys': Array<Record<string, SmartleadJsonValue>>;
	'clients.resetApiKey': Record<string, SmartleadJsonValue>;
	'clients.update': {
		ok?: boolean | null;
		clientId?: number | null;
		name?: string | null;
		email?: string | null;
	};
	'emailAccounts.addOauth': {
		ok?: boolean | null;
		message?: string | null;
		emailAccountId?: number | null;
		warmupKey?: string | null;
	};
	'emailAccounts.addSmtp': {
		ok?: boolean | null;
		message?: string | null;
		emailAccountId?: number | null;
		warmupKey?: string | null;
	};
	'emailAccounts.bulkUpdateConfig': {
		message?: string | null;
	};
	'emailAccounts.bulkWarmup': {
		ok?: boolean | null;
		message?: string | null;
		updated_count?: number | null;
	};
	'emailAccounts.bulkWarmupStats': {
		ok?: boolean | null;
		start_date?: string | null;
		end_date?: string | null;
		data?: Array<{
			email_account_id?: number | null;
			from_email?: string | null;
			stats?: {
				id?: number | null;
				sent_count?: string | null;
				spam_count?: string | null;
				warmup_email_received_count?: string | null;
				inbox_count?: string | null;
				stats_by_date?: Array<{
					date?: string | null;
					sent_count?: number | null;
					reply_count?: number | null;
					save_from_spam_count?: number | null;
					id?: number | null;
				}> | null;
			} | null;
		}> | null;
		not_found?: Array<number> | null;
		failed?: Array<number> | null;
	};
	'emailAccounts.delete': {
		ok?: boolean | null;
		message?: string | null;
		emailAccountId?: number | null;
	};
	'emailAccounts.dnsCheck': {
		ok?: boolean | null;
		checked_at?: string | null;
		data?: Array<{
			email_account_id?: number | null;
			from_email?: string | null;
			domain?: string | null;
			mx?: boolean | null;
			spf?: boolean | null;
			dkim?: boolean | null;
			dmarc?: boolean | null;
			stored_dns_validation_status?: {
				isSPFVerified?: boolean | null;
				isDKIMVerified?: boolean | null;
				isDMARCVerified?: boolean | null;
				lastVerifiedTime?: string | null;
			} | null;
		}> | null;
		not_found?: Array<number> | null;
		failed?: Array<number> | null;
	};
	'emailAccounts.domainDeliverability': {
		success?: boolean | null;
		data?: {
			domain?: string | null;
			dnsRecords?: {
				mx?: {
					exists?: boolean | null;
					records?: Array<{
						priority?: number | null;
						exchange?: string | null;
					}> | null;
				} | null;
				spf?: {
					exists?: boolean | null;
					record?: string | null;
				} | null;
				dkim?: {
					exists?: boolean | null;
					checked?: string | null;
				} | null;
				dmarc?: {
					exists?: boolean | null;
					record?: SmartleadJsonValue | null;
				} | null;
			} | null;
			blacklistStatus?: {
				isBlacklisted?: boolean | null;
				count?: number | null;
				details?: SmartleadJsonValue | null;
			} | null;
			reputation?: {
				last30Days?: {
					sent?: number | null;
					bounced?: number | null;
					replied?: number | null;
					opened?: number | null;
					bounceRate?: string | null;
					replyRate?: string | null;
				} | null;
			} | null;
			diagnostics?: {
				hasValidMX?: boolean | null;
				hasSpf?: boolean | null;
				hasDkim?: boolean | null;
				hasDmarc?: boolean | null;
				isBlacklisted?: boolean | null;
				hasHighBounceRate?: boolean | null;
				recommendation?: Array<string> | null;
			} | null;
		} | null;
	};
	'emailAccounts.get': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		user_id?: number | null;
		from_name?: string | null;
		from_email?: string | null;
		username?: string | null;
		password?: string | null;
		smtp_host?: string | null;
		smtp_port?: number | null;
		smtp_port_type?: string | null;
		message_per_day?: number | null;
		is_smtp_success?: boolean | null;
		is_imap_success?: boolean | null;
		type?: string | null;
		daily_sent_count?: number | null;
		client_id?: SmartleadJsonValue | null;
		is_suspended?: boolean | null;
		use_whitelabel_credentials?: boolean | null;
		dns_validation_status?: SmartleadJsonValue | null;
		warmup_details?: {
			id?: number | null;
			status?: string | null;
			created_at?: string | null;
			reply_rate?: number | null;
			warmup_key_id?: string | null;
			blocked_reason?: SmartleadJsonValue | null;
			total_sent_count?: number | null;
			total_spam_count?: number | null;
			warmup_max_count?: number | null;
			warmup_min_count?: number | null;
			is_warmup_blocked?: boolean | null;
			max_email_per_day?: number | null;
			warmup_reputation?: number | null;
			is_rampup_enabled?: boolean | null;
			rampup_value?: number | null;
			auto_adjust_warmup?: boolean | null;
			use_custom_domain?: boolean | null;
			send_warmups_only_on_weekdays?: boolean | null;
			daily_reply_limit?: number | null;
		} | null;
		campaign_ids?: Array<number> | null;
	};
	'emailAccounts.getByEmail': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		user_id?: number | null;
		from_name?: string | null;
		from_email?: string | null;
		username?: string | null;
		password?: string | null;
		smtp_host?: string | null;
		smtp_port?: number | null;
		smtp_port_type?: string | null;
		message_per_day?: number | null;
		is_smtp_success?: boolean | null;
		is_imap_success?: boolean | null;
		type?: string | null;
		daily_sent_count?: number | null;
		client_id?: SmartleadJsonValue | null;
		warmup_details?: {
			id?: number | null;
			status?: string | null;
			created_at?: string | null;
			reply_rate?: number | null;
			warmup_key_id?: string | null;
			blocked_reason?: SmartleadJsonValue | null;
			total_sent_count?: number | null;
			total_spam_count?: number | null;
			warmup_max_count?: number | null;
			warmup_min_count?: number | null;
			is_warmup_blocked?: boolean | null;
			max_email_per_day?: number | null;
			warmup_reputation?: number | null;
		} | null;
		campaign_ids?: Array<number> | null;
	};
	'emailAccounts.list': Array<{
		id?: number | null;
		created_at?: string | null;
		expires_at?: string | null;
		updated_at?: string | null;
		user_id?: number | null;
		from_name?: string | null;
		from_email?: string | null;
		minTimeToWaitInMins?: number | null;
		username?: string | null;
		password?: string | null;
		smtp_host?: string | null;
		smtp_port?: number | null;
		smtp_port_type?: string | null;
		message_per_day?: number | null;
		different_reply_to_address?: SmartleadJsonValue | null;
		is_different_imap_account?: boolean | null;
		imap_username?: string | null;
		imap_password?: string | null;
		imap_host?: string | null;
		imap_port?: number | null;
		imap_port_type?: string | null;
		signature?: string | null;
		custom_tracking_domain?: SmartleadJsonValue | null;
		bcc_email?: SmartleadJsonValue | null;
		is_smtp_success?: boolean | null;
		is_imap_success?: boolean | null;
		smtp_failure_error?: SmartleadJsonValue | null;
		imap_failure_error?: SmartleadJsonValue | null;
		type?: string | null;
		daily_sent_count?: number | null;
		client_id?: SmartleadJsonValue | null;
		dns_validation_status?: SmartleadJsonValue | null;
		campaign_count?: number | null;
		is_connected_to_campaign?: SmartleadJsonValue | null;
		tags?: Array<{
			tag_id?: number | null;
			tag_name?: string | null;
			tag_color?: string | null;
		}> | null;
		warmup_details?: {
			status?: string | null;
			total_sent_count?: number | null;
			total_spam_count?: number | null;
			warmup_reputation?: string | null;
			warmup_key_id?: string | null;
			warmup_created_at?: string | null;
			reply_rate?: number | null;
			blocked_reason?: SmartleadJsonValue | null;
			warmup_min_count?: number | null;
			warmup_max_count?: number | null;
			max_email_per_day?: number | null;
			is_rampup_enabled?: boolean | null;
			rampup_value?: number | null;
		} | null;
		campaign_ids?: Array<number> | null;
	}>;
	'emailAccounts.listTags': Array<{
		id?: number | null;
		name?: string | null;
		color?: string | null;
	}>;
	'emailAccounts.reconnectFailed': {
		ok?: boolean | null;
		message?: string | null;
	};
	'emailAccounts.sendWarmupUnblockOtp': {
		ok?: boolean | null;
		data?: string | null;
	};
	'emailAccounts.suspend': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			accountId?: number | null;
			isSuspended?: boolean | null;
		} | null;
	};
	'emailAccounts.unsuspend': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			accountId?: number | null;
			isSuspended?: boolean | null;
		} | null;
	};
	'emailAccounts.update': {
		ok?: boolean | null;
		message?: string | null;
		emailAccountId?: number | null;
	};
	'emailAccounts.verifyWarmupUnblockOtp': {
		ok?: boolean | null;
		data?: string | null;
	};
	'emailAccounts.warmupSettings': {
		ok?: boolean | null;
		message?: string | null;
		emailAccountId?: number | null;
		warmupKey?: string | null;
	};
	'emailAccounts.warmupStats': {
		id?: number | null;
		sent_count?: string | null;
		spam_count?: string | null;
		warmup_email_received_count?: string | null;
		inbox_count?: string | null;
		stats_by_date?: Array<{
			date?: string | null;
			sent_count?: number | null;
			reply_count?: number | null;
			save_from_spam_count?: number | null;
			id?: number | null;
		}> | null;
	};
	'inbox.associateUntrackedReply': {
		sucess?: boolean | null;
		message?: string | null;
		data?: {
			leadMapId?: number | null;
			swMessageId?: string | null;
		} | null;
	};
	'inbox.blockDomains': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			blocked_domains?: number | null;
		} | null;
	};
	'inbox.createNote': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			note?: Array<{
				id?: string | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'inbox.createSavedView': {
		success?: boolean | null;
		data?: {
			id?: number | null;
			name?: string | null;
			filters?: {
				emailStatus?: string | null;
				leadCategories?: {
					categoryIdsIn?: Array<number> | null;
				} | null;
			} | null;
			limitedAccess?: boolean | null;
			teamMemberId?: SmartleadJsonValue | null;
			clientId?: SmartleadJsonValue | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
	};
	'inbox.createTask': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			task?: Array<{
				id?: number | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'inbox.forward': {
		ok?: boolean | null;
		messageId?: string | null;
		status?: string | null;
	};
	'inbox.get':
		| {
				ok?: boolean | null;
				data?: Array<{
					lead_category_id?: number | null;
					last_sent_time?: string | null;
					last_reply_time?: string | null;
					has_new_unread_email?: boolean | null;
					email_account_id?: number | null;
					revenue?: string | null;
					is_pushed_to_sub_sequence?: boolean | null;
					lead_first_name?: string | null;
					lead_last_name?: string | null;
					lead_email?: string | null;
					email_lead_id?: string | null;
					email_lead_map_id?: string | null;
					lead_status?: string | null;
					current_sequence_number?: number | null;
					sub_sequence_id?: SmartleadJsonValue | null;
					old_replaced_lead_data?: SmartleadJsonValue | null;
					lead_next_timestamp_to_send?: string | null;
					email_campaign_seq_id?: number | null;
					is_important?: boolean | null;
					is_archived?: boolean | null;
					is_snoozed?: boolean | null;
					team_member_id?: SmartleadJsonValue | null;
					is_ooo_automated_push_lead?: boolean | null;
					email_campaign_id?: number | null;
					email_campaign_name?: string | null;
					client_id?: SmartleadJsonValue | null;
					belongs_to_sub_sequence?: boolean | null;
					campaign_sending_schedule?: {
						tz?: string | null;
						days?: Array<number> | null;
						startHour?: string | null;
						endHour?: string | null;
					} | null;
				}> | null;
		  }
		| {
				ok?: boolean | null;
				data?: Array<SmartleadJsonValue> | null;
		  };
	'inbox.getArchived': {
		total_count?: number | null;
	};
	'inbox.getAssigned': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.getImportant': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.getMessages':
		| {
				ok?: boolean | null;
				data?: Array<{
					lead_category_id?: number | null;
					last_sent_time?: string | null;
					last_reply_time?: string | null;
					has_new_unread_email?: boolean | null;
					email_account_id?: number | null;
					revenue?: string | null;
					is_pushed_to_sub_sequence?: boolean | null;
					lead_first_name?: string | null;
					lead_last_name?: string | null;
					lead_email?: string | null;
					email_lead_id?: string | null;
					email_lead_map_id?: string | null;
					lead_status?: string | null;
					current_sequence_number?: number | null;
					sub_sequence_id?: SmartleadJsonValue | null;
					old_replaced_lead_data?: SmartleadJsonValue | null;
					lead_next_timestamp_to_send?: string | null;
					email_campaign_seq_id?: number | null;
					is_important?: boolean | null;
					is_archived?: boolean | null;
					is_snoozed?: boolean | null;
					team_member_id?: SmartleadJsonValue | null;
					is_ooo_automated_push_lead?: boolean | null;
					email_campaign_id?: number | null;
					email_campaign_name?: string | null;
					client_id?: SmartleadJsonValue | null;
					belongs_to_sub_sequence?: boolean | null;
					campaign_sending_schedule?: {
						tz?: string | null;
						days?: Array<number> | null;
						startHour?: string | null;
						endHour?: string | null;
					} | null;
				}> | null;
				offset?: number | null;
				limit?: number | null;
		  }
		| {
				ok?: boolean | null;
				data?: Array<{
					lead_category_id?: number | null;
					last_sent_time?: string | null;
					last_reply_time?: string | null;
					has_new_unread_email?: boolean | null;
					email_account_id?: number | null;
					revenue?: string | null;
					is_pushed_to_sub_sequence?: boolean | null;
					lead_first_name?: string | null;
					lead_last_name?: string | null;
					lead_email?: string | null;
					email_lead_id?: string | null;
					email_lead_map_id?: string | null;
					lead_status?: string | null;
					current_sequence_number?: number | null;
					sub_sequence_id?: SmartleadJsonValue | null;
					old_replaced_lead_data?: SmartleadJsonValue | null;
					lead_next_timestamp_to_send?: string | null;
					email_campaign_seq_id?: number | null;
					is_important?: boolean | null;
					is_archived?: boolean | null;
					is_snoozed?: boolean | null;
					team_member_id?: SmartleadJsonValue | null;
					is_ooo_automated_push_lead?: boolean | null;
					email_campaign_id?: number | null;
					email_campaign_name?: string | null;
					client_id?: SmartleadJsonValue | null;
					belongs_to_sub_sequence?: boolean | null;
					campaign_sending_schedule?: {
						tz?: string | null;
						days?: Array<number> | null;
						startHour?: string | null;
						endHour?: string | null;
					} | null;
					email_history?: Array<{
						stats_id?: string | null;
						from?: string | null;
						to?: string | null;
						type?: string | null;
						message_id?: string | null;
						time?: string | null;
						email_body?: string | null;
						subject?: string | null;
						email_seq_number?: string | null;
						open_count?: number | null;
						click_count?: number | null;
						click_details?: Record<string, SmartleadJsonValue> | null;
						cc?: SmartleadJsonValue | null;
						attachments?: Array<SmartleadJsonValue> | null;
					}> | null;
				}> | null;
				offset?: number | null;
				limit?: number | null;
		  };
	'inbox.getReminders': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.getScheduled': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.getSent': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.getSnoozed': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.getUnread': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.getUnreadCount': {
		ok?: boolean | null;
		count?: number | null;
	};
	'inbox.getUntracked': {
		ok?: boolean | null;
		data?: {
			success?: boolean | null;
			message?: string | null;
			data?: {
				replies?: Array<{
					id?: string | null;
					account_id?: number | null;
					message_id?: string | null;
					uid?: string | null;
					sender_detail?: string | null;
					recipient_detail?: string | null;
					cc?: SmartleadJsonValue | null;
					bcc?: SmartleadJsonValue | null;
					subject?: string | null;
					visible_text?: string | null;
					reply_picked_time?: string | null;
					is_read?: boolean | null;
					has_attachment?: boolean | null;
					created_at?: string | null;
					updated_at?: string | null;
					body?: string | null;
					attachments?: Array<{
						id?: string | null;
						file_type?: string | null;
						file_size?: number | null;
						file_name?: string | null;
						charset?: SmartleadJsonValue | null;
						file_url?: string | null;
						is_download_skipped?: boolean | null;
						created_at?: string | null;
					}> | null;
				}> | null;
				totalCount?: number | null;
				pagination?: {
					limit?: number | null;
					offset?: number | null;
					totalCount?: number | null;
					hasMore?: boolean | null;
				} | null;
			} | null;
		} | null;
	};
	'inbox.getViews': {
		ok?: boolean | null;
		data?: Array<{
			lead_category_id?: number | null;
			last_sent_time?: string | null;
			last_reply_time?: string | null;
			has_new_unread_email?: boolean | null;
			email_account_id?: number | null;
			revenue?: string | null;
			is_pushed_to_sub_sequence?: boolean | null;
			lead_first_name?: string | null;
			lead_last_name?: string | null;
			lead_email?: string | null;
			email_lead_id?: string | null;
			email_lead_map_id?: string | null;
			lead_status?: string | null;
			current_sequence_number?: number | null;
			sub_sequence_id?: SmartleadJsonValue | null;
			old_replaced_lead_data?: SmartleadJsonValue | null;
			lead_next_timestamp_to_send?: string | null;
			email_campaign_seq_id?: number | null;
			is_important?: boolean | null;
			is_archived?: boolean | null;
			is_snoozed?: boolean | null;
			team_member_id?: SmartleadJsonValue | null;
			is_ooo_automated_push_lead?: boolean | null;
			email_campaign_id?: number | null;
			email_campaign_name?: string | null;
			client_id?: SmartleadJsonValue | null;
			belongs_to_sub_sequence?: boolean | null;
			campaign_sending_schedule?: {
				tz?: string | null;
				days?: Array<number> | null;
				startHour?: string | null;
				endHour?: string | null;
			} | null;
		}> | null;
		offset?: number | null;
		limit?: number | null;
	};
	'inbox.ignoreReply': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			updated?: number | null;
		} | null;
	};
	'inbox.markRead': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			updated?: number | null;
		} | null;
	};
	'inbox.pushToSubsequence': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			sub_sequence_id?: number | null;
			delay_days?: number | null;
		} | null;
	};
	'inbox.replyStatus': {
		ok?: boolean | null;
		data?: {
			message_id?: string | null;
			status?: string | null;
			status_message?: string | null;
			event_time?: string | null;
			scheduled_time?: SmartleadJsonValue | null;
			email_stats_id?: string | null;
		} | null;
	};
	'inbox.resumeLead': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			status?: string | null;
			nextSeqId?: number | null;
		} | null;
	};
	'inbox.setReminder': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			reminder?: Array<{
				id?: number | null;
				reminder_time?: string | null;
			}> | null;
		} | null;
	};
	'inbox.updateCategory': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			updated?: number | null;
		} | null;
	};
	'inbox.updateRevenue': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			updated?: number | null;
		} | null;
	};
	'inbox.updateTeamMember': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			success?: boolean | null;
			updated?: number | null;
		} | null;
	};
	'leadCategories.create': {
		ok?: boolean | null;
		data?: {
			id?: number | null;
			name?: string | null;
			user_id?: number | null;
			sentiment_type?: string | null;
			colour_code?: string | null;
			created_at?: string | null;
		} | null;
	};
	'leadCategories.delete': {
		ok?: boolean | null;
		message?: string | null;
	};
	'leadCategories.list': Array<{
		id?: number | null;
		name?: string | null;
		sentiment_type?: SmartleadJsonValue | null;
		created_at?: string | null;
	}>;
	'leadCategories.update': {
		ok?: boolean | null;
		data?: {
			id?: number | null;
			name?: string | null;
			user_id?: number | null;
			sentiment_type?: SmartleadJsonValue | null;
			colour_code?: string | null;
			created_at?: string | null;
		} | null;
	};
	'leadLists.assignTags': {
		ok?: boolean | null;
		message?: string | null;
	};
	'leadLists.create': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			id?: number | null;
			list_name?: string | null;
			user_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'leadLists.delete': {
		ok?: boolean | null;
		message?: string | null;
	};
	'leadLists.get': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			id?: number | null;
			list_name?: string | null;
			user_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			leadListTagMappings?: Array<{
				id?: number | null;
				list_id?: number | null;
				tag_id?: number | null;
				tag?: {
					id?: number | null;
					name?: string | null;
					color?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'leadLists.getLeads': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			leads?: Array<{
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				company_name?: string | null;
				website?: string | null;
				location?: string | null;
				custom_fields?: Record<string, SmartleadJsonValue> | null;
				user_id?: number | null;
				created_at?: string | null;
				linkedin_profile?: string | null;
				company_url?: SmartleadJsonValue | null;
				id?: string | null;
				is_unsubscribed?: boolean | null;
				webhook_logs?: SmartleadJsonValue | null;
				unsubscribed_from_campaign_id?: SmartleadJsonValue | null;
				message_id?: SmartleadJsonValue | null;
				esp_domain_type?: number | null;
				unsubscribed_client_id_map?: Record<string, SmartleadJsonValue> | null;
				linkedin_profile_data?: SmartleadJsonValue | null;
				timezone?: SmartleadJsonValue | null;
				seg_type?: SmartleadJsonValue | null;
				source?: SmartleadJsonValue | null;
				email_domain?: string | null;
				email_campaign_leads_mappings_count?: {
					active_count?: number | null;
					total_inactive_count?: number | null;
					previously_active_count?: number | null;
					archived_count?: number | null;
					yet_to_use_count?: number | null;
				} | null;
				category_ids?: Array<SmartleadJsonValue> | null;
			}> | null;
			lastSeenLeadId?: string | null;
			totalCount?: number | null;
		} | null;
	};
	'leadLists.getStats': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			count?: number | null;
			countActive?: number | null;
			countInactive?: number | null;
		} | null;
	};
	'leadLists.importLeads': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			uploadedCount?: number | null;
			duplicateCount?: number | null;
			totalCount?: number | null;
			invalidCount?: number | null;
		} | null;
	};
	'leadLists.list': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			lists?: Array<{
				id?: number | null;
				list_name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				leads_count?: number | null;
				active_leads_count?: number | null;
				tag_ids?: SmartleadJsonValue | null;
			}> | null;
			totalCount?: number | null;
		} | null;
	};
	'leadLists.pushBetweenLists': {
		ok?: boolean | null;
		message?: string | null;
	};
	'leadLists.pushToCampaign': {
		ok?: boolean | null;
		message?: string | null;
	};
	'leadLists.update': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			id?: number | null;
			list_name?: string | null;
			user_id?: number | null;
			custom_fields?: SmartleadJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'leads.bulkPauseResume':
		| {
				ok?: boolean | null;
				action?: string | null;
				updated?: Array<number> | null;
				failed?: Array<SmartleadJsonValue> | null;
		  }
		| {
				ok?: boolean | null;
				action?: string | null;
				updated?: Array<number> | null;
				failed?: Array<{
					lead_id?: number | null;
					status_code?: number | null;
					error?: string | null;
					code?: string | null;
				}> | null;
		  }
		| {
				ok?: boolean | null;
				action?: string | null;
				updated?: Array<SmartleadJsonValue> | null;
				failed?: Array<{
					lead_id?: number | null;
					status_code?: number | null;
					error?: string | null;
				}> | null;
		  };
	'leads.campaignOverview': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			id?: number | null;
			email?: string | null;
			last_name?: string | null;
			first_name?: string | null;
			phone_number?: SmartleadJsonValue | null;
			company_name?: string | null;
			website?: string | null;
			company_url?: string | null;
			location?: SmartleadJsonValue | null;
			custom_fields?: Record<string, SmartleadJsonValue> | null;
			linkedin_profile?: SmartleadJsonValue | null;
			esp_domain_type?: number | null;
			email_campaign_leads_mappings?: Array<{
				id?: string | null;
				status?: string | null;
				lead_category_id?: SmartleadJsonValue | null;
				revenue?: SmartleadJsonValue | null;
				current_seq_num?: string | null;
				next_timestamp_to_reach?: string | null;
				email_campaign_id?: string | null;
				email_account_id?: string | null;
				is_active?: boolean | null;
				email_campaign?: {
					id?: string | null;
					name?: string | null;
					status?: string | null;
					sequence_count?: number | null;
				} | null;
			}> | null;
		} | null;
	};
	'leads.deleteMany': {
		ok?: boolean | null;
		message?: string | null;
	};
	'leads.get': {
		ok?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			phone_number?: SmartleadJsonValue | null;
			company_name?: string | null;
			website?: string | null;
			location?: SmartleadJsonValue | null;
			custom_fields?: {
				job_title?: string | null;
			} | null;
			user_id?: number | null;
			created_at?: string | null;
			linkedin_profile?: SmartleadJsonValue | null;
			company_url?: SmartleadJsonValue | null;
			is_unsubscribed?: boolean | null;
			unsubscribed_client_id_map?: Record<string, SmartleadJsonValue> | null;
		}> | null;
	};
	'leads.getByEmail':
		| {
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
				email?: string | null;
				phone_number?: string | null;
				company_name?: string | null;
				website?: string | null;
				location?: string | null;
				linkedin_profile?: string | null;
				company_url?: string | null;
				custom_fields?: {
					job_title?: string | null;
					industry?: string | null;
				} | null;
				is_unsubscribed?: boolean | null;
				unsubscribed_client_id_map?: SmartleadJsonValue | null;
				created_at?: string | null;
				lead_campaign_data?: Array<{
					campaign_lead_map_id?: number | null;
					campaign_id?: number | null;
					campaign_name?: string | null;
					client_id?: number | null;
					client_email?: string | null;
					lead_category_id?: number | null;
					last_reply_at?: string | null;
					last_sent_at?: string | null;
					last_activity_at?: string | null;
				}> | null;
		  }
		| Record<string, SmartleadJsonValue>;
	'leads.resubscribe': {
		ok?: boolean | null;
		level?: string | null;
		campaign_id?: SmartleadJsonValue | null;
		client_id?: SmartleadJsonValue | null;
		cleared?: Array<number> | null;
		skipped?: Array<{
			lead_id?: number | null;
			reason?: string | null;
		}> | null;
	};
	'leads.sequenceDetails': {
		ok?: boolean | null;
		message?: string | null;
		data?: Array<{
			status?: string | null;
			sent_time?: SmartleadJsonValue | null;
			status_message?: SmartleadJsonValue | null;
			email_campaign_seq_id?: number | null;
		}> | null;
	};
	'leads.unsubscribe': {
		ok?: boolean | null;
	};
	'mailboxTags.assign': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			results?: Array<{
				email_account_id?: number | null;
				tag_id?: number | null;
				action?: string | null;
				reason?: string | null;
			}> | null;
			summary?: {
				total_processed?: number | null;
				added?: number | null;
				skipped?: number | null;
				failed?: number | null;
			} | null;
		} | null;
	};
	'mailboxTags.create': {
		ok?: boolean | null;
		message?: string | null;
		data?: {
			id?: number | null;
			name?: string | null;
			color?: string | null;
			user_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'mailboxTags.list': {
		success?: boolean | null;
		data?: Array<{
			email_account_id?: number | null;
			email_id?: string | null;
			tags?: Array<{
				tag_id?: number | null;
				tag_name?: string | null;
			}> | null;
		}> | null;
	};
	'mailboxTags.remove': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			results?: Array<{
				email_account_id?: number | null;
				tag_id?: number | null;
				action?: string | null;
				reason?: string | null;
			}> | null;
			summary?: {
				total_processed?: number | null;
				deleted?: number | null;
				skipped?: number | null;
				failed?: number | null;
			} | null;
		} | null;
	};
	'mailboxTags.update': {
		ok?: boolean | null;
		message?: string | null;
		data?: number | null;
	};
	'prospecting.cities': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			city_name?: string | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			offset?: number | null;
			page?: number | null;
			count?: number | null;
		} | null;
		search?: SmartleadJsonValue | null;
	};
	'prospecting.company': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			company_name?: string | null;
		}> | null;
	};
	'prospecting.countries': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			country_name?: string | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			offset?: number | null;
			page?: number | null;
			count?: number | null;
		} | null;
		search?: SmartleadJsonValue | null;
	};
	'prospecting.departments': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			department_name?: string | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			offset?: number | null;
			page?: number | null;
			count?: number | null;
		} | null;
		search?: SmartleadJsonValue | null;
	};
	'prospecting.domain': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			domain_name?: string | null;
		}> | null;
	};
	'prospecting.fetchContacts': {
		success?: boolean | null;
		message?: string | null;
		credits_used?: number | null;
		credits_remaining?: number | null;
		data?: {
			list?: Array<{
				id?: string | null;
				firstName?: string | null;
				lastName?: string | null;
				fullName?: string | null;
				title?: string | null;
				company?: {
					name?: string | null;
					website?: string | null;
				} | null;
				email?: string | null;
				status?: string | null;
			}> | null;
			total_count?: number | null;
			visual_limit?: number | null;
			visual_offset?: number | null;
			metrics?: {
				totalContacts?: number | null;
				totalEmails?: number | null;
				noEmailFound?: number | null;
				invalidEmails?: number | null;
				catchAllEmails?: number | null;
				verifiedEmails?: number | null;
				completed?: number | null;
			} | null;
		} | null;
	};
	'prospecting.fetchProgress': {
		filter_id?: number | null;
		state?: string | null;
		total?: number | null;
		completed?: number | null;
		pending?: number | null;
		in_progress?: number | null;
		queued_ahead?: number | null;
		rate_per_min?: number | null;
		eta_seconds?: number | null;
		queue_wait_seconds?: number | null;
		eta_confidence?: string | null;
		eta_capped?: boolean | null;
		updated_at?: string | null;
	};
	'prospecting.fetchedSearches': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			fetchedLeads?: Array<{
				id?: number | null;
				user_id?: number | null;
				search_string?: string | null;
				filter_details?: {
					title?: Array<string> | null;
					country?: Array<string> | null;
					limit?: number | null;
				} | null;
				type?: string | null;
				include_owned?: boolean | null;
				is_saved?: boolean | null;
				is_fetched?: boolean | null;
				fetch_details?: {
					metrics?: {
						totalContacts?: number | null;
						totalEmails?: number | null;
						noEmailFound?: number | null;
						invalidEmails?: number | null;
						catchAllEmails?: number | null;
						verifiedEmails?: number | null;
						completed?: number | null;
						totalPhoneNumbers?: number | null;
					} | null;
					leads_found?: number | null;
					email_fetched?: number | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			totalCount?: number | null;
		} | null;
	};
	'prospecting.findEmails': {
		success?: boolean | null;
		message?: string | null;
		credits_used?: number | null;
		credits_remaining?: number | null;
		data?: Array<{
			firstName?: string | null;
			lastName?: string | null;
			companyDomain?: string | null;
			email_id?: string | null;
			status?: string | null;
			verification_status?: string | null;
			source?: string | null;
		}> | null;
	};
	'prospecting.getContacts': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			list?: Array<{
				id?: string | null;
				firstName?: string | null;
				lastName?: string | null;
				fullName?: string | null;
				title?: string | null;
				company?: {
					name?: string | null;
					website?: string | null;
				} | null;
				email?: string | null;
				verificationStatus?: string | null;
				status?: string | null;
			}> | null;
			pagination?: {
				filterId?: number | null;
				limit?: number | null;
				offset?: number | null;
				total?: number | null;
				hasMore?: boolean | null;
			} | null;
			totalCount?: number | null;
		} | null;
	};
	'prospecting.headCounts': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			head_count?: string | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			offset?: number | null;
			page?: number | null;
			count?: number | null;
		} | null;
		search?: SmartleadJsonValue | null;
	};
	'prospecting.industries':
		| {
				success?: boolean | null;
				message?: string | null;
				data?: Array<{
					id?: number | null;
					industry_name?: string | null;
				}> | null;
				pagination?: {
					limit?: number | null;
					offset?: number | null;
					page?: number | null;
					count?: number | null;
				} | null;
				search?: SmartleadJsonValue | null;
		  }
		| {
				success?: boolean | null;
				message?: string | null;
				data?: Array<{
					id?: number | null;
					industry_name?: string | null;
					sub_industry_list?: Array<SmartleadJsonValue> | null;
				}> | null;
				pagination?: {
					limit?: number | null;
					offset?: number | null;
					page?: number | null;
					count?: number | null;
				} | null;
				search?: SmartleadJsonValue | null;
		  };
	'prospecting.jobTitle': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			job_title?: string | null;
		}> | null;
	};
	'prospecting.keywords': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			keyword?: string | null;
		}> | null;
	};
	'prospecting.levels': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			level_name?: string | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			offset?: number | null;
			page?: number | null;
			count?: number | null;
		} | null;
		search?: SmartleadJsonValue | null;
	};
	'prospecting.recentSearches': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			recentSearches?: Array<{
				id?: number | null;
				search_string?: string | null;
				filter_details?: {
					title?: Array<string> | null;
					country?: Array<string> | null;
					limit?: number | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			totalCount?: number | null;
		} | null;
	};
	'prospecting.replyAnalytics': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			currentMonth?: {
				replied?: number | null;
			} | null;
			previousMonth?: {
				replied?: number | null;
			} | null;
			percentage_change?: string | null;
			trend?: string | null;
		} | null;
	};
	'prospecting.revenue': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			revenue?: string | null;
		}> | null;
	};
	'prospecting.reviewContacts': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			filter_id?: number | null;
			records_updated?: number | null;
			fetch_details?: {
				metrics?: {
					totalContacts?: number | null;
					totalEmails?: number | null;
					noEmailFound?: number | null;
					invalidEmails?: number | null;
					catchAllEmails?: number | null;
					verifiedEmails?: number | null;
					completed?: number | null;
				} | null;
				leads_found?: number | null;
				email_fetched?: number | null;
				catch_all_status_list?: Array<string> | null;
				verification_status_list?: Array<string> | null;
			} | null;
		} | null;
	};
	'prospecting.saveSearch': {
		success?: boolean | null;
		message?: string | null;
	};
	'prospecting.savedSearches': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			savedSearches?: Array<{
				id?: number | null;
				search_string?: string | null;
				filter_details?: {
					title?: Array<string> | null;
					country?: Array<string> | null;
					limit?: number | null;
				} | null;
				type?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			totalCount?: number | null;
		} | null;
	};
	'prospecting.searchAnalytics':
		| {
				success?: boolean | null;
				message?: string | null;
				data?: {
					leadsFound?: {
						current?: number | null;
						previousMonth?: number | null;
						percentageChange?: number | null;
						percentageChangeText?: string | null;
						trend?: string | null;
						total?: number | null;
					} | null;
					emailsFetched?: {
						current?: number | null;
						previousMonth?: number | null;
						percentageChange?: number | null;
						percentageChangeText?: string | null;
						trend?: string | null;
						total?: number | null;
					} | null;
					availableCredits?: {
						available?: number | null;
						total?: number | null;
						used?: number | null;
					} | null;
					leadsFoundToday?: number | null;
					maxDailyFetchLimit?: number | null;
					maxSingleFetchLimit?: number | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				message?: string | null;
				data?: {
					leadsFound?: {
						current?: number | null;
						previousMonth?: number | null;
						percentageChange?: number | null;
						percentageChangeText?: string | null;
						trend?: string | null;
						total?: number | null;
					} | null;
					emailsFetched?: {
						current?: number | null;
						previousMonth?: number | null;
						percentageChange?: number | null;
						percentageChangeText?: string | null;
						trend?: string | null;
						total?: number | null;
					} | null;
					availableCredits?: {
						available?: number | null;
						total?: number | null;
						used?: number | null;
					} | null;
					leadsFoundToday?: number | null;
					filterData?: {
						leadsFound?: number | null;
						emailsFetched?: number | null;
					} | null;
					maxDailyFetchLimit?: number | null;
					maxSingleFetchLimit?: number | null;
				} | null;
		  };
	'prospecting.searchContacts': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			list?: Array<{
				id?: string | null;
				firstName?: string | null;
				lastName?: string | null;
				fullName?: string | null;
				title?: string | null;
				company?: {
					name?: string | null;
					website?: string | null;
				} | null;
				department?: Array<string> | null;
				level?: string | null;
				industry?: string | null;
				subIndustry?: string | null;
				companyHeadCount?: string | null;
				companyRevenue?: string | null;
				country?: string | null;
				state?: string | null;
				city?: string | null;
				email?: string | null;
				linkedin?: string | null;
				emailDeliverability?: number | null;
				address?: string | null;
			}> | null;
			scroll_id?: string | null;
			filter_id?: number | null;
			total_count?: number | null;
		} | null;
	};
	'prospecting.states': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			state_name?: string | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			offset?: number | null;
			page?: number | null;
			count?: number | null;
		} | null;
		search?: SmartleadJsonValue | null;
	};
	'prospecting.subIndustries': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			id?: number | null;
			sub_industry_name?: string | null;
			industry_id?: number | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			offset?: number | null;
			page?: number | null;
			count?: number | null;
		} | null;
		search?: SmartleadJsonValue | null;
		industry_id?: SmartleadJsonValue | null;
	};
	'prospecting.topup': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			payment_intent_id?: string | null;
			amount_paid_cents?: number | null;
			credits_purchased?: number | null;
			plan_credits_remaining?: number | null;
			topup_credits_remaining_after?: number | null;
			expires_at?: SmartleadJsonValue | null;
		} | null;
	};
	'prospecting.updateFetchedLead': {
		success?: boolean | null;
		message?: string | null;
	};
	'prospecting.updateSavedSearch': {
		success?: boolean | null;
		message?: string | null;
	};
	'webhooks.create':
		| {
				ok?: boolean | null;
				data?: {
					id?: {
						id?: number | null;
						name?: string | null;
						webhook_url?: string | null;
						email_campaign_id?: number | null;
						event_type_map?: {
							EMAIL_SENT?: boolean | null;
							EMAIL_REPLY?: boolean | null;
						} | null;
						category_id_map?: Record<string, SmartleadJsonValue> | null;
						client_id?: SmartleadJsonValue | null;
						webhook_type?: SmartleadJsonValue | null;
						selected_target?: number | null;
						user_id?: number | null;
						created_at?: string | null;
						updated_at?: string | null;
					} | null;
				} | null;
		  }
		| {
				ok?: boolean | null;
				data?: Record<string, SmartleadJsonValue> | null;
				warning?: string | null;
				conflictingWebhooks?: Array<{
					id?: number | null;
					name?: string | null;
				}> | null;
		  };
	'webhooks.delete': {
		ok?: boolean | null;
		data?: number | null;
	};
	'webhooks.disableSigning': {
		ok?: boolean | null;
	};
	'webhooks.enableSigning':
		| {
				ok?: boolean | null;
				signing_secret?: string | null;
				jwt_enabled?: boolean | null;
		  }
		| {
				ok?: boolean | null;
		  };
	'webhooks.eventLogs': {
		ok?: boolean | null;
		data?: Array<{
			id?: string | null;
			event_id?: string | null;
			event_name?: string | null;
			campaign_id?: number | null;
			user_id?: number | null;
			client_id?: SmartleadJsonValue | null;
			eclm_id?: string | null;
			status?: string | null;
			timestamp?: string | null;
			activity_log?: Array<{
				EMAIL_REPLY?: {
					time?: string | null;
					status?: number | null;
					isSuccess?: boolean | null;
					statusText?: string | null;
					webhookMetadata?: {
						webhook_id?: number | null;
						webhook_url?: string | null;
						webhook_name?: string | null;
						webhook_created_at?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			has_more?: boolean | null;
			next_cursor?: SmartleadJsonValue | null;
		} | null;
	};
	'webhooks.get': {
		ok?: boolean | null;
		data?: {
			id?: number | null;
			email_campaign_id?: number | null;
			name?: string | null;
			webhook_url?: string | null;
			event_type_map?: {
				EMAIL_SENT?: boolean | null;
				EMAIL_OPEN?: boolean | null;
				EMAIL_LINK_CLICK?: boolean | null;
				EMAIL_REPLY?: boolean | null;
			} | null;
			category_id_map?: Record<string, SmartleadJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'webhooks.listDeliveries': {
		ok?: boolean | null;
		webhook_id?: number | null;
		data?: Array<{
			id?: string | null;
			event_id?: string | null;
			event_type?: string | null;
			campaign_id?: number | null;
			status?: string | null;
			attempt_count?: number | null;
			last_status_code?: number | null;
			last_error_code?: SmartleadJsonValue | null;
			last_duration_ms?: number | null;
			next_attempt_at?: SmartleadJsonValue | null;
			created_at?: string | null;
			succeeded_at?: SmartleadJsonValue | null;
		}> | null;
		pagination?: {
			limit?: number | null;
			window_days?: number | null;
			next_cursor?: SmartleadJsonValue | null;
		} | null;
	};
	'webhooks.listEventTypes': {
		ok?: boolean | null;
		data?: Array<string> | null;
	};
	'webhooks.test': {
		ok?: boolean | null;
		delivered?: boolean | null;
		signed?: boolean | null;
		webhook_id?: number | null;
		event_type?: string | null;
	};
	'webhooks.update': {
		ok?: boolean | null;
		data?: Array<number> | null;
	};
};
