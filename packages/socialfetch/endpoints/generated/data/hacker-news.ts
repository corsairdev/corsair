// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const hackerNewsOperations: Record<string, () => unknown> = {
	'hackerNews.getCommentContext': () => ({
		vendorId: 'hackernews.comment.context.get',
		method: 'GET',
		path: '/v1/hackernews/comments/{id}/context',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'integer',
							minimum: 0,
							maximum: 9007199254740991,
							exclusiveMinimum: true,
						},
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Hacker News comment id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'not_comment'],
					description:
						'Whether the item was found as a comment, was missing, or exists but is not a comment.',
				},
				comment: { $ref: 'hackerNews.Comment', nullable: true },
				ancestors: {
					type: 'array',
					description:
						'Ancestor items from immediate parent up to (but not including) the story, nearest-parent first.',
					items: { $ref: 'hackerNews.Comment' },
				},
				story: {
					$ref: 'hackerNews.Comment',
					nullable: true,
					description:
						'Root story when reachable within the depth cap; otherwise null.',
				},
			},
		},
	}),
	'hackerNews.getItem': () => ({
		vendorId: 'hackernews.item.get',
		method: 'GET',
		path: '/v1/hackernews/items/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'integer',
							minimum: 0,
							maximum: 9007199254740991,
							exclusiveMinimum: true,
						},
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Hacker News item id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				item: { $ref: 'hackerNews.Comment', nullable: true },
			},
		},
	}),
	'hackerNews.getMaxItem': () => ({
		vendorId: 'hackernews.maxitem.get',
		method: 'GET',
		path: '/v1/hackernews/maxitem',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				maxItemId: { type: 'integer' },
				fetchedAt: { type: 'string' },
			},
		},
	}),
	'hackerNews.getStory': () => ({
		vendorId: 'hackernews.story.get',
		method: 'GET',
		path: '/v1/hackernews/stories/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'integer',
							minimum: 0,
							maximum: 9007199254740991,
							exclusiveMinimum: true,
						},
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Hacker News story id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'not_story'],
				},
				story: {
					type: 'object',
					nullable: true,
					description:
						'Story when lookupStatus is `found`; null when `not_found` or `not_story`.',
					properties: {
						id: { type: 'integer' },
						author: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						text: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						score: { type: 'integer', nullable: true },
						commentCount: { type: 'integer', nullable: true },
						childIds: { type: 'array', items: { type: 'integer' } },
						dead: { type: 'boolean' },
						deleted: { type: 'boolean' },
						itemUrl: { type: 'string' },
					},
				},
			},
		},
	}),
	'hackerNews.getStoryComments': () => ({
		vendorId: 'hackernews.story.comments.list',
		method: 'GET',
		path: '/v1/hackernews/stories/{id}/comments',
		fields: [
			['id', 'path', 'id'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'integer',
							minimum: 0,
							maximum: 9007199254740991,
							exclusiveMinimum: true,
						},
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Hacker News story id whose comment tree should be returned.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Maximum comment nodes to return in this page (1–100). Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque continuation cursor from a previous response. Omit for the first page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'not_story'],
				},
				story: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						commentCount: { type: 'integer', nullable: true },
						itemUrl: { type: 'string' },
					},
				},
				rootCommentIds: {
					type: 'array',
					description:
						'Top-level comment ids in ranked display order. Empty when the story has no comments or lookupStatus is not `found`.',
					items: { type: 'integer' },
				},
				comments: {
					type: 'array',
					description:
						"Comment nodes returned in this page. Reconstruct the tree using rootCommentIds and each node's childIds.",
					items: {
						type: 'object',
						description:
							'A single comment node in the discussion graph. Deleted/dead nodes keep their position with null content fields.',
						properties: {
							id: { type: 'integer' },
							parentId: { type: 'integer' },
							childIds: {
								type: 'array',
								description:
									'Child comment ids in ranked display order. Unresolved children may still appear here when traversal is incomplete.',
								items: { type: 'integer' },
							},
							author: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							text: {
								type: 'string',
								nullable: true,
								description:
									'Plain-text body when available (HTML stripped). Null for deleted/tombstone nodes.',
							},
							dead: { type: 'boolean' },
							deleted: { type: 'boolean' },
							itemUrl: { type: 'string' },
							labels: {
								type: 'object',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
								properties: {
									question: { type: 'boolean' },
									complaint: {
										type: 'boolean',
										description:
											'The author complains about a product, service, company, price or the content.',
									},
									purchaseIntent: {
										type: 'boolean',
										description:
											'The author wants or plans to buy, is choosing what to buy, or asks where or how to buy.',
									},
									sponsored: {
										type: 'boolean',
										description:
											'The text promotes or sells something: an ad, a paid partnership, an affiliate or shop link, a discount code or promotional spam.',
									},
									sentiment: {
										type: 'string',
										enum: ['positive', 'neutral', 'negative'],
									},
								},
							},
						},
					},
				},
				page: {
					type: 'object',
					nullable: true,
					description:
						'Pagination state when lookupStatus is `found`; null otherwise. `hasMore` is true while more comment nodes remain in the traversal.',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass in the next request when more pages exist; null on the last page.',
						},
					},
				},
				traversal: {
					type: 'object',
					nullable: true,
					description:
						'Traversal telemetry when lookupStatus is `found`; null otherwise. Continuation uses `page`, not this object.',
					properties: {
						returnedNodes: { type: 'integer' },
						discoveredNodes: {
							type: 'integer',
							description:
								'Total comment nodes discovered so far across this traversal snapshot.',
						},
						snapshotAt: {
							type: 'string',
							description:
								'ISO-8601 timestamp when this traversal snapshot began (first page).',
						},
					},
				},
			},
		},
	}),
	'hackerNews.getUpdates': () => ({
		vendorId: 'hackernews.updates.get',
		method: 'GET',
		path: '/v1/hackernews/updates',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				changedItemIds: { type: 'array', items: { type: 'integer' } },
				changedUsernames: { type: 'array', items: { type: 'string' } },
				fetchedAt: { type: 'string' },
			},
		},
	}),
	'hackerNews.getUserComments': () => ({
		vendorId: 'hackernews.user.comments.list',
		method: 'GET',
		path: '/v1/hackernews/users/{username}/comments',
		fields: [
			['username', 'path', 'username'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Hacker News username (case-sensitive).',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 49,
					description:
						'Zero-based page index (maximum 50 pages, up to 1,000 hits).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Hits per page (1–50). Default: 20. Prefer this over `pageSize`.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: {
					type: 'object',
					nullable: true,
					properties: {
						username: { type: 'string' },
						profileUrl: { type: 'string' },
					},
				},
				items: { type: 'array', items: { $ref: 'hackerNews.Comment' } },
				page: { $ref: 'hackerNews.Page', nullable: true },
			},
		},
	}),
	'hackerNews.getUserFavorites': () => ({
		vendorId: 'hackernews.user.favorites.list',
		method: 'GET',
		path: '/v1/hackernews/users/{username}/favorites',
		fields: [
			['username', 'path', 'username'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Hacker News username (case-sensitive).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'One-based HTML favorites page number. Default: 1. Each page bills 1 credit.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private_or_unavailable'],
					description:
						'Whether public favorites were found, the user/page was missing, or favorites are private/unavailable.',
				},
				user: {
					type: 'object',
					nullable: true,
					description:
						'User summary when favorites are public; null for not_found / private_or_unavailable.',
					properties: {
						username: { type: 'string' },
						profileUrl: { type: 'string' },
					},
				},
				items: { type: 'array', items: { $ref: 'hackerNews.Comment' } },
				page: {
					type: 'object',
					nullable: true,
					properties: {
						page: { type: 'integer' },
						returned: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: {
							type: 'integer',
							nullable: true,
							description:
								'Next page number when more pages exist; null on the last page.',
						},
						droppedCount: { type: 'integer' },
					},
				},
			},
		},
	}),
	'hackerNews.getUserProfile': () => ({
		vendorId: 'hackernews.user.get',
		method: 'GET',
		path: '/v1/hackernews/users/{username}',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Hacker News username (case-sensitive).',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					type: 'object',
					nullable: true,
					description:
						'Profile when lookupStatus is `found`; null when `not_found`.',
					properties: {
						username: { type: 'string' },
						createdAt: { type: 'string', nullable: true },
						karma: { type: 'integer', nullable: true },
						about: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
					},
				},
			},
		},
	}),
	'hackerNews.getUserSubmissions': () => ({
		vendorId: 'hackernews.user.submissions.list',
		method: 'GET',
		path: '/v1/hackernews/users/{username}/submissions',
		fields: [
			['username', 'path', 'username'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Hacker News username (case-sensitive).',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 49,
					description:
						'Zero-based page index (maximum 50 pages, up to 1,000 hits).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Hits per page (1–50). Default: 20. Prefer this over `pageSize`.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: {
					type: 'object',
					nullable: true,
					properties: {
						username: { type: 'string' },
						profileUrl: { type: 'string' },
					},
				},
				items: {
					type: 'array',
					description:
						'Non-comment submissions (stories, jobs, polls, …) newest-first.',
					items: { $ref: 'hackerNews.Comment' },
				},
				page: { $ref: 'hackerNews.Page', nullable: true },
			},
		},
	}),
	'hackerNews.listFeed': () => ({
		vendorId: 'hackernews.feed.list',
		method: 'GET',
		path: '/v1/hackernews/feeds/{feed}',
		fields: [
			['feed', 'path', 'feed'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				feed: {
					type: 'string',
					enum: ['top', 'new', 'best', 'ask', 'show', 'jobs'],
					description: 'Hacker News feed: top, new, best, ask, show, or jobs.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 49,
					description:
						'Zero-based page index (maximum 50 pages). Default: 0. Advance with `data.page.nextPage` when `hasMore` is true.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Items to hydrate per page (1–50). Default: 30. Prefer this over `pageSize`.',
				},
			},
			required: ['feed'],
		},
		output: {
			type: 'object',
			properties: {
				feed: {
					type: 'string',
					enum: ['top', 'new', 'best', 'ask', 'show', 'jobs'],
				},
				items: { type: 'array', items: { $ref: 'hackerNews.Comment' } },
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						pageSize: { type: 'integer' },
						returned: { type: 'integer' },
						totalIds: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
						droppedCount: {
							type: 'integer',
							description:
								'Ids in the window that could not be hydrated (deleted/missing).',
						},
					},
				},
			},
		},
	}),
	'hackerNews.listWhoIsHiring': () => ({
		vendorId: 'hackernews.jobs.who_is_hiring.list',
		method: 'GET',
		path: '/v1/hackernews/jobs/who-is-hiring',
		fields: [
			['month', 'query', 'month'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				month: {
					type: 'string',
					pattern: '^\\d{4}-(0[1-9]|1[0-2])$',
					description:
						'Calendar month (YYYY-MM) to pin a Who is Hiring thread. Default: latest thread.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 49,
					description: 'Zero-based page index of top-level hiring comments.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Job rows per page (1–50). Default: 20. Prefer this over `pageSize`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				thread: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						itemUrl: { type: 'string' },
					},
				},
				items: {
					type: 'array',
					items: {
						type: 'object',
						description:
							'Structured hiring row. Structured fields are best-effort; `text` is always the source of truth.',
						properties: {
							commentId: { type: 'integer' },
							author: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							company: { type: 'string', nullable: true },
							role: { type: 'string', nullable: true },
							location: { type: 'string', nullable: true },
							remote: { type: 'boolean', nullable: true },
							salary: { type: 'string', nullable: true },
							visa: { type: 'boolean', nullable: true },
							contact: { type: 'string', nullable: true },
							itemUrl: { type: 'string' },
						},
					},
				},
				page: { $ref: 'hackerNews.Page', nullable: true },
			},
		},
	}),
	'hackerNews.search': () => ({
		vendorId: 'hackernews.search.list',
		method: 'GET',
		path: '/v1/hackernews/search',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['dateRange', 'query', 'dateRange'],
			['createdAfter', 'query', 'createdAfter'],
			['createdBefore', 'query', 'createdBefore'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['frontPageOnly', 'query', 'frontPageOnly'],
			['searchStoryText', 'query', 'searchStoryText'],
			['searchAuthor', 'query', 'searchAuthor'],
			['prefix', 'query', 'prefix'],
			['typoTolerance', 'query', 'typoTolerance'],
			['author', 'query', 'author'],
			['domain', 'query', 'domain'],
			['url', 'query', 'url'],
			['minPoints', 'query', 'minPoints'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 512,
					description:
						'Full-text search query. Required unless `frontPageOnly`, `author`, `domain`, or `url` is set.',
				},
				type: {
					type: 'string',
					enum: [
						'all',
						'story',
						'comment',
						'ask_hn',
						'show_hn',
						'launch_hn',
						'job',
						'poll',
					],
					description:
						'Restrict search results to a Hacker News content type. `ask_hn`: Ask HN posts (questions to the community). `show_hn`: Show HN posts (projects/work being shared). `launch_hn`: Launch HN posts (YC-affiliated company launches). Default: `all`.',
				},
				sort: {
					type: 'string',
					enum: ['popularity', 'date'],
					description: 'Ranking mode. Default: `popularity`.',
				},
				dateRange: {
					type: 'string',
					enum: ['24h', 'week', 'month', 'year', 'all'],
					description: 'Creation-time window. Default: `all`.',
				},
				createdAfter: {
					type: 'string',
					description:
						'Only items created at or after this time, ISO 8601. With it, `dateRange` is ignored.',
				},
				createdBefore: {
					type: 'string',
					description:
						'Only items created before this time, ISO 8601. With it, `dateRange` is ignored.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 49,
					description:
						'Zero-based page index (maximum 50 pages, up to 1,000 hits).',
				},
				limit: {
					description:
						'Hits per page. Must be one of 10, 20, 30, 50. Default: 20. Prefer this over `pageSize`.',
					anyOf: [
						{ type: 'number', enum: [10] },
						{ type: 'number', enum: [20] },
						{ type: 'number', enum: [30] },
						{ type: 'number', enum: [50] },
					],
				},
				frontPageOnly: {
					type: 'boolean',
					description:
						'When true, restrict results to current front-page items. Allows omitting `query`.',
				},
				searchStoryText: {
					type: 'boolean',
					description:
						'Include story/comment text in searchable fields. Default: true. Set false to search title/URL only.',
				},
				searchAuthor: {
					type: 'boolean',
					description:
						'When true, include author username in the searchable fields.',
				},
				prefix: {
					type: 'boolean',
					description: 'When true, enable prefix matching for query tokens.',
				},
				typoTolerance: {
					type: 'boolean',
					description: 'Enable typo tolerance. Default: true.',
				},
				author: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Restrict results to items by this Hacker News username.',
				},
				domain: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'Restrict search to story URLs matching this domain (e.g. example.com). Can omit `query`.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Restrict search to story URLs matching this URL substring. Can omit `query`.',
				},
				minPoints: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 1000000,
					description: 'Minimum points/score filter.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					nullable: true,
					description:
						'Search query evaluated for this response, or null for front-page-only.',
				},
				hits: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							type: {
								type: 'string',
								enum: ['story', 'comment', 'poll', 'job', 'pollopt', 'unknown'],
							},
							author: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							score: { type: 'integer', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							storyId: { type: 'integer', nullable: true },
							parentId: { type: 'integer', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							itemUrl: { type: 'string' },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						pageSize: { type: 'integer' },
						returned: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
						totalHits: { type: 'integer' },
						totalHitsExact: {
							type: 'boolean',
							description:
								'Whether totalHits is exhaustive. When false, treat totalHits as an estimate.',
						},
						maxAccessibleHits: {
							type: 'integer',
							description:
								'Hard upper bound on pageable hits from the search index (typically 1000).',
						},
					},
				},
			},
		},
	}),
};
export const hackerNewsDefinitions: Record<string, () => unknown> = {
	'hackerNews.Comment': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			type: {
				type: 'string',
				enum: ['story', 'comment', 'job', 'poll', 'pollopt', 'unknown'],
			},
			author: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			score: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			parentId: { type: 'integer', nullable: true },
			childIds: {
				type: 'array',
				description:
					'Child item ids in ranked display order when present. Some list endpoints omit children and return an empty array.',
				items: { type: 'integer' },
			},
			dead: {
				type: 'boolean',
				description:
					'Whether the item is marked dead. Some list endpoints omit this signal and return false.',
			},
			deleted: {
				type: 'boolean',
				description:
					'Whether the item is marked deleted. Some list endpoints omit this signal and return false.',
			},
			itemUrl: { type: 'string' },
		},
	}),
	'hackerNews.Page': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			pageSize: { type: 'integer' },
			returned: { type: 'integer' },
			hasMore: {
				type: 'boolean',
				description:
					'True when another page is available within the accessible window.',
			},
			nextPage: { type: 'integer', nullable: true },
		},
	}),
};
