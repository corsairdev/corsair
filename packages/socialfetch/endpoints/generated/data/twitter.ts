// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const twitterOperations: Record<string, () => unknown> = {
	'twitter.getCommunity': () => ({
		vendorId: 'twitter.community.get',
		method: 'GET',
		path: '/v1/twitter/communities',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Community permalink or numeric id.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				community: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['twitter'] },
						id: { type: 'string' },
						url: { type: 'string' },
						name: { type: 'string' },
						description: { type: 'string', nullable: true },
						createdAt: { type: 'string' },
						memberCount: { type: 'integer' },
						isNsfw: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the community is marked as sensitive. Null when X does not report it on this payload.',
						},
						joinPolicy: { type: 'string', enum: ['open', 'restricted'] },
						primaryTopic: { type: 'string', nullable: true },
						bannerImageUrl: { type: 'string', nullable: true },
						creator: {
							type: 'object',
							nullable: true,
							properties: {
								handle: { type: 'string' },
								verified: { type: 'boolean' },
								blueVerified: { type: 'boolean' },
							},
						},
						rules: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string' },
									description: { type: 'string', nullable: true },
									order: { type: 'integer', nullable: true },
									createdAt: {
										type: 'string',
										nullable: true,
										description:
											'When the rule was created (ISO-8601 or the raw timestamp from X). Empty values are null.',
									},
								},
							},
						},
						memberFacepileAvatarUrls: {
							type: 'array',
							description:
								'Recent member avatar image URLs shown in the community preview.',
							items: { type: 'string' },
						},
						trendingHashtags: {
							type: 'array',
							description:
								'Trending hashtags associated with this community when available.',
							items: { type: 'string' },
						},
						avatarUrl: { type: 'string', nullable: true },
						moderatorCount: { type: 'integer', nullable: true },
						adminCount: { type: 'integer', nullable: true },
						pinnedTweetId: { type: 'string', nullable: true },
						isMember: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the requesting viewer is a member of this community.',
						},
						isModerator: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the requesting viewer is a moderator of this community.',
						},
						isAdmin: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the requesting viewer is an admin of this community.',
						},
						isBanned: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the requesting viewer is banned from this community.',
						},
						canPost: { type: 'boolean', nullable: true },
						joinRequestsEnabled: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'twitter.getCommunityTweets': () => ({
		vendorId: 'twitter.community.tweets.list',
		method: 'GET',
		path: '/v1/twitter/communities/tweets',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['sortBy', 'query', 'sortBy'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Community permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'recency'],
					description: 'Community tweet sort order. Defaults to `relevance`.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tweets: {
					type: 'array',
					description:
						'Tweets returned for the requested community. This array may be empty when `lookupStatus` is `found` and no tweets are returned in this response, or when `lookupStatus` is `not_found`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							conversationId: { type: 'string' },
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
							},
							language: { type: 'string' },
							text: { type: 'string' },
							isLongForm: {
								type: 'boolean',
								description:
									'True when text was taken from note_tweet metadata instead of legacy.full_text alone.',
							},
							displayTextRange: { type: 'array', items: { type: 'integer' } },
							author: { $ref: 'twitter.Author', nullable: true },
							metrics: { $ref: 'twitter.Metric2' },
							media: {
								type: 'array',
								items: {
									anyOf: [
										{ $ref: 'twitter.Media' },
										{ $ref: 'twitter.Media2' },
									],
								},
							},
							entities: { $ref: 'twitter.Entitie' },
							isReply: { type: 'boolean' },
							inReplyToTweetId: { type: 'string' },
							inReplyToUserId: { type: 'string' },
							inReplyToScreenName: { type: 'string' },
							isQuote: { type: 'boolean' },
							quotedTweetId: { type: 'string' },
							isRetweet: { type: 'boolean' },
							retweetedTweetId: { type: 'string' },
							possiblySensitive: { type: 'boolean' },
							editInfo: { $ref: 'twitter.EditInfo' },
							source: { type: 'string' },
							sourceUrl: { type: 'string' },
							communityId: { type: 'string', nullable: true },
							hasAIGeneratedMedia: { type: 'boolean', nullable: true },
							isPaidPromotion: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
							},
							isTranslatable: { type: 'boolean', nullable: true },
							hasBirdwatchNotes: {
								type: 'boolean',
								nullable: true,
								description:
									"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
							},
							card: { $ref: 'twitter.Card', nullable: true },
							poll: { $ref: 'twitter.Poll', nullable: true },
							article: { $ref: 'twitter.Article', nullable: true },
							place: { $ref: 'twitter.Place', nullable: true },
							communityNote: {
								$ref: 'twitter.CommunityNote',
								nullable: true,
								description:
									'Community Note text and link when one is shown on the tweet.',
							},
							isEdited: { type: 'boolean', nullable: true },
							quotedTweet: { $ref: 'twitter.QuotedTweet' },
							retweetedTweet: {
								type: 'object',
								description:
									'Expanded reposted tweet (one level deep), plus its quoted tweet when it is a quote.',
								properties: {
									id: { type: 'string' },
									url: { type: 'string' },
									conversationId: { type: 'string' },
									createdAt: {
										type: 'string',
										nullable: true,
										description:
											'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
									},
									language: { type: 'string' },
									text: { type: 'string' },
									isLongForm: {
										type: 'boolean',
										description:
											'True when text was taken from note_tweet metadata instead of legacy.full_text alone.',
									},
									displayTextRange: {
										type: 'array',
										items: { type: 'integer' },
									},
									author: { $ref: 'twitter.Author', nullable: true },
									metrics: { $ref: 'twitter.Metric2' },
									media: {
										type: 'array',
										items: {
											anyOf: [
												{ $ref: 'twitter.Media' },
												{ $ref: 'twitter.Media2' },
											],
										},
									},
									entities: { $ref: 'twitter.Entitie' },
									isReply: { type: 'boolean' },
									inReplyToTweetId: { type: 'string' },
									inReplyToUserId: { type: 'string' },
									inReplyToScreenName: { type: 'string' },
									isQuote: { type: 'boolean' },
									quotedTweetId: { type: 'string' },
									isRetweet: { type: 'boolean' },
									retweetedTweetId: { type: 'string' },
									possiblySensitive: { type: 'boolean' },
									editInfo: { $ref: 'twitter.EditInfo' },
									source: { type: 'string' },
									sourceUrl: { type: 'string' },
									communityId: { type: 'string', nullable: true },
									hasAIGeneratedMedia: { type: 'boolean', nullable: true },
									isPaidPromotion: {
										type: 'boolean',
										nullable: true,
										description:
											"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
									},
									isTranslatable: { type: 'boolean', nullable: true },
									hasBirdwatchNotes: {
										type: 'boolean',
										nullable: true,
										description:
											"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
									},
									card: { $ref: 'twitter.Card', nullable: true },
									poll: { $ref: 'twitter.Poll', nullable: true },
									article: { $ref: 'twitter.Article', nullable: true },
									place: { $ref: 'twitter.Place', nullable: true },
									communityNote: {
										$ref: 'twitter.CommunityNote',
										nullable: true,
										description:
											'Community Note text and link when one is shown on the tweet.',
									},
									isEdited: { type: 'boolean', nullable: true },
									quotedTweet: {
										$ref: 'twitter.QuotedTweet2',
										nullable: true,
										description:
											'Tweet quoted by the reposted tweet, when the repost is of a quote tweet.',
									},
								},
							},
							labels: {
								$ref: 'twitter.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.getFriendship': () => ({
		vendorId: 'twitter.friendship.get',
		method: 'GET',
		path: '/v1/twitter/friendships',
		fields: [
			['source', 'query', 'source'],
			['target', 'query', 'target'],
			['by', 'query', 'by'],
		],
		input: {
			type: 'object',
			properties: {
				source: {
					type: 'string',
					description:
						'Source account (the potential follower). Handle without the leading @, or numeric user id.',
				},
				target: {
					type: 'string',
					description:
						'Target account (the potential followee). Handle without the leading @, or numeric user id.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat source and target as handles or numeric user ids. Defaults to id when a value is all digits.',
				},
			},
			required: ['source', 'target'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether both accounts resolved and a relationship payload was returned.',
				},
				source: {
					type: 'object',
					nullable: true,
					description:
						'Source account when both parties resolved. `null` when `lookupStatus` is `not_found`.',
					properties: { id: { type: 'string' }, handle: { type: 'string' } },
				},
				target: {
					type: 'object',
					nullable: true,
					description:
						'Target account when both parties resolved. `null` when `lookupStatus` is `not_found`.',
					properties: { id: { type: 'string' }, handle: { type: 'string' } },
				},
				following: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source account follows the target. `null` when `lookupStatus` is `not_found`.',
				},
				followedBy: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the target account follows the source. `null` when `lookupStatus` is `not_found`.',
				},
				canDm: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source can send a direct message to the target. `null` when `lookupStatus` is `not_found`.',
				},
				blocking: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source account has blocked the target. `null` when `lookupStatus` is `not_found`.',
				},
				blockedBy: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source account is blocked by the target. `null` when `lookupStatus` is `not_found`.',
				},
				muting: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source account has muted the target. `null` when `lookupStatus` is `not_found`.',
				},
				notificationsEnabled: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source account has notifications enabled for the target. `null` when `lookupStatus` is `not_found`.',
				},
				followRequestSent: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source has a pending follow request to the target. `null` when `lookupStatus` is `not_found`.',
				},
				followRequestReceived: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source has a pending follow request from the target. `null` when `lookupStatus` is `not_found`.',
				},
				wantRetweets: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source wants to see retweets from the target. `null` when `lookupStatus` is `not_found`.',
				},
				markedSpam: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source has marked the target as spam. `null` when `lookupStatus` is `not_found`.',
				},
				allReplies: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source is set to see all replies from the target. `null` when `lookupStatus` is `not_found`.',
				},
				canMediaTag: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether the source can tag the target in photos or videos. `null` when `lookupStatus` is `not_found`.',
				},
			},
		},
	}),
	'twitter.getList': () => ({
		vendorId: 'twitter.list.get',
		method: 'GET',
		path: '/v1/twitter/lists',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'List permalink or numeric id.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				list: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						description: { type: 'string', nullable: true },
						isPrivate: { type: 'boolean' },
						url: {
							type: 'string',
							description:
								'Canonical public list URL on x.com (`https://x.com/i/lists/{id}`).',
						},
						bannerUrl: { type: 'string', nullable: true },
						memberCount: { type: 'integer', nullable: true },
						subscriberCount: { type: 'integer', nullable: true },
						createdAt: { type: 'string', nullable: true },
						owner: { $ref: 'twitter.Owner', nullable: true },
						slug: { type: 'string', nullable: true },
						uri: { type: 'string', nullable: true },
						facepileUrls: {
							type: 'array',
							nullable: true,
							items: { type: 'string' },
						},
						defaultBannerMedia: { nullable: true },
					},
				},
			},
		},
	}),
	'twitter.getProfile': () => ({
		vendorId: 'twitter.profile.get',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}',
		fields: [
			['handle', 'path', 'handle'],
			['by', 'query', 'by'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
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
				},
				profile: { $ref: 'twitter.Profile', nullable: true },
				metrics: { $ref: 'twitter.Metric', nullable: true },
			},
		},
	}),
	'twitter.getProfileAbout': () => ({
		vendorId: 'twitter.profile.about.get',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/about',
		fields: [
			['handle', 'path', 'handle'],
			['by', 'query', 'by'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				about: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						username: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						createdAt: {
							type: 'string',
							nullable: true,
							description:
								'Account creation time as returned by X (raw string). Prefer `accountCreatedAt` for ISO-8601.',
						},
						accountCreatedAt: { type: 'string' },
						verified: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether X marks the account with legacy verification (not necessarily paid blue).',
						},
						isBlueVerified: { type: 'boolean', nullable: true },
						isProtected: { type: 'boolean', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						profileImageShape: { type: 'string', nullable: true },
						verifiedSince: {
							type: 'string',
							nullable: true,
							description:
								'When X verification became effective (ISO-8601). Invalid dates are null.',
						},
						affiliate: {
							type: 'object',
							nullable: true,
							properties: {
								username: { type: 'string', nullable: true },
								description: { type: 'string', nullable: true },
								badgeUrl: { type: 'string', nullable: true },
							},
						},
						aboutProfile: {
							type: 'object',
							nullable: true,
							properties: {
								accountBasedIn: { type: 'string', nullable: true },
								locationAccurate: { type: 'boolean', nullable: true },
								learnMoreUrl: { type: 'string', nullable: true },
								affiliateUsername: { type: 'string', nullable: true },
								source: { type: 'string', nullable: true },
								usernameChanges: {
									type: 'object',
									nullable: true,
									properties: {
										count: { type: 'integer', nullable: true },
										lastChangedAt: {
											type: 'string',
											nullable: true,
											description:
												'When the username last changed (ISO-8601), when X reports a timestamp.',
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
	'twitter.getProfileTweets': () => ({
		vendorId: 'twitter.profile.tweets.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/tweets',
		fields: [
			['handle', 'path', 'handle'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['includeReplies', 'query', 'includeReplies'],
			['includePinned', 'query', 'includePinned'],
			['by', 'query', 'by'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Requested page size (1–100). Best-effort; the actual page size may differ.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				includeReplies: {
					type: 'boolean',
					description: 'When true, includes reply tweets. Defaults to false.',
				},
				includePinned: {
					type: 'boolean',
					description:
						"Accepted for compatibility and has no effect. The pinned tweet isn't looked up: it's returned only when it's already part of the page.",
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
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
						'Whether the handle resolved for this list request. `found` means the handle resolved; `private` means the account is protected, so `tweets` is empty and `profile` is returned when available; `not_found` means it did not resolve.',
				},
				collectionQuality: { $ref: 'twitter.CollectionQuality' },
				profile: {
					$ref: 'twitter.Profile2',
					nullable: true,
					description:
						'Profile card from the resolved user when the handle was looked up, otherwise from the first tweet author; null when neither is available.',
				},
				tweets: {
					type: 'array',
					description:
						'Tweets returned for the requested profile page. May be empty when `lookupStatus` is `found` and no eligible tweets are returned, or when `lookupStatus` is `not_found`.',
					items: { $ref: 'twitter.Tweet' },
				},
				page: { $ref: 'twitter.Page2' },
			},
		},
	}),
	'twitter.getProfilesBatch': () => ({
		vendorId: 'twitter.profiles.batch.get',
		method: 'GET',
		path: '/v1/twitter/profiles',
		fields: [
			['handle', 'query', 'handle', 'repeat'],
			['id', 'query', 'id', 'repeat'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					anyOf: [
						{
							type: 'array',
							nullable: true,
							maxItems: 50,
							items: {
								type: 'string',
								description:
									'X (Twitter) profile handle without the leading @.',
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'X (Twitter) profile handle without the leading @. Repeat this parameter for multiple handles.',
				},
				id: {
					anyOf: [
						{
							type: 'array',
							maxItems: 50,
							items: {
								anyOf: [{ type: 'string' }, { type: 'integer' }],
								description: 'Numeric X (Twitter) user id.',
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Numeric X (Twitter) user id. Repeat this parameter for multiple ids.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'Per-request profile lookup results, in the same order as the request (handles then ids). Duplicates are not removed.',
					items: {
						type: 'object',
						properties: {
							input: { type: 'string' },
							kind: {
								type: 'string',
								enum: ['handle', 'id'],
								description:
									'Whether this row was requested as a handle or a numeric user id.',
							},
							lookupStatus: {
								type: 'string',
								enum: ['found', 'private', 'not_found'],
							},
							profile: { $ref: 'twitter.Profile', nullable: true },
							metrics: { $ref: 'twitter.Metric', nullable: true },
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requested: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
						private: { type: 'integer' },
					},
				},
			},
		},
	}),
	'twitter.getSpace': () => ({
		vendorId: 'twitter.space.get',
		method: 'GET',
		path: '/v1/twitter/spaces',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Space permalink or id.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				space: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						title: { type: 'string' },
						state: {
							type: 'string',
							enum: ['running', 'ended', 'scheduled', 'canceled', 'unknown'],
							description:
								'Current Space lifecycle: running, ended, scheduled, canceled, or unknown when X reports an unrecognized value.',
						},
						url: { type: 'string' },
						mediaKey: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						scheduledStart: {
							type: 'string',
							nullable: true,
							description:
								'Scheduled start time (ISO-8601) when the Space is scheduled.',
						},
						startedAt: { type: 'string', nullable: true },
						endedAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						creator: { $ref: 'twitter.Owner', nullable: true },
						totalLiveListeners: { type: 'integer', nullable: true },
						totalReplayWatched: { type: 'integer', nullable: true },
						participants: {
							type: 'object',
							properties: {
								admins: { type: 'array', items: { $ref: 'twitter.Admin' } },
								speakers: { type: 'array', items: { $ref: 'twitter.Admin' } },
								listeners: { type: 'array', items: { $ref: 'twitter.Admin' } },
								total: { type: 'integer', nullable: true },
							},
						},
						isAvailableForReplay: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether a replay of this Space is available. Omitted when unknown.',
						},
						topics: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
								},
							},
						},
						tweetId: { type: 'string', nullable: true },
						isAvailableForClipping: { type: 'boolean', nullable: true },
						contentType: { type: 'string', nullable: true },
						narrowCastSpaceType: { type: 'integer', nullable: true },
						conversationControls: { type: 'integer', nullable: true },
						disallowJoin: { type: 'boolean', nullable: true },
						isLocked: { type: 'boolean', nullable: true },
						isMuted: { type: 'boolean', nullable: true },
						isEmployeeOnly: { type: 'boolean', nullable: true },
						noIncognito: { type: 'boolean', nullable: true },
						maxGuestSessions: { type: 'integer', nullable: true },
						maxAdminCapacity: { type: 'integer', nullable: true },
						mentionedUserIds: {
							type: 'array',
							nullable: true,
							items: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'twitter.getSpaceStream': () => ({
		vendorId: 'twitter.space.stream.get',
		method: 'GET',
		path: '/v1/twitter/spaces/stream',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Space permalink or id.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'unavailable'],
				},
				stream: {
					type: 'object',
					nullable: true,
					properties: {
						hlsUrl: { type: 'string' },
						status: { type: 'string', nullable: true },
						streamType: { type: 'string', nullable: true },
						shareUrl: { type: 'string', nullable: true },
						spaceId: { type: 'string' },
						spaceState: {
							type: 'string',
							enum: ['running', 'ended', 'scheduled', 'canceled', 'unknown'],
						},
					},
				},
			},
		},
	}),
	'twitter.getTweet': () => ({
		vendorId: 'twitter.tweet.get',
		method: 'GET',
		path: '/v1/twitter/tweets',
		fields: [
			['url', 'query', 'url'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Tweet permalink or numeric id.',
				},
				trim: {
					type: 'boolean',
					description:
						'Optional: omit the author profile card and replies for a smaller response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				author: {
					type: 'object',
					nullable: true,
					description:
						'Author profile and metrics when not trimmed; null when `trim=true` or when not found.',
					properties: {
						profile: { $ref: 'twitter.Profile' },
						metrics: { $ref: 'twitter.Metric' },
					},
				},
				tweet: {
					$ref: 'twitter.Tweet2',
					nullable: true,
					description:
						'Tweet body, metrics, and optional quoted tweet; null when not found.',
				},
				replies: {
					type: 'array',
					description:
						'First page of replies, in the same shape as `twitter.listTweetReplies` (relevance order). Empty when not found; omitted when `trim=true`.',
					items: { $ref: 'twitter.Replie' },
				},
				repliesPage: {
					$ref: 'twitter.Page2',
					description:
						'Pass `nextCursor` as `cursor` to `twitter.listTweetReplies` with the same `url` to continue the replies. Omitted when `trim=true`.',
				},
			},
		},
	}),
	'twitter.getTweetTranscript': () => ({
		vendorId: 'twitter.tweet.transcript.get',
		method: 'GET',
		path: '/v1/twitter/tweets/transcript',
		fields: [
			['url', 'query', 'url'],
			['allowLongTranscription', 'query', 'allowLongTranscription'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Tweet permalink or numeric id.',
				},
				allowLongTranscription: {
					type: 'boolean',
					description:
						'Lifts the 2-minute limit on AI transcription. A transcript then costs 10 credits per started minute of video, short clips included (plus the base price), billed up to 60 minutes; a video with no transcript stays at the base price. Long videos can take a minute or more.',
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
				tweet: {
					type: 'object',
					nullable: true,
					properties: {
						url: {
							type: 'string',
							description:
								'Public URL of the tweet that was requested (same as the lookup input).',
						},
					},
				},
				transcript: {
					type: 'string',
					nullable: true,
					description:
						'Plain transcript text when available. May be null when speech is not detected, the video exceeds supported length, or transcription is otherwise unavailable.',
				},
			},
		},
	}),
	'twitter.getTweetsBatch': () => ({
		vendorId: 'twitter.tweets.batch.get',
		method: 'GET',
		path: '/v1/twitter/tweets/batch',
		fields: [['url', 'query', 'url', 'repeat']],
		input: {
			type: 'object',
			properties: {
				url: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 200,
							items: {
								type: 'string',
								minLength: 1,
								maxLength: 4096,
								description: 'Tweet permalink or numeric id.',
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Tweet permalink or numeric id. Repeat `url` for each tweet (max 200).',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							input: { type: 'string' },
							tweetId: { type: 'string' },
							lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
							tweet: { $ref: 'twitter.Tweet2', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								description:
									'Author profile and metrics, same as `author` on `twitter.getTweet`. Null when not found or when X omits the author.',
								properties: {
									profile: {
										type: 'object',
										properties: {
											platform: { type: 'string', enum: ['twitter'] },
											handle: { type: 'string' },
											displayName: { type: 'string', nullable: true },
											bio: { type: 'string', nullable: true },
											avatarUrl: { type: 'string', nullable: true },
											bannerUrl: { type: 'string', nullable: true },
											verified: {
												type: 'boolean',
												description:
													'Whether X marks the profile with legacy verification (not necessarily paid blue).',
											},
											blueVerified: { type: 'boolean' },
											profileUrl: { type: 'string' },
											privateAccount: { type: 'boolean' },
											platformUserId: { type: 'string' },
											accountCreatedAt: { type: 'string' },
											accountCreatedAtUnix: {
												type: 'integer',
												description:
													'Legacy Unix epoch seconds for account creation. Prefer accountCreatedAt.',
											},
											location: { type: 'string', nullable: true },
											website: { type: 'string', nullable: true },
											pinnedTweetId: { type: 'string' },
											verificationInfo: { $ref: 'twitter.VerificationInfo' },
											tipJar: { $ref: 'twitter.TipJar' },
											highlights: {
												type: 'object',
												properties: {
													canHighlightTweets: { type: 'boolean' },
													highlightedTweetCount: { type: 'integer' },
												},
											},
											businessAccount: {
												type: 'object',
												properties: {
													affiliatesCount: {
														type: 'integer',
														description:
															'Accounts affiliated with this business account, when X reports it.',
													},
												},
											},
											creatorSubscriptionsCount: { type: 'integer' },
											affiliateLabel: { $ref: 'twitter.AffiliateLabel' },
											isBlueVerified: {
												type: 'boolean',
												nullable: true,
												description:
													'Whether X marks the account as blue-verified. Same signal as `blueVerified`.',
											},
											verifiedType: {
												type: 'string',
												nullable: true,
												description:
													'X verification type: `Business` or `Government` (`Blue` where X names it); null when X gives none, as for most X Premium subscribers.',
											},
											pinnedTweetIds: {
												type: 'array',
												nullable: true,
												items: { type: 'string' },
											},
											favoritesCount: {
												type: 'integer',
												nullable: true,
												description:
													'Total likes (favorites) on the profile. Prefer `metrics.favourites`.',
											},
											createdAt: {
												type: 'string',
												nullable: true,
												description:
													'Account creation time as returned by X (raw string). Prefer `accountCreatedAt` for ISO-8601.',
											},
											professional: {
												$ref: 'twitter.Professional',
												nullable: true,
												description:
													'X professional-account metadata when the account is marked professional.',
											},
											withheldInCountries: {
												type: 'array',
												nullable: true,
												items: { type: 'string' },
											},
											profileImageShape: { type: 'string', nullable: true },
											verifiedSince: {
												type: 'string',
												nullable: true,
												description:
													'When X verification became effective (ISO-8601). Invalid dates are null. Prefer this over `verificationInfo.verifiedSinceMsec`.',
											},
											possiblySensitive: { type: 'boolean', nullable: true },
											profileInterstitialType: {
												type: 'string',
												nullable: true,
											},
											hasHiddenSubscriptions: {
												type: 'boolean',
												nullable: true,
											},
											hasGraduatedAccess: { type: 'boolean', nullable: true },
											isProfileTranslatable: {
												type: 'boolean',
												nullable: true,
											},
											hasCustomTimelines: { type: 'boolean', nullable: true },
											isTranslator: { type: 'boolean', nullable: true },
											defaultProfile: { type: 'boolean', nullable: true },
											defaultProfileImage: { type: 'boolean', nullable: true },
										},
									},
									metrics: { $ref: 'twitter.Metric' },
								},
							},
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requested: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
					},
				},
			},
		},
	}),
	'twitter.listCommunityMembers': () => ({
		vendorId: 'twitter.community.members.list',
		method: 'GET',
		path: '/v1/twitter/communities/members',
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
					description: 'Community permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				members: {
					type: 'array',
					description:
						'Members returned for this page. This array may be empty when `lookupStatus` is `found` and no members are returned in this response, or when `lookupStatus` is `not_found`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							handle: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							bannerUrl: { type: 'string', nullable: true },
							location: { type: 'string', nullable: true },
							website: { type: 'string', nullable: true },
							verified: {
								type: 'boolean',
								description:
									'Whether X marks the profile with legacy verification (not necessarily paid blue).',
							},
							isBlueVerified: { type: 'boolean' },
							isProtected: { type: 'boolean' },
							followerCount: { type: 'integer', nullable: true },
							followingCount: { type: 'integer', nullable: true },
							tweetCount: { type: 'integer', nullable: true },
							listedCount: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							profileUrl: {
								type: 'string',
								description:
									'Canonical public profile URL on x.com (`https://x.com/<handle>`).',
							},
							profileImageShape: { type: 'string', nullable: true },
							verifiedType: {
								type: 'string',
								nullable: true,
								description:
									'X verification type: `Business` or `Government` (`Blue` where X names it); null when X gives none, as for most X Premium subscribers.',
							},
							pinnedTweetIds: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							professional: {
								$ref: 'twitter.Professional',
								nullable: true,
								description:
									'X professional-account metadata when the account is marked professional.',
							},
							withheldInCountries: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							favoritesCount: { type: 'integer', nullable: true },
							mediaCount: { type: 'integer', nullable: true },
							affiliateLabel: {
								$ref: 'twitter.AffiliateLabel',
								nullable: true,
								description:
									'Affiliation or automated-account label shown next to the name, when X provides one.',
							},
							role: {
								type: 'string',
								enum: ['member', 'moderator', 'admin', 'unknown'],
								description:
									'Community role reported by X. `unknown` when the role is missing or unrecognized.',
							},
							joinedAt: {
								type: 'string',
								nullable: true,
								description:
									'When the user joined the community (ISO-8601), when available.',
							},
						},
					},
				},
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listListFollowers': () => ({
		vendorId: 'twitter.list.followers.list',
		method: 'GET',
		path: '/v1/twitter/lists/followers',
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
					description: 'List permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				users: { type: 'array', items: { $ref: 'twitter.Owner' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listListMembers': () => ({
		vendorId: 'twitter.list.members.list',
		method: 'GET',
		path: '/v1/twitter/lists/members',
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
					description: 'List permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				users: { type: 'array', items: { $ref: 'twitter.Owner' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listListTweets': () => ({
		vendorId: 'twitter.list.tweets.list',
		method: 'GET',
		path: '/v1/twitter/lists/tweets',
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
					maxLength: 4096,
					description: 'List permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				tweets: { type: 'array', items: { $ref: 'twitter.Tweet' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listProfileFollowerIds': () => ({
		vendorId: 'twitter.profile.followers.ids.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/followers/ids',
		fields: [
			['handle', 'path', 'handle'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['by', 'query', 'by'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 5000,
					description: 'Requested page size (1–5000).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				collectionQuality: { $ref: 'twitter.CollectionQuality' },
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				ids: { type: 'array', items: { type: 'string' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listProfileFollowers': () => ({
		vendorId: 'twitter.profile.followers.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/followers',
		fields: [
			['handle', 'path', 'handle'],
			['by', 'query', 'by'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				users: { type: 'array', items: { $ref: 'twitter.Owner' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listProfileFollowing': () => ({
		vendorId: 'twitter.profile.following.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/following',
		fields: [
			['handle', 'path', 'handle'],
			['by', 'query', 'by'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				users: { type: 'array', items: { $ref: 'twitter.Owner' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listProfileFollowingIds': () => ({
		vendorId: 'twitter.profile.following.ids.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/following/ids',
		fields: [
			['handle', 'path', 'handle'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['by', 'query', 'by'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 5000,
					description: 'Requested page size (1–5000).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				collectionQuality: { $ref: 'twitter.CollectionQuality' },
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				ids: { type: 'array', items: { type: 'string' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listProfileMedia': () => ({
		vendorId: 'twitter.profile.media.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/media',
		fields: [
			['handle', 'path', 'handle'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['by', 'query', 'by'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				type: {
					type: 'string',
					enum: ['photos', 'videos'],
					description:
						'Which media tab to read: `photos` (tweets with photos) or `videos` (tweets with videos). X keeps them as separate tabs. Keep it unchanged when paging.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Requested page size (1–100). Best-effort; the actual page size may differ.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
			},
			required: ['handle', 'type'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
					description:
						'Whether the handle resolved for this list request. `found` means the handle resolved; `private` means the account is protected, so `tweets` is empty and `profile` is returned when available; `not_found` means it did not resolve.',
				},
				collectionQuality: { $ref: 'twitter.CollectionQuality' },
				profile: {
					$ref: 'twitter.Profile2',
					nullable: true,
					description:
						'Profile card from the resolved user when the handle was looked up, otherwise from the first tweet author; null when neither is available.',
				},
				tweets: {
					type: 'array',
					description:
						'Tweets returned for the requested profile page. May be empty when `lookupStatus` is `found` and no eligible tweets are returned, or when `lookupStatus` is `not_found`.',
					items: { $ref: 'twitter.Tweet3' },
				},
				page: { $ref: 'twitter.Page2' },
			},
		},
	}),
	'twitter.listProfileSubscriptions': () => ({
		vendorId: 'twitter.profile.subscriptions.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/subscriptions',
		fields: [
			['handle', 'path', 'handle'],
			['by', 'query', 'by'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				users: { type: 'array', items: { $ref: 'twitter.Owner' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listProfileVerifiedFollowers': () => ({
		vendorId: 'twitter.profile.followers.verified.list',
		method: 'GET',
		path: '/v1/twitter/profiles/{handle}/followers/verified',
		fields: [
			['handle', 'path', 'handle'],
			['by', 'query', 'by'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'X (Twitter) profile handle without the leading @, or a numeric user id.',
				},
				by: {
					type: 'string',
					enum: ['id', 'handle'],
					description:
						'Treat the path value as a handle or a numeric user id. Defaults to id when the value is all digits.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				users: { type: 'array', items: { $ref: 'twitter.Owner' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listTweetQuotes': () => ({
		vendorId: 'twitter.tweet.quotes.list',
		method: 'GET',
		path: '/v1/twitter/tweets/quotes',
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
					maxLength: 4096,
					description: 'Tweet permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				tweets: { type: 'array', items: { $ref: 'twitter.Tweet' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.listTweetReplies': () => ({
		vendorId: 'twitter.tweet.replies.list',
		method: 'GET',
		path: '/v1/twitter/tweets/replies',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['sortBy', 'query', 'sortBy'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Tweet permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'recency', 'likes'],
					description: 'Reply sort order. Defaults to `relevance`.',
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
				tweet: {
					$ref: 'twitter.Replie',
					nullable: true,
					description:
						'The tweet these replies belong to. X includes it on the first page only, so it is null on later pages and when not found.',
				},
				replies: {
					type: 'array',
					description:
						'Reply posts returned for the requested tweet. May be empty when `lookupStatus` is `found` and no replies are returned, or when `lookupStatus` is `not_found`.',
					items: { $ref: 'twitter.Tweet' },
				},
				page: { $ref: 'twitter.Page2' },
			},
		},
	}),
	'twitter.listTweetRetweeters': () => ({
		vendorId: 'twitter.tweet.retweets.list',
		method: 'GET',
		path: '/v1/twitter/tweets/retweets',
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
					description: 'Tweet permalink or numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
				},
				users: { type: 'array', items: { $ref: 'twitter.Owner' } },
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.search': () => ({
		vendorId: 'twitter.search.list',
		method: 'GET',
		path: '/v1/twitter/search',
		fields: [
			['query', 'query', 'query'],
			['section', 'query', 'section'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Search query for public posts on X. Supported post-type operators include `include:nativeretweets`, `filter:nativeretweets`, and `filter:retweets`; `is:retweet` is not supported. `since:` and `until:` take YYYY-MM-DD, and posts from the `until:` day are usually included. A day can start and end a few hours away from UTC midnight, and some searches stop at the start of the `until:` day, so for an exact cut use `since_time:` and `until_time:` with Unix seconds.',
				},
				section: {
					type: 'string',
					enum: ['top', 'latest', 'people', 'photos', 'videos'],
					description:
						'Search section: `top` (default), `latest`, `people`, `photos`, or `videos`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description:
						'Optional page size (1–20). Best effort: a page can hold more posts than asked for, up to 20, or fewer. Use the response cursor for later pages.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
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
				tweets: { type: 'array', items: { $ref: 'twitter.Tweet' } },
				people: { type: 'array', items: { $ref: 'twitter.People' } },
				page: { $ref: 'twitter.Page2' },
			},
		},
	}),
	'twitter.searchCommunities': () => ({
		vendorId: 'twitter.community.search.list',
		method: 'GET',
		path: '/v1/twitter/communities/search',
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
					maxLength: 200,
					description: 'Search query for X (Twitter) communities.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				communities: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							memberCount: { type: 'integer', nullable: true },
							topic: { type: 'string', nullable: true },
							isNsfw: { type: 'boolean' },
							bannerUrl: { type: 'string', nullable: true },
							url: { type: 'string' },
							defaultBannerUrl: { type: 'string', nullable: true },
							membersFacepile: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
						},
					},
				},
				page: { $ref: 'twitter.Page' },
			},
		},
	}),
	'twitter.searchHashtags': () => ({
		vendorId: 'twitter.hashtag.list',
		method: 'GET',
		path: '/v1/twitter/hashtags',
		fields: [
			['hashtag', 'query', 'hashtag'],
			['section', 'query', 'section'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				hashtag: {
					type: 'string',
					minLength: 1,
					maxLength: 256,
					description: 'Hashtag to search, with or without a leading #.',
				},
				section: {
					type: 'string',
					enum: ['top', 'latest', 'people', 'photos', 'videos'],
					description:
						'Hashtag feed section: `top` (default), `latest`, `people`, `photos`, or `videos`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description:
						'Optional page size (1–20).; the actual page size may be smaller. Use the response cursor for subsequent pages.',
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
				tweets: { type: 'array', items: { $ref: 'twitter.Tweet3' } },
				people: { type: 'array', items: { $ref: 'twitter.People' } },
				page: { $ref: 'twitter.Page2' },
			},
		},
	}),
};
export const twitterDefinitions: Record<string, () => unknown> = {
	'twitter.Admin': () => ({
		type: 'object',
		properties: {
			userId: { type: 'string', nullable: true },
			handle: { type: 'string' },
			displayName: { type: 'string' },
			avatarUrl: { type: 'string', nullable: true },
			isVerified: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether X marks this participant with legacy verification. Omitted when unknown.',
			},
			isBlueVerified: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether this participant has X blue (paid) verification. Omitted when unknown.',
			},
			periscopeUserId: { type: 'string', nullable: true },
			isMutedByAdmin: { type: 'boolean', nullable: true },
			isMutedByGuest: { type: 'boolean', nullable: true },
			startedAt: { type: 'string', nullable: true },
		},
	}),
	'twitter.AffiliateLabel': () => ({
		type: 'object',
		properties: {
			description: { type: 'string' },
			badgeUrl: { type: 'string' },
			url: { type: 'string' },
			type: {
				type: 'string',
				description:
					'X label type, such as `BusinessLabel` for an affiliation or `AutomatedLabel` for a bot account.',
			},
			longDescription: {
				type: 'string',
				description:
					'Longer label text when X provides one, such as `Automated by @owner`.',
			},
		},
	}),
	'twitter.Article': () => ({
		type: 'object',
		properties: {
			title: { type: 'string', nullable: true },
			previewText: { type: 'string', nullable: true },
			id: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			coverImageUrl: { type: 'string', nullable: true },
		},
	}),
	'twitter.Author': () => ({
		type: 'object',
		properties: {
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			verified: { type: 'boolean' },
			blueVerified: { type: 'boolean' },
			platformUserId: { type: 'string' },
			bio: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			website: {
				type: 'string',
				nullable: true,
				description:
					'Primary outbound link (expanded URL) from the author profile.',
			},
			bannerUrl: { type: 'string', nullable: true },
			accountCreatedAt: { type: 'string', nullable: true },
			privateAccount: { type: 'boolean', nullable: true },
			verifiedType: {
				type: 'string',
				nullable: true,
				description:
					'X verification type when provided, such as `Business` or `Government`.',
			},
			affiliateLabel: {
				$ref: 'twitter.AffiliateLabel',
				nullable: true,
				description:
					'Affiliation or automated-account label shown next to the author name, when X provides one.',
			},
			professional: {
				$ref: 'twitter.Professional',
				nullable: true,
				description:
					'X professional-account metadata when the author is marked professional.',
			},
			metrics: {
				$ref: 'twitter.Metric',
				nullable: true,
				description:
					'Author follower, following, and post counts. Same shape as `metrics` on X profile responses.',
			},
		},
	}),
	'twitter.Author2': () => ({
		type: 'object',
		properties: {
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			profileUrl: { type: 'string', nullable: true },
			verified: { type: 'boolean' },
			blueVerified: { type: 'boolean' },
			platformUserId: { type: 'string' },
			bio: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			website: {
				type: 'string',
				nullable: true,
				description:
					'Primary outbound link (expanded URL) from the author profile.',
			},
			bannerUrl: { type: 'string', nullable: true },
			accountCreatedAt: { type: 'string', nullable: true },
			privateAccount: { type: 'boolean', nullable: true },
			verifiedType: {
				type: 'string',
				nullable: true,
				description:
					'X verification type when provided, such as `Business` or `Government`.',
			},
			affiliateLabel: {
				$ref: 'twitter.AffiliateLabel',
				nullable: true,
				description:
					'Affiliation or automated-account label shown next to the author name, when X provides one.',
			},
			professional: {
				$ref: 'twitter.Professional',
				nullable: true,
				description:
					'X professional-account metadata when the author is marked professional.',
			},
			metrics: {
				$ref: 'twitter.Metric',
				nullable: true,
				description:
					'Author follower, following, and post counts. Same shape as `metrics` on X profile responses.',
			},
		},
	}),
	'twitter.Card': () => ({
		type: 'object',
		properties: {
			type: {
				type: 'string',
				nullable: true,
				description:
					'Card kind reported by X, such as `summary`, `player`, `broadcast`, or `audio`.',
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					'X card template name, such as `summary_large_image`, `player`, or `unified_card`.',
			},
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			domain: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			playerUrl: { type: 'string', nullable: true },
			appName: { type: 'string', nullable: true },
		},
	}),
	'twitter.CollectionQuality': () => ({
		type: 'object',
		properties: {
			receivedCount: { type: 'integer' },
			acceptedCount: { type: 'integer' },
			droppedCount: { type: 'integer' },
			termination: {
				type: 'string',
				enum: ['continuation', 'exhausted', 'anomalous'],
			},
			reason: {
				type: 'string',
				enum: [
					'next_page',
					'end_of_list',
					'empty_continuation',
					'repeated_cursor',
					'invalid_rows',
				],
			},
		},
	}),
	'twitter.CommunityNote': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			sourceUrls: { type: 'array', items: { type: 'string' } },
		},
	}),
	'twitter.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found', 'private'] },
			users: { type: 'array', items: { $ref: 'twitter.Owner' } },
			page: { $ref: 'twitter.Page' },
		},
	}),
	'twitter.Data2': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found', 'private'] },
			tweets: { type: 'array', items: { $ref: 'twitter.Tweet' } },
			page: { $ref: 'twitter.Page' },
		},
	}),
	'twitter.Data3': () => ({
		type: 'object',
		properties: {
			collectionQuality: { $ref: 'twitter.CollectionQuality' },
			lookupStatus: { type: 'string', enum: ['found', 'not_found', 'private'] },
			ids: { type: 'array', items: { type: 'string' } },
			page: { $ref: 'twitter.Page' },
		},
	}),
	'twitter.EditInfo': () => ({
		type: 'object',
		properties: {
			editTweetIds: { type: 'array', items: { type: 'string' } },
			editableUntilMsec: { type: 'string' },
			isEditEligible: { type: 'boolean' },
			editsRemaining: { type: 'string' },
		},
	}),
	'twitter.Entitie': () => ({
		type: 'object',
		properties: {
			hashtags: {
				type: 'array',
				items: { type: 'object', properties: { text: { type: 'string' } } },
			},
			userMentions: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						handle: { type: 'string' },
						displayName: { type: 'string' },
						platformUserId: { type: 'string' },
					},
				},
			},
			urls: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						displayUrl: { type: 'string' },
						expandedUrl: { type: 'string' },
					},
				},
			},
			symbols: {
				type: 'array',
				items: { type: 'object', properties: { text: { type: 'string' } } },
			},
		},
	}),
	'twitter.Label': () => ({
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
	'twitter.Media': () => ({
		type: 'object',
		properties: {
			type: { type: 'string', enum: ['photo'] },
			id: { type: 'string' },
			url: { type: 'string' },
			displayUrl: { type: 'string' },
			expandedUrl: { type: 'string' },
			mediaUrlHttps: { type: 'string' },
			sizes: { $ref: 'twitter.Size' },
			originalInfo: {
				type: 'object',
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
			altText: { type: 'string', nullable: true },
			videoInfo: { $ref: 'twitter.VideoInfo', nullable: true },
		},
	}),
	'twitter.Media2': () => ({
		type: 'object',
		properties: {
			type: { type: 'string', enum: ['video', 'animated_gif'] },
			id: { type: 'string' },
			url: { type: 'string' },
			displayUrl: { type: 'string' },
			expandedUrl: { type: 'string' },
			mediaUrlHttps: { type: 'string' },
			sizes: { $ref: 'twitter.Size' },
			originalInfo: {
				type: 'object',
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
			variants: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						contentType: { type: 'string' },
						url: { type: 'string' },
						bitrate: { type: 'integer' },
					},
				},
			},
			durationMs: { type: 'integer' },
			aspectRatio: { type: 'array', items: { type: 'integer' } },
			altText: { type: 'string', nullable: true },
			videoInfo: { $ref: 'twitter.VideoInfo', nullable: true },
		},
	}),
	'twitter.Media3': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			type: { type: 'string', enum: ['photo', 'video', 'animated_gif'] },
			thumbnailUrl: {
				type: 'string',
				description:
					'Poster or thumbnail URL for video media when distinguishable.',
			},
			contentType: { type: 'string' },
			bitrate: {
				type: 'integer',
				description:
					'Bitrate in bits per second when supplied for streamed media.',
			},
			width: { type: 'integer' },
			height: { type: 'integer' },
			id: {
				type: 'string',
				description:
					'X media id. Video variants of the same attachment share one id.',
			},
			altText: { type: 'string', nullable: true },
			durationMs: { type: 'integer' },
		},
	}),
	'twitter.Metric': () => ({
		type: 'object',
		properties: {
			availableFields: {
				type: 'array',
				description:
					'Metrics actually reported; an unavailable legacy numeric value must not be treated as an observation.',
				items: {
					type: 'string',
					enum: [
						'followers',
						'following',
						'tweets',
						'favourites',
						'listedCount',
						'mediaCount',
						'fastFollowersCount',
					],
				},
			},
			followers: { type: 'integer' },
			following: { type: 'integer' },
			tweets: { type: 'integer' },
			favourites: { type: 'integer' },
			listedCount: { type: 'integer' },
			mediaCount: { type: 'integer' },
			fastFollowersCount: { type: 'integer' },
		},
	}),
	'twitter.Metric2': () => ({
		type: 'object',
		properties: {
			availableFields: {
				type: 'array',
				items: {
					type: 'string',
					enum: [
						'views',
						'favorites',
						'retweets',
						'replies',
						'bookmarks',
						'quotes',
					],
				},
			},
			views: { type: 'integer' },
			favorites: { type: 'integer' },
			retweets: { type: 'integer' },
			replies: { type: 'integer' },
			bookmarks: { type: 'integer' },
			quotes: { type: 'integer' },
		},
	}),
	'twitter.Metric3': () => ({
		type: 'object',
		properties: {
			availableFields: {
				type: 'array',
				items: {
					type: 'string',
					enum: [
						'likes',
						'retweets',
						'replies',
						'quotes',
						'views',
						'bookmarkCount',
					],
				},
			},
			likes: { type: 'integer' },
			retweets: { type: 'integer' },
			replies: { type: 'integer' },
			quotes: { type: 'integer' },
			views: { type: 'integer', nullable: true },
			bookmarkCount: { type: 'integer', nullable: true },
		},
	}),
	'twitter.Owner': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			website: { type: 'string', nullable: true },
			verified: {
				type: 'boolean',
				description:
					'Whether X marks the profile with legacy verification (not necessarily paid blue).',
			},
			isBlueVerified: { type: 'boolean' },
			isProtected: { type: 'boolean' },
			followerCount: { type: 'integer', nullable: true },
			followingCount: { type: 'integer', nullable: true },
			tweetCount: { type: 'integer', nullable: true },
			listedCount: { type: 'integer', nullable: true },
			createdAt: { type: 'string', nullable: true },
			profileUrl: {
				type: 'string',
				description:
					'Canonical public profile URL on x.com (`https://x.com/<handle>`).',
			},
			profileImageShape: { type: 'string', nullable: true },
			verifiedType: {
				type: 'string',
				nullable: true,
				description:
					'X verification type: `Business` or `Government` (`Blue` where X names it); null when X gives none, as for most X Premium subscribers.',
			},
			pinnedTweetIds: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			professional: {
				$ref: 'twitter.Professional',
				nullable: true,
				description:
					'X professional-account metadata when the account is marked professional.',
			},
			withheldInCountries: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			favoritesCount: { type: 'integer', nullable: true },
			mediaCount: { type: 'integer', nullable: true },
			affiliateLabel: {
				$ref: 'twitter.AffiliateLabel',
				nullable: true,
				description:
					'Affiliation or automated-account label shown next to the name, when X provides one.',
			},
		},
	}),
	'twitter.Page': () => ({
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
	'twitter.Page2': () => ({
		type: 'object',
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass as `cursor` in the next request when another page exists.',
			},
			hasMore: { type: 'boolean' },
		},
	}),
	'twitter.People': () => ({
		type: 'object',
		properties: {
			platformUserId: { type: 'string' },
			handle: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			verified: {
				type: 'boolean',
				description:
					'Whether X marks the profile with legacy verification (not necessarily paid blue).',
			},
			blueVerified: { type: 'boolean' },
			privateAccount: { type: 'boolean' },
			profileUrl: { type: 'string' },
			website: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			accountCreatedAt: { type: 'string' },
			metrics: { $ref: 'twitter.Metric' },
			profileImageShape: { type: 'string', nullable: true },
			verifiedType: {
				type: 'string',
				nullable: true,
				description:
					'X verification type: `Business` or `Government` (`Blue` where X names it); null when X gives none, as for most X Premium subscribers.',
			},
			pinnedTweetIds: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			professional: {
				$ref: 'twitter.Professional',
				nullable: true,
				description:
					'X professional-account metadata when the account is marked professional.',
			},
			affiliateLabel: {
				$ref: 'twitter.AffiliateLabel',
				nullable: true,
				description:
					'Affiliation or automated-account label shown next to the name, when X provides one.',
			},
			withheldInCountries: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			favoritesCount: { type: 'integer', nullable: true },
			mediaCount: { type: 'integer', nullable: true },
		},
	}),
	'twitter.Place': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			fullName: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			countryCode: { type: 'string', nullable: true },
			placeType: { type: 'string', nullable: true },
		},
	}),
	'twitter.Poll': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			options: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', nullable: true },
						label: { type: 'string', nullable: true },
						voteCount: { type: 'integer', nullable: true },
						percentage: { type: 'integer', nullable: true },
					},
				},
			},
			endDatetime: { type: 'string', nullable: true },
			durationMinutes: { type: 'integer', nullable: true },
			votingStatus: { type: 'string', nullable: true },
			totalVotes: { type: 'integer', nullable: true },
			isFinalized: { type: 'boolean', nullable: true },
		},
	}),
	'twitter.Professional': () => ({
		type: 'object',
		properties: {
			type: { type: 'string', nullable: true },
			category: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						name: {
							type: 'string',
							nullable: true,
							description:
								'Category name shown on the profile, such as `Science & Technology`.',
						},
						icon_name: {
							type: 'string',
							nullable: true,
							description:
								"X's icon name for the category, such as `IconBriefcaseStroke`.",
						},
					},
				},
			},
			restId: { type: 'string', nullable: true },
		},
	}),
	'twitter.Profile': () => ({
		type: 'object',
		properties: {
			platform: { type: 'string', enum: ['twitter'] },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			verified: {
				type: 'boolean',
				description:
					'Whether X marks the profile with legacy verification (not necessarily paid blue).',
			},
			blueVerified: { type: 'boolean' },
			profileUrl: { type: 'string' },
			privateAccount: { type: 'boolean' },
			platformUserId: { type: 'string' },
			accountCreatedAt: { type: 'string' },
			location: { type: 'string', nullable: true },
			website: { type: 'string', nullable: true },
			pinnedTweetId: { type: 'string' },
			verificationInfo: { $ref: 'twitter.VerificationInfo' },
			tipJar: { $ref: 'twitter.TipJar' },
			highlights: {
				type: 'object',
				properties: {
					canHighlightTweets: { type: 'boolean' },
					highlightedTweetCount: { type: 'integer' },
				},
			},
			businessAccount: {
				type: 'object',
				properties: {
					affiliatesCount: {
						type: 'integer',
						description:
							'Accounts affiliated with this business account, when X reports it.',
					},
				},
			},
			creatorSubscriptionsCount: { type: 'integer' },
			affiliateLabel: { $ref: 'twitter.AffiliateLabel' },
			isBlueVerified: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether X marks the account as blue-verified. Same signal as `blueVerified`.',
			},
			verifiedType: {
				type: 'string',
				nullable: true,
				description:
					'X verification type: `Business` or `Government` (`Blue` where X names it); null when X gives none, as for most X Premium subscribers.',
			},
			pinnedTweetIds: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			favoritesCount: {
				type: 'integer',
				nullable: true,
				description:
					'Total likes (favorites) on the profile. Prefer `metrics.favourites`.',
			},
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Account creation time as returned by X (raw string). Prefer `accountCreatedAt` for ISO-8601.',
			},
			professional: {
				$ref: 'twitter.Professional',
				nullable: true,
				description:
					'X professional-account metadata when the account is marked professional.',
			},
			withheldInCountries: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			profileImageShape: { type: 'string', nullable: true },
			verifiedSince: {
				type: 'string',
				nullable: true,
				description:
					'When X verification became effective (ISO-8601). Invalid dates are null. Prefer this over `verificationInfo.verifiedSinceMsec`.',
			},
			possiblySensitive: { type: 'boolean', nullable: true },
			profileInterstitialType: { type: 'string', nullable: true },
			hasHiddenSubscriptions: { type: 'boolean', nullable: true },
			hasGraduatedAccess: { type: 'boolean', nullable: true },
			isProfileTranslatable: { type: 'boolean', nullable: true },
			hasCustomTimelines: { type: 'boolean', nullable: true },
			isTranslator: { type: 'boolean', nullable: true },
			defaultProfile: { type: 'boolean', nullable: true },
			defaultProfileImage: { type: 'boolean', nullable: true },
		},
	}),
	'twitter.Profile2': () => ({
		type: 'object',
		properties: {
			platform: { type: 'string', enum: ['twitter'] },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			verified: { type: 'boolean' },
			blueVerified: { type: 'boolean' },
			profileUrl: { type: 'string' },
			platformUserId: { type: 'string' },
		},
	}),
	'twitter.QuotedTweet': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			conversationId: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			language: { type: 'string' },
			text: { type: 'string' },
			isLongForm: {
				type: 'boolean',
				description:
					'True when text was taken from note_tweet metadata instead of legacy.full_text alone.',
			},
			displayTextRange: { type: 'array', items: { type: 'integer' } },
			author: { $ref: 'twitter.Author', nullable: true },
			metrics: { $ref: 'twitter.Metric2' },
			media: {
				type: 'array',
				items: {
					anyOf: [{ $ref: 'twitter.Media' }, { $ref: 'twitter.Media2' }],
				},
			},
			entities: { $ref: 'twitter.Entitie' },
			isReply: { type: 'boolean' },
			inReplyToTweetId: { type: 'string' },
			inReplyToUserId: { type: 'string' },
			inReplyToScreenName: { type: 'string' },
			isQuote: { type: 'boolean' },
			quotedTweetId: { type: 'string' },
			isRetweet: { type: 'boolean' },
			retweetedTweetId: { type: 'string' },
			possiblySensitive: { type: 'boolean' },
			editInfo: { $ref: 'twitter.EditInfo' },
			source: { type: 'string' },
			sourceUrl: { type: 'string' },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
		},
	}),
	'twitter.QuotedTweet2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			conversationId: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			createdAtUnix: {
				type: 'integer',
				nullable: true,
				description:
					'Legacy Unix epoch seconds for tweet creation. Prefer createdAt.',
			},
			language: { type: 'string' },
			text: { type: 'string' },
			isLongForm: {
				type: 'boolean',
				description:
					'True when text was taken from note_tweet metadata instead of legacy.full_text alone.',
			},
			displayTextRange: { type: 'array', items: { type: 'integer' } },
			author: { $ref: 'twitter.Author', nullable: true },
			metrics: { $ref: 'twitter.Metric2' },
			media: {
				type: 'array',
				items: {
					anyOf: [{ $ref: 'twitter.Media' }, { $ref: 'twitter.Media2' }],
				},
			},
			entities: { $ref: 'twitter.Entitie' },
			isReply: { type: 'boolean' },
			inReplyToTweetId: { type: 'string' },
			inReplyToUserId: { type: 'string' },
			inReplyToScreenName: { type: 'string' },
			isQuote: { type: 'boolean' },
			quotedTweetId: { type: 'string' },
			isRetweet: { type: 'boolean' },
			retweetedTweetId: { type: 'string' },
			possiblySensitive: { type: 'boolean' },
			editInfo: { $ref: 'twitter.EditInfo' },
			source: { type: 'string' },
			sourceUrl: { type: 'string' },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
		},
	}),
	'twitter.QuotedTweet3': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			text: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			createdAtUnix: {
				type: 'integer',
				nullable: true,
				description:
					'Legacy Unix epoch seconds for tweet creation. Prefer createdAt.',
			},
			createdAtLabel: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			conversationId: { type: 'string', nullable: true },
			inReplyToStatusId: { type: 'string', nullable: true },
			inReplyToUserId: { type: 'string', nullable: true },
			inReplyToScreenName: { type: 'string', nullable: true },
			quotedStatusId: { type: 'string', nullable: true },
			retweetTweetId: {
				type: 'string',
				nullable: true,
				description:
					'Original post identifier when this post is an engagement repost.',
			},
			author: { $ref: 'twitter.Author2', nullable: true },
			metrics: { $ref: 'twitter.Metric3' },
			media: {
				type: 'array',
				items: {
					$ref: 'twitter.Media3',
					description:
						'Media attachment on a tweet. Videos have one entry per streamable variant.',
				},
			},
			expandedUrl: { type: 'string', nullable: true },
			isRetweet: { type: 'boolean' },
			isReply: { type: 'boolean' },
			isQuote: { type: 'boolean' },
			source: { type: 'string', nullable: true },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			possiblySensitive: { type: 'boolean', nullable: true },
			entities: { $ref: 'twitter.Entitie' },
			editInfo: { $ref: 'twitter.EditInfo' },
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
		},
	}),
	'twitter.Replie': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			text: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			createdAtUnix: {
				type: 'integer',
				nullable: true,
				description:
					'Legacy Unix epoch seconds for tweet creation. Prefer createdAt.',
			},
			createdAtLabel: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			conversationId: { type: 'string', nullable: true },
			inReplyToStatusId: { type: 'string', nullable: true },
			inReplyToUserId: { type: 'string', nullable: true },
			inReplyToScreenName: { type: 'string', nullable: true },
			quotedStatusId: { type: 'string', nullable: true },
			retweetTweetId: {
				type: 'string',
				nullable: true,
				description:
					'Original post identifier when this post is an engagement repost.',
			},
			author: { $ref: 'twitter.Author2', nullable: true },
			metrics: { $ref: 'twitter.Metric3' },
			media: {
				type: 'array',
				items: {
					$ref: 'twitter.Media3',
					description:
						'Media attachment on a tweet. Videos have one entry per streamable variant.',
				},
			},
			expandedUrl: { type: 'string', nullable: true },
			isRetweet: { type: 'boolean' },
			isReply: { type: 'boolean' },
			isQuote: { type: 'boolean' },
			source: { type: 'string', nullable: true },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			possiblySensitive: { type: 'boolean', nullable: true },
			entities: { $ref: 'twitter.Entitie' },
			editInfo: { $ref: 'twitter.EditInfo' },
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
			quotedTweet: { $ref: 'twitter.QuotedTweet3', nullable: true },
			retweetedTweet: {
				$ref: 'twitter.RetweetedTweet',
				nullable: true,
				description:
					'Reposted tweet expanded one level, plus its quoted tweet when it is a quote.',
			},
		},
	}),
	'twitter.RetweetedTweet': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			text: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			createdAtUnix: {
				type: 'integer',
				nullable: true,
				description:
					'Legacy Unix epoch seconds for tweet creation. Prefer createdAt.',
			},
			createdAtLabel: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			conversationId: { type: 'string', nullable: true },
			inReplyToStatusId: { type: 'string', nullable: true },
			inReplyToUserId: { type: 'string', nullable: true },
			inReplyToScreenName: { type: 'string', nullable: true },
			quotedStatusId: { type: 'string', nullable: true },
			retweetTweetId: {
				type: 'string',
				nullable: true,
				description:
					'Original post identifier when this post is an engagement repost.',
			},
			author: { $ref: 'twitter.Author2', nullable: true },
			metrics: { $ref: 'twitter.Metric3' },
			media: {
				type: 'array',
				items: {
					$ref: 'twitter.Media3',
					description:
						'Media attachment on a tweet. Videos have one entry per streamable variant.',
				},
			},
			expandedUrl: { type: 'string', nullable: true },
			isRetweet: { type: 'boolean' },
			isReply: { type: 'boolean' },
			isQuote: { type: 'boolean' },
			source: { type: 'string', nullable: true },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			possiblySensitive: { type: 'boolean', nullable: true },
			entities: { $ref: 'twitter.Entitie' },
			editInfo: { $ref: 'twitter.EditInfo' },
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
			quotedTweet: {
				$ref: 'twitter.QuotedTweet3',
				nullable: true,
				description:
					'Tweet quoted by the reposted tweet, when the repost is of a quote tweet.',
			},
		},
	}),
	'twitter.Size': () => ({
		type: 'object',
		properties: {
			thumb: {
				type: 'object',
				properties: {
					h: { type: 'integer' },
					w: { type: 'integer' },
					resize: { type: 'string' },
				},
			},
			small: {
				type: 'object',
				properties: {
					h: { type: 'integer' },
					w: { type: 'integer' },
					resize: { type: 'string' },
				},
			},
			medium: {
				type: 'object',
				properties: {
					h: { type: 'integer' },
					w: { type: 'integer' },
					resize: { type: 'string' },
				},
			},
			large: {
				type: 'object',
				properties: {
					h: { type: 'integer' },
					w: { type: 'integer' },
					resize: { type: 'string' },
				},
			},
		},
	}),
	'twitter.TipJar': () => ({
		type: 'object',
		properties: {
			isEnabled: { type: 'boolean' },
			handles: {
				type: 'object',
				properties: {
					bandcamp: { type: 'string' },
					bitcoin: { type: 'string' },
					cashApp: { type: 'string' },
					ethereum: { type: 'string' },
					goFundMe: { type: 'string' },
					patreon: { type: 'string' },
					payPal: { type: 'string' },
					venmo: { type: 'string' },
				},
			},
		},
	}),
	'twitter.Tweet': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			text: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			createdAtLabel: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			conversationId: { type: 'string', nullable: true },
			inReplyToStatusId: { type: 'string', nullable: true },
			inReplyToUserId: { type: 'string', nullable: true },
			inReplyToScreenName: { type: 'string', nullable: true },
			quotedStatusId: { type: 'string', nullable: true },
			retweetTweetId: {
				type: 'string',
				nullable: true,
				description:
					'Original post identifier when this post is an engagement repost.',
			},
			author: { $ref: 'twitter.Author2', nullable: true },
			metrics: { $ref: 'twitter.Metric3' },
			media: {
				type: 'array',
				items: {
					$ref: 'twitter.Media3',
					description:
						'Media attachment on a tweet. Videos have one entry per streamable variant.',
				},
			},
			expandedUrl: { type: 'string', nullable: true },
			isRetweet: { type: 'boolean' },
			isReply: { type: 'boolean' },
			isQuote: { type: 'boolean' },
			source: { type: 'string', nullable: true },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			possiblySensitive: { type: 'boolean', nullable: true },
			entities: { $ref: 'twitter.Entitie' },
			editInfo: { $ref: 'twitter.EditInfo' },
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
			quotedTweet: { $ref: 'twitter.QuotedTweet3', nullable: true },
			retweetedTweet: {
				$ref: 'twitter.RetweetedTweet',
				nullable: true,
				description:
					'Reposted tweet expanded one level, plus its quoted tweet when it is a quote.',
			},
			labels: {
				$ref: 'twitter.Label',
				nullable: true,
				description:
					"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
			},
		},
	}),
	'twitter.Tweet2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			conversationId: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			language: { type: 'string' },
			text: { type: 'string' },
			isLongForm: {
				type: 'boolean',
				description:
					'True when text was taken from note_tweet metadata instead of legacy.full_text alone.',
			},
			displayTextRange: { type: 'array', items: { type: 'integer' } },
			metrics: { $ref: 'twitter.Metric2' },
			media: {
				type: 'array',
				items: {
					anyOf: [{ $ref: 'twitter.Media' }, { $ref: 'twitter.Media2' }],
				},
			},
			entities: { $ref: 'twitter.Entitie' },
			isReply: { type: 'boolean' },
			inReplyToTweetId: { type: 'string' },
			inReplyToUserId: { type: 'string' },
			inReplyToScreenName: { type: 'string' },
			isQuote: { type: 'boolean' },
			quotedTweetId: { type: 'string' },
			isRetweet: { type: 'boolean' },
			retweetedTweetId: { type: 'string' },
			possiblySensitive: { type: 'boolean' },
			editInfo: { $ref: 'twitter.EditInfo' },
			source: { type: 'string' },
			sourceUrl: { type: 'string' },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
			quotedTweet: {
				$ref: 'twitter.QuotedTweet',
				nullable: true,
				description:
					'Quoted tweet expanded one level (no further nesting on this field). Null when this is not a quote.',
			},
			retweetedTweet: {
				type: 'object',
				nullable: true,
				description:
					'Reposted tweet expanded one level, plus its quoted tweet when it is a quote. Null when this is not a repost.',
				properties: {
					id: { type: 'string' },
					url: { type: 'string' },
					conversationId: { type: 'string' },
					createdAt: {
						type: 'string',
						nullable: true,
						description:
							'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
					},
					createdAtUnix: {
						type: 'integer',
						nullable: true,
						description:
							'Legacy Unix epoch seconds for tweet creation. Prefer createdAt.',
					},
					language: { type: 'string' },
					text: { type: 'string' },
					isLongForm: {
						type: 'boolean',
						description:
							'True when text was taken from note_tweet metadata instead of legacy.full_text alone.',
					},
					displayTextRange: { type: 'array', items: { type: 'integer' } },
					author: { $ref: 'twitter.Author', nullable: true },
					metrics: { $ref: 'twitter.Metric2' },
					media: {
						type: 'array',
						items: {
							anyOf: [{ $ref: 'twitter.Media' }, { $ref: 'twitter.Media2' }],
						},
					},
					entities: { $ref: 'twitter.Entitie' },
					isReply: { type: 'boolean' },
					inReplyToTweetId: { type: 'string' },
					inReplyToUserId: { type: 'string' },
					inReplyToScreenName: { type: 'string' },
					isQuote: { type: 'boolean' },
					quotedTweetId: { type: 'string' },
					isRetweet: { type: 'boolean' },
					retweetedTweetId: { type: 'string' },
					possiblySensitive: { type: 'boolean' },
					editInfo: { $ref: 'twitter.EditInfo' },
					source: { type: 'string' },
					sourceUrl: { type: 'string' },
					communityId: { type: 'string', nullable: true },
					hasAIGeneratedMedia: { type: 'boolean', nullable: true },
					isPaidPromotion: {
						type: 'boolean',
						nullable: true,
						description:
							"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
					},
					isTranslatable: { type: 'boolean', nullable: true },
					hasBirdwatchNotes: {
						type: 'boolean',
						nullable: true,
						description:
							"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
					},
					card: { $ref: 'twitter.Card', nullable: true },
					poll: { $ref: 'twitter.Poll', nullable: true },
					article: { $ref: 'twitter.Article', nullable: true },
					place: { $ref: 'twitter.Place', nullable: true },
					communityNote: {
						$ref: 'twitter.CommunityNote',
						nullable: true,
						description:
							'Community Note text and link when one is shown on the tweet.',
					},
					isEdited: { type: 'boolean', nullable: true },
					quotedTweet: {
						$ref: 'twitter.QuotedTweet2',
						nullable: true,
						description:
							'Tweet quoted by the reposted tweet, when the repost is of a quote tweet.',
					},
				},
			},
			type: { type: 'string', nullable: true },
			replyTo: {
				type: 'object',
				nullable: true,
				properties: {
					tweetId: { type: 'string', nullable: true },
					userId: { type: 'string', nullable: true },
					username: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'twitter.Tweet3': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			text: { type: 'string' },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'Creation time (ISO-8601). Null when the source gives no usable timestamp (seen on some quoted tweets).',
			},
			createdAtLabel: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			conversationId: { type: 'string', nullable: true },
			inReplyToStatusId: { type: 'string', nullable: true },
			inReplyToUserId: { type: 'string', nullable: true },
			inReplyToScreenName: { type: 'string', nullable: true },
			quotedStatusId: { type: 'string', nullable: true },
			retweetTweetId: {
				type: 'string',
				nullable: true,
				description:
					'Original post identifier when this post is an engagement repost.',
			},
			author: { $ref: 'twitter.Author2', nullable: true },
			metrics: { $ref: 'twitter.Metric3' },
			media: {
				type: 'array',
				items: {
					$ref: 'twitter.Media3',
					description:
						'Media attachment on a tweet. Videos have one entry per streamable variant.',
				},
			},
			expandedUrl: { type: 'string', nullable: true },
			isRetweet: { type: 'boolean' },
			isReply: { type: 'boolean' },
			isQuote: { type: 'boolean' },
			source: { type: 'string', nullable: true },
			communityId: { type: 'string', nullable: true },
			hasAIGeneratedMedia: { type: 'boolean', nullable: true },
			isPaidPromotion: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the author labeled the tweet as a paid partnership (X's disclosure label). Not X ads or Promote status, which X does not expose on tweets.",
			},
			isTranslatable: { type: 'boolean', nullable: true },
			hasBirdwatchNotes: {
				type: 'boolean',
				nullable: true,
				description:
					"X's Community Notes flag for this tweet. It can be false while a note is shown; use `communityNote` for the note X displays.",
			},
			possiblySensitive: { type: 'boolean', nullable: true },
			entities: { $ref: 'twitter.Entitie' },
			editInfo: { $ref: 'twitter.EditInfo' },
			card: { $ref: 'twitter.Card', nullable: true },
			poll: { $ref: 'twitter.Poll', nullable: true },
			article: { $ref: 'twitter.Article', nullable: true },
			place: { $ref: 'twitter.Place', nullable: true },
			communityNote: {
				$ref: 'twitter.CommunityNote',
				nullable: true,
				description:
					'Community Note text and link when one is shown on the tweet.',
			},
			isEdited: { type: 'boolean', nullable: true },
			quotedTweet: { $ref: 'twitter.QuotedTweet3', nullable: true },
			retweetedTweet: {
				$ref: 'twitter.RetweetedTweet',
				nullable: true,
				description:
					'Reposted tweet expanded one level, plus its quoted tweet when it is a quote.',
			},
		},
	}),
	'twitter.VerificationInfo': () => ({
		type: 'object',
		properties: {
			isIdentityVerified: { type: 'boolean' },
			verifiedSinceMsec: {
				type: 'string',
				description:
					'When verification became effective, as milliseconds since epoch (string from X).',
			},
			reason: { type: 'object', properties: { text: { type: 'string' } } },
		},
	}),
	'twitter.VideoInfo': () => ({
		type: 'object',
		properties: {
			variants: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						bitrate: { type: 'integer', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
};
