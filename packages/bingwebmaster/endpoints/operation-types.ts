// Generated from Bingwebmaster's OpenAPI spec (https://learn.microsoft.com/en-us/dotnet/api/microsoft.bing.webmaster.api.interfaces.iwebmasterapi?view=bing-webmaster-dotnet,
// fetched 2026-12-08); bingwebmaster-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BingwebmasterJsonValue =
	| null
	| boolean
	| number
	| string
	| BingwebmasterJsonValue[]
	| { [key: string]: BingwebmasterJsonValue | undefined };

export const BINGWEBMASTER_OPERATION_IDS = [
	'analytics.listPageQueries',
	'analytics.listPages',
	'analytics.listQueries',
	'analytics.listQueryPageDetails',
	'analytics.listQueryPages',
	'analytics.listQueryTraffic',
	'analytics.listRankAndTraffic',
	'blockedUrls.create',
	'blockedUrls.delete',
	'content.getSubmissionQuota',
	'content.submit',
	'crawlIssues.list',
	'crawlSettings.update',
	'crawlStats.list',
	'deepLinks.get',
	'deepLinks.list',
	'feeds.delete',
	'feeds.get',
	'feeds.list',
	'feeds.submit',
	'links.listCounts',
	'links.listForUrl',
	'queryParameters.create',
	'queryParameters.delete',
	'queryParameters.list',
	'queryParameters.update',
	'siteRoles.grant',
	'siteRoles.list',
	'siteRoles.revoke',
	'sites.create',
	'sites.delete',
	'sites.list',
	'urls.get',
	'urls.getSubmissionQuota',
	'urls.getTraffic',
	'urls.listChildTraffic',
	'urls.listChildren',
	'urls.submit',
	'urls.submitMany',
] as const;

export type BingwebmasterOperationId =
	(typeof BINGWEBMASTER_OPERATION_IDS)[number];

export type BingwebmasterOperationInputs = {
	'analytics.listPageQueries': {
		siteUrl: string;
		page: string;
	};
	'analytics.listPages': {
		siteUrl: string;
	};
	'analytics.listQueries': {
		siteUrl: string;
	};
	'analytics.listQueryPageDetails': {
		siteUrl: string;
		query: string;
		page: string;
	};
	'analytics.listQueryPages': {
		siteUrl: string;
		query: string;
	};
	'analytics.listQueryTraffic': {
		siteUrl: string;
		query: string;
	};
	'analytics.listRankAndTraffic': {
		siteUrl: string;
	};
	'blockedUrls.create': {
		siteUrl: string;
		blockedUrl: {
			__type?: string;
			Date: string;
			EntityType: number;
			RequestType: number;
			Url: string;
		};
	};
	'blockedUrls.delete': {
		siteUrl: string;
		blockedUrl: {
			__type?: string;
			Date: string;
			EntityType: number;
			RequestType: number;
			Url: string;
		};
	};
	'content.getSubmissionQuota': {
		siteUrl: string;
	};
	'content.submit': {
		siteUrl: string;
		url: string;
		httpMessage: string;
		structuredData: string;
		dynamicServing: string;
	};
	'crawlIssues.list': {
		siteUrl: string;
	};
	'crawlSettings.update': {
		siteUrl: string;
		crawlSettings: {
			__type?: string;
			AjaxEnabled: boolean;
			CrawlRate: Array<number>;
		};
	};
	'crawlStats.list': {
		siteUrl: string;
	};
	'deepLinks.get': {
		siteUrl: string;
		url: string;
	};
	'deepLinks.list': {
		siteUrl: string;
	};
	'feeds.delete': {
		siteUrl: string;
		feedUrl: string;
	};
	'feeds.get': {
		siteUrl: string;
		feedUrl: string;
	};
	'feeds.list': {
		siteUrl: string;
	};
	'feeds.submit': {
		siteUrl: string;
		feedUrl: string;
	};
	'links.listCounts': {
		siteUrl: string;
		page: number;
	};
	'links.listForUrl': {
		siteUrl: string;
		link: string;
		page: number;
	};
	'queryParameters.create': {
		siteUrl: string;
		queryParameter: string;
	};
	'queryParameters.delete': {
		siteUrl: string;
		queryParameter: string;
	};
	'queryParameters.list': {
		siteUrl: string;
	};
	'queryParameters.update': {
		siteUrl: string;
		queryParameter: string;
		isEnabled: boolean;
	};
	'siteRoles.grant': {
		siteUrl: string;
		delegatedUrl: string;
		userEmail: string;
		authenticationCode: string;
		isAdministrator: boolean;
		isReadOnly: boolean;
	};
	'siteRoles.list': {
		siteUrl: string;
		includeAllSubdomains: boolean;
	};
	'siteRoles.revoke': {
		siteUrl: string;
		siteRole: {
			__type?: string;
			Date: string;
			DelegatedCode: string;
			DelegatedCodeOwnerEmail: string;
			DelegatorEmail: string;
			Email: string;
			Expired: boolean;
			Role: number;
			Site: string;
			VerificationSite: string;
		};
	};
	'sites.create': {
		siteUrl: string;
	};
	'sites.delete': {
		siteUrl: string;
	};
	'sites.list': Record<string, never>;
	'urls.get': {
		siteUrl: string;
		url: string;
	};
	'urls.getSubmissionQuota': {
		siteUrl: string;
	};
	'urls.getTraffic': {
		siteUrl: string;
		url: string;
	};
	'urls.listChildTraffic': {
		siteUrl: string;
		url: string;
		page: number;
	};
	'urls.listChildren': {
		siteUrl: string;
		url: string;
		page: number;
		filterProperties: {
			__type?: string;
			CrawlDateFilter: number;
			DiscoveredDateFilter: number;
			DocFlagsFilters: number;
			HttpCodeFilters: number;
		};
	};
	'urls.submit': {
		siteUrl: string;
		url: string;
	};
	'urls.submitMany': {
		siteUrl: string;
		urlList: Array<string>;
	};
};

export type BingwebmasterOperationOutputs = {
	'analytics.listPageQueries': {
		d?: Array<{
			__type?: string | null;
			AvgClickPosition?: number | null;
			AvgImpressionPosition?: number | null;
			Clicks?: number | null;
			Date?: string | null;
			Impressions?: number | null;
			Query?: string | null;
		}> | null;
	};
	'analytics.listPages': {
		d?: Array<{
			__type?: string | null;
			AvgClickPosition?: number | null;
			AvgImpressionPosition?: number | null;
			Clicks?: number | null;
			Date?: string | null;
			Impressions?: number | null;
			Query?: string | null;
		}> | null;
	};
	'analytics.listQueries': {
		d?: Array<{
			__type?: string | null;
			AvgClickPosition?: number | null;
			AvgImpressionPosition?: number | null;
			Clicks?: number | null;
			Date?: string | null;
			Impressions?: number | null;
			Query?: string | null;
		}> | null;
	};
	'analytics.listQueryPageDetails': {
		d?: Array<{
			__type?: string | null;
			Clicks?: number | null;
			Date?: string | null;
			Impressions?: number | null;
			Position?: number | null;
		}> | null;
	};
	'analytics.listQueryPages': {
		d?: Array<{
			__type?: string | null;
			AvgClickPosition?: number | null;
			AvgImpressionPosition?: number | null;
			Clicks?: number | null;
			Date?: string | null;
			Impressions?: number | null;
			Query?: string | null;
		}> | null;
	};
	'analytics.listQueryTraffic': {
		d?: Array<{
			__type?: string | null;
			Clicks?: number | null;
			Date?: string | null;
			Impressions?: number | null;
		}> | null;
	};
	'analytics.listRankAndTraffic': {
		d?: Array<{
			__type?: string | null;
			Clicks?: number | null;
			Date?: string | null;
			Impressions?: number | null;
		}> | null;
	};
	'blockedUrls.create': {
		d?: BingwebmasterJsonValue | null;
	};
	'blockedUrls.delete': {
		d?: BingwebmasterJsonValue | null;
	};
	'content.getSubmissionQuota': {
		d?: {
			__type?: string | null;
			DailyQuota?: number | null;
			MonthlyQuota?: number | null;
		} | null;
	};
	'content.submit': {
		d?: BingwebmasterJsonValue | null;
	};
	'crawlIssues.list': {
		d?: Array<{
			__type?: string | null;
			HttpCode?: number | null;
			Issues?: number | null;
			Url?: string | null;
			InLinks?: number | null;
		}> | null;
	};
	'crawlSettings.update': {
		d?: BingwebmasterJsonValue | null;
	};
	'crawlStats.list': {
		d?: Array<{
			__type?: string | null;
			AllOtherCodes?: number | null;
			BlockedByRobotsTxt?: number | null;
			Code2xx?: number | null;
			Code301?: number | null;
			Code302?: number | null;
			Code4xx?: number | null;
			Code5xx?: number | null;
			ContainsMalware?: number | null;
			CrawlErrors?: number | null;
			CrawledPages?: number | null;
			Date?: string | null;
			InIndex?: number | null;
			InLinks?: number | null;
		}> | null;
	};
	'deepLinks.get': {
		d?: Array<{
			__type?: string | null;
			Position?: number | null;
			Title?: string | null;
			Url?: string | null;
			Weight?: number | null;
		}> | null;
	};
	'deepLinks.list': {
		d?: Array<{
			__type?: string | null;
			Impressions?: number | null;
			Url?: string | null;
		}> | null;
	};
	'feeds.delete': {
		d?: BingwebmasterJsonValue | null;
	};
	'feeds.get': {
		d?: Array<{
			__type?: string | null;
			Compressed?: boolean | null;
			FileSize?: number | null;
			LastCrawled?: string | null;
			Status?: string | null;
			Submitted?: string | null;
			Type?: string | null;
			Url?: string | null;
			UrlCount?: number | null;
		}> | null;
	};
	'feeds.list': {
		d?: Array<{
			__type?: string | null;
			Compressed?: boolean | null;
			FileSize?: number | null;
			LastCrawled?: string | null;
			Status?: string | null;
			Submitted?: string | null;
			Type?: string | null;
			Url?: string | null;
			UrlCount?: number | null;
		}> | null;
	};
	'feeds.submit': {
		d?: BingwebmasterJsonValue | null;
	};
	'links.listCounts': {
		d?: {
			__type?: string | null;
			Links?: Array<{
				__type?: string | null;
				Count?: number | null;
				Url?: string | null;
			}> | null;
			TotalPages?: number | null;
		} | null;
	};
	'links.listForUrl': {
		d?: {
			__type?: string | null;
			Details?: Array<{
				__type?: string | null;
				AnchorText?: string | null;
				Url?: string | null;
			}> | null;
			TotalPages?: number | null;
		} | null;
	};
	'queryParameters.create': {
		d?: BingwebmasterJsonValue | null;
	};
	'queryParameters.delete': {
		d?: BingwebmasterJsonValue | null;
	};
	'queryParameters.list': {
		d?: Array<{
			__type?: string | null;
			Date?: string | null;
			IsEnabled?: boolean | null;
			Parameter?: string | null;
			Source?: number | null;
		}> | null;
	};
	'queryParameters.update': {
		d?: BingwebmasterJsonValue | null;
	};
	'siteRoles.grant': {
		d?: BingwebmasterJsonValue | null;
	};
	'siteRoles.list': {
		d?: Array<{
			__type?: string | null;
			Date?: string | null;
			DelegatedCode?: string | null;
			DelegatedCodeOwnerEmail?: string | null;
			DelegatorEmail?: string | null;
			Email?: string | null;
			Expired?: boolean | null;
			Role?: number | null;
			Site?: string | null;
			VerificationSite?: string | null;
		}> | null;
	};
	'siteRoles.revoke': {
		d?: BingwebmasterJsonValue | null;
	};
	'sites.create': {
		d?: BingwebmasterJsonValue | null;
	};
	'sites.delete': {
		d?: BingwebmasterJsonValue | null;
	};
	'sites.list': {
		d?: Array<{
			__type?: string | null;
			AuthenticationCode?: string | null;
			DnsVerificationCode?: string | null;
			IsVerified?: boolean | null;
			Url?: string | null;
		}> | null;
	};
	'urls.get': {
		d?: {
			__type?: string | null;
			AnchorCount?: number | null;
			DiscoveryDate?: string | null;
			DocumentSize?: number | null;
			HttpStatus?: number | null;
			IsPage?: boolean | null;
			LastCrawledDate?: string | null;
			TotalChildUrlCount?: number | null;
			Url?: string | null;
		} | null;
	};
	'urls.getSubmissionQuota': {
		d?: {
			__type?: string | null;
			DailyQuota?: number | null;
			MonthlyQuota?: number | null;
		} | null;
	};
	'urls.getTraffic': {
		d?: {
			__type?: string | null;
			Clicks?: number | null;
			Impressions?: number | null;
			IsPage?: boolean | null;
			Url?: string | null;
		} | null;
	};
	'urls.listChildTraffic': {
		d?: Array<{
			__type?: string | null;
			Clicks?: number | null;
			Impressions?: number | null;
			IsPage?: boolean | null;
			Url?: string | null;
		}> | null;
	};
	'urls.listChildren': {
		d?: Array<{
			__type?: string | null;
			AnchorCount?: number | null;
			DiscoveryDate?: string | null;
			DocumentSize?: number | null;
			HttpStatus?: number | null;
			IsPage?: boolean | null;
			LastCrawledDate?: string | null;
			TotalChildUrlCount?: number | null;
			Url?: string | null;
		}> | null;
	};
	'urls.submit': {
		d?: BingwebmasterJsonValue | null;
	};
	'urls.submitMany': {
		d?: BingwebmasterJsonValue | null;
	};
};
