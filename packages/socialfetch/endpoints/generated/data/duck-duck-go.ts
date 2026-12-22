// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const duckDuckGoOperations: Record<string, () => unknown> = {
	'duckDuckGo.checkRank': () => ({
		vendorId: 'duckduckgo.rank.get',
		method: 'GET',
		path: '/v1/duckduckgo/rank',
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
					maximum: 200,
					description: 'How many results to check, 10 to 200. Default: 100.',
				},
				time: {
					type: 'string',
					enum: ['day', 'week', 'month', 'year'],
					description:
						'Only results from the past `day`, `week`, `month` or `year`. Default: any time.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						"Two-letter country code of the results' region, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the region's first language.",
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
				region: { type: 'string' },
				position: {
					type: 'integer',
					nullable: true,
					description:
						"The site's best position, from 1; null when it was not found.",
				},
				result: { $ref: 'duckDuckGo.Result', nullable: true },
				positions: { type: 'array', items: { type: 'integer' } },
				checkedResults: { type: 'integer' },
				pagesChecked: { type: 'integer' },
				exhausted: { type: 'boolean' },
				partial: {
					type: 'boolean',
					description:
						'True when a results page could not be read in time, so fewer results than the depth were checked; `checkedResults` says how many were.',
				},
			},
		},
	}),
	'duckDuckGo.getInstantAnswer': () => ({
		vendorId: 'duckduckgo.instant_answer.get',
		method: 'GET',
		path: '/v1/duckduckgo/instant-answer',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: 'A topic, name or question, e.g. `Albert Einstein`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when DuckDuckGo has an answer for the topic; `not_found` when it has none.',
				},
				query: { type: 'string' },
				heading: { type: 'string', nullable: true },
				type: {
					type: 'string',
					nullable: true,
					description:
						'`article`, `disambiguation`, `category`, `name`, `exclusive` or null.',
				},
				entity: { type: 'string', nullable: true },
				abstract: {
					type: 'object',
					properties: {
						text: { type: 'string', nullable: true },
						source: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
				answer: {
					type: 'object',
					properties: {
						text: { type: 'string', nullable: true },
						type: { type: 'string', nullable: true },
					},
				},
				definition: {
					type: 'object',
					properties: {
						text: { type: 'string', nullable: true },
						source: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
				image: { type: 'string', nullable: true },
				officialWebsite: { type: 'string', nullable: true },
				infobox: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							label: { type: 'string' },
							value: { type: 'string' },
						},
					},
				},
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							url: { type: 'string', nullable: true },
						},
					},
				},
				relatedTopics: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							url: { type: 'string', nullable: true },
						},
					},
				},
				redirect: { type: 'string', nullable: true },
			},
		},
	}),
	'duckDuckGo.searchImages': () => ({
		vendorId: 'duckduckgo.images.list',
		method: 'GET',
		path: '/v1/duckduckgo/images',
		fields: [
			['query', 'query', 'query'],
			['time', 'query', 'time'],
			['size', 'query', 'size'],
			['color', 'query', 'color'],
			['type', 'query', 'type'],
			['layout', 'query', 'layout'],
			['license', 'query', 'license'],
			['safeSearch', 'query', 'safeSearch'],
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
					description: 'What to search images for, e.g. `red panda`.',
				},
				time: {
					type: 'string',
					enum: ['day', 'week', 'month', 'year'],
					description:
						'Only images first seen in the past `day`, `week`, `month` or `year`. Default: any time.',
				},
				size: {
					type: 'string',
					enum: ['small', 'medium', 'large', 'wallpaper'],
					description:
						'`small`, `medium`, `large` or `wallpaper`. Default: any size.',
				},
				color: {
					type: 'string',
					enum: [
						'color',
						'monochrome',
						'red',
						'orange',
						'yellow',
						'green',
						'blue',
						'purple',
						'pink',
						'brown',
						'black',
						'gray',
						'teal',
						'white',
					],
					description:
						'`color` (colour images only), `monochrome`, or a main colour such as `red` or `teal`. Default: any.',
				},
				type: {
					type: 'string',
					enum: ['photo', 'clipart', 'gif', 'transparent', 'line'],
					description:
						'`photo`, `clipart`, `gif` (animated), `transparent` or `line` (line drawings). Default: any type.',
				},
				layout: {
					type: 'string',
					enum: ['square', 'tall', 'wide'],
					description: '`square`, `tall` or `wide`. Default: any layout.',
				},
				license: {
					type: 'string',
					enum: [
						'any',
						'public',
						'share',
						'share_commercially',
						'modify',
						'modify_commercially',
					],
					description:
						'Usage rights: `any` (any Creative Commons licence), `public` (public domain), `share`, `share_commercially`, `modify` or `modify_commercially`. Default: any licence, including none.',
				},
				safeSearch: {
					type: 'string',
					enum: ['strict', 'moderate', 'off'],
					description: '`strict`, `moderate` or `off`. Default: `moderate`.',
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
						"Two-letter country code of the results' region, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the region's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				region: { type: 'string' },
				images: {
					type: 'array',
					description:
						'Images, most relevant first; about 100 a page. An image already returned on an earlier page is left out.',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							imageUrl: { type: 'string' },
							thumbnail: { type: 'string', nullable: true },
							pageUrl: { type: 'string', nullable: true },
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
							format: { type: 'string', nullable: true },
							firstSeenAt: { type: 'string', nullable: true },
						},
					},
				},
				relatedSearches: {
					type: 'array',
					description:
						'Related searches DuckDuckGo suggests, e.g. `Eiffel Tower Front View`; first page only.',
					items: { type: 'string' },
				},
				page: { $ref: 'duckDuckGo.Page' },
			},
		},
	}),
	'duckDuckGo.searchNews': () => ({
		vendorId: 'duckduckgo.news.list',
		method: 'GET',
		path: '/v1/duckduckgo/news',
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
					description: 'What to search the news for, e.g. `electric cars`.',
				},
				time: {
					type: 'string',
					enum: ['day', 'week', 'month', 'year'],
					description:
						'Only results from the past `day`, `week`, `month` or `year`. Default: any time.',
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
						"Two-letter country code of the results' region, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the region's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				region: { type: 'string' },
				articles: {
					type: 'array',
					description:
						'Articles, newest and most relevant first; about 30 a page. An article already returned on an earlier page is left out.',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							url: { type: 'string' },
							excerpt: { type: 'string', nullable: true },
							source: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							relativeTime: { type: 'string', nullable: true },
							image: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'duckDuckGo.Page' },
			},
		},
	}),
	'duckDuckGo.searchVideos': () => ({
		vendorId: 'duckduckgo.videos.list',
		method: 'GET',
		path: '/v1/duckduckgo/videos',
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
						"Two-letter country code of the results' region, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the region's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				region: { type: 'string' },
				videos: {
					type: 'array',
					description:
						'Videos; about 60 a page. A video already returned on an earlier page is left out.',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							url: { type: 'string' },
							description: { type: 'string', nullable: true },
							duration: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							publisher: { type: 'string', nullable: true },
							uploader: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							thumbnail: { type: 'string', nullable: true },
							embedUrl: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'duckDuckGo.Page' },
			},
		},
	}),
	'duckDuckGo.searchWeb': () => ({
		vendorId: 'duckduckgo.search.list',
		method: 'GET',
		path: '/v1/duckduckgo/search',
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
						'What to search for, e.g. `marathon training plan`. Search operators such as `site:` work.',
				},
				time: {
					type: 'string',
					enum: ['day', 'week', 'month', 'year'],
					description:
						'Only results from the past `day`, `week`, `month` or `year`. Default: any time.',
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
						"Two-letter country code of the results' region, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the region's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				region: { type: 'string' },
				pageNumber: { type: 'integer' },
				results: { type: 'array', items: { $ref: 'duckDuckGo.Result' } },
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
				page: { $ref: 'duckDuckGo.Page' },
			},
		},
	}),
	'duckDuckGo.suggestSearches': () => ({
		vendorId: 'duckduckgo.search.suggest.list',
		method: 'GET',
		path: '/v1/duckduckgo/search/suggest',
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
						"Two-letter country code of the results' region, e.g. `GB` or `DE`. Default: `US`.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for a country with several, e.g. `fr` with `CH`. Default: the region's first language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				region: { type: 'string' },
				queries: {
					type: 'array',
					items: { type: 'object', properties: { text: { type: 'string' } } },
				},
			},
		},
	}),
};
export const duckDuckGoDefinitions: Record<string, () => unknown> = {
	'duckDuckGo.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more pages exist; null on the last page.',
			},
		},
	}),
	'duckDuckGo.Result': () => ({
		type: 'object',
		properties: {
			position: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string' },
			displayUrl: { type: 'string', nullable: true },
			snippet: { type: 'string', nullable: true },
		},
	}),
};
