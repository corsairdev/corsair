// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const googleNewsOperations: Record<string, () => unknown> = {
	'googleNews.getHome': () => ({
		vendorId: 'google_news.home.get',
		method: 'GET',
		path: '/v1/google-news/home',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				briefing: {
					type: 'object',
					properties: {
						title: {
							type: 'string',
							nullable: true,
							description:
								"Briefing title, e.g. `Your briefing` in the edition's language.",
						},
						date: { type: 'string', nullable: true },
					},
				},
				sections: {
					type: 'array',
					items: {
						type: 'object',
						properties: { id: { type: 'string' }, name: { type: 'string' } },
					},
				},
				articles: { type: 'array', items: { $ref: 'googleNews.Article' } },
			},
		},
	}),
	'googleNews.getStory': () => ({
		vendorId: 'google_news.story.get',
		method: 'GET',
		path: '/v1/google-news/stories/{storyId}',
		fields: [
			['storyId', 'path', 'storyId'],
			['language', 'query', 'language'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				storyId: {
					anyOf: [
						{
							type: 'string',
							minLength: 20,
							maxLength: 2048,
							pattern: '^[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						'Google News Full Coverage story id, e.g. `CAAqNggKIjBDQklTSG...`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
			},
			required: ['storyId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when the entity exists, including when it has no articles right now. `not_found` when the id does not exist.',
				},
				story: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						title: {
							type: 'string',
							nullable: true,
							description:
								'Story title, e.g. `News about Oklahoma`; null when the story has none.',
						},
						articles: {
							type: 'array',
							description:
								'Articles in the Full Coverage list, with their publisher URLs.',
							items: { $ref: 'googleNews.Article' },
						},
					},
				},
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
			},
		},
	}),
	'googleNews.listHeadlines': () => ({
		vendorId: 'google_news.headlines.list',
		method: 'GET',
		path: '/v1/google-news/headlines',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				groups: {
					type: 'array',
					description:
						'Headline groups, in Google News order. At most 50 groups and 200 articles are returned.',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							articles: {
								type: 'array',
								items: { $ref: 'googleNews.Article' },
							},
						},
					},
				},
			},
		},
	}),
	'googleNews.listPublisherArticles': () => ({
		vendorId: 'google_news.publisher.articles.list',
		method: 'GET',
		path: '/v1/google-news/publishers/{publicationId}',
		fields: [
			['publicationId', 'path', 'publicationId'],
			['language', 'query', 'language'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				publicationId: {
					anyOf: [
						{
							type: 'string',
							minLength: 10,
							maxLength: 2048,
							pattern: '^[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"Google News publication id, from the `topics/resolve` endpoint or an article record's `source.publicationId`.",
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
			},
			required: ['publicationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when the entity exists, including when it has no articles right now. `not_found` when the id does not exist.',
				},
				publisher: { $ref: 'googleNews.Publisher', nullable: true },
				articles: { type: 'array', items: { $ref: 'googleNews.Article' } },
				streamStatus: {
					type: 'string',
					nullable: true,
					enum: ['live', 'empty', 'unreadable', 'unavailable', null],
					description:
						"Visible state of the publisher stream; null on `not_found`. `unavailable` means the outlet exists but its stream is not available in this edition: pass the outlet's own language and country.",
				},
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
			},
		},
	}),
	'googleNews.listSections': () => ({
		vendorId: 'google_news.sections.list',
		method: 'GET',
		path: '/v1/google-news/sections',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				sections: {
					type: 'array',
					items: {
						type: 'object',
						properties: { id: { type: 'string' }, name: { type: 'string' } },
					},
				},
			},
		},
	}),
	'googleNews.listTopStories': () => ({
		vendorId: 'google_news.top_stories.list',
		method: 'GET',
		path: '/v1/google-news/top-stories',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					nullable: true,
					description:
						'Title of the result set, e.g. `Top stories - Google News` in the local language.',
				},
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				articles: {
					type: 'array',
					description:
						'Story clusters: each lead article carries up to four more outlets in `relatedArticles`.',
					items: { $ref: 'googleNews.Article' },
				},
			},
		},
	}),
	'googleNews.listTopicArticles': () => ({
		vendorId: 'google_news.topic.articles.list',
		method: 'GET',
		path: '/v1/google-news/topics/{topicId}',
		fields: [
			['topicId', 'path', 'topicId'],
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['tab', 'query', 'tab'],
		],
		input: {
			type: 'object',
			properties: {
				topicId: {
					anyOf: [
						{
							type: 'string',
							minLength: 10,
							maxLength: 2048,
							pattern: '^[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						'Google News topic id, from the `topics/resolve` endpoint, a section id or an article record.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
				tab: {
					type: 'string',
					minLength: 4,
					maxLength: 2048,
					description:
						"Sub-tab id from `topic.tabs[].id` (for example Sports' NFL tab). Without it the topic's latest stream is returned.",
				},
			},
			required: ['topicId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when the entity exists, including when it has no articles right now. `not_found` when the id does not exist.',
				},
				topic: { $ref: 'googleNews.Publisher', nullable: true },
				articles: {
					type: 'array',
					description:
						'Articles with the publisher URL, image, authors, label, story id and cluster headline when the record carries them.',
					items: { $ref: 'googleNews.Article' },
				},
				streamStatus: {
					type: 'string',
					nullable: true,
					enum: ['live', 'empty', 'unreadable', 'unavailable', null],
					description:
						'Visible state of the stream; null on `not_found`. Use `empty` or `unavailable` to tell a real empty topic from a stream that is temporarily unavailable.',
				},
			},
		},
	}),
	'googleNews.resolveArticles': () => ({
		vendorId: 'google_news.articles.resolve',
		method: 'GET',
		path: '/v1/google-news/articles/resolve',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['ids', 'query', 'ids', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
				ids: {
					type: 'array',
					minItems: 1,
					maxItems: 10,
					description:
						'Article ids, comma-separated, 1 to 10. Duplicates are dropped.',
					items: {
						anyOf: [
							{
								type: 'string',
								minLength: 20,
								maxLength: 4096,
								pattern: '^[A-Za-z0-9_-]+$',
							},
							{ type: 'integer' },
						],
						description:
							'Google News article id, as returned by another endpoint, e.g. `CBMi...`.',
					},
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'googleNews.resolveTopic': () => ({
		vendorId: 'google_news.topic.resolve',
		method: 'GET',
		path: '/v1/google-news/topics/resolve',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['place', 'query', 'place'],
			['section', 'query', 'section'],
			['mid', 'query', 'mid'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
				place: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Place name to resolve, e.g. `London` or `San Francisco, CA`.',
				},
				section: {
					type: 'string',
					enum: [
						'WORLD',
						'NATION',
						'BUSINESS',
						'TECHNOLOGY',
						'ENTERTAINMENT',
						'SPORTS',
						'SCIENCE',
						'HEALTH',
					],
					description:
						'Section name to resolve: `WORLD`, `NATION`, `BUSINESS`, `TECHNOLOGY`, `ENTERTAINMENT`, `SPORTS`, `SCIENCE` or `HEALTH`.',
				},
				mid: {
					type: 'string',
					pattern: '^\\/[mg]\\/[A-Za-z0-9_]+$',
					description: 'Knowledge Graph MID to resolve, e.g. `/m/09nm_`.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Name to resolve through Google News suggestions, e.g. `Taylor Swift` or `Reuters`. Matches are noisy; the candidates are returned.',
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
						'`found` when the entity exists, including when it has no articles right now. `not_found` when the id does not exist.',
				},
				input: {
					type: 'object',
					properties: {
						place: { type: 'string', nullable: true },
						section: { type: 'string', nullable: true },
						mid: { type: 'string', nullable: true },
						query: { type: 'string', nullable: true },
					},
				},
				resolved: { $ref: 'googleNews.Resolved', nullable: true },
				candidates: {
					type: 'array',
					description:
						'Other matches from the suggestion box. Empty for place, section and MID resolution.',
					items: { $ref: 'googleNews.Resolved' },
				},
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
			},
		},
	}),
	'googleNews.search': () => ({
		vendorId: 'google_news.search.list',
		method: 'GET',
		path: '/v1/google-news/search',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
			['when', 'query', 'when'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Search words. Google News operators work inside it: `site:`, `intitle:`, `source:`, quotes, `OR`, `-term`. `when:`, `after:` and `before:` are set by the dedicated parameters. Control characters are removed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description:
						'`page.nextCursor` from the previous response. It continues the same query and edition one day at a time; do not send `when`, `after` or `before` with it.',
				},
				when: {
					type: 'string',
					pattern: '^[1-9][0-9]{0,3}[hdy]$',
					description:
						'Only articles from this recent window, e.g. `1h`, `7d`, `1y`.',
				},
				after: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description: 'Only articles after this date, `YYYY-MM-DD`.',
				},
				before: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description: 'Only articles before this date, `YYYY-MM-DD`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description:
						'The search expression this page used: the request `query` plus any `when:`, `after:` or `before:` window, e.g. `openai when:1h`.',
				},
				title: {
					type: 'string',
					nullable: true,
					description:
						'Title of the result set; it contains the expression this page used, e.g. `"openai when:1h" - Google News`.',
				},
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				articles: { type: 'array', items: { $ref: 'googleNews.Article' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextBefore: {
							type: 'string',
							nullable: true,
							description:
								"The next window's exclusive `before:` date, `YYYY-MM-DD`; null on the last page.",
						},
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Opaque cursor for the next older day window; null on the last page.',
						},
						windowFull: {
							type: 'boolean',
							description:
								"`true` when this page's window reached the 100-item limit, so a busier window is cut short; `false` on the ranked first page when no window was given and on windows under the ceiling.",
						},
					},
				},
			},
		},
	}),
	'googleNews.suggest': () => ({
		vendorId: 'google_news.suggest.list',
		method: 'GET',
		path: '/v1/google-news/suggest',
		fields: [
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Language and locale of the edition, e.g. `en-US`, `de`, `pt-BR` or `zh-Hant`. Default: `en-US`. The 400 response for an unsupported pair lists every supported pair.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Two-letter country of the edition, e.g. `US`, `GB` or `JP`. Default: `US`. Send it with `language`; an unsupported pair is rejected with every supported pair listed.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Name to get Google News suggestions for, e.g. `Taylor Swift`.',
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
						'`found` when the entity exists, including when it has no articles right now. `not_found` when the id does not exist.',
				},
				query: { type: 'string' },
				edition: {
					type: 'object',
					properties: {
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				top: {
					type: 'object',
					nullable: true,
					description:
						'The top match; null when there was no topic or publisher match.',
					properties: {
						id: { type: 'string' },
						kind: {
							type: 'string',
							enum: ['topic', 'publisher', 'unknown'],
							description:
								'`topic` for an entity, section or place topic; `publisher` for an outlet; `unknown` when the kind is not known.',
						},
						type: {
							type: 'string',
							nullable: true,
							description:
								"Google News's own label, e.g. `Topic`, `Source` or `Search results`.",
						},
						name: { type: 'string' },
						iconUrl: { type: 'string', nullable: true },
					},
				},
				topics: {
					type: 'array',
					description:
						'Related topics the suggestion box listed. At most 50 are returned.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							path: { type: 'string' },
						},
					},
				},
			},
		},
	}),
};
export const googleNewsDefinitions: Record<string, () => unknown> = {
	'googleNews.Article': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: {
				type: 'string',
				description:
					'Headline as the record gives it; a trailing outlet suffix is removed when present.',
			},
			publishedAt: { type: 'string', nullable: true },
			datePrecision: {
				type: 'string',
				enum: ['second', 'day'],
				description:
					'`day` when the record only gives a date: midnight Pacific in the `en-US` edition. `second` otherwise.',
			},
			googleUrl: {
				type: 'string',
				nullable: true,
				description:
					'Google News link; null on topic, story, publisher and headline results.',
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'Publisher article URL. Null on search and top-stories results; use `articles/resolve` to get it.',
			},
			ampUrl: { type: 'string', nullable: true },
			image: {
				type: 'object',
				nullable: true,
				properties: {
					url: { type: 'string', nullable: true },
					width: { type: 'integer', nullable: true },
					height: { type: 'integer', nullable: true },
				},
			},
			source: { $ref: 'googleNews.Source' },
			authors: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						topicId: { type: 'string', nullable: true },
					},
				},
			},
			label: { type: 'string', nullable: true },
			storyId: { type: 'string', nullable: true },
			clusterHeadline: {
				type: 'string',
				nullable: true,
				description:
					'Short headline of the story cluster, when the record carries one.',
			},
			relatedArticles: {
				type: 'array',
				description:
					'Other outlets in the same story cluster. Empty on topic, story, publisher and headline results.',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						title: {
							type: 'string',
							description:
								'Headline as the record gives it; a trailing outlet suffix is removed when present.',
						},
						googleUrl: { type: 'string' },
						source: { $ref: 'googleNews.Source' },
					},
				},
			},
		},
	}),
	'googleNews.Publisher': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			tabs: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: {
							type: 'string',
							description:
								'Tab name as Google News displays it, e.g. `Latest` or `NFL`.',
						},
					},
				},
			},
		},
	}),
	'googleNews.Resolved': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			kind: {
				type: 'string',
				enum: ['topic', 'publisher', 'unknown'],
				description:
					'`topic` for an entity, section or place topic; `publisher` for an outlet; `unknown` when the kind is not known.',
			},
			name: { type: 'string', nullable: true },
			mid: {
				type: 'string',
				nullable: true,
				description:
					'Knowledge Graph MID decoded from a topic id. Compare it to the MID asked for to see whether a place name fell back to the U.S. topic.',
			},
			url: { type: 'string', nullable: true },
			matchedInput: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the result matches what was asked. False when a place name fell back to the U.S. topic, compared by id rather than by the local name; null when it cannot be compared (a section, a record with no name, or no suggestion match).',
			},
			iconUrl: { type: 'string', nullable: true },
		},
	}),
	'googleNews.Source': () => ({
		type: 'object',
		properties: {
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			publicationId: {
				type: 'string',
				nullable: true,
				description:
					'Stable publisher id from an article record; the input for the publisher endpoint.',
			},
			iconUrl: { type: 'string', nullable: true },
		},
	}),
};
