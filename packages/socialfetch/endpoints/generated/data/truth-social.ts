// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const truthSocialOperations: Record<string, () => unknown> = {
	'truthSocial.getPost': () => ({
		vendorId: 'truthsocial.post.get',
		method: 'GET',
		path: '/v1/truthsocial/posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Truth Social post.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				post: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						createdAt: { type: 'string', nullable: true },
						editedAt: { type: 'string', nullable: true },
						text: { type: 'string', nullable: true },
						spoilerText: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						visibility: { type: 'string', nullable: true },
						isSensitive: { type: 'boolean' },
						author: { $ref: 'truthSocial.Author', nullable: true },
						inReplyToStatusId: { type: 'string', nullable: true },
						inReplyToAccountId: { type: 'string', nullable: true },
						quoteId: { type: 'string', nullable: true },
						repostOfId: { type: 'string', nullable: true },
						metrics: { $ref: 'truthSocial.Metric' },
						media: { type: 'array', items: { $ref: 'truthSocial.Media' } },
						linkPreview: { $ref: 'truthSocial.LinkPreview', nullable: true },
						poll: { $ref: 'truthSocial.Poll', nullable: true },
						quote: { $ref: 'truthSocial.Quote', nullable: true },
					},
				},
			},
		},
	}),
	'truthSocial.getProfile': () => ({
		vendorId: 'truthsocial.profile.get',
		method: 'GET',
		path: '/v1/truthsocial/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Truth Social handle or account id.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					$ref: 'truthSocial.Profile',
					nullable: true,
					description:
						'Profile when lookupStatus is `found`; null when `not_found`.',
				},
			},
		},
	}),
	'truthSocial.getProfilePosts': () => ({
		vendorId: 'truthsocial.profile.posts.list',
		method: 'GET',
		path: '/v1/truthsocial/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['includeReplies', 'query', 'includeReplies'],
			['limit', 'query', 'limit'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Truth Social handle or account id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor from a previous response. Omit for the first page.',
				},
				includeReplies: {
					type: 'boolean',
					description:
						'When true, includes reply posts in the timeline. Adds 2 credits (4 total including the base lookup). Default: false (top-level posts only).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description: 'Maximum posts to return (1–20). Default: 20.',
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
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: { $ref: 'truthSocial.Profile', nullable: true },
				posts: {
					type: 'array',
					description:
						'Posts in reverse chronological order when found. Replies excluded unless `includeReplies=true`. Empty when not found or the account has no public posts.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							spoilerText: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							visibility: { type: 'string', nullable: true },
							isSensitive: { type: 'boolean' },
							author: { $ref: 'truthSocial.Author', nullable: true },
							inReplyToStatusId: { type: 'string', nullable: true },
							inReplyToAccountId: { type: 'string', nullable: true },
							quoteId: { type: 'string', nullable: true },
							repostOfId: { type: 'string', nullable: true },
							metrics: { $ref: 'truthSocial.Metric' },
							media: { type: 'array', items: { $ref: 'truthSocial.Media' } },
							linkPreview: { $ref: 'truthSocial.LinkPreview', nullable: true },
							poll: { $ref: 'truthSocial.Poll', nullable: true },
							quote: { $ref: 'truthSocial.Quote', nullable: true },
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
			},
		},
	}),
};
export const truthSocialDefinitions: Record<string, () => unknown> = {
	'truthSocial.Author': () => ({
		type: 'object',
		properties: {
			platform: { type: 'string', enum: ['truthsocial'] },
			id: { type: 'string' },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			isVerified: { type: 'boolean' },
			profileUrl: { type: 'string' },
		},
	}),
	'truthSocial.LinkPreview': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			providerName: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
		},
	}),
	'truthSocial.Media': () => ({
		type: 'object',
		properties: {
			type: {
				type: 'string',
				enum: ['image', 'video', 'audio', 'gifv', 'unknown'],
			},
			url: { type: 'string', nullable: true },
			previewUrl: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			durationSeconds: { type: 'number', nullable: true },
		},
	}),
	'truthSocial.Metric': () => ({
		type: 'object',
		properties: {
			replies: { type: 'integer', nullable: true },
			reposts: { type: 'integer', nullable: true },
			favorites: { type: 'integer', nullable: true },
			upvotes: { type: 'integer', nullable: true },
			downvotes: { type: 'integer', nullable: true },
		},
	}),
	'truthSocial.Poll': () => ({
		type: 'object',
		properties: {
			expiresAt: { type: 'string', nullable: true },
			expired: { type: 'boolean' },
			multiple: { type: 'boolean' },
			votesCount: { type: 'integer', nullable: true },
			options: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						title: { type: 'string' },
						votesCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'truthSocial.Profile': () => ({
		type: 'object',
		properties: {
			platform: { type: 'string', enum: ['truthsocial'] },
			id: { type: 'string' },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			profileUrl: { type: 'string' },
			avatarUrl: { type: 'string', nullable: true },
			headerUrl: { type: 'string', nullable: true },
			websiteUrl: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			lastStatusAt: { type: 'string', nullable: true },
			isVerified: { type: 'boolean' },
			isLocked: { type: 'boolean' },
			isBot: { type: 'boolean' },
			metrics: {
				type: 'object',
				properties: {
					followers: { type: 'integer', nullable: true },
					following: { type: 'integer', nullable: true },
					posts: { type: 'integer', nullable: true },
				},
			},
		},
	}),
	'truthSocial.Quote': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			text: { type: 'string', nullable: true },
			authorHandle: { type: 'string', nullable: true },
		},
	}),
};
