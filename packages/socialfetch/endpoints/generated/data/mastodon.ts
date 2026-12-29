// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const mastodonOperations: Record<string, () => unknown> = {
	'mastodon.getHashtag': () => ({
		vendorId: 'mastodon.hashtag.get',
		method: 'GET',
		path: '/v1/mastodon/hashtags/{tag}',
		fields: [
			['tag', 'path', 'tag'],
			['host', 'query', 'host'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					description:
						'Hashtag name without the `#`, e.g. `photography`. Letters of any script are allowed; the server folds case and accents.',
				},
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
			},
			required: ['host', 'tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				hashtag: { $ref: 'mastodon.Hashtag', nullable: true },
			},
		},
	}),
	'mastodon.getPost': () => ({
		vendorId: 'mastodon.post.get',
		method: 'GET',
		path: '/v1/mastodon/posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'Public URL of a post, e.g. `https://mastodon.social/@Gargron/117555039933723776`. The server in the URL is the server asked, because post ids belong to a server.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				post: { $ref: 'mastodon.Post', nullable: true },
			},
		},
	}),
	'mastodon.getPostContext': () => ({
		vendorId: 'mastodon.post.context.get',
		method: 'GET',
		path: '/v1/mastodon/posts/context',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'Public URL of a post, e.g. `https://mastodon.social/@Gargron/117555039933723776`. The server in the URL is the server asked, because post ids belong to a server.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				ancestors: { type: 'array', items: { $ref: 'mastodon.Post' } },
				descendants: {
					type: 'array',
					description:
						'Replies in thread order. Without a login, servers return at most 60.',
					items: { $ref: 'mastodon.Post' },
				},
			},
		},
	}),
	'mastodon.getPostsBatch': () => ({
		vendorId: 'mastodon.posts.batch.get',
		method: 'GET',
		path: '/v1/mastodon/posts/batch',
		fields: [
			['host', 'query', 'host'],
			['ids', 'query', 'ids', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				ids: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 20,
							items: { anyOf: [{ type: 'string' }, { type: 'integer' }] },
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Comma-separated post ids on `host`, 1 to 20. Ids belong to that server.',
				},
			},
			required: ['host', 'ids'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				posts: { type: 'array', items: { $ref: 'mastodon.Post' } },
				missingIds: {
					type: 'array',
					description:
						'Requested ids the server did not return: deleted, not public, or never existed.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'mastodon.getProfile': () => ({
		vendorId: 'mastodon.profile.get',
		method: 'GET',
		path: '/v1/mastodon/profiles/{handle}',
		fields: [
			['handle', 'path', 'handle'],
			['include', 'query', 'include'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'Account handle with its home server, e.g. `Gargron@mastodon.social`. A leading `acct:` or `@`, or a profile URL (`https://mastodon.social/@Gargron`, `https://mastodon.social/web/@Gargron`) is also accepted.',
				},
				include: {
					type: 'string',
					enum: ['featuredTags'],
					description:
						'`featuredTags` also returns the hashtags the account features.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				profile: { $ref: 'mastodon.Author', nullable: true },
				featuredTags: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							url: { type: 'string', nullable: true },
							posts: { type: 'integer', nullable: true },
							lastPostDate: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'mastodon.getProfilesBatch': () => ({
		vendorId: 'mastodon.profiles.batch.get',
		method: 'GET',
		path: '/v1/mastodon/profiles/batch',
		fields: [
			['host', 'query', 'host'],
			['ids', 'query', 'ids', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				ids: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 40,
							items: { anyOf: [{ type: 'string' }, { type: 'integer' }] },
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Comma-separated account ids on `host`, 1 to 40. Ids belong to that server.',
				},
			},
			required: ['host', 'ids'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				accounts: {
					type: 'array',
					description:
						'Accounts the server returned, in the order it returned them.',
					items: { $ref: 'mastodon.Author' },
				},
				missingIds: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
	'mastodon.getServer': () => ({
		vendorId: 'mastodon.server.get',
		method: 'GET',
		path: '/v1/mastodon/servers/{host}',
		fields: [
			['host', 'path', 'host'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				include: {
					anyOf: [
						{
							type: 'array',
							maxItems: 2,
							items: { type: 'string', enum: ['rules', 'about'] },
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						"Comma-separated extras: `rules` (the server's rules) and `about` (its long description).",
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Server software when known (`mastodon`, `pleroma`, `akkoma`, `hometown`, `kmyblue`, ...), else null.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				server: {
					type: 'object',
					nullable: true,
					description:
						"The server's profile when `lookupStatus` is `found`; otherwise null.",
					properties: {
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						version: { type: 'string', nullable: true },
						softwareVersion: { type: 'string', nullable: true },
						sourceUrl: { type: 'string', nullable: true },
						languages: { type: 'array', items: { type: 'string' } },
						thumbnail: {
							type: 'object',
							nullable: true,
							properties: {
								url: { type: 'string', nullable: true },
								blurhash: { type: 'string', nullable: true },
							},
						},
						icons: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									src: { type: 'string' },
									size: { type: 'string', nullable: true },
								},
							},
						},
						registrations: {
							type: 'object',
							properties: {
								open: { type: 'boolean', nullable: true },
								approvalRequired: { type: 'boolean', nullable: true },
								reasonRequired: { type: 'boolean', nullable: true },
								minAge: { type: 'integer', nullable: true },
								messageHtml: { type: 'string', nullable: true },
							},
						},
						contactAccount: {
							$ref: 'mastodon.Author',
							nullable: true,
							description:
								"The operator's public contact account. The contact email is never returned.",
						},
						limits: {
							type: 'object',
							properties: {
								postCharacters: { type: 'integer', nullable: true },
								mediaPerPost: { type: 'integer', nullable: true },
								pollOptions: { type: 'integer', nullable: true },
								imageBytes: { type: 'integer', nullable: true },
								videoBytes: { type: 'integer', nullable: true },
								featuredTags: { type: 'integer', nullable: true },
							},
						},
						stats: {
							type: 'object',
							properties: {
								users: { type: 'integer', nullable: true },
								posts: { type: 'integer', nullable: true },
								knownDomains: { type: 'integer', nullable: true },
								activeUsersMonth: { type: 'integer', nullable: true },
							},
						},
						links: {
							type: 'object',
							properties: {
								about: { type: 'string', nullable: true },
								privacyPolicy: { type: 'string', nullable: true },
								termsOfService: { type: 'string', nullable: true },
								status: { type: 'string', nullable: true },
								donation: { type: 'string', nullable: true },
							},
						},
						features: {
							type: 'object',
							properties: {
								translation: { type: 'boolean', nullable: true },
								search: { type: 'boolean', nullable: true },
								limitedFederation: { type: 'boolean', nullable: true },
							},
						},
						access: {
							type: 'object',
							nullable: true,
							description:
								'Who may read the public timelines without a login. Null on servers older than Mastodon 4.5.',
							properties: {
								liveFeeds: { $ref: 'mastodon.LiveFeed' },
								hashtagFeeds: { $ref: 'mastodon.LiveFeed' },
								trendingLinkFeeds: { $ref: 'mastodon.LiveFeed' },
							},
						},
						rules: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									text: { type: 'string' },
									hint: { type: 'string', nullable: true },
								},
							},
						},
						aboutHtml: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'mastodon.listDirectory': () => ({
		vendorId: 'mastodon.directory.list',
		method: 'GET',
		path: '/v1/mastodon/directory',
		fields: [
			['host', 'query', 'host'],
			['order', 'query', 'order'],
			['scope', 'query', 'scope'],
			['cursor', 'query', 'cursor'],
			['offset', 'query', 'offset'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				order: {
					type: 'string',
					enum: ['active', 'new'],
					description:
						'`active` (default) most recently active first, `new` newest first.',
				},
				scope: {
					type: 'string',
					enum: ['all', 'local'],
					description:
						"`all` (default) or `local` for the server's own accounts only.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response (a plain number is taken as an offset). The list is ordered live, so a row can appear on two pages; remove repeats by `id`, `name` or `url`.',
				},
				offset: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Items to skip, as an offset. Prefer `cursor` for the next page. Default: 0.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 80,
					description: 'Items per page, 1 to 80. Default: 40.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				accounts: { type: 'array', items: { $ref: 'mastodon.Author' } },
				page: { $ref: 'mastodon.Page' },
			},
		},
	}),
	'mastodon.listHashtagTimeline': () => ({
		vendorId: 'mastodon.timeline.hashtag.list',
		method: 'GET',
		path: '/v1/mastodon/timelines/hashtags/{tag}',
		fields: [
			['tag', 'path', 'tag'],
			['host', 'query', 'host'],
			['scope', 'query', 'scope'],
			['mediaOnly', 'query', 'mediaOnly'],
			['any', 'query', 'any', 'comma'],
			['all', 'query', 'all', 'comma'],
			['none', 'query', 'none', 'comma'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					description:
						'Hashtag name without the `#`, e.g. `photography`. Letters of any script are allowed; the server folds case and accents.',
				},
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				scope: {
					type: 'string',
					enum: ['all', 'local', 'remote'],
					description:
						"`all` (default) is everything the server has seen, `local` only the server's own accounts, `remote` only accounts from other servers.",
				},
				mediaOnly: {
					type: 'boolean',
					description: 'Only posts with media attachments.',
				},
				any: {
					anyOf: [
						{
							type: 'array',
							maxItems: 4,
							items: { type: 'string', minLength: 1, maxLength: 101 },
						},
						{ type: 'string', minLength: 1 },
					],
					description: 'Also match any of these hashtags (comma-separated).',
				},
				all: {
					anyOf: [
						{
							type: 'array',
							maxItems: 4,
							items: { type: 'string', minLength: 1, maxLength: 101 },
						},
						{ type: 'string', minLength: 1 },
					],
					description: 'Also require all of these hashtags (comma-separated).',
				},
				none: {
					anyOf: [
						{
							type: 'array',
							maxItems: 4,
							items: { type: 'string', minLength: 1, maxLength: 101 },
						},
						{ type: 'string', minLength: 1 },
					],
					description: 'Exclude posts with these hashtags (comma-separated).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 40,
					description: 'Items per page, 1 to 40. Default: 20.',
				},
			},
			required: ['host', 'tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				tag: { type: 'string' },
				declaredAccess: {
					$ref: 'mastodon.DeclaredAccess',
					nullable: true,
					description:
						"Filled when the feed is closed: the operator's setting for this feed (Mastodon 4.5 and later), so you can see which switch applies. Otherwise null.",
				},
				posts: {
					type: 'array',
					description:
						"Newest first. Posts reach a server through its users' follows, so the same tag gives different posts on different servers.",
					items: { $ref: 'mastodon.Post' },
				},
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listPostEdits': () => ({
		vendorId: 'mastodon.post.edits.list',
		method: 'GET',
		path: '/v1/mastodon/posts/edits',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'Public URL of a post, e.g. `https://mastodon.social/@Gargron/117555039933723776`. The server in the URL is the server asked, because post ids belong to a server.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				edits: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							createdAt: { type: 'string', nullable: true },
							contentHtml: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							contentWarning: { type: 'string', nullable: true },
							isSensitive: { type: 'boolean' },
							author: { $ref: 'mastodon.Author', nullable: true },
							media: { type: 'array', items: { $ref: 'mastodon.Media' } },
							poll: { $ref: 'mastodon.Poll', nullable: true },
							emojis: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										shortcode: { type: 'string' },
										url: { type: 'string', nullable: true },
										staticUrl: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'mastodon.listPostReactions': () => ({
		vendorId: 'mastodon.post.reactions.list',
		method: 'GET',
		path: '/v1/mastodon/posts/reactions',
		fields: [
			['url', 'query', 'url'],
			['kind', 'query', 'kind'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'Public URL of a post, e.g. `https://mastodon.social/@Gargron/117555039933723776`. The server in the URL is the server asked, because post ids belong to a server.',
				},
				kind: {
					type: 'string',
					enum: ['boosts', 'favourites'],
					description:
						'`boosts` lists who boosted the post, `favourites` who favourited it.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 80,
					description: 'Items per page, 1 to 80. Default: 40.',
				},
			},
			required: ['kind', 'url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				kind: { type: 'string', enum: ['boosts', 'favourites'] },
				accounts: {
					type: 'array',
					description:
						"Accounts the server lists. The list is a subset of the post's counters: servers only list accounts they know.",
					items: { $ref: 'mastodon.Author' },
				},
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listProfileCollections': () => ({
		vendorId: 'mastodon.profile.collections.list',
		method: 'GET',
		path: '/v1/mastodon/profiles/{handle}/collections',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'Account handle with its home server, e.g. `Gargron@mastodon.social`. A leading `acct:` or `@`, or a profile URL (`https://mastodon.social/@Gargron`, `https://mastodon.social/web/@Gargron`) is also accepted.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				profile: { $ref: 'mastodon.Profile', nullable: true },
				collections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							description: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							hashtag: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
							url: { type: 'string', nullable: true },
							uri: { type: 'string', nullable: true },
							isLocal: { type: 'boolean', nullable: true },
							isDiscoverable: { type: 'boolean', nullable: true },
							isSensitive: { type: 'boolean', nullable: true },
							itemCount: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							items: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										state: { type: 'string', nullable: true },
										accountId: { type: 'string', nullable: true },
										createdAt: { type: 'string', nullable: true },
										account: { $ref: 'mastodon.Author', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'mastodon.listProfileFollowers': () => ({
		vendorId: 'mastodon.profile.followers.list',
		method: 'GET',
		path: '/v1/mastodon/profiles/{handle}/followers',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'Account handle with its home server, e.g. `Gargron@mastodon.social`. A leading `acct:` or `@`, or a profile URL (`https://mastodon.social/@Gargron`, `https://mastodon.social/web/@Gargron`) is also accepted.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 80,
					description: 'Items per page, 1 to 80. Default: 40.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				profile: { $ref: 'mastodon.Profile', nullable: true },
				isHidden: {
					type: 'boolean',
					description:
						'True when the owner hides the list (`hide_collections`). The list is then empty although the counts are not.',
				},
				accounts: { type: 'array', items: { $ref: 'mastodon.Author' } },
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listProfileFollowing': () => ({
		vendorId: 'mastodon.profile.following.list',
		method: 'GET',
		path: '/v1/mastodon/profiles/{handle}/following',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'Account handle with its home server, e.g. `Gargron@mastodon.social`. A leading `acct:` or `@`, or a profile URL (`https://mastodon.social/@Gargron`, `https://mastodon.social/web/@Gargron`) is also accepted.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 80,
					description: 'Items per page, 1 to 80. Default: 40.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				profile: { $ref: 'mastodon.Profile', nullable: true },
				isHidden: {
					type: 'boolean',
					description:
						'True when the owner hides the list (`hide_collections`). The list is then empty although the counts are not.',
				},
				accounts: { type: 'array', items: { $ref: 'mastodon.Author' } },
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listProfilePosts': () => ({
		vendorId: 'mastodon.profile.posts.list',
		method: 'GET',
		path: '/v1/mastodon/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['filter', 'query', 'filter'],
			['tag', 'query', 'tag'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'Account handle with its home server, e.g. `Gargron@mastodon.social`. A leading `acct:` or `@`, or a profile URL (`https://mastodon.social/@Gargron`, `https://mastodon.social/web/@Gargron`) is also accepted.',
				},
				filter: {
					type: 'string',
					enum: ['all', 'original', 'media', 'pinned'],
					description:
						'`all` (default) includes replies and boosts, `original` leaves them out, `media` keeps posts with media, `pinned` returns the pinned posts.',
				},
				tag: {
					type: 'string',
					description:
						'Hashtag name without the `#`, e.g. `photography`. Letters of any script are allowed; the server folds case and accents.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 40,
					description: 'Items per page, 1 to 40. Default: 20.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				profile: { $ref: 'mastodon.Profile', nullable: true },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							host: { type: 'string' },
							url: { type: 'string', nullable: true },
							uri: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							contentHtml: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							contentWarning: { type: 'string', nullable: true },
							isSensitive: { type: 'boolean' },
							visibility: { type: 'string', nullable: true },
							author: { $ref: 'mastodon.Author' },
							replyTo: {
								type: 'object',
								nullable: true,
								properties: {
									postId: { type: 'string', nullable: true },
									accountId: { type: 'string', nullable: true },
								},
							},
							stats: { $ref: 'mastodon.Stat' },
							media: { type: 'array', items: { $ref: 'mastodon.Media' } },
							hashtags: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										url: { type: 'string', nullable: true },
									},
								},
							},
							mentions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										handle: { type: 'string' },
										username: { type: 'string' },
										url: { type: 'string', nullable: true },
									},
								},
							},
							emojis: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										shortcode: { type: 'string' },
										url: { type: 'string', nullable: true },
										staticUrl: { type: 'string', nullable: true },
									},
								},
							},
							card: { $ref: 'mastodon.Card', nullable: true },
							poll: { $ref: 'mastodon.Poll', nullable: true },
							app: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string' },
									website: { type: 'string', nullable: true },
								},
							},
							isBoost: { type: 'boolean' },
							boostOf: { $ref: 'mastodon.BoostOf', nullable: true },
							quote: { $ref: 'mastodon.Quote', nullable: true },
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
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listPublicTimeline': () => ({
		vendorId: 'mastodon.timeline.public.list',
		method: 'GET',
		path: '/v1/mastodon/timelines/public',
		fields: [
			['host', 'query', 'host'],
			['scope', 'query', 'scope'],
			['mediaOnly', 'query', 'mediaOnly'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				scope: {
					type: 'string',
					enum: ['all', 'local', 'remote'],
					description:
						"`all` (default) is everything the server has seen, `local` only the server's own accounts, `remote` only accounts from other servers.",
				},
				mediaOnly: {
					type: 'boolean',
					description: 'Only posts with media attachments.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 40,
					description: 'Items per page, 1 to 40. Default: 20.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				declaredAccess: {
					$ref: 'mastodon.DeclaredAccess',
					nullable: true,
					description:
						"Filled when the feed is closed: the operator's setting for this feed (Mastodon 4.5 and later), so you can see which switch applies. Otherwise null.",
				},
				posts: { type: 'array', items: { $ref: 'mastodon.Post' } },
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listServerActivity': () => ({
		vendorId: 'mastodon.server.activity.list',
		method: 'GET',
		path: '/v1/mastodon/servers/{host}/activity',
		fields: [['host', 'path', 'host']],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				weeks: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							weekStart: {
								type: 'string',
								description:
									'Start of the week, `YYYY-MM-DD` (UTC). Weeks are counted back from the request time, so the first entry is the week in progress.',
							},
							posts: { type: 'integer' },
							activeUsers: { type: 'integer' },
							registrations: { type: 'integer' },
						},
					},
				},
			},
		},
	}),
	'mastodon.listServerBlocks': () => ({
		vendorId: 'mastodon.server.blocks.list',
		method: 'GET',
		path: '/v1/mastodon/servers/{host}/blocks',
		fields: [['host', 'path', 'host']],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				blocks: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							domain: {
								type: 'string',
								description:
									'Blocked domain; may be partly starred where the operator hides it.',
							},
							digest: { type: 'string', nullable: true },
							severity: { type: 'string', nullable: true },
							comment: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'mastodon.listServerEmojis': () => ({
		vendorId: 'mastodon.server.emojis.list',
		method: 'GET',
		path: '/v1/mastodon/servers/{host}/emojis',
		fields: [
			['host', 'path', 'host'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1 to 1000. Default: 200.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				totalEmojis: { type: 'integer' },
				emojis: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							shortcode: { type: 'string' },
							url: { type: 'string', nullable: true },
							staticUrl: { type: 'string', nullable: true },
							category: { type: 'string', nullable: true },
							visibleInPicker: { type: 'boolean', nullable: true },
						},
					},
				},
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listServerPeers': () => ({
		vendorId: 'mastodon.server.peers.list',
		method: 'GET',
		path: '/v1/mastodon/servers/{host}/peers',
		fields: [
			['host', 'path', 'host'],
			['q', 'query', 'q'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				q: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only domains containing this text.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1 to 1000. Default: 100.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				query: { type: 'string', nullable: true },
				totalPeers: { type: 'integer', nullable: true },
				peers: {
					type: 'array',
					description:
						'Domains the server has seen. Includes dead domains and servers running other software.',
					items: { type: 'string' },
				},
				page: { $ref: 'mastodon.Page2' },
			},
		},
	}),
	'mastodon.listTrendingHashtags': () => ({
		vendorId: 'mastodon.trends.hashtags.list',
		method: 'GET',
		path: '/v1/mastodon/trends/hashtags',
		fields: [
			['host', 'query', 'host'],
			['cursor', 'query', 'cursor'],
			['offset', 'query', 'offset'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response (a plain number is taken as an offset). The list is ordered live, so a row can appear on two pages; remove repeats by `id`, `name` or `url`.',
				},
				offset: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Items to skip, as an offset. Prefer `cursor` for the next page. Default: 0.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description: 'Items per page, 1 to 20. Default: 20.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				hashtags: { type: 'array', items: { $ref: 'mastodon.Hashtag' } },
				page: { $ref: 'mastodon.Page' },
			},
		},
	}),
	'mastodon.listTrendingLinks': () => ({
		vendorId: 'mastodon.trends.links.list',
		method: 'GET',
		path: '/v1/mastodon/trends/links',
		fields: [
			['host', 'query', 'host'],
			['cursor', 'query', 'cursor'],
			['offset', 'query', 'offset'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response (a plain number is taken as an offset). The list is ordered live, so a row can appear on two pages; remove repeats by `id`, `name` or `url`.',
				},
				offset: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Items to skip, as an offset. Prefer `cursor` for the next page. Default: 0.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description: 'Items per page, 1 to 20. Default: 20.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				links: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
							providerName: { type: 'string', nullable: true },
							providerUrl: { type: 'string', nullable: true },
							authors: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
									},
								},
							},
							publishedAt: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							image: { $ref: 'mastodon.Image', nullable: true },
							history: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										date: { type: 'string' },
										uses: { type: 'integer' },
										accounts: { type: 'integer' },
									},
								},
							},
						},
					},
				},
				page: { $ref: 'mastodon.Page' },
			},
		},
	}),
	'mastodon.listTrendingPosts': () => ({
		vendorId: 'mastodon.trends.posts.list',
		method: 'GET',
		path: '/v1/mastodon/trends/posts',
		fields: [
			['host', 'query', 'host'],
			['cursor', 'query', 'cursor'],
			['offset', 'query', 'offset'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response (a plain number is taken as an offset). The list is ordered live, so a row can appear on two pages; remove repeats by `id`, `name` or `url`.',
				},
				offset: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Items to skip, as an offset. Prefer `cursor` for the next page. Default: 0.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 40,
					description: 'Items per page, 1 to 40. Default: 20.',
				},
			},
			required: ['host'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				posts: { type: 'array', items: { $ref: 'mastodon.Post' } },
				page: { $ref: 'mastodon.Page' },
			},
		},
	}),
	'mastodon.search': () => ({
		vendorId: 'mastodon.search.get',
		method: 'GET',
		path: '/v1/mastodon/search',
		fields: [
			['host', 'query', 'host'],
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				host: {
					type: 'string',
					description:
						'The Mastodon server to ask, e.g. `mastodon.social`. A server URL is also accepted. The server you name is the one that answers.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Search text.',
				},
				type: {
					type: 'string',
					enum: ['accounts', 'hashtags', 'posts'],
					description:
						'What to search. Omit for accounts and hashtags. `posts` works only on servers whose software allows searching posts without a login (Pleroma, Akkoma and some others); Mastodon itself does not.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 40,
					description: 'Items per page, 1 to 40. Default: 20.',
				},
			},
			required: ['host', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: [
						'found',
						'not_found',
						'restricted',
						'unsupported',
						'not_compatible',
					],
					description:
						'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
				},
				host: { type: 'string' },
				software: {
					type: 'string',
					nullable: true,
					description:
						'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
				},
				reason: {
					$ref: 'mastodon.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				query: { type: 'string' },
				type: {
					type: 'string',
					nullable: true,
					enum: ['accounts', 'hashtags', 'posts', null],
				},
				accounts: { type: 'array', items: { $ref: 'mastodon.Author' } },
				hashtags: { type: 'array', items: { $ref: 'mastodon.Hashtag' } },
				posts: { type: 'array', items: { $ref: 'mastodon.Post' } },
			},
		},
	}),
};
export const mastodonDefinitions: Record<string, () => unknown> = {
	'mastodon.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			host: { type: 'string' },
			handle: { type: 'string' },
			username: { type: 'string' },
			url: { type: 'string', nullable: true },
			actorUri: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			bioHtml: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			avatar: { $ref: 'mastodon.Avatar' },
			header: { $ref: 'mastodon.Avatar' },
			createdAt: { type: 'string', nullable: true },
			lastPostDate: { type: 'string', nullable: true },
			stats: {
				type: 'object',
				properties: {
					followers: { type: 'integer', nullable: true },
					following: { type: 'integer', nullable: true },
					posts: { type: 'integer', nullable: true },
				},
			},
			isBot: { type: 'boolean' },
			isGroup: { type: 'boolean' },
			isLocked: {
				type: 'boolean',
				description:
					'Follow requests need approval. Public posts are still public.',
			},
			isLimited: { type: 'boolean' },
			isSuspended: { type: 'boolean' },
			isDiscoverable: {
				type: 'boolean',
				nullable: true,
				description:
					"The owner's opt-in to the profile directory and recommendations. null on servers that do not report it.",
			},
			isIndexable: {
				type: 'boolean',
				nullable: true,
				description:
					"The owner's opt-in to search engines indexing public posts. null when not reported.",
			},
			noIndex: {
				type: 'boolean',
				nullable: true,
				description:
					'The owner asks search engines to skip the profile. null when not reported.',
			},
			hidesNetwork: {
				type: 'boolean',
				nullable: true,
				description:
					'The owner hides the follower and following lists. null when not reported.',
			},
			movedTo: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					handle: { type: 'string' },
					url: { type: 'string', nullable: true },
					displayName: { type: 'string', nullable: true },
				},
			},
			fields: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						valueHtml: { type: 'string' },
						value: { type: 'string' },
						verifiedAt: { type: 'string', nullable: true },
					},
				},
			},
			emojis: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						shortcode: { type: 'string' },
						url: { type: 'string', nullable: true },
						staticUrl: { type: 'string', nullable: true },
					},
				},
			},
			roles: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', nullable: true },
						name: { type: 'string' },
						color: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'mastodon.Avatar': () => ({
		type: 'object',
		properties: {
			url: { type: 'string', nullable: true },
			staticUrl: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
		},
	}),
	'mastodon.BoostOf': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			host: { type: 'string' },
			url: { type: 'string', nullable: true },
			uri: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			contentHtml: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			contentWarning: { type: 'string', nullable: true },
			isSensitive: { type: 'boolean' },
			visibility: { type: 'string', nullable: true },
			author: { $ref: 'mastodon.Author' },
			replyTo: {
				type: 'object',
				nullable: true,
				properties: {
					postId: { type: 'string', nullable: true },
					accountId: { type: 'string', nullable: true },
				},
			},
			stats: { $ref: 'mastodon.Stat' },
			media: { type: 'array', items: { $ref: 'mastodon.Media' } },
			hashtags: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
			},
			mentions: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						handle: { type: 'string' },
						username: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
			},
			emojis: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						shortcode: { type: 'string' },
						url: { type: 'string', nullable: true },
						staticUrl: { type: 'string', nullable: true },
					},
				},
			},
			card: { $ref: 'mastodon.Card', nullable: true },
			poll: { $ref: 'mastodon.Poll', nullable: true },
			app: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string' },
					website: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'mastodon.Card': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			providerName: { type: 'string', nullable: true },
			providerUrl: { type: 'string', nullable: true },
			authors: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
			},
			publishedAt: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			image: { $ref: 'mastodon.Image', nullable: true },
		},
	}),
	'mastodon.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: [
					'found',
					'not_found',
					'restricted',
					'unsupported',
					'not_compatible',
				],
				description:
					'`found`, `not_found`, `restricted` (login required or closed), `unsupported` (this server does not offer it) or `not_compatible` (the host is not a Mastodon-compatible server). See `reason`.',
			},
			host: { type: 'string' },
			software: {
				type: 'string',
				nullable: true,
				description:
					'Only on a `not_compatible` result (and always on the server endpoint): the software the host runs, from its NodeInfo, e.g. `misskey` or `lemmy`; null when it does not say. Absent otherwise.',
			},
			reason: {
				$ref: 'mastodon.Reason',
				nullable: true,
				description:
					'Why `lookupStatus` is not `found`, or null when it is `found`.',
			},
			profile: { $ref: 'mastodon.Profile', nullable: true },
			isHidden: {
				type: 'boolean',
				description:
					'True when the owner hides the list (`hide_collections`). The list is then empty although the counts are not.',
			},
			accounts: { type: 'array', items: { $ref: 'mastodon.Author' } },
			page: { $ref: 'mastodon.Page2' },
		},
	}),
	'mastodon.DeclaredAccess': () => ({
		type: 'object',
		properties: {
			local: { type: 'string', enum: ['public', 'authenticated', 'disabled'] },
			remote: { type: 'string', enum: ['public', 'authenticated', 'disabled'] },
		},
	}),
	'mastodon.Hashtag': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			url: { type: 'string', nullable: true },
			history: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						date: { type: 'string' },
						uses: { type: 'integer' },
						accounts: { type: 'integer' },
					},
				},
			},
		},
	}),
	'mastodon.Image': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			description: { type: 'string', nullable: true },
			blurhash: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
		},
	}),
	'mastodon.LiveFeed': () => ({
		type: 'object',
		properties: {
			local: {
				type: 'string',
				enum: ['public', 'authenticated', 'disabled'],
				description:
					'`public` anyone, `authenticated` login required, `disabled` switched off.',
			},
			remote: {
				type: 'string',
				enum: ['public', 'authenticated', 'disabled'],
				description:
					'`public` anyone, `authenticated` login required, `disabled` switched off.',
			},
		},
	}),
	'mastodon.Media': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			type: {
				type: 'string',
				enum: ['image', 'video', 'gifv', 'audio', 'unknown'],
			},
			url: { type: 'string', nullable: true },
			previewUrl: { type: 'string', nullable: true },
			originUrl: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			blurhash: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			durationSeconds: { type: 'number', nullable: true },
			focus: {
				type: 'object',
				nullable: true,
				properties: { x: { type: 'number' }, y: { type: 'number' } },
			},
		},
	}),
	'mastodon.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'The way to the next page: pass it as `cursor`; null on the last page.',
			},
			nextOffset: {
				type: 'integer',
				nullable: true,
				description:
					'Offset to pass as `offset`; null on the last page. Prefer `nextCursor`.',
			},
		},
	}),
	'mastodon.Page2': () => ({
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
	'mastodon.Poll': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			expiresAt: { type: 'string', nullable: true },
			expired: { type: 'boolean' },
			multiple: { type: 'boolean' },
			votes: { type: 'integer', nullable: true },
			voters: {
				type: 'integer',
				nullable: true,
				description:
					'Distinct voters, or null when the server does not count them.',
			},
			options: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						title: { type: 'string' },
						votes: { type: 'integer', nullable: true },
					},
				},
			},
			emojis: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						shortcode: { type: 'string' },
						url: { type: 'string', nullable: true },
						staticUrl: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'mastodon.Post': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			host: { type: 'string' },
			url: { type: 'string', nullable: true },
			uri: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			contentHtml: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			contentWarning: { type: 'string', nullable: true },
			isSensitive: { type: 'boolean' },
			visibility: { type: 'string', nullable: true },
			author: { $ref: 'mastodon.Author' },
			replyTo: {
				type: 'object',
				nullable: true,
				properties: {
					postId: { type: 'string', nullable: true },
					accountId: { type: 'string', nullable: true },
				},
			},
			stats: { $ref: 'mastodon.Stat' },
			media: { type: 'array', items: { $ref: 'mastodon.Media' } },
			hashtags: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
			},
			mentions: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						handle: { type: 'string' },
						username: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
			},
			emojis: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						shortcode: { type: 'string' },
						url: { type: 'string', nullable: true },
						staticUrl: { type: 'string', nullable: true },
					},
				},
			},
			card: { $ref: 'mastodon.Card', nullable: true },
			poll: { $ref: 'mastodon.Poll', nullable: true },
			app: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string' },
					website: { type: 'string', nullable: true },
				},
			},
			isBoost: { type: 'boolean' },
			boostOf: { $ref: 'mastodon.BoostOf', nullable: true },
			quote: { $ref: 'mastodon.Quote', nullable: true },
		},
	}),
	'mastodon.Profile': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			host: { type: 'string' },
			handle: { type: 'string' },
			url: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
		},
	}),
	'mastodon.Quote': () => ({
		type: 'object',
		properties: {
			state: { type: 'string', nullable: true },
			post: { $ref: 'mastodon.BoostOf', nullable: true },
		},
	}),
	'mastodon.Reason': () => ({
		type: 'object',
		properties: {
			code: {
				type: 'string',
				enum: [
					'login_required',
					'closed_by_operator',
					'hidden_by_owner',
					'suspended',
					'not_implemented',
					'disabled_by_operator',
					'not_a_mastodon_server',
					'unsupported_server_software',
					'host_not_found',
					'post_not_visible',
				],
			},
			message: { type: 'string' },
		},
	}),
	'mastodon.Stat': () => ({
		type: 'object',
		properties: {
			replies: { type: 'integer', nullable: true },
			boosts: { type: 'integer', nullable: true },
			favourites: { type: 'integer', nullable: true },
			quotes: { type: 'integer', nullable: true },
		},
	}),
};
