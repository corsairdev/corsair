// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const kickOperations: Record<string, () => unknown> = {
	'kick.getCategory': () => ({
		vendorId: 'kick.category.get',
		method: 'GET',
		path: '/v1/kick/categories/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 160,
					pattern: '^[A-Za-z0-9._:~-]+$',
					description: 'Kick category slug (e.g. `just-chatting`).',
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				category: { $ref: 'kick.Category', nullable: true },
			},
		},
	}),
	'kick.getChannel': () => ({
		vendorId: 'kick.channel.get',
		method: 'GET',
		path: '/v1/kick/channels/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				channel: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						userId: { type: 'integer', nullable: true },
						slug: { type: 'string' },
						url: { type: 'string', nullable: true },
						username: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						club: { type: 'string', nullable: true },
						socials: {
							$ref: 'kick.Social',
							description:
								'Social handles, normalised to a URL where the network has one.',
						},
						followers: { type: 'integer', nullable: true },
						isVerified: { type: 'boolean' },
						isAffiliate: { type: 'boolean' },
						isBanned: { type: 'boolean' },
						vodEnabled: { type: 'boolean' },
						subscriptionEnabled: { type: 'boolean' },
						subscription: {
							type: 'object',
							nullable: true,
							properties: { priceUsd: { type: 'number', nullable: true } },
						},
						canHost: { type: 'boolean', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						offlineBannerUrl: { type: 'string', nullable: true },
						subscriberBadges: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									months: { type: 'integer' },
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
						chat: {
							type: 'object',
							properties: {
								id: { type: 'integer', nullable: true },
								mode: { type: 'string', nullable: true },
								slowMode: {
									type: 'object',
									properties: {
										enabled: { type: 'boolean', nullable: true },
										intervalSeconds: { type: 'integer', nullable: true },
									},
								},
								followersOnly: {
									type: 'object',
									properties: {
										enabled: { type: 'boolean', nullable: true },
										minMinutes: { type: 'integer', nullable: true },
									},
								},
								subscribersOnly: { type: 'boolean', nullable: true },
								emotesOnly: { type: 'boolean', nullable: true },
							},
						},
						recentCategories: {
							type: 'array',
							items: { $ref: 'kick.Category' },
						},
						links: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									title: {
										type: 'string',
										nullable: true,
										description:
											'Panel title; null when the channel has not set one or the channel record does not include it.',
									},
									description: { type: 'string', nullable: true },
									url: { type: 'string' },
									imageUrl: {
										type: 'string',
										nullable: true,
										description:
											'Panel image URL; null when the channel has not set one or the channel record does not include it.',
									},
									position: { type: 'integer', nullable: true },
								},
							},
						},
						livestream: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer' },
								slug: { type: 'string', nullable: true },
								title: { type: 'string', nullable: true },
								language: { type: 'string', nullable: true },
								languageCode: { type: 'string', nullable: true },
								isMature: { type: 'boolean', nullable: true },
								startedAt: {
									type: 'string',
									nullable: true,
									description:
										'When the stream started. ISO 8601 UTC; null when the date is not available.',
								},
								viewers: { type: 'integer', nullable: true },
								category: { $ref: 'kick.Category', nullable: true },
								tags: { type: 'array', items: { type: 'string' } },
								thumbnailUrl: { type: 'string', nullable: true },
								videoId: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'kick.getChannelLeaderboard': () => ({
		vendorId: 'kick.channel.leaderboard.get',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/leaderboard',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				leaderboard: {
					type: 'object',
					nullable: true,
					properties: {
						enabled: {
							type: 'object',
							properties: {
								allTime: { type: 'boolean' },
								week: { type: 'boolean' },
								month: { type: 'boolean' },
							},
						},
						allTime: { type: 'array', items: { $ref: 'kick.AllTime' } },
						week: { type: 'array', items: { $ref: 'kick.AllTime' } },
						month: { type: 'array', items: { $ref: 'kick.AllTime' } },
					},
				},
			},
		},
	}),
	'kick.getChannelLivestream': () => ({
		vendorId: 'kick.channel.livestream.get',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/livestream',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` with a null livestream when the channel is offline; `not_found` when the channel slug does not resolve.',
				},
				livestream: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						slug: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						languageCode: { type: 'string', nullable: true },
						isMature: { type: 'boolean', nullable: true },
						startedAt: {
							type: 'string',
							nullable: true,
							description:
								"When this route says the stream started; it is the stream record's creation time and can differ by a few seconds from the channel route. ISO 8601 UTC; null when the date is not available.",
						},
						viewers: { type: 'integer', nullable: true },
						category: { $ref: 'kick.Category', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						thumbnailUrl: { type: 'string', nullable: true },
						videoId: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'kick.getClip': () => ({
		vendorId: 'kick.clip.get',
		method: 'GET',
		path: '/v1/kick/clips/{clipId}',
		fields: [['clipId', 'path', 'clipId']],
		input: {
			type: 'object',
			properties: {
				clipId: {
					anyOf: [
						{ type: 'string', pattern: '^clip_[A-Za-z0-9]{1,64}$' },
						{ type: 'integer' },
					],
					description: 'Kick clip id.',
				},
			},
			required: ['clipId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				clip: { $ref: 'kick.Clip', nullable: true },
			},
		},
	}),
	'kick.getClipTranscript': () => ({
		vendorId: 'kick.clip.transcript.get',
		method: 'GET',
		path: '/v1/kick/clips/{clipId}/transcript',
		fields: [
			['clipId', 'path', 'clipId'],
			['allowLongTranscription', 'query', 'allowLongTranscription'],
		],
		input: {
			type: 'object',
			properties: {
				clipId: {
					anyOf: [
						{ type: 'string', pattern: '^clip_[A-Za-z0-9]{1,64}$' },
						{ type: 'integer' },
					],
					description: 'Kick clip id.',
				},
				allowLongTranscription: {
					type: 'boolean',
					description:
						'Lifts the 2-minute limit on AI transcription. A transcript then costs 10 credits per started minute of video, short clips included (plus the base 1), billed up to 60 minutes; a video with no transcript stays at the base price. Long videos can take a minute or more.',
				},
			},
			required: ['clipId'],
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
						"Plain transcript text of the clip's audio. Null when no speech was detected.",
				},
				transcriptSource: {
					type: 'string',
					nullable: true,
					enum: ['captions', 'ai', null],
					description:
						'`ai` when the audio was transcribed with AI, `captions` when the clip carried captions; null when there is no transcript.',
				},
			},
		},
	}),
	'kick.getUser': () => ({
		vendorId: 'kick.user.get',
		method: 'GET',
		path: '/v1/kick/users/{username}',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_.-]+$',
					description:
						'Kick account name, with underscores where the channel slug has hyphens (e.g. `alfalfa_kid`).',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						username: { type: 'string' },
						slug: {
							type: 'string',
							nullable: true,
							description:
								'Channel-form slug (hyphens); null when the account does not provide one.',
						},
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						club: { type: 'string', nullable: true },
						socials: {
							$ref: 'kick.Social',
							description:
								'Social handles, normalised to a URL where the network has one.',
						},
						createdAt: {
							type: 'string',
							nullable: true,
							description:
								'When the account was created. ISO 8601 UTC; null when the date is not available.',
						},
						isStaff: { type: 'boolean', nullable: true },
						level: { type: 'integer', nullable: true },
						badges: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									type: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									level: { type: 'integer', nullable: true },
									selected: { type: 'boolean', nullable: true },
									sortOrder: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
				degraded: {
					type: 'boolean',
					description:
						'True when the account fields (createdAt, level, badges, staff flag) are unavailable and null.',
				},
			},
		},
	}),
	'kick.getVideo': () => ({
		vendorId: 'kick.video.get',
		method: 'GET',
		path: '/v1/kick/videos/{videoId}',
		fields: [['videoId', 'path', 'videoId']],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{
							type: 'string',
							pattern:
								'^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
						},
						{ type: 'integer' },
					],
					description: 'VOD UUID, the id Kick pages use.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`restricted` when the video exists but is subscriber-only; its metadata is returned and `playbackUrl` is null.',
				},
				video: { $ref: 'kick.Video', nullable: true },
			},
		},
	}),
	'kick.listCategories': () => ({
		vendorId: 'kick.categories.list',
		method: 'GET',
		path: '/v1/kick/categories',
		fields: [
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description: 'Page number, 1 to 20; Kick lists no deeper pages.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				categories: { type: 'array', items: { $ref: 'kick.Category' } },
				page: { $ref: 'kick.Page' },
			},
		},
	}),
	'kick.listCategoryGroups': () => ({
		vendorId: 'kick.categories.groups',
		method: 'GET',
		path: '/v1/kick/category-groups',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				groups: { type: 'array', items: { $ref: 'kick.Group' } },
			},
		},
	}),
	'kick.listChannelChatters': () => ({
		vendorId: 'kick.channel.chatters.list',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/chatters',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				channel: {
					type: 'object',
					nullable: true,
					properties: { id: { type: 'integer' }, slug: { type: 'string' } },
				},
				chatters: { type: 'array', items: { $ref: 'kick.Chatter' } },
				moderators: { type: 'array', items: { $ref: 'kick.Chatter' } },
				vips: { type: 'array', items: { $ref: 'kick.Chatter' } },
				ogs: { type: 'array', items: { $ref: 'kick.Chatter' } },
				bots: { type: 'array', items: { $ref: 'kick.Chatter' } },
				totalCount: { type: 'integer', nullable: true },
			},
		},
	}),
	'kick.listChannelClips': () => ({
		vendorId: 'kick.channel.clips.list',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/clips',
		fields: [
			['slug', 'path', 'slug'],
			['sort', 'query', 'sort'],
			['time', 'query', 'time'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
				sort: {
					type: 'string',
					enum: ['view', 'date'],
					description:
						"`view` (most viewed) or `date` (newest). Default: `view`. With `date`, each clip's `likes`, `livestreamId` and `videoOffsetSeconds` are null.",
				},
				time: {
					type: 'string',
					enum: ['all', 'month', 'week', 'day'],
					description:
						'Time window. Default: `all`. With `sort=date`, `day`, `week` and `month` are the last 1, 7 and 30 days, and the final page can be empty.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				clips: {
					type: 'array',
					description:
						'A page of clips. With `sort=date`, `likes`, `livestreamId` and `videoOffsetSeconds` are null.',
					items: { $ref: 'kick.Clip' },
				},
				page: { $ref: 'kick.Page' },
			},
		},
	}),
	'kick.listChannelEmotes': () => ({
		vendorId: 'kick.channel.emotes.list',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/emotes',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				channelEmotes: { type: 'array', items: { $ref: 'kick.ChannelEmote' } },
				globalEmotes: { type: 'array', items: { $ref: 'kick.ChannelEmote' } },
				emoji: { type: 'array', items: { $ref: 'kick.ChannelEmote' } },
			},
		},
	}),
	'kick.listChannelGoals': () => ({
		vendorId: 'kick.channel.goals.list',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/goals',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				goals: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							type: { type: 'string', nullable: true },
							status: { type: 'string', nullable: true },
							currentValue: { type: 'integer', nullable: true },
							targetValue: { type: 'integer', nullable: true },
							countsFromCreation: { type: 'boolean', nullable: true },
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'When the goal was created. ISO 8601 UTC; null when the date is not available.',
							},
							endsAt: {
								type: 'string',
								nullable: true,
								description:
									'When the goal ends. ISO 8601 UTC; null when the date is not available.',
							},
							achievedAt: {
								type: 'string',
								nullable: true,
								description:
									'When the goal was reached. ISO 8601 UTC; null when the date is not available.',
							},
						},
					},
				},
			},
		},
	}),
	'kick.listChannelRewards': () => ({
		vendorId: 'kick.channel.rewards.list',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/rewards',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				rewards: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							cost: { type: 'integer', nullable: true },
							description: { type: 'string', nullable: true },
							isEnabled: { type: 'boolean', nullable: true },
							isPaused: { type: 'boolean', nullable: true },
							requiresInput: { type: 'boolean', nullable: true },
							color: { type: 'string', nullable: true },
							skipsQueue: { type: 'boolean', nullable: true },
						},
					},
				},
			},
		},
	}),
	'kick.listChannelVideos': () => ({
		vendorId: 'kick.channel.videos.list',
		method: 'GET',
		path: '/v1/kick/channels/{slug}/videos',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"Kick channel slug, case-insensitive. Most replace the username's underscores with hyphens (e.g. `alfalfa-kid`, not `alfalfa_kid`), but some keep an underscore (e.g. `pala_okey`).",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				videos: { type: 'array', items: { $ref: 'kick.Video' } },
				page: {
					$ref: 'kick.Page',
					description:
						'Always one page: this list stops at 25 to 30 records and has no paging.',
				},
			},
		},
	}),
	'kick.listClips': () => ({
		vendorId: 'kick.clips.list',
		method: 'GET',
		path: '/v1/kick/clips',
		fields: [
			['category', 'query', 'category'],
			['sort', 'query', 'sort'],
			['time', 'query', 'time'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 160,
					pattern: '^[A-Za-z0-9._:~-]+$',
					description: 'Kick category slug (e.g. `just-chatting`).',
				},
				sort: {
					type: 'string',
					enum: ['view', 'date'],
					description:
						"`view` (most viewed) or `date` (newest). Default: `view` when `time` is set. With `date`, each clip's `likes`, `livestreamId` and `videoOffsetSeconds` are null.",
				},
				time: {
					type: 'string',
					enum: ['all', 'month', 'week', 'day'],
					description:
						'Time window. Default: `all` when `sort` is set. With `sort=date`, `day`, `week` and `month` are the last 1, 7 and 30 days, and the final page can be empty. With `sort=view`, the newest clips can be hours old, which shows most with `day`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				mode: {
					type: 'string',
					enum: ['global', 'category', 'latest'],
					description:
						"`global`: Kick's sortable global list; `category`: one category's clips; `latest`: the newest clips across Kick.",
				},
				clips: {
					type: 'array',
					description:
						'A page of clips. `likes`, `livestreamId` and `videoOffsetSeconds` are null unless the list is most viewed (`sort=view`).',
					items: { $ref: 'kick.Clip' },
				},
				page: { $ref: 'kick.Page' },
			},
		},
	}),
	'kick.listDrops': () => ({
		vendorId: 'kick.drops.list',
		method: 'GET',
		path: '/v1/kick/drops',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				campaigns: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							status: { type: 'string', nullable: true },
							category: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
									slug: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									bannerImageUrl: { type: 'string', nullable: true },
								},
							},
							channels: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'integer', nullable: true },
										slug: { type: 'string', nullable: true },
										bannerUrl: { type: 'string', nullable: true },
										description: { type: 'string', nullable: true },
										user: { $ref: 'kick.User', nullable: true },
									},
								},
							},
							connectUrl: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							organization: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									logoUrl: { type: 'string', nullable: true },
									restricted: { type: 'boolean', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
							rewards: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string', nullable: true },
										imageUrl: { type: 'string', nullable: true },
										requiredUnits: { type: 'integer', nullable: true },
									},
								},
							},
							rule: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
							startsAt: {
								type: 'string',
								nullable: true,
								description:
									'When the campaign starts. ISO 8601 UTC; null when the date is not available.',
							},
							endsAt: {
								type: 'string',
								nullable: true,
								description:
									'When the campaign ends. ISO 8601 UTC; null when the date is not available.',
							},
						},
					},
				},
			},
		},
	}),
	'kick.listEvents': () => ({
		vendorId: 'kick.events.list',
		method: 'GET',
		path: '/v1/kick/events',
		fields: [
			['event', 'query', 'event'],
			['include', 'query', 'include', 'repeat'],
			['featured', 'query', 'featured'],
		],
		input: {
			type: 'object',
			properties: {
				event: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					pattern: '^[A-Za-z0-9._:~-]+$',
					description: 'Event ULID or slug (e.g. `nopixel-v`).',
				},
				include: {
					type: 'array',
					minItems: 1,
					maxItems: 2,
					description:
						'When `event` is given: return its live streams or its clips instead of the event record. Send `streams` or `clips`, not both.',
					items: { type: 'string', enum: ['streams', 'clips'] },
				},
				featured: {
					type: 'boolean',
					description: 'Return the featured events instead of the browse list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the requested event id or slug does not resolve.',
				},
				featured: { type: 'boolean' },
				events: {
					type: 'array',
					nullable: true,
					items: { $ref: 'kick.Event' },
				},
				event: { $ref: 'kick.Event', nullable: true },
				streams: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							channel: { $ref: 'kick.Channel2', nullable: true },
							livestream: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									title: { type: 'string', nullable: true },
									language: { type: 'string', nullable: true },
									isMature: { type: 'boolean', nullable: true },
									showsViewerCount: {
										type: 'boolean',
										nullable: true,
										description:
											'Whether Kick makes the viewer count public; when false, `viewers` is null.',
									},
									thumbnailUrl: { type: 'string', nullable: true },
									viewers: { type: 'integer', nullable: true },
								},
							},
							user: { $ref: 'kick.User', nullable: true },
						},
					},
				},
				clips: { type: 'array', nullable: true, items: { $ref: 'kick.Clip' } },
			},
		},
	}),
	'kick.listLanguageCodes': () => ({
		vendorId: 'kick.livestreams.languages',
		method: 'GET',
		path: '/v1/kick/livestreams/languages',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Always `found`: the language list is a catalogue that can change over time.',
				},
				languages: {
					type: 'array',
					description:
						'Language codes accepted by the live directory. The list changes; treat it as indicative.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'kick.listLivestreams': () => ({
		vendorId: 'kick.livestreams.list',
		method: 'GET',
		path: '/v1/kick/livestreams',
		fields: [
			['sort', 'query', 'sort'],
			['language', 'query', 'language'],
			['categoryId', 'query', 'categoryId'],
			['groupId', 'query', 'groupId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				sort: {
					type: 'string',
					enum: ['viewers', 'featured'],
					description:
						'`viewers` (most watched) or `featured`. Default: `viewers`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Language code (e.g. `en`, `es`, `ja`).',
				},
				categoryId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Category id, 1 to 2147483647.',
				},
				groupId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Directory group id, 1 to 2147483647.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Always `found`: an empty directory is an empty result, not a miss.',
				},
				streams: { type: 'array', items: { $ref: 'kick.Stream' } },
				page: { $ref: 'kick.Page' },
			},
		},
	}),
	'kick.listTopCategories': () => ({
		vendorId: 'kick.categories.top',
		method: 'GET',
		path: '/v1/kick/top-categories',
		fields: [['limit', 'query', 'limit']],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows, 1 to 100.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				categories: { type: 'array', items: { $ref: 'kick.Category' } },
			},
		},
	}),
	'kick.listTopChannels': () => ({
		vendorId: 'kick.channels.top.list',
		method: 'GET',
		path: '/v1/kick/top-channels',
		fields: [['limit', 'query', 'limit']],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				channels: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							slug: { type: 'string' },
							username: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							followers: { type: 'integer', nullable: true },
							isLive: { type: 'boolean', nullable: true },
							isVerified: { type: 'boolean', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'kick.listTopGiftedLivestreams': () => ({
		vendorId: 'kick.livestreams.top_gifted',
		method: 'GET',
		path: '/v1/kick/livestreams/top-gifted',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				streams: { type: 'array', items: { $ref: 'kick.Stream' } },
			},
		},
	}),
	'kick.search': () => ({
		vendorId: 'kick.search',
		method: 'GET',
		path: '/v1/kick/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 3,
					maxLength: 100,
					description:
						'Words to search for, at least 3 characters. Double quotes, semicolons, backslashes, ampersands and emoji are not accepted.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				channels: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							userId: { type: 'integer', nullable: true },
							slug: { type: 'string' },
							username: { type: 'string', nullable: true },
							bio: { type: 'string', nullable: true },
							club: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							followers: { type: 'integer', nullable: true },
							isAffiliate: { type: 'boolean', nullable: true },
							isBanned: { type: 'boolean', nullable: true },
							isLive: { type: 'boolean', nullable: true },
							isVerified: { type: 'boolean' },
							subscriptionEnabled: { type: 'boolean', nullable: true },
							vodEnabled: { type: 'boolean', nullable: true },
							canHost: { type: 'boolean', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
				categories: { type: 'array', items: { $ref: 'kick.Category' } },
				tags: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
};
export const kickDefinitions: Record<string, () => unknown> = {
	'kick.AllTime': () => ({
		type: 'object',
		properties: {
			userId: { type: 'integer', nullable: true },
			username: { type: 'string', nullable: true },
			quantity: { type: 'integer', nullable: true },
		},
	}),
	'kick.Category': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			slug: { type: 'string' },
			group: {
				$ref: 'kick.Group',
				nullable: true,
				description:
					'Top-level group; null when any of its id, name or slug is missing.',
			},
			tags: { type: 'array', items: { type: 'string' } },
			description: { type: 'string', nullable: true },
			isMature: { type: 'boolean', nullable: true },
			viewers: { type: 'integer', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			followers: { type: 'integer', nullable: true },
		},
	}),
	'kick.Channel': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			slug: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			isVerified: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether it is verified; null when the record does not include it.',
			},
			isLive: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether it is live; null when the record does not include it.',
			},
			followers: { type: 'integer', nullable: true },
		},
	}),
	'kick.Channel2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			slug: { type: 'string', nullable: true },
			isVerified: { type: 'boolean', nullable: true },
		},
	}),
	'kick.ChannelEmote': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			subscribersOnly: { type: 'boolean', nullable: true },
			imageUrl: { type: 'string' },
		},
	}),
	'kick.Chatter': () => ({
		type: 'object',
		properties: {
			username: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'kick.Clip': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			livestreamId: { type: 'integer', nullable: true },
			title: { type: 'string', nullable: true },
			playbackUrl: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			durationSeconds: { type: 'integer', nullable: true },
			views: { type: 'integer', nullable: true },
			likes: { type: 'integer', nullable: true },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'When the clip was created. ISO 8601 UTC; null when the date is not available.',
			},
			startedAt: {
				type: 'string',
				nullable: true,
				description:
					'When the clipped moment started; null when the time is not available. ISO 8601 UTC; null when the date is not available.',
			},
			isMature: { type: 'boolean', nullable: true },
			category: { $ref: 'kick.Category', nullable: true },
			creator: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					username: { type: 'string', nullable: true },
					slug: { type: 'string', nullable: true },
					avatarUrl: { type: 'string', nullable: true },
				},
			},
			channel: { $ref: 'kick.Channel', nullable: true },
			videoOffsetSeconds: { type: 'integer', nullable: true },
			videoId: {
				type: 'string',
				nullable: true,
				description:
					'Source VOD id; null when the clip has no source VOD or the list does not include it.',
			},
		},
	}),
	'kick.Event': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			phase: { type: 'string', nullable: true },
			assets: {
				type: 'object',
				properties: {
					banner: { type: 'string', nullable: true },
					promoBanner: { type: 'string', nullable: true },
					promoPoster: { type: 'string', nullable: true },
					thumbnail: { type: 'string', nullable: true },
					background: { type: 'string', nullable: true },
				},
			},
			category: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					name: { type: 'string', nullable: true },
					slug: { type: 'string', nullable: true },
					bannerUrl: { type: 'string', nullable: true },
					imageUrl: { type: 'string', nullable: true },
				},
			},
			defaultLanguage: { type: 'string', nullable: true },
			languages: { type: 'array', items: { type: 'string' } },
			dropCampaignIds: { type: 'array', items: { type: 'string' } },
			startsAt: {
				type: 'string',
				nullable: true,
				description:
					'When the event starts. ISO 8601 UTC; null when the date is not available.',
			},
			endsAt: {
				type: 'string',
				nullable: true,
				description:
					'When the event ends. ISO 8601 UTC; null when the date is not available.',
			},
			livestreamCount: { type: 'integer', nullable: true },
			totalParticipants: {
				type: 'integer',
				nullable: true,
				description:
					'Participants; null in browse and featured lists, set on the event detail.',
			},
			viewCount: { type: 'integer', nullable: true },
			organiser: {
				type: 'object',
				nullable: true,
				properties: {
					role: { type: 'string', nullable: true },
					channel: { $ref: 'kick.Channel2' },
					user: { $ref: 'kick.User' },
				},
			},
		},
	}),
	'kick.Group': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			icon: { type: 'string', nullable: true },
		},
	}),
	'kick.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: { type: 'string', nullable: true },
			page: { type: 'integer' },
			lastPage: { type: 'integer', nullable: true },
		},
	}),
	'kick.Social': () => ({
		type: 'object',
		properties: {
			twitter: { type: 'string', nullable: true },
			instagram: { type: 'string', nullable: true },
			youtube: { type: 'string', nullable: true },
			discord: {
				type: 'string',
				nullable: true,
				description:
					'Discord URL or the handle the user typed; null when not set.',
			},
			tiktok: { type: 'string', nullable: true },
			facebook: { type: 'string', nullable: true },
			club: { type: 'string', nullable: true },
		},
	}),
	'kick.Stream': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string', nullable: true },
			viewers: { type: 'integer', nullable: true },
			showsViewerCount: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether Kick makes the viewer count public; when false, `viewers` is null.',
			},
			thumbnailUrl: { type: 'string', nullable: true },
			startedAt: {
				type: 'string',
				nullable: true,
				description:
					'When the stream started. ISO 8601 UTC; null when the date is not available.',
			},
			channel: { $ref: 'kick.Channel', nullable: true },
			category: { $ref: 'kick.Category', nullable: true },
			languageCode: { type: 'string', nullable: true },
			isMature: { type: 'boolean', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			url: { type: 'string', nullable: true },
		},
	}),
	'kick.User': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			username: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'kick.Video': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			livestreamId: { type: 'integer', nullable: true },
			channelId: { type: 'integer', nullable: true },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			isLive: { type: 'boolean', nullable: true },
			isMature: { type: 'boolean', nullable: true },
			startedAt: {
				type: 'string',
				nullable: true,
				description:
					'When the recording started. ISO 8601 UTC; null when the date is not available.',
			},
			durationSeconds: { type: 'integer', nullable: true },
			viewers: { type: 'integer', nullable: true },
			views: { type: 'integer', nullable: true },
			isPrivate: { type: 'boolean', nullable: true },
			isPruned: { type: 'boolean', nullable: true },
			status: { type: 'string', nullable: true },
			isSubscriberOnly: { type: 'boolean' },
			playbackUrl: { type: 'string', nullable: true },
			thumbnailUrl: {
				type: 'string',
				nullable: true,
				description:
					'Thumbnail image URL; null when no public thumbnail is available.',
			},
			categories: { type: 'array', items: { $ref: 'kick.Category' } },
			channel: { $ref: 'kick.Channel', nullable: true },
		},
	}),
};
