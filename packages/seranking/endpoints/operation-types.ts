// Generated from SE Ranking's API reference (https://seranking.com/api/data/,
// fetched 2026-12-08); seranking-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The generator is kept outside this repository:
// change seranking-manifest.json, this file and endpoints/catalog.ts together.

import type { FileOutput } from 'corsair/http';

export type SeRankingJsonValue =
	| null
	| boolean
	| number
	| string
	| SeRankingJsonValue[]
	| { [key: string]: SeRankingJsonValue | undefined };

export const SERANKING_OPERATION_IDS = [
	'account.getSubscription',
	'aiSearch.discoverBrands',
	'aiSearch.getLeaderboard',
	'aiSearch.getOverview',
	'aiSearch.listPromptsByBrand',
	'aiSearch.listPromptsByTarget',
	'audits.create',
	'audits.createAdvanced',
	'audits.delete',
	'audits.getHistory',
	'audits.getPageIssues',
	'audits.getReport',
	'audits.getStatus',
	'audits.list',
	'audits.listIssuePages',
	'audits.listLinks',
	'audits.listPages',
	'audits.recheck',
	'audits.recheckAdvanced',
	'audits.updateTitle',
	'backlinks.count',
	'backlinks.countReferringDomains',
	'backlinks.countReferringIps',
	'backlinks.countReferringSubnets',
	'backlinks.export',
	'backlinks.getAuthority',
	'backlinks.getCumulativeHistory',
	'backlinks.getDomainAuthority',
	'backlinks.getDomainAuthorityDistribution',
	'backlinks.getDomainAuthorityHistory',
	'backlinks.getExportStatus',
	'backlinks.getHistoryCounts',
	'backlinks.getMetrics',
	'backlinks.getPageAuthority',
	'backlinks.getPageAuthorityHistory',
	'backlinks.getReferringDomainHistoryCounts',
	'backlinks.getSummary',
	'backlinks.list',
	'backlinks.listAll',
	'backlinks.listAnchors',
	'backlinks.listHistory',
	'backlinks.listIndexedPages',
	'backlinks.listReferringDomainHistory',
	'backlinks.listReferringDomains',
	'backlinks.listReferringIps',
	'domain.compareKeywords',
	'domain.getHistory',
	'domain.getRegionalOverview',
	'domain.getUrlOverview',
	'domain.getWorldwideOverview',
	'domain.listCompetitors',
	'domain.listKeywords',
	'domain.listPages',
	'domain.listPaidAds',
	'domain.listSubdomains',
	'keywords.getMetrics',
	'keywords.listQuestions',
	'keywords.listRelated',
	'keywords.listSimilar',
	'serp.addTasks',
	'serp.getAdvancedResults',
	'serp.getHtml',
	'serp.getResults',
	'serp.listLocations',
	'serp.listTasks',
] as const;

export type SeRankingOperationId = (typeof SERANKING_OPERATION_IDS)[number];

export type SeRankingOperationInputs = {
	'account.getSubscription': Record<string, never>;
	'aiSearch.discoverBrands': {
		/** Target to analyze for LLM performance. Can be a root domain, subdomain, or a specific URL (e.g., seranking.com). */
		target: string;
		/** Country code for the regional prompt database (e.g., us for United States results). For acceptable values, see Regional database codes. */
		source: string;
		/** Scope of analysis: base_domain – aggregate by registrable domain, includes all subdomains; domain – exact host only, no subdomain aggregation; url – exact URL including path and query. Defaults to base_domain. */
		scope: 'base_domain' | 'domain' | 'url';
	};
	'aiSearch.getLeaderboard': {
		/** The domain to rank, and its brand name. */
		primary: {
			/** Root domain, subdomain or URL (e.g., seranking.com). */
			target: string;
			/** Brand name (e.g., SE Ranking). */
			brand?: string;
		};
		/** Competitors to compare, 1 to 10. */
		competitors: Array<{
			/** Root domain, subdomain or URL (e.g., seranking.com). */
			target: string;
			/** Brand name (e.g., SE Ranking). */
			brand?: string;
		}>;
		/** base_domain (the default) aggregates subdomains; domain is the exact host; url the exact URL. */
		scope?: 'base_domain' | 'domain' | 'url';
		/** Country code of the regional database (e.g., us). */
		source: string;
		/** LLM engines to query (ai-overview, chatgpt, gemini, ai-mode). */
		engines: Array<string>;
	};
	'aiSearch.getOverview': {
		/** LLM to query (e.g., ai-overview, chatgpt, gemini, ai-mode). */
		engine: string;
		/** Target to analyze for LLM performance. Can be a root domain, subdomain, or a specific URL (e.g., seranking.com). */
		target: string;
		/** Country code for the regional prompt database (e.g., us for the United States results). For acceptable values, see Regional database codes. */
		source: string;
		/** Scope of analysis: base_domain – aggregate by registrable domain, includes all subdomains; domain – exact host only, no subdomain aggregation; url – exact URL including path and query. Defaults to base_domain. */
		scope?: 'base_domain' | 'domain' | 'url';
		/** Brand to filter the brand presence analysis (e.g., SE Ranking). */
		brand?: string;
	};
	'aiSearch.listPromptsByBrand': {
		/** LLM to query (e.g., ai-overview, chatgpt, gemini, ai-mode). */
		engine: string;
		/** Brand name to search for in LLM snippets. */
		brand: string;
		/** Country code for the regional prompt database (e.g., us for United States results). For acceptable values, see Regional database codes. */
		source: string;
		/** Field to sort the results by: volume, type, snippet_length. Defaults to volume. */
		sort?: string;
		/** Sort order for the results: asc – for ascending; desc – for descending. Defaults to desc. */
		sort_order?: 'asc' | 'desc';
		/** Maximum number of prompts to return per page (max 1000). Defaults to 100. */
		limit?: number;
		/** Starting position for the paginated list. Defaults to 0. */
		offset?: number;
		/** Text filters, sent as filter[name]=value; both combine with AND. The range filters the docs list (volume, keyword_count, characters_count) are no longer supported by SE Ranking. */
		filter?: {
			/** JSON string of keywords the prompt must contain (the Text search JSON structure in the domain analysis docs). */
			multi_keyword_included?: string;
			/** JSON string of keywords the prompt must not contain (the Text search JSON structure in the domain analysis docs). */
			multi_keyword_excluded?: string;
		};
	};
	'aiSearch.listPromptsByTarget': {
		/** LLM to query (e.g., ai-overview, chatgpt, gemini, ai-mode). */
		engine: string;
		/** Target to analyze for LLM performance. Can be a root domain, subdomain, or a specific URL. */
		target: string;
		/** Country code for the regional prompt database (e.g., us for United States results). For acceptable values, see Regional database codes. */
		source: string;
		/** Scope of the analysis: base_domain – aggregate by registrable domain, includes all subdomains; domain – exact host only, no subdomain aggregation; url – exact URL including path and query. Defaults to base_domain. */
		scope: 'base_domain' | 'domain' | 'url';
		/** Field to sort the results by: volume, type, snippet_length. Defaults to volume. */
		sort?: string;
		/** Sort order for the results: asc – for ascending; desc – for descending. Defaults to desc. */
		sort_order?: 'asc' | 'desc';
		/** Maximum number of prompts to return per page (max 1000). Defaults to 100. */
		limit?: number;
		/** Starting position for the paginated list. Defaults to 0. */
		offset?: number;
		/** Text filters, sent as filter[name]=value; both combine with AND. The range filters the docs list (volume, keyword_count, characters_count) are no longer supported by SE Ranking. */
		filter?: {
			/** JSON string of keywords the prompt must contain (the Text search JSON structure in the domain analysis docs). */
			multi_keyword_included?: string;
			/** JSON string of keywords the prompt must not contain (the Text search JSON structure in the domain analysis docs). */
			multi_keyword_excluded?: string;
		};
	};
	'audits.create': {
		/** Domain to be audited (e.g., domain.com). */
		domain: string;
		/** Custom title for the audit report, up to 300 characters. Defaults to the domain. */
		title?: string;
		/** Audit settings to override; leave out the ones to keep at their defaults. max_pages caps the cost. */
		settings?: {
			/** Scan all pages by following internal links from the homepage. If 0, scans only from sitemap or a provided list. Values: 0 (no), 1 (yes). Defaults to 1. */
			source_site?: number;
			/** Scan the sitemap.xml file. Values: 0 (no), 1 (yes). Defaults to 1. */
			source_sitemap?: number;
			/** Scan subdomains. If 0, subdomain links are treated as external. Values: 0 (no), 1 (yes). Defaults to 0. */
			source_subdomain?: number;
			/** Use a custom list of pages for the audit. Values: 1 (yes), 0 (no). Defaults to 0. */
			source_file?: number;
			/** Follow the directives in the robots.txt file. Values: 0 (no), 1 (yes). Defaults to 1. */
			check_robots?: number;
			/** Ignore pages with a noindex tag. Values: 0 (no), 1 (yes). Defaults to 0. */
			ignore_noindex?: number;
			/** Ignore links with a nofollow attribute. Values: 0 (no), 1 (yes). Defaults to 0. */
			ignore_nofollow?: number;
			/** Ignore URL parameters. Values: 0 (none), 1 (all), 2 (custom list). Defaults to 0. */
			ignore_params?: number;
			/** A comma-separated list of URL parameters to ignore when ignore_params is set to 2. Defaults to utm_source, utm_medium, utm_term, utm_content, utm_campaign, cid, PHPSESSID. */
			custom_params?: string;
			/** The User-Agent header to use for the crawl. Values: 0: SE Ranking bot (Default) 1: Googlebot 2: Googlebot Image 3: Bingbot 4: Yahoo! Slurp 5: YandexBot 6: BaiduSpider 7: Chrome on Windows 8: Chrome on macOS 9: Chrome on iOS 10: Firefox on Windows 11: Firefox on Linux 12: Safari on macOS 13:… */
			user_agent?: number;
			/** Maximum number of pages to crawl. Values: 1-300,000. Defaults to 1000. */
			max_pages?: number;
			/** Maximum crawl depth. Values: 1-100. Defaults to 10. */
			max_depth?: number;
			/** Maximum number of requests per second. Values: 1-500. Defaults to 500. */
			max_req?: number;
			/** Maximum number of redirects to follow. Values: 1-50. Defaults to 5. */
			max_redirects?: number;
			/** Maximum page size in kilobytes. Values: 1 – 100,000. Defaults to 3000. */
			max_size?: number;
			/** Minimum length for the <title> tag. Values: 1-10,000. Defaults to 20. */
			min_title_len?: number;
			/** Maximum length for the <title> tag. Values: 1-10,000. Defaults to 65. */
			max_title_len?: number;
			/** Minimum length for the meta description. Values: 1-10,000. Defaults to 1. */
			min_description_len?: number;
			/** Maximum length for the meta description. Values: 1-10,000. Defaults to 158. */
			max_description_len?: number;
			/** Minimum word count per page. Values: 1-10,000. Defaults to 250. */
			min_words?: number;
			/** Maximum length for <h1> tags. Values: 1-10,000. Defaults to 100. */
			max_h1_len?: number;
			/** Maximum length for <h2> tags. Values: 1-10,000. Defaults to 100. */
			max_h2_len?: number;
			/** Only crawl URLs that start with this path. Defaults to null. */
			allow?: string;
			/** Do not crawl URLs that start with this path. Defaults to null. */
			disallow?: string;
			/** Hide URLs and resources that start with this path from the report. Defaults to null. */
			hide?: string;
			/** Send an email report when the audit completes. Values: 0 (no), 1 (yes). Defaults to 1. */
			send_report?: number;
		};
	};
	'audits.createAdvanced': {
		/** Domain to be audited (e.g., domain.com). */
		domain: string;
		/** Custom title for the audit report, up to 300 characters. Defaults to the domain. */
		title?: string;
		/** Audit settings to override; leave out the ones to keep at their defaults. max_pages caps the cost. */
		settings?: {
			/** Scan all pages by following internal links from the homepage. If 0, scans only from sitemap or a provided list. Values: 0 (no), 1 (yes). Defaults to 1. */
			source_site?: number;
			/** Scan the sitemap.xml file. Values: 0 (no), 1 (yes). Defaults to 1. */
			source_sitemap?: number;
			/** Scan subdomains. If 0, subdomain links are treated as external. Values: 0 (no), 1 (yes). Defaults to 0. */
			source_subdomain?: number;
			/** Use a custom list of pages for the audit. Values: 1 (yes), 0 (no). Defaults to 0. */
			source_file?: number;
			/** Follow the directives in the robots.txt file. Values: 0 (no), 1 (yes). Defaults to 1. */
			check_robots?: number;
			/** Ignore pages with a noindex tag. Values: 0 (no), 1 (yes). Defaults to 0. */
			ignore_noindex?: number;
			/** Ignore links with a nofollow attribute. Values: 0 (no), 1 (yes). Defaults to 0. */
			ignore_nofollow?: number;
			/** Ignore URL parameters. Values: 0 (none), 1 (all), 2 (custom list). Defaults to 0. */
			ignore_params?: number;
			/** A comma-separated list of URL parameters to ignore when ignore_params is set to 2. Defaults to utm_source, utm_medium, utm_term, utm_content, utm_campaign, cid, PHPSESSID. */
			custom_params?: string;
			/** The User-Agent header to use for the crawl. Values: 0: SE Ranking bot (Default) 1: Googlebot 2: Googlebot Image 3: Bingbot 4: Yahoo! Slurp 5: YandexBot 6: BaiduSpider 7: Chrome on Windows 8: Chrome on macOS 9: Chrome on iOS 10: Firefox on Windows 11: Firefox on Linux 12: Safari on macOS 13:… */
			user_agent?: number;
			/** Maximum number of pages to crawl. Values: 1-300,000. Defaults to 1000. */
			max_pages?: number;
			/** Maximum crawl depth. Values: 1-100. Defaults to 10. */
			max_depth?: number;
			/** Maximum number of requests per second. Values: 1-500. Defaults to 500. */
			max_req?: number;
			/** Maximum number of redirects to follow. Values: 1-50. Defaults to 5. */
			max_redirects?: number;
			/** Maximum page size in kilobytes. Values: 1 – 100,000. Defaults to 3000. */
			max_size?: number;
			/** Minimum length for the <title> tag. Values: 1-10,000. Defaults to 20. */
			min_title_len?: number;
			/** Maximum length for the <title> tag. Values: 1-10,000. Defaults to 65. */
			max_title_len?: number;
			/** Minimum length for the meta description. Values: 1-10,000. Defaults to 1. */
			min_description_len?: number;
			/** Maximum length for the meta description. Values: 1-10,000. Defaults to 158. */
			max_description_len?: number;
			/** Minimum word count per page. Values: 1-10,000. Defaults to 250. */
			min_words?: number;
			/** Maximum length for <h1> tags. Values: 1-10,000. Defaults to 100. */
			max_h1_len?: number;
			/** Maximum length for <h2> tags. Values: 1-10,000. Defaults to 100. */
			max_h2_len?: number;
			/** Only crawl URLs that start with this path. Defaults to null. */
			allow?: string;
			/** Do not crawl URLs that start with this path. Defaults to null. */
			disallow?: string;
			/** Hide URLs and resources that start with this path from the report. Defaults to null. */
			hide?: string;
			/** Send an email report when the audit completes. Values: 0 (no), 1 (yes). Defaults to 1. */
			send_report?: number;
		};
	};
	'audits.delete': {
		/** Unique identifier of the audit to delete. */
		audit_id: number;
	};
	'audits.getHistory': {
		/** Unique identifier of the audit. */
		audit_id: number;
		/** Specific date of the historical audit to retrieve (YYYY-MM-DD). */
		date: string;
	};
	'audits.getPageIssues': {
		/** Unique identifier of the audit. */
		audit_id: number;
		/** Unique identifier of the page obtained from the Get all crawled pages endpoint. Required if url is not provided. */
		url_id?: number;
		/** Full page URL. Required if url_id is not provided. */
		url?: string;
	};
	'audits.getReport': {
		/** Unique identifier of the audit for which to retrieve the report. */
		audit_id: number;
	};
	'audits.getStatus': {
		/** Unique identifier of the audit to check. */
		audit_id: number;
	};
	'audits.list': {
		/** Number of audits to return in the list. Defaults to 100. */
		limit?: number;
		/** Starting position (offset) for the list of audits. Defaults to 0. */
		offset?: number;
		/** Filters the list by a search term matching the audit's title or URL. */
		search?: string;
		/** Start date for filtering audits (YYYY-MM-DD). */
		date_start?: string;
		/** End date for filtering audits (YYYY-MM-DD). */
		date_end?: string;
	};
	'audits.listIssuePages': {
		/** Unique identifier of the audit report. */
		audit_id: number;
		/** Unique code for the issue (e.g., title_duplicate). Audit Issue Codes for the full list of valid codes. */
		code: string;
		/** Number of URLs to return in the list. Defaults to 100. */
		limit?: number;
		/** Starting position (offset) for the list of URLs. Defaults to 0. */
		offset?: number;
	};
	'audits.listLinks': {
		/** Unique identifier of the audit. */
		audit_id: number;
		/** Filters links by type. Possible values: internal, external, all. Defaults to all. */
		page_type?: string;
		/** Number of links to return in the list. */
		limit?: number;
		/** Starting position for the list of links. */
		offset?: number;
	};
	'audits.listPages': {
		/** Unique identifier of the audit report. */
		audit_id: number;
		/** Number of pages to return in the list. Defaults to 100. */
		limit?: number;
		/** Starting position for the list of pages. Defaults to 0. */
		offset?: number;
	};
	'audits.recheck': {
		/** The audit to crawl again. */
		audit_id: number;
	};
	'audits.recheckAdvanced': {
		/** The audit to crawl again. */
		audit_id: number;
	};
	'audits.updateTitle': {
		/** Unique identifier of the audit to update. */
		audit_id: number;
		/** The new title, up to 300 characters. */
		title: string;
	};
	'backlinks.count': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
	};
	'backlinks.countReferringDomains': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
	};
	'backlinks.countReferringIps': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
	};
	'backlinks.countReferringSubnets': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
	};
	'backlinks.export': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
	};
	'backlinks.getAuthority': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
	};
	'backlinks.getCumulativeHistory': {
		/** Target to analyze: only full page URL is supported (e.g., http://seranking.com/index.html). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Start date (YYYY-MM-DD), inclusive. Defaults to yesterday. */
		date_from?: string;
		/** End date (YYYY-MM-DD), inclusive. Defaults to today. */
		date_to?: string;
	};
	'backlinks.getDomainAuthority': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
	};
	'backlinks.getDomainAuthorityDistribution': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Mode of aggregation: domain – counts base domains per Domain InLink Rank; host – counts hosts per Domain InLink Rank. Defaults to host. */
		histogramMode?: string;
	};
	'backlinks.getDomainAuthorityHistory': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). The PLD is extracted automatically. */
		target: string;
		/** Start date (YYYY-MM-DD, inclusive). Defaults to now − 1 month. */
		date_from?: string;
		/** End date (YYYY-MM-DD, inclusive). Defaults to now. */
		date_to?: string;
		/** Granularity at which data is returned (by_day, by_week, or by_month). Defaults to by_day. */
		granularity?: string;
	};
	'backlinks.getExportStatus': {
		/** The task_id returned by backlinks.export. */
		task_id: string;
	};
	'backlinks.getHistoryCounts': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Backlink status filter: new – counts newly found backlinks; lost – returns backlinks tagged as lost. If empty, both are returned. */
		new_lost_type?: string;
		/** Start date (YYYY-MM-DD), inclusive. Defaults to yesterday. */
		date_from?: string;
		/** End date (YYYY-MM-DD), inclusive. Defaults to today. */
		date_to?: string;
		/** Type of backlink: href – returns standard hyperlinks; redirect – returns redirect links. If empty, all types are counted. */
		link_type?: string;
		/** Anchor type: text – returns text links; image – returns image links (if the anchor contains both text and an image, it is classified as image); undefined – returns undefined links. If empty, all types are returned. */
		anchor_type?: string;
		/** Follow status (dofollow, nofollow, undefined). If empty, all statuses are counted. */
		dofollow?: string;
		/** Referring domain filter (including subdomains). Example: http://seo.jouwlinkhier.nl/path returns backlinks originating from seo.jouwlinkhier.nl/*. If empty, backlinks from all domains and subdomains are returned. */
		url_from?: string;
	};
	'backlinks.getMetrics': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
	};
	'backlinks.getPageAuthority': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
	};
	'backlinks.getPageAuthorityHistory': {
		/** Target to analyze: only full page URL is supported (e.g., http://seranking.com/index.html). */
		target: string;
		/** Start date (YYYY-MM-DD), inclusive. Defaults to now – 1 month. */
		date_from?: string;
		/** End date (YYYY-MM-DD), inclusive. Defaults to now. */
		date_to?: string;
		/** Granularity at which data is returned (by_day, by_week, or by_month). Aggregation uses the latest value within the aggregated range. Defaults to by_day. */
		granularity?: string;
	};
	'backlinks.getReferringDomainHistoryCounts': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Refdomain status filter: new – returns referring domains from which at least one backlink was newly found; lost – returns referring domains from which at least one backlink was lost. If empty, both are returned. */
		new_lost_type?: string;
		/** Start date (YYYY-MM-DD), inclusive. Defaults to yesterday. */
		date_from?: string;
		/** End date (YYYY-MM-DD), inclusive. Defaults to today. */
		date_to?: string;
	};
	'backlinks.getSummary': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). Pass a list of up to 100 to analyze several in one call (each is charged). */
		target: string | Array<string>;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
	};
	'backlinks.list': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Maximum number of results to return. Must be within the range: [1, 10,000]. Defaults to 100. */
		limit?: number;
		/** Number of backlinks to return per referring domain. Must be within the range: [1, 100]. For example, when set to 1, each returned backlink comes from a different referring domain. If empty, all backlinks are returned. */
		per_domain?: number;
		/** Field by which results are sorted: date_found – returns the most recent backlinks first; domain_inlink_rank – returns backlinks with the highest Domain InLink Rank first; inlink_rank – returns backlinks with the highest InLink Rank first. Defaults to date_found. */
		order_by?: string;
		/** Minimum InLink Rank. Returns backlinks ≥ this value. Must be within the range: [0, 100]. Defaults to 0. */
		inlink_rank_from?: number;
		/** Maximum InLink Rank. Returns backlinks ≤ this value. Must be within the range: [0, 100]. Defaults to 100. */
		inlink_rank_to?: number;
		/** Minimum Domain InLink Rank. Returns backlinks ≥ this value. Must be within the range: [0, 100]. Defaults to 0. */
		domain_inlink_rank_from?: number;
		/** Maximum Domain InLink Rank. Returns backlinks ≤ this value. Must be within the range: [0, 100]. Defaults to 100. */
		domain_inlink_rank_to?: number;
		/** Text filter for referring page URL (e.g., seo-software). Maximum 2063 ASCII symbols. */
		url_from_filter?: string;
		/** Filter mode: contains – returns backlinks where url_from contains url_from_filter text; does_not_contain – returns backlinks where url_from doesn't contain url_from_filter text. Ignored if url_from_filter parameter is not set. Defaults to contains. */
		url_from_filter_mode?: 'contains' | 'does_not_contain';
		/** Text filter for destination URL (e.g., seranking.com/blog/). Maximum 2063 ASCII symbols. */
		url_to_filter?: string;
		/** Filter mode: contains – returns backlinks where url_to contains url_to_filter text; does_not_contain – returns backlinks where url_to doesn't contain url_to_filter text. Ignored if url_to_filter parameter is not set. Defaults to contains. */
		url_to_filter_mode?: 'contains' | 'does_not_contain';
		/** Text filter for link anchor (e.g., seo). Maximum 2063 ASCII symbols. */
		anchor_filter?: string;
		/** Filter mode: contains – returns backlinks where anchor contains anchor_filter text; does_not_contain – returns backlinks where anchor doesn't contain anchor_filter text. Ignored if anchor_filter parameter is not set. Defaults to contains. */
		anchor_filter_mode?: 'contains' | 'does_not_contain';
		/** Filter mode: nofollow_only – returns only backlinks classified as nofollow; dofollow_only – returns only backlinks classified as dofollow. If empty, all backlinks are returned. */
		nofollow_filter?: 'nofollow_only' | 'dofollow_only';
	};
	'backlinks.listAll': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Maximum number of results to return in one page. Must be within the range: [1, 100,000]. Defaults to 10,000. */
		limit?: number;
		/** Cursor pointing to the end of the previously returned page; Must not be included for the first page request; Not returned in the last page of data. */
		next?: string;
		/** Number of sample backlinks to return per referring domain instead of all backlinks. Must be within the range: [1, 100]. For example, when set to 1, each returned backlink comes from a different referring domain. If empty, all backlinks are returned. */
		per_domain?: number;
	};
	'backlinks.listAnchors': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Field by which results are sorted (descending): backlinks – total number of backlinks using the anchor text; refdomains – total number of referring domains using the anchor text. Defaults to backlinks. */
		order_by?: string;
		/** Maximum number of results to return. Must be within the range: [1, 10,000]. Defaults to 100. */
		limit?: number;
	};
	'backlinks.listHistory': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Backlink status filter: new – returns newly found backlinks; lost – returns backlinks tagged as lost. If empty, both are returned. */
		new_lost_type?: string;
		/** Start date (YYYY-MM-DD), inclusive. Defaults to yesterday. */
		date_from?: string;
		/** End date (YYYY-MM-DD), inclusive. Defaults to today. */
		date_to?: string;
		/** Type of backlink: href – returns standard hyperlinks; redirect – returns redirect links. If empty, all types are returned. */
		link_type?: string;
		/** Anchor type: text – returns text links; image – returns image links (if the anchor contains both text and an image, it is classified as image); undefined – returns undefined links. If empty, all types are returned. */
		anchor_type?: string;
		/** Follow status (dofollow, nofollow, undefined). If empty, all statuses are returned. */
		dofollow?: string;
		/** Referring domain filter (including subdomains). Example: http://seo.jouwlinkhier.nl/path returns backlinks originating from seo.jouwlinkhier.nl/*. If empty, backlinks from all domains and subdomains are returned. */
		url_from?: string;
		/** Maximum number of results to return. Must be within the range: [1, 10,000]. Defaults to 100. */
		limit?: number;
		/** Field by which results are sorted: new_lost_date – returns new or lost backlinks ordered by the date they were found or lost (most recent first); domain_inlink_rank – returns backlinks with the highest Domain InLink Rank first; inlink_rank – returns backlinks with the highest InLink Rank first.… */
		order_by?: string;
	};
	'backlinks.listIndexedPages': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Field by which results are sorted (descending): backlinks – returns pages with the highest number of backlinks first; refdomains – returns pages with the highest number of referring domains first. Defaults to backlinks. */
		order_by?: string;
		/** Maximum number of results to return. Must be within the range: [1, 10,000]. Defaults to 100. */
		limit?: number;
	};
	'backlinks.listReferringDomainHistory': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Refdomain status filter: new – returns referring domains from which at least one backlink was newly found; lost – returns referring domains from which at least one backlink was lost. If empty, both are returned. */
		new_lost_type?: string;
		/** Start date (YYYY-MM-DD), inclusive. Defaults to yesterday. */
		date_from?: string;
		/** End date (YYYY-MM-DD), inclusive. Defaults to today. */
		date_to?: string;
		/** Field by which results are sorted: new_lost_date – returns new or lost referring domains ordered by the date they were found or lost (most recent first); domain_inlink_rank – returns referring domains with the highest Domain InLink Rank first; inlink_rank – returns referring domains with the… */
		order_by?: string;
		/** Maximum number of results to return. Must be within the range: [1, 10,000]. Defaults to 100. */
		limit?: number;
	};
	'backlinks.listReferringDomains': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Field by which results are sorted: new_lost_date – returns most recent referring domains first; domain_inlink_rank – returns referring domains with the highest Domain InLink Rank first; inlink_rank – returns referring domains with the highest InLink Rank first. Defaults to date_found. */
		order_by?: string;
		/** Maximum number of results to return. Must be within the range: [1, 10,000]. Defaults to 100. */
		limit?: number;
	};
	'backlinks.listReferringIps': {
		/** Target to analyze: root domain, host (subdomain), or specific URL (e.g., seranking.com). */
		target: string;
		/** Mode of operation: domain – analyzes all URLs in the domain, including subdomains; host – analyzes all URLs under this host only (subdomains excluded); url – analyzes a single, specific URL. Defaults to host. */
		mode?: 'domain' | 'host' | 'url';
		/** Field by which results are sorted (descending): backlinks – returns IPs with the highest number of backlinks first; refdomains – returns IPs with the highest number of referring domains first. Defaults to backlinks. */
		order_by?: string;
		/** Maximum number of results to return. Must be within the range: [1, 10,000]. Defaults to 100. */
		limit?: number;
	};
	'domain.compareKeywords': {
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Primary domain for the comparison (e.g., booking.com). */
		domain?: string;
		/** Primary full URL for the comparison (e.g., https://www.booking.com). */
		url?: string;
		/** Competitor domain or full URL to compare against the primary domain or URL. Must match the type of the primary parameter (domain or url). */
		compare: string;
		/** Search traffic type for which data is retrieved: organic – organic search traffic; adv – paid search traffic. Defaults to organic. */
		type?: 'organic' | 'adv';
		/** Page number for paginated results when retrieving keywords (e.g., 1). Positive integer. Defaults to 1. */
		page?: number;
		/** Maximum number of keywords to return per page (e.g., 50). Accepts values from 1 to 1000. Defaults to 100. */
		limit?: number;
		/** Controls the comparison mode. Accepts values: 0, 1. See the section below for a detailed explanation. Defaults to 0. */
		diff?: '0' | '1';
		/** Field by which results are sorted: keyword; volume; cpc; competition; difficulty; position. Defaults to keyword. */
		order_field?: string;
		/** Sorting order: asc – ascending; desc – descending. Defaults to asc. */
		order_type?: 'asc' | 'desc';
		/** Comma-separated list of response fields to include. If omitted, a default set of relevant columns is returned. Defaults to All relevant by default. */
		cols?: string;
		/** Filters, sent as filter[name]=value or filter[name][from]=value. Filters on different fields combine with AND. */
		filter?: {
			/** Case-insensitive substring match on the keyword text (e.g., vegas). */
			keyword?: string;
			/** JSON string specifying keyword text that must be included. See Text search JSON structure for formatting details. */
			multi_keyword_included?: string;
			/** JSON string specifying keyword text that must be excluded. See Text search JSON structure for formatting details. */
			multi_keyword_excluded?: string;
			/** monthly search volume for keywords to be included. Non-negative integer. */
			volume?: {
				from?: number;
				to?: number;
			};
			/** CPC (Cost Per Click) value (e.g., 2.5). Non-negative float. */
			cpc?: {
				from?: number;
				to?: number;
			};
			/** competition score. Float from 0.00 (low) to 1.00 (high). */
			competition?: {
				from?: number;
				to?: number;
			};
			/** keyword difficulty score (0–100). */
			difficulty?: {
				from?: number;
				to?: number;
			};
			/** Comma-separated list of search intent codes. Returns keywords matching any of the specified intents (OR logic): I – informational; N – navigational; T – transactional; C – commercial; L – local */
			intents?: string;
			/** Comma-separated list of SERP feature codes. Returns keywords where any of the specified features is present on the SERP (OR logic), e.g., sitelinks,hotel_pack,people_also_ask. For acceptable values, see SERP features. */
			serp_features?: string;
		};
	};
	'domain.getHistory': {
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Domain name for which to retrieve historical performance data (e.g., seranking.com). */
		domain: string;
		/** Search traffic type for which data is retrieved: organic – organic search traffic; adv – paid search traffic. Defaults to organic. */
		type?: 'organic' | 'adv';
		/** Flag indicating whether subdomain data should be included in the analysis: 1 – include subdomains 0 – exclude subdomains. Defaults to 1. */
		with_subdomains?: number;
		/** Specific URL to analyze instead of the root domain (e.g., https://domain.com/path/page). If provided, the domain parameter is ignored. */
		url?: string;
	};
	'domain.getRegionalOverview': {
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Domain for which to retrieve the keyword statistics (e.g., seranking.com). */
		domain: string;
		/** Flag indicating whether subdomain data should be included in the analysis: 1 – include subdomains 0 – exclude subdomains. Defaults to 1. */
		with_subdomains?: number;
		/** Specific URL to analyze instead of the root domain (e.g., https://domain.com/path/page). If provided, the domain parameter is ignored. */
		url?: string;
	};
	'domain.getUrlOverview': {
		/** Full URL to analyze (including protocol). */
		url: string;
		/** Comma-separated list of metrics to include in the response. Accepted values: keywords, traffic, price. */
		fields?: string;
	};
	'domain.getWorldwideOverview': {
		/** Domain name for which to retrieve worldwide statistics (e.g., seranking.com). */
		domain: string;
		/** ISO 4217 currency code to be used for any monetary values (like traffic cost) returned in the response (e.g., USD, EUR, GBP). Defaults to USD. */
		currency?: string;
		/** Comma-separated list specifying which data fields or categories to include in the response: price – shows traffic price/cost value; traffic – shows traffic volume value; keywords – shows keyword count statistics; positions_diff – shows statistics on position changes; positions_tops – shows… */
		fields?: string;
		/** Identifies whether the response should include a detailed breakdown of statistics by regional zone (country) in addition to aggregated worldwide statistics: 1 – include stats for each zone 0 – return worldwide stats only. Defaults to 0. */
		show_zones_list?: string;
		/** Flag indicating whether subdomain data should be included in the analysis: 1 – include subdomains 0 – exclude subdomains. Defaults to 1. */
		with_subdomains?: number;
		/** Specific URL to analyze instead of the root domain (e.g., https://domain.com/path/page). If provided, the domain parameter is ignored. */
		url?: string;
	};
	'domain.listCompetitors': {
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Primary domain for which to find competitors (e.g., seranking.com). */
		domain: string;
		/** Search traffic type for which data is retrieved: organic – organic search traffic; adv – paid search traffic. Defaults to organic. */
		type?: 'organic' | 'adv';
	};
	'domain.listKeywords': {
		/** Country code of the regional keyword database (e.g., us, uk, de). See Regional database codes. */
		source: string;
		/** Domain to retrieve rankings for (e.g., booking.com). Mutually exclusive with url. */
		domain?: string;
		/** Exact URL to retrieve rankings for (e.g., https://seranking.com/api.html). When supplied, the with_subdomains flag has no effect — only this exact URL is considered. */
		url?: string;
		/** Search-traffic type. adv returns paid-search keywords with snippet fields populated. Defaults to organic. */
		type?: 'organic' | 'adv';
		/** When true, include keywords ranking for any subdomain of domain. When false, restrict to the exact domain. Ignored when url is used. Pass true or false. Defaults to true. */
		with_subdomains?: boolean;
		/** Page number for paginated results. Defaults to 1. */
		page?: number;
		/** Page size. Values > 1000 are silently capped at 1000. Defaults to 100. */
		limit?: number;
		/** Sort key. Valid values: traffic, volume, position, cpc, competition, kei, difficulty, traffic_percent, price. Defaults to traffic. */
		order_field?: string;
		/** Sort direction. Defaults to desc. */
		order_type?: 'asc' | 'desc';
		/** Comma-separated list of fields to return. See Default response columns. Invalid column names are silently dropped. */
		cols?: string;
		/** Year of the historical snapshot to retrieve. Must be supplied together with month. Leave both out for current rankings. */
		year?: number;
		/** Month of the historical snapshot. Must be supplied together with year. Out-of-range values return HTTP 400 invalid month. Leave both out for current rankings. */
		month?: number;
		/** Selects keywords by how their position changed vs. the previous snapshot. Values: up (improved), down (worsened), new (prev_pos: null), lost (dropped from SERP), diff (any change — equivalent to up ∪ down), same (unchanged). */
		pos_change?: 'up' | 'down' | 'new' | 'lost' | 'diff' | 'same';
		/** Filters, sent as filter[name]=value or filter[name][from]=value. Filters on different fields combine with AND. */
		filter?: {
			/** Monthly search volume. */
			volume?: {
				from?: number;
				to?: number;
			};
			/** Estimated monthly traffic to the ranking URL. */
			traffic?: {
				from?: number;
				to?: number;
			};
			/** Share (%) of the keyword's total traffic captured by the domain. */
			traffic_percent?: {
				from?: number;
				to?: number;
			};
			/** Ranking position. */
			position?: {
				from?: number;
				to?: number;
			};
			/** Number of words in the keyword phrase. */
			keyword_count?: {
				from?: number;
				to?: number;
			};
			/** Character length of the keyword phrase. */
			characters_count?: {
				from?: number;
				to?: number;
			};
			/** Cost per click. USD. */
			cpc?: {
				from?: number;
				to?: number;
			};
			/** Estimated traffic value (PPC-equivalent). USD. */
			price?: {
				from?: number;
				to?: number;
			};
			/** Competition score (0.00–1.00). */
			competition?: {
				from?: number;
				to?: number;
			};
			/** Keyword difficulty. */
			difficulty?: {
				from?: number;
				to?: number;
			};
			/** Keyword text to match. */
			keyword?: string;
			/** Must-include keyword tokens. */
			multi_keyword_included?: string;
			/** Must-exclude keyword tokens. */
			multi_keyword_excluded?: string;
			/** Filter by ranking URL (substring/pattern). Single base array element only — no OR logic. Use the top-level url request param for an exact single-URL match. */
			url?: string;
			/** Comma-separated short codes — I (informational), N (navigational), T (transactional), C (commercial), L (local). Multi-value semantics: keyword passes if any listed intent matches. Unknown codes are silently ignored. */
			intents?: string;
		};
	};
	'domain.listPages': {
		/** Root domain to analyze (e.g., seranking.com). */
		target: string;
		/** Scope of analysis: base_domain – includes all subdomains under the registrable domain; domain – analyzes pages under the specified host only; url – analyzes a single, specific URL including its path and query parameters. */
		scope: 'base_domain' | 'domain' | 'url';
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Search traffic type for which data is retrieved: organic – organic search traffic; adv – paid search traffic. Defaults to organic. */
		type?: 'organic' | 'adv';
		/** Field by which results are sorted: keywords_count; traffic_sum; traffic_percent; price_sum. Defaults to keywords_count. */
		order_field?: string;
		/** Sorting order: asc – ascending; desc – descending. Defaults to desc. */
		order_type?: 'asc' | 'desc';
		/** Starting position for the paginated list. */
		offset?: number;
		/** Maximum number of pages to return in a single response. Defaults to 1000. */
		limit?: number;
		/** Filters, sent as filter[name]=value or filter[name][from]=value. Filters on different fields combine with AND. */
		filter?: {
			/** JSON string specifying the URL text that must be included. See Text search JSON structure for formatting details. */
			domain_url?: string;
			/** percentage of the total domain traffic contributed by the page to be included in the results. */
			domain_traffic_percent?: {
				from?: number;
				to?: number;
			};
			/** number of ranking keywords for the page to be included in the results. */
			keywords_count?: {
				from?: number;
				to?: number;
			};
			/** estimated monthly traffic for the page to be included in the results. */
			traffic_sum?: {
				from?: number;
				to?: number;
			};
			/** estimated traffic value (PPC equivalent) for the page to be included in the results. */
			price_sum?: {
				from?: number;
				to?: number;
			};
		};
	};
	'domain.listPaidAds': {
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Domain whose ads to list (e.g., booking.com). Pass exactly one of keyword and domain. */
		domain?: string;
		/** Specific keyword for which to retrieve paid ad data. Accepts any valid keyword string (e.g., new york hotels). Pass exactly one of keyword and domain. */
		keyword?: string;
		/** Starting year and month for the data retrieval period, formatted as YYYY-MM (e.g., 2017-01). */
		from?: string;
		/** Ending year and month for the data retrieval period, formatted as YYYY-MM (e.g., 2023-12). */
		to?: string;
		/** Page number for paginated results when retrieving domains advertising on the specified keyword (e.g., 1). Positive integer. Defaults to 1. */
		page?: number;
		/** Maximum number of domains advertising on the specified keyword to return per page. Accepts values from 1 to 100 (e.g., 20). Defaults to 100. */
		limit?: number;
	};
	'domain.listSubdomains': {
		/** Root domain to analyze (e.g., seranking.com). */
		target: string;
		/** Scope of analysis: base_domain – aggregates subdomains under the registrable domain; domain – aggregates subdomains under the specified host. */
		scope: 'base_domain' | 'domain' | 'url';
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Search traffic type for which data is retrieved: organic – organic search traffic; adv – paid search traffic. Defaults to organic. */
		type?: 'organic' | 'adv';
		/** Field by which results are sorted: keywords_count; traffic_sum; traffic_percent; price_sum. Defaults to keywords_count. */
		order_field?: string;
		/** Sorting order: asc – ascending; desc – descending. Defaults to desc. */
		order_type?: 'asc' | 'desc';
		/** Starting position for the paginated list. */
		offset?: number;
		/** Maximum number of subdomains to return in a single response (per page). Defaults to 1000. */
		limit?: number;
		/** Filters, sent as filter[name]=value or filter[name][from]=value. Filters on different fields combine with AND. */
		filter?: {
			/** JSON string specifying the subdomain or host text that must be included. See Text search JSON structure for formatting details. */
			domain_url?: string;
			/** percentage of the total domain traffic contributed by the subdomain or URL to be included in the results. */
			domain_traffic_percent?: {
				from?: number;
				to?: number;
			};
			/** number of ranking keywords for the subdomain or URL to be included in the results. */
			keywords_count?: {
				from?: number;
				to?: number;
			};
			/** estimated monthly traffic for the subdomain or URL to be included in the results. */
			traffic_sum?: {
				from?: number;
				to?: number;
			};
			/** estimated traffic value (PPC equivalent) for the subdomain or URL to be included in the results. */
			price_sum?: {
				from?: number;
				to?: number;
			};
		};
	};
	'keywords.getMetrics': {
		/** Country code of the regional keyword database (e.g., us). */
		source: string;
		/** Array of keywords to analyze, e.g. ["seo platform", "seranking.com"]. Between 1 and 5,000 keywords per request. */
		keywords: Array<string>;
		/** Field the results are sorted by: volume, cpc, difficulty, or competition. Defaults to cpc. */
		sort?: 'volume' | 'cpc' | 'difficulty' | 'competition';
		/** Sorting order: asc (ascending) or desc (descending). Defaults to desc. */
		sort_order?: 'asc' | 'desc';
		/** Start month of the history_trend window, YYYY-MM-DD (the day is ignored). Only takes effect together with history_to — sent on its own it is ignored. The window then runs from history_from through history_to inclusive, capped at the most recent 12 months. Must not be later than history_to. */
		history_from?: string;
		/** End month of the history_trend window, YYYY-MM-DD (the day is ignored). On its own it returns the 12 months ending at this month — e.g. 2024-05-01 returns 2023-06-01 through 2024-05-01. Combine with history_from for a shorter range. Must not be a future month. Defaults to Current month. */
		history_to?: string;
	};
	'keywords.listQuestions': {
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Seed keyword to retrieve question-style keywords (e.g., avocado). */
		keyword: string;
		/** Maximum number of keywords to return per page (e.g., 10). Positive integer. Defaults to 100. */
		limit?: number;
		/** Starting offset for pagination (e.g., 0). Non-negative integer. Defaults to 0. */
		offset?: number;
		/** Field by which keywords are sorted: keyword; volume; cpc; difficulty; competition. */
		sort?: string;
		/** Sorting order: asc – ascending; desc – descending. Defaults to desc. */
		sort_order?: 'asc' | 'desc';
		/** Indicates whether to include historical search volume trend data in the response: true; false. Defaults to FALSE. */
		history_trend?: boolean;
		/** Filters, sent as filter[name]=value or filter[name][from]=value. Filters on different fields combine with AND. */
		filter?: {
			/** monthly search volume (e.g., 5000). Non-negative integer. */
			volume?: {
				from?: number;
				to?: number;
			};
			/** keyword difficulty score. Integers from 0 to 100. */
			difficulty?: {
				from?: number;
				to?: number;
			};
			/** Cost Per Click (e.g., 3). Non-negative float. */
			cpc?: {
				from?: number;
				to?: number;
			};
			/** competition score (e.g., 0.7). Floats from 0.0 to 1.0. */
			competition?: {
				from?: number;
				to?: number;
			};
			/** number of words in the keyword (e.g., 5). Positive integer. */
			keyword_count?: {
				from?: number;
				to?: number;
			};
			/** character length of the keyword (e.g., 50). Positive integer. */
			characters_count?: {
				from?: number;
				to?: number;
			};
			/** Comma-separated list of SERP features to filter results (e.g., sge, images, top_stories). For acceptable values, see SERP features. */
			serp_features?: string;
			/** Comma-separated list of intent codes: I – informational; N – navigational; T – transactional; C – commercial; L – local */
			intents?: string;
			/** Keywords to include based on specific patterns. Each element is an array of objects with type (begins, contains, ends, exact) and value (string to match). */
			multi_keyword_included?: string;
			/** Keywords to exclude based on specific patterns. Each element is an array of objects with type (begins, contains, ends, exact) and value (string to match). */
			multi_keyword_excluded?: string;
		};
	};
	'keywords.listRelated': {
		/** Country code of the regional keyword database (e.g., us, uk). For acceptable values, see Regional database codes. */
		source: string;
		/** Seed keyword used to find related keywords (e.g., avocado). */
		keyword: string;
		/** Maximum number of keywords to return per page (e.g., 10). Positive integer. Defaults to 100. */
		limit?: number;
		/** Starting offset for pagination (e.g., 0). Non-negative integer. Defaults to 0. */
		offset?: number;
		/** Field by which keywords are sorted: keyword; volume; cpc; difficulty; competition. */
		sort?: string;
		/** Sorting order: asc – ascending; desc – descending. Defaults to desc. */
		sort_order?: 'asc' | 'desc';
		/** Indicates whether to include historical search volume trend data in the response: true; false. Defaults to FALSE. */
		history_trend?: boolean;
		/** Filters, sent as filter[name]=value or filter[name][from]=value. Filters on different fields combine with AND. */
		filter?: {
			/** monthly search volume (e.g., 5000). Non-negative integer. */
			volume?: {
				from?: number;
				to?: number;
			};
			/** keyword difficulty score. Integers from 0 to 100. */
			difficulty?: {
				from?: number;
				to?: number;
			};
			/** Cost Per Click (e.g., 3). Non-negative float. */
			cpc?: {
				from?: number;
				to?: number;
			};
			/** competition score (e.g., 0.7). Floats from 0.0 to 1.0. */
			competition?: {
				from?: number;
				to?: number;
			};
			/** number of words in the keyword (e.g., 5). Positive integer. */
			keyword_count?: {
				from?: number;
				to?: number;
			};
			/** character length of the keyword (e.g., 50). Positive integer. */
			characters_count?: {
				from?: number;
				to?: number;
			};
			/** Comma-separated list of SERP features to filter results (e.g., sge, images, top_stories). For acceptable values, see SERP features. */
			serp_features?: string;
			/** Comma-separated list of intent codes: I – informational; N – navigational; T – transactional; C – commercial; L – local */
			intents?: string;
			/** Keywords to include based on specific patterns. Each element is an array of objects with type (begins, contains, ends, exact) and value (string to match). */
			multi_keyword_included?: string;
			/** Keywords to exclude based on specific patterns. Each element is an array of objects with type (begins, contains, ends, exact) and value (string to match). */
			multi_keyword_excluded?: string;
		};
	};
	'keywords.listSimilar': {
		/** Country code of the regional keyword database (e.g., us). For acceptable values, see Regional database codes. */
		source: string;
		/** Seed keyword used to find similar keywords (e.g., avocado). */
		keyword: string;
		/** Maximum number of keywords to return per page (e.g., 10). Positive integer. Defaults to 100. */
		limit?: number;
		/** Starting offset for pagination (e.g., 0). Non-negative integer. Defaults to 0. */
		offset?: number;
		/** Field by which keywords are sorted: keyword; volume; cpc; difficulty; competition. */
		sort?: string;
		/** Sorting order: asc – ascending; desc – descending. Defaults to desc. */
		sort_order?: 'asc' | 'desc';
		/** Indicates whether to include historical search volume trend data in the response: true; false. Defaults to FALSE. */
		history_trend?: boolean;
		/** Filters, sent as filter[name]=value or filter[name][from]=value. Filters on different fields combine with AND. */
		filter?: {
			/** monthly search volume (e.g., 5000). Non-negative integer. */
			volume?: {
				from?: number;
				to?: number;
			};
			/** keyword difficulty score. Integers from 0 to 100. */
			difficulty?: {
				from?: number;
				to?: number;
			};
			/** Cost Per Click (e.g., 3). Non-negative float. */
			cpc?: {
				from?: number;
				to?: number;
			};
			/** competition score (e.g., 0.7). Floats from 0.0 to 1.0. */
			competition?: {
				from?: number;
				to?: number;
			};
			/** number of words in the keyword (e.g., 5). Positive integer. */
			keyword_count?: {
				from?: number;
				to?: number;
			};
			/** character length of the keyword (e.g., 50). Positive integer. */
			characters_count?: {
				from?: number;
				to?: number;
			};
			/** Comma-separated list of SERP features to filter results (e.g., sge, images, top_stories). For acceptable values, see SERP features. */
			serp_features?: string;
			/** Comma-separated list of intent codes: I – informational; N – navigational; T – transactional; C – commercial; L – local */
			intents?: string;
			/** Keywords to include based on specific patterns. Each element is an array of objects with type (begins, contains, ends, exact) and value (string to match). */
			multi_keyword_included?: string;
			/** Keywords to exclude based on specific patterns. Each element is an array of objects with type (begins, contains, ends, exact) and value (string to match). */
			multi_keyword_excluded?: string;
		};
	};
	'serp.addTasks': {
		/** Search engine name (currently only google is supported). */
		search_engine: 'google';
		/** Array of keywords, ≤ 255 characters each, e.g.: ["avocado", "interstellar"]. Up to 10 keywords per task can be included by default. Higher limits are available on custom plans. Submitting more keywords than allowed returns a 400 Bad Request error (for more information, see the Error handling… */
		query: Array<string>;
		/** Search device type. Supported values: "desktop", "mobile". */
		device: 'desktop' | 'mobile';
		/** Language code (ISO 639-1, e.g., fr). */
		language_code: string;
		/** SE Ranking internal location identifier. Retrieve available IDs using the Get locations endpoint. */
		location_id?: number;
		/** Google Ads location identifier. Retrieve available IDs using the Get locations endpoint or Google Ads Geo Target documentation. */
		google_ads_location_id?: number;
		/** Optional tag for grouping tasks. */
		tag?: string;
		/** What you expect the SERP of each keyword to contain, parallel to query (null for a keyword with no expectation). A reference for checking the collected SERP; it does not filter results or change the cost. */
		expected_serp?: Array<{
			/** Up to 10 domains expected in the top 10 results. */
			top10_domains?: Array<string>;
			/** A domain expected in the results. */
			domain?: string;
			/** The position domain is expected at, from 1 to 100. Requires domain. */
			position?: number;
		} | null>;
	};
	'serp.getAdvancedResults': {
		/** Unique ID of the query task for which advanced results are requested. */
		task_id: number;
	};
	'serp.getHtml': {
		/** Unique ID of the query task created using the Add SERP tasks method. */
		task_id: number;
	};
	'serp.getResults': {
		/** Unique ID of the query task created using the Add SERP tasks method. */
		task_id: number;
	};
	'serp.listLocations': {
		/** Country code to filter locations by country. For acceptable values, see Regional database codes. */
		country_code?: string;
		/** Parameter for matching a specific city. */
		q?: string;
		/** Additional data to include in the response; currently supports google_ads_location_id. */
		include?: string;
	};
	'serp.listTasks': Record<string, never>;
};

export type SeRankingOperationOutputs = {
	'account.getSubscription': {
		subscription_info?: {
			/** Subscription status (e.g., active). */
			status?: string | null;
			/** Start date (YYYY-MM-DD). */
			start_date?: string | null;
			/** Expiry date (YYYY-MM-DD), as the API spells it (live 2026-12-08). */
			expiraton_date?: string | null;
			/** Expiry date (YYYY-MM-DD), as SE Ranking's reference spells it. */
			expiration_date?: string | null;
			/** Credits in the subscription. */
			units_limit?: number | null;
			/** Credits left. */
			units_left?: number | null;
		} | null;
	};
	'aiSearch.discoverBrands': {
		brands?: Array<SeRankingJsonValue> | null;
	};
	'aiSearch.getLeaderboard': {
		results?: Record<
			string,
			{
				chatgpt?: {
					brand_presence?: SeRankingJsonValue | null;
					link_presence?: SeRankingJsonValue | null;
				} | null;
				'ai-overview'?: {
					brand_presence?: SeRankingJsonValue | null;
					link_presence?: SeRankingJsonValue | null;
				} | null;
			}
		> | null;
		request_metadata?: {
			engines?: Array<SeRankingJsonValue> | null;
			competitors?: Array<SeRankingJsonValue> | null;
			source?: SeRankingJsonValue | null;
			primary?: SeRankingJsonValue | null;
		} | null;
		leaderboard?: Array<{
			rank?: SeRankingJsonValue | null;
			link_presence?: SeRankingJsonValue | null;
			share_of_voice?: SeRankingJsonValue | null;
			is_primary_target?: SeRankingJsonValue | null;
			brand_presence?: SeRankingJsonValue | null;
			domain?: SeRankingJsonValue | null;
		}> | null;
	};
	'aiSearch.getOverview': {
		summary?: {
			brand_presence?: {
				current?: SeRankingJsonValue | null;
				previous?: SeRankingJsonValue | null;
				change_absolute?: SeRankingJsonValue | null;
				change_percent?: SeRankingJsonValue | null;
			} | null;
			link_presence?: {
				current?: SeRankingJsonValue | null;
				previous?: SeRankingJsonValue | null;
				change_absolute?: SeRankingJsonValue | null;
				change_percent?: SeRankingJsonValue | null;
			} | null;
			average_position?: {
				current?: SeRankingJsonValue | null;
				previous?: SeRankingJsonValue | null;
				change_absolute?: SeRankingJsonValue | null;
				change_percent?: SeRankingJsonValue | null;
			} | null;
			ai_opportunity_traffic?: {
				current?: SeRankingJsonValue | null;
				previous?: SeRankingJsonValue | null;
				change_absolute?: SeRankingJsonValue | null;
				change_percent?: SeRankingJsonValue | null;
			} | null;
		} | null;
		time_series?: {
			overall_traffic?: Array<{
				date?: SeRankingJsonValue | null;
				value?: SeRankingJsonValue | null;
			}> | null;
			organic_traffic?: Array<{
				date?: SeRankingJsonValue | null;
				value?: SeRankingJsonValue | null;
			}> | null;
			ai_traffic?: Array<{
				date?: SeRankingJsonValue | null;
				value?: SeRankingJsonValue | null;
			}> | null;
			link_presence?: Array<{
				date?: SeRankingJsonValue | null;
				value?: SeRankingJsonValue | null;
			}> | null;
			average_position?: Array<{
				date?: SeRankingJsonValue | null;
				value?: SeRankingJsonValue | null;
			}> | null;
		} | null;
	};
	'aiSearch.listPromptsByBrand': {
		total?: SeRankingJsonValue | null;
		date?: SeRankingJsonValue | null;
		prompts?: Array<{
			prompt?: SeRankingJsonValue | null;
			volume?: SeRankingJsonValue | null;
			type?: SeRankingJsonValue | null;
			answer?: {
				text?: SeRankingJsonValue | null;
				links?: Array<SeRankingJsonValue> | null;
			} | null;
		}> | null;
	};
	'aiSearch.listPromptsByTarget': {
		total?: SeRankingJsonValue | null;
		date?: SeRankingJsonValue | null;
		prompts?: Array<{
			prompt?: SeRankingJsonValue | null;
			volume?: SeRankingJsonValue | null;
			type?: SeRankingJsonValue | null;
			answer?: {
				text?: SeRankingJsonValue | null;
				links?: Array<SeRankingJsonValue> | null;
			} | null;
		}> | null;
	};
	'audits.create': {
		id?: SeRankingJsonValue | null;
	};
	'audits.createAdvanced': {
		id?: SeRankingJsonValue | null;
	};
	'audits.delete': Array<SeRankingJsonValue>;
	'audits.getHistory': {
		audit_time?: SeRankingJsonValue | null;
		domain_data?: {
			dt?: SeRankingJsonValue | null;
			domain?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			index_google?: SeRankingJsonValue | null;
		} | null;
		settings?: {
			source_site?: SeRankingJsonValue | null;
			source_sitemap?: SeRankingJsonValue | null;
			max_pages?: SeRankingJsonValue | null;
			max_depth?: SeRankingJsonValue | null;
		} | null;
		pages_data?: {
			css3xx?: SeRankingJsonValue | null;
			css_big?: SeRankingJsonValue | null;
			h1_long?: SeRankingJsonValue | null;
			http4xx?: SeRankingJsonValue | null;
			title_duplicate?: SeRankingJsonValue | null;
			description_duplicate?: SeRankingJsonValue | null;
		} | null;
		totals?: {
			total_pages?: SeRankingJsonValue | null;
			total_warnings?: SeRankingJsonValue | null;
			total_errors?: SeRankingJsonValue | null;
			total_passed?: SeRankingJsonValue | null;
		} | null;
		version?: SeRankingJsonValue | null;
	};
	'audits.getPageIssues': {
		url?: SeRankingJsonValue | null;
		page_data?: {
			h1?: SeRankingJsonValue | null;
			h2?: SeRankingJsonValue | null;
			js?: SeRankingJsonValue | null;
			css?: SeRankingJsonValue | null;
			doc?: SeRankingJsonValue | null;
			img?: SeRankingJsonValue | null;
			lang?: SeRankingJsonValue | null;
			cache?: SeRankingJsonValue | null;
			chars?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			words?: SeRankingJsonValue | null;
			ext_js?: SeRankingJsonValue | null;
			h1_len?: SeRankingJsonValue | null;
			h2_len?: SeRankingJsonValue | null;
			robots?: SeRankingJsonValue | null;
			ext_doc?: SeRankingJsonValue | null;
			h1_hash?: SeRankingJsonValue | null;
			inlinks?: SeRankingJsonValue | null;
			js_size?: SeRankingJsonValue | null;
			css_size?: SeRankingJsonValue | null;
			encoding?: SeRankingJsonValue | null;
			h1_count?: SeRankingJsonValue | null;
			h2_count?: SeRankingJsonValue | null;
			h3_count?: SeRankingJsonValue | null;
			h4_count?: SeRankingJsonValue | null;
			img_size?: SeRankingJsonValue | null;
			refpages?: SeRankingJsonValue | null;
			canonical?: SeRankingJsonValue | null;
			title_len?: SeRankingJsonValue | null;
			html_ratio?: SeRankingJsonValue | null;
			time_check?: SeRankingJsonValue | null;
			title_hash?: SeRankingJsonValue | null;
			description?: SeRankingJsonValue | null;
			total_links?: SeRankingJsonValue | null;
			errors_count?: SeRankingJsonValue | null;
			issues_count?: SeRankingJsonValue | null;
			num_keywords?: SeRankingJsonValue | null;
			notices_count?: SeRankingJsonValue | null;
			redirect_count?: SeRankingJsonValue | null;
			redirect_links?: SeRankingJsonValue | null;
			warnings_count?: SeRankingJsonValue | null;
			description_len?: SeRankingJsonValue | null;
			description_hash?: SeRankingJsonValue | null;
			traffic_forecast?: SeRankingJsonValue | null;
			last_modified?: SeRankingJsonValue | null;
		} | null;
		issues?: Array<{
			code?: SeRankingJsonValue | null;
			type?: SeRankingJsonValue | null;
			group?: SeRankingJsonValue | null;
			snippet?: {
				type?: SeRankingJsonValue | null;
				value?: SeRankingJsonValue | null;
			} | null;
		}> | null;
	};
	'audits.getReport': {
		total_pages?: SeRankingJsonValue | null;
		total_warnings?: SeRankingJsonValue | null;
		total_errors?: SeRankingJsonValue | null;
		total_passed?: SeRankingJsonValue | null;
		total_notices?: SeRankingJsonValue | null;
		is_finished?: SeRankingJsonValue | null;
		domain_props?: {
			dt?: SeRankingJsonValue | null;
			domain?: SeRankingJsonValue | null;
			domains?: SeRankingJsonValue | null;
			expdate?: SeRankingJsonValue | null;
			updated?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			index_bing?: SeRankingJsonValue | null;
			all_checked?: SeRankingJsonValue | null;
			index_yahoo?: SeRankingJsonValue | null;
			index_google?: SeRankingJsonValue | null;
		} | null;
		sections?: Array<{
			uid?: SeRankingJsonValue | null;
			name?: SeRankingJsonValue | null;
			props?: {
				no_https?: {
					code?: SeRankingJsonValue | null;
					status?: SeRankingJsonValue | null;
					name?: SeRankingJsonValue | null;
					value?: SeRankingJsonValue | null;
				} | null;
				mixed_content?: {
					code?: SeRankingJsonValue | null;
					status?: SeRankingJsonValue | null;
					name?: SeRankingJsonValue | null;
					value?: SeRankingJsonValue | null;
				} | null;
				http4xx?: {
					code?: SeRankingJsonValue | null;
					status?: SeRankingJsonValue | null;
					name?: SeRankingJsonValue | null;
					value?: SeRankingJsonValue | null;
				} | null;
				blocked_by_noindex?: {
					code?: SeRankingJsonValue | null;
					status?: SeRankingJsonValue | null;
					name?: SeRankingJsonValue | null;
					value?: SeRankingJsonValue | null;
				} | null;
			} | null;
		}> | null;
		score_percent?: SeRankingJsonValue | null;
		audit_time?: SeRankingJsonValue | null;
		version?: SeRankingJsonValue | null;
	};
	'audits.getStatus': {
		total_pages?: SeRankingJsonValue | null;
		total_warnings?: SeRankingJsonValue | null;
		total_errors?: SeRankingJsonValue | null;
		total_passed?: SeRankingJsonValue | null;
		status?: SeRankingJsonValue | null;
		start_time?: SeRankingJsonValue | null;
		audit_time?: SeRankingJsonValue | null;
	};
	'audits.list': {
		items?: Array<{
			id?: SeRankingJsonValue | null;
			group_id?: SeRankingJsonValue | null;
			url?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			has_project?: SeRankingJsonValue | null;
			site_id?: SeRankingJsonValue | null;
			last_update?: SeRankingJsonValue | null;
			status?: SeRankingJsonValue | null;
			error?: SeRankingJsonValue | null;
			error_params?: SeRankingJsonValue | null;
			stats?: {
				score?: SeRankingJsonValue | null;
				errors?: SeRankingJsonValue | null;
				warnings?: SeRankingJsonValue | null;
				notices?: SeRankingJsonValue | null;
				crawled?: SeRankingJsonValue | null;
			} | null;
			prev_stats?: SeRankingJsonValue | null;
			version?: SeRankingJsonValue | null;
			owner_account_id?: SeRankingJsonValue | null;
			is_new?: SeRankingJsonValue | null;
		}> | null;
		total?: SeRankingJsonValue | null;
	};
	'audits.listIssuePages': {
		total_urls?: SeRankingJsonValue | null;
		urls?: Array<SeRankingJsonValue> | null;
		urls_type?: SeRankingJsonValue | null;
	};
	'audits.listLinks': {
		total?: SeRankingJsonValue | null;
		items?: Array<{
			url?: SeRankingJsonValue | null;
			id?: SeRankingJsonValue | null;
			status?: SeRankingJsonValue | null;
			type?: SeRankingJsonValue | null;
			source_url?: SeRankingJsonValue | null;
			source_noindex?: SeRankingJsonValue | null;
			nofollow?: SeRankingJsonValue | null;
			alt?: SeRankingJsonValue | null;
			anchor_type?: SeRankingJsonValue | null;
			anchor?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
		}> | null;
	};
	'audits.listPages': {
		total?: SeRankingJsonValue | null;
		items?: Array<{
			id?: SeRankingJsonValue | null;
			url?: SeRankingJsonValue | null;
			url_len?: SeRankingJsonValue | null;
			type?: SeRankingJsonValue | null;
			url_protocol?: SeRankingJsonValue | null;
			sitemap?: SeRankingJsonValue | null;
			status?: SeRankingJsonValue | null;
			size?: SeRankingJsonValue | null;
			depth?: SeRankingJsonValue | null;
			noindex?: SeRankingJsonValue | null;
			first_ms?: SeRankingJsonValue | null;
			load_ms?: SeRankingJsonValue | null;
			robots?: SeRankingJsonValue | null;
			nofollow?: SeRankingJsonValue | null;
			xrobots?: SeRankingJsonValue | null;
			title_len?: SeRankingJsonValue | null;
			description_len?: SeRankingJsonValue | null;
			chars?: SeRankingJsonValue | null;
			h1_len?: SeRankingJsonValue | null;
			h2_len?: SeRankingJsonValue | null;
			html_ratio?: SeRankingJsonValue | null;
			blocked_robots?: SeRankingJsonValue | null;
			img?: SeRankingJsonValue | null;
			hreflang?: SeRankingJsonValue | null;
			hreflang_link?: SeRankingJsonValue | null;
			refresh_time?: SeRankingJsonValue | null;
			meta_refresh?: SeRankingJsonValue | null;
			redirect_url?: SeRankingJsonValue | null;
			canonical_url?: SeRankingJsonValue | null;
			single_h1?: SeRankingJsonValue | null;
			single_h2?: SeRankingJsonValue | null;
			h3_count?: SeRankingJsonValue | null;
			h4_count?: SeRankingJsonValue | null;
			h5_count?: SeRankingJsonValue | null;
			h6_count?: SeRankingJsonValue | null;
			words_count?: SeRankingJsonValue | null;
			total_links?: SeRankingJsonValue | null;
			mixed_count?: SeRankingJsonValue | null;
			mixed?: SeRankingJsonValue | null;
			last_modified?: SeRankingJsonValue | null;
			content_hash?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			description?: SeRankingJsonValue | null;
			h1?: SeRankingJsonValue | null;
			h2?: SeRankingJsonValue | null;
			issues?: SeRankingJsonValue | null;
			errors?: SeRankingJsonValue | null;
			warnings?: SeRankingJsonValue | null;
			notices?: SeRankingJsonValue | null;
			refpages?: SeRankingJsonValue | null;
			inlinks?: SeRankingJsonValue | null;
			inlinks_nofollow?: SeRankingJsonValue | null;
			inlinks_follow?: SeRankingJsonValue | null;
			redirect_links?: SeRankingJsonValue | null;
			redirect_count?: SeRankingJsonValue | null;
			img_size?: SeRankingJsonValue | null;
			css_size?: SeRankingJsonValue | null;
			js_size?: SeRankingJsonValue | null;
			outlinks_external?: SeRankingJsonValue | null;
			outlinks_internal?: SeRankingJsonValue | null;
			title_duplicate?: SeRankingJsonValue | null;
			description_duplicate?: SeRankingJsonValue | null;
			h1_duplicate?: SeRankingJsonValue | null;
			amp?: SeRankingJsonValue | null;
			indexable?: SeRankingJsonValue | null;
			indexable_status?: SeRankingJsonValue | null;
			traffic_forecast?: SeRankingJsonValue | null;
			num_keywords?: SeRankingJsonValue | null;
			recheck_status?: SeRankingJsonValue | null;
			time_check?: SeRankingJsonValue | null;
		}> | null;
	};
	'audits.recheck': Array<SeRankingJsonValue>;
	'audits.recheckAdvanced': Array<SeRankingJsonValue>;
	'audits.updateTitle': Array<SeRankingJsonValue>;
	'backlinks.count': {
		metrics?: Array<{
			target?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.countReferringDomains': {
		metrics?: Array<{
			target?: SeRankingJsonValue | null;
			refdomains?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.countReferringIps': {
		metrics?: Array<{
			target?: SeRankingJsonValue | null;
			ips?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.countReferringSubnets': {
		metrics?: Array<{
			target?: SeRankingJsonValue | null;
			subnets?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.export': {
		task_status?: SeRankingJsonValue | null;
		task_id?: SeRankingJsonValue | null;
		download_file?: SeRankingJsonValue | null;
	};
	'backlinks.getAuthority': {
		pages?: Array<{
			url?: SeRankingJsonValue | null;
			inlink_rank?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getCumulativeHistory': {
		backlinks_count?: Array<{
			date?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getDomainAuthority': {
		pages?: Array<{
			url?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getDomainAuthorityDistribution': {
		histogram?: Array<{
			domain_inlink_rank?: SeRankingJsonValue | null;
			refdomains?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getDomainAuthorityHistory': {
		ranks?: Array<{
			date?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getExportStatus': {
		task_status?: SeRankingJsonValue | null;
		task_id?: SeRankingJsonValue | null;
		download_file?: SeRankingJsonValue | null;
	};
	'backlinks.getHistoryCounts': {
		new_lost_backlinks_count?: Array<{
			date?: SeRankingJsonValue | null;
			new?: SeRankingJsonValue | null;
			lost?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getMetrics': {
		metrics?: Array<{
			target?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			refdomains?: SeRankingJsonValue | null;
			subnets?: SeRankingJsonValue | null;
			ips?: SeRankingJsonValue | null;
			nofollow_backlinks?: SeRankingJsonValue | null;
			dofollow_backlinks?: SeRankingJsonValue | null;
			edu_backlinks?: SeRankingJsonValue | null;
			gov_backlinks?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getPageAuthority': {
		pages?: Array<{
			url?: SeRankingJsonValue | null;
			inlink_rank?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getPageAuthorityHistory': {
		ranks?: Array<{
			date?: SeRankingJsonValue | null;
			inlink_rank?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getReferringDomainHistoryCounts': {
		new_lost_refdomains_count?: Array<{
			date?: SeRankingJsonValue | null;
			new?: SeRankingJsonValue | null;
			lost?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.getSummary': {
		summary?: Array<{
			target?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			refdomains?: SeRankingJsonValue | null;
			subnets?: SeRankingJsonValue | null;
			ips?: SeRankingJsonValue | null;
			nofollow_backlinks?: SeRankingJsonValue | null;
			dofollow_backlinks?: SeRankingJsonValue | null;
			edu_backlinks?: SeRankingJsonValue | null;
			gov_backlinks?: SeRankingJsonValue | null;
			inlink_rank?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
			from_home_page_backlinks?: SeRankingJsonValue | null;
			dofollow_from_home_page_backlinks?: SeRankingJsonValue | null;
			text_backlinks?: SeRankingJsonValue | null;
			dofollow_refdomains?: SeRankingJsonValue | null;
			from_home_page_refdomains?: SeRankingJsonValue | null;
			edu_refdomains?: SeRankingJsonValue | null;
			gov_refdomains?: SeRankingJsonValue | null;
			anchors?: SeRankingJsonValue | null;
			dofollow_anchors?: SeRankingJsonValue | null;
			pages_with_backlinks?: SeRankingJsonValue | null;
			top_anchors_by_backlinks?: Array<{
				anchor?: SeRankingJsonValue | null;
				backlinks?: SeRankingJsonValue | null;
			}> | null;
			top_anchors_by_refdomains?: Array<{
				anchor?: SeRankingJsonValue | null;
				refdomains?: SeRankingJsonValue | null;
			}> | null;
			top_pages_by_backlinks?: Array<{
				url?: SeRankingJsonValue | null;
				backlinks?: SeRankingJsonValue | null;
			}> | null;
			top_pages_by_refdomains?: Array<{
				url?: SeRankingJsonValue | null;
				refdomains?: SeRankingJsonValue | null;
			}> | null;
			top_tlds?: Array<{
				tld?: SeRankingJsonValue | null;
				count?: SeRankingJsonValue | null;
			}> | null;
			top_countries?: Array<{
				country?: SeRankingJsonValue | null;
				count?: SeRankingJsonValue | null;
			}> | null;
		}> | null;
	};
	'backlinks.list': {
		backlinks?: Array<{
			url_from?: SeRankingJsonValue | null;
			url_to?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			anchor?: SeRankingJsonValue | null;
			alt?: SeRankingJsonValue | null;
			nofollow?: SeRankingJsonValue | null;
			image?: SeRankingJsonValue | null;
			image_source?: SeRankingJsonValue | null;
			inlink_rank?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
			last_visited?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.listAll': {
		backlinks?: Array<{
			url_from?: SeRankingJsonValue | null;
			url_to?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			anchor?: SeRankingJsonValue | null;
			alt?: SeRankingJsonValue | null;
			nofollow?: SeRankingJsonValue | null;
			image?: SeRankingJsonValue | null;
			image_source?: SeRankingJsonValue | null;
			inlink_rank?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
			last_visited?: SeRankingJsonValue | null;
		}> | null;
		/** Cursor for the next page, passed back as next; absent on the last page. */
		next?: string | null;
	};
	'backlinks.listAnchors': {
		anchors?: Array<{
			anchor?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			refdomains?: SeRankingJsonValue | null;
			dofollow_backlinks?: SeRankingJsonValue | null;
			nofollow_backlinks?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
			last_visited?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.listHistory': {
		new_lost_backlinks?: Array<{
			new_lost_date?: SeRankingJsonValue | null;
			new_lost_type?: SeRankingJsonValue | null;
			url_from?: SeRankingJsonValue | null;
			url_to?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			anchor?: SeRankingJsonValue | null;
			alt?: SeRankingJsonValue | null;
			link_type?: SeRankingJsonValue | null;
			nofollow?: SeRankingJsonValue | null;
			image?: SeRankingJsonValue | null;
			image_source?: SeRankingJsonValue | null;
			redirect_chain?: SeRankingJsonValue | null;
			redirect_chain_urls?: Array<SeRankingJsonValue> | null;
			reason_lost?: SeRankingJsonValue | null;
			inlink_rank?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.listIndexedPages': {
		pages?: Array<{
			url?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			refdomains?: SeRankingJsonValue | null;
			dofollow_backlinks?: SeRankingJsonValue | null;
			nofollow_backlinks?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
			last_visited?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.listReferringDomainHistory': {
		new_lost_refdomains?: Array<{
			new_lost_date?: SeRankingJsonValue | null;
			new_lost_type?: SeRankingJsonValue | null;
			refdomain?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			dofollow_backlinks?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.listReferringDomains': {
		refdomains?: Array<{
			refdomain?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			dofollow_backlinks?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
			domain_inlink_rank?: SeRankingJsonValue | null;
		}> | null;
	};
	'backlinks.listReferringIps': {
		ips?: Array<{
			ip?: SeRankingJsonValue | null;
			backlinks?: SeRankingJsonValue | null;
			refdomains?: SeRankingJsonValue | null;
			first_seen?: SeRankingJsonValue | null;
			last_visited?: SeRankingJsonValue | null;
		}> | null;
	};
	'domain.compareKeywords': Array<{
		keyword?: SeRankingJsonValue | null;
		volume?: SeRankingJsonValue | null;
		cpc?: SeRankingJsonValue | null;
		competition?: SeRankingJsonValue | null;
		difficulty?: SeRankingJsonValue | null;
		total_sites?: SeRankingJsonValue | null;
		intents?: Array<SeRankingJsonValue> | null;
		serp_features?: Array<SeRankingJsonValue> | null;
		compare_position?: SeRankingJsonValue | null;
		compare_url?: SeRankingJsonValue | null;
		compare_price?: SeRankingJsonValue | null;
		compare_traffic?: SeRankingJsonValue | null;
		position?: SeRankingJsonValue | null;
		url?: SeRankingJsonValue | null;
		price?: SeRankingJsonValue | null;
		traffic?: SeRankingJsonValue | null;
	}>;
	'domain.getHistory': Array<{
		keywords_count?: SeRankingJsonValue | null;
		traffic_sum?: SeRankingJsonValue | null;
		top1_5?: SeRankingJsonValue | null;
		top6_10?: SeRankingJsonValue | null;
		top11_20?: SeRankingJsonValue | null;
		top21_50?: SeRankingJsonValue | null;
		top51_100?: SeRankingJsonValue | null;
		year?: SeRankingJsonValue | null;
		month?: SeRankingJsonValue | null;
		price_sum?: SeRankingJsonValue | null;
		top1_2?: SeRankingJsonValue | null;
		top3_5?: SeRankingJsonValue | null;
		top6_8?: SeRankingJsonValue | null;
		top9_11?: SeRankingJsonValue | null;
	}>;
	'domain.getRegionalOverview': {
		organic?: {
			base_domain?: SeRankingJsonValue | null;
			price_sum?: SeRankingJsonValue | null;
			traffic_sum?: SeRankingJsonValue | null;
			keywords_new_count?: SeRankingJsonValue | null;
			keywords_down_count?: SeRankingJsonValue | null;
			keywords_up_count?: SeRankingJsonValue | null;
			keywords_equal_count?: SeRankingJsonValue | null;
			keywords_lost_count?: SeRankingJsonValue | null;
			keywords_count?: SeRankingJsonValue | null;
			top1_5?: SeRankingJsonValue | null;
			top6_10?: SeRankingJsonValue | null;
			top11_20?: SeRankingJsonValue | null;
			top21_50?: SeRankingJsonValue | null;
			top51_100?: SeRankingJsonValue | null;
			year?: SeRankingJsonValue | null;
			month?: SeRankingJsonValue | null;
		} | null;
		adv?: {
			base_domain?: SeRankingJsonValue | null;
			price_sum?: SeRankingJsonValue | null;
			traffic_sum?: SeRankingJsonValue | null;
			keywords_new_count?: SeRankingJsonValue | null;
			keywords_down_count?: SeRankingJsonValue | null;
			keywords_up_count?: SeRankingJsonValue | null;
			keywords_equal_count?: SeRankingJsonValue | null;
			keywords_lost_count?: SeRankingJsonValue | null;
			keywords_count?: SeRankingJsonValue | null;
			top1_2?: SeRankingJsonValue | null;
			top3_5?: SeRankingJsonValue | null;
			top6_8?: SeRankingJsonValue | null;
			top9_11?: SeRankingJsonValue | null;
			year?: SeRankingJsonValue | null;
			month?: SeRankingJsonValue | null;
		} | null;
	};
	'domain.getUrlOverview': {
		organic?: Array<{
			source?: SeRankingJsonValue | null;
			keywords_count?: SeRankingJsonValue | null;
			traffic_sum?: SeRankingJsonValue | null;
			price_sum?: SeRankingJsonValue | null;
		}> | null;
		adv?: Array<{
			source?: SeRankingJsonValue | null;
			keywords_count?: SeRankingJsonValue | null;
			traffic_sum?: SeRankingJsonValue | null;
			price_sum?: SeRankingJsonValue | null;
		}> | null;
	};
	'domain.getWorldwideOverview': {
		organic?: Array<{
			source?: SeRankingJsonValue | null;
			country?: SeRankingJsonValue | null;
			keywords_count?: SeRankingJsonValue | null;
			traffic_sum?: SeRankingJsonValue | null;
			price_sum?: SeRankingJsonValue | null;
			positions_new_count?: SeRankingJsonValue | null;
			positions_up_count?: SeRankingJsonValue | null;
			positions_down_count?: SeRankingJsonValue | null;
			positions_lost_count?: SeRankingJsonValue | null;
			positions_equal_count?: SeRankingJsonValue | null;
			positions_tops?: {
				top1_5?: SeRankingJsonValue | null;
				top6_10?: SeRankingJsonValue | null;
				top11_20?: SeRankingJsonValue | null;
				top21_50?: SeRankingJsonValue | null;
				top51_100?: SeRankingJsonValue | null;
			} | null;
		}> | null;
		adv?: Array<{
			source?: SeRankingJsonValue | null;
			country?: SeRankingJsonValue | null;
			keywords_count?: SeRankingJsonValue | null;
			traffic_sum?: SeRankingJsonValue | null;
			price_sum?: SeRankingJsonValue | null;
			positions_new_count?: SeRankingJsonValue | null;
			positions_up_count?: SeRankingJsonValue | null;
			positions_down_count?: SeRankingJsonValue | null;
			positions_lost_count?: SeRankingJsonValue | null;
			positions_equal_count?: SeRankingJsonValue | null;
			positions_tops?: {
				top1_2?: SeRankingJsonValue | null;
				top3_5?: SeRankingJsonValue | null;
				top6_8?: SeRankingJsonValue | null;
				top9_11?: SeRankingJsonValue | null;
			} | null;
		}> | null;
	};
	'domain.listCompetitors': Array<{
		domain?: SeRankingJsonValue | null;
		common_keywords?: SeRankingJsonValue | null;
		domain_relevance?: SeRankingJsonValue | null;
		total_keywords?: SeRankingJsonValue | null;
		missing_keywords?: SeRankingJsonValue | null;
		traffic_sum?: SeRankingJsonValue | null;
		price_sum?: SeRankingJsonValue | null;
	}>;
	'domain.listKeywords': Array<{
		block_type?: SeRankingJsonValue | null;
		block_position?: SeRankingJsonValue | null;
		keyword?: SeRankingJsonValue | null;
		position?: SeRankingJsonValue | null;
		prev_pos?: SeRankingJsonValue | null;
		volume?: SeRankingJsonValue | null;
		cpc?: SeRankingJsonValue | null;
		competition?: SeRankingJsonValue | null;
		url?: SeRankingJsonValue | null;
		difficulty?: SeRankingJsonValue | null;
		total_sites?: SeRankingJsonValue | null;
		traffic?: SeRankingJsonValue | null;
		traffic_percent?: SeRankingJsonValue | null;
		price?: SeRankingJsonValue | null;
		serp_features?: Array<SeRankingJsonValue> | null;
		intents?: Array<SeRankingJsonValue> | null;
		previous_position?: SeRankingJsonValue | null;
	}>;
	'domain.listPages': Array<{
		traffic_sum?: SeRankingJsonValue | null;
		traffic_percent?: SeRankingJsonValue | null;
		price_sum?: SeRankingJsonValue | null;
		keywords_count?: SeRankingJsonValue | null;
		url?: SeRankingJsonValue | null;
		title?: SeRankingJsonValue | null;
		intents?: {
			I?: {
				count?: SeRankingJsonValue | null;
				traffic?: SeRankingJsonValue | null;
				percents?: SeRankingJsonValue | null;
			} | null;
			N?: {
				count?: SeRankingJsonValue | null;
				traffic?: SeRankingJsonValue | null;
				percents?: SeRankingJsonValue | null;
			} | null;
			L?: {
				count?: SeRankingJsonValue | null;
				traffic?: SeRankingJsonValue | null;
				percents?: SeRankingJsonValue | null;
			} | null;
			C?: {
				count?: SeRankingJsonValue | null;
				traffic?: SeRankingJsonValue | null;
				percents?: SeRankingJsonValue | null;
			} | null;
			T?: {
				count?: SeRankingJsonValue | null;
				traffic?: SeRankingJsonValue | null;
				percents?: SeRankingJsonValue | null;
			} | null;
		} | null;
	}>;
	'domain.listPaidAds': Array<{
		domain?: SeRankingJsonValue | null;
		ads_count?: SeRankingJsonValue | null;
		keywords_count?: SeRankingJsonValue | null;
		traffic_sum?: SeRankingJsonValue | null;
		price_sum?: SeRankingJsonValue | null;
		snippets?:
			| (
					| Record<
							string,
							{
								position?: SeRankingJsonValue | null;
								snippet_title?: SeRankingJsonValue | null;
								snippet_description?: SeRankingJsonValue | null;
								snippet_display_url?: SeRankingJsonValue | null;
								snippet_count?: SeRankingJsonValue | null;
								url?: SeRankingJsonValue | null;
								snippet_num?: SeRankingJsonValue | null;
							}
					  >
					| Array<SeRankingJsonValue>
			  )
			| null;
		keyword?: SeRankingJsonValue | null;
		competition?: SeRankingJsonValue | null;
		cpc?: SeRankingJsonValue | null;
		volume?: SeRankingJsonValue | null;
	}>;
	'domain.listSubdomains': Array<{
		traffic_sum?: SeRankingJsonValue | null;
		traffic_percent?: SeRankingJsonValue | null;
		price_sum?: SeRankingJsonValue | null;
		keywords_count?: SeRankingJsonValue | null;
		url?: SeRankingJsonValue | null;
	}>;
	'keywords.getMetrics': Array<{
		is_data_found?: SeRankingJsonValue | null;
		keyword?: SeRankingJsonValue | null;
		volume?: SeRankingJsonValue | null;
		cpc?: SeRankingJsonValue | null;
		competition?: SeRankingJsonValue | null;
		difficulty?: SeRankingJsonValue | null;
		intents?: Array<SeRankingJsonValue> | null;
		history_trend?: Record<string, SeRankingJsonValue> | null;
	}>;
	'keywords.listQuestions': {
		total?: SeRankingJsonValue | null;
		keywords?: Array<{
			keyword?: SeRankingJsonValue | null;
			cpc?: SeRankingJsonValue | null;
			difficulty?: SeRankingJsonValue | null;
			volume?: SeRankingJsonValue | null;
			competition?: SeRankingJsonValue | null;
			serp_features?: Array<SeRankingJsonValue> | null;
			intents?: Array<SeRankingJsonValue> | null;
			history_trend?: SeRankingJsonValue | null;
		}> | null;
	};
	'keywords.listRelated': {
		total?: SeRankingJsonValue | null;
		keywords?: Array<{
			keyword?: SeRankingJsonValue | null;
			cpc?: SeRankingJsonValue | null;
			difficulty?: SeRankingJsonValue | null;
			volume?: SeRankingJsonValue | null;
			competition?: SeRankingJsonValue | null;
			serp_features?: Array<SeRankingJsonValue> | null;
			relevance?: SeRankingJsonValue | null;
			intents?: Array<SeRankingJsonValue> | null;
			history_trend?: Record<string, SeRankingJsonValue> | null;
		}> | null;
	};
	'keywords.listSimilar': {
		total?: SeRankingJsonValue | null;
		keywords?: Array<{
			keyword?: SeRankingJsonValue | null;
			volume?: SeRankingJsonValue | null;
			cpc?: SeRankingJsonValue | null;
			difficulty?: SeRankingJsonValue | null;
			competition?: SeRankingJsonValue | null;
			intents?: Array<SeRankingJsonValue> | null;
			serp_features?: Array<SeRankingJsonValue> | null;
			history_trend?: Record<string, SeRankingJsonValue> | null;
		}> | null;
	};
	'serp.addTasks': Array<{
		id?: SeRankingJsonValue | null;
		query?: SeRankingJsonValue | null;
		device?: SeRankingJsonValue | null;
		location_id?: SeRankingJsonValue | null;
		google_ads_location_id?: SeRankingJsonValue | null;
		language_code?: SeRankingJsonValue | null;
		is_completed?: SeRankingJsonValue | null;
		added?: SeRankingJsonValue | null;
	}>;
	'serp.getAdvancedResults': {
		status?: SeRankingJsonValue | null;
		request_metadata?: {
			keyword?: SeRankingJsonValue | null;
			device?: SeRankingJsonValue | null;
			location_id?: SeRankingJsonValue | null;
			language_code?: SeRankingJsonValue | null;
			tag?: SeRankingJsonValue | null;
			crawled_at?: SeRankingJsonValue | null;
			serp_url?: SeRankingJsonValue | null;
		} | null;
		summary?: {
			total_results?: SeRankingJsonValue | null;
			organic_items_count?: SeRankingJsonValue | null;
			SERP_features?: Array<SeRankingJsonValue> | null;
		} | null;
		items?: Array<{
			type?: SeRankingJsonValue | null;
			rank_absolute?: SeRankingJsonValue | null;
			rank_group?: SeRankingJsonValue | null;
			position?: SeRankingJsonValue | null;
			serp_features?: Array<SeRankingJsonValue> | null;
			domain?: SeRankingJsonValue | null;
			url?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			description?: SeRankingJsonValue | null;
			breadcrumb?: SeRankingJsonValue | null;
			highlighted_terms?: Array<SeRankingJsonValue> | null;
			links?: Array<{
				url?: SeRankingJsonValue | null;
				title?: SeRankingJsonValue | null;
			}> | null;
			searches?: Array<SeRankingJsonValue> | null;
		}> | null;
	};
	'serp.getHtml': FileOutput;
	'serp.getResults': {
		status?: SeRankingJsonValue | null;
		request_metadata?: {
			keyword?: SeRankingJsonValue | null;
			device?: SeRankingJsonValue | null;
			location_id?: SeRankingJsonValue | null;
			language_code?: SeRankingJsonValue | null;
			tag?: SeRankingJsonValue | null;
			crawled_at?: SeRankingJsonValue | null;
			serp_url?: SeRankingJsonValue | null;
		} | null;
		summary?: {
			total_results?: SeRankingJsonValue | null;
			organic_items_count?: SeRankingJsonValue | null;
			SERP_features?: Array<SeRankingJsonValue> | null;
		} | null;
		items?: Array<{
			type?: SeRankingJsonValue | null;
			rank_absolute?: SeRankingJsonValue | null;
			rank_group?: SeRankingJsonValue | null;
			serp_features?: Array<SeRankingJsonValue> | null;
			position?: SeRankingJsonValue | null;
			title?: SeRankingJsonValue | null;
			links?: Array<{
				url?: SeRankingJsonValue | null;
				title?: SeRankingJsonValue | null;
			}> | null;
			displayUrl?: SeRankingJsonValue | null;
		}> | null;
	};
	'serp.listLocations': {
		data?: Array<{
			location_id?: SeRankingJsonValue | null;
			location_name?: SeRankingJsonValue | null;
			country_code?: SeRankingJsonValue | null;
			google_ads_location_id?: SeRankingJsonValue | null;
		}> | null;
	};
	'serp.listTasks': Array<{
		id?: SeRankingJsonValue | null;
		query?: SeRankingJsonValue | null;
		location_id?: SeRankingJsonValue | null;
		language_code?: SeRankingJsonValue | null;
		is_completed?: SeRankingJsonValue | null;
		added?: SeRankingJsonValue | null;
	}>;
};
