// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const snapchatOperations: Record<string, () => unknown> = {
	'snapchat.getProfile': () => ({
		vendorId: 'snapchat.profile.get',
		method: 'GET',
		path: '/v1/snapchat/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'Snapchat username to look up, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['snapchat'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						websiteUrl: { type: 'string', nullable: true },
						snapcodeUrl: { type: 'string', nullable: true },
						address: { type: 'string', nullable: true },
						category: { type: 'string', nullable: true },
						subcategory: { type: 'string', nullable: true },
						publisherType: { type: 'string', nullable: true },
						businessProfileId: { type: 'string', nullable: true },
						hasStory: { type: 'boolean' },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: { followers: { type: 'integer', nullable: true } },
				},
				spotlights: { type: 'array', items: { $ref: 'snapchat.Spotlight' } },
				spotlightHighlights: {
					type: 'array',
					items: { $ref: 'snapchat.SpotlightHighlight' },
				},
				curatedHighlights: {
					type: 'array',
					items: { $ref: 'snapchat.SpotlightHighlight' },
				},
				story: { $ref: 'snapchat.SpotlightHighlight', nullable: true },
				relatedAccounts: { type: 'array', items: { $ref: 'snapchat.Author' } },
			},
		},
	}),
	'snapchat.getSpotlight': () => ({
		vendorId: 'snapchat.spotlight.get',
		method: 'GET',
		path: '/v1/snapchat/spotlights',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Snapchat Spotlight video.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				spotlight: { $ref: 'snapchat.Spotlight', nullable: true },
			},
		},
	}),
	'snapchat.listSpotlightComments': () => ({
		vendorId: 'snapchat.spotlight.comments.list',
		method: 'GET',
		path: '/v1/snapchat/spotlights/comments',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Snapchat Spotlight video.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Pagination cursor from page.nextCursor of a previous response.',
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
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the Spotlight could be resolved for listing comments.',
				},
				spotlight: {
					type: 'object',
					nullable: true,
					properties: { id: { type: 'string' }, url: { type: 'string' } },
				},
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							text: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							author: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
								},
							},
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
export const snapchatDefinitions: Record<string, () => unknown> = {
	'snapchat.Author': () => ({
		type: 'object',
		properties: {
			handle: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			profileUrl: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'snapchat.Spotlight': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			caption: { type: 'string', nullable: true },
			generatedTitle: { type: 'string', nullable: true },
			generatedDescription: { type: 'string', nullable: true },
			keywords: { type: 'array', items: { type: 'string' } },
			hashtags: { type: 'array', items: { type: 'string' } },
			sound: {
				type: 'object',
				nullable: true,
				properties: {
					title: { type: 'string' },
					creatorHandle: { type: 'string', nullable: true },
				},
			},
			thumbnailUrl: { type: 'string', nullable: true },
			videoUrl: { type: 'string', nullable: true },
			durationSeconds: { type: 'number', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			createdAt: { type: 'string', nullable: true },
			author: { $ref: 'snapchat.Author', nullable: true },
			metrics: {
				type: 'object',
				properties: {
					views: { type: 'integer', nullable: true },
					shares: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
					boosts: { type: 'integer', nullable: true },
					recommends: { type: 'integer', nullable: true },
				},
			},
		},
	}),
	'snapchat.SpotlightHighlight': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			snaps: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', nullable: true },
						mediaType: {
							type: 'string',
							nullable: true,
							enum: ['image', 'video', null],
						},
						mediaUrl: { type: 'string', nullable: true },
						previewUrl: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
};
