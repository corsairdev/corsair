// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const cosmosOperations: Record<string, () => unknown> = {
	'cosmos.getCollection': () => ({
		vendorId: 'cosmos.collection.get',
		method: 'GET',
		path: '/v1/cosmos/collections',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Link to the Cosmos collection, as in https://www.cosmos.so/joris.kahl/teh-nerd-stuff.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				collection: {
					$ref: 'cosmos.Collection',
					nullable: true,
					description:
						'The collection when `lookupStatus` is `found`; otherwise null.',
				},
			},
		},
	}),
	'cosmos.getPost': () => ({
		vendorId: 'cosmos.post.get',
		method: 'GET',
		path: '/v1/cosmos/posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Link to the Cosmos post (https://www.cosmos.so/e/{id}) or its numeric id.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				post: { $ref: 'cosmos.Post', nullable: true },
			},
		},
	}),
	'cosmos.getProfile': () => ({
		vendorId: 'cosmos.profile.get',
		method: 'GET',
		path: '/v1/cosmos/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 41,
					description:
						'Cosmos username from the profile link, with or without a leading @, for example `joris.kahl`.',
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
						id: { type: 'string' },
						handle: { type: 'string' },
						url: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						websiteUrl: { type: 'string', nullable: true },
						isPremium: { type: 'boolean', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						socialLinks: {
							type: 'object',
							properties: {
								instagram: { type: 'string', nullable: true },
								x: { type: 'string', nullable: true },
								tiktok: { type: 'string', nullable: true },
								spotify: { type: 'string', nullable: true },
							},
						},
						stats: {
							type: 'object',
							properties: {
								posts: { type: 'integer', nullable: true },
								collections: { type: 'integer', nullable: true },
								followers: { type: 'integer', nullable: true },
								following: { type: 'integer', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'cosmos.listCollectionPosts': () => ({
		vendorId: 'cosmos.collection.posts.list',
		method: 'GET',
		path: '/v1/cosmos/collections/posts',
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
					maxLength: 512,
					description:
						'Link to the Cosmos collection, as in https://www.cosmos.so/joris.kahl/teh-nerd-stuff.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same handle, collection or query.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				posts: { type: 'array', items: { $ref: 'cosmos.Post' } },
				total: { type: 'integer', nullable: true },
				page: { $ref: 'cosmos.Page' },
			},
		},
	}),
	'cosmos.listProfileCollections': () => ({
		vendorId: 'cosmos.profile.collections.list',
		method: 'GET',
		path: '/v1/cosmos/profiles/{handle}/collections',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 41,
					description:
						'Cosmos username from the profile link, with or without a leading @, for example `joris.kahl`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same handle, collection or query.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: { $ref: 'cosmos.Owner', nullable: true },
				collections: {
					type: 'array',
					description:
						"The account's public collections, 20 a page, most recently updated first.",
					items: { $ref: 'cosmos.Collection' },
				},
				total: { type: 'integer', nullable: true },
				page: { $ref: 'cosmos.Page' },
			},
		},
	}),
	'cosmos.listProfilePosts': () => ({
		vendorId: 'cosmos.profile.posts.list',
		method: 'GET',
		path: '/v1/cosmos/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 41,
					description:
						'Cosmos username from the profile link, with or without a leading @, for example `joris.kahl`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same handle, collection or query.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: { $ref: 'cosmos.Owner', nullable: true },
				posts: { type: 'array', items: { $ref: 'cosmos.Post' } },
				total: { type: 'integer', nullable: true },
				page: { $ref: 'cosmos.Page' },
			},
		},
	}),
	'cosmos.searchPosts': () => ({
		vendorId: 'cosmos.search.posts.list',
		method: 'GET',
		path: '/v1/cosmos/search/posts',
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
						'Words to search for, up to 100 characters. Cosmos searches by meaning, so related posts match too.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same handle, collection or query.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				posts: { type: 'array', items: { $ref: 'cosmos.Post' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many posts Cosmos counts as matching, up to 500. It can exceed what Cosmos lets anyone read: paging may end earlier (484 of 501 for `photography`).',
				},
				page: { $ref: 'cosmos.Page' },
			},
		},
	}),
};
export const cosmosDefinitions: Record<string, () => unknown> = {
	'cosmos.Collection': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			owner: { $ref: 'cosmos.Owner', nullable: true },
			coverUrl: { type: 'string', nullable: true },
			postCount: { type: 'integer', nullable: true },
			followers: { type: 'integer', nullable: true },
			collaboratorCount: { type: 'integer', nullable: true },
			subCollectionCount: { type: 'integer', nullable: true },
			isFeatured: { type: 'boolean', nullable: true },
		},
	}),
	'cosmos.Owner': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			isVerified: { type: 'boolean', nullable: true },
			url: { type: 'string' },
		},
	}),
	'cosmos.Page': () => ({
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
					'True when the list stops here before its end: more rows exist (see `total`) but no further page can be read.',
			},
		},
	}),
	'cosmos.Post': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			createdAt: { type: 'string', nullable: true },
			caption: { type: 'string', nullable: true },
			media: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						type: {
							type: 'string',
							enum: ['image', 'video', 'gif', 'unknown'],
						},
						url: { type: 'string', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						durationSeconds: { type: 'number', nullable: true },
						isAiGenerated: { type: 'boolean', nullable: true },
						isSafe: { type: 'boolean', nullable: true },
					},
				},
			},
			savedBy: { $ref: 'cosmos.Owner', nullable: true },
			collectionId: { type: 'string', nullable: true },
			sourceUrl: { type: 'string', nullable: true },
			sourceAuthor: {
				type: 'object',
				nullable: true,
				properties: {
					handle: { type: 'string', nullable: true },
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			isFeatured: { type: 'boolean', nullable: true },
			product: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string', nullable: true },
					brand: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
					price: { type: 'number', nullable: true },
					currency: { type: 'string', nullable: true },
					availability: { type: 'string', nullable: true },
				},
			},
		},
	}),
};
