// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const soundCloudOperations: Record<string, () => unknown> = {
	'soundCloud.getProfile': () => ({
		vendorId: 'soundcloud.profile.get',
		method: 'GET',
		path: '/v1/soundcloud/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'SoundCloud handle to look up, with or without a leading @.',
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
						platform: { type: 'string', enum: ['soundcloud'] },
						handle: { type: 'string' },
						platformUserId: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						verified: { type: 'boolean' },
						city: { type: 'string', nullable: true },
						countryCode: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						followers: { type: 'integer', nullable: true },
						following: { type: 'integer', nullable: true },
						tracks: { type: 'integer', nullable: true },
						playlists: { type: 'integer', nullable: true },
						likes: { type: 'integer', nullable: true },
						comments: { type: 'integer', nullable: true },
						reposts: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'soundCloud.getTrack': () => ({
		vendorId: 'soundcloud.track.get',
		method: 'GET',
		path: '/v1/soundcloud/tracks',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the SoundCloud track.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				track: { $ref: 'soundCloud.Track', nullable: true },
			},
		},
	}),
	'soundCloud.listProfileTracks': () => ({
		vendorId: 'soundcloud.profile.tracks.list',
		method: 'GET',
		path: '/v1/soundcloud/profiles/{handle}/tracks',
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
					maxLength: 255,
					description: 'SoundCloud handle whose tracks should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Opaque pagination cursor from a previous response.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tracks: { type: 'array', items: { $ref: 'soundCloud.Track' } },
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Opaque cursor for the next page, or null when there is no next page.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
};
export const soundCloudDefinitions: Record<string, () => unknown> = {
	'soundCloud.Track': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string' },
			url: { type: 'string' },
			permalink: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			genre: { type: 'string', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			artworkUrl: { type: 'string', nullable: true },
			durationMs: { type: 'integer', nullable: true },
			createdAt: { type: 'string', nullable: true },
			releaseDate: { type: 'string', nullable: true },
			labelName: { type: 'string', nullable: true },
			license: { type: 'string', nullable: true },
			isrc: { type: 'string', nullable: true },
			albumTitle: { type: 'string', nullable: true },
			artistName: { type: 'string', nullable: true },
			explicit: { type: 'boolean', nullable: true },
			downloadable: { type: 'boolean' },
			artist: {
				type: 'object',
				nullable: true,
				properties: {
					platform: { type: 'string', enum: ['soundcloud'] },
					platformUserId: { type: 'string' },
					handle: { type: 'string' },
					displayName: { type: 'string', nullable: true },
					avatarUrl: { type: 'string', nullable: true },
					profileUrl: { type: 'string' },
					verified: { type: 'boolean' },
					followers: { type: 'integer', nullable: true },
				},
			},
			metrics: {
				type: 'object',
				properties: {
					plays: { type: 'integer', nullable: true },
					likes: { type: 'integer', nullable: true },
					reposts: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
					downloads: { type: 'integer', nullable: true },
				},
			},
		},
	}),
};
