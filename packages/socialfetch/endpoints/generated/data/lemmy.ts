// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const lemmyOperations: Record<string, () => unknown> = {
	'lemmy.getComment': () => ({
		vendorId: 'lemmy.comment.get',
		method: 'GET',
		path: '/v1/lemmy/comment',
		fields: [
			['instance', 'query', 'instance'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Comment id on the chosen instance, e.g. `1000`.',
				},
			},
			required: ['id', 'instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				comment: {
					$ref: 'lemmy.Comment',
					nullable: true,
					description:
						'The comment, including removed and deleted rows with their flags, when `lookupStatus` is `found`; otherwise null.',
				},
			},
		},
	}),
	'lemmy.getCommunity': () => ({
		vendorId: 'lemmy.community.get',
		method: 'GET',
		path: '/v1/lemmy/community',
		fields: [
			['instance', 'query', 'instance'],
			['name', 'query', 'name'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				name: {
					type: 'string',
					description:
						"Community name, e.g. `technology`, or `technology@lemmy.world` to resolve a community on another instance. Prefer the community's home instance for counts.",
				},
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Community id on the chosen instance, e.g. `2478`.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				community: {
					$ref: 'lemmy.Community2',
					nullable: true,
					description:
						'The community when `lookupStatus` is `found`; otherwise null.',
				},
			},
		},
	}),
	'lemmy.getInstance': () => ({
		vendorId: 'lemmy.instance.get',
		method: 'GET',
		path: '/v1/lemmy/instance',
		fields: [
			['instance', 'query', 'instance'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				include: {
					anyOf: [
						{
							type: 'array',
							maxItems: 3,
							items: {
								type: 'string',
								enum: ['emoji', 'blockedUrls', 'taglines'],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Extra heavy parts to return: `emoji`, `blockedUrls`, `taglines`, comma-separated. Default: none; the site object can be megabytes of custom emoji.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				site: {
					type: 'object',
					nullable: true,
					properties: {
						name: { type: 'string' },
						description: { type: 'string', nullable: true },
						sidebar: { type: 'string', nullable: true },
						icon: { type: 'string', nullable: true },
						banner: { type: 'string', nullable: true },
						actorId: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						host: { type: 'string' },
						software: {
							type: 'object',
							properties: {
								name: { type: 'string' },
								version: { type: 'string', nullable: true },
							},
						},
						registration: {
							type: 'object',
							properties: {
								mode: { type: 'string', nullable: true },
								requiresEmail: { type: 'boolean', nullable: true },
								question: { type: 'string', nullable: true },
								captcha: { type: 'boolean', nullable: true },
							},
						},
						isPrivate: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the instance is private, so it does not allow public lists.',
						},
						federationEnabled: { type: 'boolean', nullable: true },
						downvotesEnabled: { type: 'boolean', nullable: true },
						nsfwEnabled: { type: 'boolean', nullable: true },
						communityCreationAdminOnly: { type: 'boolean', nullable: true },
						hidesModeratorNames: { type: 'boolean', nullable: true },
						legalInformation: { type: 'string', nullable: true },
						defaultSort: { type: 'string', nullable: true },
						defaultListing: { type: 'string', nullable: true },
						limits: {
							type: 'object',
							properties: {
								search: {
									type: 'object',
									properties: {
										requests: { type: 'integer', nullable: true },
										windowSeconds: { type: 'integer', nullable: true },
									},
								},
							},
						},
						stats: {
							type: 'object',
							properties: {
								users: { type: 'integer', nullable: true },
								posts: { type: 'integer', nullable: true },
								comments: { type: 'integer', nullable: true },
								communities: { type: 'integer', nullable: true },
								activeDay: { type: 'integer', nullable: true },
								activeWeek: { type: 'integer', nullable: true },
								activeMonth: { type: 'integer', nullable: true },
								activeHalfYear: { type: 'integer', nullable: true },
							},
						},
						admins: { type: 'array', items: { $ref: 'lemmy.Admin' } },
						languages: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									code: { type: 'string' },
									name: { type: 'string' },
								},
							},
						},
						discussionLanguages: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									code: { type: 'string' },
									name: { type: 'string' },
								},
							},
						},
						taglines: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: { content: { type: 'string' } },
							},
						},
						customEmojis: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									shortcode: { type: 'string' },
									imageUrl: { type: 'string' },
									altText: { type: 'string', nullable: true },
									category: { type: 'string', nullable: true },
									keywords: {
										type: 'array',
										nullable: true,
										description:
											'Search keywords; null when the instance does not publish them.',
										items: { type: 'string' },
									},
								},
							},
						},
						blockedUrls: {
							type: 'array',
							nullable: true,
							description:
								'URLs the instance blocks from its links; null unless `include=blockedUrls` was asked for.',
							items: { type: 'string' },
						},
					},
				},
				nodeinfo: {
					type: 'object',
					nullable: true,
					description:
						"The host's NodeInfo document; null when it is not available, in which case `site` is still returned.",
					properties: {
						software: {
							type: 'object',
							properties: {
								name: { type: 'string', nullable: true },
								version: { type: 'string', nullable: true },
							},
						},
						usage: {
							type: 'object',
							properties: {
								usersTotal: { type: 'integer', nullable: true },
								activeHalfYear: { type: 'integer', nullable: true },
								activeMonth: { type: 'integer', nullable: true },
								localPosts: { type: 'integer', nullable: true },
								localComments: { type: 'integer', nullable: true },
							},
						},
						openRegistrations: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'lemmy.getPost': () => ({
		vendorId: 'lemmy.post.get',
		method: 'GET',
		path: '/v1/lemmy/post',
		fields: [
			['instance', 'query', 'instance'],
			['id', 'query', 'id'],
			['commentId', 'query', 'commentId'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Post id on the chosen instance, e.g. `53910627`.',
				},
				commentId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Find the post a comment belongs to.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				post: {
					$ref: 'lemmy.Post2',
					nullable: true,
					description:
						'The post with its cross-posts and moderators when `lookupStatus` is `found`; otherwise null.',
				},
			},
		},
	}),
	'lemmy.getUser': () => ({
		vendorId: 'lemmy.user.get',
		method: 'GET',
		path: '/v1/lemmy/user',
		fields: [
			['instance', 'query', 'instance'],
			['username', 'query', 'username'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				username: {
					type: 'string',
					description:
						'Username, e.g. `dessalines`, or `user@lemmy.ml` to resolve a user on another instance.',
				},
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'User id on the chosen instance, e.g. `34`.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				user: { $ref: 'lemmy.Admin', nullable: true },
				posts: {
					type: 'array',
					description:
						'The newest post, from the user lookup. Use the user posts endpoint for more.',
					items: { $ref: 'lemmy.Post2' },
				},
				comments: {
					type: 'array',
					description:
						'The newest comment, from the user lookup. Use the user comments endpoint for more.',
					items: { $ref: 'lemmy.Comment' },
				},
			},
		},
	}),
	'lemmy.listComments': () => ({
		vendorId: 'lemmy.comments.list',
		method: 'GET',
		path: '/v1/lemmy/comments',
		fields: [
			['instance', 'query', 'instance'],
			['community', 'query', 'community'],
			['scope', 'query', 'scope'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				community: {
					type: 'string',
					description:
						"Community name, e.g. `technology`, or `technology@lemmy.world` to resolve a community on another instance. Prefer the community's home instance for counts.",
				},
				scope: {
					type: 'string',
					enum: ['local', 'all'],
					description:
						"`local` reads only this instance's own items; `all` includes federated items the instance has seen. Default: the endpoint's own listing.",
				},
				sort: {
					type: 'string',
					enum: ['Hot', 'Top', 'New', 'Old', 'Controversial'],
					description: 'Order. `Controversial` is refused by 0.18 instances.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				comments: { type: 'array', items: { $ref: 'lemmy.Comment' } },
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.listCommunities': () => ({
		vendorId: 'lemmy.communities.list',
		method: 'GET',
		path: '/v1/lemmy/communities',
		fields: [
			['instance', 'query', 'instance'],
			['scope', 'query', 'scope'],
			['sort', 'query', 'sort'],
			['nsfw', 'query', 'nsfw'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				scope: {
					type: 'string',
					enum: ['local', 'all'],
					description:
						"`local` reads only this instance's own items; `all` includes federated items the instance has seen. Default: the endpoint's own listing.",
				},
				sort: {
					type: 'string',
					enum: [
						'Active',
						'Hot',
						'New',
						'Old',
						'TopHour',
						'TopSixHour',
						'TopTwelveHour',
						'TopDay',
						'TopWeek',
						'TopMonth',
						'TopThreeMonths',
						'TopSixMonths',
						'TopNineMonths',
						'TopYear',
						'TopAll',
						'MostComments',
						'NewComments',
						'Controversial',
						'Scaled',
					],
					description:
						'Order. `Scaled` and `Controversial` are refused by 0.18 instances.',
				},
				nsfw: {
					type: 'boolean',
					description:
						'Include NSFW communities. Default: false, as on the instance.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				communities: { type: 'array', items: { $ref: 'lemmy.Community2' } },
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.listInstances': () => ({
		vendorId: 'lemmy.instances.list',
		method: 'GET',
		path: '/v1/lemmy/instances',
		fields: [
			['source', 'query', 'source'],
			['software', 'query', 'software'],
			['activeSince', 'query', 'activeSince'],
			['blocked', 'query', 'blocked'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				source: {
					type: 'string',
					description:
						'The Lemmy instance whose federation table to return, e.g. `fed.dyne.org`. A URL on the instance is also accepted.',
				},
				software: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					description:
						'Software to keep, matched case-insensitively; `all` keeps every domain. Default: `lemmy`.',
				},
				activeSince: {
					type: 'string',
					description:
						'Only domains whose last successful federation delivery is at or after this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				blocked: {
					type: 'boolean',
					description:
						"`true` returns the instance's block list; `false` (default) returns the domains it federates with.",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number. Default: 1. The federated directory has no 100-page ceiling.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
			},
			required: ['source'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				software: {
					type: 'string',
					description:
						'The software filter this answer used; `all` keeps every domain.',
				},
				blocked: { type: 'boolean' },
				total: { type: 'integer' },
				instances: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							domain: { type: 'string' },
							software: { type: 'string', nullable: true },
							version: { type: 'string', nullable: true },
							firstSeenAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							lastFederatedAt: { type: 'string', nullable: true },
							failCount: { type: 'integer', nullable: true },
							lastRetryAt: { type: 'string', nullable: true },
							nextRetryAt: { type: 'string', nullable: true },
							blocked: { type: 'boolean' },
						},
					},
				},
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.listModlog': () => ({
		vendorId: 'lemmy.modlog.list',
		method: 'GET',
		path: '/v1/lemmy/modlog',
		fields: [
			['instance', 'query', 'instance'],
			['kind', 'query', 'kind'],
			['communityId', 'query', 'communityId'],
			['modPersonId', 'query', 'modPersonId'],
			['otherPersonId', 'query', 'otherPersonId'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				kind: {
					type: 'string',
					enum: [
						'all',
						'ModRemovePost',
						'ModLockPost',
						'ModFeaturePost',
						'ModRemoveComment',
						'ModRemoveCommunity',
						'ModBanFromCommunity',
						'ModBan',
						'ModAddCommunity',
						'ModTransferCommunity',
						'ModAdd',
						'AdminPurgePerson',
						'AdminPurgeCommunity',
						'AdminPurgePost',
						'AdminPurgeComment',
						'ModHideCommunity',
					],
					description:
						'Kind of moderation action. `all` returns every kind in one answer; with it, `limit` applies to each kind and is at most 10. Omit it with `communityId` to get every kind for that community, up to 20 each.',
				},
				communityId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						"Only this community's moderation log, by its numeric id.",
				},
				modPersonId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Only actions taken by this moderator or administrator.',
				},
				otherPersonId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Only actions whose subject is this person.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. The log keeps growing, so a later page can repeat rows from an earlier one.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Rows per kind, 1 to 50. Default: 10. With `kind=all`, or with no kind or community, at most 10; with a community but no kind, at most 20. One page can carry up to 15 times the limit across the kinds.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							kind: {
								type: 'string',
								enum: [
									'all',
									'ModRemovePost',
									'ModLockPost',
									'ModFeaturePost',
									'ModRemoveComment',
									'ModRemoveCommunity',
									'ModBanFromCommunity',
									'ModBan',
									'ModAddCommunity',
									'ModTransferCommunity',
									'ModAdd',
									'AdminPurgePerson',
									'AdminPurgeCommunity',
									'AdminPurgePost',
									'AdminPurgeComment',
									'ModHideCommunity',
								],
							},
							at: { type: 'string', nullable: true },
							reason: { type: 'string', nullable: true },
							moderator: {
								$ref: 'lemmy.Author',
								nullable: true,
								description:
									'The acting moderator, or the acting instance administrator for `Admin*` kinds and `ModHideCommunity`; null where the instance hides names.',
							},
							flags: {
								type: 'object',
								properties: {
									removed: { type: 'boolean' },
									locked: { type: 'boolean' },
									banned: { type: 'boolean' },
									featured: { type: 'boolean' },
									featuredCommunity: { type: 'boolean' },
								},
							},
							expiresAt: { type: 'string', nullable: true },
							subject: {
								type: 'object',
								properties: {
									post: { $ref: 'lemmy.Post2', nullable: true },
									comment: { $ref: 'lemmy.Comment', nullable: true },
									community: { $ref: 'lemmy.Community2', nullable: true },
									person: { $ref: 'lemmy.Author', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.listPostComments': () => ({
		vendorId: 'lemmy.post.comments.list',
		method: 'GET',
		path: '/v1/lemmy/post/comments',
		fields: [
			['instance', 'query', 'instance'],
			['postId', 'query', 'postId'],
			['parentId', 'query', 'parentId'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				postId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Post id on the chosen instance, e.g. `53910627`.',
				},
				parentId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'List this comment and its replies instead of the whole post. Walk a deeper branch by passing one of its reply ids here.',
				},
				sort: {
					type: 'string',
					enum: ['Hot', 'Top', 'New', 'Old', 'Controversial'],
					description: 'Order. `Controversial` is refused by 0.18 instances.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							apId: { type: 'string', nullable: true },
							content: {
								type: 'string',
								nullable: true,
								description:
									'Comment text as Markdown; empty when a moderator removed it or its author deleted it.',
							},
							postId: { type: 'integer', nullable: true },
							path: {
								type: 'string',
								nullable: true,
								description:
									'The dotted ancestor chain, from the root post (`0.1234.5678`).',
							},
							depth: { type: 'integer', nullable: true },
							parentId: { type: 'integer', nullable: true },
							distinguished: { type: 'boolean', nullable: true },
							languageId: { type: 'integer', nullable: true },
							isLocal: { type: 'boolean', nullable: true },
							removed: { type: 'boolean', nullable: true },
							deleted: { type: 'boolean', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							score: { type: 'integer', nullable: true },
							upvotes: { type: 'integer', nullable: true },
							downvotes: { type: 'integer', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							isAdmin: { type: 'boolean', nullable: true },
							isModerator: { type: 'boolean', nullable: true },
							bannedFromCommunity: { type: 'boolean', nullable: true },
							post: { $ref: 'lemmy.Post' },
							community: { $ref: 'lemmy.Community' },
							author: { $ref: 'lemmy.Author' },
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
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.listPosts': () => ({
		vendorId: 'lemmy.posts.list',
		method: 'GET',
		path: '/v1/lemmy/posts',
		fields: [
			['instance', 'query', 'instance'],
			['community', 'query', 'community'],
			['scope', 'query', 'scope'],
			['sort', 'query', 'sort'],
			['nsfw', 'query', 'nsfw'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				community: {
					type: 'string',
					description:
						'The community whose posts to list, e.g. `technology` or `canada@lemmy.ca`.',
				},
				scope: {
					type: 'string',
					enum: ['local', 'all'],
					description:
						"`local` reads only this instance's own items; `all` includes federated items the instance has seen. Default: the endpoint's own listing.",
				},
				sort: {
					type: 'string',
					enum: [
						'Active',
						'Hot',
						'New',
						'Old',
						'TopHour',
						'TopSixHour',
						'TopTwelveHour',
						'TopDay',
						'TopWeek',
						'TopMonth',
						'TopThreeMonths',
						'TopSixMonths',
						'TopNineMonths',
						'TopYear',
						'TopAll',
						'MostComments',
						'NewComments',
						'Controversial',
						'Scaled',
					],
					description:
						'Order. `Scaled` and `Controversial` are refused by 0.18 instances.',
				},
				nsfw: {
					type: 'boolean',
					description:
						'Include NSFW posts. Default: false, as on the instance.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
			},
			required: ['instance'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				posts: { type: 'array', items: { $ref: 'lemmy.Post2' } },
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.listUserComments': () => ({
		vendorId: 'lemmy.user.comments.list',
		method: 'GET',
		path: '/v1/lemmy/user/comments',
		fields: [
			['instance', 'query', 'instance'],
			['username', 'query', 'username'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				username: {
					type: 'string',
					description:
						'Username, e.g. `dessalines`, or `user@lemmy.ml` to resolve a user on another instance.',
				},
				sort: {
					type: 'string',
					enum: [
						'New',
						'Old',
						'TopHour',
						'TopSixHour',
						'TopTwelveHour',
						'TopDay',
						'TopWeek',
						'TopMonth',
						'TopThreeMonths',
						'TopSixMonths',
						'TopNineMonths',
						'TopYear',
					],
					description:
						'Order. Only `New`, `Old` and the time-window tops; `TopAll` and `Hot` are not offered.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
			},
			required: ['instance', 'username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				user: { $ref: 'lemmy.Author', nullable: true },
				comments: { type: 'array', items: { $ref: 'lemmy.Comment' } },
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.listUserPosts': () => ({
		vendorId: 'lemmy.user.posts.list',
		method: 'GET',
		path: '/v1/lemmy/user/posts',
		fields: [
			['instance', 'query', 'instance'],
			['username', 'query', 'username'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				username: {
					type: 'string',
					description:
						'Username, e.g. `dessalines`, or `user@lemmy.ml` to resolve a user on another instance.',
				},
				sort: {
					type: 'string',
					enum: [
						'New',
						'Old',
						'TopHour',
						'TopSixHour',
						'TopTwelveHour',
						'TopDay',
						'TopWeek',
						'TopMonth',
						'TopThreeMonths',
						'TopSixMonths',
						'TopNineMonths',
						'TopYear',
					],
					description:
						'Order. Only `New`, `Old` and the time-window tops; `TopAll` and `Hot` are not offered.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
			},
			required: ['instance', 'username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				user: { $ref: 'lemmy.Author', nullable: true },
				posts: { type: 'array', items: { $ref: 'lemmy.Post2' } },
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
	'lemmy.search': () => ({
		vendorId: 'lemmy.search',
		method: 'GET',
		path: '/v1/lemmy/search',
		fields: [
			['instance', 'query', 'instance'],
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['community', 'query', 'community'],
			['author', 'query', 'author'],
			['scope', 'query', 'scope'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				instance: {
					type: 'string',
					description:
						'The Lemmy instance, e.g. `lemmy.world`. A URL on the instance is also accepted. Ids and counts belong to this instance.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description:
						'Search term, 1 to 300 characters, in any language. Required, never empty and no control characters.',
				},
				type: {
					type: 'string',
					enum: ['All', 'Comments', 'Posts', 'Communities', 'Users', 'Url'],
					description:
						'`Posts` (default), `All` (every kind), `Comments` (comment text), `Communities`, `Users` or `Url` (posts linking to an exact URL). `All` and `Comments` can take much longer than the other kinds.',
				},
				sort: {
					type: 'string',
					enum: [
						'Active',
						'Hot',
						'New',
						'Old',
						'TopHour',
						'TopSixHour',
						'TopTwelveHour',
						'TopDay',
						'TopWeek',
						'TopMonth',
						'TopThreeMonths',
						'TopSixMonths',
						'TopNineMonths',
						'TopYear',
						'TopAll',
						'MostComments',
						'NewComments',
						'Controversial',
						'Scaled',
					],
					description:
						'Order. `Scaled` and `Controversial` are refused by 0.18 instances.',
				},
				community: {
					type: 'string',
					description:
						"Community name, e.g. `technology`, or `technology@lemmy.world` to resolve a community on another instance. Prefer the community's home instance for counts.",
				},
				author: {
					type: 'string',
					description: 'Restrict to one author, by username.',
				},
				scope: {
					type: 'string',
					enum: ['local', 'all'],
					description:
						"`local` reads only this instance's own items; `all` includes federated items the instance has seen. Default: the endpoint's own listing.",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100. Default: 1. An instance refuses pages past 100. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters; do not send it with `page`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Rows per page, 1 to 50. Default: 10.',
				},
			},
			required: ['instance', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'not_compatible'],
					description:
						'`found`, `not_found` (the entity is missing, or the host name does not resolve), `private` (the instance does not allow public lists) or `not_compatible` (the host is not a Lemmy instance, or its version does not serve this operation).',
				},
				instance: { type: 'string' },
				reason: {
					$ref: 'lemmy.Reason',
					nullable: true,
					description:
						'Why `lookupStatus` is not `found`, or null when it is `found`.',
				},
				type: { type: 'string', nullable: true },
				posts: { type: 'array', items: { $ref: 'lemmy.Post2' } },
				comments: { type: 'array', items: { $ref: 'lemmy.Comment' } },
				communities: { type: 'array', items: { $ref: 'lemmy.Community2' } },
				users: {
					type: 'array',
					description:
						'Matching users with the same profile fields as user.get, including avatar, join date, post and comment counts and the admin flag.',
					items: { $ref: 'lemmy.Admin' },
				},
				page: { $ref: 'lemmy.Page' },
			},
		},
	}),
};
export const lemmyDefinitions: Record<string, () => unknown> = {
	'lemmy.Admin': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			avatar: { type: 'string', nullable: true },
			banner: { type: 'string', nullable: true },
			actorId: { type: 'string', nullable: true },
			host: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			banned: { type: 'boolean', nullable: true },
			banExpiresAt: { type: 'string', nullable: true },
			deleted: { type: 'boolean', nullable: true },
			isBot: { type: 'boolean', nullable: true },
			isLocal: { type: 'boolean', nullable: true },
			matrixUserId: { type: 'string', nullable: true },
			postCount: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			postScore: {
				type: 'integer',
				nullable: true,
				description:
					"Combined score of the user's posts, when the instance reports it.",
			},
			commentScore: {
				type: 'integer',
				nullable: true,
				description:
					"Combined score of the user's comments, when the instance reports it.",
			},
			isAdmin: { type: 'boolean', nullable: true },
			moderates: {
				type: 'array',
				nullable: true,
				description:
					'Communities the user moderates; null when the answer did not carry them.',
				items: { $ref: 'lemmy.Community' },
			},
		},
	}),
	'lemmy.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			avatar: { type: 'string', nullable: true },
			banner: { type: 'string', nullable: true },
			actorId: { type: 'string', nullable: true },
			host: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			banned: { type: 'boolean', nullable: true },
			banExpiresAt: { type: 'string', nullable: true },
			deleted: { type: 'boolean', nullable: true },
			isBot: { type: 'boolean', nullable: true },
			isLocal: { type: 'boolean', nullable: true },
			matrixUserId: { type: 'string', nullable: true },
		},
	}),
	'lemmy.Comment': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			apId: { type: 'string', nullable: true },
			content: {
				type: 'string',
				nullable: true,
				description:
					'Comment text as Markdown; empty when a moderator removed it or its author deleted it.',
			},
			postId: { type: 'integer', nullable: true },
			path: {
				type: 'string',
				nullable: true,
				description:
					'The dotted ancestor chain, from the root post (`0.1234.5678`).',
			},
			depth: { type: 'integer', nullable: true },
			parentId: { type: 'integer', nullable: true },
			distinguished: { type: 'boolean', nullable: true },
			languageId: { type: 'integer', nullable: true },
			isLocal: { type: 'boolean', nullable: true },
			removed: { type: 'boolean', nullable: true },
			deleted: { type: 'boolean', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			score: { type: 'integer', nullable: true },
			upvotes: { type: 'integer', nullable: true },
			downvotes: { type: 'integer', nullable: true },
			replyCount: { type: 'integer', nullable: true },
			isAdmin: { type: 'boolean', nullable: true },
			isModerator: { type: 'boolean', nullable: true },
			bannedFromCommunity: { type: 'boolean', nullable: true },
			post: { $ref: 'lemmy.Post' },
			community: { $ref: 'lemmy.Community' },
			author: { $ref: 'lemmy.Author' },
		},
	}),
	'lemmy.Community': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			title: { type: 'string', nullable: true },
			actorId: { type: 'string', nullable: true },
			host: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			icon: { type: 'string', nullable: true },
			nsfw: { type: 'boolean', nullable: true },
			isLocal: { type: 'boolean', nullable: true },
		},
	}),
	'lemmy.Community2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			title: { type: 'string', nullable: true },
			actorId: { type: 'string', nullable: true },
			host: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			icon: { type: 'string', nullable: true },
			nsfw: { type: 'boolean', nullable: true },
			isLocal: { type: 'boolean', nullable: true },
			description: { type: 'string', nullable: true },
			banner: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			removed: { type: 'boolean', nullable: true },
			deleted: { type: 'boolean', nullable: true },
			hidden: { type: 'boolean', nullable: true },
			postingRestrictedToMods: { type: 'boolean', nullable: true },
			visibility: { type: 'string', nullable: true },
			subscriberCount: { type: 'integer', nullable: true },
			localSubscriberCount: { type: 'integer', nullable: true },
			postCount: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			activeUsers: {
				type: 'object',
				nullable: true,
				properties: {
					day: { type: 'integer', nullable: true },
					week: { type: 'integer', nullable: true },
					month: { type: 'integer', nullable: true },
					halfYear: { type: 'integer', nullable: true },
				},
			},
			moderators: {
				type: 'array',
				nullable: true,
				items: { $ref: 'lemmy.Author' },
			},
			languageIds: {
				type: 'array',
				nullable: true,
				description:
					'Discussion language ids; null on rows that do not carry them. The instance endpoint maps ids to language codes.',
				items: { type: 'integer' },
			},
		},
	}),
	'lemmy.Page': () => ({
		type: 'object',
		properties: {
			page: {
				type: 'integer',
				description:
					'Current page number. Lemmy pages by number over a live order, so new or re-ranked items can shift a row onto the next page. Remove repeats by `id`.',
			},
			hasMore: {
				type: 'boolean',
				description:
					'Whether a full page came back, so another page may exist. A last page that exactly fills the limit still sets true, and the next page is then empty.',
			},
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page number; null when this page was short, so the list ended.',
			},
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request; null when this page was short. It only works with the same filters.',
			},
			limitReached: {
				type: 'boolean',
				description:
					"True when a full page stopped at the instance's 100-page ceiling and rows may remain. False when the list ended because it ran out.",
			},
		},
	}),
	'lemmy.Post': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			apId: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			urlContentType: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			nsfw: { type: 'boolean', nullable: true },
			locked: { type: 'boolean', nullable: true },
			removed: { type: 'boolean', nullable: true },
			deleted: { type: 'boolean', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			languageId: { type: 'integer', nullable: true },
			isLocal: { type: 'boolean', nullable: true },
			score: { type: 'integer', nullable: true },
			upvotes: { type: 'integer', nullable: true },
			downvotes: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			community: { $ref: 'lemmy.Community' },
			author: {
				$ref: 'lemmy.Author',
				nullable: true,
				description:
					'Who posted it; null on a modlog row, which does not carry the creator.',
			},
		},
	}),
	'lemmy.Post2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			apId: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			urlContentType: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			nsfw: { type: 'boolean', nullable: true },
			locked: { type: 'boolean', nullable: true },
			removed: { type: 'boolean', nullable: true },
			deleted: { type: 'boolean', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			languageId: { type: 'integer', nullable: true },
			isLocal: { type: 'boolean', nullable: true },
			score: { type: 'integer', nullable: true },
			upvotes: { type: 'integer', nullable: true },
			downvotes: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			community: {
				$ref: 'lemmy.Community2',
				description:
					'The community it was posted in, with the counts the single-post answer carries.',
			},
			author: {
				$ref: 'lemmy.Author',
				nullable: true,
				description:
					'Who posted it; null on a modlog row, which does not carry the creator.',
			},
			body: { type: 'string', nullable: true },
			embed: {
				type: 'object',
				nullable: true,
				properties: {
					title: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
					videoUrl: { type: 'string', nullable: true },
				},
			},
			altText: { type: 'string', nullable: true },
			image: {
				type: 'object',
				nullable: true,
				properties: {
					link: { type: 'string' },
					width: { type: 'integer', nullable: true },
					height: { type: 'integer', nullable: true },
					contentType: { type: 'string', nullable: true },
				},
			},
			featuredInCommunity: { type: 'boolean', nullable: true },
			featuredOnInstance: { type: 'boolean', nullable: true },
			newestCommentAt: { type: 'string', nullable: true },
			isAdmin: { type: 'boolean', nullable: true },
			isModerator: { type: 'boolean', nullable: true },
			bannedFromCommunity: { type: 'boolean', nullable: true },
			crossPosts: {
				type: 'array',
				nullable: true,
				description:
					'Posts of the same link in other communities; null on list rows.',
				items: { $ref: 'lemmy.Post' },
			},
			moderators: {
				type: 'array',
				nullable: true,
				description:
					'Moderators of the community; null on list rows, which do not carry them.',
				items: { $ref: 'lemmy.Author' },
			},
		},
	}),
	'lemmy.Reason': () => ({
		type: 'object',
		properties: {
			code: {
				type: 'string',
				enum: [
					'instance_private',
					'not_a_lemmy_instance',
					'not_available',
					'deleted',
					'host_not_found',
				],
			},
			message: { type: 'string' },
		},
	}),
};
