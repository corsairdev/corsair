// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const webOperations: Record<string, () => unknown> = {
	'web.ask': () => ({
		vendorId: 'web.ask.run',
		method: 'GET',
		path: '/v1/web/ask',
		fields: [
			['url', 'query', 'url'],
			['q', 'query', 'q'],
			['proxy', 'query', 'proxy'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description: 'Web page URL to fetch.',
				},
				q: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						'Natural-language question to answer about the page content.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						'Most credits this call may cost (1–25). One credit covers loading a typical page and the model reading roughly 1,500 words of it (less in languages such as Japanese); long pages are answered from their first part (`truncated: true`) unless you raise this. Charged only for what the call uses.',
				},
			},
			required: ['q', 'url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'budget_exceeded'],
					description:
						'Whether page content could be extracted. `restricted`: bot protection blocked the page on every proxy tier allowed. `budget_exceeded`: the page needed more than `maxCredits` allows before any content loaded.',
				},
				proxy: {
					type: 'string',
					nullable: true,
					enum: ['datacenter', 'residential', 'mobile', null],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried. Null when not measured.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more than `maxCredits` allows. Loading stopped early, so content may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					nullable: true,
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried. Null when not measured.',
				},
				url: { type: 'string' },
				answer: {
					type: 'string',
					nullable: true,
					description:
						'LLM-generated answer when lookupStatus is found; null otherwise.',
				},
				truncated: {
					type: 'boolean',
					description:
						"Whether the answer is based on only the first part of a long page, because the rest didn't fit `maxCredits`.",
				},
			},
		},
	}),
	'web.auditSeo': () => ({
		vendorId: 'web.seo.audit',
		method: 'GET',
		path: '/v1/web/seo',
		fields: [
			['url', 'query', 'url'],
			['proxy', 'query', 'proxy'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description:
						'Web page URL to audit, for example `https://www.socialfetch.dev/pricing`.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						"Most credits this call may cost (1–25). Default 1, which loads about 1.6 MB on the datacenter proxy or 190 KB on residential or mobile. Raise it for heavy pages; you're charged only for what the page uses.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'budget_exceeded'],
					description:
						'Whether page content could be extracted. `restricted`: bot protection blocked the page on every proxy tier allowed. `budget_exceeded`: the page needed more than `maxCredits` allows before any content loaded.',
				},
				proxy: {
					type: 'string',
					nullable: true,
					enum: ['datacenter', 'residential', 'mobile', null],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried. Null when not measured.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more than `maxCredits` allows. Loading stopped early, so content may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					nullable: true,
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried. Null when not measured.',
				},
				url: { type: 'string' },
				finalUrl: { type: 'string', nullable: true },
				status: {
					type: 'integer',
					nullable: true,
					description:
						'HTTP status the final URL answered with; null when not loaded.',
				},
				redirects: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							status: { type: 'integer' },
						},
					},
				},
				audit: {
					type: 'object',
					nullable: true,
					properties: {
						contentType: { type: 'string', nullable: true },
						htmlBytes: { type: 'integer' },
						responseTimeMs: {
							type: 'integer',
							description:
								'Time from the first request to the full response, redirects included, in milliseconds.',
						},
						title: { type: 'string', nullable: true },
						titleLength: { type: 'integer' },
						metaDescription: { type: 'string', nullable: true },
						metaDescriptionLength: { type: 'integer' },
						metaKeywords: { type: 'string', nullable: true },
						canonical: { type: 'string', nullable: true },
						robots: {
							type: 'object',
							properties: {
								meta: { type: 'string', nullable: true },
								xRobotsTag: { type: 'string', nullable: true },
								noindex: { type: 'boolean' },
								nofollow: { type: 'boolean' },
							},
						},
						lang: { type: 'string', nullable: true },
						charset: { type: 'string', nullable: true },
						viewport: { type: 'string', nullable: true },
						metaRefresh: { type: 'string', nullable: true },
						favicon: { type: 'string', nullable: true },
						ampUrl: { type: 'string', nullable: true },
						hreflang: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									lang: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						hreflangCount: { type: 'integer' },
						headings: {
							type: 'object',
							properties: {
								h1: { type: 'array', items: { type: 'string' } },
								h2: { type: 'array', items: { type: 'string' } },
								h3: { type: 'array', items: { type: 'string' } },
								h4: { type: 'array', items: { type: 'string' } },
								h5: { type: 'array', items: { type: 'string' } },
								h6: { type: 'array', items: { type: 'string' } },
							},
						},
						headingCounts: {
							type: 'object',
							properties: {
								h1: { type: 'integer' },
								h2: { type: 'integer' },
								h3: { type: 'integer' },
								h4: { type: 'integer' },
								h5: { type: 'integer' },
								h6: { type: 'integer' },
							},
						},
						openGraph: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						twitterCard: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						structuredData: {
							type: 'object',
							properties: {
								jsonLd: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											types: { type: 'array', items: { type: 'string' } },
											valid: {
												type: 'boolean',
												nullable: true,
												description:
													'Whether the block is valid JSON; null when it was too large to read.',
											},
											data: {
												nullable: true,
												description:
													'The parsed block, or null when invalid or over 20,000 characters.',
											},
											truncated: { type: 'boolean' },
										},
									},
								},
								jsonLdCount: { type: 'integer' },
								microdataTypes: { type: 'array', items: { type: 'string' } },
								microdataCount: { type: 'integer' },
							},
						},
						links: {
							type: 'object',
							properties: {
								internalCount: { type: 'integer' },
								externalCount: { type: 'integer' },
								nofollowCount: { type: 'integer' },
								items: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											url: { type: 'string' },
											text: { type: 'string', nullable: true },
											internal: { type: 'boolean' },
											nofollow: { type: 'boolean' },
											rel: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
						images: {
							type: 'object',
							properties: {
								count: { type: 'integer' },
								missingAltCount: { type: 'integer' },
								emptyAltCount: { type: 'integer' },
								items: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											url: { type: 'string' },
											alt: { type: 'string', nullable: true },
											hasAlt: { type: 'boolean' },
										},
									},
								},
							},
						},
						wordCount: { type: 'integer' },
						scriptsCount: { type: 'integer' },
						stylesheetsCount: { type: 'integer' },
						iframesCount: { type: 'integer' },
						checks: {
							type: 'object',
							description:
								'Pass or fail checks. Each is true when the page has the property it names.',
							properties: {
								isHtml: { type: 'boolean' },
								isHttps: { type: 'boolean' },
								isRedirect: { type: 'boolean' },
								is4xx: { type: 'boolean' },
								is5xx: { type: 'boolean' },
								hasDoctype: { type: 'boolean' },
								hasTitle: { type: 'boolean' },
								titleTooShort: { type: 'boolean' },
								titleTooLong: { type: 'boolean' },
								multipleTitles: { type: 'boolean' },
								hasMetaDescription: { type: 'boolean' },
								metaDescriptionTooShort: { type: 'boolean' },
								metaDescriptionTooLong: { type: 'boolean' },
								multipleMetaDescriptions: { type: 'boolean' },
								hasH1: { type: 'boolean' },
								multipleH1: { type: 'boolean' },
								hasCanonical: { type: 'boolean' },
								canonicalIsSelf: { type: 'boolean' },
								multipleCanonicals: { type: 'boolean' },
								noindex: {
									type: 'boolean',
									description:
										'Whether the meta robots tag or `X-Robots-Tag` header says `noindex`.',
								},
								nofollow: {
									type: 'boolean',
									description:
										'Whether the meta robots tag or `X-Robots-Tag` header says `nofollow`.',
								},
								hasLang: { type: 'boolean' },
								hasViewport: { type: 'boolean' },
								hasCharset: { type: 'boolean' },
								hasMetaRefresh: { type: 'boolean' },
								hasStructuredData: { type: 'boolean' },
								hasOpenGraph: { type: 'boolean' },
								imagesMissingAlt: { type: 'boolean' },
								lowWordCount: { type: 'boolean' },
								urlHasUnderscores: { type: 'boolean' },
								urlTooLong: { type: 'boolean' },
								htmlTruncated: {
									type: 'boolean',
									description:
										'Whether the HTML was cut off (over 5 MB, or `maxCredits` ran out), so the audit covers only the first part.',
								},
							},
						},
					},
				},
			},
		},
	}),
	'web.captureNetwork': () => ({
		vendorId: 'web.network.capture',
		method: 'GET',
		path: '/v1/web/network',
		fields: [
			['url', 'query', 'url'],
			['match', 'query', 'match'],
			['waitMs', 'query', 'waitMs'],
			['proxy', 'query', 'proxy'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description: 'Web page URL to load.',
				},
				match: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Part of the request URL to keep, for example `/api/` or `/graphql`. Only fetch and XHR requests whose URL contains it are returned.',
				},
				waitMs: {
					type: 'integer',
					minimum: 0,
					maximum: 15000,
					description:
						'How long to keep listening after the page loads, in milliseconds (0–15000). Default 4000.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						"Most credits this call may cost (1–25). Default 1, which loads about 1.6 MB on the datacenter proxy or 190 KB on residential or mobile. Raise it for heavy pages; you're charged only for what the page uses.",
				},
			},
			required: ['match', 'url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted'],
					description:
						'Whether page content could be extracted. Restricted means bot protection or similar access controls blocked automated fetching.',
				},
				url: { type: 'string' },
				status: { type: 'integer', nullable: true },
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried when it was blocked.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more data than `maxCredits` allows. Loading stopped early, so `requests` may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried.',
				},
				requests: {
					type: 'array',
					description:
						'Matching fetch and XHR requests, in the order their responses arrived (at most 20). Empty when nothing matched or the page was restricted.',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							method: { type: 'string' },
							status: { type: 'integer' },
							contentType: { type: 'string', nullable: true },
							body: {
								nullable: true,
								description:
									'Response body: parsed JSON when the response is JSON, otherwise text. Null when the body is binary, exceeds the per-body or per-call capture limit, or its size or retrieval could not be verified.',
							},
							bodyBytes: {
								type: 'integer',
								description:
									'Decoded response body size in bytes when known from complete network byte events. Zero when no body bytes were observed.',
							},
							truncated: {
								type: 'boolean',
								description:
									'Whether `body` is incomplete or unavailable. Bodies over 512 KB, responses exceeding the 2 MB per-call capture limit, and bodies with uncertain size or retrieval are returned as null.',
							},
						},
					},
				},
			},
		},
	}),
	'web.crawl': () => ({
		vendorId: 'web.crawl.run',
		method: 'GET',
		path: '/v1/web/crawl',
		fields: [
			['url', 'query', 'url', 'repeat'],
			['scanFullPage', 'query', 'scanFullPage'],
			['waitFor', 'query', 'waitFor'],
			['proxy', 'query', 'proxy'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'array',
					minItems: 1,
					maxItems: 5,
					description:
						'URLs to crawl. Repeat the `url` query parameter for multiple pages (max 5).',
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 2083,
						description: 'Web page URL to fetch.',
					},
				},
				scanFullPage: {
					type: 'boolean',
					description:
						'When true, scroll the page to load dynamically appended content (infinite scroll). Default false.',
				},
				waitFor: {
					type: 'string',
					maxLength: 200,
					description:
						'Wait for a CSS selector before extraction. Must be prefixed with "css:" (e.g. css:main). JavaScript wait conditions are not supported.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						"Most credits each URL may cost (1–25). Default 1. The batch shares one budget of this times the number of URLs; you're charged for what the pages use, at least 1 credit per URL.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							status: { type: 'integer' },
							success: { type: 'boolean' },
							markdown: {
								type: 'object',
								properties: {
									raw: { type: 'string' },
									fit: { type: 'string' },
								},
							},
							html: { type: 'string' },
							metadata: { type: 'object', additionalProperties: true },
							errorMessage: { type: 'string' },
							links: { $ref: 'web.Link' },
							media: { $ref: 'web.Media' },
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requestedUrls: { type: 'integer' },
						succeeded: { type: 'integer' },
						failed: { type: 'integer' },
					},
				},
				proxy: {
					type: 'string',
					nullable: true,
					enum: ['datacenter', 'residential', 'mobile', null],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried. Null when not measured.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more than `maxCredits` allows. Loading stopped early, so content may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					nullable: true,
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried. Null when not measured.',
				},
			},
		},
	}),
	'web.extract': () => ({
		vendorId: 'web.extract.run',
		method: 'POST',
		path: '/v1/web/extract',
		fields: [
			['url', 'body', 'url'],
			['schema', 'body', 'schema'],
			['scanFullPage', 'body', 'scanFullPage'],
			['waitFor', 'body', 'waitFor'],
			['proxy', 'body', 'proxy'],
			['maxCredits', 'body', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description: 'Web page URL to fetch.',
				},
				schema: {
					type: 'object',
					required: ['name', 'baseSelector', 'fields'],
					description:
						'CSS selector-based JSON extraction schema: baseSelector plus fields.',
					properties: {
						name: { type: 'string', minLength: 1, maxLength: 200 },
						baseSelector: { type: 'string', minLength: 1, maxLength: 500 },
						fields: {
							type: 'array',
							minItems: 1,
							maxItems: 50,
							items: {
								type: 'object',
								required: ['name', 'selector'],
								description: 'One CSS extraction field.',
								properties: {
									name: { type: 'string', minLength: 1, maxLength: 100 },
									selector: { type: 'string', minLength: 1, maxLength: 500 },
									type: {
										type: 'string',
										enum: ['text', 'attribute', 'html', 'regex'],
										default: 'text',
									},
									attribute: { type: 'string', minLength: 1, maxLength: 100 },
								},
							},
						},
					},
				},
				scanFullPage: {
					type: 'boolean',
					description:
						'When true, scroll the page to load dynamically appended content.',
				},
				waitFor: {
					type: 'string',
					maxLength: 200,
					description:
						'Wait for a CSS selector before extraction. Must be prefixed with "css:" (e.g. css:main). JavaScript wait conditions are not supported.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 2,
					maximum: 25,
					description:
						"Most credits this call may cost (2–25). Default 2, which loads about 3.2 MB on the datacenter proxy or 380 KB on residential or mobile. Raise it for heavy pages; you're charged only for what the page uses.",
				},
			},
			required: ['schema', 'url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'budget_exceeded'],
					description:
						'Whether page content could be extracted. `restricted`: bot protection blocked the page on every proxy tier allowed. `budget_exceeded`: the page needed more than `maxCredits` allows before any content loaded.',
				},
				proxy: {
					type: 'string',
					nullable: true,
					enum: ['datacenter', 'residential', 'mobile', null],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried. Null when not measured.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more than `maxCredits` allows. Loading stopped early, so content may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					nullable: true,
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried. Null when not measured.',
				},
				url: { type: 'string' },
				status: {
					type: 'integer',
					nullable: true,
					description:
						'HTTP status code reported for the page fetch when available; null when restricted.',
				},
				extracted: {
					type: 'array',
					nullable: true,
					description:
						'Structured rows extracted via CSS schema when lookupStatus is found; null when restricted.',
					items: { type: 'object', additionalProperties: true },
				},
				metadata: { type: 'object', additionalProperties: true },
			},
		},
	}),
	'web.getHtml': () => ({
		vendorId: 'web.html.generate',
		method: 'GET',
		path: '/v1/web/html',
		fields: [
			['url', 'query', 'url'],
			['scanFullPage', 'query', 'scanFullPage'],
			['waitFor', 'query', 'waitFor'],
			['proxy', 'query', 'proxy'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description: 'Web page URL to fetch.',
				},
				scanFullPage: {
					type: 'boolean',
					description:
						'When true, scroll the page to load dynamically appended content (infinite scroll). Default false.',
				},
				waitFor: {
					type: 'string',
					maxLength: 200,
					description:
						'Wait for a CSS selector before extraction. Must be prefixed with "css:" (e.g. css:main). JavaScript wait conditions are not supported.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						"Most credits this call may cost (1–25). Default 1, which loads about 1.6 MB on the datacenter proxy or 190 KB on residential or mobile. Raise it for heavy pages; you're charged only for what the page uses.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'budget_exceeded'],
					description:
						'Whether page content could be extracted. `restricted`: bot protection blocked the page on every proxy tier allowed. `budget_exceeded`: the page needed more than `maxCredits` allows before any content loaded.',
				},
				proxy: {
					type: 'string',
					nullable: true,
					enum: ['datacenter', 'residential', 'mobile', null],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried. Null when not measured.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more than `maxCredits` allows. Loading stopped early, so content may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					nullable: true,
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried. Null when not measured.',
				},
				url: { type: 'string' },
				status: {
					type: 'integer',
					nullable: true,
					description:
						'HTTP status code reported for the page fetch when available; null when restricted.',
				},
				html: {
					type: 'string',
					nullable: true,
					description:
						'Cleaned or processed HTML when lookupStatus is found; null when restricted.',
				},
				metadata: { type: 'object', additionalProperties: true },
				links: { $ref: 'web.Link' },
				media: { $ref: 'web.Media' },
			},
		},
	}),
	'web.getMarkdown': () => ({
		vendorId: 'web.markdown.generate',
		method: 'GET',
		path: '/v1/web/markdown',
		fields: [
			['url', 'query', 'url'],
			['filter', 'query', 'filter'],
			['query', 'query', 'query'],
			['cacheMode', 'query', 'cacheMode'],
			['scanFullPage', 'query', 'scanFullPage'],
			['waitFor', 'query', 'waitFor'],
			['proxy', 'query', 'proxy'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description: 'Web page URL to fetch.',
				},
				filter: {
					type: 'string',
					enum: ['fit', 'raw', 'bm25'],
					default: 'fit',
					description:
						'Markdown extraction filter. `fit`: strip boilerplate and extract the main readable content. `raw`: full unfiltered page markdown, no content pruning. `bm25`: rank and return only the content most relevant to `query`, using the BM25 keyword-relevance algorithm — requires `query` to be set.',
				},
				query: {
					type: 'string',
					maxLength: 500,
					description:
						'Optional query string used by the bm25 filter to rank relevant content.',
				},
				cacheMode: {
					type: 'string',
					enum: ['enabled', 'bypass', 'write_only'],
					default: 'enabled',
					description:
						'Cache behavior. `enabled`: read from cache if present, else fetch and write to cache. `bypass`: always fetch fresh, ignoring and not updating the cache. `write_only`: always fetch fresh, but write the result to cache without reading from it first. Default: `enabled`.',
				},
				scanFullPage: {
					type: 'boolean',
					description:
						'When true, scroll the page to load dynamically appended content (infinite scroll). Default false.',
				},
				waitFor: {
					type: 'string',
					maxLength: 200,
					description:
						'Wait for a CSS selector before extraction. Must be prefixed with "css:" (e.g. css:main). JavaScript wait conditions are not supported.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						"Most credits this call may cost (1–25). Default 1, which loads about 1.6 MB on the datacenter proxy or 190 KB on residential or mobile. Raise it for heavy pages; you're charged only for what the page uses.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'budget_exceeded'],
					description:
						'Whether page content could be extracted. `restricted`: bot protection blocked the page on every proxy tier allowed. `budget_exceeded`: the page needed more than `maxCredits` allows before any content loaded.',
				},
				proxy: {
					type: 'string',
					nullable: true,
					enum: ['datacenter', 'residential', 'mobile', null],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried. Null when not measured.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more than `maxCredits` allows. Loading stopped early, so content may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					nullable: true,
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried. Null when not measured.',
				},
				url: { type: 'string' },
				status: {
					type: 'integer',
					nullable: true,
					description:
						'HTTP status code reported for the page fetch when available; null when restricted.',
				},
				markdown: {
					type: 'object',
					nullable: true,
					description:
						'Markdown content when lookupStatus is found; null when restricted.',
					properties: {
						raw: { type: 'string' },
						fit: { type: 'string' },
						withCitations: { type: 'string' },
						references: { type: 'string' },
					},
				},
				metadata: { type: 'object', additionalProperties: true },
				links: { $ref: 'web.Link' },
				media: { $ref: 'web.Media' },
			},
		},
	}),
	'web.getScreenshot': () => ({
		vendorId: 'web.screenshot.capture',
		method: 'GET',
		path: '/v1/web/screenshot',
		fields: [
			['url', 'query', 'url'],
			['fullPage', 'query', 'fullPage'],
			['viewportWidth', 'query', 'viewportWidth'],
			['viewportHeight', 'query', 'viewportHeight'],
			['deviceScaleFactor', 'query', 'deviceScaleFactor'],
			['selector', 'query', 'selector'],
			['format', 'query', 'format'],
			['quality', 'query', 'quality'],
			['delay', 'query', 'delay'],
			['waitFor', 'query', 'waitFor'],
			['waitUntil', 'query', 'waitUntil'],
			['blockCookieBanners', 'query', 'blockCookieBanners'],
			['blockAds', 'query', 'blockAds'],
			['darkMode', 'query', 'darkMode'],
			['region', 'query', 'region'],
			['cacheMode', 'query', 'cacheMode'],
			['cacheTtl', 'query', 'cacheTtl'],
			['response', 'query', 'response'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description: 'Web page URL to fetch.',
				},
				fullPage: {
					type: 'boolean',
					default: false,
					description:
						'When true, capture the full scrollable page. Default: false (viewport).',
				},
				viewportWidth: {
					type: 'integer',
					minimum: 320,
					maximum: 3840,
					default: 1280,
					description: 'Viewport width in CSS pixels. Default: 1280.',
				},
				viewportHeight: {
					type: 'integer',
					minimum: 320,
					maximum: 3840,
					default: 800,
					description: 'Viewport height in CSS pixels. Default: 800.',
				},
				deviceScaleFactor: {
					type: 'integer',
					minimum: 1,
					maximum: 3,
					default: 1,
					description: 'Device scale factor (1–3). Default: 1.',
				},
				selector: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						'CSS selector to clip the screenshot to a single element. Cannot be combined with fullPage.',
				},
				format: {
					type: 'string',
					enum: ['png', 'jpeg', 'webp'],
					default: 'png',
					description: 'Output image format. Default: png.',
				},
				quality: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'JPEG/WebP quality 1–100. Invalid when format is png.',
				},
				delay: {
					type: 'integer',
					minimum: 0,
					maximum: 10000,
					default: 0,
					description:
						'Extra settle delay in milliseconds after load (0–10000).',
				},
				waitFor: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: 'CSS selector to wait for before capturing.',
				},
				waitUntil: {
					type: 'string',
					enum: ['load', 'domcontentloaded', 'networkidle'],
					default: 'load',
					description:
						'Navigation wait condition. `networkidle` is bounded and resolves on idle or a short cap, whichever comes first. Default: load.',
				},
				blockCookieBanners: {
					type: 'boolean',
					default: true,
					description: 'Dismiss/block cookie consent banners. Default: true.',
				},
				blockAds: {
					type: 'boolean',
					default: true,
					description: 'Block ads and trackers during render. Default: true.',
				},
				darkMode: {
					type: 'boolean',
					default: false,
					description: 'Request prefers-color-scheme: dark. Default: false.',
				},
				region: {
					type: 'string',
					description:
						'Optional ISO 3166-1 alpha-2 country for geo-located rendering (+1 credit).',
				},
				cacheMode: {
					type: 'string',
					enum: ['enabled', 'bypass', 'write_only'],
					default: 'enabled',
					description:
						'Cache behavior. `enabled`: read from cache if present, else fetch and write to cache. `bypass`: always fetch fresh, ignoring and not updating the cache. `write_only`: always fetch fresh, but write the result to cache without reading from it first. Default: `enabled`.',
				},
				cacheTtl: {
					type: 'integer',
					minimum: 60,
					maximum: 604800,
					description:
						'Optional Redis artifact-cache TTL in seconds (60–604800). Must stay strictly below the 7-day object lifetime.',
				},
				response: {
					type: 'string',
					enum: ['url', 'base64'],
					default: 'url',
					description:
						'Delivery mode. `url` (default) returns a hosted CDN URL valid for 7 days. `base64` returns the image bytes inline when small enough.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted'],
					description:
						'Whether page content could be extracted. Restricted means bot protection or similar access controls blocked automated fetching.',
				},
				url: { type: 'string' },
				finalUrl: { type: 'string' },
				status: { type: 'integer', nullable: true },
				title: { type: 'string', nullable: true },
				artifact: {
					type: 'object',
					nullable: true,
					description:
						'Hosted screenshot of the page. Null when restricted: a bot challenge or block page is never returned as a screenshot.',
					properties: {
						url: {
							type: 'string',
							description:
								'Public HTTPS URL of the artifact on the media CDN. Valid until expiresAt.',
						},
						format: { type: 'string', enum: ['png', 'jpeg', 'webp'] },
						mime: { type: 'string' },
						bytes: { type: 'integer' },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						expiresAt: {
							type: 'string',
							description:
								'ISO 8601 timestamp when the hosted URL expires and the object is deleted.',
						},
					},
				},
				base64: {
					type: 'string',
					description:
						'Base64-encoded image bytes when response=base64 and the payload is within size limits.',
				},
			},
		},
	}),
	'web.map': () => ({
		vendorId: 'web.map.list',
		method: 'GET',
		path: '/v1/web/map',
		fields: [
			['url', 'query', 'url'],
			['limit', 'query', 'limit'],
			['query', 'query', 'query'],
			['sitemap', 'query', 'sitemap'],
			['includeSubdomains', 'query', 'includeSubdomains'],
			['ignoreQueryParameters', 'query', 'ignoreQueryParameters'],
			['proxy', 'query', 'proxy'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2083,
					description:
						'Site to map: its home page, any page on it, or a sitemap URL such as `https://www.socialfetch.dev/sitemap.xml`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 5000,
					description: 'Most URLs to return (1–5000). Default 1000.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Only return URLs containing this text (case-insensitive), for example `/blog/`.',
				},
				sitemap: {
					type: 'string',
					enum: ['include', 'only', 'skip'],
					description:
						"How to find URLs: `include` reads the sitemaps and falls back to the page's links when they list nothing, `only` reads the sitemaps alone, `skip` reads only the page's links. Default `include`.",
				},
				includeSubdomains: {
					type: 'boolean',
					description:
						'Whether to keep URLs on subdomains of the site, such as `docs.` or `blog.`. Default true.',
				},
				ignoreQueryParameters: {
					type: 'boolean',
					description:
						'Whether URLs that differ only by their query string count as one URL. Default true.',
				},
				proxy: {
					type: 'string',
					enum: ['datacenter', 'residential', 'mobile'],
					description:
						'Most expensive proxy tier to use. The page is tried on `datacenter` first and moves up only if it is blocked, stopping at this tier. Default: every tier (`mobile`).',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						"Most credits this call may cost (1–25). Default 1, which loads about 1.6 MB on the datacenter proxy or 190 KB on residential or mobile. Raise it for heavy pages; you're charged only for what the page uses.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'budget_exceeded'],
					description:
						'Whether page content could be extracted. `restricted`: bot protection blocked the page on every proxy tier allowed. `budget_exceeded`: the page needed more than `maxCredits` allows before any content loaded.',
				},
				proxy: {
					type: 'string',
					nullable: true,
					enum: ['datacenter', 'residential', 'mobile', null],
					description:
						'Proxy tier the page was loaded on: the tier that served it, or the last one tried. Null when not measured.',
				},
				budgetExceeded: {
					type: 'boolean',
					description:
						'Whether the page needed more than `maxCredits` allows. Loading stopped early, so content may be incomplete.',
				},
				bytesTransferred: {
					type: 'integer',
					nullable: true,
					description:
						'Data the page loaded through the proxy, in bytes, across every tier tried. Null when not measured.',
				},
				url: { type: 'string' },
				source: {
					type: 'string',
					enum: ['sitemap', 'links', 'none'],
					description:
						"Where the URLs came from: the site's sitemaps, the page's own links, or nowhere (no URLs found).",
				},
				urls: {
					type: 'array',
					description:
						"The site's URLs, in the order found, without duplicates, at most `limit`.",
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							lastmod: {
								type: 'string',
								nullable: true,
								description:
									'Last modified date the sitemap gives, as written there (usually ISO 8601); null when absent.',
							},
							changefreq: {
								type: 'string',
								nullable: true,
								description:
									'Change frequency the sitemap gives, for example `weekly`; null when absent.',
							},
							priority: { type: 'number', nullable: true },
							sitemap: {
								type: 'string',
								nullable: true,
								description:
									"Sitemap that listed the URL; null when it came from the page's links.",
							},
						},
					},
				},
				truncated: {
					type: 'boolean',
					description:
						'Whether more URLs were left unread: `limit` was reached, the sitemap or `maxCredits` caps stopped reading, or time ran out (`timedOut`).',
				},
				sitemaps: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							status: { type: 'integer', nullable: true },
							kind: {
								type: 'string',
								nullable: true,
								enum: ['urlset', 'index', null],
								description:
									'`urlset` lists pages, `index` lists more sitemaps; null when unreadable.',
							},
							urlCount: {
								type: 'integer',
								description:
									'Entries it lists: pages for a urlset, sitemaps for an index (counted up to where reading stopped).',
							},
							error: {
								type: 'string',
								nullable: true,
								description:
									"Why it couldn't be read, for example `not_found`, `blocked`, `not_xml`, `index_too_deep`, `blocked_destination` (it points at a non-public address, so it was skipped) or `unsupported_encoding`; null when read.",
							},
							truncated: {
								type: 'boolean',
								description:
									'Whether reading stopped early (size cap, `maxCredits` or `limit`).',
							},
						},
					},
				},
				robotsTxt: {
					type: 'object',
					nullable: true,
					description:
						"The site's robots.txt, when it was read (not for a sitemap URL or `sitemap=skip`).",
					properties: {
						url: { type: 'string' },
						status: { type: 'integer', nullable: true },
						sitemaps: { type: 'array', items: { type: 'string' } },
					},
				},
				timedOut: {
					type: 'boolean',
					description:
						"Whether reading stopped at the service's time limit; `urls` holds what was found by then, and `truncated` is true.",
				},
				warnings: {
					type: 'array',
					description:
						'Things skipped along the way, for example a sitemap that points at a non-public address; empty when nothing was.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'web.search': () => ({
		vendorId: 'web.search.run',
		method: 'GET',
		path: '/v1/web/search',
		fields: [
			['query', 'query', 'query'],
			['q', 'query', 'q'],
			['region', 'query', 'region'],
			['datePosted', 'query', 'datePosted'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: 'Search query text to run against the public web.',
				},
				q: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: 'Silent alias for query when query is omitted.',
				},
				region: {
					type: 'string',
					description:
						'ISO 3166-1 country code for localized results (e.g. US, GB, CA).',
				},
				datePosted: {
					type: 'string',
					enum: [
						'last-hour',
						'last-day',
						'last-week',
						'last-month',
						'last-year',
					],
					description: 'Optional filter by when results were posted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description:
						'Page number (1-based), from 1 to 11. Default: 1. A page past 11 answers a free `400`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							url: { type: 'string' },
							content: { type: 'string' },
						},
					},
				},
				page: {
					type: 'object',
					description:
						'Best-effort pagination state. Results include no result total and no explicit end-of-results signal, so `hasMore` is true when this page came back full, before results are filtered.',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: {
							type: 'integer',
							nullable: true,
							description:
								'Next page number when more pages exist; null on the last page.',
						},
					},
				},
			},
		},
	}),
};
export const webDefinitions: Record<string, () => unknown> = {
	'web.Link': () => ({
		type: 'object',
		properties: {
			internal: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						href: { type: 'string' },
						text: { type: 'string' },
						title: { type: 'string' },
					},
				},
			},
			external: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						href: { type: 'string' },
						text: { type: 'string' },
						title: { type: 'string' },
					},
				},
			},
		},
	}),
	'web.Media': () => ({
		type: 'object',
		properties: {
			images: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						src: { type: 'string' },
						alt: { type: 'string' },
						score: { type: 'number' },
					},
				},
			},
			videos: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						src: { type: 'string' },
						alt: { type: 'string' },
						score: { type: 'number' },
					},
				},
			},
			audios: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						src: { type: 'string' },
						alt: { type: 'string' },
						score: { type: 'number' },
					},
				},
			},
		},
	}),
};
