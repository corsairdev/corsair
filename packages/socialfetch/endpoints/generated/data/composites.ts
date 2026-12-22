// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const compositesOperations: Record<string, () => unknown> = {
	'composites.getComments': () => ({
		vendorId: 'composites.comments.list',
		method: 'GET',
		path: '/v1/composites/comments',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['includeReplies', 'query', 'includeReplies'],
			['dryRun', 'query', 'dryRun'],
			['maxCredits', 'query', 'maxCredits'],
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
						'Link to the post, video or Reel whose comments to list: TikTok, Instagram, YouTube, Reddit, X or Facebook. Send the same `url` with every cursor.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 16384,
					description:
						'`page.nextCursor` from the previous call, to read on. Send it with the same `url` and `includeReplies`.',
				},
				includeReplies: {
					type: 'boolean',
					description:
						'When true, also lists the replies to each comment, and replies to replies where the platform has them. Default false: top-level comments only.',
				},
				dryRun: {
					type: 'boolean',
					description:
						'When true, returns the quote (the most this call can cost) and runs nothing, for 0 credits.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'The most you approve this call to cost. When the quote is higher, nothing runs and nothing is charged. Send the quote a dry run returned to approve exactly that.',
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
				url: { type: 'string' },
				platform: {
					type: 'string',
					enum: ['tiktok', 'instagram', 'youtube', 'reddit', 'x', 'facebook'],
				},
				includeReplies: { type: 'boolean' },
				dryRun: { type: 'boolean' },
				quote: { $ref: 'composites.Quote' },
				lookupStatus: {
					type: 'string',
					nullable: true,
					enum: ['found', 'not_found', null],
					description:
						'Whether the post was found, when this call read a page of its comments; null when it only read replies, or on a dry run.',
				},
				totalComments: {
					type: 'integer',
					nullable: true,
					description:
						"The comment count the platform reports for the post, where it reports one on this page (TikTok, and Reddit's first page). It can count comments the platform hides.",
				},
				comments: {
					type: 'array',
					nullable: true,
					description:
						'The comments and replies this call read: replies follow the comments they answer, in later calls when there are many. Null on a dry run.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							platform: {
								type: 'string',
								enum: [
									'tiktok',
									'instagram',
									'youtube',
									'reddit',
									'x',
									'facebook',
								],
							},
							parentId: {
								type: 'string',
								nullable: true,
								description:
									'The id of the comment this replies to; null for a top-level comment.',
							},
							text: { type: 'string' },
							author: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									handle: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
							likes: {
								type: 'integer',
								nullable: true,
								description:
									'Likes (reactions on Facebook, score on Reddit). Null when not reported.',
							},
							replyCount: {
								type: 'integer',
								nullable: true,
								description:
									'Direct replies the platform reports. It can count replies it hides. Null when not reported.',
							},
							createdAt: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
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
				errors: {
					type: 'array',
					items: {
						type: 'object',
						description:
							"A page of comments or replies that couldn't be read this call.",
						properties: {
							parentId: {
								type: 'string',
								nullable: true,
								description:
									"The comment whose replies couldn't be read; null for the post's own comments.",
							},
							code: { type: 'string' },
							message: { type: 'string' },
							willRetry: {
								type: 'boolean',
								description:
									'True when the next call with `page.nextCursor` tries this page again; false when it was tried twice and is skipped.',
							},
						},
					},
				},
				page: {
					type: 'object',
					nullable: true,
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Pass as `cursor` to read on; null when everything has been read.',
						},
						hasMore: { type: 'boolean' },
					},
				},
				receipt: { $ref: 'composites.Receipt', nullable: true },
			},
		},
	}),
	'composites.getCreatorCard': () => ({
		vendorId: 'composites.creatorCard.get',
		method: 'GET',
		path: '/v1/composites/creator-card',
		fields: [
			['url', 'query', 'url'],
			['platform', 'query', 'platform'],
			['handle', 'query', 'handle'],
			['dryRun', 'query', 'dryRun'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'A profile link, such as https://www.tiktok.com/@khaby.lame or https://www.youtube.com/@MrBeast. Or pass `platform` and `handle`.',
				},
				platform: {
					type: 'string',
					enum: [
						'tiktok',
						'instagram',
						'youtube',
						'x',
						'threads',
						'twitch',
						'bluesky',
						'kick',
						'snapchat',
					],
					description:
						'With `handle`: the platform, one of tiktok, instagram, youtube, x, threads, twitch, bluesky, kick, snapchat.',
				},
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description:
						'With `platform`: the username, with or without @. On YouTube, a handle or a channel id (UC…).',
				},
				dryRun: {
					type: 'boolean',
					description:
						'When true, returns the quote (the most this call can cost) and runs nothing, for 0 credits.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'The most you approve this call to cost. When the quote is higher, nothing runs and nothing is charged. Send the quote a dry run returned to approve exactly that.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				input: {
					type: 'object',
					properties: {
						platform: {
							type: 'string',
							enum: [
								'tiktok',
								'instagram',
								'youtube',
								'x',
								'threads',
								'twitch',
								'bluesky',
								'kick',
								'snapchat',
							],
						},
						handle: { type: 'string' },
					},
				},
				dryRun: { type: 'boolean' },
				quote: {
					type: 'object',
					properties: {
						credits: {
							type: 'integer',
							description:
								"What this call costs when the creator is found: a run holds this much, and gives it all back when they aren't.",
						},
					},
				},
				lookupStatus: {
					type: 'string',
					nullable: true,
					enum: ['found', 'not_found', null],
					description:
						'Whether the account asked about was found. Null on a dry run.',
				},
				accounts: {
					type: 'array',
					nullable: true,
					description:
						'One account per platform, the one asked about first. Null on a dry run.',
					items: { $ref: 'composites.Account' },
				},
				alsoLinked: {
					type: 'array',
					nullable: true,
					description:
						'Further accounts the creator links on a platform already on the card (a second channel, say), without their profiles. Null on a dry run.',
					items: { $ref: 'composites.Account' },
				},
				linkPages: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							site: {
								type: 'string',
								enum: [
									'linktree',
									'linkme',
									'komi',
									'pillar',
									'lnk_bio',
									'stan_store',
								],
							},
							handle: { type: 'string' },
							url: { type: 'string' },
							read: { type: 'boolean' },
							foundOn: {
								type: 'object',
								properties: {
									platform: { type: 'string' },
									handle: { type: 'string' },
								},
							},
						},
					},
				},
				receipt: {
					type: 'object',
					nullable: true,
					properties: {
						creditsQuoted: { type: 'integer' },
						creditsCharged: { type: 'integer' },
						creditsRefunded: { type: 'integer' },
						legs: {
							type: 'array',
							description:
								"The lookups the card made. They're included in its price, so each shows 0 credits.",
							items: { $ref: 'composites.Legs' },
						},
					},
				},
			},
		},
	}),
	'composites.getProfileEverywhere': () => ({
		vendorId: 'composites.profileEverywhere.get',
		method: 'GET',
		path: '/v1/composites/profile-everywhere',
		fields: [
			['handle', 'query', 'handle'],
			['platforms', 'query', 'platforms', 'comma'],
			['dryRun', 'query', 'dryRun'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'The handle to look up on every platform, with or without a leading @.',
				},
				platforms: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: ['tiktok', 'instagram', 'youtube'],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Platforms to look the handle up on, comma-separated: `tiktok`, `instagram`, `youtube`. All three when absent.',
				},
				dryRun: {
					type: 'boolean',
					description:
						'When true, returns the quote (the most this call can cost) and runs nothing, for 0 credits.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'The most you approve this call to cost. When the quote is higher, nothing runs and nothing is charged. Send the quote a dry run returned to approve exactly that.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				handle: { type: 'string' },
				dryRun: { type: 'boolean' },
				quote: { $ref: 'composites.Quote' },
				profiles: {
					type: 'object',
					nullable: true,
					description:
						"Each platform's lookup; a platform not asked for is null. Null on a dry run.",
					properties: {
						tiktok: { $ref: 'composites.Tiktok', nullable: true },
						instagram: { $ref: 'composites.Tiktok', nullable: true },
						youtube: { $ref: 'composites.Tiktok', nullable: true },
					},
				},
				receipt: { $ref: 'composites.Receipt', nullable: true },
			},
		},
	}),
	'composites.searchBrandMentions': () => ({
		vendorId: 'composites.brandMentions.list',
		method: 'GET',
		path: '/v1/composites/brand-mentions',
		fields: [
			['brand', 'query', 'brand'],
			['handles', 'query', 'handles', 'comma'],
			['domain', 'query', 'domain'],
			['days', 'query', 'days'],
			['platforms', 'query', 'platforms', 'comma'],
			['dryRun', 'query', 'dryRun'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				brand: {
					type: 'string',
					minLength: 2,
					maxLength: 60,
					description:
						"The brand's name as people write it: `Notion`, `Liquid Death`. A mention counts when its text has the name as a whole word (or joined up, as in `#liquiddeath`), a handle or the domain. In Reddit comments, which come newest first, the name counts only with its capitals (`Notion` or `NOTION`, not `notion`), so a brand named for a word isn't lost among the word.",
				},
				handles: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						"The brand's own handles, comma-separated, with or without @ (up to 5): `notionhq,notion`. Mentions of them (as `@handle`) count, X is searched for them too, and the brand's own posts from them are left out.",
				},
				domain: {
					type: 'string',
					description:
						"The brand's website, like `notion.so`. Mentions of it count, and X is searched for links to it.",
				},
				days: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					description: 'How many days back to look, 1 to 30. Default 7.',
				},
				platforms: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'reddit',
									'x',
									'youtube',
									'tiktok',
									'instagram',
									'threads',
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Platforms to search, comma-separated: `reddit`, `x`, `youtube`, `tiktok`, `instagram`, `threads`. When absent: `reddit`, `x`, `youtube`, `tiktok`, `threads`. Instagram is searched only when asked for: its search has no date filter, so its results are often older than the window and recent mentions are often missing.',
				},
				dryRun: {
					type: 'boolean',
					description:
						'When true, returns the quote (the most this call can cost) and runs nothing, for 0 credits.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'The most you approve this call to cost. When the quote is higher, nothing runs and nothing is charged. Send the quote a dry run returned to approve exactly that.',
				},
			},
			required: ['brand'],
		},
		output: {
			type: 'object',
			properties: {
				input: {
					type: 'object',
					properties: {
						brand: { type: 'string' },
						handles: { type: 'array', items: { type: 'string' } },
						domain: { type: 'string', nullable: true },
						days: { type: 'integer' },
						platforms: {
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'reddit',
									'x',
									'youtube',
									'tiktok',
									'instagram',
									'threads',
								],
							},
						},
					},
				},
				dryRun: { type: 'boolean' },
				quote: {
					type: 'object',
					properties: {
						credits: {
							type: 'integer',
							description:
								"What this call costs when every platform's search answers: a run holds this much, and gives back the share of each platform whose search failed.",
						},
					},
				},
				window: {
					type: 'object',
					nullable: true,
					description:
						'The dates mentions were kept from and to; null on a dry run.',
					properties: { from: { type: 'string' }, to: { type: 'string' } },
				},
				platforms: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							platform: {
								type: 'string',
								enum: [
									'reddit',
									'x',
									'youtube',
									'tiktok',
									'instagram',
									'threads',
								],
							},
							status: {
								type: 'string',
								enum: ['ok', 'failed'],
								description:
									"`ok` when its search answered (and was charged), `failed` when it didn't (and wasn't).",
							},
							mentions: { type: 'integer' },
							searched: {
								type: 'integer',
								description:
									'Posts its search returned, before those not naming the brand or outside the window were left out.',
							},
						},
					},
				},
				mentions: {
					type: 'array',
					nullable: true,
					description:
						"The mentions, newest first, at most 200. The brand's own posts (from `handles`) are left out. Null on a dry run.",
					items: {
						type: 'object',
						properties: {
							platform: {
								type: 'string',
								enum: [
									'reddit',
									'x',
									'youtube',
									'tiktok',
									'instagram',
									'threads',
								],
							},
							kind: { type: 'string', enum: ['post', 'comment', 'video'] },
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							author: {
								type: 'object',
								properties: {
									handle: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
								},
							},
							createdAt: { type: 'string', nullable: true },
							text: {
								type: 'string',
								description:
									'What it says: the title and body on Reddit, the title and description on YouTube, the caption on TikTok and Instagram. Up to 2,000 characters.',
							},
							community: { type: 'string', nullable: true },
							engagement: {
								type: 'object',
								properties: {
									likes: { type: 'integer', nullable: true },
									comments: { type: 'integer', nullable: true },
									shares: { type: 'integer', nullable: true },
									views: { type: 'integer', nullable: true },
								},
							},
							matched: { type: 'array', items: { type: 'string' } },
							labels: {
								type: 'object',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
								properties: {
									question: { type: 'boolean' },
									complaint: { type: 'boolean' },
									purchaseIntent: { type: 'boolean' },
									sponsored: { type: 'boolean' },
									sentiment: {
										type: 'string',
										enum: ['positive', 'neutral', 'negative'],
									},
								},
							},
						},
					},
				},
				summary: {
					type: 'object',
					nullable: true,
					description:
						'Counts over the mentions, from their AI labels (model estimates, free); null on a dry run.',
					properties: {
						mentions: { type: 'integer' },
						ownPostsLeftOut: { type: 'integer' },
						labelled: {
							type: 'integer',
							description:
								"Mentions with labels. A mention not labelled in time has `labels: null` and isn't counted below.",
						},
						sentiment: {
							type: 'object',
							properties: {
								positive: { type: 'integer' },
								neutral: { type: 'integer' },
								negative: { type: 'integer' },
							},
						},
						questions: { type: 'integer' },
						complaints: { type: 'integer' },
						purchaseIntent: { type: 'integer' },
						sponsored: {
							type: 'integer',
							description:
								'Mentions that promote or sell something (ads, affiliate links, partnerships).',
						},
						topComplaints: {
							type: 'array',
							items: { $ref: 'composites.TopComplaint' },
						},
						topQuestions: {
							type: 'array',
							items: { $ref: 'composites.TopComplaint' },
						},
					},
				},
				receipt: {
					type: 'object',
					nullable: true,
					properties: {
						creditsQuoted: { type: 'integer' },
						creditsCharged: { type: 'integer' },
						creditsRefunded: { type: 'integer' },
						legs: {
							type: 'array',
							description:
								"The searches the call made. They're included in its price, so each shows 0 credits.",
							items: { $ref: 'composites.Legs' },
						},
					},
				},
			},
		},
	}),
	'composites.searchCreators': () => ({
		vendorId: 'composites.creatorSearch.list',
		method: 'GET',
		path: '/v1/composites/creator-search',
		fields: [
			['topic', 'query', 'topic'],
			['country', 'query', 'country'],
			['platforms', 'query', 'platforms', 'comma'],
			['minFollowers', 'query', 'minFollowers'],
			['maxFollowers', 'query', 'maxFollowers'],
			['minMedianViews', 'query', 'minMedianViews'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['dryRun', 'query', 'dryRun'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				topic: {
					type: 'string',
					minLength: 2,
					maxLength: 100,
					description:
						'What the creators make content about, in a few words: `travel`, `vegan recipes`, `home gym`.',
				},
				country: {
					type: 'string',
					description:
						"Only creators based in this country, as a two-letter code (GB for the UK). A creator whose country can't be told is left out. Any country when absent.",
				},
				platforms: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: ['tiktok', 'instagram', 'youtube'],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Platforms to search, comma-separated: `tiktok`, `instagram`, `youtube`. All three when absent.',
				},
				minFollowers: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description:
						'Only creators with at least this many followers (subscribers on YouTube). Default 1,000.',
				},
				maxFollowers: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000000,
					description: 'Only creators with at most this many followers.',
				},
				minMedianViews: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description:
						"Only creators whose recent posts get at least this many views, by the median. A creator whose views can't be read is left out when this is set.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						'The most creators this call returns, and so the most it can cost: 25 at most and by default. Pass `page.nextCursor` back for more.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8000,
					description:
						'`page.nextCursor` from the previous call, to find more. Send it with the same `topic`, `country`, `platforms` and follower and view filters.',
				},
				dryRun: {
					type: 'boolean',
					description:
						'When true, returns the quote (the most this call can cost) and runs nothing, for 0 credits.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'The most you approve this call to cost. When the quote is higher, nothing runs and nothing is charged. Send the quote a dry run returned to approve exactly that.',
				},
			},
			required: ['topic'],
		},
		output: {
			type: 'object',
			properties: {
				topic: { type: 'string' },
				country: { type: 'string', nullable: true },
				platforms: {
					type: 'array',
					items: { type: 'string', enum: ['tiktok', 'instagram', 'youtube'] },
				},
				dryRun: { type: 'boolean' },
				quote: {
					type: 'object',
					properties: {
						credits: {
							type: 'integer',
							description:
								'The most this call can cost: the search fee, and `limit` creators, every one with an email. A run holds this much and charges only the fee and what it returns.',
						},
						creditsPerCall: {
							type: 'integer',
							description:
								'The search fee: charged once for a call that searches, even when it finds nobody.',
						},
						creditsPerCreator: { type: 'integer' },
						creditsPerEmail: { type: 'integer' },
						maxCreators: { type: 'integer' },
					},
				},
				creators: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							platform: {
								type: 'string',
								enum: ['tiktok', 'instagram', 'youtube'],
							},
							id: { type: 'string', nullable: true },
							handle: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							profileUrl: { type: 'string', nullable: true },
							verified: { type: 'boolean', nullable: true },
							bio: { type: 'string', nullable: true },
							followers: { type: 'integer', nullable: true },
							country: {
								type: 'string',
								nullable: true,
								description:
									'Where the account is based, as a two-letter code, as the platform reports it.',
							},
							medianViews: { type: 'integer', nullable: true },
							engagementRatePercent: {
								type: 'number',
								nullable: true,
								description:
									'Median, over the recent posts read, of (likes + comments) ÷ followers × 100. Null when not shown.',
							},
							postsRead: { type: 'integer' },
							email: {
								type: 'string',
								nullable: true,
								description:
									"A contact email the creator publishes on their own profile: in their bio or channel description, or the platform's public business-contact field. Null when they publish none. Never guessed or looked up elsewhere.",
							},
							emailSource: {
								type: 'string',
								nullable: true,
								enum: ['bio', 'profile', null],
								description:
									"`bio` when the email is written in the bio or description, `profile` when it's the platform's public contact field.",
							},
							fitScore: { type: 'integer' },
							fit: {
								type: 'object',
								description:
									'What the fit score is made of: its parts add up to `fitScore`.',
								properties: {
									topic: {
										type: 'integer',
										description:
											"Up to 35: the share of the topic's words in the creator's name, handle and bio.",
									},
									market: {
										type: 'integer',
										description:
											'20 when the creator is in the country asked for, or when no country was asked for.',
									},
									size: {
										type: 'integer',
										description:
											'Up to 15, by followers on a log scale: 0 at 1,000, 15 at 1,000,000 or more.',
									},
									reach: {
										type: 'integer',
										description:
											"Up to 15, by median views ÷ followers: 15 at 50% or more. 0 when views can't be read.",
									},
									engagement: {
										type: 'integer',
										description:
											"Up to 15, by the engagement rate: 15 at 6% or more. 0 when it can't be read.",
									},
								},
							},
						},
					},
				},
				examined: {
					type: 'integer',
					description:
						'Accounts this call looked at, matching or not. 0 on a dry run.',
				},
				page: {
					type: 'object',
					nullable: true,
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Pass as `cursor` to find more; null when the search has run out.',
						},
						hasMore: { type: 'boolean' },
					},
				},
				receipt: {
					type: 'object',
					nullable: true,
					properties: {
						creditsQuoted: { type: 'integer' },
						creditsCharged: { type: 'integer' },
						creditsRefunded: {
							type: 'integer',
							description:
								'The part of the quote given back: creators not found, and creators without an email.',
						},
						searchFee: {
							type: 'integer',
							description:
								'The search fee charged: `creditsPerCall`, or 0 when the call ran no search.',
						},
						creators: { type: 'integer' },
						emails: { type: 'integer' },
						legs: {
							type: 'array',
							description:
								"The calls this search made to find and check creators. They're included in the per-creator price, so each shows 0 credits.",
							items: { $ref: 'composites.Legs' },
						},
					},
				},
			},
		},
	}),
	'composites.vetCreator': () => ({
		vendorId: 'composites.creatorVet.get',
		method: 'GET',
		path: '/v1/composites/creator-vet',
		fields: [
			['url', 'query', 'url'],
			['platform', 'query', 'platform'],
			['handle', 'query', 'handle'],
			['dryRun', 'query', 'dryRun'],
			['maxCredits', 'query', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'A profile link, such as https://www.tiktok.com/@khaby.lame or https://www.youtube.com/@MrBeast. Or pass `platform` and `handle`.',
				},
				platform: {
					type: 'string',
					enum: ['tiktok', 'instagram', 'youtube'],
					description:
						'With `handle`: the platform, one of tiktok, instagram, youtube.',
				},
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description:
						'With `platform`: the username, with or without @. On YouTube, a handle or a channel id (UC…).',
				},
				dryRun: {
					type: 'boolean',
					description:
						'When true, returns the quote (the most this call can cost) and runs nothing, for 0 credits.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'The most you approve this call to cost. When the quote is higher, nothing runs and nothing is charged. Send the quote a dry run returned to approve exactly that.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				input: {
					type: 'object',
					properties: {
						platform: {
							type: 'string',
							enum: ['tiktok', 'instagram', 'youtube'],
						},
						handle: { type: 'string' },
					},
				},
				dryRun: { type: 'boolean' },
				quote: {
					type: 'object',
					properties: {
						credits: {
							type: 'integer',
							description:
								"What this call costs when the vet runs: a run holds this much, and gives it all back when the creator can't be vetted.",
						},
					},
				},
				lookupStatus: {
					type: 'string',
					nullable: true,
					enum: ['found', 'not_found', 'private', 'no_posts', null],
					description:
						"`found` when the vet ran; `not_found`, `private` or `no_posts` when it couldn't, at no charge. Null on a dry run.",
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						profileUrl: { type: 'string', nullable: true },
						verified: { type: 'boolean', nullable: true },
						bio: { type: 'string', nullable: true },
						followers: { type: 'integer', nullable: true },
						following: { type: 'integer', nullable: true },
						posts: { type: 'integer', nullable: true },
						accountCreatedAt: { type: 'string', nullable: true },
					},
				},
				sample: {
					type: 'object',
					nullable: true,
					properties: {
						postsRead: { type: 'integer' },
						pinnedLeftOut: { type: 'integer' },
						from: { type: 'string', nullable: true },
						to: { type: 'string', nullable: true },
						datesApproximate: {
							type: 'boolean',
							description:
								'True on YouTube, whose recent videos show their age ("3 weeks ago"), not their date.',
						},
					},
				},
				engagement: {
					type: 'object',
					nullable: true,
					properties: {
						medianEngagementRatePercent: {
							type: 'number',
							nullable: true,
							description:
								'Median, over the recent posts, of (likes + comments) ÷ followers × 100.',
						},
						medianViews: { type: 'number', nullable: true },
						medianLikes: { type: 'number', nullable: true },
						medianComments: { type: 'number', nullable: true },
					},
				},
				authenticity: {
					type: 'object',
					nullable: true,
					properties: {
						flags: { type: 'integer' },
						watch: { type: 'integer' },
						signals: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: {
										type: 'string',
										enum: [
											'follower_following_ratio',
											'engagement_rate',
											'views_per_follower',
											'comment_to_like_ratio',
											'account_age',
										],
									},
									label: { type: 'string' },
									value: { type: 'number', nullable: true },
									unit: { type: 'string' },
									status: {
										type: 'string',
										enum: ['ok', 'watch', 'flag', 'unknown'],
										description:
											'`ok`, `watch` (worth a look), `flag` (worth asking the creator about) or `unknown` (not enough public data).',
									},
									rule: { type: 'string' },
								},
							},
						},
						growthHistory: {
							type: 'string',
							enum: ['not_available'],
							description:
								"Follower history isn't public: growth spikes can't be read, only the account's age.",
						},
					},
				},
				cadence: {
					type: 'object',
					nullable: true,
					properties: {
						postsPerWeek: { type: 'number', nullable: true },
						medianGapDays: { type: 'number', nullable: true },
						longestGapDays: { type: 'number', nullable: true },
						daysSinceLastPost: { type: 'number', nullable: true },
					},
				},
				sponsored: {
					type: 'object',
					nullable: true,
					description:
						'Recent posts read as sponsored: the platform\'s paid-partnership label, an ad hashtag (#ad, #sponsored, #brandpartner…), a disclosure phrase ("sponsored by", "paid partnership") or a promo code.',
					properties: {
						postsRead: { type: 'integer' },
						sponsoredPosts: { type: 'integer' },
						sharePercent: { type: 'number', nullable: true },
						brands: { type: 'array', items: { type: 'string' } },
						posts: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string', nullable: true },
									reasons: {
										type: 'array',
										items: {
											type: 'string',
											enum: [
												'paid_partnership',
												'ad_hashtag',
												'disclosure_phrase',
												'promo_code',
											],
										},
									},
									brands: {
										type: 'array',
										description:
											'The paid-partnership sponsors, or the accounts the caption tags, without @.',
										items: { type: 'string' },
									},
								},
							},
						},
					},
				},
				brandSafety: {
					type: 'object',
					nullable: true,
					description:
						"Whole-word matches in the bio and the recent posts' captions, case aside, against these lists (`*` matches any ending). A match is a word to look at, not a judgment: context isn't read.",
					properties: {
						flaggedCategories: {
							type: 'array',
							items: {
								type: 'string',
								enum: ['profanity', 'adult', 'violence', 'drugs', 'gambling'],
							},
						},
						textsScanned: { type: 'integer' },
						categories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									category: {
										type: 'string',
										enum: [
											'profanity',
											'adult',
											'violence',
											'drugs',
											'gambling',
										],
									},
									matches: { type: 'integer' },
									terms: { type: 'array', items: { type: 'string' } },
									examples: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												term: { type: 'string' },
												where: { type: 'string', enum: ['bio', 'post'] },
												url: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
					},
				},
				receipt: {
					type: 'object',
					nullable: true,
					properties: {
						creditsQuoted: { type: 'integer' },
						creditsCharged: { type: 'integer' },
						creditsRefunded: { type: 'integer' },
						legs: {
							type: 'array',
							description:
								"The lookups the vet made. They're included in its price, so each shows 0 credits.",
							items: { $ref: 'composites.Legs' },
						},
					},
				},
			},
		},
	}),
};
export const compositesDefinitions: Record<string, () => unknown> = {
	'composites.Account': () => ({
		type: 'object',
		properties: {
			platform: {
				type: 'string',
				enum: [
					'tiktok',
					'instagram',
					'youtube',
					'x',
					'threads',
					'twitch',
					'bluesky',
					'kick',
					'snapchat',
					'facebook',
					'linkedin',
					'pinterest',
				],
			},
			handle: { type: 'string' },
			profileUrl: { type: 'string' },
			foundBy: {
				type: 'string',
				enum: ['input', 'profile_link', 'link_page', 'same_handle'],
				description:
					"How the account was found: `input`, the account asked about; `profile_link`, a link on one of the creator's accounts; `link_page`, a link on the creator's link-in-bio page;",
			},
			via: {
				type: 'object',
				nullable: true,
				description:
					'Where the link was found. Null for `input` and `same_handle`.',
				properties: {
					kind: { type: 'string', enum: ['account', 'link_page'] },
					platform: {
						type: 'string',
						description:
							'The platform of the account, or the site of the link-in-bio page, the link was on.',
					},
					handle: { type: 'string' },
					url: { type: 'string' },
				},
			},
			linksBack: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether this account's own profile links to another account or link-in-bio page on the card: true is a two-way link. Null for the account asked about, and when its profile wasn't read.",
			},
			profileStatus: {
				type: 'string',
				enum: ['ok', 'not_found', 'failed', 'not_fetched'],
				description:
					"`ok` when its profile was read; `not_found` when the platform has no such account; `failed` when it couldn't be read just now; `not_fetched` when the card doesn't read that platform's profiles or ran out of lookups.",
			},
			profile: {
				type: 'object',
				nullable: true,
				properties: {
					displayName: { type: 'string', nullable: true },
					bio: { type: 'string', nullable: true },
					avatarUrl: { type: 'string', nullable: true },
					verified: { type: 'boolean', nullable: true },
					followers: { type: 'integer', nullable: true },
					following: { type: 'integer', nullable: true },
					posts: { type: 'integer', nullable: true },
				},
			},
		},
	}),
	'composites.Legs': () => ({
		type: 'object',
		properties: {
			key: { type: 'string' },
			endpoint: { type: 'string' },
			status: { type: 'string', enum: ['ok', 'failed'] },
			creditsQuoted: { type: 'integer' },
			creditsCharged: {
				type: 'integer',
				description:
					'What this leg cost. A failed leg costs nothing unless its endpoint charges that failure when called on its own.',
			},
			errorCode: { type: 'string', nullable: true },
			ms: { type: 'integer' },
		},
	}),
	'composites.Quote': () => ({
		type: 'object',
		properties: {
			credits: {
				type: 'integer',
				description:
					'The most this call can cost: every leg at its price. A run holds this much and charges only what its legs cost.',
			},
			legs: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						key: { type: 'string' },
						endpoint: { type: 'string' },
						credits: { type: 'integer' },
					},
				},
			},
		},
	}),
	'composites.Receipt': () => ({
		type: 'object',
		properties: {
			creditsQuoted: { type: 'integer' },
			creditsCharged: { type: 'integer' },
			creditsRefunded: {
				type: 'integer',
				description:
					"The part of the quote given back: what failed legs, and legs that cost less than their price, didn't use.",
			},
			legs: { type: 'array', items: { $ref: 'composites.Legs' } },
		},
	}),
	'composites.Tiktok': () => ({
		type: 'object',
		properties: {
			ok: { type: 'boolean' },
			data: {
				type: 'object',
				nullable: true,
				additionalProperties: true,
				description:
					"The lookup's `data`, exactly as its own endpoint returns it (`tiktok.getProfile`, `instagram.getProfile`, `youtube.getChannel`). Null when it failed.",
			},
			error: {
				type: 'object',
				nullable: true,
				properties: { code: { type: 'string' }, message: { type: 'string' } },
			},
		},
	}),
	'composites.TopComplaint': () => ({
		type: 'object',
		properties: {
			platform: {
				type: 'string',
				enum: ['reddit', 'x', 'youtube', 'tiktok', 'instagram', 'threads'],
			},
			url: { type: 'string', nullable: true },
			author: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			text: { type: 'string' },
			interactions: { type: 'integer' },
		},
	}),
};
