// Generated from Spider's API reference (https://spider.cloud/openapi.yaml,
// fetched 2026-12-08); spider-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SpiderJsonValue =
	| null
	| boolean
	| number
	| string
	| SpiderJsonValue[]
	| { [key: string]: SpiderJsonValue | undefined };

export const SPIDER_OPERATION_IDS = [
	'ai.browse',
	'ai.collectLinks',
	'ai.crawl',
	'ai.scrape',
	'ai.search',
	'credits.get',
	'html.transform',
	'pages.fetch',
	'screenshots.capture',
	'unlimited.collectLinks',
	'unlimited.crawl',
	'unlimited.scrape',
	'web.collectLinks',
	'web.crawl',
	'web.scrape',
	'web.search',
] as const;

export type SpiderOperationId = (typeof SPIDER_OPERATION_IDS)[number];

export type SpiderCaptureScreenshotParamsInput = {
	format?: string;
	quality?: number;
	clip?: Record<string, SpiderJsonValue>;
	from_surface?: boolean;
	capture_beyond_viewport?: boolean;
};

export type SpiderChunkingAlgorithmInput = {
	type?: 'bywords' | 'bylines' | 'bycharacterlength' | 'bysentence';
	/** How many words, lines, characters or sentences go in each chunk. */
	value?: number;
};

export type SpiderContentInput =
	| SpiderReturnFormatInput
	| Array<SpiderReturnFormatInput>;

export type SpiderDeviceTypeInput = 'mobile' | 'tablet' | 'desktop';

export type SpiderRedirectPolicyInput = 'Loose' | 'Strict' | 'None';

export type SpiderRequestTypeInput =
	| 'smart'
	| 'http'
	| 'browser'
	| 'chrome'
	| 'headless'
	| 'SmartMode';

export type SpiderReturnFormatInput =
	| 'raw'
	| 'bytes'
	| 'text'
	| 'html2text'
	| 'markdown'
	| 'commonmark'
	| 'xml'
	| 'empty'
	| 'screenshot';

/** A duration. Every wait_for timeout takes this shape. */
export type SpiderWaitTimeoutInput = {
	secs: number;
	nanos: number;
};

/** What the page cost, in USD. Each key has a _formatted string twin with full precision. */
export type SpiderCosts = {
	total_cost?: number | null;
	ai_cost?: number | null;
	compute_cost?: number | null;
	/** The page body. Spider counts the bytes of the page as fetched, before converting them to your return_format, at 10,000 credits, or $1, per GB. An empty or blocked page pays the 0.01 credit page minimum instead. The proxy a request goes through can raise the per GB rate. Some sites have a minimum… */
	file_cost?: number | null;
	/** Bytes beyond the page body at the same rate: response headers, and the scripts and images a browser loads. */
	bytes_transferred_cost?: number | null;
	transform_cost?: number | null;
	total_cost_formatted?: string | null;
	ai_cost_formatted?: string | null;
	compute_cost_formatted?: string | null;
	file_cost_formatted?: string | null;
	bytes_transferred_cost_formatted?: string | null;
	transform_cost_formatted?: string | null;
};

/** One object per page. */
export type SpiderCrawlSuccessResponse = Array<SpiderPageResult>;

export type SpiderCreditsResponse = {
	data?: {
		id?: string | null;
		user_id?: string | null;
		/** Credits left (10,000 credits are $1). Spider sends a decimal string such as "2500.000000" (live 2026-12-08); the spec says number. */
		credits?: (number | string) | null;
		created_at?: string | null;
		updated_at?: string | null;
		team_id?: string | null;
		pending_refill_at?: string | null;
		/** A pending automatic refill, or null. */
		pending_refill?: SpiderJsonValue | null;
		/** The last failed payment, or null. */
		failed_payment?: SpiderJsonValue | null;
	} | null;
};

/** One object per page, each with its links. */
export type SpiderLinksSuccessResponse = Array<SpiderPageResult>;

/** One fetched page. */
export type SpiderPageResult = {
	/** The address that was fetched. */
	url?: string | null;
	/** The page in the return_format you asked for. With several formats (an array), an object keyed by format, for example {"markdown": "...", "text": "..."} (live 2026-12-08). Null on /links and on AI routes, which put the extracted data under metadata.extracted_data. */
	content?: (string | Record<string, string | null>) | null;
	/** The page's own HTTP status. A 200 from the API can carry a page with status 404. A 504 means the page did not finish loading within the time the request allows. Spider sets 597 itself when the page came back with no content to return. An attempt bills for the bandwidth and compute it used,… */
	status?: number | null;
	/** Why the page failed, or null. */
	error?: string | null;
	/** Time spent on the page in milliseconds. The key is misspelled in the API and this is the spelling to read. */
	duration_elasped_ms?: number | null;
	/** What the page cost, in USD (10,000 credits are $1). Each key has a `_formatted` string twin with full precision. Null when nothing was billed. */
	costs?: SpiderCosts | null;
	/** Links found on the page. Present on /links and with return_page_links. */
	links?: Array<string> | null;
	/** Title, description, keywords and og:image. Present with metadata: true. AI routes put extracted_data here. With several formats, one metadata object per format, keyed by format. */
	metadata?: Record<string, SpiderJsonValue> | null;
	/** Fields from css_extraction_map. */
	css_extracted?: Record<string, SpiderJsonValue> | null;
	/** Response headers. Present with return_headers. */
	headers?: Record<string, SpiderJsonValue> | null;
	/** Response cookies. Present with return_cookies. */
	cookies?: Record<string, SpiderJsonValue> | null;
	/** JSON found in script tags. Present with return_json_data. */
	json_data?: Record<string, SpiderJsonValue> | null;
};

/** One object for the page, still inside an array. */
export type SpiderScrapeSuccessResponse = Array<SpiderPageResult>;

/** One screenshot. Spider's base64 `content` is returned as `file`. */
export type SpiderScreenshotResult = {
	/** The address that was fetched. */
	url?: string | null;
	/** The page's own HTTP status. A 200 from the API can carry a page with status 404. A 504 means the page did not finish loading within the time the request allows. Spider sets 597 itself when the page came back with no content to return. An attempt bills for the bandwidth and compute it used,… */
	status?: number | null;
	/** Why the page failed, or null. */
	error?: string | null;
	/** Time spent on the page in milliseconds. The key is misspelled in the API and this is the spelling to read. */
	duration_elasped_ms?: number | null;
	/** What the page cost, in USD (10,000 credits are $1). Each key has a `_formatted` string twin with full precision. Null when nothing was billed. */
	costs?: SpiderCosts | null;
	/** Links found on the page. Present on /links and with return_page_links. */
	links?: Array<string> | null;
	/** Title, description, keywords and og:image. Present with metadata: true. AI routes put extracted_data here. With several formats, one metadata object per format, keyed by format. */
	metadata?: Record<string, SpiderJsonValue> | null;
	/** Fields from css_extraction_map. */
	css_extracted?: Record<string, SpiderJsonValue> | null;
	/** Response headers. Present with return_headers. */
	headers?: Record<string, SpiderJsonValue> | null;
	/** Response cookies. Present with return_cookies. */
	cookies?: Record<string, SpiderJsonValue> | null;
	/** JSON found in script tags. Present with return_json_data. */
	json_data?: Record<string, SpiderJsonValue> | null;
	/** The screenshot as a file: contentType (image/png unless cdp_params asked for another format), byteLength, and contentBase64 when it is at most 700,000 bytes. A larger image comes back as a fileId when the host registered a file sink (setFileSink from corsair/http; Corsair's hosted runtime has… */
	file?: {
		contentType?: string | null;
		byteLength?: number | null;
		filename?: string | null;
		contentBase64?: string | null;
		fileId?: string | null;
		contentOmitted?: string | null;
	} | null;
};

/** One object for the page, inside an array. */
export type SpiderScreenshotSuccessResponse = Array<SpiderScreenshotResult>;

/** Ranked results, returned when fetch_page_content is false. */
export type SpiderSearchResultsResponse = {
	content?: Array<{
		title?: string | null;
		description?: string | null;
		url?: string | null;
	}> | null;
};

/** One string for each converted document. An empty input document is skipped. This is the one content route that returns an object instead of an array. */
export type SpiderTransformResponse = {
	content?: Array<string> | null;
};

export type SpiderOperationInputs = {
	'ai.browse': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
		/** What to extract or do, in plain language. */
		prompt: string;
		/** The shape of the extracted data, as {"name", "schema"} plus optional description and strict. schema is a JSON Schema, sent as an object or a JSON encoded string. A bare JSON Schema with no name and schema keys is currently refused with a 400. */
		extraction_schema?: {
			/** A label for the shape, such as product. */
			name: string;
			/** What the extraction is for. */
			description?: string;
			/** JSON Schema for the output, as an object or a JSON encoded string. */
			schema: SpiderJsonValue;
			/** Ask the model to follow the schema strictly. Not every model supports it. Default false. */
			strict?: boolean;
		};
		/** How to clean the page before the model reads it. */
		cleaning_intent?: 'extraction' | 'action' | 'general';
	};
	'ai.collectLinks': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
		/** What to extract or do, in plain language. */
		prompt: string;
		/** The shape of the extracted data, as {"name", "schema"} plus optional description and strict. schema is a JSON Schema, sent as an object or a JSON encoded string. A bare JSON Schema with no name and schema keys is currently refused with a 400. */
		extraction_schema?: {
			/** A label for the shape, such as product. */
			name: string;
			/** What the extraction is for. */
			description?: string;
			/** JSON Schema for the output, as an object or a JSON encoded string. */
			schema: SpiderJsonValue;
			/** Ask the model to follow the schema strictly. Not every model supports it. Default false. */
			strict?: boolean;
		};
		/** How to clean the page before the model reads it. */
		cleaning_intent?: 'extraction' | 'action' | 'general';
	};
	'ai.crawl': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
		/** What to extract or do, in plain language. */
		prompt: string;
		/** The shape of the extracted data, as {"name", "schema"} plus optional description and strict. schema is a JSON Schema, sent as an object or a JSON encoded string. A bare JSON Schema with no name and schema keys is currently refused with a 400. */
		extraction_schema?: {
			/** A label for the shape, such as product. */
			name: string;
			/** What the extraction is for. */
			description?: string;
			/** JSON Schema for the output, as an object or a JSON encoded string. */
			schema: SpiderJsonValue;
			/** Ask the model to follow the schema strictly. Not every model supports it. Default false. */
			strict?: boolean;
		};
		/** How to clean the page before the model reads it. */
		cleaning_intent?: 'extraction' | 'action' | 'general';
	};
	'ai.scrape': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
		/** What to extract or do, in plain language. */
		prompt: string;
		/** The shape of the extracted data, as {"name", "schema"} plus optional description and strict. schema is a JSON Schema, sent as an object or a JSON encoded string. A bare JSON Schema with no name and schema keys is currently refused with a 400. */
		extraction_schema?: {
			/** A label for the shape, such as product. */
			name: string;
			/** What the extraction is for. */
			description?: string;
			/** JSON Schema for the output, as an object or a JSON encoded string. */
			schema: SpiderJsonValue;
			/** Ask the model to follow the schema strictly. Not every model supports it. Default false. */
			strict?: boolean;
		};
		/** How to clean the page before the model reads it. */
		cleaning_intent?: 'extraction' | 'action' | 'general';
	};
	'ai.search': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
		/** The query. Required on /search. On /ai/search the prompt becomes the query when this is left out. */
		search?: string;
		/** How many results to fetch or crawl. 0 for all. */
		search_limit?: number;
		/** Fetch the content of each result. Default false. */
		fetch_page_content?: boolean;
		/** Where the search originates, for example United Kingdom. */
		location?: string;
		/** Two letter country code, for example us. */
		country?: string;
		/** Two letter language code, for example en. */
		language?: string;
		/** Latitude for a search pinned to coordinates. Send it with longitude. It takes precedence over location. */
		latitude?: number;
		/** Longitude for a search pinned to coordinates. Send it with latitude. */
		longitude?: number;
		/** Bias radius in meters around the coordinates. Default -1, which means unset. */
		radius?: number;
		/** Maximum results to return. */
		num?: number;
		/** Result page number. */
		page?: number;
		/** Time range: qdr:h, qdr:d, qdr:w, qdr:m or qdr:y. */
		tbs?: string;
		/** Favor speed over result count. Default true. */
		quick_search?: boolean;
		/** Page through results to reach the requested count. Costs more. */
		auto_pagination?: boolean;
		/** What to extract or do, in plain language. */
		prompt: string;
		/** The shape of the extracted data, as {"name", "schema"} plus optional description and strict. schema is a JSON Schema, sent as an object or a JSON encoded string. A bare JSON Schema with no name and schema keys is currently refused with a 400. */
		extraction_schema?: {
			/** A label for the shape, such as product. */
			name: string;
			/** What the extraction is for. */
			description?: string;
			/** JSON Schema for the output, as an object or a JSON encoded string. */
			schema: SpiderJsonValue;
			/** Ask the model to follow the schema strictly. Not every model supports it. Default false. */
			strict?: boolean;
		};
		/** How to clean the page before the model reads it. */
		cleaning_intent?: 'extraction' | 'action' | 'general';
	};
	'credits.get': Record<string, never>;
	'html.transform': {
		/** The documents to convert. */
		data: Array<{
			/** The HTML to convert. Send content instead if you prefer that name. */
			html?: string;
			/** An alternative to html. */
			content?: string;
			/** Where the HTML came from. */
			url?: string;
			/** The language of the document. */
			lang?: string;
		}>;
		/** The output format. Use markdown for LLM input. */
		return_format?: 'markdown' | 'commonmark' | 'text' | 'xml' | 'raw';
		/** Reader-mode extraction of the main content before converting. */
		readability?: boolean;
		/** Remove scripts, styles, comments, hidden elements, iframes and ad or tracking elements. Default false. */
		clean?: boolean;
		/** Currently does the same as clean. Default false. */
		clean_full?: boolean;
	};
	'pages.fetch': {
		/** The host to read, for example news.ycombinator.com. */
		domain: string;
		/** The rest of the address, slashes kept (`products/1`). Leave it out for the site root. */
		path?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
	};
	'screenshots.capture': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
		/** Capture the whole page instead of the viewport. Default true. */
		full_page?: boolean;
		/** Block images while rendering. Default false. */
		block_images?: boolean;
		/** Leave the background transparent. Default false. */
		omit_background?: boolean;
		/** Capture settings: format, quality, clip. */
		cdp_params?: SpiderCaptureScreenshotParamsInput;
	};
	'unlimited.collectLinks': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
	};
	'unlimited.crawl': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
	};
	'unlimited.scrape': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
	};
	'web.collectLinks': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
	};
	'web.crawl': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
	};
	'web.scrape': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
	};
	'web.search': {
		/** The page or site to fetch. Separate several URLs with commas. A value Spider cannot parse as a URL gets HTTP 200 with an empty body (live 2026-12-08), which the plugin raises as an error. */
		url?: string;
		/** Maximum pages to crawl per site. Unset or 0 crawls every page found, capped by your remaining credit balance. */
		limit?: number;
		/** Cookie header value to send with each request, for pages that need a session. Sent to the target site; the value is kept out of errors. */
		cookies?: string;
		/** Use HTTP caching. Defaults to true. Standard routes skip browser when cached; AI routes always use browser. */
		cache?:
			| boolean
			| {
					/** Freshness window in ms (default: 172800000 = 2 days) */
					maxAge?: number;
					allowStale?: boolean;
					/** Skip browser if cached HTML exists (default: true for standard routes, false for AI routes) */
					skipBrowser?: boolean;
					/** RFC3339 timestamp cutoff */
					period?: string;
			  };
		/** Page budget per path, for example {"*": 100, "/docs/": 20}. "*" matches every path. */
		budget?: Record<string, SpiderJsonValue>;
		/** CSS selector for the subtree to extract, for example "#container". */
		root_selector?: string;
		/** CSS selector for content to drop from the output. */
		exclude_selector?: string;
		/** Output format, or an array of formats. Default raw, the unmodified HTML. Use markdown for LLM input. An unrecognized value falls back to raw. */
		return_format?: SpiderContentInput;
		/** How to fetch. http is fastest and runs no JavaScript. browser renders the page. smart, the default, tries http and moves to a browser only when the page needs it. chrome and headless are older names for browser. An unrecognized value falls back to http. On Unlimited a request counts as 1 in http… */
		request?: SpiderRequestTypeInput;
		/** Maximum crawl depth. Default 25. 0 removes the limit. */
		depth?: number;
		/** Character encoding for the content, for example UTF-8 or SHIFT_JIS. */
		encoding?: string;
		/** Locale for the request, for example en-US. */
		locale?: string;
		/** Timeout for each request in seconds, from 5 to 255. */
		request_timeout?: number;
		/** Milliseconds to wait between requests, up to 60000. Turns off concurrency. */
		delay?: number;
		/** Set true for a page that refuses plain requests or returns a challenge page. Costs more than a standard request. */
		stealth?: boolean;
		/** HTTP headers to send with every request, as a map of name to value. Sent to the target site; the values are kept out of errors. */
		headers?: Record<string, SpiderJsonValue>;
		/** Browser viewport: width, height, device_scale_factor, emulating_mobile, is_landscape, has_touch. */
		viewport?: Record<string, SpiderJsonValue>;
		/** Device class to present as. */
		device?: SpiderDeviceTypeInput;
		/** Strip boilerplate before converting. Default false. */
		readability?: boolean;
		/** Follow links to subdomains. Default false. */
		subdomains?: boolean;
		/** Follow links to other top level domains of the same name. Default false. */
		tld?: boolean;
		/** User agent to send. The default rotates real agents. */
		user_agent?: string;
		/** Paths to skip. Regex is supported. */
		blacklist?: Array<string>;
		/** Paths to allow. Everything else is skipped. Regex is supported. */
		whitelist?: Array<string>;
		/** Download every resource on the site, images and scripts included. */
		full_resources?: boolean;
		/** Add title, description, keywords and og:image to each page. Default false. */
		metadata?: boolean;
		/** Give browser requests a complete, consistent browser profile. Default true. */
		fingerprint?: boolean;
		/** Follow robots.txt. Default true. */
		respect_robots?: boolean;
		/** Split the output into chunks, for example {"type": "bysentence", "value": 2}. */
		chunking_alg?: SpiderChunkingAlgorithmInput;
		/** Skip the lookup of stored settings for the site. Faster for single page requests. */
		skip_config_checks?: boolean;
		/** Text to pull URLs from when no url is sent. Up to 10 MB. */
		text?: string;
		/** How many sites to take from a list sent in url or text. */
		website_limit?: number;
		/** Add pages from the sitemap to the crawl. Default false. */
		sitemap?: boolean;
		/** The sitemap URL to read when sitemap is true. */
		sitemap_path?: string;
		/** ISO country code for the proxy exit, for example gb. */
		country_code?: string;
		/** When a browser page counts as ready. Keys: selector, dom, idle_network, idle_network0, almost_idle_network0, delay, page_navigations. Each timeout is {"secs": n, "nanos": n}. Applies to browser and smart requests. */
		wait_for?: {
			/** Wait until this CSS selector is on the page. */
			selector?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the element this selector names stops changing. */
			dom?: {
				selector?: string;
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network has been idle for 500 ms. */
			idle_network?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until no network requests are open, up to the timeout. */
			idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait until the network is almost idle, up to the timeout. */
			almost_idle_network0?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait a fixed time. Meant for testing. */
			delay?: {
				timeout?: SpiderWaitTimeoutInput;
			};
			/** Wait for page navigations to finish. Default false. */
			page_navigations?: boolean;
		};
		/** JavaScript to run per path, as {"/path": "script"}. Needs a browser or smart request. */
		execution_scripts?: Record<string, SpiderJsonValue>;
		/** Turn off request interception on browser and smart requests. Default false. */
		disable_intercept?: boolean;
		/** Also block first-party stylesheets when block_stylesheets is on. Default false, so first-party CSS still loads and single page apps hydrate. */
		disable_first_party_stylesheets?: boolean;
		/** Apply blocklists to first-party scripts too. Default false. */
		disable_first_party_javascript?: boolean;
		/** Also block first-party visuals when visuals are blocked. Default false. */
		disable_first_party_visuals?: boolean;
		/** Other domains to treat as part of the same site. "*" allows all. */
		external_domains?: Array<string>;
		/** Fields to extract by CSS selector, keyed by URL path. "/" matches every page. Any other key matches only the page whose path is exactly that key; a prefix such as "/products" currently matches nothing. Each value is a list of {"name": "field", "selectors": ["css"]}. Results arrive under… */
		css_extraction_map?: Record<string, SpiderJsonValue>;
		/** Scroll the page as new content loads, for up to this many milliseconds. Needs a browser request. */
		scroll?: number;
		/** Browser actions to run per path, such as Click, Fill, Wait and Scroll. Needs a browser or smart request. */
		automation_scripts?: Record<string, SpiderJsonValue>;
		/** Add the response headers to each page. Default false. */
		return_headers?: boolean;
		/** Add the response cookies to each page. Default false. */
		return_cookies?: boolean;
		/** Add the links found on each page. Default false. */
		return_page_links?: boolean;
		/** Add JSON found in script tags used for server rendering. Default false. */
		return_json_data?: boolean;
		/** Add embeddings for the title and description. Needs metadata: true. */
		return_embeddings?: boolean;
		/** How redirects are followed. Default Loose. */
		redirect_policy?: SpiderRedirectPolicyInput;
		/** Keep the original Host header. Default false. */
		preserve_host?: boolean;
		/** Drop images from the output. */
		filter_output_images?: boolean;
		/** Drop SVG from the output. */
		filter_output_svg?: boolean;
		/** Drop nav, aside and footer from the output. When unset, markdown and text are filtered and raw HTML is the whole page. */
		filter_output_main_only?: boolean;
		/** Cap on parallel requests, for sites that slow down under load. */
		concurrency_limit?: number;
		/** Keep headers and cookies across the crawl. Default true. */
		session?: boolean;
		/** Block ads in the browser. Default true. */
		block_ads?: boolean;
		/** Block analytics scripts in the browser. Default true. */
		block_analytics?: boolean;
		/** Block stylesheets in the browser. Default true. */
		block_stylesheets?: boolean;
		/** The query. Required on /search. On /ai/search the prompt becomes the query when this is left out. */
		search: string;
		/** How many results to fetch or crawl. 0 for all. */
		search_limit?: number;
		/** Fetch the content of each result. Default false. */
		fetch_page_content?: boolean;
		/** Where the search originates, for example United Kingdom. */
		location?: string;
		/** Two letter country code, for example us. */
		country?: string;
		/** Two letter language code, for example en. */
		language?: string;
		/** Latitude for a search pinned to coordinates. Send it with longitude. It takes precedence over location. */
		latitude?: number;
		/** Longitude for a search pinned to coordinates. Send it with latitude. */
		longitude?: number;
		/** Bias radius in meters around the coordinates. Default -1, which means unset. */
		radius?: number;
		/** Maximum results to return. */
		num?: number;
		/** Result page number. */
		page?: number;
		/** Time range: qdr:h, qdr:d, qdr:w, qdr:m or qdr:y. */
		tbs?: string;
		/** Favor speed over result count. Default true. */
		quick_search?: boolean;
		/** Page through results to reach the requested count. Costs more. */
		auto_pagination?: boolean;
	};
};

export type SpiderOperationOutputs = {
	'ai.browse': SpiderCrawlSuccessResponse;
	'ai.collectLinks': SpiderCrawlSuccessResponse;
	'ai.crawl': SpiderCrawlSuccessResponse;
	'ai.scrape': SpiderCrawlSuccessResponse;
	'ai.search': SpiderSearchResultsResponse | SpiderCrawlSuccessResponse;
	'credits.get': SpiderCreditsResponse;
	'html.transform': SpiderTransformResponse;
	'pages.fetch': SpiderScrapeSuccessResponse;
	'screenshots.capture': SpiderScreenshotSuccessResponse;
	'unlimited.collectLinks': SpiderLinksSuccessResponse;
	'unlimited.crawl': SpiderCrawlSuccessResponse;
	'unlimited.scrape': SpiderScrapeSuccessResponse;
	'web.collectLinks': SpiderLinksSuccessResponse;
	'web.crawl': SpiderCrawlSuccessResponse;
	'web.scrape': SpiderScrapeSuccessResponse;
	'web.search': SpiderSearchResultsResponse | SpiderCrawlSuccessResponse;
};
