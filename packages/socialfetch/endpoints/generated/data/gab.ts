// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const gabOperations: Record<string, () => unknown> = {
	'gab.getPost': () => ({
		vendorId: 'gab.post.get',
		method: 'GET',
		path: '/v1/gab/posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Link to the Gab post (https://gab.com/{username}/posts/{id}) or its numeric id.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` for a deleted post, a post only followers can see, or an id that never existed: Gab does not tell them apart.',
				},
				post: { $ref: 'gab.Post', nullable: true },
			},
		},
	}),
	'gab.getProfile': () => ({
		vendorId: 'gab.profile.get',
		method: 'GET',
		path: '/v1/gab/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Gab username, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: { $ref: 'gab.Author', nullable: true },
			},
		},
	}),
	'gab.listPostComments': () => ({
		vendorId: 'gab.post.comments.list',
		method: 'GET',
		path: '/v1/gab/posts/comments',
		fields: [
			['url', 'query', 'url'],
			['sort', 'query', 'sort'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Link to the Gab post (https://gab.com/{username}/posts/{id}) or its numeric id.',
				},
				sort: {
					type: 'string',
					enum: ['top', 'newest', 'oldest'],
					description:
						"`newest` (default) or `oldest` page through every direct reply; `top` is Gab's 10 most liked, one page only (`page.truncated` is true when there may be more).",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same input.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				sort: { type: 'string', enum: ['top', 'newest', 'oldest'] },
				comments: {
					type: 'array',
					description:
						'Direct replies to the post. Each carries `stats.directReplies` for the replies under it.',
					items: { $ref: 'gab.Comment' },
				},
				page: { $ref: 'gab.Page' },
			},
		},
	}),
	'gab.listProfilePosts': () => ({
		vendorId: 'gab.profile.posts.list',
		method: 'GET',
		path: '/v1/gab/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['includeReplies', 'query', 'includeReplies'],
			['onlyMedia', 'query', 'onlyMedia'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Gab username, with or without a leading @.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same input.',
				},
				includeReplies: {
					type: 'boolean',
					description:
						"When true, the account's replies are listed too. Default: false (top-level posts only).",
				},
				onlyMedia: {
					type: 'boolean',
					description:
						'When true, only posts with photos or videos are listed. Gab keeps these further back in time than the plain list.',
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
					enum: ['found', 'not_found', 'private'],
					description:
						'`not_found` when no account has this username; `private` when the account only shows its posts to approved followers.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						handle: { type: 'string' },
						url: { type: 'string', nullable: true },
						displayName: { type: 'string', nullable: true },
					},
				},
				posts: {
					type: 'array',
					description:
						"Newest first. Without a login Gab shows only an account's recent posts (about the last week), so the list ends after a few pages.",
					items: { $ref: 'gab.Comment' },
				},
				mediaOnly: {
					type: 'boolean',
					description:
						"True when the list holds only posts with photos or videos: either `onlyMedia` was asked for, or Gab showed no recent posts without a login and the list fell back to the account's media posts, which Gab keeps months further back.",
				},
				page: { $ref: 'gab.Page' },
			},
		},
	}),
	'gab.searchGroups': () => ({
		vendorId: 'gab.search.groups.list',
		method: 'GET',
		path: '/v1/gab/search/groups',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Words to search for, up to 100 characters. Gab search only accepts Latin letters, digits and punctuation: no non-Latin letters or emoji. Accents are ignored.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same input.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				groups: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							coverImageUrl: { type: 'string', nullable: true },
							memberCount: { type: 'integer', nullable: true },
							category: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							isVerified: { type: 'boolean', nullable: true },
							isPrivate: { type: 'boolean', nullable: true },
							isModerated: { type: 'boolean', nullable: true },
							isArchived: { type: 'boolean', nullable: true },
						},
					},
				},
				page: { $ref: 'gab.Page' },
			},
		},
	}),
	'gab.searchPosts': () => ({
		vendorId: 'gab.search.posts.list',
		method: 'GET',
		path: '/v1/gab/search/posts',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Words to search for, up to 100 characters. Gab search only accepts Latin letters, digits and punctuation: no non-Latin letters or emoji. Accents are ignored.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same input.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				posts: { type: 'array', items: { $ref: 'gab.Post' } },
				page: { $ref: 'gab.Page' },
			},
		},
	}),
	'gab.searchProfiles': () => ({
		vendorId: 'gab.search.profiles.list',
		method: 'GET',
		path: '/v1/gab/search/profiles',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Words to search for, up to 100 characters. Gab search only accepts Latin letters, digits and punctuation: no non-Latin letters or emoji. Accents are ignored.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same input.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				profiles: { type: 'array', items: { $ref: 'gab.Author' } },
				page: { $ref: 'gab.Page' },
			},
		},
	}),
};
export const gabDefinitions: Record<string, () => unknown> = {
	'gab.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			handle: { type: 'string' },
			username: { type: 'string' },
			url: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			bioHtml: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			avatar: {
				type: 'object',
				properties: {
					url: { type: 'string', nullable: true },
					staticUrl: { type: 'string', nullable: true },
				},
			},
			header: {
				type: 'object',
				properties: {
					url: { type: 'string', nullable: true },
					staticUrl: { type: 'string', nullable: true },
				},
			},
			createdAt: { type: 'string', nullable: true },
			stats: {
				type: 'object',
				properties: {
					followers: { type: 'integer', nullable: true },
					following: { type: 'integer', nullable: true },
					posts: { type: 'integer', nullable: true },
				},
			},
			isBot: { type: 'boolean', nullable: true },
			isLocked: { type: 'boolean', nullable: true },
			isVerified: { type: 'boolean', nullable: true },
			isPro: { type: 'boolean', nullable: true },
			isDonor: { type: 'boolean', nullable: true },
			isInvestor: { type: 'boolean', nullable: true },
			isParody: { type: 'boolean', nullable: true },
			isDiscoverable: { type: 'boolean', nullable: true },
			countryCode: { type: 'string', nullable: true },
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
		},
	}),
	'gab.BoostOf': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			contentHtml: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			contentWarning: { type: 'string', nullable: true },
			isSensitive: { type: 'boolean', nullable: true },
			visibility: { type: 'string', nullable: true },
			author: { $ref: 'gab.Author', nullable: true },
			replyTo: {
				type: 'object',
				nullable: true,
				properties: {
					postId: { type: 'string', nullable: true },
					accountId: { type: 'string', nullable: true },
				},
			},
			conversationId: { type: 'string', nullable: true },
			stats: { $ref: 'gab.Stat' },
			reactions: {
				type: 'array',
				description:
					"Reaction counts by Gab's reaction type id, largest first. Empty when the post has none.",
				items: {
					type: 'object',
					properties: { id: { type: 'string' }, count: { type: 'integer' } },
				},
			},
			media: { type: 'array', items: { $ref: 'gab.Media' } },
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
			card: { $ref: 'gab.Card', nullable: true },
			poll: { $ref: 'gab.Poll', nullable: true },
			group: { $ref: 'gab.Group', nullable: true },
		},
	}),
	'gab.Card': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			providerName: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
		},
	}),
	'gab.Comment': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			contentHtml: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			contentWarning: { type: 'string', nullable: true },
			isSensitive: { type: 'boolean', nullable: true },
			visibility: { type: 'string', nullable: true },
			author: { $ref: 'gab.Author', nullable: true },
			replyTo: {
				type: 'object',
				nullable: true,
				properties: {
					postId: { type: 'string', nullable: true },
					accountId: { type: 'string', nullable: true },
				},
			},
			conversationId: { type: 'string', nullable: true },
			stats: { $ref: 'gab.Stat' },
			reactions: {
				type: 'array',
				description:
					"Reaction counts by Gab's reaction type id, largest first. Empty when the post has none.",
				items: {
					type: 'object',
					properties: { id: { type: 'string' }, count: { type: 'integer' } },
				},
			},
			media: { type: 'array', items: { $ref: 'gab.Media' } },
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
			card: { $ref: 'gab.Card', nullable: true },
			poll: { $ref: 'gab.Poll', nullable: true },
			group: { $ref: 'gab.Group', nullable: true },
			isBoost: { type: 'boolean' },
			boostOf: { $ref: 'gab.BoostOf', nullable: true },
			quote: { $ref: 'gab.BoostOf', nullable: true },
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
	}),
	'gab.Group': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			memberCount: { type: 'integer', nullable: true },
			isPrivate: { type: 'boolean', nullable: true },
		},
	}),
	'gab.Media': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			type: {
				type: 'string',
				enum: ['image', 'video', 'gifv', 'audio', 'unknown'],
			},
			url: { type: 'string', nullable: true },
			previewUrl: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			blurhash: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			durationSeconds: { type: 'number', nullable: true },
		},
	}),
	'gab.Page': () => ({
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
					'True when more rows exist than this list can reach: the list stops here before its end.',
			},
		},
	}),
	'gab.Poll': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			expiresAt: { type: 'string', nullable: true },
			expired: { type: 'boolean', nullable: true },
			multiple: { type: 'boolean', nullable: true },
			votes: { type: 'integer', nullable: true },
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
		},
	}),
	'gab.Post': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			contentHtml: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			contentWarning: { type: 'string', nullable: true },
			isSensitive: { type: 'boolean', nullable: true },
			visibility: { type: 'string', nullable: true },
			author: { $ref: 'gab.Author', nullable: true },
			replyTo: {
				type: 'object',
				nullable: true,
				properties: {
					postId: { type: 'string', nullable: true },
					accountId: { type: 'string', nullable: true },
				},
			},
			conversationId: { type: 'string', nullable: true },
			stats: { $ref: 'gab.Stat' },
			reactions: {
				type: 'array',
				description:
					"Reaction counts by Gab's reaction type id, largest first. Empty when the post has none.",
				items: {
					type: 'object',
					properties: { id: { type: 'string' }, count: { type: 'integer' } },
				},
			},
			media: { type: 'array', items: { $ref: 'gab.Media' } },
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
			card: { $ref: 'gab.Card', nullable: true },
			poll: { $ref: 'gab.Poll', nullable: true },
			group: { $ref: 'gab.Group', nullable: true },
			isBoost: { type: 'boolean' },
			boostOf: { $ref: 'gab.BoostOf', nullable: true },
			quote: { $ref: 'gab.BoostOf', nullable: true },
		},
	}),
	'gab.Stat': () => ({
		type: 'object',
		properties: {
			replies: { type: 'integer', nullable: true },
			directReplies: { type: 'integer', nullable: true },
			boosts: { type: 'integer', nullable: true },
			favourites: { type: 'integer', nullable: true },
			quotes: { type: 'integer', nullable: true },
		},
	}),
};
