// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const dailymotionOperations: Record<string, () => unknown> = {
	'dailymotion.getPlaylist': () => ({
		vendorId: 'dailymotion.playlist.get',
		method: 'GET',
		path: '/v1/dailymotion/playlists/{playlistId}',
		fields: [
			['playlistId', 'path', 'playlistId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				playlistId: {
					anyOf: [
						{ type: 'string', pattern: '^x[0-9a-z]{1,11}$' },
						{ type: 'integer' },
					],
					description:
						'Dailymotion playlist id, e.g. `x6lqos`. A playlist URL such as https://www.dailymotion.com/playlist/x6lqos is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: ['playlistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				playlist: { $ref: 'dailymotion.Playlist', nullable: true },
				videos: {
					type: 'array',
					description:
						"A page of the playlist's videos. Empty when the playlist is not found.",
					items: { $ref: 'dailymotion.Video' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Videos the playlist lists, counted up to 1,000. It can be lower than `playlist.videoCount`, which includes explicit videos this list leaves out. Null when Dailymotion does not count the list on this page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.getShortsFeed': () => ({
		vendorId: 'dailymotion.feed.shorts.list',
		method: 'GET',
		path: '/v1/dailymotion/feed/shorts',
		fields: [['country', 'query', 'country']],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Two-letter ISO 3166-1 country code, e.g. `US`, `GB`, `FR`. Default: `US`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				country: { type: 'string' },
				videos: {
					type: 'array',
					description:
						'About 30 videos from the short video feed. Not all are vertical and lengths vary; read `aspectRatio` and `durationSeconds`. The feed has no second page.',
					items: { $ref: 'dailymotion.Video2' },
				},
			},
		},
	}),
	'dailymotion.getUser': () => ({
		vendorId: 'dailymotion.user.get',
		method: 'GET',
		path: '/v1/dailymotion/users/{user}',
		fields: [['user', 'path', 'user']],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Dailymotion user id (`x2znl3e`) or username (`abinashkathariya`). Usernames are not case-sensitive; ids are. A profile URL is also accepted.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				user: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						username: { type: 'string', nullable: true },
						screenName: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						description: {
							type: 'string',
							nullable: true,
							description:
								'Profile description text. It can contain `<br>` or `<br />` line breaks; strip the markup if you need plain text.',
						},
						status: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
						city: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						verified: { type: 'boolean', nullable: true },
						partner: { type: 'boolean', nullable: true },
						counts: { $ref: 'dailymotion.Count' },
						links: { $ref: 'dailymotion.Link' },
						avatars: { $ref: 'dailymotion.Avatar' },
						cover: { $ref: 'dailymotion.Cover' },
						featuredVideo: { $ref: 'dailymotion.Video', nullable: true },
						extras: {
							type: 'object',
							properties: {
								status: {
									type: 'string',
									enum: ['included', 'not_offered', 'unavailable'],
									description:
										'`included`: the fields below are present. `not_offered`: Dailymotion has no channel page details for this user, so they are empty. `unavailable`: they are temporarily unavailable and empty;',
								},
								tagline: { type: 'string', nullable: true },
								accountType: { type: 'string', nullable: true },
								isArtist: { type: 'boolean', nullable: true },
								liveStreamingEnabled: { type: 'boolean', nullable: true },
								premiumCreator: { type: 'boolean', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'dailymotion.getVideo': () => ({
		vendorId: 'dailymotion.video.get',
		method: 'GET',
		path: '/v1/dailymotion/videos/{videoId}',
		fields: [['videoId', 'path', 'videoId']],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^x[0-9a-z]{1,11}$' },
						{ type: 'integer' },
					],
					description:
						'Dailymotion video id, e.g. `x9hffw2`. A video URL such as https://www.dailymotion.com/video/x9hffw2 is also accepted.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				video: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string', nullable: true },
						shortUrl: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						description: {
							type: 'string',
							nullable: true,
							description:
								'Description text. It can contain `<br>` or `<br />` line breaks and a literal `\\r`; strip the markup if you need plain text.',
						},
						tags: { type: 'array', items: { type: 'string' } },
						language: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
						categoryId: { type: 'string', nullable: true },
						durationSeconds: { type: 'integer', nullable: true },
						createdAt: {
							type: 'string',
							nullable: true,
							description:
								'When the video was created. Null where Dailymotion holds a placeholder date. `sort=old` can list these rows ahead of the oldest real dates; `uploadedAt` is still filled.',
						},
						uploadedAt: { type: 'string', nullable: true },
						explicit: { type: 'boolean', nullable: true },
						madeForKids: { type: 'boolean', nullable: true },
						allowEmbed: { type: 'boolean', nullable: true },
						geoblocking: { $ref: 'dailymotion.Geoblocking', nullable: true },
						partner: { type: 'boolean', nullable: true },
						verified: { type: 'boolean', nullable: true },
						alteredWithAi: { type: 'boolean', nullable: true },
						status: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						thumbnails: {
							type: 'object',
							properties: {
								original: { type: 'string', nullable: true },
								h60: { type: 'string', nullable: true },
								h120: { type: 'string', nullable: true },
								h180: { type: 'string', nullable: true },
								h240: { type: 'string', nullable: true },
								h360: { type: 'string', nullable: true },
								h480: { type: 'string', nullable: true },
								h720: { type: 'string', nullable: true },
								h1080: { type: 'string', nullable: true },
							},
						},
						firstFrames: {
							type: 'object',
							properties: {
								h60: { type: 'string', nullable: true },
								h120: { type: 'string', nullable: true },
								h180: { type: 'string', nullable: true },
								h240: { type: 'string', nullable: true },
								h360: { type: 'string', nullable: true },
								h480: { type: 'string', nullable: true },
								h720: { type: 'string', nullable: true },
								h1080: { type: 'string', nullable: true },
							},
						},
						storyboard: {
							type: 'object',
							properties: {
								spriteUrl: { type: 'string', nullable: true },
								sprite320Url: { type: 'string', nullable: true },
								filmstripUrl: { type: 'string', nullable: true },
								seekerUrl: { type: 'string', nullable: true },
							},
						},
						embed: {
							type: 'object',
							properties: {
								url: { type: 'string', nullable: true },
								html: { type: 'string', nullable: true },
							},
						},
						dimensions: {
							type: 'object',
							properties: {
								width: { type: 'integer', nullable: true },
								height: { type: 'integer', nullable: true },
								aspectRatio: { type: 'number', nullable: true },
							},
						},
						metrics: {
							type: 'object',
							properties: {
								views: { type: 'integer', nullable: true },
								viewsLastHour: { type: 'integer', nullable: true },
								viewsLastDay: { type: 'integer', nullable: true },
								viewsLastWeek: { type: 'integer', nullable: true },
								viewsLastMonth: { type: 'integer', nullable: true },
								likes: { type: 'integer', nullable: true },
							},
						},
						hashtags: { type: 'array', items: { type: 'string' } },
						aiSubtitleLanguages: { type: 'array', items: { type: 'string' } },
						coordinates: {
							type: 'object',
							nullable: true,
							properties: {
								longitude: { type: 'number' },
								latitude: { type: 'number' },
							},
						},
						conversationOpener: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string' },
								createdAt: { type: 'string', nullable: true },
								modifiedAt: { type: 'string', nullable: true },
							},
						},
						mediaType: { type: 'string', nullable: true },
						availableFormats: { type: 'array', items: { type: 'string' } },
						live: {
							type: 'object',
							properties: {
								isLive: { type: 'boolean' },
								onAir: { type: 'boolean', nullable: true },
								publicStatus: {
									type: 'string',
									nullable: true,
									description:
										'State of a live video: `on_air`, `unprogrammed`, `scheduled_not_started` and similar.',
								},
								recordStatus: { type: 'string', nullable: true },
								audience: { type: 'integer', nullable: true },
								audienceTotal: { type: 'integer', nullable: true },
								startAt: { type: 'string', nullable: true },
								endAt: { type: 'string', nullable: true },
								airingAt: { type: 'string', nullable: true },
								recurrence: { type: 'string', nullable: true },
								audioBitrate: { type: 'integer', nullable: true },
								autoRecord: { type: 'boolean', nullable: true },
							},
						},
						availability: {
							type: 'object',
							properties: {
								isPrivate: { type: 'boolean', nullable: true },
								isPublished: { type: 'boolean', nullable: true },
								passwordProtected: { type: 'boolean', nullable: true },
								allowedInPlaylists: { type: 'boolean', nullable: true },
								advertisingInstreamBlocked: { type: 'boolean', nullable: true },
								allowContentStitching: { type: 'boolean', nullable: true },
							},
						},
						owner: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string' },
								username: { type: 'string', nullable: true },
								screenName: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
								description: {
									type: 'string',
									nullable: true,
									description:
										'Profile description text. It can contain `<br>` or `<br />` line breaks; strip the markup if you need plain text.',
								},
								status: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								language: { type: 'string', nullable: true },
								createdAt: { type: 'string', nullable: true },
								verified: { type: 'boolean', nullable: true },
								partner: { type: 'boolean', nullable: true },
								counts: { $ref: 'dailymotion.Count' },
								links: { $ref: 'dailymotion.Link' },
								avatars: { $ref: 'dailymotion.Avatar' },
								cover: { $ref: 'dailymotion.Cover' },
							},
						},
						channel: { $ref: 'dailymotion.Channel', nullable: true },
						extras: {
							type: 'object',
							properties: {
								status: {
									type: 'string',
									enum: ['included', 'not_offered', 'unavailable'],
									description:
										'`included`: the fields below are present. `not_offered`: Dailymotion has none for this item (a live stream), so they are empty. `unavailable`: they are temporarily unavailable and empty;',
								},
								detectedLanguage: { type: 'string', nullable: true },
								categories: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string', nullable: true },
											slug: { type: 'string' },
										},
									},
								},
								iabCategories: {
									type: 'array',
									description:
										'IAB advertising categories at 70% confidence or more, e.g. `iab-326`.',
									items: { type: 'string' },
								},
								moderationReviewedAt: { type: 'string', nullable: true },
								suggestive: { type: 'boolean', nullable: true },
								canDisplayAds: { type: 'boolean', nullable: true },
								bestAvailableQuality: { type: 'string', nullable: true },
								commentCount: {
									type: 'integer',
									nullable: true,
									description:
										"Comments on the video as Dailymotion counts them, replies included. The comments endpoint's `total` counts top-level comments only, so it is lower when there are replies.",
								},
								hasTranscript: {
									type: 'boolean',
									nullable: true,
									description:
										'Whether a transcript exists. Read it with the transcript endpoint.',
								},
								chapters: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											timecode: { type: 'string' },
											title: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'dailymotion.getVideoSubtitles': () => ({
		vendorId: 'dailymotion.video.subtitles.list',
		method: 'GET',
		path: '/v1/dailymotion/videos/{videoId}/subtitles',
		fields: [['videoId', 'path', 'videoId']],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^x[0-9a-z]{1,11}$' },
						{ type: 'integer' },
					],
					description:
						'Dailymotion video id, e.g. `x9hffw2`. A video URL such as https://www.dailymotion.com/video/x9hffw2 is also accepted.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				subtitles: {
					type: 'array',
					description:
						'Subtitle tracks the owner uploaded. Empty on most videos. The files are signed links that are not passed on; the transcript endpoint carries the text where a transcript exists.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							language: { type: 'string', nullable: true },
							languageLabel: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'dailymotion.getVideoTranscript': () => ({
		vendorId: 'dailymotion.video.transcript.get',
		method: 'GET',
		path: '/v1/dailymotion/videos/{videoId}/transcript',
		fields: [['videoId', 'path', 'videoId']],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^x[0-9a-z]{1,11}$' },
						{ type: 'integer' },
					],
					description:
						'Dailymotion video id, e.g. `x9hffw2`. A video URL such as https://www.dailymotion.com/video/x9hffw2 is also accepted.',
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
						'Whether the video was found. `restricted` means the video exists but Dailymotion does not show it publicly.',
				},
				hasTranscript: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the video has a transcript (about 13% do). Null when the video is not found.',
				},
				lines: {
					type: 'array',
					description:
						'Timecoded lines, in order. Empty when there is no transcript.',
					items: {
						type: 'object',
						properties: {
							index: { type: 'integer' },
							timecode: { type: 'string' },
							startSeconds: { type: 'number', nullable: true },
							text: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'dailymotion.listCategoryVideos': () => ({
		vendorId: 'dailymotion.category.videos.list',
		method: 'GET',
		path: '/v1/dailymotion/categories/{categoryId}/videos',
		fields: [
			['categoryId', 'path', 'categoryId'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				categoryId: {
					type: 'string',
					enum: [
						'animals',
						'auto',
						'people',
						'fun',
						'creation',
						'school',
						'videogames',
						'kids',
						'lifestyle',
						'shortfilms',
						'music',
						'news',
						'sport',
						'tech',
						'travel',
						'tv',
						'webcam',
					],
					description:
						'Category id, as listed by the channels endpoint (`id`), e.g. `music`, `news`, `auto` (Cars).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
			},
			required: ['categoryId'],
		},
		output: {
			type: 'object',
			properties: {
				categoryId: {
					type: 'string',
					enum: [
						'animals',
						'auto',
						'people',
						'fun',
						'creation',
						'school',
						'videogames',
						'kids',
						'lifestyle',
						'shortfilms',
						'music',
						'news',
						'sport',
						'tech',
						'travel',
						'tv',
						'webcam',
					],
					description:
						'Category id, as listed by the channels endpoint (`id`), e.g. `music`, `news`, `auto` (Cars).',
				},
				videos: { type: 'array', items: { $ref: 'dailymotion.Video2' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many videos the category feed holds, counted up to 1,000. A larger real total shows as 1,000. Null when Dailymotion does not count the list on this page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listChannels': () => ({
		vendorId: 'dailymotion.channels.list',
		method: 'GET',
		path: '/v1/dailymotion/channels',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				channels: { type: 'array', items: { $ref: 'dailymotion.Channel' } },
			},
		},
	}),
	'dailymotion.listCommentReplies': () => ({
		vendorId: 'dailymotion.comment.replies.list',
		method: 'GET',
		path: '/v1/dailymotion/videos/{videoId}/comments/{commentId}/replies',
		fields: [
			['videoId', 'path', 'videoId'],
			['commentId', 'path', 'commentId'],
			['page', 'query', 'page'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^x[0-9a-z]{1,11}$' },
						{ type: 'integer' },
					],
					description:
						'Dailymotion video id, e.g. `x9hffw2`. A video URL such as https://www.dailymotion.com/video/x9hffw2 is also accepted.',
				},
				commentId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'Id of a top-level comment, as returned in `id` by the video comments endpoint. Base64 `=` padding is optional.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['commentId', 'videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'Whether the video was found. `found` describes the video, not the comment: Dailymotion treats an unknown comment id and a comment with no replies the same way, with no rows and no error.',
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Replies in the thread. Null when Dailymotion does not count the page.',
				},
				replies: {
					type: 'array',
					description:
						'Replies, oldest first. Empty when the comment has none, and also for an id that is not a comment on this video: Dailymotion treats both the same way, so `found` here is about the video.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							kind: {
								type: 'string',
								nullable: true,
								enum: ['top', 'reply', null],
								description:
									'`top` for a comment on the video, `reply` for a reply to one.',
							},
							depth: { type: 'integer', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							parentId: { type: 'string', nullable: true },
							rootId: { type: 'string', nullable: true },
							replyToAuthor: { type: 'string', nullable: true },
							timestamps: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										seconds: { type: 'number', nullable: true },
										display: { type: 'string', nullable: true },
									},
								},
							},
							author: { $ref: 'dailymotion.Author', nullable: true },
							labels: {
								$ref: 'dailymotion.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listHashtagVideos': () => ({
		vendorId: 'dailymotion.hashtag.videos.list',
		method: 'GET',
		path: '/v1/dailymotion/hashtags/{hashtag}/videos',
		fields: [
			['hashtag', 'path', 'hashtag'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				hashtag: {
					type: 'string',
					description: 'Hashtag, with or without the #, e.g. `news`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
			},
			required: ['hashtag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				hashtag: { type: 'string' },
				videos: {
					type: 'array',
					description:
						'Videos with the hashtag, newest first. Empty when none is found.',
					items: { $ref: 'dailymotion.Video2' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Videos the feed counts for the hashtag, up to 5,000. Rows can end well before that: 598 on `football`, while `news` passes 1,300. Null when Dailymotion does not count the page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listRelatedVideos': () => ({
		vendorId: 'dailymotion.video.related.list',
		method: 'GET',
		path: '/v1/dailymotion/videos/{videoId}/related',
		fields: [
			['videoId', 'path', 'videoId'],
			['source', 'query', 'source'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^x[0-9a-z]{1,11}$' },
						{ type: 'integer' },
					],
					description:
						'Dailymotion video id, e.g. `x9hffw2`. A video URL such as https://www.dailymotion.com/video/x9hffw2 is also accepted.',
				},
				source: {
					type: 'string',
					enum: ['site', 'api'],
					description:
						"`site` (default) is the site's related list: 30 to 90 videos, redrawn each call, page 1 only. `api` is a shorter fixed list of 17 to 18 videos that pages.",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				source: {
					type: 'string',
					enum: ['site', 'api'],
					description:
						"Which list this page is: `site` for the site's related list, `api` for the shorter fixed list.",
				},
				videos: {
					type: 'array',
					description:
						'Related videos, in order. Empty when the video is not found. A video that was deleted or is not public is not listed.',
					items: { $ref: 'dailymotion.Video' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many rows the list holds, counted up to 1000. With `source=site` it is the number of rows in this sample and can change between calls.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listUserFollowers': () => ({
		vendorId: 'dailymotion.user.followers.list',
		method: 'GET',
		path: '/v1/dailymotion/users/{user}/followers',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Dailymotion user id (`x2znl3e`) or username (`abinashkathariya`). Usernames are not case-sensitive; ids are. A profile URL is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				users: { type: 'array', items: { $ref: 'dailymotion.User' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many followers match, counted up to 1,000. A larger real total shows as 1,000. Null when Dailymotion does not count the list on this page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listUserFollowing': () => ({
		vendorId: 'dailymotion.user.following.list',
		method: 'GET',
		path: '/v1/dailymotion/users/{user}/following',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Dailymotion user id (`x2znl3e`) or username (`abinashkathariya`). Usernames are not case-sensitive; ids are. A profile URL is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				users: {
					type: 'array',
					description:
						'Accounts the user follows, in order. Empty when the user is not found.',
					items: { $ref: 'dailymotion.User' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many accounts the user follows, counted up to 1,000. A larger real total shows as 1,000. Null when Dailymotion does not count the list on this page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listUserPlaylists': () => ({
		vendorId: 'dailymotion.user.playlists.list',
		method: 'GET',
		path: '/v1/dailymotion/users/{user}/playlists',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Dailymotion user id (`x2znl3e`) or username (`abinashkathariya`). Usernames are not case-sensitive; ids are. A profile URL is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				playlists: { type: 'array', items: { $ref: 'dailymotion.Playlist' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many playlists match, counted up to 1,000. A larger real total shows as 1,000. Null when Dailymotion does not count the list on this page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listUserVideos': () => ({
		vendorId: 'dailymotion.user.videos.list',
		method: 'GET',
		path: '/v1/dailymotion/users/{user}/videos',
		fields: [
			['user', 'path', 'user'],
			['sort', 'query', 'sort'],
			['createdAfter', 'query', 'createdAfter'],
			['createdBefore', 'query', 'createdBefore'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Dailymotion user id (`x2znl3e`) or username (`abinashkathariya`). Usernames are not case-sensitive; ids are. A profile URL is also accepted.',
				},
				sort: {
					type: 'string',
					enum: ['recent', 'old', 'visited', 'trending'],
					description: 'Order. Default: recent.',
				},
				createdAfter: {
					type: 'string',
					description:
						'Only videos created after this time (ISO 8601 with a time zone). With createdBefore this windows past the 1,000-row limit.',
				},
				createdBefore: {
					type: 'string',
					description:
						'Only videos created before this time (ISO 8601 with a time zone).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. A deleted or unknown id is `not_found`. The lists of a deleted user (videos, followers) and the `source=api` related list of a deleted video stay available on Dailymotion, so they are `found` while the user or…',
				},
				videos: {
					type: 'array',
					description:
						"The user's videos, in order. Empty when the user is not found.",
					items: { $ref: 'dailymotion.Video' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						"How many videos match, counted up to 1,000. A larger real total shows as 1,000. On page 1 of a very large user's video list the count is omitted; the account's video count is in `counts.videos` on the user endpoint.",
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.listVideoComments': () => ({
		vendorId: 'dailymotion.video.comments.list',
		method: 'GET',
		path: '/v1/dailymotion/videos/{videoId}/comments',
		fields: [
			['videoId', 'path', 'videoId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^x[0-9a-z]{1,11}$' },
						{ type: 'integer' },
					],
					description:
						'Dailymotion video id, e.g. `x9hffw2`. A video URL such as https://www.dailymotion.com/video/x9hffw2 is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description:
						'Top-level comments per page (1-20). Default: 20. Each comes with its first 5 replies.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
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
						'Whether the video was found. `restricted` means the video exists but Dailymotion does not show it publicly.',
				},
				commentsDisabled: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the owner turned comments off. Null when the video is not found.',
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Top-level comments Dailymotion counts. It can be a few more than the rows returned, because removed comments are counted. Null when Dailymotion does not count the page.',
				},
				comments: {
					type: 'array',
					description:
						"Top-level comments, in Dailymotion's order. Empty when the video has none, when comments are off, or when the video is not found; about 7% of videos have any.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							kind: {
								type: 'string',
								nullable: true,
								enum: ['top', 'reply', null],
								description:
									'`top` for a comment on the video, `reply` for a reply to one.',
							},
							depth: { type: 'integer', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							parentId: { type: 'string', nullable: true },
							rootId: { type: 'string', nullable: true },
							replyToAuthor: { type: 'string', nullable: true },
							timestamps: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										seconds: { type: 'number', nullable: true },
										display: { type: 'string', nullable: true },
									},
								},
							},
							author: { $ref: 'dailymotion.Author', nullable: true },
							replies: {
								type: 'object',
								properties: {
									total: { type: 'integer', nullable: true },
									items: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'string' },
												text: { type: 'string' },
												createdAt: { type: 'string', nullable: true },
												kind: {
													type: 'string',
													nullable: true,
													enum: ['top', 'reply', null],
													description:
														'`top` for a comment on the video, `reply` for a reply to one.',
												},
												depth: { type: 'integer', nullable: true },
												replyCount: { type: 'integer', nullable: true },
												likeCount: { type: 'integer', nullable: true },
												parentId: { type: 'string', nullable: true },
												rootId: { type: 'string', nullable: true },
												replyToAuthor: { type: 'string', nullable: true },
												timestamps: {
													type: 'array',
													items: {
														type: 'object',
														properties: {
															seconds: { type: 'number', nullable: true },
															display: { type: 'string', nullable: true },
														},
													},
												},
												author: { $ref: 'dailymotion.Author', nullable: true },
											},
										},
									},
								},
							},
							labels: {
								$ref: 'dailymotion.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.searchUsers': () => ({
		vendorId: 'dailymotion.users.search',
		method: 'GET',
		path: '/v1/dailymotion/users/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['partner', 'query', 'partner'],
			['verified', 'query', 'verified'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 150,
					description: 'Search term, up to 150 characters. Any language.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'popular', 'recent'],
					description: 'Order. Default: relevance.',
				},
				partner: {
					type: 'string',
					enum: ['true'],
					description: 'Set to `true` to keep only Dailymotion partners.',
				},
				verified: {
					type: 'string',
					enum: ['true'],
					description: 'Set to `true` to keep only verified users.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				users: { type: 'array', items: { $ref: 'dailymotion.User' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many rows match, counted up to 1000. A larger real total shows as 1000. Null when Dailymotion does not count the list on this page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
	'dailymotion.searchVideos': () => ({
		vendorId: 'dailymotion.videos.search',
		method: 'GET',
		path: '/v1/dailymotion/videos/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['category', 'query', 'category'],
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['tags', 'query', 'tags'],
			['live', 'query', 'live'],
			['minDuration', 'query', 'minDuration'],
			['maxDuration', 'query', 'maxDuration'],
			['createdAfter', 'query', 'createdAfter'],
			['createdBefore', 'query', 'createdBefore'],
			['includeExplicit', 'query', 'includeExplicit'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 150,
					description: 'Search term, up to 150 characters. Any language.',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'recent',
						'old',
						'visited',
						'visited-hour',
						'visited-today',
						'visited-week',
						'visited-month',
						'trending',
					],
					description:
						'Order. Default: relevance with a query, otherwise recent. Relevance and old need a query. `old` can start with videos whose `createdAt` is null. Relevance order can shift between pages, so a row can repeat.',
				},
				category: {
					type: 'string',
					enum: [
						'animals',
						'auto',
						'people',
						'fun',
						'creation',
						'school',
						'videogames',
						'kids',
						'lifestyle',
						'shortfilms',
						'music',
						'news',
						'sport',
						'tech',
						'travel',
						'tv',
						'webcam',
					],
					description:
						'Category id, as listed by the channels endpoint (`id`), e.g. `music`, `news`, `auto` (Cars).',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description: 'Two-letter language code the owner set, e.g. `en`.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description: 'Two-letter country code the owner set, e.g. `us`.',
				},
				tags: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'One tag the owner set on the video.',
				},
				live: {
					type: 'string',
					enum: ['onair', 'offair'],
					description:
						'`onair` for live videos streaming now, `offair` for other live videos. The list can change between requests, so treat an empty `onair` result as unreliable. A row returned for `onair` can still have `onAir` false.',
				},
				minDuration: {
					type: 'integer',
					minimum: 0,
					maximum: 86400,
					description: 'Shortest video, in minutes.',
				},
				maxDuration: {
					type: 'integer',
					minimum: 0,
					maximum: 86400,
					description: 'Longest video, in minutes.',
				},
				createdAfter: {
					type: 'string',
					description:
						'Only videos created after this time (ISO 8601 with a time zone, 2005-01-01 or later). With createdBefore this windows past 1,000 rows. A category with a date window and no query can be slow.',
				},
				createdBefore: {
					type: 'string',
					description:
						'Only videos created before this time (ISO 8601 with a time zone, 2005-01-01 or later). With createdAfter this windows past 1,000 rows. A category with a date window and no query can be slow.',
				},
				includeExplicit: {
					type: 'string',
					enum: ['true', 'false'],
					description:
						"Include videos marked explicit. Default: false, as on the site's own search.",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number (1-100). Default: 1. A list never reaches past 1000 rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Rows per page (1-100). Default: 30. A page costs the same at any size. A list never reaches past 1000 rows, so a page size of 100 reaches at most page 10.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				videos: { type: 'array', items: { $ref: 'dailymotion.Video' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many rows match, counted up to 1000. A larger real total shows as 1000. Null when Dailymotion does not count the list on this page.',
				},
				page: { $ref: 'dailymotion.Page' },
			},
		},
	}),
};
export const dailymotionDefinitions: Record<string, () => unknown> = {
	'dailymotion.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'dailymotion.Avatar': () => ({
		type: 'object',
		properties: {
			w25: { type: 'string', nullable: true },
			w60: { type: 'string', nullable: true },
			w80: { type: 'string', nullable: true },
			w120: { type: 'string', nullable: true },
			w190: { type: 'string', nullable: true },
			w240: { type: 'string', nullable: true },
			w360: { type: 'string', nullable: true },
			w480: { type: 'string', nullable: true },
			w720: { type: 'string', nullable: true },
		},
	}),
	'dailymotion.Channel': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			description: {
				type: 'string',
				nullable: true,
				description:
					'Category description text. It can contain `<br>` or `<br />` line breaks; strip the markup if you need plain text.',
			},
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
		},
	}),
	'dailymotion.Count': () => ({
		type: 'object',
		properties: {
			views: { type: 'integer', nullable: true },
			videos: { type: 'integer', nullable: true },
			playlists: { type: 'integer', nullable: true },
			followers: { type: 'integer', nullable: true },
			following: { type: 'integer', nullable: true },
			reposts: { type: 'integer', nullable: true },
			communityMembers: { type: 'integer', nullable: true },
			communityMemberships: { type: 'integer', nullable: true },
			children: { type: 'integer', nullable: true },
		},
	}),
	'dailymotion.Cover': () => ({
		type: 'object',
		properties: {
			url: { type: 'string', nullable: true },
			w100: { type: 'string', nullable: true },
			w150: { type: 'string', nullable: true },
			w200: { type: 'string', nullable: true },
			w250: { type: 'string', nullable: true },
		},
	}),
	'dailymotion.Geoblocking': () => ({
		type: 'object',
		properties: {
			mode: {
				type: 'string',
				enum: ['allow', 'deny'],
				description:
					'`allow`: the video is shown everywhere, or only in `countries` when any are listed. `deny`: it is blocked in `countries`.',
			},
			countries: { type: 'array', items: { type: 'string' } },
		},
	}),
	'dailymotion.Label': () => ({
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
	'dailymotion.Link': () => ({
		type: 'object',
		properties: {
			website: { type: 'string', nullable: true },
			facebook: { type: 'string', nullable: true },
			twitter: { type: 'string', nullable: true },
			instagram: { type: 'string', nullable: true },
			pinterest: { type: 'string', nullable: true },
		},
	}),
	'dailymotion.Owner': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			screenName: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			verified: { type: 'boolean', nullable: true },
			partner: { type: 'boolean', nullable: true },
		},
	}),
	'dailymotion.Page': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page number when more pages exist; null on the last page.',
			},
		},
	}),
	'dailymotion.Playlist': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			description: {
				type: 'string',
				nullable: true,
				description:
					'Description text. It can contain `<br>` or `<br />` line breaks; strip the markup if you need plain text.',
			},
			videoCount: {
				type: 'integer',
				nullable: true,
				description:
					'Videos in the playlist. It can be higher than `total` on the playlist endpoint, whose video list leaves out explicit videos.',
			},
			isPrivate: { type: 'boolean', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			largeThumbnailUrl: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			owner: { $ref: 'dailymotion.Owner', nullable: true },
		},
	}),
	'dailymotion.User': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			username: { type: 'string', nullable: true },
			screenName: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			description: {
				type: 'string',
				nullable: true,
				description:
					'Profile description text. It can contain `<br>` or `<br />` line breaks; strip the markup if you need plain text.',
			},
			country: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			status: { type: 'string', nullable: true },
			websiteUrl: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			largeAvatarUrl: { type: 'string', nullable: true },
			videoCount: { type: 'integer', nullable: true },
			playlistCount: { type: 'integer', nullable: true },
			followerCount: { type: 'integer', nullable: true },
			followingCount: { type: 'integer', nullable: true },
			viewCount: { type: 'integer', nullable: true },
			verified: { type: 'boolean', nullable: true },
			partner: { type: 'boolean', nullable: true },
		},
	}),
	'dailymotion.Video': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			shortUrl: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: {
				type: 'string',
				nullable: true,
				description:
					'Description text. It can contain `<br>` or `<br />` line breaks and a literal `\\r`; strip the markup if you need plain text.',
			},
			tags: { type: 'array', items: { type: 'string' } },
			language: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			categoryId: { type: 'string', nullable: true },
			durationSeconds: { type: 'integer', nullable: true },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'When the video was created. Null where Dailymotion holds a placeholder date. `sort=old` can list these rows ahead of the oldest real dates; `uploadedAt` is still filled.',
			},
			uploadedAt: { type: 'string', nullable: true },
			viewCount: { type: 'integer', nullable: true },
			likeCount: { type: 'integer', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			largeThumbnailUrl: { type: 'string', nullable: true },
			isLive: { type: 'boolean' },
			onAir: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether a live stream is on air now. It can be false on a row returned for `live=onair`.',
			},
			explicit: { type: 'boolean', nullable: true },
			madeForKids: { type: 'boolean', nullable: true },
			allowEmbed: { type: 'boolean', nullable: true },
			geoblocking: { $ref: 'dailymotion.Geoblocking', nullable: true },
			partner: { type: 'boolean', nullable: true },
			verified: { type: 'boolean', nullable: true },
			alteredWithAi: { type: 'boolean', nullable: true },
			status: { type: 'string', nullable: true },
			owner: { $ref: 'dailymotion.Owner', nullable: true },
		},
	}),
	'dailymotion.Video2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: {
				type: 'string',
				nullable: true,
				description:
					'Description text. It can contain `<br>` or `<br />` line breaks and a literal `\\r`; strip the markup if you need plain text.',
			},
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'When the video was created. Null where Dailymotion holds a placeholder date.',
			},
			durationSeconds: { type: 'integer', nullable: true },
			aspectRatio: { type: 'number', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			viewCount: { type: 'integer', nullable: true },
			explicit: { type: 'boolean', nullable: true },
			channel: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					username: { type: 'string', nullable: true },
					screenName: { type: 'string', nullable: true },
					accountType: {
						type: 'string',
						nullable: true,
						description:
							'`viewer`, `partner` or `verified-partner`, when the feed says.',
					},
					avatarUrl: { type: 'string', nullable: true },
				},
			},
		},
	}),
};
