// Generated from HtmlCssToImage's OpenAPI spec (https://docs.htmlcsstoimage.com/openapi.json,
// fetched 2026-12-09); htmlcsstoimage-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type HtmlCssToImageJsonValue =
	| null
	| boolean
	| number
	| string
	| HtmlCssToImageJsonValue[]
	| { [key: string]: HtmlCssToImageJsonValue | undefined };

export const HTMLCSSTOIMAGE_OPERATION_IDS = [
	'apiKeys.delete',
	'apiKeys.get',
	'apiKeys.list',
	'apiKeys.update',
	'assets.delete',
	'assets.get',
	'assets.list',
	'assets.replace',
	'assets.update',
	'assets.upload',
	'assets.usage',
	'feedback.submit',
	'images.create',
	'images.createBatch',
	'images.createTemplateBatch',
	'images.delete',
	'images.deleteBatch',
	'images.get',
	'images.list',
	'images.render',
	'images.renderFormat',
	'images.store',
	'images.storeFormat',
	'openGraph.create',
	'openGraph.delete',
	'openGraph.get',
	'openGraph.list',
	'openGraph.update',
	'proxies.create',
	'proxies.delete',
	'proxies.get',
	'proxies.list',
	'proxies.update',
	'recordings.create',
	'recordings.createBatch',
	'recordings.delete',
	'recordings.deleteBatch',
	'recordings.get',
	'recordings.list',
	'recordings.renderFormat',
	'recordings.status',
	'recordings.store',
	'storage.create',
	'storage.delete',
	'storage.get',
	'storage.getAwsExternalId',
	'storage.list',
	'storage.update',
	'templates.create',
	'templates.createVersion',
	'templates.delete',
	'templates.list',
	'templates.listVersions',
	'usage.get',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.getEvent',
	'webhooks.list',
	'webhooks.sendTest',
	'webhooks.update',
] as const;

export type HtmlCssToImageOperationId =
	(typeof HTMLCSSTOIMAGE_OPERATION_IDS)[number];

export type HtmlCssToImageAwsStorageRegionInput =
	| 'af-south-1'
	| 'ap-east-1'
	| 'ap-east-2'
	| 'ap-northeast-1'
	| 'ap-northeast-2'
	| 'ap-northeast-3'
	| 'ap-south-1'
	| 'ap-south-2'
	| 'ap-southeast-1'
	| 'ap-southeast-2'
	| 'ap-southeast-3'
	| 'ap-southeast-4'
	| 'ap-southeast-5'
	| 'ap-southeast-6'
	| 'ap-southeast-7'
	| 'ca-central-1'
	| 'ca-west-1'
	| 'eu-central-1'
	| 'eu-central-2'
	| 'eu-north-1'
	| 'eu-south-1'
	| 'eu-south-2'
	| 'eu-west-1'
	| 'eu-west-2'
	| 'eu-west-3'
	| 'il-central-1'
	| 'me-central-1'
	| 'me-south-1'
	| 'mx-central-1'
	| 'sa-east-1'
	| 'us-east-1'
	| 'us-east-2'
	| 'us-west-1'
	| 'us-west-2'
	| 'me-west-1'
	| 'sa-west-1';

export type HtmlCssToImageBackblazeStorageRegionInput =
	| 'us-west-000'
	| 'us-west-001'
	| 'us-west-002'
	| 'us-west-004'
	| 'us-east-005'
	| 'ca-east-006'
	| 'eu-central-003';

/** Image request containing all available properties. Batch variations override matching values supplied here. */
export type HtmlCssToImageBaseImageRequestInput = {
	/** Optional CSS for either source. With `html`, it styles the supplied markup; with `url`, it is injected after the page loads to override page styles. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
	device_scale?: (number | string) | null;
	/** Take a screenshot of the entire screen after scrolling down and back to the top. */
	full_screen?: boolean | null;
	/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
	google_fonts?: string | null;
	/** HTML document or fragment to capture. HTML fragments are rendered in a wrapper document unless a complete HTML document is supplied. Required for HTML requests. */
	html?: string | null;
	/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
	max_wait_ms?: (number | string) | null;
	/** Custom key-value metadata stored with the capture. */
	metadata?: Record<string, string> | null;
	/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
	ms_delay?: (number | string) | null;
	/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
	render_when_ready?: boolean | null;
	/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
	selector?: string | null;
	template_values?: HtmlCssToImageJsonObjectInput | null;
	/** URL to capture for this batch item. After default options and a variation are merged, a non-empty `url` takes precedence over `html`; omit it to render the merged `html` instead. */
	url?: string | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_width?: (number | string) | null;
	pdf_options?: HtmlCssToImagePDFOptionsInput | null;
	/** HTML/CSS captures use Twemoji by default; set `disable_twemoji: true` to disable it. URL captures inject Twemoji only with explicit `disable_twemoji: false`; omitted, null, or true leaves the page's emoji handling unchanged. */
	disable_twemoji?: boolean | null;
	/** Reuse an existing capture with identical content if it was created within this many seconds. Minimum: 0. Maximum: 31536000. Availability and maximum effective duration depend on the account plan. */
	dedupe_duration_s?: (number | string) | null;
	/** Ensure the image is only ever rendered and saved one time. This is an advanced option not applicable to most requests. */
	max_render_once?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
	/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
	timezone?: string | null;
	/** Attempt to block cookie/consent banners from displaying. */
	block_consent_banners?: boolean | null;
	/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
	identify_as_hcti?: boolean | null;
	/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. For GET and form-encoded requests, repeat this parameter using the format… */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. For GET and form-encoded requests, repeat this parameter for each origin. */
	additional_header_origins?: Array<string> | null;
	/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. Requires at least one header. */
	include_headers_on_subrequests?: boolean | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaTypeInput | null;
	/** Specifies which configured organization proxy to use when rendering. */
	proxy_id?: string | null;
	/** Specifies which configured organization storage destination receives the rendered output. */
	storage_destination_id?: string | null;
	/** Maximum height of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_width. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum width of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_height. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
	jumbo_max_width?: (number | string) | null;
	/** Specifies whether the image is rendered with a transparent background. */
	transparent_background?: boolean | null;
	format?: HtmlCssToImageImageFormatInput | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
	request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
};

export type HtmlCssToImageCloudflareStorageJurisdictionInput =
	| 'eu'
	| 'fedramp'
	| null;

export type HtmlCssToImageColorSchemeTypeInput = 'light' | 'dark' | null;

export type HtmlCssToImageDigitalOceanStorageRegionInput =
	| 'nyc3'
	| 'ams3'
	| 'sfo2'
	| 'sfo3'
	| 'sgp1'
	| 'lon1'
	| 'fra1'
	| 'tor1'
	| 'blr1'
	| 'syd1'
	| 'atl1'
	| 'ric1'
	| 'mkc1';

export type HtmlCssToImageImageFormatInput =
	| 'png'
	| 'jpg'
	| 'jpeg'
	| 'webp'
	| 'pdf'
	| null;

export type HtmlCssToImageImageRequestInput =
	| HtmlCssToImageImageRequestImageRequestHtmlCssInput
	| HtmlCssToImageImageRequestImageRequestUrlInput
	| HtmlCssToImageImageRequestImageRequestTemplatedInput;

export type HtmlCssToImageImageRequestImageRequestHtmlCssInput = {
	/** HTML document or fragment to capture. HTML fragments are rendered in a wrapper document unless a complete HTML document is supplied. Required for HTML requests. */
	html: string;
	/** CSS used to style the rendered HTML. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
	device_scale?: (number | string) | null;
	/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
	google_fonts?: string | null;
	/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
	max_wait_ms?: (number | string) | null;
	/** Custom key-value metadata stored with the capture. */
	metadata?: Record<string, string> | null;
	/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
	ms_delay?: (number | string) | null;
	/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
	render_when_ready?: boolean | null;
	/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
	selector?: string | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_width?: (number | string) | null;
	pdf_options?: HtmlCssToImagePDFOptionsInput | null;
	/** Twemoji is enabled by default. Set true to disable automatic emoji replacement and use the supplied fonts or native emoji fonts instead. Omitted, null, or false keeps Twemoji enabled. */
	disable_twemoji?: boolean | null;
	/** Reuse an existing capture with identical content if it was created within this many seconds. Minimum: 0. Maximum: 31536000. Availability and maximum effective duration depend on the account plan. */
	dedupe_duration_s?: (number | string) | null;
	/** Ensure the image is only ever rendered and saved one time. This is an advanced option not applicable to most requests. */
	max_render_once?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
	/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
	timezone?: string | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaTypeInput | null;
	/** Specifies which configured organization proxy to use when rendering. */
	proxy_id?: string | null;
	/** Specifies which configured organization storage destination receives the rendered output. */
	storage_destination_id?: string | null;
	/** Maximum height of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_width. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum width of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_height. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
	jumbo_max_width?: (number | string) | null;
	/** Specifies whether the image is rendered with a transparent background. */
	transparent_background?: boolean | null;
	format?: HtmlCssToImageImageFormatInput | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
	request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
};

export type HtmlCssToImageImageRequestImageRequestTemplatedInput = {
	/** Values substituted into the template for this render. Must be a non-empty JSON object. Include the values needed by the template. */
	template_values: HtmlCssToImageJsonObjectInput;
	format?: HtmlCssToImageImageFormatInput | null;
};

export type HtmlCssToImageImageRequestImageRequestUrlInput = {
	/** Public HTTP or HTTPS URL to capture. Required for URL requests. */
	url: string;
	/** CSS injected into the loaded URL to override styles on the page. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
	device_scale?: (number | string) | null;
	/** Take a screenshot of the entire screen after scrolling down and back to the top. */
	full_screen?: boolean | null;
	/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
	max_wait_ms?: (number | string) | null;
	/** Custom key-value metadata stored with the capture. */
	metadata?: Record<string, string> | null;
	/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
	ms_delay?: (number | string) | null;
	/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
	render_when_ready?: boolean | null;
	/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
	selector?: string | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_width?: (number | string) | null;
	pdf_options?: HtmlCssToImagePDFOptionsInput | null;
	/** Set explicitly to false to inject Twemoji into the loaded page. Omitted, null, or true leaves the page's emoji handling unchanged and does not disable the website's own emoji scripts. */
	disable_twemoji?: boolean | null;
	/** Reuse an existing capture with identical content if it was created within this many seconds. Minimum: 0. Maximum: 31536000. Availability and maximum effective duration depend on the account plan. */
	dedupe_duration_s?: (number | string) | null;
	/** Ensure the image is only ever rendered and saved one time. This is an advanced option not applicable to most requests. */
	max_render_once?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
	/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
	timezone?: string | null;
	/** Attempt to block cookie/consent banners from displaying. */
	block_consent_banners?: boolean | null;
	/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
	identify_as_hcti?: boolean | null;
	/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. For GET and form-encoded requests, repeat this parameter using the format… */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. For GET and form-encoded requests, repeat this parameter for each origin. */
	additional_header_origins?: Array<string> | null;
	/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. Requires at least one header. */
	include_headers_on_subrequests?: boolean | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaTypeInput | null;
	/** Specifies which configured organization proxy to use when rendering. */
	proxy_id?: string | null;
	/** Specifies which configured organization storage destination receives the rendered output. */
	storage_destination_id?: string | null;
	/** Maximum height of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_width. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum width of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_height. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
	jumbo_max_width?: (number | string) | null;
	/** Specifies whether the image is rendered with a transparent background. */
	transparent_background?: boolean | null;
	format?: HtmlCssToImageImageFormatInput | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
	request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
};

export type HtmlCssToImageImageRequestTemplatedBatchOptionsInput = {
	template_values?: HtmlCssToImageJsonObjectInput | null;
	/** Template ID to render for this variation. Omit to inherit default_options.template_id. Supplying a template_id resets the inherited template_version unless this variation also supplies a version. Each variation must resolve to a nonempty template ID owned by the authenticated organization. */
	template_id?: string | null;
	/** Template version to render. Inherit default_options.template_version when using the default template ID. When supplying a template_id in this variation, omit the version to use that template's latest version. */
	template_version?: (number | string) | null;
	format?: HtmlCssToImageImageFormatInput | null;
};

export type HtmlCssToImageJsonObjectInput = Record<
	string,
	HtmlCssToImageJsonValue
>;

export type HtmlCssToImageMediaTypeInput = 'print' | 'screen' | null;

export type HtmlCssToImageOgDefaultImageOptionsInput = {
	/** CSS injected into the loaded page to override its styles. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
	device_scale?: (number | string) | null;
	/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
	max_wait_ms?: (number | string) | null;
	/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
	ms_delay?: (number | string) | null;
	/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
	render_when_ready?: boolean | null;
	/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
	selector?: string | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_width?: (number | string) | null;
	/** Set explicitly to false to inject Twemoji into the captured URL page. Omitted, null, or true leaves the page's emoji handling unchanged and does not disable the website's own emoji scripts. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
	/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
	timezone?: string | null;
	/** Attempt to block cookie/consent banners from displaying. */
	block_consent_banners?: boolean | null;
	/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
	identify_as_hcti?: boolean | null;
	/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. For GET and form-encoded requests, repeat this parameter using the format… */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. For GET and form-encoded requests, repeat this parameter for each origin. */
	additional_header_origins?: Array<string> | null;
	/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. Requires at least one header. */
	include_headers_on_subrequests?: boolean | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaTypeInput | null;
	proxy_id?: string | null;
	storage_destination_id?: string | null;
	/** Specifies whether the image is rendered with a transparent background. */
	transparent_background?: boolean | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
	request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
};

/** How images are sized for different social platforms. */
export type HtmlCssToImageOgSocialSizeOptimizationModeInput =
	| 'no_optimization'
	| 'post_process'
	| 'set_viewport';

export type HtmlCssToImageOgTemplateValueFallbackInput =
	| 'titles'
	| 'descriptions'
	| null;

/** Maps page metadata to a template field. Supply exactly one of meta_key or fallback. */
export type HtmlCssToImageOgTemplateValueMappingInput = {
	/** Template field path to populate, up to 128 characters. */
	template_key: string;
	/** Meta tag name or property, such as og:title or twitter:description. Supply this or fallback, not both. */
	meta_key?: string | null;
	fallback?: HtmlCssToImageOgTemplateValueFallbackInput | null;
};

export type HtmlCssToImagePDFOptionsInput = {
	/** Height of the page, with unit (px, in, cm, mm, pt) */
	page_height?: string | null;
	/** Width of the page, with unit (px, in, cm, mm, pt) */
	page_width?: string | null;
	/** Scale of the webpage rendering. Defaults to 1. */
	scale?: (number | string) | null;
	/** Margins of the webpage rendering. Defaults to 0. 4 values must be supplied: top, right, bottom, left. Units are px, cm, in, mm, or pt. */
	margins?: Array<string> | null;
	/** Print background graphics. */
	print_background?: boolean;
};

/** Proxy credentials. Username is required. Supply a password or retain the existing password on update. Empty strings and whitespace are preserved exactly. */
export type HtmlCssToImageProxyAuthenticationInput = {
	/** Proxy username, up to 512 characters. May be empty. Whitespace is preserved. */
	username: string;
	/** Proxy password, up to 484 UTF-8 bytes. Required on create. On update, omitted or null is allowed only with retain_password: true. An empty string is a replacement password. Whitespace is preserved. */
	password?: string | null;
	/** Retain the existing password. Only true retains the password. Omitted, null, or false requires a supplied password, including on updates. Explicit true requires an existing password and unchanged username, and cannot be combined with a supplied password. False requires a password; use an empty… */
	retain_password?: boolean | null;
};

/** One action in the recording timeline, selected by its type discriminator. Actions run in order; nested branches contain ordinary actions and do not inherit selectors. */
export type HtmlCssToImageRecordingActionInput =
	| HtmlCssToImageRecordingActionScrollActionInput
	| HtmlCssToImageRecordingActionStallActionInput
	| HtmlCssToImageRecordingActionLocateSelectorActionInput
	| HtmlCssToImageRecordingActionClickActionInput
	| HtmlCssToImageRecordingActionErrorActionInput
	| HtmlCssToImageRecordingActionSimpleScrollActionInput
	| HtmlCssToImageRecordingActionExecuteJavaScriptActionInput;

/** Find and click an element, scrolling it into view when needed. */
export type HtmlCssToImageRecordingActionClickActionInput = {
	type?: 'click';
	/** CSS selector for the element to click. */
	selector: string;
	/** Maximum wait for the element in milliseconds. Defaults to 0, which performs a single check. The recording deadline can end the wait earlier. */
	timeout_ms?: number | string;
	/** Actions to run when the click target is missing. Omitted, null, or empty continues. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingActionInput> | null;
	button?: HtmlCssToImageRecordingMouseButtonInput | null;
	/** Click count reported to the page, from 1 to 3. Defaults to 1. This sets the click event count; it does not repeat the action. */
	count?: (number | string) | null;
	/** Time between mouse down and mouse up, from 0 to 5000 milliseconds. Defaults to 0. */
	delay_ms?: (number | string) | null;
	/** Horizontal offset in CSS pixels from the element's border-box top-left. If either offset is supplied, the other defaults to 0; otherwise the default clickable point is used. */
	offset_x?: (number | string) | null;
	/** Vertical offset in CSS pixels from the element's border-box top-left. If either offset is supplied, the other defaults to 0; otherwise the default clickable point is used. */
	offset_y?: (number | string) | null;
};

/** Fail the recording and stop executing actions. Must be the last action in its array. */
export type HtmlCssToImageRecordingActionErrorActionInput = {
	type?: 'error';
};

/** Execute JavaScript in the page while recording continues, awaiting any returned promise. */
export type HtmlCssToImageRecordingActionExecuteJavaScriptActionInput = {
	type?: 'execute_javascript';
	/** JavaScript async function body. Supports await; its return value is ignored. For example: await new Promise(resolve => setTimeout(resolve, 500)); */
	script: string;
	/** Maximum execution time in milliseconds. Zero or omitted uses the page timeout. Maximum 90000. Recording time and wall time are both bounded. */
	timeout_ms?: number | string;
	/** Actions to run if the script throws or times out. Null or omitted fails the recording; an empty array ignores the error. A timeout cannot undo side effects or cancel promises and timers already created by the script. */
	if_error?: Array<HtmlCssToImageRecordingActionInput> | null;
};

/** Look for a matching element and execute the corresponding branch. Branch actions supply their own selectors. */
export type HtmlCssToImageRecordingActionLocateSelectorActionInput = {
	type?: 'locate_selector';
	/** CSS selector of the element to find. */
	selector: string;
	/** Maximum wait for the element in milliseconds. Defaults to 0, which performs a single check. The recording deadline can end the wait earlier. */
	timeout_ms?: number | string;
	/** Actions to run when the element is found. Omitted, null, or empty continues. Actions do not inherit the lookup's selector. */
	if_found?: Array<HtmlCssToImageRecordingActionInput> | null;
	/** Actions to run when the element is not found before timeout. Omitted, null, or empty continues. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingActionInput> | null;
};

/** Scroll through an ordered sequence of timed movements in the document or a selected container. */
export type HtmlCssToImageRecordingActionScrollActionInput = {
	type?: 'scroll';
	/** CSS selector for a scrollable container. Omitted or null scrolls the document. */
	container_selector?: string | null;
	/** Ordered scroll movements. At least one step is required. */
	steps: Array<HtmlCssToImageScrollStepInput>;
	/** Actions to run if the selected container is missing. Omitted, null, or empty skips this scroll action; it never falls back to the document. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingActionInput> | null;
};

/** Scroll down repeatedly until reaching the bottom or the recording deadline. Each movement has its own duration and easing, followed by a pause. */
export type HtmlCssToImageRecordingActionSimpleScrollActionInput = {
	type?: 'simple_scroll';
	/** Duration of each scroll movement in milliseconds. Defaults to 800. Must be between 1 and 90000. */
	scroll_duration_ms?: (number | string) | null;
	/** Pause after each completed scroll, before the next starts. Defaults to 400 milliseconds. Zero means no pause. The pause also allows newly loaded content to appear before confirming the bottom. */
	ms_between_scrolls?: (number | string) | null;
	/** Distance per scroll. Accepts a positive number of CSS pixels, a px string such as 900px, or a viewport-height string such as 95vh. Defaults to 95vh. */
	scroll_distance?: HtmlCssToImageJsonValue;
	easing?: HtmlCssToImageScrollEasingInput | null;
	/** Time to stall after reaching the bottom, limited by the remaining recording time. Defaults to 0 milliseconds. No stall is added if scrolling runs out of time before reaching the bottom. */
	stall_at_end_ms?: (number | string) | null;
};

/** Wait while recording and page activity continue. */
export type HtmlCssToImageRecordingActionStallActionInput = {
	type?: 'stall';
	/** Wait duration in milliseconds. Must be nonnegative. The recording deadline can end the wait early. */
	duration_ms?: number | string;
};

/** Supply exactly one source, asset_id or url. */
export type HtmlCssToImageRecordingAudioInputInput = (
	| { asset_id: string; url?: null }
	| { url: string; asset_id?: null }
) & {
	source_start_ms?: number | string;
	delay_ms?: number | string;
	when_audio_ends?: 'silence' | 'loop' | 'trim_video';
	error_on_source_invalid?: boolean | null;
};

export type HtmlCssToImageRecordingDurationModeInput =
	| 'fixed'
	| 'target'
	| 'at_least'
	| 'at_most'
	| null;

export type HtmlCssToImageRecordingFormatInput = 'mp4' | 'webm' | 'gif' | null;

export type HtmlCssToImageRecordingMouseButtonInput =
	| 'left'
	| 'right'
	| 'middle'
	| 'back'
	| 'forward'
	| null;

/** Output format, frame rate, and scaling for a recording. */
export type HtmlCssToImageRecordingOutputOptionsInput = {
	format?: HtmlCssToImageRecordingFormatInput | null;
	/** Frames per second. Defaults to 15 for GIF and 30 for MP4/WebM. GIF accepts 10–50; MP4 and WebM accept 10–120. Higher frame rates increase capture and encoding work. */
	fps?: (number | string) | null;
	/** Scale captured pixel dimensions without changing the browser viewport or page layout. Defaults to 1; 0.5 halves both dimensions. Must be finite and greater than 0.01, producing dimensions between 2 and 6000 pixels after device_scale and output scaling. Video dimensions may be rounded for codec… */
	scale?: (number | string) | null;
};

export type HtmlCssToImageRecordingRequestInput = {
	/** Optional CSS for either source. With `html`, it styles the supplied markup; with `url`, it is injected after the page loads to override page styles. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
	device_scale?: (number | string) | null;
	/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
	google_fonts?: string | null;
	/** HTML document or fragment to capture. HTML fragments are rendered in a wrapper document unless a complete HTML document is supplied. Required for HTML requests. */
	html?: string | null;
	/** Public HTTP or HTTPS URL to capture. Required for URL requests. */
	url?: string | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_width?: (number | string) | null;
	/** HTML/CSS captures use Twemoji by default; set `disable_twemoji: true` to disable it. URL captures inject Twemoji only with explicit `disable_twemoji: false`; omitted, null, or true leaves the page's emoji handling unchanged. */
	disable_twemoji?: boolean | null;
	/** Batch creation ignores dedupe_duration_s and creates a new recording for every variation. */
	dedupe_duration_s?: (number | string) | null;
	color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
	/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
	timezone?: string | null;
	/** Attempt to block cookie/consent banners from displaying. */
	block_consent_banners?: boolean | null;
	/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
	identify_as_hcti?: boolean | null;
	/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. */
	additional_header_origins?: Array<string> | null;
	/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. Requires at least one header. */
	include_headers_on_subrequests?: boolean | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaTypeInput | null;
	/** Specifies which configured organization proxy to use when rendering. */
	proxy_id?: string | null;
	/** Specifies which configured organization storage destination receives the rendered output. */
	storage_destination_id?: string | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
	request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
	/** Requested duration in milliseconds after the trigger. Omit it or use 0 on a variation to inherit the shared duration. A resolved duration must be at least 500 ms and at most 30000 ms, or 90000 ms in target mode. */
	duration_ms?: number | string;
	trigger?: HtmlCssToImageRecordingTriggerInput | null;
	/** Optional ordered actions to execute while recording. Omitted, null, or empty actions record the page for duration_ms without interactions. Supports simple_scroll, scroll, stall, click, locate_selector, execute_javascript, and error. Branches return to the parent sequence when complete. Branch… */
	actions?: Array<HtmlCssToImageRecordingActionInput> | null;
	output?: HtmlCssToImageRecordingOutputOptionsInput | null;
	duration_mode?: HtmlCssToImageRecordingDurationModeInput | null;
	/** When true, a new recording waits for an explicit media or store request before rendering. Defaults to false. Does not reset recordings reused through deduplication. */
	defer_render?: boolean | null;
	/** Skip the preparation scroll that loads lazy content before capture when any action or nested branch scrolls. Defaults to false. This does not remove scrolling actions from the recording. */
	skip_scroll_preload?: boolean | null;
	audio?: HtmlCssToImageRecordingAudioInputInput | null;
};

/** Controls when capture and actions start, after page preparation. Select a trigger with the type discriminator. */
export type HtmlCssToImageRecordingTriggerInput =
	| HtmlCssToImageRecordingTriggerImmediateTriggerInput
	| HtmlCssToImageRecordingTriggerElementVisibleTriggerInput
	| HtmlCssToImageRecordingTriggerFunctionCallTriggerInput;

/** Wait for a matching element to become visible before starting recording. Fails if the timeout expires. */
export type HtmlCssToImageRecordingTriggerElementVisibleTriggerInput = {
	type?: 'element_visible';
	/** CSS selector for the element that must become visible before recording starts. */
	selector: string;
	/** Maximum wait in milliseconds. Defaults to 1000; minimum 100. The maximum depends on your plan. */
	timeout_ms?: number | string;
};

/** Wait for the page to call window.RecordingReady() before starting recording. Fails if the timeout expires. */
export type HtmlCssToImageRecordingTriggerFunctionCallTriggerInput = {
	type?: 'function_call';
	/** Maximum wait for window.RecordingReady(), in milliseconds. Defaults to 1000; minimum 100. The maximum depends on your plan. */
	timeout_ms?: number | string;
};

/** Start recording immediately after page preparation. This is the default trigger. */
export type HtmlCssToImageRecordingTriggerImmediateTriggerInput = {
	type?: 'immediate';
};

/** A browser request override. The action discriminator selects the rule type; currently only block is supported. */
export type HtmlCssToImageRequestOverrideInput =
	HtmlCssToImageRequestOverrideRequestOverrideBlockInput;

export type HtmlCssToImageRequestOverrideRequestOverrideBlockInput = {
	action?: 'block';
	/** URL wildcard pattern to match, using * for any sequence of characters. When resource_types is also supplied, both matchers must match. */
	url?: string | null;
	/** Resource types to match, supplied as an array of names, such as image, script, xhr, or fetch. Any listed type may match. When url is also supplied, it must match too. */
	resource_types?: Array<HtmlCssToImageRequestOverrideResourceTypeInput> | null;
};

export type HtmlCssToImageRequestOverrideResourceTypeInput =
	| 'beacon'
	| 'document'
	| 'stylesheet'
	| 'image'
	| 'image_set'
	| 'media'
	| 'font'
	| 'script'
	| 'text_track'
	| 'xhr'
	| 'fetch'
	| 'event_source'
	| 'manifest'
	| 'ping'
	| 'img'
	| 'other';

export type HtmlCssToImageScrollEasingInput =
	| 'linear'
	| 'ease_in_cubic'
	| 'ease_out_cubic'
	| 'ease_in_out_cubic'
	| 'ease_in_quad'
	| 'ease_out_quad'
	| 'ease_in_out_quad'
	| 'ease_in_quart'
	| 'ease_out_quart'
	| 'ease_in_out_quart'
	| 'ease_in_quint'
	| 'ease_out_quint'
	| 'ease_in_out_quint'
	| 'ease_in_sine'
	| 'ease_out_sine'
	| 'ease_in_out_sine'
	| 'ease_in_expo'
	| 'ease_out_expo'
	| 'ease_in_out_expo'
	| 'ease_in_circ'
	| 'ease_out_circ'
	| 'ease_in_out_circ'
	| 'ease_in_back'
	| 'ease_out_back'
	| 'ease_in_out_back'
	| 'ease_in_elastic'
	| 'ease_out_elastic'
	| 'ease_in_out_elastic'
	| 'ease_in_bounce'
	| 'ease_out_bounce'
	| 'ease_in_out_bounce';

export type HtmlCssToImageScrollPositionInput =
	| 'top'
	| 'bottom'
	| 'left'
	| 'right';

/** One timed scroll movement within a scroll action. Steps run in order. */
export type HtmlCssToImageScrollStepInput = {
	/** Destination for this movement. Select position, coordinates, or selector using its type discriminator. */
	to: HtmlCssToImageScrollTargetInput;
	/** Duration of the movement in milliseconds. Must be at least 1. The recording deadline can cut the movement short. */
	duration_ms?: number | string;
	/** Easing curve for the scroll movement. Defaults to linear (constant speed). */
	easing?: HtmlCssToImageScrollEasingInput;
};

/** A scroll destination within the document or the parent scroll action's selected container. */
export type HtmlCssToImageScrollTargetInput =
	| HtmlCssToImageScrollTargetPositionScrollTargetInput
	| HtmlCssToImageScrollTargetCoordinatesScrollTargetInput
	| HtmlCssToImageScrollTargetSelectorScrollTargetInput;

/** Scroll to absolute coordinates within the document or selected container. */
export type HtmlCssToImageScrollTargetCoordinatesScrollTargetInput = {
	type?: 'coordinates';
	/** Absolute horizontal scroll position in CSS pixels. Defaults to 0. */
	x?: number | string;
	/** Absolute vertical scroll position in CSS pixels. Defaults to 0. */
	y?: number | string;
};

/** Scroll to an edge of the document or selected container. */
export type HtmlCssToImageScrollTargetPositionScrollTargetInput = {
	type?: 'position';
	/** Edge to scroll to: top (default), bottom, left, or right. */
	position?: HtmlCssToImageScrollPositionInput;
};

/** Scroll to an element matching a CSS selector, with optional offsets. */
export type HtmlCssToImageScrollTargetSelectorScrollTargetInput = {
	type?: 'selector';
	/** CSS selector for the destination element. */
	selector: string;
	/** Horizontal offset in CSS pixels added to the destination element's position. Defaults to 0. */
	offset_x?: number | string;
	/** Vertical offset in CSS pixels added to the destination element's position. Defaults to 0. */
	offset_y?: number | string;
	/** Actions to run when the destination is missing. Omitted, null, or empty skips this movement. If the branch completes, continue with the next step. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingActionInput> | null;
};

/** Provider-specific storage connection settings. */
export type HtmlCssToImageStorageDestinationConnectionRequestInput =
	| HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestAwsS3Input
	| HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestCloudflareR2Input
	| HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestBackblazeB2Input
	| HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestDigitalOceanSpacesInput
	| HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestWasabiInput
	| HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestGoogleCloudStorageInput
	| HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestOtherS3CompatibleInput;

/** Connection settings for Amazon S3. */
export type HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestAwsS3Input =
	{
		provider?: 'aws_s3';
		/** AWS region containing the bucket, for example us-east-1. */
		region: HtmlCssToImageAwsStorageRegionInput;
		/** ARN of the IAM role HCTI assumes to access the bucket. Configure its trust policy for this organization before saving. */
		role_arn: string;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket: string;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection settings for Backblaze B2. */
export type HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestBackblazeB2Input =
	{
		provider?: 'backblaze_b2';
		/** Region code from the bucket's S3 endpoint, for example us-west-004. */
		region: HtmlCssToImageBackblazeStorageRegionInput;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id: string;
		/** Secret access key, required on create and when changing provider or access key ID. On update, omitted or null is allowed only with retain_secret_access_key: true and unchanged provider and access key ID. A supplied secret replaces it unless retain_secret_access_key is explicitly true. Up to 990… */
		secret_access_key?: string | null;
		/** Retain the existing secret access key. Only true retains the secret. Omitted, null, or false requires a supplied secret, including on updates. Explicit true requires existing credentials with unchanged provider and access key ID, and cannot be combined with a supplied secret. False requires a… */
		retain_secret_access_key?: boolean | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket: string;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection settings for Cloudflare R2. */
export type HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestCloudflareR2Input =
	{
		provider?: 'cloudflare_r2';
		/** The 32-character hexadecimal Cloudflare account ID that owns the bucket. */
		cloudflare_account_id: string;
		cloudflare_jurisdiction?: HtmlCssToImageCloudflareStorageJurisdictionInput | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id: string;
		/** Secret access key, required on create and when changing provider or access key ID. On update, omitted or null is allowed only with retain_secret_access_key: true and unchanged provider and access key ID. A supplied secret replaces it unless retain_secret_access_key is explicitly true. Up to 990… */
		secret_access_key?: string | null;
		/** Retain the existing secret access key. Only true retains the secret. Omitted, null, or false requires a supplied secret, including on updates. Explicit true requires existing credentials with unchanged provider and access key ID, and cannot be combined with a supplied secret. False requires a… */
		retain_secret_access_key?: boolean | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket: string;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection settings for DigitalOcean Spaces. */
export type HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestDigitalOceanSpacesInput =
	{
		provider?: 'digitalocean_spaces';
		/** Region containing the Space, for example nyc3. */
		region: HtmlCssToImageDigitalOceanStorageRegionInput;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id: string;
		/** Secret access key, required on create and when changing provider or access key ID. On update, omitted or null is allowed only with retain_secret_access_key: true and unchanged provider and access key ID. A supplied secret replaces it unless retain_secret_access_key is explicitly true. Up to 990… */
		secret_access_key?: string | null;
		/** Retain the existing secret access key. Only true retains the secret. Omitted, null, or false requires a supplied secret, including on updates. Explicit true requires existing credentials with unchanged provider and access key ID, and cannot be combined with a supplied secret. False requires a… */
		retain_secret_access_key?: boolean | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket: string;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection settings for Google Cloud Storage. */
export type HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestGoogleCloudStorageInput =
	{
		provider?: 'google_cloud_storage';
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id: string;
		/** Secret access key, required on create and when changing provider or access key ID. On update, omitted or null is allowed only with retain_secret_access_key: true and unchanged provider and access key ID. A supplied secret replaces it unless retain_secret_access_key is explicitly true. Up to 990… */
		secret_access_key?: string | null;
		/** Retain the existing secret access key. Only true retains the secret. Omitted, null, or false requires a supplied secret, including on updates. Explicit true requires existing credentials with unchanged provider and access key ID, and cannot be combined with a supplied secret. False requires a… */
		retain_secret_access_key?: boolean | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket: string;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection settings for another S3-compatible provider. */
export type HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestOtherS3CompatibleInput =
	{
		provider?: 'other_s3_compatible';
		/** Public HTTPS endpoint of the S3-compatible service. Do not include a path, query string, fragment, or credentials. */
		endpoint: string;
		/** Signing region expected by the service. Omit or set to null to use us-east-1. */
		region?: string | null;
		/** Whether to put the bucket name in the URL path instead of the hostname. Omitted or null defaults to true. */
		force_path_style?: boolean | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id: string;
		/** Secret access key, required on create and when changing provider or access key ID. On update, omitted or null is allowed only with retain_secret_access_key: true and unchanged provider and access key ID. A supplied secret replaces it unless retain_secret_access_key is explicitly true. Up to 990… */
		secret_access_key?: string | null;
		/** Retain the existing secret access key. Only true retains the secret. Omitted, null, or false requires a supplied secret, including on updates. Explicit true requires existing credentials with unchanged provider and access key ID, and cannot be combined with a supplied secret. False requires a… */
		retain_secret_access_key?: boolean | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket: string;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection settings for Wasabi. */
export type HtmlCssToImageStorageDestinationConnectionRequestStorageDestinationConnectionRequestWasabiInput =
	{
		provider?: 'wasabi';
		/** Region containing the bucket, for example us-east-1. */
		region: HtmlCssToImageWasabiStorageRegionInput;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id: string;
		/** Secret access key, required on create and when changing provider or access key ID. On update, omitted or null is allowed only with retain_secret_access_key: true and unchanged provider and access key ID. A supplied secret replaces it unless retain_secret_access_key is explicitly true. Up to 990… */
		secret_access_key?: string | null;
		/** Retain the existing secret access key. Only true retains the secret. Omitted, null, or false requires a supplied secret, including on updates. Explicit true requires existing credentials with unchanged provider and access key ID, and cannot be combined with a supplied secret. False requires a… */
		retain_secret_access_key?: boolean | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket: string;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

export type HtmlCssToImageWasabiStorageRegionInput =
	| 'us-east-1'
	| 'us-east-2'
	| 'us-central-1'
	| 'us-west-1'
	| 'us-west-2'
	| 'ca-central-1'
	| 'eu-central-1'
	| 'eu-central-2'
	| 'eu-west-1'
	| 'eu-west-2'
	| 'eu-west-3'
	| 'eu-south-1'
	| 'ap-northeast-1'
	| 'ap-northeast-2'
	| 'ap-southeast-1'
	| 'ap-southeast-2';

/** An event type a webhook can receive. webhook_test deliveries are sent automatically and cannot be subscribed to. */
export type HtmlCssToImageWebhookEventTypeInput =
	| 'webhook_test'
	| 'template_created'
	| 'template_updated'
	| 'template_deleted'
	| 'image_deleted'
	| 'image_stored'
	| 'proxy_created'
	| 'proxy_updated'
	| 'proxy_deleted'
	| 'storage_destination_created'
	| 'storage_destination_updated'
	| 'storage_destination_deleted'
	| 'og_config_created'
	| 'og_config_updated'
	| 'og_config_deleted'
	| 'api_key_created'
	| 'api_key_updated'
	| 'api_key_deleted'
	| 'organization_plan_changed'
	| 'organization_usage_reset'
	| 'organization_usage_alert'
	| 'recording_stored'
	| 'recording_deleted'
	| 'recording_failed';

/** Where a webhook parameter is sent on each delivery. */
export type HtmlCssToImageWebhookParameterLocationInput =
	| 'header'
	| 'query_parameter';

/** A header or query parameter added to every delivery. */
export type HtmlCssToImageWebhookParameterRequestInput = {
	/** Where the parameter is sent: header or query_parameter. */
	location: HtmlCssToImageWebhookParameterLocationInput;
	/** Header or query parameter name, up to 512 UTF-8 bytes, unique within its location. Header names must be valid HTTP tokens. Transport headers such as Host, Content-Length, and Content-Type, and headers starting with X-HCTI- or Webhook-, are reserved. */
	key: string;
	/** Whether the value is secret. Secret values are stored encrypted, never returned by the API, and kept out of delivery history. Use this for credentials such as an Authorization header. Defaults to false. */
	secret?: boolean;
	/** Parameter value, up to 4 KiB in UTF-8. Required unless retain_value is true. An empty string is a valid value. */
	value?: string | null;
	/** Keep the stored secret value on update instead of resending it. Requires secret: true, no value, and an existing secret with the same location and key. Secrets cannot be kept when the URL changes; resend them instead. Defaults to false. */
	retain_value?: boolean;
};

/** An API key's identifiers, metadata, and permissions. Does not include the secret key. */
export type HtmlCssToImageApiKey = {
	/** ID used to retrieve, update, or delete this API key. */
	id?: string | null;
	/** API ID used as the username when authenticating API requests. */
	api_id?: string | null;
	/** Display name for the key. */
	name?: string | null;
	/** Description of the key's purpose, if provided. */
	description?: string | null;
	/** Whether the key is enabled. */
	enabled?: boolean | null;
	/** Whether the key automatically receives all current and future permissions. */
	all_future_permissions?: boolean | null;
	permissions?: Array<string> | null;
	/** When the key was created, in UTC. */
	created_at?: string | null;
	/** When the key was last updated, in UTC. */
	updated_at?: string | null;
};

/** Properties of an API key when it was created. The secret key is never included. */
export type HtmlCssToImageApiKeyCreatedData = {
	/** API ID used as the username when authenticating API requests. */
	api_id?: string | null;
	/** Display name, if one was given. */
	name?: string | null;
	/** Description of the key's purpose, if provided. */
	description?: string | null;
	/** Whether the key is enabled. */
	enabled?: boolean | null;
	/** Whether the key automatically receives all current and future permissions. */
	all_future_permissions?: boolean | null;
	permissions?: Array<string> | null;
};

export type HtmlCssToImageAsset = {
	id?: string | null;
	asset_path?: string | null;
	name?: string | null;
	original_file_name?: string | null;
	media_type?: HtmlCssToImageUserAssetsType | null;
	content_type?: HtmlCssToImageUserAssetsContentType | null;
	byte_size?: (number | string) | null;
	content_version?: (number | string) | null;
	asset_public?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	private_url?: string | null;
	public_url?: string | null;
};

export type HtmlCssToImageAssetStorageUsage = {
	total_bytes?: (number | string) | null;
	updated_at?: string | null;
	limit_bytes?: (number | string) | null;
	available_bytes?: (number | string) | null;
};

/** The organization's external ID and HCTI writer role ARN for an AWS IAM role trust policy. */
export type HtmlCssToImageAwsStorageExternalId = {
	/** Use this value for sts:ExternalId in the IAM role trust policy that grants HCTI access to your S3 bucket. */
	external_id?: string | null;
	/** Use this HCTI writer role ARN as Principal.AWS in the IAM role trust policy that grants HCTI access to your S3 bucket. */
	writer_role_arn?: string | null;
};

export type HtmlCssToImageAwsStorageRegion = string;

export type HtmlCssToImageBackblazeStorageRegion = string;

export type HtmlCssToImageBatchImageResult = {
	images?: Array<HtmlCssToImageImageResultWithId> | null;
};

/** New recordings in the same order as the requested variations. */
export type HtmlCssToImageBatchRecordingResult = {
	recordings?: Array<HtmlCssToImageRecordingCreateResponse> | null;
};

/** What made the call that caused an event. channel identifies the shape. */
export type HtmlCssToImageCallSourceMetadata =
	| HtmlCssToImageCallSourceMetadataCallSourceMetadataApi
	| HtmlCssToImageCallSourceMetadataCallSourceMetadataDashboard
	| HtmlCssToImageCallSourceMetadataCallSourceMetadataMcp
	| HtmlCssToImageCallSourceMetadataCallSourceMetadataAnonymous
	| HtmlCssToImageCallSourceMetadataCallSourceMetadataSystem;

/** An unauthenticated call, such as fetching an image by its signed URL. */
export type HtmlCssToImageCallSourceMetadataCallSourceMetadataAnonymous = {
	channel?: string | null;
	/** IP address the call came from, if known. */
	ip?: string | null;
	/** User agent the call was made with, if sent. */
	user_agent?: string | null;
};

/** A call authenticated with an API key. */
export type HtmlCssToImageCallSourceMetadataCallSourceMetadataApi = {
	channel?: string | null;
	/** API ID of the key that made the call, as used for Basic authentication. */
	api_id?: string | null;
	/** IP address the call came from, if known. */
	ip?: string | null;
	/** User agent the call was made with, if sent. */
	user_agent?: string | null;
};

/** A call made by a signed-in user from the dashboard. */
export type HtmlCssToImageCallSourceMetadataCallSourceMetadataDashboard = {
	channel?: string | null;
	/** ID of the user who made the call. */
	user_id?: string | null;
	/** IP address the call came from, if known. */
	ip?: string | null;
	/** User agent the call was made with, if sent. */
	user_agent?: string | null;
};

/** A call made by an MCP client. */
export type HtmlCssToImageCallSourceMetadataCallSourceMetadataMcp = {
	channel?: string | null;
	/** Name the MCP client registered with, if it gave one. */
	client_name?: string | null;
	/** MCP tool that made the call. */
	tool_name?: string | null;
	/** IP address the call came from, if known. */
	ip?: string | null;
	/** User agent the call was made with, if sent. */
	user_agent?: string | null;
};

/** HCTI acting on its own, such as billing updates, scheduled work, and support actions. No caller details are included. */
export type HtmlCssToImageCallSourceMetadataCallSourceMetadataSystem = {
	channel?: string | null;
};

export type HtmlCssToImageCloudflareStorageJurisdiction = string;

export type HtmlCssToImageColorSchemeType = string;

export type HtmlCssToImageCreateOrUpdateAssetResponse = {
	publication_error?: string | null;
	id?: string | null;
	asset_path?: string | null;
	name?: string | null;
	original_file_name?: string | null;
	media_type?: HtmlCssToImageUserAssetsType | null;
	content_type?: HtmlCssToImageUserAssetsContentType | null;
	byte_size?: (number | string) | null;
	content_version?: (number | string) | null;
	asset_public?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	private_url?: string | null;
	public_url?: string | null;
};

export type HtmlCssToImageDigitalOceanStorageRegion = string;

/** Confirmation that HCTI received your bug report, feature request, or suggestion. */
export type HtmlCssToImageFeedbackResponse = {
	/** Confirmation message for the feedback submission. */
	message?: string | null;
	/** ID for referencing the submitted feedback. */
	id?: string | null;
};

export type HtmlCssToImageHandlebarsHelperKind = string;

/** Metadata shared by all images. The image_type discriminator identifies the response as html_css, url, or templated. */
export type HtmlCssToImageImageBase =
	| HtmlCssToImageImageBaseImageHtmlCss
	| HtmlCssToImageImageBaseImageUrl
	| HtmlCssToImageImageBaseImageTemplated;

/** An image created from HTML and CSS, including its source content and stored rendering settings. The image_type is html_css. */
export type HtmlCssToImageImageBaseImageHtmlCss = {
	image_type?: string | null;
	/** CSS used to style the rendered HTML. */
	css?: string | null;
	/** Capture pixel ratio. A value of 2 produces two output pixels per CSS pixel in each dimension. */
	device_scale?: (number | string) | null;
	/** Google Font families to load, separated by a pipe, for example Roboto|Open Sans. */
	google_fonts?: string | null;
	/** HTML source supplied for rendering the image. */
	html?: string | null;
	/** Maximum loading wait in milliseconds before capture when the page continues loading content. */
	max_wait_ms?: (number | string) | null;
	/** Custom key-value metadata stored with the capture. */
	metadata?: Record<string, string> | null;
	/** Additional delay in milliseconds before taking the screenshot. */
	ms_delay?: (number | string) | null;
	/** Whether capture waits for the page to call ScreenshotReady(). Rendering fails if the readiness signal is not received. */
	render_when_ready?: boolean | null;
	/** CSS selector of the element to capture. When set, the image is cropped to the matching element. */
	selector?: string | null;
	/** Browser viewport height in CSS pixels. */
	viewport_height?: (number | string) | null;
	/** Browser viewport width in CSS pixels. */
	viewport_width?: (number | string) | null;
	pdf_options?: HtmlCssToImagePDFOptions | null;
	/** HTML/CSS captures use Twemoji by default; set true to disable it. URL captures inject Twemoji only when explicitly set to false. For URLs, omitted, null, or true leaves the page's emoji handling unchanged. */
	disable_twemoji?: boolean | null;
	/** Whether the image is restricted to being rendered and saved at most once. */
	max_render_once?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** IANA timezone identifier exposed to the rendered page, such as America/New_York or UTC. */
	timezone?: string | null;
	/** Whether the browser viewport emulates a mobile device. */
	viewport_mobile?: boolean | null;
	/** Whether the browser viewport emulates landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Whether the browser emulates support for touch input. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** ID of the proxy configured for browser requests, or null when no proxy is configured. */
	proxy_id?: string | null;
	/** ID of the configured storage destination for rendered files, or null when none is configured. */
	storage_destination_id?: string | null;
	/** Maximum output height in pixels for jumbo rendering. Used together with jumbo_max_width. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum output width in pixels for jumbo rendering. Used together with jumbo_max_height. */
	jumbo_max_width?: (number | string) | null;
	/** Whether the default browser background is transparent. Backgrounds explicitly set by the page still apply. */
	transparent_background?: boolean | null;
	/** Browser request overrides. Block rules match URL wildcard patterns and/or resource types; supplied matchers must all match. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
	/** Unique image ID. Use this value to retrieve image metadata or render the image. */
	id?: string | null;
	/** Date and time the image was created, in UTC. */
	created_at?: string | null;
	/** Last recorded date and time a rendered image was stored by HCTI, in UTC. Null when no stored render timestamp is available. This value can change after rendering again or be cleared when the stored render is removed. */
	last_render_stored_at?: string | null;
	/** ID of the Open Graph configuration that created this image, or null when the image is not associated with one. */
	og_config_id?: string | null;
	/** Content version of the Open Graph configuration associated with this image, or null when unavailable. */
	og_config_content_version?: (number | string) | null;
	/** Recorded date and time the base image was saved to its configured storage destination, in UTC. Null until a save is recorded; does not describe saves of resized or reformatted variants. */
	saved_to_storage_destination_at?: string | null;
	/** Whether HCTI storage is disabled for this image, recorded from the storage destination when the image was created. When true, rendered files are saved to the configured storage destination without a public HCTI image URL or HCTI CDN caching. */
	storage_destination_hcti_storage_disabled?: boolean | null;
};

/** An image created from a specific template version and resolved template values. The image_type is templated. */
export type HtmlCssToImageImageBaseImageTemplated = {
	image_type?: string | null;
	/** ID of the template used to create this image. */
	template_id?: string | null;
	/** Version of the template used to create this image. */
	template_version?: (number | string) | null;
	/** Resolved values supplied to the template for this image, keyed by template variable name. */
	template_values?: HtmlCssToImageJsonObject | null;
	/** Unique image ID. Use this value to retrieve image metadata or render the image. */
	id?: string | null;
	/** Date and time the image was created, in UTC. */
	created_at?: string | null;
	/** Last recorded date and time a rendered image was stored by HCTI, in UTC. Null when no stored render timestamp is available. This value can change after rendering again or be cleared when the stored render is removed. */
	last_render_stored_at?: string | null;
	/** ID of the Open Graph configuration that created this image, or null when the image is not associated with one. */
	og_config_id?: string | null;
	/** Content version of the Open Graph configuration associated with this image, or null when unavailable. */
	og_config_content_version?: (number | string) | null;
	/** Recorded date and time the base image was saved to its configured storage destination, in UTC. Null until a save is recorded; does not describe saves of resized or reformatted variants. */
	saved_to_storage_destination_at?: string | null;
	/** Whether HCTI storage is disabled for this image, recorded from the storage destination when the image was created. When true, rendered files are saved to the configured storage destination without a public HCTI image URL or HCTI CDN caching. */
	storage_destination_hcti_storage_disabled?: boolean | null;
};

/** An image created by capturing a web page, including its source URL and stored rendering settings. The image_type is url. */
export type HtmlCssToImageImageBaseImageUrl = {
	image_type?: string | null;
	/** CSS injected into the loaded URL to override styles on the page. */
	css?: string | null;
	/** Capture pixel ratio. A value of 2 produces two output pixels per CSS pixel in each dimension. */
	device_scale?: (number | string) | null;
	/** Whether the screenshot captures the entire scrollable page after scrolling down and back to the top. */
	full_screen?: boolean | null;
	/** Maximum loading wait in milliseconds before capture when the page continues loading content. */
	max_wait_ms?: (number | string) | null;
	/** Custom key-value metadata stored with the capture. */
	metadata?: Record<string, string> | null;
	/** Additional delay in milliseconds before taking the screenshot. */
	ms_delay?: (number | string) | null;
	/** Whether capture waits for the page to call ScreenshotReady(). Rendering fails if the readiness signal is not received. */
	render_when_ready?: boolean | null;
	/** CSS selector of the element to capture. When set, the image is cropped to the matching element. */
	selector?: string | null;
	/** Source URL of the web page to capture. */
	url?: string | null;
	/** Browser viewport height in CSS pixels. */
	viewport_height?: (number | string) | null;
	/** Browser viewport width in CSS pixels. */
	viewport_width?: (number | string) | null;
	pdf_options?: HtmlCssToImagePDFOptions | null;
	/** HTML/CSS captures use Twemoji by default; set true to disable it. URL captures inject Twemoji only when explicitly set to false. For URLs, omitted, null, or true leaves the page's emoji handling unchanged. */
	disable_twemoji?: boolean | null;
	/** Whether the image is restricted to being rendered and saved at most once. */
	max_render_once?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** IANA timezone identifier exposed to the rendered page, such as America/New_York or UTC. */
	timezone?: string | null;
	/** Whether the browser attempts to block cookie and consent banners before capture. */
	block_consent_banners?: boolean | null;
	/** Whether top-level page navigation includes the X-HCTI-SCREENSHOT: 1 header to identify the request as an HCTI screenshot. */
	identify_as_hcti?: boolean | null;
	/** Custom HTTP headers sent on top-level page navigations to the source URL's origin and any additional_header_origins. */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers, in the form scheme://host[:port] without a path. */
	additional_header_origins?: Array<string> | null;
	/** Whether custom headers are also sent on subrequests to the source URL's origin and any additional_header_origins. */
	include_headers_on_subrequests?: boolean | null;
	/** Whether the browser viewport emulates a mobile device. */
	viewport_mobile?: boolean | null;
	/** Whether the browser viewport emulates landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Whether the browser emulates support for touch input. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** ID of the proxy configured for browser requests, or null when no proxy is configured. */
	proxy_id?: string | null;
	/** ID of the configured storage destination for rendered files, or null when none is configured. */
	storage_destination_id?: string | null;
	/** Maximum output height in pixels for jumbo rendering. Used together with jumbo_max_width. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum output width in pixels for jumbo rendering. Used together with jumbo_max_height. */
	jumbo_max_width?: (number | string) | null;
	/** Whether the default browser background is transparent. Backgrounds explicitly set by the page still apply. */
	transparent_background?: boolean | null;
	/** Browser request overrides. Block rules match URL wildcard patterns and/or resource types; supplied matchers must all match. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
	/** Unique image ID. Use this value to retrieve image metadata or render the image. */
	id?: string | null;
	/** Date and time the image was created, in UTC. */
	created_at?: string | null;
	/** Last recorded date and time a rendered image was stored by HCTI, in UTC. Null when no stored render timestamp is available. This value can change after rendering again or be cleared when the stored render is removed. */
	last_render_stored_at?: string | null;
	/** ID of the Open Graph configuration that created this image, or null when the image is not associated with one. */
	og_config_id?: string | null;
	/** Content version of the Open Graph configuration associated with this image, or null when unavailable. */
	og_config_content_version?: (number | string) | null;
	/** Recorded date and time the base image was saved to its configured storage destination, in UTC. Null until a save is recorded; does not describe saves of resized or reformatted variants. */
	saved_to_storage_destination_at?: string | null;
	/** Whether HCTI storage is disabled for this image, recorded from the storage destination when the image was created. When true, rendered files are saved to the configured storage destination without a public HCTI image URL or HCTI CDN caching. */
	storage_destination_hcti_storage_disabled?: boolean | null;
};

/** A page of created images belonging to the authenticated organization, excluding deleted images. */
export type HtmlCssToImageImagePageResult = {
	/** Image summaries returned on this page. */
	images?: Array<HtmlCssToImageSimpleImage> | null;
	/** Opaque continuation token. Pass this value as page_token to retrieve the next page when has_next_page is true. */
	next_page_token?: string | null;
	/** Whether another page of results is available. */
	has_next_page?: boolean | null;
};

export type HtmlCssToImageImageResultWithId = {
	url?: string | null;
	id?: string | null;
};

export type HtmlCssToImageImageStoredLocation = string;

/** The storage destination object the media was saved to. */
export type HtmlCssToImageImageStoredLocationDetails = {
	/** ID of the storage destination. */
	storage_destination_id?: string | null;
	/** Bucket the media was written to. */
	bucket?: string | null;
	/** Object key the media was written to, including any key prefix. */
	path?: string | null;
};

/** A saved image template version. template_type identifies the html_css or blocks variant. Use id as the template identifier and version to render a specific saved version. Nullable rendering settings are stored overrides; null means the setting is unset. */
export type HtmlCssToImageImageTemplateBase =
	| HtmlCssToImageImageTemplateBaseImageTemplateHtmlCss
	| HtmlCssToImageImageTemplateBaseImageTemplateBlocks;

/** A template with template_type: blocks, authored in the visual template editor. Contains block counts and variable requirements for rendering. Edit the block design in the template editor. */
export type HtmlCssToImageImageTemplateBaseImageTemplateBlocks = {
	template_type?: string | null;
	/** The number of each block type used in this template. */
	block_counts?: Record<string, number | string> | null;
	/** Discovered template variables and their value requirements. Use these entries to prepare template_values for a rendering request. */
	variables?: Array<HtmlCssToImageTemplateVariable> | null;
	/** Unique template identifier used when rendering or updating this template. */
	id?: string | null;
	/** Saved template version identifier. Specify it when rendering to select this exact version. */
	version?: (number | string) | null;
	/** UTC timestamp when this template version was created. */
	created_at?: string | null;
	/** UTC timestamp when this template version was last updated. */
	updated_at?: string | null;
	/** Number of image creations recorded for this template version. Organization-wide image-credit usage is reported separately. */
	render_count?: (number | string) | null;
	/** The name of the template, used to identify it in your account. */
	name?: string | null;
	/** A description of the template. */
	description?: string | null;
	/** Capture pixel ratio. A value of 2 produces two output pixels per CSS pixel in each dimension. */
	device_scale?: (number | string) | null;
	/** Maximum loading wait in milliseconds before capture when the page continues loading content. */
	max_wait_ms?: (number | string) | null;
	/** Additional delay in milliseconds before taking the screenshot. */
	ms_delay?: (number | string) | null;
	/** Whether capture waits for the page to call ScreenshotReady(). Rendering fails if the readiness signal is not received. */
	render_when_ready?: boolean | null;
	/** CSS selector of the element to capture. When set, the image is cropped to the matching element. */
	selector?: string | null;
	/** Browser viewport height in CSS pixels. */
	viewport_height?: (number | string) | null;
	/** Browser viewport width in CSS pixels. */
	viewport_width?: (number | string) | null;
	/** Whether native emoji rendering is used instead of Twemoji. Null leaves the rendering default in effect. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** IANA timezone identifier exposed to the rendered page, such as America/New_York or UTC. */
	timezone?: string | null;
	/** Whether the browser viewport emulates a mobile device. */
	viewport_mobile?: boolean | null;
	/** Whether the browser viewport emulates landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Whether the browser emulates support for touch input. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** ID of the proxy configured for browser requests, or null when no proxy is configured. */
	proxy_id?: string | null;
	/** ID of the configured storage destination for rendered files, or null when none is configured. */
	storage_destination_id?: string | null;
	/** Maximum output height in pixels for jumbo rendering. Used together with jumbo_max_width. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum output width in pixels for jumbo rendering. Used together with jumbo_max_height. */
	jumbo_max_width?: (number | string) | null;
	/** Whether the default browser background is transparent. Backgrounds explicitly set by the page still apply. */
	transparent_background?: boolean | null;
	/** Browser request overrides. Block rules match URL wildcard patterns and/or resource types; supplied matchers must all match. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
};

/** A template with template_type: html_css. Contains the saved HTML, CSS, and rendering settings. Supply template_values when rendering to substitute placeholder values; update the template to change the saved design. */
export type HtmlCssToImageImageTemplateBaseImageTemplateHtmlCss = {
	template_type?: string | null;
	/** CSS used to style your templated images. You cannot use handlebars inside of the CSS; if you want to define variables for your CSS, it should be inlined in your HTML. */
	css?: string | null;
	/** HTML to render for your template. Use handlebars to place variables that will be substituted in the final rendered image. */
	html?: string | null;
	/** Google Font families loaded for this template, separated by |. The HTML or CSS must reference the families to use them. */
	google_fonts?: string | null;
	/** Unique template identifier used when rendering or updating this template. */
	id?: string | null;
	/** Saved template version identifier. Specify it when rendering to select this exact version. */
	version?: (number | string) | null;
	/** UTC timestamp when this template version was created. */
	created_at?: string | null;
	/** UTC timestamp when this template version was last updated. */
	updated_at?: string | null;
	/** Number of image creations recorded for this template version. Organization-wide image-credit usage is reported separately. */
	render_count?: (number | string) | null;
	/** The name of the template, used to identify it in your account. */
	name?: string | null;
	/** A description of the template. */
	description?: string | null;
	/** Capture pixel ratio. A value of 2 produces two output pixels per CSS pixel in each dimension. */
	device_scale?: (number | string) | null;
	/** Maximum loading wait in milliseconds before capture when the page continues loading content. */
	max_wait_ms?: (number | string) | null;
	/** Additional delay in milliseconds before taking the screenshot. */
	ms_delay?: (number | string) | null;
	/** Whether capture waits for the page to call ScreenshotReady(). Rendering fails if the readiness signal is not received. */
	render_when_ready?: boolean | null;
	/** CSS selector of the element to capture. When set, the image is cropped to the matching element. */
	selector?: string | null;
	/** Browser viewport height in CSS pixels. */
	viewport_height?: (number | string) | null;
	/** Browser viewport width in CSS pixels. */
	viewport_width?: (number | string) | null;
	/** Whether native emoji rendering is used instead of Twemoji. Null leaves the rendering default in effect. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** IANA timezone identifier exposed to the rendered page, such as America/New_York or UTC. */
	timezone?: string | null;
	/** Whether the browser viewport emulates a mobile device. */
	viewport_mobile?: boolean | null;
	/** Whether the browser viewport emulates landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Whether the browser emulates support for touch input. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** ID of the proxy configured for browser requests, or null when no proxy is configured. */
	proxy_id?: string | null;
	/** ID of the configured storage destination for rendered files, or null when none is configured. */
	storage_destination_id?: string | null;
	/** Maximum output height in pixels for jumbo rendering. Used together with jumbo_max_width. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum output width in pixels for jumbo rendering. Used together with jumbo_max_height. */
	jumbo_max_width?: (number | string) | null;
	/** Whether the default browser background is transparent. Backgrounds explicitly set by the page still apply. */
	transparent_background?: boolean | null;
	/** Browser request overrides. Block rules match URL wildcard patterns and/or resource types; supplied matchers must all match. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
};

export type HtmlCssToImageJsonNode = HtmlCssToImageJsonValue;

export type HtmlCssToImageJsonObject = Record<string, HtmlCssToImageJsonValue>;

export type HtmlCssToImageListOfTemplates = {
	data?: Array<HtmlCssToImageImageTemplateBase> | null;
	pagination?: HtmlCssToImagePaginationInfoOflong | null;
};

/** Text that may be truncated for size: the full text when it is short, otherwise its start and end with its full length. */
export type HtmlCssToImageMaybeTruncatedString = {
	/** The text, or its start when truncated is true. */
	value?: string | null;
	/** Whether the text was cut to keep the payload small. When true, value holds its start and ender its last characters; fetch the resource for the full text. */
	truncated?: boolean | null;
	/** Length of the full text in characters. */
	length?: (number | string) | null;
	/** The full text's last characters when truncated is true; null otherwise. */
	ender?: string | null;
};

export type HtmlCssToImageMediaType = string;

/** An Open Graph image configuration. */
export type HtmlCssToImageOgConfig =
	| HtmlCssToImageOgConfigOgConfigHtmlCss
	| HtmlCssToImageOgConfigOgConfigTemplated;

/** Properties of an Open Graph image configuration when it was created. config_type identifies the html_css or templated variant. */
export type HtmlCssToImageOgConfigCreatedData =
	| HtmlCssToImageOgConfigCreatedDataOgConfigCreatedDataHtmlCss
	| HtmlCssToImageOgConfigCreatedDataOgConfigCreatedDataTemplated;

/** Properties of an html_css Open Graph configuration when it was created. */
export type HtmlCssToImageOgConfigCreatedDataOgConfigCreatedDataHtmlCss = {
	config_type?: string | null;
	default_options?: HtmlCssToImageOgDefaultImageOptions | null;
	css?: HtmlCssToImageMaybeTruncatedString | null;
	/** Whether image options are extracted from page metadata. When disabled, only the configured defaults are used. */
	extract_values?: boolean | null;
	/** Optional display name. */
	name?: string | null;
	/** Optional description. */
	description?: string | null;
	/** Base URL of the pages this configuration generates images for. */
	base_url?: string | null;
	/** How images are sized for different social platforms. */
	optimization_mode?: HtmlCssToImageOgSocialSizeOptimizationMode | null;
	/** Whether the configuration is enabled to serve Open Graph images. */
	enabled?: boolean | null;
	/** Seconds before a generated image is refreshed. */
	refresh_interval_s?: (number | string) | null;
};

/** Properties of a templated Open Graph configuration when it was created. */
export type HtmlCssToImageOgConfigCreatedDataOgConfigCreatedDataTemplated = {
	config_type?: string | null;
	/** ID of the template used to render images. */
	template_id?: string | null;
	/** Template version used to render images. Null means the latest version is used. */
	template_version?: (number | string) | null;
	/** Mappings from page metadata to template fields. */
	template_values_mapping?: Array<HtmlCssToImageOgTemplateValueMapping> | null;
	/** Custom HTTP headers sent on top-level page navigations to the source website's origin and any additional_header_origins. */
	headers?: Record<string, string> | null;
	/** Additional origins allowed to receive custom headers. */
	additional_header_origins?: Array<string> | null;
	/** Optional display name. */
	name?: string | null;
	/** Optional description. */
	description?: string | null;
	/** Base URL of the pages this configuration generates images for. */
	base_url?: string | null;
	/** How images are sized for different social platforms. */
	optimization_mode?: HtmlCssToImageOgSocialSizeOptimizationMode | null;
	/** Whether the configuration is enabled to serve Open Graph images. */
	enabled?: boolean | null;
	/** Seconds before a generated image is refreshed. */
	refresh_interval_s?: (number | string) | null;
};

/** An Open Graph configuration that renders page HTML/CSS. */
export type HtmlCssToImageOgConfigOgConfigHtmlCss = {
	config_type?: string | null;
	default_options?: HtmlCssToImageOgDefaultImageOptions | null;
	/** Whether image options are extracted from page metadata. When disabled, only the configured defaults are used. */
	extract_values?: boolean | null;
	id?: string | null;
	/** Domain identifier used in this configuration's Open Graph image URLs. */
	domain_id?: string | null;
	name?: string | null;
	description?: string | null;
	base_url?: string | null;
	optimization_mode?: HtmlCssToImageOgSocialSizeOptimizationMode | null;
	/** Whether the configuration is enabled to serve Open Graph images. */
	enabled?: boolean | null;
	refresh_interval_s?: (number | string) | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** An Open Graph configuration that renders a template using extracted page metadata. */
export type HtmlCssToImageOgConfigOgConfigTemplated = {
	config_type?: string | null;
	/** ID of the template used to render images. */
	template_id?: string | null;
	/** Template version used to render images. Null means the latest version is used. */
	template_version?: (number | string) | null;
	/** Mappings from page metadata to template fields. Each mapping uses either a meta_key or a fallback. */
	template_values_mapping?: Array<HtmlCssToImageOgTemplateValueMapping> | null;
	/** Custom HTTP headers sent on top-level page navigations to the source website's origin and any additional_header_origins. */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers, in the format scheme://host[:port] without a path. */
	additional_header_origins?: Array<string> | null;
	id?: string | null;
	/** Domain identifier used in this configuration's Open Graph image URLs. */
	domain_id?: string | null;
	name?: string | null;
	description?: string | null;
	base_url?: string | null;
	optimization_mode?: HtmlCssToImageOgSocialSizeOptimizationMode | null;
	/** Whether the configuration is enabled to serve Open Graph images. */
	enabled?: boolean | null;
	refresh_interval_s?: (number | string) | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type HtmlCssToImageOgDefaultImageOptions = {
	/** CSS injected into the loaded page to override its styles. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
	device_scale?: (number | string) | null;
	/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
	max_wait_ms?: (number | string) | null;
	/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
	ms_delay?: (number | string) | null;
	/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
	render_when_ready?: boolean | null;
	/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
	selector?: string | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
	viewport_width?: (number | string) | null;
	/** Set explicitly to false to inject Twemoji into the captured URL page. Omitted, null, or true leaves the page's emoji handling unchanged and does not disable the website's own emoji scripts. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
	timezone?: string | null;
	/** Attempt to block cookie/consent banners from displaying. */
	block_consent_banners?: boolean | null;
	/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
	identify_as_hcti?: boolean | null;
	/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. For GET and form-encoded requests, repeat this parameter using the format… */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. For GET and form-encoded requests, repeat this parameter for each origin. */
	additional_header_origins?: Array<string> | null;
	/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. Requires at least one header. */
	include_headers_on_subrequests?: boolean | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	proxy_id?: string | null;
	storage_destination_id?: string | null;
	/** Specifies whether the image is rendered with a transparent background. */
	transparent_background?: boolean | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
};

/** How images are sized for different social platforms. */
export type HtmlCssToImageOgSocialSizeOptimizationMode = string;

export type HtmlCssToImageOgTemplateValueFallback = string;

/** Maps page metadata to a template field. Supply exactly one of meta_key or fallback. */
export type HtmlCssToImageOgTemplateValueMapping = {
	/** Template field path to populate, up to 128 characters. */
	template_key?: string | null;
	/** Meta tag name or property, such as og:title or twitter:description. Supply this or fallback, not both. */
	meta_key?: string | null;
	fallback?: HtmlCssToImageOgTemplateValueFallback | null;
};

export type HtmlCssToImagePDFOptions = {
	/** Height of the page, with unit (px, in, cm, mm, pt) */
	page_height?: string | null;
	/** Width of the page, with unit (px, in, cm, mm, pt) */
	page_width?: string | null;
	/** Scale of the webpage rendering. Defaults to 1. */
	scale?: (number | string) | null;
	/** Margins of the webpage rendering. Defaults to 0. 4 values must be supplied: top, right, bottom, left. Units are px, cm, in, mm, or pt. */
	margins?: Array<string> | null;
	/** Print background graphics. */
	print_background?: boolean | null;
};

export type HtmlCssToImagePaginatedListBaseOfApiKeyAndstring = {
	data?: Array<HtmlCssToImageApiKey> | null;
	pagination?: HtmlCssToImagePaginationInfoOfstring | null;
};

export type HtmlCssToImagePaginatedListBaseOfAssetAndstring = {
	data?: Array<HtmlCssToImageAsset> | null;
	pagination?: HtmlCssToImagePaginationInfoOfstring | null;
};

export type HtmlCssToImagePaginatedListBaseOfOgConfigAndstring = {
	data?: Array<HtmlCssToImageOgConfig> | null;
	pagination?: HtmlCssToImagePaginationInfoOfstring | null;
};

export type HtmlCssToImagePaginatedListBaseOfProxyAndstring = {
	data?: Array<HtmlCssToImageProxy> | null;
	pagination?: HtmlCssToImagePaginationInfoOfstring | null;
};

export type HtmlCssToImagePaginatedListBaseOfStorageDestinationAndstring = {
	data?: Array<HtmlCssToImageStorageDestination> | null;
	pagination?: HtmlCssToImagePaginationInfoOfstring | null;
};

export type HtmlCssToImagePaginatedListBaseOfWebhookAndstring = {
	data?: Array<HtmlCssToImageWebhook> | null;
	pagination?: HtmlCssToImagePaginationInfoOfstring | null;
};

export type HtmlCssToImagePaginationInfoOflong = {
	next_page_start?: (number | string) | null;
};

export type HtmlCssToImagePaginationInfoOfstring = {
	next_page_start?: string | null;
};

/** Image usage within a single billing period. */
export type HtmlCssToImagePerBillingPeriodCounter = {
	/** Number of images counted in this billing period. For a period still in progress, this is the usage recorded so far. */
	total_images?: (number | string) | null;
	/** Start of the billing period, as an ISO 8601 UTC timestamp. */
	start?: string | null;
	/** End of the billing period, as an ISO 8601 UTC timestamp, when available. A future timestamp indicates a period that has not yet ended. */
	end?: string | null;
};

export type HtmlCssToImageProxy = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	port?: (number | string) | null;
	bypass_hosts?: Array<string> | null;
	/** Configured proxy username, or null when authentication is not configured. An empty string is a valid username. Passwords are never returned. */
	username?: string | null;
	/** Whether the proxy is enabled. */
	enabled?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** Properties of a proxy when it was created. The password is never included. */
export type HtmlCssToImageProxyCreatedData = {
	/** Display name for the proxy. */
	name?: string | null;
	/** Proxy server URL. */
	url?: string | null;
	/** Proxy server port, or null to use the URL scheme's default. */
	port?: (number | string) | null;
	/** Hosts that bypass the proxy. */
	bypass_hosts?: Array<string> | null;
	/** Proxy username, or null when authentication is not configured. */
	username?: string | null;
	/** Whether a password is set. */
	password_assigned?: boolean | null;
	/** Whether the proxy is enabled. */
	enabled?: boolean | null;
};

/** One action in the recording timeline, selected by its type discriminator. Actions run in order; nested branches contain ordinary actions and do not inherit selectors. */
export type HtmlCssToImageRecordingAction =
	| HtmlCssToImageRecordingActionScrollAction
	| HtmlCssToImageRecordingActionStallAction
	| HtmlCssToImageRecordingActionLocateSelectorAction
	| HtmlCssToImageRecordingActionClickAction
	| HtmlCssToImageRecordingActionErrorAction
	| HtmlCssToImageRecordingActionSimpleScrollAction
	| HtmlCssToImageRecordingActionExecuteJavaScriptAction;

/** Find and click an element, scrolling it into view when needed. */
export type HtmlCssToImageRecordingActionClickAction = {
	type?: string | null;
	/** CSS selector for the element to click. */
	selector?: string | null;
	/** Maximum wait for the element in milliseconds. Defaults to 0, which performs a single check. The recording deadline can end the wait earlier. */
	timeout_ms?: (number | string) | null;
	/** Actions to run when the click target is missing. Omitted, null, or empty continues. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingAction> | null;
	button?: HtmlCssToImageRecordingMouseButton | null;
	/** Click count reported to the page, from 1 to 3. Defaults to 1. This sets the click event count; it does not repeat the action. */
	count?: (number | string) | null;
	/** Time between mouse down and mouse up, from 0 to 5000 milliseconds. Defaults to 0. */
	delay_ms?: (number | string) | null;
	/** Horizontal offset in CSS pixels from the element's border-box top-left. If either offset is supplied, the other defaults to 0; otherwise the default clickable point is used. */
	offset_x?: (number | string) | null;
	/** Vertical offset in CSS pixels from the element's border-box top-left. If either offset is supplied, the other defaults to 0; otherwise the default clickable point is used. */
	offset_y?: (number | string) | null;
};

/** Fail the recording and stop executing actions. Must be the last action in its array. */
export type HtmlCssToImageRecordingActionErrorAction = {
	type?: string | null;
};

/** Execute JavaScript in the page while recording continues, awaiting any returned promise. */
export type HtmlCssToImageRecordingActionExecuteJavaScriptAction = {
	type?: string | null;
	/** JavaScript async function body. Supports await; its return value is ignored. For example: await new Promise(resolve => setTimeout(resolve, 500)); */
	script?: string | null;
	/** Maximum execution time in milliseconds. Zero or omitted uses the page timeout. Maximum 90000. Recording time and wall time are both bounded. */
	timeout_ms?: (number | string) | null;
	/** Actions to run if the script throws or times out. Null or omitted fails the recording; an empty array ignores the error. A timeout cannot undo side effects or cancel promises and timers already created by the script. */
	if_error?: Array<HtmlCssToImageRecordingAction> | null;
};

/** Look for a matching element and execute the corresponding branch. Branch actions supply their own selectors. */
export type HtmlCssToImageRecordingActionLocateSelectorAction = {
	type?: string | null;
	/** CSS selector of the element to find. */
	selector?: string | null;
	/** Maximum wait for the element in milliseconds. Defaults to 0, which performs a single check. The recording deadline can end the wait earlier. */
	timeout_ms?: (number | string) | null;
	/** Actions to run when the element is found. Omitted, null, or empty continues. Actions do not inherit the lookup's selector. */
	if_found?: Array<HtmlCssToImageRecordingAction> | null;
	/** Actions to run when the element is not found before timeout. Omitted, null, or empty continues. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingAction> | null;
};

/** Scroll through an ordered sequence of timed movements in the document or a selected container. */
export type HtmlCssToImageRecordingActionScrollAction = {
	type?: string | null;
	/** CSS selector for a scrollable container. Omitted or null scrolls the document. */
	container_selector?: string | null;
	/** Ordered scroll movements. At least one step is required. */
	steps?: Array<HtmlCssToImageScrollStep> | null;
	/** Actions to run if the selected container is missing. Omitted, null, or empty skips this scroll action; it never falls back to the document. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingAction> | null;
};

/** Scroll down repeatedly until reaching the bottom or the recording deadline. Each movement has its own duration and easing, followed by a pause. */
export type HtmlCssToImageRecordingActionSimpleScrollAction = {
	type?: string | null;
	/** Duration of each scroll movement in milliseconds. Defaults to 800. Must be between 1 and 90000. */
	scroll_duration_ms?: (number | string) | null;
	/** Pause after each completed scroll, before the next starts. Defaults to 400 milliseconds. Zero means no pause. The pause also allows newly loaded content to appear before confirming the bottom. */
	ms_between_scrolls?: (number | string) | null;
	/** Distance per scroll. Accepts a positive number of CSS pixels, a px string such as 900px, or a viewport-height string such as 95vh. Defaults to 95vh. */
	scroll_distance?: HtmlCssToImageJsonValue | null;
	easing?: HtmlCssToImageScrollEasing | null;
	/** Time to stall after reaching the bottom, limited by the remaining recording time. Defaults to 0 milliseconds. No stall is added if scrolling runs out of time before reaching the bottom. */
	stall_at_end_ms?: (number | string) | null;
};

/** Wait while recording and page activity continue. */
export type HtmlCssToImageRecordingActionStallAction = {
	type?: string | null;
	/** Wait duration in milliseconds. Must be nonnegative. The recording deadline can end the wait early. */
	duration_ms?: (number | string) | null;
};

/** Supply exactly one source, asset_id or url. */
export type HtmlCssToImageRecordingAudioInput =
	| {
			asset_id?: string | null;
	  }
	| {
			url?: string | null;
	  };

/** Metadata and stored settings for a recording. The recording_type discriminator identifies HTML/CSS or URL input. Optional settings may be null when not explicitly supplied. */
export type HtmlCssToImageRecordingBase =
	| HtmlCssToImageRecordingBaseRecordingHtmlCss
	| HtmlCssToImageRecordingBaseRecordingUrl;

/** Metadata and stored rendering settings for a recording created from HTML and optional CSS. */
export type HtmlCssToImageRecordingBaseRecordingHtmlCss = {
	recording_type?: string | null;
	/** CSS used to style the rendered HTML. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. */
	device_scale?: (number | string) | null;
	/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
	google_fonts?: string | null;
	/** HTML document or fragment to capture. HTML fragments are rendered in a wrapper document unless a complete HTML document is supplied. */
	html?: string | null;
	/** Custom key-value metadata stored with the capture. */
	metadata?: Record<string, string> | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. */
	viewport_width?: (number | string) | null;
	/** Twemoji is enabled by default. Set true to disable automatic emoji replacement and use the supplied fonts or native emoji fonts instead. Omitted, null, or false keeps Twemoji enabled. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** Sets the IANA timezone used by Chrome while rendering. */
	timezone?: string | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** Specifies which configured organization proxy to use when rendering. */
	proxy_id?: string | null;
	/** Specifies which configured organization storage destination receives the rendered output. */
	storage_destination_id?: string | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
	/** Requested recording duration in milliseconds, measured after the trigger fires and interpreted by duration_mode. */
	duration_ms?: (number | string) | null;
	trigger?: HtmlCssToImageRecordingTrigger | null;
	/** Optional ordered actions to execute while recording. Omitted, null, or empty actions record the page for duration_ms without interactions. Supports simple_scroll, scroll, stall, click, locate_selector, execute_javascript, and error. Branches return to the parent sequence when complete. */
	actions?: Array<HtmlCssToImageRecordingAction> | null;
	output?: HtmlCssToImageRecordingOutputOptions | null;
	duration_mode?: HtmlCssToImageRecordingDurationMode | null;
	/** Skip the preparation scroll that loads lazy content before capture when any action or nested branch scrolls. Defaults to false. This does not remove scrolling actions from the recording. */
	skip_scroll_preload?: boolean | null;
	audio?: HtmlCssToImageRecordingAudioInput | null;
	/** URL for retrieving the recorded media, including its format extension. */
	recording_url?: string | null;
	/** Unique recording ID. Use this value to retrieve recording metadata, status, or media. */
	id?: string | null;
	/** Date and time the recording was created, in UTC. */
	created_at?: string | null;
	/** Date and time the recording record was last updated, in UTC. */
	updated_at?: string | null;
	/** Current recording status. Processing includes preparation and capture. */
	status?: HtmlCssToImageRecordingStatus | null;
	/** Date and time of the most recent processing-state transition, in UTC. This can change while the public status remains processing. */
	status_entered_at?: string | null;
	/** Number of recording attempts started, including retries. */
	attempt_count?: (number | string) | null;
	error?: HtmlCssToImageRecordingError | null;
	/** Number of render credits recorded for this recording. */
	credit_count?: (number | string) | null;
	/** Duration of the saved media in milliseconds, or null until measured. This can differ from the requested duration according to duration_mode. */
	stored_duration_ms?: (number | string) | null;
	/** Last recorded date and time the recording was stored by HCTI, in UTC. Null when no stored recording timestamp is available. */
	last_render_stored_at?: string | null;
	/** Recorded date and time the recording was saved to its configured storage destination, in UTC. Null until a save is recorded. */
	saved_to_storage_destination_at?: string | null;
	/** Whether HCTI storage is disabled for this recording, recorded from the storage destination when it was created. When true, media is saved to the configured storage destination without HCTI media hosting or CDN caching. */
	storage_destination_hcti_storage_disabled?: boolean | null;
};

/** Metadata and stored rendering settings for a recording created from a URL. */
export type HtmlCssToImageRecordingBaseRecordingUrl = {
	recording_type?: string | null;
	/** CSS injected into the loaded URL to override styles on the page. */
	css?: string | null;
	/** Adjusts the pixel ratio used for capture. */
	device_scale?: (number | string) | null;
	/** Custom key-value metadata stored with the capture. */
	metadata?: Record<string, string> | null;
	/** Public HTTP or HTTPS URL to capture. */
	url?: string | null;
	/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. */
	viewport_height?: (number | string) | null;
	/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. */
	viewport_width?: (number | string) | null;
	/** Set explicitly to false to inject Twemoji into the loaded page. Omitted, null, or true leaves the page's emoji handling unchanged and does not disable the website's own emoji scripts. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** Sets the IANA timezone used by Chrome while rendering. */
	timezone?: string | null;
	/** Attempt to block cookie/consent banners from displaying. */
	block_consent_banners?: boolean | null;
	/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
	identify_as_hcti?: boolean | null;
	/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. */
	headers?: Record<string, string> | null;
	/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. */
	additional_header_origins?: Array<string> | null;
	/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. */
	include_headers_on_subrequests?: boolean | null;
	/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
	viewport_mobile?: boolean | null;
	/** Specifies whether the emulated viewport is in landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Specifies whether the emulated viewport supports touch events. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** Specifies which configured organization proxy to use when rendering. */
	proxy_id?: string | null;
	/** Specifies which configured organization storage destination receives the rendered output. */
	storage_destination_id?: string | null;
	/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
	/** Requested recording duration in milliseconds, measured after the trigger fires and interpreted by duration_mode. */
	duration_ms?: (number | string) | null;
	trigger?: HtmlCssToImageRecordingTrigger | null;
	/** Optional ordered actions to execute while recording. Omitted, null, or empty actions record the page for duration_ms without interactions. Supports simple_scroll, scroll, stall, click, locate_selector, execute_javascript, and error. Branches return to the parent sequence when complete. */
	actions?: Array<HtmlCssToImageRecordingAction> | null;
	output?: HtmlCssToImageRecordingOutputOptions | null;
	duration_mode?: HtmlCssToImageRecordingDurationMode | null;
	/** Skip the preparation scroll that loads lazy content before capture when any action or nested branch scrolls. Defaults to false. This does not remove scrolling actions from the recording. */
	skip_scroll_preload?: boolean | null;
	audio?: HtmlCssToImageRecordingAudioInput | null;
	/** URL for retrieving the recorded media, including its format extension. */
	recording_url?: string | null;
	/** Unique recording ID. Use this value to retrieve recording metadata, status, or media. */
	id?: string | null;
	/** Date and time the recording was created, in UTC. */
	created_at?: string | null;
	/** Date and time the recording record was last updated, in UTC. */
	updated_at?: string | null;
	/** Current recording status. Processing includes preparation and capture. */
	status?: HtmlCssToImageRecordingStatus | null;
	/** Date and time of the most recent processing-state transition, in UTC. This can change while the public status remains processing. */
	status_entered_at?: string | null;
	/** Number of recording attempts started, including retries. */
	attempt_count?: (number | string) | null;
	error?: HtmlCssToImageRecordingError | null;
	/** Number of render credits recorded for this recording. */
	credit_count?: (number | string) | null;
	/** Duration of the saved media in milliseconds, or null until measured. This can differ from the requested duration according to duration_mode. */
	stored_duration_ms?: (number | string) | null;
	/** Last recorded date and time the recording was stored by HCTI, in UTC. Null when no stored recording timestamp is available. */
	last_render_stored_at?: string | null;
	/** Recorded date and time the recording was saved to its configured storage destination, in UTC. Null until a save is recorded. */
	saved_to_storage_destination_at?: string | null;
	/** Whether HCTI storage is disabled for this recording, recorded from the storage destination when it was created. When true, media is saved to the configured storage destination without HCTI media hosting or CDN caching. */
	storage_destination_hcti_storage_disabled?: boolean | null;
};

/** A created or deduplicated recording and its status and media URLs. */
export type HtmlCssToImageRecordingCreateResponse = {
	/** Unique recording ID. */
	id?: string | null;
	/** Authenticated endpoint for checking recording status. */
	status_url?: string | null;
	/** Media URL with its format extension. Retrieving it starts deferred rendering and waits for processing. Media is hosted here only when HCTI storage is enabled. */
	recording_url?: string | null;
};

export type HtmlCssToImageRecordingDurationMode = string;

/** Error information from a recording attempt. */
export type HtmlCssToImageRecordingError = {
	/** Machine-readable error code identifying the failure. */
	code?: string | null;
	/** Human-readable explanation of the failure. */
	message?: string | null;
	/** Date and time the error occurred, in UTC. */
	occurred_at?: string | null;
	/** Whether this kind of error is eligible for retry. A further attempt still depends on the remaining retry budget and the recording's status. */
	retryable?: boolean | null;
	/** Path to the action associated with the failure, such as actions[1].if_found[0], or null when the error is not associated with an action. */
	action_path?: string | null;
};

export type HtmlCssToImageRecordingFormat = string;

export type HtmlCssToImageRecordingMouseButton = string;

/** Output format, frame rate, and scaling for a recording. */
export type HtmlCssToImageRecordingOutputOptions = {
	format?: HtmlCssToImageRecordingFormat | null;
	/** Frames per second. Defaults to 15 for GIF and 30 for MP4/WebM. GIF accepts 10–50; MP4 and WebM accept 10–120. Higher frame rates increase capture and encoding work. */
	fps?: (number | string) | null;
	/** Scale captured pixel dimensions without changing the browser viewport or page layout. Defaults to 1; 0.5 halves both dimensions. Must be finite and greater than 0.01, producing dimensions between 2 and 6000 pixels after device_scale and output scaling. Video dimensions may be rounded for codec… */
	scale?: (number | string) | null;
};

/** A page of recordings belonging to the authenticated organization, newest first and excluding deleted recordings. */
export type HtmlCssToImageRecordingPageResult = {
	/** Recording summaries returned on this page. */
	recordings?: Array<HtmlCssToImageSimpleRecording> | null;
	/** Opaque continuation token. Pass this value as page_token to retrieve the next page when has_next_page is true. Empty when no next page is available. */
	next_page_token?: string | null;
	/** Whether another page of results is available. */
	has_next_page?: boolean | null;
};

/** Public recording lifecycle status. Awaiting_render, processing, and pending_retry are nonterminal; ready, failed, and cancelled are terminal. */
export type HtmlCssToImageRecordingStatus = string;

/** Current recording status and attempt information, without source content or rendering settings. */
export type HtmlCssToImageRecordingStatusResponse = {
	/** Duration of the saved media in milliseconds, or null until measured. This is the output duration, not processing time. */
	stored_duration_ms?: (number | string) | null;
	/** When true, media is saved only to the configured customer storage destination and is not hosted at recording_url. */
	storage_destination_hcti_storage_disabled?: boolean | null;
	/** URL for retrieving the recorded media, including its format extension. */
	recording_url?: string | null;
	/** Unique recording ID. */
	id?: string | null;
	/** Current recording status. Processing includes preparation and capture. */
	status?: HtmlCssToImageRecordingStatus | null;
	/** Date and time of the most recent processing-state transition, in UTC. This can change while the public status remains processing. */
	status_entered_at?: string | null;
	/** Number of recording attempts started, including retries. */
	attempt_count?: (number | string) | null;
	error?: HtmlCssToImageRecordingError | null;
};

/** Controls when capture and actions start, after page preparation. Select a trigger with the type discriminator. */
export type HtmlCssToImageRecordingTrigger =
	| HtmlCssToImageRecordingTriggerImmediateTrigger
	| HtmlCssToImageRecordingTriggerElementVisibleTrigger
	| HtmlCssToImageRecordingTriggerFunctionCallTrigger;

/** Wait for a matching element to become visible before starting recording. Fails if the timeout expires. */
export type HtmlCssToImageRecordingTriggerElementVisibleTrigger = {
	type?: string | null;
	/** CSS selector for the element that must become visible before recording starts. */
	selector?: string | null;
	/** Maximum wait in milliseconds. Defaults to 1000; minimum 100. The maximum depends on your plan. */
	timeout_ms?: (number | string) | null;
};

/** Wait for the page to call window.RecordingReady() before starting recording. Fails if the timeout expires. */
export type HtmlCssToImageRecordingTriggerFunctionCallTrigger = {
	type?: string | null;
	/** Maximum wait for window.RecordingReady(), in milliseconds. Defaults to 1000; minimum 100. The maximum depends on your plan. */
	timeout_ms?: (number | string) | null;
};

/** Start recording immediately after page preparation. This is the default trigger. */
export type HtmlCssToImageRecordingTriggerImmediateTrigger = {
	type?: string | null;
};

/** A browser request override. The action discriminator selects the rule type; currently only block is supported. */
export type HtmlCssToImageRequestOverride =
	HtmlCssToImageRequestOverrideRequestOverrideBlock;

export type HtmlCssToImageRequestOverrideRequestOverrideBlock = {
	action?: string | null;
	/** URL wildcard pattern to match, using * for any sequence of characters. When resource_types is also supplied, both matchers must match. */
	url?: string | null;
	/** Resource types to match, supplied as an array of names, such as image, script, xhr, or fetch. Any listed type may match. When url is also supplied, it must match too. */
	resource_types?: Array<HtmlCssToImageRequestOverrideResourceType> | null;
};

export type HtmlCssToImageRequestOverrideResourceType = string;

export type HtmlCssToImageScrollEasing = string;

export type HtmlCssToImageScrollPosition = string;

/** One timed scroll movement within a scroll action. Steps run in order. */
export type HtmlCssToImageScrollStep = {
	/** Destination for this movement. Select position, coordinates, or selector using its type discriminator. */
	to?: HtmlCssToImageScrollTarget | null;
	/** Duration of the movement in milliseconds. Must be at least 1. The recording deadline can cut the movement short. */
	duration_ms?: (number | string) | null;
	/** Easing curve for the scroll movement. Defaults to linear (constant speed). */
	easing?: HtmlCssToImageScrollEasing | null;
};

/** A scroll destination within the document or the parent scroll action's selected container. */
export type HtmlCssToImageScrollTarget =
	| HtmlCssToImageScrollTargetPositionScrollTarget
	| HtmlCssToImageScrollTargetCoordinatesScrollTarget
	| HtmlCssToImageScrollTargetSelectorScrollTarget;

/** Scroll to absolute coordinates within the document or selected container. */
export type HtmlCssToImageScrollTargetCoordinatesScrollTarget = {
	type?: string | null;
	/** Absolute horizontal scroll position in CSS pixels. Defaults to 0. */
	x?: (number | string) | null;
	/** Absolute vertical scroll position in CSS pixels. Defaults to 0. */
	y?: (number | string) | null;
};

/** Scroll to an edge of the document or selected container. */
export type HtmlCssToImageScrollTargetPositionScrollTarget = {
	type?: string | null;
	/** Edge to scroll to: top (default), bottom, left, or right. */
	position?: HtmlCssToImageScrollPosition | null;
};

/** Scroll to an element matching a CSS selector, with optional offsets. */
export type HtmlCssToImageScrollTargetSelectorScrollTarget = {
	type?: string | null;
	/** CSS selector for the destination element. */
	selector?: string | null;
	/** Horizontal offset in CSS pixels added to the destination element's position. Defaults to 0. */
	offset_x?: (number | string) | null;
	/** Vertical offset in CSS pixels added to the destination element's position. Defaults to 0. */
	offset_y?: (number | string) | null;
	/** Actions to run when the destination is missing. Omitted, null, or empty skips this movement. If the branch completes, continue with the next step. Use an error action to fail instead. */
	if_not_found?: Array<HtmlCssToImageRecordingAction> | null;
};

/** Summary of a created image returned by the image listing endpoint. Retrieve the image by ID for full metadata. */
export type HtmlCssToImageSimpleImage = {
	/** Date and time the image was created, in UTC. */
	created_at?: string | null;
	/** Unique image ID. Use this value to retrieve the image's full metadata. */
	id?: string | null;
	/** HCTI render URL for this image, or the authenticated store endpoint URL when HCTI storage is disabled. */
	url?: string | null;
};

/** Summary of a recording returned by the listing endpoint. Retrieve the recording by ID for full metadata. */
export type HtmlCssToImageSimpleRecording = {
	/** Unique recording ID. */
	id?: string | null;
	/** Date and time the recording was created, in UTC. */
	created_at?: string | null;
	/** Recording status at the time represented by this listing entry. Use status_url for current status. */
	status?: HtmlCssToImageRecordingStatus | null;
	/** Date and time of the most recent processing-state transition represented by this listing entry, in UTC. */
	status_entered_at?: string | null;
	/** Number of recording attempts started, including retries, as represented by this listing entry. */
	attempt_count?: (number | string) | null;
	/** HCTI URL for retrieving the recorded media. Media is available through this URL only when HCTI storage is enabled. */
	recording_url?: string | null;
	/** Authenticated URL for retrieving the recording's current status. */
	status_url?: string | null;
};

/** A storage destination and the result of its most recent connection test. Secret access keys are never returned. */
export type HtmlCssToImageStorageDestination = {
	/** Storage destination ID. */
	id?: string | null;
	/** Display name for the destination. */
	name?: string | null;
	/** Whether the destination is enabled. */
	enabled?: boolean | null;
	/** Whether rendered files saved here are excluded from HCTI storage and the HCTI CDN, with no public HCTI image URL. */
	hcti_storage_disabled?: boolean | null;
	/** Display name of the storage provider, retained for compatibility. Use connection_info.provider for the provider's machine-readable identifier. */
	provider?: string | null;
	/** Provider-specific connection details, without the secret access key. */
	connection_info?: HtmlCssToImageStorageDestinationConnectionInfo | null;
	/** UTC timestamp of the most recent connection test, or null if it has not been tested. */
	last_tested_at?: string | null;
	/** Whether the most recent write test succeeded, or null if it has not been tested. This does not verify read access or guarantee future availability. */
	last_test_succeeded?: boolean | null;
	/** Sanitized error from the most recent failed connection test, or null when no failure is recorded. */
	last_test_error?: string | null;
	/** UTC timestamp when the destination was created. */
	created_at?: string | null;
	/** UTC timestamp when the destination was last updated. */
	updated_at?: string | null;
};

/** Provider-specific storage connection details. Secret access keys are never returned. */
export type HtmlCssToImageStorageDestinationConnectionInfo =
	| HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoAwsS3
	| HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoCloudflareR2
	| HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoBackblazeB2
	| HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoDigitalOceanSpaces
	| HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoWasabi
	| HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoGoogleCloudStorage
	| HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoOtherS3Compatible;

/** Connection details for Amazon S3. */
export type HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoAwsS3 =
	{
		provider?: string | null;
		/** AWS region containing the bucket, for example us-east-1. */
		region?: HtmlCssToImageAwsStorageRegion | null;
		/** ARN of the IAM role HCTI assumes to access the bucket. Configure its trust policy for this organization before saving. */
		role_arn?: string | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket?: string | null;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection details for Backblaze B2. */
export type HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoBackblazeB2 =
	{
		provider?: string | null;
		/** Region code from the bucket's S3 endpoint, for example us-west-004. */
		region?: HtmlCssToImageBackblazeStorageRegion | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id?: string | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket?: string | null;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection details for Cloudflare R2. */
export type HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoCloudflareR2 =
	{
		provider?: string | null;
		/** The 32-character hexadecimal Cloudflare account ID that owns the bucket. */
		cloudflare_account_id?: string | null;
		cloudflare_jurisdiction?: HtmlCssToImageCloudflareStorageJurisdiction | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id?: string | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket?: string | null;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection details for DigitalOcean Spaces. */
export type HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoDigitalOceanSpaces =
	{
		provider?: string | null;
		/** Region containing the Space, for example nyc3. */
		region?: HtmlCssToImageDigitalOceanStorageRegion | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id?: string | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket?: string | null;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection details for Google Cloud Storage. */
export type HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoGoogleCloudStorage =
	{
		provider?: string | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id?: string | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket?: string | null;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection details for another S3-compatible provider. */
export type HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoOtherS3Compatible =
	{
		provider?: string | null;
		/** Public HTTPS endpoint of the S3-compatible service. Do not include a path, query string, fragment, or credentials. */
		endpoint?: string | null;
		/** Signing region expected by the service. Omit or set to null to use us-east-1. */
		region?: string | null;
		/** Whether to put the bucket name in the URL path instead of the hostname. Omitted or null defaults to true. */
		force_path_style?: boolean | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id?: string | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket?: string | null;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Connection details for Wasabi. */
export type HtmlCssToImageStorageDestinationConnectionInfoStorageDestinationConnectionInfoWasabi =
	{
		provider?: string | null;
		/** Region containing the bucket, for example us-east-1. */
		region?: HtmlCssToImageWasabiStorageRegion | null;
		/** S3-compatible access key ID. For Google Cloud Storage, use an HMAC access ID beginning with GOOG. */
		access_key_id?: string | null;
		/** Name of the existing bucket or Space. HCTI does not create it. */
		bucket?: string | null;
		/** Optional prefix for object keys within the bucket. Omitted or null uses the bucket root. */
		key_prefix?: string | null;
	};

/** Properties of a storage destination when it was created. Secret access keys are never included. */
export type HtmlCssToImageStorageDestinationCreatedData = {
	/** Display name for the destination. */
	name?: string | null;
	/** Whether the destination is enabled. */
	enabled?: boolean | null;
	/** Whether rendered files saved here are excluded from HCTI storage and the HCTI CDN. */
	hcti_storage_disabled?: boolean | null;
	/** Provider-specific connection details, without the secret access key. */
	connection_info?: HtmlCssToImageStorageDestinationConnectionInfo | null;
	/** Whether a secret access key is set. Amazon S3 destinations use a role instead and report false. */
	secret_access_key_assigned?: boolean | null;
};

export type HtmlCssToImageStoreImageObjectResult = {
	status?: HtmlCssToImageStoreImageStatus | null;
	target?: HtmlCssToImageStoreImageTarget | null;
	bucket?: string | null;
	key?: string | null;
};

export type HtmlCssToImageStoreImageOutcome = string;

export type HtmlCssToImageStoreImageResult = {
	outcome?: HtmlCssToImageStoreImageOutcome | null;
	/** Describes whether the base image was stored and where it was stored. */
	baseResult?: HtmlCssToImageStoreImageObjectResult | null;
	transformationResult?: HtmlCssToImageStoreImageObjectResult | null;
	error?: string | null;
	referenceId?: string | null;
	success?: boolean | null;
	message?: string | null;
	statusCode?: (number | string) | null;
};

export type HtmlCssToImageStoreImageStatus = string;

export type HtmlCssToImageStoreImageTarget = string;

export type HtmlCssToImageTemplateCreateResponse = {
	template_id?: string | null;
	template_version?: (number | string) | null;
};

/** Properties of a template when it was created. template_type identifies the html_css or blocks variant. Nullable rendering settings are stored overrides; null means the setting is unset. */
export type HtmlCssToImageTemplateCreatedData =
	| HtmlCssToImageTemplateCreatedDataTemplateCreatedDataHtmlCss
	| HtmlCssToImageTemplateCreatedDataTemplateCreatedDataBlocks;

/** Properties of a blocks template when it was created. */
export type HtmlCssToImageTemplateCreatedDataTemplateCreatedDataBlocks = {
	template_type?: string | null;
	/** Number of blocks of each type in the saved design, keyed by block type name. */
	block_counts?: Record<string, number | string> | null;
	/** Discovered template variables and their value requirements. */
	variables?: Array<HtmlCssToImageTemplateVariable> | null;
	/** Saved template version identifier. Specify it when rendering to select this exact version. */
	version?: (number | string) | null;
	/** Optional display name for template discovery. Use id to identify the template in rendering and update requests. */
	name?: string | null;
	/** Optional notes about the template's purpose and intended use. */
	description?: string | null;
	/** Capture pixel ratio. A value of 2 produces two output pixels per CSS pixel in each dimension. */
	device_scale?: (number | string) | null;
	/** Maximum loading wait in milliseconds before capture when the page continues loading content. */
	max_wait_ms?: (number | string) | null;
	/** Additional delay in milliseconds before taking the screenshot. */
	ms_delay?: (number | string) | null;
	/** Whether capture waits for the page to call ScreenshotReady(). Rendering fails if the readiness signal is not received. */
	render_when_ready?: boolean | null;
	/** CSS selector of the element to capture. When set, the image is cropped to the matching element. */
	selector?: string | null;
	/** Browser viewport height in CSS pixels. */
	viewport_height?: (number | string) | null;
	/** Browser viewport width in CSS pixels. */
	viewport_width?: (number | string) | null;
	/** Whether native emoji rendering is used instead of Twemoji. Null leaves the rendering default in effect. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** IANA timezone identifier exposed to the rendered page, such as America/New_York or UTC. */
	timezone?: string | null;
	/** Whether the browser viewport emulates a mobile device. */
	viewport_mobile?: boolean | null;
	/** Whether the browser viewport emulates landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Whether the browser emulates support for touch input. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** ID of the proxy configured for browser requests, or null when no proxy is configured. */
	proxy_id?: string | null;
	/** ID of the configured storage destination for rendered files, or null when none is configured. */
	storage_destination_id?: string | null;
	/** Maximum output height in pixels for jumbo rendering. Used together with jumbo_max_width. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum output width in pixels for jumbo rendering. Used together with jumbo_max_height. */
	jumbo_max_width?: (number | string) | null;
	/** Whether the default browser background is transparent. Backgrounds explicitly set by the page still apply. */
	transparent_background?: boolean | null;
	/** Browser request overrides. Block rules match URL wildcard patterns and/or resource types; supplied matchers must all match. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
};

/** Properties of an html_css template when it was created. Large HTML and CSS are truncated; fetch the template for the full source. */
export type HtmlCssToImageTemplateCreatedDataTemplateCreatedDataHtmlCss = {
	template_type?: string | null;
	css?: HtmlCssToImageMaybeTruncatedString | null;
	html?: HtmlCssToImageMaybeTruncatedString | null;
	/** Google Font families loaded for this template, separated by |. */
	google_fonts?: string | null;
	/** Saved template version identifier. Specify it when rendering to select this exact version. */
	version?: (number | string) | null;
	/** Optional display name for template discovery. Use id to identify the template in rendering and update requests. */
	name?: string | null;
	/** Optional notes about the template's purpose and intended use. */
	description?: string | null;
	/** Capture pixel ratio. A value of 2 produces two output pixels per CSS pixel in each dimension. */
	device_scale?: (number | string) | null;
	/** Maximum loading wait in milliseconds before capture when the page continues loading content. */
	max_wait_ms?: (number | string) | null;
	/** Additional delay in milliseconds before taking the screenshot. */
	ms_delay?: (number | string) | null;
	/** Whether capture waits for the page to call ScreenshotReady(). Rendering fails if the readiness signal is not received. */
	render_when_ready?: boolean | null;
	/** CSS selector of the element to capture. When set, the image is cropped to the matching element. */
	selector?: string | null;
	/** Browser viewport height in CSS pixels. */
	viewport_height?: (number | string) | null;
	/** Browser viewport width in CSS pixels. */
	viewport_width?: (number | string) | null;
	/** Whether native emoji rendering is used instead of Twemoji. Null leaves the rendering default in effect. */
	disable_twemoji?: boolean | null;
	color_scheme?: HtmlCssToImageColorSchemeType | null;
	/** IANA timezone identifier exposed to the rendered page, such as America/New_York or UTC. */
	timezone?: string | null;
	/** Whether the browser viewport emulates a mobile device. */
	viewport_mobile?: boolean | null;
	/** Whether the browser viewport emulates landscape orientation. */
	viewport_landscape?: boolean | null;
	/** Whether the browser emulates support for touch input. */
	viewport_touch?: boolean | null;
	media_type?: HtmlCssToImageMediaType | null;
	/** ID of the proxy configured for browser requests, or null when no proxy is configured. */
	proxy_id?: string | null;
	/** ID of the configured storage destination for rendered files, or null when none is configured. */
	storage_destination_id?: string | null;
	/** Maximum output height in pixels for jumbo rendering. Used together with jumbo_max_width. */
	jumbo_max_height?: (number | string) | null;
	/** Maximum output width in pixels for jumbo rendering. Used together with jumbo_max_height. */
	jumbo_max_width?: (number | string) | null;
	/** Whether the default browser background is transparent. Backgrounds explicitly set by the page still apply. */
	transparent_background?: boolean | null;
	/** Browser request overrides. Block rules match URL wildcard patterns and/or resource types; supplied matchers must all match. */
	request_overrides?: Array<HtmlCssToImageRequestOverride> | null;
};

export type HtmlCssToImageTemplateValueKind = string;

/** A variable discovered in a block template, with its key, requirement mode, inferred value kind, and any fallback or helper context. */
export type HtmlCssToImageTemplateVariable = {
	/** Whether the template variable is required, ignored, or has a fallback value. */
	mode?: HtmlCssToImageTemplateVariableMode | null;
	/** Variable name or path used in template_values, without Handlebars braces. Preserve its casing and nesting when supplying values. */
	key?: string | null;
	fallback_value?: HtmlCssToImageJsonNode | null;
	/** Inferred value kind, such as string, boolean, integer, color, object, or collection. Use it to choose an appropriate JSON value; an unknown kind provides no type guidance. */
	kind_hint?: HtmlCssToImageTemplateValueKind | null;
	/** Handlebars helper context used during value validation, such as if, unless, with, or each. Interpret this together with mode and kind_hint when preparing template_values. */
	helper_kind?: HtmlCssToImageHandlebarsHelperKind | null;
};

/** How a block-template variable is handled when rendering. */
export type HtmlCssToImageTemplateVariableMode = string;

/** Image usage for the authenticated organization, grouped by calendar intervals and billing periods. */
export type HtmlCssToImageUsageDataReturn = {
	/** Recent image counts grouped by hour, day, and month. These are different views of the same usage and should not be added together. */
	data?: HtmlCssToImageUsageTimeSeries | null;
	/** Image totals for available billing periods, ordered by period start from oldest to newest. Billing periods follow the organization's billing schedule rather than calendar months. */
	per_billing_period?: Array<HtmlCssToImagePerBillingPeriodCounter> | null;
};

/** Image counts grouped by hour, calendar day, and calendar month. Each object maps an interval's start timestamp to its image count. Intervals without recorded data may be omitted. */
export type HtmlCssToImageUsageTimeSeries = {
	/** Hourly image counts, with up to 72 recent entries. Keys are ISO 8601 timestamps identifying the start of each hour; values are image counts for that hour. */
	hour?: Record<string, number | string> | null;
	/** Daily image counts, with up to 60 recent entries. Keys are ISO 8601 timestamps identifying the start of each calendar day; values are image counts for that day. */
	day?: Record<string, number | string> | null;
	/** Monthly image counts, with up to 12 recent entries. Keys are ISO 8601 timestamps identifying the start of each calendar month; values are image counts for that month. Calendar months are separate from billing periods. */
	month?: Record<string, number | string> | null;
};

export type HtmlCssToImageUserAssetsContentType = string;

export type HtmlCssToImageUserAssetsType = string;

export type HtmlCssToImageWasabiStorageRegion = string;

/** A webhook's endpoint, subscriptions, and delivery parameters. Secret parameter values are never returned. The signing secret is returned only when creating a webhook through the REST API. */
export type HtmlCssToImageWebhook = {
	/** Webhook ID. */
	id?: string | null;
	/** Display name for the webhook. */
	name?: string | null;
	/** Whether the webhook is enabled. Disabled webhooks receive no deliveries. */
	enabled?: boolean | null;
	/** HTTPS endpoint that receives deliveries, without query parameters. */
	url?: string | null;
	/** Event types delivered to this webhook. */
	events?: Array<HtmlCssToImageWebhookEventType> | null;
	/** Headers and query parameters added to every delivery. Secret values are omitted. */
	parameters?: Array<HtmlCssToImageWebhookParameter> | null;
	/** Whether deliveries are signed with this webhook's signing secret. */
	signing_enabled?: boolean | null;
	/** Signing secret for verifying deliveries. Returned only in the REST API create response, even when signing is disabled. Store it securely; updates, reads, lists, and MCP responses omit this field. */
	signing_secret?: string | null;
	/** Version of the delivery settings (URL, parameters, and signing). It increases when any of them change, and each delivery attempt records the version it used. */
	config_version?: (number | string) | null;
	/** UTC timestamp when the webhook was created. */
	created_at?: string | null;
	/** UTC timestamp when the webhook was last updated. */
	updated_at?: string | null;
	/** Event ID of the webhook_test delivery this create or update queued, matching the event_id the endpoint receives. Null when no test was queued, and always null outside create and update responses. */
	test_event_id?: string | null;
};

/** A version of a webhook's delivery settings, as used by an attempt. Secret parameter values are never returned. */
export type HtmlCssToImageWebhookAttemptConfig = {
	/** The webhook's config_version at the time of the attempt. */
	version?: (number | string) | null;
	/** Whether the attempt was signed with the webhook's signing secret. */
	signing_enabled?: boolean | null;
	/** Headers and query parameters sent with the attempt. Secret values are omitted. */
	parameters?: Array<HtmlCssToImageWebhookParameter> | null;
};

/** One changed property. kind is value for ordinary properties, secret for credentials, whose values are never included, and content for content that changed but is too large or internal to include. */
export type HtmlCssToImageWebhookChange =
	| HtmlCssToImageWebhookChangeWebhookValueChange
	| HtmlCssToImageWebhookChangeWebhookSecretChange
	| HtmlCssToImageWebhookChangeWebhookContentChange;

/** Content that changed without its values, such as a block template's design. Get the entity for its current content. */
export type HtmlCssToImageWebhookChangeWebhookContentChange = {
	kind?: string | null;
};

/** A changed secret. Replacing a secret with a new value reports true for both. */
export type HtmlCssToImageWebhookChangeWebhookSecretChange = {
	kind?: string | null;
	/** Whether the secret was set before the change. */
	previous_assigned?: boolean | null;
	/** Whether the secret is set after the change. */
	new_assigned?: boolean | null;
};

/** A changed ordinary property: a scalar, an array reported as a whole, or a truncated text value for large text such as template HTML. A null value means the property was cleared or not previously set. */
export type HtmlCssToImageWebhookChangeWebhookValueChange = {
	kind?: string | null;
	previous_value?: HtmlCssToImageJsonNode | null;
	new_value?: HtmlCssToImageJsonNode | null;
};

/** One attempt to send an event to a webhook. Response bodies and headers are never kept. */
export type HtmlCssToImageWebhookDeliveryAttempt = {
	/** Attempt number, starting at 1. */
	attempt?: (number | string) | null;
	/** The URL sent to, without query parameters. */
	url?: string | null;
	started_at?: string | null;
	completed_at?: string | null;
	/** Your endpoint's HTTP status, if it responded. */
	http_status?: (number | string) | null;
	error?: HtmlCssToImageWebhookDeliveryError | null;
	/** True when the attempt was a manual retry. */
	manual_retry?: boolean | null;
	config?: HtmlCssToImageWebhookAttemptConfig | null;
};

export type HtmlCssToImageWebhookDeliveryError = string;

export type HtmlCssToImageWebhookDeliveryStatus = string;

/** Identifies the resource an event is about. */
export type HtmlCssToImageWebhookEntityReference = {
	/** The kind of resource. */
	type?: HtmlCssToImageWebhookEntityType | null;
	/** The resource's ID, as used elsewhere in the API. */
	id?: string | null;
};

/** The kind of resource a webhook event is about. */
export type HtmlCssToImageWebhookEntityType = string;

/** Event-specific details; the event's type determines which shape is used. */
export type HtmlCssToImageWebhookEventData =
	| HtmlCssToImageWebhookEventDataWebhookTestData
	| HtmlCssToImageWebhookEventDataImageStoredData
	| HtmlCssToImageWebhookEventDataRecordingStoredData
	| HtmlCssToImageWebhookEventDataRecordingDeletedData
	| HtmlCssToImageWebhookEventDataRecordingFailedData
	| HtmlCssToImageWebhookEventDataImageDeletedData
	| HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfTemplateCreatedData
	| HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfProxyCreatedData
	| HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfStorageDestinationCreatedData
	| HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfOgConfigCreatedData
	| HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfApiKeyCreatedData
	| HtmlCssToImageWebhookEventDataWebhookEntityUpdated
	| HtmlCssToImageWebhookEventDataWebhookEntityDeleted
	| HtmlCssToImageWebhookEventDataOrganizationPlanChangedData
	| HtmlCssToImageWebhookEventDataOrganizationUsageResetData
	| HtmlCssToImageWebhookEventDataOrganizationUsageAlertData;

/** Data for image_deleted: the images one delete request removed. A single delete lists one ID; a batch delete lists every image it deleted. */
export type HtmlCssToImageWebhookEventDataImageDeletedData = {
	/** IDs of the deleted images. Images that were already deleted are not included. */
	image_ids?: Array<string> | null;
};

/** Data for image_stored: a rendered image was saved to one location. A render saved to both HCTI storage and a storage destination sends one event for each. */
export type HtmlCssToImageWebhookEventDataImageStoredData = {
	/** ID of the image that was saved. */
	image_id?: string | null;
	/** Width of the stored base image in pixels, before any requested transformation. Null for PDFs or older events without dimensions. */
	width?: (number | string) | null;
	/** Height of the stored base image in pixels, before any requested transformation. Null for PDFs or older events without dimensions. */
	height?: (number | string) | null;
	/** Size of the stored base file in bytes. Null for older events without file metadata. */
	file_size_bytes?: (number | string) | null;
	/** Where the image was saved. */
	location?: HtmlCssToImageImageStoredLocation | null;
	location_details?: HtmlCssToImageImageStoredLocationDetails | null;
};

/** Data for organization_plan_changed: the organization's effective plan changed. */
export type HtmlCssToImageWebhookEventDataOrganizationPlanChangedData = {
	/** Plan tier before the change: Free, Basic, Pro, Scale, or No Plan. Null if it is unknown. */
	previous_plan?: string | null;
	/** Image credits per billing period included in the previous plan, or null if it is unknown. */
	previous_credits_allowed?: (number | string) | null;
	/** Plan tier after the change: Free, Basic, Pro, Scale, or No Plan. Null if it is unknown. */
	new_plan?: string | null;
	/** Image credits per billing period included in the new plan, or null if it is unknown. */
	new_credits_allowed?: (number | string) | null;
	/** UTC timestamp when the change took effect. */
	changed_at?: string | null;
};

/** Data for organization_usage_alert: the organization crossed a usage threshold in the current billing period. Sent once per threshold per period. */
export type HtmlCssToImageWebhookEventDataOrganizationUsageAlertData = {
	/** Threshold crossed, as a percentage of the plan's included image credits: 80 or 100. */
	threshold_percent?: (number | string) | null;
	/** Image credits used in the current period when the alert was raised. */
	credits_used?: (number | string) | null;
	/** Image credits per billing period included in the plan. */
	credits_allowed?: (number | string) | null;
	/** UTC start of the billing period the alert is for. */
	period_start?: string | null;
};

/** Data for organization_usage_reset: a new billing period started and the organization's image credit usage was reset. */
export type HtmlCssToImageWebhookEventDataOrganizationUsageResetData = {
	/** Image credits used in the period that ended, or null if usage could not be read before the reset. */
	previous_period_credits_used?: (number | string) | null;
	/** UTC start of the new billing period, which is also when the previous one ended. */
	period_start?: string | null;
	/** UTC end of the new billing period, when usage resets next. Null if it is unknown. */
	period_end?: string | null;
	/** Plan tier in effect for the new period: Free, Basic, Pro, Scale, or No Plan. Null if it is unknown. */
	plan?: string | null;
	/** Image credits per billing period included in the plan, or null if it is unknown. */
	credits_allowed?: (number | string) | null;
};

/** Data for recording_deleted: the recordings one delete request removed. A single delete lists one ID; a batch delete lists every recording it deleted. */
export type HtmlCssToImageWebhookEventDataRecordingDeletedData = {
	/** IDs of the deleted recordings. Recordings that were already deleted are not included. */
	recording_ids?: Array<string> | null;
};

/** Data for recording_failed: a recording reached a terminal failure and will not be retried automatically. */
export type HtmlCssToImageWebhookEventDataRecordingFailedData = {
	/** ID of the recording that failed. */
	recording_id?: string | null;
	/** Number of attempts started for this recording generation. */
	attempt_count?: (number | string) | null;
	/** The terminal error, including its code, client-safe message, and action path when applicable. */
	error?: HtmlCssToImageRecordingError | null;
};

/** Data for recording_stored: a recording was saved to one location. Saving to both HCTI storage and a storage destination sends one event for each. */
export type HtmlCssToImageWebhookEventDataRecordingStoredData = {
	/** ID of the recording that was saved. */
	recording_id?: string | null;
	/** Format of the stored recording. */
	format?: HtmlCssToImageRecordingFormat | null;
	/** Duration of the stored media in milliseconds, after encoding and retiming. Null when duration metadata is unavailable. */
	duration_ms?: (number | string) | null;
	/** Size of the stored recording in bytes. */
	file_size_bytes?: (number | string) | null;
	/** Where the recording was saved. */
	location?: HtmlCssToImageImageStoredLocation | null;
	location_details?: HtmlCssToImageImageStoredLocationDetails | null;
};

/** Data for *_created events. */
export type HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfApiKeyCreatedData =
	{
		/** The resource the event is about. */
		entity?: HtmlCssToImageWebhookEntityReference | null;
		/** The resource's properties when it was created. Secret values are never included; secret fields report only whether they are set. */
		properties?: HtmlCssToImageApiKeyCreatedData | null;
	};

/** Data for *_created events. */
export type HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfOgConfigCreatedData =
	{
		/** The resource the event is about. */
		entity?: HtmlCssToImageWebhookEntityReference | null;
		/** The resource's properties when it was created. Secret values are never included; secret fields report only whether they are set. */
		properties?: HtmlCssToImageOgConfigCreatedData | null;
	};

/** Data for *_created events. */
export type HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfProxyCreatedData =
	{
		/** The resource the event is about. */
		entity?: HtmlCssToImageWebhookEntityReference | null;
		/** The resource's properties when it was created. Secret values are never included; secret fields report only whether they are set. */
		properties?: HtmlCssToImageProxyCreatedData | null;
	};

/** Data for *_created events. */
export type HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfStorageDestinationCreatedData =
	{
		/** The resource the event is about. */
		entity?: HtmlCssToImageWebhookEntityReference | null;
		/** The resource's properties when it was created. Secret values are never included; secret fields report only whether they are set. */
		properties?: HtmlCssToImageStorageDestinationCreatedData | null;
	};

/** Data for *_created events. */
export type HtmlCssToImageWebhookEventDataWebhookEntityCreatedOfTemplateCreatedData =
	{
		/** The resource the event is about. */
		entity?: HtmlCssToImageWebhookEntityReference | null;
		/** The resource's properties when it was created. Secret values are never included; secret fields report only whether they are set. */
		properties?: HtmlCssToImageTemplateCreatedData | null;
	};

/** Data for *_deleted events. */
export type HtmlCssToImageWebhookEventDataWebhookEntityDeleted = {
	/** The resource the event is about. */
	entity?: HtmlCssToImageWebhookEntityReference | null;
};

/** Data for *_updated events. */
export type HtmlCssToImageWebhookEventDataWebhookEntityUpdated = {
	/** The resource the event is about. */
	entity?: HtmlCssToImageWebhookEntityReference | null;
	/** Changed properties, keyed by property path. Nested objects are flattened into dotted paths such as authentication.username. Each value is a scalar, a whole array, or, for large text such as template html, a truncated text value. Unchanged properties are omitted. */
	changes?: Record<string, HtmlCssToImageWebhookChange> | null;
};

/** Data for webhook_test: a synthetic event confirming the endpoint receives deliveries. */
export type HtmlCssToImageWebhookEventDataWebhookTestData = {
	/** ID of the webhook being tested. */
	webhook_id?: string | null;
	/** Version of the delivery settings this test was sent with. */
	config_version?: (number | string) | null;
};

/** One webhook an event was sent to, and how sending it there went. */
export type HtmlCssToImageWebhookEventDestination = {
	/** ID of the webhook the event was sent to. */
	webhook_id?: string | null;
	/** The webhook's name. */
	webhook_name?: string | null;
	/** pending and in_flight are waiting on a send, retry_scheduled is waiting for its next attempt; the rest are final. */
	status?: HtmlCssToImageWebhookDeliveryStatus | null;
	invalidation_reason?: HtmlCssToImageWebhookInvalidationReason | null;
	/** When the next attempt is scheduled, while status is retry_scheduled. */
	next_attempt_at?: string | null;
	/** When sending to this webhook reached a final status. */
	completed_at?: string | null;
	/** Send attempts, newest first. */
	attempts?: Array<HtmlCssToImageWebhookDeliveryAttempt> | null;
};

/** A webhook event with what happened to each of its deliveries. Its fields match the delivered event; data is included only when requested. */
export type HtmlCssToImageWebhookEventHistoryItem = {
	data?: HtmlCssToImageWebhookEventData | null;
	/** True when your key can't read this event type's resources, so data is left out. Its destinations are still listed. */
	payload_withheld?: boolean | null;
	/** Each webhook the event was sent to, with its status and send attempts. */
	destinations?: Array<HtmlCssToImageWebhookEventDestination> | null;
	/** Unique ID of this event. It is the same for every webhook that receives the event, and on every retry. */
	event_id?: string | null;
	/** The kind of event; determines the shape of data. */
	type?: HtmlCssToImageWebhookEventType | null;
	/** Version of this event type's data shape. Increases only for breaking changes. */
	schema_version?: (number | string) | null;
	/** UTC time the event happened. */
	occurred_at?: string | null;
	/** What made the call that caused the event: an API key, a dashboard user, an MCP client, an unauthenticated request, or HCTI itself (system). */
	source?: HtmlCssToImageCallSourceMetadata | null;
};

/** An event type a webhook can receive. webhook_test deliveries are sent automatically and cannot be subscribed to. */
export type HtmlCssToImageWebhookEventType = string;

export type HtmlCssToImageWebhookInvalidationReason = string;

/** A header or query parameter added to every delivery. */
export type HtmlCssToImageWebhookParameter = {
	/** Where the parameter is sent. */
	location?: HtmlCssToImageWebhookParameterLocation | null;
	/** Header or query parameter name. */
	key?: string | null;
	/** Whether the value is secret. Secret values are stored encrypted and never returned. */
	secret?: boolean | null;
	/** The parameter value, or null for secret parameters. */
	value?: string | null;
};

/** Where a webhook parameter is sent on each delivery. */
export type HtmlCssToImageWebhookParameterLocation = string;

/** A queued webhook_test delivery. */
export type HtmlCssToImageWebhookTestEvent = {
	/** ID of the queued webhook_test event. Get its delivery status with the webhook event endpoint. */
	event_id?: string | null;
};

export type HtmlCssToImageOperationInputs = {
	'apiKeys.delete': {
		id: string;
	};
	'apiKeys.get': {
		id: string;
	};
	'apiKeys.list': {
		/** Maximum number of keys to return, from 1 to 100. Defaults to 10. */
		count?: number | string;
		/** pagination.next_page_start from the previous response. Omit for the first page. */
		page_start?: string;
		/** Include disabled keys. Defaults to false. */
		include_disabled?: boolean;
		/** Return keys allowing every specified permission, including wildcard grants. Repeat this query parameter for multiple permissions; do not separate names with spaces or commas. */
		with_permission?: Array<
			| 'api_keys:create_update'
			| 'api_keys:delete'
			| 'api_keys:read'
			| 'assets:create_update'
			| 'assets:delete'
			| 'assets:read'
			| 'debugs:create'
			| 'debugs:read'
			| 'images:create'
			| 'images:delete'
			| 'images:read'
			| 'images:store'
			| 'og_configs:create_update'
			| 'og_configs:delete'
			| 'og_configs:read'
			| 'proxies:create_update'
			| 'proxies:delete'
			| 'proxies:read'
			| 'storage_destinations:create_update'
			| 'storage_destinations:delete'
			| 'storage_destinations:read'
			| 'templates:create_update'
			| 'templates:delete'
			| 'templates:read'
			| 'usage:read'
			| 'webhooks:create_update'
			| 'webhooks:delete'
			| 'webhooks:read'
		>;
	};
	'apiKeys.update': {
		id: string;
		/** Display name for the key, up to 255 characters. Omitted, null, or blank names use Key created YYYY-MM-DD HH:mm:ss, based on the key's original creation time in UTC. */
		name?: string | null;
		/** Optional description of the key's purpose, up to 2000 characters. Omitted, null, or blank clears the description. */
		description?: string | null;
		/** Whether the key is disabled. Disabled keys cannot authenticate requests. Defaults to false. */
		disabled?: boolean;
		/** Grant all current and future permissions. Only callers with this authority can enable it. Defaults to false. */
		all_future_permissions?: boolean;
		/** Complete list of current permissions to grant, for example images:create or templates:read. Ignored when all_future_permissions is true; supply an empty array in that case. Otherwise, an empty array grants no product permissions. Permissions cannot exceed the caller's authority. */
		permissions: Array<
			| 'api_keys:create_update'
			| 'api_keys:delete'
			| 'api_keys:read'
			| 'assets:create_update'
			| 'assets:delete'
			| 'assets:read'
			| 'debugs:create'
			| 'debugs:read'
			| 'images:create'
			| 'images:delete'
			| 'images:read'
			| 'images:store'
			| 'og_configs:create_update'
			| 'og_configs:delete'
			| 'og_configs:read'
			| 'proxies:create_update'
			| 'proxies:delete'
			| 'proxies:read'
			| 'storage_destinations:create_update'
			| 'storage_destinations:delete'
			| 'storage_destinations:read'
			| 'templates:create_update'
			| 'templates:delete'
			| 'templates:read'
			| 'usage:read'
			| 'webhooks:create_update'
			| 'webhooks:delete'
			| 'webhooks:read'
		>;
	};
	'assets.delete': {
		id: string;
	};
	'assets.get': {
		id: string;
	};
	'assets.list': {
		count?: number | string;
		page_start?: string;
		path_prefix?: string;
		media_type?: 'IMAGE' | 'FONT' | 'CSS' | 'JAVASCRIPT' | 'JSON' | 'AUDIO';
		/** Filter by the asset_public setting. Omit to include both public and private assets. */
		public?: 'PUBLIC' | 'PRIVATE';
	};
	'assets.replace': {
		id: string;
		file: FileInput;
		name?: string;
		asset_public?: boolean;
	};
	'assets.update': {
		id: string;
		name?: string | null;
		asset_public?: boolean | null;
	};
	'assets.upload': {
		file: FileInput;
		name?: string;
		public_access_requested?: boolean;
		asset_path: string;
	};
	'assets.usage': Record<string, never>;
	'feedback.submit': {
		/** Optional short summary of the bug, feature request, or suggestion. */
		subject?: string | null;
		/** Describe the bug, feature request, or suggestion in at least 20 characters after trimming whitespace. More detail helps us investigate and understand your feedback. For problems, include what you tried, what you expected, what happened, relevant steps to reproduce the issue, and any related… */
		message: string;
		/** Optional public HTTP or HTTPS callback URL for a response. No SLA or guarantee is provided on callback responses. */
		callback_url?: string | null;
	};
	'images.create': {
		/** HTML document or fragment to capture. HTML fragments are rendered in a wrapper document unless a complete HTML document is supplied. Required for HTML requests. */
		html?: string;
		css?: string | null;
		/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
		device_scale?: (number | string) | null;
		/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
		google_fonts?: string | null;
		/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
		max_wait_ms?: (number | string) | null;
		/** Custom key-value metadata stored with the capture. */
		metadata?: Record<string, string> | null;
		/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
		ms_delay?: (number | string) | null;
		/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
		render_when_ready?: boolean | null;
		/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
		selector?: string | null;
		/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_height?: (number | string) | null;
		/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_width?: (number | string) | null;
		pdf_options?: HtmlCssToImagePDFOptionsInput | null;
		disable_twemoji?: boolean | null;
		/** Reuse an existing capture with identical content if it was created within this many seconds. Minimum: 0. Maximum: 31536000. Availability and maximum effective duration depend on the account plan. */
		dedupe_duration_s?: (number | string) | null;
		/** Ensure the image is only ever rendered and saved one time. This is an advanced option not applicable to most requests. */
		max_render_once?: boolean | null;
		color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
		/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
		timezone?: string | null;
		/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
		viewport_mobile?: boolean | null;
		/** Specifies whether the emulated viewport is in landscape orientation. */
		viewport_landscape?: boolean | null;
		/** Specifies whether the emulated viewport supports touch events. */
		viewport_touch?: boolean | null;
		media_type?: HtmlCssToImageMediaTypeInput | null;
		/** Specifies which configured organization proxy to use when rendering. */
		proxy_id?: string | null;
		/** Specifies which configured organization storage destination receives the rendered output. */
		storage_destination_id?: string | null;
		/** Maximum height of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_width. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
		jumbo_max_height?: (number | string) | null;
		/** Maximum width of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_height. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
		jumbo_max_width?: (number | string) | null;
		/** Specifies whether the image is rendered with a transparent background. */
		transparent_background?: boolean | null;
		format?: HtmlCssToImageImageFormatInput | null;
		/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
		request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
		/** Public HTTP or HTTPS URL to capture. Required for URL requests. */
		url?: string;
		/** Take a screenshot of the entire screen after scrolling down and back to the top. */
		full_screen?: boolean | null;
		/** Attempt to block cookie/consent banners from displaying. */
		block_consent_banners?: boolean | null;
		/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
		identify_as_hcti?: boolean | null;
		/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. For GET and form-encoded requests, repeat this parameter using the format… */
		headers?: Record<string, string> | null;
		/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. For GET and form-encoded requests, repeat this parameter for each origin. */
		additional_header_origins?: Array<string> | null;
		/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. Requires at least one header. */
		include_headers_on_subrequests?: boolean | null;
		/** Values substituted into the template for this render. Must be a non-empty JSON object. Include the values needed by the template. */
		template_values?: HtmlCssToImageJsonObjectInput;
	};
	'images.createBatch': {
		default_options?: HtmlCssToImageBaseImageRequestInput | null;
		/** One variation per image. Supply at least one variation, within your plan's batch limit. Each merged request must provide HTML or a URL. Results preserve this order. */
		variations: Array<HtmlCssToImageBaseImageRequestInput>;
	};
	'images.createTemplateBatch': {
		default_options?: HtmlCssToImageImageRequestTemplatedBatchOptionsInput | null;
		/** One variation per image. Supply at least one variation, within your plan's batch limit. Each variation must resolve to a template_id. Each merged template_values object must be nonempty and satisfy the template's required variables. Results preserve this order. */
		variations: Array<HtmlCssToImageImageRequestTemplatedBatchOptionsInput>;
	};
	'images.delete': {
		id: string;
	};
	'images.deleteBatch': {
		/** Up to 25 ids of images to delete. */
		ids: Array<string>;
	};
	'images.get': {
		id: string;
	};
	'images.list': {
		/** The page token to use to get the next page of results. If this field is omitted, it defaults to the first page. */
		page_token?: string;
		count?: number | string;
	};
	'images.render': {
		id: string;
		/** Width to resize the rendered image */
		width?: number | null;
		/** Height to resize the rendered image */
		height?: number | null;
		/** DPI to specify in rendered image's metadata. */
		dpi?: number | null;
		/** Add this to cause the rendered image to be downloaded as a file instead of being displayed */
		dl?: '1' | '0' | null;
		/** Define an aspect ratio to crop the rendered image to. Specify the value as x_y. When using aspect_ratio, you must include one of: [x_1 & x_2], [y_1 & y_2], [x_1 & crop_width], [y_1 & crop_height], [crop_width] or [crop_height]. */
		aspect_ratio?: string | null;
		/** Define the origin for cropping along the x axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		x_origin?: string | null;
		/** Define the origin for cropping along the y axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		y_origin?: string | null;
		/** Define the x_1 position for cropping. You can specify either x_1 & x_2 or x_1 and crop_width. */
		x_1?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have an x_1 specified. */
		x_2?: string | null;
		/** Define the y_1 position for cropping. You can specify either y_1 & y_2 or y_1 and crop_height. */
		y_1?: string | null;
		/** Define the y_2 position for cropping. Cannot be specified with crop_height, and must have a y_1 specified. */
		y_2?: string | null;
		/** Define the width for cropping. Cannot be specified with crop_height, and must have a x_1 specified. */
		crop_width?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have a y_1 specified. */
		crop_height?: string | null;
	};
	'images.renderFormat': {
		id: string;
		format: 'png' | 'jpg' | 'jpeg' | 'webp' | 'pdf';
		/** Width to resize the rendered image */
		width?: number | null;
		/** Height to resize the rendered image */
		height?: number | null;
		/** DPI to specify in rendered image's metadata. */
		dpi?: number | null;
		/** Add this to cause the rendered image to be downloaded as a file instead of being displayed */
		dl?: '1' | '0' | null;
		/** Define an aspect ratio to crop the rendered image to. Specify the value as x_y. When using aspect_ratio, you must include one of: [x_1 & x_2], [y_1 & y_2], [x_1 & crop_width], [y_1 & crop_height], [crop_width] or [crop_height]. */
		aspect_ratio?: string | null;
		/** Define the origin for cropping along the x axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		x_origin?: string | null;
		/** Define the origin for cropping along the y axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		y_origin?: string | null;
		/** Define the x_1 position for cropping. You can specify either x_1 & x_2 or x_1 and crop_width. */
		x_1?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have an x_1 specified. */
		x_2?: string | null;
		/** Define the y_1 position for cropping. You can specify either y_1 & y_2 or y_1 and crop_height. */
		y_1?: string | null;
		/** Define the y_2 position for cropping. Cannot be specified with crop_height, and must have a y_1 specified. */
		y_2?: string | null;
		/** Define the width for cropping. Cannot be specified with crop_height, and must have a x_1 specified. */
		crop_width?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have a y_1 specified. */
		crop_height?: string | null;
	};
	'images.store': {
		id: string;
		/** Width to resize the rendered image */
		width?: number | null;
		/** Height to resize the rendered image */
		height?: number | null;
		/** DPI to specify in rendered image's metadata. */
		dpi?: number | null;
		/** Define an aspect ratio to crop the rendered image to. Specify the value as x_y. When using aspect_ratio, you must include one of: [x_1 & x_2], [y_1 & y_2], [x_1 & crop_width], [y_1 & crop_height], [crop_width] or [crop_height]. */
		aspect_ratio?: string | null;
		/** Define the origin for cropping along the x axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		x_origin?: string | null;
		/** Define the origin for cropping along the y axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		y_origin?: string | null;
		/** Define the x_1 position for cropping. You can specify either x_1 & x_2 or x_1 and crop_width. */
		x_1?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have an x_1 specified. */
		x_2?: string | null;
		/** Define the y_1 position for cropping. You can specify either y_1 & y_2 or y_1 and crop_height. */
		y_1?: string | null;
		/** Define the y_2 position for cropping. Cannot be specified with crop_height, and must have a y_1 specified. */
		y_2?: string | null;
		/** Define the width for cropping. Cannot be specified with crop_height, and must have a x_1 specified. */
		crop_width?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have a y_1 specified. */
		crop_height?: string | null;
	};
	'images.storeFormat': {
		id: string;
		format: 'png' | 'jpg' | 'jpeg' | 'webp' | 'pdf';
		/** Width to resize the rendered image */
		width?: number | null;
		/** Height to resize the rendered image */
		height?: number | null;
		/** DPI to specify in rendered image's metadata. */
		dpi?: number | null;
		/** Define an aspect ratio to crop the rendered image to. Specify the value as x_y. When using aspect_ratio, you must include one of: [x_1 & x_2], [y_1 & y_2], [x_1 & crop_width], [y_1 & crop_height], [crop_width] or [crop_height]. */
		aspect_ratio?: string | null;
		/** Define the origin for cropping along the x axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		x_origin?: string | null;
		/** Define the origin for cropping along the y axis. When using aspect_ratio, you can only specify one of x_origin or y_origin. */
		y_origin?: string | null;
		/** Define the x_1 position for cropping. You can specify either x_1 & x_2 or x_1 and crop_width. */
		x_1?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have an x_1 specified. */
		x_2?: string | null;
		/** Define the y_1 position for cropping. You can specify either y_1 & y_2 or y_1 and crop_height. */
		y_1?: string | null;
		/** Define the y_2 position for cropping. Cannot be specified with crop_height, and must have a y_1 specified. */
		y_2?: string | null;
		/** Define the width for cropping. Cannot be specified with crop_height, and must have a x_1 specified. */
		crop_width?: string | null;
		/** Define the x_2 position for cropping. Cannot be specified with crop_width, and must have a y_1 specified. */
		crop_height?: string | null;
	};
	'openGraph.create': {
		config_type: 'html_css' | 'templated';
		default_options?: HtmlCssToImageOgDefaultImageOptionsInput | null;
		/** Whether to extract image options from page metadata. When disabled, only the configured defaults are used. */
		extract_values?: boolean;
		/** Display name for the configuration, up to 255 characters. */
		name: string;
		/** Optional description of the configuration, up to 1023 characters. */
		description?: string | null;
		/** HTTPS origin of the source website, such as https://example.com. Do not include a path, query string, fragment, or credentials. */
		base_url: string;
		/** How images are sized for social platforms: keep their original dimensions, adapt them after rendering, or set the viewport before rendering. Defaults to post_process. */
		optimization_mode?: HtmlCssToImageOgSocialSizeOptimizationModeInput;
		/** Whether this configuration is disabled from serving Open Graph images. Defaults to false. */
		disabled?: boolean;
		/** Interval in seconds before cached images are eligible for refresh. The minimum depends on your plan; the maximum is one year. */
		refresh_interval_s?: number | string;
		/** ID of the template used to render images. */
		template_id?: string;
		/** Template version to use. Omit or set to null to use the latest version. */
		template_version?: (number | string) | null;
		/** Up to 32 mappings from page metadata to template fields. Each mapping supplies either a meta_key or a fallback. */
		template_values_mapping?: Array<HtmlCssToImageOgTemplateValueMappingInput> | null;
		/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. */
		headers?: Record<string, string> | null;
		/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. */
		additional_header_origins?: Array<string> | null;
	};
	'openGraph.delete': {
		id: string;
	};
	'openGraph.get': {
		id: string;
	};
	'openGraph.list': {
		/** Maximum number of configurations to return, from 1 to 100. Defaults to 10. */
		count?: number | string;
		/** pagination.next_page_start from the previous response. Omit for the first page. */
		page_start?: string;
	};
	'openGraph.update': {
		id: string;
		config_type: 'html_css' | 'templated';
		default_options?: HtmlCssToImageOgDefaultImageOptionsInput | null;
		/** Whether to extract image options from page metadata. When disabled, only the configured defaults are used. */
		extract_values?: boolean;
		/** Display name for the configuration, up to 255 characters. */
		name: string;
		/** Optional description of the configuration, up to 1023 characters. */
		description?: string | null;
		/** HTTPS origin of the source website, such as https://example.com. Do not include a path, query string, fragment, or credentials. */
		base_url: string;
		/** How images are sized for social platforms: keep their original dimensions, adapt them after rendering, or set the viewport before rendering. Defaults to post_process. */
		optimization_mode?: HtmlCssToImageOgSocialSizeOptimizationModeInput;
		/** Whether this configuration is disabled from serving Open Graph images. Defaults to false. */
		disabled?: boolean;
		/** Interval in seconds before cached images are eligible for refresh. The minimum depends on your plan; the maximum is one year. */
		refresh_interval_s?: number | string;
		/** ID of the template used to render images. */
		template_id?: string;
		/** Template version to use. Omit or set to null to use the latest version. */
		template_version?: (number | string) | null;
		/** Up to 32 mappings from page metadata to template fields. Each mapping supplies either a meta_key or a fallback. */
		template_values_mapping?: Array<HtmlCssToImageOgTemplateValueMappingInput> | null;
		/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. */
		headers?: Record<string, string> | null;
		/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. */
		additional_header_origins?: Array<string> | null;
	};
	'proxies.create': {
		/** Display name for the proxy, between 3 and 500 characters. Leading and trailing whitespace is removed; the resulting name must contain at least 3 characters. */
		name: string;
		/** Absolute HTTP or HTTPS proxy server URL, up to 512 characters, for example https://proxy.example.com. Supply the port and credentials in their separate fields. Paths other than /, query strings, and fragments are not allowed. */
		url: string;
		/** Proxy server port, from 1 to 65535. Omitted or null uses the URL scheme's default port: 80 for HTTP or 443 for HTTPS. */
		port?: (number | string) | null;
		/** Whether the proxy is disabled. Defaults to false. */
		disabled?: boolean;
		authentication?: HtmlCssToImageProxyAuthenticationInput | null;
		/** Up to 100 hosts that should bypass the proxy. Entries may be hostnames, IP addresses, or absolute URLs; URLs are reduced to their hostnames. Hosts are normalized to lowercase and duplicates removed. Replaces the complete list; omitted, null, or [] clears it. */
		bypass_hosts?: Array<string> | null;
	};
	'proxies.delete': {
		id: string;
	};
	'proxies.get': {
		id: string;
	};
	'proxies.list': {
		/** Maximum number of proxies to return, from 1 to 100. Defaults to 10. */
		count?: number | string;
		/** The opaque pagination.next_page_start string from the previous response. Omit for the first page. */
		page_start?: string;
	};
	'proxies.update': {
		id: string;
		/** Display name for the proxy, between 3 and 500 characters. Leading and trailing whitespace is removed; the resulting name must contain at least 3 characters. */
		name: string;
		/** Absolute HTTP or HTTPS proxy server URL, up to 512 characters, for example https://proxy.example.com. Supply the port and credentials in their separate fields. Paths other than /, query strings, and fragments are not allowed. */
		url: string;
		/** Proxy server port, from 1 to 65535. Omitted or null uses the URL scheme's default port: 80 for HTTP or 443 for HTTPS. */
		port?: (number | string) | null;
		/** Whether the proxy is disabled. Defaults to false. */
		disabled?: boolean;
		authentication?: HtmlCssToImageProxyAuthenticationInput | null;
		/** Up to 100 hosts that should bypass the proxy. Entries may be hostnames, IP addresses, or absolute URLs; URLs are reduced to their hostnames. Hosts are normalized to lowercase and duplicates removed. Replaces the complete list; omitted, null, or [] clears it. */
		bypass_hosts?: Array<string> | null;
	};
	'recordings.create': {
		/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
		google_fonts?: string | null;
		/** HTML document or fragment to capture. HTML fragments are rendered in a wrapper document unless a complete HTML document is supplied. Required for HTML requests. */
		html?: string;
		/** Optional CSS for either source. With `html`, it styles the supplied markup; with `url`, it is injected after the page loads to override page styles. */
		css?: string | null;
		/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
		device_scale?: (number | string) | null;
		/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_height?: (number | string) | null;
		/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_width?: (number | string) | null;
		/** HTML/CSS captures use Twemoji by default; set `disable_twemoji: true` to disable it. URL captures inject Twemoji only with explicit `disable_twemoji: false`; omitted, null, or true leaves the page's emoji handling unchanged. */
		disable_twemoji?: boolean | null;
		/** Reuse an existing capture with identical content if it was created within this many seconds. Minimum: 0. Maximum: 31536000. Availability and maximum effective duration depend on the account plan. */
		dedupe_duration_s?: (number | string) | null;
		color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
		/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
		timezone?: string | null;
		/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
		viewport_mobile?: boolean | null;
		/** Specifies whether the emulated viewport is in landscape orientation. */
		viewport_landscape?: boolean | null;
		/** Specifies whether the emulated viewport supports touch events. */
		viewport_touch?: boolean | null;
		media_type?: HtmlCssToImageMediaTypeInput | null;
		/** Specifies which configured organization proxy to use when rendering. */
		proxy_id?: string | null;
		/** Specifies which configured organization storage destination receives the rendered output. */
		storage_destination_id?: string | null;
		/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
		request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
		/** Requested recording duration in milliseconds, measured after the trigger fires and interpreted by duration_mode. Minimum: 500. Maximum: 30000, or 90000 in target mode. */
		duration_ms: number | string;
		trigger?: HtmlCssToImageRecordingTriggerInput | null;
		/** Optional ordered actions to execute while recording. Omitted, null, or empty actions record the page for duration_ms without interactions. Supports simple_scroll, scroll, stall, click, locate_selector, execute_javascript, and error. Branches return to the parent sequence when complete. Branch… */
		actions?: Array<HtmlCssToImageRecordingActionInput> | null;
		output?: HtmlCssToImageRecordingOutputOptionsInput | null;
		duration_mode?: HtmlCssToImageRecordingDurationModeInput | null;
		/** When true, a new recording waits for an explicit media or store request before rendering. Defaults to false. Does not reset recordings reused through deduplication. */
		defer_render?: boolean | null;
		/** Skip the preparation scroll that loads lazy content before capture when any action or nested branch scrolls. Defaults to false. This does not remove scrolling actions from the recording. */
		skip_scroll_preload?: boolean | null;
		audio?: HtmlCssToImageRecordingAudioInputInput | null;
		/** Public HTTP or HTTPS URL to capture. Required for URL requests. */
		url?: string;
		/** Attempt to block cookie/consent banners from displaying. */
		block_consent_banners?: boolean | null;
		/** Identify the top-level page navigation as an HCTI capture request using the X-HCTI-SCREENSHOT header. */
		identify_as_hcti?: boolean | null;
		/** HTTP headers to include on top-level page navigations to the requested URL's origin and any additional_header_origins. Supports up to 20 headers with names up to 512 ASCII characters and values up to 8192 UTF-8 bytes. */
		headers?: Record<string, string> | null;
		/** Additional exact HTTP or HTTPS origins allowed to receive custom headers. Supports up to 20 unique origins of up to 512 UTF-8 bytes each. Origins must use the format scheme://host[:port] without a path; duplicates are ignored. */
		additional_header_origins?: Array<string> | null;
		/** Include custom headers on subrequests to the requested URL's origin and any additional_header_origins. Defaults to false. Requires at least one header. */
		include_headers_on_subrequests?: boolean | null;
	};
	'recordings.createBatch': {
		default_options?: HtmlCssToImageRecordingRequestInput | null;
		/** One variation per recording, within your plan's batch limit. An omitted or zero duration_ms inherits the shared duration. Each merged request needs HTML or a URL and a valid duration. Results preserve this order. */
		variations: Array<HtmlCssToImageRecordingRequestInput>;
	};
	'recordings.delete': {
		id: string;
	};
	'recordings.deleteBatch': {
		/** Up to 25 ids of images to delete. */
		ids: Array<string>;
	};
	'recordings.get': {
		id: string;
	};
	'recordings.list': {
		page_token?: string;
		count?: number | string;
	};
	'recordings.renderFormat': { id: string; format: 'mp4' | 'webm' | 'gif' };
	'recordings.store': { id: string };
	'recordings.status': {
		id: string;
	};
	'storage.create': {
		/** Display name for the destination, between 3 and 255 characters. */
		name: string;
		/** Whether this destination is disabled. Defaults to false. Enabling requires a successful connection test. */
		disabled?: boolean;
		/** Whether to disable HCTI storage for images saved to this destination. When true, rendered files have no public HCTI URL and are not cached by the HCTI CDN. Defaults to false. */
		hcti_storage_disabled?: boolean;
		/** Bucket, provider settings, and credentials used to write images to this destination. */
		connection_info: HtmlCssToImageStorageDestinationConnectionRequestInput;
	};
	'storage.delete': {
		id: string;
	};
	'storage.get': {
		id: string;
	};
	'storage.getAwsExternalId': Record<string, never>;
	'storage.list': {
		/** Maximum number of destinations to return, from 1 to 100. Defaults to 10. */
		count?: number | string;
		/** pagination.next_page_start from the previous response. Omit for the first page. */
		page_start?: string;
	};
	'storage.update': {
		id: string;
		/** Display name for the destination, between 3 and 255 characters. */
		name: string;
		/** Whether this destination is disabled. Defaults to false. Enabling requires a successful connection test. */
		disabled?: boolean;
		/** Whether to disable HCTI storage for images saved to this destination. When true, rendered files have no public HCTI URL and are not cached by the HCTI CDN. Defaults to false. */
		hcti_storage_disabled?: boolean;
		/** Bucket, provider settings, and credentials used to write images to this destination. */
		connection_info: HtmlCssToImageStorageDestinationConnectionRequestInput;
	};
	'templates.create': {
		/** HTML to render for the template. Use Handlebars placeholders for values that will be substituted when an image is rendered. Must be non-empty, contain at least one Handlebars placeholder, and compile as valid Handlebars. */
		html: string;
		/** The name of the template, used to identify it in your account. Maximum: 64 characters. */
		name?: string | null;
		/** An optional description of the template for your reference. Maximum: 1024 characters. */
		description?: string | null;
		/** CSS used to style images rendered from the template. Handlebars expressions are not supported in CSS; put dynamic CSS in the HTML instead. */
		css?: string | null;
		/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
		device_scale?: (number | string) | null;
		/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
		google_fonts?: string | null;
		/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
		max_wait_ms?: (number | string) | null;
		/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
		ms_delay?: (number | string) | null;
		/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
		render_when_ready?: boolean | null;
		/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
		selector?: string | null;
		/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_height?: (number | string) | null;
		/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_width?: (number | string) | null;
		pdf_options?: HtmlCssToImagePDFOptionsInput | null;
		/** Twemoji is enabled by default for images rendered from the template. Set true to disable automatic emoji replacement. Omitted, null, or false keeps Twemoji enabled. */
		disable_twemoji?: boolean | null;
		color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
		/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
		timezone?: string | null;
		/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
		viewport_mobile?: boolean | null;
		/** Specifies whether the emulated viewport is in landscape orientation. */
		viewport_landscape?: boolean | null;
		/** Specifies whether the emulated viewport supports touch events. */
		viewport_touch?: boolean | null;
		media_type?: HtmlCssToImageMediaTypeInput | null;
		/** Specifies which configured organization proxy to use when rendering. */
		proxy_id?: string | null;
		/** Specifies which configured organization storage destination receives the rendered output. */
		storage_destination_id?: string | null;
		/** Maximum height of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_width. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
		jumbo_max_height?: (number | string) | null;
		/** Maximum width of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_height. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
		jumbo_max_width?: (number | string) | null;
		/** Specifies whether the image is rendered with a transparent background. */
		transparent_background?: boolean | null;
		/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
		request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
	};
	'templates.createVersion': {
		id: string;
		/** HTML to render for the template. Use Handlebars placeholders for values that will be substituted when an image is rendered. Must be non-empty, contain at least one Handlebars placeholder, and compile as valid Handlebars. */
		html: string;
		/** The name of the template, used to identify it in your account. Maximum: 64 characters. */
		name?: string | null;
		/** An optional description of the template for your reference. Maximum: 1024 characters. */
		description?: string | null;
		/** CSS used to style images rendered from the template. Handlebars expressions are not supported in CSS; put dynamic CSS in the HTML instead. */
		css?: string | null;
		/** Adjusts the pixel ratio used for capture. Minimum: 0.1. Maximum: 3. HTML and template renders default to 2; URL renders default to 1. */
		device_scale?: (number | string) | null;
		/** Google fonts to load. Separate multiple fonts with a pipe, such as 'Roboto|OpenSans', and set font-family in the CSS to use them. */
		google_fonts?: string | null;
		/** Sets a limit on how long to wait before taking the screenshot when the page continues loading irrelevant content. Minimum: 500. Maximum: 10000 and subject to the account plan limit. */
		max_wait_ms?: (number | string) | null;
		/** Adds extra time in milliseconds before taking the screenshot so JavaScript can execute. Minimum: 0. Maximum: 10000. */
		ms_delay?: (number | string) | null;
		/** Waits until the page signals that the screenshot is ready. The image fails if the readiness signal is never sent. */
		render_when_ready?: boolean | null;
		/** A CSS selector for an element in the HTML. We’ll crop the image to this specific element. */
		selector?: string | null;
		/** Sets the height of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_height?: (number | string) | null;
		/** Sets the width of Chrome's viewport in CSS pixels. For screenshots, setting a viewport disables automatic cropping. Minimum: 1. Maximum: 6000. Both viewport dimensions must be supplied together. */
		viewport_width?: (number | string) | null;
		pdf_options?: HtmlCssToImagePDFOptionsInput | null;
		/** Twemoji is enabled by default for images rendered from the template. Set true to disable automatic emoji replacement. Omitted, null, or false keeps Twemoji enabled. */
		disable_twemoji?: boolean | null;
		color_scheme?: HtmlCssToImageColorSchemeTypeInput | null;
		/** Sets the IANA timezone used by Chrome while rendering. Must be a recognized IANA timezone identifier. */
		timezone?: string | null;
		/** Specifies whether the page uses mobile viewport behavior, including its viewport meta tag. */
		viewport_mobile?: boolean | null;
		/** Specifies whether the emulated viewport is in landscape orientation. */
		viewport_landscape?: boolean | null;
		/** Specifies whether the emulated viewport supports touch events. */
		viewport_touch?: boolean | null;
		media_type?: HtmlCssToImageMediaTypeInput | null;
		/** Specifies which configured organization proxy to use when rendering. */
		proxy_id?: string | null;
		/** Specifies which configured organization storage destination receives the rendered output. */
		storage_destination_id?: string | null;
		/** Maximum height of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_width. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
		jumbo_max_height?: (number | string) | null;
		/** Maximum width of the rendered image in jumbo mode. Jumbo rendering consumes additional renders and requires jumbo_max_height. Supply both jumbo dimensions. Each must be greater than 0 and no more than 80000; at least one must exceed 8000; total area cannot exceed 400000000 pixels. */
		jumbo_max_width?: (number | string) | null;
		/** Specifies whether the image is rendered with a transparent background. */
		transparent_background?: boolean | null;
		/** Rules that override browser network requests. The block action blocks requests matching a URL wildcard pattern and/or resource types. When both matchers are supplied, both must match. A request is blocked if any block rule matches. Omitted, null, or an empty array adds no overrides. Requires a… */
		request_overrides?: Array<HtmlCssToImageRequestOverrideInput> | null;
	};
	'templates.delete': {
		id: string;
	};
	'templates.list': {
		count?: number | string;
		max_version?: number | string;
	};
	'templates.listVersions': {
		id: string;
		count?: number | string;
		max_version?: number | string;
	};
	'usage.get': {
		skipCache?: boolean;
	};
	'webhooks.create': {
		/** Display name for the webhook, up to 255 characters. Leading and trailing whitespace is removed. */
		name: string;
		/** HTTPS endpoint that receives deliveries, up to 2048 characters, for example https://hooks.example.com/hcti. https:// is assumed when no scheme is given. Must use a DNS host name on the default HTTPS port, without credentials, a query string, or a fragment. Add query parameters through parameters. */
		url: string;
		/** Whether the webhook is disabled. Disabled webhooks receive no deliveries, and queued deliveries are not sent. Defaults to false. */
		disabled?: boolean;
		/** Complete list of event types to deliver. Subscribing to an event requires read access to its resource, for example templates:read for template events. webhook_test cannot be subscribed to. An empty array delivers only test events. */
		events: Array<HtmlCssToImageWebhookEventTypeInput>;
		/** Up to 20 headers and query parameters added to every delivery, in any order. Header names and values may total at most 8 KiB in UTF-8, and the URL with its encoded query parameters at most 8192 characters. Replaces the complete list; omitted, null, or [] removes them. */
		parameters?: Array<HtmlCssToImageWebhookParameterRequestInput> | null;
		/** Whether to sign deliveries with this webhook's signing secret. The secret is generated when the webhook is created, returned only in the REST API create response, and can also be copied from the dashboard. Defaults to false. */
		signing_enabled?: boolean;
	};
	'webhooks.delete': {
		id: string;
	};
	'webhooks.get': {
		id: string;
	};
	'webhooks.getEvent': {
		id: string;
	};
	'webhooks.list': {
		/** Maximum number of webhooks to return, from 1 to 100. Defaults to 10. */
		count?: number | string;
		/** pagination.next_page_start from the previous response. Omit for the first page. */
		page_start?: string;
	};
	'webhooks.sendTest': {
		id: string;
	};
	'webhooks.update': {
		id: string;
		/** Display name for the webhook, up to 255 characters. Leading and trailing whitespace is removed. */
		name: string;
		/** HTTPS endpoint that receives deliveries, up to 2048 characters, for example https://hooks.example.com/hcti. https:// is assumed when no scheme is given. Must use a DNS host name on the default HTTPS port, without credentials, a query string, or a fragment. Add query parameters through parameters. */
		url: string;
		/** Whether the webhook is disabled. Disabled webhooks receive no deliveries, and queued deliveries are not sent. Defaults to false. */
		disabled?: boolean;
		/** Complete list of event types to deliver. Subscribing to an event requires read access to its resource, for example templates:read for template events. webhook_test cannot be subscribed to. An empty array delivers only test events. */
		events: Array<HtmlCssToImageWebhookEventTypeInput>;
		/** Up to 20 headers and query parameters added to every delivery, in any order. Header names and values may total at most 8 KiB in UTF-8, and the URL with its encoded query parameters at most 8192 characters. Replaces the complete list; omitted, null, or [] removes them. */
		parameters?: Array<HtmlCssToImageWebhookParameterRequestInput> | null;
		/** Whether to sign deliveries with this webhook's signing secret. The secret is generated when the webhook is created, returned only in the REST API create response, and can also be copied from the dashboard. Defaults to false. */
		signing_enabled?: boolean;
	};
};

export type HtmlCssToImageOperationOutputs = {
	'apiKeys.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.get': HtmlCssToImageApiKey;
	'apiKeys.list': HtmlCssToImagePaginatedListBaseOfApiKeyAndstring;
	'apiKeys.update': HtmlCssToImageApiKey;
	'assets.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'assets.get': HtmlCssToImageAsset;
	'assets.list': HtmlCssToImagePaginatedListBaseOfAssetAndstring;
	'assets.replace': HtmlCssToImageCreateOrUpdateAssetResponse;
	'assets.update': HtmlCssToImageCreateOrUpdateAssetResponse;
	'assets.upload': HtmlCssToImageCreateOrUpdateAssetResponse;
	'assets.usage': HtmlCssToImageAssetStorageUsage;
	'feedback.submit': HtmlCssToImageFeedbackResponse;
	'images.create': HtmlCssToImageImageResultWithId & {
		creditsConsumed?: number;
		creditsUsed?: number;
		creditsAllowed?: number;
	};
	'images.createBatch': HtmlCssToImageBatchImageResult & {
		creditsConsumed?: number;
		creditsUsed?: number;
		creditsAllowed?: number;
	};
	'images.createTemplateBatch': HtmlCssToImageBatchImageResult & {
		creditsConsumed?: number;
		creditsUsed?: number;
		creditsAllowed?: number;
	};
	'images.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'images.deleteBatch': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'images.get': HtmlCssToImageImageBase;
	'images.list': HtmlCssToImageImagePageResult;
	'images.render': FileOutput;
	'images.renderFormat': FileOutput;
	'images.store': HtmlCssToImageStoreImageResult & {
		creditsConsumed?: number;
		creditsUsed?: number;
		creditsAllowed?: number;
	};
	'images.storeFormat': HtmlCssToImageStoreImageResult & {
		creditsConsumed?: number;
		creditsUsed?: number;
		creditsAllowed?: number;
	};
	'openGraph.create': HtmlCssToImageOgConfig;
	'openGraph.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'openGraph.get': HtmlCssToImageOgConfig;
	'openGraph.list': HtmlCssToImagePaginatedListBaseOfOgConfigAndstring;
	'openGraph.update': HtmlCssToImageOgConfig;
	'proxies.create': HtmlCssToImageProxy;
	'proxies.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'proxies.get': HtmlCssToImageProxy;
	'proxies.list': HtmlCssToImagePaginatedListBaseOfProxyAndstring;
	'proxies.update': HtmlCssToImageProxy;
	'recordings.create': HtmlCssToImageRecordingCreateResponse & {
		creditsConsumed?: number;
		creditsUsed?: number;
		creditsAllowed?: number;
	};
	'recordings.createBatch': HtmlCssToImageBatchRecordingResult & {
		creditsConsumed?: number;
		creditsUsed?: number;
		creditsAllowed?: number;
	};
	'recordings.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'recordings.deleteBatch': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'recordings.get': HtmlCssToImageRecordingBase;
	'recordings.list': HtmlCssToImageRecordingPageResult;
	'recordings.renderFormat': FileOutput;
	'recordings.store': { success: true };
	'recordings.status': HtmlCssToImageRecordingStatusResponse;
	'storage.create': HtmlCssToImageStorageDestination;
	'storage.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'storage.get': HtmlCssToImageStorageDestination;
	'storage.getAwsExternalId': HtmlCssToImageAwsStorageExternalId;
	'storage.list': HtmlCssToImagePaginatedListBaseOfStorageDestinationAndstring;
	'storage.update': HtmlCssToImageStorageDestination;
	'templates.create': HtmlCssToImageTemplateCreateResponse;
	'templates.createVersion': HtmlCssToImageTemplateCreateResponse;
	'templates.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'templates.list': HtmlCssToImageListOfTemplates;
	'templates.listVersions': HtmlCssToImageListOfTemplates;
	'usage.get': HtmlCssToImageUsageDataReturn;
	'webhooks.create': HtmlCssToImageWebhook;
	'webhooks.delete': {
		/** HtmlCssToImage accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': HtmlCssToImageWebhook;
	'webhooks.getEvent': HtmlCssToImageWebhookEventHistoryItem;
	'webhooks.list': HtmlCssToImagePaginatedListBaseOfWebhookAndstring;
	'webhooks.sendTest': HtmlCssToImageWebhookTestEvent;
	'webhooks.update': HtmlCssToImageWebhook;
};
