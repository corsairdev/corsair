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
		/** The text you would put in the Google search bar */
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
		/** Data extraction from description using AI Pass an object; it is sent as a JSON string, as the API requires. */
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
		/** Data extraction from CSS selectors Pass an object; it is sent as a JSON string, as the API requires. */
		extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** Forward particular headers to the webpage, as well as other headers generated by ScrapingBee */
		forward_headers?: boolean;
		/** Forward only particular headers to the webpage, and nothing else */
		forward_headers_pure?: boolean;
		/** JavaScript scenario to execute Pass an object; it is sent as a JSON string, as the API requires. */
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
		/** Transparently return the same HTTP code of the page requested */
		transparent_status_code?: boolean;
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
		/** Data extraction from description using AI Pass an object; it is sent as a JSON string, as the API requires. */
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
		/** Data extraction from CSS selectors Pass an object; it is sent as a JSON string, as the API requires. */
		extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** Forward particular headers to the webpage, as well as other headers generated by ScrapingBee */
		forward_headers?: boolean;
		/** Forward only particular headers to the webpage, and nothing else */
		forward_headers_pure?: boolean;
		/** JavaScript scenario to execute Pass an object; it is sent as a JSON string, as the API requires. */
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
		/** Transparently return the same HTTP code of the page requested */
		transparent_status_code?: boolean;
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
		/** Data extraction from description using AI Pass an object; it is sent as a JSON string, as the API requires. */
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
		/** Data extraction from CSS selectors Pass an object; it is sent as a JSON string, as the API requires. */
		extract_rules?: Record<string, ScrapingbeeJsonValue>;
		/** Forward particular headers to the webpage, as well as other headers generated by ScrapingBee */
		forward_headers?: boolean;
		/** Forward only particular headers to the webpage, and nothing else */
		forward_headers_pure?: boolean;
		/** JavaScript scenario to execute Pass an object; it is sent as a JSON string, as the API requires. */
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
		/** Transparently return the same HTTP code of the page requested */
		transparent_status_code?: boolean;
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
		asin?: string | null;
		asin_in_url?: string | null;
		html?: ScrapingbeeJsonValue | null;
		page?: number | null;
		review_count?: number | null;
		title?: string | null;
		url?: string | null;
		pricing?: Array<{
			condition?: string | null;
			currency?: string | null;
			delivery?: string | null;
			delivery_options?: Array<{
				date?: Record<string, ScrapingbeeJsonValue> | null;
				type?: string | null;
			}> | null;
			price?: number | null;
			price_shipping?: number | null;
			rating_count?: number | null;
			seller?: string | null;
			seller_id?: string | null;
			seller_link?: string | null;
		}> | null;
	};
	'amazon.getProduct': {
		ads?: ScrapingbeeJsonValue | null;
		answered_questions_count?: number | null;
		asin?: string | null;
		asin_in_url?: string | null;
		brand?: string | null;
		bullet_points?: string | null;
		buybox?: ScrapingbeeJsonValue | null;
		category?: Array<{
			ladder?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
		}> | null;
		coupon?: string | null;
		coupon_discount_percentage?: ScrapingbeeJsonValue | null;
		currency?: string | null;
		deal_type?: ScrapingbeeJsonValue | null;
		delivery?: Array<{
			date?: Record<string, string> | null;
			type?: string | null;
		}> | null;
		description?: string | null;
		developer_info?: ScrapingbeeJsonValue | null;
		discount_end?: ScrapingbeeJsonValue | null;
		discount_percentage?: number | null;
		featured_merchant?: {
			is_amazon_fulfilled?: boolean | null;
			link?: string | null;
			name?: string | null;
			seller_id?: string | null;
			shipped_from?: string | null;
		} | null;
		has_videos?: boolean | null;
		highest_price?: number | null;
		html?: ScrapingbeeJsonValue | null;
		images?: Array<string> | null;
		important_information?: ScrapingbeeJsonValue | null;
		is_addon_item?: ScrapingbeeJsonValue | null;
		is_prime?: boolean | null;
		item_form?: ScrapingbeeJsonValue | null;
		lightning_deal?: ScrapingbeeJsonValue | null;
		manufacturer?: string | null;
		max_quantity?: number | null;
		other_sellers?: ScrapingbeeJsonValue | null;
		page?: number | null;
		page_type?: string | null;
		parent_asin?: string | null;
		price?: number | null;
		price_buybox?: number | null;
		price_shipping?: number | null;
		price_sns?: number | null;
		price_strikethrough?: number | null;
		pricing_count?: number | null;
		pricing_str?: string | null;
		pricing_url?: string | null;
		product_details?: {
			asin?: string | null;
			batteries?: string | null;
			battery_capacity?: string | null;
			battery_power_rating?: string | null;
			best_sellers_rank?: string | null;
			color?: string | null;
			connectivity_technologies?: string | null;
			customer_reviews?: string | null;
			date_first_available?: string | null;
			form_factor?: string | null;
			human_interface_input?: string | null;
			item_model_number?: string | null;
			item_weight?: string | null;
			manufacturer?: string | null;
			memory_storage_capacity?: string | null;
			os?: string | null;
			other_display_features?: string | null;
			product_dimensions?: string | null;
			ram_memory_installed_size?: string | null;
			scanner_resolution?: string | null;
			standing_screen_display_size?: string | null;
			weight?: string | null;
			whats_in_the_box?: string | null;
		} | null;
		product_dimensions?: string | null;
		product_name?: string | null;
		product_overview?: Array<{
			description?: string | null;
			title?: string | null;
		}> | null;
		rating?: number | null;
		rating_stars_distribution?: ScrapingbeeJsonValue | null;
		reviews?: ScrapingbeeJsonValue | null;
		reviews_count?: number | null;
		sales_rank?: Array<{
			ladder?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			rank?: number | null;
		}> | null;
		sns_discounts?: ScrapingbeeJsonValue | null;
		stock?: string | null;
		store_url?: string | null;
		technical_details?: ScrapingbeeJsonValue | null;
		title?: string | null;
		url?: string | null;
		variations?: Array<{
			asin?: string | null;
			dimensions?: {
				Color?: string | null;
				Size?: string | null;
				'Wireless Provider'?: string | null;
			} | null;
			selected?: boolean | null;
		}> | null;
		warranty_and_support?: ScrapingbeeJsonValue | null;
	};
	'amazon.search': {
		html?: string | null;
		url?: string | null;
		page?: number | null;
		products?: Array<{
			asin?: string | null;
			best_seller?: boolean | null;
			currency?: string | null;
			highest_price?: number | null;
			is_amazons_choice?: boolean | null;
			is_prime?: boolean | null;
			is_sponsored?: boolean | null;
			is_video?: ScrapingbeeJsonValue | null;
			manufacturer?: string | null;
			organic_position?: number | null;
			price?: number | null;
			price_strikethrough?: number | null;
			pricing_count?: number | null;
			rating?: number | null;
			reviews_count?: number | null;
			sales_volume?: string | null;
			shipping_information?: string | null;
			sponsored_position?: ScrapingbeeJsonValue | null;
			title?: string | null;
			url?: string | null;
			url_image?: string | null;
			variations?: ScrapingbeeJsonValue | null;
		}> | null;
		products_count?: number | null;
		refinements?: {
			battery_capacity?: Array<{
				link?: string | null;
				name?: string | null;
				refinement_display_name?: string | null;
				value?: string | null;
			}> | null;
		} | null;
	};
	'chatgpt.ask': {
		full_html?: string | null;
		llm_model?: string | null;
		prompt?: string | null;
		results_markdown?: string | null;
		results_text?: string | null;
		results_json?: Array<{
			type?: string | null;
			children?: Array<{
				raw?: string | null;
				type?: string | null;
			}> | null;
		}> | null;
		citations?: Array<{
			title?: string | null;
			url?: string | null;
			text?: string | null;
			description?: string | null;
		}> | null;
		ads?: Array<{
			url?: string | null;
			title?: string | null;
			image_url?: string | null;
			description?: string | null;
			advertiser_info?: {
				url?: string | null;
				name?: string | null;
				image_url?: string | null;
			} | null;
		}> | null;
		search_queries?: Array<string> | null;
	};
	'gemini.ask': {
		full_html?: string | null;
		prompt?: string | null;
		results_markdown?: string | null;
		results_text?: string | null;
		citations?: Array<{
			description?: string | null;
			text?: string | null;
			title?: string | null;
			url?: string | null;
		}> | null;
	};
	'google.fastSearch': {
		organic?: Array<{
			description?: string | null;
			extensions?: ScrapingbeeJsonValue | null;
			link?: string | null;
			rank?: number | null;
			title?: string | null;
		}> | null;
		status?: string | null;
		top_stories?: ScrapingbeeJsonValue | null;
		url?: string | null;
	};
	'google.search': {
		ai_overviews?: Array<{
			answer_text?: Array<{
				pos?: number | null;
				fragments?: Array<Record<string, ScrapingbeeJsonValue>> | null;
			}> | null;
			bullet_list?: ScrapingbeeJsonValue | null;
			pos_overall?: number | null;
			source_panel?: {
				items?: ScrapingbeeJsonValue | null;
			} | null;
		}> | null;
		bottom_ads?: Array<{
			description?: string | null;
			domain?: string | null;
			position?: number | null;
			sitelinks?: ScrapingbeeJsonValue | null;
			snippet?: ScrapingbeeJsonValue | null;
			title?: string | null;
			tracking_url?: string | null;
			url?: string | null;
			visual_url?: string | null;
		}> | null;
		knowledge_graph?: ScrapingbeeJsonValue | null;
		local_results?: Array<{
			position?: number | null;
			review?: number | null;
			review_count?: number | null;
			title?: string | null;
		}> | null;
		meta_data?: {
			location?: ScrapingbeeJsonValue | null;
			zero_results_for_original_query?: boolean | null;
			number_of_ads?: number | null;
			number_of_organic_results?: number | null;
			number_of_page?: number | null;
			number_of_results?: number | null;
			url?: string | null;
		} | null;
		organic_results?: Array<{
			date?: ScrapingbeeJsonValue | null;
			date_utc?: ScrapingbeeJsonValue | null;
			description?: ScrapingbeeJsonValue | null;
			displayed_url?: string | null;
			domain?: string | null;
			position?: number | null;
			rich_snippet?: ScrapingbeeJsonValue | null;
			sitelinks?: ScrapingbeeJsonValue | null;
			title?: string | null;
			url?: string | null;
		}> | null;
		questions?: Array<{
			answer?: string | null;
			position?: ScrapingbeeJsonValue | null;
			text?: string | null;
		}> | null;
		images?: Array<{
			url?: string | null;
			image?: string | null;
			title?: string | null;
			domain?: string | null;
			position?: number | null;
		}> | null;
		related_queries?: Array<{
			position?: number | null;
			title?: string | null;
			url?: string | null;
		}> | null;
		related_searches?: Array<{
			link?: string | null;
			position?: number | null;
			query?: string | null;
			type?: string | null;
		}> | null;
		top_ads?: Array<{
			description?: string | null;
			domain?: string | null;
			position?: number | null;
			sitelinks?: ScrapingbeeJsonValue | null;
			snippet?: ScrapingbeeJsonValue | null;
			title?: string | null;
			tracking_url?: string | null;
			url?: string | null;
			visual_url?: string | null;
		}> | null;
		top_stories?: Array<{
			date?: string | null;
			link?: string | null;
			position?: number | null;
			source?: string | null;
			title?: string | null;
		}> | null;
		news_results?: Array<{
			date?: string | null;
			domain?: string | null;
			link?: string | null;
			position?: number | null;
			snippet?: string | null;
			source?: string | null;
			title?: string | null;
		}> | null;
		map_results?: Array<{
			address?: string | null;
			category?: string | null;
			link?: string | null;
			phone?: string | null;
			position?: number | null;
			price?: string | null;
			rating?: string | null;
			reviews?: number | null;
			title?: string | null;
		}> | null;
		hotel_results?: Array<{
			name?: string | null;
			review?: number | null;
			position?: number | null;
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
		currency?: string | null;
		fulfillment?: {
			delivery?: boolean | null;
			delivery_information?: string | null;
			free_shipping?: boolean | null;
			fulfilled_by?: string | null;
			out_of_stock?: boolean | null;
			pickup?: boolean | null;
			pickup_information?: string | null;
			shipping?: boolean | null;
			shipping_information?: string | null;
		} | null;
		gtin?: string | null;
		html?: string | null;
		id?: string | null;
		image?: string | null;
		images?: Array<string> | null;
		out_of_stock?: boolean | null;
		price?: number | null;
		price_strikethrough?: ScrapingbeeJsonValue | null;
		rating?: number | null;
		rating_count?: number | null;
		screenshot?: string | null;
		seller_id?: string | null;
		seller_name?: string | null;
		seller_url?: ScrapingbeeJsonValue | null;
		sku?: string | null;
		specifications?: Array<{
			key?: string | null;
			value?: string | null;
		}> | null;
		title?: string | null;
		url?: string | null;
		variants?: ScrapingbeeJsonValue | null;
	};
	'walmart.search': {
		meta_data?: {
			url?: string | null;
			number_of_results?: number | null;
			number_of_products?: number | null;
			page?: number | null;
			total_pages?: number | null;
		} | null;
		products?: Array<{
			position?: number | null;
			product_id?: string | null;
			title?: string | null;
			price?: number | null;
			currency?: string | null;
			rating?: number | null;
			review_count?: number | null;
			availability?: string | null;
			image?: string | null;
			url?: string | null;
			brand?: string | null;
			seller?: string | null;
			prime?: boolean | null;
			free_shipping?: boolean | null;
			two_day_shipping?: boolean | null;
		}> | null;
		facets?: {
			brands?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			price_ranges?: Array<{
				min?: number | null;
				max?: number | null;
				count?: number | null;
			}> | null;
			ratings?: Array<{
				stars?: number | null;
				count?: number | null;
			}> | null;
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
		file?: Record<string, ScrapingbeeJsonValue> | null;
	};
	'web.put': {
		contentType?: string | null;
		/** The JSON body (json_response, extract_rules, ai_extract_rules, or a JSON target). */
		json?: ScrapingbeeJsonValue | null;
		/** The text body (HTML, Markdown or plain text). */
		text?: string | null;
		/** A binary body (screenshot or download) as a file. */
		file?: Record<string, ScrapingbeeJsonValue> | null;
	};
	'web.scrape': {
		contentType?: string | null;
		/** The JSON body (json_response, extract_rules, ai_extract_rules, or a JSON target). */
		json?: ScrapingbeeJsonValue | null;
		/** The text body (HTML, Markdown or plain text). */
		text?: string | null;
		/** A binary body (screenshot or download) as a file. */
		file?: Record<string, ScrapingbeeJsonValue> | null;
	};
	'youtube.getMetadata': {
		age_limit?: number | null;
		categories?: Array<string> | null;
		channel_id?: string | null;
		channel_url?: string | null;
		comment_count?: number | null;
		description?: string | null;
		duration?: number | null;
		formats?: Array<{
			acodec?: ScrapingbeeJsonValue | null;
			ext?: string | null;
			format_id?: string | null;
			format_note?: string | null;
			fps?: number | null;
			resolution?: string | null;
			url?: ScrapingbeeJsonValue | null;
			vcodec?: string | null;
		}> | null;
		is_live?: boolean | null;
		like_count?: number | null;
		tags?: Array<string> | null;
		thumbnails?: Array<{
			height?: number | null;
			url?: string | null;
			width?: number | null;
		}> | null;
		title?: string | null;
		upload_date?: string | null;
		uploader?: string | null;
		uploader_id?: string | null;
		uploader_url?: string | null;
		video_id?: string | null;
		view_count?: number | null;
	};
	'youtube.getSubtitles': {
		subtitles?: {
			auto_generated?: Record<
				string,
				Array<{
					start_ms?: string | null;
					d_duration_ms?: string | null;
					snippet?: {
						runs?: Array<ScrapingbeeJsonValue> | null;
					} | null;
				}>
			> | null;
			uploader_provided?: Record<
				string,
				Array<{
					start_ms?: string | null;
					d_duration_ms?: string | null;
					snippet?: {
						runs?: Array<ScrapingbeeJsonValue> | null;
					} | null;
				}>
			> | null;
		} | null;
	};
	'youtube.search': {
		results?: Array<{
			avatar?: {
				decoratedAvatarViewModel?: {
					a11yLabel?: string | null;
					avatar?: {
						avatarViewModel?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					rendererContext?: {
						commandContext?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
				} | null;
			} | null;
			channelThumbnailSupportedRenderers?: {
				channelThumbnailWithLinkRenderer?: {
					accessibility?: {
						accessibilityData?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					navigationEndpoint?: {
						browseEndpoint?: Record<string, ScrapingbeeJsonValue> | null;
						clickTrackingParams?: string | null;
						commandMetadata?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					thumbnail?: {
						thumbnails?: Array<ScrapingbeeJsonValue> | null;
					} | null;
				} | null;
			} | null;
			detailedMetadataSnippets?: Array<{
				maxOneLine?: boolean | null;
				snippetHoverText?: {
					runs?: Array<ScrapingbeeJsonValue> | null;
				} | null;
				snippetText?: {
					runs?: Array<ScrapingbeeJsonValue> | null;
				} | null;
			}> | null;
			expandableMetadata?: {
				expandableMetadataRenderer?: {
					collapseButton?: {
						buttonRenderer?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					colorData?: {
						darkColorPalette?: Record<string, ScrapingbeeJsonValue> | null;
						lightColorPalette?: Record<string, ScrapingbeeJsonValue> | null;
						saturatedColorPalettes?: Record<
							string,
							ScrapingbeeJsonValue
						> | null;
						vibrantColorPalette?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					expandButton?: {
						buttonRenderer?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					expandedContent?: {
						horizontalCardListRenderer?: Record<
							string,
							ScrapingbeeJsonValue
						> | null;
					} | null;
					header?: {
						collapsedLabel?: Record<string, ScrapingbeeJsonValue> | null;
						collapsedThumbnail?: Record<string, ScrapingbeeJsonValue> | null;
						collapsedTitle?: Record<string, ScrapingbeeJsonValue> | null;
						expandedTitle?: Record<string, ScrapingbeeJsonValue> | null;
						showLeadingCollapsedLabel?: boolean | null;
					} | null;
					loggingDirectives?: {
						trackingParams?: string | null;
						visibility?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					trackingParams?: string | null;
					useCustomColors?: boolean | null;
				} | null;
			} | null;
			inlinePlaybackEndpoint?: {
				clickTrackingParams?: string | null;
				commandMetadata?: {
					webCommandMetadata?: {
						rootVe?: number | null;
						url?: string | null;
						webPageType?: string | null;
					} | null;
				} | null;
				watchEndpoint?: {
					params?: string | null;
					playerExtraUrlParams?: Array<
						Record<string, ScrapingbeeJsonValue>
					> | null;
					playerParams?: string | null;
					startTimeSeconds?: number | null;
					videoId?: string | null;
					watchEndpointSupportedOnesieConfig?: {
						html5PlaybackOnesieConfig?: Record<
							string,
							ScrapingbeeJsonValue
						> | null;
					} | null;
				} | null;
			} | null;
			lengthText?: {
				accessibility?: {
					accessibilityData?: {
						label?: string | null;
					} | null;
				} | null;
				simpleText?: string | null;
			} | null;
			longBylineText?: {
				runs?: Array<{
					navigationEndpoint?: Record<string, ScrapingbeeJsonValue> | null;
					text?: string | null;
				}> | null;
			} | null;
			menu?: {
				menuRenderer?: {
					accessibility?: {
						accessibilityData?: Record<string, ScrapingbeeJsonValue> | null;
					} | null;
					items?: Array<Record<string, ScrapingbeeJsonValue>> | null;
					trackingParams?: string | null;
				} | null;
			} | null;
			navigationEndpoint?: {
				clickTrackingParams?: string | null;
				commandMetadata?: {
					webCommandMetadata?: {
						rootVe?: number | null;
						url?: string | null;
						webPageType?: string | null;
					} | null;
				} | null;
				watchEndpoint?: {
					params?: string | null;
					playerParams?: string | null;
					startTimeSeconds?: number | null;
					videoId?: string | null;
					watchEndpointSupportedOnesieConfig?: {
						html5PlaybackOnesieConfig?: Record<
							string,
							ScrapingbeeJsonValue
						> | null;
					} | null;
				} | null;
			} | null;
			ownerBadges?: Array<{
				metadataBadgeRenderer?: {
					accessibilityData?: Record<string, ScrapingbeeJsonValue> | null;
					icon?: Record<string, ScrapingbeeJsonValue> | null;
					style?: string | null;
					tooltip?: string | null;
					trackingParams?: string | null;
				} | null;
			}> | null;
			ownerText?: {
				runs?: Array<{
					navigationEndpoint?: Record<string, ScrapingbeeJsonValue> | null;
					text?: string | null;
				}> | null;
			} | null;
			publishedTimeText?: {
				simpleText?: string | null;
			} | null;
			richThumbnail?: {
				movingThumbnailRenderer?: {
					enableHoveredLogging?: boolean | null;
					enableOverlay?: boolean | null;
					movingThumbnailDetails?: {
						logAsMovingThumbnail?: boolean | null;
						thumbnails?: Array<ScrapingbeeJsonValue> | null;
					} | null;
				} | null;
			} | null;
			searchVideoResultEntityKey?: string | null;
			shortBylineText?: {
				runs?: Array<{
					navigationEndpoint?: Record<string, ScrapingbeeJsonValue> | null;
					text?: string | null;
				}> | null;
			} | null;
			shortViewCountText?: {
				accessibility?: {
					accessibilityData?: {
						label?: string | null;
					} | null;
				} | null;
				simpleText?: string | null;
			} | null;
			showActionMenu?: boolean | null;
			thumbnail?: {
				thumbnails?: Array<{
					height?: number | null;
					url?: string | null;
					width?: number | null;
				}> | null;
			} | null;
			thumbnailOverlays?: Array<{
				thumbnailOverlayTimeStatusRenderer?: {
					style?: string | null;
					text?: Record<string, ScrapingbeeJsonValue> | null;
				} | null;
				thumbnailOverlayToggleButtonRenderer?: {
					isToggled?: boolean | null;
					toggledAccessibility?: Record<string, ScrapingbeeJsonValue> | null;
					toggledIcon?: Record<string, ScrapingbeeJsonValue> | null;
					toggledServiceEndpoint?: Record<string, ScrapingbeeJsonValue> | null;
					toggledTooltip?: string | null;
					trackingParams?: string | null;
					untoggledAccessibility?: Record<string, ScrapingbeeJsonValue> | null;
					untoggledIcon?: Record<string, ScrapingbeeJsonValue> | null;
					untoggledServiceEndpoint?: Record<
						string,
						ScrapingbeeJsonValue
					> | null;
					untoggledTooltip?: string | null;
				} | null;
				thumbnailOverlayNowPlayingRenderer?: {
					text?: Record<string, ScrapingbeeJsonValue> | null;
				} | null;
				thumbnailOverlayLoadingPreviewRenderer?: {
					text?: Record<string, ScrapingbeeJsonValue> | null;
				} | null;
				thumbnailBottomOverlayViewModel?: {
					badge?: Record<string, ScrapingbeeJsonValue> | null;
					enableGradientBackground?: boolean | null;
					progressBar?: Record<string, ScrapingbeeJsonValue> | null;
				} | null;
			}> | null;
			title?: {
				accessibility?: {
					accessibilityData?: {
						label?: string | null;
					} | null;
				} | null;
				runs?: Array<{
					text?: string | null;
				}> | null;
			} | null;
			trackingParams?: string | null;
			videoId?: string | null;
			viewCountText?: {
				simpleText?: string | null;
			} | null;
		}> | null;
		search?: string | null;
	};
};
