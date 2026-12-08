// Generated from Zyte's API reference (https://docs.zyte.com/zyte-api/usage/reference.html,
// fetched 2026-12-08); zyte-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ZyteJsonValue =
	| null
	| boolean
	| number
	| string
	| ZyteJsonValue[]
	| { [key: string]: ZyteJsonValue | undefined };

export const ZYTE_OPERATION_IDS = [
	'articleLists.extract',
	'articleNavigation.extract',
	'articles.extract',
	'extract.run',
	'forumThreads.extract',
	'jobPostingNavigation.extract',
	'jobPostings.extract',
	'pageContent.extract',
	'pages.getBrowserHtml',
	'pages.getHttpResponse',
	'pages.getMarkdown',
	'pages.takeScreenshot',
	'productLists.extract',
	'productNavigation.extract',
	'products.extract',
	'serp.extract',
] as const;

export type ZyteOperationId = (typeof ZYTE_OPERATION_IDS)[number];

/** Action to perform. */
export type ZyteActionInput = {
	onError?: ZyteOnErrorInput;
};

/** A CSS or XPath selector to search for an element. */
export type ZyteActionSelectorInput = {
	/** The type of selector - CSS or XPath */
	type: 'css' | 'xpath';
	value: string;
	/** State can be either of the following values and defaults to visible * 'visible' - The element has a non-empty bounding box and no visibility:hidden. Note that an element without content or with display:none has an empty bounding box, and is not considered visible. * 'hidden' - The element is… */
	state?: 'attached' | 'visible' | 'hidden';
};

/** Sequence of browser actions to execute. Select an action below to see its API reference. When using actions, you get the [actions](#operation/extract/response/200/actions) response field with debug information about action execution. [See an example](browser.html#zapi-actions). */
export type ZyteActionSequenceInput = Array<
	| ZyteClickInput
	| ZyteDoubleClickInput
	| ZyteEvaluateInput
	| ZyteGotoInput
	| ZyteHideInput
	| ZyteHoverInput
	| ZyteInteractionInput
	| ZyteKeyPressInput
	| ZyteReloadInput
	| ZyteScrollBottomInput
	| ZyteScrollToInput
	| ZyteSearchKeywordInput
	| ZyteSelectInput
	| ZyteSetLocationInput
	| ZyteTypeInput
	| ZyteWaitForNavigationInput
	| ZyteWaitForRequestInput
	| ZyteWaitForResponseInput
	| ZyteWaitForSelectorInput
	| ZyteWaitForTimeoutInput
>;

/** Maximum wait time in seconds. */
export type ZyteActionTimeoutInput = number;

export type ZyteCookieInput = {
	/** Cookie name */
	name: string;
	/** Cookie value */
	value: string;
	/** Domain the cookie belongs to */
	domain: string;
	/** Path the cookie belongs to */
	path?: string;
	/** Unix time in seconds. */
	expires?: number;
	httpOnly?: boolean;
	secure?: boolean;
	sameSite?: 'Strict' | 'Lax' | 'Extended' | 'None';
};

/** [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of a country from which the request should be sent, i.e. the request [geolocation](features.html#zapi-geolocation). If not specified, Zyte API will use a geolocation that, for the target website, does not cause bans or… */
export type ZyteCountryCodeInput =
	| 'AW'
	| 'AF'
	| 'AO'
	| 'AI'
	| 'AX'
	| 'AL'
	| 'AD'
	| 'AE'
	| 'AR'
	| 'AM'
	| 'AS'
	| 'AQ'
	| 'TF'
	| 'AG'
	| 'AU'
	| 'AT'
	| 'AZ'
	| 'BI'
	| 'BE'
	| 'BJ'
	| 'BQ'
	| 'BF'
	| 'BD'
	| 'BG'
	| 'BH'
	| 'BS'
	| 'BA'
	| 'BL'
	| 'BY'
	| 'BZ'
	| 'BM'
	| 'BO'
	| 'BR'
	| 'BB'
	| 'BN'
	| 'BT'
	| 'BV'
	| 'BW'
	| 'CF'
	| 'CA'
	| 'CC'
	| 'CH'
	| 'CL'
	| 'CN'
	| 'CI'
	| 'CM'
	| 'CD'
	| 'CG'
	| 'CK'
	| 'CO'
	| 'KM'
	| 'CV'
	| 'CR'
	| 'CU'
	| 'CW'
	| 'CX'
	| 'KY'
	| 'CY'
	| 'CZ'
	| 'DE'
	| 'DJ'
	| 'DM'
	| 'DK'
	| 'DO'
	| 'DZ'
	| 'EC'
	| 'EG'
	| 'ER'
	| 'EH'
	| 'ES'
	| 'EE'
	| 'ET'
	| 'FI'
	| 'FJ'
	| 'FK'
	| 'FR'
	| 'FO'
	| 'FM'
	| 'GA'
	| 'GB'
	| 'GE'
	| 'GG'
	| 'GH'
	| 'GI'
	| 'GN'
	| 'GP'
	| 'GM'
	| 'GW'
	| 'GQ'
	| 'GR'
	| 'GD'
	| 'GL'
	| 'GT'
	| 'GF'
	| 'GU'
	| 'GY'
	| 'HK'
	| 'HM'
	| 'HN'
	| 'HR'
	| 'HT'
	| 'HU'
	| 'ID'
	| 'IM'
	| 'IN'
	| 'IO'
	| 'IE'
	| 'IR'
	| 'IQ'
	| 'IS'
	| 'IL'
	| 'IT'
	| 'JM'
	| 'JE'
	| 'JO'
	| 'JP'
	| 'KZ'
	| 'KE'
	| 'KG'
	| 'KH'
	| 'KI'
	| 'KN'
	| 'KR'
	| 'KW'
	| 'LA'
	| 'LB'
	| 'LR'
	| 'LY'
	| 'LC'
	| 'LI'
	| 'LK'
	| 'LS'
	| 'LT'
	| 'LU'
	| 'LV'
	| 'MO'
	| 'MF'
	| 'MA'
	| 'MC'
	| 'MD'
	| 'MG'
	| 'MV'
	| 'MX'
	| 'MH'
	| 'MK'
	| 'ML'
	| 'MT'
	| 'MM'
	| 'ME'
	| 'MN'
	| 'MP'
	| 'MZ'
	| 'MR'
	| 'MS'
	| 'MQ'
	| 'MU'
	| 'MW'
	| 'MY'
	| 'YT'
	| 'NA'
	| 'NC'
	| 'NE'
	| 'NF'
	| 'NG'
	| 'NI'
	| 'NU'
	| 'NL'
	| 'NO'
	| 'NP'
	| 'NR'
	| 'NZ'
	| 'OM'
	| 'PK'
	| 'PA'
	| 'PN'
	| 'PE'
	| 'PH'
	| 'PW'
	| 'PG'
	| 'PL'
	| 'PR'
	| 'KP'
	| 'PT'
	| 'PY'
	| 'PS'
	| 'PF'
	| 'QA'
	| 'RE'
	| 'RO'
	| 'RU'
	| 'RW'
	| 'SA'
	| 'SD'
	| 'SN'
	| 'SG'
	| 'GS'
	| 'SH'
	| 'SJ'
	| 'SB'
	| 'SL'
	| 'SV'
	| 'SM'
	| 'SO'
	| 'PM'
	| 'RS'
	| 'SS'
	| 'ST'
	| 'SR'
	| 'SK'
	| 'SI'
	| 'SE'
	| 'SZ'
	| 'SX'
	| 'SC'
	| 'SY'
	| 'TC'
	| 'TD'
	| 'TG'
	| 'TH'
	| 'TJ'
	| 'TK'
	| 'TM'
	| 'TL'
	| 'TO'
	| 'TT'
	| 'TN'
	| 'TR'
	| 'TV'
	| 'TW'
	| 'TZ'
	| 'UG'
	| 'UA'
	| 'UM'
	| 'UY'
	| 'US'
	| 'UZ'
	| 'VA'
	| 'VC'
	| 'VE'
	| 'VG'
	| 'VI'
	| 'VN'
	| 'VU'
	| 'WF'
	| 'WS'
	| 'YE'
	| 'ZA'
	| 'ZM'
	| 'ZW';

export type ZyteCustomAttributeInput = {
	description?: string;
	type?: 'boolean' | 'string' | 'number' | 'integer' | 'array' | 'object';
};

export type ZyteCustomHttpRequestHeaderInput = {
	name?: string;
	value?: string;
};

/** [Extraction source](extract/index.html#zapi-extract-from). `httpResponseBody` extracts from [httpResponseBody](#operation/extract/response/200/httpResponseBody). It is usually faster and cheaper. `browserHtml` extracts from both [browserHtml](#operation/extract/response/200/browserHtml) and… */
export type ZyteExtractFromInput =
	| 'httpResponseBody'
	| 'browserHtml'
	| 'userHtml';

/** Options for automatic extraction. */
export type ZyteExtractionOptionsInput = {
	/** [extractFrom](#operation/extract/request/extractFrom) override for this particular extraction type. Using [extractFrom](#operation/extract/request/extractFrom) instead is recommended. */
	extractFrom?: ZyteExtractFromInput;
	/** HTML content provided by the user for extraction. Required when extractFrom is set to `"userHtml"`. */
	userHtml?: string;
};

/** Used to customise navigation options */
export type ZyteGoToOptionsInput = {
	/** When to consider navigation succeeded, defaults to load. Events can be either: * load - consider navigation to be finished when the load event is fired. * networkidle0 - consider navigation to be finished when there are no more than 0 network connections for at least 500 ms * domcontentloaded -… */
	waitUntil?: 'load' | 'networkidle0' | 'domcontentloaded';
	/** Maximum navigation time in seconds, defaults to 30 seconds. Pass 0 to disable timeout. */
	timeout?: number;
};

/** Filter defined in the [networkCapture](#operation/extract/request/networkCapture) request field that matched the captured response. */
export type ZyteNetworkCaptureFilterInput = {
	filterType: 'url' | 'resourceType';
	/** Set to `true` to get the body of the captured response in the [networkCapture[].httpResponseBody](#operation/extract/response/200/networkCapture.httpResponseBody) response field. */
	httpResponseBody?: boolean;
};

/** Filters to capture browser network responses. HTTP responses received during browser rendering (including [action](#operation/extract/request/actions) execution) will be returned in the [networkCapture](#operation/extract/response/200/networkCapture) response field if they match any of the… */
export type ZyteNetworkCaptureFilterSequenceInput =
	Array<ZyteNetworkCaptureFilterInput>;

/** How to compare a user-defined string with a target string: - `contains` matches if the user-defined string is a substring of the target string. - `exact` matches if the user-defined string is an exact match of the target string. - `startsWith` matches if the target string starts with the… */
export type ZytePatternMatchingOptionsInput =
	| 'startsWith'
	| 'endsWith'
	| 'contains'
	| 'exact';

/** Postal address to be set */
export type ZytePostalAddressInput = {
	/** The country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) */
	addressCountry?: string;
	/** The region in which the address is. This value is specific to the website. */
	addressRegion?: string;
	/** The street address. */
	streetAddress?: string;
	/** The postal code. */
	postalCode?: string;
};

/** HTTP request headers. Can only be used in a [browser request](browser.html). For [HTTP requests](http.html), see [customHttpRequestHeaders](#operation/extract/request/customHttpRequestHeaders). At the moment it only supports the [Referer… */
export type ZyteRequestHeadersInput = {
	/** [Referer header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer). */
	referer?: string;
};

/** Options for the screenshot taken when the [screenshot](#operation/extract/request/screenshot) request field is `true`. */
export type ZyteScreenshotOptionsInput = {
	/** File format. JPEG screenshots are taken with a quality of 75%. */
	format?: 'png' | 'jpeg';
	/** When `true`, the screenshot features the full page. When `false`, it features only what is visible on the browser window (viewport). Full page screenshots: - Are only available in JPEG format. - Have a minimum resolution of 1920x1080, i.e. for pages smaller than 1920x1080, the screenshot looks… */
	fullPage?: boolean;
};

/** Options for SERP extraction. */
export type ZyteSerpOptionsInput = {
	/** Input to use for extraction, either [httpResponseBody](#operation/extract/response/200/httpResponseBody) or [browserHtml](#operation/extract/response/200/browserHtml). If not specified, `httpResponseBody` is currently used by default. In the future, the default value may depend on the target… */
	extractFrom?: 'browserHtml' | 'httpResponseBody';
	/** The keyword or search phrase to query in the SERP extraction process. Example: `"best scraping framework"` */
	keyword?: string;
};

/** Parameters to create or reuse a [client-managed session](features.html#client-managed-sessions). If `id` does not match one of your running sessions, a new session is created with that session ID. Otherwise, the matching running session is reused. Client-managed sessions may expire due to any of… */
export type ZyteSessionInput = {
	/** User-defined session ID. It must be a [version 4 UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier#Version_4_(random)), i.e. a randomly-generated UUID. */
	id?: string;
};

/** User-defined name-value pairs to [request a server-managed session](features.html#zapi-session-contexts) initialized with [sessionContextParameters](#operation/extract/request/sessionContextParameters)). For every subsequent request with the same session context, Zyte API will either reuse an… */
export type ZyteSessionContextInput = Array<{
	/** Name of the context identifier. */
	name: string;
	/** Value of the context identifier. */
	value: string;
}>;

/** Actions to run to initialize a server-managed session for a given [sessionContext](#operation/extract/request/sessionContext)). */
export type ZyteSessionContextActionSequenceInput = Array<
	| ZyteClickInput
	| ZyteDoubleClickInput
	| ZyteEvaluateInput
	| ZyteGotoInput
	| ZyteHideInput
	| ZyteHoverInput
	| ZyteInteractionInput
	| ZyteKeyPressInput
	| ZyteReloadInput
	| ZyteScrollBottomInput
	| ZyteScrollToInput
	| ZyteSearchKeywordInput
	| ZyteSelectInput
	| ZyteSetLocationInput
	| ZyteTypeInput
	| ZyteWaitForNavigationInput
	| ZyteWaitForRequestInput
	| ZyteWaitForResponseInput
	| ZyteWaitForSelectorInput
	| ZyteWaitForTimeoutInput
>;

/** Parameters to create a server-managed session for a given [sessionContext](#operation/extract/request/sessionContext)). [See an example](features.html#zapi-session-contexts). See also: [actions](#operation/extract/request/actions). */
export type ZyteSessionContextParametersInput = {
	actions?: ZyteSessionContextActionSequenceInput;
};

/** A string to compare with a URL according to `urlMatchingOptions`. */
export type ZyteUrlPatternInput = string;

/** [Browser viewport](https://developer.mozilla.org/en-US/docs/Glossary/Viewport). */
export type ZyteViewportInput = {
	/** Viewport width, in pixels. */
	width?: number;
	/** Viewport height, in pixels. */
	height?: number;
};

export type ZyteClickInput = {
	/** Click on an element. */
	action: 'click';
	selector: ZyteActionSelectorInput;
	/** Mouse button to click */
	button?: 'left' | 'right' | 'middle';
	/** Time to wait between mousedown and mouseup, in seconds. */
	delay?: number;
	/** Maximum waiting time in seconds for the navigation event during the click action. If navigation happens within the defined duration, then waiting is halted and the next action is executed after the new is page is loaded. If the page loading does not finish then the next action ends with an… */
	waitForNavigationTimeout?: number;
} & ZyteActionInput;

export type ZyteDoubleClickInput = {
	/** Double click on an element. */
	action: 'doubleClick';
	selector: ZyteActionSelectorInput;
} & ZyteActionInput;

export type ZyteEvaluateInput = {
	/** Run JavaScript code in the page context. This is a very powerful action. Use cases include: - Sending an API request from the page context, and writing the response somewhere in the DOM, so that the [browser HTML](browser.html#zapi-browser-html) output includes it. */
	action: 'evaluate';
	/** JavaScript code to run. */
	source: string;
} & ZyteActionInput;

export type ZyteGotoInput = {
	/** Navigate to a new page. This action waits until page load event is fired with a default timeout of 30 seconds. */
	action: 'goto';
	/** URL to navigate page to. The url should include scheme */
	url: string;
	options?: ZyteGoToOptionsInput;
} & ZyteActionInput;

export type ZyteHideInput = {
	/** Hide an element. */
	action: 'hide';
	selector: ZyteActionSelectorInput;
} & ZyteActionInput;

export type ZyteHoverInput = {
	/** Hover over a visible element. Elements that are either hidden or not present will cause the action to exit with an error. */
	action: 'hover';
	selector: ZyteActionSelectorInput;
} & ZyteActionInput;

export type ZyteInteractionInput = {
	/** Execute a [browser script](../ide/index.html#creating-a-new-script). */
	action: 'interaction';
	/** Script identifier */
	id: string;
	/** Input arguments */
	args?: Record<string, ZyteJsonValue>;
} & ZyteActionInput;

export type ZyteKeyPressInput = {
	/** Press a key on the keyboard. */
	action: 'keyPress';
	/** Key to press. A single character or special key from the [list of supported keys](../ide/api/index.html#Page.keyPress). Key names are case-sensitive. Only one key can be executed at a time. Key combinations are not supported. */
	key: string;
} & ZyteActionInput;

/** Handle errors encountered while executing a particular action. * continue - When a particular action fails, the action sequence continues, executing the next actions * return - When a particular actions fails, the action sequence stops, not executing any more actions When an action sequence… */
export type ZyteOnErrorInput = 'continue' | 'return';

export type ZyteReloadInput = {
	/** Reload the page. This action waits until page load event is fired with a default timeout of 30 seconds. */
	action: 'reload';
	options?: ZyteGoToOptionsInput;
} & ZyteActionInput;

export type ZyteScrollBottomInput = {
	/** Continuously scroll down the page while it keeps loading more content. The action halts if any of the following conditions are met: - the timeout or the total browser execution time is reached - the page does not load any new content for the duration of maxScrollDelay - maxPageHeight or… */
	action: 'scrollBottom';
	/** Maximum wait time, in seconds. */
	timeout?: number;
	/** The maximum amount of time to wait for each scroll to complete, in seconds. If the page does not not load any content during this time, the action is deemed to have been completed. */
	maxScrollDelay?: number;
	/** Maximum height (in pixels) until which the browser keeps scrolling down the page */
	maxPageHeight?: number;
	/** The maximum number of scrolls to perform. If the page does not yield any fresh content, then the action will finish execution before maxScrollCount is reached. */
	maxScrollCount?: number;
	/** The number of pixels for each scroll. It can be used for gradual scrolling. If it's specified, maxScrollDelay will be used as fixed time waiting instead of waiting for new contents. */
	scrollStep?: number;
} & ZyteActionInput;

export type ZyteScrollToInput = {
	/** Scroll the window to a particular place in the document. To set the target location, use one (and only one) of the following: - `top` and `left`, to set the target coordinates in pixels. - `selector`, to target the center of an HTML element. */
	action: 'scrollTo';
	/** Specifies the number of pixels along the Y axis to scroll the window. */
	top?: number;
	/** Specifies the number of pixels along the X axis to scroll the window. */
	left?: number;
	selector?: ZyteActionSelectorInput & ZyteJsonValue;
} & ZyteActionInput;

export type ZyteSearchKeywordInput = {
	/** Perform keyword search on the page. This action uses website-specific knowledge to find and use a search box. It may not work on some websites. If that’s the case, please [reach out to us](https://support.zyte.com/support/tickets/new). If there is no search box on a page, an error is returned. */
	action: 'searchKeyword';
	/** The keyword to be searched for */
	keyword: string;
} & ZyteActionInput;

export type ZyteSelectInput = {
	/** Pick single or multiple values from a `<select>` element. */
	action: 'select';
	selector: ZyteActionSelectorInput;
	/** Values of options to select. If the `<select>` has the multiple attribute, all values are considered, otherwise only the first one is taken into account. */
	values: Array<string>;
} & ZyteActionInput;

export type ZyteSetLocationInput = {
	/** Configure a physical address on the website. This action uses website-specific knowledge to find and fill a location form. It may not work on some websites. If that’s the case, please [reach out to us](https://support.zyte.com/support/tickets/new). */
	action: 'setLocation';
	address?: ZytePostalAddressInput;
} & ZyteActionInput;

export type ZyteTypeInput = {
	/** Type text into an element. */
	action: 'type';
	selector: ZyteActionSelectorInput;
	/** Text to type into a focused element. To press a special key, use the `keyPress` action instead. */
	text: string;
	/** Time to wait between key presses, in seconds. */
	delay?: number;
} & ZyteActionInput;

export type ZyteWaitForNavigationInput = {
	/** Wait until the page navigates to a new URL or reloads. If `waitForNavigation` is the first action, the specified options will be applied to the initial navigation. Use it if the default timeout of 30 seconds or the default `waitUntil` value (`load`) is not sufficient for the initial navigation.… */
	action: 'waitForNavigation';
	/** Maximum wait time, in seconds. */
	timeout: number;
	/** When to consider that navigation succeeded: - `load` - [load event](https://developer.mozilla.org/en-US/docs/Web/API/Window/load_event), default. - `domcontentloaded` - [DOMContentLoaded event](https://developer.mozilla.org/en-US/docs/Web/API/Window/DOMContentLoaded_event). - `networkidle0` - no… */
	waitUntil?: 'load' | 'domcontentloaded' | 'networkidle0';
} & ZyteActionInput;

export type ZyteWaitForRequestInput = {
	/** Wait until the request to a specific URL has been sent. */
	action: 'waitForRequest';
	urlPattern: ZyteUrlPatternInput;
	urlMatchingOptions?: ZytePatternMatchingOptionsInput;
	timeout?: ZyteActionTimeoutInput;
} & ZyteActionInput;

export type ZyteWaitForResponseInput = {
	/** Wait until the response from a specific URL has been received. */
	action: 'waitForResponse';
	urlPattern: ZyteUrlPatternInput;
	urlMatchingOptions?: ZytePatternMatchingOptionsInput;
	timeout?: ZyteActionTimeoutInput;
} & ZyteActionInput;

export type ZyteWaitForSelectorInput = {
	/** Wait for the selector to appear. If at the moment of calling the method the selector already exists, the action will return immediately. Also, the action will return immediately after the first matching selector appears. For a usage example, see the [web scraping… */
	action: 'waitForSelector';
	selector: ZyteActionSelectorInput;
	timeout?: ZyteActionTimeoutInput;
} & ZyteActionInput;

export type ZyteWaitForTimeoutInput = {
	/** Pause script execution for the given number of seconds before continuing. If the value of timeout is greater than the remaining browser execution time, then this action ends with an error. */
	action: 'waitForTimeout';
	timeout?: ZyteActionTimeoutInput;
} & ZyteActionInput;

/** Returns detailed information about the elapsed time and errors for a particular action. */
export type ZyteActionResult = {
	/** The type of action submitted */
	action?: string | null;
	/** Elapsed time in seconds */
	elapsedTime?: number | null;
	/** Status of execution of a particular action * success - When the action finishes execution successfully without any errors * continued - When the action fails, but the execution of the action sequence is continued * returned - When the action fails and stops execution * notExecuted - When a a… */
	status?: string | null;
	/** Detailed information about the underlying error. */
	error?: string | null;
	/** Messages logged with `console.log()` from [browser scripts](../ide/index.html#zapi-scripts). */
	interactionLogs?: Array<ZyteInteractionLogEntry> | null;
};

/** Additional propertiy or characteristics. * name field contains the property name, * value field contains the property value. ![](../../_static/images/schemas/product_info.png) */
export type ZyteAdditionalProperty = {
	/** Property name. */
	name?: string | null;
	/** Property value. */
	value?: string | null;
};

export type ZyteArticle = {
	/** Article headline or title. */
	headline?: string | null;
	/** Clean text of the article, including sub-headings, with newline separators. */
	articleBody?: string | null;
	/** Simplified and standardized HTML of the article body, including sub-headings, image captions and embedded content (videos, tweets, etc.). */
	articleBodyHtml?: string | null;
	/** A short summary of the article. It can be either human-provided (if available), or auto-generated. */
	description?: string | null;
	/** Publication date. ISO-formatted with 'T' separator, may contain a timezone. If the actual publication date is not found, "dateModified" value is taken. */
	datePublished?: string | null;
	/** Same date as "datePublished", but before parsing/normalization, i.e. as it appears on the website. */
	datePublishedRaw?: string | null;
	/** The date when the article was most recently modified. ISO-formatted with 'T' separator, may contain a timezone. */
	dateModified?: string | null;
	/** Same date as "dateModified", but before parsing/normalization, i.e. as it appears on the website. */
	dateModifiedRaw?: string | null;
	/** Authors of the article. */
	authors?: Array<ZyteAuthor> | null;
	/** Language of the article, as an ISO 639-1 language code. Example: "en". Sometimes article language is not the same as the web page overall language; to get the detected web page languages, see "webPageInfo". */
	inLanguage?: string | null;
	/** A list of breadcrumbs (a specific navigation element) with optional `name` and `url`. */
	breadcrumbs?: Array<ZyteBreadcrumb> | null;
	/** The main image of the item. */
	mainImage?: ZyteImage | null;
	/** All images of the item (may include the main image). */
	images?: Array<ZyteImage> | null;
	/** A list of all videos inside the article body. */
	videos?: Array<{
		/** Absolute URL of the video. */
		url?: string | null;
	}> | null;
	/** A list of all audios inside the article body. */
	audios?: Array<{
		/** Absolute URL of the audio. */
		url?: string | null;
	}> | null;
	/** URL of a page where this article was extracted. */
	url?: string | null;
	/** Canonical URL of the article, if available. */
	canonicalUrl?: string | null;
	metadata?: ZyteSchemasMetadata | null;
};

export type ZyteArticleList = {
	/** List of articles available on this page. */
	articles?: Array<{
		/** URL of a detailed article page. Pass this URL with "article: true" in the request to extract detailed information about the article. */
		url?: string | null;
		/** Article headline or title. */
		headline?: string | null;
		/** Text of the article as it appears on the list page, including sub-headings, with newline separators. */
		articleBody?: string | null;
		/** Publication date. ISO-formatted with 'T' separator, may contain a timezone. */
		datePublished?: string | null;
		/** Same date as "datePublished", but before parsing/normalization, i.e. as it appears on the website. */
		datePublishedRaw?: string | null;
		/** Authors of the article. */
		authors?: Array<ZyteAuthor> | null;
		/** Language of the article, as an ISO 639-1 language code. Example: "en". Sometimes article language is not the same as the web page overall language; to get the detected web page languages, see "webPageInfo". */
		inLanguage?: string | null;
		/** The main image of the item. */
		mainImage?: ZyteImage | null;
		/** All images of the item (may include the main image). */
		images?: Array<ZyteImage> | null;
		metadata?: ZyteMetadataListItem | null;
	}> | null;
	/** URL of a page where this article list was extracted. */
	url?: string | null;
	metadata?: ZyteMetadataList | null;
};

export type ZyteArticleNavigation = {
	nextPage?: ZytePaginationNext | null;
	pageNumber?: ZytePageNumber | null;
	/** List of articles available on this page. */
	items?: Array<{
		/** URL of a detailed article page. Pass this URL with "article: true" in the request to extract detailed information about the article. */
		url?: string | null;
		/** The name of the article or article link text. */
		name?: string | null;
		/** Publication date. ISO-formatted with 'T' separator, may contain a timezone. */
		datePublished?: string | null;
		/** Same date as "datePublished", but before parsing/normalization, i.e. as it appears on the website. */
		datePublishedRaw?: string | null;
		metadata?: ZyteMetadataListItem | null;
	}> | null;
	/** URL of a page containing the list of articles. */
	url?: string | null;
	metadata?: ZyteMetadataList | null;
};

/** Author of the article. */
export type ZyteAuthor = {
	/** Full name of the author, e.g. "Alice". */
	name?: string | null;
	/** Text from which this author name was extracted, e.g. "Alice and Bob". */
	nameRaw?: string | null;
};

/** Availability, as a string. Allowed values: * `"InStock"` - includes limited availability, presale, preorder, and in-store only. * `"OutOfStock"` - includes discontinued and sold out. */
export type ZyteAvailability = string;

/** Breadcrumb item (a specific navigation element) with optional `name` and `url`. */
export type ZyteBreadcrumb = {
	/** Text of the breadcrumb, as it appears on the website. */
	name?: string | null;
	/** Absolute URL of the breadcrumb. */
	url?: string | null;
};

/** Canonical URL of the product, if available. */
export type ZyteCanonicalUrl = string;

export type ZyteCapturedResponse = {
	/** Exit status of the network capture. If `interceptionStatus.status` is `error`, `httpResponseBody` is not delivered. Possible causes of error include all matching responses exceeding the maximum total body size of 5 MiB. */
	interceptionStatus?: {
		status?: string | null;
		/** Error message. This field is only present if `interceptionStatus.status` is `error`. */
		error?: string | null;
	} | null;
	/** HTTP status code of the captured response. */
	statusCode?: number | null;
	/** [Base64](https://en.wikipedia.org/wiki/Base64)-encoded body of the captured response. To get this response field, set the [networkCapture[].httpResponseBody](#operation/extract/request/networkCapture.httpResponseBody) request field to `true`. */
	httpResponseBody?: string | null;
	/** Captured response URL. */
	url?: string | null;
	/** Captured response headers. */
	headers?: Record<string, ZyteJsonValue> | null;
	filter?: ZyteNetworkCaptureFilter | null;
	/** Captured request that got the captured response. */
	request?: {
		/** URL of the captured request. */
		url?: string | null;
		/** Headers of the captured request. */
		headers?: Record<string, ZyteJsonValue> | null;
		/** HTTP method of the captured request. */
		method?: string | null;
		/** Body of the captured request, if any. */
		body?: string | null;
	} | null;
};

/** Color of the product. */
export type ZyteColor = string;

export type ZyteCookie = {
	/** Cookie name */
	name?: string | null;
	/** Cookie value */
	value?: string | null;
	/** Domain the cookie belongs to */
	domain?: string | null;
	/** Path the cookie belongs to */
	path?: string | null;
	/** Unix time in seconds. */
	expires?: number | null;
	httpOnly?: boolean | null;
	secure?: boolean | null;
	sameSite?: string | null;
};

/** The ISO 4217 standard of the currency in which the price is in. */
export type ZyteCurrency = string;

/** The currency as given on the website, without extra normalization (for example, both "$" and "USD" are possible currencies). */
export type ZyteCurrencyRaw = string;

/** The timestamp at which the data was downloaded. Timezone: UTC. Format: ISO 8601 format: "YYYY-MM-DDThh:mm:ssZ" */
export type ZyteDateDownloaded = string;

export type ZyteForumThread = {
	/** Topic that is discussed on the page. */
	topic?: {
		/** Name of the topic. */
		name?: string | null;
	} | null;
	/** List of posts available on this page, including the first or top post. */
	posts?: Array<{
		/** Text of the post. */
		text?: string | null;
		/** Publication date. ISO-formatted with 'T' separator, may contain a timezone. */
		datePublished?: string | null;
		/** Same date as "datePublished", but before parsing/normalization, i.e. as it appears on the website. */
		datePublishedRaw?: string | null;
		/** Details of reactions to this post. */
		reactions?: {
			/** Number of up-votes or likes/stars received by the post. */
			likes?: number | null;
			/** Number of replies received by the post. */
			replies?: number | null;
		} | null;
		metadata?: ZyteMetadataListItem | null;
	}> | null;
	/** URL of a page where this forum post list was extracted. */
	url?: string | null;
	metadata?: ZyteMetadataList | null;
};

/** Standardized GTIN product identifier which is unique for a product across different sellers. */
export type ZyteGtin = {
	/** `gtin14` corresponds to former names *EAN/UCC-14*, *SCC-14*, *DUN-14*, *UPC Case Code*, *UPC Shipping Container Code*. `gtin13` also includes the *jan* (japanese article number). */
	type?: string | null;
	/** The GTIN value as a string. */
	value?: string | null;
};

/** A header name and value. */
export type ZyteHTTPHeader = {
	/** The name of the header */
	name?: string | null;
	/** The value of the header */
	value?: string | null;
};

/** Image. */
export type ZyteImage = {
	/** URL of an image. */
	url?: string | null;
};

/** Interaction log entry */
export type ZyteInteractionLogEntry = {
	/** The ISO 8601 format of the time */
	time?: string | null;
	/** The log level */
	level?: string | null;
	/** The log message */
	message?: string | null;
};

export type ZyteJobPosting = {
	/** The title of the job. */
	jobTitle?: string | null;
	/** Publication date of the job posting. ISO-formatted with 'T' separator, may contain a timezone. */
	datePublished?: string | null;
	/** Same date as 'datePublished', but before parsing/normalization, i.e. as it appears on the website. */
	datePublishedRaw?: string | null;
	/** The date after which the job posting is not valid, e.g. the end of an offer. ISO-formatted with ‘T’ separator, may contain a timezone. */
	validThrough?: string | null;
	/** A description of the job posting including sub-headings, with newline separators. */
	description?: string | null;
	/** Simplified HTML of the description, including sub-headings, image captions and embedded content. */
	descriptionHtml?: string | null;
	/** Type of employment (e.g. full-time, part-time, contract, temporary, seasonal, internship). */
	employmentType?: string | null;
	/** Information about the organization offering the job position. */
	hiringOrganization?: {
		/** Name of the organization. */
		name?: string | null;
	} | null;
	/** The base salary of the job or of an employee in the proposed role. */
	baseSalary?: {
		/** Salary amount as it appears on the website. */
		raw?: string | null;
		/** The maximum value of the base salary as a number string. In case of only one value given for the salary instead of a range, valueMax is used to represent it. */
		valueMax?: string | null;
		/** Currency associated with the salary amount. ISO 4217 standard. */
		currency?: string | null;
		/** Currency associated with the salary amount, without normalization. */
		currencyRaw?: string | null;
	} | null;
	/** A (typically single) geographic location associated with the job position. */
	jobLocation?: {
		/** Job location as it appears on the website. */
		raw?: string | null;
	} | null;
	/** URL of a page where this job posting was extracted. */
	url?: string | null;
	metadata?: ZyteSchemasMetadata | null;
};

export type ZyteJobPostingNavigation = {
	nextPage?: ZytePaginationNext | null;
	pageNumber?: ZytePageNumber | null;
	/** List of job postings available on this page. */
	items?: Array<{
		/** URL of a detailed job posting page. Pass this URL with "jobPosting: true" in the request to extract detailed information about the job posting. */
		url?: string | null;
		/** The name of the job posting or job posting link text. */
		name?: string | null;
		metadata?: ZyteMetadataListItem | null;
	}> | null;
	/** URL a of page. */
	url?: string | null;
	metadata?: ZyteMetadataList | null;
};

/** Metadata. */
export type ZyteMetadata = {
	/** Search query as seen in the webpage. */
	displayedQuery?: string | null;
	/** Search query as specified in the input URL. */
	searchedQuery?: string | null;
	/** Total number of organic results reported by the search engine. */
	totalOrganicResults?: number | null;
	/** The timestamp at which the data was downloaded. Timezone: UTC. Format: ISO 8601 format: "YYYY-MM-DDThh:mm:ssZ" */
	dateDownloaded?: string | null;
};

/** Top-level metadata for list data types. */
export type ZyteMetadataList = {
	dateDownloaded?: ZyteDateDownloaded | null;
};

/** Item-level metadata for list data types. */
export type ZyteMetadataListItem = {
	/** Probability that extracted item in a list is a valid item. Items which are unlikely to be valid are not returned, so normally no extra thresholding is needed for list items. This probability is not calibrated. */
	probability?: number | null;
};

/** The Manufacturer Part Number (MPN) of the product. It is issued by the manufacturer, and is the same across different e-commerce websites. */
export type ZyteMpn = string;

/** The name of the product. */
export type ZyteName = string;

export type ZyteNavigationRequest = {
	/** URL of the item. */
	url?: string | null;
	/** The name or link text of the item. */
	name?: string | null;
	/** HTTP method associated with the navigation request for product, subcategory */
	method?: string | null;
	/** List of headers associated with the request. */
	headers?: Array<{
		/** Header name. */
		name?: string | null;
		/** Header value. */
		value?: string | null;
	}> | null;
	/** Base64-encoded body of the request. */
	body?: string | null;
	metadata?: ZyteMetadataListItem | null;
};

/** Filter defined in the [networkCapture](#operation/extract/request/networkCapture) request field that matched the captured response. */
export type ZyteNetworkCaptureFilter = {
	filterType?: string | null;
	/** Set to `true` to get the body of the captured response in the [networkCapture[].httpResponseBody](#operation/extract/response/200/networkCapture.httpResponseBody) response field. */
	httpResponseBody?: boolean | null;
};

export type ZyteOrganicResult = {
	/** Result excerpt. */
	description?: string | null;
	/** Result title. */
	name?: string | null;
	url?: ZyteOrganicResultURL | null;
	/** Result position among organic results in the search page. The first result of a search page is always 1, regardless of the value of [serp.pageNumber](#operation/extract/response/200/serp.pageNumber). */
	rank?: number | null;
	/** Extra information present in serp result */
	displayedUrlText?: string | null;
};

/** Result URL. */
export type ZyteOrganicResultURL = string;

export type ZytePageContent = {
	/** A list of breadcrumbs (a specific navigation element). */
	breadcrumbs?: Array<ZyteBreadcrumb> | null;
	/** A page headline. */
	headline?: string | null;
	/** A page title extracted from the `<title>` tag of the page. */
	title?: string | null;
	/** Text of the primary content of the page. It does not include navigation elements (headers, footers, sidebars or pagination links). */
	itemMain?: string | null;
	/** XPath for `itemMain`. It is an XPath 1.0 expression that points to the smallest HTML element that contains all of `itemMain`. The expression may only work with an HTML5-compliant parser. */
	itemMainXPath?: string | null;
	/** Navigation items from the header. They are typically for site-wide navigation, not page-specific. */
	navigationHeader?: Array<{
		/** URL. */
		url?: string | null;
		/** Name. */
		name?: string | null;
	}> | null;
	/** Navigation items from the footer. They are typically for site-wide navigation, not page-specific. */
	navigationFooter?: Array<{
		/** URL. */
		url?: string | null;
		/** Name. */
		name?: string | null;
	}> | null;
	/** Navigation items from the sidebars. They are typically for site-wide navigation, not page-specific. */
	navigationSidebar?: Array<{
		/** URL. */
		url?: string | null;
		/** Name. */
		name?: string | null;
	}> | null;
	/** Pagination items. Items to navigate content pages, either relative to the current page (e.g. current, next, previous) or absolute (e.g. first, last, specific page number). */
	pagination?: Array<{
		/** URL. */
		url?: string | null;
		/** Name. */
		name?: string | null;
	}> | null;
	nextPage?: ZytePaginationNext | null;
	/** URL of the page. */
	url?: string | null;
	/** Canonical URL of the page, if available. */
	canonicalUrl?: string | null;
	metadata?: ZyteSchemasMetadata | null;
};

/** Integer describing the current page number. Starts at 1. */
export type ZytePageNumber = number;

/** A link to the next page in the list. */
export type ZytePaginationNext = {
	/** URL of the next page in the list. */
	url?: string | null;
	/** Text of the link to the next page, if available. */
	name?: string | null;
};

/** The price at which the product is being offered. If there is only one price associated with the offer, it is returned in this field. */
export type ZytePrice = string;

export type ZyteProduct = {
	name?: ZyteName | null;
	price?: ZytePrice | null;
	currency?: ZyteCurrency | null;
	currencyRaw?: ZyteCurrencyRaw | null;
	regularPrice?: ZyteRegularPrice | null;
	availability?: ZyteAvailability | null;
	sku?: ZyteSku | null;
	mpn?: ZyteMpn | null;
	/** Standardized GTIN product identifier which is unique for a product across different sellers. */
	gtin?: Array<ZyteGtin> | null;
	/** Brand or manufacturer of the product. */
	brand?: {
		/** Name of the brand. */
		name?: string | null;
	} | null;
	/** A list of breadcrumbs (a specific navigation element) with optional `name` and `url`. */
	breadcrumbs?: Array<ZyteBreadcrumb> | null;
	/** The main image of the item. */
	mainImage?: ZyteImage | null;
	/** All images of the item (may include the main image). */
	images?: Array<ZyteImage> | null;
	/** Description of the product. */
	description?: string | null;
	/** Simplified HTML of the description, including sub-headings, image captions and embedded content. */
	descriptionHtml?: string | null;
	/** The overall rating, based on a collection of reviews or ratings. ![](../../_static/images/schemas/rating.png) */
	aggregateRating?: {
		/** The average rating value. */
		ratingValue?: number | null;
		/** The highest value allowed in this rating system. */
		bestRating?: number | null;
		/** The total number of reviews or ratings for the product. */
		reviewCount?: number | null;
	} | null;
	color?: ZyteColor | null;
	size?: ZyteSize | null;
	weight?: ZyteWeight | null;
	/** The materials from which the product is made. Contains all product materials on the page. */
	material?: string | null;
	style?: ZyteStyle | null;
	/** A list of properties or characteristics. * name field contains the property name, * value field contains the property value. ![](../../_static/images/schemas/product_info.png) */
	additionalProperties?: Array<ZyteAdditionalProperty> | null;
	/** A list of features of the Product. The features of a Product can be found generally on the product page arranged in a list, which is usually bulleted. */
	features?: Array<string> | null;
	url?: ZyteUrl | null;
	canonicalUrl?: ZyteCanonicalUrl | null;
	metadata?: ZyteSchemasMetadata | null;
	/** Array of product variants, using the same Product schema. Represents extra information available about the variants of a product. All variants are included into this array, including the variant shown on the page. If some field in this array is empty, it means that either the value is the same… */
	variants?: Array<{
		name?: ZyteName | null;
		price?: ZytePrice | null;
		currency?: ZyteCurrency | null;
		currencyRaw?: ZyteCurrencyRaw | null;
		regularPrice?: ZyteRegularPrice | null;
		availability?: ZyteAvailability | null;
		sku?: ZyteSku | null;
		mpn?: ZyteMpn | null;
		/** Standardized GTIN product identifier which is unique for a product across different sellers. */
		gtin?: Array<ZyteGtin> | null;
		/** The main image of the item. */
		mainImage?: ZyteImage | null;
		/** All images of the item (may include the main image). */
		images?: Array<ZyteImage> | null;
		color?: ZyteColor | null;
		size?: ZyteSize | null;
		style?: ZyteStyle | null;
		/** A list of properties or characteristics. * name field contains the property name, * value field contains the property value. ![](../../_static/images/schemas/product_info.png) */
		additionalProperties?: Array<ZyteAdditionalProperty> | null;
		url?: ZyteUrl | null;
		canonicalUrl?: ZyteCanonicalUrl | null;
	}> | null;
};

export type ZyteProductList = {
	/** A list of breadcrumbs (a specific navigation element) with optional `name` and `url`. */
	breadcrumbs?: Array<ZyteBreadcrumb> | null;
	/** List of products available on this page. */
	products?: Array<{
		/** URL of a detailed product page. Pass this URL with "product: true" in the request to extract detailed information about the product. */
		url?: string | null;
		/** The name of the product. */
		name?: string | null;
		price?: ZytePrice | null;
		currencyRaw?: ZyteCurrencyRaw | null;
		currency?: ZyteCurrency | null;
		regularPrice?: ZyteRegularPrice | null;
		/** The main image of the item. */
		mainImage?: ZyteImage | null;
		metadata?: ZyteMetadataListItem | null;
	}> | null;
	/** URL of a page where this product list was extracted. */
	url?: string | null;
	metadata?: ZyteMetadataList | null;
	/** Name of the category in which the listed products are. */
	categoryName?: string | null;
};

export type ZyteProductNavigation = {
	/** Name of the category in which the listed products are found. */
	categoryName?: string | null;
	nextPage?: ZytePaginationNext | null;
	pageNumber?: ZytePageNumber | null;
	/** List of products available on this page. */
	items?: Array<ZyteNavigationRequest> | null;
	/** List of subcategory links found on this page. */
	subCategories?: Array<ZyteNavigationRequest> | null;
	/** URL of the page. */
	url?: string | null;
	metadata?: ZyteMetadataList | null;
};

/** The price before any discount or special offer. */
export type ZyteRegularPrice = string;

export type ZyteResponse200 = {
	/** URL the data was extracted from. Could be different from the input URL in case of [redirection](http.html#zapi-redirection). See also: [statusCode](#operation/extract/response/200/statusCode). */
	url?: string | null;
	/** The HTTP status code retrieved from the target page. If [redirection is followed](http.html#zapi-redirection), this is the status code of the response *after* redirection. See also: [url](#operation/extract/response/200/url). */
	statusCode?: number | null;
	/** [Base64-encoded](https://en.wikipedia.org/wiki/Base64) HTTP response body. To get this response field, set the [httpResponseBody](#operation/extract/request/httpResponseBody) request field to `true`. Unlike [browserHtml](#operation/extract/response/200/browserHtml), this field supports binary… */
	httpResponseBody?: string | null;
	/** HTTP response headers. To get this response field, set the [httpResponseHeaders](#operation/extract/request/httpResponseHeaders) request field to `true`. The `Content-Encoding` header value (e.g. `gzip`, `br`, etc.) should not be used to decompress… */
	httpResponseHeaders?: Array<ZyteHTTPHeader> | null;
	/** [Browser HTML](browser.html#zapi-browser-html). To get this response field, set the [browserHtml](#operation/extract/request/browserHtml) request field to `true`. Browser HTML does not include the contents of [iframes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) or the… */
	browserHtml?: string | null;
	/** The page as Markdown. To get this response field, set the [markdown](#operation/extract/request/markdown) request field to `true`. Headings, paragraphs, lists, tables, links and images are kept, and link and image URLs are absolute. Text content other than HTML, such as JSON, XML or plain text,… */
	markdown?: string | null;
	session?: ZyteSession | null;
	/** [Base64-encoded](https://en.wikipedia.org/wiki/Base64) page screenshot file data. To get this response field, set the [screenshot](#operation/extract/request/screenshot) request field to `true`. [screenshotOptions.format](#operation/extract/request/screenshotOptions) determines the file format… */
	screenshot?: string | null;
	article?: (ZyteArticle & ZyteJsonValue) | null;
	articleList?: (ZyteArticleList & ZyteJsonValue) | null;
	articleNavigation?: (ZyteArticleNavigation & ZyteJsonValue) | null;
	forumThread?: (ZyteForumThread & ZyteJsonValue) | null;
	jobPosting?: (ZyteJobPosting & ZyteJsonValue) | null;
	jobPostingNavigation?: (ZyteJobPostingNavigation & ZyteJsonValue) | null;
	pageContent?: (ZytePageContent & ZyteJsonValue) | null;
	product?: (ZyteProduct & ZyteJsonValue) | null;
	productList?: (ZyteProductList & ZyteJsonValue) | null;
	productNavigation?: (ZyteProductNavigation & ZyteJsonValue) | null;
	customAttributes?: {
		/** Values of extracted custom attributes, extracted according to the requested [customAttributes](#operation/extract/request/customAttributes) schema. */
		values?: Record<string, ZyteJsonValue> | null;
		metadata?: {
			/** Total number of used input tokens, excluding our internal fixed prompt with the LLM instruction. */
			inputTokens?: number | null;
			/** Total number of used output tokens. */
			outputTokens?: number | null;
			/** Total number of input tokens used for the text of the web page, excluding the schema and our internal fixed prompt with the LLM instruction. Already included in the [customAttributes.metadata.inputTokens](#operation/extract/response/200/customAttributes.metadata.inputTokens) field. */
			textInputTokens?: number | null;
			/** textInputTokens before the text was truncated to fit into the input limits, either set via [customAttributesOptions.maxInputTokens](#operation/extract/request/customAttributesOptions.maxInputTokens) or due to the model limitation returned in… */
			textInputTokensBeforeTruncation?: number | null;
			/** Maximum number of allowed input tokens for the model. */
			maxInputTokens?: number | null;
			/** A list of all attributes dropped from the output due to a risk of PII (Personally Identifiable Information) extraction. */
			excludedPIIAttributes?: Array<string> | null;
			/** * The ``extraction/unparsable-response`` error is given when the LLM response could not be parsed or recovered. If this error happens, we suggest simplifying the task or reducing the number of attributes. * The ``extraction/schema-size-exceeded`` error is given when the schema did not fit into… */
			error?: string | null;
		} | null;
	} | null;
	/** Arbitrary data set on the [echoData](#operation/extract/request/echoData) request field. [See an example](features.html#zapi-metadata). */
	echoData?: Record<string, ZyteJsonValue> | null;
	/** [Scrapy Cloud](../../scrapy-cloud/get-started.html) job ID set on the [jobId](#operation/extract/request/jobId) request field. [See an example](features.html#zapi-metadata). */
	jobId?: string | null;
	/** Debug information about the execution of the action sequence set in the [actions](#operation/extract/request/actions) request field. Action order in the response always matches that of the request. */
	actions?: Array<ZyteActionResult> | null;
	/** List of cookies set during the request. To get this response field, set the [responseCookies](#operation/extract/request/responseCookies) request field to `true`. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
	responseCookies?: Array<ZyteCookie> | null;
	/** Responses captured by filters specified in the [networkCapture](#operation/extract/request/networkCapture) request parameter. */
	networkCapture?: Array<ZyteCapturedResponse> | null;
	serp?: ZyteSerp | null;
};

/** Search URL. Should match [url](#operation/extract/response/200/url). */
export type ZyteSearchURL = string;

export type ZyteSerp = {
	organicResults?: Array<ZyteOrganicResult> | null;
	url?: ZyteSearchURL | null;
	/** Current page number */
	pageNumber?: number | null;
	metadata?: ZyteMetadata | null;
};

/** Parameters to create or reuse a [client-managed session](features.html#client-managed-sessions). If `id` does not match one of your running sessions, a new session is created with that session ID. Otherwise, the matching running session is reused. Client-managed sessions may expire due to any of… */
export type ZyteSession = {
	/** User-defined session ID. It must be a [version 4 UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier#Version_4_(random)), i.e. a randomly-generated UUID. */
	id?: string | null;
};

/** A standardized size of a product, specified through a simple textual string (for example "XL", "32Wx34L"). A single product dimension (height, width) is not considered as the size. */
export type ZyteSize = string;

/** The Stock Keeping Unit (SKU), i.e. a merchant-specific identifier for the product - identifier assigned by the seller. ![](../../_static/images/schemas/sku.png) */
export type ZyteSku = string;

/** Style of the product. It can also be referred as pattern/finish on the product page. Example values: "Polka dots", "Striped", "Nickel finish with Translucent glass", etc. */
export type ZyteStyle = string;

/** URL of a page where this product was extracted. */
export type ZyteUrl = string;

export type ZyteWeight = {
	/** A weight value expressed as a floating point number. */
	value?: number | null;
	/** A normalized unit of weight, like kilogram / ounce / pound and others. */
	unit?: string | null;
	/** A unit of weight without normalization - how it was extracted from the page. Normalized version of the rawUnit is in 'unit' attribute. */
	rawUnit?: string | null;
};

/** Extracted item metadata for single-item data types. */
export type ZyteSchemasMetadata = {
	/** Probability that extracted item is of requested data type. It is closer to 0 in case this page does not contain requested data type. For example, when single product extraction is requested with "product: true", but a page does not contain a product, probability would be close to 0. If an item… */
	probability?: number | null;
	dateDownloaded?: ZyteDateDownloaded | null;
};

export type ZyteOperationInputs = {
	'articleLists.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for articleList extraction. */
		articleListOptions?: ZyteExtractionOptionsInput;
	};
	'articleNavigation.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for articleNavigation extraction. */
		articleNavigationOptions?: ZyteExtractionOptionsInput;
	};
	'articles.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for article extraction. */
		articleOptions?: ZyteExtractionOptionsInput;
	};
	'extract.run': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		requestHeaders?: ZyteRequestHeadersInput;
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Request [HTTP method](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods). Can only be used in combination with [httpResponseBody](#operation/extract/request/httpResponseBody). [See an example](http.html#zapi-set-method). See also:… */
		httpRequestMethod?:
			| 'GET'
			| 'POST'
			| 'PUT'
			| 'DELETE'
			| 'OPTIONS'
			| 'TRACE'
			| 'PATCH'
			| 'HEAD';
		/** [Base64](https://en.wikipedia.org/wiki/Base64)-encoded data to send as request body. Can only be used in combination with [httpResponseBody](#operation/extract/request/httpResponseBody). It usually needs to be used in combination with… */
		httpRequestBody?: string;
		/** UTF-8 text to send as request body. Can only be used in combination with [httpResponseBody](#operation/extract/request/httpResponseBody). It usually needs to be used in combination with [httpRequestMethod](#operation/extract/request/httpRequestMethod). If you need to send a binary or non-UTF-8… */
		httpRequestText?: string;
		/** HTTP request headers. Can only be used in combination with [httpResponseBody](#operation/extract/request/httpResponseBody). To set headers with other outputs, see [requestHeaders](#operation/extract/request/requestHeaders). Setting HTTP request headers has some caveats: - Zyte API sends some… */
		customHttpRequestHeaders?: Array<ZyteCustomHttpRequestHeaderInput>;
		/** Set to `true` to get the HTTP response body in the [httpResponseBody](#operation/extract/response/200/httpResponseBody) response field. This field is not compatible with [browser automation](browser.html). [See an example](http.html#example-httpresponsebody). See also:… */
		httpResponseBody?: boolean;
		/** Set to `true` to get the HTTP response headers in the [httpResponseHeaders](#operation/extract/response/200/httpResponseHeaders) response field. [See an example](features.html#zapi-headers). See also: [customHttpRequestHeaders](#operation/extract/request/customHttpRequestHeaders),… */
		httpResponseHeaders?: boolean;
		/** Set to `true` to get the [browser HTML](browser.html#zapi-browser-html) in the [browserHtml](#operation/extract/response/200/browserHtml) response field. This field is not compatible with [HTTP requests](http.html). If you use [actions](#operation/extract/request/actions), the browser HTML is… */
		browserHtml?: boolean;
		/** Set to `true` to get a page screenshot in the [screenshot](#operation/extract/response/200/screenshot) response field. This field is not compatible with [HTTP requests](http.html). To adjust the screenshot contents you can use [screenshotOptions](#operation/extract/request/screenshotOptions) and… */
		screenshot?: boolean;
		screenshotOptions?: ZyteScreenshotOptionsInput;
		extractFrom?: ZyteExtractFromInput;
		/** Set to `true` to get article data in the [article](#operation/extract/response/200/article) response field. The target page should only contain a single article, such as a blog post or a news article. For pages with multiple articles consider using… */
		article?: boolean;
		/** Additional options for article extraction. */
		articleOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get article list data in the [articleList](#operation/extract/response/200/articleList) response field. The target page should contain multiple articles, usually as links or short snippets. Examples of such pages are main or category pages of news sites, main pages of blogs… */
		articleList?: boolean;
		/** Additional options for articleList extraction. */
		articleListOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get article navigation data in the [articleNavigation](#operation/extract/response/200/articleNavigation) response field. The target page should contain multiple articles and/or subcategories that can be followed. Article navigation data is especially useful for implementing… */
		articleNavigation?: boolean;
		/** Additional options for articleNavigation extraction. */
		articleNavigationOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get forum threads data in the [forumThread](#operation/extract/response/200/forumThread) response field. The target page should contain an individual forum thread page on a forum website. To combine this field with [HTTP requests](http.html), set… */
		forumThread?: boolean;
		/** Additional options for forumThread extraction. */
		forumThreadOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get job posting data in the [jobPosting](#operation/extract/response/200/jobPosting) response field. The target page should contain individual job posting page on a company website or on a job website. To combine this field with [HTTP requests](http.html), set… */
		jobPosting?: boolean;
		/** Additional options for jobPosting extraction. */
		jobPostingOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get job posting navigation data in the [jobPostingNavigation](#operation/extract/response/200/jobPostingNavigation) response field. The target page should contain multiple job postings and/or subcategories that can be followed. Job posting navigation data is especially useful… */
		jobPostingNavigation?: boolean;
		/** Additional options for jobPostingNavigation extraction. */
		jobPostingNavigationOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get page content data in the [pageContent](#operation/extract/response/200/pageContent) response field. The target page can contain any type of data. Page content data is especially useful for understanding the layout and hierarchy of information on a page, enabling advanced… */
		pageContent?: boolean;
		/** Additional options for pageContent extraction. */
		pageContentOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get the page as Markdown in the [markdown](#operation/extract/response/200/markdown) response field. By default the Markdown covers the main content of the page only and is produced from the [httpResponseBody](#operation/extract/request/httpResponseBody). Use… */
		markdown?: boolean;
		/** Additional options for the Markdown output. */
		markdownOptions?: {
			/** [extractFrom](#operation/extract/request/extractFrom) override for the Markdown output only. It must match the source used by any automatic extraction type requested alongside. */
			extractFrom?: ZyteExtractFromInput;
			/** `mainContent` converts the primary content of the page only, the same region [pageContent.itemMain](#operation/extract/response/200/pageContent) covers; site navigation, headers, footers and sidebars are left out. When no main content can be identified, the full page is returned instead.… */
			scope?: 'mainContent' | 'fullPage';
		};
		/** Set to `true` to get product data in the [product](#operation/extract/response/200/product) response field. The target page should only contain a single product. For pages with multiple products consider using [productList](#operation/extract/request/productList) instead. To combine this field… */
		product?: boolean;
		/** Additional options for product extraction. */
		productOptions?: {
			/** [extractFrom](#operation/extract/request/extractFrom) override for this particular extraction type. Using [extractFrom](#operation/extract/request/extractFrom) instead is recommended. */
			extractFrom?: ZyteExtractFromInput;
			/** Model version to use for product extraction. If not specified, the "2024-09-16" version is used. Available product models: - "2024-02-01" - "2024-09-16" See [Model pinning](extract/index.html#model-pinning). */
			model?: '2024-02-01' | '2024-09-16';
		};
		/** Set to `true` to get product list data in the [productList](#operation/extract/response/200/productList) response field. The target page should contain a list or a grid of products. Product list data is especially useful to get basic information about products on a website using a smaller number… */
		productList?: boolean;
		/** Additional options for productList extraction. */
		productListOptions?: ZyteExtractionOptionsInput;
		/** Set to `true` to get product navigation data in the [productNavigation](#operation/extract/response/200/productNavigation) response field. The target page should contain multiple products and/or subcategories that can be followed. Product navigation data is especially useful for implementing… */
		productNavigation?: boolean;
		/** Additional options for productNavigation extraction. */
		productNavigationOptions?: ZyteExtractionOptionsInput;
		/** Schema of the custom attributes to extract. This is a subset of the OpenAPI specification, using JSON syntax. Zyte custom attributes extraction uses a Large Language Model (LLM) operated by Zyte to obtain any structured data specified by this schema from any unstructured web page. This allows to… */
		customAttributes?: Record<string, ZyteCustomAttributeInput> | null;
		/** Additional options for custom attributes extraction. */
		customAttributesOptions?: {
			/** Limit on the number of input tokens for custom attribute extraction. This includes the schema as well, but not our internal fixed prompt with the LLM instruction. When the number of tokens for schema and page text is above the specified maxInputTokens, we truncate the page text to fit in… */
			maxInputTokens?: number;
			/** Limit on the number of output tokens for extracted custom attributes. This field can be set to limit the extraction cost, but may result in quality degradation. See an example of token counting in the [maxInputTokens](#operation/extract/request/customAttributesOptions.maxInputTokens) field above. */
			maxOutputTokens?: number;
		};
		geolocation?: ZyteCountryCodeInput;
		/** Forces JavaScript execution on a [browser request](browser.html) to be enabled (`true`) or disabled (`false`). By default Zyte API enables or disables JavaScript execution for a request depending on which option makes it easier to avoid bans. Use this request field to override that choice.… */
		javascript?: boolean;
		actions?: ZyteActionSequenceInput;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		viewport?: ZyteViewportInput;
		/** Whether to follow [HTTP redirection](https://developer.mozilla.org/en-US/docs/Web/HTTP/Redirections) or not. Only supported in [HTTP requests](http.html#zapi-http-redirection), [browser requests always follow redirection](browser.html#zapi-browser-redirection). */
		followRedirect?: boolean;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		session?: ZyteSessionInput;
		networkCapture?: ZyteNetworkCaptureFilterSequenceInput;
		/** Type of device to emulate during your request. A desktop device is emulated by default. Can only be used in combination with [httpResponseBody](#operation/extract/request/httpResponseBody). */
		device?: 'desktop' | 'mobile';
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		/** Set to `true` to get the data of a search engine results page (SERP) in the [serp](#operation/extract/response/200/serp) response field. The [target URL](#operation/extract/request/url) should be a search engine URL. Currently, you cannot combine this field with any other request fields besides… */
		serp?: boolean;
		serpOptions?: ZyteSerpOptionsInput;
		/** Whether to add the content of [iframes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) into [browserHtml](#operation/extract/response/200/browserHtml). Note that iframes are visible in screenshots even if this is set to `false`. See also:… */
		includeIframes?: boolean;
	};
	'forumThreads.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for forumThread extraction. */
		forumThreadOptions?: ZyteExtractionOptionsInput;
	};
	'jobPostingNavigation.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for jobPostingNavigation extraction. */
		jobPostingNavigationOptions?: ZyteExtractionOptionsInput;
	};
	'jobPostings.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for jobPosting extraction. */
		jobPostingOptions?: ZyteExtractionOptionsInput;
	};
	'pageContent.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for pageContent extraction. */
		pageContentOptions?: ZyteExtractionOptionsInput;
	};
	'pages.getBrowserHtml': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		requestHeaders?: ZyteRequestHeadersInput;
		/** Forces JavaScript execution on a [browser request](browser.html) to be enabled (`true`) or disabled (`false`). By default Zyte API enables or disables JavaScript execution for a request depending on which option makes it easier to avoid bans. Use this request field to override that choice.… */
		javascript?: boolean;
		viewport?: ZyteViewportInput;
		/** Whether to add the content of [iframes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) into [browserHtml](#operation/extract/response/200/browserHtml). Note that iframes are visible in screenshots even if this is set to `false`. See also:… */
		includeIframes?: boolean;
	};
	'pages.getHttpResponse': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		/** Type of device to emulate during your request. A desktop device is emulated by default. Can only be used in combination with [httpResponseBody](#operation/extract/request/httpResponseBody). */
		device?: 'desktop' | 'mobile';
		/** Whether to follow [HTTP redirection](https://developer.mozilla.org/en-US/docs/Web/HTTP/Redirections) or not. Only supported in [HTTP requests](http.html#zapi-http-redirection), [browser requests always follow redirection](browser.html#zapi-browser-redirection). */
		followRedirect?: boolean;
		/** HTTP request headers. Can only be used in combination with [httpResponseBody](#operation/extract/request/httpResponseBody). To set headers with other outputs, see [requestHeaders](#operation/extract/request/requestHeaders). Setting HTTP request headers has some caveats: - Zyte API sends some… */
		customHttpRequestHeaders?: Array<ZyteCustomHttpRequestHeaderInput>;
	};
	'pages.getMarkdown': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for the Markdown output. */
		markdownOptions?: {
			/** [extractFrom](#operation/extract/request/extractFrom) override for the Markdown output only. It must match the source used by any automatic extraction type requested alongside. */
			extractFrom?: ZyteExtractFromInput;
			/** `mainContent` converts the primary content of the page only, the same region [pageContent.itemMain](#operation/extract/response/200/pageContent) covers; site navigation, headers, footers and sidebars are left out. When no main content can be identified, the full page is returned instead.… */
			scope?: 'mainContent' | 'fullPage';
		};
	};
	'pages.takeScreenshot': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		requestHeaders?: ZyteRequestHeadersInput;
		/** Forces JavaScript execution on a [browser request](browser.html) to be enabled (`true`) or disabled (`false`). By default Zyte API enables or disables JavaScript execution for a request depending on which option makes it easier to avoid bans. Use this request field to override that choice.… */
		javascript?: boolean;
		viewport?: ZyteViewportInput;
		/** Whether to add the content of [iframes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) into [browserHtml](#operation/extract/response/200/browserHtml). Note that iframes are visible in screenshots even if this is set to `false`. See also:… */
		includeIframes?: boolean;
		screenshotOptions?: ZyteScreenshotOptionsInput;
	};
	'productLists.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for productList extraction. */
		productListOptions?: ZyteExtractionOptionsInput;
	};
	'productNavigation.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for productNavigation extraction. */
		productNavigationOptions?: ZyteExtractionOptionsInput;
	};
	'products.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		extractFrom?: ZyteExtractFromInput;
		/** Additional options for product extraction. */
		productOptions?: {
			/** [extractFrom](#operation/extract/request/extractFrom) override for this particular extraction type. Using [extractFrom](#operation/extract/request/extractFrom) instead is recommended. */
			extractFrom?: ZyteExtractFromInput;
			/** Model version to use for product extraction. If not specified, the "2024-09-16" version is used. Available product models: - "2024-02-01" - "2024-09-16" See [Model pinning](extract/index.html#model-pinning). */
			model?: '2024-02-01' | '2024-09-16';
		};
	};
	'serp.extract': {
		/** An absolute URL to extract data from. The host name must be a domain name, it cannot be an IP address. */
		url: string;
		geolocation?: ZyteCountryCodeInput;
		/** [Type of IP address](features.html#zapi-ip-type) from which the request should be sent. If not specified, Zyte API will use an IP type that, for the target website, does not cause bans or unexpected response data. If you believe Zyte API is using the wrong default IP type for a website, please… */
		ipType?: 'datacenter' | 'residential';
		/** Assign arbitrary key-value pairs to the request that you can use for filtering in the [Stats API](stats.html). Keys must be strings. Values must be strings or `null`. For example: `{"tags": {"foo": "bar", "baz": null}}`. */
		tags?: Record<string, string> | null;
		/** This field is returned in the [echoData](#operation/extract/response/200/echoData) response field, verbatim. This field can be useful, for example, to keep track of the original request order when [sending multiple requests in parallel](optimize.html#zapi-parallel). The request can be rejected… */
		echoData?: ZyteJsonValue;
		/** ID of the [Scrapy Cloud](../../scrapy-cloud/get-started.html) job from which this request has been sent, to be returned in the [jobId](#operation/extract/response/200/jobId) response field. This field is meant to help with request tracking.… */
		jobId?: string;
		session?: ZyteSessionInput;
		sessionContext?: ZyteSessionContextInput;
		sessionContextParameters?: ZyteSessionContextParametersInput;
		/** Cookie management method It determines how to handle user cookies, defined through [requestCookies](#operation/extract/request/requestCookies), and automatic cookies, cookies automatically generated by Zyte API. `auto` (default) uses user cookies if defined, or automatic cookies otherwise.… */
		cookieManagement?: 'auto' | 'discard';
		/** A list of cookies to be sent with a request. You can use the contents of the [responseCookies](#operation/extract/response/200/responseCookies) response field as a value for this request field. [See an example](features.html#zapi-cookies). */
		requestCookies?: Array<ZyteCookieInput>;
		/** Set to `true` to get the list of cookies set during a request in the [responseCookies](#operation/extract/response/200/responseCookies) response field. [See an example](features.html#zapi-cookies). See also: [requestCookies](#operation/extract/request/requestCookies). */
		responseCookies?: boolean;
		serpOptions?: ZyteSerpOptionsInput;
	};
};

export type ZyteOperationOutputs = {
	'articleLists.extract': ZyteResponse200;
	'articleNavigation.extract': ZyteResponse200;
	'articles.extract': ZyteResponse200;
	'extract.run': ZyteResponse200;
	'forumThreads.extract': ZyteResponse200;
	'jobPostingNavigation.extract': ZyteResponse200;
	'jobPostings.extract': ZyteResponse200;
	'pageContent.extract': ZyteResponse200;
	'pages.getBrowserHtml': ZyteResponse200;
	'pages.getHttpResponse': ZyteResponse200;
	'pages.getMarkdown': ZyteResponse200;
	'pages.takeScreenshot': ZyteResponse200;
	'productLists.extract': ZyteResponse200;
	'productNavigation.extract': ZyteResponse200;
	'products.extract': ZyteResponse200;
	'serp.extract': ZyteResponse200;
};
