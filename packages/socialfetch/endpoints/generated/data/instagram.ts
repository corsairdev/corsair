// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const instagramOperations: Record<string, () => unknown> = {
	'instagram.getAudio': () => ({
		vendorId: 'instagram.audio.get.v2',
		method: 'GET',
		path: '/v2/instagram/audio/{audioId}',
		fields: [['audioId', 'path', 'audioId']],
		input: {
			type: 'object',
			properties: {
				audioId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: "Audio id from audio search or a Reel's `audio.id`.",
				},
			},
			required: ['audioId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when Instagram has the audio, with or without Reels; `not_found` when it doesn't know the id.",
				},
				audio: {
					$ref: 'instagram.Audio',
					nullable: true,
					description:
						'The song or original sound. Null when `lookupStatus` is `not_found`.',
				},
			},
		},
	}),
	'instagram.getHashtag': () => ({
		vendorId: 'instagram.hashtag.get.v2',
		method: 'GET',
		path: '/v2/instagram/hashtags/{hashtag}',
		fields: [['hashtag', 'path', 'hashtag']],
		input: {
			type: 'object',
			properties: {
				hashtag: {
					type: 'string',
					description:
						'Hashtag name, with or without `#`, or its instagram.com tag link.',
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
						'`found`, or `not_found` when nobody has used the hashtag (Instagram has no posts under it).',
				},
				hashtag: { $ref: 'instagram.Hashtag', nullable: true },
			},
		},
	}),
	'instagram.getHighlight': () => ({
		vendorId: 'instagram.highlight.get.v2',
		method: 'GET',
		path: '/v2/instagram/highlights/{highlightId}',
		fields: [['highlightId', 'path', 'highlightId']],
		input: {
			type: 'object',
			properties: {
				highlightId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'Numeric Instagram highlight id, or an Instagram /stories/highlights/{id} URL.',
				},
			},
			required: ['highlightId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found`, or `not_found` when the highlight doesn't exist or can't be shown (for example when its account is private).",
				},
				highlight: { $ref: 'instagram.Highlight', nullable: true },
				media: {
					type: 'array',
					description:
						'The stories in the highlight, in order, each with `kind: story`. Empty when not found.',
					items: { $ref: 'instagram.Media' },
				},
			},
		},
	}),
	'instagram.getLocation': () => ({
		vendorId: 'instagram.location.get.v2',
		method: 'GET',
		path: '/v2/instagram/locations/{locationId}',
		fields: [['locationId', 'path', 'locationId']],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'Location id (digits) or its instagram.com location URL.',
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				location: { $ref: 'instagram.Location2', nullable: true },
			},
		},
	}),
	'instagram.getMedia': () => ({
		vendorId: 'instagram.media.get.v2',
		method: 'GET',
		path: '/v2/instagram/media/{media}',
		fields: [
			['media', 'path', 'media'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				media: {
					type: 'string',
					description: 'Shortcode, post or Reel URL, or numeric media id.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string', enum: ['files'] } },
						{ type: 'string', minLength: 1 },
					],
					description:
						"Optional extra: `files` returns the post's image or video hosted on our media CDN (+10 credits per 16 MB).",
				},
			},
			required: ['media'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found`, or `not_found` when the post doesn't exist, was deleted, or belongs to a private account.",
				},
				media: {
					$ref: 'instagram.Media',
					nullable: true,
					description:
						'The post or Reel, with its tagged users, co-authors, audio and location. Null when not found.',
				},
				files: {
					type: 'array',
					nullable: true,
					description:
						"With `include=files`: the post's files hosted on our media CDN, in `media.carousel` order. Files over the 96 MB limit or that can't be copied are left out and not charged. Null when not requested or nothing could be hosted.",
					items: {
						type: 'object',
						properties: {
							position: {
								type: 'integer',
								description:
									"Which of the post's files this is: its index in `media.carousel`, or 0 for a single image or video.",
							},
							url: {
								type: 'string',
								description:
									'Link to the file on our media CDN. It stays valid until `expiresAt`; save the file if you need it longer.',
							},
							type: { type: 'string', enum: ['image', 'video'] },
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
							sizeBytes: { type: 'integer', nullable: true },
							mimeType: { type: 'string', nullable: true },
							expiresAt: {
								type: 'string',
								description:
									'When the file is deleted and the link stops working (the end of its retention).',
							},
						},
					},
				},
			},
		},
	}),
	'instagram.getMediaTranscript': () => ({
		vendorId: 'instagram.media.transcript.get.v2',
		method: 'GET',
		path: '/v2/instagram/media/{media}/transcript',
		fields: [
			['media', 'path', 'media'],
			['allowLongTranscription', 'query', 'allowLongTranscription'],
		],
		input: {
			type: 'object',
			properties: {
				media: {
					type: 'string',
					description: 'Shortcode, post or Reel URL, or numeric media id.',
				},
				allowLongTranscription: {
					type: 'boolean',
					description:
						'Lifts the 2-minute limit on AI transcription. A transcript then costs 10 credits per started minute of video, short clips included (plus the base price), billed up to 60 minutes; a video with no transcript stays at the base price. Long videos can take a minute or more.',
				},
			},
			required: ['media'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when the video was transcribed (even with no speech), or `not_found` when the post doesn't exist, is private, or has no video.",
				},
				transcript: {
					type: 'object',
					nullable: true,
					description:
						'What is said in the video. `text` is null when the video has no speech. Null when `lookupStatus` is `not_found`.',
					properties: {
						language: { type: 'string', nullable: true },
						text: { type: 'string', nullable: true },
						segments: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									start: { type: 'number' },
									end: { type: 'number' },
									text: { type: 'string' },
								},
							},
						},
						durationSec: {
							type: 'number',
							nullable: true,
							description:
								'Length of the transcribed video, in seconds. Null when not reported.',
						},
					},
				},
			},
		},
	}),
	'instagram.getProfile': () => ({
		vendorId: 'instagram.profile.get.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}',
		fields: [
			['profile', 'path', 'profile'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
				include: {
					anyOf: [
						{
							type: 'array',
							items: { type: 'string', enum: ['recentMedia', 'about'] },
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Optional extras, comma-separated: `recentMedia`, `about` (+1 credit each).',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						handle: { type: 'string', nullable: true },
						displayName: { type: 'string', nullable: true },
						avatarUrl: {
							type: 'string',
							nullable: true,
							description:
								'Profile picture. Instagram CDN URL; it expires after a while.',
						},
						verified: { type: 'boolean', nullable: true },
						privateAccount: { type: 'boolean', nullable: true },
						bio: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						avatarUrlHd: {
							type: 'string',
							nullable: true,
							description:
								'Higher-resolution profile picture. Instagram CDN URL; it expires after a while.',
						},
						externalUrl: { type: 'string', nullable: true },
						bioLinks: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						category: { type: 'string', nullable: true },
						accountType: {
							type: 'string',
							nullable: true,
							enum: ['personal', 'business', 'creator', null],
						},
						metrics: { $ref: 'instagram.Metric2' },
						hasHighlights: { type: 'boolean', nullable: true },
						hasActiveStory: { type: 'boolean', nullable: true },
						contact: {
							type: 'object',
							nullable: true,
							properties: {
								email: { type: 'string', nullable: true },
								phone: { type: 'string', nullable: true },
								address: {
									type: 'object',
									nullable: true,
									properties: {
										street: { type: 'string', nullable: true },
										city: { type: 'string', nullable: true },
										postalCode: { type: 'string', nullable: true },
										lat: { type: 'number', nullable: true },
										lng: { type: 'number', nullable: true },
									},
								},
							},
						},
					},
				},
				recentMedia: {
					type: 'array',
					nullable: true,
					description:
						'Latest posts and Reels on the profile grid, with `include=recentMedia`. Null when not asked for, for private accounts, or when unavailable (not charged).',
					items: { $ref: 'instagram.Media' },
				},
				about: {
					type: 'object',
					nullable: true,
					description:
						'About this account details, with `include=about`. Null when not asked for or unavailable (not charged).',
					properties: {
						accountBasedIn: { type: 'string', nullable: true },
						joinedMonth: { type: 'string', nullable: true },
						formerUsernamesCount: {
							type: 'integer',
							nullable: true,
							description:
								'How many usernames it has had before. Zero when it has never been renamed. Null when unknown.',
						},
					},
				},
			},
		},
	}),
	'instagram.getProfileEngagement': () => ({
		vendorId: 'instagram.profile.engagement.get.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/engagement',
		fields: [['profile', 'path', 'profile']],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						'`found` (an audited profile, 5 credits); `private` or `not_found` (nothing to audit, 1 credit).',
				},
				profile: { $ref: 'instagram.Owner', nullable: true },
				audit: {
					type: 'object',
					properties: {
						canCalculateEngagement: {
							type: 'boolean',
							description:
								"False for a private or missing profile, and when the follower count isn't available.",
						},
						metrics: {
							type: 'object',
							properties: {
								followers: { type: 'number', nullable: true },
								averageEngagementRatePercent: {
									type: 'number',
									nullable: true,
								},
								medianEngagementRatePercent: { type: 'number', nullable: true },
								averageLikesPerPost: { type: 'number', nullable: true },
								averageCommentsPerPost: { type: 'number', nullable: true },
								commentToLikeRatio: { type: 'number', nullable: true },
								engagementVolatilityPercent: { type: 'number', nullable: true },
								bestPostShortcode: { type: 'string', nullable: true },
								worstPostShortcode: { type: 'string', nullable: true },
								qualityLabel: {
									type: 'string',
									nullable: true,
									enum: [
										'excellent',
										'strong',
										'moderate',
										'low',
										'directional',
										null,
									],
									description:
										'Rough directional band by follower size — not an industry benchmark.',
								},
								qualityLabelNote: { type: 'string', nullable: true },
							},
						},
						posts: {
							type: 'array',
							description:
								"The latest posts the audit sampled (up to 12), newest first. Empty when engagement can't be calculated.",
							items: {
								type: 'object',
								properties: {
									media: {
										$ref: 'instagram.Media',
										description:
											'The post. Its like, comment and play counts are the ones the rate is computed from.',
									},
									engagementRatePercent: {
										type: 'number',
										nullable: true,
										description:
											'(likes + comments) / followers * 100. Null when the post is skipped.',
									},
									isOutlierHigh: { type: 'boolean' },
									isOutlierLow: { type: 'boolean' },
									skipReason: {
										type: 'string',
										nullable: true,
										description:
											'Why the post is left out of the averages: `likes_hidden`, `comments_hidden`, `likes_and_comments_hidden`, or `owned_by_another_account` (a collab posted by another account). Null when it is counted.',
									},
								},
							},
						},
						contentSegments: {
							type: 'array',
							description:
								"Average rate by post type. Empty when engagement can't be calculated.",
							items: {
								type: 'object',
								properties: {
									mediaType: {
										type: 'string',
										nullable: true,
										enum: ['image', 'video', 'carousel', null],
										description:
											'`image`, `video` or `carousel`. Null groups posts of unknown type.',
									},
									postCount: { type: 'integer' },
									averageEngagementRatePercent: {
										type: 'number',
										nullable: true,
									},
								},
							},
						},
						sampleCoverage: {
							type: 'object',
							properties: {
								totalRecentPosts: { type: 'integer' },
								usablePosts: { type: 'integer' },
								skippedPosts: { type: 'integer' },
								skippedReasons: {
									type: 'object',
									properties: {
										missingLikes: { type: 'integer' },
										missingComments: { type: 'integer' },
										missingBoth: { type: 'integer' },
										ownedByAnotherAccount: {
											type: 'integer',
											description:
												"Collab posts on the grid owned by another account, left out because their engagement comes from that account's audience.",
										},
									},
								},
							},
						},
						formulaDescription: { type: 'string' },
						dataFreshnessNote: { type: 'string', nullable: true },
						insight: {
							type: 'object',
							nullable: true,
							description:
								'Best-effort AI narrative over the audit. Null for a private or missing profile, and when generation was unavailable or failed; it never blocks or fails the request.',
							properties: {
								headlineInsight: { type: 'string' },
								engagementAssessment: { type: 'string' },
								contentPatternObservations: {
									type: 'array',
									items: { type: 'string' },
								},
								risksAndCaveats: { type: 'array', items: { type: 'string' } },
								recommendedExperiments: {
									type: 'array',
									items: { type: 'string' },
								},
								apiUseCaseTeaser: { type: 'string' },
							},
						},
					},
				},
			},
		},
	}),
	'instagram.getProfileHighlights': () => ({
		vendorId: 'instagram.profile.highlights.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/highlights',
		fields: [['profile', 'path', 'profile']],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				highlights: { type: 'array', items: { $ref: 'instagram.Highlight' } },
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Every highlight comes in one response, so `hasMore` is always false.',
				},
			},
		},
	}),
	'instagram.getProfileStories': () => ({
		vendorId: 'instagram.profile.stories.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/stories',
		fields: [['profile', 'path', 'profile']],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				media: {
					type: 'array',
					description:
						'Stories posted in the last 24 hours, oldest first. Empty when none is live.',
					items: { $ref: 'instagram.Media' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Every live story comes in one response, so `hasMore` is always false.',
				},
			},
		},
	}),
	'instagram.getStory': () => ({
		vendorId: 'instagram.story.get.v2',
		method: 'GET',
		path: '/v2/instagram/stories/{storyId}',
		fields: [['storyId', 'path', 'storyId']],
		input: {
			type: 'object',
			properties: {
				storyId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						"Story id, or the story's instagram.com/stories/{handle}/{id} URL.",
				},
			},
			required: ['storyId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the story's account is private; `not_found` when the story doesn't exist or has expired (stories last 24 hours).",
				},
				media: {
					$ref: 'instagram.Media',
					nullable: true,
					description:
						'The story, with `kind: story`, its owner, files and stickers. Null when not found.',
				},
			},
		},
	}),
	'instagram.getTopic': () => ({
		vendorId: 'instagram.topic.get.v2',
		method: 'GET',
		path: '/v2/instagram/topics/{topic}',
		fields: [
			['topic', 'path', 'topic'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				topic: {
					type: 'string',
					description:
						'A topic such as `harry potter`, or its instagram.com/popular link.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
			},
			required: ['topic'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when Instagram has a Popular page for the topic; `not_found` when it has none (the topic is too rare or unknown). A later page is always `found`.',
				},
				topic: {
					type: 'object',
					nullable: true,
					description:
						'The topic, on the first page only. Null on later pages and when `lookupStatus` is `not_found`.',
					properties: {
						title: { type: 'string', nullable: true },
						description: {
							type: 'string',
							nullable: true,
							description:
								'Short generated description of the topic. Null when Instagram gives none.',
						},
						sourceUrls: {
							type: 'array',
							nullable: true,
							description:
								'Pages the description draws on, in the order its footnote markers cite them. Null when there is no description.',
							items: { type: 'string' },
						},
						mediaCount: {
							type: 'integer',
							nullable: true,
							description:
								'Posts Instagram counts under the topic. Null when not given.',
						},
						relatedTerms: {
							type: 'array',
							nullable: true,
							description:
								'Related searches Instagram suggests for the topic. Null when not given.',
							items: { type: 'string' },
						},
					},
				},
				media: {
					type: 'array',
					description:
						'One page of the posts Instagram curates for the topic, in its ranking (not chronological). Empty when `lookupStatus` is `not_found`.',
					items: { $ref: 'instagram.Media' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listAudioMedia': () => ({
		vendorId: 'instagram.audio.media.list.v2',
		method: 'GET',
		path: '/v2/instagram/audio/{audioId}/media',
		fields: [
			['audioId', 'path', 'audioId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				audioId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: "Audio id from audio search or a Reel's `audio.id`.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['audioId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when Instagram has the audio, with or without Reels; `not_found` when it doesn't know the id.",
				},
				audio: {
					$ref: 'instagram.Audio',
					nullable: true,
					description:
						'The song or original sound, on the first page only. Null on later pages (use `instagram.getAudio` for it at any time) and when `lookupStatus` is `not_found`.',
				},
				media: {
					type: 'array',
					description:
						"One page of the Reels that use the audio, in Instagram's ranking for it (not chronological). Empty for an unknown id, and for audio with no Reels.",
					items: { $ref: 'instagram.Media2' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listCommentLikers': () => ({
		vendorId: 'instagram.media.comments.likers.list.v2',
		method: 'GET',
		path: '/v2/instagram/media/{media}/comments/{commentId}/likers',
		fields: [
			['media', 'path', 'media'],
			['commentId', 'path', 'commentId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				media: {
					type: 'string',
					description: 'Shortcode, post or Reel URL, or numeric media id.',
				},
				commentId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'Id of the parent comment, from the comments endpoint.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['commentId', 'media'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when the comment exists (with or without likes), `not_found` when the comment or the post doesn't exist, or the post belongs to a private account.",
				},
				accounts: {
					type: 'array',
					description:
						'One page of the accounts that liked the comment, up to 50. Empty when it has no likes, or the list has ended.',
					items: { $ref: 'instagram.Owner' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listCommentReplies': () => ({
		vendorId: 'instagram.media.comments.replies.list.v2',
		method: 'GET',
		path: '/v2/instagram/media/{media}/comments/{commentId}/replies',
		fields: [
			['media', 'path', 'media'],
			['commentId', 'path', 'commentId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				media: {
					type: 'string',
					description: 'Shortcode, post or Reel URL, or numeric media id.',
				},
				commentId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'Id of the parent comment, from the comments endpoint.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['commentId', 'media'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when the comment exists on the post (with or without replies), `not_found` when the comment or the post doesn't exist, or the post belongs to a private account.",
				},
				comments: {
					type: 'array',
					description:
						'One page of replies to the comment, oldest first. Empty when it has none, or the list has ended.',
					items: { $ref: 'instagram.Comment' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listHashtagMedia': () => ({
		vendorId: 'instagram.hashtag.media.list.v2',
		method: 'GET',
		path: '/v2/instagram/hashtags/{hashtag}/media',
		fields: [
			['hashtag', 'path', 'hashtag'],
			['tab', 'query', 'tab'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				hashtag: {
					type: 'string',
					description:
						'Hashtag name, with or without `#`, or its instagram.com tag link.',
				},
				tab: {
					type: 'string',
					enum: ['top', 'recent', 'reels'],
					description:
						"`top` (default): posts and Reels as Instagram's app shows them, ranked by relevance. `reels`: the Reels in that view. `recent`: posts from the last 7 days, newest first within each page; the list as a whole isn't in date order, so sort by `createdAt` if you need it. It ends when there are no more posts from those 7 days: past page 11 on a busy tag, sooner on a quiet one.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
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
						"`found`, or `not_found` when nobody has used the hashtag. A hashtag whose posts Instagram doesn't show publicly is `found` with no media.",
				},
				media: {
					type: 'array',
					description:
						'One page of the chosen view. Empty for an unused hashtag, for one whose posts Instagram hides, and at the end of the list.',
					items: { $ref: 'instagram.Media2' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listLocationMedia': () => ({
		vendorId: 'instagram.location.media.list.v2',
		method: 'GET',
		path: '/v2/instagram/locations/{locationId}/media',
		fields: [
			['locationId', 'path', 'locationId'],
			['tab', 'query', 'tab'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'Location id (digits) or its instagram.com location URL.',
				},
				tab: {
					type: 'string',
					enum: ['top', 'recent'],
					description: '`top` (default) or `recent`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				media: {
					type: 'array',
					description:
						'One page of posts and Reels tagged at the place. Empty for an unknown location, for a place nobody has tagged, and at the end of the feed.',
					items: { $ref: 'instagram.Media2' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listMediaComments': () => ({
		vendorId: 'instagram.media.comments.list.v2',
		method: 'GET',
		path: '/v2/instagram/media/{media}/comments',
		fields: [
			['media', 'path', 'media'],
			['sort', 'query', 'sort'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				media: {
					type: 'string',
					description: 'Shortcode, post or Reel URL, or numeric media id.',
				},
				sort: {
					type: 'string',
					enum: ['top', 'newest'],
					description: '`top` (default) or `newest`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['media'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when the post exists (with or without comments), `not_found` when it doesn't exist, was deleted, or belongs to a private account.",
				},
				comments: {
					type: 'array',
					description:
						'One page of top-level comments, in the order of `sort`. Empty when the post has none, comments are off, or the list has ended.',
					items: { $ref: 'instagram.Comment' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listMediaLikers': () => ({
		vendorId: 'instagram.media.likers.list.v2',
		method: 'GET',
		path: '/v2/instagram/media/{media}/likers',
		fields: [['media', 'path', 'media']],
		input: {
			type: 'object',
			properties: {
				media: {
					type: 'string',
					description: 'Shortcode, post or Reel URL, or numeric media id.',
				},
			},
			required: ['media'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				accounts: {
					type: 'array',
					description:
						'Accounts that liked the post. Posts with few likes list them all; larger posts return a sample of about 1,000 to 2,000. Empty for a missing post.',
					items: { $ref: 'instagram.Owner' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Always the last page: `hasMore` is false and `nextCursor` is null.',
				},
			},
		},
	}),
	'instagram.listProfileFollowers': () => ({
		vendorId: 'instagram.profile.followers.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/followers',
		fields: [
			['profile', 'path', 'profile'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				accounts: {
					type: 'array',
					description:
						'Accounts that follow the profile on this page. Empty for a private or missing profile. A page may hold fewer accounts than the page size, even none; keep following `nextCursor` until `hasMore` is false.',
					items: { $ref: 'instagram.Owner' },
				},
				sampled: {
					type: 'boolean',
					description:
						"True when Instagram only shows a sample of this profile's followers, which happens on large accounts. The sample is about 50 accounts on one page and changes over time. False when paging reaches the whole list.",
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listProfileFollowing': () => ({
		vendorId: 'instagram.profile.following.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/following',
		fields: [
			['profile', 'path', 'profile'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				accounts: {
					type: 'array',
					description:
						'Accounts the profile follows on this page. Empty for a private or missing profile. A page may hold fewer accounts than the page size, even none; keep following `nextCursor` until `hasMore` is false.',
					items: { $ref: 'instagram.Owner' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listProfileMedia': () => ({
		vendorId: 'instagram.profile.media.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/media',
		fields: [
			['profile', 'path', 'profile'],
			['tab', 'query', 'tab'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
				tab: {
					type: 'string',
					enum: ['posts', 'reels', 'tagged', 'reposts'],
					description: '`posts` (default), `reels`, `tagged` or `reposts`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				media: {
					type: 'array',
					description:
						'One page of the chosen list. Empty for a private or missing account.',
					items: { $ref: 'instagram.Media2' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.listSimilarProfiles': () => ({
		vendorId: 'instagram.profile.similar.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/similar',
		fields: [['profile', 'path', 'profile']],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
			},
			required: ['profile'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when the account exists (with or without suggestions), `not_found` when it doesn't.",
				},
				accounts: {
					type: 'array',
					description:
						"Accounts Instagram suggests as similar to this one, in its order (up to about 80). Empty when Instagram suggests none for the account, or it doesn't exist.",
					items: { $ref: 'instagram.Owner' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Always the last page: `hasMore` is false and `nextCursor` is null.',
				},
			},
		},
	}),
	'instagram.listTrendingReels': () => ({
		vendorId: 'instagram.reels.trending.list.v2',
		method: 'GET',
		path: '/v2/instagram/reels/trending',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				media: {
					type: 'array',
					description:
						'Reels Instagram is trending right now, as the media object every v2 list returns (`kind` is `reel`). There is no `page`: call again for a fresh batch, and expect some overlap between batches.',
					items: { $ref: 'instagram.Media' },
				},
			},
		},
	}),
	'instagram.searchAudio': () => ({
		vendorId: 'instagram.audio.search.list.v2',
		method: 'GET',
		path: '/v2/instagram/audio/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Song or sound to search for.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				audio: {
					type: 'array',
					description:
						"Audio matching the query, in Instagram's ranking. Licensed music and original sounds are mixed. Instagram returns one ranked set per query, so there are no further pages.",
					items: { $ref: 'instagram.Audio' },
				},
			},
		},
	}),
	'instagram.searchHashtags': () => ({
		vendorId: 'instagram.hashtags.search.list.v2',
		method: 'GET',
		path: '/v2/instagram/hashtags/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Text to search hashtags for.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				hashtags: {
					type: 'array',
					description:
						"Hashtags matching the query, in Instagram's ranking, with their post counts. One page: there is no cursor. Empty when nothing matches. `isTrending` is always null here: search doesn't report it.",
					items: { $ref: 'instagram.Hashtag' },
				},
			},
		},
	}),
	'instagram.searchLocations': () => ({
		vendorId: 'instagram.locations.search.list.v2',
		method: 'GET',
		path: '/v2/instagram/locations/search',
		fields: [
			['query', 'query', 'query'],
			['lat', 'query', 'lat'],
			['lng', 'query', 'lng'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Place name, such as `times square`, or a business such as `superdry`. Add `lat` and `lng` to find the one near a city.',
				},
				lat: {
					type: 'number',
					minimum: -90,
					maximum: 90,
					description:
						'Latitude, -90 to 90, to rank places near this point first. Send it with `lng`. Without `lat` and `lng`, the search is by name alone.',
				},
				lng: {
					type: 'number',
					minimum: -180,
					maximum: 180,
					description:
						'Longitude, -180 to 180, to rank places near this point first. Send it with `lat`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				locations: {
					type: 'array',
					description:
						"Places matching the query, in Instagram's relevance order, or nearest the `lat` and `lng` point first when they are sent. Each `id` works with `instagram.getLocation` and its `/media`.",
					items: { $ref: 'instagram.Location2' },
				},
			},
		},
	}),
	'instagram.searchProfileFollowers': () => ({
		vendorId: 'instagram.profile.followers.search.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/followers/search',
		fields: [
			['profile', 'path', 'profile'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						"Username or name to look for among the profile's followers.",
				},
			},
			required: ['profile', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				accounts: {
					type: 'array',
					description:
						'Followers of the profile that match the query, at most 25. Matching is loose, so compare the exact `handle` when checking one account. Empty when nothing matches, and for a private or missing profile.',
					items: { $ref: 'instagram.Owner' },
				},
				sampled: {
					type: 'boolean',
					description:
						"True when Instagram can't search this profile's followers, which happens on large accounts. `accounts` then only holds matches from a sample of about 50 followers, so an account missing from it may still follow the profile.",
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Always the last page: `hasMore` is false and `nextCursor` is null.',
				},
			},
		},
	}),
	'instagram.searchProfileFollowing': () => ({
		vendorId: 'instagram.profile.following.search.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/{profile}/following/search',
		fields: [
			['profile', 'path', 'profile'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				profile: {
					type: 'string',
					description: 'Handle, profile URL or numeric user id.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Username or name to look for among the accounts the profile follows.',
				},
			},
			required: ['profile', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						"`found`; `private` when the account is private (only what Instagram shows publicly is returned); `not_found` when it doesn't exist.",
				},
				accounts: {
					type: 'array',
					description:
						'Accounts the profile follows that match the query, at most 25. Matching is loose, so compare the exact `handle` when checking one account. Empty when nothing matches, and for a private or missing profile.',
					items: { $ref: 'instagram.Owner' },
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Always the last page: `hasMore` is false and `nextCursor` is null. To see every match on a longer list, page through the following endpoint.',
				},
			},
		},
	}),
	'instagram.searchProfiles': () => ({
		vendorId: 'instagram.profiles.search.list.v2',
		method: 'GET',
		path: '/v2/instagram/profiles/search',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Name or keyword to search accounts for.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string', enum: ['metrics'] } },
						{ type: 'string', minLength: 1 },
					],
					description:
						"Optional extras, comma-separated: `metrics` fills each account's follower, following and post counts (+1 credit per account filled).",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				accounts: {
					type: 'array',
					description:
						"Accounts matching the query, in Instagram's relevance order. Empty when nothing matches. An account shown on an earlier page isn't repeated.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							handle: { type: 'string', nullable: true },
							displayName: { type: 'string', nullable: true },
							avatarUrl: {
								type: 'string',
								nullable: true,
								description:
									'Profile picture. Instagram CDN URL; it expires after a while.',
							},
							verified: { type: 'boolean', nullable: true },
							privateAccount: { type: 'boolean', nullable: true },
							metrics: {
								$ref: 'instagram.Metric2',
								nullable: true,
								description:
									"Follower, following and post counts, with `include=metrics`. Null when not asked for, or when this account's profile couldn't be read (not charged).",
							},
						},
					},
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
	'instagram.searchReels': () => ({
		vendorId: 'instagram.reels.search.list.v2',
		method: 'GET',
		path: '/v2/instagram/reels/search',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Keyword to search Reels for.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description: '`nextCursor` from the previous page.',
				},
				country: {
					type: 'string',
					description:
						"Only Reels by creators based in this country, as a two-letter code (GB for the UK), as Instagram's About this account panel shows it. Adds 1 credit per creator on the page whose country was checked. A creator whose country can't be told is left out. Any country when absent.",
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				media: {
					type: 'array',
					description:
						"Reels matching the query (and `country`, when sent), in Instagram's relevance order. A page can hold few Reels, or none while more pages remain; read `page.hasMore`.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							shortcode: { type: 'string', nullable: true },
							url: {
								type: 'string',
								nullable: true,
								description:
									'Public URL: `/reel/` for Reels, `/p/` otherwise. Null for stories.',
							},
							kind: { type: 'string', enum: ['post', 'reel', 'story'] },
							mediaType: {
								type: 'string',
								nullable: true,
								enum: ['image', 'video', 'carousel', null],
							},
							caption: { type: 'string', nullable: true },
							altText: {
								type: 'string',
								nullable: true,
								description:
									'Alt text Instagram generated or the owner wrote. Null when none or not reported.',
							},
							createdAt: { type: 'string', nullable: true },
							owner: { $ref: 'instagram.Owner', nullable: true },
							metrics: { $ref: 'instagram.Metric' },
							imageUrl: {
								type: 'string',
								nullable: true,
								description:
									"Image, or a video's cover image. Instagram CDN URL; it expires after a while.",
							},
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Small preview image. Instagram CDN URL; it expires after a while.',
							},
							videoUrl: { type: 'string', nullable: true },
							durationSec: { type: 'number', nullable: true },
							dimensions: {
								type: 'object',
								nullable: true,
								properties: {
									width: { type: 'integer' },
									height: { type: 'integer' },
								},
							},
							carousel: {
								type: 'array',
								nullable: true,
								description:
									'Every item of a carousel, in order. Null when not a carousel.',
								items: { $ref: 'instagram.Carousel' },
							},
							audio: {
								$ref: 'instagram.Audio2',
								nullable: true,
								description:
									'Music or original audio. On a story, the music sticker. Null when none.',
							},
							coauthors: { type: 'array', items: { $ref: 'instagram.Owner' } },
							taggedUsers: {
								type: 'array',
								nullable: true,
								description:
									"Accounts tagged in the media. Empty when none. Null when this view doesn't carry tags.",
								items: { $ref: 'instagram.Owner' },
							},
							location: { $ref: 'instagram.Location', nullable: true },
							isPaidPartnership: { type: 'boolean', nullable: true },
							sponsors: {
								type: 'array',
								nullable: true,
								description:
									"Brands named in the paid-partnership label. Empty when it is not a partnership. Null when this view doesn't say.",
								items: { $ref: 'instagram.Owner' },
							},
							commentsDisabled: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the owner turned comments off. Null when this view doesn't say.",
							},
							isCaptionEdited: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the owner edited the caption after posting. Null when this view doesn't say.",
							},
							aiLabel: {
								type: 'string',
								nullable: true,
								description:
									"What Instagram's AI info says: `ai_edited`, `self_disclosed` (the owner said AI was used), `likely_ai` (Instagram's own detection) or `other` (a kind of AI info not yet named here). More values may be added.",
							},
							isPinned: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the owner pinned it to their profile (to the Reels tab, when listed there). Null when this view doesn't say.",
							},
							story: { $ref: 'instagram.Story', nullable: true },
							creatorCountry: {
								type: 'string',
								nullable: true,
								description:
									"Where the creator is based, as a two-letter code, from Instagram's About this account panel. Set when `country` is sent (every Reel then matches it); null otherwise.",
							},
							labels: {
								$ref: 'instagram.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					$ref: 'instagram.Page',
					description:
						'Pagination state. Pass `nextCursor` as `cursor` for the next page while `hasMore` is true.',
				},
			},
		},
	}),
};
export const instagramDefinitions: Record<string, () => unknown> = {
	'instagram.Audio': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'Audio id. The audio endpoints take it as `audioId`, and it matches `audio.id` on a Reel.',
			},
			assetId: {
				type: 'string',
				nullable: true,
				description:
					'A second id Instagram gives some audio, set only when it differs from `id`. If `instagram.getAudio` answers not_found for an `id` from search, try `assetId`. Null when none.',
			},
			title: { type: 'string', nullable: true },
			artist: { type: 'string', nullable: true },
			artistHandle: {
				type: 'string',
				nullable: true,
				description:
					"Username of the account behind the audio: the creator of original audio, or the artist's account for licensed music when Instagram links one. Null when none or not reported.",
			},
			durationMs: { type: 'integer', nullable: true },
			isOriginal: { type: 'boolean', nullable: true },
			isExplicit: { type: 'boolean', nullable: true },
			reelCount: {
				type: 'integer',
				nullable: true,
				description:
					'Reels using it, as an exact count. Null when Instagram only gives a rounded figure (such as 2.5M).',
			},
			isTrending: { type: 'boolean', nullable: true },
			coverUrl: {
				type: 'string',
				nullable: true,
				description:
					'Cover art. Null for original audio. Instagram CDN URL; it expires after a while.',
			},
			previewUrl: {
				type: 'string',
				nullable: true,
				description:
					'Short audio clip of the track. Null for original audio and when Instagram gives none. Instagram CDN URL; it expires after a while.',
			},
			spotifyUrl: {
				type: 'string',
				nullable: true,
				description:
					'Spotify page of the track. Null for original audio and when Instagram links none.',
			},
			hasLyrics: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether Instagram has lyrics for the track. Null for original audio and when not reported.',
			},
		},
	}),
	'instagram.Audio2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			artist: { type: 'string', nullable: true },
			isOriginal: { type: 'boolean', nullable: true },
			artistHandle: { type: 'string', nullable: true },
		},
	}),
	'instagram.Carousel': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			mediaType: {
				type: 'string',
				nullable: true,
				enum: ['image', 'video', null],
			},
			imageUrl: {
				type: 'string',
				nullable: true,
				description:
					"Image, or a video's cover. Instagram CDN URL; it expires after a while.",
			},
			videoUrl: { type: 'string', nullable: true },
			durationSec: {
				type: 'number',
				nullable: true,
				description:
					'Video length in seconds, to the millisecond. Null for images.',
			},
			dimensions: {
				type: 'object',
				nullable: true,
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
			altText: {
				type: 'string',
				nullable: true,
				description:
					'Alt text Instagram generated or the owner wrote. Null when none or not reported.',
			},
		},
	}),
	'instagram.Comment': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			text: { type: 'string' },
			gifUrl: {
				type: 'string',
				nullable: true,
				description:
					'The GIF a GIF comment carries. Null when the comment has none. Instagram CDN URL; it expires after a while.',
			},
			imageUrl: {
				type: 'string',
				nullable: true,
				description:
					'The photo a photo comment carries. Null when the comment has none. Instagram CDN URL; it expires after a while.',
			},
			createdAt: { type: 'string', nullable: true },
			author: { $ref: 'instagram.Owner', nullable: true },
			likeCount: { type: 'integer', nullable: true },
			replyCount: {
				type: 'integer',
				nullable: true,
				description:
					"Replies. Can exceed the replies listed, as Instagram hides some. Null when this view doesn't report it (replies carry no reply count).",
			},
			isPinned: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the owner pinned the comment to the top. Null when this view doesn't say.",
			},
			isByOwner: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the media's owner wrote the comment. Null when this view doesn't say.",
			},
			isLikedByOwner: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the media's owner liked the comment. Null when this view doesn't say.",
			},
			isEdited: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author edited the comment after posting. Null when this view doesn't say.",
			},
			parentCommentId: {
				type: 'string',
				nullable: true,
				description:
					"On a reply, the id of the top-level comment whose thread it is in. Null on a top-level comment, or when this view doesn't say.",
			},
			repliedToCommentId: {
				type: 'string',
				nullable: true,
				description:
					"On a reply, the id of the comment or reply it answers: the same as `parentCommentId` unless it answers another reply. Null on a top-level comment, or when this view doesn't say.",
			},
			labels: {
				$ref: 'instagram.Label',
				nullable: true,
				description:
					"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
			},
		},
	}),
	'instagram.Hashtag': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string' },
			mediaCount: {
				type: 'integer',
				nullable: true,
				description:
					"Posts using the tag. Null when Instagram doesn't report a real count.",
			},
			isTrending: { type: 'boolean', nullable: true },
			isRestricted: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether Instagram restricts the tag, so its feed is empty (for example a tag it hides as sensitive). Null when this view doesn't say.",
			},
			url: { type: 'string' },
		},
	}),
	'instagram.Highlight': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string', nullable: true },
			coverUrl: {
				type: 'string',
				nullable: true,
				description:
					"Cover image. On a profile's first lookup, and past its first 10 albums, it can be a smaller one. Instagram CDN URL; it expires after a while.",
			},
			mediaCount: {
				type: 'integer',
				nullable: true,
				description:
					"Stories in the highlight. Can be null on a profile's first lookup, and past its first 10 albums.",
			},
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					"When it was created. Can be null on a profile's first lookup, and past its first 10 albums.",
			},
			updatedAt: {
				type: 'string',
				nullable: true,
				description:
					"When it was last changed: a story was added, or it was edited. Never before `createdAt`. Can be null on a profile's first lookup, and past its first 10 albums.",
			},
		},
	}),
	'instagram.Label': () => ({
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
	'instagram.Location': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			lat: { type: 'number', nullable: true },
			lng: { type: 'number', nullable: true },
		},
	}),
	'instagram.Location2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			lat: { type: 'number', nullable: true },
			lng: { type: 'number', nullable: true },
			category: { type: 'string', nullable: true },
			address: { type: 'string', nullable: true },
			city: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			imageUrl: {
				type: 'string',
				nullable: true,
				description:
					'Picture of the place. Null when none is shown. Instagram CDN URL; it expires after a while.',
			},
			facebookPlacesId: {
				type: 'string',
				nullable: true,
				description:
					'Facebook Places id of the same place. Null when none is linked.',
			},
			url: { type: 'string' },
		},
	}),
	'instagram.Media': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			shortcode: { type: 'string', nullable: true },
			url: {
				type: 'string',
				nullable: true,
				description:
					'Public URL: `/reel/` for Reels, `/p/` otherwise. Null for stories.',
			},
			kind: { type: 'string', enum: ['post', 'reel', 'story'] },
			mediaType: {
				type: 'string',
				nullable: true,
				enum: ['image', 'video', 'carousel', null],
			},
			caption: { type: 'string', nullable: true },
			altText: {
				type: 'string',
				nullable: true,
				description:
					'Alt text Instagram generated or the owner wrote. Null when none or not reported.',
			},
			createdAt: { type: 'string', nullable: true },
			owner: { $ref: 'instagram.Owner', nullable: true },
			metrics: { $ref: 'instagram.Metric' },
			imageUrl: {
				type: 'string',
				nullable: true,
				description:
					"Image, or a video's cover image. Instagram CDN URL; it expires after a while.",
			},
			thumbnailUrl: {
				type: 'string',
				nullable: true,
				description:
					'Small preview image. Instagram CDN URL; it expires after a while.',
			},
			videoUrl: { type: 'string', nullable: true },
			durationSec: { type: 'number', nullable: true },
			dimensions: {
				type: 'object',
				nullable: true,
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
			carousel: {
				type: 'array',
				nullable: true,
				description:
					'Every item of a carousel, in order. Null when not a carousel.',
				items: { $ref: 'instagram.Carousel' },
			},
			audio: {
				$ref: 'instagram.Audio2',
				nullable: true,
				description:
					'Music or original audio. On a story, the music sticker. Null when none.',
			},
			coauthors: { type: 'array', items: { $ref: 'instagram.Owner' } },
			taggedUsers: {
				type: 'array',
				nullable: true,
				description:
					"Accounts tagged in the media. Empty when none. Null when this view doesn't carry tags.",
				items: { $ref: 'instagram.Owner' },
			},
			location: { $ref: 'instagram.Location', nullable: true },
			isPaidPartnership: { type: 'boolean', nullable: true },
			sponsors: {
				type: 'array',
				nullable: true,
				description:
					"Brands named in the paid-partnership label. Empty when it is not a partnership. Null when this view doesn't say.",
				items: { $ref: 'instagram.Owner' },
			},
			commentsDisabled: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the owner turned comments off. Null when this view doesn't say.",
			},
			isCaptionEdited: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the owner edited the caption after posting. Null when this view doesn't say.",
			},
			aiLabel: {
				type: 'string',
				nullable: true,
				description:
					"What Instagram's AI info says: `ai_edited`, `self_disclosed` (the owner said AI was used), `likely_ai` (Instagram's own detection) or `other` (a kind of AI info not yet named here). More values may be added.",
			},
			isPinned: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the owner pinned it to their profile (to the Reels tab, when listed there). Null when this view doesn't say.",
			},
			story: { $ref: 'instagram.Story', nullable: true },
		},
	}),
	'instagram.Media2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			shortcode: { type: 'string', nullable: true },
			url: {
				type: 'string',
				nullable: true,
				description:
					'Public URL: `/reel/` for Reels, `/p/` otherwise. Null for stories.',
			},
			kind: { type: 'string', enum: ['post', 'reel', 'story'] },
			mediaType: {
				type: 'string',
				nullable: true,
				enum: ['image', 'video', 'carousel', null],
			},
			caption: { type: 'string', nullable: true },
			altText: {
				type: 'string',
				nullable: true,
				description:
					'Alt text Instagram generated or the owner wrote. Null when none or not reported.',
			},
			createdAt: { type: 'string', nullable: true },
			owner: { $ref: 'instagram.Owner', nullable: true },
			metrics: { $ref: 'instagram.Metric' },
			imageUrl: {
				type: 'string',
				nullable: true,
				description:
					"Image, or a video's cover image. Instagram CDN URL; it expires after a while.",
			},
			thumbnailUrl: {
				type: 'string',
				nullable: true,
				description:
					'Small preview image. Instagram CDN URL; it expires after a while.',
			},
			videoUrl: { type: 'string', nullable: true },
			durationSec: { type: 'number', nullable: true },
			dimensions: {
				type: 'object',
				nullable: true,
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
			carousel: {
				type: 'array',
				nullable: true,
				description:
					'Every item of a carousel, in order. Null when not a carousel.',
				items: { $ref: 'instagram.Carousel' },
			},
			audio: {
				$ref: 'instagram.Audio2',
				nullable: true,
				description:
					'Music or original audio. On a story, the music sticker. Null when none.',
			},
			coauthors: { type: 'array', items: { $ref: 'instagram.Owner' } },
			taggedUsers: {
				type: 'array',
				nullable: true,
				description:
					"Accounts tagged in the media. Empty when none. Null when this view doesn't carry tags.",
				items: { $ref: 'instagram.Owner' },
			},
			location: { $ref: 'instagram.Location', nullable: true },
			isPaidPartnership: { type: 'boolean', nullable: true },
			sponsors: {
				type: 'array',
				nullable: true,
				description:
					"Brands named in the paid-partnership label. Empty when it is not a partnership. Null when this view doesn't say.",
				items: { $ref: 'instagram.Owner' },
			},
			commentsDisabled: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the owner turned comments off. Null when this view doesn't say.",
			},
			isCaptionEdited: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the owner edited the caption after posting. Null when this view doesn't say.",
			},
			aiLabel: {
				type: 'string',
				nullable: true,
				description:
					"What Instagram's AI info says: `ai_edited`, `self_disclosed` (the owner said AI was used), `likely_ai` (Instagram's own detection) or `other` (a kind of AI info not yet named here). More values may be added.",
			},
			isPinned: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the owner pinned it to their profile (to the Reels tab, when listed there). Null when this view doesn't say.",
			},
			story: { $ref: 'instagram.Story', nullable: true },
			labels: {
				$ref: 'instagram.Label',
				nullable: true,
				description:
					"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
			},
		},
	}),
	'instagram.Metric': () => ({
		type: 'object',
		properties: {
			likeCount: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			playCount: {
				type: 'integer',
				nullable: true,
				description:
					'Plays, for videos. Counts Instagram plays only, not plays of a cross-posted copy on other apps.',
			},
			shareCount: { type: 'integer', nullable: true },
			repostCount: {
				type: 'integer',
				nullable: true,
				description:
					"Reposts: how many accounts reposted it to their own followers. Null when this view doesn't report it.",
			},
			saveCount: { type: 'integer', nullable: true },
			likesHidden: { type: 'boolean', nullable: true },
		},
	}),
	'instagram.Metric2': () => ({
		type: 'object',
		properties: {
			followers: { type: 'integer', nullable: true },
			following: { type: 'integer', nullable: true },
			posts: { type: 'integer', nullable: true },
		},
	}),
	'instagram.Owner': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			avatarUrl: {
				type: 'string',
				nullable: true,
				description:
					'Profile picture. Instagram CDN URL; it expires after a while.',
			},
			verified: { type: 'boolean', nullable: true },
			privateAccount: { type: 'boolean', nullable: true },
		},
	}),
	'instagram.Page': () => ({
		type: 'object',
		properties: {
			kind: { type: 'string', enum: ['cursor', 'offset', 'page'] },
			nextCursor: { type: 'string', nullable: true },
			hasMore: { type: 'boolean', nullable: true },
			start: { type: 'integer', nullable: true },
			page: { type: 'integer', nullable: true },
			count: { type: 'integer', nullable: true },
			returnedCount: { type: 'integer' },
			total: { type: 'integer', nullable: true },
			totalPages: { type: 'integer', nullable: true },
		},
	}),
	'instagram.Story': () => ({
		type: 'object',
		properties: {
			expiresAt: {
				type: 'string',
				nullable: true,
				description:
					'When the story expires, or expired for a story kept in a highlight.',
			},
			linkStickers: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: {
							type: 'string',
							description:
								"Link destination: the address the sticker opens, not Instagram's redirect.",
						},
						displayUrl: {
							type: 'string',
							nullable: true,
							description:
								"Text shown on the sticker. Can be null on a profile's first lookup.",
						},
					},
				},
			},
			mentions: {
				type: 'array',
				description:
					"Accounts mentioned. On a profile's first lookup, an account's `id`, `avatarUrl` and `verified` can be null.",
				items: { $ref: 'instagram.Owner' },
			},
			sharedMedia: {
				type: 'object',
				nullable: true,
				properties: { id: { type: 'string' }, shortcode: { type: 'string' } },
			},
		},
	}),
};
