// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const koFiOperations: Record<string, () => unknown> = {
	'koFi.getAlbum': () => ({
		vendorId: 'ko_fi.album.get',
		method: 'GET',
		path: '/v1/ko-fi/albums/{slug}',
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
					maxLength: 200,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Album slug from `/album/{slug}`, e.g. `Belle-Cards-Y8Y616PKXL`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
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
				album: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						title: { type: 'string', nullable: true },
						url: { type: 'string' },
						items: {
							type: 'array',
							description:
								'Gallery tiles in the album, 15 a page; empty when the album has no public items.',
							items: { $ref: 'koFi.Item' },
						},
					},
				},
				page: { $ref: 'koFi.Page' },
			},
		},
	}),
	'koFi.getGalleryItem': () => ({
		vendorId: 'ko_fi.gallery.item.get',
		method: 'GET',
		path: '/v1/ko-fi/gallery-items/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 32,
							pattern: '^[A-Za-z0-9]+$',
						},
						{ type: 'integer' },
					],
					description:
						'Gallery item id, e.g. `IN3G429XO7C` from `https://ko-fi.com/i/{id}`.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				item: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						owner: {
							type: 'object',
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
							},
						},
						postedAtRelative: {
							type: 'string',
							nullable: true,
							description:
								'Relative time as Ko-fi displays it; gallery items have no absolute date.',
						},
						images: {
							type: 'array',
							description:
								'Images in the item; empty for a restricted item, which shows a placeholder instead.',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									highResUrl: { type: 'string', nullable: true },
									alt: { type: 'string', nullable: true },
								},
							},
						},
						access: {
							type: 'string',
							enum: ['public', 'restricted'],
							description:
								'`restricted` when the item is locked and only a placeholder is public.',
						},
						likes: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'koFi.getPost': () => ({
		vendorId: 'ko_fi.post.get',
		method: 'GET',
		path: '/v1/ko-fi/posts/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Post slug from the post URL, e.g. `Shipping-profiles-digital-variants-and-more-D0K429XOFY`.',
				},
			},
			required: ['slug'],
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
						slug: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string', nullable: true },
						author: {
							type: 'object',
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
								handle: { type: 'string', nullable: true },
							},
						},
						postedAt: {
							type: 'string',
							nullable: true,
							description:
								'Publication date as ISO 8601 UTC at midnight (Ko-fi publishes a date, no time). The year is inferred when Ko-fi omits it.',
						},
						bodyHtml: { type: 'string', nullable: true },
						bodyText: { type: 'string', nullable: true },
						image: {
							type: 'object',
							nullable: true,
							properties: {
								url: { type: 'string' },
								alt: { type: 'string', nullable: true },
							},
						},
						tags: { type: 'array', items: { type: 'string' } },
						access: {
							type: 'string',
							enum: ['public', 'restricted'],
							description:
								'`restricted` when the body is a supporter/member-only placeholder.',
						},
						embeds: {
							type: 'integer',
							description:
								'Number of embedded iframes, videos and audio players in the body.',
						},
						likes: { type: 'integer', nullable: true },
						commentCount: {
							type: 'integer',
							nullable: true,
							description:
								'Comment total for the post; null when the post does not carry it. Use the comments endpoint for the count.',
						},
					},
				},
			},
		},
	}),
	'koFi.getProfile': () => ({
		vendorId: 'ko_fi.profile.get',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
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
						id: { type: 'string' },
						handle: {
							type: 'string',
							nullable: true,
							description:
								"Canonical handle from the profile's canonical URL; null when not published.",
						},
						name: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						isGold: { type: 'boolean' },
						followers: {
							type: 'object',
							nullable: true,
							description:
								'The follower/supporter count in the profile header; null when not shown.',
							properties: {
								kind: { type: 'string', enum: ['followers', 'supporters'] },
								count: {
									type: 'integer',
									nullable: true,
									description:
										'Displayed count; null when Ko-fi shows only a label or a link.',
								},
								approximate: {
									type: 'boolean',
									description:
										'True when Ko-fi rounds the count (e.g. `2.8M Followers`), so `count` is approximate.',
								},
							},
						},
						pageMode: {
							type: 'string',
							nullable: true,
							enum: [
								'tip',
								'membership',
								'shop',
								'commissions',
								'supporter',
								null,
							],
						},
						bio: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						socials: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									platform: {
										type: 'string',
										nullable: true,
										description:
											'Platform id, e.g. `INSTAGRAM`, `X`, `TUMBLR`; null for a custom link.',
									},
									url: { type: 'string' },
									label: { type: 'string', nullable: true },
								},
							},
						},
						tags: { type: 'array', items: { type: 'string' } },
						goal: {
							type: 'object',
							nullable: true,
							properties: {
								title: { type: 'string', nullable: true },
								percent: {
									type: 'number',
									nullable: true,
									description:
										'Percent of the goal reached, as Ko-fi displays it. Ko-fi never publishes the amount.',
								},
								description: { type: 'string', nullable: true },
							},
						},
						badges: { type: 'array', items: { type: 'string' } },
						commissions: {
							type: 'object',
							nullable: true,
							description:
								'Commission widget summary; null when the page has no commission widget.',
							properties: {
								slotsText: { type: 'string', nullable: true },
								slotsLeft: {
									type: 'integer',
									nullable: true,
									description:
										"The number in the creator's `N slots left` line; it is the creator's text, not a live availability check.",
								},
							},
						},
						support: {
							type: 'object',
							nullable: true,
							description:
								'The embedded checkout/support model; null for a supporter account or a creator who cannot receive support.',
							properties: {
								currency: {
									type: 'string',
									nullable: true,
									description:
										'Currency code from the checkout model, e.g. `USD`, `EUR`, `GBP`.',
								},
								itemName: {
									type: 'string',
									nullable: true,
									description:
										"The creator's own wording for a unit of support, e.g. `Coffee`, `Ramen`.",
								},
								actionLabel: { type: 'string', nullable: true },
								unitAmount: { type: 'number', nullable: true },
								minimumAmount: { type: 'number', nullable: true },
								suggestedAmounts: {
									type: 'array',
									description:
										'Suggested one-off amounts; empty when the page suggests none.',
									items: { type: 'number' },
								},
								recurring: { type: 'boolean', nullable: true },
								discordRewards: { type: 'boolean', nullable: true },
								discordRewardsSubscribersOnly: {
									type: 'boolean',
									nullable: true,
								},
							},
						},
						membership: {
							$ref: 'koFi.Membership',
							nullable: true,
							description:
								'Membership benefit counts from the checkout model; null when there is no model.',
						},
						og: {
							type: 'object',
							properties: {
								title: { type: 'string', nullable: true },
								description: { type: 'string', nullable: true },
								imageUrl: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'koFi.getShopItem': () => ({
		vendorId: 'ko_fi.shop.item.get',
		method: 'GET',
		path: '/v1/ko-fi/shop-items/{alias}',
		fields: [['alias', 'path', 'alias']],
		input: {
			type: 'object',
			properties: {
				alias: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Shop item alias from `https://ko-fi.com/s/{alias}`.',
				},
			},
			required: ['alias'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				item: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						alias: { type: 'string' },
						url: { type: 'string' },
						name: { type: 'string' },
						description: { type: 'string', nullable: true },
						price: { type: 'number', nullable: true },
						currency: { type: 'string', nullable: true },
						images: { type: 'array', items: { type: 'string' } },
						payWhatYouWant: { type: 'boolean' },
						soldOut: { type: 'boolean' },
						soldText: { type: 'string', nullable: true },
						stockText: { type: 'string', nullable: true },
						stockRemaining: { type: 'integer', nullable: true },
						unlocksContent: { type: 'boolean' },
						maxQuantity: { type: 'integer', nullable: true },
						shipsTo: {
							type: 'array',
							description:
								'Published destinations; empty when the item lists only a worldwide fee or no destinations.',
							items: { type: 'string' },
						},
						shippingFees: {
							type: 'array',
							description:
								"Published shipping fees with the item's default destination first, then any additional rows; empty when no fee is published.",
							items: {
								type: 'object',
								properties: {
									country: { type: 'string' },
									fee: { type: 'number' },
								},
							},
						},
						categories: { type: 'array', items: { type: 'integer' } },
						discountPercent: { type: 'number', nullable: true },
						contents: { type: 'array', items: { type: 'string' } },
						variations: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									order: { type: 'integer', nullable: true },
									itemsAvailable: { type: 'integer', nullable: true },
									costNormalized: { type: 'number', nullable: true },
									previewIndex: { type: 'integer', nullable: true },
								},
							},
						},
						seller: {
							type: 'object',
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'koFi.listAlbums': () => ({
		vendorId: 'ko_fi.profile.albums.list',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}/albums',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				id: { type: 'string', nullable: true },
				handle: { type: 'string', nullable: true },
				name: { type: 'string', nullable: true },
				albums: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							slug: { type: 'string' },
							title: { type: 'string', nullable: true },
							coverUrl: { type: 'string', nullable: true },
							url: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'koFi.listComments': () => ({
		vendorId: 'ko_fi.post.comments.list',
		method: 'GET',
		path: '/v1/ko-fi/posts/{slug}/comments',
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
					maxLength: 200,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Post slug from the post URL, e.g. `Shipping-profiles-digital-variants-and-more-D0K429XOFY`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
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
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				slug: { type: 'string' },
				comments: {
					type: 'array',
					description:
						'Top-level comments in page order; empty when the post has none.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							author: { $ref: 'koFi.Author' },
							postedAt: { type: 'string', nullable: true },
							likes: { type: 'integer', nullable: true },
							parentId: { type: 'string', nullable: true },
							replyTo: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									id: { type: 'string', nullable: true },
								},
							},
							replies: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										text: { type: 'string' },
										author: { $ref: 'koFi.Author' },
										postedAt: { type: 'string', nullable: true },
										likes: { type: 'integer', nullable: true },
										parentId: { type: 'string', nullable: true },
										replyTo: {
											type: 'object',
											nullable: true,
											properties: {
												name: { type: 'string', nullable: true },
												id: { type: 'string', nullable: true },
											},
										},
										replies: { type: 'array', items: { nullable: true } },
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
				page: { $ref: 'koFi.Page' },
			},
		},
	}),
	'koFi.listCommissions': () => ({
		vendorId: 'ko_fi.profile.commissions.list',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}/commissions',
		fields: [
			['handle', 'path', 'handle'],
			['query', 'query', 'query'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Search term within the commissions.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 500,
					description:
						'Zero-based page index. Advance with `page.nextPage` when `hasMore` is true.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description: 'Items per page, 1 to 20. Default: 6.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				id: { type: 'string', nullable: true },
				handle: { type: 'string', nullable: true },
				name: { type: 'string', nullable: true },
				currency: { type: 'string', nullable: true },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							alias: { type: 'string' },
							url: { type: 'string' },
							name: { type: 'string', nullable: true },
							descriptionPreview: { type: 'string', nullable: true },
							price: { type: 'number', nullable: true },
							currency: { type: 'string', nullable: true },
							images: { type: 'array', items: { type: 'string' } },
							soldOut: { type: 'boolean' },
							stockRemaining: {
								type: 'integer',
								nullable: true,
								description:
									'Remaining stock when limited; null when unlimited or unknown.',
							},
							soldCount: { type: 'integer', nullable: true },
							payWhatYouWant: { type: 'boolean' },
							requiresShipping: { type: 'boolean' },
							access: {
								type: 'string',
								enum: ['public', 'members', 'supporters'],
							},
							discountPercent: { type: 'number', nullable: true },
							categoryIds: { type: 'array', items: { type: 'integer' } },
							addOns: { type: 'boolean' },
							previews: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										displayUrl: { type: 'string', nullable: true },
										thumbnailUrl: { type: 'string', nullable: true },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
							requiredTiers: {
								type: 'array',
								nullable: true,
								description:
									'Membership tiers the commission requires, as raw objects; null when none. Their inner shape is undocumented.',
								items: { type: 'object', additionalProperties: true },
							},
							waitlist: { type: 'boolean' },
							open: {
								type: 'boolean',
								description:
									'Whether the commission is available now: not sold out and not a waitlist.',
							},
						},
					},
				},
				page: { $ref: 'koFi.Page' },
			},
		},
	}),
	'koFi.listGallery': () => ({
		vendorId: 'ko_fi.profile.gallery.list',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}/gallery',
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
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				id: { type: 'string', nullable: true },
				handle: { type: 'string', nullable: true },
				name: { type: 'string', nullable: true },
				items: {
					type: 'array',
					description:
						'Gallery tiles; empty when the gallery is empty or the page is past the end.',
					items: { $ref: 'koFi.Item' },
				},
				page: { $ref: 'koFi.Page' },
			},
		},
	}),
	'koFi.listPosts': () => ({
		vendorId: 'ko_fi.profile.posts.list',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['type', 'query', 'type'],
			['access', 'query', 'access'],
			['tag', 'query', 'tag'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
				},
				type: {
					type: 'string',
					enum: ['updates', 'posts', 'images', 'videos', 'audio', 'polls'],
					description:
						'Only items of this kind: `updates`, `posts`, `images`, `videos`, `audio` or `polls`.',
				},
				access: {
					type: 'string',
					enum: ['public', 'supporters', 'members'],
					description:
						'Only items the creator set to this exact audience: `public`, `supporters` or `members`. `supporters` does not include `members` items.',
				},
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Only posts tagged with this tag, e.g. `build`. Letters, digits, underscores and hyphens only.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 500,
					description:
						'Zero-based page index; 12 posts a page. Advance with `page.nextPage` when `hasMore` is true.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				id: { type: 'string', nullable: true },
				handle: { type: 'string', nullable: true },
				name: { type: 'string', nullable: true },
				posts: {
					type: 'array',
					description:
						'Feed items in page order; empty when the page is past the end.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							type: {
								type: 'string',
								enum: ['post', 'image', 'message', 'poll'],
							},
							pinned: { type: 'boolean' },
							relativeTime: {
								type: 'string',
								nullable: true,
								description:
									'Relative time as Ko-fi displays it, e.g. `2 days ago`; feed items have no absolute date.',
							},
							title: { type: 'string', nullable: true },
							excerpt: { type: 'string', nullable: true },
							url: {
								type: 'string',
								nullable: true,
								description:
									'Absolute link to the post, image or poll; null for a message.',
							},
							slug: { type: 'string', nullable: true },
							galleryItemId: { type: 'string', nullable: true },
							image: {
								type: 'object',
								nullable: true,
								properties: {
									url: { type: 'string' },
									alt: { type: 'string', nullable: true },
								},
							},
							likes: { type: 'integer', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							access: {
								type: 'string',
								nullable: true,
								enum: ['supporters', 'members', null],
								description:
									'`members` or `supporters` when the feed shows a lock marker; null when it does not. A public item is never labelled `public`.',
							},
						},
					},
				},
				page: { $ref: 'koFi.Page' },
			},
		},
	}),
	'koFi.listShopItems': () => ({
		vendorId: 'ko_fi.profile.shop.items.list',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}/shop',
		fields: [
			['handle', 'path', 'handle'],
			['category', 'query', 'category'],
			['query', 'query', 'query'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
				},
				category: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					description:
						'Only items in this shop category id (from `categoryIds`).',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Search term within the shop.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 500,
					description:
						'Zero-based page index. Default: 0. Advance with `page.nextPage` when `hasMore` is true.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description: 'Items per page, 1 to 20. Default: 12.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				id: { type: 'string', nullable: true },
				handle: { type: 'string', nullable: true },
				name: { type: 'string', nullable: true },
				currency: { type: 'string', nullable: true },
				items: {
					type: 'array',
					description:
						'Shop items; empty when the creator has no shop or the page is past the end.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							alias: { type: 'string' },
							url: { type: 'string' },
							name: { type: 'string', nullable: true },
							descriptionPreview: { type: 'string', nullable: true },
							price: { type: 'number', nullable: true },
							currency: { type: 'string', nullable: true },
							images: { type: 'array', items: { type: 'string' } },
							soldOut: { type: 'boolean' },
							stockRemaining: {
								type: 'integer',
								nullable: true,
								description:
									'Remaining stock when limited; null when unlimited or unknown.',
							},
							soldCount: { type: 'integer', nullable: true },
							payWhatYouWant: { type: 'boolean' },
							requiresShipping: { type: 'boolean' },
							access: {
								type: 'string',
								enum: ['public', 'members', 'supporters'],
							},
							discountPercent: { type: 'number', nullable: true },
							categoryIds: { type: 'array', items: { type: 'integer' } },
						},
					},
				},
				page: { $ref: 'koFi.Page' },
			},
		},
	}),
	'koFi.listSupporters': () => ({
		vendorId: 'ko_fi.profile.supporters.list',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}/supporters',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				id: { type: 'string', nullable: true },
				handle: { type: 'string', nullable: true },
				name: { type: 'string', nullable: true },
				supporters: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							rank: {
								type: 'integer',
								description:
									'Rank: 1 gold, 2 silver, 3 bronze; 4 to 10 are leaderboard positions.',
							},
						},
					},
				},
			},
		},
	}),
	'koFi.listTiers': () => ({
		vendorId: 'ko_fi.profile.tiers.list',
		method: 'GET',
		path: '/v1/ko-fi/profiles/{handle}/tiers',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"A creator's Ko-fi handle (e.g. `ligianunes`) or page id (e.g. `A644275F`). Case-insensitive.",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				id: { type: 'string', nullable: true },
				handle: { type: 'string', nullable: true },
				name: { type: 'string', nullable: true },
				currency: { type: 'string', nullable: true },
				membership: {
					$ref: 'koFi.Membership',
					nullable: true,
					description:
						'Membership benefit counts from the checkout model; null when there is no model.',
				},
				tiers: {
					type: 'array',
					description:
						'Membership tiers in page order; empty when the creator has none.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							pricePerMonth: { type: 'number', nullable: true },
							description: { type: 'string', nullable: true },
							benefits: { type: 'array', items: { type: 'string' } },
							spotsAvailable: { type: 'integer', nullable: true },
							images: { type: 'array', items: { type: 'string' } },
							activeMembers: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
};
export const koFiDefinitions: Record<string, () => unknown> = {
	'koFi.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'koFi.Item': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string', nullable: true },
			image: {
				type: 'object',
				nullable: true,
				description:
					'Tile image; null for a locked tile, which shows only a placeholder.',
				properties: {
					url: { type: 'string' },
					alt: { type: 'string', nullable: true },
				},
			},
			access: { type: 'string', enum: ['public', 'restricted'] },
			imageCount: {
				type: 'integer',
				description:
					'Number of images in the item; 1 when the tile has no multi-image badge.',
			},
		},
	}),
	'koFi.Membership': () => ({
		type: 'object',
		properties: {
			unlockable: {
				type: 'object',
				description:
					'Monthly benefits a membership unlocks, as counted by the profile.',
				properties: {
					posts: { type: 'integer' },
					galleryItems: { type: 'integer' },
					shopItems: { type: 'integer' },
					commissions: { type: 'integer' },
					discounts: { type: 'integer' },
					polls: { type: 'integer' },
				},
			},
		},
	}),
	'koFi.Page': () => ({
		type: 'object',
		properties: {
			page: {
				type: 'integer',
				nullable: true,
				description:
					'Zero-based page index for a numbered list; null for offset lists.',
			},
			start: {
				type: 'integer',
				nullable: true,
				description:
					'Offset of this page for an offset list; null for numbered lists.',
			},
			returned: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page index for a numbered list; null when there is none.',
			},
			nextCursor: { type: 'string', nullable: true },
			total: {
				type: 'integer',
				nullable: true,
				description:
					'Total rows when Ko-fi publishes one (comments: all comments including replies); otherwise null.',
			},
		},
	}),
};
