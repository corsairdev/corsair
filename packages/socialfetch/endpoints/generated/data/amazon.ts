// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const amazonOperations: Record<string, () => unknown> = {
	'amazon.getShop': () => ({
		vendorId: 'amazon.shop.get',
		method: 'GET',
		path: '/v1/amazon/shop',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public Amazon Shop storefront URL.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description: 'Pagination cursor returned by a previous response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						handle: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						profileUrl: {
							type: 'string',
							nullable: true,
							description:
								'Canonical public Amazon Shop storefront URL, when available.',
						},
						isTopCreator: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether Amazon marks this shop as a Top Creator. Null on continuation pages that omit profile details.',
						},
						socials: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									platform: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
					},
				},
				lists: {
					type: 'array',
					description:
						'Idea lists and shoppable photos on this page of the storefront feed. Filter by `kind` to separate them.',
					items: {
						type: 'object',
						description:
							'A row in the storefront lists feed: an idea list (`kind: list`) or a shoppable photo (`kind: photo`).',
						properties: {
							kind: {
								type: 'string',
								nullable: true,
								enum: ['list', 'photo', null],
								description:
									'Whether this row is an idea list or a shoppable photo. Null when the URL does not identify either.',
							},
							id: {
								type: 'string',
								nullable: true,
								description:
									'List or shoppable-photo identifier from the public URL, when available.',
							},
							title: { type: 'string', nullable: true },
							itemCount: { type: 'integer', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
				trendingPicks: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							asin: { type: 'string', nullable: true },
							url: {
								type: 'string',
								nullable: true,
								description:
									'Canonical public product URL (`/dp/{ASIN}`), when available.',
							},
							imageUrl: { type: 'string', nullable: true },
							price: { type: 'number', nullable: true },
							discountPercent: { type: 'number', nullable: true },
						},
					},
				},
				curations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							postCount: { type: 'integer', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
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
export const amazonDefinitions: Record<string, () => unknown> = {};
