// Generated from an OpenAPI document built from MailerSend's API reference (https://developers.mailersend.com/llms-full.txt,
// fetched 2026-12-08); mailersend-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MailerSendJsonValue =
	| null
	| boolean
	| number
	| string
	| MailerSendJsonValue[]
	| { [key: string]: MailerSendJsonValue | undefined };

export const MAILERSEND_OPERATION_IDS = [
	'account.get',
	'activity.get',
	'activity.list',
	'analytics.getByDate',
	'analytics.getOpensByCountry',
	'analytics.getOpensByReadingEnvironment',
	'analytics.getOpensByUserAgent',
	'apiQuota.get',
	'blocklistMonitors.create',
	'blocklistMonitors.delete',
	'blocklistMonitors.get',
	'blocklistMonitors.list',
	'blocklistMonitors.update',
	'bulkEmails.getStatus',
	'bulkEmails.send',
	'dmarcMonitors.addFavoriteIp',
	'dmarcMonitors.create',
	'dmarcMonitors.delete',
	'dmarcMonitors.getIpReport',
	'dmarcMonitors.getReport',
	'dmarcMonitors.list',
	'dmarcMonitors.listReportSources',
	'dmarcMonitors.removeFavoriteIp',
	'dmarcMonitors.update',
	'domains.create',
	'domains.delete',
	'domains.get',
	'domains.getDnsRecords',
	'domains.getVerificationStatus',
	'domains.list',
	'domains.listRecipients',
	'domains.updateSettings',
	'emailVerification.createList',
	'emailVerification.getAsyncStatus',
	'emailVerification.getList',
	'emailVerification.getListResults',
	'emailVerification.listLists',
	'emailVerification.verify',
	'emailVerification.verifyAsync',
	'emailVerification.verifyList',
	'emails.get',
	'emails.list',
	'emails.send',
	'inboundRoutes.create',
	'inboundRoutes.delete',
	'inboundRoutes.get',
	'inboundRoutes.list',
	'inboundRoutes.update',
	'invites.delete',
	'invites.get',
	'invites.list',
	'invites.resend',
	'messages.get',
	'messages.list',
	'recipients.delete',
	'recipients.get',
	'recipients.list',
	'scheduledMessages.delete',
	'scheduledMessages.get',
	'scheduledMessages.list',
	'senderIdentities.create',
	'senderIdentities.delete',
	'senderIdentities.deleteByEmail',
	'senderIdentities.get',
	'senderIdentities.getByEmail',
	'senderIdentities.list',
	'senderIdentities.resendVerification',
	'senderIdentities.update',
	'senderIdentities.updateByEmail',
	'sms.send',
	'smsActivity.list',
	'smsInboundRoutes.create',
	'smsInboundRoutes.delete',
	'smsInboundRoutes.get',
	'smsInboundRoutes.list',
	'smsInboundRoutes.update',
	'smsMessages.get',
	'smsMessages.list',
	'smsNumbers.delete',
	'smsNumbers.get',
	'smsNumbers.list',
	'smsNumbers.update',
	'smsRecipients.get',
	'smsRecipients.list',
	'smsRecipients.update',
	'smsWebhooks.create',
	'smsWebhooks.delete',
	'smsWebhooks.get',
	'smsWebhooks.list',
	'smsWebhooks.update',
	'smtpUsers.create',
	'smtpUsers.delete',
	'smtpUsers.get',
	'smtpUsers.list',
	'smtpUsers.update',
	'suppressions.blocklist.add',
	'suppressions.blocklist.deleteAll',
	'suppressions.blocklist.deleteMany',
	'suppressions.blocklist.list',
	'suppressions.hardBounces.add',
	'suppressions.hardBounces.deleteAll',
	'suppressions.hardBounces.deleteMany',
	'suppressions.hardBounces.list',
	'suppressions.onHoldList.deleteAll',
	'suppressions.onHoldList.deleteMany',
	'suppressions.onHoldList.list',
	'suppressions.spamComplaints.add',
	'suppressions.spamComplaints.deleteAll',
	'suppressions.spamComplaints.deleteMany',
	'suppressions.spamComplaints.list',
	'suppressions.unsubscribes.add',
	'suppressions.unsubscribes.deleteAll',
	'suppressions.unsubscribes.deleteMany',
	'suppressions.unsubscribes.list',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
	'tokens.create',
	'tokens.delete',
	'tokens.get',
	'tokens.list',
	'tokens.rename',
	'tokens.updateStatus',
	'users.create',
	'users.delete',
	'users.get',
	'users.list',
	'users.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'whatsapp.getInboundMessage',
	'whatsapp.getItem',
	'whatsapp.getMessage',
	'whatsapp.getRecipient',
	'whatsapp.getTemplate',
	'whatsapp.listActivities',
	'whatsapp.listInboundMessages',
	'whatsapp.listItems',
	'whatsapp.listMessages',
	'whatsapp.listRecipients',
	'whatsapp.listTemplates',
	'whatsapp.send',
] as const;

export type MailerSendOperationId = (typeof MAILERSEND_OPERATION_IDS)[number];

export type MailerSendOperationInputs = {
	'account.get': Record<string, never>;
	'activity.get': {
		activity_id: string;
	};
	'activity.list': {
		domain_id: string;
		/** To reach older activity beyond the last page, narrow `date_from` and `date_to` Limits: Min: `1`, Max: `1000` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Unix timestamp: `1443651141`, ISO 8601: `2015-10-01T00:00:00Z` or `2015-10-01T00:00:00+00:00`, or datetime: `2015-10-01 00:00:00` Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to`. */
		date_from: number | string;
		/** Unix timestamp: `1443651141`, ISO 8601: `2015-10-01T23:59:59Z` or `2015-10-01T23:59:59+00:00`, or datetime: `2015-10-01 23:59:59` Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from`. */
		date_to: number | string;
		/** `deferred` and `suppressed` are available on the Starter plan and above. Limits: Possible types: `queued`,`sent`,`delivered`,`soft_bounced`,<br />`hard_bounced`,`deferred`, `opened`,`opened_unique`,`clicked`,`clicked_unique`,<br />`unsubscribed`,`spam_complaints`,`survey_opened`,… */
		event?: Array<string>;
	};
	'analytics.getByDate': {
		domain_id?: string;
		/** *Not yet implemented* Limits: Max number of recipients: *50* */
		recipient_id?: Array<string>;
		/** Unix timestamp: `1443651141`, ISO 8601: `2015-10-01T00:00:00Z` or `2015-10-01T00:00:00+00:00`, or datetime: `2015-10-01 00:00:00` Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to` and no more than 183 days in the past. Rounded down to the start of the day. */
		date_from: number | string;
		/** Unix timestamp: `1443661141`, ISO 8601: `2015-10-01T23:59:59Z` or `2015-10-01T23:59:59+00:00`, or datetime: `2015-10-01 23:59:59` Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from` and cannot be in the future. Rounded up to the end of the day. */
		date_to: number | string;
		/** Default: `days` Limits: Possible options: `days`, `weeks`, `months`, `years` */
		group_by?: string;
		tags?: Array<string>;
		/** Limits: Possible types: `queued`,`sent`,`delivered`,`soft_bounced`,<br />`hard_bounced`,`deferred`,`opened`,`clicked`,`unsubscribed`,<br />`spam_complaints`,`survey_opened`, `survey_submitted`,`opened_unique`,`clicked_unique`, `suppressed` */
		event?: Array<string>;
	};
	'analytics.getOpensByCountry': {
		domain_id?: string;
		/** *Not yet implemented* Limits: Max number of recipients: *50* */
		recipient_id?: Array<string>;
		/** Unix timestamp: `1443651141`, ISO 8601: `2015-10-01T00:00:00Z` or `2015-10-01T00:00:00+00:00`, or datetime: `2015-10-01 00:00:00` Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to` and no more than 183 days in the past. Rounded down to the start of the day. */
		date_from: number | string;
		/** Unix timestamp: `1443661141`, ISO 8601: `2015-10-01T23:59:59Z` or `2015-10-01T23:59:59+00:00`, or datetime: `2015-10-01 23:59:59` Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from` and cannot be in the future. Rounded up to the end of the day. */
		date_to: number | string;
		tags?: Array<string>;
	};
	'analytics.getOpensByReadingEnvironment': {
		domain_id?: string;
		/** *Not yet implemented* Limits: Max number of recipients: *50* */
		recipient_id?: Array<string>;
		/** Unix timestamp: `1443651141`, ISO 8601: `2015-10-01T00:00:00Z` or `2015-10-01T00:00:00+00:00`, or datetime: `2015-10-01 00:00:00` Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to` and no more than 183 days in the past. Rounded down to the start of the day. */
		date_from: number | string;
		/** Unix timestamp: `1443661141`, ISO 8601: `2015-10-01T23:59:59Z` or `2015-10-01T23:59:59+00:00`, or datetime: `2015-10-01 23:59:59` Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from` and cannot be in the future. Rounded up to the end of the day. */
		date_to: number | string;
		tags?: Array<string>;
	};
	'analytics.getOpensByUserAgent': {
		domain_id?: string;
		/** *Not yet implemented* Limits: Max number of recipients: *50* */
		recipient_id?: Array<string>;
		/** Unix timestamp: `1443651141`, ISO 8601: `2015-10-01T00:00:00Z` or `2015-10-01T00:00:00+00:00`, or datetime: `2015-10-01 00:00:00` Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to` and no more than 183 days in the past. Rounded down to the start of the day. */
		date_from: number | string;
		/** Unix timestamp: `1443661141`, ISO 8601: `2015-10-01T23:59:59Z` or `2015-10-01T23:59:59+00:00`, or datetime: `2015-10-01 23:59:59` Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from` and cannot be in the future. Rounded up to the end of the day. */
		date_to: number | string;
		tags?: Array<string>;
	};
	'apiQuota.get': Record<string, never>;
	'blocklistMonitors.create': {
		/** Domain name, IP address, or CIDR block (e.g. `192.0.2.0/24`). Domains must be verified sending domains on the account; trial domains cannot be monitored. IPv4 addresses and ranges that include MailerSend shared sending IPs cannot be monitored. IPv4 CIDR: `/24`–`/32`. IPv6 CIDR: `/120`–`/128`.… */
		address: string;
		/** Display name. Defaults to the address value. Limits: Max: `255` chars */
		name?: string;
		/** Whether to send notifications when a blocklist hit is detected. */
		notify?: boolean;
		/** Email address to notify. Limits: Valid email. Max: `255`. Required if `notify` is `true` and `notify_address` is absent. */
		notify_email?: string;
		/** Webhook URL to notify. Limits: Valid URL. Max: `500`. Required if `notify` is `true` and `notify_email` is absent. */
		notify_address?: string;
	};
	'blocklistMonitors.delete': {
		monitor_id: string;
	};
	'blocklistMonitors.get': {
		monitor_id: string;
	};
	'blocklistMonitors.list': {
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
		/** Search by name or address Limits: Max: `255` chars */
		query?: string;
		/** Default: `created_at` Limits: `name`, `address`, `created_at`, `updated_at`, `blocklisted` */
		sort_by?: string;
		/** Default: `desc` Limits: `asc`, `desc` */
		order?: string;
	};
	'blocklistMonitors.update': {
		monitor_id: string;
		/** New display name. Limits: Max: `255` chars */
		name?: string;
		/** Enable or disable notifications. */
		notify?: boolean;
		/** Email address to notify. Limits: Valid email. Max: `255`. Required if `notify` is `true` and `notify_address` is absent. */
		notify_email?: string;
		/** Webhook URL to notify. Limits: Valid URL. Max: `500`. Required if `notify` is `true` and `notify_email` is absent. */
		notify_address?: string;
	};
	'bulkEmails.getStatus': {
		bulk_email_id: string;
	};
	'bulkEmails.send': {
		/** The emails to send, each an email object as for POST /email. */
		emails: Array<{
			/** Not required if `template_id` is present and template has default sender set. */
			from?: {
				/** Not required if `template_id` is present and template has default sender set. Valid email address as per RFC 2822. Limits: Must be a verified domain or a subdomain from a verified domain . */
				email?: string;
				/** `from.email` will be used if not provided or, if `template_id` is present with default values, the default subject from that will be used. Limits: May not contain `<` or `>`. */
				name?: string;
			};
			/** Limits: Min `1`, max `50`. Max `1` until your account is approved. */
			to: Array<{
				/** Valid email address as per RFC 2822. */
				email: string;
				/** The name of the recipient. May not contain `<` or `>`. */
				name?: string;
			}>;
			/** Limits: Max 10. Max 1 until your account is approved. */
			cc?: Array<{
				/** Valid email address as per RFC 2822. */
				email: string;
				/** The name of the CC recipient. */
				name?: string;
			}>;
			/** Limits: Max 10. Max 1 until your account is approved. */
			bcc?: Array<{
				/** Valid email address as per RFC 2822. */
				email: string;
				/** The name of the BCC recipient. */
				name?: string;
			}>;
			reply_to?: {
				/** Valid email address as per RFC 2822. */
				email?: string;
				name?: string;
			};
			/** Not required if `template_id` is present and template has default subject set. Limits: Max 998 */
			subject?: string;
			/** Email represented in a text (`text/plain`) format. * Only required if there's no `html` or `template_id` present. Limits: Max size of 2 MB. */
			text?: string;
			/** Email represented in HTML (`text/html`) format. * Only required if there's no `text` or `template_id` present. Limits: Max size of 2 MB. */
			html?: string;
			/** Limits: Max size of 25MB for all attachments combined, 10MB when `from.email` is on a trial domain. *After decoding Base64* */
			attachments?: Array<{
				/** Base64 encoded content of the attachment. */
				content: string;
				/** Use `inline` to make it accessible for content. use `attachment` to normal attachments */
				disposition?: 'inline' | 'attachment';
				filename: string;
				/** Can be used in content as `<img src="cid:*"/>`. Must also set `attachments.*.disposition` as `inline`. Limits: Max: `256`. Must be a valid Content-ID as per RFC 5322, for example `logo@example.com` or `logo`. */
				id?: string;
			}>;
			/** * Only required if there's no `text` or `html` present. */
			template_id?: string;
			/** Language code (e.g. `de`, `fr`, `pt-BR`). When set, MailerSend uses the template's published translation in that language. If no published translation exists for the requested language, the email is sent with the base template content (no error is returned). Only applied when `template_id` is… */
			language?:
				| 'de'
				| 'en'
				| 'es'
				| 'fr'
				| 'it'
				| 'lt'
				| 'nl'
				| 'pl'
				| 'pt-BR';
			/** Limit is max 5 tags. If the template used already has tags, then the request will override them. */
			tags?: Array<string>;
			/** Allows using personalization in `{{var}}` syntax. Can be used in the `subject`, `html`, `text` fields. Read more about advanced personalization. */
			personalization?: Array<{
				/** Email address that personalization will be applied to. Valid email address as per RFC 2822. Limits: Must also be present in `to.*.email`. */
				email: string;
				/** Object with `key: value` pairs. Values will be added to your template using `{{key}}` syntax. Limits: Keys may not contain `.` */
				data: Record<string, MailerSendJsonValue>;
			}>;
			/** This parameter will override domain's advanced settings */
			precedence_bulk?: boolean;
			/** Unix timestamp (integer) or ISO 8601 date string. Please note that this timestamp is a minimal guarantee and that the email could be delayed due to server load. This feature is not available on the Sandbox plan. Limits: min: `now`, max: `now + 72hours` */
			send_at?: number | string;
			/** A Message-ID that this email is replying to. Please note that this feature is not available on the Sandbox plan. Limits: Max 998 characters. Valid characters: alphanumeric and `_ . @ = < > ( ~ ! # $ % ^ & * + ) - [ ]` */
			in_reply_to?: string;
			/** List of Message-ID's that the current email is referencing. Read more about creating email threads. Please note that this feature is not available on the Sandbox plan. */
			references?: Array<string>;
			/** Can only contain the keys: `track_clicks`, `track_opens` and `track_content` and a boolean value of `true` or `false`. */
			settings?: Record<string, boolean>;
			/** Please note that this feature is available to Professional and Enterprise accounts only */
			headers?: Array<{
				/** Limits: Must be alphanumeric which can contain `-` and `_` */
				name: string;
				value: string;
			}>;
			/** Please note that this feature is available to Professional and Enterprise accounts only Limits: Accepts a single value that complies with RFC 8058. Max 990 characters. */
			list_unsubscribe?: string;
		}>;
	};
	'dmarcMonitors.addFavoriteIp': {
		monitor_id: string;
		ip: string;
	};
	'dmarcMonitors.create': {
		/** Must be a verified domain. Only one monitor can be created per domain. */
		domain_id: string;
	};
	'dmarcMonitors.delete': {
		monitor_id: string;
	};
	'dmarcMonitors.getIpReport': {
		monitor_id: string;
		ip: string;
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
		/** Filter by report date (from). Format: Unix timestamp (`1704067200`), `Y-m-d H:i:s` (`2024-01-01 00:00:00`) or ISO 8601 (`2024-01-01T00:00:00Z`) */
		date_from?: string;
		/** Filter by report date (to). Same format as `date_from`. Requires `date_from`, must be after it and not in the future */
		date_to?: string;
		/** Limits: Max: `255` */
		search?: string;
		category?: string;
		/** Filter by reporting organization Limits: Max: `255` */
		report_source?: string;
	};
	'dmarcMonitors.getReport': {
		monitor_id: string;
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
		/** Filter by report date (from). Format: Unix timestamp (`1704067200`), `Y-m-d H:i:s` (`2024-01-01 00:00:00`) or ISO 8601 (`2024-01-01T00:00:00Z`) */
		date_from?: string;
		/** Filter by report date (to). Same format as `date_from`. Requires `date_from`, must be after it and not in the future */
		date_to?: string;
		/** Limits: Max: `255` */
		search?: string;
		category?: string;
		/** Filter by reporting organization Limits: Max: `255` */
		report_source?: string;
	};
	'dmarcMonitors.list': {
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
		/** Search/filter monitors Limits: Max: `255` */
		query?: string;
		/** Allowed values: `created_at`, `updated_at`, `dmarc_valid`, `spf_status` */
		sort_by?: string;
		/** Allowed values: `asc`, `desc` */
		order?: string;
	};
	'dmarcMonitors.listReportSources': {
		monitor_id: string;
		/** Filter start date. Format: Unix timestamp (`1704067200`), `Y-m-d H:i:s` (`2024-01-01 00:00:00`) or ISO 8601 (`2024-01-01T00:00:00Z`) */
		date_from: string;
		/** Filter end date. Same format as `date_from`. Must be after `date_from` and not in the future */
		date_to: string;
		/** Filter by acceptance status. Allowed values: `accepted`, `rejected`, `quarantined` */
		status?: string;
	};
	'dmarcMonitors.removeFavoriteIp': {
		monitor_id: string;
		ip: string;
	};
	'dmarcMonitors.update': {
		monitor_id: string;
		/** Must be a valid DMARC record format (e.g. `v=DMARC1; p=none; rua=mailto:...`). Limits: Max: `1000` */
		wanted_dmarc_record: string;
	};
	'domains.create': {
		/** Limits: Must be unique and lowercase. Domain must be available and resolvable. Must not start with `www.`. */
		name: string;
		/** Limits: Must be alphanumeric. */
		return_path_subdomain?: string;
		/** Limits: Must be alphanumeric. */
		custom_tracking_subdomain?: string;
		/** Limits: Must be alphanumeric. */
		inbound_routing_subdomain?: string;
	};
	'domains.delete': {
		domain_id: string;
	};
	'domains.get': {
		domain_id: string;
	};
	'domains.getDnsRecords': {
		domain_id: string;
	};
	'domains.getVerificationStatus': {
		domain_id: string;
	};
	'domains.list': {
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		verified?: boolean;
	};
	'domains.listRecipients': {
		domain_id: string;
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'domains.updateSettings': {
		domain_id: string;
		send_paused?: boolean;
		track_clicks?: boolean;
		track_opens?: boolean;
		track_unsubscribe?: boolean;
		track_unsubscribe_html?: string;
		track_unsubscribe_plain?: string;
		track_content?: boolean;
		custom_tracking_enabled?: boolean;
		custom_tracking_subdomain?: string;
		precedence_bulk?: boolean;
		ignore_duplicated_recipients?: boolean;
	};
	'emailVerification.createList': {
		/** Limits: Max: `191` */
		name?: string;
		/** ID of an existing verification list to append emails to. Limits: List can't be `verifying`, `paused` or `canceled`. */
		list_id?: string;
		/** Limits: Min: `1`, Max: `10000` */
		emails: Array<string>;
		/** If true, immediately starts verification after upload. Requires enough credits for every email in the list. */
		verify?: boolean;
	};
	'emailVerification.getAsyncStatus': {
		email_verification_id: string;
	};
	'emailVerification.getList': {
		email_verification_id: string;
		/** When true, response includes an `emails` object with paginated email results. */
		detailed?: boolean;
		/** Only relevant when `detailed=true`. Limits: Min: `1` */
		page?: number;
		/** Only relevant when `detailed=true`. Limits: Min: `1`, Max: `100` */
		limit?: number;
	};
	'emailVerification.getListResults': {
		email_verification_id: string;
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `500` */
		limit?: number;
		results?: Array<string>;
	};
	'emailVerification.listLists': {
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'emailVerification.verify': {
		/** Limits: Max: `320`, valid email address */
		email: string;
	};
	'emailVerification.verifyAsync': {
		/** Limits: Max: `320`, valid email address */
		email: string;
	};
	'emailVerification.verifyList': {
		email_verification_id: string;
	};
	'emails.get': {
		/** The `id` of an email, as returned by `GET` /v1/emails. */
		email_id: string;
	};
	'emails.list': {
		/** An unknown or unparseable ID returns `404`. Limits: Must be a domain that belongs to your account. */
		domain_id: string;
		/** Unix timestamp: `1443651141` or datetime: `2015-10-01 00:00:00` Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to`. */
		date_from: number | string;
		/** Unix timestamp: `1443661141` or datetime: `2015-10-01 23:59:59` Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from`. */
		date_to: number | string;
		/** To reach emails beyond page `100`, narrow `date_from` and `date_to` Limits: Min: `1`, Max: `100` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `1000` */
		limit?: number;
		/** Array only. Multiple values are combined with `OR`. */
		status?: Array<'queued' | 'sent' | 'rejected' | 'delivered'>;
		/** Array only. Multiple values are combined with `OR`. */
		interaction?: Array<
			'opened' | 'clicked' | 'unsubscribed' | 'complained' | 'no_interaction'
		>;
		/** Exact match, case-insensitive. Limits: Must be a valid email address. */
		recipient_email?: string;
		/** Exact match. Limits: Alphanumeric. */
		message_id?: string;
		/** Exact match. */
		template_id?: string;
		/** Partial, case-insensitive match. Limits: Min: `3` characters */
		subject?: string;
		/** Exact match against a value in the email's `tags` array. */
		tag?: string;
	};
	'emails.send': {
		/** Not required if `template_id` is present and template has default sender set. */
		from?: {
			/** Not required if `template_id` is present and template has default sender set. Valid email address as per RFC 2822. Limits: Must be a verified domain or a subdomain from a verified domain . */
			email?: string;
			/** `from.email` will be used if not provided or, if `template_id` is present with default values, the default subject from that will be used. Limits: May not contain `<` or `>`. */
			name?: string;
		};
		/** Limits: Min `1`, max `50`. Max `1` until your account is approved. */
		to: Array<{
			/** Valid email address as per RFC 2822. */
			email: string;
			/** The name of the recipient. May not contain `<` or `>`. */
			name?: string;
		}>;
		/** Limits: Max 10. Max 1 until your account is approved. */
		cc?: Array<{
			/** Valid email address as per RFC 2822. */
			email: string;
			/** The name of the CC recipient. */
			name?: string;
		}>;
		/** Limits: Max 10. Max 1 until your account is approved. */
		bcc?: Array<{
			/** Valid email address as per RFC 2822. */
			email: string;
			/** The name of the BCC recipient. */
			name?: string;
		}>;
		reply_to?: {
			/** Valid email address as per RFC 2822. */
			email?: string;
			name?: string;
		};
		/** Not required if `template_id` is present and template has default subject set. Limits: Max 998 */
		subject?: string;
		/** Email represented in a text (`text/plain`) format. * Only required if there's no `html` or `template_id` present. Limits: Max size of 2 MB. */
		text?: string;
		/** Email represented in HTML (`text/html`) format. * Only required if there's no `text` or `template_id` present. Limits: Max size of 2 MB. */
		html?: string;
		/** Limits: Max size of 25MB for all attachments combined, 10MB when `from.email` is on a trial domain. *After decoding Base64* */
		attachments?: Array<{
			/** Base64 encoded content of the attachment. */
			content: string;
			/** Use `inline` to make it accessible for content. use `attachment` to normal attachments */
			disposition?: 'inline' | 'attachment';
			filename: string;
			/** Can be used in content as `<img src="cid:*"/>`. Must also set `attachments.*.disposition` as `inline`. Limits: Max: `256`. Must be a valid Content-ID as per RFC 5322, for example `logo@example.com` or `logo`. */
			id?: string;
		}>;
		/** * Only required if there's no `text` or `html` present. */
		template_id?: string;
		/** Language code (e.g. `de`, `fr`, `pt-BR`). When set, MailerSend uses the template's published translation in that language. If no published translation exists for the requested language, the email is sent with the base template content (no error is returned). Only applied when `template_id` is… */
		language?: 'de' | 'en' | 'es' | 'fr' | 'it' | 'lt' | 'nl' | 'pl' | 'pt-BR';
		/** Limit is max 5 tags. If the template used already has tags, then the request will override them. */
		tags?: Array<string>;
		/** Allows using personalization in `{{var}}` syntax. Can be used in the `subject`, `html`, `text` fields. Read more about advanced personalization. */
		personalization?: Array<{
			/** Email address that personalization will be applied to. Valid email address as per RFC 2822. Limits: Must also be present in `to.*.email`. */
			email: string;
			/** Object with `key: value` pairs. Values will be added to your template using `{{key}}` syntax. Limits: Keys may not contain `.` */
			data: Record<string, MailerSendJsonValue>;
		}>;
		/** This parameter will override domain's advanced settings */
		precedence_bulk?: boolean;
		/** Unix timestamp (integer) or ISO 8601 date string. Please note that this timestamp is a minimal guarantee and that the email could be delayed due to server load. This feature is not available on the Sandbox plan. Limits: min: `now`, max: `now + 72hours` */
		send_at?: number | string;
		/** A Message-ID that this email is replying to. Please note that this feature is not available on the Sandbox plan. Limits: Max 998 characters. Valid characters: alphanumeric and `_ . @ = < > ( ~ ! # $ % ^ & * + ) - [ ]` */
		in_reply_to?: string;
		/** List of Message-ID's that the current email is referencing. Read more about creating email threads. Please note that this feature is not available on the Sandbox plan. */
		references?: Array<string>;
		/** Can only contain the keys: `track_clicks`, `track_opens` and `track_content` and a boolean value of `true` or `false`. */
		settings?: Record<string, boolean>;
		/** Please note that this feature is available to Professional and Enterprise accounts only */
		headers?: Array<{
			/** Limits: Must be alphanumeric which can contain `-` and `_` */
			name: string;
			value: string;
		}>;
		/** Please note that this feature is available to Professional and Enterprise accounts only Limits: Accepts a single value that complies with RFC 8058. Max 990 characters. */
		list_unsubscribe?: string;
	};
	'inboundRoutes.create': {
		domain_id: string;
		/** Limits: `Max` 191 characters. */
		name: string;
		domain_enabled: boolean;
		/** Limits: `Max` 191 characters and must end with the current domain name. */
		inbound_domain?: string;
		/** Limits: `Min` 0 and `Max` 100. Priority weight is ordered in a descending order, `0` has more importance than `100`. Must be unique per domain when `domain_enabled` is `true`. */
		inbound_priority?: number;
		catch_filter?: {
			type: 'catch_all' | 'catch_recipient';
			/** Limits: `Max` 5. */
			filters?: Array<{
				comparer:
					| 'equal'
					| 'not-equal'
					| 'contains'
					| 'not-contains'
					| 'starts-with'
					| 'ends-with'
					| 'not-starts-with'
					| 'not-ends-with';
				/** Limits: `Max` 191 characters. */
				value: string;
			}>;
		};
		catch_type?: 'all' | 'one';
		match_filter: {
			type: 'match_all' | 'match_sender' | 'match_domain' | 'match_header';
			/** Limits: `Max` 5. */
			filters?: Array<{
				comparer:
					| 'equal'
					| 'not-equal'
					| 'contains'
					| 'not-contains'
					| 'starts-with'
					| 'ends-with'
					| 'not-starts-with'
					| 'not-ends-with';
				/** Limits: `Max` 191 characters. */
				value: string;
				/** Limits: `Max` 191 characters. */
				key?: string;
			}>;
		};
		match_type?: 'all' | 'one';
		/** Limits: Default: `true`. When `false`, attachments are dropped before the message is forwarded. */
		include_attachments?: boolean;
		/** Limits: `Min` 1 and `max` 5. */
		forwards: Array<{
			/** Limits: Must be either `email` or `webhook`. */
			type: string;
			/** Limits: Must be distinct, `max` 191 characters. If its type is `webhook`, it must be a valid URL. If its type is `email`, it must be a valid email address. */
			value: string;
		}>;
	};
	'inboundRoutes.delete': {
		inbound_id: string;
	};
	'inboundRoutes.get': {
		inbound_id: string;
	};
	'inboundRoutes.list': {
		domain_id?: string;
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `10` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'inboundRoutes.update': {
		inbound_id: string;
		/** Limits: `Max` 191 characters. */
		name: string;
		domain_enabled: boolean;
		/** Limits: `Max` 191 characters. Must end with the current domain name. */
		inbound_domain?: string;
		/** Limits: `Min` 0 `Max` 100. Priority weight is ordered in a descending order, `0` has more importance than `100`. Must be unique per domain when `domain_enabled` is `true`. */
		inbound_priority?: number;
		catch_filter?: {
			type: 'catch_all' | 'catch_recipient';
			/** Limits: `Max` 5. */
			filters?: Array<{
				comparer:
					| 'equal'
					| 'not-equal'
					| 'contains'
					| 'not-contains'
					| 'starts-with'
					| 'ends-with'
					| 'not-starts-with'
					| 'not-ends-with';
				/** Limits: `Max` 191 characters. */
				value: string;
			}>;
		};
		catch_type?: 'all' | 'one';
		match_filter: {
			type: 'match_all' | 'match_sender' | 'match_domain' | 'match_header';
			/** Limits: `Max` 5. */
			filters?: Array<{
				comparer:
					| 'equal'
					| 'not-equal'
					| 'contains'
					| 'not-contains'
					| 'starts-with'
					| 'ends-with'
					| 'not-starts-with'
					| 'not-ends-with';
				/** Limits: `Max` 191 characters. */
				value: string;
				/** Limits: `Max` 191 characters. */
				key?: string;
			}>;
		};
		match_type?: 'all' | 'one';
		/** Limits: Default: `true`. When `false`, attachments are dropped before the message is forwarded. Omitting it keeps the route's current value. */
		include_attachments?: boolean;
		/** Limits: `Min` 1 and `max` 5. */
		forwards: Array<{
			/** Limits: Must be either `email` or `webhook`. */
			type: string;
			/** Limits: Must be distinct, `max` 191 characters. If its type is `webhook`, it must be a valid URL. If its type is `email`, it must be a valid email address. */
			value: string;
		}>;
	};
	'invites.delete': {
		invite_id: string;
	};
	'invites.get': {
		invite_id: string;
	};
	'invites.list': {
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'invites.resend': {
		invite_id: string;
	};
	'messages.get': {
		message_id: string;
	};
	'messages.list': {
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Filter by domain. */
		domain_id?: string;
	};
	'recipients.delete': {
		recipient_id: string;
	};
	'recipients.get': {
		recipient_id: string;
	};
	'recipients.list': {
		domain_id?: string;
		/** Limits: Min: `1`, Max: `1000` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'scheduledMessages.delete': {
		/** Limits: A scheduled message can be deleted up to 10 minutes before the sending time. */
		message_id: string;
	};
	'scheduledMessages.get': {
		/** Message ID from the Send an email's response headers or Get scheduled messages response. */
		message_id: string;
	};
	'scheduledMessages.list': Record<string, never>;
	'senderIdentities.create': {
		domain_id: string;
		/** Limits: `Max` 191 characters. */
		name?: string;
		/** Limits: `Max` 320 characters, unique per domain. Domains marked as unavailable or with a DMARC `p=reject` policy are rejected. */
		email: string;
		/** Required when `reply_to_name` is set. Limits: `Max` 320 characters. Domains marked as unavailable are rejected. */
		reply_to_email?: string;
		/** Limits: `Max` 191 characters. */
		reply_to_name?: string;
		add_note?: boolean;
		/** Limits: `Max` 250 characters. HTML is stripped. Can't contain links, domain names or email addresses. */
		personal_note?: string;
	};
	'senderIdentities.delete': {
		identity_id: string;
	};
	'senderIdentities.deleteByEmail': {
		email: string;
	};
	'senderIdentities.get': {
		identity_id: string;
	};
	'senderIdentities.getByEmail': {
		email: string;
	};
	'senderIdentities.list': {
		domain_id?: string;
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Filter by email address. */
		query?: string;
		/** Default: `created_at` Limits: `email`, `created_at`, `verified_at` */
		order_by?: string;
		/** Default: `asc` Limits: `asc`, `desc` */
		order?: string;
	};
	'senderIdentities.resendVerification': {
		identity_id: string;
	};
	'senderIdentities.update': {
		identity_id: string;
		/** Limits: `Max` 191 characters. */
		name?: string;
		/** Required when `reply_to_name` is set. Limits: `Max` 320 characters. Domains marked as unavailable are rejected. */
		reply_to_email?: string;
		/** Limits: `Max` 191 characters. */
		reply_to_name?: string;
		/** Whether to add `personal_note` to the verification email. */
		add_note?: boolean;
		/** Limits: `Max` 250 characters. HTML is stripped. Can't contain links, domain names or email addresses. */
		personal_note?: string;
	};
	'senderIdentities.updateByEmail': {
		email: string;
		/** Limits: `Max` 191 characters. */
		name?: string;
		/** Required when `reply_to_name` is set. Limits: `Max` 320 characters. Domains marked as unavailable are rejected. */
		reply_to_email?: string;
		/** Limits: `Max` 191 characters. */
		reply_to_name?: string;
		/** Whether to add `personal_note` to the verification email. */
		add_note?: boolean;
		/** Limits: `Max` 250 characters. HTML is stripped. Can't contain links, domain names or email addresses. */
		personal_note?: string;
	};
	'sms.send': {
		/** Number belonging to your account in E164 format */
		from: string;
		/** Must not contain duplicate numbers. Limits: `min:1`,`max:50` */
		to: Array<string>;
		/** The contents of the text message. Must be 2048 characters or less. The characters `(`, `)`, `[`, `]`, `<` and `>` are not allowed. <br />If the body of your message is more than 160 GSM-7 characters or 70 UCS-2 characters, MailerSend will split the message into a segmented SMS and add a special… */
		text: string;
		/** Allows using personalization in `{{ var }}` syntax. Can be used in the `text` fields. Read more about advanced personalization. */
		personalization?: Array<{
			/** Phone number that personalization will be applied to. Must be one of the numbers in `to`. */
			phone_number: string;
			/** Object with `key: value` pairs. Values will be added to your template using `{{ key }}` syntax. Keys cannot contain dots (`.`). */
			data: Record<string, MailerSendJsonValue>;
		}>;
	};
	'smsActivity.list': {
		sms_number_id?: string;
		/** Unix timestamp (`1443651141`), ISO 8601 (`2015-09-30T22:12:21Z`) or `Y-m-d H:i:s` (`2015-09-30 22:12:21`) Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to` */
		date_from?: number | string;
		/** Unix timestamp (`1443651141`), ISO 8601 (`2015-09-30T22:12:21Z`) or `Y-m-d H:i:s` (`2015-09-30 22:12:21`) Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from` */
		date_to?: number | string;
		/** Limits: Possible types: `processed`,`queued`,`sent`,`delivered`, `failed` */
		status?: Array<string>;
		/** To reach older activity beyond the last page, narrow `date_from` and `date_to` Limits: Min: `1`, Max: `1000` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'smsInboundRoutes.create': {
		sms_number_id: string;
		/** Limits: `Max` 191 characters. */
		name: string;
		/** MailerSend sends a test request to this URL. It must return a `2xx` response within 3 seconds. Limits: Must be a valid, publicly reachable URL. */
		forward_url: string;
		filter?: {
			comparer?:
				| 'equal'
				| 'not-equal'
				| 'contains'
				| 'not-contains'
				| 'starts-with'
				| 'ends-with'
				| 'not-starts-with'
				| 'not-ends-with';
			/** Limits: Min: `1`, `Max` 255 characters. */
			value?: string;
		};
		enabled?: boolean;
	};
	'smsInboundRoutes.delete': {
		sms_inbound_id: string;
	};
	'smsInboundRoutes.get': {
		sms_inbound_id: string;
	};
	'smsInboundRoutes.list': {
		sms_number_id?: string;
		enabled?: boolean;
		page?: number;
		/** Default: `15` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'smsInboundRoutes.update': {
		sms_inbound_id: string;
		sms_number_id?: string;
		/** Limits: `Max` 191 characters. */
		name?: string;
		/** MailerSend sends a test request to this URL. It must return a `2xx` response within 3 seconds. Limits: Must be a valid, publicly reachable URL. */
		forward_url?: string;
		filter?: {
			comparer?:
				| 'equal'
				| 'not-equal'
				| 'contains'
				| 'not-contains'
				| 'starts-with'
				| 'ends-with'
				| 'not-starts-with'
				| 'not-ends-with';
			/** Limits: Min: `1`, `Max` 255 characters. */
			value?: string;
		};
		enabled?: boolean;
	};
	'smsMessages.get': {
		sms_message_id: string;
	};
	'smsMessages.list': {
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'smsNumbers.delete': {
		sms_number_id: string;
	};
	'smsNumbers.get': {
		sms_number_id: string;
	};
	'smsNumbers.list': {
		paused?: boolean;
		page?: number;
		/** Default: `15` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'smsNumbers.update': {
		sms_number_id: string;
		paused?: boolean;
	};
	'smsRecipients.get': {
		sms_recipient_id: string;
	};
	'smsRecipients.list': {
		/** Limits: `active`, `opt_out` */
		status?: string;
		sms_number_id?: string;
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'smsRecipients.update': {
		sms_recipient_id: string;
		/** Limits: `active`, `opt_out` */
		status: string;
	};
	'smsWebhooks.create': {
		/** Limits: Max: `191`, unique */
		url: string;
		/** Limits: Max: `191` */
		name: string;
		events: Array<string>;
		enabled?: boolean;
		/** Existing hashed SMS number ID. */
		sms_number_id: string;
	};
	'smsWebhooks.delete': {
		sms_webhook_id: string;
	};
	'smsWebhooks.get': {
		sms_webhook_id: string;
	};
	'smsWebhooks.list': {
		sms_number_id: string;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'smsWebhooks.update': {
		sms_webhook_id: string;
		/** Limits: Max: `191` */
		url?: string;
		/** Limits: Max: `191` */
		name?: string;
		events?: Array<string>;
		enabled?: boolean;
	};
	'smtpUsers.create': {
		domain_id: string;
		/** Limits: `Max` 50 characters */
		name: string;
		enabled?: boolean;
	};
	'smtpUsers.delete': {
		domain_id: string;
		smtp_user_id: string;
	};
	'smtpUsers.get': {
		domain_id: string;
		smtp_user_id: string;
	};
	'smtpUsers.list': {
		domain_id: string;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'smtpUsers.update': {
		domain_id: string;
		smtp_user_id: string;
		/** Limits: `Max` 50 characters */
		name?: string;
		enabled?: boolean;
	};
	'suppressions.blocklist.add': {
		domain_id?: string;
		/** Limits: If `patterns` is not defined, this property is required. */
		recipients?: Array<string>;
		/** Limits: If `recipients` is not defined, this property is required. */
		patterns?: Array<string>;
	};
	'suppressions.blocklist.deleteAll': {
		domain_id?: string;
		/** Must be true: confirms deleting every entry in the blocklist. */
		all: true;
	};
	'suppressions.blocklist.deleteMany': {
		domain_id?: string;
		/** Ids of the blocklist entries to delete, from suppressions.blocklist.list. */
		ids: Array<string>;
	};
	'suppressions.blocklist.list': {
		domain_id?: string;
		/** Default: `10` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'suppressions.hardBounces.add': {
		domain_id: string;
		recipients: Array<string>;
	};
	'suppressions.hardBounces.deleteAll': {
		domain_id?: string;
		/** Must be true: confirms deleting every entry in the hard bounce list. */
		all: true;
	};
	'suppressions.hardBounces.deleteMany': {
		domain_id?: string;
		/** Ids of the hard bounces to delete, from suppressions.hardBounces.list. */
		ids: Array<string>;
	};
	'suppressions.hardBounces.list': {
		domain_id?: string;
		/** Default: `10` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'suppressions.onHoldList.deleteAll': {
		domain_id?: string;
		/** Must be true: confirms deleting every entry in the on-hold list. */
		all: true;
	};
	'suppressions.onHoldList.deleteMany': {
		domain_id?: string;
		/** Ids of the on-hold recipients to delete, from suppressions.onHoldList.list. */
		ids: Array<string>;
	};
	'suppressions.onHoldList.list': {
		domain_id?: string;
		/** Default: `10` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'suppressions.spamComplaints.add': {
		domain_id: string;
		recipients: Array<string>;
	};
	'suppressions.spamComplaints.deleteAll': {
		domain_id?: string;
		/** Must be true: confirms deleting every entry in the spam complaint list. */
		all: true;
	};
	'suppressions.spamComplaints.deleteMany': {
		domain_id?: string;
		/** Ids of the spam complaints to delete, from suppressions.spamComplaints.list. */
		ids: Array<string>;
	};
	'suppressions.spamComplaints.list': {
		domain_id?: string;
		/** Default: `10` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'suppressions.unsubscribes.add': {
		domain_id: string;
		recipients: Array<string>;
	};
	'suppressions.unsubscribes.deleteAll': {
		domain_id?: string;
		/** Must be true: confirms deleting every entry in the unsubscribe list. */
		all: true;
	};
	'suppressions.unsubscribes.deleteMany': {
		domain_id?: string;
		/** Ids of the unsubscribes to delete, from suppressions.unsubscribes.list. */
		ids: Array<string>;
	};
	'suppressions.unsubscribes.list': {
		domain_id?: string;
		/** Default: `10` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'templates.create': {
		/** The HTML body of the template. Limits: Max size of 2 MB. */
		html: string;
		/** Plain text version. Limits: Max size of 2 MB. */
		text: string;
		/** Defaults to `"Template"` if not provided. Limits: Max: `50` */
		name?: string;
		/** Existing hashed domain ID. Must belong to the account. */
		domain_id?: string;
		/** Array of hashed category IDs. Each must belong to the account. */
		categories?: Array<string>;
		/** Array of tag strings to attach to the template. Limits: Max: `5` items, each max `191` chars. Tags can't contain URLs, HTML tags or template syntax such as `{{` */
		tags?: Array<string>;
	};
	'templates.delete': {
		template_id: string;
	};
	'templates.get': {
		template_id: string;
	};
	'templates.list': {
		/** Existing hashed domain ID. */
		domain_id?: string;
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'templates.update': {
		template_id: string;
		/** The HTML body of the template. Limits: Max size of 2 MB. */
		html?: string;
		/** Plain text version. Auto-generated from HTML if `auto_generate` is `true`. Limits: Max size of 2 MB. */
		text?: string;
		/** Limits: Max: `50` */
		name?: string;
		/** Existing hashed domain ID. Must belong to the account. */
		domain_id?: string;
		/** Array of hashed category IDs. Pass an empty array to remove all categories. */
		categories?: Array<string>;
		/** Array of tag strings to attach to the template. Limits: Max: `5` items, each max `191` chars. Tags can't contain URLs, HTML tags or template syntax such as `{{` */
		tags?: Array<string>;
		/** If `true`, plain text is auto-generated from the HTML content. */
		auto_generate?: boolean;
	};
	'tokens.create': {
		/** Limits: Max: `50` */
		name: string;
		/** Limits: Must be a verified domain ID */
		domain_id?: string;
		scopes: Array<string>;
	};
	'tokens.delete': {
		token_id: string;
	};
	'tokens.get': {
		token_id: string;
	};
	'tokens.list': {
		/** Limits: Min: `1` */
		page?: number;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
	};
	'tokens.rename': {
		token_id: string;
		/** Limits: max length 50 chars */
		name: string;
	};
	'tokens.updateStatus': {
		token_id: string;
		/** Limits: Max: `50` */
		name?: string;
		/** Limits: `pause`, `unpause` */
		status?: string;
	};
	'users.create': {
		/** Limits: `Max` 320 characters, unique */
		email: string;
		/** View roles. When the account has as many users as its plan allows, only `Accountant` is accepted, and only while the free Accountant seat is unused. Limits: Must be the name of a role, case-sensitive */
		role: string;
		/** *Only required if role is a `Custom User`. Ignored for other roles. View permissions Limits: Must be list of permission names */
		permissions?: Array<string>;
		/** Requires `read-own-templates` in `permissions`. Ignored unless role is a `Custom User`. Limits: Must be list of template IDs */
		templates?: Array<string>;
		/** Limits: Must be list of domain IDs */
		domains?: Array<string>;
		requires_periodic_password_change?: boolean;
	};
	'users.delete': {
		user_id: string;
	};
	'users.get': {
		user_id: string;
	};
	'users.list': {
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'users.update': {
		user_id: string;
		/** View roles Limits: Must be the name of a role, case-sensitive */
		role: string;
		/** *Only required if role is a `Custom User`. Ignored for other roles. View permissions Limits: Must be list of permission names */
		permissions?: Array<string>;
		/** Requires `read-own-templates` in `permissions`. Reset unless role is a `Custom User`. Limits: Must be list of template IDs */
		templates?: Array<string>;
		/** Limits: Must be list of domain IDs */
		domains?: Array<string>;
		requires_periodic_password_change?: boolean;
	};
	'webhooks.create': {
		/** Limits: Max: `191`, unique. Can't point to a private or internal address. */
		url: string;
		/** Limits: Max: `50` */
		name: string;
		/** See Available events. */
		events: Array<string>;
		enabled?: boolean;
		editable?: boolean;
		/** Default: `2`. Sending `1` returns a `422` validation error on `version`. Limits: 2 */
		version?: number;
		/** Existing hashed domain ID. */
		domain_id: string;
	};
	'webhooks.delete': {
		webhook_id: string;
	};
	'webhooks.get': {
		webhook_id: string;
	};
	'webhooks.list': {
		domain_id: string;
		/** Default: `25` Limits: Min: `10`, Max: `100` */
		limit?: number;
		/** Limits: Min: `1` */
		page?: number;
	};
	'webhooks.update': {
		webhook_id: string;
		/** Limits: Must resolve in DNS. Can't contain `(`, `)`, `[`, `]`, `<`, `>`, `{` or `}`. Can't point to a private or internal address. */
		url?: string;
		/** Limits: Max: `50`. Can't contain URLs, domain names, `(`, `)`, `[`, `]`, `<`, `>`, `{` or `}`. */
		name?: string;
		/** See Available events. */
		events?: Array<string>;
		enabled?: boolean;
		/** A version 2 webhook can't be changed back to version 1: sending `1` returns a `422` validation error on `version`. Limits: 1, 2 */
		version?: number;
	};
	'whatsapp.getInboundMessage': {
		/** The `id` of an inbound message, as returned by `GET` /v1/whatsapp/inbound-messages or sent as `data.id` in the `whatsapp.inbound` webhook. */
		inbound_message_id: string;
	};
	'whatsapp.getItem': {
		/** The `id` of an item, as returned by `GET` /v1/whatsapp/items or `GET` /v1/whatsapp/messages/\{message_id\}, or sent as `data.whatsapp_item_id` in webhooks. */
		item_id: string;
	};
	'whatsapp.getMessage': {
		/** The `id` of a message, as returned by `POST` /v1/whatsapp/send in the response body and the `X-Message-Id` header, or by `GET` /v1/whatsapp/messages. */
		message_id: string;
	};
	'whatsapp.getRecipient': {
		/** The `id` of a recipient, as returned by `GET` /v1/whatsapp/recipients. */
		recipient_id: string;
	};
	'whatsapp.getTemplate': {
		/** The `id` of a template, as returned by `GET` /v1/whatsapp/templates. */
		template_id: string;
	};
	'whatsapp.listActivities': {
		/** The ID of the item the activities belong to. */
		whatsapp_item_id?: string;
		/** The ID of the message the activities belong to. */
		whatsapp_message_id?: string;
		/** The recipient's phone number in international format, WhatsApp username or BSUID. See Filtering. */
		recipient?: string;
		/** Array only. Multiple values are combined with `OR`. */
		type?: Array<'queued' | 'sent' | 'delivered' | 'read' | 'failed'>;
		/** Unix timestamp: `1791936000`, ISO 8601 datetime: `2026-10-14T00:00:00Z` or datetime: `2026-10-14 00:00:00`. Exclusive. Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to`. No fractional seconds: `2026-10-14T00:00:00.000Z` is rejected. */
		date_from?: number | string;
		/** Unix timestamp: `1792022400`, ISO 8601 datetime: `2026-10-15T00:00:00Z` or datetime: `2026-10-15 00:00:00`. Exclusive. Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from`. No fractional seconds: `2026-10-15T00:00:00.000Z` is rejected. */
		date_to?: number | string;
		/** To reach older activities beyond page `100`, narrow `date_from` and `date_to`. Limits: Min: `1`, Max: `100` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
	};
	'whatsapp.listInboundMessages': {
		/** The MailerSend sender ID of the phone number that received the messages. See Sender identifiers. Limits: Must be one of your WhatsApp senders. */
		whatsapp_account_id?: string;
		/** The customer's phone number in international format, or their BSUID. See Filtering. Limits: Max: `255` characters */
		from?: string;
		/** Array only. Multiple values are combined with `OR`. */
		type?: Array<
			| 'text'
			| 'image'
			| 'audio'
			| 'video'
			| 'document'
			| 'sticker'
			| 'location'
			| 'contacts'
			| 'interactive'
			| 'button'
			| 'order'
			| 'reaction'
			| 'system'
			| 'unknown'
			| 'unsupported'
		>;
		/** Unix timestamp: `1791936000`, ISO 8601 datetime: `2026-10-14T00:00:00Z` or datetime: `2026-10-14 00:00:00`. Exclusive. Applied to `received_at`. Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to`. No fractional seconds: `2026-10-14T00:00:00.000Z` is rejected. */
		date_from?: number | string;
		/** Unix timestamp: `1792022400`, ISO 8601 datetime: `2026-10-15T00:00:00Z` or datetime: `2026-10-15 00:00:00`. Exclusive. Applied to `received_at`. Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from`. No fractional seconds: `2026-10-15T00:00:00.000Z` is rejected. */
		date_to?: number | string;
		/** To reach older messages beyond page `100`, narrow `date_from` and `date_to`. Limits: Min: `1`, Max: `100` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
	};
	'whatsapp.listItems': {
		/** The recipient's phone number in international format, WhatsApp username or BSUID. See Filtering. */
		recipient?: string;
		/** The ID of the message the items belong to. */
		whatsapp_message_id?: string;
		/** Array only. Multiple values are combined with `OR`. */
		status?: Array<'queued' | 'sent' | 'delivered' | 'read' | 'failed'>;
		/** The MailerSend sender ID the messages were sent from. A deleted sender is accepted. See Sender identifiers. Limits: Must be one of your WhatsApp senders. */
		whatsapp_account_id?: string;
		/** The sender's phone number in international format. Limits: Max: `32` characters */
		from?: string;
		/** The ID of the template that was sent. */
		template_id?: string;
		/** Unix timestamp: `1791936000`, ISO 8601 datetime: `2026-10-14T00:00:00Z` or datetime: `2026-10-14 00:00:00`. Exclusive. Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to`. No fractional seconds: `2026-10-14T00:00:00.000Z` is rejected. */
		date_from?: number | string;
		/** Unix timestamp: `1792022400`, ISO 8601 datetime: `2026-10-15T00:00:00Z` or datetime: `2026-10-15 00:00:00`. Exclusive. Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from`. No fractional seconds: `2026-10-15T00:00:00.000Z` is rejected. */
		date_to?: number | string;
		/** To reach older items beyond page `100`, narrow `date_from` and `date_to`. Limits: Min: `1`, Max: `100` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
	};
	'whatsapp.listMessages': {
		/** The MailerSend sender ID the messages were sent from. A deleted sender is accepted. See Sender identifiers. Limits: Must be one of your WhatsApp senders. */
		whatsapp_account_id?: string;
		/** The sender's phone number in international format. See Filtering. Limits: Max: `32` characters */
		from?: string;
		/** The ID of the template that was sent. */
		template_id?: string;
		/** Unix timestamp: `1791936000`, ISO 8601 datetime: `2026-10-14T00:00:00Z` or datetime: `2026-10-14 00:00:00`. Exclusive. Limits: Timestamp is assumed to be `UTC`. Must be lower than `date_to`. No fractional seconds: `2026-10-14T00:00:00.000Z` is rejected. */
		date_from?: number | string;
		/** Unix timestamp: `1792022400`, ISO 8601 datetime: `2026-10-15T00:00:00Z` or datetime: `2026-10-15 00:00:00`. Exclusive. Limits: Timestamp is assumed to be `UTC`. Must be higher than `date_from`. No fractional seconds: `2026-10-15T00:00:00.000Z` is rejected. */
		date_to?: number | string;
		/** To reach older messages beyond page `100`, narrow `date_from` and `date_to`. Limits: Min: `1`, Max: `100` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
	};
	'whatsapp.listRecipients': {
		/** Limits: `active`, `invalid`, `suppressed`, `blocked` */
		status?: string;
		/** The recipient's phone number in international format. Spaces, dashes and the leading `+` are ignored, so `+48 600-000-001` and `48600000001` match the same recipient. Limits: Max: `32` characters */
		phone_number?: string;
		/** Limits: Min: `1`, Max: `100` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
	};
	'whatsapp.listTemplates': {
		/** The MailerSend sender ID the templates belong to. See Sender identifiers. Limits: Must be one of your WhatsApp senders. */
		whatsapp_account_id?: string;
		/** The template's review status. Only `approved` templates can be sent. */
		status?:
			| 'draft'
			| 'pending'
			| 'approved'
			| 'rejected'
			| 'archived'
			| 'deleted'
			| 'disabled'
			| 'flagged'
			| 'in_appeal'
			| 'limit_exceeded'
			| 'locked'
			| 'paused'
			| 'reinstated'
			| 'pending_deletion';
		category?: 'UTILITY' | 'AUTHENTICATION' | 'MARKETING';
		/** The template's language code, for example `en_US`. */
		language?: string;
		/** Limits: Min: `1`, Max: `100` */
		page?: number;
		/** Default: `25` Limits: Min: `1`, Max: `100` */
		limit?: number;
	};
	'whatsapp.send': {
		/** The sender to send from. Must be one of your connected WhatsApp senders. See Sender identifiers. */
		from: string;
		/** The recipients of the message. Each recipient must be unique within the request. Limits: `min:1`, `max:10` */
		to: Array<string>;
		/** The ID of an approved template that belongs to the sender in `from`. You can find it in WhatsApp → Templates or with `GET` /v1/whatsapp/templates. */
		template_id: string;
		/** The values for the template's variables, per recipient. See Personalization. Limits: `max:10` */
		personalization?: Array<{
			/** The recipient the values apply to. Must be one of the values in `to`. */
			to: string;
			/** Object containing the `header`, `body` and `buttons` sections. */
			data: {
				/** Values for the variables in the template header, in order. For a template with an image, video or document header, an object with the file to send. See Media headers. Limits: Max `60` characters per value */
				header?:
					| Array<string>
					| {
							/** The public URL of the image, video or document to show in the header. Limits: `https` URL, max `2048` characters */
							link?: string;
							/** The file name shown for a document header. Ignored for images and videos. Limits: Max `240` characters */
							filename?: string;
					  };
				/** Values for the variables in the template body, in order. An object keyed by variable name for templates with named variables. Limits: Max `1024` characters per value */
				body?: Array<string> | Record<string, MailerSendJsonValue>;
				/** Values for the variables in the template's URL buttons, in order. An object keyed by variable name for templates with named variables. Limits: Max `2000` characters per value */
				buttons?: Array<string> | Record<string, MailerSendJsonValue>;
			};
		}>;
	};
};

export type MailerSendOperationOutputs = {
	'account.get': {
		data?: {
			name?: string | null;
			status?: string | null;
			plan_type?: string | null;
			data_retention_days?: number | null;
			emails?: {
				sent?: number | null;
				received?: number | null;
				limit?: number | null;
			} | null;
			rate_limits?: {
				general?: number | null;
				email?: number | null;
				bulk_email?: number | null;
				activity?: number | null;
			} | null;
			resources?: {
				domains?: {
					used?: number | null;
					limit?: number | null;
				} | null;
				users?: {
					used?: number | null;
					limit?: number | null;
				} | null;
				free_accountant_seat?: {
					used?: number | null;
					limit?: number | null;
				} | null;
				templates?: {
					used?: number | null;
					limit?: number | null;
				} | null;
				smtp_users?: {
					used?: number | null;
					limit?: number | null;
				} | null;
				api_tokens?: {
					used?: number | null;
					limit?: number | null;
				} | null;
				webhooks?: {
					used?: number | null;
					limit?: number | null;
				} | null;
			} | null;
			addons?: {
				sms?: {
					sent?: number | null;
					received?: number | null;
					limit?: number | null;
				} | null;
				whatsapp?: {
					sent?: number | null;
					limit?: number | null;
				} | null;
				phone_numbers?: number | null;
				domain_spaces?: number | null;
				data_retention_days?: number | null;
				dedicated_ips?: number | null;
			} | null;
		} | null;
	};
	'activity.get': {
		data?: {
			id?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			type?: string | null;
			email?: {
				id?: string | null;
				from?: string | null;
				to?: string | null;
				subject?: string | null;
				text?: string | null;
				html?: string | null;
				template_id?: MailerSendJsonValue | null;
				domain_id?: string | null;
				message_id?: string | null;
				status?: string | null;
				tags?: MailerSendJsonValue | null;
				interaction?: Array<string> | null;
				suppression_reason?: MailerSendJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
				recipient?: {
					id?: string | null;
					email?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
					deleted_at?: string | null;
				} | null;
				headers?: Array<MailerSendJsonValue> | null;
			} | null;
		} | null;
	};
	'activity.list': {
		data?: Array<{
			id?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			type?: string | null;
			email?: {
				id?: string | null;
				from?: string | null;
				subject?: string | null;
				text?: string | null;
				html?: string | null;
				template_id?: string | null;
				status?: string | null;
				tags?: MailerSendJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
				headers?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
				recipient?: {
					id?: string | null;
					email?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
					deleted_at?: string | null;
				} | null;
			} | null;
			suppression_reason?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'analytics.getByDate': {
		data?: {
			date_from?: (number | string) | null;
			date_to?: (number | string) | null;
			group_by?: string | null;
			stats?: Array<{
				date?: (number | string) | null;
				queued?: number | null;
				sent?: number | null;
				delivered?: number | null;
				opened?: number | null;
				clicked?: number | null;
				soft_bounced?: number | null;
				hard_bounced?: number | null;
				unsubscribed?: number | null;
				spam_complaints?: number | null;
				opened_unique?: number | null;
				clicked_unique?: number | null;
				survey_opened?: number | null;
				survey_submitted?: number | null;
			}> | null;
		} | null;
	};
	'analytics.getOpensByCountry': {
		data?: {
			date_from?: number | null;
			date_to?: number | null;
			stats?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
		} | null;
	};
	'analytics.getOpensByReadingEnvironment': {
		data?: {
			date_from?: number | null;
			date_to?: number | null;
			stats?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
		} | null;
	};
	'analytics.getOpensByUserAgent': {
		data?: {
			date_from?: number | null;
			date_to?: number | null;
			stats?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
		} | null;
	};
	'apiQuota.get': {
		quota?: number | null;
		remaining?: number | null;
		reset?: string | null;
	};
	'blocklistMonitors.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
			type?: string | null;
			in_progress?: boolean | null;
			notify?: boolean | null;
			blocklisted?: MailerSendJsonValue | null;
			last_checks_count?: MailerSendJsonValue | null;
			last_check?: MailerSendJsonValue | null;
			next_check?: MailerSendJsonValue | null;
			has_children?: boolean | null;
			forwards?: Array<{
				id?: string | null;
				type?: string | null;
				value?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'blocklistMonitors.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'blocklistMonitors.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
			type?: string | null;
			in_progress?: boolean | null;
			notify?: boolean | null;
			blocklisted?: number | null;
			last_checks_count?: number | null;
			last_check?: string | null;
			next_check?: string | null;
			has_children?: boolean | null;
			forwards?: Array<{
				id?: string | null;
				type?: string | null;
				value?: string | null;
			}> | null;
			hits?: Array<{
				blocklist_host?: string | null;
				address?: string | null;
				listed_at?: string | null;
				delisted_at?: MailerSendJsonValue | null;
				last_checked_at?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'blocklistMonitors.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			address?: string | null;
			type?: string | null;
			in_progress?: boolean | null;
			notify?: boolean | null;
			blocklisted?: number | null;
			last_checks_count?: number | null;
			last_check?: string | null;
			next_check?: string | null;
			has_children?: boolean | null;
			forwards?: Array<{
				id?: string | null;
				type?: string | null;
				value?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'blocklistMonitors.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
			type?: string | null;
			in_progress?: boolean | null;
			notify?: boolean | null;
			blocklisted?: number | null;
			last_checks_count?: number | null;
			last_check?: string | null;
			next_check?: string | null;
			has_children?: boolean | null;
			forwards?: Array<{
				id?: string | null;
				type?: string | null;
				value?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'bulkEmails.getStatus': {
		data?: {
			id?: string | null;
			state?: string | null;
			total_recipients_count?: number | null;
			suppressed_recipients_count?: number | null;
			suppressed_recipients?: MailerSendJsonValue | null;
			validation_errors_count?: number | null;
			validation_errors?: MailerSendJsonValue | null;
			messages_id?: Array<string> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'bulkEmails.send': {
		message?: string | null;
		bulk_email_id?: string | null;
	};
	'dmarcMonitors.addFavoriteIp': Array<MailerSendJsonValue>;
	'dmarcMonitors.create': {
		data?: {
			id?: string | null;
			dmarc_record?: string | null;
			wanted_dmarc_record?: string | null;
			dmarc_valid?: boolean | null;
			dmarc_record_checked_at?: MailerSendJsonValue | null;
			spf_record?: MailerSendJsonValue | null;
			spf_status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'dmarcMonitors.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'dmarcMonitors.getIpReport': {
		data?: Array<{
			id?: string | null;
			ip_address?: string | null;
			ip_domain?: string | null;
			total_volume?: number | null;
			passed_dmarc?: string | null;
			passed_spf?: string | null;
			spf_domain?: MailerSendJsonValue | null;
			aligned_spf?: boolean | null;
			passed_dkim?: string | null;
			aligned_dkim?: boolean | null;
			dkim_domain?: MailerSendJsonValue | null;
			created_at?: string | null;
			applied_policy?: string | null;
			override_reason?: MailerSendJsonValue | null;
			override_comment?: MailerSendJsonValue | null;
			domain?: MailerSendJsonValue | null;
			country?: MailerSendJsonValue | null;
			country_code?: MailerSendJsonValue | null;
			city?: MailerSendJsonValue | null;
			report_source?: string | null;
			spf_auth?: Array<{
				type?: string | null;
				result?: string | null;
				domain?: string | null;
				selector?: MailerSendJsonValue | null;
			}> | null;
			dkim_auth?: Array<{
				type?: string | null;
				result?: string | null;
				domain?: string | null;
				selector?: string | null;
			}> | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'dmarcMonitors.getReport': {
		data?: Array<{
			ip_address?: string | null;
			total_volume?: number | null;
			passed_dmarc?: string | null;
			passed_spf?: string | null;
			passed_dkim?: string | null;
			domain?: string | null;
			country?: string | null;
			country_code?: string | null;
			city?: MailerSendJsonValue | null;
			is_favorite?: boolean | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'dmarcMonitors.list': {
		data?: Array<{
			id?: string | null;
			dmarc_record?: string | null;
			wanted_dmarc_record?: string | null;
			dmarc_valid?: boolean | null;
			dmarc_record_checked_at?: string | null;
			spf_record?: string | null;
			spf_status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'dmarcMonitors.listReportSources': {
		data?: Array<{
			report_source?: string | null;
			reports?: number | null;
		}> | null;
	};
	'dmarcMonitors.removeFavoriteIp': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'dmarcMonitors.update': {
		data?: {
			id?: string | null;
			dmarc_record?: string | null;
			wanted_dmarc_record?: string | null;
			dmarc_valid?: boolean | null;
			dmarc_record_checked_at?: string | null;
			spf_record?: MailerSendJsonValue | null;
			spf_status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'domains.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			dkim?: MailerSendJsonValue | null;
			spf?: MailerSendJsonValue | null;
			mx?: MailerSendJsonValue | null;
			tracking?: MailerSendJsonValue | null;
			is_verified?: boolean | null;
			is_dns_active?: boolean | null;
			is_trial_domain?: boolean | null;
			domain_settings?: {
				send_paused?: boolean | null;
				send_paused_by_downgrade?: boolean | null;
				track_clicks?: boolean | null;
				track_opens?: boolean | null;
				track_opens_pixel_on_top?: boolean | null;
				track_unsubscribe?: boolean | null;
				track_unsubscribe_html?: string | null;
				track_unsubscribe_html_enabled?: boolean | null;
				track_unsubscribe_plain?: string | null;
				track_unsubscribe_plain_enabled?: boolean | null;
				track_content?: boolean | null;
				custom_tracking_enabled?: boolean | null;
				custom_tracking_subdomain?: string | null;
				return_path_subdomain?: string | null;
				inbound_routing_enabled?: boolean | null;
				inbound_routing_subdomain?: string | null;
				precedence_bulk?: boolean | null;
				ignore_duplicated_recipients?: boolean | null;
			} | null;
			can?: {
				manage?: boolean | null;
			} | null;
			totals?: Array<MailerSendJsonValue> | null;
			is_being_verified?: boolean | null;
			is_custom_links_available?: boolean | null;
			needs_dkim_migration?: boolean | null;
			dkim_deprecation_date?: string | null;
		} | null;
	};
	'domains.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'domains.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			dkim?: boolean | null;
			spf?: boolean | null;
			tracking?: boolean | null;
			is_verified?: boolean | null;
			is_cname_verified?: boolean | null;
			is_dns_active?: boolean | null;
			is_cname_active?: boolean | null;
			is_tracking_allowed?: boolean | null;
			domain_stats?: {
				total?: number | null;
				queued?: number | null;
				sent?: number | null;
				rejected?: number | null;
				delivered?: number | null;
			} | null;
			has_not_queued_messages?: boolean | null;
			not_queued_messages_count?: number | null;
			domain_settings?: {
				send_paused?: boolean | null;
				track_clicks?: boolean | null;
				track_opens?: boolean | null;
				track_opens_pixel_on_top?: boolean | null;
				track_unsubscribe?: boolean | null;
				track_unsubscribe_html?: string | null;
				track_unsubscribe_html_enabled?: boolean | null;
				track_unsubscribe_plain?: string | null;
				track_unsubscribe_plain_enabled?: boolean | null;
				track_content?: boolean | null;
				custom_tracking_enabled?: boolean | null;
				custom_tracking_subdomain?: string | null;
				return_path_subdomain?: string | null;
				inbound_routing_enabled?: boolean | null;
				inbound_routing_subdomain?: string | null;
				precedence_bulk?: boolean | null;
				ignore_duplicated_recipients?: boolean | null;
			} | null;
			is_sending_paused?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			totals?: {
				sent?: number | null;
				delivered?: number | null;
				soft_bounced?: number | null;
				hard_bounced?: number | null;
			} | null;
		} | null;
	};
	'domains.getDnsRecords': {
		data?: {
			id?: string | null;
			spf?: {
				hostname?: string | null;
				type?: string | null;
				value?: string | null;
			} | null;
			dkim_ms1?: {
				hostname?: string | null;
				type?: string | null;
				value?: string | null;
			} | null;
			dkim_ms2?: {
				hostname?: string | null;
				type?: string | null;
				value?: string | null;
			} | null;
			dkim?: {
				hostname?: MailerSendJsonValue | null;
				type?: MailerSendJsonValue | null;
				value?: MailerSendJsonValue | null;
			} | null;
			return_path?: {
				hostname?: string | null;
				type?: string | null;
				value?: string | null;
			} | null;
			custom_tracking?: {
				hostname?: string | null;
				type?: string | null;
				value?: string | null;
			} | null;
			inbound_routing?: {
				hostname?: string | null;
				type?: string | null;
				value?: string | null;
				priority?: (number | string) | null;
			} | null;
		} | null;
	};
	'domains.getVerificationStatus': {
		message?: string | null;
		data?: {
			dkim?: boolean | null;
			spf?: boolean | null;
			mx?: boolean | null;
			tracking?: boolean | null;
			cname?: boolean | null;
			rp_cname?: boolean | null;
		} | null;
	};
	'domains.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			dkim?: boolean | null;
			spf?: boolean | null;
			tracking?: boolean | null;
			is_verified?: boolean | null;
			is_cname_verified?: boolean | null;
			is_dns_active?: boolean | null;
			is_cname_active?: boolean | null;
			is_tracking_allowed?: boolean | null;
			domain_stats?: {
				total?: number | null;
				queued?: number | null;
				sent?: number | null;
				rejected?: number | null;
				delivered?: number | null;
			} | null;
			has_not_queued_messages?: boolean | null;
			not_queued_messages_count?: number | null;
			domain_settings?: {
				send_paused?: boolean | null;
				track_clicks?: boolean | null;
				track_opens?: boolean | null;
				track_opens_pixel_on_top?: boolean | null;
				track_unsubscribe?: boolean | null;
				track_unsubscribe_html?: string | null;
				track_unsubscribe_html_enabled?: boolean | null;
				track_unsubscribe_plain?: string | null;
				track_unsubscribe_plain_enabled?: boolean | null;
				track_content?: boolean | null;
				custom_tracking_enabled?: boolean | null;
				custom_tracking_subdomain?: string | null;
				return_path_subdomain?: string | null;
				inbound_routing_enabled?: boolean | null;
				inbound_routing_subdomain?: string | null;
				precedence_bulk?: boolean | null;
				ignore_duplicated_recipients?: boolean | null;
			} | null;
			is_sending_paused?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			totals?: Array<MailerSendJsonValue> | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'domains.listRecipients': {
		data?: Array<{
			id?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'domains.updateSettings': {
		data?: {
			id?: string | null;
			name?: string | null;
			dkim?: boolean | null;
			spf?: boolean | null;
			tracking?: boolean | null;
			is_verified?: boolean | null;
			is_cname_verified?: boolean | null;
			is_dns_active?: boolean | null;
			is_cname_active?: boolean | null;
			is_tracking_allowed?: boolean | null;
			domain_stats?: {
				total?: number | null;
				queued?: number | null;
				sent?: number | null;
				rejected?: number | null;
				delivered?: number | null;
			} | null;
			has_not_queued_messages?: boolean | null;
			not_queued_messages_count?: number | null;
			domain_settings?: {
				send_paused?: boolean | null;
				track_clicks?: boolean | null;
				track_opens?: boolean | null;
				track_opens_pixel_on_top?: boolean | null;
				track_unsubscribe?: boolean | null;
				track_unsubscribe_html?: string | null;
				track_unsubscribe_html_enabled?: boolean | null;
				track_unsubscribe_plain?: string | null;
				track_unsubscribe_plain_enabled?: boolean | null;
				track_content?: boolean | null;
				custom_tracking_enabled?: boolean | null;
				custom_tracking_subdomain?: string | null;
				return_path_subdomain?: string | null;
				inbound_routing_enabled?: boolean | null;
				inbound_routing_subdomain?: string | null;
				precedence_bulk?: boolean | null;
				ignore_duplicated_recipients?: boolean | null;
			} | null;
			is_sending_paused?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			totals?: Array<MailerSendJsonValue> | null;
		} | null;
	};
	'emailVerification.createList': {
		data?: {
			id?: string | null;
			name?: string | null;
			total?: number | null;
			verification_started?: MailerSendJsonValue | null;
			verification_ended?: MailerSendJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			status?: {
				name?: string | null;
				count?: number | null;
			} | null;
			source?: string | null;
			statistics?: {
				valid?: number | null;
				catch_all?: number | null;
				mailbox_full?: number | null;
				role_based?: number | null;
				unknown?: number | null;
				syntax_error?: number | null;
				typo?: number | null;
				mailbox_not_found?: number | null;
				disposable?: number | null;
				mailbox_blocked?: number | null;
				failed?: number | null;
				not_verified?: number | null;
			} | null;
		} | null;
	};
	'emailVerification.getAsyncStatus': {
		data?: {
			id?: string | null;
			address?: string | null;
			status?: string | null;
			result?: string | null;
			error?: MailerSendJsonValue | null;
		} | null;
	};
	'emailVerification.getList': {
		data?: {
			id?: string | null;
			name?: string | null;
			total?: number | null;
			verification_started?: MailerSendJsonValue | null;
			verification_ended?: MailerSendJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			status?: {
				name?: string | null;
				count?: number | null;
			} | null;
			source?: string | null;
			statistics?: {
				valid?: number | null;
				catch_all?: number | null;
				mailbox_full?: number | null;
				role_based?: number | null;
				unknown?: number | null;
				syntax_error?: number | null;
				typo?: number | null;
				mailbox_not_found?: number | null;
				disposable?: number | null;
				mailbox_blocked?: number | null;
				failed?: number | null;
				not_verified?: number | null;
			} | null;
		} | null;
	};
	'emailVerification.getListResults': {
		data?: Array<{
			address?: string | null;
			result?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'emailVerification.listLists': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			total?: number | null;
			verification_started?: MailerSendJsonValue | null;
			verification_ended?: MailerSendJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			status?: {
				name?: string | null;
				count?: number | null;
			} | null;
			source?: string | null;
			statistics?: {
				valid?: number | null;
				catch_all?: number | null;
				mailbox_full?: number | null;
				role_based?: number | null;
				unknown?: number | null;
				syntax_error?: number | null;
				typo?: number | null;
				mailbox_not_found?: number | null;
				disposable?: number | null;
				mailbox_blocked?: number | null;
				failed?: number | null;
				not_verified?: number | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'emailVerification.verify': {
		status?: string | null;
	};
	'emailVerification.verifyAsync': {
		data?: {
			id?: string | null;
			address?: string | null;
			status?: string | null;
			result?: MailerSendJsonValue | null;
			error?: MailerSendJsonValue | null;
		} | null;
	};
	'emailVerification.verifyList': {
		data?: {
			id?: string | null;
			name?: string | null;
			total?: number | null;
			verification_started?: string | null;
			verification_ended?: MailerSendJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			status?: {
				name?: string | null;
				count?: number | null;
			} | null;
			source?: string | null;
			statistics?: {
				valid?: number | null;
				catch_all?: number | null;
				mailbox_full?: number | null;
				role_based?: number | null;
				unknown?: number | null;
				syntax_error?: number | null;
				typo?: number | null;
				mailbox_not_found?: number | null;
				disposable?: number | null;
				mailbox_blocked?: number | null;
				failed?: number | null;
				not_verified?: number | null;
			} | null;
		} | null;
	};
	'emails.get': {
		data?: {
			id?: string | null;
			from?: string | null;
			to?: string | null;
			subject?: string | null;
			text?: string | null;
			html?: string | null;
			template_id?: string | null;
			domain_id?: string | null;
			message_id?: string | null;
			status?: string | null;
			tags?: Array<string> | null;
			interaction?: Array<string> | null;
			suppression_reason?: MailerSendJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			headers?: MailerSendJsonValue | null;
			activity?: Array<{
				id?: string | null;
				type?: string | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'emails.list': {
		data?: Array<{
			id?: string | null;
			from?: string | null;
			to?: string | null;
			subject?: string | null;
			text?: MailerSendJsonValue | null;
			html?: MailerSendJsonValue | null;
			template_id?: string | null;
			domain_id?: string | null;
			message_id?: string | null;
			status?: string | null;
			tags?: Array<string> | null;
			interaction?: Array<string> | null;
			suppression_reason?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			headers?: Array<{
				name?: string | null;
				value?: string | null;
			}> | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'emails.send': {
		/** MailerSend queued the email. */
		success: true;
		/** The `x-message-id` header: pass it as `message_id` to emails.list to find the emails it produced. */
		message_id?: string;
		/** The `x-send-paused` header: the domain's sending is paused, so the email waits. */
		send_paused?: true;
		/** A warning that some recipients were suppressed. */
		message?: string;
		/** Each suppressed recipient and why. */
		warnings?: Array<Record<string, unknown>>;
	};
	'inboundRoutes.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
			domain?: string | null;
			dns_checked_at?: MailerSendJsonValue | null;
			enabled?: boolean | null;
			filters?: Array<{
				type?: string | null;
				key?: MailerSendJsonValue | null;
				comparer?: string | null;
				value?: string | null;
			}> | null;
			forwards?: Array<{
				type?: string | null;
				value?: string | null;
			}> | null;
			priority?: number | null;
			mxValues?: {
				priority?: (number | string) | null;
				target?: string | null;
			} | null;
			catch_type?: string | null;
			match_type?: string | null;
			include_attachments?: boolean | null;
		} | null;
		/** True when MailerSend's answer carried the signing secret it generated and Corsair stored it on this tenant, where the webhook check reads it; the secret itself is never returned. False when no secret came back or it could not be stored: copy it from the MailerSend dashboard into… */
		signing_secret_stored?: boolean | null;
	};
	'inboundRoutes.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'inboundRoutes.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
			domain?: string | null;
			dns_checked_at?: MailerSendJsonValue | null;
			enabled?: boolean | null;
			filters?: Array<{
				type?: string | null;
				key?: MailerSendJsonValue | null;
				comparer?: string | null;
				value?: string | null;
			}> | null;
			forwards?: Array<{
				type?: string | null;
				value?: string | null;
			}> | null;
			priority?: number | null;
			mxValues?: {
				priority?: (number | string) | null;
				target?: string | null;
			} | null;
			catch_type?: string | null;
			match_type?: string | null;
			include_attachments?: boolean | null;
		} | null;
	};
	'inboundRoutes.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			address?: string | null;
			domain?: string | null;
			dns_checked_at?: MailerSendJsonValue | null;
			enabled?: boolean | null;
			filters?: Array<{
				type?: string | null;
				key?: MailerSendJsonValue | null;
				comparer?: string | null;
				value?: string | null;
			}> | null;
			forwards?: Array<{
				type?: string | null;
				value?: string | null;
			}> | null;
			priority?: number | null;
			mxValues?: {
				priority?: (number | string) | null;
				target?: string | null;
			} | null;
			catch_type?: string | null;
			match_type?: string | null;
			include_attachments?: boolean | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'inboundRoutes.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
			domain?: string | null;
			dns_checked_at?: MailerSendJsonValue | null;
			enabled?: boolean | null;
			filters?: Array<{
				type?: string | null;
				key?: MailerSendJsonValue | null;
				comparer?: string | null;
				value?: string | null;
			}> | null;
			forwards?: Array<{
				type?: string | null;
				value?: string | null;
			}> | null;
			priority?: number | null;
			mxValues?: {
				priority?: (number | string) | null;
				target?: string | null;
			} | null;
			catch_type?: string | null;
			match_type?: string | null;
			include_attachments?: boolean | null;
		} | null;
		/** True when MailerSend's answer carried the signing secret it generated and Corsair stored it on this tenant, where the webhook check reads it; the secret itself is never returned. False when no secret came back or it could not be stored: copy it from the MailerSend dashboard into… */
		signing_secret_stored?: boolean | null;
	};
	'invites.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'invites.get': {
		id?: string | null;
		email?: string | null;
		data?: {
			domains?: Array<string> | null;
			templates?: Array<string> | null;
		} | null;
		role?: string | null;
		permissions?: Array<string> | null;
		requires_periodic_password_change?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'invites.list': {
		data?: Array<{
			id?: string | null;
			email?: string | null;
			data?: {
				domains?: Array<string> | null;
				templates?: Array<string> | null;
			} | null;
			role?: string | null;
			permissions?: Array<string> | null;
			requires_periodic_password_change?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'invites.resend': {
		id?: string | null;
		email?: string | null;
		data?: {
			domains?: Array<string> | null;
			templates?: Array<string> | null;
		} | null;
		role?: string | null;
		permissions?: Array<string> | null;
		requires_periodic_password_change?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'messages.get': {
		data?: {
			id?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			emails?: Array<{
				id?: string | null;
				from?: string | null;
				to?: string | null;
				subject?: string | null;
				text?: string | null;
				html?: string | null;
				template_id?: string | null;
				domain_id?: string | null;
				message_id?: string | null;
				status?: string | null;
				tags?: Array<string> | null;
				interaction?: Array<string> | null;
				suppression_reason?: MailerSendJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
				headers?: Array<MailerSendJsonValue> | null;
			}> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				is_sending_paused?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
		} | null;
	};
	'messages.list': {
		data?: Array<{
			id?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'recipients.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'recipients.get': {
		data?: {
			id?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
			emails?: Array<{
				id?: string | null;
				from?: string | null;
				to?: string | null;
				subject?: string | null;
				text?: string | null;
				html?: string | null;
				template_id?: string | null;
				domain_id?: string | null;
				message_id?: string | null;
				status?: string | null;
				tags?: Array<string> | null;
				interaction?: Array<string> | null;
				suppression_reason?: MailerSendJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
				headers?: Array<MailerSendJsonValue> | null;
			}> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'recipients.list': {
		data?: Array<{
			id?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'scheduledMessages.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'scheduledMessages.get': {
		data?: {
			message_id?: string | null;
			subject?: string | null;
			send_at?: string | null;
			status?: string | null;
			status_message?: MailerSendJsonValue | null;
			created_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			message?: {
				id?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'scheduledMessages.list': {
		data?: Array<{
			message_id?: string | null;
			subject?: string | null;
			send_at?: string | null;
			status?: string | null;
			status_message?: MailerSendJsonValue | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'senderIdentities.create': {
		data?: {
			id?: string | null;
			email?: string | null;
			name?: string | null;
			reply_to_email?: string | null;
			reply_to_name?: string | null;
			is_verified?: boolean | null;
			resends?: number | null;
			add_note?: boolean | null;
			personal_note?: MailerSendJsonValue | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'senderIdentities.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'senderIdentities.deleteByEmail': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'senderIdentities.get': {
		data?: {
			id?: string | null;
			email?: string | null;
			name?: string | null;
			reply_to_email?: MailerSendJsonValue | null;
			reply_to_name?: MailerSendJsonValue | null;
			is_verified?: boolean | null;
			resends?: number | null;
			add_note?: boolean | null;
			personal_note?: MailerSendJsonValue | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'senderIdentities.getByEmail': {
		data?: {
			id?: string | null;
			email?: string | null;
			name?: string | null;
			reply_to_email?: MailerSendJsonValue | null;
			reply_to_name?: MailerSendJsonValue | null;
			is_verified?: boolean | null;
			resends?: number | null;
			add_note?: boolean | null;
			personal_note?: MailerSendJsonValue | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'senderIdentities.list': {
		data?: Array<{
			id?: string | null;
			email?: string | null;
			name?: string | null;
			reply_to_email?: MailerSendJsonValue | null;
			reply_to_name?: MailerSendJsonValue | null;
			is_verified?: boolean | null;
			resends?: number | null;
			add_note?: boolean | null;
			personal_note?: MailerSendJsonValue | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'senderIdentities.resendVerification': {
		data?: {
			id?: string | null;
			email?: string | null;
			name?: string | null;
			reply_to_email?: MailerSendJsonValue | null;
			reply_to_name?: MailerSendJsonValue | null;
			is_verified?: boolean | null;
			resends?: number | null;
			add_note?: boolean | null;
			personal_note?: MailerSendJsonValue | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'senderIdentities.update': {
		data?: {
			id?: string | null;
			email?: string | null;
			name?: string | null;
			reply_to_email?: string | null;
			reply_to_name?: string | null;
			is_verified?: boolean | null;
			resends?: number | null;
			add_note?: boolean | null;
			personal_note?: MailerSendJsonValue | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'senderIdentities.updateByEmail': {
		data?: {
			id?: string | null;
			email?: string | null;
			name?: string | null;
			reply_to_email?: string | null;
			reply_to_name?: string | null;
			is_verified?: boolean | null;
			resends?: number | null;
			add_note?: boolean | null;
			personal_note?: MailerSendJsonValue | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'sms.send': {
		/** MailerSend queued the SMS. */
		success: true;
		/** The `X-SMS-Message-Id` header: pass it to smsMessages.get to follow the SMS. */
		sms_message_id?: string;
		/** The `X-SMS-Send-Paused` header: the number's sending is paused. */
		send_paused?: true;
	};
	'smsActivity.list': {
		data?: Array<{
			from?: string | null;
			to?: string | null;
			created_at?: string | null;
			status?: string | null;
			sms_message_id?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'smsInboundRoutes.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			filter?: {
				value?: string | null;
				comparer?: string | null;
			} | null;
			forward_url?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'smsInboundRoutes.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'smsInboundRoutes.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			filter?: {
				value?: string | null;
				comparer?: string | null;
			} | null;
			forward_url?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
			sms_number?: {
				id?: string | null;
				telephone_number?: string | null;
				paused?: boolean | null;
				created_at?: string | null;
			} | null;
		} | null;
	};
	'smsInboundRoutes.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			filter?: {
				value?: string | null;
				comparer?: string | null;
			} | null;
			forward_url?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'smsInboundRoutes.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			filter?: {
				value?: string | null;
				comparer?: string | null;
			} | null;
			forward_url?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'smsMessages.get': {
		data?: {
			id?: string | null;
			from?: string | null;
			to?: Array<string> | null;
			text?: string | null;
			paused?: boolean | null;
			created_at?: string | null;
			sms?: Array<{
				id?: string | null;
				from?: string | null;
				to?: string | null;
				text?: string | null;
				compiled_text?: string | null;
				status?: string | null;
				segment_count?: number | null;
				error_type?: MailerSendJsonValue | null;
				error_code?: MailerSendJsonValue | null;
				error_description?: MailerSendJsonValue | null;
				created_at?: string | null;
			}> | null;
			sms_activity?: Array<{
				from?: string | null;
				to?: string | null;
				created_at?: string | null;
				status?: string | null;
				sms_message_id?: string | null;
			}> | null;
		} | null;
	};
	'smsMessages.list': {
		data?: Array<{
			id?: string | null;
			from?: string | null;
			to?: Array<string> | null;
			text?: string | null;
			paused?: boolean | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'smsNumbers.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'smsNumbers.get': {
		data?: {
			id?: string | null;
			telephone_number?: string | null;
			paused?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'smsNumbers.list': {
		data?: Array<{
			id?: string | null;
			telephone_number?: string | null;
			paused?: boolean | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'smsNumbers.update': {
		data?: {
			id?: string | null;
			telephone_number?: string | null;
			paused?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'smsRecipients.get': {
		data?: {
			id?: string | null;
			number?: string | null;
			status?: string | null;
			opted_out_at?: MailerSendJsonValue | null;
			opt_out_source?: MailerSendJsonValue | null;
			created_at?: string | null;
			sms_number?: {
				telephone_number?: string | null;
			} | null;
			sms?: Array<{
				id?: string | null;
				from?: string | null;
				to?: string | null;
				text?: string | null;
				compiled_text?: string | null;
				status?: string | null;
				segment_count?: number | null;
				error_type?: MailerSendJsonValue | null;
				error_code?: MailerSendJsonValue | null;
				error_description?: MailerSendJsonValue | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'smsRecipients.list': {
		data?: Array<{
			id?: string | null;
			number?: string | null;
			status?: string | null;
			opted_out_at?: MailerSendJsonValue | null;
			opt_out_source?: MailerSendJsonValue | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'smsRecipients.update': {
		data?: {
			id?: string | null;
			number?: string | null;
			status?: string | null;
			opted_out_at?: string | null;
			opt_out_source?: string | null;
			created_at?: string | null;
		} | null;
	};
	'smsWebhooks.create': {
		data?: {
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			sms_number?: {
				id?: string | null;
				telephone_number?: string | null;
				paused?: boolean | null;
				created_at?: string | null;
			} | null;
		} | null;
		/** True when MailerSend's answer carried the signing secret it generated and Corsair stored it on this tenant, where the webhook check reads it; the secret itself is never returned. False when no secret came back or it could not be stored: copy it from the MailerSend dashboard into… */
		signing_secret_stored?: boolean | null;
	};
	'smsWebhooks.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'smsWebhooks.get': {
		data?: {
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			sms_number?: {
				id?: string | null;
				telephone_number?: string | null;
				paused?: boolean | null;
				created_at?: string | null;
			} | null;
		} | null;
	};
	'smsWebhooks.list': {
		data?: Array<{
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			sms_number?: {
				id?: string | null;
				telephone_number?: string | null;
				paused?: boolean | null;
				created_at?: string | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'smsWebhooks.update': {
		data?: {
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			sms_number?: {
				id?: string | null;
				telephone_number?: string | null;
				paused?: boolean | null;
				created_at?: string | null;
			} | null;
		} | null;
		/** True when MailerSend's answer carried the signing secret it generated and Corsair stored it on this tenant, where the webhook check reads it; the secret itself is never returned. False when no secret came back or it could not be stored: copy it from the MailerSend dashboard into… */
		signing_secret_stored?: boolean | null;
	};
	'smtpUsers.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			username?: string | null;
			enabled?: boolean | null;
			accessed_at?: MailerSendJsonValue | null;
			server?: string | null;
			port?: string | null;
			domain?: string | null;
			created_at?: string | null;
			password?: string | null;
		} | null;
	};
	'smtpUsers.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'smtpUsers.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			username?: string | null;
			enabled?: boolean | null;
			accessed_at?: MailerSendJsonValue | null;
			server?: string | null;
			port?: string | null;
			domain?: string | null;
			created_at?: string | null;
		} | null;
	};
	'smtpUsers.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			username?: string | null;
			enabled?: boolean | null;
			accessed_at?: MailerSendJsonValue | null;
			server?: string | null;
			port?: string | null;
			domain?: string | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'smtpUsers.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			username?: string | null;
			enabled?: boolean | null;
			accessed_at?: MailerSendJsonValue | null;
			server?: string | null;
			port?: string | null;
			domain?: string | null;
			created_at?: string | null;
		} | null;
	};
	'suppressions.blocklist.add': {
		data?: Array<{
			id?: string | null;
			type?: string | null;
			pattern?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'suppressions.blocklist.deleteAll': Array<MailerSendJsonValue>;
	'suppressions.blocklist.deleteMany': Array<MailerSendJsonValue>;
	'suppressions.blocklist.list': {
		data?: Array<{
			id?: string | null;
			type?: string | null;
			pattern?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'suppressions.hardBounces.add': {
		data?: Array<{
			id?: string | null;
			reason?: MailerSendJsonValue | null;
			created_at?: string | null;
			recipient?: {
				id?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: string | null;
				domain?: {
					id?: string | null;
					name?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'suppressions.hardBounces.deleteAll': Array<MailerSendJsonValue>;
	'suppressions.hardBounces.deleteMany': Array<MailerSendJsonValue>;
	'suppressions.hardBounces.list': {
		data?: Array<{
			id?: string | null;
			reason?: string | null;
			created_at?: string | null;
			recipient?: {
				id?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: string | null;
				domain?: {
					id?: string | null;
					name?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				} | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'suppressions.onHoldList.deleteAll': Array<MailerSendJsonValue>;
	'suppressions.onHoldList.deleteMany': Array<MailerSendJsonValue>;
	'suppressions.onHoldList.list': {
		data?: Array<{
			id?: string | null;
			created_at?: string | null;
			on_hold_until?: string | null;
			email?: string | null;
			recipient?: {
				id?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: string | null;
				domain?: {
					id?: string | null;
					name?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				} | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'suppressions.spamComplaints.add': {
		data?: Array<{
			id?: string | null;
			created_at?: string | null;
			recipient?: {
				id?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: string | null;
				domain?: {
					id?: string | null;
					name?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'suppressions.spamComplaints.deleteAll': Array<MailerSendJsonValue>;
	'suppressions.spamComplaints.deleteMany': Array<MailerSendJsonValue>;
	'suppressions.spamComplaints.list': {
		data?: Array<{
			id?: string | null;
			created_at?: string | null;
			recipient?: {
				id?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: string | null;
				domain?: {
					id?: string | null;
					name?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				} | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'suppressions.unsubscribes.add': {
		data?: Array<{
			id?: string | null;
			reason?: MailerSendJsonValue | null;
			readable_reason?: MailerSendJsonValue | null;
			recipient?: {
				id?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: string | null;
				domain?: {
					id?: string | null;
					name?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				} | null;
			} | null;
			created_at?: string | null;
		}> | null;
	};
	'suppressions.unsubscribes.deleteAll': Array<MailerSendJsonValue>;
	'suppressions.unsubscribes.deleteMany': Array<MailerSendJsonValue>;
	'suppressions.unsubscribes.list': {
		data?: Array<{
			id?: string | null;
			reason?: string | null;
			readable_reason?: string | null;
			recipient?: {
				id?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: string | null;
				domain?: {
					id?: string | null;
					name?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				} | null;
			} | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'templates.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: MailerSendJsonValue | null;
			type?: string | null;
			image_path?: string | null;
			variables?: {
				/** An object of named values; `[]` when it has none. */
				variables?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
				/** An object of named values; `[]` when it has none. */
				personalization?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			category?: {
				id?: string | null;
				name?: string | null;
			} | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				is_sending_paused?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
		} | null;
	};
	'templates.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'templates.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: MailerSendJsonValue | null;
			type?: string | null;
			image_path?: string | null;
			variables?: {
				/** An object of named values; `[]` when it has none. */
				variables?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
				/** An object of named values; `[]` when it has none. */
				personalization?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			category?: {
				id?: string | null;
				name?: string | null;
			} | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				is_sending_paused?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
			translations?: Array<{
				language?: string | null;
				language_name?: string | null;
				status?: string | null;
				total_email_sent?: number | null;
				last_email_sent_at?: string | null;
				translated_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			html?: string | null;
			text?: string | null;
			template_stats?: {
				total?: number | null;
				queued?: number | null;
				sent?: number | null;
				rejected?: number | null;
				delivered?: number | null;
				delivery_rate?: (number | string) | null;
				opened?: number | null;
				open_rate?: (number | string) | null;
				clicked?: number | null;
				click_rate?: (number | string) | null;
				unsubscribed?: number | null;
				unsubscribe_rate?: (number | string) | null;
				complained?: number | null;
				complain_rate?: (number | string) | null;
				last_email_sent_at?: string | null;
			} | null;
		} | null;
	};
	'templates.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: MailerSendJsonValue | null;
			type?: string | null;
			image_path?: string | null;
			variables?: {
				/** An object of named values; `[]` when it has none. */
				variables?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
				/** An object of named values; `[]` when it has none. */
				personalization?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			category?: {
				id?: string | null;
				name?: string | null;
			} | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			translations?: Array<{
				language?: string | null;
				language_name?: string | null;
				status?: string | null;
				total_email_sent?: number | null;
				last_email_sent_at?: string | null;
				translated_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'templates.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			description?: MailerSendJsonValue | null;
			type?: string | null;
			image_path?: string | null;
			variables?: {
				/** An object of named values; `[]` when it has none. */
				variables?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
				/** An object of named values; `[]` when it has none. */
				personalization?:
					| (Record<string, MailerSendJsonValue> | Array<MailerSendJsonValue>)
					| null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			category?: {
				id?: string | null;
				name?: string | null;
			} | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				is_sending_paused?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
		} | null;
	};
	'tokens.create': {
		data?: {
			id?: string | null;
			accessToken?: string | null;
			name?: string | null;
			created_at?: string | null;
			scopes?: Array<string> | null;
			has_full?: boolean | null;
			has_only_sending?: boolean | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: MailerSendJsonValue | null;
				spf?: MailerSendJsonValue | null;
				mx?: MailerSendJsonValue | null;
				tracking?: MailerSendJsonValue | null;
				is_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_trial_domain?: boolean | null;
				domain_settings?: {
					send_paused?: boolean | null;
					send_paused_by_downgrade?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				can?: {
					manage?: boolean | null;
				} | null;
				totals?: Array<MailerSendJsonValue> | null;
				is_being_verified?: boolean | null;
				is_custom_links_available?: boolean | null;
				needs_dkim_migration?: boolean | null;
				dkim_deprecation_date?: string | null;
			} | null;
			preview?: string | null;
			expires_at?: MailerSendJsonValue | null;
		} | null;
	};
	'tokens.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'tokens.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			status?: string | null;
			created_at?: string | null;
			scopes?: Array<string> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'tokens.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			created_at?: string | null;
			scopes?: Array<string> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'tokens.rename': {
		data?: {
			id?: string | null;
			name?: string | null;
			status?: string | null;
			created_at?: string | null;
			scopes?: Array<string> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'tokens.updateStatus': {
		data?: {
			id?: string | null;
			name?: string | null;
			status?: string | null;
			created_at?: string | null;
			scopes?: Array<string> | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'users.create': {
		id?: string | null;
		email?: string | null;
		data?: {
			domains?: Array<MailerSendJsonValue> | null;
			templates?: Array<MailerSendJsonValue> | null;
		} | null;
		permissions?: Array<string> | null;
		role?: string | null;
		requires_periodic_password_change?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'users.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		data?: {
			id?: string | null;
			avatar?: MailerSendJsonValue | null;
			email?: string | null;
			last_name?: string | null;
			name?: string | null;
			'2fa'?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			role?: string | null;
			permissions?: Array<string> | null;
			domains?: Array<{
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			templates?: Array<{
				id?: string | null;
				name?: string | null;
				description?: MailerSendJsonValue | null;
				type?: string | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'users.list': {
		data?: Array<{
			id?: string | null;
			avatar?: MailerSendJsonValue | null;
			email?: string | null;
			last_name?: string | null;
			name?: string | null;
			'2fa'?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			role?: string | null;
			permissions?: Array<string> | null;
			domains?: Array<{
				id?: string | null;
				name?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			templates?: Array<{
				id?: string | null;
				name?: string | null;
				description?: MailerSendJsonValue | null;
				type?: string | null;
				created_at?: string | null;
			}> | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'users.update': {
		id?: string | null;
		avatar?: MailerSendJsonValue | null;
		email?: string | null;
		last_name?: string | null;
		name?: string | null;
		'2fa'?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		role?: string | null;
		permissions?: Array<MailerSendJsonValue> | null;
		domains?: Array<{
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		templates?: Array<{
			id?: string | null;
			name?: string | null;
			description?: MailerSendJsonValue | null;
			type?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'webhooks.create': {
		data?: {
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			version?: number | null;
			enabled?: boolean | null;
			editable?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
		} | null;
		/** True when MailerSend's answer carried the signing secret it generated and Corsair stored it on this tenant, where the webhook check reads it; the secret itself is never returned. False when no secret came back or it could not be stored: copy it from the MailerSend dashboard into… */
		signing_secret_stored?: boolean | null;
	};
	'webhooks.delete': {
		/** MailerSend accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		data?: {
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			version?: number | null;
			enabled?: boolean | null;
			editable?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
		} | null;
	};
	'webhooks.list': {
		data?: Array<{
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			version?: number | null;
			enabled?: boolean | null;
			editable?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				page?: number | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'webhooks.update': {
		data?: {
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			name?: string | null;
			version?: number | null;
			enabled?: boolean | null;
			editable?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			domain?: {
				id?: string | null;
				name?: string | null;
				dkim?: boolean | null;
				spf?: boolean | null;
				tracking?: boolean | null;
				is_verified?: boolean | null;
				is_cname_verified?: boolean | null;
				is_dns_active?: boolean | null;
				is_cname_active?: boolean | null;
				is_tracking_allowed?: boolean | null;
				has_not_queued_messages?: boolean | null;
				not_queued_messages_count?: number | null;
				domain_settings?: {
					send_paused?: boolean | null;
					track_clicks?: boolean | null;
					track_opens?: boolean | null;
					track_opens_pixel_on_top?: boolean | null;
					track_unsubscribe?: boolean | null;
					track_unsubscribe_html?: string | null;
					track_unsubscribe_html_enabled?: boolean | null;
					track_unsubscribe_plain?: string | null;
					track_unsubscribe_plain_enabled?: boolean | null;
					track_content?: boolean | null;
					custom_tracking_enabled?: boolean | null;
					custom_tracking_subdomain?: string | null;
					return_path_subdomain?: string | null;
					inbound_routing_enabled?: boolean | null;
					inbound_routing_subdomain?: string | null;
					precedence_bulk?: boolean | null;
					ignore_duplicated_recipients?: boolean | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				totals?: Array<MailerSendJsonValue> | null;
			} | null;
		} | null;
		/** True when MailerSend's answer carried the signing secret it generated and Corsair stored it on this tenant, where the webhook check reads it; the secret itself is never returned. False when no secret came back or it could not be stored: copy it from the MailerSend dashboard into… */
		signing_secret_stored?: boolean | null;
	};
	'whatsapp.getInboundMessage': {
		data?: {
			id?: string | null;
			whatsapp_account_id?: string | null;
			from?: (number | string) | null;
			to?: (number | string) | null;
			type?: string | null;
			received_at?: string | null;
			meta?: {
				reply_type?: string | null;
				id?: string | null;
				title?: string | null;
				description?: string | null;
			} | null;
			context?: {
				message_id?: string | null;
			} | null;
		} | null;
	};
	'whatsapp.getItem': {
		data?: {
			id?: string | null;
			whatsapp_message_id?: string | null;
			whatsapp_account_id?: string | null;
			from?: (number | string) | null;
			to?: (number | string) | null;
			status?: string | null;
			template_id?: string | null;
			template_name?: string | null;
			error_code?: MailerSendJsonValue | null;
			error_message?: MailerSendJsonValue | null;
			created_at?: string | null;
			recipient?: {
				id?: string | null;
				phone_number?: (number | string) | null;
				username?: MailerSendJsonValue | null;
				status?: string | null;
				created_at?: string | null;
			} | null;
			activity?: Array<{
				type?: string | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'whatsapp.getMessage': {
		data?: {
			id?: string | null;
			from?: (number | string) | null;
			to?: Array<number | string> | null;
			whatsapp_account_id?: string | null;
			template_id?: string | null;
			created_at?: string | null;
			items?: Array<{
				id?: string | null;
				whatsapp_message_id?: string | null;
				whatsapp_account_id?: string | null;
				from?: (number | string) | null;
				to?: (number | string) | null;
				status?: string | null;
				template_id?: string | null;
				template_name?: string | null;
				error_code?: number | null;
				error_message?: string | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'whatsapp.getRecipient': {
		data?: {
			id?: string | null;
			phone_number?: (number | string) | null;
			username?: MailerSendJsonValue | null;
			status?: string | null;
			created_at?: string | null;
			items?: Array<{
				id?: string | null;
				whatsapp_message_id?: string | null;
				whatsapp_account_id?: string | null;
				from?: (number | string) | null;
				to?: (number | string) | null;
				status?: string | null;
				template_id?: string | null;
				template_name?: string | null;
				error_code?: MailerSendJsonValue | null;
				error_message?: MailerSendJsonValue | null;
				created_at?: string | null;
			}> | null;
		} | null;
	};
	'whatsapp.getTemplate': {
		data?: {
			id?: string | null;
			whatsapp_account_id?: string | null;
			name?: string | null;
			readable_name?: string | null;
			category?: string | null;
			language?: string | null;
			status?: string | null;
			components?: {
				header?: {
					format?: string | null;
					text?: string | null;
				} | null;
				body?: {
					text?: string | null;
				} | null;
				buttons?: Array<{
					type?: string | null;
					text?: string | null;
					url?: string | null;
				}> | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'whatsapp.listActivities': {
		data?: Array<{
			id?: string | null;
			whatsapp_item_id?: string | null;
			whatsapp_message_id?: string | null;
			whatsapp_account_id?: string | null;
			from?: (number | string) | null;
			to?: (number | string) | null;
			type?: string | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'whatsapp.listInboundMessages': {
		data?: Array<{
			id?: string | null;
			whatsapp_account_id?: string | null;
			from?: MailerSendJsonValue | null;
			to?: (number | string) | null;
			type?: string | null;
			received_at?: string | null;
			meta?: {
				body?: string | null;
				url?: string | null;
				status?: string | null;
				mime_type?: string | null;
				size?: number | null;
				caption?: string | null;
			} | null;
			context?: {
				message_id?: string | null;
			} | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'whatsapp.listItems': {
		data?: Array<{
			id?: string | null;
			whatsapp_message_id?: string | null;
			whatsapp_account_id?: string | null;
			from?: (number | string) | null;
			to?: (number | string) | null;
			status?: string | null;
			template_id?: string | null;
			template_name?: string | null;
			error_code?: number | null;
			error_message?: string | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'whatsapp.listMessages': {
		data?: Array<{
			id?: string | null;
			from?: (number | string) | null;
			to?: Array<MailerSendJsonValue> | null;
			whatsapp_account_id?: string | null;
			template_id?: string | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'whatsapp.listRecipients': {
		data?: Array<{
			id?: string | null;
			phone_number?: (number | string) | null;
			username?: MailerSendJsonValue | null;
			status?: string | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'whatsapp.listTemplates': {
		data?: Array<{
			id?: string | null;
			whatsapp_account_id?: string | null;
			name?: string | null;
			readable_name?: string | null;
			category?: string | null;
			language?: string | null;
			status?: string | null;
			components?: {
				header?: {
					format?: string | null;
					text?: string | null;
				} | null;
				body?: {
					text?: string | null;
				} | null;
				buttons?: Array<{
					type?: string | null;
					text?: string | null;
					url?: string | null;
				}> | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: MailerSendJsonValue | null;
			prev?: MailerSendJsonValue | null;
			next?: MailerSendJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			current_page_url?: string | null;
			from?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
		} | null;
	};
	'whatsapp.send': {
		data?: {
			id?: string | null;
			created_at?: string | null;
		} | null;
	};
};
