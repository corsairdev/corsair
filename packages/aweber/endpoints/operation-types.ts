// Generated from AWeber's OpenAPI spec (https://api.aweber.com/swagger.yaml (AWeber API 1.0, changelog version 1.4.1 of 2026-10-13),
// fetched 2026-12-10); aweber-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AWeberJsonValue =
	| null
	| boolean
	| number
	| string
	| AWeberJsonValue[]
	| { [key: string]: AWeberJsonValue | undefined };

export const AWEBER_OPERATION_IDS = [
	'accounts.get',
	'accounts.list',
	'broadcasts.cancel',
	'broadcasts.count',
	'broadcasts.create',
	'broadcasts.delete',
	'broadcasts.get',
	'broadcasts.getStat',
	'broadcasts.list',
	'broadcasts.listClicks',
	'broadcasts.listOpens',
	'broadcasts.listStats',
	'broadcasts.schedule',
	'broadcasts.update',
	'campaigns.count',
	'campaigns.find',
	'campaigns.get',
	'campaigns.list',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'integrations.get',
	'integrations.list',
	'landingPages.get',
	'landingPages.list',
	'lists.count',
	'lists.find',
	'lists.get',
	'lists.list',
	'lists.listTags',
	'purchases.create',
	'segments.get',
	'segments.list',
	'subscribers.count',
	'subscribers.countInAccount',
	'subscribers.create',
	'subscribers.delete',
	'subscribers.deleteByEmail',
	'subscribers.find',
	'subscribers.findInAccount',
	'subscribers.get',
	'subscribers.list',
	'subscribers.listActivity',
	'subscribers.move',
	'subscribers.update',
	'subscribers.updateByEmail',
	'webFormSplitTests.get',
	'webFormSplitTests.getComponent',
	'webFormSplitTests.list',
	'webFormSplitTests.listComponents',
	'webFormSplitTests.listForAccount',
	'webForms.get',
	'webForms.list',
	'webForms.listForAccount',
] as const;

export type AWeberOperationId = (typeof AWEBER_OPERATION_IDS)[number];

export type AWeberAccount = {
	/** Analytics source for event tracking Javascript. */
	analytics_src?: AWeberJsonValue | null;
	/** The ETag HTTP header */
	http_etag?: string | null;
	/** The unique ID for the account */
	id?: number | null;
	/** The link to the 3rd party service Integrations */
	integrations_collection_link?: string | null;
	/** The link to the Lists for the account */
	lists_collection_link?: string | null;
	/** The link to the account type */
	resource_type_link?: string | null;
	/** The link to the account resource */
	self_link?: string | null;
	/** The UUID (universally unique identifier) for the account */
	uuid?: string | null;
	/** Company Name associated with the account */
	company?: string | null;
};

export type AWeberAccounts = {
	/** A list of account entries */
	entries?: Array<AWeberAccount> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberActivity = {
	/** The timestamp of when the event occurred */
	event_time?: string | null;
	/** Identifier for this subscriber activity. This is set to the type if no reasonable identifier exists. */
	id?: (number | string) | null;
	/** The link to the event type */
	resource_type_link?: string | null;
	/** The link to the event resource (may be null) */
	self_link?: string | null;
	/** The link to the Subscriber resource */
	subscriber_link?: string | null;
	/** The type of activity */
	type?: string | null;
};

export type AWeberBroadcast = {
	/** The link to the broadcast archive page, only set if the broadcast was sent. */
	archive_url?: string | null;
	/** The content of the message in html format. */
	body_html?: string | null;
	/** The content of the message in plain text, displayed when HTML is not supported. */
	body_text?: string | null;
	/** [Please read our KB article before using this field.] The content of the message in AMP format. */
	body_amp?: string | null;
	/** The broadcast ID. */
	broadcast_id?: number | null;
	/** Enables links in the email message to be tracked. */
	click_tracking_enabled?: boolean | null;
	/** The link to this broadcasts clicks collection. */
	clicks_collection_link?: string | null;
	/** When the message was created. */
	created_at?: string | null;
	/** List of Lists URLs that are excluded in the delivery of this broadcast. This is the `self_link` of the list here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>` */
	exclude_lists?: Array<string> | null;
	/** URL to the Facebook broadcast integration to use for this broadcast. When the broadcast is sent, the subject of the broadcast will be posted to this Facebook integration - e.g., `https://api.aweber.com/1.0/accounts/<account_id>/integrations/<integration_id>` */
	facebook_integration?: string | null;
	/** If true, the plain text field will be shown when HTML is not supported. If false, it will auto-generate plain text based on the HTML given. */
	has_customized_body_text?: boolean | null;
	/** List of Lists URLs that are included in the delivery of this broadcast. This is the `self_link` of the list here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>` */
	include_lists?: Array<string> | null;
	/** Whether the broadcast enabled sharing via an archive url. */
	is_archived?: boolean | null;
	/** A list of links relevant to the broadcast such as RSS feeds and broadcast archives. */
	links?: Array<{
		/** Link target */
		href?: string | null;
		/** Link relation (`"list_archive_rss_url"`, `"list_archive_url"`, etc.) */
		rel?: string | null;
	}> | null;
	/** If true, notify when stats are available on a sent broadcast message, defaults to true. */
	notify_on_send?: boolean | null;
	/** The link to this broadcasts opens collection. */
	opens_collection_link?: string | null;
	/** When broadcast is scheduled to send. */
	scheduled_for?: string | null;
	/** URL to the Segment to send this broadcast to. */
	segment_link?: AWeberJsonValue | null;
	/** The name of the segment the broadcast will be sent to, or Unknown if the segment no longer exists. */
	segment_name?: string | null;
	/** The link to this resource. */
	self_link?: string | null;
	/** Date/Time broadcast was sent. */
	sent_at?: string | null;
	/** A list of statistics for a broadcast, only set for sent broadcasts. */
	stats?: Record<string, AWeberJsonValue> | null;
	/** The status of the broadcast. */
	status?: string | null;
	/** The broadcast subject line. */
	subject?: string | null;
	/** URL to the Twitter broadcast integration to use for this broadcast. When the broadcast is sent, the subject of the broadcast will be tweeted - e.g., `https://api.aweber.com/1.0/accounts/<account_id>/integrations/<integration_id>` */
	twitter_integration?: string | null;
	/** The broadcast UUID. */
	uuid?: string | null;
};

export type AWeberBroadcastClicks = {
	/** A list of aggregated click entries, showing unique clicks per subscriber with click statistics */
	entries?: Array<{
		/** Email address of the subscriber who clicked the broadcast. *Note:* This is the current email address of the subscriber, not necessarily the email address the broadcast was sent to. */
		email?: string | null;
		/** Time when the first click occurred for this subscriber */
		event_time?: string | null;
		/** A link to the click type */
		resource_type_link?: string | null;
		/** The link to the subscriber entry */
		subscriber_link?: string | null;
		/** Type of subscriber activity */
		type?: string | null;
		/** Time of the first click by this subscriber */
		first_click_at?: string | null;
		/** Time of the last click by this subscriber */
		last_click_at?: string | null;
		/** Total number of clicks by this subscriber */
		total_clicks?: number | null;
	}> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The total number of unique subscribers who clicked the broadcast */
	total_size?: number | null;
};

export type AWeberBroadcastClicksDetailed = {
	/** A list of individual click event entries, showing each click occurrence with the specific URL */
	entries?: Array<{
		/** Email address of the subscriber who clicked the broadcast. *Note:* This is the current email address of the subscriber, not necessarily the email address the broadcast was sent to. */
		email?: string | null;
		/** Time when this individual click event occurred (same value as clicked_at) */
		event_time?: string | null;
		/** A link to the click type */
		resource_type_link?: string | null;
		/** The link to the subscriber entry */
		subscriber_link?: string | null;
		/** Type of subscriber activity */
		type?: string | null;
		/** Timestamp of when this specific click occurred */
		clicked_at?: string | null;
		/** The URL that was clicked */
		url?: string | null;
	}> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The total number of individual click events (can be higher than unique subscribers if some clicked multiple times) */
	total_size?: number | null;
};

export type AWeberBroadcastOpens = {
	/** A list of entries */
	entries?: Array<{
		/** Email address of the subscriber who opened the broadcast. *Note:* This is the current email address of the subscriber, not necessarily the email address the broadcast was sent to. */
		email?: string | null;
		/** Time that the open occurred */
		event_time?: string | null;
		/** A link to the open type */
		resource_type_link?: string | null;
		/** The link to the subscriber entry */
		subscriber_link?: string | null;
		/** Type of subscriber activity */
		type?: string | null;
	}> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberBroadcasts = {
	/** The list of broadcast entries. */
	entries?: Array<{
		/** The broadcast UUID. */
		uuid?: string | null;
		/** The legacy broadcast ID. */
		broadcast_id?: number | null;
		/** The link to this resource. */
		self_link?: string | null;
		/** The status of the broadcast. */
		status?: string | null;
		/** When broadcast is scheduled to send. */
		scheduled_for?: string | null;
		/** Date/Time broadcast was sent. */
		sent_at?: string | null;
		/** The broadcast subject line. */
		subject?: string | null;
	}> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if previous entries exist. This attribute is omitted if this is the first page. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents. */
	resource_type_link?: string | null;
	/** A link to the current page of entries. */
	self_link?: string | null;
	/** The starting offset for the page of entries to retrieve. */
	start?: number | null;
	/** A link to a resource that provides the total number of broadcasts in the collection. */
	total_size_link?: string | null;
};

export type AWeberCampaign = {
	/** Type of campaign. (f: followup, b: broadcast) */
	campaign_type?: string | null;
	/** Whether click tracking is enabled */
	click_tracking_enabled?: boolean | null;
	/** Type of message */
	content_type?: string | null;
	/** Unique campaign ID for followup or broadcast */
	id?: number | null;
	/** Is the campaign in the campaign archive (broadcast only) */
	is_archived?: boolean | null;
	/** A URL to retrieve the Links for this campaign */
	links_collection_link?: string | null;
	/** Message interval (followup only) */
	message_interval?: number | null;
	/** Followup sequence number (followup only) */
	message_number?: number | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** When broadcast is scheduled to send (broadcast only) */
	scheduled_at?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** Date/Time campaign was sent (broadcast only) */
	sent_at?: string | null;
	/** SpamAssassin score. Read SpamAssassin's Tips on Deliverability for more detail. */
	spam_assassin_score?: number | null;
	/** A link to the statistics collection for this campaign */
	stats_collection_link?: string | null;
	/** Subject of message */
	subject?: string | null;
	/** Total clicks of this message */
	total_clicks?: number | null;
	/** Total number of messages opened */
	total_opens?: number | null;
	/** Total number of messages sent */
	total_sent?: number | null;
	/** Total number of spam complaints received */
	total_spam_complaints?: number | null;
	/** Total number of undeliverable messages */
	total_undelivered?: number | null;
	/** Total number of unsubscribes from this campaign */
	total_unsubscribes?: number | null;
	/** Twitter account where broadcast was tweeted (broadcasts only). Links to Integration. */
	twitter_account_link?: string | null;
};

export type AWeberCustomField = {
	/** The ETag HTTP header */
	http_etag?: string | null;
	/** The unique ID for the custom field */
	id?: number | null;
	/** Whether the subscriber is allowed to update the custom field */
	is_subscriber_updateable?: boolean | null;
	/** The name of the custom field */
	name?: string | null;
	/** The link to the custom field type */
	resource_type_link?: string | null;
	/** The link to the event resource */
	self_link?: string | null;
};

export type AWeberCustomFields = {
	/** A list of custom field entries */
	entries?: Array<AWeberCustomField> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberFindCampaigns = {
	/** A list of campaign entries */
	entries?: Array<AWeberCampaign> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** Link to the total number of entries */
	total_size_link?: string | null;
};

export type AWeberFindLists = {
	/** The list of list entries */
	entries?: Array<AWeberList> | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** A link to check the total number of entries found for this resource */
	total_size_link?: string | null;
};

export type AWeberFindSubscribers = {
	/** The list of subscriber entries plus list information */
	entries?: Array<AWeberSubscriberFind> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if previous entries exist. This attribute is omitted if this is the first page. */
	prev_collection_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** Link to the total number of entries */
	total_size_link?: string | null;
};

export type AWeberFindSubscribersAccount = {
	/** The list of subscriber entries plus list information */
	entries?: Array<AWeberSubscriberFind> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if previous entries exist. This attribute is omitted if this is the first page. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** A link to the current page of entries. */
	self_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** Link to the total number of entries */
	total_size_link?: string | null;
};

export type AWeberIntegration = {
	/** The ETag HTTP header */
	http_etag?: string | null;
	/** The unique ID for the integration */
	id?: number | null;
	/** The integration user name */
	login?: string | null;
	/** The integration name */
	service_name?: string | null;
	/** The link to the integration type */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
};

export type AWeberIntegrations = {
	/** A list of integration entries */
	entries?: Array<AWeberIntegration> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberLandingPage = {
	/** The draft HTML of the landing page */
	content_html?: string | null;
	/** The published HTML of the landing page */
	published_html?: string | null;
} & AWeberLandingPageNoContent;

export type AWeberLandingPageNoContent = {
	/** When the landing page was created */
	created_at?: string | null;
	/** The unique ID for the landing page */
	id?: string | null;
	/** When the landing page was last modified */
	modified_at?: string | null;
	/** The landing page name */
	name?: string | null;
	/** When the landing page was published */
	published_at?: string | null;
	/** The URL for the landing page */
	published_url?: string | null;
	/** The link to the landing page type */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** The status of the landing page */
	status?: string | null;
};

export type AWeberLandingPages = {
	entries?: Array<AWeberLandingPageNoContent> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** The link to the landing page page type */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberList = {
	/** E-Mail Campaigns used by this list */
	campaigns_collection_link?: string | null;
	/** Subscriber Custom Fields defined for this list */
	custom_fields_collection_link?: string | null;
	/** Draft Broadcasts belonging to this list */
	draft_broadcasts_link?: string | null;
	/** Scheduled Broadcasts belonging to this list */
	scheduled_broadcasts_link?: string | null;
	/** Sent Broadcasts belonging to this list */
	sent_broadcasts_link?: string | null;
	/** The ETag HTTP header */
	http_etag?: string | null;
	/** The unique ID for the list */
	id?: number | null;
	/** Link to the Landing Pages used by this list */
	landing_pages_collection_link?: string | null;
	/** The name of the list. This name may be changed by the customer at any time. */
	name?: string | null;
	/** The link to the list type */
	resource_type_link?: string | null;
	/** Link to the Subscriber Segments used by this list */
	segments_collection_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** Link to the Subscribers belonging to this list */
	subscribers_collection_link?: string | null;
	/** Number of subscribers where status = subscribed */
	total_subscribed_subscribers?: number | null;
	/** Number of subscribers */
	total_subscribers?: number | null;
	/** Number of subscribers that were subscribed today */
	total_subscribers_subscribed_today?: number | null;
	/** Number of subscribers that were subscribed yesterday */
	total_subscribers_subscribed_yesterday?: number | null;
	/** Number of subscribers where status = unconfirmed */
	total_unconfirmed_subscribers?: number | null;
	/** Number of subscribers where status = unsubscribed */
	total_unsubscribed_subscribers?: number | null;
	/** Unique list ID of list. The unique list ID is the automatically generated name for your list. If you create a custom sign up form, you'll need to specify the unique list ID in the form's HTML code, ensuring that subscribers will be added to the list. The unique list ID is also the first part of… */
	unique_list_id?: string | null;
	/** The UUID (universally unique identifier) for the list */
	uuid?: string | null;
	/** Public key that is used to validate web push notifications */
	vapid_public_key?: string | null;
	/** Webform Split Tests defined for this list */
	web_form_split_tests_collection_link?: string | null;
	/** Webforms defined for this list. */
	web_forms_collection_link?: string | null;
};

export type AWeberListCampaigns = {
	/** A list of campaign entries */
	entries?: Array<AWeberCampaign> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberLists = {
	/** A list of list entries */
	entries?: Array<AWeberList> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberSegment = {
	/** The unique ID for the segment */
	id?: number | null;
	/** Whether the segment is part of a split test. Must be false to use for scheduling a broadcast. Segments that were created automatically for a split test in the control panel are set to true. */
	is_split_test?: boolean | null;
	/** The segment name */
	name?: string | null;
	/** The link to the segment type */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
};

export type AWeberSegments = {
	entries?: Array<AWeberSegment> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** The link to the segment page type */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberStat = {
	/** A description of the statistic */
	description?: string | null;
	/** Statistic's ID */
	id?: string | null;
	/** A link that identifies the type of resource that this represents */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** The statistic's value The datatype of the value attribute may be different for each Stat. Stats can be integer_stat, decimal_stat, or list_stat. Evaluate the resource_type_link attribute if you must programmatically handle different datatypes in a special way. Below is a list of the statistics… */
	value?: (number | string | Array<Record<string, AWeberJsonValue>>) | null;
};

export type AWeberStats = {
	/** A list of stats entries */
	entries?: Array<AWeberStat> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this represents */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberSubscriber = {
	/** The customer ad tracking field */
	ad_tracking?: string | null;
	/** The subscriber's area code */
	area_code?: number | null;
	/** The subscriber's address city */
	city?: string | null;
	/** The subscriber's address country */
	country?: string | null;
	/** The custom fields specified on the subscriber */
	custom_fields?: Record<string, string> | null;
	/** The subscriber's designated market area code (USA and canada only) */
	dma_code?: number | null;
	/** The subscriber's email address. */
	email?: string | null;
	/** The lead ID */
	id?: number | null;
	/** The subscriber's public IPv4 or IPv6 address */
	ip_address?: string | null;
	/** A value indication if the subscriber's email address confirmed */
	is_verified?: boolean | null;
	/** The sequence number of the last followup message sent to the subscriber. If this value is set to 1001, then the subscriber will not receive followup messages. */
	last_followup_message_number_sent?: number | null;
	/** The last followup message sent to the subscriber */
	last_followup_sent_at?: string | null;
	/** A link to the Last Follow Up Message the subscriber was sent */
	last_followup_sent_link?: string | null;
	/** The subscriber's geographical latitude */
	latitude?: number | null;
	/** The subscriber's geographical longitude */
	longitude?: number | null;
	/** Miscellaneous notes. */
	misc_notes?: string | null;
	/** The subscriber's name. */
	name?: string | null;
	/** The subscriber's address postal code */
	postal_code?: string | null;
	/** The subscriber's address stage or region abbreviation */
	region?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** The subscriber's status */
	status?: string | null;
	/** The timestamp for when the subscriber subscribed */
	subscribed_at?: string | null;
	/** The method by which the subscriber was subscribed. | Method | Description | | ------ | ----------- | | api | subscribed via an API integration | | email | subscriber emailed to list to opt-in | | import | subscriber was imported by the customer | | webform | subscriber subscribed via a web form | */
	subscription_method?: string | null;
	/** The webform url from which the subscriber subscribed from */
	subscription_url?: string | null;
	/** A list of tags added to the subscriber */
	tags?: Array<string> | null;
	/** The method that describes how the subscriber unsubscribed */
	unsubscribe_method?: string | null;
	/** The timestamp for when the subscriber unsubscribed */
	unsubscribed_at?: string | null;
	/** The timestamp for when the subscriber confirmed their email address, in US Eastern time with no time zone offset */
	verified_at?: string | null;
};

export type AWeberSubscriberFind = {
	/** The customer ad tracking field */
	ad_tracking?: string | null;
	/** The subscriber's area code */
	area_code?: number | null;
	/** The subscriber's address city */
	city?: string | null;
	/** The subscriber's address country */
	country?: string | null;
	/** The custom fields specified on the subscriber */
	custom_fields?: Record<string, string> | null;
	/** The subscriber's designated market area code (usa and canada only) */
	dma_code?: number | null;
	/** The subscriber's email address */
	email?: string | null;
	/** The lead ID */
	id?: number | null;
	/** The subscriber's public IPv4 or IPv6 address */
	ip_address?: string | null;
	/** A value indication if the subscriber's email address confirmed */
	is_verified?: boolean | null;
	/** The sequence number of the last followup message sent to the subscriber */
	last_followup_message_number_sent?: number | null;
	/** The last followup message sent to the subscriber */
	last_followup_sent_at?: string | null;
	/** A link to the Last Follow Up Message the subscriber was sent */
	last_followup_sent_link?: string | null;
	/** The subscriber's geographical latitude */
	latitude?: number | null;
	/** A link to the List the subscriber is on */
	list_link?: string | null;
	/** List name */
	list_name?: string | null;
	/** The subscriber's geographical longitude */
	longitude?: number | null;
	/** Miscellaneous notes */
	misc_notes?: string | null;
	/** The subscriber's name */
	name?: string | null;
	/** The subscriber's address postal code */
	postal_code?: string | null;
	/** The subscriber's address stage or region abbreviation */
	region?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** The subscriber's status */
	status?: string | null;
	/** The timestamp for when the subscriber subscribed */
	subscribed_at?: string | null;
	/** The method by which the subscriber was subscribed */
	subscription_method?: string | null;
	/** The webform url from which the subscriber subscribed from */
	subscription_url?: string | null;
	/** A list of tags added to the subscriber */
	tags?: Array<string> | null;
	/** The method that describes how the subscriber unsubscribed */
	unsubscribe_method?: string | null;
	/** The timestamp for when the subscriber unsubscribed */
	unsubscribed_at?: string | null;
	/** The timestamp for when the subscriber confirmed their email address, in US Eastern time with no time zone offset */
	verified_at?: string | null;
};

export type AWeberSubscriberGetActivity = {
	/** The list of activity entries. The contents of the entry varies, but will always have the following fields listed */
	entries?: Array<AWeberActivity> | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** A link to check the total number of entries found for this resource */
	total_size_link?: string | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if previous entries exist. This attribute is omitted if this is the first page. */
	prev_collection_link?: string | null;
};

export type AWeberSubscribers = {
	/** The list of subscriber entries */
	entries?: Array<AWeberSubscriber> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if previous entries exist. This attribute is omitted if this is the first page. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** A link to the current page of entries. */
	self_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberWebFormSplitTests = {
	entries?: Array<AWeberWebformSplitTest> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** The link to the event type */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberWebform = {
	/** The conversion percentage */
	conversion_percentage?: number | null;
	/** The webform HTML source URL */
	html_source_link?: string | null;
	/** The ETag HTTP header */
	http_etag?: string | null;
	/** The unique ID for the webform activity */
	id?: number | null;
	/** Whether the webform is active or not */
	is_active?: boolean | null;
	/** The webform javascript source URL */
	javascript_source_link?: string | null;
	/** The webform name */
	name?: string | null;
	/** The link to the webform type */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** A list of tags added to the webform */
	tags?: Array<string> | null;
	/** The total number of times the webform is displayed */
	total_displays?: number | null;
	/** The total number of submissions received by the webform */
	total_submissions?: number | null;
	/** The total number of unique times the webform is displayed */
	total_unique_displays?: number | null;
	/** The webform display type */
	type?: string | null;
	/** The conversion percentage based on unique counts */
	unique_conversion_percentage?: number | null;
};

export type AWeberWebformSplitTest = {
	/** The webform Split Test Components URL */
	components_collection_link?: string | null;
	/** The ETag HTTP header */
	http_etag?: string | null;
	/** The unique ID for the webform split test */
	id?: number | null;
	/** Whether the split test is active or not */
	is_active?: boolean | null;
	/** The webform javascript source URL */
	javascript_source_link?: string | null;
	/** The split test name */
	name?: string | null;
	/** The link to the split test type */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
};

export type AWeberWebformSplitTestComponent = {
	/** The conversion percentage */
	conversion_percentage?: number | null;
	/** The webform HTML source URL */
	html_source_link?: string | null;
	/** The ETag HTTP header */
	http_etag?: string | null;
	/** The unique ID for the webform component */
	id?: string | null;
	/** Whether the webform is active or not */
	is_active?: boolean | null;
	/** The webform javascript source URL */
	javascript_source_link?: string | null;
	/** The webform name */
	name?: string | null;
	/** The link to the webform type */
	resource_type_link?: string | null;
	/** The link to this resource */
	self_link?: string | null;
	/** A list of tags added to the webform component */
	tags?: Array<string> | null;
	/** The total number of times the webform is displayed */
	total_displays?: number | null;
	/** The total number of submissions received by the webform */
	total_submissions?: number | null;
	/** The total number of unique times the webform is displayed */
	total_unique_displays?: number | null;
	/** The webform display type */
	type?: string | null;
	/** The conversion percentage based on unique counts */
	unique_conversion_percentage?: number | null;
	/** The link to Webform */
	web_form_link?: string | null;
	/** The relative display weight */
	weight?: number | null;
};

export type AWeberWebformSplitTestComponents = {
	entries?: Array<AWeberWebformSplitTestComponent> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** The link to the Component type */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberWebforms = {
	/** A list of webform entries */
	entries?: Array<AWeberWebform> | null;
	/** A link to the next page of entries if more entries exist. This attribute is omitted from the collection if there are no more entries. */
	next_collection_link?: string | null;
	/** A link to the previous page of entries if any exist. This attribute is omitted from the collection if ws.start is 0. */
	prev_collection_link?: string | null;
	/** A link that identifies the type of resource that this collection represents */
	resource_type_link?: string | null;
	/** The starting offset for the page of entries to retrieve */
	start?: number | null;
	/** The total number of entries */
	total_size?: number | null;
};

export type AWeberOperationInputs = {
	'accounts.get': {
		/** The account ID */
		accountId: number;
	};
	'accounts.list': {
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'broadcasts.cancel': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The broadcast ID */
		broadcastId: number;
	};
	'broadcasts.count': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The status of the broadcasts to retrieve. **(Please be aware that `draft` only returns API created Broadcast drafts)** */
		status: 'draft' | 'scheduled' | 'sent';
	};
	'broadcasts.create': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The content of the message in html format. If body_text is not provided, it will be auto-generated. If body_text is not provided, body_html must be provided. */
		body_html?: string;
		/** The content of the message in plain text, used when HTML is not supported. If body_html is not provided, the broadcast will be sent using only the body_text. If body_text is not provided, body_html must be provided. */
		body_text?: string;
		/** [Please read our KB article before using this field.] The content of the message in AMP format. */
		body_amp?: string;
		/** Enables links in the email message to be tracked */
		click_tracking_enabled?: boolean;
		/** The Lists URLs to exclude in the delivery of this broadcast. Use the `self_link` of the list here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>`. If updated, this value will replace the existing excluded_lists. */
		exclude_lists?: Array<string>;
		/** The Lists URLs to include in the delivery of this broadcast. Use the `self_link` of the list here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>`. If updated, this value will replace the existing included_lists. */
		include_lists?: Array<string>;
		/** URL to the Facebook broadcast integration to use for this broadcast. When the broadcast is sent, the subject of the broadcast will be posted to this Facebook integration - e.g., `https://api.aweber.com/1.0/accounts/<account_id>/integrations/<integration_id>` */
		facebook_integration?: string;
		/** Whether the broadcast enabled sharing via an archive url */
		is_archived?: boolean;
		/** If true, notify when stats are available on a sent broadcast message */
		notify_on_send?: boolean;
		/** URL to the Segment to send this broadcast to. Use the `self_link` of the segment here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>/segments/<segment_id>`. If not specified, the broadcast will be sent to the “Active Subscribers” segment. */
		segment_link?: string;
		/** The broadcast subject line. Subject must not be empty nor contain only whitespace. */
		subject: string;
		/** URL to the Twitter broadcast integration to use for this broadcast. When the broadcast is sent, the subject of the broadcast will be tweeted - e.g., `https://api.aweber.com/1.0/accounts/<account_id>/integrations/<integration_id>` */
		twitter_integration?: string;
	};
	'broadcasts.delete': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The broadcast ID */
		broadcastId: number;
	};
	'broadcasts.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The broadcast ID */
		broadcastId: number;
	};
	'broadcasts.getStat': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The campaign ID */
		campaignId: number;
		/** The statistic's ID. The datatype of the ID may be different for each Stat. Below is a list of the statistic IDs that can be passed in. __Aggregate Statistics__ | Stat ID | Description | |---------|-------------| | total_clicks | Total number of times a subscriber clicked any link appearing in… */
		statsId:
			| 'total_clicks'
			| 'unique_clicks'
			| 'total_opens'
			| 'unique_opens'
			| 'total_sales'
			| 'total_sales_dollars'
			| 'total_unsubscribed'
			| 'hourly_opens'
			| 'hourly_clicks'
			| 'hourly_webhits'
			| 'hourly_sales'
			| 'hourly_unsubscribed'
			| 'daily_opens'
			| 'daily_clicks'
			| 'daily_webhits'
			| 'daily_sales'
			| 'daily_unsubscribed'
			| 'clicks_by_link'
			| 'webhits_by_link'
			| 'opens_by_subscriber'
			| 'sales_by_subscriber';
	};
	'broadcasts.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The status of the broadcasts to retrieve. **(Please be aware that `draft` only returns API created Broadcast drafts)** */
		status: 'draft' | 'scheduled' | 'sent';
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'broadcasts.listClicks': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The broadcast ID */
		broadcastId: number;
		/** The pagination key when paging in reverse. Cannot be combined with `after`. */
		before?: string;
		/** The pagination key when paging forward. Cannot be combined with `before`. */
		after?: string;
		/** The pagination total entries to retrieve */
		page_size?: number;
		/** When true, returns individual click events with URLs instead of aggregated click data per subscriber */
		detailed?: boolean;
	};
	'broadcasts.listOpens': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The broadcast ID */
		broadcastId: number;
		/** The pagination key when paging in reverse. Cannot be combined with `after`. */
		before?: string;
		/** The pagination key when paging forward. Cannot be combined with `before`. */
		after?: string;
		/** The pagination total entries to retrieve */
		page_size?: number;
	};
	'broadcasts.listStats': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The campaign ID */
		campaignId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'broadcasts.schedule': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The broadcast ID */
		broadcastId: number;
		/** Scheduled time for sending broadcast message, ISO-8601 formatted. */
		scheduled_for: string;
	};
	'broadcasts.update': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The broadcast ID */
		broadcastId: number;
		/** The content of the message in html format. If body_text is not provided, it will be auto-generated. */
		body_html?: string;
		/** The content of the message in plain text, used when HTML is not supported. If body_html is not provided, the broadcast will be sent using only the body_text. */
		body_text?: string;
		/** [Please read our KB article before using this field.] The content of the message in AMP format. */
		body_amp?: string;
		/** Enables links in the email message to be tracked. */
		click_tracking_enabled?: boolean;
		/** The Lists URLs to exclude in the delivery of this broadcast. Use the `self_link` of the list here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>`. If updated, this value will replace the existing excluded_lists. */
		exclude_lists?: Array<string>;
		/** The Lists URLs to include in the delivery of this broadcast. Use the `self_link` of the list here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>`. If updated, this value will replace the existing included_lists. */
		include_lists?: Array<string>;
		/** URL to the Facebook broadcast integration to use for this broadcast. When the broadcast is sent, the subject of the broadcast will be posted to this Facebook integration - e.g., `https://api.aweber.com/1.0/accounts/<account_id>/integrations/<integration_id>` */
		facebook_integration?: string;
		/** Whether the broadcast enabled sharing via an archive url. */
		is_archived?: boolean;
		/** If true, notify when stats are available on a sent broadcast message, defaults to true. */
		notify_on_send?: boolean;
		/** The broadcast subject line. Subject must not be empty nor contain only whitespace. */
		subject?: string;
		/** URL to the Twitter broadcast integration to use for this broadcast. When the broadcast is sent, the subject of the broadcast will be tweeted - e.g., `https://api.aweber.com/1.0/accounts/<account_id>/integrations/<integration_id>` */
		twitter_integration?: string;
		/** URL to the Segment to send this broadcast to. Use the `self_link` of the segment here - e.g. `https://api.aweber.com/1.0/accounts/<account_id>/lists/<list_id>/segments/<segment_id>`. If not specified, the broadcast will be sent to the “Active Subscribers” segment. */
		segment_link?: string;
	};
	'campaigns.count': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The campaign type (b - broadcast, f - followup) */
		campaign_type: 'b' | 'f';
	};
	'campaigns.find': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The campaign type (b - broadcast, f - followup) */
		campaign_type: 'b' | 'f';
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'campaigns.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The campaign type (b - broadcast, f - followup) */
		campaignType: 'b' | 'f';
		/** The campaign ID */
		campaignId: number;
	};
	'campaigns.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'customFields.create': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The name of the custom field */
		name: string;
	};
	'customFields.delete': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The custom field ID */
		customFieldId: number;
	};
	'customFields.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The custom field ID */
		customFieldId: number;
	};
	'customFields.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'customFields.update': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The custom field ID */
		customFieldId: number;
		/** The name of the custom field */
		name?: string;
		/** Whether the subscriber is allowed to update the custom field */
		is_subscriber_updateable?: boolean;
	};
	'integrations.get': {
		/** The account ID */
		accountId: number;
		/** The integration ID */
		integrationId: number;
	};
	'integrations.list': {
		/** The account ID */
		accountId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'landingPages.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The landing page ID */
		landingPageId: string;
	};
	'landingPages.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'lists.count': {
		/** The account ID */
		accountId: number;
		/** Name or unique list ID of the list */
		name?: string;
	};
	'lists.find': {
		/** The account ID */
		accountId: number;
		/** Name or unique list ID of the list */
		name?: string;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'lists.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
	};
	'lists.list': {
		/** The account ID */
		accountId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'lists.listTags': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
	};
	'purchases.create': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The timestamp of when the event occurred */
		event_time: string;
		/** Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html). */
		currency: string;
		/** A custom note associated with this specific tracked event */
		event_note: string;
		/** A custom description for the page or event */
		product_name: string;
		/** The monetary value associated with this tracked event. */
		value: number;
		/** The sales tracking url profile for the web page */
		vendor: string;
		/** The URL for the tracked event */
		url: string;
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The custom fields specified on the subscriber */
		custom_fields?: Record<string, string>;
		/** The subscriber's email address */
		email: string;
		/** The subscriber's public IPv4 or IPv6 address. This must be a public IP address. */
		ip_address: string;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** A list of tags added to the subscriber */
		tags?: Array<string>;
	};
	'segments.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The segment ID */
		segmentId: number;
	};
	'segments.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'subscribers.count': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The collection will be sorted by the field key specified. If no key is spcified the search will default to the order in which the subscribers were added to the list. */
		sort_key?: 'subscribed_at' | 'unsubscribed_at';
		/** The collection will be sorted in the order specified by the key entered for `sort_key`. To specify the order, use the value `asc` for ascending or `desc` for descending. */
		sort_order?: 'asc' | 'desc';
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The subscriber's area code */
		area_code?: number;
		/** The subscriber's city */
		city?: string;
		/** The subscriber's country */
		country?: string;
		/** Custom field values by name */
		custom_fields?: Record<string, string>;
		/** The subscriber's designated market area code (usa and canada only) */
		dma_code?: number;
		/** The subscriber's email address */
		email?: string;
		/** The sequence number of the last followup message sent to the subscriber */
		last_followup_message_number_sent?: number;
		/** The day when the last followup message was sent to the subscriber */
		last_followup_message_sent_at?: string;
		/** The subscriber's geographical latitude */
		latitude?: number;
		/** The subscriber's geographical longitude */
		longitude?: number;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** The subscriber's postal or zip code */
		postal_code?: string;
		/** The subscriber's state or region abbreviation */
		region?: string;
		/** The subscriber's status */
		status?: 'subscribed' | 'unsubscribed' | 'unconfirmed';
		/** The day on or before the subscriber subscribed */
		subscribed_before?: string;
		/** The day on or after the subscriber subscribed */
		subscribed_after?: string;
		/** The day in which the subscriber subscribed */
		subscribed_at?: string;
		/** How the subscriber was subscribed */
		subscription_method?: 'api' | 'email' | 'import' | 'webform';
		/** Tags. All tags must match for the subscriber to match. */
		tags?: Array<string>;
		/** Tags. Checks that all tags are not matched to a subscriber. */
		tags_not_in?: Array<string>;
		/** How the subscriber unsubscribed */
		unsubscribe_method?:
			| 'unsubscribe link'
			| 'customer cp'
			| 'undeliverable'
			| 'api: unsubscribe'
			| 'api: move';
		/** Return subscribers who unsubscribed at or before 00:00 UTC on this day. The rest of the given day is excluded. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_before?: string;
		/** Return subscribers who unsubscribed on or after this day. The comparison uses the day in UTC, and the given day is included. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_after?: string;
		/** The day in which the subscriber unsubscribed */
		unsubscribed_at?: string;
		/** The day in which the subscriber confirmed their email address */
		verified_at?: string;
	};
	'subscribers.countInAccount': {
		/** The account ID */
		accountId: number;
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The subscriber's area code */
		area_code?: number;
		/** The subscriber's city */
		city?: string;
		/** The subscriber's country */
		country?: string;
		/** Custom field values by name */
		custom_fields?: Record<string, string>;
		/** The subscriber's designated market area code (usa and canada only) */
		dma_code?: number;
		/** The subscriber's email address */
		email?: string;
		/** The sequence number of the last followup message sent to the subscriber */
		last_followup_message_number_sent?: number;
		/** The day when the last followup message was sent to the subscriber */
		last_followup_message_sent_at?: string;
		/** The subscriber's geographical latitude */
		latitude?: number;
		/** The subscriber's geographical longitude */
		longitude?: number;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** The subscriber's postal or zip code */
		postal_code?: string;
		/** The subscriber's state or region abbreviation */
		region?: string;
		/** The subscriber's status */
		status?: 'subscribed' | 'unsubscribed' | 'unconfirmed';
		/** The day on or before the subscriber subscribed */
		subscribed_before?: string;
		/** The day on or after the subscriber subscribed */
		subscribed_after?: string;
		/** The day in which the subscriber subscribed */
		subscribed_at?: string;
		/** How the subscriber was subscribed */
		subscription_method?: 'api' | 'email' | 'import' | 'webform';
		/** Tags. All tags must match for the subscriber to match. */
		tags?: Array<string>;
		/** Tags. Checks that all tags are not matched to a subscriber. */
		tags_not_in?: Array<string>;
		/** How the subscriber unsubscribed */
		unsubscribe_method?:
			| 'unsubscribe link'
			| 'customer cp'
			| 'undeliverable'
			| 'api: unsubscribe'
			| 'api: move';
		/** Return subscribers who unsubscribed at or before 00:00 UTC on this day. The rest of the given day is excluded. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_before?: string;
		/** Return subscribers who unsubscribed on or after this day. The comparison uses the day in UTC, and the given day is included. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_after?: string;
		/** The day in which the subscriber unsubscribed */
		unsubscribed_at?: string;
		/** The day in which the subscriber confirmed their email address */
		verified_at?: string;
	};
	'subscribers.create': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The custom fields specified on the subscriber. Note that the custom fields are required to already exist for the list. See Custom Fields for details. When `update_existing` is `true` and this field is supplied, every custom field not included in the request is cleared, so send the full set of… */
		custom_fields?: Record<string, string>;
		/** The subscriber's email address */
		email: string;
		/** The subscriber's public IPv4 or IPv6 address. This field is used to determine the following Geo Location fields: area_code, city, country, dma_code, latitude, longitude, postal_code, and region. IP address can only be specified when Subscribers are initially created. Internal, private, or… */
		ip_address?: string;
		/** The sequence number of the last followup message sent to the subscriber. This field determines the next followup message to be sent to the Subscriber. When set to 0 (default), the Subscriber should receive the 1st (autoresponse) Followup message. Set the value of this field to 1001 if you do not… */
		last_followup_message_number_sent?: number;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** If this parameter is present and set to `true`, then custom field names are matched case sensitively. Enabling this option also causes the operation to fail if a custom field is included that is not defined for the list. */
		strict_custom_fields?: 'true' | 'false';
		/** If this parameter is present and set to `true`, then if a subscriber is already present on the list, the subscriber will be updated. **Note:** - Only the fields defined in the patch endpoint will be updated. - Any tags in the request will be **appended** to the existing tags. They never replace… */
		update_existing?: 'true' | 'false';
		/** A list of tags added to the subscriber. This field is used to apply a list of tags to a Subscriber. With Campaigns, you can trigger a series of messages based on what Tags have been applied to your subscribers. When `update_existing` is `true`, these tags are appended to the existing tags, not… */
		tags?: Array<string>;
	};
	'subscribers.delete': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The subscriber ID */
		subscriberId: number;
	};
	'subscribers.deleteByEmail': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The subscriber's email address */
		subscriber_email: string;
	};
	'subscribers.find': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
		/** The collection will be sorted by the field key specified. If no key is spcified the search will default to the order in which the subscribers were added to the list. */
		sort_key?: 'subscribed_at' | 'unsubscribed_at';
		/** The collection will be sorted in the order specified by the key entered for `sort_key`. To specify the order, use the value `asc` for ascending or `desc` for descending. */
		sort_order?: 'asc' | 'desc';
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The subscriber's area code */
		area_code?: number;
		/** The subscriber's city */
		city?: string;
		/** The subscriber's country */
		country?: string;
		/** Custom field values by name */
		custom_fields?: Record<string, string>;
		/** The subscriber's designated market area code (usa and canada only) */
		dma_code?: number;
		/** The subscriber's email address */
		email?: string;
		/** The sequence number of the last followup message sent to the subscriber */
		last_followup_message_number_sent?: number;
		/** The day when the last followup message was sent to the subscriber */
		last_followup_message_sent_at?: string;
		/** The subscriber's geographical latitude */
		latitude?: number;
		/** The subscriber's geographical longitude */
		longitude?: number;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** The subscriber's postal or zip code */
		postal_code?: string;
		/** The subscriber's state or region abbreviation */
		region?: string;
		/** The subscriber's status */
		status?: 'subscribed' | 'unsubscribed' | 'unconfirmed';
		/** The day on or before the subscriber subscribed */
		subscribed_before?: string;
		/** The day on or after the subscriber subscribed */
		subscribed_after?: string;
		/** The day in which the subscriber subscribed */
		subscribed_at?: string;
		/** How the subscriber was subscribed */
		subscription_method?: 'api' | 'email' | 'import' | 'webform';
		/** Tags. All tags must match for the subscriber to match. */
		tags?: Array<string>;
		/** Tags. Checks that all tags are not matched to a subscriber. */
		tags_not_in?: Array<string>;
		/** How the subscriber unsubscribed */
		unsubscribe_method?:
			| 'unsubscribe link'
			| 'customer cp'
			| 'undeliverable'
			| 'api: unsubscribe'
			| 'api: move';
		/** Return subscribers who unsubscribed at or before 00:00 UTC on this day. The rest of the given day is excluded. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_before?: string;
		/** Return subscribers who unsubscribed on or after this day. The comparison uses the day in UTC, and the given day is included. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_after?: string;
		/** The day in which the subscriber unsubscribed */
		unsubscribed_at?: string;
		/** The day in which the subscriber confirmed their email address */
		verified_at?: string;
	};
	'subscribers.findInAccount': {
		/** The account ID */
		accountId: number;
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The subscriber's area code */
		area_code?: number;
		/** The subscriber's city */
		city?: string;
		/** The subscriber's country */
		country?: string;
		/** Custom field values by name */
		custom_fields?: Record<string, string>;
		/** The subscriber's designated market area code (usa and canada only) */
		dma_code?: number;
		/** The subscriber's email address */
		email?: string;
		/** The sequence number of the last followup message sent to the subscriber */
		last_followup_message_number_sent?: number;
		/** The day when the last followup message was sent to the subscriber */
		last_followup_message_sent_at?: string;
		/** The subscriber's geographical latitude */
		latitude?: number;
		/** The subscriber's geographical longitude */
		longitude?: number;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** The subscriber's postal or zip code */
		postal_code?: string;
		/** The subscriber's state or region abbreviation */
		region?: string;
		/** The subscriber's status */
		status?: 'subscribed' | 'unsubscribed' | 'unconfirmed';
		/** The day on or before the subscriber subscribed */
		subscribed_before?: string;
		/** The day on or after the subscriber subscribed */
		subscribed_after?: string;
		/** The day in which the subscriber subscribed */
		subscribed_at?: string;
		/** How the subscriber was subscribed */
		subscription_method?: 'api' | 'email' | 'import' | 'webform';
		/** Tags. All tags must match for the subscriber to match. */
		tags?: Array<string>;
		/** Tags. Checks that all tags are not matched to a subscriber. */
		tags_not_in?: Array<string>;
		/** How the subscriber unsubscribed */
		unsubscribe_method?:
			| 'unsubscribe link'
			| 'customer cp'
			| 'undeliverable'
			| 'api: unsubscribe'
			| 'api: move';
		/** Return subscribers who unsubscribed at or before 00:00 UTC on this day. The rest of the given day is excluded. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_before?: string;
		/** Return subscribers who unsubscribed on or after this day. The comparison uses the day in UTC, and the given day is included. Accepted formats are `YYYY-MM-DD` and `MM-DD-YYYY`. */
		unsubscribed_after?: string;
		/** The day in which the subscriber unsubscribed */
		unsubscribed_at?: string;
		/** The day in which the subscriber confirmed their email address */
		verified_at?: string;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'subscribers.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The subscriber ID */
		subscriberId: number;
	};
	'subscribers.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
		/** The collection will be sorted by the order in which the subscribers were added to the list. To specify the order, use the value `asc` for ascending or `desc` for descending. */
		sort_order?: 'asc' | 'desc';
	};
	'subscribers.listActivity': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The subscriber ID */
		subscriberId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'subscribers.move': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The subscriber ID */
		subscriberId: number;
		/** If set to true, this will cause the move of a subscriber to fail if the custom fields from the origin list do not match (case insensitively) to the target list */
		enforce_custom_field_mapping?: boolean;
		/** The sequence number of the last followup message sent to the subscriber. This field determines the next followup message to be sent to the Subscriber. When set to 0, the Subscriber will receive the 1st (autoresponse) Followup message. Set the value of this field to 1001 if you do not want any… */
		last_followup_message_number_sent?: number;
		/** The link to the destination List */
		list_link: string;
	};
	'subscribers.update': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The subscriber ID */
		subscriberId: number;
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The custom fields specified on the subscriber. Custom fields are represented as a sub-object where only the **values** can be modified. **Note:** If updating custom field values, **all** fields must be included in the request. If all fields are not included, the omitted fields will be set to… */
		custom_fields?: Record<string, string>;
		/** The subscriber's email address */
		email?: string;
		/** The sequence number of the last followup message sent to the subscriber. This field determines the next followup message to be sent to the Subscriber. When set to 0, the Subscriber will receive the 1st (autoresponse) Followup message. Set the value of this field to 1001 if you do not want any… */
		last_followup_message_number_sent?: number;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** The subscriber's status. **Note** you cannot set a subscriber's status to "unconfirmed". */
		status?: 'subscribed' | 'unsubscribed';
		/** If this parameter is present and set to `true`, then custom field names are matched case sensitively. Enabling this option also causes the operation to fail if a custom field is included that is not defined for the list. */
		strict_custom_fields?: 'true' | 'false';
		/** An object with the keys "add" and/or "remove" and values of lists of tags */
		tags?: {
			/** List of tags to add to the subscriber */
			add?: Array<string>;
			/** List of tags to remove from the subscriber */
			remove?: Array<string>;
		};
	};
	'subscribers.updateByEmail': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The subscriber's email address */
		subscriber_email: string;
		/** The customer ad tracking field */
		ad_tracking?: string;
		/** The custom fields specified on the subscriber. Custom fields are represented as a sub-object where only the **values** can be modified. **Note:** If updating custom field values, **all** fields must be included in the request. If all fields are not included, the omitted fields will be set to… */
		custom_fields?: Record<string, string>;
		/** The subscriber's email address */
		email?: string;
		/** The sequence number of the last followup message sent to the subscriber. This field determines the next followup message to be sent to the Subscriber. When set to 0, the Subscriber will receive the 1st (autoresponse) Followup message. Set the value of this field to 1001 if you do not want any… */
		last_followup_message_number_sent?: number;
		/** Miscellaneous notes */
		misc_notes?: string;
		/** The subscriber's name */
		name?: string;
		/** The subscriber's status. **Note** you cannot set a subscriber's status to "unconfirmed". */
		status?: 'subscribed' | 'unsubscribed';
		/** If this parameter is present and set to `true`, then custom field names are matched case sensitively. Enabling this option also causes the operation to fail if a custom field is included that is not defined for the list. */
		strict_custom_fields?: 'true' | 'false';
		/** An object with the keys "add" and/or "remove" and values of lists of tags */
		tags?: {
			/** List of tags to add to the subscriber */
			add?: Array<string>;
			/** List of tags to remove from the subscriber */
			remove?: Array<string>;
		};
	};
	'webFormSplitTests.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The webform split test ID */
		splitTestId: number;
	};
	'webFormSplitTests.getComponent': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The webform split test ID */
		splitTestId: number;
		/** The webform split test component ID */
		splitTestComponentId: string;
	};
	'webFormSplitTests.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'webFormSplitTests.listComponents': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The webform split test ID */
		splitTestId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'webFormSplitTests.listForAccount': {
		/** The account ID */
		accountId: number;
		/** The pagination total entries to retrieve */
		size: number;
		/** The pagination starting offset */
		start: number;
	};
	'webForms.get': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The webform ID */
		webformId: number;
	};
	'webForms.list': {
		/** The account ID */
		accountId: number;
		/** The list ID */
		listId: number;
		/** The pagination starting offset */
		start?: number;
		/** The pagination total entries to retrieve */
		size?: number;
	};
	'webForms.listForAccount': {
		/** The account ID */
		accountId: number;
		/** The pagination total entries to retrieve */
		size: number;
		/** The pagination starting offset */
		start: number;
	};
};

export type AWeberOperationOutputs = {
	'accounts.get': AWeberAccount;
	'accounts.list': AWeberAccounts;
	'broadcasts.cancel': {
		/** The link to this resource. */
		self_link?: string | null;
	};
	'broadcasts.count': {
		/** The total broadcasts with the status. */
		total_size?: number | null;
	};
	'broadcasts.create': AWeberBroadcast;
	'broadcasts.delete': {
		/** AWeber accepted the call; it answered with no body. */
		success: true;
	};
	'broadcasts.get': AWeberBroadcast;
	'broadcasts.getStat': AWeberStat;
	'broadcasts.list': AWeberBroadcasts;
	'broadcasts.listClicks':
		| AWeberBroadcastClicks
		| AWeberBroadcastClicksDetailed;
	'broadcasts.listOpens': AWeberBroadcastOpens;
	'broadcasts.listStats': AWeberStats;
	'broadcasts.schedule': {
		/** The link to the broadcast resource. */
		self_link?: string | null;
	};
	'broadcasts.update': AWeberBroadcast;
	'campaigns.count': number;
	'campaigns.find': AWeberFindCampaigns;
	'campaigns.get': AWeberCampaign;
	'campaigns.list': AWeberListCampaigns;
	'customFields.create': {
		/** The new custom field's API URL, from AWeber's `Location` header. */
		location?: string | null;
	};
	'customFields.delete': {
		/** AWeber accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': AWeberCustomField;
	'customFields.list': AWeberCustomFields;
	'customFields.update': AWeberCustomField;
	'integrations.get': AWeberIntegration;
	'integrations.list': AWeberIntegrations;
	'landingPages.get': AWeberLandingPage;
	'landingPages.list': AWeberLandingPages;
	'lists.count': number;
	'lists.find': AWeberFindLists;
	'lists.get': AWeberList;
	'lists.list': AWeberLists;
	'lists.listTags': Array<string>;
	'purchases.create': {
		/** The URL AWeber returns in its `Location` header for the accepted purchase event. */
		location?: string | null;
	};
	'segments.get': AWeberSegment;
	'segments.list': AWeberSegments;
	'subscribers.count': number;
	'subscribers.countInAccount': number;
	'subscribers.create': {
		/** The new subscriber's API URL, from AWeber's `Location` header. */
		location?: string | null;
	};
	'subscribers.delete': {
		/** AWeber accepted the call; it answered with no body. */
		success: true;
	};
	'subscribers.deleteByEmail': {
		/** AWeber accepted the call; it answered with no body. */
		success: true;
	};
	'subscribers.find': AWeberFindSubscribers;
	'subscribers.findInAccount': AWeberFindSubscribersAccount;
	'subscribers.get': AWeberSubscriber & {
		/** The UUID (universally unique identifier) for the subscriber */
		uuid?: string | null;
	};
	'subscribers.list': AWeberSubscribers;
	'subscribers.listActivity': AWeberSubscriberGetActivity;
	'subscribers.move': {
		/** The moved subscriber's API URL on the destination list, from AWeber's `Location` header. */
		location?: string | null;
	};
	'subscribers.update': AWeberSubscriber;
	'subscribers.updateByEmail': AWeberSubscriber;
	'webFormSplitTests.get': AWeberWebformSplitTest;
	'webFormSplitTests.getComponent': AWeberWebformSplitTestComponent;
	'webFormSplitTests.list': AWeberWebFormSplitTests;
	'webFormSplitTests.listComponents': AWeberWebformSplitTestComponents;
	'webFormSplitTests.listForAccount': AWeberWebFormSplitTests;
	'webForms.get': AWeberWebform;
	'webForms.list': AWeberWebforms;
	'webForms.listForAccount': AWeberWebforms;
};
