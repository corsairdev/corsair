// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Link = {
	internal?: Array<{
		href?: string | null;
		text?: string | null;
		title?: string | null;
	}> | null;
	external?: Array<{
		href?: string | null;
		text?: string | null;
		title?: string | null;
	}> | null;
};
export type Media = {
	images?: Array<{
		src?: string | null;
		alt?: string | null;
		score?: number | null;
	}> | null;
	videos?: Array<{
		src?: string | null;
		alt?: string | null;
		score?: number | null;
	}> | null;
	audios?: Array<{
		src?: string | null;
		alt?: string | null;
		score?: number | null;
	}> | null;
};
export type WebInputs = {
	'web.ask': {
		url: string;
		q: string;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.auditSeo': {
		url: string;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.captureNetwork': {
		url: string;
		match: string;
		waitMs?: number;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.crawl': {
		url: Array<string> | string;
		scanFullPage?: boolean;
		waitFor?: string;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.extract': {
		url: string;
		schema: {
			name: string;
			baseSelector: string;
			fields: Array<{
				name: string;
				selector: string;
				type?: 'text' | 'attribute' | 'html' | 'regex';
				attribute?: string;
			}>;
		};
		scanFullPage?: boolean;
		waitFor?: string;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.getHtml': {
		url: string;
		scanFullPage?: boolean;
		waitFor?: string;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.getMarkdown': {
		url: string;
		filter?: 'fit' | 'raw' | 'bm25';
		query?: string;
		cacheMode?: 'enabled' | 'bypass' | 'write_only';
		scanFullPage?: boolean;
		waitFor?: string;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.getScreenshot': {
		url: string;
		fullPage?: boolean;
		viewportWidth?: number;
		viewportHeight?: number;
		deviceScaleFactor?: number;
		selector?: string;
		format?: 'png' | 'jpeg' | 'webp';
		quality?: number;
		delay?: number;
		waitFor?: string;
		waitUntil?: 'load' | 'domcontentloaded' | 'networkidle';
		blockCookieBanners?: boolean;
		blockAds?: boolean;
		darkMode?: boolean;
		region?: string;
		cacheMode?: 'enabled' | 'bypass' | 'write_only';
		cacheTtl?: number;
		response?: 'url' | 'base64';
	};
	'web.map': {
		url: string;
		limit?: number;
		query?: string;
		sitemap?: 'include' | 'only' | 'skip';
		includeSubdomains?: boolean;
		ignoreQueryParameters?: boolean;
		proxy?: 'datacenter' | 'residential' | 'mobile';
		maxCredits?: number;
	};
	'web.search': {
		query?: string;
		q?: string;
		region?: string;
		datePosted?:
			| 'last-hour'
			| 'last-day'
			| 'last-week'
			| 'last-month'
			| 'last-year';
		page?: number;
	};
};
export type WebOutputs = {
	'web.ask': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'restricted'
			| 'budget_exceeded'
			| (string & {})
			| null;
		proxy?:
			| 'datacenter'
			| 'residential'
			| 'mobile'
			| (string & {})
			| null
			| null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
		url?: string | null;
		answer?: string | null;
		truncated?: boolean | null;
	}>;
	'web.auditSeo': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'restricted'
			| 'budget_exceeded'
			| (string & {})
			| null;
		proxy?:
			| 'datacenter'
			| 'residential'
			| 'mobile'
			| (string & {})
			| null
			| null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
		url?: string | null;
		finalUrl?: string | null;
		status?: number | null;
		redirects?: Array<{
			url?: string | null;
			status?: number | null;
		}> | null;
		audit?: {
			contentType?: string | null;
			htmlBytes?: number | null;
			responseTimeMs?: number | null;
			title?: string | null;
			titleLength?: number | null;
			metaDescription?: string | null;
			metaDescriptionLength?: number | null;
			metaKeywords?: string | null;
			canonical?: string | null;
			robots?: {
				meta?: string | null;
				xRobotsTag?: string | null;
				noindex?: boolean | null;
				nofollow?: boolean | null;
			} | null;
			lang?: string | null;
			charset?: string | null;
			viewport?: string | null;
			metaRefresh?: string | null;
			favicon?: string | null;
			ampUrl?: string | null;
			hreflang?: Array<{
				lang?: string | null;
				url?: string | null;
			}> | null;
			hreflangCount?: number | null;
			headings?: {
				h1?: Array<string> | null;
				h2?: Array<string> | null;
				h3?: Array<string> | null;
				h4?: Array<string> | null;
				h5?: Array<string> | null;
				h6?: Array<string> | null;
			} | null;
			headingCounts?: {
				h1?: number | null;
				h2?: number | null;
				h3?: number | null;
				h4?: number | null;
				h5?: number | null;
				h6?: number | null;
			} | null;
			openGraph?: Record<string, string> | null;
			twitterCard?: Record<string, string> | null;
			structuredData?: {
				jsonLd?: Array<{
					types?: Array<string> | null;
					valid?: boolean | null;
					data?: unknown;
					truncated?: boolean | null;
				}> | null;
				jsonLdCount?: number | null;
				microdataTypes?: Array<string> | null;
				microdataCount?: number | null;
			} | null;
			links?: {
				internalCount?: number | null;
				externalCount?: number | null;
				nofollowCount?: number | null;
				items?: Array<{
					url?: string | null;
					text?: string | null;
					internal?: boolean | null;
					nofollow?: boolean | null;
					rel?: string | null;
				}> | null;
			} | null;
			images?: {
				count?: number | null;
				missingAltCount?: number | null;
				emptyAltCount?: number | null;
				items?: Array<{
					url?: string | null;
					alt?: string | null;
					hasAlt?: boolean | null;
				}> | null;
			} | null;
			wordCount?: number | null;
			scriptsCount?: number | null;
			stylesheetsCount?: number | null;
			iframesCount?: number | null;
			checks?: {
				isHtml?: boolean | null;
				isHttps?: boolean | null;
				isRedirect?: boolean | null;
				is4xx?: boolean | null;
				is5xx?: boolean | null;
				hasDoctype?: boolean | null;
				hasTitle?: boolean | null;
				titleTooShort?: boolean | null;
				titleTooLong?: boolean | null;
				multipleTitles?: boolean | null;
				hasMetaDescription?: boolean | null;
				metaDescriptionTooShort?: boolean | null;
				metaDescriptionTooLong?: boolean | null;
				multipleMetaDescriptions?: boolean | null;
				hasH1?: boolean | null;
				multipleH1?: boolean | null;
				hasCanonical?: boolean | null;
				canonicalIsSelf?: boolean | null;
				multipleCanonicals?: boolean | null;
				noindex?: boolean | null;
				nofollow?: boolean | null;
				hasLang?: boolean | null;
				hasViewport?: boolean | null;
				hasCharset?: boolean | null;
				hasMetaRefresh?: boolean | null;
				hasStructuredData?: boolean | null;
				hasOpenGraph?: boolean | null;
				imagesMissingAlt?: boolean | null;
				lowWordCount?: boolean | null;
				urlHasUnderscores?: boolean | null;
				urlTooLong?: boolean | null;
				htmlTruncated?: boolean | null;
			} | null;
		} | null;
	}>;
	'web.captureNetwork': SocialfetchResult<{
		lookupStatus?: 'found' | 'restricted' | (string & {}) | null;
		url?: string | null;
		status?: number | null;
		proxy?: 'datacenter' | 'residential' | 'mobile' | (string & {}) | null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
		requests?: Array<{
			url?: string | null;
			method?: string | null;
			status?: number | null;
			contentType?: string | null;
			body?: unknown;
			bodyBytes?: number | null;
			truncated?: boolean | null;
		}> | null;
	}>;
	'web.crawl': SocialfetchResult<{
		results?: Array<{
			url?: string | null;
			status?: number | null;
			success?: boolean | null;
			markdown?: {
				raw?: string | null;
				fit?: string | null;
			} | null;
			html?: string | null;
			metadata?: Record<string, unknown> | null;
			errorMessage?: string | null;
			links?: Link | null;
			media?: Media | null;
		}> | null;
		summary?: {
			requestedUrls?: number | null;
			succeeded?: number | null;
			failed?: number | null;
		} | null;
		proxy?:
			| 'datacenter'
			| 'residential'
			| 'mobile'
			| (string & {})
			| null
			| null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
	}>;
	'web.extract': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'restricted'
			| 'budget_exceeded'
			| (string & {})
			| null;
		proxy?:
			| 'datacenter'
			| 'residential'
			| 'mobile'
			| (string & {})
			| null
			| null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
		url?: string | null;
		status?: number | null;
		extracted?: Array<Record<string, unknown>> | null;
		metadata?: Record<string, unknown> | null;
	}>;
	'web.getHtml': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'restricted'
			| 'budget_exceeded'
			| (string & {})
			| null;
		proxy?:
			| 'datacenter'
			| 'residential'
			| 'mobile'
			| (string & {})
			| null
			| null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
		url?: string | null;
		status?: number | null;
		html?: string | null;
		metadata?: Record<string, unknown> | null;
		links?: Link | null;
		media?: Media | null;
	}>;
	'web.getMarkdown': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'restricted'
			| 'budget_exceeded'
			| (string & {})
			| null;
		proxy?:
			| 'datacenter'
			| 'residential'
			| 'mobile'
			| (string & {})
			| null
			| null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
		url?: string | null;
		status?: number | null;
		markdown?: {
			raw?: string | null;
			fit?: string | null;
			withCitations?: string | null;
			references?: string | null;
		} | null;
		metadata?: Record<string, unknown> | null;
		links?: Link | null;
		media?: Media | null;
	}>;
	'web.getScreenshot': SocialfetchResult<{
		lookupStatus?: 'found' | 'restricted' | (string & {}) | null;
		url?: string | null;
		finalUrl?: string | null;
		status?: number | null;
		title?: string | null;
		artifact?: {
			url?: string | null;
			format?: 'png' | 'jpeg' | 'webp' | (string & {}) | null;
			mime?: string | null;
			bytes?: number | null;
			width?: number | null;
			height?: number | null;
			expiresAt?: string | null;
		} | null;
		base64?: string | null;
	}>;
	'web.map': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'restricted'
			| 'budget_exceeded'
			| (string & {})
			| null;
		proxy?:
			| 'datacenter'
			| 'residential'
			| 'mobile'
			| (string & {})
			| null
			| null;
		budgetExceeded?: boolean | null;
		bytesTransferred?: number | null;
		url?: string | null;
		source?: 'sitemap' | 'links' | 'none' | (string & {}) | null;
		urls?: Array<{
			url?: string | null;
			lastmod?: string | null;
			changefreq?: string | null;
			priority?: number | null;
			sitemap?: string | null;
		}> | null;
		truncated?: boolean | null;
		sitemaps?: Array<{
			url?: string | null;
			status?: number | null;
			kind?: 'urlset' | 'index' | (string & {}) | null | null;
			urlCount?: number | null;
			error?: string | null;
			truncated?: boolean | null;
		}> | null;
		robotsTxt?: {
			url?: string | null;
			status?: number | null;
			sitemaps?: Array<string> | null;
		} | null;
		timedOut?: boolean | null;
		warnings?: Array<string> | null;
	}>;
	'web.search': SocialfetchResult<{
		query?: string | null;
		results?: Array<{
			title?: string | null;
			url?: string | null;
			content?: string | null;
		}> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
};
