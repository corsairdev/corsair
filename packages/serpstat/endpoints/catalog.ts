// Generated with endpoints/operation-types.ts from Serpstat's API reference:
// one entry per operation in serpstat-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { serpstatSchemaEntry } from './openapi-schema';
import { createSerpstatOperation as op } from './operations';

export const serpstatEndpointsNested = {
	aiOverviews: {
		getSummary: op('aiOverviews.getSummary'),
		listBrandOpportunities: op('aiOverviews.listBrandOpportunities'),
	},
	backlinks: {
		getChangesHistory: op('backlinks.getChangesHistory'),
		getIntersectionSummary: op('backlinks.getIntersectionSummary'),
		getRankDistribution: op('backlinks.getRankDistribution'),
		getSummary: op('backlinks.getSummary'),
		getTldDistribution: op('backlinks.getTldDistribution'),
		getTopAnchors: op('backlinks.getTopAnchors'),
		listAnchors: op('backlinks.listAnchors'),
		listIntersection: op('backlinks.listIntersection'),
		listLost: op('backlinks.listLost'),
		listLostOutlinks: op('backlinks.listLostOutlinks'),
		listNew: op('backlinks.listNew'),
		listOutDomains: op('backlinks.listOutDomains'),
		listOutThreatLinks: op('backlinks.listOutThreatLinks'),
		listOutThreats: op('backlinks.listOutThreats'),
		listOutlinks: op('backlinks.listOutlinks'),
		listRedirectedDomains: op('backlinks.listRedirectedDomains'),
		listReferringDomains: op('backlinks.listReferringDomains'),
		listThreatLinks: op('backlinks.listThreatLinks'),
		listThreats: op('backlinks.listThreats'),
		listTopPages: op('backlinks.listTopPages'),
	},
	categories: {
		list: op('categories.list'),
		listTopDomains: op('categories.listTopDomains'),
	},
	classification: {
		addTask: op('classification.addTask'),
		getTask: op('classification.getTask'),
		listTasks: op('classification.listTasks'),
	},
	credits: {
		getAuditStats: op('credits.getAuditStats'),
		getStats: op('credits.getStats'),
	},
	domains: {
		exportPositions: op('domains.exportPositions'),
		getHistory: op('domains.getHistory'),
		getInfo: op('domains.getInfo'),
		getRatings: op('domains.getRatings'),
		getRegionsCount: op('domains.getRegionsCount'),
		getRegionsTraffic: op('domains.getRegionsTraffic'),
		listAdKeywords: op('domains.listAdKeywords'),
		listAdsCompetitors: op('domains.listAdsCompetitors'),
		listCommonKeywords: op('domains.listCommonKeywords'),
		listCompetitors: op('domains.listCompetitors'),
		listKeywords: op('domains.listKeywords'),
		listKeywordsByLanguage: op('domains.listKeywordsByLanguage'),
		listTopUrls: op('domains.listTopUrls'),
		listUniqueKeywords: op('domains.listUniqueKeywords'),
		listUrls: op('domains.listUrls'),
	},
	keywords: {
		exportPhrase: op('keywords.exportPhrase'),
		exportSuggestions: op('keywords.exportSuggestions'),
		getFullTop: op('keywords.getFullTop'),
		getInfo: op('keywords.getInfo'),
		getTop: op('keywords.getTop'),
		getTrends: op('keywords.getTrends'),
		list: op('keywords.list'),
		listAdKeywords: op('keywords.listAdKeywords'),
		listAdsCompetitors: op('keywords.listAdsCompetitors'),
		listCompetitors: op('keywords.listCompetitors'),
		listRelated: op('keywords.listRelated'),
		listSuggestions: op('keywords.listSuggestions'),
		listTopUrls: op('keywords.listTopUrls'),
	},
	serp: {
		getRealtime: op('serp.getRealtime'),
	},
	urls: {
		getTrafficSummary: op('urls.getTrafficSummary'),
		listCompetitors: op('urls.listCompetitors'),
		listKeywords: op('urls.listKeywords'),
		listMissingKeywords: op('urls.listMissingKeywords'),
	},
	volumeChecker: {
		addTask: op('volumeChecker.addTask'),
		getTaskResult: op('volumeChecker.getTaskResult'),
		getTaskStatus: op('volumeChecker.getTaskStatus'),
	},
} as const;

export const serpstatEndpointSchemas = {
	'aiOverviews.getSummary': serpstatSchemaEntry('aiOverviews.getSummary'),
	'aiOverviews.listBrandOpportunities': serpstatSchemaEntry(
		'aiOverviews.listBrandOpportunities',
	),
	'backlinks.getChangesHistory': serpstatSchemaEntry(
		'backlinks.getChangesHistory',
	),
	'backlinks.getIntersectionSummary': serpstatSchemaEntry(
		'backlinks.getIntersectionSummary',
	),
	'backlinks.getRankDistribution': serpstatSchemaEntry(
		'backlinks.getRankDistribution',
	),
	'backlinks.getSummary': serpstatSchemaEntry('backlinks.getSummary'),
	'backlinks.getTldDistribution': serpstatSchemaEntry(
		'backlinks.getTldDistribution',
	),
	'backlinks.getTopAnchors': serpstatSchemaEntry('backlinks.getTopAnchors'),
	'backlinks.listAnchors': serpstatSchemaEntry('backlinks.listAnchors'),
	'backlinks.listIntersection': serpstatSchemaEntry(
		'backlinks.listIntersection',
	),
	'backlinks.listLost': serpstatSchemaEntry('backlinks.listLost'),
	'backlinks.listLostOutlinks': serpstatSchemaEntry(
		'backlinks.listLostOutlinks',
	),
	'backlinks.listNew': serpstatSchemaEntry('backlinks.listNew'),
	'backlinks.listOutDomains': serpstatSchemaEntry('backlinks.listOutDomains'),
	'backlinks.listOutThreatLinks': serpstatSchemaEntry(
		'backlinks.listOutThreatLinks',
	),
	'backlinks.listOutThreats': serpstatSchemaEntry('backlinks.listOutThreats'),
	'backlinks.listOutlinks': serpstatSchemaEntry('backlinks.listOutlinks'),
	'backlinks.listRedirectedDomains': serpstatSchemaEntry(
		'backlinks.listRedirectedDomains',
	),
	'backlinks.listReferringDomains': serpstatSchemaEntry(
		'backlinks.listReferringDomains',
	),
	'backlinks.listThreatLinks': serpstatSchemaEntry('backlinks.listThreatLinks'),
	'backlinks.listThreats': serpstatSchemaEntry('backlinks.listThreats'),
	'backlinks.listTopPages': serpstatSchemaEntry('backlinks.listTopPages'),
	'categories.list': serpstatSchemaEntry('categories.list'),
	'categories.listTopDomains': serpstatSchemaEntry('categories.listTopDomains'),
	'classification.addTask': serpstatSchemaEntry('classification.addTask'),
	'classification.getTask': serpstatSchemaEntry('classification.getTask'),
	'classification.listTasks': serpstatSchemaEntry('classification.listTasks'),
	'credits.getAuditStats': serpstatSchemaEntry('credits.getAuditStats'),
	'credits.getStats': serpstatSchemaEntry('credits.getStats'),
	'domains.exportPositions': serpstatSchemaEntry('domains.exportPositions'),
	'domains.getHistory': serpstatSchemaEntry('domains.getHistory'),
	'domains.getInfo': serpstatSchemaEntry('domains.getInfo'),
	'domains.getRatings': serpstatSchemaEntry('domains.getRatings'),
	'domains.getRegionsCount': serpstatSchemaEntry('domains.getRegionsCount'),
	'domains.getRegionsTraffic': serpstatSchemaEntry('domains.getRegionsTraffic'),
	'domains.listAdKeywords': serpstatSchemaEntry('domains.listAdKeywords'),
	'domains.listAdsCompetitors': serpstatSchemaEntry(
		'domains.listAdsCompetitors',
	),
	'domains.listCommonKeywords': serpstatSchemaEntry(
		'domains.listCommonKeywords',
	),
	'domains.listCompetitors': serpstatSchemaEntry('domains.listCompetitors'),
	'domains.listKeywords': serpstatSchemaEntry('domains.listKeywords'),
	'domains.listKeywordsByLanguage': serpstatSchemaEntry(
		'domains.listKeywordsByLanguage',
	),
	'domains.listTopUrls': serpstatSchemaEntry('domains.listTopUrls'),
	'domains.listUniqueKeywords': serpstatSchemaEntry(
		'domains.listUniqueKeywords',
	),
	'domains.listUrls': serpstatSchemaEntry('domains.listUrls'),
	'keywords.exportPhrase': serpstatSchemaEntry('keywords.exportPhrase'),
	'keywords.exportSuggestions': serpstatSchemaEntry(
		'keywords.exportSuggestions',
	),
	'keywords.getFullTop': serpstatSchemaEntry('keywords.getFullTop'),
	'keywords.getInfo': serpstatSchemaEntry('keywords.getInfo'),
	'keywords.getTop': serpstatSchemaEntry('keywords.getTop'),
	'keywords.getTrends': serpstatSchemaEntry('keywords.getTrends'),
	'keywords.list': serpstatSchemaEntry('keywords.list'),
	'keywords.listAdKeywords': serpstatSchemaEntry('keywords.listAdKeywords'),
	'keywords.listAdsCompetitors': serpstatSchemaEntry(
		'keywords.listAdsCompetitors',
	),
	'keywords.listCompetitors': serpstatSchemaEntry('keywords.listCompetitors'),
	'keywords.listRelated': serpstatSchemaEntry('keywords.listRelated'),
	'keywords.listSuggestions': serpstatSchemaEntry('keywords.listSuggestions'),
	'keywords.listTopUrls': serpstatSchemaEntry('keywords.listTopUrls'),
	'serp.getRealtime': serpstatSchemaEntry('serp.getRealtime'),
	'urls.getTrafficSummary': serpstatSchemaEntry('urls.getTrafficSummary'),
	'urls.listCompetitors': serpstatSchemaEntry('urls.listCompetitors'),
	'urls.listKeywords': serpstatSchemaEntry('urls.listKeywords'),
	'urls.listMissingKeywords': serpstatSchemaEntry('urls.listMissingKeywords'),
	'volumeChecker.addTask': serpstatSchemaEntry('volumeChecker.addTask'),
	'volumeChecker.getTaskResult': serpstatSchemaEntry(
		'volumeChecker.getTaskResult',
	),
	'volumeChecker.getTaskStatus': serpstatSchemaEntry(
		'volumeChecker.getTaskStatus',
	),
} satisfies RequiredPluginEndpointSchemas<typeof serpstatEndpointsNested>;

export const serpstatEndpointMeta = {
	'aiOverviews.getSummary': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getAIOSummary` method returns a summary of AI Overview (AIO) presence for a given brand and list of domains. For each query set it counts how many keywords have the brand mentioned in AIO together with a link to the domain, brand mentioned without a link, or the domain present in AIO without a brand mention. > **Credits**: 5 credits per request. > **Supported databases**: `g_us`, `g_ua` only.',
	},
	'aiOverviews.listBrandOpportunities': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getAIOBrandOpportunities` method returns a paginated list of keywords with AI Overview (AIO) data for a given brand and list of domains. For each keyword it shows the brand presence type in AIO, the domains cited in the AIO block, the AIO text and the snapshot date. > **Credits**: 2 credits per row in response. > **Supported databases**: `g_us`, `g_ua` only.',
	},
	'backlinks.getChangesHistory': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getBacklinksChangesHistory` method returns the history of found and lost backlinks for the analyzed site. The data set is similar to the graphs "Linking page dynamics" and "New and lost backlinks" charts in the [Summary report](https://serpstat.com/backlinks/dashboard/). > **Credits**: 1 credit per request. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getBacklinksChangesHistory` method, use the history of found and lost inbound links to determine changes in the link weight of your site or your competitors\' site to further shape your link building strategy.',
	},
	'backlinks.getIntersectionSummary': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getIntersectSummary` method gives you a list of the number of common domains (donors) that refer to the analyzed domain. The data set is similar to the [Links intersect report](https://serpstat.com/backlinks/intersect/). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getIntersectSummary`, you can compare the link mass of several domains, and find common and unique donors for each site.',
	},
	'backlinks.getRankDistribution': {
		riskLevel: 'read',
		description:
			"The `SerpstatBacklinksProcedure.getDistributionSDR` method returns an array containing objects with SDR value ranges and the number of domains that are included in these ranges. The data set is similar to the graph SDR distribution in the [Overview report](https://serpstat.com/backlinks/dashboard/). > **Credits**: 1 credit per request. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. Using this method, SerpstatBacklinksProcedure.getDistributionSDR, check which SDR range has the most donor domains of the target site to determine the quality of that site's link profile.",
	},
	'backlinks.getSummary': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getSummaryV2` method gives you general information about link profile: number of external links, referring IP addresses and subnets, number of referring domains and subdomains, domain authority indicator and types of referring links. The data set is similar to the [Overview report](https://serpstat.com/backlinks/dashboard/) at Serpstat UI. > **Credits**: 5 API credits are spent per 1 request. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. *The data in this report and all the detailed reports can differ slightly due to the algorithm for quickly calculating summary data.* Use case: 1. You want to understand what links your competitors have. 2. Use `SerpstatBacklinksProcedure.getSummaryV2` to get information about the number of inbound links and referring domains; 3. Determine which sites are linking to your competitors to identify potential link opportunities for your client.',
	},
	'backlinks.getTldDistribution': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getDistributionTLD` method returns information about the number of domain backlinks that belong to a specific top-level domain zone. The data set is similar to the Referring TLD map in the [Overview report](https://serpstat.com/backlinks/dashboard/). > **Credits**: 1 credit per request. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getDistributionTLD` method, determine from what regions users can get to the site based on incoming links.',
	},
	'backlinks.getTopAnchors': {
		riskLevel: 'read',
		description:
			'`SerpstatBacklinksProcedure.getTopAnchors` method returns information about the TOP-10 anchors, the number of backlinks with these anchors, and the number of domains on which the referring pages are located. The data set is similar to the "TOP anchor backlinks by popularity" table from the [Overview report](https://serpstat.com/backlinks/dashboard/). > **Credits**: 1 credit per request. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the SerpstatBacklinksProcedure.getTopAnchors method, identify the most popular anchors of competitor sites and use the same anchors to promote your site.',
	},
	'backlinks.listAnchors': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getAnchors` method gives you a list of keywords used as anchors for backlinks of a site you analyze. The data set is similar to the [Anchors](https://serpstat.com/backlinks/anchors/) report. > **Credits**: This method charges 1 API credit per result. The total number of charged credits equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results.',
	},
	'backlinks.listIntersection': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getIntersect` method gives you a list of backlinks from intersecting donors to the analyzed domain. The data set is similar to the [Links intersect report](https://serpstat.com/backlinks/intersect/). > **Credits**: This method charges 1 API credit per result. The total number of charged credits equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getIntersect` method, check what domains are referring to the analyzed domain and its competitors.',
	},
	'backlinks.listLost': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getLostBacklinks` method gives you a list of lost backlinks of a site you analyze. The data set is similar to the [Lost backlinks report](https://serpstat.com/backlinks/lost-links/). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getLostBacklinks` method, check which backlinks your site has lost to further analyze your backlink profile.',
	},
	'backlinks.listLostOutlinks': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getLostOutlinks` method gives you a list of lost external links of a site you analyze. The data set is similar to the [Lost external links report](https://serpstat.com/backlinks/lost-outlinks/). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getLostOutlinks` method, check what links your site has lost to find out why they were lost and try to establish these links again.',
	},
	'backlinks.listNew': {
		riskLevel: 'read',
		description:
			"The `SerpstatBacklinksProcedure.getNewBacklinks` method gives you a list of active backlinks of a site you analyze. The data set is similar to the [Backlinks report](https://serpstat.com/backlinks/active-links/). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getNewBacklinks` method, check active links leading to a competitor's domain and their domain rank to find out what domains are more preferrable to place links to your site on.",
	},
	'backlinks.listOutDomains': {
		riskLevel: 'read',
		description:
			"The `SerpstatBacklinksProcedure.getOutDomains` method gives you a list of the domains that are linked to the analyzed site. The data set is similar to the [External domains report](https://serpstat.com/backlinks/outdomains/?query=phone&se=g_ua&search_type=subdomains). > **Important: SDR Parameter**: The `domain_rank` (SDR - Serpstat Domain Rank) parameter always returns 0 for this method and is not currently calculated. This parameter is retained in the method response for backward compatibility only. If you need SDR values for external domains, please [contact our support team](https://serpstat.com/#chat_open) to share your use case. > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getOutDomains` method, check what domains are linked to a competitor's domain and link your own domain to these domains.",
	},
	'backlinks.listOutThreatLinks': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getOutThreatsLinks` method returns a list of links from malicious sites referring to the analyzed domain. The data set is similar to the [Malicious sites report](https://serpstat.com/login/?query=gepur.com&search_type=subdomains&type=links). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getOutThreatsLinks` method, check which pages have malicious links from the target site to make sure that your site is not among them.',
	},
	'backlinks.listOutThreats': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getOutThreats` method returns a list of malicious domains referring to the analyzed domain and information on them. The data set is similar to the [Malicious sites report](https://serpstat.com/backlinks/malicious-domains/?search_type=subdomains&type=domains). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getOutThreats` method, check which resources have malicious links from the target site to make sure that your site is not among them.',
	},
	'backlinks.listOutlinks': {
		riskLevel: 'read',
		description:
			"The `SerpstatBacklinksProcedure.getOutlinks` method gives you a list of external backlinks of a site you analyze. The data set is similar to the [Backlinks report](https://serpstat.com/backlinks/outlinks/). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will charge 1 API credit even when no data is available for the requested query. Previously, no credits were charged for empty results. Use case: 1. with the SerpstatBacklinksProcedure.getOutlinks method, check the sites connected to the competitor's domain so you could establish a connection with these sites too to promote your site.",
	},
	'backlinks.listRedirectedDomains': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getRedirectedDomains` method returns a list of domains that redirect to or from the specified domain. The method analyzes redirects (301, 302, and others) within the context of the backlink profile. > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'backlinks.listReferringDomains': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getRefDomains` method gives you a list of referring domains of a site you analyze. The data set is similar to the [Referring domains report](https://serpstat.com/backlinks/refdomains/). The data in this report and the Summary report may differ slightly due to the algorithm for quickly calculating summary data. > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getRefDomains` method method, check which sites link to your competitors so that you can place links to your site on those same sites.',
	},
	'backlinks.listThreatLinks': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getThreatsLinks` method returns a list of links from malicious sites referring to the analyzed domain. The data set is similar to the [Malicious sites report](https://serpstat.com/login/?query=gepur.com&search_type=subdomains&type=links). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getThreatsLinks` method, find out what malicious pages are referring to your site and remove these backlinks.',
	},
	'backlinks.listThreats': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getThreats` method returns a list of malicious domains referring to the analyzed domain and information on them. The data set is similar to the [Malicious sites report](https://serpstat.com/backlinks/malicious-domains/?search_type=subdomains&type=domains). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getThreats` method, find out what malicious websites are referring to your site and remove these backlinks.',
	},
	'backlinks.listTopPages': {
		riskLevel: 'read',
		description:
			'The `SerpstatBacklinksProcedure.getTopPages` method gives you a list of leading pages of the analyzed site by the number of backlinks with referring pages, domains and IPs. The data set is similar to the [Top pages report](https://serpstat.com/backlinks/toppages/). > **Credits**: This method charges 1 API credit per result returned. The total credits consumed equals the number of items in the `data` section of the response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Use case: 1. With the `SerpstatBacklinksProcedure.getTopPages` method, check how many backlinks have different pages of the site to analyze it and optimize future promotion.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getMarketCategories` method returns a complete list of available market research categories used for domain classification. This method provides programmatic access to the [Market Research](https://serpstat.com/market-research/) report categories available in the Serpstat interface. > **Credits**: This method does not consume any credits. > **Use Case**: Use this method to retrieve all available category IDs that can be used with the `getCategoryTopDomains` method.',
	},
	'categories.listTopDomains': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getCategoryTopDomains` method returns top-performing domains in a specific market category with their SEO metrics. This method provides programmatic access to the [Market Research](https://serpstat.com/market-research/) report data available in the Serpstat interface. > **Credits**: 1 credit per row in response. > **Use Case**: Analyze competitive landscape within a specific market category. Filter and sort domains by various SEO metrics.',
	},
	'classification.addTask': {
		riskLevel: 'destructive',
		description:
			'`DomainClassification.addTask` method allows sending a list of domains to categorize it. You can send up to 1K of domains per request. > **Credits**: This request charges 0.03$ from SERP Crawling wallet for each domain in request.',
	},
	'classification.getTask': {
		riskLevel: 'read',
		description:
			"The `DomainClassification.getTask`method allows obtaining a result of a task. > **Credits**: This method doesn't spend API Credits.",
	},
	'classification.listTasks': {
		riskLevel: 'read',
		description:
			"The `DomainClassification.getTaskList` method retrieves a list of tasks along with their statuses. > **Credits**: This method doesn't spend API Credits.",
	},
	'credits.getAuditStats': {
		riskLevel: 'read',
		description:
			"With the `SerpstatLimitsProcedure.getAuditStats` method, check how many credits you have left. > This method doesn't spend API credits.",
	},
	'credits.getStats': {
		riskLevel: 'read',
		description:
			"The `SerpstatLimitsProcedure.getStats` method is for checking the number of available and used API and Serpstat extension credits. Perfect to monitoring your API usage. > This method doesn't spend API credits.",
	},
	'domains.exportPositions': {
		riskLevel: 'read',
		description:
			"Export a complete report of a domain's keyword positions in the search results. This is ideal for large-scale analysis and tracking of organic search performance. Method `SerpstatDomainProcedure.exportPositions` returns domains positions, urls and keywords in `CSV` format. > **Credits**: 1 credit per row in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > **Note**: This method retuns data in CSV format.",
	},
	'domains.getHistory': {
		riskLevel: 'read',
		description:
			'Method `SerpstatDomainProcedure.getDomainsHistory` provides you with the historical data on a domain’s number of keywords and visibility. > **Credits**: 1 credit per member of `data` object array in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. If no data found you will receive error: ```json { "id": "1", "error": { "code": 32017, "message": "Data not found", "data": null } } ```.',
	},
	'domains.getInfo': {
		riskLevel: 'read',
		description:
			'Method `SerpstatDomainProcedure.getDomainsInfo` provides the summary SEO information for an array of domains for specified search engine database. > **Credits**: 5 API credits are spent per each domain in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'domains.getRatings': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getDomainsRatingData` method returns market research data for a list of specified domains, including their category classification and SEO metrics. This method provides programmatic access to the [Market Research](https://serpstat.com/market-research/) report data available in the Serpstat interface. > **Credits**: 1 credit per row in response. > **Use Case**: Analyze market research metrics for a specific set of domains. Pass up to 200 domains to get their category ranking, traffic, visibility, and backlink data in one request.',
	},
	'domains.getRegionsCount': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getRegionsCount` returns an array with information about the number of keys per domain in Serpstat databases. Databases with a number of keys equal to zero are not shown in the response. > **Credits**: 1 credit per one `result` array member in `data` object in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'domains.getRegionsTraffic': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getAllRegionsTraffic` method returns an array with information about the amount of traffic by domain in Serpstat databases. Databases with a number of keywords equal to zero are not shown in the response. > **Credits**: 1 credit per one `result` array member in `data` object in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'domains.listAdKeywords': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getAdKeywords` method searches for keywords in paid search results and advertising listings for a specific domain. > **Credits**: 1 credit per member of `data` object array in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. The number of charged credits corresponds to the number of results obtained upon request.',
	},
	'domains.listAdsCompetitors': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getAdsCompetitors` method returns a list of competing domains in paid search results. It\'s similar to the "Competitors" report in domain PPC analysis in Serpstat UI. > **Credits**: 1 credit per one `result` array member in `data` object in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'domains.listCommonKeywords': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getDomainsIntersection` method returns common keywords of up to 3 domains. The data set is similar to the Domain vs domain report. > **Credits**: 1 credit per one `result` array member in `data` object in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'domains.listCompetitors': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getOrganicCompetitorsPage` method brings in the list of domain competitors in top 20 Google search results. The data set is similar to the Competitors report of the domain. > **Credits**: 1 credit per one `result` array member in `data` object in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'domains.listKeywords': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getDomainKeywords` method return keywords which the analyzed domain ranks for in Google top-100 search results. The data set is similar to the Domain analysis — SEO research — Keywords report. You can get up to 60 000 results in this report. > **Credits**: 1 credit per member of `data` object array in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. ## New Feature: SERP Special Elements Filtering This method now supports filtering by SERP special elements using `types_contain` and `types_not_contain` filters. These filters allow you to: - **Include keywords** that rank in search results containing specific SERP features (like local pack, featured snippets, etc.) - **Exclude keywords** that rank in search results with unwanted SERP features (like ads, shopping results, etc.) For the complete list of available special elements, refer to the [SERP Features Reference](https://api-docs.serpstat.com/guides/spec-elements.md). The number of charged credits corresponds to the number of results obtained upon request. With the Serpstat API, you can only get the first 60,000 results, regardless of the number and size of the queries themselves. For more data - use the export option in the Domain Analysis, Keyword Analysis, or URL Analysis sections, or contact the manager for a personal upload of the results.',
	},
	'domains.listKeywordsByLanguage': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getDomainKeywordsByLanguage` method returns keywords which the analyzed domain ranks for in Google top-100 search results, enriched with the detected language of each keyword. Available for 6 search engine databases: `g_ua`, `g_us`, `g_ca`, `g_fr`, `g_uk`, `g_de`. You can get up to 60 000 results in this report. > **Credits**: 1 credit per member of `data` object array in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. With the Serpstat API, you can only get the first 60,000 results, regardless of the number and size of the queries themselves. For more data - use the export option in the Domain Analysis, Keyword Analysis, or URL Analysis sections, or contact the manager for a personal upload of the results.',
	},
	'domains.listTopUrls': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getTopUrlsV2` method returns the top pages of the analyzed domain by organic traffic. This is a faster version of `getTopUrls` — it excludes `facebook_shares`, which significantly reduces response time. > **Credits**: 1 credit per one `result` array member in `data` object in response.',
	},
	'domains.listUniqueKeywords': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getDomainsUniqKeywords` method returns unique keywords of two domains that the third domain does not rank for. The data set is similar to the Domain vs domain report. > **Credits**: 1 credit per one `result` array member in `data` object in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. ## Domain Size Limitations This method has keyword count restrictions to ensure optimal performance: - **Individual domain limit**: No domain in the request (domain, compareDomain, or minusDomain) can exceed **110 million keywords** - **Total keywords limit**: The combined total of keywords across all domains must not exceed **110 million keywords** The API validates domain sizes **before processing** and returns an immediate error response (HTTP 200 with error code `-32205`) if limits are exceeded. No timeout or extended processing occurs. **Affected domains** (commonly triggering this error): - `wikipedia.org`, `en.wikipedia.org` - `facebook.com`, `youtube.com`, `reddit.com` - `instagram.com`, `tiktok.com` **What to do if error occurs**: 1. Check domain size using `getDomainInfo` method 2. Use more specific subdomains instead of main domains 3. Split analysis into multiple smaller requests.',
	},
	'domains.listUrls': {
		riskLevel: 'read',
		description:
			'The `SerpstatDomainProcedure.getDomainUrls` method returns the list of URLs within the analyzed domain and the number of keywords for each URL. > **Credits**: 1 credit per one `result` array member in `data` object in response. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'keywords.exportPhrase': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.exportKeywordsPhrase` method exports to `.csv` file all organic keywords associated with the researched keyword. > **Credits**: **1 credit per row in response.** > The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > **Note: output format is CSV**.',
	},
	'keywords.exportSuggestions': {
		riskLevel: 'read',
		description:
			'Method `SerpstatKeywordProcedure.exportSuggestions` exports to `.csv` file search suggestions and questions. > **Credits**: **1 credit per row in response.** > The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > You can get no more than 1000 results per one request. > **Note: output format is CSV**.',
	},
	'keywords.getFullTop': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getKeywordFullTop` method shows you Google\'s top-100 search results for the analyzed keyword. > **Credits**: **1 credit per row in response.** The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Part of the API response, for which 1 credit is charged: ```json { "position": 1, "url": "https://www.pizzahut.com/", "url_keywords_count": 49167, "domain": "pizzahut.com", "domain_visibility": 83.63, "domain_keywords_organic": 1620324, "domain_keywords_ppc": 435, "domain_top_10_keywords_count": 320885, "domain_sdr": 61, "domain_in_urls_count": 768658, "domain_in_domains_count": 13054, "domain_out_urls_count": 902329, "domain_out_domains_count": 174 } ```.',
	},
	'keywords.getInfo': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getKeywordsInfo` method provides you with the keyword overview showing its volume, CPC, level of competition, etc. > **Credits**: the number of charged credits corresponds to the number of results obtained upon request. You can get no more than 1000 results per a query. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'keywords.getTop': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getKeywordTop` method shows you Google\'s top-100 search results for the analyzed keyword. > **Credits**: **1 credit per row in response.** The number of charged credits corresponds to the number of results obtained upon request. You can get no more than 60000 results per one request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. Part of the API response, for which 1 credit is charged: ```json { "position": 1, "url": "https://www.bestbuy.com/site/laptop-computers/all-laptops/pcmcat138500050001.c?id=pcmcat138500050001", "domain": "bestbuy.com", "subdomain": "www.bestbuy.com", "types": [ "pic", "snip_breadcrumbs", "snip_image_thumbnail" ] } ```.',
	},
	'keywords.getTrends': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getKeywordTrends` method returns monthly search volume trends for a list of keywords over a specified period (up to 48 months). You can send up to **100 keywords** per request. For each keyword the response includes the current volume, year-over-year change, trend direction, peak and trough months, and a full monthly breakdown. If a keyword has no data, it is still included in the response with `null` values. > **Credits**: **10 credits per keyword** that returned data. If no keywords returned data — **1 credit** is charged for the whole request.',
	},
	'keywords.list': {
		riskLevel: 'read',
		description:
			"The `SerpstatKeywordProcedure.getKeywords` shows organic keywords associated with the researched keyword that domains are ranking for in Google's top-100 results and for every found keyword you'll see its volume, CPC and level of competition. > **Credits**: **1 credit per row in response.** The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > **Note**: With the Serpstat API, you can only get the first 60,000 results, regardless of the number and size of the queries themselves. For more data - use the export option in the Domain Analysis, Keyword Analysis, or URL Analysis sections, or contact the manager for a сustom data export.",
	},
	'keywords.listAdKeywords': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getAdKeywords` returns paid keywords and ads copies that pop up for the queried keyword in paid search results. > **Credits**: **1 credit per row in response.** > The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > You can get no more than 1000 results per one request.',
	},
	'keywords.listAdsCompetitors': {
		riskLevel: 'read',
		description:
			'JSON-RPC method `SerpstatKeywordProcedure.getAdsCompetitors`. The `SerpstatDomainProcedure.getAdsCompetitors` method brings in the list of domain competitors in PPC. > **Credits**: **1 credit per row in response.** > The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > You can get no more than 1000 results per one request.',
	},
	'keywords.listCompetitors': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getCompetitorsV2` method lists the domains that rank for the given keyword in Google top-20 results. Returns a flat array of competitor objects. This is an updated version of `getCompetitors` with a flat response structure, improved parameter naming (`search_engine` instead of `se`), and separate `sort`/`order` parameters instead of a nested sort object. > **Credits**: **1 credit per row** in response.',
	},
	'keywords.listRelated': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getRelatedKeywords` method shows all search queries that are semantically related to the searched keyword. > **Credits**: **1 credit per row in response.** The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > **Note**: With the Serpstat API, you can only get the first 60,000 results, regardless of the number and size of the queries themselves. For more data - use the export option in the Domain Analysis, Keyword Analysis, or URL Analysis sections, or contact the manager for a сustom data export.',
	},
	'keywords.listSuggestions': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getSuggestions` method shows search suggestions for the keyword you requested (they are found by the full-text search). > **Credits**: **1 credit per row in response.** The number of charged credits corresponds to the number of results obtained upon request. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > **Note**: With the Serpstat API, you can only get the first 60,000 results, regardless of the number and size of the queries themselves. For more data - use the export option in the Domain Analysis, Keyword Analysis, or URL Analysis sections, or contact the manager for a сustom data export.',
	},
	'keywords.listTopUrls': {
		riskLevel: 'read',
		description:
			'The `SerpstatKeywordProcedure.getTopUrls` method returns website pages that rank for the largest amount of the analyzed keyword variations and have the highest traffic. > **Credits**: **1 credit per URL** in the response. If no data is returned, 1 credit is charged.',
	},
	'serp.getRealtime': {
		riskLevel: 'read',
		description:
			'JSON-RPC method `SerpstatSerpProcedure.getRealtimeSerp`. Returns a live (real-time) search engine results page for a given keyword. Data is requested directly from the search engine at the time of the API call. Results are **cached for 1 hour** per unique combination of parameters. > **Renamed**: Previously known as `RtApiProcedure.getKeywordSerp`. The old method name has been removed - calling it returns `-32601 Method not found`. > **Not to be confused** with `tasks.getKeywordSerp` from RT API v2 (`POST /rt/api/v2`), which is a batch task-based API with separate dollar billing. ## Cost Billed in **public API limits** (`API_MAX_LINES`): ``` cost = 5 x (serp_type = ai_overview ? 2 : 1) x pages ``` | `serp_type` | `pages` | Cost | Calculation | |---|---|---|---| | `organic` | 1 | **5** | 5 x 1 x 1 | | `paid` | 1 | **5** | 5 x 1 x 1 | | `ai_overview` | 1 | **10** | 5 x 2 x 1 | | `organic` | 3 | **15** | 5 x 1 x 3 | | `ai_overview` | 3 | **30** | 5 x 2 x 3 | | `organic` | 10 | **50** | 5 x 1 x 10 | | `ai_overview` | 10 | **100** | 5 x 2 x 10 | **Special cases:** | Case | Cost | |---|---| | Cache hit (same request within 1 hour) | Full price | | Service failure / timeout | **1 limit** | | No results found (`-32002`) | **1 limit** | | `pages` <= 0 (normalized to 1) | **5** | The request is rejected if available limits are less than the **calculated cost** of the specific request (not a fixed threshold). Insufficient limits return `32012 Limits exceeded`. Spent limits are returned in `spent_limits`; remaining balance in `left_limits`. ## Errors | Code | Condition | |---|---| | `-34005` | Invalid `search_engine` | | `-34007` | Invalid `serp_type` (allowed: `organic`, `paid`, `ai_overview`) | | `-34006` | Invalid `device_type` (allowed: `desktop`, `mobile`) | | `-34010` | Invalid `country` - geolocation could not be determined | | `32012` | Available limits less than the cost of this request | | `-32002` | No data for requested query - **1 limit** charged | Validation errors (`search_engine`, `device_type`, `serp_type`) occur **before** balance check - invalid requests cost nothing.',
	},
	'urls.getTrafficSummary': {
		riskLevel: 'read',
		description:
			'The `SerpstatUrlProcedure.getSummaryTraffic` method returns traffic and keyword statistics for website pages that match a specific URL mask. > **Credits**: 1000 API credits for each parameter in `output_data`. One parameter (`traffic` or `keywords`) costs 1000 credits. Two parameters (`traffic` and `keywords`) cost 2000 credits. > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results.',
	},
	'urls.listCompetitors': {
		riskLevel: 'read',
		description:
			"The `SerpstatUrlProcedure.getUrlCompetitors` method returns the list of URL competitors to the queried URL. The data set is similar to the [Competitors report](https://serpstat.com/urls/competitors/?query=&se=g_us&search_type=url) in the URL analysis. > **Credits**: the number of charged credits corresponds to the number of results obtained upon request (items in `data` section of respone ). > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > You can get no more than 60 000 results per a query. Use case: 1. Get a list of competitors for a specific domain and analyze their strategies to improve your website's visibility in search engines. 2. Use method `SerpstatUrlProcedure.getUrlCompetitors` with your website domain. 3. Receive and save the response with a list of competitors and relevant data. 4. Analyze the data to improve your SEO strategy.",
	},
	'urls.listKeywords': {
		riskLevel: 'read',
		description:
			"The `SerpstatUrlProcedure.getUrlKeywords` method returns a list of keywords for which the specified URL ranks in the top-100 Google and top-50 Bing search results. It provides insights into the organic search performance of a page and is ideal for keyword research, content optimization, and competitor analysis. The data set is similar to the URL analysis — SEO research — [Keywords report](https://serpstat.com/urls/search/?query=&se=g_us&search_type=url&filter:0:0:block_condition=and&filter:0:0:field=right_spelling&filter:0:0:condition=not_contain&filter:0:0:value=). > **Credits**: the number of charged credits corresponds to the number of results obtained upon request (items in `data` section of respone ). > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > You can get no more than 60 000 results per a query. For more data - use the export option in the UI of Domain Analysis, Keyword Analysis, or URL Analysis sections, or contact the manager for a personal upload of the results. Use Case: 1. *Analyze a Competitor* - Identify a relevant competitor's page. 2. *Extract Keywords* - Use `SerpstatUrlProcedure.getUrlKeywords` to extract keywords. 3. *Filter for Quality* - Apply filters to select the best keywords. 4. *Expand Your List* - Incorporate these keywords into your existing list.",
	},
	'urls.listMissingKeywords': {
		riskLevel: 'read',
		description:
			'The `SerpstatUrlProcedure.getUrlMissingKeywords` method returns keywords that competitors are ranking for but the given URL isn’t ranking for them. The data set is similar to [Missing keywords report](https://serpstat.com/urls/missing-keywords/?query=&se=g_us&search_type=url&filter:0:0:block_condition=and&filter:0:0:field=right_spelling&filter:0:0:condition=not_contain&filter:0:0:value=) in the URL analysis. > **Credits**: the number of charged credits corresponds to the number of results obtained upon request (items in `data` section of respone ). > **Note**: Starting June 15, 2025, this method will consume 1 API credit even when no data is available for the requested query. Previously, no credits were consumed for empty results. > You can get no more than 60 000 results per a query. For more data - use the export option in theUI of Domain Analysis, Keyword Analysis, or URL Analysis sections, or contact the manager for a personal upload of the results. Use case: 1. Use `SerpstatUrlProcedure.getUrlMissingKeywords`, set the URL of the page to analyze its missing keywords. 2. Get a response with a list of missing keywords. 3. Analyze these keywords and implement them in your content and SEO strategy.',
	},
	'volumeChecker.addTask': {
		riskLevel: 'destructive',
		description:
			'The `SerpstatTaskProcedure.addKeywordListFreq` method sends keywords to volume parsing and returns a unique task key to be used for `SerpstatTaskProcedure.getTaskResult` to get parsing results. Keywords must be transferred as an array. > **NOTE**: This API has separate billing, and credits for this API are not included in any available subscription plan and must be purchased separately. See [details](https://api-docs.serpstat.com/docs/serpstat-public-api/139902435d58c-serp-scraper-api) > **Credits**: this method corresponds to specific limits. You will find conditions and price details [here](https://data.serpstat.com/api-keyword-volume-checker/).',
	},
	'volumeChecker.getTaskResult': {
		riskLevel: 'read',
		description:
			"The `SerpstatTaskProcedure.getTaskResult` method brings in volume parsing results using `taskId` which was obtained with `SerpstatTaskProcedure.addKeywordListFreq`. > **Credits**: This method doesn't spend API credits.",
	},
	'volumeChecker.getTaskStatus': {
		riskLevel: 'read',
		description:
			"The `SerpstatTaskProcedure.getTaskStatus` method helps to obtain a position's check status with `taskId` by `SerpstatTaskProcedure.addKeywordListFreq`. > **Credits**: This method doesn't spend API credits.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof serpstatEndpointsNested>;
