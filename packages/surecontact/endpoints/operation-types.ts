// Generated from Surecontact's OpenAPI spec (https://api.surecontact.com/docs.openapi,
// fetched 1.0.0); surecontact-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type SurecontactJsonValue =
	| null
	| boolean
	| number
	| string
	| SurecontactJsonValue[]
	| { [key: string]: SurecontactJsonValue | undefined };

export const SURECONTACT_OPERATION_IDS = [
	'automations.get',
	'automations.list',
	'campaigns.countRecipients',
	'campaigns.create',
	'campaigns.delete',
	'campaigns.deleteMany',
	'campaigns.duplicate',
	'campaigns.estimateRecipients',
	'campaigns.get',
	'campaigns.getProgress',
	'campaigns.list',
	'campaigns.listContacts',
	'campaigns.listRecipients',
	'campaigns.preview',
	'campaigns.update',
	'companies.archive',
	'companies.create',
	'companies.createNote',
	'companies.delete',
	'companies.get',
	'companies.linkContact',
	'companies.linkContacts',
	'companies.list',
	'companies.listContacts',
	'companies.listDeals',
	'companies.listNotes',
	'companies.listTasks',
	'companies.setPrimaryContact',
	'companies.unarchive',
	'companies.unlinkContact',
	'companies.update',
	'companyCustomFields.get',
	'companyCustomFields.list',
	'companyNotes.delete',
	'companyNotes.get',
	'companyNotes.update',
	'contactActivities.get',
	'contactNotes.delete',
	'contactNotes.get',
	'contactNotes.update',
	'contacts.attachLists',
	'contacts.attachTags',
	'contacts.createActivity',
	'contacts.createNote',
	'contacts.delete',
	'contacts.detachLists',
	'contacts.detachTags',
	'contacts.findOrCreate',
	'contacts.get',
	'contacts.getByEmail',
	'contacts.identify',
	'contacts.linkCompanies',
	'contacts.list',
	'contacts.listActivities',
	'contacts.listNotes',
	'contacts.resendDoubleOptIn',
	'contacts.startAutomation',
	'contacts.update',
	'contacts.updateStatus',
	'contacts.upsert',
	'customFields.get',
	'customFields.list',
	'dealNotes.delete',
	'dealNotes.get',
	'dealNotes.update',
	'deals.attachCompanies',
	'deals.attachContacts',
	'deals.create',
	'deals.createNote',
	'deals.delete',
	'deals.detachCompanies',
	'deals.detachContacts',
	'deals.get',
	'deals.list',
	'deals.listActivities',
	'deals.listNotes',
	'deals.markLost',
	'deals.markWon',
	'deals.moveStage',
	'deals.reopen',
	'deals.update',
	'emailTemplates.get',
	'emailTemplates.list',
	'emails.send',
	'events.track',
	'forms.get',
	'forms.list',
	'forms.listSubmissions',
	'lists.addContacts',
	'lists.copy',
	'lists.create',
	'lists.delete',
	'lists.get',
	'lists.list',
	'lists.listContacts',
	'lists.listRefreshStatus',
	'lists.refresh',
	'lists.refreshAll',
	'lists.removeContacts',
	'lists.update',
	'pages.create',
	'pages.delete',
	'pages.get',
	'pages.list',
	'pages.update',
	'pipelines.create',
	'pipelines.createStage',
	'pipelines.delete',
	'pipelines.deleteStage',
	'pipelines.get',
	'pipelines.list',
	'pipelines.listStages',
	'pipelines.reorderStages',
	'pipelines.update',
	'pipelines.updateStage',
	'purchases.cancel',
	'purchases.create',
	'purchases.get',
	'purchases.getContactStats',
	'purchases.list',
	'purchases.listForContact',
	'purchases.refund',
	'reports.export',
	'reports.getBounces',
	'reports.getCampaignsSummary',
	'reports.getContactsGrowth',
	'reports.getEcommerceProducts',
	'reports.getEcommerceRevenue',
	'reports.getEmailsEngagement',
	'reports.getEmailsSending',
	'reports.getLinksClicks',
	'reports.getOverview',
	'reports.getUnsubscribes',
	'sequences.enroll',
	'sequences.get',
	'sequences.list',
	'sequences.unenroll',
	'tags.addContacts',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.listContacts',
	'tags.removeContacts',
	'tags.update',
	'tasks.attachCompanies',
	'tasks.attachContacts',
	'tasks.complete',
	'tasks.create',
	'tasks.delete',
	'tasks.detachCompanies',
	'tasks.detachContacts',
	'tasks.get',
	'tasks.list',
	'tasks.reopen',
	'tasks.update',
] as const;

export type SurecontactOperationId = (typeof SURECONTACT_OPERATION_IDS)[number];

export type SurecontactOperationInputs = {
	'automations.get': {
		automation_uuid: string;
	};
	'automations.list': Record<string, never>;
	'campaigns.countRecipients': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
	};
	'campaigns.create': {
		/** Campaign name. Max 255 characters. */
		name: string;
		/** The campaign channel to size the audience for: email (default) or sms. SMS only counts contacts who are subscribed to SMS and have a valid phone number. */
		channel?: string | null;
		/** Email subject line. Inherited from `template_uuid` when omitted. */
		subject?: string | null;
		/** Inbox preview text shown after the subject. Inherited from `template_uuid` when omitted. */
		preview_text?: string | null;
		/** The HTML body of the email. Inherited from `template_uuid` when omitted. */
		html_content?: string | null;
		/** Sender display name. */
		from_name?: string | null;
		/** Sender email address. */
		from_email?: string | null;
		/** Reply-to email address. */
		reply_to?: string | null;
		/** UUID of the SMTP configuration to use. Falls back to the workspace default when omitted. Must be a valid UUID. The `uuid` of an existing record in the smtp_configurations table. */
		smtp_configuration_uuid?: string | null;
		/** SMS message body. Required when creating a non-draft SMS campaign. Supports merge tags like @{{first_name}}. Must not be greater than 1600 characters. */
		sms_body?: string | null;
		/** UUID of the SMS provider configuration to use. Falls back to the workspace default when omitted. Must be a valid UUID. The `uuid` of an existing record in the sms_provider_configurations table. */
		sms_provider_configuration_uuid?: string | null;
		/** UUID of the SMS phone number to send from. Falls back to the provider's Messaging Service or default number when omitted. Must be a valid UUID. The `uuid` of an existing record in the sms_phone_numbers table. */
		sms_sender_uuid?: string | null;
		/** Recipient filters (lists, tags, engagement, dates, custom fields). */
		filters?: {
			/** List UUIDs to target. */
			include_lists?: Array<string>;
			/** Must be a valid UUID. The `uuid` of an existing record in the lists table. */
			exclude_lists?: Array<string>;
			/** Tag UUIDs to target. */
			include_tags?: Array<string>;
			/** Must be a valid UUID. The `uuid` of an existing record in the tags table. */
			exclude_tags?: Array<string>;
			include_no_list?: boolean | null;
			include_no_tag?: boolean | null;
			exclude_no_list?: boolean | null;
			exclude_no_tag?: boolean | null;
			status?: Array<
				| 'pending'
				| 'active'
				| 'unsubscribed'
				| 'bounced'
				| 'invalid'
				| 'complained'
			>;
			/** Restrict to contacts at this company. Must not be greater than 255 characters. */
			company?: string | null;
			source?: Array<
				'wordpress' | 'api' | 'manual' | 'import' | 'form' | 'webhook'
			>;
			/** Restrict to contacts that have (true) or do not have (false) a phone number on file. */
			has_phone?: boolean | null;
			engagement?: {
				opened?: boolean | null;
				clicked?: boolean | null;
				/** Must be at least 1. Must not be greater than 365. */
				not_opened_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				not_clicked_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				opened_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				clicked_in_days?: number | null;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				opened_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				clicked_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_opened_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_clicked_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				included_in_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_included_in_campaign_ids?: Array<string>;
			} | null;
			dates?: {
				/** Must be a valid date. */
				created_after?: string | null;
				/** Must be a valid date. */
				created_before?: string | null;
				/** Must be a valid date. */
				last_activity_after?: string | null;
				/** Must be a valid date. */
				last_activity_before?: string | null;
				/** Must be at least 1. Must not be greater than 365. */
				inactive_for_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				active_in_days?: number | null;
			} | null;
			custom_fields?: Array<{
				/** This field is required when `filters.custom_fields` is present. Must be a valid UUID. The `uuid` of an existing record in the custom_fields table. */
				field_uuid?: string;
				operator?:
					| 'equals'
					| 'not_equals'
					| 'contains'
					| 'not_contains'
					| 'greater_than'
					| 'less_than'
					| 'is_empty'
					| 'is_not_empty'
					| null;
				value?: string | null;
			} | null>;
			filter_groups?: Array<{
				logic?: 'AND' | 'OR' | null;
				conditions?: Array<{
					/** Must not be greater than 255 characters. */
					field: string;
					/** Must not be greater than 60 characters. */
					operator?: string | null;
					value?: string | null;
				}>;
			}>;
		} | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the resource_folders table. */
		folder_uuid?: string | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the campaign_categories table. */
		campaign_category_uuid?: string | null;
		/** ISO-8601 datetime when to send. Used only when triggering a send from the UI. */
		send_at?: string | null;
		/** Timezone for scheduled sends. */
		timezone?: string | null;
		/** Maximum emails per minute to send. 1–6000. Defaults to 720 (= 12/sec). Must be at least 1. Must not be greater than 6000. */
		throttle_limit?: number | null;
		/** Whether to track open rates. Default: true. */
		track_opens?: boolean | null;
		/** Whether to track link clicks. Default: true. */
		track_clicks?: boolean | null;
		/** Do not add the workspace email footer to this campaign. Default: false. */
		hide_workspace_footer?: boolean | null;
		/** UTM source for tracked links. */
		utm_source?: string | null;
		/** UTM medium for tracked links. */
		utm_medium?: string | null;
		/** UTM campaign for tracked links. */
		utm_campaign?: string | null;
		/** UTM term appended to tracked links. Must not be greater than 100 characters. */
		utm_term?: string | null;
		/** UTM content appended to tracked links. Must not be greater than 100 characters. */
		utm_content?: string | null;
		/** UUID of an email template in this workspace. When supplied, the template's subject, HTML, and preview text seed the campaign. Caller-supplied subject/html_content/preview_text take precedence as overrides. Public API only. */
		template_uuid?: string | null;
	};
	'campaigns.delete': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
	};
	'campaigns.deleteMany': {
		/** Array of campaign UUIDs to delete. Required unless `delete_all` is true. */
		uuids: Array<string>;
	};
	'campaigns.duplicate': {
		/** The UUID of the campaign to duplicate. */
		campaign_uuid: string;
		/** Name for the duplicated campaign. Defaults to "{original} (Copy)" if not provided. */
		name?: string | null;
	};
	'campaigns.estimateRecipients': {
		channel?: 'email' | 'sms' | null;
		/** Recipient filters (lists, tags, engagement, dates, custom fields). */
		filters?: {
			/** List UUIDs to target. */
			include_lists?: Array<string>;
			/** List UUIDs to exclude. */
			exclude_lists?: Array<string>;
			/** Tag UUIDs to target. */
			include_tags?: Array<string>;
			/** Tag UUIDs to exclude. */
			exclude_tags?: Array<string>;
			/** Filter by contact status (subscribed, unsubscribed, etc.). */
			status?: Array<string>;
			/** Must not be greater than 255 characters. */
			company?: string | null;
			source?: Array<
				'wordpress' | 'api' | 'manual' | 'import' | 'form' | 'webhook'
			>;
			has_phone?: boolean | null;
			engagement?: {
				opened?: boolean | null;
				clicked?: boolean | null;
				/** Must be at least 1. Must not be greater than 365. */
				not_opened_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				not_clicked_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				opened_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				clicked_in_days?: number | null;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				opened_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				clicked_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_opened_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_clicked_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				included_in_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_included_in_campaign_ids?: Array<string>;
			} | null;
			dates?: {
				/** Must be a valid date. */
				created_after?: string | null;
				/** Must be a valid date. */
				created_before?: string | null;
				/** Must be a valid date. */
				last_activity_after?: string | null;
				/** Must be a valid date. */
				last_activity_before?: string | null;
				/** Must be at least 1. Must not be greater than 365. */
				inactive_for_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				active_in_days?: number | null;
			} | null;
			custom_fields?: Array<{
				/** This field is required when `filters.custom_fields` is present. Must be a valid UUID. The `uuid` of an existing record in the custom_fields table. */
				field_uuid?: string;
				operator?:
					| 'equals'
					| 'not_equals'
					| 'contains'
					| 'not_contains'
					| 'greater_than'
					| 'less_than'
					| 'is_empty'
					| 'is_not_empty'
					| null;
				value?: string | null;
			} | null>;
		} | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the campaign_categories table. */
		campaign_category_uuid?: string | null;
	};
	'campaigns.get': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
	};
	'campaigns.getProgress': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
	};
	'campaigns.list': {
		/** Search campaigns by name or subject. */
		search?: string;
		/** Filter by campaign status (draft, scheduled, sending, sent, paused, cancelled, failed). */
		status?: string;
		/** Sort column. Allowed: name, status, send_at, scheduled_at, completed_at, created_at, updated_at. */
		'sort_by[].column'?: string;
		/** Sort order: asc or desc. Default: desc. */
		'sort_by[].order'?: string;
		/** Number of items per page. Default: 15. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'campaigns.listContacts': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
		/** Filter by send status. One of: pending, queued, sent, delivered, failed, bounced. "sent" includes contacts that have since progressed to "delivered" (delivered is a later state of sent, not a separate outcome). */
		status?: string;
		/** Filter to contacts that opened (true) or did not open (false) the email. */
		opened?: boolean;
		/** Filter to contacts that clicked (true) or did not click (false) any link. */
		clicked?: boolean;
		/** Search contacts by email, first name, last name, or company. */
		search?: string;
		/** Number of items per page. Default: 15. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'campaigns.listRecipients': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
		/** Maximum number of recipients to return. Max 100. Default: 50. */
		limit?: number;
	};
	'campaigns.preview': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
		/** UUID of the contact to render the preview for. */
		contact_uuid?: string | null;
	};
	'campaigns.update': {
		/** The UUID of the campaign. */
		campaign_uuid: string;
		/** Campaign name. */
		name?: string;
		/** Campaign channel: "email" or "sms". Determines which fields below are required. */
		channel?: 'email' | 'sms';
		/** Email subject line. */
		subject?: string | null;
		/** Inbox preview text. */
		preview_text?: string | null;
		/** The HTML body of the email. */
		html_content?: string | null;
		/** Sender display name. */
		from_name?: string | null;
		/** Sender email address. */
		from_email?: string | null;
		/** Reply-to email address. */
		reply_to?: string | null;
		/** UUID of the SMTP configuration to use. Falls back to the workspace default when omitted. Must be a valid UUID. The `uuid` of an existing record in the smtp_configurations table. */
		smtp_configuration_uuid?: string | null;
		/** SMS message body. Supports merge tags like @{{first_name}}. Must not be greater than 1600 characters. */
		sms_body?: string | null;
		/** UUID of the SMS provider configuration to use. Falls back to the workspace default when omitted. Must be a valid UUID. The `uuid` of an existing record in the sms_provider_configurations table. */
		sms_provider_configuration_uuid?: string | null;
		/** UUID of the SMS phone number to send from. Must be a valid UUID. The `uuid` of an existing record in the sms_phone_numbers table. */
		sms_sender_uuid?: string | null;
		/** Recipient filters (lists, tags, engagement, dates, custom fields). */
		filters?: {
			/** Must be a valid UUID. The `uuid` of an existing record in the lists table. */
			include_lists?: Array<string>;
			/** Must be a valid UUID. The `uuid` of an existing record in the lists table. */
			exclude_lists?: Array<string>;
			/** Must be a valid UUID. The `uuid` of an existing record in the tags table. */
			include_tags?: Array<string>;
			/** Must be a valid UUID. The `uuid` of an existing record in the tags table. */
			exclude_tags?: Array<string>;
			include_no_list?: boolean | null;
			include_no_tag?: boolean | null;
			exclude_no_list?: boolean | null;
			exclude_no_tag?: boolean | null;
			status?: Array<
				| 'pending'
				| 'active'
				| 'unsubscribed'
				| 'bounced'
				| 'invalid'
				| 'complained'
			>;
			/** Restrict to contacts at this company. Must not be greater than 255 characters. */
			company?: string | null;
			source?: Array<
				'wordpress' | 'api' | 'manual' | 'import' | 'form' | 'webhook'
			>;
			/** Restrict to contacts that have (true) or do not have (false) a phone number on file. */
			has_phone?: boolean | null;
			engagement?: {
				opened?: boolean | null;
				clicked?: boolean | null;
				/** Must be at least 1. Must not be greater than 365. */
				not_opened_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				not_clicked_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				opened_in_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				clicked_in_days?: number | null;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				opened_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				clicked_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_opened_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_clicked_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				included_in_campaign_ids?: Array<string>;
				/** Must be a valid UUID. The `uuid` of an existing record in the campaigns table. */
				not_included_in_campaign_ids?: Array<string>;
			} | null;
			dates?: {
				/** Must be a valid date. */
				created_after?: string | null;
				/** Must be a valid date. */
				created_before?: string | null;
				/** Must be a valid date. */
				last_activity_after?: string | null;
				/** Must be a valid date. */
				last_activity_before?: string | null;
				/** Must be at least 1. Must not be greater than 365. */
				inactive_for_days?: number | null;
				/** Must be at least 1. Must not be greater than 365. */
				active_in_days?: number | null;
			} | null;
			custom_fields?: Array<{
				/** This field is required when `filters.custom_fields` is present. Must be a valid UUID. The `uuid` of an existing record in the custom_fields table. */
				field_uuid?: string;
				operator?:
					| 'equals'
					| 'not_equals'
					| 'contains'
					| 'not_contains'
					| 'greater_than'
					| 'less_than'
					| 'is_empty'
					| 'is_not_empty'
					| null;
				value?: string | null;
			} | null>;
			filter_groups?: Array<{
				logic?: 'AND' | 'OR' | null;
				conditions?: Array<{
					/** Must not be greater than 255 characters. */
					field: string;
					/** Must not be greater than 60 characters. */
					operator?: string | null;
					value?: string | null;
				}>;
			}>;
		};
		/** Schedule the campaign to send at this time (ISO 8601). Must be a valid date. */
		send_at?: string | null;
		/** Timezone used to interpret send_at. Defaults to the workspace timezone. Must be a valid time zone, such as `Africa/Accra`. */
		timezone?: string | null;
		/** Maximum emails per minute to send. 1–6000. Must be at least 1. Must not be greater than 6000. */
		throttle_limit?: number | null;
		/** Whether to track open rates. */
		track_opens?: boolean | null;
		/** Whether to track link clicks. */
		track_clicks?: boolean | null;
		/** Do not add the workspace email footer to this campaign. */
		hide_workspace_footer?: boolean | null;
		/** UTM source appended to tracked links. Must not be greater than 100 characters. */
		utm_source?: string | null;
		/** UTM medium appended to tracked links. Must not be greater than 100 characters. */
		utm_medium?: string | null;
		/** UTM campaign appended to tracked links. Must not be greater than 100 characters. */
		utm_campaign?: string | null;
		/** UTM term appended to tracked links. Must not be greater than 100 characters. */
		utm_term?: string | null;
		/** UTM content appended to tracked links. Must not be greater than 100 characters. */
		utm_content?: string | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the resource_folders table. */
		folder_uuid?: string | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the campaign_categories table. */
		campaign_category_uuid?: string | null;
	};
	'companies.archive': {
		/** The UUID of the company. */
		company_uuid: string;
	};
	'companies.create': {
		/** The company name. Required, max 255 chars. Must not be greater than 255 characters. */
		name: string;
		/** Optional parent company UUID for hierarchy. Must exist in the same workspace. Must be a valid UUID. The `uuid` of an existing record in the companies table. */
		parent_company_uuid?: string | null;
		/** Company website URL. The domain is extracted automatically. Must not be greater than 2048 characters. */
		website?: string | null;
		/** Logo image URL. Setting this flips logo_source to "manual" and locks the favicon fetcher from overwriting it. Must not be greater than 2048 characters. */
		logo_url?: string | null;
		/** Primary phone number. Must not be greater than 50 characters. */
		phone?: string | null;
		/** Postal address. Allowed keys: street, city, state, country, postal_code. */
		address?: {
			/** Must not be greater than 255 characters. */
			street?: string | null;
			/** Must not be greater than 255 characters. */
			city?: string | null;
			/** Must not be greater than 255 characters. */
			state?: string | null;
			/** Must not be greater than 255 characters. */
			country?: string | null;
			/** Must not be greater than 50 characters. */
			postal_code?: string | null;
		} | null;
		/** Industry string (free text). Must not be greater than 255 characters. */
		industry?: string | null;
		/** Employee headcount bucket (1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+). */
		employee_range?:
			| '1-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
			| null;
		/** Annual revenue bucket (under_1m, 1m_10m, 10m_50m, 50m_100m, 100m_500m, 500m_1b, 1b_plus). */
		annual_revenue_range?:
			| 'under_1m'
			| '1m_10m'
			| '10m_50m'
			| '50m_100m'
			| '100m_500m'
			| '500m_1b'
			| '1b_plus'
			| null;
		/** Founding year (1700 to current year). Must be at least 1700. Must not be greater than 2026. */
		year_founded?: number | null;
		/** LinkedIn company page URL. Must not be greater than 2048 characters. */
		linkedin_url?: string | null;
		/** Twitter / X handle (without the leading @). Must not be greater than 255 characters. */
		twitter_handle?: string | null;
		/** Facebook page URL. Must not be greater than 2048 characters. */
		facebook_url?: string | null;
		/** Short blurb shown in the company header. Max 5,000 chars. Must not be greater than 5000 characters. */
		about?: string | null;
		/** Long-form description / overview. Max 10,000 chars. Must not be greater than 10000 characters. */
		description?: string | null;
		/** Lifecycle stage (subscriber, lead, marketing_qualified_lead, sales_qualified_lead, opportunity, customer, evangelist, other). */
		lifecycle_stage?:
			| 'subscriber'
			| 'lead'
			| 'marketing_qualified_lead'
			| 'sales_qualified_lead'
			| 'opportunity'
			| 'customer'
			| 'evangelist'
			| 'other'
			| null;
		/** Company type (prospect, customer, partner, reseller, vendor, other). */
		type?:
			| 'prospect'
			| 'customer'
			| 'partner'
			| 'reseller'
			| 'vendor'
			| 'other'
			| null;
		/** Lead status (new, open, in_progress, open_deal, unqualified, attempted_to_contact, connected, bad_timing). */
		lead_status?:
			| 'new'
			| 'open'
			| 'in_progress'
			| 'open_deal'
			| 'unqualified'
			| 'attempted_to_contact'
			| 'connected'
			| 'bad_timing'
			| null;
		/** How the record originated (manual, import, api, mcp, auto_domain_match, form, migration). */
		source?:
			| 'manual'
			| 'import'
			| 'api'
			| 'mcp'
			| 'auto_domain_match'
			| 'form'
			| 'migration'
			| null;
		/** External identifier from the originating system (used by integrations / migrations). Must not be greater than 255 characters. */
		source_id?: string | null;
		/** Free-form metadata object (jsonb). */
		metadata?: Record<string, SurecontactJsonValue> | null;
		custom_fields?: Array<string | null>;
		/** Must be a valid UUID. The `uuid` of an existing record in the contacts table. */
		contact_uuids?: Array<string>;
	};
	'companies.createNote': {
		/** The UUID of the company. */
		company_uuid: string;
		/** Optional title for the note. Max 255 characters. Must not be greater than 255 characters. */
		title?: string | null;
		/** The note content. Max 10,000 characters. Must be at least 1 character. Must not be greater than 10000 characters. */
		content: string;
	};
	'companies.delete': {
		/** The UUID of the company. */
		company_uuid: string;
	};
	'companies.get': {
		/** The UUID of the company. */
		company_uuid: string;
	};
	'companies.linkContact': {
		/** The UUID of the company. */
		company_uuid: string;
		/** UUID of the contact to link. Must belong to the same workspace. Must be a valid UUID. The `uuid` of an existing record in the contacts table. */
		contact_uuid: string;
		/** Optional role label for the contact at this company (e.g. "Procurement Lead"). Must not be greater than 255 characters. */
		role?: string | null;
		/** When true, marks this company as the contact's primary link. If omitted, auto-marked primary when this is the contact's first company link. */
		is_primary?: boolean | null;
		/** How the link was created (manual, auto_domain_match, import, api, form, migration). Defaults to manual. */
		linked_via?:
			| 'manual'
			| 'auto_domain_match'
			| 'import'
			| 'api'
			| 'form'
			| 'migration'
			| 'automation'
			| null;
	};
	'companies.linkContacts': {
		/** The UUID of the company. */
		company_uuid: string;
		/** Must be a valid UUID. The `uuid` of an existing record in the contacts table. */
		contact_uuids: Array<string>;
		/** Optional role label applied to every linked contact (e.g. "Procurement Lead"). Must not be greater than 255 characters. */
		role?: string | null;
		/** Only honored when exactly one contact_uuid is provided. Ignored for multi-attach to avoid promoting multiple contacts to the same primary slot. */
		is_primary?: boolean | null;
		/** How the link was created (manual, auto_domain_match, import, api, form, migration). Defaults to manual. */
		linked_via?:
			| 'manual'
			| 'auto_domain_match'
			| 'import'
			| 'api'
			| 'form'
			| 'migration'
			| 'automation'
			| null;
	};
	'companies.list': {
		/** Free-text search across name, domain, and website. Must not be greater than 255 characters. */
		search?: string | null;
		/** Filter to companies created by a specific user UUID. Must be a valid UUID. */
		created_by_uuid?: string | null;
		/** Filter by lifecycle stage (subscriber, lead, marketing_qualified_lead, sales_qualified_lead, opportunity, customer, evangelist, other). */
		lifecycle_stage?:
			| 'subscriber'
			| 'lead'
			| 'marketing_qualified_lead'
			| 'sales_qualified_lead'
			| 'opportunity'
			| 'customer'
			| 'evangelist'
			| 'other'
			| null;
		/** Filter by company type (prospect, customer, partner, reseller, vendor, other). */
		type?:
			| 'prospect'
			| 'customer'
			| 'partner'
			| 'reseller'
			| 'vendor'
			| 'other'
			| null;
		/** Filter by lead status (new, open, in_progress, open_deal, unqualified, attempted_to_contact, connected, bad_timing). */
		lead_status?:
			| 'new'
			| 'open'
			| 'in_progress'
			| 'open_deal'
			| 'unqualified'
			| 'attempted_to_contact'
			| 'connected'
			| 'bad_timing'
			| null;
		/** Filter by employee range bucket (1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+). */
		employee_range?:
			| '1-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
			| null;
		/** Filter by annual revenue bucket (under_1m, 1m_10m, 10m_50m, 50m_100m, 100m_500m, 500m_1b, 1b_plus). */
		annual_revenue_range?:
			| 'under_1m'
			| '1m_10m'
			| '10m_50m'
			| '50m_100m'
			| '100m_500m'
			| '500m_1b'
			| '1b_plus'
			| null;
		/** Filter by industry string (exact match). Must not be greater than 255 characters. */
		industry?: string | null;
		/** Filter by exact domain (case-insensitive). Must not be greater than 255 characters. */
		domain?: string | null;
		/** Filter by exact year founded. Must be at least 1700. Must not be greater than 2026. */
		year_founded?: number | null;
		/** Filter to companies founded on or after this year. Must be at least 1700. Must not be greater than 2026. */
		year_founded_min?: number | null;
		/** Filter to companies founded on or before this year. Must be at least 1700. Must not be greater than 2026. */
		year_founded_max?: number | null;
		/** When true, return only companies with at least one linked contact. */
		has_contacts?: 'true' | 'false' | '0' | '1' | '1' | '' | null;
		/** When true, return only archived companies; false (default) returns only active companies. */
		archived?: 'true' | 'false' | '0' | '1' | '1' | '' | null;
		/** When set, each returned company includes an `is_linked_to_contact` boolean indicating whether it is already linked to this contact (used by the Link Company flyout to mark already-linked rows). Must be a valid UUID. */
		contact_uuid?: string | null;
		/** Exact case-insensitive match on company name. Names are unique per workspace, so this returns at most one company. Use to resolve a company UUID by name for follow-up update calls. Must not be greater than 255 characters. */
		exact_company_name?: string | null;
		/** Sort column: created_at, name, contacts_count, last_activity_at, lifecycle_stage. */
		sort_by?:
			| 'created_at'
			| 'name'
			| 'contacts_count'
			| 'last_activity_at'
			| 'lifecycle_stage'
			| null;
		/** Sort direction: asc or desc. */
		sort_dir?: 'asc' | 'desc' | null;
		/** Items per page (1-100, default 20). Must be at least 1. Must not be greater than 100. */
		per_page?: number | null;
		/** Page number. */
		page?: number;
	};
	'companies.listContacts': {
		/** The UUID of the company. */
		company_uuid: string;
		/** The page number. */
		page?: number;
		/** Items per page (1-100, default 20). */
		per_page?: number;
	};
	'companies.listDeals': {
		company_uuid: string;
	};
	'companies.listNotes': {
		/** The UUID of the company. */
		company_uuid: string;
		/** The page number. */
		page?: number;
		/** Items per page (1-100, default 20). */
		per_page?: number;
	};
	'companies.listTasks': {
		company_uuid: string;
	};
	'companies.setPrimaryContact': {
		/** The UUID of the company. */
		company_uuid: string;
		/** The UUID of the contact. Must already be linked to this company. */
		contact_uuid: string;
	};
	'companies.unarchive': {
		/** The UUID of the company. */
		company_uuid: string;
	};
	'companies.unlinkContact': {
		/** The UUID of the company. */
		company_uuid: string;
		/** The UUID of the contact to unlink. Must belong to the same workspace. */
		contact_uuid: string;
	};
	'companies.update': {
		/** The UUID of the company. */
		company_uuid: string;
		/** The company name. Max 255 chars. Must not be greater than 255 characters. */
		name?: string;
		/** Parent company UUID for hierarchy. Must exist in the same workspace. Pass null to clear. Must be a valid UUID. The `uuid` of an existing record in the companies table. */
		parent_company_uuid?: string | null;
		/** Company website URL. The domain is extracted automatically on change. Must not be greater than 2048 characters. */
		website?: string | null;
		/** Logo image URL. Setting a non-empty value flips logo_source to "manual". Sending null does NOT reset logo_source — use POST /companies/{uuid}/logo/reset instead. Must not be greater than 2048 characters. */
		logo_url?: string | null;
		/** Primary phone number. Must not be greater than 50 characters. */
		phone?: string | null;
		/** Postal address. Allowed keys: street, city, state, country, postal_code. */
		address?: {
			/** Must not be greater than 255 characters. */
			street?: string | null;
			/** Must not be greater than 255 characters. */
			city?: string | null;
			/** Must not be greater than 255 characters. */
			state?: string | null;
			/** Must not be greater than 255 characters. */
			country?: string | null;
			/** Must not be greater than 50 characters. */
			postal_code?: string | null;
		} | null;
		/** Industry string (free text). Must not be greater than 255 characters. */
		industry?: string | null;
		/** Employee headcount bucket (1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+). */
		employee_range?:
			| '1-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
			| null;
		/** Annual revenue bucket (under_1m, 1m_10m, 10m_50m, 50m_100m, 100m_500m, 500m_1b, 1b_plus). */
		annual_revenue_range?:
			| 'under_1m'
			| '1m_10m'
			| '10m_50m'
			| '50m_100m'
			| '100m_500m'
			| '500m_1b'
			| '1b_plus'
			| null;
		/** Founding year (1700 to current year). Must be at least 1700. Must not be greater than 2026. */
		year_founded?: number | null;
		/** LinkedIn company page URL. Must not be greater than 2048 characters. */
		linkedin_url?: string | null;
		/** Twitter / X handle (without the leading @). Must not be greater than 255 characters. */
		twitter_handle?: string | null;
		/** Facebook page URL. Must not be greater than 2048 characters. */
		facebook_url?: string | null;
		/** Short blurb shown in the company header. Max 5,000 chars. Must not be greater than 5000 characters. */
		about?: string | null;
		/** Long-form description / overview. Max 10,000 chars. Must not be greater than 10000 characters. */
		description?: string | null;
		/** Lifecycle stage (subscriber, lead, marketing_qualified_lead, sales_qualified_lead, opportunity, customer, evangelist, other). */
		lifecycle_stage?:
			| 'subscriber'
			| 'lead'
			| 'marketing_qualified_lead'
			| 'sales_qualified_lead'
			| 'opportunity'
			| 'customer'
			| 'evangelist'
			| 'other'
			| null;
		/** Company type (prospect, customer, partner, reseller, vendor, other). */
		type?:
			| 'prospect'
			| 'customer'
			| 'partner'
			| 'reseller'
			| 'vendor'
			| 'other'
			| null;
		/** Lead status (new, open, in_progress, open_deal, unqualified, attempted_to_contact, connected, bad_timing). */
		lead_status?:
			| 'new'
			| 'open'
			| 'in_progress'
			| 'open_deal'
			| 'unqualified'
			| 'attempted_to_contact'
			| 'connected'
			| 'bad_timing'
			| null;
		/** Free-form metadata object (jsonb). */
		metadata?: Record<string, SurecontactJsonValue> | null;
		custom_fields?: Array<string | null>;
	};
	'companyCustomFields.get': {
		companyCustomField_uuid: string;
	};
	'companyCustomFields.list': Record<string, never>;
	'companyNotes.delete': {
		companyNote_uuid: string;
	};
	'companyNotes.get': {
		companyNote_uuid: string;
	};
	'companyNotes.update': {
		companyNote_uuid: string;
		/** Optional title for the note. Max 255 characters. Must not be greater than 255 characters. */
		title?: string | null;
		/** The updated note content. Max 10,000 characters. Must be at least 1 character. Must not be greater than 10000 characters. */
		content: string;
	};
	'contactActivities.get': {
		/** The UUID of the activity. */
		activity_uuid: string;
	};
	'contactNotes.delete': {
		/** The UUID of the note. */
		note_uuid: string;
	};
	'contactNotes.get': {
		/** The UUID of the note. */
		note_uuid: string;
	};
	'contactNotes.update': {
		/** The UUID of the note. */
		note_uuid: string;
		/** Optional title for the note. Max 255 characters. Must not be greater than 255 characters. */
		title?: string | null;
		/** The updated note content. Max 10,000 characters. */
		content: string;
	};
	'contacts.attachLists': {
		contact_uuid: string;
		/** A valid list UUID that exists in the workspace. Must be a valid UUID. The `uuid` of an existing record in the lists table. */
		list_uuids: Array<string>;
	};
	'contacts.attachTags': {
		contact_uuid: string;
		/** A valid tag UUID that exists in the workspace. Must be a valid UUID. The `uuid` of an existing record in the tags table. */
		tag_uuids: Array<string>;
	};
	'contacts.createActivity': {
		/** The UUID of the contact. */
		contact_uuid: string;
		/** The activity type. Allowed values: email_sent, email_opened, email_clicked, form_submitted, note_added, note_updated, note_deleted, tag_added, tag_removed, contact_created, contact_updated, list_added, list_removed, custom_field_added, custom_field_updated, custom_field_deleted,… */
		type: string;
		/** A description of the activity. Max 1,000 characters. */
		description: string;
		/** Optional metadata for the activity. Can contain any key-value pairs. */
		metadata?: Record<string, SurecontactJsonValue> | null;
	};
	'contacts.createNote': {
		/** The UUID of the contact. */
		contact_uuid: string;
		/** Optional title for the note. Max 255 characters. Must not be greater than 255 characters. */
		title?: string | null;
		/** The note content. Max 10,000 characters. */
		content: string;
	};
	'contacts.delete': {
		contact_uuid: string;
	};
	'contacts.detachLists': {
		contact_uuid: string;
		/** A valid list UUID that exists in the workspace. Must be a valid UUID. The `uuid` of an existing record in the lists table. */
		list_uuids: Array<string>;
	};
	'contacts.detachTags': {
		contact_uuid: string;
		/** A valid tag UUID that exists in the workspace. Must be a valid UUID. The `uuid` of an existing record in the tags table. */
		tag_uuids: Array<string>;
	};
	'contacts.findOrCreate': {
		/** The primary contact information. */
		primary_fields: {
			/** The contact's email address. Used to find existing contact or create new one. */
			email: string | null;
			/** The contact's first name. */
			first_name?: string | null;
			/** The contact's last name. */
			last_name?: string | null;
			/** The contact's phone number. */
			phone?: string | null;
			/** The contact's company name. */
			company?: string | null;
			/** The contact's job title. */
			job_title?: string | null;
			/** The contact's date of birth. */
			birthdate?: string | null;
			/** The contact's gender (male, female, other, prefer_not_to_say). */
			gender?: string | null;
			/** A significant month and day for the contact (e.g., wedding anniversary) in MM-DD format. */
			anniversary?: string | null;
			/** Name prefix (Mr, Ms, Mrs, Dr, etc.). Must not be greater than 20 characters. */
			prefix?: string | null;
			/** Name suffix (Jr, Sr, III, etc.). Must not be greater than 20 characters. */
			suffix?: string | null;
			/** How the contact was acquired (manual, import, api, form, integration). */
			source?: string | null;
			/** The contact's email deliverability status. Values: valid, invalid, risky, unknown, bounced, complained. Defaults to unknown on create. */
			email_status?:
				| 'valid'
				| 'invalid'
				| 'risky'
				| 'unknown'
				| 'bounced'
				| 'complained'
				| null;
			/** The contact's SMS consent status. Values: subscribed, unsubscribed, pending, unknown. Defaults to pending on create. Only mark subscribed when you hold the contact's SMS consent. */
			sms_opt_in_status?:
				| 'subscribed'
				| 'unsubscribed'
				| 'pending'
				| 'unknown'
				| null;
			/** The contact's status (active, unsubscribed, bounced, invalid, complained). */
			status?: string | null;
			/** The contact's preferred language (ISO 639-1 two-letter code). */
			language?: string | null;
			/** The contact's timezone (IANA timezone identifier). */
			timezone?: string | null;
			/** The contact's original creation date. If not provided, defaults to current timestamp. */
			created_at?: string | null;
			/** The contact's last update date. If not provided, defaults to current timestamp. */
			updated_at?: string | null;
		};
		/** Additional metadata as key-value pairs. */
		metadata?: Record<string, SurecontactJsonValue> | null;
		/** Custom field values. Keys are field names, values are field values. */
		custom_fields?: Record<string, SurecontactJsonValue> | null;
		/** Array of tag UUIDs to attach to the contact. Tags are appended (existing tags are not removed). */
		tag_uuids?: Array<string>;
		/** Array of static list UUIDs to attach to the contact. Lists are appended (existing list memberships are not removed). */
		list_uuids?: Array<string>;
		/** A valid tag UUID that exists in the workspace. Must be a valid UUID. The `uuid` of an existing record in the tags table. */
		remove_tag_uuids?: Array<string>;
		/** A valid list UUID that exists in the workspace. Must be a valid UUID. The `uuid` of an existing record in the lists table. */
		remove_list_uuids?: Array<string>;
	};
	'contacts.get': {
		contact_uuid: string;
	};
	'contacts.getByEmail': {
		/** The email address to search for. */
		email: string;
	};
	'contacts.identify': {
		/** Must be a valid email address. Must not be greater than 255 characters. */
		email: string;
		/** Must not be greater than 255 characters. */
		first_name?: string | null;
		/** Must not be greater than 255 characters. */
		last_name?: string | null;
		/** Must not be greater than 50 characters. */
		phone?: string | null;
	};
	'contacts.linkCompanies': {
		/** The UUID of the contact. */
		contact_uuid: string;
		/** Must be a valid UUID. The `uuid` of an existing record in the companies table. */
		company_uuids: Array<string>;
		/** Optional role label applied to every linked company (e.g. "Procurement Lead"). Must not be greater than 255 characters. */
		role?: string | null;
		/** Only honored when exactly one company_uuid is provided. Ignored for multi-attach to avoid promoting multiple companies to the same primary slot. */
		is_primary?: boolean | null;
		/** How the link was created (manual, auto_domain_match, import, api, form, migration). Defaults to manual. */
		linked_via?:
			| 'manual'
			| 'auto_domain_match'
			| 'import'
			| 'api'
			| 'form'
			| 'migration'
			| 'automation'
			| null;
	};
	'contacts.list': {
		/** Must not be greater than 100 characters. */
		search?: string | null;
		/** Must be a valid UUID. */
		exclude_company_uuid?: string | null;
		custom_field_filters?: Array<Record<string, SurecontactJsonValue> | null>;
		/** Must be a valid UUID. */
		sort_by_custom_field?: string | null;
		sort_order?: 'asc' | 'desc' | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the campaign_categories table. */
		category_opted_out_uuids?: Array<string>;
		/** Must be a valid UUID. The `uuid` of an existing record in the campaign_categories table. */
		category_opted_in_uuids?: Array<string>;
		/** This field is required when `custom_field_filters.*` is present. Must be a valid UUID. */
		'custom_field_filters[].custom_field_uuid'?: string;
		/** This field is required when `custom_field_filters.*` is present. */
		'custom_field_filters[].operator'?:
			| 'equals'
			| 'not_equals'
			| 'contains'
			| 'not_contains'
			| 'in'
			| 'not_in'
			| 'greater_than'
			| 'less_than'
			| 'greater_than_or_equal'
			| 'less_than_or_equal'
			| 'is_empty'
			| 'is_not_empty'
			| 'before'
			| 'after'
			| 'between'
			| 'in_last';
		'custom_field_filters[].value'?: string | null;
		/** Page number. */
		page?: number;
		/** Results per page. */
		per_page?: number;
	};
	'contacts.listActivities': {
		/** The UUID of the contact. */
		contact_uuid: string;
		/** Filter by activity type. */
		type?: string;
		/** Filter activities from this date (ISO 8601). */
		from?: string;
		/** Filter activities until this date (ISO 8601). */
		to?: string;
		/** Filter to activities from the last N days. */
		days?: number;
		/** Number of items per page. Default: 15. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'contacts.listNotes': {
		/** The UUID of the contact. */
		contact_uuid: string;
		/** Number of items per page. Default: 15. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'contacts.resendDoubleOptIn': {
		/** UUID of the contact. */
		contact_uuid: string;
	};
	'contacts.startAutomation': {
		/** UUID of the contact. */
		contact_uuid: string;
		/** UUID of the automation. */
		automation_uuid: string;
	};
	'contacts.update': {
		contact_uuid: string;
		/** The primary contact information to update. */
		primary_fields?: {
			/** The contact's email address. Must be unique within the workspace. */
			email?: string | null;
			/** The contact's first name. */
			first_name?: string | null;
			/** The contact's last name. */
			last_name?: string | null;
			/** The contact's phone number. */
			phone?: string | null;
			/** The contact's company name. */
			company?: string | null;
			/** The contact's job title. */
			job_title?: string | null;
			/** The contact's date of birth. */
			birthdate?: string | null;
			/** The contact's gender (male, female, other, prefer_not_to_say). */
			gender?: string | null;
			/** A significant month and day for the contact (e.g., wedding anniversary) in MM-DD format. */
			anniversary?: string | null;
			/** Name prefix (Mr, Ms, Mrs, Dr, etc.). Must not be greater than 20 characters. */
			prefix?: string | null;
			/** Name suffix (Jr, Sr, III, etc.). Must not be greater than 20 characters. */
			suffix?: string | null;
			/** How the contact was acquired (manual, import, api, form, integration). */
			source?: string | null;
			/** The contact's email deliverability status. Values: valid, invalid, risky, unknown, bounced, complained. Defaults to unknown on create. */
			email_status?:
				| 'valid'
				| 'invalid'
				| 'risky'
				| 'unknown'
				| 'bounced'
				| 'complained'
				| null;
			/** The contact's SMS consent status. Values: subscribed, unsubscribed, pending, unknown. Defaults to pending on create. Only mark subscribed when you hold the contact's SMS consent. */
			sms_opt_in_status?:
				| 'subscribed'
				| 'unsubscribed'
				| 'pending'
				| 'unknown'
				| null;
			/** The contact's status (active, unsubscribed, bounced, invalid, complained). */
			status?: string | null;
			/** The contact's preferred language (ISO 639-1 two-letter code). */
			language?: string | null;
			/** The contact's timezone (IANA timezone identifier). */
			timezone?: string | null;
			/** The contact's original creation date. */
			created_at?: string | null;
			/** The contact's last update date. */
			updated_at?: string | null;
		} | null;
		/** Additional metadata as key-value pairs. */
		metadata?: Record<string, SurecontactJsonValue> | null;
		/** Custom field values. Keys are field names, values are field values. */
		custom_fields?: Record<string, SurecontactJsonValue> | null;
	};
	'contacts.updateStatus': {
		contact_uuid: string;
		/** The new status for the contact. Values: active, unsubscribed, bounced, invalid, complained. */
		status:
			| 'pending'
			| 'active'
			| 'unsubscribed'
			| 'bounced'
			| 'invalid'
			| 'complained';
	};
	'contacts.upsert': {
		/** The primary contact information. */
		primary_fields: {
			/** The contact's email address. Used to find existing contact or create new one. */
			email: string | null;
			/** The contact's first name. */
			first_name?: string | null;
			/** The contact's last name. */
			last_name?: string | null;
			/** The contact's phone number. */
			phone?: string | null;
			/** The contact's company name. */
			company?: string | null;
			/** The contact's job title. */
			job_title?: string | null;
			/** The contact's date of birth. */
			birthdate?: string | null;
			/** The contact's gender (male, female, other, prefer_not_to_say). */
			gender?: string | null;
			/** A significant month and day for the contact (e.g., wedding anniversary) in MM-DD format. */
			anniversary?: string | null;
			/** Name prefix (Mr, Ms, Mrs, Dr, etc.). Must not be greater than 20 characters. */
			prefix?: string | null;
			/** Name suffix (Jr, Sr, III, etc.). Must not be greater than 20 characters. */
			suffix?: string | null;
			/** How the contact was acquired (manual, import, api, form, integration). */
			source?: string | null;
			/** The contact's email deliverability status. Values: valid, invalid, risky, unknown, bounced, complained. Defaults to unknown on create. */
			email_status?:
				| 'valid'
				| 'invalid'
				| 'risky'
				| 'unknown'
				| 'bounced'
				| 'complained'
				| null;
			/** The contact's SMS consent status. Values: subscribed, unsubscribed, pending, unknown. Defaults to pending on create. Only mark subscribed when you hold the contact's SMS consent. */
			sms_opt_in_status?:
				| 'subscribed'
				| 'unsubscribed'
				| 'pending'
				| 'unknown'
				| null;
			/** The contact's status (active, unsubscribed, bounced, invalid, complained). */
			status?: string | null;
			/** The contact's preferred language (ISO 639-1 two-letter code). */
			language?: string | null;
			/** The contact's timezone (IANA timezone identifier). */
			timezone?: string | null;
			/** The contact's original creation date. If not provided, defaults to current timestamp. */
			created_at?: string | null;
			/** The contact's last update date. If not provided, defaults to current timestamp. */
			updated_at?: string | null;
		};
		/** Additional metadata as key-value pairs. */
		metadata?: Record<string, SurecontactJsonValue> | null;
		/** Custom field values. Keys are field names, values are field values. */
		custom_fields?: Record<string, SurecontactJsonValue> | null;
		/** Array of tag UUIDs to attach to the contact. Tags are appended (existing tags are not removed). */
		tag_uuids?: Array<string>;
		/** Array of static list UUIDs to attach to the contact. Lists are appended (existing list memberships are not removed). */
		list_uuids?: Array<string>;
		/** Array of tag UUIDs to remove from an existing contact. A UUID cannot also appear in tag_uuids. */
		remove_tag_uuids?: Array<string>;
		/** Array of static list UUIDs to remove the existing contact from. A UUID cannot also appear in list_uuids. */
		remove_list_uuids?: Array<string>;
	};
	'customFields.get': {
		customField_uuid: string;
	};
	'customFields.list': Record<string, never>;
	'dealNotes.delete': {
		dealNote_uuid: string;
	};
	'dealNotes.get': {
		dealNote_uuid: string;
	};
	'dealNotes.update': {
		dealNote_uuid: string;
		/** Must not be greater than 255 characters. */
		title?: string | null;
		/** Must not be greater than 10000 characters. */
		content?: string;
	};
	'deals.attachCompanies': {
		deal_uuid: string;
		/** Must be a valid UUID. */
		company_uuids: Array<string>;
	};
	'deals.attachContacts': {
		deal_uuid: string;
		/** Must be a valid UUID. */
		contact_uuids: Array<string>;
	};
	'deals.create': {
		/** Must not be greater than 255 characters. */
		name: string;
		/** Must be a valid UUID. The `uuid` of an existing record in the pipeline_stages table. */
		pipeline_stage_uuid: string;
		/** Must be at least 0. */
		amount?: number | null;
		currency?: string | null;
		/** Must be a valid date. */
		close_date?: string | null;
		/** Must be at least 0. Must not be greater than 100. */
		win_probability?: number | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the users table. */
		owner_uuid?: string | null;
		/** Must be a valid UUID. */
		contact_uuids?: Array<string>;
		/** Must be a valid UUID. */
		company_uuids?: Array<string>;
		custom_fields?: Record<string, SurecontactJsonValue> | null;
		/** Must be a valid UUID. */
		conversation_uuid?: string | null;
		/** Must not be greater than 100 characters. */
		source?: string | null;
		/** Must not be greater than 255 characters. */
		source_id?: string | null;
	};
	'deals.createNote': {
		deal_uuid: string;
		/** Must not be greater than 255 characters. */
		title?: string | null;
		/** Must not be greater than 10000 characters. */
		content: string;
	};
	'deals.delete': {
		deal_uuid: string;
	};
	'deals.detachCompanies': {
		deal_uuid: string;
		/** Must be a valid UUID. */
		company_uuids: Array<string>;
	};
	'deals.detachContacts': {
		deal_uuid: string;
		/** Must be a valid UUID. */
		contact_uuids: Array<string>;
	};
	'deals.get': {
		deal_uuid: string;
	};
	'deals.list': {
		/** Matches the deal name, source ID, linked company name, linked contact name/email, and custom field values. Must not be greater than 255 characters. */
		search?: string | null;
		status?: 'open' | 'won' | 'lost' | null;
		/** Must be a valid UUID. */
		pipeline_uuid?: string | null;
		/** Must be a valid UUID. */
		stage_uuid?: string | null;
		/** Must be a valid UUID. */
		owner_uuid?: string | null;
		/** Must be a valid UUID. */
		company_uuid?: string | null;
		/** Must be a valid UUID. */
		contact_uuid?: string | null;
		/** Must be at least 0. */
		amount_min?: number | null;
		/** Must be at least 0. */
		amount_max?: number | null;
		/** Must be a valid date. */
		close_date_from?: string | null;
		/** Must be a valid date. */
		close_date_to?: string | null;
		/** Must be a valid date. */
		created_from?: string | null;
		/** Must be a valid date. */
		created_to?: string | null;
		/** Must be a valid date. */
		date_from?: string | null;
		/** Must be a valid date. */
		date_to?: string | null;
		/** Must be a valid date. */
		won_from?: string | null;
		/** Must be a valid date. */
		won_to?: string | null;
		/** Must not be greater than 100 characters. */
		source?: string | null;
		/** Must not be greater than 255 characters. */
		cf?: Array<string | null>;
		/** Must not be greater than 50 characters. */
		sort_by?: string | null;
		/** Must not be greater than 4 characters. */
		sort_dir?: string | null;
		/** Must be at least 1. */
		per_page?: number | null;
		/** Must be at least 1. */
		page?: number | null;
	};
	'deals.listActivities': {
		deal_uuid: string;
	};
	'deals.listNotes': {
		deal_uuid: string;
	};
	'deals.markLost': {
		deal_uuid: string;
		/** Must not be greater than 255 characters. */
		loss_reason: string;
		/** Must not be greater than 2000 characters. */
		loss_notes?: string | null;
	};
	'deals.markWon': {
		deal_uuid: string;
	};
	'deals.moveStage': {
		deal_uuid: string;
		/** Must be a valid UUID. The `uuid` of an existing record in the pipeline_stages table. */
		stage_uuid: string;
	};
	'deals.reopen': {
		deal_uuid: string;
		/** Must be a valid UUID. The `uuid` of an existing record in the pipeline_stages table. */
		stage_uuid: string;
	};
	'deals.update': {
		deal_uuid: string;
		/** Must not be greater than 255 characters. */
		name?: string;
		/** Must be at least 0. */
		amount?: number | null;
		currency?: string | null;
		/** Must be a valid date. */
		close_date?: string | null;
		/** Must be at least 0. Must not be greater than 100. */
		win_probability?: number | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the users table. */
		owner_uuid?: string | null;
		/** Must not be greater than 255 characters. */
		loss_reason?: string | null;
		/** Must not be greater than 2000 characters. */
		loss_notes?: string | null;
		custom_fields?: Record<string, SurecontactJsonValue> | null;
	};
	'emailTemplates.get': {
		template_uuid: string;
	};
	'emailTemplates.list': {
		/** Must not be greater than 255 characters. */
		search?: string | null;
		type?: 'drag_drop' | 'html' | 'rich_text' | null;
		sort_by?: 'name' | 'subject' | 'created_at' | 'updated_at' | null;
		sort_order?: 'asc' | 'desc' | null;
		/** Must be at least 1. Must not be greater than 100. */
		per_page?: number | null;
		/** Must be a valid UUID. */
		folder_uuid?: string | null;
		/** Page number. */
		page?: number;
	};
	'emails.send': {
		/** UUID of the recipient contact (required if contact_email not provided). This field is required when `contact_email` is not present. Must be a valid UUID. */
		contact_uuid?: string | null;
		/** Email of the recipient contact (alternative to contact_uuid). This field is required when `contact_uuid` is not present. Must be a valid email address. Must not be greater than 255 characters. */
		contact_email?: string | null;
		/** Email subject line. Required unless template_uuid is supplied (then optional override). Must not be greater than 500 characters. */
		subject?: string;
		/** HTML email body. Required unless template_uuid is supplied. */
		body?: string;
		/** UUID of an email template in this workspace. When set, the template subject/HTML are used (and overridden by any inline subject/body). Must be a valid UUID. The `uuid` of an existing record in the email_templates table. */
		template_uuid?: string | null;
		/** UUID of the SMTP configuration to use. Falls back to the workspace default when omitted. Must be a valid UUID. The `uuid` of an existing record in the smtp_configurations table. */
		smtp_configuration_uuid?: string | null;
		/** Sender email. Falls back to the SMTP configuration default. Must be a valid email address. Must not be greater than 255 characters. */
		from_email?: string | null;
		/** Sender display name. Falls back to the SMTP configuration default. Must not be greater than 255 characters. */
		from_name?: string | null;
		/** Reply-to email address. Must be a valid email address. Must not be greater than 255 characters. */
		reply_to?: string | null;
		/** Whether to track opens. Defaults to true. */
		track_opens?: boolean | null;
		/** Whether to track link clicks. Defaults to true (false for transactional). */
		track_clicks?: boolean | null;
		/** marketing (default) or transactional. Transactional mail is sent even if the contact unsubscribed, carries no unsubscribe link or watermark and has tracking off by default, but is still blocked for hard-bounced or complaining addresses. Use only for event-driven mail the recipient expects… */
		purpose?: 'marketing' | 'transactional' | null;
		/** Up to 10 files as {name, content (base64), content_type}. Allowed for marketing and transactional mail. Size, count and file-type limits apply; executables and other disallowed types are rejected with 422. Must not have more than 10 items. */
		attachments?: Array<{
			/** Must not be greater than 255 characters. */
			name: string;
			content: string;
			/** Must not be greater than 255 characters. */
			content_type?: string | null;
		} | null>;
		/** Values for placeholders in the selected email template. */
		variables?: Record<string, SurecontactJsonValue>;
	};
	'events.track': {
		/** Must have at least 1 items. Must not have more than 100 items. */
		events?: Array<{
			/** Must be a valid email address. Must not be greater than 255 characters. */
			email: string;
			/** Must match the regex /^[A-Za-z0-9][A-Za-z0-9 _.:\-]*$/. Must not be greater than 100 characters. */
			event: string;
			/** Must not have more than 50 items. */
			properties?: Record<string, SurecontactJsonValue> | null;
			/** Must not be greater than 2048 characters. */
			url?: string | null;
			/** Must not be greater than 2048 characters. */
			referrer?: string | null;
			/** Must be a valid date. Must be a date before or equal to `+5 minutes`. */
			occurred_at?: string | null;
			/** Must not be greater than 128 characters. */
			idempotency_key?: string | null;
		}>;
		/** Must be a valid email address. Must not be greater than 255 characters. */
		email?: string;
		/** Must match the regex /^[A-Za-z0-9][A-Za-z0-9 _.:\-]*$/. Must not be greater than 100 characters. */
		event?: string;
		/** Must not have more than 50 items. */
		properties?: Record<string, SurecontactJsonValue> | null;
		/** Must not be greater than 2048 characters. */
		url?: string | null;
		/** Must not be greater than 2048 characters. */
		referrer?: string | null;
		/** Must be a valid date. Must be a date before or equal to `+5 minutes`. */
		occurred_at?: string | null;
		/** Must not be greater than 128 characters. */
		idempotency_key?: string | null;
	};
	'forms.get': {
		form_uuid: string;
	};
	'forms.list': {
		/** Must match the regex /^[\w\s\-@\.]+$/. Must not be greater than 100 characters. */
		search?: string | null;
		status?: string | null;
		sort_by?:
			| 'name'
			| 'created_at'
			| 'updated_at'
			| 'submission_count'
			| 'view_count'
			| 'status'
			| null;
		sort_order?: 'asc' | 'desc' | null;
		/** Must be at least 1. Must not be greater than 100. */
		per_page?: number | null;
		/** Page number. */
		page?: number;
	};
	'forms.listSubmissions': {
		form_uuid: string;
		/** Must match the regex /^[\w\s\-@\.]+$/. Must not be greater than 100 characters. */
		search?: string | null;
		status?: string | null;
		/** Must be a valid date. */
		from?: string | null;
		/** Must be a valid date. */
		to?: string | null;
		/** Must be at least 1. Must not be greater than 100. */
		per_page?: number | null;
		/** Page number. */
		page?: number;
	};
	'lists.addContacts': {
		list_uuid: string;
		/** A valid contact UUID. Must be a valid UUID. The `uuid` of an existing record in the contacts table. */
		contact_uuids: Array<string>;
	};
	'lists.copy': {
		list_uuid: string;
	};
	'lists.create': {
		/** The name of the list. Must be unique within the workspace. Must not be greater than 255 characters. */
		name: string;
		/** Optional description for the list. Must not be greater than 1000 characters. */
		description?: string | null;
		/** The type of list. "static" for manually managed lists, "dynamic" for filter-based lists. */
		type?: 'static' | 'dynamic' | null;
		/** Filter criteria for dynamic lists. Only applicable when type is "dynamic". */
		filters?: Record<string, SurecontactJsonValue> | null;
		show_in_preferences?: boolean | null;
		/** Must be at least 1 character. Must not be greater than 255 characters. */
		public_name?: string | null;
		/** Must not be greater than 500 characters. */
		public_description?: string | null;
	};
	'lists.delete': {
		list_uuid: string;
	};
	'lists.get': {
		list_uuid: string;
	};
	'lists.list': {
		/** Filter by archive status: "false" (default, active only), "true" (archived only), "all" (both). */
		archived?: string;
	};
	'lists.listContacts': {
		list_uuid: string;
	};
	'lists.listRefreshStatus': {
		list_uuid: string;
	};
	'lists.refresh': {
		list_uuid: string;
	};
	'lists.refreshAll': Record<string, never>;
	'lists.removeContacts': {
		list_uuid: string;
		/** A valid contact UUID. Must be a valid UUID. The `uuid` of an existing record in the contacts table. */
		contact_uuids: Array<string>;
	};
	'lists.update': {
		list_uuid: string;
		/** The name of the list. Must be unique within the workspace. Must not be greater than 255 characters. */
		name?: string | null;
		/** Optional description for the list. Must not be greater than 1000 characters. */
		description?: string | null;
		/** The type of list. "static" for manually managed lists, "dynamic" for filter-based lists. */
		type?: 'static' | 'dynamic' | null;
		/** Filter criteria for dynamic lists. Only applicable when type is "dynamic". */
		filters?: Record<string, SurecontactJsonValue> | null;
		show_in_preferences?: boolean | null;
		/** Must be at least 1 character. Must not be greater than 255 characters. */
		public_name?: string | null;
		/** Must not be greater than 500 characters. */
		public_description?: string | null;
	};
	'pages.create': {
		/** The name of the landing page. Max 255 characters. */
		name: string;
		/** A short description of the page. Max 1000 characters. */
		description?: string | null;
		/** The page builder design JSON. Use the [SureContact Skills](https://surecontact.com/skills/) to generate this automatically. */
		design_json?: Record<string, SurecontactJsonValue> | null;
		/** UUID of a page template to initialise from. */
		template_uuid?: string | null;
	};
	'pages.delete': {
		page_uuid: string;
	};
	'pages.get': {
		page_uuid: string;
	};
	'pages.list': {
		/** Search pages by name. */
		search?: string;
		/** Filter by status: draft, published, scheduled, archived. */
		status?: string;
		/** Sort field. Allowed: name, created_at, updated_at, status. */
		sort_by?: string;
		/** Sort direction: asc or desc. Default: desc. */
		sort_order?: string;
		/** Number of items per page (1–100). Default: 15. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'pages.update': {
		page_uuid: string;
		/** The name of the page. Max 255 characters. */
		name?: string;
		/** A short description of the page. Max 1000 characters. */
		description?: string | null;
		/** The page builder design JSON. Use the [SureContact Skills](https://surecontact.com/skills/) to generate this automatically. */
		design_json?: Record<string, SurecontactJsonValue> | null;
		/** SEO title. Max 70 characters. */
		seo_title?: string | null;
		/** SEO meta description. Max 170 characters. */
		seo_description?: string | null;
		/** URL for the Open Graph image. */
		og_image?: string | null;
		/** Open Graph title. Max 70 characters. */
		og_title?: string | null;
		/** Open Graph description. Max 200 characters. */
		og_description?: string | null;
		/** Canonical URL. */
		canonical_url?: string | null;
		/** Exclude page from search engine indexing. */
		no_index?: boolean;
		/** Google Tag Manager container ID (format: GTM-XXXXXXX). */
		gtm_id?: string | null;
		/** Meta Pixel ID (up to 32 digits). */
		pixel_id?: string | null;
		/** URL for the page thumbnail image. */
		thumbnail?: string | null;
	};
	'pipelines.create': {
		/** Must not be greater than 255 characters. */
		name: string;
		/** Must not be greater than 1000 characters. */
		description?: string | null;
	};
	'pipelines.createStage': {
		pipeline_uuid: string;
		/** Must not be greater than 255 characters. */
		name: string;
		/** Must match the regex /^#[0-9A-Fa-f]{6}$/. */
		color?: string | null;
		/** Must be at least 0. Must not be greater than 100. */
		win_probability?: number | null;
		required_fields?: Array<string>;
	};
	'pipelines.delete': {
		pipeline_uuid: string;
	};
	'pipelines.deleteStage': {
		pipeline_uuid: string;
		stage_uuid: string;
	};
	'pipelines.get': {
		pipeline_uuid: string;
	};
	'pipelines.list': Record<string, never>;
	'pipelines.listStages': {
		/** UUID of the pipeline. */
		pipeline_uuid: string;
	};
	'pipelines.reorderStages': {
		pipeline_uuid: string;
		/** Must have at least 1 items. */
		stages: Array<{
			/** Must be a valid UUID. */
			uuid: string;
			/** Must be at least 0. */
			order: number;
		}>;
	};
	'pipelines.update': {
		pipeline_uuid: string;
		/** Must not be greater than 255 characters. */
		name?: string;
		/** Must not be greater than 1000 characters. */
		description?: string | null;
	};
	'pipelines.updateStage': {
		pipeline_uuid: string;
		stage_uuid: string;
		/** Must not be greater than 255 characters. */
		name?: string;
		/** Must match the regex /^#[0-9A-Fa-f]{6}$/. */
		color?: string | null;
		/** Must be at least 0. Must not be greater than 100. */
		win_probability?: number | null;
		required_fields?: Array<string>;
	};
	'purchases.cancel': {
		/** The UUID of the purchase to cancel. */
		purchase_uuid: string;
	};
	'purchases.create': {
		/** Email of the contact (required if contact_uuid not provided). */
		contact_email?: string | null;
		/** UUID of the contact (required if contact_email not provided). */
		contact_uuid?: string | null;
		/** Unique order identifier from your system. */
		order_id: string;
		/** Optional secondary purchase identifier. */
		purchase_id?: string | null;
		/** Payment transaction ID. */
		transaction_id?: string | null;
		/** Purchase status (completed, cancelled, refunded, pending). Default: completed. */
		status?: string | null;
		/** Total order amount. */
		total_amount: number;
		/** Currency code (3 characters). Default: USD. */
		currency?: string | null;
		/** List of products in the purchase. */
		products?: Array<string | null>;
		/** Applied coupon code. */
		coupon_code?: string | null;
		/** Coupon discount amount. */
		coupon_amount?: number | null;
		/** Total discount amount. */
		discount?: number | null;
		/** Shipping cost. */
		shipping_amount?: number | null;
		/** Tax amount. */
		tax_amount?: number | null;
		/** Subtotal before tax/shipping. */
		subtotal?: number | null;
		/** Payment method used. */
		payment_method?: string | null;
		/** Shipping method. */
		shipping_method?: string | null;
		/** Customer notes for the order. */
		customer_note?: string | null;
		/** Billing address details. */
		billing_address?: Record<string, SurecontactJsonValue> | null;
		/** Shipping address details. */
		shipping_address?: Record<string, SurecontactJsonValue> | null;
		/** Purchase date (ISO 8601). */
		purchased_at?: string | null;
		/** Additional custom metadata. */
		metadata?: Record<string, SurecontactJsonValue> | null;
	};
	'purchases.get': {
		/** The UUID of the purchase. */
		purchase_uuid: string;
	};
	'purchases.getContactStats': {
		/** The UUID of the contact. */
		contact_uuid: string;
	};
	'purchases.list': {
		/** Number of items per page (1-100). Default: 20. */
		per_page?: number;
		/** Page number. */
		page?: number;
		/** Filter by purchase status. */
		status?: string;
		/** Filter by purchase source. */
		source?: string;
		/** Filter by contact UUID. */
		contact_uuid?: string;
	};
	'purchases.listForContact': {
		/** The UUID of the contact. */
		contact_uuid: string;
		/** Number of purchases per page (1-100). Default: 20. */
		per_page?: number;
		/** Page number. Default: 1. */
		page?: number;
	};
	'purchases.refund': {
		/** The UUID of the purchase to refund. */
		purchase_uuid: string;
	};
	'reports.export': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		report_type:
			| 'contacts_growth'
			| 'emails_sending'
			| 'emails_engagement'
			| 'link_clicks'
			| 'unsubscribes'
			| 'bounces'
			| 'revenue'
			| 'products'
			| 'campaigns'
			| 'overview';
		format: 'csv' | 'xlsx';
		filter_type?: 'overall' | 'tag' | 'list';
		/** This field is required when `filter_type` is `tag` or `list`. Must be a valid UUID. */
		filter_uuid?: string | null;
	};
	'reports.getBounces': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		bounce_type?: 'all' | 'hard' | 'soft';
	};
	'reports.getCampaignsSummary': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		status?: 'all' | 'sent' | 'draft' | 'scheduled' | 'sending';
	};
	'reports.getContactsGrowth': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		filter_type?: 'overall' | 'tag' | 'list';
		/** This field is required when `filter_type` is `tag` or `list`. Must be a valid UUID. */
		filter_uuid?: string | null;
	};
	'reports.getEcommerceProducts': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		/** Must be at least 1. Must not be greater than 100. */
		limit?: number;
	};
	'reports.getEcommerceRevenue': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		source?: 'all' | 'wordpress' | 'shopify' | 'api' | 'manual';
	};
	'reports.getEmailsEngagement': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
	};
	'reports.getEmailsSending': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
	};
	'reports.getLinksClicks': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		/** Must be a valid UUID. */
		campaign_uuid?: string | null;
		/** Must be at least 1. Must not be greater than 500. */
		limit?: number;
	};
	'reports.getOverview': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
	};
	'reports.getUnsubscribes': {
		date_range?:
			| 'today'
			| 'yesterday'
			| '7_days'
			| '30_days'
			| '90_days'
			| '12_months'
			| 'custom';
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		start_date?: string | null;
		/** This field is required when `date_range` is `custom`. Must be a valid date. Must be a date after or equal to `start_date`. Must be a date before or equal to `today`. */
		end_date?: string | null;
		compare_with?:
			| 'none'
			| 'previous_period'
			| 'previous_month'
			| 'previous_year'
			| 'custom';
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date before or equal to `today`. */
		compare_start_date?: string | null;
		/** This field is required when `compare_with` is `custom`. Must be a valid date. Must be a date after or equal to `compare_start_date`. Must be a date before or equal to `today`. */
		compare_end_date?: string | null;
		group_by?: 'day' | 'week' | 'month';
		include_reasons?: string;
	};
	'sequences.enroll': {
		/** UUID of the sequence. */
		automation_uuid: string;
		/** UUID of the contact (required if contact_email not provided). This field is required when `contact_email` is not present. Must be a valid UUID. */
		contact_uuid?: string | null;
		/** Email of the contact (alternative to contact_uuid). This field is required when `contact_uuid` is not present. Must be a valid email address. Must not be greater than 255 characters. */
		contact_email?: string | null;
	};
	'sequences.get': {
		/** UUID of the sequence. */
		automation_uuid: string;
	};
	'sequences.list': {
		/** Filter by sequence name. */
		search?: string;
		/** Filter by status (draft, active, inactive). */
		status?: string;
		/** Field to sort by. */
		sort_by?: string;
		/** asc or desc. */
		sort_order?: string;
		/** Items per page (max 100). */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'sequences.unenroll': {
		/** UUID of the sequence. */
		automation_uuid: string;
		/** UUID of the contact (required if contact_email not provided). This field is required when `contact_email` is not present. Must be a valid UUID. */
		contact_uuid?: string | null;
		/** Email of the contact (alternative to contact_uuid). This field is required when `contact_uuid` is not present. Must be a valid email address. Must not be greater than 255 characters. */
		contact_email?: string | null;
	};
	'tags.addContacts': {
		/** The UUID of the tag. */
		tag_uuid: string;
		/** Array of contact UUIDs to add to the tag. Max 10,000 items. */
		contact_uuids: Array<string>;
	};
	'tags.create': {
		/** The name of the tag. Max 255 characters. */
		name: string;
		/** Hex color code for the tag. */
		color?: string | null;
		/** Optional description for the tag. */
		description?: string | null;
		/** The URL-friendly slug. Auto-generated from name if not provided. */
		slug?: string;
	};
	'tags.delete': {
		/** The UUID of the tag. */
		tag_uuid: string;
	};
	'tags.get': {
		/** The UUID of the tag. */
		tag_uuid: string;
	};
	'tags.list': {
		/** Search tags by name or slug. */
		search?: string;
		/** Filter by archive status: "false" (default, active only), "true" (archived only), "all" (both). */
		archived?: string;
		/** Sort field. Allowed: name, slug, usage_count, created_at, updated_at. */
		sort?: string;
		/** Sort direction: asc or desc. Default: asc. */
		direction?: string;
		/** Number of items per page. Default: 15. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'tags.listContacts': {
		/** The UUID of the tag. */
		tag_uuid: string;
		/** Number of items per page. Default: 15. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'tags.removeContacts': {
		/** The UUID of the tag. */
		tag_uuid: string;
		/** Array of contact UUIDs to remove from the tag. Max 10,000 items. */
		contact_uuids: Array<string>;
	};
	'tags.update': {
		/** The UUID of the tag. */
		tag_uuid: string;
		/** The name of the tag. Max 255 characters. */
		name?: string | null;
		/** Hex color code for the tag. */
		color?: string | null;
		/** Description for the tag. */
		description?: string | null;
		/** The URL-friendly slug. */
		slug?: string;
	};
	'tasks.attachCompanies': {
		task_uuid: string;
		/** Must be a valid UUID. */
		company_uuids: Array<string>;
	};
	'tasks.attachContacts': {
		task_uuid: string;
		/** Must be a valid UUID. */
		contact_uuids: Array<string>;
	};
	'tasks.complete': {
		task_uuid: string;
	};
	'tasks.create': {
		/** The `uuid` of an existing record in the task_types table. */
		task_type_uuid?: string | null;
		/** Must not be greater than 255 characters. */
		title: string;
		/** Must not be greater than 10000 characters. */
		description?: string | null;
		/** Must be a valid date. */
		due_date?: string | null;
		/** Must be at least 1. */
		reminder_offset_minutes?: number | null;
		/** The `uuid` of an existing record in the users table. */
		assigned_to_uuid?: string | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the deals table. */
		deal_uuids?: Array<string>;
		/** Must be a valid UUID. The `uuid` of an existing record in the contacts table. */
		contact_uuids?: Array<string>;
		/** Must be a valid UUID. The `uuid` of an existing record in the companies table. */
		company_uuids?: Array<string>;
	};
	'tasks.delete': {
		task_uuid: string;
	};
	'tasks.detachCompanies': {
		task_uuid: string;
		/** Must be a valid UUID. */
		company_uuids: Array<string>;
	};
	'tasks.detachContacts': {
		task_uuid: string;
		/** Must be a valid UUID. */
		contact_uuids: Array<string>;
	};
	'tasks.get': {
		task_uuid: string;
	};
	'tasks.list': Record<string, never>;
	'tasks.reopen': {
		task_uuid: string;
	};
	'tasks.update': {
		task_uuid: string;
		/** The `uuid` of an existing record in the task_types table. */
		task_type_uuid?: string | null;
		/** Must not be greater than 255 characters. */
		title?: string;
		/** Must not be greater than 10000 characters. */
		description?: string | null;
		/** Must be a valid date. */
		due_date?: string | null;
		/** Must be at least 1. */
		reminder_offset_minutes?: number | null;
		/** The `uuid` of an existing record in the users table. */
		assigned_to_uuid?: string | null;
		/** Must be a valid UUID. The `uuid` of an existing record in the deals table. */
		deal_uuids?: Array<string>;
		/** Must be a valid UUID. The `uuid` of an existing record in the contacts table. */
		contact_uuids?: Array<string>;
		/** Must be a valid UUID. The `uuid` of an existing record in the companies table. */
		company_uuids?: Array<string>;
		done?: boolean | null;
	};
};

export type SurecontactOperationOutputs = {
	'automations.get': Record<string, SurecontactJsonValue>;
	'automations.list': Record<string, SurecontactJsonValue>;
	'campaigns.countRecipients': {
		success?: boolean | null;
		data?: {
			count?: number | null;
		} | null;
	};
	'campaigns.create': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			subject?: string | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
			} | null;
			recipient_count?: number | null;
			created_at?: string | null;
		} | null;
	};
	'campaigns.delete':
		| Record<string, SurecontactJsonValue>
		| {
				/** Surecontact accepted the call; it answered with no body. */ success: true;
		  };
	'campaigns.deleteMany': {
		message?: string | null;
		deleted_count?: number | null;
		skipped_count?: number | null;
		skipped_uuids?: Array<string> | null;
	};
	'campaigns.duplicate': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
			} | null;
		} | null;
	};
	'campaigns.estimateRecipients': {
		success?: boolean | null;
		data?: {
			count?: number | null;
			lists_selected?: number | null;
			filters_applied?: boolean | null;
		} | null;
	};
	'campaigns.get': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			subject?: string | null;
			from_name?: string | null;
			from_email?: string | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
			} | null;
			recipient_count?: number | null;
			created_at?: string | null;
		} | null;
	};
	'campaigns.getProgress': {
		success?: boolean | null;
		data?: {
			uuid?: string | null;
			name?: string | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
			} | null;
			progress?: {
				total?: number | null;
				sent?: number | null;
				failed?: number | null;
				remaining?: number | null;
				percentage?: number | null;
			} | null;
		} | null;
	};
	'campaigns.list': {
		data?: Array<{
			uuid?: string | null;
			name?: string | null;
			subject?: string | null;
			from_name?: string | null;
			from_email?: string | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
			} | null;
			recipient_count?: number | null;
			created_at?: string | null;
		}> | null;
		meta?: {
			current_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'campaigns.listContacts': {
		data?: Array<{
			uuid?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			sent_at?: string | null;
			opened_at?: string | null;
			clicked_at?: string | null;
			status?: string | null;
		}> | null;
		meta?: {
			current_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'campaigns.listRecipients': {
		data?: Array<{
			uuid?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		}> | null;
	};
	'campaigns.preview': {
		success?: boolean | null;
		data?: {
			html?: string | null;
			text?: string | null;
			subject?: string | null;
			from_name?: string | null;
			from_email?: string | null;
			preview_contact?: {
				uuid?: string | null;
				email?: string | null;
				name?: string | null;
			} | null;
		} | null;
	};
	'campaigns.update': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			subject?: string | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
			} | null;
		} | null;
	};
	'companies.archive': Record<string, SurecontactJsonValue>;
	'companies.create': Record<string, SurecontactJsonValue>;
	'companies.createNote': Record<string, SurecontactJsonValue>;
	'companies.delete':
		| Record<string, SurecontactJsonValue>
		| {
				/** Surecontact accepted the call; it answered with no body. */ success: true;
		  };
	'companies.get': Record<string, SurecontactJsonValue>;
	'companies.linkContact': Record<string, SurecontactJsonValue>;
	'companies.linkContacts': Record<string, SurecontactJsonValue>;
	'companies.list': Record<string, SurecontactJsonValue>;
	'companies.listContacts': Record<string, SurecontactJsonValue>;
	'companies.listDeals': Record<string, SurecontactJsonValue>;
	'companies.listNotes': Record<string, SurecontactJsonValue>;
	'companies.listTasks': Record<string, SurecontactJsonValue>;
	'companies.setPrimaryContact': Record<string, SurecontactJsonValue>;
	'companies.unarchive': Record<string, SurecontactJsonValue>;
	'companies.unlinkContact': Record<string, SurecontactJsonValue>;
	'companies.update': Record<string, SurecontactJsonValue>;
	'companyCustomFields.get': Record<string, SurecontactJsonValue>;
	'companyCustomFields.list': Record<string, SurecontactJsonValue>;
	'companyNotes.delete':
		| Record<string, SurecontactJsonValue>
		| {
				/** Surecontact accepted the call; it answered with no body. */ success: true;
		  };
	'companyNotes.get': Record<string, SurecontactJsonValue>;
	'companyNotes.update': Record<string, SurecontactJsonValue>;
	'contactActivities.get': {
		data?: {
			uuid?: string | null;
			type?: string | null;
			type_label?: string | null;
			icon?: string | null;
			color?: string | null;
			description?: string | null;
			metadata?: {
				form_name?: string | null;
				page_url?: string | null;
			} | null;
			contact?: {
				uuid?: string | null;
				email?: string | null;
				full_name?: string | null;
			} | null;
			created_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			created_at?: string | null;
		} | null;
	};
	'contactNotes.delete':
		| Record<string, SurecontactJsonValue>
		| {
				/** Surecontact accepted the call; it answered with no body. */ success: true;
		  };
	'contactNotes.get': {
		data?: {
			uuid?: string | null;
			content?: string | null;
			created_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			updated_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'contactNotes.update': {
		data?: {
			uuid?: string | null;
			content?: string | null;
			created_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			updated_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'contacts.attachLists': Record<string, SurecontactJsonValue>;
	'contacts.attachTags': Record<string, SurecontactJsonValue>;
	'contacts.createActivity': {
		data?: {
			uuid?: number | null;
			type?: string | null;
			type_label?: string | null;
			icon?: string | null;
			color?: string | null;
			description?: string | null;
			metadata?: {
				form_name?: string | null;
				page_url?: string | null;
			} | null;
			contact?: {
				uuid?: string | null;
				email?: string | null;
				full_name?: string | null;
			} | null;
			created_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			created_at?: string | null;
		} | null;
	};
	'contacts.createNote': {
		data?: {
			uuid?: string | null;
			content?: string | null;
			created_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			updated_by?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'contacts.delete': Record<string, SurecontactJsonValue>;
	'contacts.detachLists': Record<string, SurecontactJsonValue>;
	'contacts.detachTags': Record<string, SurecontactJsonValue>;
	'contacts.findOrCreate': {
		success?: boolean | null;
		is_created?: boolean | null;
		data?: {
			uuid?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			status?: string | null;
			tags?: Array<SurecontactJsonValue> | null;
			lists?: Array<SurecontactJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'contacts.get': Record<string, SurecontactJsonValue>;
	'contacts.getByEmail': {
		success?: boolean | null;
		data?: {
			uuid?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'contacts.identify': Record<string, SurecontactJsonValue>;
	'contacts.linkCompanies': Record<string, SurecontactJsonValue>;
	'contacts.list': Record<string, SurecontactJsonValue>;
	'contacts.listActivities': {
		data?: Array<{
			uuid?: number | null;
			type?: string | null;
			type_label?: string | null;
			icon?: string | null;
			color?: string | null;
			description?: string | null;
			metadata?: {
				campaign_id?: string | null;
				subject?: string | null;
			} | null;
			contact?: {
				uuid?: string | null;
				email?: string | null;
				full_name?: string | null;
			} | null;
			created_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			created_at?: string | null;
		}> | null;
		links?: Record<string, SurecontactJsonValue> | null;
		meta?: {
			current_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'contacts.listNotes': {
		data?: Array<{
			uuid?: string | null;
			content?: string | null;
			created_by?: {
				uuid?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
			updated_by?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: Record<string, SurecontactJsonValue> | null;
		meta?: {
			current_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'contacts.resendDoubleOptIn': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			contact?: {
				uuid?: string | null;
				email?: string | null;
			} | null;
		} | null;
	};
	'contacts.startAutomation': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			automation_uuid?: string | null;
			automation_name?: string | null;
		} | null;
	};
	'contacts.update': {
		uuid?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		status?: string | null;
		language?: string | null;
		timezone?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'contacts.updateStatus': Record<string, SurecontactJsonValue>;
	'contacts.upsert': {
		success?: boolean | null;
		is_created?: boolean | null;
		data?: {
			uuid?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			status?: string | null;
			tags?: Array<SurecontactJsonValue> | null;
			lists?: Array<SurecontactJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'customFields.get': Record<string, SurecontactJsonValue>;
	'customFields.list': Record<string, SurecontactJsonValue>;
	'dealNotes.delete': Record<string, SurecontactJsonValue>;
	'dealNotes.get': Record<string, SurecontactJsonValue>;
	'dealNotes.update': Record<string, SurecontactJsonValue>;
	'deals.attachCompanies': Record<string, SurecontactJsonValue>;
	'deals.attachContacts': Record<string, SurecontactJsonValue>;
	'deals.create': Record<string, SurecontactJsonValue>;
	'deals.createNote': Record<string, SurecontactJsonValue>;
	'deals.delete': Record<string, SurecontactJsonValue>;
	'deals.detachCompanies': Record<string, SurecontactJsonValue>;
	'deals.detachContacts': Record<string, SurecontactJsonValue>;
	'deals.get': Record<string, SurecontactJsonValue>;
	'deals.list': Record<string, SurecontactJsonValue>;
	'deals.listActivities': Record<string, SurecontactJsonValue>;
	'deals.listNotes': Record<string, SurecontactJsonValue>;
	'deals.markLost': Record<string, SurecontactJsonValue>;
	'deals.markWon': Record<string, SurecontactJsonValue>;
	'deals.moveStage': Record<string, SurecontactJsonValue>;
	'deals.reopen': Record<string, SurecontactJsonValue>;
	'deals.update': Record<string, SurecontactJsonValue>;
	'emailTemplates.get': Record<string, SurecontactJsonValue>;
	'emailTemplates.list': Record<string, SurecontactJsonValue>;
	'emails.send': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			uuid?: string | null;
			status?: string | null;
			subject?: string | null;
			recipient_email?: string | null;
		} | null;
	};
	'events.track': Record<string, SurecontactJsonValue>;
	'forms.get': Record<string, SurecontactJsonValue>;
	'forms.list': Record<string, SurecontactJsonValue>;
	'forms.listSubmissions': Record<string, SurecontactJsonValue>;
	'lists.addContacts': Record<string, SurecontactJsonValue>;
	'lists.copy': Record<string, SurecontactJsonValue>;
	'lists.create': Record<string, SurecontactJsonValue>;
	'lists.delete': Record<string, SurecontactJsonValue>;
	'lists.get': Record<string, SurecontactJsonValue>;
	'lists.list': Record<string, SurecontactJsonValue>;
	'lists.listContacts': Record<string, SurecontactJsonValue>;
	'lists.listRefreshStatus': Record<string, SurecontactJsonValue>;
	'lists.refresh': Record<string, SurecontactJsonValue>;
	'lists.refreshAll': Record<string, SurecontactJsonValue>;
	'lists.removeContacts': Record<string, SurecontactJsonValue>;
	'lists.update': Record<string, SurecontactJsonValue>;
	'pages.create': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			description?: string | null;
			design_json?: Record<string, SurecontactJsonValue> | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
				icon?: string | null;
			} | null;
			is_password_protected?: boolean | null;
			seo?: {
				title?: string | null;
				description?: string | null;
				og_image?: string | null;
				og_title?: string | null;
				og_description?: string | null;
				canonical_url?: string | null;
				no_index?: boolean | null;
			} | null;
			tracking?: {
				gtm_id?: string | null;
				pixel_id?: string | null;
			} | null;
			thumbnail?: string | null;
			custom_domain?: string | null;
			published_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			urls?: {
				public?: string | null;
			} | null;
		} | null;
	};
	'pages.delete': {
		success?: boolean | null;
		message?: string | null;
		data?: string | null;
	};
	'pages.get': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			description?: string | null;
			design_json?: Record<string, SurecontactJsonValue> | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
				icon?: string | null;
			} | null;
			is_password_protected?: boolean | null;
			seo?: {
				title?: string | null;
				description?: string | null;
				og_image?: string | null;
				og_title?: string | null;
				og_description?: string | null;
				canonical_url?: string | null;
				no_index?: boolean | null;
			} | null;
			tracking?: {
				gtm_id?: string | null;
				pixel_id?: string | null;
			} | null;
			thumbnail?: string | null;
			custom_domain?: string | null;
			published_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			urls?: {
				public?: string | null;
			} | null;
		} | null;
	};
	'pages.list': {
		success?: boolean | null;
		message?: string | null;
		data?: Array<{
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			description?: string | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
				icon?: string | null;
			} | null;
			is_password_protected?: boolean | null;
			thumbnail?: string | null;
			custom_domain?: string | null;
			published_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			urls?: {
				public?: string | null;
			} | null;
		}> | null;
		meta?: {
			current_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'pages.update': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			description?: string | null;
			design_json?: Record<string, SurecontactJsonValue> | null;
			status?: {
				value?: string | null;
				label?: string | null;
				color?: string | null;
				icon?: string | null;
			} | null;
			is_password_protected?: boolean | null;
			seo?: {
				title?: string | null;
				description?: string | null;
				og_image?: string | null;
				og_title?: string | null;
				og_description?: string | null;
				canonical_url?: string | null;
				no_index?: boolean | null;
			} | null;
			tracking?: {
				gtm_id?: string | null;
				pixel_id?: string | null;
			} | null;
			thumbnail?: string | null;
			custom_domain?: string | null;
			published_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			urls?: {
				public?: string | null;
			} | null;
		} | null;
	};
	'pipelines.create': Record<string, SurecontactJsonValue>;
	'pipelines.createStage': Record<string, SurecontactJsonValue>;
	'pipelines.delete': Record<string, SurecontactJsonValue>;
	'pipelines.deleteStage': Record<string, SurecontactJsonValue>;
	'pipelines.get': Record<string, SurecontactJsonValue>;
	'pipelines.list': Record<string, SurecontactJsonValue>;
	'pipelines.listStages': Record<string, SurecontactJsonValue>;
	'pipelines.reorderStages': Record<string, SurecontactJsonValue>;
	'pipelines.update': Record<string, SurecontactJsonValue>;
	'pipelines.updateStage': Record<string, SurecontactJsonValue>;
	'purchases.cancel': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			purchase_uuid?: string | null;
			order_id?: string | null;
			status?: string | null;
			cancelled_at?: string | null;
		} | null;
	};
	'purchases.create': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			purchase_uuid?: string | null;
			contact_uuid?: string | null;
			contact_email?: string | null;
			order_id?: string | null;
			amount?: string | null;
			status?: string | null;
			purchased_at?: string | null;
		} | null;
	};
	'purchases.get': {
		success?: boolean | null;
		data?: {
			uuid?: string | null;
			source?: string | null;
			source_order_id?: string | null;
			status?: string | null;
			total_amount?: number | null;
			currency?: string | null;
			products?: Array<{
				name?: string | null;
				quantity?: number | null;
				price?: number | null;
			}> | null;
			metadata?: {
				payment_method?: string | null;
				shipping_amount?: number | null;
			} | null;
			purchased_at?: string | null;
			contact?: {
				uuid?: string | null;
				email?: string | null;
			} | null;
		} | null;
	};
	'purchases.getContactStats': {
		success?: boolean | null;
		data?: {
			total_purchases?: number | null;
			total_spent?: number | null;
			average_order_value?: number | null;
			last_purchase_date?: string | null;
			first_purchase_date?: string | null;
		} | null;
	};
	'purchases.list': {
		success?: boolean | null;
		data?: Array<{
			uuid?: string | null;
			source?: string | null;
			source_order_id?: string | null;
			status?: string | null;
			total_amount?: number | null;
			currency?: string | null;
			products?: Array<{
				name?: string | null;
				quantity?: number | null;
				price?: number | null;
			}> | null;
			purchased_at?: string | null;
			contact?: {
				uuid?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
		}> | null;
		meta?: {
			current_page?: number | null;
			last_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'purchases.listForContact': {
		success?: boolean | null;
		data?: Array<{
			uuid?: string | null;
			source?: string | null;
			source_order_id?: string | null;
			status?: string | null;
			total_amount?: number | null;
			currency?: string | null;
			purchased_at?: string | null;
		}> | null;
		meta?: {
			current_page?: number | null;
			last_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'purchases.refund': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			purchase_uuid?: string | null;
			order_id?: string | null;
			status?: string | null;
			cancelled_at?: string | null;
		} | null;
	};
	'reports.export': FileOutput;
	'reports.getBounces': Record<string, SurecontactJsonValue>;
	'reports.getCampaignsSummary': Record<string, SurecontactJsonValue>;
	'reports.getContactsGrowth': Record<string, SurecontactJsonValue>;
	'reports.getEcommerceProducts': Record<string, SurecontactJsonValue>;
	'reports.getEcommerceRevenue': Record<string, SurecontactJsonValue>;
	'reports.getEmailsEngagement': Record<string, SurecontactJsonValue>;
	'reports.getEmailsSending': Record<string, SurecontactJsonValue>;
	'reports.getLinksClicks': Record<string, SurecontactJsonValue>;
	'reports.getOverview': Record<string, SurecontactJsonValue>;
	'reports.getUnsubscribes': Record<string, SurecontactJsonValue>;
	'sequences.enroll': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			sequence?: {
				uuid?: string | null;
				name?: string | null;
			} | null;
			contact?: {
				uuid?: string | null;
				email?: string | null;
			} | null;
		} | null;
	};
	'sequences.get': Record<string, SurecontactJsonValue>;
	'sequences.list': Record<string, SurecontactJsonValue>;
	'sequences.unenroll': {
		success?: boolean | null;
		message?: string | null;
		data?: {
			cancelled_executions?: number | null;
			sequence?: {
				uuid?: string | null;
				name?: string | null;
			} | null;
			contact?: {
				uuid?: string | null;
				email?: string | null;
			} | null;
		} | null;
	};
	'tags.addContacts': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			color?: string | null;
			description?: string | null;
			usage_count?: number | null;
			archived_at?: string | null;
			created_at?: string | null;
		} | null;
	};
	'tags.create': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			color?: string | null;
			description?: string | null;
			usage_count?: number | null;
			archived_at?: string | null;
			created_at?: string | null;
		} | null;
	};
	'tags.delete':
		| Record<string, SurecontactJsonValue>
		| {
				/** Surecontact accepted the call; it answered with no body. */ success: true;
		  };
	'tags.get': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			color?: string | null;
			description?: string | null;
			usage_count?: number | null;
			archived_at?: string | null;
			created_at?: string | null;
		} | null;
	};
	'tags.list': {
		data?: Array<{
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			color?: string | null;
			description?: string | null;
			usage_count?: number | null;
			archived_at?: string | null;
			created_at?: string | null;
		}> | null;
		links?: Record<string, SurecontactJsonValue> | null;
		meta?: {
			current_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'tags.listContacts': {
		data?: Array<{
			uuid?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			phone?: string | null;
			company?: string | null;
			job_title?: string | null;
			source?: string | null;
			source_label?: string | null;
			status?: string | null;
			email_status?: string | null;
			created_at?: string | null;
		}> | null;
		links?: Record<string, SurecontactJsonValue> | null;
		meta?: {
			current_page?: number | null;
			per_page?: number | null;
			total?: number | null;
		} | null;
	};
	'tags.removeContacts': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			color?: string | null;
			description?: string | null;
			usage_count?: number | null;
			archived_at?: string | null;
			created_at?: string | null;
		} | null;
	};
	'tags.update': {
		data?: {
			uuid?: string | null;
			name?: string | null;
			slug?: string | null;
			color?: string | null;
			description?: string | null;
			usage_count?: number | null;
			archived_at?: string | null;
			created_at?: string | null;
		} | null;
	};
	'tasks.attachCompanies': Record<string, SurecontactJsonValue>;
	'tasks.attachContacts': Record<string, SurecontactJsonValue>;
	'tasks.complete': Record<string, SurecontactJsonValue>;
	'tasks.create': Record<string, SurecontactJsonValue>;
	'tasks.delete': Record<string, SurecontactJsonValue>;
	'tasks.detachCompanies': Record<string, SurecontactJsonValue>;
	'tasks.detachContacts': Record<string, SurecontactJsonValue>;
	'tasks.get': Record<string, SurecontactJsonValue>;
	'tasks.list': Record<string, SurecontactJsonValue>;
	'tasks.reopen': Record<string, SurecontactJsonValue>;
	'tasks.update': Record<string, SurecontactJsonValue>;
};
