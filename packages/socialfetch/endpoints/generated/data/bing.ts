// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const bingOperations: Record<string, () => unknown> = {
	'bing.checkRank': () => ({
		vendorId: 'bing.rank.get',
		method: 'GET',
		path: '/v1/bing/rank',
		fields: [
			['query', 'query', 'query'],
			['domain', 'query', 'domain'],
			['depth', 'query', 'depth'],
			['time', 'query', 'time'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: 'The search to rank in, e.g. `marathon training plan`.',
				},
				domain: {
					type: 'string',
					maxLength: 253,
					pattern: '^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z]{2,63}$',
					description:
						'The site to find, e.g. `halhigdon.com`. A URL is accepted and reduced to its host; `www.` and subdomains match too.',
				},
				depth: {
					type: 'integer',
					minimum: 10,
					maximum: 100,
					description: 'How many results to check, 10 to 100. Default: 50.',
				},
				time: {
					type: 'string',
					enum: ['day', 'week', 'month'],
					description:
						'Only results from the past `day`, `week` or `month`. Default: any time.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						"Two-letter country code of the results' market, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the market's first language.",
				},
			},
			required: ['domain', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when the site ranks within the depth checked; `not_found` when it does not.',
				},
				query: { type: 'string' },
				domain: { type: 'string' },
				market: { type: 'string' },
				position: {
					type: 'integer',
					nullable: true,
					description:
						"The site's best position, from 1; null when it was not found.",
				},
				result: { $ref: 'bing.Result', nullable: true },
				positions: { type: 'array', items: { type: 'integer' } },
				checkedResults: { type: 'integer' },
				pagesChecked: { type: 'integer' },
				exhausted: { type: 'boolean' },
				featured: {
					type: 'boolean',
					description:
						"Whether the site is linked from Bing's other blocks on the pages checked (an entity card, an answer, the summary's sources, the side panel). Those links are not ranked results, so they never set `position`.",
				},
				partial: {
					type: 'boolean',
					description:
						'True when a results page could not be read in time, so fewer results than the depth were checked; `checkedResults` says how many were.',
				},
			},
		},
	}),
	'bing.searchVideos': () => ({
		vendorId: 'bing.videos.list',
		method: 'GET',
		path: '/v1/bing/videos',
		fields: [
			['query', 'query', 'query'],
			['time', 'query', 'time'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						'What to search videos for, e.g. `marathon training plan`.',
				},
				time: {
					type: 'string',
					enum: ['day', 'week', 'month'],
					description:
						'Only videos published in the past `day`, `week` or `month`. Default: any time.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						"Two-letter country code of the results' market, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the market's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				market: { type: 'string' },
				videos: {
					type: 'array',
					description:
						'Videos; about 90 a page, a few more on the first. A video already returned on an earlier page is left out.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string' },
							duration: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									"Published, ISO 8601 UTC. Bing mostly shows an age (`2 weeks ago`), so this is the lookup's time less that age, as precise as the unit shown; null when Bing shows neither an age nor a date we can read.",
							},
							publishedText: {
								type: 'string',
								nullable: true,
								description:
									'When it was published, as Bing shows it: `2 weeks ago` or `May 25, 2024`.',
							},
							publisher: { type: 'string', nullable: true },
							uploader: { type: 'string', nullable: true },
							uploaderUrl: { type: 'string', nullable: true },
							thumbnail: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'bing.Page' },
			},
		},
	}),
	'bing.searchWeb': () => ({
		vendorId: 'bing.search.list',
		method: 'GET',
		path: '/v1/bing/search',
		fields: [
			['query', 'query', 'query'],
			['time', 'query', 'time'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"What to search for, e.g. `marathon training plan`. Operators such as `site:` aren't reliably supported on Bing (an unbilled 503); use `/v1/web/search` for them.",
				},
				time: {
					type: 'string',
					enum: ['day', 'week', 'month'],
					description:
						'Only results from the past `day`, `week` or `month`. Default: any time.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						"Two-letter country code of the results' market, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the market's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				market: { type: 'string' },
				pageNumber: { type: 'integer' },
				totalResults: { type: 'integer', nullable: true },
				results: {
					type: 'array',
					description:
						'Web results. Bing gives part of its first page to answers, news and videos, so page 1 often has fewer than 10. A result already returned on an earlier page is left out.',
					items: { $ref: 'bing.Result' },
				},
				ads: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							domain: { type: 'string', nullable: true },
							displayUrl: { type: 'string', nullable: true },
							snippet: { type: 'string', nullable: true },
						},
					},
				},
				summary: {
					type: 'object',
					nullable: true,
					description:
						'The generated summary above the results, when Bing shows one.',
					properties: {
						text: { type: 'string' },
						sources: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				relatedSearches: {
					type: 'array',
					items: { type: 'object', properties: { text: { type: 'string' } } },
				},
				page: { $ref: 'bing.Page' },
			},
		},
	}),
	'bing.suggestSearches': () => ({
		vendorId: 'bing.search.suggest.list',
		method: 'GET',
		path: '/v1/bing/search/suggest',
		fields: [
			['query', 'query', 'query'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'The start of a search to complete, e.g. `marat`.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						"Two-letter country code of the results' market, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the market's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				market: { type: 'string' },
				queries: {
					type: 'array',
					items: { type: 'object', properties: { text: { type: 'string' } } },
				},
			},
		},
	}),
};
export const bingDefinitions: Record<string, () => unknown> = {
	'bing.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more pages exist; null on the last page.',
			},
			truncated: {
				type: 'boolean',
				description:
					"True when the list stops here before Bing's own end: the deepest page we read, or a later page Bing kept answering empty.",
			},
		},
	}),
	'bing.Result': () => ({
		type: 'object',
		properties: {
			position: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string' },
			displayUrl: {
				type: 'string',
				nullable: true,
				description:
					'The address as Bing shows it, e.g. `https://www.rei.com › learn`.',
			},
			snippet: { type: 'string', nullable: true },
			date: {
				type: 'string',
				nullable: true,
				description:
					'The date Bing shows before the snippet, e.g. `Oct 31, 2026`.',
			},
		},
	}),
};
