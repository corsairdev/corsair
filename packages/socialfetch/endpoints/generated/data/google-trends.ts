// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const googleTrendsOperations: Record<string, () => unknown> = {
	'googleTrends.getInterestByRegion': () => ({
		vendorId: 'google_trends.interest.by_region.get',
		method: 'GET',
		path: '/v1/google-trends/interest-by-region',
		fields: [
			['query', 'query', 'query', 'repeat'],
			['geo', 'query', 'geo'],
			['category', 'query', 'category'],
			['source', 'query', 'source'],
			['language', 'query', 'language'],
			['time', 'query', 'time'],
			['resolution', 'query', 'resolution'],
			['includeLowVolume', 'query', 'includeLowVolume'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'array',
					minItems: 1,
					maxItems: 5,
					description:
						'One to five search terms, comma-separated or repeated when a term contains a comma. A topic is `id:` plus a Knowledge Graph id (`id:/m/02vqfm`), as the suggestions endpoint returns it.',
					items: { type: 'string', minLength: 1, maxLength: 100 },
				},
				geo: {
					default: 'US',
					description:
						'Place: a country code (`US`, `DE`), a subdivision (`US-CA`, `DE-BY`) or an empty string for worldwide. Lowercase input is accepted and normalised to uppercase. Default: `US`.',
					anyOf: [
						{ type: 'string', enum: [''] },
						{ type: 'string', pattern: '^[A-Z]{2}(?:-[A-Z0-9]{1,3}){0,2}$' },
					],
				},
				category: {
					type: 'integer',
					minimum: 0,
					maximum: 9999999,
					default: 0,
					description:
						'Category id from the categories endpoint. `0` (the default) means all categories.',
				},
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
					default: 'web',
					description:
						'Property to search: `web` (default), `images`, `news`, `youtube` or `shopping`.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$',
					default: 'en-US',
					description:
						'Interface language, as Google calls `hl` (`en-US`, `de`, `ja`, `ar`). It localises names, dates and type text; it does not translate the queries.',
				},
				time: {
					type: 'string',
					maxLength: 64,
					default: 'today 12-m',
					description:
						'Time range: `now 1-H`, `now 4-H`, `now 1-d`, `now 7-d`, `today 1-m`, `today 3-m`, `today 12-m`, `today 5-y`, `all`, or a custom `YYYY-MM-DD YYYY-MM-DD` range (hourly `YYYY-MM-DDTHH` is accepted).',
				},
				resolution: {
					type: 'string',
					enum: ['region', 'dma', 'city'],
					description:
						'Region resolution: `region` for subdivisions, `dma` for US metro areas, or `city`. The default is the one Google Trends picks for the geo. A place without a city-level breakdown is refused as input.',
				},
				includeLowVolume: {
					type: 'boolean',
					description:
						'Include places with too little search volume to appear by default.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'no_data'],
					description:
						'`found` when the answer has data; `no_data` when it has none.',
				},
				geo: { type: 'string' },
				category: { type: 'integer' },
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
				},
				language: { type: 'string' },
				queries: {
					type: 'array',
					description:
						'The terms of this result, as given in the request (including an `id:` marker for a topic).',
					items: { type: 'string' },
				},
				time: { type: 'string' },
				includeLowVolume: { type: 'boolean' },
				resolution: {
					type: 'string',
					nullable: true,
					description:
						'The resolution Google Trends used, e.g. `COUNTRY`, `REGION`, `DMA` or `CITY`.',
				},
				regions: {
					type: 'array',
					description:
						'Places, as Google Trends lists them. Rows with no data are kept when the term has data; a term with no data returns an empty list. City results carry at most 200 rows;',
					items: { $ref: 'googleTrends.Region' },
				},
			},
		},
	}),
	'googleTrends.getInterestOverTime': () => ({
		vendorId: 'google_trends.interest.over_time.get',
		method: 'GET',
		path: '/v1/google-trends/interest-over-time',
		fields: [
			['query', 'query', 'query', 'repeat'],
			['geo', 'query', 'geo'],
			['category', 'query', 'category'],
			['source', 'query', 'source'],
			['language', 'query', 'language'],
			['time', 'query', 'time', 'repeat'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'array',
					minItems: 1,
					maxItems: 5,
					description:
						'One to five search terms, comma-separated or repeated when a term contains a comma. A topic is `id:` plus a Knowledge Graph id (`id:/m/02vqfm`), as the suggestions endpoint returns it.',
					items: { type: 'string', minLength: 1, maxLength: 100 },
				},
				geo: {
					default: 'US',
					description:
						'Place: a country code (`US`, `DE`), a subdivision (`US-CA`, `DE-BY`) or an empty string for worldwide. Lowercase input is accepted and normalised to uppercase. Default: `US`.',
					anyOf: [
						{ type: 'string', enum: [''] },
						{ type: 'string', pattern: '^[A-Z]{2}(?:-[A-Z0-9]{1,3}){0,2}$' },
					],
				},
				category: {
					type: 'integer',
					minimum: 0,
					maximum: 9999999,
					default: 0,
					description:
						'Category id from the categories endpoint. `0` (the default) means all categories.',
				},
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
					default: 'web',
					description:
						'Property to search: `web` (default), `images`, `news`, `youtube` or `shopping`.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$',
					default: 'en-US',
					description:
						'Interface language, as Google calls `hl` (`en-US`, `de`, `ja`, `ar`). It localises names, dates and type text; it does not translate the queries.',
				},
				time: {
					type: 'array',
					minItems: 1,
					maxItems: 2,
					default: ['today 12-m'],
					description:
						'One or two ranges for one term; two must differ. Named `now 1-H`/`4-H`/`1-d`/`7-d`, `today 1-m`/`3-m`/`12-m`/`5-y`, `all`; custom `YYYY-MM-DD YYYY-MM-DD`; named pairs must match in length. Default: `today 12-m`.',
					items: {
						type: 'string',
						maxLength: 64,
						description:
							'Time range: `now 1-H`, `now 4-H`, `now 1-d`, `now 7-d`, `today 1-m`, `today 3-m`, `today 12-m`, `today 5-y`, `all`, or a custom `YYYY-MM-DD YYYY-MM-DD` range (hourly `YYYY-MM-DDTHH` is accepted).',
					},
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'no_data'],
					description:
						'`found` when the answer has data; `no_data` when it has none.',
				},
				geo: { type: 'string' },
				category: { type: 'integer' },
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
				},
				language: { type: 'string' },
				queries: {
					type: 'array',
					description:
						'The terms of this result, as given in the request (including an `id:` marker for a topic).',
					items: { type: 'string' },
				},
				times: { type: 'array', items: { type: 'string' } },
				resolution: {
					type: 'string',
					nullable: true,
					description:
						'The granularity Google Trends chose, e.g. `MINUTE`, `HOUR`, `DAY`, `WEEK`, `MONTH`.',
				},
				points: { type: 'array', items: { $ref: 'googleTrends.Point' } },
				averages: {
					type: 'array',
					description:
						'One average per term, or one per period in a two-period comparison; empty when Google Trends has none.',
					items: { type: 'number' },
				},
				notes: {
					type: 'array',
					description:
						"Google Trends' own data-change notes for the series; empty when it sent none.",
					items: { type: 'string' },
				},
			},
		},
	}),
	'googleTrends.getRelatedQueries': () => ({
		vendorId: 'google_trends.related_queries.get',
		method: 'GET',
		path: '/v1/google-trends/related-queries',
		fields: [
			['query', 'query', 'query'],
			['geo', 'query', 'geo'],
			['category', 'query', 'category'],
			['source', 'query', 'source'],
			['language', 'query', 'language'],
			['time', 'query', 'time'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'One search term, or a topic as `id:` followed by a Knowledge Graph id (`id:/m/02vqfm`). A single term may contain a comma; send it as one parameter value.',
				},
				geo: {
					default: 'US',
					description:
						'Place: a country code (`US`, `DE`), a subdivision (`US-CA`, `DE-BY`) or an empty string for worldwide. Lowercase input is accepted and normalised to uppercase. Default: `US`.',
					anyOf: [
						{ type: 'string', enum: [''] },
						{ type: 'string', pattern: '^[A-Z]{2}(?:-[A-Z0-9]{1,3}){0,2}$' },
					],
				},
				category: {
					type: 'integer',
					minimum: 0,
					maximum: 9999999,
					default: 0,
					description:
						'Category id from the categories endpoint. `0` (the default) means all categories.',
				},
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
					default: 'web',
					description:
						'Property to search: `web` (default), `images`, `news`, `youtube` or `shopping`.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$',
					default: 'en-US',
					description:
						'Interface language, as Google calls `hl` (`en-US`, `de`, `ja`, `ar`). It localises names, dates and type text; it does not translate the queries.',
				},
				time: {
					type: 'string',
					maxLength: 64,
					default: 'today 12-m',
					description:
						'Time range: `now 1-H`, `now 4-H`, `now 1-d`, `now 7-d`, `today 1-m`, `today 3-m`, `today 12-m`, `today 5-y`, `all`, or a custom `YYYY-MM-DD YYYY-MM-DD` range (hourly `YYYY-MM-DDTHH` is accepted).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'no_data'],
					description:
						'`found` when the answer has data; `no_data` when it has none.',
				},
				geo: { type: 'string' },
				category: { type: 'integer' },
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
				},
				language: { type: 'string' },
				query: { type: 'string' },
				time: { type: 'string' },
				top: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							query: { type: 'string' },
							value: { type: 'integer', nullable: true },
						},
					},
				},
				rising: { type: 'array', items: { $ref: 'googleTrends.Rising' } },
			},
		},
	}),
	'googleTrends.getReport': () => ({
		vendorId: 'google_trends.report.get',
		method: 'GET',
		path: '/v1/google-trends/report',
		fields: [
			['query', 'query', 'query'],
			['geo', 'query', 'geo'],
			['category', 'query', 'category'],
			['source', 'query', 'source'],
			['language', 'query', 'language'],
			['time', 'query', 'time'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'One search term, or a topic as `id:` followed by a Knowledge Graph id (`id:/m/02vqfm`). A single term may contain a comma; send it as one parameter value.',
				},
				geo: {
					default: 'US',
					description:
						'Place: a country code (`US`, `DE`), a subdivision (`US-CA`, `DE-BY`) or an empty string for worldwide. Lowercase input is accepted and normalised to uppercase. Default: `US`.',
					anyOf: [
						{ type: 'string', enum: [''] },
						{ type: 'string', pattern: '^[A-Z]{2}(?:-[A-Z0-9]{1,3}){0,2}$' },
					],
				},
				category: {
					type: 'integer',
					minimum: 0,
					maximum: 9999999,
					default: 0,
					description:
						'Category id from the categories endpoint. `0` (the default) means all categories.',
				},
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
					default: 'web',
					description:
						'Property to search: `web` (default), `images`, `news`, `youtube` or `shopping`.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$',
					default: 'en-US',
					description:
						'Interface language, as Google calls `hl` (`en-US`, `de`, `ja`, `ar`). It localises names, dates and type text; it does not translate the queries.',
				},
				time: {
					type: 'string',
					maxLength: 64,
					default: 'today 12-m',
					description:
						'Time range: `now 1-H`, `now 4-H`, `now 1-d`, `now 7-d`, `today 1-m`, `today 3-m`, `today 12-m`, `today 5-y`, `all`, or a custom `YYYY-MM-DD YYYY-MM-DD` range (hourly `YYYY-MM-DDTHH` is accepted).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'no_data'],
					description:
						'`found` when the answer has data; `no_data` when it has none.',
				},
				geo: { type: 'string' },
				category: { type: 'integer' },
				source: {
					type: 'string',
					enum: ['web', 'images', 'news', 'youtube', 'shopping'],
				},
				language: { type: 'string' },
				query: { type: 'string' },
				time: { type: 'string' },
				timeSeries: {
					type: 'object',
					properties: {
						resolution: {
							type: 'string',
							nullable: true,
							description:
								'The granularity Google Trends chose, e.g. `MINUTE`, `HOUR`, `DAY`, `WEEK`, `MONTH`.',
						},
						points: { type: 'array', items: { $ref: 'googleTrends.Point' } },
						averages: {
							type: 'array',
							description:
								'One average per term, or one per period in a two-period comparison; empty when Google Trends has none.',
							items: { type: 'number' },
						},
						notes: {
							type: 'array',
							description:
								"Google Trends' own data-change notes for the series; empty when it sent none.",
							items: { type: 'string' },
						},
					},
				},
				regions: {
					type: 'object',
					properties: {
						resolution: {
							type: 'string',
							nullable: true,
							description:
								'The resolution Google Trends used, e.g. `COUNTRY`, `REGION`, `DMA` or `CITY`.',
						},
						regions: {
							type: 'array',
							description:
								'Places, as Google Trends lists them. Rows with no data are kept when the term has data; a term with no data returns an empty list. City results carry at most 200 rows;',
							items: { $ref: 'googleTrends.Region' },
						},
					},
				},
				relatedQueries: {
					type: 'object',
					properties: {
						top: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									query: { type: 'string' },
									value: { type: 'integer', nullable: true },
								},
							},
						},
						rising: { type: 'array', items: { $ref: 'googleTrends.Rising' } },
					},
				},
			},
		},
	}),
	'googleTrends.listCategories': () => ({
		vendorId: 'google_trends.categories.list',
		method: 'GET',
		path: '/v1/google-trends/categories',
		fields: [['language', 'query', 'language']],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$',
					default: 'en-US',
					description:
						'Interface language, as Google calls `hl` (`en-US`, `de`, `ja`, `ar`). It localises names, dates and type text; it does not translate the queries.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				language: { type: 'string' },
				total: { type: 'integer' },
				categories: {
					type: 'array',
					description:
						"Flattened categories, parents before children. Each row's `path`, from the root through the row, is unique; `id` and `parentId` are not.",
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'integer',
								description:
									'Category id, e.g. 71 for Food & Drink. A category can appear under more than one parent; `path` is unique.',
							},
							name: { type: 'string' },
							level: { type: 'integer' },
							parentId: { type: 'integer', nullable: true },
							path: {
								type: 'array',
								description:
									'Ancestor category ids from the root through this category, e.g. `[3, 612, 1116]`. The full path is unique for each row, even where `id`, `parentId` and `level` repeat.',
								items: { type: 'integer' },
							},
						},
					},
				},
			},
		},
	}),
	'googleTrends.listGeos': () => ({
		vendorId: 'google_trends.geos.list',
		method: 'GET',
		path: '/v1/google-trends/geos',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['level', 'query', 'level'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$',
					default: 'en-US',
					description:
						'Interface language, as Google calls `hl` (`en-US`, `de`, `ja`, `ar`). It localises names, dates and type text; it does not translate the queries.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description: 'Only the places of this country, e.g. `US`.',
				},
				level: {
					type: 'string',
					enum: ['country', 'subdivision', 'metro'],
					description:
						'Only places at this level: `country`, `subdivision` (states, provinces, regions) or `metro` (US Nielsen DMAs).',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when the filter matches at least one place; `not_found` when it matches none.',
				},
				language: { type: 'string' },
				country: { type: 'string', nullable: true },
				level: {
					type: 'string',
					nullable: true,
					enum: ['country', 'subdivision', 'metro', null],
					description:
						'The level filter that was applied; null when all levels were returned.',
				},
				total: { type: 'integer' },
				geos: {
					type: 'array',
					description:
						'Flattened places: 250 countries, 3,130 subdivisions and 301 US metro areas when unfiltered.',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Full place id: `US`, `US-CA` or `US-CA-807` (parent codes prefixed).',
							},
							name: { type: 'string' },
							level: {
								type: 'string',
								enum: ['country', 'subdivision', 'metro'],
							},
							parentId: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'googleTrends.listSuggestions': () => ({
		vendorId: 'google_trends.suggestions.list',
		method: 'GET',
		path: '/v1/google-trends/suggestions',
		fields: [
			['query', 'query', 'query'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					description: 'Text to suggest topics for, 1 to 120 characters.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$',
					default: 'en-US',
					description:
						'Interface language, as Google calls `hl` (`en-US`, `de`, `ja`, `ar`). It localises names, dates and type text; it does not translate the queries.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'no_data'],
					description:
						'`found` when at least one topic matches; `no_data` when the query has no matches.',
				},
				query: { type: 'string' },
				language: { type: 'string' },
				limit: {
					type: 'number',
					enum: [5],
					description:
						'Google Trends suggests at most five topics; there is no parameter for more.',
				},
				topics: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Knowledge Graph id (`/m/...` or `/g/...`). Use it as `id:<id>` in a query to mean the topic.',
							},
							title: { type: 'string' },
							type: {
								type: 'string',
								description:
									'What the entity is, in the interface language (free text, not an enum).',
							},
						},
					},
				},
			},
		},
	}),
	'googleTrends.listTrending': () => ({
		vendorId: 'google_trends.trending.list',
		method: 'GET',
		path: '/v1/google-trends/trending',
		fields: [
			['geo', 'query', 'geo'],
			['hours', 'query', 'hours'],
			['category', 'query', 'category'],
			['active', 'query', 'active'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				geo: {
					type: 'string',
					pattern: '^[A-Z]{2}(?:-[A-Z0-9]{1,3}){0,2}$',
					default: 'US',
					description:
						'Place: an ISO 3166-1 country code (`US`, `DE`) or a subdivision code (`US-CA`, `DE-BY`). Lowercase input is accepted and normalised to uppercase. Default: `US`.',
				},
				hours: {
					default: 24,
					description:
						'Window in hours: 4, 24, 48 or 168. Default: 24. Google Trends offers no other window.',
					anyOf: [
						{ type: 'number', enum: [4] },
						{ type: 'number', enum: [24] },
						{ type: 'number', enum: [48] },
						{ type: 'number', enum: [168] },
					],
				},
				category: {
					type: 'integer',
					default: 0,
					description:
						"Trending category id: `0` (all, default), 1 to 11 or 13 to 20; for example `17` is Sports. This is the trending list's own set, not the categories endpoint's tree.",
				},
				active: {
					type: 'boolean',
					description:
						'Only trends still active (`true`) or only ended ones (`false`). Omit for both.',
				},
				sort: {
					type: 'string',
					enum: ['recency', 'volume'],
					default: 'recency',
					description:
						'How to order the list: `recency` (newest start first, the default) or `volume` (largest search-volume bucket first).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					default: 25,
					description: 'Trends per page, 1 to 100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found'],
					description:
						'`found` when Google Trends has a list for this geo. A geo Google Trends does not serve is a 400 from the API.',
				},
				geo: { type: 'string' },
				hours: { type: 'integer' },
				category: {
					type: 'integer',
					nullable: true,
					description:
						'The trending category filter that was applied; null when none was.',
				},
				active: {
					type: 'boolean',
					nullable: true,
					description:
						'The active/ended filter that was applied; null when both were kept.',
				},
				sort: { type: 'string', enum: ['recency', 'volume'] },
				limit: { type: 'integer' },
				trends: {
					type: 'array',
					description:
						'Trends for this page, newest start first when sorted by recency. Google Trends lists at most a few thousand per geo and window.',
					items: {
						type: 'object',
						properties: {
							query: { type: 'string' },
							geo: {
								type: 'string',
								nullable: true,
								description:
									'The geo Google Trends echoes for the item; null when absent.',
							},
							startedAt: { type: 'string', nullable: true },
							endedAt: { type: 'string', nullable: true },
							searchVolume: {
								type: 'integer',
								nullable: true,
								description:
									'Search-volume bucket, e.g. 100, 1000 or 500000; null when absent.',
							},
							growthPercent: {
								type: 'integer',
								nullable: true,
								description:
									"Growth step on Google Trends' own scale (50, 75, 100, 200 ... 1000), read as a percentage; null when absent.",
							},
							relatedSearches: { type: 'array', items: { type: 'string' } },
							categories: {
								type: 'array',
								description:
									"Category ids from the trending list's own category set; use the `category` parameter's list for their names.",
								items: { type: 'integer' },
							},
							categoryNames: {
								type: 'array',
								description:
									'Names for the category ids above, in the same order; an id without a known name is omitted.',
								items: { type: 'string' },
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'googleTrends.listTrendingHeadlines': () => ({
		vendorId: 'google_trends.trending.headlines.list',
		method: 'GET',
		path: '/v1/google-trends/trending/headlines',
		fields: [['geo', 'query', 'geo']],
		input: {
			type: 'object',
			properties: {
				geo: {
					type: 'string',
					pattern: '^[A-Z]{2}(?:-[A-Z0-9]{1,3}){0,2}$',
					default: 'US',
					description:
						'Place: an ISO 3166-1 country code (`US`, `DE`) or a subdivision code (`US-CA`, `DE-BY`). Lowercase input is accepted and normalised to uppercase. Default: `US`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found'],
					description:
						'`found` when Google Trends answered; the list is fixed at ten items, so an empty list is still `found` with no trends.',
				},
				geo: { type: 'string' },
				limit: {
					type: 'number',
					enum: [10],
					description:
						'The list is fixed at ten items; there is no parameter for more.',
				},
				trends: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							query: { type: 'string' },
							searchVolume: {
								type: 'object',
								properties: {
									label: {
										type: 'string',
										description:
											'The bucket as Google Trends writes it, e.g. `100+` or `2000+`.',
									},
									min: {
										type: 'integer',
										nullable: true,
										description:
											"The bucket's lower bound, e.g. 2000 for `2000+`; null if unreadable.",
									},
								},
							},
							startedAt: { type: 'string' },
							image: {
								type: 'object',
								nullable: true,
								properties: {
									url: { type: 'string' },
									source: { type: 'string', nullable: true },
								},
							},
							news: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										title: { type: 'string' },
										url: { type: 'string' },
										source: { type: 'string', nullable: true },
										image: {
											type: 'string',
											nullable: true,
											description:
												"Headline thumbnail; null when it repeats the trend's picture.",
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
};
export const googleTrendsDefinitions: Record<string, () => unknown> = {
	'googleTrends.Point': () => ({
		type: 'object',
		properties: {
			time: {
				type: 'string',
				nullable: true,
				description:
					"The point's time, ISO 8601 UTC; null when the series carries no time.",
			},
			label: {
				type: 'string',
				nullable: true,
				description:
					'Localised axis label, as written (including its thin spaces and dashes).',
			},
			values: {
				type: 'array',
				description:
					'One value per term, relative to the peak inside this request (0 to 100).',
				items: { type: 'number' },
			},
			hasData: { type: 'array', items: { type: 'boolean' } },
			isPartial: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the point is partial: false normally, true for the last point of a live range.',
			},
			period: {
				type: 'integer',
				nullable: true,
				description:
					'In a two-period comparison, which range this point belongs to (0 or 1); null for one range.',
			},
		},
	}),
	'googleTrends.Region': () => ({
		type: 'object',
		properties: {
			geo: {
				type: 'string',
				nullable: true,
				description:
					'Full place id, e.g. `US-CA` or `US-CA-807`; null for city rows, which carry coordinates instead.',
			},
			name: { type: 'string' },
			values: {
				type: 'array',
				description:
					'One value per term, relative to the peak inside this request.',
				items: { type: 'number' },
			},
			hasData: {
				type: 'array',
				description:
					'Whether each term has data in this place. Rows with no data are kept when the term has data somewhere.',
				items: { type: 'boolean' },
			},
			leadingTermIndex: {
				type: 'integer',
				nullable: true,
				description:
					'Index of the compared term leading this place; null when not sent.',
			},
			coordinates: {
				type: 'object',
				nullable: true,
				properties: { lat: { type: 'number' }, lng: { type: 'number' } },
			},
		},
	}),
	'googleTrends.Rising': () => ({
		type: 'object',
		properties: {
			query: { type: 'string' },
			change: {
				type: 'object',
				properties: {
					percent: { type: 'number', nullable: true },
					breakout: { type: 'boolean' },
				},
			},
		},
	}),
};
