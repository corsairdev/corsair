// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const productHuntOperations: Record<string, () => unknown> = {
	'productHunt.getCategory': () => ({
		vendorId: 'product_hunt.category.get',
		method: 'GET',
		path: '/v1/product-hunt/categories/{slug}',
		fields: [
			['slug', 'path', 'slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description:
						'Category slug, e.g. `design-creative`; case does not matter.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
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
						'`not_found` when no public category has that slug. A category with no products is `found` with an empty list.',
				},
				category: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						slug: { type: 'string' },
						path: {
							type: 'string',
							description:
								'Category path on Product Hunt, e.g. `/categories/design-creative`.',
						},
						description: { type: 'string', nullable: true },
						subCategories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									slug: { type: 'string' },
									name: { type: 'string' },
								},
							},
						},
						subCategoriesTotalCount: {
							type: 'integer',
							nullable: true,
							description:
								'How many subcategories the category has; null when the answer did not include a count.',
						},
					},
				},
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							slug: { type: 'string' },
							name: { type: 'string' },
							tagline: { type: 'string', nullable: true },
							reviewsRating: { type: 'number', nullable: true },
							reviewsCount: { type: 'integer' },
							followersCount: { type: 'integer' },
							logoUuid: { type: 'string', nullable: true },
							websiteUrl: { type: 'string', nullable: true },
							isNoLongerOnline: { type: 'boolean' },
						},
					},
				},
				productTotalCount: { type: 'integer' },
				page: { $ref: 'productHunt.Page' },
			},
		},
	}),
	'productHunt.getPost': () => ({
		vendorId: 'product_hunt.post.get',
		method: 'GET',
		path: '/v1/product-hunt/posts/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description: 'Post slug, e.g. `teamily-ai`; case does not matter.',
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
						'Whether the item was found. `not_found` means the item is not on Product Hunt, for example a topic that does not exist; it is still a completed lookup.',
				},
				post: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						name: { type: 'string' },
						tagline: { type: 'string', nullable: true },
						featuredAt: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						scheduledAt: { type: 'string', nullable: true },
						dailyRank: { type: 'string', nullable: true },
						weeklyRank: { type: 'string', nullable: true },
						monthlyRank: { type: 'string', nullable: true },
						latestScore: { type: 'integer' },
						launchDayScore: { type: 'integer' },
						commentsCount: { type: 'integer' },
						hideVotesCount: { type: 'boolean' },
						pricingType: { type: 'string', nullable: true },
						thumbnailImageUuid: { type: 'string', nullable: true },
						shortenedUrl: {
							type: 'string',
							description:
								"Product Hunt's absolute short URL for the post, e.g. `https://www.producthunt.com/r/p/1162044`. It is not followed.",
						},
						topics: {
							type: 'array',
							description:
								'The topics on the post. A row of a list carries up to 10; a single post carries up to 20.',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									slug: { type: 'string' },
									name: { type: 'string' },
								},
							},
						},
						topicsTotalCount: {
							type: 'integer',
							nullable: true,
							description:
								'How many topics the post has; null when the answer did not include a count.',
						},
						product: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string' },
								slug: { type: 'string' },
								name: { type: 'string' },
							},
						},
						description: {
							type: 'string',
							nullable: true,
							description:
								"The post's description, as plain text; links are kept as `text (url)`.",
						},
						isArchived: { type: 'boolean', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						productState: { type: 'string', nullable: true },
						launchState: { type: 'string', nullable: true },
						primaryLink: {
							type: 'object',
							nullable: true,
							properties: { url: { type: 'string', nullable: true } },
						},
						hunter: { $ref: 'productHunt.Hunter', nullable: true },
						makers: {
							type: 'array',
							nullable: true,
							items: { $ref: 'productHunt.Hunter' },
						},
						media: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									imageUuid: { type: 'string', nullable: true },
									mediaType: { type: 'string', nullable: true },
									videoUrl: { type: 'string', nullable: true },
									platform: { type: 'string', nullable: true },
									videoId: { type: 'string', nullable: true },
								},
							},
						},
						links: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									redirectPath: {
										type: 'string',
										description:
											"Product Hunt's redirect path, as returned, e.g. `/r/6JUMUPF3NCHFPT`; it is not followed.",
									},
									storeName: { type: 'string', nullable: true },
									websiteName: { type: 'string', nullable: true },
									devices: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						badges: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									type: { type: 'string' },
									position: { type: 'integer', nullable: true },
									period: { type: 'string', nullable: true },
									date: { type: 'string', nullable: true },
								},
							},
						},
						redirectToProduct: {
							type: 'object',
							nullable: true,
							properties: { id: { type: 'string' }, slug: { type: 'string' } },
						},
						promo: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string', nullable: true },
								code: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'productHunt.getProduct': () => ({
		vendorId: 'product_hunt.product.get',
		method: 'GET',
		path: '/v1/product-hunt/products/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description: 'Product slug, e.g. `notion`; case does not matter.',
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
						'Whether the item was found. `not_found` means the item is not on Product Hunt, for example a topic that does not exist; it is still a completed lookup.',
				},
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						name: { type: 'string' },
						tagline: { type: 'string', nullable: true },
						description: {
							type: 'string',
							nullable: true,
							description:
								'Product description, as plain text; links are kept as `text (url)`.',
						},
						reviewsRating: {
							type: 'number',
							nullable: true,
							description:
								'Average review rating, 0 to 5; null when there are no reviews.',
						},
						reviewsCount: { type: 'integer' },
						founderReviewsCount: { type: 'integer', nullable: true },
						followersCount: { type: 'integer' },
						logoUuid: { type: 'string', nullable: true },
						websiteUrl: { type: 'string', nullable: true },
						websiteDomain: { type: 'string', nullable: true },
						isNoLongerOnline: { type: 'boolean' },
						isClaimed: { type: 'boolean', nullable: true },
						isTopProduct: { type: 'boolean', nullable: true },
						firstLaunch: { type: 'boolean', nullable: true },
						postsCount: { type: 'integer', nullable: true },
						categoriesCount: {
							type: 'integer',
							nullable: true,
							description:
								'How many categories the product has. The categories list can be shorter than this count.',
						},
						iosUrl: { type: 'string', nullable: true },
						androidUrl: { type: 'string', nullable: true },
						githubUrl: { type: 'string', nullable: true },
						twitterUrl: { type: 'string', nullable: true },
						facebookUrl: { type: 'string', nullable: true },
						instagramUrl: { type: 'string', nullable: true },
						linkedinUrl: { type: 'string', nullable: true },
						angellistUrl: { type: 'string', nullable: true },
						threadsUrl: { type: 'string', nullable: true },
						mediumUrl: { type: 'string', nullable: true },
						employeeSize: { type: 'string', nullable: true },
						fundingAmount: { type: 'string', nullable: true },
						wasInYCombinator: { type: 'boolean', nullable: true },
						categories: {
							type: 'array',
							nullable: true,
							description:
								'Categories the product belongs to. Can be shorter than `categoriesCount`.',
							items: {
								type: 'object',
								properties: {
									slug: { type: 'string' },
									name: { type: 'string' },
									path: { type: 'string' },
								},
							},
						},
						alternatives: {
							type: 'object',
							nullable: true,
							properties: {
								totalCount: { type: 'integer' },
								products: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											id: { type: 'string' },
											slug: { type: 'string' },
											name: { type: 'string' },
											tagline: { type: 'string', nullable: true },
											reviewsRating: { type: 'number', nullable: true },
											reviewsCount: { type: 'integer' },
										},
									},
								},
							},
						},
						proConTags: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									type: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						latestLaunch: {
							type: 'object',
							nullable: true,
							properties: { id: { type: 'string' }, slug: { type: 'string' } },
						},
					},
				},
			},
		},
	}),
	'productHunt.getTopic': () => ({
		vendorId: 'product_hunt.topic.get',
		method: 'GET',
		path: '/v1/product-hunt/topics/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description:
						'Topic slug, e.g. `artificial-intelligence`; case does not matter.',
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
						'Whether the item was found. `not_found` means the item is not on Product Hunt, for example a topic that does not exist; it is still a completed lookup.',
				},
				topic: { $ref: 'productHunt.Topic', nullable: true },
			},
		},
	}),
	'productHunt.getUser': () => ({
		vendorId: 'product_hunt.user.get',
		method: 'GET',
		path: '/v1/product-hunt/users/{username}',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'Product Hunt username, e.g. `rrhoover`.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item was found. `not_found` means the item is not on Product Hunt, for example a topic that does not exist; it is still a completed lookup.',
				},
				user: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						username: { type: 'string' },
						name: { type: 'string', nullable: true },
						headline: { type: 'string', nullable: true },
						about: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						followersCount: { type: 'integer' },
						followingsCount: { type: 'integer' },
						votesCount: { type: 'integer' },
						twitterUrl: { type: 'string', nullable: true },
						linkedInUrl: { type: 'string', nullable: true },
						isAccountVerified: { type: 'boolean' },
						canCrawl: {
							type: 'boolean',
							description:
								'Whether the profile allows indexing. Returned as data; it does not affect what this endpoint returns.',
						},
						madePosts: { $ref: 'productHunt.MadePost' },
						submittedPosts: { $ref: 'productHunt.MadePost' },
						votedPosts: { $ref: 'productHunt.MadePost' },
					},
				},
			},
		},
	}),
	'productHunt.listLaunches': () => ({
		vendorId: 'product_hunt.launches.list',
		method: 'GET',
		path: '/v1/product-hunt/launches',
		fields: [
			['today', 'query', 'today'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['week', 'query', 'week'],
			['day', 'query', 'day'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				today: {
					type: 'boolean',
					description:
						"Today's launches. Default when no date is given. Cannot be combined with a date.",
				},
				year: {
					type: 'integer',
					minimum: 2010,
					maximum: 2100,
					description: 'Year, 2010 to 2100.',
				},
				month: {
					type: 'integer',
					minimum: 1,
					maximum: 12,
					description: 'Month, 1 to 12.',
				},
				week: {
					type: 'integer',
					minimum: 1,
					maximum: 53,
					description: 'ISO week, 1 to 53.',
				},
				day: {
					type: 'integer',
					minimum: 1,
					maximum: 31,
					description: 'Day of the month, 1 to 31.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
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
						'Always `found` on success. A period with no launches is `found` with an empty list.',
				},
				order: {
					type: 'string',
					enum: ['DAILY_RANK', 'WEEKLY_RANK', 'MONTHLY_RANK', 'YEARLY_RANK'],
				},
				period: {
					anyOf: [
						{
							type: 'object',
							properties: {
								kind: {
									type: 'string',
									enum: ['today'],
									description:
										'The kind of period: `today`, `day`, `week`, `month` or `year`.',
								},
							},
						},
						{ $ref: 'productHunt.Period' },
						{ $ref: 'productHunt.Period2' },
						{ $ref: 'productHunt.Period3' },
						{ $ref: 'productHunt.Period4' },
					],
				},
				launches: { type: 'array', items: { $ref: 'productHunt.Launche' } },
				totalCount: {
					type: 'integer',
					description:
						'How many launches match the period. It can exceed the 5,000 rows any posts list can reach; check `page.truncated`.',
				},
				page: { $ref: 'productHunt.Page2' },
			},
		},
	}),
	'productHunt.listLeaderboard': () => ({
		vendorId: 'product_hunt.leaderboard.list',
		method: 'GET',
		path: '/v1/product-hunt/leaderboard',
		fields: [
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['week', 'query', 'week'],
			['day', 'query', 'day'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				year: {
					type: 'integer',
					minimum: 2010,
					maximum: 2100,
					description: 'Year, 2010 to 2100.',
				},
				month: {
					type: 'integer',
					minimum: 1,
					maximum: 12,
					description: 'Month, 1 to 12.',
				},
				week: {
					type: 'integer',
					minimum: 1,
					maximum: 53,
					description: 'ISO week, 1 to 53.',
				},
				day: {
					type: 'integer',
					minimum: 1,
					maximum: 31,
					description: 'Day of the month, 1 to 31.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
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
						'Always `found` on success. A period with no ranked posts is `found` with an empty list.',
				},
				order: {
					type: 'string',
					enum: ['DAILY_RANK', 'WEEKLY_RANK', 'MONTHLY_RANK', 'YEARLY_RANK'],
				},
				period: {
					anyOf: [
						{
							type: 'object',
							properties: {
								kind: {
									type: 'string',
									enum: ['today'],
									description:
										'The kind of period: `today`, `day`, `week`, `month` or `year`.',
								},
							},
						},
						{ $ref: 'productHunt.Period' },
						{ $ref: 'productHunt.Period2' },
						{ $ref: 'productHunt.Period3' },
						{ $ref: 'productHunt.Period4' },
					],
				},
				posts: { type: 'array', items: { $ref: 'productHunt.Launche' } },
				totalCount: {
					type: 'integer',
					description:
						'How many posts the period ranks. It can exceed the 5,000 rows any posts list can reach; check `page.truncated`.',
				},
				page: { $ref: 'productHunt.Page2' },
			},
		},
	}),
	'productHunt.listPostComments': () => ({
		vendorId: 'product_hunt.post.comments.list',
		method: 'GET',
		path: '/v1/product-hunt/posts/{slug}/comments',
		fields: [
			['slug', 'path', 'slug'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description: 'Post slug, e.g. `teamily-ai`; case does not matter.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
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
						'`not_found` when no public post has that slug. A post with no comments is `found` with an empty list.',
				},
				postSlug: { type: 'string' },
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							bodyText: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							votesCount: { type: 'integer' },
							user: {
								type: 'object',
								nullable: true,
								properties: {
									username: { type: 'string' },
									name: { type: 'string', nullable: true },
								},
							},
							repliesCount: { type: 'integer' },
							repliesHasMore: {
								type: 'boolean',
								description:
									'Whether the thread has more replies than the 20 returned here.',
							},
							replies: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										bodyText: { type: 'string', nullable: true },
										createdAt: { type: 'string', nullable: true },
										votesCount: { type: 'integer' },
										user: {
											type: 'object',
											nullable: true,
											properties: {
												username: { type: 'string' },
												name: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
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
				totalCount: {
					type: 'integer',
					description:
						'Top-level comment threads on the post. Replies are nested in each thread and are not counted here.',
				},
				page: { $ref: 'productHunt.Page' },
			},
		},
	}),
	'productHunt.listPosts': () => ({
		vendorId: 'product_hunt.posts.list',
		method: 'GET',
		path: '/v1/product-hunt/posts',
		fields: [['topic', 'query', 'topic']],
		input: {
			type: 'object',
			properties: {
				topic: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					description:
						'Topic slug to filter the most-active list by, e.g. `artificial-intelligence`; case does not matter. Unknown values return `not_found`. Omit for the list across all topics.',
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
						'`not_found` when the topic does not exist. A valid topic with no posts is `found` with an empty list.',
				},
				topic: {
					type: 'string',
					nullable: true,
					description:
						'The topic that was asked for, echoed; null when no topic filter was given.',
				},
				posts: {
					type: 'array',
					description:
						"Product Hunt's current most-active public posts for the topic. This is not a chronological or leaderboard list; Product Hunt does not document its ordering.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							tagline: { type: 'string', nullable: true },
							url: { type: 'string' },
							productSlug: { type: 'string' },
							author: {
								type: 'object',
								description:
									'The author the list names. It has no username or profile URL.',
								properties: { name: { type: 'string', nullable: true } },
							},
							publishedAt: { type: 'string', nullable: true },
							lastActivityAt: {
								type: 'string',
								nullable: true,
								description:
									'When the post last saw activity, in UTC. Product Hunt does not define what counts as activity.',
							},
							websiteRedirectUrl: {
								type: 'string',
								nullable: true,
								description:
									"Product Hunt's redirect to the maker's website, as text; it is not followed.",
							},
						},
					},
				},
				page: {
					$ref: 'productHunt.Page',
					description:
						'The current most-active list has no paging: `hasMore` is false and `nextCursor` null.',
				},
			},
		},
	}),
	'productHunt.listProductReviews': () => ({
		vendorId: 'product_hunt.product.reviews.list',
		method: 'GET',
		path: '/v1/product-hunt/products/{slug}/reviews',
		fields: [
			['slug', 'path', 'slug'],
			['order', 'query', 'order'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description: 'Product slug, e.g. `notion`; case does not matter.',
				},
				order: {
					type: 'string',
					enum: [
						'customers',
						'highest_rated',
						'informative',
						'latest_launch',
						'lowest_rated',
						'newest',
						'oldest',
					],
					description:
						'How to order reviews: `newest` (default), `oldest`, by rating, or by kind.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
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
						'`not_found` when no public product has that slug. A product with no reviews is `found` with an empty list.',
				},
				productSlug: { type: 'string' },
				order: {
					type: 'string',
					enum: [
						'customers',
						'highest_rated',
						'informative',
						'latest_launch',
						'lowest_rated',
						'newest',
						'oldest',
					],
				},
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							overallRating: { type: 'number' },
							overallExperience: { type: 'string', nullable: true },
							easeOfUseRating: { type: 'number', nullable: true },
							customizationRating: { type: 'number', nullable: true },
							reliabilityRating: { type: 'number', nullable: true },
							valueForMoneyRating: { type: 'number', nullable: true },
							positiveFeedback: { type: 'string', nullable: true },
							negativeFeedback: { type: 'string', nullable: true },
							alternativesFeedback: { type: 'string', nullable: true },
							reviewType: { type: 'string' },
							origin: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							selectedPros: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										count: { type: 'integer' },
									},
								},
							},
							selectedCons: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										count: { type: 'integer' },
									},
								},
							},
							questionAnswers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										answer: { type: 'string' },
										question: {
											type: 'object',
											properties: { question: { type: 'string' } },
										},
									},
								},
							},
							alternativeProducts: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										slug: { type: 'string' },
										name: { type: 'string' },
									},
								},
							},
							fromPost: {
								type: 'object',
								nullable: true,
								properties: { slug: { type: 'string' } },
							},
							user: {
								type: 'object',
								nullable: true,
								properties: {
									username: { type: 'string' },
									name: { type: 'string', nullable: true },
									headline: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				totalCount: { type: 'integer' },
				page: { $ref: 'productHunt.Page' },
			},
		},
	}),
	'productHunt.listTopicPosts': () => ({
		vendorId: 'product_hunt.topic.posts.list',
		method: 'GET',
		path: '/v1/product-hunt/topics/{slug}/posts',
		fields: [
			['slug', 'path', 'slug'],
			['order', 'query', 'order'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description:
						'Topic slug, e.g. `artificial-intelligence`; case does not matter.',
				},
				order: {
					type: 'string',
					enum: [
						'DAILY_RANK',
						'WEEKLY_RANK',
						'MONTHLY_RANK',
						'YEARLY_RANK',
						'SCORE',
						'VOTES',
					],
					description:
						'How to order the posts: `VOTES` (default), `SCORE`, or one of the rank orders.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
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
						'`not_found` when no public topic has that slug (checked with the topic lookup when the list is empty). A topic with no posts is `found` with an empty list.',
				},
				topic: { type: 'string' },
				order: { type: 'string', nullable: true },
				posts: { type: 'array', items: { $ref: 'productHunt.Launche' } },
				totalCount: {
					type: 'integer',
					description:
						'How many posts the topic has. It can exceed the 5,000 rows any posts list can reach; check `page.truncated`.',
				},
				page: { $ref: 'productHunt.Page2' },
			},
		},
	}),
	'productHunt.listTopics': () => ({
		vendorId: 'product_hunt.topics.list',
		method: 'GET',
		path: '/v1/product-hunt/topics',
		fields: [['cursor', 'query', 'cursor']],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				topics: {
					type: 'array',
					description:
						'The topics on this page, each with its description and followers.',
					items: { $ref: 'productHunt.Topic' },
				},
				totalCount: { type: 'integer' },
				page: { $ref: 'productHunt.Page' },
			},
		},
	}),
	'productHunt.listUserPosts': () => ({
		vendorId: 'product_hunt.user.posts.list',
		method: 'GET',
		path: '/v1/product-hunt/users/{username}/posts',
		fields: [
			['username', 'path', 'username'],
			['kind', 'query', 'kind'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'Product Hunt username, e.g. `rrhoover`.',
				},
				kind: {
					type: 'string',
					enum: ['made', 'submitted', 'voted'],
					description: 'Which list to page: `made`, `submitted` or `voted`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
				},
			},
			required: ['kind', 'username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				username: { type: 'string' },
				kind: { type: 'string', enum: ['made', 'submitted', 'voted'] },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							slug: { type: 'string' },
							name: { type: 'string' },
						},
					},
				},
				totalCount: { type: 'integer' },
				page: { $ref: 'productHunt.Page' },
			},
		},
	}),
	'productHunt.search': () => ({
		vendorId: 'product_hunt.search.list',
		method: 'GET',
		path: '/v1/product-hunt/search',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					description: 'What to search for, e.g. `notion` or `ai agents`.',
				},
				type: {
					type: 'string',
					enum: ['all', 'product', 'user', 'post', 'topic', 'category'],
					description:
						'What to search: `all` (default), `product`, `user`, `post`, `topic` or `category`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same endpoint and filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				type: {
					type: 'string',
					enum: ['all', 'product', 'user', 'post', 'topic', 'category'],
				},
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: {
								type: 'string',
								description:
									'Kind of result: `Product`, `User`, `Post`, `Topic` or `ProductCategory`.',
							},
							id: { type: 'string', nullable: true },
							slug: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							tagline: { type: 'string', nullable: true },
							username: { type: 'string', nullable: true },
							headline: { type: 'string', nullable: true },
							followersCount: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							reviewsRating: { type: 'number', nullable: true },
							reviewsCount: { type: 'integer' },
							isNoLongerOnline: { type: 'boolean' },
						},
					},
				},
				totalCount: {
					type: 'integer',
					description:
						'How many results Product Hunt counts. Product Hunt caps a mixed search at 1,000.',
				},
				page: { $ref: 'productHunt.Page' },
			},
		},
	}),
};
export const productHuntDefinitions: Record<string, () => unknown> = {
	'productHunt.Hunter': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			username: { type: 'string' },
			name: { type: 'string', nullable: true },
			headline: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'productHunt.Launche': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string' },
			name: { type: 'string' },
			tagline: { type: 'string', nullable: true },
			featuredAt: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			scheduledAt: { type: 'string', nullable: true },
			dailyRank: { type: 'string', nullable: true },
			weeklyRank: { type: 'string', nullable: true },
			monthlyRank: { type: 'string', nullable: true },
			latestScore: { type: 'integer' },
			launchDayScore: { type: 'integer' },
			commentsCount: { type: 'integer' },
			hideVotesCount: { type: 'boolean' },
			pricingType: { type: 'string', nullable: true },
			thumbnailImageUuid: { type: 'string', nullable: true },
			shortenedUrl: {
				type: 'string',
				description:
					"Product Hunt's absolute short URL for the post, e.g. `https://www.producthunt.com/r/p/1162044`. It is not followed.",
			},
			topics: {
				type: 'array',
				description:
					'The topics on the post. A row of a list carries up to 10; a single post carries up to 20.',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						name: { type: 'string' },
					},
				},
			},
			topicsTotalCount: {
				type: 'integer',
				nullable: true,
				description:
					'How many topics the post has; null when the answer did not include a count.',
			},
			product: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					slug: { type: 'string' },
					name: { type: 'string' },
				},
			},
		},
	}),
	'productHunt.MadePost': () => ({
		type: 'object',
		properties: {
			totalCount: { type: 'integer' },
			posts: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						name: { type: 'string' },
					},
				},
			},
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor for the next page of this list; pass it to `/v1/product-hunt/users/{username}/posts` with the same `kind`.',
			},
		},
	}),
	'productHunt.Page': () => ({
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
	'productHunt.Page2': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more pages exist; null on the last page.',
			},
			truncated: {
				type: 'boolean',
				description:
					'True when more rows exist past the first 5,000, the most any posts list can reach. The list stops here even though `totalCount` is larger.',
			},
		},
	}),
	'productHunt.Period': () => ({
		type: 'object',
		properties: {
			kind: {
				type: 'string',
				enum: ['day'],
				description:
					'The kind of period: `today`, `day`, `week`, `month` or `year`.',
			},
			year: { type: 'integer' },
			month: { type: 'integer' },
			day: { type: 'integer' },
		},
	}),
	'productHunt.Period2': () => ({
		type: 'object',
		properties: {
			kind: {
				type: 'string',
				enum: ['week'],
				description:
					'The kind of period: `today`, `day`, `week`, `month` or `year`.',
			},
			year: { type: 'integer' },
			week: { type: 'integer' },
		},
	}),
	'productHunt.Period3': () => ({
		type: 'object',
		properties: {
			kind: {
				type: 'string',
				enum: ['month'],
				description:
					'The kind of period: `today`, `day`, `week`, `month` or `year`.',
			},
			year: { type: 'integer' },
			month: { type: 'integer' },
		},
	}),
	'productHunt.Period4': () => ({
		type: 'object',
		properties: {
			kind: {
				type: 'string',
				enum: ['year'],
				description:
					'The kind of period: `today`, `day`, `week`, `month` or `year`.',
			},
			year: { type: 'integer' },
		},
	}),
	'productHunt.Topic': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string' },
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
			followersCount: { type: 'integer', nullable: true },
		},
	}),
};
