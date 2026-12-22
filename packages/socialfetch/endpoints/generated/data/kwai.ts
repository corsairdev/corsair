// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const kwaiOperations: Record<string, () => unknown> = {
	'kwai.getProfile': () => ({
		vendorId: 'kwai.profile.get',
		method: 'GET',
		path: '/v1/kwai/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 65,
					description:
						'Kwai id from the profile link, with or without a leading @, for example `KwaiBrasilOficial`.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						'`private` when the account is private: Kwai shows logged-out visitors none of it. `not_found` when no account has this Kwai id.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						encryptedId: {
							type: 'string',
							nullable: true,
							description:
								"Kwai's encrypted user id (its `eid`), as in m.kwai.com/user/{encryptedId}, when the page carries it.",
						},
						handle: { type: 'string' },
						url: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						verifiedLabel: { type: 'string', nullable: true },
						isPrivate: {
							type: 'boolean',
							nullable: true,
							description:
								'True when the account hides its videos from people it has not approved.',
						},
						isBanned: {
							type: 'boolean',
							nullable: true,
							description:
								'True when Kwai banned the account. Kwai then shows no videos and zero counts, so `stats` is null.',
						},
						creatorLevel: { type: 'integer', nullable: true },
						createdAt: { type: 'string', nullable: true },
						stats: {
							type: 'object',
							nullable: true,
							description:
								"Kwai's own counters; null for a banned account (`isBanned`).",
							properties: {
								followers: { type: 'integer', nullable: true },
								following: { type: 'integer', nullable: true },
								videos: { type: 'integer', nullable: true },
								likes: { type: 'integer', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'kwai.getVideo': () => ({
		vendorId: 'kwai.video.get',
		method: 'GET',
		path: '/v1/kwai/videos',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Link to the Kwai video, as in https://www.kwai.com/@KwaiBrasilOficial/video/5210533406984454491.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				video: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						caption: { type: 'string', nullable: true },
						hashtags: { type: 'array', items: { type: 'string' } },
						createdAt: { type: 'string', nullable: true },
						durationSeconds: { type: 'number', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						videoUrl: {
							type: 'string',
							nullable: true,
							description:
								'The MP4 file. A signed link that expires after a few hours: download it, do not store it.',
						},
						stats: { $ref: 'kwai.Stat' },
						soundName: { type: 'string', nullable: true },
						isPinned: { type: 'boolean', nullable: true },
						author: { $ref: 'kwai.Author', nullable: true },
						transcript: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'kwai.listProfileVideos': () => ({
		vendorId: 'kwai.profile.videos.list',
		method: 'GET',
		path: '/v1/kwai/profiles/{handle}/videos',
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
					maxLength: 65,
					description:
						'Kwai id from the profile link, with or without a leading @, for example `KwaiBrasilOficial`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same handle.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						'`private` when the account is private: Kwai shows logged-out visitors none of its videos, so the list is empty. `not_found` when no account has this Kwai id.',
				},
				profile: {
					type: 'object',
					nullable: true,
					description:
						'The account, when the page names it; null when `private` or `not_found`.',
					properties: {
						id: { type: 'string', nullable: true },
						encryptedId: {
							type: 'string',
							nullable: true,
							description:
								"Kwai's encrypted user id (its `eid`), as in m.kwai.com/user/{encryptedId}, when the page carries it.",
						},
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						url: { type: 'string' },
						isBanned: {
							type: 'boolean',
							nullable: true,
							description:
								'True when Kwai banned the account. Kwai then shows no videos, so the list is empty.',
						},
					},
				},
				videos: {
					type: 'array',
					description:
						'Newest first, with pinned videos where the creator put them.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							caption: { type: 'string', nullable: true },
							hashtags: { type: 'array', items: { type: 'string' } },
							createdAt: { type: 'string', nullable: true },
							durationSeconds: { type: 'number', nullable: true },
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
							coverUrl: { type: 'string', nullable: true },
							videoUrl: {
								type: 'string',
								nullable: true,
								description:
									'The MP4 file. A signed link that expires after a few hours: download it, do not store it.',
							},
							stats: { $ref: 'kwai.Stat' },
							soundName: { type: 'string', nullable: true },
							isPinned: { type: 'boolean', nullable: true },
							author: { $ref: 'kwai.Author', nullable: true },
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
export const kwaiDefinitions: Record<string, () => unknown> = {
	'kwai.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			encryptedId: {
				type: 'string',
				nullable: true,
				description:
					"Kwai's encrypted user id (its `eid`), as in m.kwai.com/user/{encryptedId}, when the page carries it.",
			},
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			isVerified: { type: 'boolean', nullable: true },
			url: { type: 'string' },
		},
	}),
	'kwai.Stat': () => ({
		type: 'object',
		properties: {
			views: { type: 'integer', nullable: true },
			likes: { type: 'integer', nullable: true },
			comments: { type: 'integer', nullable: true },
			shares: { type: 'integer', nullable: true },
		},
	}),
};
