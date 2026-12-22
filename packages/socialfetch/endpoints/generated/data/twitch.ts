// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const twitchOperations: Record<string, () => unknown> = {
	'twitch.getClip': () => ({
		vendorId: 'twitch.clip.get',
		method: 'GET',
		path: '/v1/twitch/clips',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Twitch clip.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				clip: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						slug: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						embedUrl: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						viewCount: { type: 'integer', nullable: true },
						language: { type: 'string', nullable: true },
						durationSeconds: { type: 'number', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						isFeatured: { type: 'boolean', nullable: true },
						videoUrl: { type: 'string', nullable: true },
						game: { $ref: 'twitch.Game', nullable: true },
						broadcaster: { $ref: 'twitch.Broadcaster', nullable: true },
						curator: { $ref: 'twitch.Broadcaster', nullable: true },
						videoQualities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									quality: { type: 'string', nullable: true },
									frameRate: { type: 'number', nullable: true },
									sourceUrl: { type: 'string' },
								},
							},
						},
					},
				},
				relatedClips: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							slug: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							durationSeconds: { type: 'number', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							game: { $ref: 'twitch.Game', nullable: true },
						},
					},
				},
			},
		},
	}),
	'twitch.getClipTranscript': () => ({
		vendorId: 'twitch.clip.transcript.get',
		method: 'GET',
		path: '/v1/twitch/clips/transcript',
		fields: [
			['url', 'query', 'url'],
			['useAiFallback', 'query', 'useAiFallback'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the Twitch clip whose transcript should be returned.',
				},
				useAiFallback: {
					type: 'boolean',
					description:
						'When true and the clip has no captions, transcribes the audio with AI at no extra cost. Defaults to false, which returns captions only.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				clip: {
					type: 'object',
					nullable: true,
					properties: { id: { type: 'string' }, url: { type: 'string' } },
				},
				transcript: {
					type: 'string',
					nullable: true,
					description:
						'Plain transcript text. Null when the clip has no captions and AI was not requested, or no speech was detected.',
				},
				transcriptSource: {
					type: 'string',
					nullable: true,
					enum: ['captions', 'ai', null],
				},
			},
		},
	}),
	'twitch.getProfile': () => ({
		vendorId: 'twitch.profile.get',
		method: 'GET',
		path: '/v1/twitch/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Twitch handle to look up, with or without a leading @.',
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
						platform: { type: 'string', enum: ['twitch'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						platformUserId: { type: 'string', nullable: true },
						isPartner: { type: 'boolean', nullable: true },
						isLive: { type: 'boolean', nullable: true },
						currentViewersCount: { type: 'integer', nullable: true },
						socialLinks: {
							type: 'object',
							properties: {
								x: { type: 'string', nullable: true },
								instagram: { type: 'string', nullable: true },
								youtube: { type: 'string', nullable: true },
								tiktok: { type: 'string', nullable: true },
							},
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: { followers: { type: 'integer', nullable: true } },
				},
				recentVideos: {
					type: 'array',
					description:
						'Recent videos or broadcasts from the channel when available.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							durationSeconds: { type: 'integer', nullable: true },
							game: { $ref: 'twitch.Game', nullable: true },
						},
					},
				},
				similarStreamers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							platformUserId: { type: 'string', nullable: true },
							handle: { type: 'string', nullable: true },
							displayName: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'twitch.getProfileSchedule': () => ({
		vendorId: 'twitch.profile.schedule.get',
		method: 'GET',
		path: '/v1/twitch/profiles/{handle}/schedule',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Twitch handle to look up, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				segments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							startAt: { type: 'string', nullable: true },
							endAt: { type: 'string', nullable: true },
							isCancelled: { type: 'boolean', nullable: true },
							categories: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string', nullable: true },
										slug: { type: 'string', nullable: true },
										name: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'twitch.listProfileVideos': () => ({
		vendorId: 'twitch.profile.videos.list',
		method: 'GET',
		path: '/v1/twitch/profiles/{handle}/videos',
		fields: [
			['handle', 'path', 'handle'],
			['filterBy', 'query', 'filterBy'],
			['sortBy', 'query', 'sortBy'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Twitch handle to look up, with or without a leading @.',
				},
				filterBy: {
					type: 'string',
					enum: ['highlight', 'archive', 'upload'],
					description:
						'Optional filter for the type of Twitch videos to return. `archive`: full unedited past broadcasts (VODs). `highlight`: shorter clips curated/edited by the streamer from past broadcasts. `upload`: videos uploaded directly, not recorded from a live stream.',
				},
				sortBy: {
					type: 'string',
					enum: ['time', 'views'],
					description: 'Optional sort order.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				videos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							animatedPreviewUrl: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							durationSeconds: { type: 'integer', nullable: true },
							game: { $ref: 'twitch.Game', nullable: true },
						},
					},
				},
			},
		},
	}),
};
export const twitchDefinitions: Record<string, () => unknown> = {
	'twitch.Broadcaster': () => ({
		type: 'object',
		properties: {
			platformUserId: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			followers: { type: 'integer', nullable: true },
			isPartner: { type: 'boolean', nullable: true },
		},
	}),
	'twitch.Game': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			boxArtUrl: { type: 'string', nullable: true },
		},
	}),
};
