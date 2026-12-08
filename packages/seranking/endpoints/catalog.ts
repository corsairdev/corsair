// Generated with endpoints/operation-types.ts from SE Ranking's API reference:
// one entry per operation in seranking-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { serankingSchemaEntry } from './openapi-schema';
import { createSeRankingOperation as op } from './operations';

export const serankingEndpointsNested = {
	account: {
		getSubscription: op('account.getSubscription'),
	},
	aiSearch: {
		discoverBrands: op('aiSearch.discoverBrands'),
		getLeaderboard: op('aiSearch.getLeaderboard'),
		getOverview: op('aiSearch.getOverview'),
		listPromptsByBrand: op('aiSearch.listPromptsByBrand'),
		listPromptsByTarget: op('aiSearch.listPromptsByTarget'),
	},
	audits: {
		create: op('audits.create'),
		createAdvanced: op('audits.createAdvanced'),
		delete: op('audits.delete'),
		getHistory: op('audits.getHistory'),
		getPageIssues: op('audits.getPageIssues'),
		getReport: op('audits.getReport'),
		getStatus: op('audits.getStatus'),
		list: op('audits.list'),
		listIssuePages: op('audits.listIssuePages'),
		listLinks: op('audits.listLinks'),
		listPages: op('audits.listPages'),
		recheck: op('audits.recheck'),
		recheckAdvanced: op('audits.recheckAdvanced'),
		updateTitle: op('audits.updateTitle'),
	},
	backlinks: {
		count: op('backlinks.count'),
		countReferringDomains: op('backlinks.countReferringDomains'),
		countReferringIps: op('backlinks.countReferringIps'),
		countReferringSubnets: op('backlinks.countReferringSubnets'),
		export: op('backlinks.export'),
		getAuthority: op('backlinks.getAuthority'),
		getCumulativeHistory: op('backlinks.getCumulativeHistory'),
		getDomainAuthority: op('backlinks.getDomainAuthority'),
		getDomainAuthorityDistribution: op(
			'backlinks.getDomainAuthorityDistribution',
		),
		getDomainAuthorityHistory: op('backlinks.getDomainAuthorityHistory'),
		getExportStatus: op('backlinks.getExportStatus'),
		getHistoryCounts: op('backlinks.getHistoryCounts'),
		getMetrics: op('backlinks.getMetrics'),
		getPageAuthority: op('backlinks.getPageAuthority'),
		getPageAuthorityHistory: op('backlinks.getPageAuthorityHistory'),
		getReferringDomainHistoryCounts: op(
			'backlinks.getReferringDomainHistoryCounts',
		),
		getSummary: op('backlinks.getSummary'),
		list: op('backlinks.list'),
		listAll: op('backlinks.listAll'),
		listAnchors: op('backlinks.listAnchors'),
		listHistory: op('backlinks.listHistory'),
		listIndexedPages: op('backlinks.listIndexedPages'),
		listReferringDomainHistory: op('backlinks.listReferringDomainHistory'),
		listReferringDomains: op('backlinks.listReferringDomains'),
		listReferringIps: op('backlinks.listReferringIps'),
	},
	domain: {
		compareKeywords: op('domain.compareKeywords'),
		getHistory: op('domain.getHistory'),
		getRegionalOverview: op('domain.getRegionalOverview'),
		getUrlOverview: op('domain.getUrlOverview'),
		getWorldwideOverview: op('domain.getWorldwideOverview'),
		listCompetitors: op('domain.listCompetitors'),
		listKeywords: op('domain.listKeywords'),
		listPages: op('domain.listPages'),
		listPaidAds: op('domain.listPaidAds'),
		listSubdomains: op('domain.listSubdomains'),
	},
	keywords: {
		getMetrics: op('keywords.getMetrics'),
		listQuestions: op('keywords.listQuestions'),
		listRelated: op('keywords.listRelated'),
		listSimilar: op('keywords.listSimilar'),
	},
	serp: {
		addTasks: op('serp.addTasks'),
		getAdvancedResults: op('serp.getAdvancedResults'),
		getHtml: op('serp.getHtml'),
		getResults: op('serp.getResults'),
		listLocations: op('serp.listLocations'),
		listTasks: op('serp.listTasks'),
	},
} as const;

export const serankingEndpointSchemas = {
	'account.getSubscription': serankingSchemaEntry('account.getSubscription'),
	'aiSearch.discoverBrands': serankingSchemaEntry('aiSearch.discoverBrands'),
	'aiSearch.getLeaderboard': serankingSchemaEntry('aiSearch.getLeaderboard'),
	'aiSearch.getOverview': serankingSchemaEntry('aiSearch.getOverview'),
	'aiSearch.listPromptsByBrand': serankingSchemaEntry(
		'aiSearch.listPromptsByBrand',
	),
	'aiSearch.listPromptsByTarget': serankingSchemaEntry(
		'aiSearch.listPromptsByTarget',
	),
	'audits.create': serankingSchemaEntry('audits.create'),
	'audits.createAdvanced': serankingSchemaEntry('audits.createAdvanced'),
	'audits.delete': serankingSchemaEntry('audits.delete'),
	'audits.getHistory': serankingSchemaEntry('audits.getHistory'),
	'audits.getPageIssues': serankingSchemaEntry('audits.getPageIssues'),
	'audits.getReport': serankingSchemaEntry('audits.getReport'),
	'audits.getStatus': serankingSchemaEntry('audits.getStatus'),
	'audits.list': serankingSchemaEntry('audits.list'),
	'audits.listIssuePages': serankingSchemaEntry('audits.listIssuePages'),
	'audits.listLinks': serankingSchemaEntry('audits.listLinks'),
	'audits.listPages': serankingSchemaEntry('audits.listPages'),
	'audits.recheck': serankingSchemaEntry('audits.recheck'),
	'audits.recheckAdvanced': serankingSchemaEntry('audits.recheckAdvanced'),
	'audits.updateTitle': serankingSchemaEntry('audits.updateTitle'),
	'backlinks.count': serankingSchemaEntry('backlinks.count'),
	'backlinks.countReferringDomains': serankingSchemaEntry(
		'backlinks.countReferringDomains',
	),
	'backlinks.countReferringIps': serankingSchemaEntry(
		'backlinks.countReferringIps',
	),
	'backlinks.countReferringSubnets': serankingSchemaEntry(
		'backlinks.countReferringSubnets',
	),
	'backlinks.export': serankingSchemaEntry('backlinks.export'),
	'backlinks.getAuthority': serankingSchemaEntry('backlinks.getAuthority'),
	'backlinks.getCumulativeHistory': serankingSchemaEntry(
		'backlinks.getCumulativeHistory',
	),
	'backlinks.getDomainAuthority': serankingSchemaEntry(
		'backlinks.getDomainAuthority',
	),
	'backlinks.getDomainAuthorityDistribution': serankingSchemaEntry(
		'backlinks.getDomainAuthorityDistribution',
	),
	'backlinks.getDomainAuthorityHistory': serankingSchemaEntry(
		'backlinks.getDomainAuthorityHistory',
	),
	'backlinks.getExportStatus': serankingSchemaEntry(
		'backlinks.getExportStatus',
	),
	'backlinks.getHistoryCounts': serankingSchemaEntry(
		'backlinks.getHistoryCounts',
	),
	'backlinks.getMetrics': serankingSchemaEntry('backlinks.getMetrics'),
	'backlinks.getPageAuthority': serankingSchemaEntry(
		'backlinks.getPageAuthority',
	),
	'backlinks.getPageAuthorityHistory': serankingSchemaEntry(
		'backlinks.getPageAuthorityHistory',
	),
	'backlinks.getReferringDomainHistoryCounts': serankingSchemaEntry(
		'backlinks.getReferringDomainHistoryCounts',
	),
	'backlinks.getSummary': serankingSchemaEntry('backlinks.getSummary'),
	'backlinks.list': serankingSchemaEntry('backlinks.list'),
	'backlinks.listAll': serankingSchemaEntry('backlinks.listAll'),
	'backlinks.listAnchors': serankingSchemaEntry('backlinks.listAnchors'),
	'backlinks.listHistory': serankingSchemaEntry('backlinks.listHistory'),
	'backlinks.listIndexedPages': serankingSchemaEntry(
		'backlinks.listIndexedPages',
	),
	'backlinks.listReferringDomainHistory': serankingSchemaEntry(
		'backlinks.listReferringDomainHistory',
	),
	'backlinks.listReferringDomains': serankingSchemaEntry(
		'backlinks.listReferringDomains',
	),
	'backlinks.listReferringIps': serankingSchemaEntry(
		'backlinks.listReferringIps',
	),
	'domain.compareKeywords': serankingSchemaEntry('domain.compareKeywords'),
	'domain.getHistory': serankingSchemaEntry('domain.getHistory'),
	'domain.getRegionalOverview': serankingSchemaEntry(
		'domain.getRegionalOverview',
	),
	'domain.getUrlOverview': serankingSchemaEntry('domain.getUrlOverview'),
	'domain.getWorldwideOverview': serankingSchemaEntry(
		'domain.getWorldwideOverview',
	),
	'domain.listCompetitors': serankingSchemaEntry('domain.listCompetitors'),
	'domain.listKeywords': serankingSchemaEntry('domain.listKeywords'),
	'domain.listPages': serankingSchemaEntry('domain.listPages'),
	'domain.listPaidAds': serankingSchemaEntry('domain.listPaidAds'),
	'domain.listSubdomains': serankingSchemaEntry('domain.listSubdomains'),
	'keywords.getMetrics': serankingSchemaEntry('keywords.getMetrics'),
	'keywords.listQuestions': serankingSchemaEntry('keywords.listQuestions'),
	'keywords.listRelated': serankingSchemaEntry('keywords.listRelated'),
	'keywords.listSimilar': serankingSchemaEntry('keywords.listSimilar'),
	'serp.addTasks': serankingSchemaEntry('serp.addTasks'),
	'serp.getAdvancedResults': serankingSchemaEntry('serp.getAdvancedResults'),
	'serp.getHtml': serankingSchemaEntry('serp.getHtml'),
	'serp.getResults': serankingSchemaEntry('serp.getResults'),
	'serp.listLocations': serankingSchemaEntry('serp.listLocations'),
	'serp.listTasks': serankingSchemaEntry('serp.listTasks'),
} satisfies RequiredPluginEndpointSchemas<typeof serankingEndpointsNested>;

export const serankingEndpointMeta = {
	'account.getSubscription': {
		riskLevel: 'read',
		description:
			'Returns information about your current subscription and the remaining API balance for the authenticated API key. Cost: 0 credits. Live (2026-12-08) the expiry field is spelled expiraton_date.',
	},
	'aiSearch.discoverBrands': {
		riskLevel: 'read',
		description:
			'Identifies the brand name associated with the specified target domain. This utility endpoint is useful for programmatically finding a brand before using it in other queries. Cost: 100 credits per request.',
	},
	'aiSearch.getLeaderboard': {
		riskLevel: 'read',
		description:
			'Compares a primary domain against up to 10 competitors across multiple LLM engines and returns a share of voice leaderboard showing which domains have the highest AI search visibility. The leaderboard is calculated based on both brand and link presence across the selected engines. Cost: 7,500 credits per request (flat).',
	},
	'aiSearch.getOverview': {
		riskLevel: 'read',
		description:
			"Retrieves a high-level overview of a domain's brand presence in an LLM, including historical trends over time and other metrics like link presence, average position, and AI traffic. Cost: 800 credits per request.",
	},
	'aiSearch.listPromptsByBrand': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of prompts where the specified brand name is mentioned in LLM results. Cost: 200 credits per returned prompt.',
	},
	'aiSearch.listPromptsByTarget': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of prompts where the specified domain, subdomain, or URL appears in LLM results. Cost: 200 credits per returned prompt.',
	},
	'audits.create': {
		riskLevel: 'destructive',
		description:
			'There are two endpoints for launching a new website audit. Use the Standard endpoint for most websites, and the Advanced endpoint for sites that rely heavily on JavaScript to render content, such as Single-Page Applications (SPAs). Launches a standard audit that crawls the HTML of a website. This is suitable for most static and server-side rendered sites. Launches an advanced audit that renders JavaScript before analyzing the page. Use this for single-page applications (SPAs) or any site where content is loaded dynamically. Cost: 2 credits per crawled page. It crawls the site at up to max_req requests per second and spends credits for every crawled page (max_pages defaults to 1,000), so it is destructive: cautious mode asks first. Returns the audit id; poll audits.getStatus, then read audits.getReport. The settings login, password and report_emails are left out.',
	},
	'audits.createAdvanced': {
		riskLevel: 'destructive',
		description:
			'Launches an advanced audit that renders JavaScript before analyzing each page, for single-page applications and sites that load content dynamically. Cost: 20 credits per crawled page. It crawls the site at up to max_req requests per second and spends credits for every crawled page (max_pages defaults to 1,000), so it is destructive: cautious mode asks first. Takes the same body as audits.create.',
	},
	'audits.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently deletes a specified website audit report and all of its associated data. This action can't be undone. Cost: 0 credits.",
	},
	'audits.getHistory': {
		riskLevel: 'read',
		description:
			"Retrieves a historical snapshot of a specific audit run, providing the full context of that audit, including the settings used, domain data at the time, and a summary of all issues found. Cost: 0 credits. settings.password (the audited site's HTTP-auth password, when one was set in SE Ranking's app) comes back as [REDACTED].",
	},
	'audits.getPageIssues': {
		riskLevel: 'read',
		description:
			'Retrieves a detailed list of all issues (errors, warnings, and notices) found on a single, specific page within an audit. The response also includes the full page_data object for the complete context. Cost: 0 credits. Pass url_id or url.',
	},
	'audits.getReport': {
		riskLevel: 'read',
		description:
			"Retrieves the full, detailed report for a completed website audit. The report includes the site's overall health score, domain properties, and a section-by-section breakdown of all checks performed, categorized by issue type (errors, warnings, notices). Cost: 0 credits.",
	},
	'audits.getStatus': {
		riskLevel: 'read',
		description:
			"Checks the real-time status of a specific website audit, whether it's queued, currently processing, or already finished. This is useful for monitoring the progress of a crawl before fetching the full report. Cost: 0 credits.",
	},
	'audits.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all website audits associated with your account, providing key details and statistics for each. Cost: 0 credits.',
	},
	'audits.listIssuePages': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of all URLs affected by a specific issue within a given audit. You can identify the code for an issue by first fetching the main audit report. Cost: 0 credits.',
	},
	'audits.listLinks': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of every hyperlink (e.g., in <a> tags, canonicals) discovered across the entire site during the audit. It allows for a complete analysis of all internal and outbound links. Cost: 0 credits.',
	},
	'audits.listPages': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of all URLs found during an audit, providing a complete sitemap as discovered by the crawler. This includes pages with and without detected issues. Cost: 0 credits.',
	},
	'audits.recheck': {
		riskLevel: 'destructive',
		description:
			"There are two endpoints for initiating a new crawl of a previously completed audit, using the same settings as the original run. This is useful for tracking changes and confirming that issues have been resolved. Launches a new standard crawl for an existing audit. Launches a new advanced crawl with JavaScript rendering for an existing audit. Cost: 2 credits per crawled page. It crawls the site at up to max_req requests per second and spends credits for every crawled page (the audit's max_pages), so it is destructive: cautious mode asks first.",
	},
	'audits.recheckAdvanced': {
		riskLevel: 'destructive',
		description:
			"Launches a new advanced crawl with JavaScript rendering for an existing audit. Cost: 20 credits per crawled page. It crawls the site at up to max_req requests per second and spends credits for every crawled page (the audit's max_pages), so it is destructive: cautious mode asks first.",
	},
	'audits.updateTitle': {
		riskLevel: 'write',
		description:
			'Changes the title of an existing website audit report. Cost: 0 credits.',
	},
	'backlinks.count': {
		riskLevel: 'read',
		description:
			'Returns the total number of backlinks for a target. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 2 credits per target.',
	},
	'backlinks.countReferringDomains': {
		riskLevel: 'read',
		description:
			'Returns the number of unique domains linking to a target. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 2 credits per target.',
	},
	'backlinks.countReferringIps': {
		riskLevel: 'read',
		description:
			'Returns the number of unique IPs linking to a target. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 2 credits per target.',
	},
	'backlinks.countReferringSubnets': {
		riskLevel: 'read',
		description:
			'Returns the number of unique subnets (C-blocks) linking to a target. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 2 credits per target.',
	},
	'backlinks.export': {
		riskLevel: 'read',
		description:
			'Exports information about all backlinks pointing to a target. Due to the potentially large data volume, this endpoint works asynchronously and returns the complete dataset as a downloadable .csv.gz file once processing is complete. Cost: 1 credit per backlink. The answer is {task_status, task_id}; backlinks.getExportStatus returns download_file once the export is done.',
	},
	'backlinks.getAuthority': {
		riskLevel: 'read',
		description:
			'Returns the InLink Rank (Page Authority) and Domain InLink Rank (Domain Authority) for a target. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 10 credits per target.',
	},
	'backlinks.getCumulativeHistory': {
		riskLevel: 'read',
		description:
			"Returns the number of live backlinks for each day within the given date range for a target. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 10 credits per target + 1 credit per date point returned.",
	},
	'backlinks.getDomainAuthority': {
		riskLevel: 'read',
		description:
			"Returns the Domain InLink Rank value of the target page's root domain. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 5 credits per target.",
	},
	'backlinks.getDomainAuthorityDistribution': {
		riskLevel: 'read',
		description:
			"Returns the distribution of Domain InLink Rank values for domains that link to a target. This endpoint doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per domain.",
	},
	'backlinks.getDomainAuthorityHistory': {
		riskLevel: 'read',
		description:
			"Returns historical Domain InLink Rank values for a target. Results are returned for all dates in the requested range based on the selected granularity. This endpoint doesn't support batching. Only a single target can be specified per request. Cost: 4 credits per target + 1 credit per date point returned.",
	},
	'backlinks.getExportStatus': {
		riskLevel: 'read',
		description:
			'Poll a backlink export queued with backlinks.export. Once task_status is complete, download_file is the .csv.gz link. Polls count against the rate limit.',
	},
	'backlinks.getHistoryCounts': {
		riskLevel: 'read',
		description:
			"Returns the daily count of newly found or lost backlinks for a specified target with the given date range. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 10 credits per target + 1 credit per date point returned.",
	},
	'backlinks.getMetrics': {
		riskLevel: 'read',
		description:
			'Returns key statistics for a target, including the number of backlinks and referring domains. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 10 credits per target.',
	},
	'backlinks.getPageAuthority': {
		riskLevel: 'read',
		description:
			'Returns the InLink Rank value for a target URL. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 5 credits per target.',
	},
	'backlinks.getPageAuthorityHistory': {
		riskLevel: 'read',
		description:
			"Returns historical InLink Rank values for a page. This endpoint doesn't support batching. Only a single target can be specified per request.",
	},
	'backlinks.getReferringDomainHistoryCounts': {
		riskLevel: 'read',
		description:
			"Returns the number of referring domains with at least one backlink newly found or lost in the given date range for a target. The data is broken down by day. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 10 credits per target + 1 credit per date point returned.",
	},
	'backlinks.getSummary': {
		riskLevel: 'read',
		description:
			'Returns extended statistics for a target, including the number of backlinks, referring domains, subnets, IPs, top anchors, top TLDs, and more. This endpoint supports GET and POST requests and allows batching of up to 100 targets per request. Pass multiple targets as GET parameters separated by & or in the POST body (JSON format). Cost: 100 credits per target.',
	},
	'backlinks.list': {
		riskLevel: 'read',
		description:
			"Returns information about backlinks pointing to a target. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per backlink.",
	},
	'backlinks.listAll': {
		riskLevel: 'read',
		description:
			"Returns all backlinks pointing to a target using cursor-based pagination. Backlinks are delivered in sequential batches. This method supports pagination and doesn't provide sorting or filtering. Unlike the List all backlinks method, which supports ordering (e.g., by InLink Rank or recency), this endpoint is designed for complete backlink retrieval, batch by batch. Pagination is handled via a cursor (next parameter). The cursor marks a specific position in the dataset and remains valid unless the item is removed. Cursors are typically valid for up to 24 hours, even if new backlinks are added. Cost: 1 credit per backlink.",
	},
	'backlinks.listAnchors': {
		riskLevel: 'read',
		description:
			"Returns information about anchor texts of backlinks pointing to a target. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per anchor text.",
	},
	'backlinks.listHistory': {
		riskLevel: 'read',
		description:
			"Returns backlinks that were newly found or lost within a specified date range for a target. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per backlink.",
	},
	'backlinks.listIndexedPages': {
		riskLevel: 'read',
		description:
			"Returns information about pages that belong to a target under the following conditions: The returned list contains no duplicate pages, with protocol differences taken into account when determining page uniqueness. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per site page.",
	},
	'backlinks.listReferringDomainHistory': {
		riskLevel: 'read',
		description:
			"Returns referring domains for which at least one backlink was newly found or lost in the given date range for a target. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per refdomain.",
	},
	'backlinks.listReferringDomains': {
		riskLevel: 'read',
		description:
			"Returns information about referring domains pointing to a target. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per refdomain.",
	},
	'backlinks.listReferringIps': {
		riskLevel: 'read',
		description:
			"Returns information about IPv4 addresses from which backlinks linking to a target originate. IPv6 addresses are not supported. This endpoint supports GET and POST requests, but doesn't support batching. Only a single target can be specified per request. Cost: 1 credit per referring IP.",
	},
	'domain.compareKeywords': {
		riskLevel: 'read',
		description:
			"Analyzes and compares the keyword rankings of two websites using either domains or full URLs. It can find keywords they have in common or identify a ‘keyword gap'— keywords for which one site ranks, but the other does not. This is useful for competitive analysis and identifying ranking opportunities. Cost: 100 credits per request. Pass one of domain and url, and compare of the same kind.",
	},
	'domain.getHistory': {
		riskLevel: 'read',
		description:
			'Retrieves historical data for a specified domain from a specific regional database. It tracks changes over time for key metrics, including the number of keywords, estimated traffic (clicks), and traffic cost estimates, for either organic or paid search. Cost: 100 credits per request.',
	},
	'domain.getRegionalOverview': {
		riskLevel: 'read',
		description:
			'Returns detailed keyword statistics for a specified domain within a single, selected regional database. It breaks down performance for both organic and paid traffic, offering insights into keyword rankings, traffic estimates, and position changes. Cost: 100 credits per request.',
	},
	'domain.getUrlOverview': {
		riskLevel: 'read',
		description:
			'Aggregates and returns URL search performance statistics globally for the current month. The method provides a comprehensive view of worldwide organic and paid traffic metrics for a specific URL, with options to customize the returned data using selected fields. Cost: 100 credits per request.',
	},
	'domain.getWorldwideOverview': {
		riskLevel: 'read',
		description:
			'Aggregates and returns domain search performance statistics globally for the current month. The method provides a comprehensive view of worldwide organic and paid traffic metrics, with options to customize the returned data, including currency and specific fields. Cost: 100 credits per request.',
	},
	'domain.listCompetitors': {
		riskLevel: 'read',
		description:
			'Retrieves a list of competitor domains for a specified target domain. The list can be tailored to show organic or paid competitors, and can optionally include or exclude major industry players. Furthermore, the level of detail in the response can be adjusted to include basic information or more extensive statistics for each competitor. The maximum number of competitors returned is 500. Cost: 100 credits per request.',
	},
	'domain.listKeywords': {
		riskLevel: 'read',
		description:
			'Returns the keywords a domain (or a specific URL) ranks for in a regional database, organic or paid. Supports historical month-by-month snapshots, advanced filtering across keyword properties, SERP-feature presence, search intent, and traffic share. Cost: current snapshot (no year / month) — 100 credits per request; keyword history (past year + month) — 5 credits per returned keyword, no per-request charge. See Historical snapshots (year / month) below.. Pass exactly one of domain and url. With year and month the answer comes from the historical store: prev_pos becomes previous_position, volume and traffic are strings, intents are long names, and total_sites and block_type are absent.',
	},
	'domain.listPages': {
		riskLevel: 'read',
		description:
			'Retrieves a list of individual pages ranking within a specified domain, along with their organic or paid search performance metrics. This endpoint helps identify which specific URLs contribute the most to visibility, traffic, and value in a regional database. Cost: 100 credits per request.',
	},
	'domain.listPaidAds': {
		riskLevel: 'read',
		description:
			'Retrieves an overview of paid advertisements (PPC ads) run by various domains for a specific target keyword. The method shows which domains are advertising on that keyword, the extent of their advertising efforts over a period, and details of their ad creatives. Cost: 100 credits per request. With domain instead of keyword: Retrieves an overview of keywords a specific target domain is bidding on in paid search auctions. It details the ads run by this domain for those keywords, including ad copy, landing pages, and observed performance metrics over a specified period. Cost: 100 credits per request.',
	},
	'domain.listSubdomains': {
		riskLevel: 'read',
		description:
			'Retrieves a list of subdomains for a specified domain, along with key organic or paid search performance metrics. This endpoint helps identify which subdomains contribute the most to visibility, traffic, and value within a regional database. Cost: 100 credits per request.',
	},
	'keywords.getMetrics': {
		riskLevel: 'read',
		description:
			"Retrieves various data points for a list of specified keywords within a given regional database. It's designed for bulk analysis and returns metrics like search volume, CPC, competition, keyword difficulty, search intent, and historical search volume trends for each submitted keyword. By default, the returned history_trend covers the 12 most recent months, ending at the current month. Use the optional history_to parameter to end the window at an earlier month, and history_from to start it later — together they return a custom date range (e.g. to reconstruct a keyword's seasonality as of a past date). The window is always capped at 12 months. Cost: 100 credits per request.",
	},
	'keywords.listQuestions': {
		riskLevel: 'read',
		description:
			'Retrieves keywords phrased as common user questions related to a specified seed keyword within a regional database. The method returns metrics such as search volume, CPC, competition, keyword difficulty, search intent, and optional historical search volume trends. Cost: 10 credits per returned keyword.',
	},
	'keywords.listRelated': {
		riskLevel: 'read',
		description:
			'Retrieves keywords that are topically related to a specified seed keyword within a regional database. Topically related keywords are based on having a high degree of overlapping URLs in their search results. The method returns metrics such as search volume, CPC, competition, keyword difficulty, search intent, relevance score, and optional historical search volume trends. Cost: 10 credits per returned keyword.',
	},
	'keywords.listSimilar': {
		riskLevel: 'read',
		description:
			'Retrieves keywords similar to a specified seed keyword within a regional database. Semantically similar keywords include synonyms, close variations, or different phrasings with the same intent. The method returns metrics such as search volume, CPC, competition, keyword difficulty, search intent, and historical trends. Cost: 10 credits per returned keyword.',
	},
	'serp.addTasks': {
		riskLevel: 'read',
		description:
			'Adds one or more search queries to the queue for SERP collection. Each task returns SERP results for the specified keywords, retrievable via the Get standard SERP results or Get advanced SERP results endpoints. When tasks are complete, the system automatically sends webhook notifications if the pingback_url parameter is set. This allows you to avoid repeatedly checking for task status (for more information, see Pingback notifications). Cost: 10 credits per keyword. Pass location_id or google_ads_location_id (serp.listLocations). The answer is one task per keyword; read results with serp.getResults once is_completed is true. Results are kept for 24 hours.',
	},
	'serp.getAdvancedResults': {
		riskLevel: 'read',
		description:
			'Retrieves the full, detailed SERP results of a task previously added via the Add SERP tasks endpoint. This call returns summaries, SERP features, and detailed items (organic, videos, images, AI overviews, etc.). Results are stored for 24 hours and then deleted. Cost: 10 credits.',
	},
	'serp.getHtml': {
		riskLevel: 'read',
		description:
			'Retrieves the raw HTML version of Google search results pages for a completed SERP task. This method delivers the original SERP markup as rendered by Google, including pagination and layout. The response is returned as a ZIP archive containing Google SERP HTML files and a manifest. Cost: 0 credits.',
	},
	'serp.getResults': {
		riskLevel: 'read',
		description:
			'Retrieves the status or standard results of a SERP task previously added via the Add SERP tasks endpoint. If the SERP results have not yet been collected, the server returns a status object. Once the task is complete, the server returns a results array containing the top 100 SERP results. Results are stored for 24 hours and then deleted. Cost: 0 credits.',
	},
	'serp.listLocations': {
		riskLevel: 'read',
		description:
			'Retrieves a list of available locations for SERP queries. Cost: 0 credits.',
	},
	'serp.listTasks': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all SERP tasks that were added to the queue in the last 24 hours. Cost: 0 credits.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof serankingEndpointsNested
>;
