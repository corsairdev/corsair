import type { FileOutput } from 'corsair/http';
// Generated from Crawlbase's API reference (https://crawlbase.com/docs,
// fetched 2026-12-08); crawlbase-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CrawlbaseJsonValue =
	| null
	| boolean
	| number
	| string
	| CrawlbaseJsonValue[]
	| { [key: string]: CrawlbaseJsonValue | undefined };

export const CRAWLBASE_OPERATION_IDS = [
	'account.getUsage',
	'crawlers.create',
	'crawlers.delete',
	'crawlers.get',
	'crawlers.getStats',
	'crawlers.pause',
	'crawlers.purge',
	'crawlers.push',
	'crawlers.unpause',
	'crawlers.update',
	'pages.get',
	'pages.post',
	'pages.put',
	'pages.queue',
	'storage.count',
	'storage.delete',
	'storage.deleteMany',
	'storage.get',
	'storage.getMany',
	'storage.list',
	'userAgents.getRandom',
] as const;

export type CrawlbaseOperationId = (typeof CRAWLBASE_OPERATION_IDS)[number];

export type CrawlbaseOperationInputs = {
	'account.getUsage': {
		/** Which product's usage to return. */
		product:
			| 'crawling-api'
			| 'crawler'
			| 'smartproxy'
			| 'scraper-api'
			| 'leads-api'
			| 'screenshot-api';
		/** Also return last month's statistics. */
		previous_month?: boolean;
	};
	'crawlers.create': {
		/** A unique name, for example product-monitor. */
		name: string;
		/** Your webhook URL. Omit it to deliver results to Cloud Storage. It must be publicly reachable and answer POST with 200, 201 or 204 within 200 ms; Crawlbase's monitoring bot pauses the crawler while it does not. */
		callback_url?: string;
	};
	'crawlers.delete': {
		/** The crawler name you chose at creation. */
		name: string;
	};
	'crawlers.get': {
		/** The crawler name you chose at creation. */
		name: string;
	};
	'crawlers.getStats': {
		/** Start of the history range, YYYY-MM-DD (inclusive). */
		history_from?: string;
		/** End of the history range, YYYY-MM-DD (inclusive). */
		history_to?: string;
	};
	'crawlers.pause': {
		/** The crawler name you chose at creation. */
		name: string;
	};
	'crawlers.purge': {
		/** The crawler name you chose at creation. */
		name: string;
	};
	'crawlers.push': {
		/** The target URL, with its scheme (http:// or https://). It is sent URL-encoded. */
		url: string;
		/** The crawler to push to (its name). */
		crawler: string;
		/** A header to add to the webhook delivery, as `name|value` (for example `X-Webhook-Token|s3kret`), so your webhook can check where it came from. */
		callback_headers?: string;
		/** Shape of the delivered result: html (the page, metadata in headers) or json (`{ cb_status, original_status, rid, url, body }`). */
		format?: 'html' | 'json';
		/** Apply a built-in scraper (for example amazon-product-details; list at crawlbase.com/docs/scrapers) and return structured JSON instead of HTML. */
		scraper?: string;
		/** Detect the page type and apply the matching scraper when there is one. */
		autoparse?: boolean;
		/** Comma-separated target statuses to treat as successful (for example 403,429,503): Crawlbase does not retry them, keeps the status in originalStatus, and charges the request. 404 and 410 already count as successful. */
		custom_success_codes?: string;
		/** Two-letter ISO country code (US, GB, DE, JP, ...) to route the crawl through that country's exit nodes. Defaults to automatic geo selection, and Crawlbase may override it to pick the proxy with the best success rate for the URL. */
		country?: string;
		/** Emulate the User-Agent and viewport of this device class. Defaults to desktop. */
		device?: 'desktop' | 'tablet' | 'mobile';
		/** Override the User-Agent header. Defaults are tuned per target. */
		user_agent?: string;
		/** Headers to forward to the target, pipe-separated: `accept-language:en-GB|accept-encoding:gzip`. Crawlbase strips a small set by default. */
		request_headers?: string;
		/** Cookies to forward to the target, in Cookie-header form: `key1=value1; key2=value2`. */
		cookies?: string;
	};
	'crawlers.unpause': {
		/** The crawler name you chose at creation. */
		name: string;
	};
	'crawlers.update': {
		/** The crawler name you chose at creation. */
		name: string;
		/** The new webhook URL. */
		callback_url: string;
	};
	'pages.get': {
		/** The target URL, with its scheme (http:// or https://). It is sent URL-encoded. */
		url: string;
		/** Response envelope. html (the default) returns the raw page with its metadata in response headers; json wraps the page and all metadata in one JSON object; md converts the page to GitHub Flavored Markdown. */
		format?: 'html' | 'json' | 'md';
		/** Only with format=md: run a readability pass first, dropping navigation, sidebar, footer and ad slots and keeping the main content. */
		md_readability?: boolean;
		/** Apply a built-in scraper (for example amazon-product-details; list at crawlbase.com/docs/scrapers) and return structured JSON instead of HTML. */
		scraper?: string;
		/** Detect the page type and apply the matching scraper when there is one. */
		autoparse?: boolean;
		/** Return the target's response headers (originalHeaders, or original_headers in the JSON body with format=json). */
		get_headers?: boolean;
		/** Return the target's Set-Cookie values (originalSetCookie, or original_set_cookie in the JSON body with format=json). */
		get_cookies?: boolean;
		/** Comma-separated target statuses to treat as successful (for example 403,429,503): Crawlbase does not retry them, keeps the status in originalStatus, and charges the request. 404 and 410 already count as successful. */
		custom_success_codes?: string;
		/** Two-letter ISO country code (US, GB, DE, JP, ...) to route the crawl through that country's exit nodes. Defaults to automatic geo selection, and Crawlbase may override it to pick the proxy with the best success rate for the URL. */
		country?: string;
		/** Emulate the User-Agent and viewport of this device class. Defaults to desktop. */
		device?: 'desktop' | 'tablet' | 'mobile';
		/** Override the User-Agent header. Defaults are tuned per target. */
		user_agent?: string;
		/** Route the request over Tor to crawl .onion sites; leave off for clearnet targets. */
		tor_network?: boolean;
		/** Headers to forward to the target, pipe-separated: `accept-language:en-GB|accept-encoding:gzip`. Crawlbase strips a small set by default. */
		request_headers?: string;
		/** Cookies to forward to the target, in Cookie-header form: `key1=value1; key2=value2`. */
		cookies?: string;
		/** Sticky cookie session: calls sharing this value replay the cookies earlier calls received. Any string up to 32 characters; a session expires 300 seconds after its last call. */
		cookies_session?: string;
		/** Render in a headless browser with the account's JavaScript token while calling with the Normal one; billed as a JavaScript request. The rendering options (page_wait, ajax_wait, css_click_selector, scroll, screenshot, pdf) need it unless the connected token is the JavaScript one. */
		javascript?: boolean;
		/** Milliseconds to wait after page load before capturing (JavaScript rendering). */
		page_wait?: number;
		/** Wait until the network is idle (no requests for about 500 ms) before capturing (JavaScript rendering). */
		ajax_wait?: boolean;
		/** CSS selector to click before capturing (JavaScript rendering). Separate several with `|` to click them in order. A selector that is not found fails the request with cb_status 595; append `,body` as a fallback. */
		css_click_selector?: string;
		/** Scroll to the bottom of the page before capturing (JavaScript rendering). Billed by processing time: the first 8 seconds count as 1 request, each further full 5 seconds as 1 more. */
		scroll?: boolean;
		/** Maximum seconds to spend scrolling with scroll=true. Defaults to 10; at most 60. */
		scroll_interval?: number;
		/** Capture a JPEG of the rendered page. Its URL comes back as screenshotUrl (or in the JSON body with format=json) and expires after one hour. Cannot be combined with pdf. */
		screenshot?: boolean;
		/** With screenshot=true: capture only the viewport instead of the full page. */
		mode?: 'viewport';
		/** With screenshot=true and mode=viewport: capture width in pixels. Defaults to the screen width. */
		width?: number;
		/** With screenshot=true and mode=viewport: capture height in pixels. Defaults to the screen height. */
		height?: number;
		/** Render the page to a PDF and return it as the file output. Billed as a JavaScript request; cannot be combined with screenshot, and takes precedence over format. */
		pdf?: boolean;
		/** Also keep the page in Crawlbase Cloud Storage (30 days by default) and return its rid for storage.get. Counts as one request, with no extra charge. */
		store?: boolean;
	};
	'pages.post': {
		/** The target URL, with its scheme (http:// or https://). It is sent URL-encoded. */
		url: string;
		/** The request body to forward to the target unchanged, for example `parameter1=value&parameter2=another+value` or a JSON string. */
		data: string;
		/** Content type of the forwarded body, for example `application/json;charset=UTF-8`. Defaults to application/x-www-form-urlencoded. */
		post_content_type?: string;
		/** Response envelope. html (the default) returns the raw page with its metadata in response headers; json wraps the page and all metadata in one JSON object; md converts the page to GitHub Flavored Markdown. */
		format?: 'html' | 'json' | 'md';
		/** Return the target's response headers (originalHeaders, or original_headers in the JSON body with format=json). */
		get_headers?: boolean;
		/** Return the target's Set-Cookie values (originalSetCookie, or original_set_cookie in the JSON body with format=json). */
		get_cookies?: boolean;
		/** Comma-separated target statuses to treat as successful (for example 403,429,503): Crawlbase does not retry them, keeps the status in originalStatus, and charges the request. 404 and 410 already count as successful. */
		custom_success_codes?: string;
		/** Two-letter ISO country code (US, GB, DE, JP, ...) to route the crawl through that country's exit nodes. Defaults to automatic geo selection, and Crawlbase may override it to pick the proxy with the best success rate for the URL. */
		country?: string;
		/** Emulate the User-Agent and viewport of this device class. Defaults to desktop. */
		device?: 'desktop' | 'tablet' | 'mobile';
		/** Override the User-Agent header. Defaults are tuned per target. */
		user_agent?: string;
		/** Route the request over Tor to crawl .onion sites; leave off for clearnet targets. */
		tor_network?: boolean;
		/** Headers to forward to the target, pipe-separated: `accept-language:en-GB|accept-encoding:gzip`. Crawlbase strips a small set by default. */
		request_headers?: string;
		/** Cookies to forward to the target, in Cookie-header form: `key1=value1; key2=value2`. */
		cookies?: string;
		/** Sticky cookie session: calls sharing this value replay the cookies earlier calls received. Any string up to 32 characters; a session expires 300 seconds after its last call. */
		cookies_session?: string;
		/** Also keep the page in Crawlbase Cloud Storage (30 days by default) and return its rid for storage.get. Counts as one request, with no extra charge. */
		store?: boolean;
	};
	'pages.put': {
		/** The target URL, with its scheme (http:// or https://). It is sent URL-encoded. */
		url: string;
		/** The request body to forward to the target unchanged, for example `parameter1=value&parameter2=another+value` or a JSON string. */
		data: string;
		/** Content type of the forwarded body, for example `application/json;charset=UTF-8`. Defaults to application/x-www-form-urlencoded. */
		post_content_type?: string;
		/** Response envelope. html (the default) returns the raw page with its metadata in response headers; json wraps the page and all metadata in one JSON object; md converts the page to GitHub Flavored Markdown. */
		format?: 'html' | 'json' | 'md';
		/** Return the target's response headers (originalHeaders, or original_headers in the JSON body with format=json). */
		get_headers?: boolean;
		/** Return the target's Set-Cookie values (originalSetCookie, or original_set_cookie in the JSON body with format=json). */
		get_cookies?: boolean;
		/** Comma-separated target statuses to treat as successful (for example 403,429,503): Crawlbase does not retry them, keeps the status in originalStatus, and charges the request. 404 and 410 already count as successful. */
		custom_success_codes?: string;
		/** Two-letter ISO country code (US, GB, DE, JP, ...) to route the crawl through that country's exit nodes. Defaults to automatic geo selection, and Crawlbase may override it to pick the proxy with the best success rate for the URL. */
		country?: string;
		/** Emulate the User-Agent and viewport of this device class. Defaults to desktop. */
		device?: 'desktop' | 'tablet' | 'mobile';
		/** Override the User-Agent header. Defaults are tuned per target. */
		user_agent?: string;
		/** Route the request over Tor to crawl .onion sites; leave off for clearnet targets. */
		tor_network?: boolean;
		/** Headers to forward to the target, pipe-separated: `accept-language:en-GB|accept-encoding:gzip`. Crawlbase strips a small set by default. */
		request_headers?: string;
		/** Cookies to forward to the target, in Cookie-header form: `key1=value1; key2=value2`. */
		cookies?: string;
		/** Sticky cookie session: calls sharing this value replay the cookies earlier calls received. Any string up to 32 characters; a session expires 300 seconds after its last call. */
		cookies_session?: string;
		/** Also keep the page in Crawlbase Cloud Storage (30 days by default) and return its rid for storage.get. Counts as one request, with no extra charge. */
		store?: boolean;
	};
	'pages.queue': {
		/** The target URL, with its scheme (http:// or https://). It is sent URL-encoded. */
		url: string;
		/** Response envelope. html (the default) returns the raw page with its metadata in response headers; json wraps the page and all metadata in one JSON object; md converts the page to GitHub Flavored Markdown. */
		format?: 'html' | 'json' | 'md';
		/** Only with format=md: run a readability pass first, dropping navigation, sidebar, footer and ad slots and keeping the main content. */
		md_readability?: boolean;
		/** Apply a built-in scraper (for example amazon-product-details; list at crawlbase.com/docs/scrapers) and return structured JSON instead of HTML. */
		scraper?: string;
		/** Detect the page type and apply the matching scraper when there is one. */
		autoparse?: boolean;
		/** Return the target's response headers (originalHeaders, or original_headers in the JSON body with format=json). */
		get_headers?: boolean;
		/** Return the target's Set-Cookie values (originalSetCookie, or original_set_cookie in the JSON body with format=json). */
		get_cookies?: boolean;
		/** Comma-separated target statuses to treat as successful (for example 403,429,503): Crawlbase does not retry them, keeps the status in originalStatus, and charges the request. 404 and 410 already count as successful. */
		custom_success_codes?: string;
		/** Two-letter ISO country code (US, GB, DE, JP, ...) to route the crawl through that country's exit nodes. Defaults to automatic geo selection, and Crawlbase may override it to pick the proxy with the best success rate for the URL. */
		country?: string;
		/** Emulate the User-Agent and viewport of this device class. Defaults to desktop. */
		device?: 'desktop' | 'tablet' | 'mobile';
		/** Override the User-Agent header. Defaults are tuned per target. */
		user_agent?: string;
		/** Route the request over Tor to crawl .onion sites; leave off for clearnet targets. */
		tor_network?: boolean;
		/** Headers to forward to the target, pipe-separated: `accept-language:en-GB|accept-encoding:gzip`. Crawlbase strips a small set by default. */
		request_headers?: string;
		/** Cookies to forward to the target, in Cookie-header form: `key1=value1; key2=value2`. */
		cookies?: string;
		/** Sticky cookie session: calls sharing this value replay the cookies earlier calls received. Any string up to 32 characters; a session expires 300 seconds after its last call. */
		cookies_session?: string;
		/** Render in a headless browser with the account's JavaScript token while calling with the Normal one; billed as a JavaScript request. The rendering options (page_wait, ajax_wait, css_click_selector, scroll, screenshot, pdf) need it unless the connected token is the JavaScript one. */
		javascript?: boolean;
		/** Milliseconds to wait after page load before capturing (JavaScript rendering). */
		page_wait?: number;
		/** Wait until the network is idle (no requests for about 500 ms) before capturing (JavaScript rendering). */
		ajax_wait?: boolean;
		/** CSS selector to click before capturing (JavaScript rendering). Separate several with `|` to click them in order. A selector that is not found fails the request with cb_status 595; append `,body` as a fallback. */
		css_click_selector?: string;
		/** Scroll to the bottom of the page before capturing (JavaScript rendering). Billed by processing time: the first 8 seconds count as 1 request, each further full 5 seconds as 1 more. */
		scroll?: boolean;
		/** Maximum seconds to spend scrolling with scroll=true. Defaults to 10; at most 60. */
		scroll_interval?: number;
	};
	'storage.count': Record<string, never>;
	'storage.delete': {
		/** The request id of the stored page. */
		rid: string;
	};
	'storage.deleteMany': {
		/** Request ids to act on, at most 100 (Crawlbase silently drops any past 100). */
		rids: Array<string>;
	};
	'storage.get': {
		/** The request id returned when the page was stored. */
		rid?: string;
		/** The original URL: returns the most recent stored version. Checked live 2026-12-08: a site root URL returned a newer page stored under it, so prefer rid. */
		url?: string;
		/** html (the default) returns the page with its metadata in headers; json wraps body and metadata. */
		format?: 'html' | 'json';
	};
	'storage.getMany': {
		/** Request ids to act on, at most 100 (Crawlbase silently drops any past 100). */
		rids: Array<string>;
	};
	'storage.list': {
		/** Maximum rids per call, at most 10000. There is no default; set it. */
		limit?: number;
		/** On the first call: return a scroll_id for the next page. */
		scroll?: boolean;
		/** The scroll_id from the previous call, to fetch the next page. */
		scroll_id?: string;
		/** Order by stored time; desc (newest first) is the default. */
		scroll_order?: 'asc' | 'desc';
	};
	'userAgents.getRandom': {
		/** Device class to pick from. Defaults to desktop. */
		device?: 'desktop' | 'tablet' | 'mobile';
		/** How many to return, at most 10. Defaults to 1. */
		size?: number;
	};
};

export type CrawlbaseOperationOutputs = {
	'account.getUsage': {
		currentMonth?: {
			/** Successful requests this month (sent as a string). */
			totalSuccess?: (string | number) | null;
			/** Failed requests this month (sent as a string). */
			totalFailed?: (string | number) | null;
			/** Amount due in USD for successful requests this month. */
			totalDue?: number | null;
			/** Credits still available this month; only for subscription-based products. */
			remainingCredits?: number | null;
			domainStats?: Array<{
				domain?: string | null;
				totalRequests?: number | null;
				success?: number | null;
				failure?: number | null;
				successRate?: number | null;
			}> | null;
		} | null;
		previousMonth?: {
			/** Successful requests this month (sent as a string). */
			totalSuccess?: (string | number) | null;
			/** Failed requests this month (sent as a string). */
			totalFailed?: (string | number) | null;
			/** Amount due in USD for successful requests this month. */
			totalDue?: number | null;
			/** Credits still available this month; only for subscription-based products. */
			remainingCredits?: number | null;
			domainStats?: Array<{
				domain?: string | null;
				totalRequests?: number | null;
				success?: number | null;
				failure?: number | null;
				successRate?: number | null;
			}> | null;
		} | null;
	};
	'crawlers.create': {
		name?: string | null;
		/** tcp for a Normal-token crawler, js for a JavaScript-token one. */
		token_type?: string | null;
		/** Where results go: your webhook URL, or Crawlbase's Cloud Storage webhook, whose account token is replaced with ***. */
		callback_url?: string | null;
		/** active or paused. */
		status?: string | null;
		stats?: {
			pages_in_crawler?: number | null;
			callback_avg_response_time?: number | null;
		} | null;
	};
	'crawlers.delete': {
		success?: string | null;
	};
	'crawlers.get': {
		name?: string | null;
		/** tcp for a Normal-token crawler, js for a JavaScript-token one. */
		token_type?: string | null;
		/** Where results go: your webhook URL, or Crawlbase's Cloud Storage webhook, whose account token is replaced with ***. */
		callback_url?: string | null;
		/** active or paused. */
		status?: string | null;
		stats?: {
			pages_in_crawler?: number | null;
			callback_avg_response_time?: number | null;
		} | null;
	};
	'crawlers.getStats': {
		timestamp?: string | null;
		crawls?: number | null;
		fails?: number | null;
		concurrency?: number | null;
		waiting?: number | null;
		retries?: number | null;
		crawlers?: Array<{
			name?: string | null;
			waiting?: number | null;
			concurrency?: number | null;
			latency?: number | null;
			paused?: boolean | null;
		}> | null;
		/** Successful crawls per month, keyed by month name ("December 2026"). */
		success?: Record<
			string,
			{
				total?: number | null;
			}
		> | null;
		/** Crawls and failures per day, keyed by date (YYYY-MM-DD). */
		history?: Record<
			string,
			{
				crawls?: number | null;
				fails?: number | null;
			}
		> | null;
	};
	'crawlers.pause': {
		success?: string | null;
	};
	'crawlers.purge': {
		success?: string | null;
	};
	'crawlers.push': {
		/** The request id of the queued crawl. */
		rid?: string | null;
	};
	'crawlers.unpause': {
		success?: string | null;
	};
	'crawlers.update': {
		name?: string | null;
		/** tcp for a Normal-token crawler, js for a JavaScript-token one. */
		token_type?: string | null;
		/** Where results go: your webhook URL, or Crawlbase's Cloud Storage webhook, whose account token is replaced with ***. */
		callback_url?: string | null;
		/** active or paused. */
		status?: string | null;
		stats?: {
			pages_in_crawler?: number | null;
			callback_avg_response_time?: number | null;
		} | null;
	};
	'pages.get': {
		contentType?: string | null;
		/** The JSON body: the format=json envelope, scraper output or a JSON target. The envelope keeps every field Crawlbase sends except storage_url, which carries the account token; its rid is returned as rid. */
		json?: CrawlbaseJsonValue | null;
		/** The body as text: HTML or Markdown. */
		text?: string | null;
		/** A binary body (pdf=true) as a file. */
		file?: FileOutput | null;
		/** Crawlbase's verdict on the crawl (cb_status header; pc_status on stored pages): 200 a usable page, 207 an empty page (charged; retry with javascript=true). */
		cbStatus?: number | null;
		/** The HTTP status the target site returned (original_status header). */
		originalStatus?: number | null;
		/** The URL Crawlbase crawled (url header). */
		url?: string | null;
		/** The request id: set when the page was stored (store=true) or read from Cloud Storage. Pass it to storage.get. */
		rid?: string | null;
		/** The domain complexity tier that set the price (X-Domain-Complexity header). */
		domainComplexity?: string | null;
		/** With screenshot=true: a temporary JPEG URL that expires one hour after the crawl. */
		screenshotUrl?: string | null;
		/** With get_headers=true: the target's response headers (original_header_* response headers, prefix removed). */
		originalHeaders?: Record<string, string> | null;
		/** With get_cookies=true: the target's Set-Cookie values. */
		originalSetCookie?: string | null;
		/** For a page read from Cloud Storage: when it was stored (stored_at). */
		storedAt?: string | null;
		/** Concurrency left for the token (remaining header), when Crawlbase sends it. */
		remaining?: number | null;
	};
	'pages.post': {
		contentType?: string | null;
		/** The JSON body: the format=json envelope, scraper output or a JSON target. The envelope keeps every field Crawlbase sends except storage_url, which carries the account token; its rid is returned as rid. */
		json?: CrawlbaseJsonValue | null;
		/** The body as text: HTML or Markdown. */
		text?: string | null;
		/** A binary body (pdf=true) as a file. */
		file?: FileOutput | null;
		/** Crawlbase's verdict on the crawl (cb_status header; pc_status on stored pages): 200 a usable page, 207 an empty page (charged; retry with javascript=true). */
		cbStatus?: number | null;
		/** The HTTP status the target site returned (original_status header). */
		originalStatus?: number | null;
		/** The URL Crawlbase crawled (url header). */
		url?: string | null;
		/** The request id: set when the page was stored (store=true) or read from Cloud Storage. Pass it to storage.get. */
		rid?: string | null;
		/** The domain complexity tier that set the price (X-Domain-Complexity header). */
		domainComplexity?: string | null;
		/** With screenshot=true: a temporary JPEG URL that expires one hour after the crawl. */
		screenshotUrl?: string | null;
		/** With get_headers=true: the target's response headers (original_header_* response headers, prefix removed). */
		originalHeaders?: Record<string, string> | null;
		/** With get_cookies=true: the target's Set-Cookie values. */
		originalSetCookie?: string | null;
		/** For a page read from Cloud Storage: when it was stored (stored_at). */
		storedAt?: string | null;
		/** Concurrency left for the token (remaining header), when Crawlbase sends it. */
		remaining?: number | null;
	};
	'pages.put': {
		contentType?: string | null;
		/** The JSON body: the format=json envelope, scraper output or a JSON target. The envelope keeps every field Crawlbase sends except storage_url, which carries the account token; its rid is returned as rid. */
		json?: CrawlbaseJsonValue | null;
		/** The body as text: HTML or Markdown. */
		text?: string | null;
		/** A binary body (pdf=true) as a file. */
		file?: FileOutput | null;
		/** Crawlbase's verdict on the crawl (cb_status header; pc_status on stored pages): 200 a usable page, 207 an empty page (charged; retry with javascript=true). */
		cbStatus?: number | null;
		/** The HTTP status the target site returned (original_status header). */
		originalStatus?: number | null;
		/** The URL Crawlbase crawled (url header). */
		url?: string | null;
		/** The request id: set when the page was stored (store=true) or read from Cloud Storage. Pass it to storage.get. */
		rid?: string | null;
		/** The domain complexity tier that set the price (X-Domain-Complexity header). */
		domainComplexity?: string | null;
		/** With screenshot=true: a temporary JPEG URL that expires one hour after the crawl. */
		screenshotUrl?: string | null;
		/** With get_headers=true: the target's response headers (original_header_* response headers, prefix removed). */
		originalHeaders?: Record<string, string> | null;
		/** With get_cookies=true: the target's Set-Cookie values. */
		originalSetCookie?: string | null;
		/** For a page read from Cloud Storage: when it was stored (stored_at). */
		storedAt?: string | null;
		/** Concurrency left for the token (remaining header), when Crawlbase sends it. */
		remaining?: number | null;
	};
	'pages.queue': {
		/** The request id of the queued crawl. */
		rid?: string | null;
	};
	'storage.count': {
		totalCount?: number | null;
	};
	'storage.delete': {
		success?: string | null;
	};
	'storage.deleteMany': Array<{
		rid?: string | null;
		result?: string | null;
		status?: boolean | null;
	}>;
	'storage.get': {
		contentType?: string | null;
		/** The JSON body: the format=json envelope, scraper output or a JSON target. The envelope keeps every field Crawlbase sends except storage_url, which carries the account token; its rid is returned as rid. */
		json?: CrawlbaseJsonValue | null;
		/** The body as text: HTML or Markdown. */
		text?: string | null;
		/** A binary body (pdf=true) as a file. */
		file?: FileOutput | null;
		/** Crawlbase's verdict on the crawl (cb_status header; pc_status on stored pages): 200 a usable page, 207 an empty page (charged; retry with javascript=true). */
		cbStatus?: number | null;
		/** The HTTP status the target site returned (original_status header). */
		originalStatus?: number | null;
		/** The URL Crawlbase crawled (url header). */
		url?: string | null;
		/** The request id: set when the page was stored (store=true) or read from Cloud Storage. Pass it to storage.get. */
		rid?: string | null;
		/** The domain complexity tier that set the price (X-Domain-Complexity header). */
		domainComplexity?: string | null;
		/** With screenshot=true: a temporary JPEG URL that expires one hour after the crawl. */
		screenshotUrl?: string | null;
		/** With get_headers=true: the target's response headers (original_header_* response headers, prefix removed). */
		originalHeaders?: Record<string, string> | null;
		/** With get_cookies=true: the target's Set-Cookie values. */
		originalSetCookie?: string | null;
		/** For a page read from Cloud Storage: when it was stored (stored_at). */
		storedAt?: string | null;
		/** Concurrency left for the token (remaining header), when Crawlbase sends it. */
		remaining?: number | null;
	};
	'storage.getMany': Array<{
		stored_at?: string | null;
		original_status?: number | null;
		cb_status?: number | null;
		pc_status?: number | null;
		rid?: string | null;
		url?: string | null;
		callback_headers?: string | null;
		/** The stored page. Crawlbase sends it base64-encoded and gzip-compressed; it is returned decoded. */
		body?: string | null;
	}>;
	'storage.list': {
		rids?: Array<string> | null;
		scroll_id?: string | null;
	};
	'userAgents.getRandom': {
		success?: boolean | null;
		/** One User-Agent string (seen live with the default size), or a list of them. */
		agents?: (string | Array<string>) | null;
	};
};
