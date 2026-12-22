// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const wikipediaOperations: Record<string, () => unknown> = {
	'wikipedia.getFeed': () => ({
		vendorId: 'wikipedia.feed.get',
		method: 'GET',
		path: '/v1/wikipedia/feed',
		fields: [
			['lang', 'query', 'lang'],
			['date', 'query', 'date'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				date: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Day, `YYYY-MM-DD`. Default: yesterday, UTC.',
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				date: { type: 'string' },
				tfa: { $ref: 'wikipedia.Tfa', nullable: true },
				mostRead: {
					type: 'object',
					nullable: true,
					properties: {
						date: {
							type: 'string',
							nullable: true,
							description:
								'The day the list is for, in the form the edition publishes it, for example `2026-11-01Z`.',
						},
						articles: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										nullable: true,
										description:
											'Page kind, e.g. `standard`, `disambiguation`, `no-extract` or `mainpage`.',
									},
									title: { type: 'string' },
									displayTitle: { type: 'string', nullable: true },
									namespace: {
										type: 'object',
										nullable: true,
										properties: {
											id: { type: 'integer' },
											text: { type: 'string' },
										},
									},
									wikibaseItem: { type: 'string', nullable: true },
									titles: { $ref: 'wikipedia.Title' },
									pageId: { type: 'integer', nullable: true },
									thumbnail: { $ref: 'wikipedia.Thumbnail', nullable: true },
									originalImage: {
										$ref: 'wikipedia.Thumbnail',
										nullable: true,
									},
									lang: { type: 'string', nullable: true },
									dir: {
										type: 'string',
										nullable: true,
										enum: ['ltr', 'rtl', null],
									},
									revision: { type: 'string', nullable: true },
									tid: { type: 'string', nullable: true },
									timestamp: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									descriptionSource: {
										type: 'string',
										nullable: true,
										enum: ['local', 'central', null],
									},
									contentUrls: {
										type: 'object',
										additionalProperties: {
											type: 'object',
											additionalProperties: { type: 'string' },
										},
									},
									extract: { type: 'string', nullable: true },
									extractHtml: { type: 'string', nullable: true },
									normalizedTitle: { type: 'string', nullable: true },
									views: { type: 'integer', nullable: true },
									rank: { type: 'integer', nullable: true },
									viewHistory: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												date: {
													type: 'string',
													description:
														'Day, in the form the edition publishes it, for example `2026-11-01Z`.',
												},
												views: { type: 'integer' },
											},
										},
									},
								},
							},
						},
					},
				},
				image: {
					type: 'object',
					nullable: true,
					properties: {
						title: {
							type: 'string',
							description:
								'File title as the feed writes it; it can differ from `filePage`.',
						},
						thumbnail: { $ref: 'wikipedia.Thumbnail', nullable: true },
						image: { $ref: 'wikipedia.Thumbnail', nullable: true },
						filePage: { type: 'string', nullable: true },
						artist: {
							type: 'object',
							nullable: true,
							properties: {
								html: { type: 'string', nullable: true },
								text: { type: 'string', nullable: true },
							},
						},
						credit: {
							type: 'object',
							nullable: true,
							properties: {
								html: { type: 'string', nullable: true },
								text: { type: 'string', nullable: true },
							},
						},
						license: {
							type: 'object',
							nullable: true,
							properties: {
								type: { type: 'string', nullable: true },
								code: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						description: {
							type: 'object',
							nullable: true,
							properties: {
								html: { type: 'string', nullable: true },
								text: { type: 'string', nullable: true },
							},
						},
						wbEntityId: { type: 'string', nullable: true },
						structured: {
							type: 'object',
							nullable: true,
							additionalProperties: true,
						},
					},
				},
				onThisDay: {
					type: 'array',
					nullable: true,
					items: { $ref: 'wikipedia.OnThisDay' },
				},
				news: {
					type: 'array',
					nullable: true,
					items: { $ref: 'wikipedia.OnThisDay' },
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.getPage': () => ({
		vendorId: 'wikipedia.page.get',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				include: {
					type: 'array',
					maxItems: 3,
					description:
						'Extra parts: `links` (search-index lists), `assessments` (WikiProject classes and importance) and `pageviews` (the last 60 days), comma-separated. Default: none.',
					items: {
						type: 'string',
						enum: ['links', 'assessments', 'pageviews'],
					},
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				page: { $ref: 'wikipedia.Page', nullable: true },
			},
		},
	}),
	'wikipedia.getPageContent': () => ({
		vendorId: 'wikipedia.page.content.get',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/content',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['format', 'query', 'format'],
			['section', 'query', 'section'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				format: {
					type: 'string',
					enum: ['text', 'html', 'wikitext'],
					default: 'text',
					description:
						'`text` for the plain-text lead (no lists or tables), `html` for the rendered article, `wikitext` for the source. Default: `text`.',
				},
				section: {
					type: 'integer',
					minimum: 0,
					maximum: 9999,
					description:
						'HTML section number to return instead of the whole article.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				format: { type: 'string', enum: ['text', 'html', 'wikitext'] },
				section: { type: 'integer', nullable: true },
				pageId: { type: 'integer', nullable: true },
				revisionId: { type: 'integer', nullable: true },
				displayTitle: { type: 'string', nullable: true },
				content: {
					type: 'object',
					description:
						'The content in the requested form; the other fields are null.',
					properties: {
						text: { type: 'string', nullable: true },
						html: { type: 'string', nullable: true },
						wikitext: { type: 'string', nullable: true },
					},
				},
				license: {
					type: 'object',
					nullable: true,
					description:
						"Content licence. Text and HTML use the edition's fixed CC BY-SA 4.0 notice; wikitext uses the notice the core REST answer carries.",
					properties: {
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
				latest: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						timestamp: { type: 'string', nullable: true },
					},
				},
				redirectTarget: { type: 'string', nullable: true },
				redirectedFrom: {
					type: 'string',
					nullable: true,
					description:
						'The title asked for when it redirected to the returned page.',
				},
				sections: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							tocLevel: { type: 'integer', nullable: true },
							level: { type: 'string', nullable: true },
							line: { type: 'string', nullable: true },
							number: { type: 'string', nullable: true },
							index: { type: 'string', nullable: true },
							fromTitle: { type: 'string', nullable: true },
							byteOffset: { type: 'integer', nullable: true },
							anchor: { type: 'string', nullable: true },
							linkAnchor: { type: 'string', nullable: true },
						},
					},
				},
				categories: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							category: { type: 'string' },
							sortKey: { type: 'string', nullable: true },
							hidden: { type: 'boolean', nullable: true },
						},
					},
				},
				languageLinks: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							lang: { type: 'string' },
							url: { type: 'string', nullable: true },
							languageName: { type: 'string', nullable: true },
							autonym: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
						},
					},
				},
				templates: {
					type: 'array',
					nullable: true,
					items: {
						$ref: 'wikipedia.Template',
						description:
							'A row of a links list. Which fields are filled depends on `type`: internal and templates use `ns`/`title`/`exists`; external uses `url`; categories add the sort key, timestamp and hidden flag; interwiki uses `prefix`/`title`/`url`.',
					},
				},
				images: { type: 'array', nullable: true, items: { type: 'string' } },
				externalLinks: {
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				interwikiLinks: {
					type: 'array',
					nullable: true,
					items: {
						$ref: 'wikipedia.Template',
						description:
							'A row of a links list. Which fields are filled depends on `type`: internal and templates use `ns`/`title`/`exists`; external uses `url`; categories add the sort key, timestamp and hidden flag; interwiki uses `prefix`/`title`/`url`.',
					},
				},
				links: {
					type: 'array',
					nullable: true,
					items: {
						$ref: 'wikipedia.Template',
						description:
							'A row of a links list. Which fields are filled depends on `type`: internal and templates use `ns`/`title`/`exists`; external uses `url`; categories add the sort key, timestamp and hidden flag; interwiki uses `prefix`/`title`/`url`.',
					},
				},
				properties: {
					type: 'object',
					nullable: true,
					additionalProperties: { type: 'string' },
				},
				parseWarnings: {
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				redirects: {
					type: 'array',
					nullable: true,
					items: { type: 'object', additionalProperties: true },
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.getPageHistoryStats': () => ({
		vendorId: 'wikipedia.page.history_stats.get',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/history-stats',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				pageId: { type: 'integer', nullable: true },
				edits: { type: 'integer', nullable: true },
				editsCapped: { type: 'boolean' },
				editors: { type: 'integer', nullable: true },
				editorsCapped: { type: 'boolean' },
				firstRevision: { $ref: 'wikipedia.FirstRevision', nullable: true },
				complete: {
					type: 'boolean',
					description:
						'False when a count is temporarily unavailable; `edits` or `editors` is then null, while the rest of the answer is still returned.',
				},
			},
		},
	}),
	'wikipedia.getPagePageviews': () => ({
		vendorId: 'wikipedia.page.pageviews.get',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/pageviews',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['granularity', 'query', 'granularity'],
			['access', 'query', 'access'],
			['agent', 'query', 'agent'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				from: {
					type: 'string',
					description:
						'Start of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				to: {
					type: 'string',
					description:
						'End of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				granularity: {
					type: 'string',
					enum: ['daily', 'monthly'],
					default: 'daily',
					description: '`daily` (default) or `monthly`.',
				},
				access: {
					type: 'string',
					enum: ['all-access', 'desktop', 'mobile-app', 'mobile-web'],
					default: 'all-access',
					description: 'Access method. Default: `all-access`.',
				},
				agent: {
					type: 'string',
					enum: ['user', 'spider', 'automated', 'all-agents'],
					default: 'user',
					description: 'Agent class. Default: `user`.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				project: { type: 'string' },
				granularity: { type: 'string', enum: ['daily', 'monthly'] },
				access: { type: 'string' },
				agent: { type: 'string' },
				from: { type: 'string', nullable: true },
				to: { type: 'string', nullable: true },
				rows: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							views: { type: 'integer', nullable: true },
						},
					},
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.getPages': () => ({
		vendorId: 'wikipedia.pages.batch.get',
		method: 'GET',
		path: '/v1/wikipedia/pages',
		fields: [
			['titles', 'query', 'titles', 'pipe'],
			['lang', 'query', 'lang'],
		],
		input: {
			type: 'object',
			properties: {
				titles: {
					type: 'array',
					minItems: 1,
					maxItems: 20,
					description:
						'Page titles separated by `|` (titles may contain commas), 1 to 20, e.g. `Albert Einstein|Barack Obama`. Duplicates are dropped.',
					items: {
						type: 'string',
						description:
							'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Category:Living people`. A `#fragment` is dropped. Pipes and control characters are refused.',
					},
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
			},
			required: ['titles'],
		},
		output: {
			type: 'object',
			properties: {
				lang: { type: 'string' },
				pages: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							requestedTitle: { type: 'string' },
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found'],
								description:
									'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
							},
							page: { $ref: 'wikipedia.Page', nullable: true },
						},
					},
				},
			},
		},
	}),
	'wikipedia.getSitePageviews': () => ({
		vendorId: 'wikipedia.site.pageviews.get',
		method: 'GET',
		path: '/v1/wikipedia/pageviews/site',
		fields: [
			['lang', 'query', 'lang'],
			['metric', 'query', 'metric'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['granularity', 'query', 'granularity'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				metric: {
					type: 'string',
					enum: ['views', 'unique_devices'],
					default: 'views',
					description: '`views` (default) or `unique_devices`.',
				},
				from: {
					type: 'string',
					description:
						'Start of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				to: {
					type: 'string',
					description:
						'End of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				granularity: {
					type: 'string',
					enum: ['daily', 'monthly'],
					default: 'daily',
					description: '`daily` (default) or `monthly`.',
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				metric: { type: 'string', enum: ['views', 'unique_devices'] },
				granularity: { type: 'string', enum: ['daily', 'monthly'] },
				from: { type: 'string', nullable: true },
				to: { type: 'string', nullable: true },
				rows: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							project: { type: 'string', nullable: true },
							accessSite: { type: 'string', nullable: true },
							views: { type: 'integer', nullable: true },
							devices: { type: 'integer', nullable: true },
							offset: { type: 'integer', nullable: true },
							underestimate: { type: 'integer', nullable: true },
						},
					},
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.getUser': () => ({
		vendorId: 'wikipedia.user.get',
		method: 'GET',
		path: '/v1/wikipedia/users/{name}',
		fields: [
			['name', 'path', 'name'],
			['lang', 'query', 'lang'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'User name on the edition, e.g. `Jimbo Wales` or `ClueBot NG`. A profile URL is not accepted. An IP address has no user record; use the contributions route for its edits.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				user: {
					type: 'object',
					nullable: true,
					properties: {
						userId: { type: 'integer', nullable: true },
						name: { type: 'string' },
						editCount: { type: 'integer', nullable: true },
						registration: { type: 'string', nullable: true },
						groups: { type: 'array', items: { type: 'string' } },
						groupMemberships: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									group: { type: 'string' },
									expiry: { type: 'string', nullable: true },
								},
							},
						},
						gender: { type: 'string', nullable: true },
						centralIds: {
							type: 'object',
							additionalProperties: { type: 'number' },
						},
						blockId: { type: 'integer', nullable: true },
						blockReason: { type: 'string', nullable: true },
						blockExpiry: { type: 'string', nullable: true },
						blockedBy: { type: 'string', nullable: true },
						blockedById: { type: 'integer', nullable: true },
						blockPartial: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'wikipedia.getWikidataEntity': () => ({
		vendorId: 'wikipedia.wikidata.entity.get',
		method: 'GET',
		path: '/v1/wikipedia/wikidata/entities/{id}',
		fields: [
			['id', 'path', 'id'],
			['site', 'query', 'site'],
			['languages', 'query', 'languages', 'comma'],
			['props', 'query', 'props', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 300 },
						{ type: 'integer' },
					],
					description:
						'Wikidata entity id (`Q937`, `P31`, `L1`, `M925243`), or a page title when `site` is given; `props` is then required.',
				},
				site: {
					type: 'string',
					pattern: '^[a-z0-9-]{2,32}$',
					description:
						'Wikimedia site id (`enwiki`, `dewiki`, `commonswiki`). When set, `id` is a page title on that site and the entity it links to is returned; `props` is required.',
				},
				languages: {
					type: 'array',
					maxItems: 1000,
					description:
						'Languages to return labels, descriptions and aliases in, comma-separated, e.g. `en,de`. Default: every language.',
					items: { type: 'string', minLength: 1, maxLength: 64 },
				},
				props: {
					type: 'array',
					maxItems: 1000,
					description:
						'Entity parts to return, comma- or pipe-separated: `info`, `sitelinks`, `labels`, `descriptions`, `aliases`, `claims`. Required with `site`. Default: all six; without `site` or `languages`, the full entity.',
					items: { type: 'string', minLength: 1, maxLength: 64 },
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				id: { type: 'string' },
				entity: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', nullable: true },
						datatype: { type: 'string', nullable: true },
						pageId: { type: 'integer', nullable: true },
						ns: { type: 'integer', nullable: true },
						lastRevisionId: { type: 'integer', nullable: true },
						modified: { type: 'string', nullable: true },
						labels: {
							type: 'object',
							nullable: true,
							additionalProperties: {
								type: 'object',
								properties: {
									language: { type: 'string' },
									value: { type: 'string' },
								},
							},
						},
						descriptions: {
							type: 'object',
							nullable: true,
							additionalProperties: {
								type: 'object',
								properties: {
									language: { type: 'string' },
									value: { type: 'string' },
								},
							},
						},
						aliases: {
							type: 'object',
							nullable: true,
							additionalProperties: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										language: { type: 'string' },
										value: { type: 'string' },
									},
								},
							},
						},
						claims: {
							type: 'object',
							nullable: true,
							additionalProperties: {
								type: 'array',
								items: { nullable: true },
							},
							description:
								'Statements by property, with qualifiers, references and rank; null when not requested.',
						},
						sitelinks: {
							type: 'object',
							nullable: true,
							additionalProperties: {
								type: 'object',
								additionalProperties: true,
								properties: {
									site: { type: 'string' },
									title: { type: 'string' },
									badges: { type: 'array', items: { type: 'string' } },
									url: { type: 'string', nullable: true },
								},
							},
						},
						lemmas: {
							type: 'object',
							nullable: true,
							additionalProperties: {
								type: 'object',
								properties: {
									language: { type: 'string' },
									value: { type: 'string' },
								},
							},
						},
						lexicalCategory: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						forms: {
							type: 'array',
							nullable: true,
							items: { type: 'object', additionalProperties: true },
						},
						senses: {
							type: 'array',
							nullable: true,
							items: { type: 'object', additionalProperties: true },
						},
					},
				},
				site: { type: 'string', nullable: true },
				title: { type: 'string', nullable: true },
			},
		},
	}),
	'wikipedia.listCategoryMembers': () => ({
		vendorId: 'wikipedia.category.members.list',
		method: 'GET',
		path: '/v1/wikipedia/categories/{title}/members',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				type: {
					type: 'string',
					enum: ['page', 'subcat', 'file'],
					description: 'Only members of this kind: `page`, `subcat` or `file`.',
				},
				sort: {
					type: 'string',
					enum: ['sortkey', 'timestamp'],
					default: 'sortkey',
					description:
						'Sort by `sortkey` (default) or by the time the member joined.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				category: {
					$ref: 'wikipedia.CategoryInfo',
					nullable: true,
					description:
						'Counts for the category; null when the counts are temporarily unavailable.',
				},
				complete: {
					type: 'boolean',
					description:
						'False when the category counts are temporarily unavailable; `members` is still the full page.',
				},
				members: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							pageId: { type: 'integer', nullable: true },
							ns: { type: 'integer', nullable: true },
							title: { type: 'string' },
							sortKeyPrefix: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
							timestamp: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listLogs': () => ({
		vendorId: 'wikipedia.logs.list',
		method: 'GET',
		path: '/v1/wikipedia/logs',
		fields: [
			['lang', 'query', 'lang'],
			['type', 'query', 'type'],
			['title', 'query', 'title'],
			['since', 'query', 'since'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				type: {
					type: 'string',
					enum: [
						'delete',
						'move',
						'block',
						'protect',
						'newusers',
						'upload',
						'patrol',
						'review',
						'rights',
						'create',
						'merge',
						'thanks',
						'abusefilter',
					],
					description: 'Only events of this log type.',
				},
				title: { type: 'string', description: 'Only events about this page.' },
				since: {
					type: 'string',
					description:
						'Only events at or after this time, as `YYYY-MM-DD` or an ISO 8601 date-time with a zone.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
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
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				events: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							logId: { type: 'integer' },
							ns: { type: 'integer', nullable: true },
							title: {
								type: 'string',
								nullable: true,
								description:
									"Title; null when Wikipedia has hidden the event's action (revision deletion).",
							},
							pageId: { type: 'integer', nullable: true },
							logPage: { type: 'integer', nullable: true },
							revId: { type: 'integer', nullable: true },
							params: { type: 'object', additionalProperties: true },
							type: { type: 'string' },
							action: { type: 'string' },
							user: { type: 'string', nullable: true },
							userId: { type: 'integer', nullable: true },
							temp: { type: 'boolean' },
							timestamp: { type: 'string', nullable: true },
							comment: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listNearbyPages': () => ({
		vendorId: 'wikipedia.geosearch.list',
		method: 'GET',
		path: '/v1/wikipedia/geosearch',
		fields: [
			['lang', 'query', 'lang'],
			['lat', 'query', 'lat'],
			['lon', 'query', 'lon'],
			['title', 'query', 'title'],
			['radius', 'query', 'radius'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				lat: {
					type: 'number',
					minimum: -90,
					maximum: 90,
					description: 'Latitude, -90 to 90. Must be paired with `lon`.',
				},
				lon: {
					type: 'number',
					minimum: -180,
					maximum: 180,
					description: 'Longitude, -180 to 180. Must be paired with `lat`.',
				},
				title: {
					type: 'string',
					description:
						'Page whose coordinates to search around, instead of `lat`/`lon`.',
				},
				radius: {
					type: 'integer',
					minimum: 10,
					maximum: 10000,
					default: 10000,
					description: 'Radius in metres, 10 to 10,000. Default: 10,000.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description:
						'Results to return, 1 to 500. Default: 50. The answer is the nearest results up to this number; there is no continuation.',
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				lat: { type: 'number', nullable: true },
				lon: { type: 'number', nullable: true },
				title: { type: 'string', nullable: true },
				radius: { type: 'integer' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							pageId: { type: 'integer', nullable: true },
							ns: { type: 'integer', nullable: true },
							title: { type: 'string' },
							lat: { type: 'number', nullable: true },
							lon: { type: 'number', nullable: true },
							dist: { type: 'number', nullable: true },
							primary: { type: 'boolean', nullable: true },
							type: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							dim: { type: 'number', nullable: true },
							country: { type: 'string', nullable: true },
							region: { type: 'string', nullable: true },
							globe: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					$ref: 'wikipedia.Page2',
					description:
						'Always `hasMore: false` with no next cursor: results stop at `limit` (at most 500).',
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listOnThisDay': () => ({
		vendorId: 'wikipedia.onthisday.list',
		method: 'GET',
		path: '/v1/wikipedia/on-this-day',
		fields: [
			['lang', 'query', 'lang'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				month: {
					type: 'integer',
					minimum: 1,
					maximum: 12,
					description: 'Month, 1 to 12.',
				},
				day: {
					type: 'integer',
					minimum: 1,
					maximum: 31,
					description: 'Day of the month, 1 to 31.',
				},
				type: {
					type: 'string',
					enum: ['selected', 'births', 'deaths', 'events', 'holidays', 'all'],
					default: 'all',
					description:
						'`selected`, `births`, `deaths`, `events`, `holidays` or `all` (default). Each type can be several MB, and `all` returns every type at once.',
				},
			},
			required: ['day', 'month'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				month: { type: 'integer' },
				day: { type: 'integer' },
				type: {
					type: 'string',
					enum: ['selected', 'births', 'deaths', 'events', 'holidays', 'all'],
				},
				selected: {
					type: 'array',
					nullable: true,
					items: { $ref: 'wikipedia.OnThisDay' },
				},
				births: {
					type: 'array',
					nullable: true,
					items: { $ref: 'wikipedia.OnThisDay' },
				},
				deaths: {
					type: 'array',
					nullable: true,
					items: { $ref: 'wikipedia.OnThisDay' },
				},
				events: {
					type: 'array',
					nullable: true,
					items: { $ref: 'wikipedia.OnThisDay' },
				},
				holidays: {
					type: 'array',
					nullable: true,
					items: { $ref: 'wikipedia.OnThisDay' },
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listPageBacklinks': () => ({
		vendorId: 'wikipedia.page.backlinks.list',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/backlinks',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['namespace', 'query', 'namespace'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				namespace: {
					type: 'integer',
					minimum: -2,
					maximum: 999,
					description:
						'Namespace id, e.g. `0` for articles or `14` for categories.',
				},
				type: {
					type: 'string',
					enum: ['links', 'transclusions'],
					default: 'links',
					description:
						'`links` for pages linking here, `transclusions` for pages transcluding it.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				type: { type: 'string', enum: ['links', 'transclusions'] },
				namespace: { type: 'integer', nullable: true },
				backlinks: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							pageId: { type: 'integer', nullable: true },
							ns: { type: 'integer', nullable: true },
							title: { type: 'string' },
							redirect: { type: 'boolean', nullable: true },
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listPageLanguages': () => ({
		vendorId: 'wikipedia.page.languages.list',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/languages',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				languages: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							code: { type: 'string' },
							name: { type: 'string', nullable: true },
							key: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
						},
					},
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listPageLinks': () => ({
		vendorId: 'wikipedia.page.links.list',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/links',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				type: {
					type: 'string',
					enum: [
						'internal',
						'external',
						'templates',
						'categories',
						'interwiki',
					],
					default: 'internal',
					description:
						'Which links: `internal`, `external` URLs, `templates`, `categories` or `interwiki`. Default: `internal`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				type: {
					type: 'string',
					enum: [
						'internal',
						'external',
						'templates',
						'categories',
						'interwiki',
					],
				},
				links: {
					type: 'array',
					items: {
						$ref: 'wikipedia.Template',
						description:
							'A row of a links list. Which fields are filled depends on `type`: internal and templates use `ns`/`title`/`exists`; external uses `url`; categories add the sort key, timestamp and hidden flag; interwiki uses `prefix`/`title`/`url`.',
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listPageMedia': () => ({
		vendorId: 'wikipedia.page.media.list',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/media',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				revision: { type: 'string', nullable: true },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							leadImage: { type: 'boolean', nullable: true },
							sectionId: { type: 'integer', nullable: true },
							type: { type: 'string', nullable: true },
							showInGallery: { type: 'boolean', nullable: true },
							audioType: { type: 'string', nullable: true },
							galleryId: { type: 'string', nullable: true },
							srcset: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										src: {
											type: 'string',
											description:
												'Absolute image URL. The file host may add its own tracking parameters.',
										},
										scale: { type: 'string', nullable: true },
									},
								},
							},
							caption: {
								type: 'object',
								nullable: true,
								properties: {
									html: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listPageRevisions': () => ({
		vendorId: 'wikipedia.page.revisions.list',
		method: 'GET',
		path: '/v1/wikipedia/pages/{title}/revisions',
		fields: [
			['title', 'path', 'title'],
			['lang', 'query', 'lang'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['dir', 'query', 'dir'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Page title on the chosen edition, e.g. `Albert Einstein`, `C++` or `Talk:Barack Obama`. URL-encode it in the path.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
				from: {
					type: 'string',
					description:
						'Start of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				to: {
					type: 'string',
					description:
						'End of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				dir: {
					type: 'string',
					enum: ['older', 'newer'],
					default: 'older',
					description:
						'Direction from `from`: `older` (default) or `newer`. A reversed `from`/`to` window is swapped for the chosen direction.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				title: { type: 'string' },
				pageId: { type: 'integer', nullable: true },
				revisions: {
					type: 'array',
					items: { $ref: 'wikipedia.FirstRevision' },
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listPageviewsTop': () => ({
		vendorId: 'wikipedia.pageviews.top.list',
		method: 'GET',
		path: '/v1/wikipedia/pageviews/top',
		fields: [
			['lang', 'query', 'lang'],
			['mode', 'query', 'mode'],
			['date', 'query', 'date'],
			['access', 'query', 'access'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				mode: {
					type: 'string',
					enum: ['articles', 'countries'],
					default: 'articles',
					description:
						'`articles` for the most-viewed articles (the default), `countries` for the countries that viewed the edition most.',
				},
				date: {
					type: 'string',
					description:
						'Day (`YYYY-MM-DD`) for `mode=articles`, month (`YYYY-MM`) for `mode=countries`. Default: the latest published one, which is yesterday or last month (UTC), or the one before while that list is not out yet.',
				},
				access: {
					type: 'string',
					enum: ['all-access', 'desktop', 'mobile-app', 'mobile-web'],
					default: 'all-access',
					description: 'Access method. Default: `all-access`.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						"Country code. With `mode=articles`, ranks that country's articles instead of the global list.",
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				mode: { type: 'string', enum: ['articles', 'countries'] },
				access: { type: 'string' },
				date: {
					type: 'string',
					description:
						'Day or month of the list. With no `date`, the latest published one.',
				},
				country: { type: 'string', nullable: true },
				articles: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							article: { type: 'string' },
							project: { type: 'string', nullable: true },
							views: { type: 'integer', nullable: true },
							viewsCeil: { type: 'integer', nullable: true },
							rank: { type: 'integer', nullable: true },
						},
					},
				},
				countries: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							country: { type: 'string' },
							views: { type: 'string', nullable: true },
							viewsCeil: { type: 'integer', nullable: true },
							rank: { type: 'integer', nullable: true },
						},
					},
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listRandomPages': () => ({
		vendorId: 'wikipedia.random.list',
		method: 'GET',
		path: '/v1/wikipedia/random',
		fields: [
			['lang', 'query', 'lang'],
			['namespace', 'query', 'namespace'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				namespace: {
					type: 'integer',
					minimum: -2,
					maximum: 999,
					description:
						'Namespace id, e.g. `0` for articles or `14` for categories.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					default: 10,
					description: 'Pages to return, 1 to 500. Default: 10.',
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				namespace: { type: 'integer', nullable: true },
				pages: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							ns: { type: 'integer' },
							title: { type: 'string' },
						},
					},
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listRecentChanges': () => ({
		vendorId: 'wikipedia.recent_changes.list',
		method: 'GET',
		path: '/v1/wikipedia/recent-changes',
		fields: [
			['lang', 'query', 'lang'],
			['type', 'query', 'type'],
			['namespace', 'query', 'namespace'],
			['since', 'query', 'since'],
			['title', 'query', 'title'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				type: {
					type: 'string',
					enum: ['edit', 'new', 'log', 'categorize', 'external'],
					description: 'Only changes of this type.',
				},
				namespace: {
					type: 'integer',
					minimum: -2,
					maximum: 999,
					description:
						'Namespace id, e.g. `0` for articles or `14` for categories.',
				},
				since: {
					type: 'string',
					description:
						'Only changes at or after this time, as `YYYY-MM-DD` or an ISO 8601 date-time with a zone.',
				},
				title: { type: 'string', description: 'Only changes to this page.' },
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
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
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				changes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: { type: 'string' },
							ns: { type: 'integer', nullable: true },
							title: {
								type: 'string',
								nullable: true,
								description:
									'Title; null on a log row whose action Wikipedia has hidden (revision deletion).',
							},
							pageId: { type: 'integer', nullable: true },
							revId: { type: 'integer', nullable: true },
							oldRevId: { type: 'integer', nullable: true },
							rcid: { type: 'integer', nullable: true },
							user: { type: 'string', nullable: true },
							userId: { type: 'integer', nullable: true },
							bot: { type: 'boolean', nullable: true },
							new: { type: 'boolean', nullable: true },
							minor: { type: 'boolean', nullable: true },
							temp: { type: 'boolean' },
							oldLength: { type: 'integer', nullable: true },
							newLength: { type: 'integer', nullable: true },
							timestamp: { type: 'string', nullable: true },
							comment: { type: 'string', nullable: true },
							redirect: { type: 'boolean', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							sha1: { type: 'string', nullable: true },
							logId: { type: 'integer', nullable: true },
							logType: { type: 'string', nullable: true },
							logAction: { type: 'string', nullable: true },
							logParams: {
								type: 'object',
								nullable: true,
								additionalProperties: true,
							},
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.listUserContributions': () => ({
		vendorId: 'wikipedia.user.contributions.list',
		method: 'GET',
		path: '/v1/wikipedia/users/{name}/contributions',
		fields: [
			['name', 'path', 'name'],
			['lang', 'query', 'lang'],
			['namespace', 'query', 'namespace'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'User name on the edition, e.g. `Jimbo Wales` or `ClueBot NG`. A profile URL is not accepted. An IP address has no user record; use the contributions route for its edits.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				namespace: {
					type: 'integer',
					minimum: -2,
					maximum: 999,
					description:
						'Namespace id, e.g. `0` for articles or `14` for categories.',
				},
				from: {
					type: 'string',
					description:
						'Start of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				to: {
					type: 'string',
					description:
						'End of the window as a real `YYYY-MM-DD` day (read as midnight UTC) or a full ISO 8601 date-time with a zone.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				name: { type: 'string' },
				contributions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							userId: { type: 'integer', nullable: true },
							user: { type: 'string', nullable: true },
							temp: { type: 'boolean' },
							pageId: { type: 'integer', nullable: true },
							revId: { type: 'integer', nullable: true },
							parentId: { type: 'integer', nullable: true },
							ns: { type: 'integer', nullable: true },
							title: { type: 'string' },
							timestamp: { type: 'string', nullable: true },
							new: { type: 'boolean', nullable: true },
							minor: { type: 'boolean', nullable: true },
							top: { type: 'boolean', nullable: true },
							comment: { type: 'string', nullable: true },
							size: { type: 'integer', nullable: true },
							sizeDiff: { type: 'integer', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.runWikidataQuery': () => ({
		vendorId: 'wikipedia.wikidata.query.run',
		method: 'GET',
		path: '/v1/wikipedia/wikidata/query',
		fields: [
			['sparql', 'query', 'sparql'],
			['format', 'query', 'format'],
		],
		input: {
			type: 'object',
			properties: {
				sparql: {
					type: 'string',
					minLength: 1,
					maxLength: 10000,
					description:
						'Read-only SPARQL query. `INSERT`, `DELETE`, `LOAD`, `CLEAR`, `DROP`, `CREATE`, `ADD`, `MOVE`, `COPY` and `WITH` are refused.',
				},
				format: {
					type: 'string',
					enum: ['json'],
					default: 'json',
					description: 'Result format. Only `json` is served.',
				},
			},
			required: ['sparql'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				head: {
					type: 'object',
					additionalProperties: true,
					properties: { vars: { type: 'array', items: { type: 'string' } } },
				},
				boolean: { type: 'boolean', nullable: true },
				bindings: {
					type: 'array',
					items: {
						type: 'object',
						additionalProperties: {
							type: 'object',
							additionalProperties: true,
							properties: {
								type: { type: 'string' },
								value: { type: 'string' },
								datatype: { type: 'string', nullable: true },
								lang: { type: 'string', nullable: true },
							},
						},
					},
				},
				rowCount: { type: 'integer' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.search': () => ({
		vendorId: 'wikipedia.search.list',
		method: 'GET',
		path: '/v1/wikipedia/search',
		fields: [
			['query', 'query', 'query'],
			['lang', 'query', 'lang'],
			['limit', 'query', 'limit'],
			['offset', 'query', 'offset'],
			['sort', 'query', 'sort'],
			['namespace', 'query', 'namespace'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description:
						'Search text. Operators such as `insource:`, `incategory:` and `intitle:` work. A plain `insource:/.../` regular expression can be slow; prefer words or `insource:"..."`. At most 300 characters.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Results per page, 1 to 500. Default: 50.',
				},
				offset: {
					type: 'integer',
					minimum: 0,
					maximum: 9999,
					description:
						'First result to return, 0 to 9999. Use `cursor` to continue a walk.',
				},
				sort: {
					type: 'string',
					pattern:
						'^(relevance|create_timestamp|incoming_links|last_edit|title_natural|just_match|none|random)(?:_(asc|desc))?$',
					description:
						'Result order: relevance (default), create_timestamp, incoming_links, last_edit, title_natural, just_match, none or random, optionally with `_asc` or `_desc`.',
				},
				namespace: {
					type: 'integer',
					minimum: -2,
					maximum: 999,
					description:
						'Namespace id, e.g. `0` for articles or `14` for categories.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Rankings can shift between pages, so a title can repeat at a page boundary; de-duplicate by `pageId`.',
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				query: { type: 'string' },
				totalHits: { type: 'integer', nullable: true },
				suggestion: { type: 'string', nullable: true },
				rewrittenQuery: { type: 'string', nullable: true },
				offset: { type: 'integer' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							pageId: { type: 'integer', nullable: true },
							ns: { type: 'integer', nullable: true },
							title: { type: 'string' },
							size: { type: 'integer', nullable: true },
							wordCount: { type: 'integer', nullable: true },
							timestamp: { type: 'string', nullable: true },
							snippet: { type: 'string' },
							matches: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										start: { type: 'integer' },
										end: { type: 'integer' },
										text: { type: 'string' },
									},
								},
							},
							titleSnippet: { type: 'string', nullable: true },
							sectionTitle: { type: 'string', nullable: true },
							redirectTitle: { type: 'string', nullable: true },
							categorySnippet: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				limitReached: {
					type: 'boolean',
					description:
						'True when the walk stopped at the 9999-result ceiling instead of at the last result.',
				},
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.searchWikidata': () => ({
		vendorId: 'wikipedia.wikidata.search.list',
		method: 'GET',
		path: '/v1/wikipedia/wikidata/search',
		fields: [
			['query', 'query', 'query'],
			['lang', 'query', 'lang'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Text to search for.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Edition code for labels, aliases and descriptions. Default: `en`.',
				},
				type: {
					type: 'string',
					pattern: '^[a-z]{2,20}$',
					default: 'item',
					description:
						'Entity type to search: `item` (default), `property`, `lexeme`, `form` or `sense`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Results per page, 1 to 50. Default: 50. The walk stops at 100 results in total.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				query: { type: 'string' },
				type: { type: 'string' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string' },
							pageId: { type: 'integer', nullable: true },
							conceptUri: { type: 'string', nullable: true },
							repository: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							display: {
								type: 'object',
								properties: {
									label: {
										type: 'object',
										nullable: true,
										properties: {
											language: { type: 'string' },
											value: { type: 'string' },
										},
									},
									description: {
										type: 'object',
										nullable: true,
										properties: {
											language: { type: 'string' },
											value: { type: 'string' },
										},
									},
								},
							},
							label: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							match: {
								type: 'object',
								nullable: true,
								properties: {
									type: { type: 'string', nullable: true },
									language: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
								},
							},
							aliases: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
	'wikipedia.suggestTitles': () => ({
		vendorId: 'wikipedia.search.suggest.list',
		method: 'GET',
		path: '/v1/wikipedia/search/suggest',
		fields: [
			['query', 'query', 'query'],
			['lang', 'query', 'lang'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Title fragment to autocomplete.',
				},
				lang: {
					type: 'string',
					default: 'en',
					description:
						'Wikimedia edition code, e.g. `en`, `de`, `ja`, `simple` or `zh-min-nan`. Default: `en`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Suggestions per page, 1 to 100. Default: 10.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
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
						'Whether the entity, page or data set exists. A missing entity is `not_found`; an existing entity with no rows is `found` with `empty: true`.',
				},
				lang: { type: 'string' },
				query: { type: 'string' },
				suggestions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							ns: { type: 'integer', nullable: true },
							title: { type: 'string' },
							pageId: { type: 'integer', nullable: true },
						},
					},
				},
				page: { $ref: 'wikipedia.Page2' },
				empty: {
					type: 'boolean',
					description:
						'Whether the answer is a valid empty result rather than missing.',
				},
			},
		},
	}),
};
export const wikipediaDefinitions: Record<string, () => unknown> = {
	'wikipedia.CategoryInfo': () => ({
		type: 'object',
		properties: {
			size: { type: 'integer', nullable: true },
			pages: { type: 'integer', nullable: true },
			files: { type: 'integer', nullable: true },
			subcats: { type: 'integer', nullable: true },
			hidden: { type: 'boolean', nullable: true },
		},
	}),
	'wikipedia.Coordinate': () => ({
		type: 'object',
		properties: {
			lat: { type: 'number', nullable: true },
			lon: { type: 'number', nullable: true },
			primary: { type: 'boolean', nullable: true },
			type: { type: 'string', nullable: true },
			dim: { type: 'number', nullable: true },
			globe: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			region: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
		},
	}),
	'wikipedia.FirstRevision': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			parentId: { type: 'integer', nullable: true },
			minor: { type: 'boolean', nullable: true },
			bot: { type: 'boolean', nullable: true },
			anon: { type: 'boolean', nullable: true },
			temp: { type: 'boolean' },
			user: { type: 'string', nullable: true },
			userId: { type: 'integer', nullable: true },
			timestamp: { type: 'string', nullable: true },
			size: { type: 'integer', nullable: true },
			sha1: { type: 'string', nullable: true },
			contentModel: { type: 'string', nullable: true },
			comment: { type: 'string', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			flags: {
				type: 'object',
				nullable: true,
				additionalProperties: { type: 'boolean' },
			},
		},
	}),
	'wikipedia.OnThisDay': () => ({
		type: 'object',
		properties: {
			text: { type: 'string' },
			year: { type: 'integer', nullable: true },
			pages: {
				type: 'array',
				items: {
					$ref: 'wikipedia.Tfa',
					description:
						'A page summary as the featured and on-this-day feeds serve it.',
				},
			},
		},
	}),
	'wikipedia.Page': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			lang: { type: 'string' },
			title: { type: 'string' },
			displayTitle: { type: 'string', nullable: true },
			namespace: { type: 'integer', nullable: true },
			contentModel: { type: 'string', nullable: true },
			pageLanguage: { type: 'string', nullable: true },
			lastRevisionId: { type: 'integer', nullable: true },
			touchedAt: { type: 'string', nullable: true },
			lengthBytes: { type: 'integer', nullable: true },
			url: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			descriptionSource: {
				type: 'string',
				nullable: true,
				enum: ['local', 'central', null],
			},
			pageImage: { type: 'string', nullable: true },
			image: { $ref: 'wikipedia.Thumbnail', nullable: true },
			thumbnail: { $ref: 'wikipedia.Thumbnail', nullable: true },
			languageCount: { type: 'integer', nullable: true },
			watchers: { type: 'integer', nullable: true },
			visitingWatchers: { type: 'integer', nullable: true },
			talkId: { type: 'integer', nullable: true },
			subjectId: { type: 'integer', nullable: true },
			shared: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the file page is hosted on the shared media repository.',
			},
			redirectedFrom: { type: 'string', nullable: true },
			protection: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						type: { type: 'string' },
						level: { type: 'string' },
						expiresAt: { type: 'string', nullable: true },
					},
				},
			},
			categoryInfo: { $ref: 'wikipedia.CategoryInfo', nullable: true },
			terms: {
				type: 'object',
				nullable: true,
				properties: {
					label: { type: 'array', items: { type: 'string' } },
					alias: { type: 'array', items: { type: 'string' } },
					description: { type: 'array', items: { type: 'string' } },
				},
			},
			coordinates: { type: 'array', items: { $ref: 'wikipedia.Coordinate' } },
			wikidataId: { type: 'string', nullable: true },
			defaultSort: { type: 'string', nullable: true },
			isDisambiguation: { type: 'boolean', nullable: true },
			variantTitles: {
				type: 'object',
				nullable: true,
				additionalProperties: { type: 'string' },
			},
			extract: { type: 'string', nullable: true },
			searchIndex: {
				type: 'object',
				nullable: true,
				properties: {
					incomingLinks: { type: 'integer', nullable: true },
					popularityScore: { type: 'number', nullable: true },
					createdAt: { type: 'string', nullable: true },
					textBytes: { type: 'integer', nullable: true },
					weightedTags: {
						type: 'array',
						description:
							'Machine predictions and weights exactly as the index stores them.',
						items: { type: 'string' },
					},
					topics: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								topic: { type: 'string' },
								score: { type: 'number' },
							},
						},
					},
					countries: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								country: { type: 'string' },
								score: { type: 'number' },
							},
						},
					},
					projects: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								project: { type: 'string' },
								score: { type: 'number' },
							},
						},
					},
					otherTags: {
						type: 'array',
						description:
							'Weighted tags that are neither a topic, a country nor a project.',
						items: { type: 'string' },
					},
					categories: { type: 'array', items: { type: 'string' } },
					redirects: { type: 'array', items: { type: 'string' } },
					headings: { type: 'array', items: { type: 'string' } },
					templates: { type: 'array', items: { type: 'string' } },
					outgoingLinks: { type: 'array', items: { type: 'string' } },
					externalLinks: { type: 'array', items: { type: 'string' } },
					openingText: { type: 'string', nullable: true },
					coordinates: {
						type: 'array',
						items: { $ref: 'wikipedia.Coordinate' },
					},
				},
			},
			assessments: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						project: { type: 'string' },
						class: { type: 'string', nullable: true },
						importance: { type: 'string', nullable: true },
					},
				},
			},
			viewsLast60Days: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						date: { type: 'string' },
						views: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'wikipedia.Page2': () => ({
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
	'wikipedia.Template': () => ({
		type: 'object',
		properties: {
			ns: { type: 'integer', nullable: true },
			title: { type: 'string', nullable: true },
			exists: { type: 'boolean', nullable: true },
			url: { type: 'string', nullable: true },
			prefix: { type: 'string', nullable: true },
			sortKeyPrefix: { type: 'string', nullable: true },
			timestamp: { type: 'string', nullable: true },
			hidden: { type: 'boolean', nullable: true },
		},
	}),
	'wikipedia.Tfa': () => ({
		type: 'object',
		properties: {
			type: {
				type: 'string',
				nullable: true,
				description:
					'Page kind, e.g. `standard`, `disambiguation`, `no-extract` or `mainpage`.',
			},
			title: { type: 'string' },
			displayTitle: { type: 'string', nullable: true },
			namespace: {
				type: 'object',
				nullable: true,
				properties: { id: { type: 'integer' }, text: { type: 'string' } },
			},
			wikibaseItem: { type: 'string', nullable: true },
			titles: { $ref: 'wikipedia.Title' },
			pageId: { type: 'integer', nullable: true },
			thumbnail: { $ref: 'wikipedia.Thumbnail', nullable: true },
			originalImage: { $ref: 'wikipedia.Thumbnail', nullable: true },
			lang: { type: 'string', nullable: true },
			dir: { type: 'string', nullable: true, enum: ['ltr', 'rtl', null] },
			revision: { type: 'string', nullable: true },
			tid: { type: 'string', nullable: true },
			timestamp: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			descriptionSource: {
				type: 'string',
				nullable: true,
				enum: ['local', 'central', null],
			},
			contentUrls: {
				type: 'object',
				additionalProperties: {
					type: 'object',
					additionalProperties: { type: 'string' },
				},
			},
			extract: { type: 'string', nullable: true },
			extractHtml: { type: 'string', nullable: true },
			normalizedTitle: { type: 'string', nullable: true },
		},
	}),
	'wikipedia.Thumbnail': () => ({
		type: 'object',
		properties: {
			source: {
				type: 'string',
				description:
					'Image URL. The file host may add its own tracking parameters.',
			},
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
		},
	}),
	'wikipedia.Title': () => ({
		type: 'object',
		properties: {
			canonical: { type: 'string', nullable: true },
			normalized: { type: 'string', nullable: true },
			display: { type: 'string', nullable: true },
		},
	}),
};
