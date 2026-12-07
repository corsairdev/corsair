// Generated from Google Discovery documents.
export type In_adsense_ContentAdsSettings = {
	size: string;
	type:
		| 'TYPE_UNSPECIFIED'
		| 'DISPLAY'
		| 'FEED'
		| 'ARTICLE'
		| 'MATCHED_CONTENT'
		| 'LINK';
};

export type GoogleAdSenseEndpointInputs = {
	'accounts.get': { name: string };
	'accounts.getAdBlockingRecoveryTag': { name: string };
	'accounts.list': { pageSize?: number; pageToken?: string };
	'accounts.listChildAccounts': {
		pageSize?: number;
		pageToken?: string;
		parent: string;
	};
	'adClients.get': { name: string };
	'adClients.getAdCode': { name: string };
	'adClients.list': { pageSize?: number; parent: string; pageToken?: string };
	'adUnits.create': {
		parent: string;
		body: {
			state: 'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED';
			contentAdsSettings: In_adsense_ContentAdsSettings;
			displayName: string;
		};
	};
	'adUnits.get': { name: string };
	'adUnits.getAdCode': { name: string };
	'adUnits.list': { pageSize?: number; pageToken?: string; parent: string };
	'adUnits.listLinkedCustomChannels': {
		pageToken?: string;
		pageSize?: number;
		parent: string;
	};
	'adUnits.patch': {
		updateMask?: string;
		name: string;
		body: {
			state: 'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED';
			contentAdsSettings: In_adsense_ContentAdsSettings;
			displayName: string;
		};
	};
	'alerts.list': { languageCode?: string; parent: string };
	'customChannels.create': {
		parent: string;
		body: { displayName: string; active?: boolean };
	};
	'customChannels.delete': { name: string };
	'customChannels.get': { name: string };
	'customChannels.list': {
		pageSize?: number;
		pageToken?: string;
		parent: string;
	};
	'customChannels.listLinkedAdUnits': {
		parent: string;
		pageToken?: string;
		pageSize?: number;
	};
	'customChannels.patch': {
		updateMask?: string;
		name: string;
		body: { displayName: string; active?: boolean };
	};
	'payments.list': { parent: string };
	'policyIssues.get': { name: string };
	'policyIssues.list': {
		parent: string;
		pageSize?: number;
		pageToken?: string;
	};
	'reports.generate': {
		metrics: Array<
			| 'METRIC_UNSPECIFIED'
			| 'PAGE_VIEWS'
			| 'AD_REQUESTS'
			| 'MATCHED_AD_REQUESTS'
			| 'TOTAL_IMPRESSIONS'
			| 'IMPRESSIONS'
			| 'INDIVIDUAL_AD_IMPRESSIONS'
			| 'CLICKS'
			| 'PAGE_VIEWS_SPAM_RATIO'
			| 'AD_REQUESTS_SPAM_RATIO'
			| 'MATCHED_AD_REQUESTS_SPAM_RATIO'
			| 'IMPRESSIONS_SPAM_RATIO'
			| 'INDIVIDUAL_AD_IMPRESSIONS_SPAM_RATIO'
			| 'CLICKS_SPAM_RATIO'
			| 'AD_REQUESTS_COVERAGE'
			| 'PAGE_VIEWS_CTR'
			| 'AD_REQUESTS_CTR'
			| 'MATCHED_AD_REQUESTS_CTR'
			| 'IMPRESSIONS_CTR'
			| 'INDIVIDUAL_AD_IMPRESSIONS_CTR'
			| 'ACTIVE_VIEW_MEASURABILITY'
			| 'ACTIVE_VIEW_VIEWABILITY'
			| 'ACTIVE_VIEW_TIME'
			| 'ESTIMATED_EARNINGS'
			| 'PAGE_VIEWS_RPM'
			| 'AD_REQUESTS_RPM'
			| 'MATCHED_AD_REQUESTS_RPM'
			| 'IMPRESSIONS_RPM'
			| 'INDIVIDUAL_AD_IMPRESSIONS_RPM'
			| 'COST_PER_CLICK'
			| 'ADS_PER_IMPRESSION'
			| 'TOTAL_EARNINGS'
			| 'WEBSEARCH_RESULT_PAGES'
			| 'FUNNEL_REQUESTS'
			| 'FUNNEL_IMPRESSIONS'
			| 'FUNNEL_CLICKS'
			| 'FUNNEL_RPM'
		>;
		'startDate.day'?: number;
		dimensions?: Array<
			| 'DIMENSION_UNSPECIFIED'
			| 'DATE'
			| 'WEEK'
			| 'MONTH'
			| 'ACCOUNT_NAME'
			| 'AD_CLIENT_ID'
			| 'HOSTED_AD_CLIENT_ID'
			| 'PRODUCT_NAME'
			| 'PRODUCT_CODE'
			| 'AD_UNIT_NAME'
			| 'AD_UNIT_ID'
			| 'AD_UNIT_SIZE_NAME'
			| 'AD_UNIT_SIZE_CODE'
			| 'CUSTOM_CHANNEL_NAME'
			| 'CUSTOM_CHANNEL_ID'
			| 'HOSTED_CUSTOM_CHANNEL_ID'
			| 'OWNED_SITE_DOMAIN_NAME'
			| 'OWNED_SITE_ID'
			| 'PAGE_URL'
			| 'URL_CHANNEL_NAME'
			| 'URL_CHANNEL_ID'
			| 'BUYER_NETWORK_NAME'
			| 'BUYER_NETWORK_ID'
			| 'BID_TYPE_NAME'
			| 'BID_TYPE_CODE'
			| 'CREATIVE_SIZE_NAME'
			| 'CREATIVE_SIZE_CODE'
			| 'DOMAIN_NAME'
			| 'DOMAIN_CODE'
			| 'COUNTRY_NAME'
			| 'COUNTRY_CODE'
			| 'PLATFORM_TYPE_NAME'
			| 'PLATFORM_TYPE_CODE'
			| 'TARGETING_TYPE_NAME'
			| 'TARGETING_TYPE_CODE'
			| 'TRAFFIC_SOURCE_NAME'
			| 'TRAFFIC_SOURCE_CODE'
			| 'CONTENT_PLATFORM_NAME'
			| 'CONTENT_PLATFORM_CODE'
			| 'AD_PLACEMENT_NAME'
			| 'AD_PLACEMENT_CODE'
			| 'REQUESTED_AD_TYPE_NAME'
			| 'REQUESTED_AD_TYPE_CODE'
			| 'SERVED_AD_TYPE_NAME'
			| 'SERVED_AD_TYPE_CODE'
			| 'AD_FORMAT_NAME'
			| 'AD_FORMAT_CODE'
			| 'CUSTOM_SEARCH_STYLE_NAME'
			| 'CUSTOM_SEARCH_STYLE_ID'
			| 'DOMAIN_REGISTRANT'
			| 'WEBSEARCH_QUERY_STRING'
			| 'OS_TYPE_NAME'
			| 'OS_TYPE_CODE'
			| 'BROWSER_TYPE_NAME'
			| 'BROWSER_TYPE_CODE'
			| 'WEBVIEW_TYPE_NAME'
			| 'WEBVIEW_TYPE_CODE'
		>;
		currencyCode?: string;
		'endDate.month'?: number;
		orderBy?: Array<string>;
		'startDate.month'?: number;
		account: string;
		filters?: Array<string>;
		limit?: number;
		dateRange?:
			| 'REPORTING_DATE_RANGE_UNSPECIFIED'
			| 'CUSTOM'
			| 'TODAY'
			| 'YESTERDAY'
			| 'MONTH_TO_DATE'
			| 'YEAR_TO_DATE'
			| 'LAST_7_DAYS'
			| 'LAST_30_DAYS';
		languageCode?: string;
		'endDate.year'?: number;
		'startDate.year'?: number;
		'endDate.day'?: number;
		reportingTimeZone?:
			| 'REPORTING_TIME_ZONE_UNSPECIFIED'
			| 'ACCOUNT_TIME_ZONE'
			| 'GOOGLE_TIME_ZONE';
	};
	'reports.generateCsv': {
		account: string;
		'endDate.day'?: number;
		orderBy?: Array<string>;
		'endDate.month'?: number;
		'endDate.year'?: number;
		languageCode?: string;
		'startDate.day'?: number;
		dateRange?:
			| 'REPORTING_DATE_RANGE_UNSPECIFIED'
			| 'CUSTOM'
			| 'TODAY'
			| 'YESTERDAY'
			| 'MONTH_TO_DATE'
			| 'YEAR_TO_DATE'
			| 'LAST_7_DAYS'
			| 'LAST_30_DAYS';
		metrics: Array<
			| 'METRIC_UNSPECIFIED'
			| 'PAGE_VIEWS'
			| 'AD_REQUESTS'
			| 'MATCHED_AD_REQUESTS'
			| 'TOTAL_IMPRESSIONS'
			| 'IMPRESSIONS'
			| 'INDIVIDUAL_AD_IMPRESSIONS'
			| 'CLICKS'
			| 'PAGE_VIEWS_SPAM_RATIO'
			| 'AD_REQUESTS_SPAM_RATIO'
			| 'MATCHED_AD_REQUESTS_SPAM_RATIO'
			| 'IMPRESSIONS_SPAM_RATIO'
			| 'INDIVIDUAL_AD_IMPRESSIONS_SPAM_RATIO'
			| 'CLICKS_SPAM_RATIO'
			| 'AD_REQUESTS_COVERAGE'
			| 'PAGE_VIEWS_CTR'
			| 'AD_REQUESTS_CTR'
			| 'MATCHED_AD_REQUESTS_CTR'
			| 'IMPRESSIONS_CTR'
			| 'INDIVIDUAL_AD_IMPRESSIONS_CTR'
			| 'ACTIVE_VIEW_MEASURABILITY'
			| 'ACTIVE_VIEW_VIEWABILITY'
			| 'ACTIVE_VIEW_TIME'
			| 'ESTIMATED_EARNINGS'
			| 'PAGE_VIEWS_RPM'
			| 'AD_REQUESTS_RPM'
			| 'MATCHED_AD_REQUESTS_RPM'
			| 'IMPRESSIONS_RPM'
			| 'INDIVIDUAL_AD_IMPRESSIONS_RPM'
			| 'COST_PER_CLICK'
			| 'ADS_PER_IMPRESSION'
			| 'TOTAL_EARNINGS'
			| 'WEBSEARCH_RESULT_PAGES'
			| 'FUNNEL_REQUESTS'
			| 'FUNNEL_IMPRESSIONS'
			| 'FUNNEL_CLICKS'
			| 'FUNNEL_RPM'
		>;
		'startDate.month'?: number;
		reportingTimeZone?:
			| 'REPORTING_TIME_ZONE_UNSPECIFIED'
			| 'ACCOUNT_TIME_ZONE'
			| 'GOOGLE_TIME_ZONE';
		dimensions?: Array<
			| 'DIMENSION_UNSPECIFIED'
			| 'DATE'
			| 'WEEK'
			| 'MONTH'
			| 'ACCOUNT_NAME'
			| 'AD_CLIENT_ID'
			| 'HOSTED_AD_CLIENT_ID'
			| 'PRODUCT_NAME'
			| 'PRODUCT_CODE'
			| 'AD_UNIT_NAME'
			| 'AD_UNIT_ID'
			| 'AD_UNIT_SIZE_NAME'
			| 'AD_UNIT_SIZE_CODE'
			| 'CUSTOM_CHANNEL_NAME'
			| 'CUSTOM_CHANNEL_ID'
			| 'HOSTED_CUSTOM_CHANNEL_ID'
			| 'OWNED_SITE_DOMAIN_NAME'
			| 'OWNED_SITE_ID'
			| 'PAGE_URL'
			| 'URL_CHANNEL_NAME'
			| 'URL_CHANNEL_ID'
			| 'BUYER_NETWORK_NAME'
			| 'BUYER_NETWORK_ID'
			| 'BID_TYPE_NAME'
			| 'BID_TYPE_CODE'
			| 'CREATIVE_SIZE_NAME'
			| 'CREATIVE_SIZE_CODE'
			| 'DOMAIN_NAME'
			| 'DOMAIN_CODE'
			| 'COUNTRY_NAME'
			| 'COUNTRY_CODE'
			| 'PLATFORM_TYPE_NAME'
			| 'PLATFORM_TYPE_CODE'
			| 'TARGETING_TYPE_NAME'
			| 'TARGETING_TYPE_CODE'
			| 'TRAFFIC_SOURCE_NAME'
			| 'TRAFFIC_SOURCE_CODE'
			| 'CONTENT_PLATFORM_NAME'
			| 'CONTENT_PLATFORM_CODE'
			| 'AD_PLACEMENT_NAME'
			| 'AD_PLACEMENT_CODE'
			| 'REQUESTED_AD_TYPE_NAME'
			| 'REQUESTED_AD_TYPE_CODE'
			| 'SERVED_AD_TYPE_NAME'
			| 'SERVED_AD_TYPE_CODE'
			| 'AD_FORMAT_NAME'
			| 'AD_FORMAT_CODE'
			| 'CUSTOM_SEARCH_STYLE_NAME'
			| 'CUSTOM_SEARCH_STYLE_ID'
			| 'DOMAIN_REGISTRANT'
			| 'WEBSEARCH_QUERY_STRING'
			| 'OS_TYPE_NAME'
			| 'OS_TYPE_CODE'
			| 'BROWSER_TYPE_NAME'
			| 'BROWSER_TYPE_CODE'
			| 'WEBVIEW_TYPE_NAME'
			| 'WEBVIEW_TYPE_CODE'
		>;
		currencyCode?: string;
		'startDate.year'?: number;
		filters?: Array<string>;
		limit?: number;
	};
	'reports.getSaved': { name: string };
	'savedReports.generate': {
		'endDate.month'?: number;
		languageCode?: string;
		currencyCode?: string;
		dateRange?:
			| 'REPORTING_DATE_RANGE_UNSPECIFIED'
			| 'CUSTOM'
			| 'TODAY'
			| 'YESTERDAY'
			| 'MONTH_TO_DATE'
			| 'YEAR_TO_DATE'
			| 'LAST_7_DAYS'
			| 'LAST_30_DAYS';
		reportingTimeZone?:
			| 'REPORTING_TIME_ZONE_UNSPECIFIED'
			| 'ACCOUNT_TIME_ZONE'
			| 'GOOGLE_TIME_ZONE';
		'endDate.year'?: number;
		'startDate.month'?: number;
		'startDate.year'?: number;
		name: string;
		'endDate.day'?: number;
		'startDate.day'?: number;
	};
	'savedReports.generateCsv': {
		'startDate.day'?: number;
		name: string;
		'startDate.year'?: number;
		'endDate.day'?: number;
		'endDate.year'?: number;
		'startDate.month'?: number;
		languageCode?: string;
		currencyCode?: string;
		reportingTimeZone?:
			| 'REPORTING_TIME_ZONE_UNSPECIFIED'
			| 'ACCOUNT_TIME_ZONE'
			| 'GOOGLE_TIME_ZONE';
		dateRange?:
			| 'REPORTING_DATE_RANGE_UNSPECIFIED'
			| 'CUSTOM'
			| 'TODAY'
			| 'YESTERDAY'
			| 'MONTH_TO_DATE'
			| 'YEAR_TO_DATE'
			| 'LAST_7_DAYS'
			| 'LAST_30_DAYS';
		'endDate.month'?: number;
	};
	'savedReports.list': {
		pageToken?: string;
		pageSize?: number;
		parent: string;
	};
	'sites.get': { name: string };
	'sites.list': { parent: string; pageSize?: number; pageToken?: string };
	'urlChannels.get': { name: string };
	'urlChannels.list': { pageSize?: number; parent: string; pageToken?: string };
};

export type Out_adsense_Account = {
	pendingTasks?: Array<string | null> | null;
	timeZone?: Out_adsense_TimeZone | null;
	name?: string | null;
	state?: string | null;
	premium?: boolean | null;
	displayName?: string | null;
	createTime?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_AdBlockingRecoveryTag = {
	tag?: string | null;
	errorProtectionCode?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_AdClient = {
	name?: string | null;
	productCode?: string | null;
	reportingDimensionId?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_AdClientAdCode = {
	adCode?: string | null;
	ampHead?: string | null;
	ampBody?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_AdUnit = {
	state?: string | null;
	contentAdsSettings?: Out_adsense_ContentAdsSettings | null;
	name?: string | null;
	reportingDimensionId?: string | null;
	displayName?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_AdUnitAdCode = {
	adCode?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_Alert = {
	type?: string | null;
	severity?: string | null;
	name?: string | null;
	message?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_Cell = {
	value?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_ContentAdsSettings = {
	size?: string | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_CustomChannel = {
	displayName?: string | null;
	name?: string | null;
	reportingDimensionId?: string | null;
	active?: boolean | null;
	[key: string]: unknown;
};
export type Out_adsense_Date = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
	[key: string]: unknown;
};
export type Out_adsense_Empty = { [key: string]: unknown };
export type Out_adsense_Header = {
	type?: string | null;
	currencyCode?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_ListAccountsResponse = {
	nextPageToken?: string | null;
	accounts?: Array<Out_adsense_Account | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListAdClientsResponse = {
	nextPageToken?: string | null;
	adClients?: Array<Out_adsense_AdClient | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListAdUnitsResponse = {
	adUnits?: Array<Out_adsense_AdUnit | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_ListAlertsResponse = {
	alerts?: Array<Out_adsense_Alert | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListChildAccountsResponse = {
	nextPageToken?: string | null;
	accounts?: Array<Out_adsense_Account | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListCustomChannelsResponse = {
	customChannels?: Array<Out_adsense_CustomChannel | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_ListLinkedAdUnitsResponse = {
	nextPageToken?: string | null;
	adUnits?: Array<Out_adsense_AdUnit | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListLinkedCustomChannelsResponse = {
	nextPageToken?: string | null;
	customChannels?: Array<Out_adsense_CustomChannel | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListPaymentsResponse = {
	payments?: Array<Out_adsense_Payment | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListPolicyIssuesResponse = {
	policyIssues?: Array<Out_adsense_PolicyIssue | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_ListSavedReportsResponse = {
	savedReports?: Array<Out_adsense_SavedReport | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_ListSitesResponse = {
	nextPageToken?: string | null;
	sites?: Array<Out_adsense_Site | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_ListUrlChannelsResponse = {
	urlChannels?: Array<Out_adsense_UrlChannel | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_Payment = {
	name?: string | null;
	date?: Out_adsense_Date | null;
	amount?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_PolicyIssue = {
	adRequestCount?: string | null;
	lastDetectedDate?: Out_adsense_Date | null;
	firstDetectedDate?: Out_adsense_Date | null;
	action?: string | null;
	entityType?: string | null;
	policyTopics?: Array<Out_adsense_PolicyTopic | null> | null;
	uri?: string | null;
	name?: string | null;
	warningEscalationDate?: Out_adsense_Date | null;
	siteSection?: string | null;
	site?: string | null;
	adClients?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_PolicyTopic = {
	topic?: string | null;
	type?: string | null;
	mustFix?: boolean | null;
	[key: string]: unknown;
};
export type Out_adsense_ReportResult = {
	totals?: Out_adsense_Row | null;
	totalMatchedRows?: string | null;
	warnings?: Array<string | null> | null;
	averages?: Out_adsense_Row | null;
	headers?: Array<Out_adsense_Header | null> | null;
	endDate?: Out_adsense_Date | null;
	startDate?: Out_adsense_Date | null;
	rows?: Array<Out_adsense_Row | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_Row = {
	cells?: Array<Out_adsense_Cell | null> | null;
	[key: string]: unknown;
};
export type Out_adsense_SavedReport = {
	name?: string | null;
	title?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_Site = {
	name?: string | null;
	domain?: string | null;
	autoAdsEnabled?: boolean | null;
	reportingDimensionId?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_TimeZone = {
	id?: string | null;
	version?: string | null;
	[key: string]: unknown;
};
export type Out_adsense_UrlChannel = {
	name?: string | null;
	reportingDimensionId?: string | null;
	uriPattern?: string | null;
	[key: string]: unknown;
};

export type GoogleAdSenseEndpointOutputs = {
	'accounts.get': Out_adsense_Account | null;
	'accounts.getAdBlockingRecoveryTag': Out_adsense_AdBlockingRecoveryTag | null;
	'accounts.list': Out_adsense_ListAccountsResponse | null;
	'accounts.listChildAccounts': Out_adsense_ListChildAccountsResponse | null;
	'adClients.get': Out_adsense_AdClient | null;
	'adClients.getAdCode': Out_adsense_AdClientAdCode | null;
	'adClients.list': Out_adsense_ListAdClientsResponse | null;
	'adUnits.create': Out_adsense_AdUnit | null;
	'adUnits.get': Out_adsense_AdUnit | null;
	'adUnits.getAdCode': Out_adsense_AdUnitAdCode | null;
	'adUnits.list': Out_adsense_ListAdUnitsResponse | null;
	'adUnits.listLinkedCustomChannels': Out_adsense_ListLinkedCustomChannelsResponse | null;
	'adUnits.patch': Out_adsense_AdUnit | null;
	'alerts.list': Out_adsense_ListAlertsResponse | null;
	'customChannels.create': Out_adsense_CustomChannel | null;
	'customChannels.delete': Out_adsense_Empty;
	'customChannels.get': Out_adsense_CustomChannel | null;
	'customChannels.list': Out_adsense_ListCustomChannelsResponse | null;
	'customChannels.listLinkedAdUnits': Out_adsense_ListLinkedAdUnitsResponse | null;
	'customChannels.patch': Out_adsense_CustomChannel | null;
	'payments.list': Out_adsense_ListPaymentsResponse | null;
	'policyIssues.get': Out_adsense_PolicyIssue | null;
	'policyIssues.list': Out_adsense_ListPolicyIssuesResponse | null;
	'reports.generate': Out_adsense_ReportResult | null;
	'reports.generateCsv': {
		base64: string | null;
		contentType: string | null;
		[key: string]: unknown;
	} | null;
	'reports.getSaved': Out_adsense_SavedReport | null;
	'savedReports.generate': Out_adsense_ReportResult | null;
	'savedReports.generateCsv': {
		base64: string | null;
		contentType: string | null;
		[key: string]: unknown;
	} | null;
	'savedReports.list': Out_adsense_ListSavedReportsResponse | null;
	'sites.get': Out_adsense_Site | null;
	'sites.list': Out_adsense_ListSitesResponse | null;
	'urlChannels.get': Out_adsense_UrlChannel | null;
	'urlChannels.list': Out_adsense_ListUrlChannelsResponse | null;
};

export type OperationId = keyof GoogleAdSenseEndpointInputs;
export {
	inputSchemas as GoogleAdSenseEndpointInputSchemas,
	outputSchemas as GoogleAdSenseEndpointOutputSchemas,
} from './schemas';
