// Generated from the Zoho Campaigns API reference (https://www.zoho.com/campaigns/help/developers/,
// fetched 2026-12-08); zohocampaigns-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type ZohoCampaignsJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoCampaignsJsonValue[]
	| { [key: string]: ZohoCampaignsJsonValue | undefined };

export const ZOHOCAMPAIGNS_OPERATION_IDS = [
	'campaigns.clone',
	'campaigns.create',
	'campaigns.delete',
	'campaigns.get',
	'campaigns.list',
	'campaigns.listSent',
	'campaigns.send',
	'contacts.markDoNotMail',
	'contacts.subscribe',
	'contacts.unsubscribe',
	'coupons.get',
	'coupons.markUsed',
	'fields.create',
	'fields.list',
	'lists.addContacts',
	'lists.countSubscribers',
	'lists.createWithContacts',
	'lists.delete',
	'lists.getDetails',
	'lists.list',
	'lists.listSubscribers',
	'lists.update',
	'mergeTags.create',
	'reports.get',
	'reports.getLast',
	'reports.listRecipients',
	'segments.get',
	'segments.listContacts',
] as const;

export type ZohoCampaignsOperationId =
	(typeof ZOHOCAMPAIGNS_OPERATION_IDS)[number];

export type ZohoCampaignsOperationInputs = {
	'campaigns.clone': {
		campaigninfo: {
			campaignname: string;
			subject?: string;
			from_name?: string;
			from_add?: string;
			reply_to?: string;
			oldcampaignkey: string;
			encode_type?: string;
		};
	};
	'campaigns.create': {
		campaignname: string;
		from_email: string;
		from_name?: string;
		subject: string;
		content_url?: string;
		topicId?: string;
		list_details?: Record<string, Array<string | number>>;
		segments?: Array<string | number>;
	};
	'campaigns.delete': {
		campaignkey: string;
	};
	'campaigns.get': {
		campaignkey: string;
		campaigntype?: 'normal' | 'abtesting';
	};
	'campaigns.list': {
		sort?: 'asc' | 'desc';
		status?:
			| 'all'
			| 'all campaigns'
			| 'drafts'
			| 'scheduled'
			| 'inprogress'
			| 'sent'
			| 'stopped'
			| 'canceled'
			| 'tobereviewed'
			| 'reviewed'
			| 'paused'
			| 'intesting';
		fromindex?: number;
		range?: number;
	};
	'campaigns.listSent': {
		limit: number;
		version?: string;
	};
	'campaigns.send': {
		campaignkey: string;
		scheduledate?: string;
		schedulehour?: number;
		scheduleminute?: number;
		am_pm?: 'am' | 'pm';
		istimewarp?: boolean;
		sendingTZ?: string;
	};
	'contacts.markDoNotMail': {
		contactinfo: string;
	};
	'contacts.subscribe': {
		listkey: string;
		contactinfo: {
			'Contact Email': string;
			[key: string]: string;
		};
		source?: string;
		topic_id?: string;
	};
	'contacts.unsubscribe': {
		listkey: string;
		contactinfo: {
			'Contact Email': string;
			[key: string]: string;
		};
		topic_id?: string;
	};
	'coupons.get': {
		couponCode: string;
	};
	'coupons.markUsed': {
		couponCode: string;
		changeStatus: 'used';
	};
	'fields.create': {
		fieldname: string;
		fieldtype:
			| 'Text'
			| 'Integer'
			| 'Phone'
			| 'Date'
			| 'Picklist'
			| 'Email'
			| 'Checkbox'
			| 'LongInteger'
			| 'URL'
			| 'textarea'
			| 'RadioOption'
			| 'Multiselect'
			| 'DateTime'
			| 'Decimal'
			| 'Percent';
		fieldlength?: number;
	};
	'fields.list': Record<string, never>;
	'lists.addContacts': {
		listkey: string;
		/** Up to ten comma-separated email addresses. */
		emailids: string;
	};
	'lists.countSubscribers': {
		listkey: string;
		status?: 'active' | 'unsub' | 'bounce' | 'spam';
	};
	'lists.createWithContacts': {
		listname: string;
		signupform: 'public' | 'private';
		mode: 'newlist';
		listdescription?: string;
		/** Up to ten comma-separated email addresses. */
		emailids: string;
	};
	'lists.delete': {
		listkey: string;
		deletecontacts?: 'on' | 'off';
	};
	'lists.getDetails': {
		listkey: string;
		filtertype?: 'sentcampaigns' | 'scheduledcampaigns' | 'recentcampaigns';
		fromindex?: number;
		range?: number;
	};
	'lists.list': {
		sort?: 'asc' | 'desc';
		fromindex?: number;
		range?: number;
	};
	'lists.listSubscribers': {
		listkey: string;
		sort?: 'asc' | 'desc';
		status?: 'active' | 'recent' | 'most recent' | 'unsub' | 'bounce';
		fromindex?: number;
		range?: number;
	};
	'lists.update': {
		listkey: string;
		newlistname: string;
		signupform: 'public' | 'private';
	};
	'mergeTags.create': {
		fieldname: string;
		tagtype: 'Custom';
		fieldtype:
			| 'Text'
			| 'Integer'
			| 'Phone'
			| 'Date'
			| 'Picklist'
			| 'Email'
			| 'Checkbox'
			| 'LongInteger'
			| 'URL'
			| 'textarea'
			| 'RadioOption'
			| 'Multiselect'
			| 'DateTime'
			| 'Decimal'
			| 'Percent';
		mailvalue?: string;
		socialvalue?: string;
	};
	'reports.get': {
		campaignkey: string;
	};
	'reports.getLast': Record<string, never>;
	'reports.listRecipients': {
		campaignkey: string;
		action:
			| 'sentcontacts'
			| 'openedcontacts'
			| 'optoutcontacts'
			| 'spamcontacts'
			| 'unopenedcontacts'
			| 'clickedcontacts'
			| 'senthardbounce'
			| 'sentsoftbounce'
			| 'unsentcontacts';
	};
	'segments.get': {
		listkey: string;
		cvid: number;
	};
	'segments.listContacts': {
		cvid: number;
	};
};

export type ZohoCampaignsOperationOutputs = {
	'campaigns.clone': {
		status?: string | null;
		code?: string | null;
		url?: string | null;
		'campaign-details'?: string | null;
		version?: string | null;
	};
	'campaigns.create': {
		message?: string | null;
		campaignKey?: string | null;
		code?: string | null;
		uri?: string | null;
	};
	'campaigns.delete': {
		message?: string | null;
		status?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'campaigns.get': {
		associated_mailing_lists?: Array<{
			listkey?: string | null;
			liststatus?: string | null;
			contactscount?: string | null;
			listname?: string | null;
		}> | null;
		segments_info?: Record<string, ZohoCampaignsJsonValue> | null;
		total_contacts_count?: number | null;
		'campaign-by-loaction'?: string | null;
		status?: string | null;
		'campaign-reports'?: Array<{
			forward_percent?: string | null;
			hardbounce_count?: string | null;
			unsent_count?: string | null;
			bounce_percent?: string | null;
			unique_clicked_percent?: string | null;
			unopened?: string | null;
			unsubscribe_percent?: string | null;
			spams_count?: string | null;
			spam_percent?: string | null;
			delivered_percent?: string | null;
			delivered_count?: string | null;
			complaints_count?: string | null;
			unopened_percent?: string | null;
			autoreply_count?: string | null;
			softbounce_count?: string | null;
			opens_count?: string | null;
			unique_clicks_count?: string | null;
			unsub_count?: string | null;
			complaints_percent?: string | null;
			bounces_count?: string | null;
			unsent_percent?: string | null;
			open_percent?: string | null;
			clicksperopenrate?: string | null;
			forwards_count?: string | null;
			emails_sent_count?: string | null;
		}> | null;
		campaign_status?: string | null;
		code?: string | null;
		url?: string | null;
		'campaign-details'?: Array<{
			email_type?: string | null;
			reply_to?: string | null;
			campaign_name?: string | null;
			sent_time?: string | null;
			email_subject?: string | null;
			email_options?: string | null;
			email_from?: string | null;
		}> | null;
		'campaign-reach'?: Array<{
			total?: string | null;
			twitter?: string | null;
			other?: string | null;
			linkedin?: string | null;
			facebook?: string | null;
			emails?: string | null;
		}> | null;
		version?: string | null;
	};
	'campaigns.list': {
		requestdetails?: string | null;
		status?: string | null;
		recent_campaigns?: Array<{
			campaign_key?: string | null;
			campaign_name?: string | null;
			created_date_string?: string | null;
			campaign_status?: string | null;
			created_time?: string | null;
			campaign_preview?: string | null;
		}> | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'campaigns.listSent': {
		recent_sent_campaigns?: string | null;
		status?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'campaigns.send': {
		response?: {
			uri?: string | null;
			code?: string | null;
			version?: string | null;
			message?: string | null;
			campaign_status?: string | null;
		} | null;
		message?: string | null;
		campaign_status?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'contacts.markDoNotMail': {
		code?: string | null;
		message?: string | null;
		version?: string | null;
		uri?: string | null;
		status?: string | null;
	};
	'contacts.subscribe': {
		message?: string | null;
		status?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'contacts.unsubscribe': {
		message?: string | null;
		status?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'coupons.get': {
		response?: {
			message?: string | null;
			code?: string | null;
			CouponDetails?: {
				usedon?: string | null;
				campaignname?: string | null;
				status?: string | null;
				expireon?: string | null;
				senton?: string | null;
				couponprefix?: string | null;
				coupon?: string | null;
				couponid?: string | null;
				recipient?: string | null;
			} | null;
			uri?: string | null;
			version?: string | null;
		} | null;
	};
	'coupons.markUsed': {
		response?: {
			message?: string | null;
			code?: string | null;
			uri?: string | null;
			version?: string | null;
		} | null;
	};
	'fields.create': {
		response?: {
			message?: string | null;
			fieldtype?: string | null;
			mandatory_check?: string | null;
			scope?: string | null;
			code?: string | null;
			type?: string | null;
			uri?: string | null;
			fieldname?: string | null;
			fieldlength?: string | null;
		} | null;
	};
	'fields.list': {
		response?: {
			message?: string | null;
			code?: string | null;
			fieldname?: Array<{
				DISPLAY_NAME?: string | null;
				FIELD_NAME?: string | null;
				no?: string | null;
				FIELD_ID?: string | null;
			}> | null;
		} | null;
	};
	'lists.addContacts': {
		status?: string | null;
		listkey?: string | null;
		code?: string | null;
		url?: string | null;
		listname?: string | null;
		version?: string | null;
	};
	'lists.countSubscribers': {
		status?: string | null;
		code?: string | null;
		uri?: string | null;
		no_of_contacts?: number | null;
		version?: string | null;
	};
	'lists.createWithContacts': {
		status?: string | null;
		listkey?: string | null;
		code?: string | null;
		url?: string | null;
		listname?: string | null;
		version?: string | null;
	};
	'lists.delete': {
		message?: string | null;
		status?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'lists.getDetails': {
		contact_stats?: string | null;
		localsubscribers?: string | null;
		email_client?: string | null;
		status?: string | null;
		tablet_devices?: string | null;
		campaign_details?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
		requestdetails?: string | null;
		web_client?: string | null;
		brower_type?: string | null;
		mobile_devices?: string | null;
		operating_system?: string | null;
	};
	'lists.list': {
		requestdetails?: {
			sort?: string | null;
			range?: number | null;
			fromindex?: number | null;
		} | null;
		status?: string | null;
		list_of_details?: Array<{
			created_date?: string | null;
			segments?: string | null;
			lockstatus?: string | null;
			listunino?: string | null;
			date?: string | null;
			noofcontacts?: string | null;
			listname?: string | null;
			zuid?: string | null;
			noofunsubcnt?: string | null;
			is_public?: string | null;
			noofbouncecnt?: string | null;
			owner?: string | null;
			listkey?: string | null;
		}> | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'lists.listSubscribers': {
		requestdetails?: {
			sort?: string | null;
			range?: number | null;
			status?: string | null;
			fromindex?: number | null;
		} | null;
		status?: string | null;
		list_of_details?: Array<{
			phone?: string | null;
			zuid?: string | null;
			contact_email?: string | null;
			lastname?: string | null;
			firstname?: string | null;
			companyname?: string | null;
		}> | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'lists.update': {
		message?: string | null;
		status?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'mergeTags.create': {
		response?: {
			fieldtype?: string | null;
			mandatory_check?: string | null;
			scope?: string | null;
			'ta gtype'?: string | null;
			code?: string | null;
			mailval?: string | null;
			type?: string | null;
			uri?: string | null;
			fieldname?: string | null;
			message?: string | null;
			authtoken?: string | null;
			mergename?: string | null;
			socialval?: string | null;
		} | null;
	};
	'reports.get': {
		message?: string | null;
		'campaign-by-loaction'?: string | null;
		status?: string | null;
		'campaign-reports'?: Array<{
			forward_percent?: string | null;
			hardbounce_count?: string | null;
			unsent_count?: string | null;
			bounce_percent?: string | null;
			unique_clicked_percent?: string | null;
			unopened?: string | null;
			unsubscribe_percent?: string | null;
			spams_count?: string | null;
			spam_percent?: string | null;
			delivered_percent?: string | null;
			delivered_count?: string | null;
			complaints_count?: string | null;
			unopened_percent?: string | null;
			autoreply_count?: string | null;
			softbounce_count?: string | null;
			opens_count?: string | null;
			campaign_name?: string | null;
			unique_clicks_count?: string | null;
			unsub_count?: string | null;
			complaints_percent?: string | null;
			unsent_percent?: string | null;
			bounces_count?: string | null;
			open_percent?: string | null;
			clicksperopenrate?: string | null;
			forwards_count?: string | null;
			emails_sent_count?: string | null;
		}> | null;
		code?: string | null;
		uri?: string | null;
		'campaign-details'?: Array<{
			email_type?: string | null;
			campaign_key?: string | null;
			reply_to?: string | null;
			campaign_name?: string | null;
			sent_time?: string | null;
			email_subject?: string | null;
			email_options?: string | null;
			created_time?: string | null;
			email_from?: string | null;
		}> | null;
		'campaign-reach'?: Array<{
			total?: string | null;
			twitter?: string | null;
			other?: string | null;
			linkedin?: string | null;
			facebook?: string | null;
			emails?: string | null;
		}> | null;
		version?: string | null;
	};
	'reports.getLast': {
		message?: string | null;
		'campaign-by-loaction'?: string | null;
		status?: string | null;
		'campaign-reports'?: Array<{
			forward_percent?: string | null;
			hardbounce_count?: string | null;
			unsent_count?: string | null;
			bounce_percent?: string | null;
			unique_clicked_percent?: string | null;
			unopened?: string | null;
			unsubscribe_percent?: string | null;
			spams_count?: string | null;
			spam_percent?: string | null;
			delivered_percent?: string | null;
			delivered_count?: string | null;
			complaints_count?: string | null;
			unopened_percent?: string | null;
			autoreply_count?: string | null;
			softbounce_count?: string | null;
			opens_count?: string | null;
			campaign_name?: string | null;
			unique_clicks_count?: string | null;
			unsub_count?: string | null;
			complaints_percent?: string | null;
			unsent_percent?: string | null;
			bounces_count?: string | null;
			open_percent?: string | null;
			clicksperopenrate?: string | null;
			forwards_count?: string | null;
			emails_sent_count?: string | null;
		}> | null;
		code?: string | null;
		uri?: string | null;
		'campaign-details'?: Array<{
			email_type?: string | null;
			campaign_key?: string | null;
			reply_to?: string | null;
			campaign_name?: string | null;
			sent_time?: string | null;
			email_subject?: string | null;
			email_options?: string | null;
			created_time?: string | null;
			email_from?: string | null;
		}> | null;
		'campaign-reach'?: Array<{
			total?: string | null;
			twitter?: string | null;
			other?: string | null;
			linkedin?: string | null;
			facebook?: string | null;
			emails?: string | null;
		}> | null;
		version?: string | null;
	};
	'reports.listRecipients': {
		requestdetails?: {
			range?: number | null;
			action?: string | null;
			fromindex?: number | null;
		} | null;
		status?: string | null;
		list_of_details?: Array<{
			phone?: string | null;
			timezone?: string | null;
			contactstatus?: string | null;
			contactemailaddress?: string | null;
			sent_time?: string | null;
			lastname?: string | null;
			sentdate?: string | null;
			firstname?: string | null;
			contactid?: string | null;
			companyname?: string | null;
		}> | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'segments.get': {
		status?: string | null;
		segments_details?: string | null;
		code?: string | null;
		uri?: string | null;
		version?: string | null;
	};
	'segments.listContacts': Record<string, ZohoCampaignsJsonValue>;
};
