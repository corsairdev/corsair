// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const douyinOperations: Record<string, () => unknown> = {
	'douyin.getProfile': () => ({
		vendorId: 'douyin.profile.get',
		method: 'GET',
		path: '/v1/douyin/profiles/{secUid}',
		fields: [['secUid', 'path', 'secUid']],
		input: {
			type: 'object',
			properties: {
				secUid: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						"Douyin's public user id from the profile link, as in douyin.com/user/{secUid}, for example `MS4wLjABAAAA5LE5fb8MvFq4oU8t-ZA4ENG2fLsaSUvkWu16F9MeGkw`. A full profile link or a v.douyin.com short link also works.",
				},
			},
			required: ['secUid'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						'`private` when the account is private: the profile is returned, but Douyin shows logged-out visitors none of its videos. `not_found` when no account has this id.',
				},
				profile: {
					type: 'object',
					nullable: true,
					description:
						'The account when `lookupStatus` is `found` or `private`; null when `not_found`.',
					properties: {
						id: {
							type: 'string',
							description:
								"Douyin's numeric user id (`uid`), the same on every endpoint.",
						},
						secUid: { type: 'string' },
						handle: { type: 'string', nullable: true },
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
								'True when Douyin banned the account. Douyin then shows no videos and zero counts, so `stats` is null.',
						},
						ipLocation: {
							type: 'string',
							nullable: true,
							description:
								"The province or country Douyin shows as the account's IP location.",
						},
						age: {
							type: 'integer',
							nullable: true,
							description:
								"The age Douyin shows on the profile. Null when the creator hides it or the account has none, as brand accounts don't.",
						},
						isLive: { type: 'boolean', nullable: true },
						stats: {
							type: 'object',
							nullable: true,
							description:
								"Douyin's own counters; null for a banned account (`isBanned`).",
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
	'douyin.getTrending': () => ({
		vendorId: 'douyin.trending.list',
		method: 'GET',
		path: '/v1/douyin/trending',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				updatedAt: { type: 'string', nullable: true },
				items: { type: 'array', items: { $ref: 'douyin.Item' } },
				rising: { type: 'array', items: { $ref: 'douyin.Item' } },
			},
		},
	}),
	'douyin.getVideo': () => ({
		vendorId: 'douyin.video.get',
		method: 'GET',
		path: '/v1/douyin/videos',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Link to the Douyin video or photo post, as in https://www.douyin.com/video/7687419490820295970. A share link, a v.douyin.com short link or the numeric id also works.',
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
						'`not_found` when no public video has this id: deleted, made private, or never existed.',
				},
				video: { $ref: 'douyin.Video', nullable: true },
			},
		},
	}),
	'douyin.listProfileVideos': () => ({
		vendorId: 'douyin.profile.videos.list',
		method: 'GET',
		path: '/v1/douyin/profiles/{secUid}/videos',
		fields: [['secUid', 'path', 'secUid']],
		input: {
			type: 'object',
			properties: {
				secUid: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						"Douyin's public user id from the profile link, as in douyin.com/user/{secUid}, for example `MS4wLjABAAAA5LE5fb8MvFq4oU8t-ZA4ENG2fLsaSUvkWu16F9MeGkw`. A full profile link or a v.douyin.com short link also works.",
				},
			},
			required: ['secUid'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						'`private` when the account is private: Douyin shows logged-out visitors none of its videos, so the list is empty. `not_found` when no account has this id.',
				},
				profile: {
					type: 'object',
					nullable: true,
					description:
						'The account, when the answer names it; null when `not_found`.',
					properties: {
						id: {
							type: 'string',
							nullable: true,
							description:
								"Douyin's numeric user id (`uid`), the same on every endpoint.",
						},
						secUid: {
							type: 'string',
							nullable: true,
							description:
								"Douyin's public user id, as in douyin.com/user/{secUid}. Pass it to the profile endpoints.",
						},
						handle: { type: 'string', nullable: true },
						displayName: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						url: { type: 'string', nullable: true },
						isBanned: {
							type: 'boolean',
							nullable: true,
							description:
								'True when Douyin banned the account. Douyin then shows no videos, so the list is empty.',
						},
					},
				},
				videos: {
					type: 'array',
					description:
						"The videos Douyin shows signed-out visitors on the creator's page, about 20, newest first with pinned videos first. Douyin's signed-out list can lag the creator's newest posts by several days.",
					items: { $ref: 'douyin.Video' },
				},
				truncated: {
					type: 'boolean',
					description:
						'True when the creator has more videos than these. Douyin shows signed-out visitors one page, so the list stops there.',
				},
				page: {
					$ref: 'douyin.Page',
					description:
						"Always the last page: Douyin shows logged-out visitors one page of a creator's videos. `truncated` says whether there are more.",
				},
			},
		},
	}),
	'douyin.listVideoComments': () => ({
		vendorId: 'douyin.video.comments.list',
		method: 'GET',
		path: '/v1/douyin/videos/comments',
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
					maxLength: 1024,
					description:
						'Link to the Douyin video or photo post, as in https://www.douyin.com/video/7687419490820295970. A share link, a v.douyin.com short link or the numeric id also works.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same video.',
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
				videoId: { type: 'string' },
				totalComments: { type: 'integer', nullable: true },
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							likes: { type: 'integer', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							ipLocation: {
								type: 'string',
								nullable: true,
								description:
									"The province or country Douyin shows as the writer's IP location.",
							},
							likedByCreator: { type: 'boolean', nullable: true },
							isPinned: { type: 'boolean', nullable: true },
							images: {
								type: 'array',
								description:
									'Photos attached to the comment; empty for text-only comments.',
								items: {
									type: 'object',
									properties: {
										url: { type: 'string' },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
							author: { $ref: 'douyin.Author' },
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
				page: { $ref: 'douyin.Page' },
			},
		},
	}),
};
export const douyinDefinitions: Record<string, () => unknown> = {
	'douyin.Author': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					"Douyin's numeric user id (`uid`), the same on every endpoint.",
			},
			secUid: {
				type: 'string',
				nullable: true,
				description:
					"Douyin's public user id, as in douyin.com/user/{secUid}. Pass it to the profile endpoints.",
			},
			handle: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			isVerified: { type: 'boolean', nullable: true },
			url: { type: 'string', nullable: true },
		},
	}),
	'douyin.Item': () => ({
		type: 'object',
		properties: {
			rank: { type: 'integer', nullable: true },
			isPinned: { type: 'boolean' },
			word: { type: 'string' },
			hotValue: { type: 'integer', nullable: true },
			views: { type: 'integer', nullable: true },
			videoCount: { type: 'integer', nullable: true },
			labelCode: {
				type: 'integer',
				nullable: true,
				description:
					"Douyin's badge code beside the phrase (0 none; others mark new, hot, exclusive, live and so on).",
			},
			labelImageUrl: { type: 'string', nullable: true },
			coverUrl: { type: 'string', nullable: true },
			eventTime: { type: 'string', nullable: true },
			url: { type: 'string' },
		},
	}),
	'douyin.Page': () => ({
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
	'douyin.Video': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			mediaType: { type: 'string', enum: ['video', 'images'] },
			caption: { type: 'string', nullable: true },
			title: {
				type: 'string',
				nullable: true,
				description:
					'The title the creator set, when it differs from the caption.',
			},
			hashtags: { type: 'array', items: { type: 'string' } },
			createdAt: { type: 'string', nullable: true },
			durationSeconds: {
				type: 'number',
				nullable: true,
				description:
					'Length in seconds, to the millisecond; null for a photo post.',
			},
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			coverUrl: { type: 'string', nullable: true },
			videoUrl: {
				type: 'string',
				nullable: true,
				description:
					'The MP4 file. A signed link that expires after a few hours: download it, do not store it.',
			},
			images: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
					},
				},
			},
			stats: {
				type: 'object',
				properties: {
					views: {
						type: 'integer',
						nullable: true,
						description:
							'Views. Douyin hides the view count from logged-out visitors on most videos, so this is usually null.',
					},
					likes: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
					shares: { type: 'integer', nullable: true },
					saves: { type: 'integer', nullable: true },
				},
			},
			sound: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					title: { type: 'string', nullable: true },
					author: { type: 'string', nullable: true },
				},
			},
			isPinned: { type: 'boolean', nullable: true },
			isAd: { type: 'boolean', nullable: true },
			author: { $ref: 'douyin.Author', nullable: true },
		},
	}),
};
