import type { FileOutput } from 'corsair/http';
// Generated from ScrapingBee's API reference (https://www.scrapingbee.com/documentation/,
// fetched 2026-12-08); scrapingbee-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ScrapingbeeJsonValue =
	| null
	| boolean
	| number
	| string
	| ScrapingbeeJsonValue[]
	| { [key: string]: ScrapingbeeJsonValue | undefined };

export const SCRAPINGBEE_OPERATION_IDS = [
	'amazon.getPricing',
	'amazon.getProduct',
	'amazon.search',
	'chatgpt.ask',
	'gemini.ask',
	'google.fastSearch',
	'google.search',
	'usage.get',
	'walmart.getProduct',
	'walmart.search',
	'web.post',
	'web.put',
	'web.scrape',
	'youtube.getMetadata',
	'youtube.getSubtitles',
	'youtube.search',
] as const;

export type ScrapingbeeOperationId = (typeof SCRAPINGBEE_OPERATION_IDS)[number];

export type ScrapingbeeOperationInputs = {
	'amazon.getPricing': {
		/** The ASIN of the product you want to get pricing information for */
		asin: string;
		/** Include full HTML of the page in results */
		add_html?: boolean;
		/** Two letter country code for geolocation of the request */
		country?: string;
		/** Currency code (ISO 4217) to display results */
		currency?: string;
		/** Device type used for the request */
		device?: 'desktop';
		/** Top-level domain to use (e.g., com, co.uk, de) */
		domain?: string;
		/** Language code for the request (ISO format) */
		language?: string;
		/** Perform a light request (set false to force full JS-render) */
		light_request?: boolean;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
		/** ZIP or postal code for geolocation */
		zip_code?: string;
	};
	'amazon.getProduct': {
		/** Search term (must be a valid 10-character ASIN code) */
		query: string;
		/** Include full HTML of the page in results */
		add_html?: boolean;
		/** Country code for geolocation of the request */
		country?: string;
		/** Currency code (ISO 4217) to display results */
		currency?: string;
		/** Device type used for the request */
		device?: 'desktop' | 'mobile' | 'tablet';
		/** Top-level domain to use (e.g., com, co.uk, de) */
		domain?:
			| 'com'
			| 'ae'
			| 'ca'
			| 'cn'
			| 'co.jp'
			| 'co.uk'
			| 'com.au'
			| 'com.be'
			| 'com.br'
			| 'com.mx'
			| 'com.tr'
			| 'de'
			| 'eg'
			| 'es'
			| 'fr'
			| 'in'
			| 'it'
			| 'nl'
			| 'pl'
			| 'sa'
			| 'se'
			| 'sg';
		/** Language code for the request (ISO format) */
		language?: string;
		/** Perform a light request (set false to force full JS-render) */
		light_request?: boolean;
		/** Take a screenshot of the product page */
		screenshot?: boolean;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
		/** ZIP or postal code for geolocation */
		zip_code?: string;
	};
	'amazon.search': {
		/** Search term */
		query: string;
		/** Include full HTML of the page in results */
		add_html?: boolean;
		/** Auto-select product variant (true/false) */
		autoselect_variant?: boolean;
		/** Filter search results by category ID */
		category_id?: string;
		/** Country code for geolocation of the request */
		country?: string;
		/** Currency code (ISO 4217) to display results */
		currency?: string;
		/** Device type used for the request */
		device?: 'desktop' | 'mobile' | 'tablet';
		/** Top-level domain to use (e.g., com, co.uk, de) */
		domain?:
			| 'com'
			| 'ae'
			| 'ca'
			| 'cn'
			| 'co.jp'
			| 'co.uk'
			| 'com.au'
			| 'com.be'
			| 'com.br'
			| 'com.mx'
			| 'com.tr'
			| 'de'
			| 'eg'
			| 'es'
			| 'fr'
			| 'in'
			| 'it'
			| 'nl'
			| 'pl'
			| 'sa'
			| 'se'
			| 'sg';
		/** Language code for the request (ISO format) */
		language?: string;
		/** Perform a light request (set false to force full JS-render) */
		light_request?: boolean;
		/** Filter search results by merchant ID */
		merchant_id?: string;
		/** Number of result pages to fetch */
		pages?: number;
		/** Take a screenshot of the search page */
		screenshot?: boolean;
		/** Sorting method for the results */
		sort_by?:
			| 'most_recent'
			| 'price_low_to_high'
			| 'price_high_to_low'
			| 'average_review'
			| 'bestsellers'
			| 'featured';
		/** First page of the results to fetch */
		start_page?: number;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
		/** ZIP or postal code for geolocation */
		zip_code?: string;
	};
	'chatgpt.ask': {
		/** The prompt you want to send to the GPT model */
		prompt: string;
		/** Adding the full HTML of the page in the results */
		add_html?: boolean;
		/** Country code from which you would like the request to come from */
		country_code?: string;
		/** Enable web search to enhance the GPT response */
		search?: boolean;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'gemini.ask': {
		/** The prompt you want to send to the Gemini model */
		prompt: string;
		/** Adding the full HTML of the page in the results */
		add_html?: boolean;
		/** Country code from which you would like the request to come from */
		country_code?: string;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'google.fastSearch': {
		/** The text you would put in the search bar */
		search: string;
		/** Country code used to localize results (ISO 3166-1 alpha-2) */
		country_code?: string;
		/** The page number you want to extract results from */
		page?: number;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'google.search': {
		/** The text you would put in the Google search bar. With `search_type=lens`, pass an image URL here ("`search_type=lens` requires an image URL in `search`"). */
		search: string;
		/** Adding the full html of the page in the results */
		add_html?: boolean;
		/** Country code from which you would like the request to come from */
		country_code?: string;
		/** Filter results by recency. */
		date_range?:
			| 'past_hour'
			| 'past_day'
			| 'past_week'
			| 'past_month'
			| 'past_year';
		/** Control the device the request will be sent from */
		device?: 'desktop' | 'mobile';
		/** Expand AI Overviews that Google shows collapsed or loads on click (classic and ads search types, 15 credits). */
		expand_aio?: boolean;
		/** Extra Google URL parameters */
		extra_params?: string;
		/** Latitude of the geographic location to search from, in decimal degrees. */
		latitude?: number;
		/** Light requests are faster and cheaper (10 credits instead of 15), but some content may be missing. */
		light_request?: boolean;
		/** Longitude of the geographic location to search from, in decimal degrees. */
		longitude?: number;
		/** Only return Google Shopping results priced at or below this value, in the marketplace's native currency. */
		max_price?: number;
		/** Only return Google Shopping results priced at or above this value, in the marketplace's native currency. */
		min_price?: number;
		/** Exclude results from auto-corrected queries that were spelt wrong. */
		nfpr?: boolean;
		/** The page number you want to extract results from */
		page?: number;
		/** The number of Google result pages to fetch and aggregate in a single response */
		pages?: number;
		/** Radius around the latitude/longitude point to search within, in meters. */
		radius?: number;
		/** The type of search you want to perform */
		search_type?:
			| 'classic'
			| 'news'
			| 'maps'
			| 'images'
			| 'lens'
			| 'shopping'
			| 'ai_mode'
			| 'ads';
		/** Order Google Shopping results. */
		sort_by?: 'relevance' | 'reviews' | 'price_asc' | 'price_desc';
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'usage.get': Record<string, never>;
	'walmart.getProduct': {
		/** Walmart product identifier */
		product_id: string;
		/** Adding the full HTML of the page in the results */
		add_html?: boolean;
		/** ZIP code for delivery localization */
		delivery_zip?: string;
		/** Device emulation */
		device?: 'desktop' | 'mobile' | 'tablet';
		/** Walmart domain for localization */
		domain?: string;
		/** If false, forces JavaScript-rendered results */
		light_request?: boolean;
		/** Take a screenshot of the product page */
		screenshot?: boolean;
		/** Specific Walmart store ID for localization */
		store_id?: string;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'walmart.search': {
		/** Walmart search query */
		query: string;
		/** Adding the full HTML of the page in the results */
		add_html?: boolean;
		/** ZIP code for delivery localization */
		delivery_zip?: string;
		/** Device emulation */
		device?: 'desktop' | 'mobile' | 'tablet';
		/** Walmart domain for localization */
		domain?: string;
		/** Delivery speed filter */
		fulfillment_speed?: 'today' | 'tomorrow' | '2_days' | 'anytime';
		/** Fulfillment type filter */
		fulfillment_type?: 'in_store';
		/** If false, forces JavaScript-rendered results */
		light_request?: boolean;
		/** Maximum price filter */
		max_price?: number;
		/** Minimum price filter */
		min_price?: number;
		/** Take a screenshot of the search page */
		screenshot?: boolean;
		/** Sorting options */
		sort_by?: 'best_match' | 'price_low' | 'price_high' | 'best_seller';
		/** Page number to scrape */
		start_page?: number;
		/** Specific Walmart store ID for localization */
		store_id?: string;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'web.post': {
		/** The URL of the page you want to scrape */
		url: string;
		/** Also return the original page HTML alongside a transformed response */
		add_html?: boolean;
		/** Data extraction from description using AI. Pass an object; it is sent as a JSON string, as the API requires. */
		ai_extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** The information you want to extract from the webpage using AI */
		ai_query?: string;
		/** CSS selector to focus the AI extraction on a specific part of the page */
		ai_selector?: string;
		/** Block ads on the page you want to scrape */
		block_ads?: boolean;
		/** Block images and CSS on the page you want to scrape */
		block_resources?: boolean;
		/** Pass custom cookies to the webpage you want to scrape */
		cookies?: string;
		/** Premium proxy geolocation */
		country_code?: string;
		/** Control the device the request will be sent from */
		device?: 'desktop' | 'mobile';
		/** Data extraction from CSS selectors. Pass an object; it is sent as a JSON string, as the API requires. */
		extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** Forward particular headers to the webpage, as well as other headers generated by ScrapingBee */
		forward_headers?: boolean;
		/** Forward only particular headers to the webpage, and nothing else */
		forward_headers_pure?: boolean;
		/** JavaScript scenario to execute. Pass an object; it is sent as a JSON string, as the API requires. */
		js_scenario?: Record<string, ScrapingbeeJsonValue>;
		/** Wrap response in JSON */
		json_response?: boolean;
		/** Allows you to use ScrapingBee with your own proxy provider */
		own_proxy?: string;
		/** Use premium proxies to bypass difficult to scrape websites */
		premium_proxy?: boolean;
		/** Render the JavaScript on the page with a headless browser */
		render_js?: boolean;
		/** Return the page content in markdown format */
		return_page_markdown?: boolean;
		/** Return the original HTML before the JavaScript rendering */
		return_page_source?: boolean;
		/** Return the text content of the page you want to scrape */
		return_page_text?: boolean;
		/** Use a pre-saved request configuration on your reques */
		scraping_config?: string;
		/** Return a screenshot of the page you want to scrape */
		screenshot?: boolean;
		/** Return a screenshot of the full page you want to scrape */
		screenshot_full_page?: boolean;
		/** Return a screenshot of a particular area of the page, targeted by a CSS selector */
		screenshot_selector?: string;
		/** Route multiple API requests through the same IP address */
		session_id?: number;
		/** Use special stealth proxy pool */
		stealth_proxy?: boolean;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
		/** Timeout for your requests */
		timeout?: number;
		/** Additional time in ms for JavaScript to render */
		wait?: number;
		/** Wait until certain browser conditions are met before returning the response */
		wait_browser?:
			| 'domcontentloaded'
			| 'load'
			| 'networkidle0'
			| 'networkidle2';
		/** CSS / XPath selector to wait for in the DOM */
		wait_for?: string;
		/** Height, in pixel, of the viewport used to render the page you want to scrape */
		window_height?: number;
		/** Width, in pixel, of the viewport used to render the page you want to scrape */
		window_width?: number;
		/** Headers to forward to the target page. Each is sent with the Spb- prefix the API expects; forward_headers is set to true unless forward_headers_pure is. */
		headers?: Record<string, string>;
		/** The request body to forward to the target page. */
		data?: string;
		/** Content type of the forwarded body. Defaults to application/x-www-form-urlencoded. */
		content_type?: string;
	};
	'web.put': {
		/** The URL of the page you want to scrape */
		url: string;
		/** Also return the original page HTML alongside a transformed response */
		add_html?: boolean;
		/** Data extraction from description using AI. Pass an object; it is sent as a JSON string, as the API requires. */
		ai_extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** The information you want to extract from the webpage using AI */
		ai_query?: string;
		/** CSS selector to focus the AI extraction on a specific part of the page */
		ai_selector?: string;
		/** Block ads on the page you want to scrape */
		block_ads?: boolean;
		/** Block images and CSS on the page you want to scrape */
		block_resources?: boolean;
		/** Pass custom cookies to the webpage you want to scrape */
		cookies?: string;
		/** Premium proxy geolocation */
		country_code?: string;
		/** Control the device the request will be sent from */
		device?: 'desktop' | 'mobile';
		/** Data extraction from CSS selectors. Pass an object; it is sent as a JSON string, as the API requires. */
		extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** Forward particular headers to the webpage, as well as other headers generated by ScrapingBee */
		forward_headers?: boolean;
		/** Forward only particular headers to the webpage, and nothing else */
		forward_headers_pure?: boolean;
		/** JavaScript scenario to execute. Pass an object; it is sent as a JSON string, as the API requires. */
		js_scenario?: Record<string, ScrapingbeeJsonValue>;
		/** Wrap response in JSON */
		json_response?: boolean;
		/** Allows you to use ScrapingBee with your own proxy provider */
		own_proxy?: string;
		/** Use premium proxies to bypass difficult to scrape websites */
		premium_proxy?: boolean;
		/** Render the JavaScript on the page with a headless browser */
		render_js?: boolean;
		/** Return the page content in markdown format */
		return_page_markdown?: boolean;
		/** Return the original HTML before the JavaScript rendering */
		return_page_source?: boolean;
		/** Return the text content of the page you want to scrape */
		return_page_text?: boolean;
		/** Use a pre-saved request configuration on your reques */
		scraping_config?: string;
		/** Return a screenshot of the page you want to scrape */
		screenshot?: boolean;
		/** Return a screenshot of the full page you want to scrape */
		screenshot_full_page?: boolean;
		/** Return a screenshot of a particular area of the page, targeted by a CSS selector */
		screenshot_selector?: string;
		/** Route multiple API requests through the same IP address */
		session_id?: number;
		/** Use special stealth proxy pool */
		stealth_proxy?: boolean;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
		/** Timeout for your requests */
		timeout?: number;
		/** Additional time in ms for JavaScript to render */
		wait?: number;
		/** Wait until certain browser conditions are met before returning the response */
		wait_browser?:
			| 'domcontentloaded'
			| 'load'
			| 'networkidle0'
			| 'networkidle2';
		/** CSS / XPath selector to wait for in the DOM */
		wait_for?: string;
		/** Height, in pixel, of the viewport used to render the page you want to scrape */
		window_height?: number;
		/** Width, in pixel, of the viewport used to render the page you want to scrape */
		window_width?: number;
		/** Headers to forward to the target page. Each is sent with the Spb- prefix the API expects; forward_headers is set to true unless forward_headers_pure is. */
		headers?: Record<string, string>;
		/** The request body to forward to the target page. */
		data?: string;
		/** Content type of the forwarded body. Defaults to application/x-www-form-urlencoded. */
		content_type?: string;
	};
	'web.scrape': {
		/** The URL of the page you want to scrape */
		url: string;
		/** Also return the original page HTML alongside a transformed response */
		add_html?: boolean;
		/** Data extraction from description using AI. Pass an object; it is sent as a JSON string, as the API requires. */
		ai_extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** The information you want to extract from the webpage using AI */
		ai_query?: string;
		/** CSS selector to focus the AI extraction on a specific part of the page */
		ai_selector?: string;
		/** Block ads on the page you want to scrape */
		block_ads?: boolean;
		/** Block images and CSS on the page you want to scrape */
		block_resources?: boolean;
		/** Pass custom cookies to the webpage you want to scrape */
		cookies?: string;
		/** Premium proxy geolocation */
		country_code?: string;
		/** Control the device the request will be sent from */
		device?: 'desktop' | 'mobile';
		/** Data extraction from CSS selectors. Pass an object; it is sent as a JSON string, as the API requires. */
		extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** Forward particular headers to the webpage, as well as other headers generated by ScrapingBee */
		forward_headers?: boolean;
		/** Forward only particular headers to the webpage, and nothing else */
		forward_headers_pure?: boolean;
		/** JavaScript scenario to execute. Pass an object; it is sent as a JSON string, as the API requires. */
		js_scenario?: Record<string, ScrapingbeeJsonValue>;
		/** Wrap response in JSON */
		json_response?: boolean;
		/** Cap the credit cost Auto-Mode is allowed to reach. Requires mode=auto */
		max_cost?: number;
		/** Let ScrapingBee pick the cheapest configuration that succeeds. Only value is auto */
		mode?: 'auto';
		/** Allows you to use ScrapingBee with your own proxy provider */
		own_proxy?: string;
		/** Use premium proxies to bypass difficult to scrape websites */
		premium_proxy?: boolean;
		/** Render the JavaScript on the page with a headless browser */
		render_js?: boolean;
		/** Return the page content in markdown format */
		return_page_markdown?: boolean;
		/** Return the original HTML before the JavaScript rendering */
		return_page_source?: boolean;
		/** Return the text content of the page you want to scrape */
		return_page_text?: boolean;
		/** Use a pre-saved request configuration on your reques */
		scraping_config?: string;
		/** Return a screenshot of the page you want to scrape */
		screenshot?: boolean;
		/** Return a screenshot of the full page you want to scrape */
		screenshot_full_page?: boolean;
		/** Return a screenshot of a particular area of the page, targeted by a CSS selector */
		screenshot_selector?: string;
		/** Route multiple API requests through the same IP address */
		session_id?: number;
		/** Use special stealth proxy pool */
		stealth_proxy?: boolean;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
		/** Timeout for your requests */
		timeout?: number;
		/** Additional time in ms for JavaScript to render */
		wait?: number;
		/** Wait until certain browser conditions are met before returning the response */
		wait_browser?:
			| 'domcontentloaded'
			| 'load'
			| 'networkidle0'
			| 'networkidle2';
		/** CSS / XPath selector to wait for in the DOM */
		wait_for?: string;
		/** Height, in pixel, of the viewport used to render the page you want to scrape */
		window_height?: number;
		/** Width, in pixel, of the viewport used to render the page you want to scrape */
		window_width?: number;
		/** Headers to forward to the target page. Each is sent with the Spb- prefix the API expects; forward_headers is set to true unless forward_headers_pure is. */
		headers?: Record<string, string>;
	};
	'youtube.getMetadata': {
		/** YouTube video identifier */
		video_id: string;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'youtube.getSubtitles': {
		/** YouTube video identifier */
		video_id: string;
		/** Subtitle language (ISO code) */
		language?: string;
		/** Choose auto-generated or uploader-provided subtitles */
		subtitle_origin?: 'auto_generated' | 'uploader_provided';
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
	};
	'youtube.search': {
		/** The search terms for Youtube search */
		search: string;
		/** Return only 360-degree videos */
		'360'?: boolean;
		/** Return only 3D videos */
		'3d'?: boolean;
		/** Return only 4K videos */
		'4k'?: boolean;
		/** Return only videos with Creative Commons license */
		creative_commons?: boolean;
		/** Filter by video duration (minutes) */
		duration?: '<4' | '4-20' | '>20';
		/** Return only HD videos */
		hd?: boolean;
		/** Return only HDR videos */
		hdr?: boolean;
		/** Return only live streams */
		live?: boolean;
		/** Return only videos with location metadata */
		location?: boolean;
		/** Return only purchased content */
		purchased?: boolean;
		/** Sorting method for results */
		sort_by?: 'rating' | 'relevance' | 'view_count' | 'upload_date';
		/** Only videos with subtitles/closed captions */
		subtitles?: boolean;
		/** A custom identifier to label requests, returned with the response headers. */
		tag?: string;
		/** Result type to return */
		type?: 'video' | 'channel' | 'playlist' | 'movie';
		/** Filter resulting by upload date */
		upload_date?:
			| 'today'
			| 'last_hour'
			| 'this_week'
			| 'this_month'
			| 'this_year';
		/** Only VR180 videos */
		vr180?: boolean;
	};
};

export type ScrapingbeeOperationOutputs = {
	'amazon.getPricing': {
		asin?: ScrapingbeeJsonValue | null;
		asin_in_url?: ScrapingbeeJsonValue | null;
		html?: ScrapingbeeJsonValue | null;
		page?: ScrapingbeeJsonValue | null;
		review_count?: ScrapingbeeJsonValue | null;
		title?: ScrapingbeeJsonValue | null;
		url?: ScrapingbeeJsonValue | null;
		pricing?: Array<{
			condition?: ScrapingbeeJsonValue | null;
			currency?: ScrapingbeeJsonValue | null;
			delivery?: ScrapingbeeJsonValue | null;
			delivery_options?: ScrapingbeeJsonValue | null;
			price?: ScrapingbeeJsonValue | null;
			price_shipping?: ScrapingbeeJsonValue | null;
			rating_count?: ScrapingbeeJsonValue | null;
			seller?: ScrapingbeeJsonValue | null;
			seller_id?: ScrapingbeeJsonValue | null;
			seller_link?: ScrapingbeeJsonValue | null;
		}> | null;
	};
	'amazon.getProduct': {
		ads?: ScrapingbeeJsonValue | null;
		answered_questions_count?: ScrapingbeeJsonValue | null;
		asin?: ScrapingbeeJsonValue | null;
		asin_in_url?: ScrapingbeeJsonValue | null;
		brand?: ScrapingbeeJsonValue | null;
		bullet_points?: ScrapingbeeJsonValue | null;
		buybox?: ScrapingbeeJsonValue | null;
		category?: Array<{
			ladder?: ScrapingbeeJsonValue | null;
		}> | null;
		coupon?: ScrapingbeeJsonValue | null;
		coupon_discount_percentage?: ScrapingbeeJsonValue | null;
		currency?: ScrapingbeeJsonValue | null;
		deal_type?: ScrapingbeeJsonValue | null;
		delivery?: Array<{
			date?: ScrapingbeeJsonValue | null;
			type?: ScrapingbeeJsonValue | null;
		}> | null;
		description?: ScrapingbeeJsonValue | null;
		developer_info?: ScrapingbeeJsonValue | null;
		discount_end?: ScrapingbeeJsonValue | null;
		discount_percentage?: ScrapingbeeJsonValue | null;
		featured_merchant?: {
			is_amazon_fulfilled?: ScrapingbeeJsonValue | null;
			link?: ScrapingbeeJsonValue | null;
			name?: ScrapingbeeJsonValue | null;
			seller_id?: ScrapingbeeJsonValue | null;
			shipped_from?: ScrapingbeeJsonValue | null;
		} | null;
		has_videos?: ScrapingbeeJsonValue | null;
		highest_price?: ScrapingbeeJsonValue | null;
		html?: ScrapingbeeJsonValue | null;
		images?: Array<ScrapingbeeJsonValue> | null;
		important_information?: ScrapingbeeJsonValue | null;
		is_addon_item?: ScrapingbeeJsonValue | null;
		is_prime?: ScrapingbeeJsonValue | null;
		item_form?: ScrapingbeeJsonValue | null;
		lightning_deal?: ScrapingbeeJsonValue | null;
		manufacturer?: ScrapingbeeJsonValue | null;
		max_quantity?: ScrapingbeeJsonValue | null;
		other_sellers?: ScrapingbeeJsonValue | null;
		page?: ScrapingbeeJsonValue | null;
		page_type?: ScrapingbeeJsonValue | null;
		parent_asin?: ScrapingbeeJsonValue | null;
		price?: ScrapingbeeJsonValue | null;
		price_buybox?: ScrapingbeeJsonValue | null;
		price_shipping?: ScrapingbeeJsonValue | null;
		price_sns?: ScrapingbeeJsonValue | null;
		price_strikethrough?: ScrapingbeeJsonValue | null;
		pricing_count?: ScrapingbeeJsonValue | null;
		pricing_str?: ScrapingbeeJsonValue | null;
		pricing_url?: ScrapingbeeJsonValue | null;
		product_details?: {
			asin?: ScrapingbeeJsonValue | null;
			batteries?: ScrapingbeeJsonValue | null;
			battery_capacity?: ScrapingbeeJsonValue | null;
			battery_power_rating?: ScrapingbeeJsonValue | null;
			best_sellers_rank?: ScrapingbeeJsonValue | null;
			color?: ScrapingbeeJsonValue | null;
			connectivity_technologies?: ScrapingbeeJsonValue | null;
			customer_reviews?: ScrapingbeeJsonValue | null;
			date_first_available?: ScrapingbeeJsonValue | null;
			form_factor?: ScrapingbeeJsonValue | null;
			human_interface_input?: ScrapingbeeJsonValue | null;
			item_model_number?: ScrapingbeeJsonValue | null;
			item_weight?: ScrapingbeeJsonValue | null;
			manufacturer?: ScrapingbeeJsonValue | null;
			memory_storage_capacity?: ScrapingbeeJsonValue | null;
			os?: ScrapingbeeJsonValue | null;
			other_display_features?: ScrapingbeeJsonValue | null;
			product_dimensions?: ScrapingbeeJsonValue | null;
			ram_memory_installed_size?: ScrapingbeeJsonValue | null;
			scanner_resolution?: ScrapingbeeJsonValue | null;
			standing_screen_display_size?: ScrapingbeeJsonValue | null;
			weight?: ScrapingbeeJsonValue | null;
			whats_in_the_box?: ScrapingbeeJsonValue | null;
		} | null;
		product_dimensions?: ScrapingbeeJsonValue | null;
		product_name?: ScrapingbeeJsonValue | null;
		product_overview?: Array<{
			description?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
		}> | null;
		rating?: ScrapingbeeJsonValue | null;
		rating_stars_distribution?: ScrapingbeeJsonValue | null;
		reviews?: ScrapingbeeJsonValue | null;
		reviews_count?: ScrapingbeeJsonValue | null;
		sales_rank?: Array<{
			ladder?: ScrapingbeeJsonValue | null;
			rank?: ScrapingbeeJsonValue | null;
		}> | null;
		sns_discounts?: ScrapingbeeJsonValue | null;
		stock?: ScrapingbeeJsonValue | null;
		store_url?: ScrapingbeeJsonValue | null;
		technical_details?: ScrapingbeeJsonValue | null;
		title?: ScrapingbeeJsonValue | null;
		url?: ScrapingbeeJsonValue | null;
		variations?: Array<{
			asin?: ScrapingbeeJsonValue | null;
			dimensions?: ScrapingbeeJsonValue | null;
			selected?: ScrapingbeeJsonValue | null;
		}> | null;
		warranty_and_support?: ScrapingbeeJsonValue | null;
	};
	'amazon.search': {
		html?: ScrapingbeeJsonValue | null;
		url?: ScrapingbeeJsonValue | null;
		page?: ScrapingbeeJsonValue | null;
		products?: Array<{
			asin?: ScrapingbeeJsonValue | null;
			best_seller?: ScrapingbeeJsonValue | null;
			currency?: ScrapingbeeJsonValue | null;
			highest_price?: ScrapingbeeJsonValue | null;
			is_amazons_choice?: ScrapingbeeJsonValue | null;
			is_prime?: ScrapingbeeJsonValue | null;
			is_sponsored?: ScrapingbeeJsonValue | null;
			is_video?: ScrapingbeeJsonValue | null;
			manufacturer?: ScrapingbeeJsonValue | null;
			organic_position?: ScrapingbeeJsonValue | null;
			price?: ScrapingbeeJsonValue | null;
			price_strikethrough?: ScrapingbeeJsonValue | null;
			pricing_count?: ScrapingbeeJsonValue | null;
			rating?: ScrapingbeeJsonValue | null;
			reviews_count?: ScrapingbeeJsonValue | null;
			sales_volume?: ScrapingbeeJsonValue | null;
			shipping_information?: ScrapingbeeJsonValue | null;
			sponsored_position?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
			url_image?: ScrapingbeeJsonValue | null;
			variations?: ScrapingbeeJsonValue | null;
		}> | null;
		products_count?: ScrapingbeeJsonValue | null;
		refinements?: {
			battery_capacity?: Array<ScrapingbeeJsonValue> | null;
		} | null;
	};
	'chatgpt.ask': {
		full_html?: ScrapingbeeJsonValue | null;
		llm_model?: ScrapingbeeJsonValue | null;
		prompt?: ScrapingbeeJsonValue | null;
		results_markdown?: ScrapingbeeJsonValue | null;
		results_text?: ScrapingbeeJsonValue | null;
		results_json?: Array<{
			type?: ScrapingbeeJsonValue | null;
			children?: ScrapingbeeJsonValue | null;
		}> | null;
		citations?: Array<{
			title?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
			text?: ScrapingbeeJsonValue | null;
			description?: ScrapingbeeJsonValue | null;
		}> | null;
		ads?: Array<{
			url?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			image_url?: ScrapingbeeJsonValue | null;
			description?: ScrapingbeeJsonValue | null;
			advertiser_info?: ScrapingbeeJsonValue | null;
		}> | null;
		search_queries?: Array<ScrapingbeeJsonValue> | null;
	};
	'gemini.ask': {
		full_html?: ScrapingbeeJsonValue | null;
		prompt?: ScrapingbeeJsonValue | null;
		results_markdown?: ScrapingbeeJsonValue | null;
		results_text?: ScrapingbeeJsonValue | null;
		citations?: Array<{
			description?: ScrapingbeeJsonValue | null;
			text?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
		}> | null;
	};
	'google.fastSearch': {
		organic?: Array<{
			description?: ScrapingbeeJsonValue | null;
			extensions?: ScrapingbeeJsonValue | null;
			link?: ScrapingbeeJsonValue | null;
			rank?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
		}> | null;
		status?: ScrapingbeeJsonValue | null;
		top_stories?: ScrapingbeeJsonValue | null;
		url?: ScrapingbeeJsonValue | null;
	};
	'google.search': {
		ai_overviews?: Array<{
			answer_text?: ScrapingbeeJsonValue | null;
			bullet_list?: ScrapingbeeJsonValue | null;
			pos_overall?: ScrapingbeeJsonValue | null;
			source_panel?: ScrapingbeeJsonValue | null;
		}> | null;
		bottom_ads?: Array<{
			description?: ScrapingbeeJsonValue | null;
			domain?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			sitelinks?: ScrapingbeeJsonValue | null;
			snippet?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			tracking_url?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
			visual_url?: ScrapingbeeJsonValue | null;
		}> | null;
		knowledge_graph?: ScrapingbeeJsonValue | null;
		local_results?: Array<{
			position?: ScrapingbeeJsonValue | null;
			review?: ScrapingbeeJsonValue | null;
			review_count?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
		}> | null;
		meta_data?: {
			location?: ScrapingbeeJsonValue | null;
			zero_results_for_original_query?: ScrapingbeeJsonValue | null;
			number_of_ads?: ScrapingbeeJsonValue | null;
			number_of_organic_results?: ScrapingbeeJsonValue | null;
			number_of_page?: ScrapingbeeJsonValue | null;
			number_of_results?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
		} | null;
		organic_results?: Array<{
			date?: ScrapingbeeJsonValue | null;
			date_utc?: ScrapingbeeJsonValue | null;
			description?: ScrapingbeeJsonValue | null;
			displayed_url?: ScrapingbeeJsonValue | null;
			domain?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			rich_snippet?: ScrapingbeeJsonValue | null;
			sitelinks?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
		}> | null;
		questions?: Array<{
			answer?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			text?: ScrapingbeeJsonValue | null;
		}> | null;
		images?: Array<{
			url?: ScrapingbeeJsonValue | null;
			image?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			domain?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
		}> | null;
		related_queries?: Array<{
			position?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
		}> | null;
		related_searches?: Array<{
			link?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			query?: ScrapingbeeJsonValue | null;
			type?: ScrapingbeeJsonValue | null;
		}> | null;
		top_ads?: Array<{
			description?: ScrapingbeeJsonValue | null;
			domain?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			sitelinks?: ScrapingbeeJsonValue | null;
			snippet?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			tracking_url?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
			visual_url?: ScrapingbeeJsonValue | null;
		}> | null;
		top_stories?: Array<{
			date?: ScrapingbeeJsonValue | null;
			link?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			source?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
		}> | null;
		news_results?: Array<{
			date?: ScrapingbeeJsonValue | null;
			domain?: ScrapingbeeJsonValue | null;
			link?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			snippet?: ScrapingbeeJsonValue | null;
			source?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
		}> | null;
		map_results?: Array<{
			address?: ScrapingbeeJsonValue | null;
			category?: ScrapingbeeJsonValue | null;
			link?: ScrapingbeeJsonValue | null;
			phone?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
			price?: ScrapingbeeJsonValue | null;
			rating?: ScrapingbeeJsonValue | null;
			reviews?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
		}> | null;
		hotel_results?: Array<{
			name?: ScrapingbeeJsonValue | null;
			review?: ScrapingbeeJsonValue | null;
			position?: ScrapingbeeJsonValue | null;
		}> | null;
	};
	'usage.get': {
		max_api_credit?: number | null;
		used_api_credit?: number | null;
		max_concurrency?: number | null;
		current_concurrency?: number | null;
		renewal_subscription_date?: string | null;
	};
	'walmart.getProduct': {
		product_id?: ScrapingbeeJsonValue | null;
		title?: ScrapingbeeJsonValue | null;
		description?: ScrapingbeeJsonValue | null;
		/** The price: a number (as live answers send it) or the documented object with current, original, currency and discount_percentage. */
		price?:
			| (
					| number
					| {
							current?: number | null;
							original?: number | null;
							currency?: string | null;
							discount_percentage?: number | null;
					  }
			  )
			| null;
		availability?: {
			in_stock?: ScrapingbeeJsonValue | null;
			quantity?: ScrapingbeeJsonValue | null;
			delivery_options?: {
				standard?: ScrapingbeeJsonValue | null;
				express?: ScrapingbeeJsonValue | null;
				pickup?: ScrapingbeeJsonValue | null;
			} | null;
		} | null;
		images?: Array<ScrapingbeeJsonValue> | null;
		specifications?: ScrapingbeeJsonValue | null;
		rating?: ScrapingbeeJsonValue | null;
		seller?: {
			name?: ScrapingbeeJsonValue | null;
			id?: ScrapingbeeJsonValue | null;
			rating?: ScrapingbeeJsonValue | null;
		} | null;
		shipping?: {
			free?: ScrapingbeeJsonValue | null;
			price?: ScrapingbeeJsonValue | null;
			two_day?: ScrapingbeeJsonValue | null;
		} | null;
		currency?: ScrapingbeeJsonValue | null;
		fulfillment?: {
			delivery?: ScrapingbeeJsonValue | null;
			delivery_information?: ScrapingbeeJsonValue | null;
			free_shipping?: ScrapingbeeJsonValue | null;
			fulfilled_by?: ScrapingbeeJsonValue | null;
			out_of_stock?: ScrapingbeeJsonValue | null;
			pickup?: ScrapingbeeJsonValue | null;
			pickup_information?: ScrapingbeeJsonValue | null;
			shipping?: ScrapingbeeJsonValue | null;
			shipping_information?: ScrapingbeeJsonValue | null;
		} | null;
		gtin?: ScrapingbeeJsonValue | null;
		html?: ScrapingbeeJsonValue | null;
		id?: ScrapingbeeJsonValue | null;
		image?: ScrapingbeeJsonValue | null;
		out_of_stock?: ScrapingbeeJsonValue | null;
		price_strikethrough?: ScrapingbeeJsonValue | null;
		rating_count?: ScrapingbeeJsonValue | null;
		screenshot?: ScrapingbeeJsonValue | null;
		seller_id?: ScrapingbeeJsonValue | null;
		seller_name?: ScrapingbeeJsonValue | null;
		seller_url?: ScrapingbeeJsonValue | null;
		sku?: ScrapingbeeJsonValue | null;
		url?: ScrapingbeeJsonValue | null;
		variants?: ScrapingbeeJsonValue | null;
	};
	'walmart.search': {
		meta_data?: {
			url?: ScrapingbeeJsonValue | null;
			number_of_results?: ScrapingbeeJsonValue | null;
			number_of_products?: ScrapingbeeJsonValue | null;
			page?: ScrapingbeeJsonValue | null;
			total_pages?: ScrapingbeeJsonValue | null;
		} | null;
		products?: Array<{
			position?: ScrapingbeeJsonValue | null;
			product_id?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			price?: ScrapingbeeJsonValue | null;
			currency?: ScrapingbeeJsonValue | null;
			rating?: ScrapingbeeJsonValue | null;
			review_count?: ScrapingbeeJsonValue | null;
			availability?: ScrapingbeeJsonValue | null;
			image?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
			brand?: ScrapingbeeJsonValue | null;
			seller?: ScrapingbeeJsonValue | null;
			prime?: ScrapingbeeJsonValue | null;
			free_shipping?: ScrapingbeeJsonValue | null;
			two_day_shipping?: ScrapingbeeJsonValue | null;
		}> | null;
		facets?: {
			brands?: Array<ScrapingbeeJsonValue> | null;
			price_ranges?: Array<ScrapingbeeJsonValue> | null;
			ratings?: Array<ScrapingbeeJsonValue> | null;
		} | null;
		location?: {
			zip_code?: ScrapingbeeJsonValue | null;
			store_id?: ScrapingbeeJsonValue | null;
		} | null;
	};
	'web.post': {
		contentType?: string | null;
		/** The JSON body (json_response, extract_rules, ai_extract_rules, or a JSON target). */
		json?: ScrapingbeeJsonValue | null;
		/** The text body (HTML, Markdown or plain text). */
		text?: string | null;
		/** A binary body (screenshot or download) as a file. */
		file?: FileOutput | null;
		/** API credits the call spent (Spb-cost header). */
		cost?: number | null;
		/** The target page's own HTTP status (Spb-initial-status-code header). */
		initialStatusCode?: number | null;
		/** The URL the target ended on after redirects (Spb-resolved-url header). */
		resolvedUrl?: string | null;
		/** Credits Auto-Mode charged (Spb-auto-cost header); null unless mode=auto. */
		autoCost?: number | null;
		/** ScrapingBee's id for this request (Spb-request-id header); quote it to support. */
		requestId?: string | null;
	};
	'web.put': {
		contentType?: string | null;
		/** The JSON body (json_response, extract_rules, ai_extract_rules, or a JSON target). */
		json?: ScrapingbeeJsonValue | null;
		/** The text body (HTML, Markdown or plain text). */
		text?: string | null;
		/** A binary body (screenshot or download) as a file. */
		file?: FileOutput | null;
		/** API credits the call spent (Spb-cost header). */
		cost?: number | null;
		/** The target page's own HTTP status (Spb-initial-status-code header). */
		initialStatusCode?: number | null;
		/** The URL the target ended on after redirects (Spb-resolved-url header). */
		resolvedUrl?: string | null;
		/** Credits Auto-Mode charged (Spb-auto-cost header); null unless mode=auto. */
		autoCost?: number | null;
		/** ScrapingBee's id for this request (Spb-request-id header); quote it to support. */
		requestId?: string | null;
	};
	'web.scrape': {
		contentType?: string | null;
		/** The JSON body (json_response, extract_rules, ai_extract_rules, or a JSON target). */
		json?: ScrapingbeeJsonValue | null;
		/** The text body (HTML, Markdown or plain text). */
		text?: string | null;
		/** A binary body (screenshot or download) as a file. */
		file?: FileOutput | null;
		/** API credits the call spent (Spb-cost header). */
		cost?: number | null;
		/** The target page's own HTTP status (Spb-initial-status-code header). */
		initialStatusCode?: number | null;
		/** The URL the target ended on after redirects (Spb-resolved-url header). */
		resolvedUrl?: string | null;
		/** Credits Auto-Mode charged (Spb-auto-cost header); null unless mode=auto. */
		autoCost?: number | null;
		/** ScrapingBee's id for this request (Spb-request-id header); quote it to support. */
		requestId?: string | null;
	};
	'youtube.getMetadata': {
		age_limit?: ScrapingbeeJsonValue | null;
		categories?: Array<ScrapingbeeJsonValue> | null;
		channel_id?: ScrapingbeeJsonValue | null;
		channel_url?: ScrapingbeeJsonValue | null;
		comment_count?: ScrapingbeeJsonValue | null;
		description?: ScrapingbeeJsonValue | null;
		duration?: ScrapingbeeJsonValue | null;
		formats?: Array<{
			acodec?: ScrapingbeeJsonValue | null;
			ext?: ScrapingbeeJsonValue | null;
			format_id?: ScrapingbeeJsonValue | null;
			format_note?: ScrapingbeeJsonValue | null;
			fps?: ScrapingbeeJsonValue | null;
			resolution?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
			vcodec?: ScrapingbeeJsonValue | null;
		}> | null;
		is_live?: ScrapingbeeJsonValue | null;
		like_count?: ScrapingbeeJsonValue | null;
		tags?: Array<ScrapingbeeJsonValue> | null;
		thumbnails?: Array<{
			height?: ScrapingbeeJsonValue | null;
			url?: ScrapingbeeJsonValue | null;
			width?: ScrapingbeeJsonValue | null;
		}> | null;
		title?: ScrapingbeeJsonValue | null;
		upload_date?: ScrapingbeeJsonValue | null;
		uploader?: ScrapingbeeJsonValue | null;
		uploader_id?: ScrapingbeeJsonValue | null;
		uploader_url?: ScrapingbeeJsonValue | null;
		video_id?: ScrapingbeeJsonValue | null;
		view_count?: ScrapingbeeJsonValue | null;
	};
	'youtube.getSubtitles': {
		subtitles?: {
			auto_generated?: Record<string, ScrapingbeeJsonValue> | null;
			uploader_provided?: Record<string, ScrapingbeeJsonValue> | null;
		} | null;
	};
	'youtube.search': {
		results?: Array<{
			avatar?: ScrapingbeeJsonValue | null;
			channelThumbnailSupportedRenderers?: ScrapingbeeJsonValue | null;
			detailedMetadataSnippets?: ScrapingbeeJsonValue | null;
			expandableMetadata?: ScrapingbeeJsonValue | null;
			inlinePlaybackEndpoint?: ScrapingbeeJsonValue | null;
			lengthText?: ScrapingbeeJsonValue | null;
			longBylineText?: ScrapingbeeJsonValue | null;
			menu?: ScrapingbeeJsonValue | null;
			navigationEndpoint?: ScrapingbeeJsonValue | null;
			ownerBadges?: ScrapingbeeJsonValue | null;
			ownerText?: ScrapingbeeJsonValue | null;
			publishedTimeText?: ScrapingbeeJsonValue | null;
			richThumbnail?: ScrapingbeeJsonValue | null;
			searchVideoResultEntityKey?: ScrapingbeeJsonValue | null;
			shortBylineText?: ScrapingbeeJsonValue | null;
			shortViewCountText?: ScrapingbeeJsonValue | null;
			showActionMenu?: ScrapingbeeJsonValue | null;
			thumbnail?: ScrapingbeeJsonValue | null;
			thumbnailOverlays?: ScrapingbeeJsonValue | null;
			title?: ScrapingbeeJsonValue | null;
			trackingParams?: ScrapingbeeJsonValue | null;
			videoId?: ScrapingbeeJsonValue | null;
			viewCountText?: ScrapingbeeJsonValue | null;
		}> | null;
		search?: ScrapingbeeJsonValue | null;
	};
};
