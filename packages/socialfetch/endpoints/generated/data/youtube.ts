// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const youtubeOperations: Record<string, () => unknown> = {
	'youtube.analyzeVideoComments': () => ({
		vendorId: 'youtube.video.comments.analysis.get',
		method: 'GET',
		path: '/v1/youtube/videos/comments/analysis',
		fields: [
			['url', 'query', 'url'],
			['order', 'query', 'order'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the YouTube video whose comments should be listed.',
				},
				order: {
					type: 'string',
					enum: ['top', 'newest'],
					description:
						'Comment sort order to analyze. Defaults to `top` for the strongest signal.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				commentCount: { type: 'integer' },
				totalLikes: { type: 'integer' },
				totalReplies: { type: 'integer' },
				avgLikes: { type: 'number' },
				questionCount: { type: 'integer' },
				creatorCommentCount: { type: 'integer' },
				verifiedCommentCount: { type: 'integer' },
				topComments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string' },
							publishedTimeText: { type: 'string', nullable: true },
							likeCount: { type: 'integer' },
							replyCount: { type: 'integer' },
							repliesCursor: { type: 'string', nullable: true },
							author: { $ref: 'youtube.Author' },
						},
					},
				},
				keywords: {
					type: 'array',
					description:
						'Frequent content words from comment text (stopwords stripped), up to 12.',
					items: {
						type: 'object',
						properties: {
							word: { type: 'string' },
							count: { type: 'integer' },
						},
					},
				},
			},
		},
	}),
	'youtube.getChannel': () => ({
		vendorId: 'youtube.channel.get',
		method: 'GET',
		path: '/v1/youtube/channel',
		fields: [
			['channelId', 'query', 'channelId'],
			['handle', 'query', 'handle'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'Optional YouTube channel id for the request.',
				},
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Optional YouTube channel handle for the request.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional YouTube channel URL for the request.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				channel: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['youtube'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						profileUrl: { type: 'string' },
						platformUserId: { type: 'string' },
						country: { type: 'string', nullable: true },
						joinedDateText: {
							type: 'string',
							nullable: true,
							description:
								'Human-readable join date text from YouTube when available (not guaranteed to parse to a calendar date).',
						},
						email: {
							type: 'string',
							nullable: true,
							description:
								'Public contact email the channel lists in its description, when it has one.',
						},
						hasBusinessEmail: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether the channel has set a business email on YouTube. YouTube shows the address only to signed-in viewers, so it isn't returned; use `email` for an address the channel publishes in its description.",
						},
						externalLinks: {
							type: 'array',
							description:
								'Deduplicated outbound links associated with the channel when available.',
							items: { type: 'string' },
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						subscribers: { type: 'integer', nullable: true },
						videos: { type: 'integer', nullable: true },
						views: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'youtube.getChannelCommunityPosts': () => ({
		vendorId: 'youtube.channel.communityPosts.list',
		method: 'GET',
		path: '/v1/youtube/channels/community-posts',
		fields: [
			['channelId', 'query', 'channelId'],
			['handle', 'query', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'YouTube channel id whose posts should be listed.',
				},
				handle: {
					type: 'string',
					description:
						'YouTube channel handle whose posts should be listed, with or without a leading @.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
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
						'Whether the channel was found. `found` may still have no posts.',
				},
				channel: { $ref: 'youtube.Channel', nullable: true },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						description:
							"A post from the channel's Posts tab. `publishedAt` is estimated from YouTube's relative label (such as `3 weeks ago`), so treat it as approximate.",
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							text: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							publishedTimeText: { type: 'string', nullable: true },
							media: { $ref: 'youtube.Media' },
							metrics: {
								type: 'object',
								properties: { likes: { type: 'integer', nullable: true } },
							},
						},
					},
				},
				page: { $ref: 'youtube.Page' },
			},
		},
	}),
	'youtube.getChannelLiveStreams': () => ({
		vendorId: 'youtube.channel.liveStreams.list',
		method: 'GET',
		path: '/v1/youtube/channels/live-streams',
		fields: [
			['channelId', 'query', 'channelId'],
			['handle', 'query', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description:
						'YouTube channel id whose live streams should be listed, such as `UCWsDFcIhY2DBi3GB5uykGXA`.',
				},
				handle: {
					type: 'string',
					description:
						'YouTube channel handle whose live streams should be listed, with or without a leading @.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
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
						'Whether the channel was found. `found` may still have no streams.',
				},
				streams: {
					type: 'array',
					description:
						'Streams on this page, newest first, with any stream on air now at the top.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							status: {
								type: 'string',
								nullable: true,
								enum: ['live', 'upcoming', 'ended', null],
								description:
									"`live` while the stream is on air, `upcoming` for a scheduled stream, `ended` for a past stream; null when YouTube doesn't say.",
							},
							viewCount: {
								type: 'integer',
								nullable: true,
								description:
									'Views of a past stream, as YouTube rounds them (`2.3M` is 2300000). Null while live or upcoming.',
							},
							watchingCount: {
								type: 'integer',
								nullable: true,
								description:
									'People watching now, as YouTube rounds it. Only set while the stream is live.',
							},
							viewCountText: {
								type: 'string',
								nullable: true,
								description:
									'The count label YouTube shows, such as `2.3M`, `33K watching` or `16 waiting`. Never a start time.',
							},
							publishedTimeText: {
								type: 'string',
								nullable: true,
								description:
									'The time label YouTube shows, such as `Streamed 2d ago`, or `Scheduled for 11/20/26, 3:00 PM` for an upcoming stream. A scheduled time carries no time zone, so it is left as text rather than parsed.',
							},
							durationSeconds: { type: 'integer', nullable: true },
							durationText: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'youtube.Page2' },
			},
		},
	}),
	'youtube.getChannelPlaylists': () => ({
		vendorId: 'youtube.channel.playlists.list',
		method: 'GET',
		path: '/v1/youtube/channels/playlists',
		fields: [
			['channelId', 'query', 'channelId'],
			['handle', 'query', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description:
						'YouTube channel id whose playlists should be listed, such as `UCHnyfMqiRRG1u-2MsSQLbXA`.',
				},
				handle: {
					type: 'string',
					description:
						'YouTube channel handle whose playlists should be listed, with or without a leading @.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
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
						'Whether the channel was found. `found` may still have no playlists.',
				},
				channel: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['youtube'] },
						platformUserId: { type: 'string', nullable: true },
						handle: {
							type: 'string',
							nullable: true,
							description:
								'YouTube channel handle without the leading @, when available.',
						},
						displayName: { type: 'string', nullable: true },
						profileUrl: { type: 'string', nullable: true },
					},
				},
				playlists: {
					type: 'array',
					description:
						'Playlists on this page, in the order the channel shows them.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							videoCount: { type: 'integer', nullable: true },
							firstVideoId: {
								type: 'string',
								nullable: true,
								description:
									"Id of the playlist's first video, which YouTube uses as its cover, when available.",
							},
						},
					},
				},
				page: { $ref: 'youtube.Page2' },
			},
		},
	}),
	'youtube.getChannelShorts': () => ({
		vendorId: 'youtube.channel.shorts.list',
		method: 'GET',
		path: '/v1/youtube/channels/shorts',
		fields: [
			['channelId', 'query', 'channelId'],
			['handle', 'query', 'handle'],
			['sortBy', 'query', 'sortBy'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'Optional YouTube channel id for the request.',
				},
				handle: {
					type: 'string',
					description: 'Optional YouTube channel handle for the request.',
				},
				sortBy: {
					type: 'string',
					enum: ['latest', 'popular'],
					description: 'Optional sort order for the returned YouTube Shorts.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				shorts: {
					type: 'array',
					description:
						'YouTube Shorts returned for the resolved channel. This array may be empty when the channel resolves but there are no Shorts in the returned page.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							viewCountText: { type: 'string', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							commentCountText: { type: 'string', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							likeCountText: { type: 'string', nullable: true },
							publishDate: { type: 'string', nullable: true },
							genre: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							durationFormatted: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'youtube.Page' },
			},
		},
	}),
	'youtube.getChannelVideos': () => ({
		vendorId: 'youtube.channel.videos.list',
		method: 'GET',
		path: '/v1/youtube/channels/videos',
		fields: [
			['channelId', 'query', 'channelId'],
			['handle', 'query', 'handle'],
			['sortBy', 'query', 'sortBy'],
			['cursor', 'query', 'cursor'],
			['includeExtras', 'query', 'includeExtras'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'Optional YouTube channel id for the request.',
				},
				handle: {
					type: 'string',
					description: 'Optional YouTube channel handle for the request.',
				},
				sortBy: {
					type: 'string',
					enum: ['latest', 'popular'],
					description: 'Optional sort order for the returned YouTube videos.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				includeExtras: {
					type: 'boolean',
					description:
						'Optional flag to include richer per-video metadata when available.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				videos: {
					type: 'array',
					description:
						'YouTube videos returned for the resolved channel. This array may be empty when the channel resolves but there are no videos in the returned page.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							viewCountText: { type: 'string', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the video was published, when available.',
							},
							publishedTimeText: { type: 'string', nullable: true },
							durationSeconds: { type: 'integer', nullable: true },
							durationText: { type: 'string', nullable: true },
							channelTitle: { type: 'string', nullable: true },
							channelThumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Channel thumbnail image URL shown alongside the video when available.',
							},
							description: { type: 'string', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							commentCountText: { type: 'string', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							likeCountText: { type: 'string', nullable: true },
							publishDate: { type: 'string', nullable: true },
							genre: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							durationFormatted: { type: 'string', nullable: true },
							labels: {
								$ref: 'youtube.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'youtube.Page' },
			},
		},
	}),
	'youtube.getCommunityPost': () => ({
		vendorId: 'youtube.community.post.get',
		method: 'GET',
		path: '/v1/youtube/community-posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public YouTube community post URL.',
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
						text: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						publishedTimeText: { type: 'string', nullable: true },
					},
				},
				channel: { $ref: 'youtube.Channel', nullable: true },
				media: { $ref: 'youtube.Media' },
				metrics: {
					type: 'object',
					nullable: true,
					properties: { likes: { type: 'integer', nullable: true } },
				},
			},
		},
	}),
	'youtube.getPlaylist': () => ({
		vendorId: 'youtube.playlist.get',
		method: 'GET',
		path: '/v1/youtube/playlists',
		fields: [
			['playlistId', 'query', 'playlistId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				playlistId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description:
						'YouTube playlist id, or a YouTube playlist URL (the `list` query value is used when present).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'Opaque pagination cursor from `data.page.nextCursor` of a previous response. Omit for the first page. Send the same `playlistId` on every page.',
				},
			},
			required: ['playlistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				playlist: {
					type: 'object',
					nullable: true,
					description:
						'Playlist summary when found. On pages after the first, `title`, `owner` and `totalVideos` are null.',
					properties: {
						id: { type: 'string' },
						title: { type: 'string', nullable: true },
						owner: { $ref: 'youtube.Channel', nullable: true },
						totalVideos: {
							type: 'integer',
							nullable: true,
							description:
								'Reported total number of videos in the playlist when available.',
						},
					},
				},
				videos: {
					type: 'array',
					description:
						'Videos in the playlist when found. This array is empty when the playlist is not found.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							durationSeconds: { type: 'integer', nullable: true },
							durationText: { type: 'string', nullable: true },
							channelTitle: { type: 'string', nullable: true },
							channelUrl: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass as `cursor` in the next request when `hasMore` is true; otherwise null.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'youtube.getTrendingShorts': () => ({
		vendorId: 'youtube.shorts.trending.list',
		method: 'GET',
		path: '/v1/youtube/shorts/trending',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				shorts: {
					type: 'array',
					description:
						'Trending YouTube Shorts for this request—typically about 48 items. Call the endpoint again for another fresh batch that may include Shorts not returned earlier.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							viewCountText: { type: 'string', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							likeCountText: { type: 'string', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							commentCountText: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							publishedDateText: { type: 'string', nullable: true },
							channel: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									handle: { type: 'string', nullable: true },
									title: { type: 'string', nullable: true },
								},
							},
							keywords: { type: 'array', items: { type: 'string' } },
							durationMs: { type: 'integer', nullable: true },
							durationText: { type: 'string', nullable: true },
						},
					},
				},
				totalResults: {
					type: 'integer',
					description:
						'Number of Shorts in `data.shorts` for this response (typically about 48 when the feed is available).',
				},
			},
		},
	}),
	'youtube.getVideo': () => ({
		vendorId: 'youtube.video.get',
		method: 'GET',
		path: '/v1/youtube/videos',
		fields: [
			['url', 'query', 'url'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the YouTube video. Shorts URLs are also supported.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Optional preferred language for returned text when the source supports localization.',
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
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						descriptionLinks: { type: 'array', items: { type: 'string' } },
						thumbnailUrl: { type: 'string' },
						publishedAt: { type: 'string', nullable: true },
						publishDateText: { type: 'string', nullable: true },
						durationMs: { type: 'integer', nullable: true },
						durationFormatted: { type: 'string', nullable: true },
						genre: { type: 'string', nullable: true },
						keywords: { type: 'array', items: { type: 'string' } },
						isPaidPromotion: { type: 'boolean' },
						isMadeWithAi: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the video is labelled as made with AI or containing altered or synthetic content, or null when the source does not say.',
						},
						aiDisclosure: {
							type: 'string',
							nullable: true,
							description:
								'Disclosure text shown with the video about AI or altered content, such as auto-dubbed audio, when available.',
						},
					},
				},
				channel: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['youtube'] },
						handle: {
							type: 'string',
							nullable: true,
							description:
								'YouTube channel handle without a leading @, or null when the channel has none (a Topic channel, for one); its id is in platformUserId (N309).',
						},
						displayName: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						platformUserId: { type: 'string' },
						subscriberCountText: {
							type: 'string',
							nullable: true,
							description:
								'Human-readable subscriber count label shown for the channel, such as 1.01K subscribers, when available.',
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						views: { type: 'integer', nullable: true },
						likes: { type: 'integer', nullable: true },
						comments: { type: 'integer', nullable: true },
					},
				},
				chapters: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							startTimeText: { type: 'string', nullable: true },
							startTimeSeconds: { type: 'number' },
						},
					},
				},
				captions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							label: { type: 'string' },
							languageCode: { type: 'string' },
							kind: { type: 'string', nullable: true },
							isTranslatable: { type: 'boolean' },
						},
					},
				},
				musicCredits: {
					type: 'array',
					description:
						"Songs YouTube credits in the description's Music section, in order. Empty when there's none.",
					items: {
						type: 'object',
						description:
							"A song credited in the video's description (its Music section).",
						properties: {
							song: { type: 'string', nullable: true },
							artist: { type: 'string', nullable: true },
							album: { type: 'string', nullable: true },
							writers: { type: 'string', nullable: true },
							licensedToYouTubeBy: { type: 'string', nullable: true },
						},
					},
				},
				relatedVideos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: { type: 'string' },
							thumbnailUrl: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							publishedTimeText: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							viewCountText: { type: 'string', nullable: true },
							durationSeconds: { type: 'integer', nullable: true },
							durationText: { type: 'string', nullable: true },
							channel: {
								type: 'object',
								nullable: true,
								properties: {
									displayName: { type: 'string', nullable: true },
									handle: { type: 'string', nullable: true },
									profileUrl: { type: 'string', nullable: true },
									platformUserId: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'youtube.getVideoCommentReplies': () => ({
		vendorId: 'youtube.video.comments.replies.list',
		method: 'GET',
		path: '/v1/youtube/videos/comments/replies',
		fields: [
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Comment `repliesCursor` from Video Comments endpoint, or `page.nextCursor` to paginate replies.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['cursor'],
		},
		output: {
			type: 'object',
			properties: {
				replies: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							publishedAt: { type: 'string', nullable: true },
							publishedTimeText: { type: 'string', nullable: true },
							replyLevel: { type: 'integer' },
							likes: { type: 'integer' },
							replyCount: { type: 'integer' },
							author: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									channelId: { type: 'string', nullable: true },
									channelUrl: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
									isVerified: { type: 'boolean' },
									isCreator: { type: 'boolean' },
								},
							},
							labels: {
								$ref: 'youtube.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: { type: 'string', nullable: true },
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'youtube.getVideoComments': () => ({
		vendorId: 'youtube.video.comments.list',
		method: 'GET',
		path: '/v1/youtube/videos/comments',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['order', 'query', 'order'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the YouTube video whose comments should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque cursor from a previous response to fetch the next page.',
				},
				order: {
					type: 'string',
					enum: ['top', 'newest'],
					description:
						'Comment sort order. `top` returns highest-ranked comments; `newest` returns the most recent comments.',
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
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string' },
							publishedTimeText: { type: 'string', nullable: true },
							likeCount: { type: 'integer' },
							replyCount: { type: 'integer' },
							repliesCursor: { type: 'string', nullable: true },
							author: { $ref: 'youtube.Author' },
							labels: {
								$ref: 'youtube.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: { type: 'string', nullable: true },
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'youtube.getVideoSponsors': () => ({
		vendorId: 'youtube.video.sponsors.get',
		method: 'GET',
		path: '/v1/youtube/videos/sponsors',
		fields: [
			['url', 'query', 'url'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the YouTube video to check, such as `https://www.youtube.com/watch?v=AVO0ifle-OU`, or its 11-character id. Shorts URLs are also supported.',
				},
				language: {
					type: 'string',
					pattern: '^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$',
					description:
						'Language code of the captions to read for spoken sponsor mentions, such as `en` or `es`.',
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
						title: { type: 'string', nullable: true },
						isPaidPromotion: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether YouTube shows the video's paid promotion disclosure. This is YouTube's own flag; null when unknown.",
						},
						channel: {
							type: 'object',
							nullable: true,
							properties: {
								platform: { type: 'string', enum: ['youtube'] },
								platformUserId: { type: 'string', nullable: true },
								handle: {
									type: 'string',
									nullable: true,
									description:
										'YouTube channel handle without the leading @, when available.',
								},
								displayName: { type: 'string', nullable: true },
								profileUrl: { type: 'string', nullable: true },
								avatarUrl: { type: 'string', nullable: true },
							},
						},
					},
				},
				sponsors: {
					type: 'array',
					description:
						'Suspected sponsors, strongest first. Empty when no sponsor was found.',
					items: {
						type: 'object',
						description:
							"A suspected sponsor, inferred from the video's description, links, promo codes and captions. Not an official YouTube field.",
						properties: {
							name: { type: 'string' },
							website: { type: 'string', nullable: true },
							confidence: {
								type: 'string',
								nullable: true,
								enum: ['high', 'medium', 'low', null],
								description:
									'How strongly the evidence points to a sponsorship: `high` when the text calls it a sponsor, `medium` for a partner tag, promo code or discount, `low` for little more than a link. Inferred, so check the evidence. Null when not rated.',
							},
							evidence: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										source: {
											type: 'string',
											nullable: true,
											description:
												'Where the evidence was found, such as `description`, `description_link` or `transcript`.',
										},
										text: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				transcriptChecked: {
					type: 'boolean',
					nullable: true,
					description:
						"Whether the video's captions were read for spoken sponsor mentions; null when unknown.",
				},
			},
		},
	}),
	'youtube.getVideoTranscript': () => ({
		vendorId: 'youtube.video.transcript.get',
		method: 'GET',
		path: '/v1/youtube/videos/transcript',
		fields: [
			['url', 'query', 'url'],
			['language', 'query', 'language'],
			['originalAudio', 'query', 'originalAudio'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the YouTube video whose transcript should be returned.',
				},
				language: {
					type: 'string',
					pattern: '^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$',
					description:
						'Optional language code to prefer when multiple transcripts exist: a two- or three-letter code (`en`, `es`), optionally with a region or script (`en-US`, `pt-BR`, `zh-Hans`). See `availableLanguages` for the codes a video offers.',
				},
				originalAudio: {
					type: 'boolean',
					description:
						"When `true`, only return captions in the video's original spoken language, and ignore `language`. If the original language can't be identified or has no captions, `transcript` is `null`. Default: `false`.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'lookup_failed'],
				},
				video: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						type: {
							type: 'string',
							nullable: true,
							enum: ['video', 'short', null],
							description:
								'`video` for a regular video, `short` for a YouTube Short. `null` when unknown.',
						},
					},
				},
				transcript: {
					type: 'object',
					nullable: true,
					description:
						'Transcript content when available for the resolved video. `null` when the video has no readable transcript; such lookups are free.',
					properties: {
						segments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									startMs: { type: 'integer' },
									endMs: { type: 'integer' },
								},
							},
						},
						plainText: { type: 'string' },
						language: {
							type: 'string',
							description:
								'Human-readable transcript language label when reported by the lookup.',
						},
						languageCode: {
							type: 'string',
							nullable: true,
							description:
								"Language code of the caption track that was returned, as listed in `availableLanguages`. `null` when it can't be determined reliably.",
						},
						autoGenerated: {
							type: 'boolean',
							nullable: true,
							description:
								"`true` when the returned captions were generated automatically by YouTube, `false` when they were uploaded by the creator. `null` when it can't be determined reliably.",
						},
					},
				},
				availableLanguages: {
					type: 'array',
					description:
						'Caption tracks the video offers, including when `transcript` is `null`. Empty when the video has none or the lookup did not resolve.',
					items: {
						type: 'object',
						properties: {
							code: {
								type: 'string',
								description:
									'Language code of the caption track. Pass it as `language` to request this track.',
							},
							name: {
								type: 'string',
								nullable: true,
								description:
									'Human-readable language name, for example `English` or `Portuguese (Brazil)`. `null` when not reported.',
							},
							autoGenerated: {
								type: 'boolean',
								description:
									'`true` for captions generated automatically by YouTube, `false` for captions uploaded by the creator.',
							},
						},
					},
				},
			},
		},
	}),
	'youtube.search': () => ({
		vendorId: 'youtube.search.list',
		method: 'GET',
		path: '/v1/youtube/search',
		fields: [
			['query', 'query', 'query'],
			['uploadDate', 'query', 'uploadDate'],
			['sortBy', 'query', 'sortBy'],
			['type', 'query', 'type'],
			['duration', 'query', 'duration'],
			['region', 'query', 'region'],
			['cursor', 'query', 'cursor'],
			['includeExtras', 'query', 'includeExtras'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for YouTube content.',
				},
				uploadDate: {
					type: 'string',
					enum: ['today', 'this_week', 'this_month', 'this_year'],
					description: 'Optional upload date filter for video results.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'popular'],
					description: 'Optional sort order for search results.',
				},
				type: {
					type: 'string',
					enum: ['videos', 'shorts', 'channels', 'playlists'],
					description: 'Optional content type filter for search results.',
				},
				duration: {
					type: 'string',
					enum: ['under_3_min', 'between_3_and_20_min', 'over_20_min'],
					description:
						'Optional duration filter for video results. Applies to videos, not shorts.',
				},
				region: {
					type: 'string',
					description:
						'Optional ISO 3166-1 country code for localized search results.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				includeExtras: {
					type: 'boolean',
					description:
						'When true, returns richer per-video metadata when available. May increase response time.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				videos: { type: 'array', items: { $ref: 'youtube.Video' } },
				shorts: { type: 'array', items: { $ref: 'youtube.Video' } },
				channels: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							handle: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							subscriberCount: { type: 'integer', nullable: true },
							subscriberCountText: { type: 'string', nullable: true },
							badges: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				playlists: { type: 'array', items: { $ref: 'youtube.Playlist' } },
				shelves: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							items: { type: 'array', items: { $ref: 'youtube.Video' } },
						},
					},
				},
				liveStreams: { type: 'array', items: { $ref: 'youtube.Video' } },
				totalResults: {
					type: 'integer',
					description:
						'Count of top-level result rows returned in this response across all buckets.',
				},
				page: { $ref: 'youtube.Page' },
			},
		},
	}),
	'youtube.searchChannel': () => ({
		vendorId: 'youtube.channel.search.list',
		method: 'GET',
		path: '/v1/youtube/channels/search',
		fields: [
			['handle', 'query', 'handle'],
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'YouTube channel handle to search inside, with or without a leading @.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: "Text to search for in the channel's uploads.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['handle', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				handle: { type: 'string' },
				query: { type: 'string' },
				videos: { type: 'array', items: { $ref: 'youtube.Video' } },
				shorts: { type: 'array', items: { $ref: 'youtube.Video' } },
				liveStreams: { type: 'array', items: { $ref: 'youtube.Video' } },
				playlists: { type: 'array', items: { $ref: 'youtube.Playlist' } },
				totalResults: { type: 'integer' },
				page: { $ref: 'youtube.Page' },
			},
		},
	}),
	'youtube.searchHashtag': () => ({
		vendorId: 'youtube.search.hashtag.list',
		method: 'GET',
		path: '/v1/youtube/search/hashtags',
		fields: [
			['hashtag', 'query', 'hashtag'],
			['type', 'query', 'type'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				hashtag: {
					type: 'string',
					minLength: 1,
					maxLength: 256,
					description: 'Hashtag to search for. A leading # is optional.',
				},
				type: {
					type: 'string',
					enum: ['all', 'shorts'],
					description: 'Optional content filter.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['hashtag'],
		},
		output: {
			type: 'object',
			properties: {
				hashtag: { type: 'string' },
				type: { type: 'string', enum: ['all', 'shorts'] },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							kind: { type: 'string', enum: ['video', 'short'] },
							url: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							channel: { $ref: 'youtube.Channel2', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							viewCountText: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							publishedTimeText: { type: 'string', nullable: true },
							durationSeconds: { type: 'integer', nullable: true },
							durationText: { type: 'string', nullable: true },
							badges: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				totalResults: { type: 'integer' },
				page: { $ref: 'youtube.Page' },
			},
		},
	}),
	'youtube.searchSuggestions': () => ({
		vendorId: 'youtube.search.suggestions.list',
		method: 'GET',
		path: '/v1/youtube/search/suggestions',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'The text typed so far, whole or partial, such as `mr beast`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				suggestions: {
					type: 'array',
					description:
						'Suggestions in the order YouTube shows them. Empty when YouTube has none.',
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							type: {
								type: 'string',
								enum: ['query', 'channel'],
								description:
									'`query` for a search phrase, `channel` when YouTube suggests a channel.',
							},
							channel: {
								type: 'object',
								nullable: true,
								properties: {
									platform: { type: 'string', enum: ['youtube'] },
									platformUserId: { type: 'string', nullable: true },
									handle: {
										type: 'string',
										nullable: true,
										description:
											'YouTube channel handle without the leading @, when available.',
									},
									displayName: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				totalSuggestions: { type: 'integer' },
			},
		},
	}),
};
export const youtubeDefinitions: Record<string, () => unknown> = {
	'youtube.Author': () => ({
		type: 'object',
		properties: {
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			platformUserId: { type: 'string' },
			verified: { type: 'boolean' },
			creator: { type: 'boolean' },
			avatarUrl: { type: 'string', nullable: true },
			channelUrl: { type: 'string', nullable: true },
		},
	}),
	'youtube.Channel': () => ({
		type: 'object',
		properties: {
			platform: { type: 'string', enum: ['youtube'] },
			platformUserId: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			profileUrl: { type: 'string', nullable: true },
		},
	}),
	'youtube.Channel2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
		},
	}),
	'youtube.Label': () => ({
		type: 'object',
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
			sentiment: { type: 'string', enum: ['positive', 'neutral', 'negative'] },
		},
	}),
	'youtube.Media': () => ({
		type: 'object',
		properties: {
			imageUrls: { type: 'array', items: { type: 'string' } },
			linkedVideo: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					url: { type: 'string' },
					title: { type: 'string', nullable: true },
					thumbnailUrl: { type: 'string', nullable: true },
					publishedAt: { type: 'string', nullable: true },
					publishedTimeText: { type: 'string', nullable: true },
					viewCount: { type: 'integer', nullable: true },
					viewCountText: { type: 'string', nullable: true },
					durationSeconds: { type: 'integer', nullable: true },
					durationText: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'youtube.Page': () => ({
		type: 'object',
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when another page exists.',
			},
			hasMore: { type: 'boolean' },
		},
	}),
	'youtube.Page2': () => ({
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
	}),
	'youtube.Playlist': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			videoCount: { type: 'integer', nullable: true },
			videoId: {
				type: 'string',
				nullable: true,
				description:
					'Representative video id shown for the playlist when available.',
			},
			videoUrl: { type: 'string', nullable: true },
			channel: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					title: { type: 'string', nullable: true },
					handle: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'youtube.Video': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			kind: { type: 'string', enum: ['video', 'short', 'live'] },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			channel: { $ref: 'youtube.Channel2', nullable: true },
			viewCount: { type: 'integer', nullable: true },
			viewCountText: { type: 'string', nullable: true },
			publishedAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO-8601 publish timestamp when available. May be null for some live items.',
			},
			publishedTimeText: { type: 'string', nullable: true },
			durationSeconds: { type: 'integer', nullable: true },
			durationText: { type: 'string', nullable: true },
			badges: { type: 'array', items: { type: 'string' } },
			description: { type: 'string', nullable: true },
			likeCount: { type: 'integer', nullable: true },
			likeCountText: { type: 'string', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			commentCountText: { type: 'string', nullable: true },
		},
	}),
};
