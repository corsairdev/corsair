// Generated from Scrapfly's API reference (https://scrapfly.io/docs,
// fetched 2026-12-08); scrapfly-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ScrapflyJsonValue =
	| null
	| boolean
	| number
	| string
	| ScrapflyJsonValue[]
	| { [key: string]: ScrapflyJsonValue | undefined };

export const SCRAPFLY_OPERATION_IDS = [
	'account.get',
	'alerts.get',
	'alerts.listMetricFamilies',
	'alerts.test',
	'crawlSchedules.cancel',
	'crawlSchedules.create',
	'crawlSchedules.execute',
	'crawlSchedules.get',
	'crawlSchedules.list',
	'crawlSchedules.pause',
	'crawlSchedules.resume',
	'crawlSchedules.update',
	'crawls.cancel',
	'crawls.create',
	'crawls.extract',
	'crawls.getArtifact',
	'crawls.getContents',
	'crawls.getStatus',
	'crawls.listRefreshHistory',
	'crawls.listUrls',
	'crawls.prompt',
	'crawls.promptOne',
	'crawls.refresh',
	'crawls.search',
	'crawls.searchOne',
	'crawls.updateRefresh',
	'extraction.extract',
	'schedules.list',
	'scrape.classify',
	'scrape.get',
	'scrape.patch',
	'scrape.post',
	'scrape.put',
	'scrapeSchedules.cancel',
	'scrapeSchedules.create',
	'scrapeSchedules.execute',
	'scrapeSchedules.get',
	'scrapeSchedules.list',
	'scrapeSchedules.pause',
	'scrapeSchedules.resume',
	'scrapeSchedules.update',
	'screenshotSchedules.cancel',
	'screenshotSchedules.create',
	'screenshotSchedules.execute',
	'screenshotSchedules.get',
	'screenshotSchedules.list',
	'screenshotSchedules.pause',
	'screenshotSchedules.resume',
	'screenshotSchedules.update',
	'screenshots.capture',
] as const;

export type ScrapflyOperationId = (typeof SCRAPFLY_OPERATION_IDS)[number];

export type ScrapflyOperationInputs = {
	'account.get': Record<string, never>;
	'alerts.get': {
		/** The alert id (`alert_uuid`, from the dashboard or an alert webhook). */
		alert_uuid: string;
	};
	'alerts.listMetricFamilies': Record<string, never>;
	'alerts.test': {
		/** The alert id (`alert_uuid`, from the dashboard or an alert webhook). */
		alert_uuid: string;
	};
	'crawlSchedules.cancel': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'crawlSchedules.create': {
		/** The crawl configuration each fire replays: the same parameters crawl calls take (snake_case, as the API names them). */
		crawler_config: Record<string, ScrapflyJsonValue>;
		/** The webhook (created in the Scrapfly dashboard) that receives each fire's result. Required: schedules run in the background. */
		webhook_name: string;
		/** When the schedule fires, in UTC: `{"cron": "0 *\/6 * * *"}` (5-field cron, wins when set) or `{"interval": 6, "unit": "hour"}`. Either can end with `ends`: `{"type": "date", "date": "2027-01-01T00:00:00Z"}` or `{"type": "count", "count": 10}`. */
		recurrence?: {
			cron?: string;
			interval?: number;
			unit?: 'minute' | 'hour' | 'day' | 'week' | 'month';
			ends?: {
				type?: 'date' | 'count';
				date?: string;
				count?: number;
			};
		};
		/** First fire, an RFC 3339 UTC timestamp such as `2026-04-27T09:00:00Z`. Left out, the schedule fires at once and then follows the recurrence. */
		scheduled_date?: string;
		/** Fire even when the previous fire is still running. Default: false. */
		allow_concurrency?: boolean;
		/** Retry a fire whose run could not be started. */
		retry_on_failure?: boolean;
		/** Retries of a fire that could not start. */
		max_retries?: number;
		/** A note shown with the schedule. */
		notes?: string;
	};
	'crawlSchedules.execute': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'crawlSchedules.get': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'crawlSchedules.list': {
		/** Only schedules with this status. */
		status?: 'ACTIVE' | 'PAUSED' | 'CANCELLED';
	};
	'crawlSchedules.pause': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'crawlSchedules.resume': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'crawlSchedules.update': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
		/** The crawl configuration each fire replays: the same parameters crawl calls take (snake_case, as the API names them). */
		crawler_config?: Record<string, ScrapflyJsonValue>;
		/** When the schedule fires, in UTC: `{"cron": "0 *\/6 * * *"}` (5-field cron, wins when set) or `{"interval": 6, "unit": "hour"}`. Either can end with `ends`: `{"type": "date", "date": "2027-01-01T00:00:00Z"}` or `{"type": "count", "count": 10}`. */
		recurrence?: {
			cron?: string;
			interval?: number;
			unit?: 'minute' | 'hour' | 'day' | 'week' | 'month';
			ends?: {
				type?: 'date' | 'count';
				date?: string;
				count?: number;
			};
		};
		/** First fire, an RFC 3339 UTC timestamp such as `2026-04-27T09:00:00Z`. Left out, the schedule fires at once and then follows the recurrence. */
		scheduled_date?: string;
		/** Fire even when the previous fire is still running. Default: false. */
		allow_concurrency?: boolean;
		/** Retry a fire whose run could not be started. */
		retry_on_failure?: boolean;
		/** Retries of a fire that could not start. */
		max_retries?: number;
		/** A note shown with the schedule. */
		notes?: string;
	};
	'crawls.cancel': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
	};
	'crawls.create': {
		/** Starting URL for the crawl. Must be a valid HTTP/HTTPS URL, as a plain string of the JSON body. Examples: `https://web-scraping.dev`, `https://example.com/blog`. Leave it out when you send url_list or remote_url_list. */
		url?: string;
		/** Maximum pages to crawl, 5000 at most. Left out or set to `0`, the crawl stops at 500 pages. Reaching it ends the crawl successfully with the pages it visited (`state.stop_reason` is `page_limit`). Default: 500. Examples: `100`, `1000`, `5000`. */
		page_limit?: number;
		/** Maximum path depth of a crawled URL: `/a` is 0, `/a/b` is 1, `/a/b/c` is 2. It counts the segments of the URL path, not the links followed from the starting URL. `0` sets no limit. Examples: `2`, `5`, `0`. */
		max_depth?: number;
		/** Exclude URLs matching these path patterns. Supports wildcards (`*`). Max 100 paths. Examples: `["/admin/*"]`, `["*\/login"]`. */
		exclude_paths?: Array<string>;
		/** Only crawl URLs matching these patterns. Supports wildcards (`*`). Max 100 paths. Mutually exclusive with `exclude_paths`. Examples: `["/blog/*"]`, `["/products/*"]`. */
		include_only_paths?: Array<string>;
		/** By default, crawler stays within the starting URL's base path. Enable to crawl any path on the same domain. Default: false. Examples: `true`, `false`. */
		ignore_base_path_restriction?: boolean;
		/** Allow crawler to follow links to external domains. External pages are scraped but their links are not followed. Default: false. Examples: `true`, `false`. */
		follow_external_links?: boolean;
		/** Whitelist of external domains when `follow_external_links=true`. Max 250 domains. Supports wildcards (`*`). Examples: `["*.web-scraping.dev"]`, `["cdn.site.com"]`. */
		allowed_external_domains?: Array<string>;
		/** Allow crawler to follow links to subdomains of the starting domain. `true` (default): all subdomains are followed. Use `allowed_internal_subdomains` to restrict to specific ones. `false`: only the seed URL's exact hostname is crawled, no subdomains at all. Default: true. Examples: `true`, `false`. */
		follow_internal_subdomains?: boolean;
		/** Restrict crawling to specific subdomains when `follow_internal_subdomains=true`. **If empty (default): all subdomains are allowed.** If set: only the seed hostname and the listed subdomains are crawled. Each pattern must be a subdomain of the seed URL's domain. Supports wildcard patterns (`*`).… */
		allowed_internal_subdomains?: Array<string>;
		/** Wait time in ms after page load before extraction. Set `0` to disable browser rendering. Range: 0-25000ms. Examples: `0`, `2000`, `5000`. */
		rendering_delay?: number;
		/** Maximum number of pages the crawl runs at once, subject to project and account limits. Omit it or send `0` for the default. Site crawls use the project limit when set, otherwise the account limit. URL list crawls default to 30% of the account limit, rounded down, with a minimum of one worker. If… */
		max_concurrency?: number;
		/** Custom HTTP headers as JSON object, each value a plain string. Examples: `{"Authorization": "Bearer token"}`. */
		headers?: Record<string, string>;
		/** Pause in milliseconds after each page for each worker. Workers can still send requests in parallel. Use 1–15000 ms for a custom pause, or omit the parameter or send `0` to use 100 ms. When the crawler respects `robots.txt`, a `Crawl-delay` directive for the seed URL takes precedence over this… */
		delay?: number;
		/** Custom User-Agent string. With `unblocker=true`, a desktop Chrome based User-Agent is replaced by the Unblocker's, the User-Agent of a mobile or tablet browser makes it scrape as that device and brand, and none is refused; a website that can only be scraped as a desktop browser through the… */
		user_agent?: string;
		/** Use sitemap.xml for URL discovery if available. Default: false. Examples: `true`, `false`. */
		use_sitemaps?: boolean;
		/** Respect robots.txt rules and `Disallow` directives. Default: true. Examples: `true`, `false`. */
		respect_robots_txt?: boolean;
		/** Enable cache layer for crawled pages. Cached versions are used instead of re-crawling. Default: false. Examples: `true`, `false`. */
		cache?: boolean;
		/** Cache time-to-live in seconds. Range: 0-604800 (max 7 days). Only applies when `cache=true`. Default: 86400. Examples: `3600`, `86400`, `604800`. */
		cache_ttl?: number;
		/** Force refresh of cached pages. All pages will be re-crawled even if valid cache exists. Default: false. Examples: `true`, `false`. */
		cache_clear?: boolean;
		/** Ignore `rel="nofollow"` attributes on links. Crawl all links regardless of nofollow. Default: false. Examples: `true`, `false`. */
		ignore_no_follow?: boolean;
		/** Content formats to extract: `html`, `clean_html`, `markdown`, `axtree`, `text`, `json`, `extracted_data`, `page_metadata`. Default: ["html"]. Examples: `["markdown"]`, `["axtree"]`, `["html", "text"]`. */
		content_formats?: Array<
			| 'html'
			| 'clean_html'
			| 'markdown'
			| 'axtree'
			| 'text'
			| 'json'
			| 'extracted_data'
			| 'page_metadata'
		>;
		/** Build a search index over the crawled pages while the crawl runs, so the finished crawl can be queried with `/crawl/search`, `/crawl/prompt` and `/crawl/extract`. Read once at crawl creation, it cannot be enabled afterwards. Default: false. Examples: `true`, `false`. */
		search?: boolean;
		/** Keep this crawl fresh: re-scrape its own URLs in place on a period, under the same `crawler_uuid` and the same artifacts. Only pages whose content changed are re-indexed and pages that disappeared are dropped. Default: false. Examples: `true`, `false`. */
		refresh?: boolean;
		/** Seconds between refresh runs. Range: 3600-7776000 (1 hour to 90 days). Requires `refresh: true`. Default: 86400. Examples: `3600`, `86400`, `604800`. */
		refresh_interval?: number;
		/** Maximum crawl duration in seconds. Range: 15-10800 (15s to 3 hours). Crawler stops when reached, successfully with the pages it visited (`state.stop_reason` is `max_duration_reached`). Default: 900. Examples: `900`, `3600`, `10800`. */
		max_duration?: number;
		/** API credit threshold for stopping the crawl. Set `0` to disable it. The request that crosses it and requests already in progress can take the final cost higher. Reaching it ends the crawl successfully with the pages it visited (`state.stop_reason` is `max_api_credit`). Examples: `1000`, `5000`, `0`. */
		max_api_credit?: number;
		/** Extraction rules for structured data. Types: `prompt`, `model`, `template`. Max 100 rules. */
		extraction_rules?: Record<string, ScrapflyJsonValue>;
		/** Name of webhook configured in dashboard. Not a URL - references webhook by name. Examples: `my-crawler-webhook`. */
		webhook_name?: string;
		/** Events to subscribe: `crawler_started`, `crawler_finished`, `crawler_url_visited`, `crawler_url_failed`, etc. Default: basic events. Examples: `["crawler_finished"]`, `["crawler_url_visited"]`. */
		webhook_events?: Array<string>;
		/** Select proxy pool. See proxy dashboard for available pools and pricing. Default: public_datacenter_pool. Examples: `public_datacenter_pool`, `public_residential_pool`. */
		proxy_pool?: 'public_datacenter_pool' | 'public_residential_pool';
		/** Proxy country (ISO 3166-1 alpha-2). Supports lists (`us,gb`) and exclusions (`-gb`). Default: random. Examples: `us`, `us,ca,mx`, `-gb`. */
		country?: string;
		/** Unblocker (formerly ASP) - Enable advanced anti-bot bypass with browser rendering and fingerprinting. See `user_agent` for what it does with a custom one. Default: false. Examples: `true`, `false`. */
		unblocker?: boolean;
		/** Previous name of unblocker. Still accepted, nothing to migrate. When both are sent, `asp` wins. Default: false. Examples: `true`, `false`. */
		asp?: boolean;
		/** Crawl exactly these URLs instead of discovering links from a seed URL (up to 100,000 URLs and 3 MB). Discovery is forced off in this mode. */
		url_list?: Array<string>;
		/** An HTTPS URL of a text file with one URL per line to crawl instead of a seed URL. Discovery is forced off in this mode. */
		remote_url_list?: string;
	};
	'crawls.extract': {
		/** What to extract. It also drives retrieval. */
		prompt: string;
		/** The JSON Schema the result must match. Keep it tight: types, enums and required are what the answer is validated against. */
		schema: Record<string, ScrapflyJsonValue>;
		/** The crawls to search (crawler_uuid values), up to 256, no duplicates. */
		crawl_ids: Array<string>;
		/** The retrieval request: `limit` (default 30, at most 50), `mode` and `filters`, as in crawls.search. */
		search?: {
			/** Results per page, 50 at most. Default: 10. */
			limit?: number;
			/** `hybrid` (default) fuses semantic and full-text ranking, `vector` is semantic similarity only, `fts` is BM25 full-text (exact strings, identifiers). */
			mode?: 'hybrid' | 'vector' | 'fts';
			/** Narrow the corpus before ranking: `url_prefix`, `host`, `source_format`, `content_type`, `http_status` (a number or [min, max]), `crawler_uuid`. */
			filters?: Record<string, ScrapflyJsonValue>;
		};
		/** Generation settings. The plugin always asks for the non-streaming answer (`stream: false`). */
		generation?: {
			/** The model that writes the answer. Default: gemini-2.5-flash-lite. */
			model?:
				| 'gemini-2.5-flash-lite'
				| 'gemini-3.5-flash-lite'
				| 'gemini-2.5-flash'
				| 'gemini-2.0-flash'
				| 'gemini-2.0-flash-lite'
				| 'gemini-1.5-pro-002';
		};
	};
	'crawls.getArtifact': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
		/** Archive format: `warc` (Web ARChive, gzip) or `har` (HTTP Archive). Default: warc. */
		type?: 'warc' | 'har';
	};
	'crawls.getContents': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
		/** Formats to return, among those the crawl extracted (content_formats). Default: html. */
		formats?: Array<
			| 'html'
			| 'clean_html'
			| 'markdown'
			| 'axtree'
			| 'text'
			| 'json'
			| 'extracted_data'
			| 'page_metadata'
		>;
		/** One crawled URL to return. */
		url?: string;
		/** Pages per call, 50 at most. Default: 10. */
		limit?: number;
		/** Pages to skip. Default: 0. */
		offset?: number;
	};
	'crawls.getStatus': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
	};
	'crawls.listRefreshHistory': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
	};
	'crawls.listUrls': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
		/** Which URLs to list. Default: visited. */
		status?: 'visited' | 'failed' | 'skipped';
	};
	'crawls.prompt': {
		/** Your question or instruction. It also drives retrieval. */
		prompt: string;
		/** The crawls to search (crawler_uuid values), up to 256, no duplicates. */
		crawl_ids: Array<string>;
		/** The retrieval request: `limit` (default 30, at most 50), `mode` and `filters`, as in crawls.search. */
		search?: {
			/** Results per page, 50 at most. Default: 10. */
			limit?: number;
			/** `hybrid` (default) fuses semantic and full-text ranking, `vector` is semantic similarity only, `fts` is BM25 full-text (exact strings, identifiers). */
			mode?: 'hybrid' | 'vector' | 'fts';
			/** Narrow the corpus before ranking: `url_prefix`, `host`, `source_format`, `content_type`, `http_status` (a number or [min, max]), `crawler_uuid`. */
			filters?: Record<string, ScrapflyJsonValue>;
		};
		/** Generation settings. The plugin always asks for the non-streaming answer (`stream: false`). */
		generation?: {
			/** The model that writes the answer. Default: gemini-2.5-flash-lite. */
			model?:
				| 'gemini-2.5-flash-lite'
				| 'gemini-3.5-flash-lite'
				| 'gemini-2.5-flash'
				| 'gemini-2.0-flash'
				| 'gemini-2.0-flash-lite'
				| 'gemini-1.5-pro-002';
		};
	};
	'crawls.promptOne': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
		/** Your question or instruction. It also drives retrieval. */
		prompt: string;
		/** The retrieval request: `limit` (default 30, at most 50), `mode` and `filters`, as in crawls.search. */
		search?: {
			/** Results per page, 50 at most. Default: 10. */
			limit?: number;
			/** `hybrid` (default) fuses semantic and full-text ranking, `vector` is semantic similarity only, `fts` is BM25 full-text (exact strings, identifiers). */
			mode?: 'hybrid' | 'vector' | 'fts';
			/** Narrow the corpus before ranking: `url_prefix`, `host`, `source_format`, `content_type`, `http_status` (a number or [min, max]), `crawler_uuid`. */
			filters?: Record<string, ScrapflyJsonValue>;
		};
		/** Generation settings. The plugin always asks for the non-streaming answer (`stream: false`). */
		generation?: {
			/** The model that writes the answer. Default: gemini-2.5-flash-lite. */
			model?:
				| 'gemini-2.5-flash-lite'
				| 'gemini-3.5-flash-lite'
				| 'gemini-2.5-flash'
				| 'gemini-2.0-flash'
				| 'gemini-2.0-flash-lite'
				| 'gemini-1.5-pro-002';
		};
	};
	'crawls.refresh': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
	};
	'crawls.search': {
		/** The search text. */
		query?: string;
		/** The crawls to search (crawler_uuid values), up to 256, no duplicates. */
		crawl_ids?: Array<string>;
		/** Results per page, 50 at most. Default: 10. */
		limit?: number;
		/** `hybrid` (default) fuses semantic and full-text ranking, `vector` is semantic similarity only, `fts` is BM25 full-text (exact strings, identifiers). */
		mode?: 'hybrid' | 'vector' | 'fts';
		/** Narrow the corpus before ranking: `url_prefix`, `host`, `source_format`, `content_type`, `http_status` (a number or [min, max]), `crawler_uuid`. */
		filters?: Record<string, ScrapflyJsonValue>;
		/** The `cursor` of the previous answer; sent alone it returns the next page. */
		cursor?: string;
	};
	'crawls.searchOne': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
		/** The search text. Required on the first page; leave it out when you send `cursor`. */
		q?: string;
		/** Results per page, 50 at most. Default: 10. */
		limit?: number;
		/** `hybrid` (default) fuses semantic and full-text ranking, `vector` is semantic similarity only, `fts` is BM25 full-text (exact strings, identifiers). */
		mode?: 'hybrid' | 'vector' | 'fts';
		/** The `cursor` of the previous page; sent alone (without `q`) it returns the next page ("Sent alone, it returns the next page"). */
		cursor?: string;
	};
	'crawls.updateRefresh': {
		/** The crawl id (`crawler_uuid` from crawls.create). */
		crawler_uuid: string;
		/** Turn automatic refresh on or off. */
		refresh?: boolean;
		/** Seconds between runs (1 hour to 90 days); not with refresh: false. */
		refresh_interval?: number;
	};
	'extraction.extract': {
		/** Content type of document in body. Use this parameter or `content-type` header. Parameter takes priority over header. Examples: `text/html`, `text/markdown`, `text/plain`. */
		content_type: string;
		/** Define an extraction template for structured data. Use ephemeral (on-the-fly) or stored template by name. Examples: `ephemeral:base64(json_template)`. */
		extraction_template?: string;
		/** LLM instruction to extract data or ask questions. Examples: `Summarize this document`. */
		extraction_prompt?: string;
		/** AI auto-extraction for structured data using predefined models. Examples: `product`, `article`, `review_list`. */
		extraction_model?: string;
		/** Base URL to transform relative URLs to absolute. Examples: `https://example.com/page`. */
		url?: string;
		/** Document charset. Use `auto` for detection. Bad charset causes display issues (accents, special chars). Default: auto. Examples: `utf-8`, `ascii`, `auto`. */
		charset?: string;
		/** Maximum time in seconds for extraction processing. Useful for complex extractions on large documents. Default: 60. Examples: `60`, `120`, `155`. */
		timeout?: number;
		/** Queue request and send response to webhook endpoint. Create webhooks in your dashboard. Examples: `my-webhook-name`. */
		webhook_name?: string;
		/** The document to extract from (HTML, Markdown, text, JSON, ...), in the content_type you give. */
		body: string;
	};
	'schedules.list': Record<string, never>;
	'scrape.classify': {
		/** The final URL the response came from. */
		url: string;
		/** The HTTP status of the response. */
		status_code: number;
		/** The response headers (server, cf-ray, x-datadome, ...). */
		headers?: Record<string, string>;
		/** The whole response body as text; send all of it, never a part. */
		body?: string;
		/** The HTTP method the caller used. Default: GET. */
		method?: string;
	};
	'scrape.get': {
		/** Target URL to scrape. Examples: `https://httpbin.dev/anything?q=test`. */
		url: string;
		/** Select proxy pool. See proxy dashboard for available pools and pricing. Default: public_datacenter_pool. Examples: `public_datacenter_pool`, `public_residential_pool`. */
		proxy_pool?: 'public_datacenter_pool' | 'public_residential_pool';
		/** Proxy country (ISO 3166-1 alpha-2). Supports lists (`us,gb`) and exclusions (`-gb`). Default: random. Examples: `us`, `us,ca,mx`, `-gb`. */
		country?: string;
		/** Page language (sets `Accept-Language` header). Defaults to proxy location language. Default: proxy location. Examples: `en`, `fr-FR,en`. */
		lang?: string;
		/** Operating System. Cannot be set with custom `User-Agent` header. Examples: `win11`, `mac`, `linux`, `android`. */
		os?: 'win11' | 'mac' | 'linux' | 'android' | 'ios' | 'chromeos';
		/** Chromium-based browser brand used for fingerprint generation (applies when `render_js=true`). Invalid values are silently dropped and the default applies. Default: chrome. Examples: `chrome`, `edge`, `brave`, `opera`. */
		browser_brand?: 'chrome' | 'edge' | 'brave' | 'opera';
		/** Headers to send to the target page, as a map of name to value. Sent as `headers[name]=value`. Custom HTTP headers. */
		headers?: Record<string, string>;
		/** Timeout in milliseconds, `150000` (150 seconds) at most. A custom value needs `retry=false`: with `retry=true` (the default) the timeout is fixed at `150000` and any other value is refused. See the timeout documentation. Default: 150000. Examples: `30000`, `120000`. */
		timeout?: number;
		/** Retry on failure (network errors, HTTP 5xx). With `retry=true` the `timeout` is fixed at `150000`: set `retry=false` to choose your own. Default: true. Examples: `true`, `false`. */
		retry?: boolean;
		/** Output format: `raw`, `clean_html`, `json`, `markdown`, `axtree`, `text`. Markdown, axtree, and text support `:no_links,no_images,only_content` options. Default: raw. Examples: `raw`, `markdown`, `axtree`, `text`. */
		format?: string;
		/** Store API result and take screenshot (if render_js enabled). Enable when contacting support. Default: false. Examples: `true`, `false`. */
		debug?: boolean;
		/** Helper ID for grouping scrapes. Can be filtered in dashboard. Examples: `e3ba784cde0d`. */
		correlation_id?: string;
		/** Tags for grouping calls in the monitoring dashboard, sent comma-separated (`tags=a,b`). Checked live 2026-12-08: the documented `tags[]=a&tags[]=b` form was ignored and repeated `tags=` keys kept only the first. */
		tags?: Array<string>;
		/** Query and retrieve target DNS information. Default: false. Examples: `true`, `false`. */
		dns?: boolean;
		/** Pull remote SSL certificate and TLS info. Only for `https://` targets. Default: false. Examples: `true`, `false`. */
		ssl?: boolean;
		/** Queue request and redirect response to webhook. Create webhooks in dashboard. Examples: `my-webhook-name`. */
		webhook_name?: string;
		/** Define extraction template for structured data. Use ephemeral (on-the-fly) or stored template by name. Examples: `ephemeral:base64(json_template)`. */
		extraction_template?: string;
		/** LLM instruction to extract data or ask questions. Examples: `Summarize this document`. */
		extraction_prompt?: string;
		/** AI auto-extraction for structured data using predefined models. Examples: `product`, `article`, `review_list`. */
		extraction_model?: string;
		/** Enable Unblocker (formerly ASP) to bypass blocks and protection systems. Default: false. Examples: `true`, `false`. */
		unblocker?: boolean;
		/** Previous name of unblocker. Still accepted, nothing to migrate. When both are sent, `asp` wins. Default: false. Examples: `true`, `false`. */
		asp?: boolean;
		/** Maximum cost of one scrape, in API credits. Read only with unblocker enabled (or a `solve_captcha` step in a `js_scenario`), ignored otherwise. Set the minimum needed to pass your target. Examples: `25`, `55`. */
		cost_budget?: number;
		/** Enable browser rendering to execute JavaScript and render dynamic content. Default: false. Examples: `true`, `false`. */
		render_js?: boolean;
		/** Delay in milliseconds after page load. Only for HTML pages. Default: 1000. Examples: `1000`, `5000`. */
		rendering_wait?: number;
		/** Wait until CSS/XPath selector or XHR pattern visible. Use `xhr:` prefix for XHR patterns. Examples: `body`, `#content`, `//button`, `xhr:/api/*`. */
		wait_for_selector?: string;
		/** JavaScript to run in the page once it loads (needs render_js). Pass the plain code; the plugin base64url-encodes it as the API requires. Example: `return navigator.userAgent`. */
		js?: string;
		/** Screenshots to capture, as a map of name to `fullpage` or a CSS selector; needs render_js. Sent as `screenshots[name]=selector`. Example: `{"page": "fullpage", "price": "#price"}`. */
		screenshots?: Record<string, string>;
		/** Screenshot options, sent comma-separated. */
		screenshot_flags?: Array<
			| 'load_images'
			| 'dark_mode'
			| 'block_banners'
			| 'high_quality'
			| 'print_media_format'
		>;
		/** Browser actions to run in order (needs render_js), as the documented list of steps such as `[{"click": {"selector": "#submit"}}, {"wait": 1000}]`. Pass the list; the plugin sends it as base64url JSON as the API requires. */
		js_scenario?: Array<Record<string, ScrapflyJsonValue>>;
		/** Spoof browser geolocation. Format: `latitude,longitude`. Examples: `48.856614,2.3522219`, `40.712784,-74.005941`. */
		geolocation?: string;
		/** Auto-scroll to bottom to trigger lazy-loaded content. Default: false. Examples: `true`, `false`. */
		auto_scroll?: boolean;
		/** Page load stage to wait for. Use `domcontentloaded` for faster scrapes. Default: complete. Examples: `complete`, `domcontentloaded`. */
		rendering_stage?: 'complete' | 'domcontentloaded';
		/** Enable caching. Returns cached content if HIT, otherwise scrapes and caches. Default: false. Examples: `true`, `false`. */
		cache?: boolean;
		/** Cache time-to-live in seconds. Expired cache triggers fresh scrape. Default: 86400. Examples: `60`, `3600`, `86400`. */
		cache_ttl?: number;
		/** Force cache refresh on this request. Default: false. Examples: `true`, `false`. */
		cache_clear?: boolean;
		/** Session name to persist cookies, fingerprint, and proxy across scrapes. Letters, digits, hyphen and underscore, max 255 chars (a Cloud Browser session is `cb:` and its id). Examples: `my-session-123`. */
		session?: string;
		/** Best effort to reuse same proxy IP within session, decided by the first request of the session. Default: true. Examples: `true`, `false`. */
		session_sticky_proxy?: boolean;
	};
	'scrape.patch': {
		/** Target URL to scrape. Examples: `https://httpbin.dev/anything?q=test`. */
		url: string;
		/** Select proxy pool. See proxy dashboard for available pools and pricing. Default: public_datacenter_pool. Examples: `public_datacenter_pool`, `public_residential_pool`. */
		proxy_pool?: 'public_datacenter_pool' | 'public_residential_pool';
		/** Proxy country (ISO 3166-1 alpha-2). Supports lists (`us,gb`) and exclusions (`-gb`). Default: random. Examples: `us`, `us,ca,mx`, `-gb`. */
		country?: string;
		/** Page language (sets `Accept-Language` header). Defaults to proxy location language. Default: proxy location. Examples: `en`, `fr-FR,en`. */
		lang?: string;
		/** Operating System. Cannot be set with custom `User-Agent` header. Examples: `win11`, `mac`, `linux`, `android`. */
		os?: 'win11' | 'mac' | 'linux' | 'android' | 'ios' | 'chromeos';
		/** Chromium-based browser brand used for fingerprint generation (applies when `render_js=true`). Invalid values are silently dropped and the default applies. Default: chrome. Examples: `chrome`, `edge`, `brave`, `opera`. */
		browser_brand?: 'chrome' | 'edge' | 'brave' | 'opera';
		/** Headers to send to the target page, as a map of name to value. Sent as `headers[name]=value`. Custom HTTP headers. */
		headers?: Record<string, string>;
		/** Timeout in milliseconds, `150000` (150 seconds) at most. A custom value needs `retry=false`: with `retry=true` (the default) the timeout is fixed at `150000` and any other value is refused. See the timeout documentation. Default: 150000. Examples: `30000`, `120000`. */
		timeout?: number;
		/** Retry on failure (network errors, HTTP 5xx). With `retry=true` the `timeout` is fixed at `150000`: set `retry=false` to choose your own. Default: true. Examples: `true`, `false`. */
		retry?: boolean;
		/** Output format: `raw`, `clean_html`, `json`, `markdown`, `axtree`, `text`. Markdown, axtree, and text support `:no_links,no_images,only_content` options. Default: raw. Examples: `raw`, `markdown`, `axtree`, `text`. */
		format?: string;
		/** Store API result and take screenshot (if render_js enabled). Enable when contacting support. Default: false. Examples: `true`, `false`. */
		debug?: boolean;
		/** Helper ID for grouping scrapes. Can be filtered in dashboard. Examples: `e3ba784cde0d`. */
		correlation_id?: string;
		/** Tags for grouping calls in the monitoring dashboard, sent comma-separated (`tags=a,b`). Checked live 2026-12-08: the documented `tags[]=a&tags[]=b` form was ignored and repeated `tags=` keys kept only the first. */
		tags?: Array<string>;
		/** Query and retrieve target DNS information. Default: false. Examples: `true`, `false`. */
		dns?: boolean;
		/** Pull remote SSL certificate and TLS info. Only for `https://` targets. Default: false. Examples: `true`, `false`. */
		ssl?: boolean;
		/** Queue request and redirect response to webhook. Create webhooks in dashboard. Examples: `my-webhook-name`. */
		webhook_name?: string;
		/** Define extraction template for structured data. Use ephemeral (on-the-fly) or stored template by name. Examples: `ephemeral:base64(json_template)`. */
		extraction_template?: string;
		/** LLM instruction to extract data or ask questions. Examples: `Summarize this document`. */
		extraction_prompt?: string;
		/** AI auto-extraction for structured data using predefined models. Examples: `product`, `article`, `review_list`. */
		extraction_model?: string;
		/** Enable Unblocker (formerly ASP) to bypass blocks and protection systems. Default: false. Examples: `true`, `false`. */
		unblocker?: boolean;
		/** Previous name of unblocker. Still accepted, nothing to migrate. When both are sent, `asp` wins. Default: false. Examples: `true`, `false`. */
		asp?: boolean;
		/** Maximum cost of one scrape, in API credits. Read only with unblocker enabled (or a `solve_captcha` step in a `js_scenario`), ignored otherwise. Set the minimum needed to pass your target. Examples: `25`, `55`. */
		cost_budget?: number;
		/** Enable browser rendering to execute JavaScript and render dynamic content. Default: false. Examples: `true`, `false`. */
		render_js?: boolean;
		/** Delay in milliseconds after page load. Only for HTML pages. Default: 1000. Examples: `1000`, `5000`. */
		rendering_wait?: number;
		/** Wait until CSS/XPath selector or XHR pattern visible. Use `xhr:` prefix for XHR patterns. Examples: `body`, `#content`, `//button`, `xhr:/api/*`. */
		wait_for_selector?: string;
		/** JavaScript to run in the page once it loads (needs render_js). Pass the plain code; the plugin base64url-encodes it as the API requires. Example: `return navigator.userAgent`. */
		js?: string;
		/** Screenshots to capture, as a map of name to `fullpage` or a CSS selector; needs render_js. Sent as `screenshots[name]=selector`. Example: `{"page": "fullpage", "price": "#price"}`. */
		screenshots?: Record<string, string>;
		/** Screenshot options, sent comma-separated. */
		screenshot_flags?: Array<
			| 'load_images'
			| 'dark_mode'
			| 'block_banners'
			| 'high_quality'
			| 'print_media_format'
		>;
		/** Browser actions to run in order (needs render_js), as the documented list of steps such as `[{"click": {"selector": "#submit"}}, {"wait": 1000}]`. Pass the list; the plugin sends it as base64url JSON as the API requires. */
		js_scenario?: Array<Record<string, ScrapflyJsonValue>>;
		/** Spoof browser geolocation. Format: `latitude,longitude`. Examples: `48.856614,2.3522219`, `40.712784,-74.005941`. */
		geolocation?: string;
		/** Auto-scroll to bottom to trigger lazy-loaded content. Default: false. Examples: `true`, `false`. */
		auto_scroll?: boolean;
		/** Page load stage to wait for. Use `domcontentloaded` for faster scrapes. Default: complete. Examples: `complete`, `domcontentloaded`. */
		rendering_stage?: 'complete' | 'domcontentloaded';
		/** Enable caching. Returns cached content if HIT, otherwise scrapes and caches. Default: false. Examples: `true`, `false`. */
		cache?: boolean;
		/** Cache time-to-live in seconds. Expired cache triggers fresh scrape. Default: 86400. Examples: `60`, `3600`, `86400`. */
		cache_ttl?: number;
		/** Force cache refresh on this request. Default: false. Examples: `true`, `false`. */
		cache_clear?: boolean;
		/** Session name to persist cookies, fingerprint, and proxy across scrapes. Letters, digits, hyphen and underscore, max 255 chars (a Cloud Browser session is `cb:` and its id). Examples: `my-session-123`. */
		session?: string;
		/** Best effort to reuse same proxy IP within session, decided by the first request of the session. Default: true. Examples: `true`, `false`. */
		session_sticky_proxy?: boolean;
		/** The request body to forward to the target page. */
		body?: string;
		/** Content type of the forwarded body. Defaults to application/x-www-form-urlencoded. */
		content_type?: string;
	};
	'scrape.post': {
		/** Target URL to scrape. Examples: `https://httpbin.dev/anything?q=test`. */
		url: string;
		/** Select proxy pool. See proxy dashboard for available pools and pricing. Default: public_datacenter_pool. Examples: `public_datacenter_pool`, `public_residential_pool`. */
		proxy_pool?: 'public_datacenter_pool' | 'public_residential_pool';
		/** Proxy country (ISO 3166-1 alpha-2). Supports lists (`us,gb`) and exclusions (`-gb`). Default: random. Examples: `us`, `us,ca,mx`, `-gb`. */
		country?: string;
		/** Page language (sets `Accept-Language` header). Defaults to proxy location language. Default: proxy location. Examples: `en`, `fr-FR,en`. */
		lang?: string;
		/** Operating System. Cannot be set with custom `User-Agent` header. Examples: `win11`, `mac`, `linux`, `android`. */
		os?: 'win11' | 'mac' | 'linux' | 'android' | 'ios' | 'chromeos';
		/** Chromium-based browser brand used for fingerprint generation (applies when `render_js=true`). Invalid values are silently dropped and the default applies. Default: chrome. Examples: `chrome`, `edge`, `brave`, `opera`. */
		browser_brand?: 'chrome' | 'edge' | 'brave' | 'opera';
		/** Headers to send to the target page, as a map of name to value. Sent as `headers[name]=value`. Custom HTTP headers. */
		headers?: Record<string, string>;
		/** Timeout in milliseconds, `150000` (150 seconds) at most. A custom value needs `retry=false`: with `retry=true` (the default) the timeout is fixed at `150000` and any other value is refused. See the timeout documentation. Default: 150000. Examples: `30000`, `120000`. */
		timeout?: number;
		/** Retry on failure (network errors, HTTP 5xx). With `retry=true` the `timeout` is fixed at `150000`: set `retry=false` to choose your own. Default: true. Examples: `true`, `false`. */
		retry?: boolean;
		/** Output format: `raw`, `clean_html`, `json`, `markdown`, `axtree`, `text`. Markdown, axtree, and text support `:no_links,no_images,only_content` options. Default: raw. Examples: `raw`, `markdown`, `axtree`, `text`. */
		format?: string;
		/** Store API result and take screenshot (if render_js enabled). Enable when contacting support. Default: false. Examples: `true`, `false`. */
		debug?: boolean;
		/** Helper ID for grouping scrapes. Can be filtered in dashboard. Examples: `e3ba784cde0d`. */
		correlation_id?: string;
		/** Tags for grouping calls in the monitoring dashboard, sent comma-separated (`tags=a,b`). Checked live 2026-12-08: the documented `tags[]=a&tags[]=b` form was ignored and repeated `tags=` keys kept only the first. */
		tags?: Array<string>;
		/** Query and retrieve target DNS information. Default: false. Examples: `true`, `false`. */
		dns?: boolean;
		/** Pull remote SSL certificate and TLS info. Only for `https://` targets. Default: false. Examples: `true`, `false`. */
		ssl?: boolean;
		/** Queue request and redirect response to webhook. Create webhooks in dashboard. Examples: `my-webhook-name`. */
		webhook_name?: string;
		/** Define extraction template for structured data. Use ephemeral (on-the-fly) or stored template by name. Examples: `ephemeral:base64(json_template)`. */
		extraction_template?: string;
		/** LLM instruction to extract data or ask questions. Examples: `Summarize this document`. */
		extraction_prompt?: string;
		/** AI auto-extraction for structured data using predefined models. Examples: `product`, `article`, `review_list`. */
		extraction_model?: string;
		/** Enable Unblocker (formerly ASP) to bypass blocks and protection systems. Default: false. Examples: `true`, `false`. */
		unblocker?: boolean;
		/** Previous name of unblocker. Still accepted, nothing to migrate. When both are sent, `asp` wins. Default: false. Examples: `true`, `false`. */
		asp?: boolean;
		/** Maximum cost of one scrape, in API credits. Read only with unblocker enabled (or a `solve_captcha` step in a `js_scenario`), ignored otherwise. Set the minimum needed to pass your target. Examples: `25`, `55`. */
		cost_budget?: number;
		/** Enable browser rendering to execute JavaScript and render dynamic content. Default: false. Examples: `true`, `false`. */
		render_js?: boolean;
		/** Delay in milliseconds after page load. Only for HTML pages. Default: 1000. Examples: `1000`, `5000`. */
		rendering_wait?: number;
		/** Wait until CSS/XPath selector or XHR pattern visible. Use `xhr:` prefix for XHR patterns. Examples: `body`, `#content`, `//button`, `xhr:/api/*`. */
		wait_for_selector?: string;
		/** JavaScript to run in the page once it loads (needs render_js). Pass the plain code; the plugin base64url-encodes it as the API requires. Example: `return navigator.userAgent`. */
		js?: string;
		/** Screenshots to capture, as a map of name to `fullpage` or a CSS selector; needs render_js. Sent as `screenshots[name]=selector`. Example: `{"page": "fullpage", "price": "#price"}`. */
		screenshots?: Record<string, string>;
		/** Screenshot options, sent comma-separated. */
		screenshot_flags?: Array<
			| 'load_images'
			| 'dark_mode'
			| 'block_banners'
			| 'high_quality'
			| 'print_media_format'
		>;
		/** Browser actions to run in order (needs render_js), as the documented list of steps such as `[{"click": {"selector": "#submit"}}, {"wait": 1000}]`. Pass the list; the plugin sends it as base64url JSON as the API requires. */
		js_scenario?: Array<Record<string, ScrapflyJsonValue>>;
		/** Spoof browser geolocation. Format: `latitude,longitude`. Examples: `48.856614,2.3522219`, `40.712784,-74.005941`. */
		geolocation?: string;
		/** Auto-scroll to bottom to trigger lazy-loaded content. Default: false. Examples: `true`, `false`. */
		auto_scroll?: boolean;
		/** Page load stage to wait for. Use `domcontentloaded` for faster scrapes. Default: complete. Examples: `complete`, `domcontentloaded`. */
		rendering_stage?: 'complete' | 'domcontentloaded';
		/** Enable caching. Returns cached content if HIT, otherwise scrapes and caches. Default: false. Examples: `true`, `false`. */
		cache?: boolean;
		/** Cache time-to-live in seconds. Expired cache triggers fresh scrape. Default: 86400. Examples: `60`, `3600`, `86400`. */
		cache_ttl?: number;
		/** Force cache refresh on this request. Default: false. Examples: `true`, `false`. */
		cache_clear?: boolean;
		/** Session name to persist cookies, fingerprint, and proxy across scrapes. Letters, digits, hyphen and underscore, max 255 chars (a Cloud Browser session is `cb:` and its id). Examples: `my-session-123`. */
		session?: string;
		/** Best effort to reuse same proxy IP within session, decided by the first request of the session. Default: true. Examples: `true`, `false`. */
		session_sticky_proxy?: boolean;
		/** The request body to forward to the target page. */
		body?: string;
		/** Content type of the forwarded body. Defaults to application/x-www-form-urlencoded. */
		content_type?: string;
	};
	'scrape.put': {
		/** Target URL to scrape. Examples: `https://httpbin.dev/anything?q=test`. */
		url: string;
		/** Select proxy pool. See proxy dashboard for available pools and pricing. Default: public_datacenter_pool. Examples: `public_datacenter_pool`, `public_residential_pool`. */
		proxy_pool?: 'public_datacenter_pool' | 'public_residential_pool';
		/** Proxy country (ISO 3166-1 alpha-2). Supports lists (`us,gb`) and exclusions (`-gb`). Default: random. Examples: `us`, `us,ca,mx`, `-gb`. */
		country?: string;
		/** Page language (sets `Accept-Language` header). Defaults to proxy location language. Default: proxy location. Examples: `en`, `fr-FR,en`. */
		lang?: string;
		/** Operating System. Cannot be set with custom `User-Agent` header. Examples: `win11`, `mac`, `linux`, `android`. */
		os?: 'win11' | 'mac' | 'linux' | 'android' | 'ios' | 'chromeos';
		/** Chromium-based browser brand used for fingerprint generation (applies when `render_js=true`). Invalid values are silently dropped and the default applies. Default: chrome. Examples: `chrome`, `edge`, `brave`, `opera`. */
		browser_brand?: 'chrome' | 'edge' | 'brave' | 'opera';
		/** Headers to send to the target page, as a map of name to value. Sent as `headers[name]=value`. Custom HTTP headers. */
		headers?: Record<string, string>;
		/** Timeout in milliseconds, `150000` (150 seconds) at most. A custom value needs `retry=false`: with `retry=true` (the default) the timeout is fixed at `150000` and any other value is refused. See the timeout documentation. Default: 150000. Examples: `30000`, `120000`. */
		timeout?: number;
		/** Retry on failure (network errors, HTTP 5xx). With `retry=true` the `timeout` is fixed at `150000`: set `retry=false` to choose your own. Default: true. Examples: `true`, `false`. */
		retry?: boolean;
		/** Output format: `raw`, `clean_html`, `json`, `markdown`, `axtree`, `text`. Markdown, axtree, and text support `:no_links,no_images,only_content` options. Default: raw. Examples: `raw`, `markdown`, `axtree`, `text`. */
		format?: string;
		/** Store API result and take screenshot (if render_js enabled). Enable when contacting support. Default: false. Examples: `true`, `false`. */
		debug?: boolean;
		/** Helper ID for grouping scrapes. Can be filtered in dashboard. Examples: `e3ba784cde0d`. */
		correlation_id?: string;
		/** Tags for grouping calls in the monitoring dashboard, sent comma-separated (`tags=a,b`). Checked live 2026-12-08: the documented `tags[]=a&tags[]=b` form was ignored and repeated `tags=` keys kept only the first. */
		tags?: Array<string>;
		/** Query and retrieve target DNS information. Default: false. Examples: `true`, `false`. */
		dns?: boolean;
		/** Pull remote SSL certificate and TLS info. Only for `https://` targets. Default: false. Examples: `true`, `false`. */
		ssl?: boolean;
		/** Queue request and redirect response to webhook. Create webhooks in dashboard. Examples: `my-webhook-name`. */
		webhook_name?: string;
		/** Define extraction template for structured data. Use ephemeral (on-the-fly) or stored template by name. Examples: `ephemeral:base64(json_template)`. */
		extraction_template?: string;
		/** LLM instruction to extract data or ask questions. Examples: `Summarize this document`. */
		extraction_prompt?: string;
		/** AI auto-extraction for structured data using predefined models. Examples: `product`, `article`, `review_list`. */
		extraction_model?: string;
		/** Enable Unblocker (formerly ASP) to bypass blocks and protection systems. Default: false. Examples: `true`, `false`. */
		unblocker?: boolean;
		/** Previous name of unblocker. Still accepted, nothing to migrate. When both are sent, `asp` wins. Default: false. Examples: `true`, `false`. */
		asp?: boolean;
		/** Maximum cost of one scrape, in API credits. Read only with unblocker enabled (or a `solve_captcha` step in a `js_scenario`), ignored otherwise. Set the minimum needed to pass your target. Examples: `25`, `55`. */
		cost_budget?: number;
		/** Enable browser rendering to execute JavaScript and render dynamic content. Default: false. Examples: `true`, `false`. */
		render_js?: boolean;
		/** Delay in milliseconds after page load. Only for HTML pages. Default: 1000. Examples: `1000`, `5000`. */
		rendering_wait?: number;
		/** Wait until CSS/XPath selector or XHR pattern visible. Use `xhr:` prefix for XHR patterns. Examples: `body`, `#content`, `//button`, `xhr:/api/*`. */
		wait_for_selector?: string;
		/** JavaScript to run in the page once it loads (needs render_js). Pass the plain code; the plugin base64url-encodes it as the API requires. Example: `return navigator.userAgent`. */
		js?: string;
		/** Screenshots to capture, as a map of name to `fullpage` or a CSS selector; needs render_js. Sent as `screenshots[name]=selector`. Example: `{"page": "fullpage", "price": "#price"}`. */
		screenshots?: Record<string, string>;
		/** Screenshot options, sent comma-separated. */
		screenshot_flags?: Array<
			| 'load_images'
			| 'dark_mode'
			| 'block_banners'
			| 'high_quality'
			| 'print_media_format'
		>;
		/** Browser actions to run in order (needs render_js), as the documented list of steps such as `[{"click": {"selector": "#submit"}}, {"wait": 1000}]`. Pass the list; the plugin sends it as base64url JSON as the API requires. */
		js_scenario?: Array<Record<string, ScrapflyJsonValue>>;
		/** Spoof browser geolocation. Format: `latitude,longitude`. Examples: `48.856614,2.3522219`, `40.712784,-74.005941`. */
		geolocation?: string;
		/** Auto-scroll to bottom to trigger lazy-loaded content. Default: false. Examples: `true`, `false`. */
		auto_scroll?: boolean;
		/** Page load stage to wait for. Use `domcontentloaded` for faster scrapes. Default: complete. Examples: `complete`, `domcontentloaded`. */
		rendering_stage?: 'complete' | 'domcontentloaded';
		/** Enable caching. Returns cached content if HIT, otherwise scrapes and caches. Default: false. Examples: `true`, `false`. */
		cache?: boolean;
		/** Cache time-to-live in seconds. Expired cache triggers fresh scrape. Default: 86400. Examples: `60`, `3600`, `86400`. */
		cache_ttl?: number;
		/** Force cache refresh on this request. Default: false. Examples: `true`, `false`. */
		cache_clear?: boolean;
		/** Session name to persist cookies, fingerprint, and proxy across scrapes. Letters, digits, hyphen and underscore, max 255 chars (a Cloud Browser session is `cb:` and its id). Examples: `my-session-123`. */
		session?: string;
		/** Best effort to reuse same proxy IP within session, decided by the first request of the session. Default: true. Examples: `true`, `false`. */
		session_sticky_proxy?: boolean;
		/** The request body to forward to the target page. */
		body?: string;
		/** Content type of the forwarded body. Defaults to application/x-www-form-urlencoded. */
		content_type?: string;
	};
	'scrapeSchedules.cancel': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'scrapeSchedules.create': {
		/** The scrape configuration each fire replays: the same parameters scrape calls take (snake_case, as the API names them). */
		scrape_config: Record<string, ScrapflyJsonValue>;
		/** The webhook (created in the Scrapfly dashboard) that receives each fire's result. Required: schedules run in the background. */
		webhook_name: string;
		/** When the schedule fires, in UTC: `{"cron": "0 *\/6 * * *"}` (5-field cron, wins when set) or `{"interval": 6, "unit": "hour"}`. Either can end with `ends`: `{"type": "date", "date": "2027-01-01T00:00:00Z"}` or `{"type": "count", "count": 10}`. */
		recurrence?: {
			cron?: string;
			interval?: number;
			unit?: 'minute' | 'hour' | 'day' | 'week' | 'month';
			ends?: {
				type?: 'date' | 'count';
				date?: string;
				count?: number;
			};
		};
		/** First fire, an RFC 3339 UTC timestamp such as `2026-04-27T09:00:00Z`. Left out, the schedule fires at once and then follows the recurrence. */
		scheduled_date?: string;
		/** Fire even when the previous fire is still running. Default: false. */
		allow_concurrency?: boolean;
		/** Retry a fire whose run could not be started. */
		retry_on_failure?: boolean;
		/** Retries of a fire that could not start. */
		max_retries?: number;
		/** A note shown with the schedule. */
		notes?: string;
	};
	'scrapeSchedules.execute': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'scrapeSchedules.get': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'scrapeSchedules.list': {
		/** Only schedules with this status. */
		status?: 'ACTIVE' | 'PAUSED' | 'CANCELLED';
	};
	'scrapeSchedules.pause': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'scrapeSchedules.resume': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'scrapeSchedules.update': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
		/** The scrape configuration each fire replays: the same parameters scrape calls take (snake_case, as the API names them). */
		scrape_config?: Record<string, ScrapflyJsonValue>;
		/** When the schedule fires, in UTC: `{"cron": "0 *\/6 * * *"}` (5-field cron, wins when set) or `{"interval": 6, "unit": "hour"}`. Either can end with `ends`: `{"type": "date", "date": "2027-01-01T00:00:00Z"}` or `{"type": "count", "count": 10}`. */
		recurrence?: {
			cron?: string;
			interval?: number;
			unit?: 'minute' | 'hour' | 'day' | 'week' | 'month';
			ends?: {
				type?: 'date' | 'count';
				date?: string;
				count?: number;
			};
		};
		/** First fire, an RFC 3339 UTC timestamp such as `2026-04-27T09:00:00Z`. Left out, the schedule fires at once and then follows the recurrence. */
		scheduled_date?: string;
		/** Fire even when the previous fire is still running. Default: false. */
		allow_concurrency?: boolean;
		/** Retry a fire whose run could not be started. */
		retry_on_failure?: boolean;
		/** Retries of a fire that could not start. */
		max_retries?: number;
		/** A note shown with the schedule. */
		notes?: string;
	};
	'screenshotSchedules.cancel': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'screenshotSchedules.create': {
		/** The screenshot configuration each fire replays: the same parameters screenshot calls take (snake_case, as the API names them). */
		screenshot_config: Record<string, ScrapflyJsonValue>;
		/** The webhook (created in the Scrapfly dashboard) that receives each fire's result. Required: schedules run in the background. */
		webhook_name: string;
		/** When the schedule fires, in UTC: `{"cron": "0 *\/6 * * *"}` (5-field cron, wins when set) or `{"interval": 6, "unit": "hour"}`. Either can end with `ends`: `{"type": "date", "date": "2027-01-01T00:00:00Z"}` or `{"type": "count", "count": 10}`. */
		recurrence?: {
			cron?: string;
			interval?: number;
			unit?: 'minute' | 'hour' | 'day' | 'week' | 'month';
			ends?: {
				type?: 'date' | 'count';
				date?: string;
				count?: number;
			};
		};
		/** First fire, an RFC 3339 UTC timestamp such as `2026-04-27T09:00:00Z`. Left out, the schedule fires at once and then follows the recurrence. */
		scheduled_date?: string;
		/** Fire even when the previous fire is still running. Default: false. */
		allow_concurrency?: boolean;
		/** Retry a fire whose run could not be started. */
		retry_on_failure?: boolean;
		/** Retries of a fire that could not start. */
		max_retries?: number;
		/** A note shown with the schedule. */
		notes?: string;
	};
	'screenshotSchedules.execute': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'screenshotSchedules.get': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'screenshotSchedules.list': {
		/** Only schedules with this status. */
		status?: 'ACTIVE' | 'PAUSED' | 'CANCELLED';
	};
	'screenshotSchedules.pause': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'screenshotSchedules.resume': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
	};
	'screenshotSchedules.update': {
		/** The schedule id (`id` from the create or list call). */
		id: string;
		/** The screenshot configuration each fire replays: the same parameters screenshot calls take (snake_case, as the API names them). */
		screenshot_config?: Record<string, ScrapflyJsonValue>;
		/** When the schedule fires, in UTC: `{"cron": "0 *\/6 * * *"}` (5-field cron, wins when set) or `{"interval": 6, "unit": "hour"}`. Either can end with `ends`: `{"type": "date", "date": "2027-01-01T00:00:00Z"}` or `{"type": "count", "count": 10}`. */
		recurrence?: {
			cron?: string;
			interval?: number;
			unit?: 'minute' | 'hour' | 'day' | 'week' | 'month';
			ends?: {
				type?: 'date' | 'count';
				date?: string;
				count?: number;
			};
		};
		/** First fire, an RFC 3339 UTC timestamp such as `2026-04-27T09:00:00Z`. Left out, the schedule fires at once and then follows the recurrence. */
		scheduled_date?: string;
		/** Fire even when the previous fire is still running. Default: false. */
		allow_concurrency?: boolean;
		/** Retry a fire whose run could not be started. */
		retry_on_failure?: boolean;
		/** Retries of a fire that could not start. */
		max_retries?: number;
		/** A note shown with the schedule. */
		notes?: string;
	};
	'screenshots.capture': {
		/** Target url to scrape. Examples: `https://example.com/page`. */
		url: string;
		/** Format of the screenshot image. Default: jpg. Examples: `jpg`, `png`, `webp`, `gif`. */
		format?: 'jpg' | 'png' | 'webp' | 'gif';
		/** Area to capture: viewport, full page, or CSS selector/XPath for specific element. Default: viewport. Examples: `viewport`, `fullpage`, `#header`, `//div/img`. */
		capture?: string;
		/** Screen resolution (width x height). Default: 1920x1080. Examples: `1920x1080`, `375x812`. */
		resolution?: string;
		/** Proxy country location (ISO 3166 alpha-2). Supports multiple or exclusions. Default: auto. Examples: `us`, `us,ca,mx`, `-gb`. */
		country?: string;
		/** Maximum time allowed in milliseconds (min: 60000, max: 120000). Default: 60000. Examples: `60000`, `120000`. */
		timeout?: number;
		/** Delay in milliseconds to wait after page load. Default: 1000. Examples: `2000`, `5000`. */
		rendering_wait?: number;
		/** Wait until CSS selector or XPath is visible before capturing. Examples: `body`, `#content`, `//button`. */
		wait_for_selector?: string;
		/** Screenshot flags, sent comma-separated: `dark_mode`, `block_banners`, `print_media_format`, `load_images`. */
		options?: Array<
			'dark_mode' | 'block_banners' | 'print_media_format' | 'load_images'
		>;
		/** Auto-scroll to bottom to trigger lazy-loaded content. Default: false. Examples: `true`, `false`. */
		auto_scroll?: boolean;
		/** JavaScript to run in the page once it loads (needs render_js). Pass the plain code; the plugin base64url-encodes it as the API requires. Example: `return navigator.userAgent`. */
		js?: string;
		/** Enable caching for repeated screenshots of same URL. Default: false. Examples: `true`, `false`. */
		cache?: boolean;
		/** Cache time-to-live in seconds. Default: 86400. Examples: `60`, `3600`, `86400`. */
		cache_ttl?: number;
		/** Force cache refresh on this request. Default: false. Examples: `true`, `false`. */
		cache_clear?: boolean;
		/** Simulate vision deficiency for accessibility testing (WCAG compliance). Default: none. Examples: `deuteranopia`, `protanopia`, `tritanopia`. */
		vision_deficiency?:
			| 'none'
			| 'deuteranopia'
			| 'protanopia'
			| 'tritanopia'
			| 'achromatopsia'
			| 'blurred_vision'
			| 'reduced_contrast';
		/** Queue request and redirect response to webhook. Create webhooks in dashboard. Examples: `my-webhook-name`. */
		webhook_name?: string;
	};
};

export type ScrapflyOperationOutputs = {
	'account.get': {
		account?: {
			account_id?: ScrapflyJsonValue | null;
			currency?: ScrapflyJsonValue | null;
			suspended?: ScrapflyJsonValue | null;
			suspension_reason?: ScrapflyJsonValue | null;
			timezone?: ScrapflyJsonValue | null;
		} | null;
		project?: {
			allow_extra_usage?: ScrapflyJsonValue | null;
			allowed_networks?: ScrapflyJsonValue | null;
			budget_limit?: ScrapflyJsonValue | null;
			budget_spent?: ScrapflyJsonValue | null;
			concurrency_limit?: ScrapflyJsonValue | null;
			name?: ScrapflyJsonValue | null;
			quota_reached?: ScrapflyJsonValue | null;
			scrape_request_count?: ScrapflyJsonValue | null;
			scrape_request_limit?: ScrapflyJsonValue | null;
			tags?: ScrapflyJsonValue | null;
		} | null;
		subscription?: {
			billing?: {
				current_extra_scrape_request_price?: ScrapflyJsonValue | null;
				extra_scrape_request_price_per_10k?: ScrapflyJsonValue | null;
				ongoing_payment?: ScrapflyJsonValue | null;
				plan_price?: ScrapflyJsonValue | null;
			} | null;
			extra_scrape_allowed?: ScrapflyJsonValue | null;
			max_concurrency?: ScrapflyJsonValue | null;
			period?: {
				end?: ScrapflyJsonValue | null;
				start?: ScrapflyJsonValue | null;
			} | null;
			plan_name?: ScrapflyJsonValue | null;
			usage?: {
				schedule?: ScrapflyJsonValue | null;
				scrape?: ScrapflyJsonValue | null;
				spider?: ScrapflyJsonValue | null;
			} | null;
		} | null;
	};
	'alerts.get': Record<string, ScrapflyJsonValue>;
	'alerts.listMetricFamilies': Array<{
		id?: ScrapflyJsonValue | null;
		display_name?: ScrapflyJsonValue | null;
		description?: ScrapflyJsonValue | null;
		unit?: ScrapflyJsonValue | null;
		product?: ScrapflyJsonValue | null;
		source_table?: ScrapflyJsonValue | null;
		expression?: ScrapflyJsonValue | null;
		bucket_grain_minutes?: ScrapflyJsonValue | null;
		allowed_dimensions?: ScrapflyJsonValue | null;
		default_sustained_minutes?: ScrapflyJsonValue | null;
		time_column?: ScrapflyJsonValue | null;
		project_column?: ScrapflyJsonValue | null;
		default_comparator?: ScrapflyJsonValue | null;
		default_threshold?: ScrapflyJsonValue | null;
		zero_rows_is_zero?: ScrapflyJsonValue | null;
		tag_dimensions?: {
			endpoint_slug?: ScrapflyJsonValue | null;
		} | null;
		source?: ScrapflyJsonValue | null;
		account_wide?: ScrapflyJsonValue | null;
	}>;
	'alerts.test': Record<string, ScrapflyJsonValue>;
	'crawlSchedules.cancel': Record<string, ScrapflyJsonValue>;
	'crawlSchedules.create': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'crawlSchedules.execute': Record<string, ScrapflyJsonValue>;
	'crawlSchedules.get': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'crawlSchedules.list': Array<{
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	}>;
	'crawlSchedules.pause': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'crawlSchedules.resume': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'crawlSchedules.update': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'crawls.cancel': Record<string, ScrapflyJsonValue>;
	'crawls.create': {
		crawler_uuid?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		env?: ScrapflyJsonValue | null;
		links?: {
			status?: ScrapflyJsonValue | null;
		} | null;
		project?: ScrapflyJsonValue | null;
	};
	'crawls.extract': {
		prompt?: ScrapflyJsonValue | null;
		/** The extracted data, shaped by the JSON Schema you sent. */
		data?: ScrapflyJsonValue | null;
		sources?: Array<{
			id?: ScrapflyJsonValue | null;
			crawler_uuid?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			title?: ScrapflyJsonValue | null;
			score?: ScrapflyJsonValue | null;
		}> | null;
		sources_used?: ScrapflyJsonValue | null;
		sources_dropped?: ScrapflyJsonValue | null;
		truncated?: ScrapflyJsonValue | null;
		search?: {
			completeness?: ScrapflyJsonValue | null;
			crawls_requested?: ScrapflyJsonValue | null;
			crawls_searched?: ScrapflyJsonValue | null;
			crawls_pruned_exact?: ScrapflyJsonValue | null;
			skipped?: ScrapflyJsonValue | null;
		} | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'crawls.getArtifact': FileOutput;
	'crawls.getContents': {
		contents?: Record<
			string,
			{
				markdown?: ScrapflyJsonValue | null;
			}
		> | null;
		links?: {
			crawled_urls?: ScrapflyJsonValue | null;
			next?: ScrapflyJsonValue | null;
			prev?: ScrapflyJsonValue | null;
		} | null;
		markdown?: ScrapflyJsonValue | null;
		text?: ScrapflyJsonValue | null;
	};
	'crawls.getStatus': {
		crawler_uuid?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		is_finished?: ScrapflyJsonValue | null;
		is_success?: ScrapflyJsonValue | null;
		state?: {
			urls_visited?: ScrapflyJsonValue | null;
			urls_extracted?: ScrapflyJsonValue | null;
			urls_failed?: ScrapflyJsonValue | null;
			urls_skipped?: ScrapflyJsonValue | null;
			urls_to_crawl?: ScrapflyJsonValue | null;
			api_credit_used?: ScrapflyJsonValue | null;
			duration?: ScrapflyJsonValue | null;
			start_time?: ScrapflyJsonValue | null;
			stop_time?: ScrapflyJsonValue | null;
			stop_reason?: ScrapflyJsonValue | null;
		} | null;
		env?: ScrapflyJsonValue | null;
		links?: ScrapflyJsonValue | null;
		project?: ScrapflyJsonValue | null;
		refresh?: {
			consecutive_failures?: ScrapflyJsonValue | null;
			enabled?: ScrapflyJsonValue | null;
			error?: ScrapflyJsonValue | null;
			generation?: ScrapflyJsonValue | null;
			history?: ScrapflyJsonValue | null;
			interval_seconds?: ScrapflyJsonValue | null;
			last_run_at?: ScrapflyJsonValue | null;
			next_run_at?: ScrapflyJsonValue | null;
			started_at?: ScrapflyJsonValue | null;
			status?: ScrapflyJsonValue | null;
		} | null;
		search?: {
			built_at?: ScrapflyJsonValue | null;
			documents?: ScrapflyJsonValue | null;
			dropped?: ScrapflyJsonValue | null;
			error?: ScrapflyJsonValue | null;
			fragments?: ScrapflyJsonValue | null;
			generation?: ScrapflyJsonValue | null;
			index?: ScrapflyJsonValue | null;
			manifest?: ScrapflyJsonValue | null;
			queue_depth?: ScrapflyJsonValue | null;
			status?: ScrapflyJsonValue | null;
			vectors?: ScrapflyJsonValue | null;
		} | null;
		urls?: Record<string, ScrapflyJsonValue> | null;
		user_uuid?: ScrapflyJsonValue | null;
	};
	'crawls.listRefreshHistory': {
		crawler_uuid?: ScrapflyJsonValue | null;
		generation?: ScrapflyJsonValue | null;
		history?: ScrapflyJsonValue | null;
	};
	'crawls.listUrls': {
		/** The response body as text. */
		text: string;
		/** The content type Scrapfly answered with. */
		contentType: string | null;
	};
	'crawls.prompt': {
		prompt?: ScrapflyJsonValue | null;
		answer?: ScrapflyJsonValue | null;
		sources?: Array<{
			id?: ScrapflyJsonValue | null;
			crawler_uuid?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			title?: ScrapflyJsonValue | null;
			score?: ScrapflyJsonValue | null;
		}> | null;
		sources_used?: Array<ScrapflyJsonValue> | null;
		sources_dropped?: ScrapflyJsonValue | null;
		truncated?: ScrapflyJsonValue | null;
		search?: {
			completeness?: ScrapflyJsonValue | null;
			crawls_requested?: ScrapflyJsonValue | null;
			crawls_searched?: ScrapflyJsonValue | null;
			crawls_pruned_exact?: ScrapflyJsonValue | null;
			skipped?: ScrapflyJsonValue | null;
		} | null;
		api_credit?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'crawls.promptOne': {
		prompt?: ScrapflyJsonValue | null;
		answer?: ScrapflyJsonValue | null;
		sources?: Array<{
			id?: ScrapflyJsonValue | null;
			crawler_uuid?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			title?: ScrapflyJsonValue | null;
			score?: ScrapflyJsonValue | null;
		}> | null;
		sources_used?: Array<ScrapflyJsonValue> | null;
		sources_dropped?: ScrapflyJsonValue | null;
		truncated?: ScrapflyJsonValue | null;
		search?: {
			completeness?: ScrapflyJsonValue | null;
			crawls_requested?: ScrapflyJsonValue | null;
			crawls_searched?: ScrapflyJsonValue | null;
			crawls_pruned_exact?: ScrapflyJsonValue | null;
			skipped?: ScrapflyJsonValue | null;
		} | null;
		api_credit?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'crawls.refresh': Record<string, ScrapflyJsonValue>;
	'crawls.search': {
		query?: ScrapflyJsonValue | null;
		mode?: ScrapflyJsonValue | null;
		limit?: ScrapflyJsonValue | null;
		completeness?: ScrapflyJsonValue | null;
		crawls?: Array<{
			crawler_uuid?: ScrapflyJsonValue | null;
			documents?: ScrapflyJsonValue | null;
			vectors?: ScrapflyJsonValue | null;
			index?: ScrapflyJsonValue | null;
		}> | null;
		skipped?: ScrapflyJsonValue | null;
		results?: Array<{
			rank?: ScrapflyJsonValue | null;
			score?: ScrapflyJsonValue | null;
			scores?: ScrapflyJsonValue | null;
			crawler_uuid?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			title?: ScrapflyJsonValue | null;
			source_format?: ScrapflyJsonValue | null;
			content_type?: ScrapflyJsonValue | null;
			chunk_id?: ScrapflyJsonValue | null;
			text?: ScrapflyJsonValue | null;
			warc_offset?: ScrapflyJsonValue | null;
			warc_end?: ScrapflyJsonValue | null;
			contents_url?: ScrapflyJsonValue | null;
		}> | null;
		stats?: {
			duration_ms?: ScrapflyJsonValue | null;
			crawls_searched?: ScrapflyJsonValue | null;
			candidates?: ScrapflyJsonValue | null;
			gcs_gets?: ScrapflyJsonValue | null;
		} | null;
		crawls_requested?: ScrapflyJsonValue | null;
		crawls_searched?: ScrapflyJsonValue | null;
		crawls_pruned_exact?: ScrapflyJsonValue | null;
		crawls_skipped_deadline?: ScrapflyJsonValue | null;
		crawls_failed?: ScrapflyJsonValue | null;
		theta?: ScrapflyJsonValue | null;
		max_ub_unsearched?: ScrapflyJsonValue | null;
		cursor?: ScrapflyJsonValue | null;
		api_credit?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'crawls.searchOne': {
		query?: ScrapflyJsonValue | null;
		mode?: ScrapflyJsonValue | null;
		limit?: ScrapflyJsonValue | null;
		completeness?: ScrapflyJsonValue | null;
		crawls?: Array<{
			crawler_uuid?: ScrapflyJsonValue | null;
			documents?: ScrapflyJsonValue | null;
			vectors?: ScrapflyJsonValue | null;
			index?: ScrapflyJsonValue | null;
		}> | null;
		skipped?: ScrapflyJsonValue | null;
		results?: Array<{
			rank?: ScrapflyJsonValue | null;
			score?: ScrapflyJsonValue | null;
			scores?: ScrapflyJsonValue | null;
			crawler_uuid?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			title?: ScrapflyJsonValue | null;
			source_format?: ScrapflyJsonValue | null;
			content_type?: ScrapflyJsonValue | null;
			chunk_id?: ScrapflyJsonValue | null;
			text?: ScrapflyJsonValue | null;
			warc_offset?: ScrapflyJsonValue | null;
			warc_end?: ScrapflyJsonValue | null;
			contents_url?: ScrapflyJsonValue | null;
		}> | null;
		stats?: {
			duration_ms?: ScrapflyJsonValue | null;
			crawls_searched?: ScrapflyJsonValue | null;
			candidates?: ScrapflyJsonValue | null;
			gcs_gets?: ScrapflyJsonValue | null;
		} | null;
		crawls_requested?: ScrapflyJsonValue | null;
		crawls_searched?: ScrapflyJsonValue | null;
		crawls_pruned_exact?: ScrapflyJsonValue | null;
		crawls_skipped_deadline?: ScrapflyJsonValue | null;
		crawls_failed?: ScrapflyJsonValue | null;
		theta?: ScrapflyJsonValue | null;
		max_ub_unsearched?: ScrapflyJsonValue | null;
		cursor?: ScrapflyJsonValue | null;
		api_credit?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'crawls.updateRefresh': Record<string, ScrapflyJsonValue>;
	'extraction.extract': {
		content_type?: ScrapflyJsonValue | null;
		data?: {
			currency?: ScrapflyJsonValue | null;
			price?: ScrapflyJsonValue | null;
			aggregate_rating?: ScrapflyJsonValue | null;
			bidding?: ScrapflyJsonValue | null;
			brand?: ScrapflyJsonValue | null;
			breadcrumbs?: ScrapflyJsonValue | null;
			canonical_url?: ScrapflyJsonValue | null;
			color?: ScrapflyJsonValue | null;
			delivery?: ScrapflyJsonValue | null;
			description?: ScrapflyJsonValue | null;
			description_markdown?: ScrapflyJsonValue | null;
			identifiers?: ScrapflyJsonValue | null;
			images?: ScrapflyJsonValue | null;
			main_category?: ScrapflyJsonValue | null;
			main_image?: ScrapflyJsonValue | null;
			name?: ScrapflyJsonValue | null;
			offers?: Array<ScrapflyJsonValue> | null;
			related_products?: ScrapflyJsonValue | null;
			reviews?: ScrapflyJsonValue | null;
			secondary_category?: ScrapflyJsonValue | null;
			size?: ScrapflyJsonValue | null;
			sizes?: ScrapflyJsonValue | null;
			specifications?: ScrapflyJsonValue | null;
			style?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			variants?: ScrapflyJsonValue | null;
		} | null;
		data_quality?: {
			errors?: ScrapflyJsonValue | null;
			fulfilled?: ScrapflyJsonValue | null;
			fulfillment_percent?: ScrapflyJsonValue | null;
		} | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'schedules.list': Array<{
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	}>;
	'scrape.classify': {
		blocked?: ScrapflyJsonValue | null;
		antibot?: ScrapflyJsonValue | null;
		cost?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'scrape.get': {
		config?: {
			asp?: ScrapflyJsonValue | null;
			auto_scroll?: ScrapflyJsonValue | null;
			body?: ScrapflyJsonValue | null;
			browser_brand?: ScrapflyJsonValue | null;
			cache?: ScrapflyJsonValue | null;
			cache_clear?: ScrapflyJsonValue | null;
			cache_ttl?: ScrapflyJsonValue | null;
			correlation_id?: ScrapflyJsonValue | null;
			cost_budget?: ScrapflyJsonValue | null;
			country?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			debug_proxy_rules?: ScrapflyJsonValue | null;
			dns?: ScrapflyJsonValue | null;
			effective_origin?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			extract?: ScrapflyJsonValue | null;
			extraction_model?: ScrapflyJsonValue | null;
			extraction_model_custom_schema?: ScrapflyJsonValue | null;
			extraction_prompt?: ScrapflyJsonValue | null;
			extraction_template?: ScrapflyJsonValue | null;
			fingerprint_uuid?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			geolocation?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			js?: ScrapflyJsonValue | null;
			js_scenario?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			log_eviction_date?: ScrapflyJsonValue | null;
			method?: ScrapflyJsonValue | null;
			origin?: ScrapflyJsonValue | null;
			os?: ScrapflyJsonValue | null;
			prod_mode?: ScrapflyJsonValue | null;
			project?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			proxy_pool?: ScrapflyJsonValue | null;
			render_js?: ScrapflyJsonValue | null;
			rendering_stage?: ScrapflyJsonValue | null;
			rendering_wait?: ScrapflyJsonValue | null;
			request_id?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			screenshot_flags?: ScrapflyJsonValue | null;
			screenshot_resolution?: ScrapflyJsonValue | null;
			screenshots?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			session_sticky_proxy?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			tags?: ScrapflyJsonValue | null;
			timeout?: ScrapflyJsonValue | null;
			trace_enabled?: ScrapflyJsonValue | null;
			unblocker?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			uuid?: ScrapflyJsonValue | null;
			vision_deficiency?: ScrapflyJsonValue | null;
			wait_for_selector?: ScrapflyJsonValue | null;
			webhook_name?: ScrapflyJsonValue | null;
		} | null;
		context?: {
			asp?: ScrapflyJsonValue | null;
			cache?: {
				entry?: ScrapflyJsonValue | null;
				state?: ScrapflyJsonValue | null;
			} | null;
			cookies?: ScrapflyJsonValue | null;
			cost?: {
				details?: ScrapflyJsonValue | null;
				total?: ScrapflyJsonValue | null;
			} | null;
			created_at?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			is_xml_http_request?: ScrapflyJsonValue | null;
			job?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			optimizations?: ScrapflyJsonValue | null;
			os?: {
				name?: ScrapflyJsonValue | null;
				version?: ScrapflyJsonValue | null;
			} | null;
			project?: ScrapflyJsonValue | null;
			proxy?: {
				country?: ScrapflyJsonValue | null;
				identity?: ScrapflyJsonValue | null;
				network?: ScrapflyJsonValue | null;
				pool?: ScrapflyJsonValue | null;
			} | null;
			redirects?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			schedule?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			spider?: ScrapflyJsonValue | null;
			throttler?: ScrapflyJsonValue | null;
			uri?: {
				base_url?: ScrapflyJsonValue | null;
				fragment?: ScrapflyJsonValue | null;
				host?: ScrapflyJsonValue | null;
				params?: ScrapflyJsonValue | null;
				port?: ScrapflyJsonValue | null;
				query?: ScrapflyJsonValue | null;
				root_domain?: ScrapflyJsonValue | null;
				scheme?: ScrapflyJsonValue | null;
			} | null;
			url?: ScrapflyJsonValue | null;
			webhook?: ScrapflyJsonValue | null;
		} | null;
		insights?: ScrapflyJsonValue | null;
		result?: {
			browser_data?: {
				attachments?: ScrapflyJsonValue | null;
				javascript_evaluation_result?: ScrapflyJsonValue | null;
				js_scenario?: ScrapflyJsonValue | null;
				local_storage_data?: ScrapflyJsonValue | null;
				local_storage_deletions?: ScrapflyJsonValue | null;
				private_token_data?: ScrapflyJsonValue | null;
				session_storage_data?: ScrapflyJsonValue | null;
				session_storage_deletions?: ScrapflyJsonValue | null;
				websockets?: ScrapflyJsonValue | null;
				xhr_call?: ScrapflyJsonValue | null;
			} | null;
			captcha?: ScrapflyJsonValue | null;
			content?: ScrapflyJsonValue | null;
			content_encoding?: ScrapflyJsonValue | null;
			content_format?: ScrapflyJsonValue | null;
			content_type?: ScrapflyJsonValue | null;
			cookies?: ScrapflyJsonValue | null;
			data?: ScrapflyJsonValue | null;
			dns?: {
				resolved?: ScrapflyJsonValue | null;
			} | null;
			duration?: ScrapflyJsonValue | null;
			error?: ScrapflyJsonValue | null;
			extracted_data?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			iframes?: ScrapflyJsonValue | null;
			log_url?: ScrapflyJsonValue | null;
			reason?: ScrapflyJsonValue | null;
			request_headers?: {
				accept?: ScrapflyJsonValue | null;
				'accept-encoding'?: ScrapflyJsonValue | null;
				'accept-language'?: ScrapflyJsonValue | null;
				priority?: ScrapflyJsonValue | null;
				'sec-ch-ua'?: ScrapflyJsonValue | null;
				'sec-ch-ua-mobile'?: ScrapflyJsonValue | null;
				'sec-ch-ua-platform'?: ScrapflyJsonValue | null;
				'sec-fetch-dest'?: ScrapflyJsonValue | null;
				'sec-fetch-mode'?: ScrapflyJsonValue | null;
				'sec-fetch-site'?: ScrapflyJsonValue | null;
				'sec-fetch-user'?: ScrapflyJsonValue | null;
				'upgrade-insecure-requests'?: ScrapflyJsonValue | null;
				'user-agent'?: ScrapflyJsonValue | null;
			} | null;
			response_headers?: {
				'alt-svc'?: ScrapflyJsonValue | null;
				'content-length'?: ScrapflyJsonValue | null;
				'content-type'?: ScrapflyJsonValue | null;
				date?: ScrapflyJsonValue | null;
				'permissions-policy'?: ScrapflyJsonValue | null;
				'referrer-policy'?: ScrapflyJsonValue | null;
				server?: ScrapflyJsonValue | null;
				'strict-transport-security'?: ScrapflyJsonValue | null;
				'x-content-type-options'?: ScrapflyJsonValue | null;
				'x-xss-protection'?: ScrapflyJsonValue | null;
			} | null;
			screenshots?: ScrapflyJsonValue | null;
			size?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			status?: ScrapflyJsonValue | null;
			status_code?: ScrapflyJsonValue | null;
			success?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
		} | null;
		uuid?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'scrape.patch': {
		config?: {
			asp?: ScrapflyJsonValue | null;
			auto_scroll?: ScrapflyJsonValue | null;
			body?: ScrapflyJsonValue | null;
			browser_brand?: ScrapflyJsonValue | null;
			cache?: ScrapflyJsonValue | null;
			cache_clear?: ScrapflyJsonValue | null;
			cache_ttl?: ScrapflyJsonValue | null;
			correlation_id?: ScrapflyJsonValue | null;
			cost_budget?: ScrapflyJsonValue | null;
			country?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			debug_proxy_rules?: ScrapflyJsonValue | null;
			dns?: ScrapflyJsonValue | null;
			effective_origin?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			extract?: ScrapflyJsonValue | null;
			extraction_model?: ScrapflyJsonValue | null;
			extraction_model_custom_schema?: ScrapflyJsonValue | null;
			extraction_prompt?: ScrapflyJsonValue | null;
			extraction_template?: ScrapflyJsonValue | null;
			fingerprint_uuid?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			geolocation?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			js?: ScrapflyJsonValue | null;
			js_scenario?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			log_eviction_date?: ScrapflyJsonValue | null;
			method?: ScrapflyJsonValue | null;
			origin?: ScrapflyJsonValue | null;
			os?: ScrapflyJsonValue | null;
			prod_mode?: ScrapflyJsonValue | null;
			project?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			proxy_pool?: ScrapflyJsonValue | null;
			render_js?: ScrapflyJsonValue | null;
			rendering_stage?: ScrapflyJsonValue | null;
			rendering_wait?: ScrapflyJsonValue | null;
			request_id?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			screenshot_flags?: ScrapflyJsonValue | null;
			screenshot_resolution?: ScrapflyJsonValue | null;
			screenshots?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			session_sticky_proxy?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			tags?: ScrapflyJsonValue | null;
			timeout?: ScrapflyJsonValue | null;
			trace_enabled?: ScrapflyJsonValue | null;
			unblocker?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			uuid?: ScrapflyJsonValue | null;
			vision_deficiency?: ScrapflyJsonValue | null;
			wait_for_selector?: ScrapflyJsonValue | null;
			webhook_name?: ScrapflyJsonValue | null;
		} | null;
		context?: {
			asp?: ScrapflyJsonValue | null;
			cache?: {
				entry?: ScrapflyJsonValue | null;
				state?: ScrapflyJsonValue | null;
			} | null;
			cookies?: ScrapflyJsonValue | null;
			cost?: {
				details?: ScrapflyJsonValue | null;
				total?: ScrapflyJsonValue | null;
			} | null;
			created_at?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			is_xml_http_request?: ScrapflyJsonValue | null;
			job?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			optimizations?: ScrapflyJsonValue | null;
			os?: {
				name?: ScrapflyJsonValue | null;
				version?: ScrapflyJsonValue | null;
			} | null;
			project?: ScrapflyJsonValue | null;
			proxy?: {
				country?: ScrapflyJsonValue | null;
				identity?: ScrapflyJsonValue | null;
				network?: ScrapflyJsonValue | null;
				pool?: ScrapflyJsonValue | null;
			} | null;
			redirects?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			schedule?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			spider?: ScrapflyJsonValue | null;
			throttler?: ScrapflyJsonValue | null;
			uri?: {
				base_url?: ScrapflyJsonValue | null;
				fragment?: ScrapflyJsonValue | null;
				host?: ScrapflyJsonValue | null;
				params?: ScrapflyJsonValue | null;
				port?: ScrapflyJsonValue | null;
				query?: ScrapflyJsonValue | null;
				root_domain?: ScrapflyJsonValue | null;
				scheme?: ScrapflyJsonValue | null;
			} | null;
			url?: ScrapflyJsonValue | null;
			webhook?: ScrapflyJsonValue | null;
		} | null;
		insights?: ScrapflyJsonValue | null;
		result?: {
			browser_data?: {
				attachments?: ScrapflyJsonValue | null;
				javascript_evaluation_result?: ScrapflyJsonValue | null;
				js_scenario?: ScrapflyJsonValue | null;
				local_storage_data?: ScrapflyJsonValue | null;
				local_storage_deletions?: ScrapflyJsonValue | null;
				private_token_data?: ScrapflyJsonValue | null;
				session_storage_data?: ScrapflyJsonValue | null;
				session_storage_deletions?: ScrapflyJsonValue | null;
				websockets?: ScrapflyJsonValue | null;
				xhr_call?: ScrapflyJsonValue | null;
			} | null;
			captcha?: ScrapflyJsonValue | null;
			content?: ScrapflyJsonValue | null;
			content_encoding?: ScrapflyJsonValue | null;
			content_format?: ScrapflyJsonValue | null;
			content_type?: ScrapflyJsonValue | null;
			cookies?: ScrapflyJsonValue | null;
			data?: ScrapflyJsonValue | null;
			dns?: {
				resolved?: ScrapflyJsonValue | null;
			} | null;
			duration?: ScrapflyJsonValue | null;
			error?: ScrapflyJsonValue | null;
			extracted_data?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			iframes?: ScrapflyJsonValue | null;
			log_url?: ScrapflyJsonValue | null;
			reason?: ScrapflyJsonValue | null;
			request_headers?: {
				accept?: ScrapflyJsonValue | null;
				'accept-encoding'?: ScrapflyJsonValue | null;
				'accept-language'?: ScrapflyJsonValue | null;
				priority?: ScrapflyJsonValue | null;
				'sec-ch-ua'?: ScrapflyJsonValue | null;
				'sec-ch-ua-mobile'?: ScrapflyJsonValue | null;
				'sec-ch-ua-platform'?: ScrapflyJsonValue | null;
				'sec-fetch-dest'?: ScrapflyJsonValue | null;
				'sec-fetch-mode'?: ScrapflyJsonValue | null;
				'sec-fetch-site'?: ScrapflyJsonValue | null;
				'sec-fetch-user'?: ScrapflyJsonValue | null;
				'upgrade-insecure-requests'?: ScrapflyJsonValue | null;
				'user-agent'?: ScrapflyJsonValue | null;
			} | null;
			response_headers?: {
				'alt-svc'?: ScrapflyJsonValue | null;
				'content-length'?: ScrapflyJsonValue | null;
				'content-type'?: ScrapflyJsonValue | null;
				date?: ScrapflyJsonValue | null;
				'permissions-policy'?: ScrapflyJsonValue | null;
				'referrer-policy'?: ScrapflyJsonValue | null;
				server?: ScrapflyJsonValue | null;
				'strict-transport-security'?: ScrapflyJsonValue | null;
				'x-content-type-options'?: ScrapflyJsonValue | null;
				'x-xss-protection'?: ScrapflyJsonValue | null;
			} | null;
			screenshots?: ScrapflyJsonValue | null;
			size?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			status?: ScrapflyJsonValue | null;
			status_code?: ScrapflyJsonValue | null;
			success?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
		} | null;
		uuid?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'scrape.post': {
		config?: {
			asp?: ScrapflyJsonValue | null;
			auto_scroll?: ScrapflyJsonValue | null;
			body?: ScrapflyJsonValue | null;
			browser_brand?: ScrapflyJsonValue | null;
			cache?: ScrapflyJsonValue | null;
			cache_clear?: ScrapflyJsonValue | null;
			cache_ttl?: ScrapflyJsonValue | null;
			correlation_id?: ScrapflyJsonValue | null;
			cost_budget?: ScrapflyJsonValue | null;
			country?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			debug_proxy_rules?: ScrapflyJsonValue | null;
			dns?: ScrapflyJsonValue | null;
			effective_origin?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			extract?: ScrapflyJsonValue | null;
			extraction_model?: ScrapflyJsonValue | null;
			extraction_model_custom_schema?: ScrapflyJsonValue | null;
			extraction_prompt?: ScrapflyJsonValue | null;
			extraction_template?: ScrapflyJsonValue | null;
			fingerprint_uuid?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			geolocation?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			js?: ScrapflyJsonValue | null;
			js_scenario?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			log_eviction_date?: ScrapflyJsonValue | null;
			method?: ScrapflyJsonValue | null;
			origin?: ScrapflyJsonValue | null;
			os?: ScrapflyJsonValue | null;
			prod_mode?: ScrapflyJsonValue | null;
			project?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			proxy_pool?: ScrapflyJsonValue | null;
			render_js?: ScrapflyJsonValue | null;
			rendering_stage?: ScrapflyJsonValue | null;
			rendering_wait?: ScrapflyJsonValue | null;
			request_id?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			screenshot_flags?: ScrapflyJsonValue | null;
			screenshot_resolution?: ScrapflyJsonValue | null;
			screenshots?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			session_sticky_proxy?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			tags?: ScrapflyJsonValue | null;
			timeout?: ScrapflyJsonValue | null;
			trace_enabled?: ScrapflyJsonValue | null;
			unblocker?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			uuid?: ScrapflyJsonValue | null;
			vision_deficiency?: ScrapflyJsonValue | null;
			wait_for_selector?: ScrapflyJsonValue | null;
			webhook_name?: ScrapflyJsonValue | null;
		} | null;
		context?: {
			asp?: ScrapflyJsonValue | null;
			cache?: {
				entry?: ScrapflyJsonValue | null;
				state?: ScrapflyJsonValue | null;
			} | null;
			cookies?: ScrapflyJsonValue | null;
			cost?: {
				details?: ScrapflyJsonValue | null;
				total?: ScrapflyJsonValue | null;
			} | null;
			created_at?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			is_xml_http_request?: ScrapflyJsonValue | null;
			job?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			optimizations?: ScrapflyJsonValue | null;
			os?: {
				name?: ScrapflyJsonValue | null;
				version?: ScrapflyJsonValue | null;
			} | null;
			project?: ScrapflyJsonValue | null;
			proxy?: {
				country?: ScrapflyJsonValue | null;
				identity?: ScrapflyJsonValue | null;
				network?: ScrapflyJsonValue | null;
				pool?: ScrapflyJsonValue | null;
			} | null;
			redirects?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			schedule?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			spider?: ScrapflyJsonValue | null;
			throttler?: ScrapflyJsonValue | null;
			uri?: {
				base_url?: ScrapflyJsonValue | null;
				fragment?: ScrapflyJsonValue | null;
				host?: ScrapflyJsonValue | null;
				params?: ScrapflyJsonValue | null;
				port?: ScrapflyJsonValue | null;
				query?: ScrapflyJsonValue | null;
				root_domain?: ScrapflyJsonValue | null;
				scheme?: ScrapflyJsonValue | null;
			} | null;
			url?: ScrapflyJsonValue | null;
			webhook?: ScrapflyJsonValue | null;
		} | null;
		insights?: ScrapflyJsonValue | null;
		result?: {
			browser_data?: {
				attachments?: ScrapflyJsonValue | null;
				javascript_evaluation_result?: ScrapflyJsonValue | null;
				js_scenario?: ScrapflyJsonValue | null;
				local_storage_data?: ScrapflyJsonValue | null;
				local_storage_deletions?: ScrapflyJsonValue | null;
				private_token_data?: ScrapflyJsonValue | null;
				session_storage_data?: ScrapflyJsonValue | null;
				session_storage_deletions?: ScrapflyJsonValue | null;
				websockets?: ScrapflyJsonValue | null;
				xhr_call?: ScrapflyJsonValue | null;
			} | null;
			captcha?: ScrapflyJsonValue | null;
			content?: ScrapflyJsonValue | null;
			content_encoding?: ScrapflyJsonValue | null;
			content_format?: ScrapflyJsonValue | null;
			content_type?: ScrapflyJsonValue | null;
			cookies?: ScrapflyJsonValue | null;
			data?: ScrapflyJsonValue | null;
			dns?: {
				resolved?: ScrapflyJsonValue | null;
			} | null;
			duration?: ScrapflyJsonValue | null;
			error?: ScrapflyJsonValue | null;
			extracted_data?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			iframes?: ScrapflyJsonValue | null;
			log_url?: ScrapflyJsonValue | null;
			reason?: ScrapflyJsonValue | null;
			request_headers?: {
				accept?: ScrapflyJsonValue | null;
				'accept-encoding'?: ScrapflyJsonValue | null;
				'accept-language'?: ScrapflyJsonValue | null;
				priority?: ScrapflyJsonValue | null;
				'sec-ch-ua'?: ScrapflyJsonValue | null;
				'sec-ch-ua-mobile'?: ScrapflyJsonValue | null;
				'sec-ch-ua-platform'?: ScrapflyJsonValue | null;
				'sec-fetch-dest'?: ScrapflyJsonValue | null;
				'sec-fetch-mode'?: ScrapflyJsonValue | null;
				'sec-fetch-site'?: ScrapflyJsonValue | null;
				'sec-fetch-user'?: ScrapflyJsonValue | null;
				'upgrade-insecure-requests'?: ScrapflyJsonValue | null;
				'user-agent'?: ScrapflyJsonValue | null;
			} | null;
			response_headers?: {
				'alt-svc'?: ScrapflyJsonValue | null;
				'content-length'?: ScrapflyJsonValue | null;
				'content-type'?: ScrapflyJsonValue | null;
				date?: ScrapflyJsonValue | null;
				'permissions-policy'?: ScrapflyJsonValue | null;
				'referrer-policy'?: ScrapflyJsonValue | null;
				server?: ScrapflyJsonValue | null;
				'strict-transport-security'?: ScrapflyJsonValue | null;
				'x-content-type-options'?: ScrapflyJsonValue | null;
				'x-xss-protection'?: ScrapflyJsonValue | null;
			} | null;
			screenshots?: ScrapflyJsonValue | null;
			size?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			status?: ScrapflyJsonValue | null;
			status_code?: ScrapflyJsonValue | null;
			success?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
		} | null;
		uuid?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'scrape.put': {
		config?: {
			asp?: ScrapflyJsonValue | null;
			auto_scroll?: ScrapflyJsonValue | null;
			body?: ScrapflyJsonValue | null;
			browser_brand?: ScrapflyJsonValue | null;
			cache?: ScrapflyJsonValue | null;
			cache_clear?: ScrapflyJsonValue | null;
			cache_ttl?: ScrapflyJsonValue | null;
			correlation_id?: ScrapflyJsonValue | null;
			cost_budget?: ScrapflyJsonValue | null;
			country?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			debug_proxy_rules?: ScrapflyJsonValue | null;
			dns?: ScrapflyJsonValue | null;
			effective_origin?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			extract?: ScrapflyJsonValue | null;
			extraction_model?: ScrapflyJsonValue | null;
			extraction_model_custom_schema?: ScrapflyJsonValue | null;
			extraction_prompt?: ScrapflyJsonValue | null;
			extraction_template?: ScrapflyJsonValue | null;
			fingerprint_uuid?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			geolocation?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			js?: ScrapflyJsonValue | null;
			js_scenario?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			log_eviction_date?: ScrapflyJsonValue | null;
			method?: ScrapflyJsonValue | null;
			origin?: ScrapflyJsonValue | null;
			os?: ScrapflyJsonValue | null;
			prod_mode?: ScrapflyJsonValue | null;
			project?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			proxy_pool?: ScrapflyJsonValue | null;
			render_js?: ScrapflyJsonValue | null;
			rendering_stage?: ScrapflyJsonValue | null;
			rendering_wait?: ScrapflyJsonValue | null;
			request_id?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			screenshot_flags?: ScrapflyJsonValue | null;
			screenshot_resolution?: ScrapflyJsonValue | null;
			screenshots?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			session_sticky_proxy?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			tags?: ScrapflyJsonValue | null;
			timeout?: ScrapflyJsonValue | null;
			trace_enabled?: ScrapflyJsonValue | null;
			unblocker?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			uuid?: ScrapflyJsonValue | null;
			vision_deficiency?: ScrapflyJsonValue | null;
			wait_for_selector?: ScrapflyJsonValue | null;
			webhook_name?: ScrapflyJsonValue | null;
		} | null;
		context?: {
			asp?: ScrapflyJsonValue | null;
			cache?: {
				entry?: ScrapflyJsonValue | null;
				state?: ScrapflyJsonValue | null;
			} | null;
			cookies?: ScrapflyJsonValue | null;
			cost?: {
				details?: ScrapflyJsonValue | null;
				total?: ScrapflyJsonValue | null;
			} | null;
			created_at?: ScrapflyJsonValue | null;
			debug?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
			headers?: ScrapflyJsonValue | null;
			is_xml_http_request?: ScrapflyJsonValue | null;
			job?: ScrapflyJsonValue | null;
			lang?: ScrapflyJsonValue | null;
			optimizations?: ScrapflyJsonValue | null;
			os?: {
				name?: ScrapflyJsonValue | null;
				version?: ScrapflyJsonValue | null;
			} | null;
			project?: ScrapflyJsonValue | null;
			proxy?: {
				country?: ScrapflyJsonValue | null;
				identity?: ScrapflyJsonValue | null;
				network?: ScrapflyJsonValue | null;
				pool?: ScrapflyJsonValue | null;
			} | null;
			redirects?: ScrapflyJsonValue | null;
			retry?: ScrapflyJsonValue | null;
			schedule?: ScrapflyJsonValue | null;
			session?: ScrapflyJsonValue | null;
			spider?: ScrapflyJsonValue | null;
			throttler?: ScrapflyJsonValue | null;
			uri?: {
				base_url?: ScrapflyJsonValue | null;
				fragment?: ScrapflyJsonValue | null;
				host?: ScrapflyJsonValue | null;
				params?: ScrapflyJsonValue | null;
				port?: ScrapflyJsonValue | null;
				query?: ScrapflyJsonValue | null;
				root_domain?: ScrapflyJsonValue | null;
				scheme?: ScrapflyJsonValue | null;
			} | null;
			url?: ScrapflyJsonValue | null;
			webhook?: ScrapflyJsonValue | null;
		} | null;
		insights?: ScrapflyJsonValue | null;
		result?: {
			browser_data?: {
				attachments?: ScrapflyJsonValue | null;
				javascript_evaluation_result?: ScrapflyJsonValue | null;
				js_scenario?: ScrapflyJsonValue | null;
				local_storage_data?: ScrapflyJsonValue | null;
				local_storage_deletions?: ScrapflyJsonValue | null;
				private_token_data?: ScrapflyJsonValue | null;
				session_storage_data?: ScrapflyJsonValue | null;
				session_storage_deletions?: ScrapflyJsonValue | null;
				websockets?: ScrapflyJsonValue | null;
				xhr_call?: ScrapflyJsonValue | null;
			} | null;
			captcha?: ScrapflyJsonValue | null;
			content?: ScrapflyJsonValue | null;
			content_encoding?: ScrapflyJsonValue | null;
			content_format?: ScrapflyJsonValue | null;
			content_type?: ScrapflyJsonValue | null;
			cookies?: ScrapflyJsonValue | null;
			data?: ScrapflyJsonValue | null;
			dns?: {
				resolved?: ScrapflyJsonValue | null;
			} | null;
			duration?: ScrapflyJsonValue | null;
			error?: ScrapflyJsonValue | null;
			extracted_data?: ScrapflyJsonValue | null;
			format?: ScrapflyJsonValue | null;
			iframes?: ScrapflyJsonValue | null;
			log_url?: ScrapflyJsonValue | null;
			reason?: ScrapflyJsonValue | null;
			request_headers?: {
				accept?: ScrapflyJsonValue | null;
				'accept-encoding'?: ScrapflyJsonValue | null;
				'accept-language'?: ScrapflyJsonValue | null;
				priority?: ScrapflyJsonValue | null;
				'sec-ch-ua'?: ScrapflyJsonValue | null;
				'sec-ch-ua-mobile'?: ScrapflyJsonValue | null;
				'sec-ch-ua-platform'?: ScrapflyJsonValue | null;
				'sec-fetch-dest'?: ScrapflyJsonValue | null;
				'sec-fetch-mode'?: ScrapflyJsonValue | null;
				'sec-fetch-site'?: ScrapflyJsonValue | null;
				'sec-fetch-user'?: ScrapflyJsonValue | null;
				'upgrade-insecure-requests'?: ScrapflyJsonValue | null;
				'user-agent'?: ScrapflyJsonValue | null;
			} | null;
			response_headers?: {
				'alt-svc'?: ScrapflyJsonValue | null;
				'content-length'?: ScrapflyJsonValue | null;
				'content-type'?: ScrapflyJsonValue | null;
				date?: ScrapflyJsonValue | null;
				'permissions-policy'?: ScrapflyJsonValue | null;
				'referrer-policy'?: ScrapflyJsonValue | null;
				server?: ScrapflyJsonValue | null;
				'strict-transport-security'?: ScrapflyJsonValue | null;
				'x-content-type-options'?: ScrapflyJsonValue | null;
				'x-xss-protection'?: ScrapflyJsonValue | null;
			} | null;
			screenshots?: ScrapflyJsonValue | null;
			size?: ScrapflyJsonValue | null;
			ssl?: ScrapflyJsonValue | null;
			status?: ScrapflyJsonValue | null;
			status_code?: ScrapflyJsonValue | null;
			success?: ScrapflyJsonValue | null;
			url?: ScrapflyJsonValue | null;
		} | null;
		uuid?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
	'scrapeSchedules.cancel': Record<string, ScrapflyJsonValue>;
	'scrapeSchedules.create': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'scrapeSchedules.execute': Record<string, ScrapflyJsonValue>;
	'scrapeSchedules.get': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'scrapeSchedules.list': Array<{
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	}>;
	'scrapeSchedules.pause': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'scrapeSchedules.resume': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'scrapeSchedules.update': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'screenshotSchedules.cancel': Record<string, ScrapflyJsonValue>;
	'screenshotSchedules.create': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'screenshotSchedules.execute': Record<string, ScrapflyJsonValue>;
	'screenshotSchedules.get': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'screenshotSchedules.list': Array<{
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	}>;
	'screenshotSchedules.pause': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'screenshotSchedules.resume': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'screenshotSchedules.update': {
		id?: ScrapflyJsonValue | null;
		kind?: ScrapflyJsonValue | null;
		status?: ScrapflyJsonValue | null;
		next_scheduled_date?: ScrapflyJsonValue | null;
		scheduled_date?: ScrapflyJsonValue | null;
		recurrence?: {
			cron?: ScrapflyJsonValue | null;
		} | null;
		metadata?: {
			scrape_config?: {
				url?: ScrapflyJsonValue | null;
				render_js?: ScrapflyJsonValue | null;
				country?: ScrapflyJsonValue | null;
				asp?: ScrapflyJsonValue | null;
			} | null;
			webhook_name?: ScrapflyJsonValue | null;
			user_uuid?: ScrapflyJsonValue | null;
			project_uuid?: ScrapflyJsonValue | null;
			env?: ScrapflyJsonValue | null;
		} | null;
		notes?: ScrapflyJsonValue | null;
		created_by?: ScrapflyJsonValue | null;
		created_at?: ScrapflyJsonValue | null;
		updated_at?: ScrapflyJsonValue | null;
		cancelled_at?: ScrapflyJsonValue | null;
		allow_concurrency?: ScrapflyJsonValue | null;
		retry_on_failure?: ScrapflyJsonValue | null;
		max_retries?: ScrapflyJsonValue | null;
		consecutive_failures?: ScrapflyJsonValue | null;
	};
	'screenshots.capture': {
		contentType?: string | null;
		/** The screenshot image. */
		file?: FileOutput | null;
		/** The JSON answer when the screenshot was queued with webhook_name. */
		json?: ScrapflyJsonValue | null;
		/** API credits the call spent (the X-Scrapfly-Api-Cost header). */
		apiCost?: number | null;
		/** API credits left on the account (the X-Scrapfly-Remaining-Api-Credit header). */
		remainingApiCredit?: number | null;
	};
};
