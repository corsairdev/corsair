// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const tiktokOperations: Record<string, () => unknown> = {
	'tiktok.getAdLibraryAd': () => ({
		vendorId: 'tiktok.adLibrary.ad.get',
		method: 'GET',
		path: '/v1/tiktok/ad-library/ads',
		fields: [
			['adId', 'query', 'adId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				adId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'TikTok Ad Library or Top Ads ad id.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public TikTok Ad Library or Top Ads detail URL for the ad.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				ad: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						title: { type: 'string', nullable: true },
						brandName: { type: 'string', nullable: true },
						cost: { type: 'number', nullable: true },
						ctr: { type: 'number', nullable: true },
						likeCount: { type: 'integer', nullable: true },
						industryKey: { type: 'string', nullable: true },
						objective: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						firstShownAt: {
							type: 'string',
							nullable: true,
							description:
								'ISO-8601 timestamp for when the ad was first shown, when available.',
						},
						lastShownAt: {
							type: 'string',
							nullable: true,
							description:
								'ISO-8601 timestamp for when the ad was last shown, when available.',
						},
						estimatedAudience: { type: 'string', nullable: true },
						video: { $ref: 'tiktok.Video', nullable: true },
						advertiserAccount: {
							type: 'object',
							nullable: true,
							description:
								'The TikTok account that ran the ad, when the Ad Library names one; null for ads run without a linked account.',
							properties: {
								platformUserId: {
									type: 'string',
									nullable: true,
									description:
										'Numeric TikTok user id of the account, read from its profile link.',
								},
								handle: { type: 'string', nullable: true },
								displayName: { type: 'string', nullable: true },
								avatarUrl: { type: 'string', nullable: true },
								followerCountText: {
									type: 'string',
									nullable: true,
									description:
										'Follower count as the Ad Library shows it, rounded (for example "221.3K").',
								},
								profileUrl: { type: 'string', nullable: true },
								accountType: {
									type: 'string',
									nullable: true,
									description:
										'Account type code TikTok reports (for example "BLUEV_BA"), when known.',
								},
							},
						},
						commentCount: { type: 'integer', nullable: true },
						shareCount: { type: 'integer', nullable: true },
						impressionsByCountry: {
							type: 'object',
							nullable: true,
							description:
								"Delivered ad reach by country, age range and gender. The advertiser's targeting settings are in targeting. The age and gender breakdown exists only for ads delivered in the EU. Null when delivery data is unavailable.",
							properties: {
								totalCountries: { type: 'integer' },
								totalImpressions: {
									type: 'string',
									description:
										"TikTok's reported impression band or rounded value, preserved as text.",
								},
								countries: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											country: {
												type: 'string',
												description:
													'TikTok delivery country code, for example GB for the United Kingdom.',
											},
											impressions: {
												type: 'string',
												description:
													"TikTok's reported impression band or rounded value, preserved as text.",
											},
											breakdown: {
												type: 'array',
												description:
													'Delivered impressions grouped by both age range and gender within this country. TikTok reports this breakdown only for ads delivered in the EU, and then for every country the ad reached, the UK included.',
												items: {
													type: 'object',
													properties: {
														ageRange: { type: 'string' },
														gender: {
															type: 'string',
															enum: ['male', 'female', 'unknown'],
														},
														impressions: {
															type: 'string',
															description:
																"TikTok's reported impression band or rounded value, preserved as text.",
														},
													},
												},
											},
										},
									},
								},
							},
						},
						targeting: {
							type: 'object',
							nullable: true,
							description:
								"Who the advertiser chose to show the ad to, as TikTok's Ad Library lists it: the targeted age bands and genders per country, the audience size and other settings. This is the advertiser's choice;",
							properties: {
								audienceSize: {
									type: 'string',
									nullable: true,
									description:
										"TikTok's estimate of the targeted audience's size, as a band such as 4.5M-5.5M. Null when TikTok gives none.",
								},
								countries: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											country: {
												type: 'string',
												description:
													'Targeted country code, for example GB for the United Kingdom.',
											},
											ageRanges: {
												type: 'array',
												description:
													'Age bands the advertiser targeted in this country, for example 18-24 and 25-34.',
												items: {
													type: 'string',
													enum: [
														'13-17',
														'18-24',
														'25-34',
														'35-44',
														'45-54',
														'55+',
													],
												},
											},
											genders: {
												type: 'array',
												description:
													"Genders the advertiser targeted in this country. unknown means people whose gender TikTok doesn't know.",
												items: {
													type: 'string',
													enum: ['male', 'female', 'unknown'],
												},
											},
										},
									},
								},
								languages: {
									type: 'array',
									description:
										"Languages the advertiser targeted, such as English. Empty when the ad wasn't limited by language.",
									items: { type: 'string' },
								},
								customAudience: {
									type: 'boolean',
									nullable: true,
									description:
										"Whether the advertiser targeted a custom audience of its own, such as a customer list. Null when TikTok doesn't say.",
								},
								excludedAudience: {
									type: 'boolean',
									nullable: true,
									description:
										"Whether the advertiser excluded a custom audience. Null when TikTok doesn't say.",
								},
								highSpendingPower: {
									type: 'boolean',
									nullable: true,
									description:
										"Whether the advertiser limited the ad to people TikTok rates as having high spending power. Null when TikTok doesn't say.",
								},
							},
						},
						countries: { type: 'array', items: { type: 'string' } },
						landingPageUrl: { type: 'string', nullable: true },
						keywords: {
							type: 'array',
							nullable: true,
							items: { type: 'string' },
						},
						objectives: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string', nullable: true },
									value: { type: 'number', nullable: true },
								},
							},
						},
						patterns: { type: 'array', items: { type: 'string' } },
						source: { type: 'string', nullable: true },
						hasVoiceOver: { type: 'boolean', nullable: true },
						detailUrl: { type: 'string', nullable: true },
						interactiveAnalysis: {
							type: 'object',
							nullable: true,
							properties: {
								ctr: { $ref: 'tiktok.Ctr', nullable: true },
								cvr: { $ref: 'tiktok.Ctr', nullable: true },
								clicks: { $ref: 'tiktok.Ctr', nullable: true },
								conversion: { $ref: 'tiktok.Ctr', nullable: true },
								remain: { $ref: 'tiktok.Ctr', nullable: true },
							},
						},
						relatedAds: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
									brandName: { type: 'string', nullable: true },
									cost: { type: 'number', nullable: true },
									ctr: { type: 'number', nullable: true },
									likeCount: { type: 'integer', nullable: true },
									industryKey: { type: 'string', nullable: true },
									objective: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									firstShownAt: {
										type: 'string',
										nullable: true,
										description:
											'ISO-8601 timestamp for when the ad was first shown, when available.',
									},
									lastShownAt: {
										type: 'string',
										nullable: true,
										description:
											'ISO-8601 timestamp for when the ad was last shown, when available.',
									},
									estimatedAudience: { type: 'string', nullable: true },
									video: { $ref: 'tiktok.Video', nullable: true },
								},
							},
						},
						advertiserBusinessId: {
							type: 'string',
							nullable: true,
							description:
								"TikTok business ID of the ad's advertiser when available. Pass it as `advertiserBusinessId` with `advertiserName` to search only that advertiser.",
						},
						format: {
							type: 'string',
							nullable: true,
							enum: ['video', 'images', null],
							description:
								'Creative format: `video` for video ads, `images` for photo or carousel ads. Null when no creative is reported.',
						},
						videos: {
							type: 'array',
							description:
								'Every video creative reported for the ad. `video` is the first entry. Empty for image ads.',
							items: { $ref: 'tiktok.Video' },
						},
						imageUrls: {
							type: 'array',
							description:
								'Image URLs for photo or carousel ads, in display order. Empty for video ads.',
							items: { type: 'string' },
						},
						category: {
							type: 'string',
							nullable: true,
							description:
								'Ad category as TikTok labels it, such as `News & Entertainment`, when available.',
						},
						moderation: { $ref: 'tiktok.Moderation' },
						isUnavailable: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether TikTok reports the ad as no longer available, when known.',
						},
					},
				},
			},
		},
	}),
	'tiktok.getLiveInfo': () => ({
		vendorId: 'tiktok.live.info.get',
		method: 'GET',
		path: '/v1/tiktok/live',
		fields: [
			['roomId', 'query', 'roomId'],
			['userId', 'query', 'userId'],
		],
		input: {
			type: 'object',
			properties: {
				roomId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'TikTok live room id, available from the profile live lookup when the creator is broadcasting.',
				},
				userId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'TikTok numeric user id for the live owner, available from the profile live lookup.',
				},
			},
			required: ['roomId', 'userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				live: {
					type: 'object',
					nullable: true,
					description:
						'Live room details when found; null when the room was not found.',
					properties: {
						roomId: { type: 'string' },
						likeCount: { type: 'integer' },
						viewerCount: { type: 'integer' },
						status: { type: 'string' },
						title: { type: 'string', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						owner: {
							type: 'object',
							properties: {
								platformUserId: { type: 'string' },
								handle: { type: 'string' },
								displayName: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'tiktok.getProduct': () => ({
		vendorId: 'tiktok.product.get',
		method: 'GET',
		path: '/v1/tiktok/products',
		fields: [
			['url', 'query', 'url'],
			['region', 'query', 'region'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public TikTok Shop product detail page URL for the product to retrieve.',
				},
				region: {
					type: 'string',
					enum: ['US'],
					description:
						'Optional catalog region. Only `US` is supported, and it is the default when omitted. For products sold in other regions, use `tiktok.listShopProducts` with that region.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				product: {
					type: 'object',
					additionalProperties: true,
					description:
						'Product detail data from the catalog, when the product page could be resolved.',
					properties: {},
				},
				reviewSummary: {
					type: 'object',
					description:
						"Typed review totals read from the product page. A value the page doesn't give is null, never 0.",
					properties: {
						shop: {
							type: 'object',
							properties: {
								rating: {
									type: 'number',
									nullable: true,
									description:
										"The shop's average star rating (0 to 5), or null when not given.",
								},
								reviewCount: {
									type: 'integer',
									nullable: true,
									description:
										'Total reviews across the whole shop, or null when not given.',
								},
								starCounts: {
									type: 'object',
									description:
										'Shop-wide review counts by star rating. These cover every product in the shop, not only this product.',
									properties: {
										fiveStar: {
											type: 'integer',
											nullable: true,
											description:
												"Shop-wide count of 5-star reviews, or null when the shop page doesn't give it.",
										},
										fourStar: {
											type: 'integer',
											nullable: true,
											description:
												"Shop-wide count of 4-star reviews, or null when the shop page doesn't give it.",
										},
										threeStar: {
											type: 'integer',
											nullable: true,
											description:
												"Shop-wide count of 3-star reviews, or null when the shop page doesn't give it.",
										},
										twoStar: {
											type: 'integer',
											nullable: true,
											description:
												"Shop-wide count of 2-star reviews. TikTok Shop doesn't give 1-star and 2-star counts separately today, so this is null; use `oneAndTwoStarCombined`. Never 0 in place of a missing count.",
										},
										oneStar: {
											type: 'integer',
											nullable: true,
											description:
												"Shop-wide count of 1-star reviews. TikTok Shop doesn't give 1-star and 2-star counts separately today, so this is null; use `oneAndTwoStarCombined`. Never 0 in place of a missing count.",
										},
										oneAndTwoStarCombined: {
											type: 'integer',
											nullable: true,
											description:
												"Shop-wide count of 1-star and 2-star reviews together. Derived as the shop's review count minus the 5-, 4- and 3-star counts (listed in `derivedFields` when derived); null when any of those is missing or the result would be negative.",
										},
									},
								},
								starCountsSource: {
									type: 'string',
									enum: ['shop_review_entry', 'unavailable'],
									description:
										"`shop_review_entry` when the product page carried the shop's per-star counts; `unavailable` when it didn't, and every star count is null.",
								},
								derivedFields: {
									type: 'array',
									description:
										'Star-count fields computed by Social Fetch rather than read directly. Empty when nothing was derived.',
									items: { type: 'string', enum: ['oneAndTwoStarCombined'] },
								},
							},
						},
						product: {
							type: 'object',
							properties: {
								rating: {
									type: 'number',
									nullable: true,
									description:
										"The product's average star rating (0 to 5). Null when not given, or when the product has no reviews yet.",
								},
								reviewCount: {
									type: 'integer',
									nullable: true,
									description:
										"Number of reviews for this product as shown on its page, or null when not given. It can differ slightly from the review endpoint's total for the same product.",
								},
								source: {
									type: 'string',
									enum: ['product_detail_review', 'unavailable'],
									description:
										"`product_detail_review` when the product page carried its review block; `unavailable` when it didn't, and both fields are null.",
								},
							},
						},
					},
				},
				partial: {
					type: 'boolean',
					description:
						"True when the review totals looked wrong (see `partialReasons`) on the first try and again on one automatic retry. The data is returned as received, and the request isn't charged (`meta.creditsCharged` is 0).",
				},
				partialReasons: {
					type: 'array',
					description:
						"Why the answer is partial; empty when `partial` is false. `review_total_regressed`: the shop's review total fell by more than 10% and more than 50 reviews below an answer from the last 24 hours.",
					items: {
						type: 'string',
						enum: [
							'review_total_regressed',
							'product_reviews_zeroed',
							'star_sum_exceeds_total',
						],
					},
				},
			},
		},
	}),
	'tiktok.getProductReviews': () => ({
		vendorId: 'tiktok.product.reviews.list',
		method: 'GET',
		path: '/v1/tiktok/products/reviews',
		fields: [
			['url', 'query', 'url'],
			['productId', 'query', 'productId'],
			['region', 'query', 'region'],
			['page', 'query', 'page'],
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
						'Public TikTok Shop product detail page URL for the product whose reviews should be listed.',
				},
				productId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'TikTok Shop product identifier. Provide this instead of `url` when you already know the product id.',
				},
				region: {
					anyOf: [
						{
							type: 'string',
							enum: [
								'US',
								'GB',
								'DE',
								'FR',
								'IT',
								'ID',
								'MY',
								'MX',
								'PH',
								'SG',
								'ES',
								'TH',
								'VN',
								'BR',
								'JP',
								'IE',
							],
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Optional country or region code for the product review catalog. When omitted, the default catalog region (US) applies. Catalogs: US, GB, DE, FR, IT, ID, MY, MX, PH, SG, ES, TH, VN, BR, JP. `IE` is accepted but TikTok Shop has no Irish catalog, so it returns no products.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description:
						'1-based review page number. Omit to request the first page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				reviews: {
					type: 'array',
					description:
						"Customer reviews for the product on this page. The order isn't chronological and can change between identical requests, so don't page through to find the newest or lowest-rated reviews.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							productId: { type: 'string' },
							skuId: { type: 'string', nullable: true },
							rating: { type: 'integer' },
							text: { type: 'string', nullable: true },
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the review was posted, when available.',
							},
							verifiedPurchase: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the review is from a verified purchase, when available.',
							},
							incentivized: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the review is marked as incentivized, when available.',
							},
							reviewer: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
							media: {
								type: 'object',
								properties: {
									displayImageUrl: { type: 'string', nullable: true },
									imageUrls: { type: 'array', items: { type: 'string' } },
								},
							},
							variant: {
								type: 'string',
								nullable: true,
								description:
									'Human-readable label for the purchased variant, when available.',
							},
							country: { type: 'string', nullable: true },
							labels: {
								$ref: 'tiktok.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						totalReviews: {
							type: 'integer',
							nullable: true,
							description:
								'Total number of reviews reported for the product, when available.',
						},
						averageRating: { type: 'number', nullable: true },
						ratingDistribution: {
							type: 'object',
							description:
								"How many reviews gave each star rating, from TikTok's product page, for products in the US, ID and VN catalogs (a request without `region` reads the US one). The same counts come back on every page of a product.",
							properties: {
								oneStar: { type: 'integer', nullable: true },
								twoStar: { type: 'integer', nullable: true },
								threeStar: { type: 'integer', nullable: true },
								fourStar: { type: 'integer', nullable: true },
								fiveStar: { type: 'integer', nullable: true },
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						currentPage: { type: 'integer' },
						nextPage: {
							type: 'integer',
							nullable: true,
							description:
								'Next page number to request when more pages are available; otherwise null.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'tiktok.getProfile': () => ({
		vendorId: 'tiktok.profile.get',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle to look up, with or without a leading @.',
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
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['tiktok'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						profileUrl: { type: 'string' },
						privateAccount: { type: 'boolean' },
						platformUserId: { type: 'string' },
						secUid: {
							type: 'string',
							description:
								'TikTok opaque stable user identifier (for advanced integrations).',
						},
						accountCreatedAt: { type: 'string' },
						avatarUrls: {
							type: 'object',
							properties: {
								large: { type: 'string' },
								medium: { type: 'string' },
								thumb: { type: 'string' },
							},
						},
						bioLink: {
							type: 'object',
							properties: {
								url: { type: 'string' },
								riskLevel: { type: 'integer' },
							},
						},
						language: { type: 'string' },
						isCommerceUser: {
							type: 'boolean',
							description:
								'Whether TikTok marks the account as a commerce/creator shop user.',
						},
						businessCategory: {
							type: 'string',
							description:
								'Business category the account chose on TikTok (for example Sports, Fitness & Outdoors), when set.',
						},
						isSeller: { type: 'boolean' },
						openFavorite: { type: 'boolean' },
						isAdVirtual: { type: 'boolean' },
						isEmbedBanned: { type: 'boolean' },
						canExpandPlaylist: { type: 'boolean' },
						profileEmbedPermission: { type: 'integer' },
						followingVisibility: {
							type: 'integer',
							description:
								'Who can see accounts this user follows (TikTok vendor-defined code).',
						},
						roomId: { type: 'string' },
						contentSettings: {
							type: 'object',
							properties: {
								comment: { type: 'integer' },
								duet: { type: 'integer' },
								stitch: { type: 'integer' },
								download: { type: 'integer' },
							},
						},
						profileTabs: {
							type: 'object',
							properties: {
								showMusicTab: { type: 'boolean' },
								showQuestionTab: { type: 'boolean' },
								showPlayListTab: { type: 'boolean' },
							},
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						followers: { type: 'integer' },
						following: { type: 'integer' },
						likes: { type: 'integer' },
						posts: { type: 'integer' },
						friends: { type: 'integer' },
						diggs: { type: 'integer' },
					},
				},
			},
		},
	}),
	'tiktok.getProfileAudience': () => ({
		vendorId: 'tiktok.profile.audience.get',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/audience',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle to look up, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether audience demographics could be resolved for the handle.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['tiktok'] },
						handle: { type: 'string' },
						profileUrl: { type: 'string' },
					},
				},
				audienceLocations: {
					type: 'array',
					nullable: true,
					description:
						'Country-level audience breakdown when available. Null when the profile could not be resolved.',
					items: {
						type: 'object',
						properties: {
							country: { type: 'string' },
							countryCode: { type: 'string' },
							count: { type: 'integer' },
							percentage: {
								type: 'string',
								description:
									'Share of the audience for this country, as a percentage string (for example "15.96%").',
							},
						},
					},
				},
			},
		},
	}),
	'tiktok.getProfileEngagement': () => ({
		vendorId: 'tiktok.profile.engagement.get',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/engagement',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle to look up, with or without a leading @.',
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
						'Whether the profile was resolved. Engagement cannot be calculated for private or not-found profiles.',
				},
				canCalculateEngagement: { type: 'boolean' },
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						profileUrl: { type: 'string' },
						privateAccount: { type: 'boolean' },
					},
				},
				metrics: {
					type: 'object',
					properties: {
						followers: { type: 'number', nullable: true },
						averageEngagementRatePercent: { type: 'number', nullable: true },
						medianEngagementRatePercent: { type: 'number', nullable: true },
						averageLikesPerVideo: { type: 'number', nullable: true },
						averageCommentsPerVideo: { type: 'number', nullable: true },
						averageSharesPerVideo: { type: 'number', nullable: true },
						averageViewsPerVideo: { type: 'number', nullable: true },
						commentToLikeRatio: { type: 'number', nullable: true },
						engagementVolatilityPercent: { type: 'number', nullable: true },
						bestVideoId: { type: 'string', nullable: true },
						worstVideoId: { type: 'string', nullable: true },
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
				videos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							caption: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							likeCount: { type: 'number', nullable: true },
							commentCount: { type: 'number', nullable: true },
							shareCount: { type: 'number', nullable: true },
							saveCount: { type: 'number', nullable: true },
							viewCount: { type: 'number', nullable: true },
							engagementRatePercent: { type: 'number', nullable: true },
							isOutlierHigh: { type: 'boolean' },
							isOutlierLow: { type: 'boolean' },
							skipReason: { type: 'string', nullable: true },
							videoUrl: { type: 'string', nullable: true },
							pinned: { type: 'boolean' },
						},
					},
				},
				sampleCoverage: {
					type: 'object',
					properties: {
						totalRecentVideos: { type: 'integer' },
						usableVideos: { type: 'integer' },
						skippedVideos: { type: 'integer' },
						skippedReasons: {
							type: 'object',
							properties: {
								missingLikes: { type: 'integer' },
								missingComments: { type: 'integer' },
								missingShares: { type: 'integer' },
								missingMultiple: { type: 'integer' },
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
						'Best-effort AI-generated narrative over the audit. Null when generation was unavailable or failed — never blocks or fails the request.',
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
	}),
	'tiktok.getProfileFollowers': () => ({
		vendorId: 'tiktok.profile.followers.list',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/followers',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['userId', 'query', 'userId'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle whose followers should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				userId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Optional TikTok user id to speed up the request.',
				},
				trim: {
					type: 'boolean',
					description:
						'Optional flag for a smaller response with fewer fields.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'hidden', 'private', 'not_found'],
				},
				followers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							handle: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							avatarUrls: {
								type: 'object',
								properties: {
									large: { type: 'string' },
									medium: { type: 'string' },
									thumb: { type: 'string' },
								},
							},
							platformUserId: { type: 'string' },
							secUid: { type: 'string' },
							bio: { type: 'string', nullable: true },
							verified: { type: 'boolean' },
							privateAccount: { type: 'boolean' },
							region: { type: 'string' },
							language: { type: 'string' },
							accountCreatedAt: { type: 'string' },
							metrics: {
								type: 'object',
								properties: {
									followers: { type: 'integer' },
									following: { type: 'integer' },
									posts: {
										type: 'integer',
										description:
											'Public post count reported for this account, when available.',
									},
									likes: {
										type: 'integer',
										description:
											"Total likes received across the account's posts, when available.",
									},
								},
							},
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
								'Cursor to pass in the next request when more followers are available.',
						},
						hasMore: { type: 'boolean' },
					},
				},
				totalFollowers: {
					type: 'integer',
					nullable: true,
					description:
						'Total follower count for the requested profile when available.',
				},
			},
		},
	}),
	'tiktok.getProfileFollowing': () => ({
		vendorId: 'tiktok.profile.following.list',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/following',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle whose following list should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				trim: {
					type: 'boolean',
					description:
						'Optional flag for a smaller response with fewer fields.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'hidden', 'private', 'not_found'],
				},
				accounts: {
					type: 'array',
					description:
						'Accounts followed by the requested TikTok profile on this page.',
					items: {
						type: 'object',
						properties: {
							handle: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							bio: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							profileUrl: { type: 'string' },
							platformUserId: { type: 'string' },
							secUid: { type: 'string' },
							verified: { type: 'boolean' },
							privateAccount: { type: 'boolean' },
							region: { type: 'string' },
							language: { type: 'string' },
							accountCreatedAt: { type: 'string' },
							metrics: {
								type: 'object',
								properties: {
									followers: { type: 'integer' },
									following: { type: 'integer' },
									posts: {
										type: 'integer',
										description:
											'Public post or video count reported by TikTok for the account.',
									},
									likes: {
										type: 'integer',
										description:
											"Total likes received across the account's posts, when available.",
									},
								},
							},
							details: {
								type: 'object',
								additionalProperties: true,
								description:
									'Additional TikTok-native fields for this account that were not mapped into canonical fields.',
								properties: {},
							},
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
								'Cursor to pass in the next request when more accounts are available.',
						},
						hasMore: { type: 'boolean' },
					},
				},
				totalAccounts: { type: 'integer', nullable: true },
			},
		},
	}),
	'tiktok.getProfileLive': () => ({
		vendorId: 'tiktok.profile.live.check',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/live',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle to look up, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether a TikTok profile identity could be resolved for the handle.',
				},
				liveStatus: {
					type: 'string',
					nullable: true,
					enum: ['live', 'offline', null],
					description:
						'When `lookupStatus` is `found`, whether the profile is `live` or `offline`. Null when the profile could not be resolved.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['tiktok'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						profileUrl: { type: 'string' },
						platformUserId: { type: 'string' },
						secUid: {
							type: 'string',
							description:
								'TikTok opaque stable user identifier (for advanced integrations).',
						},
						followerCount: { type: 'integer' },
						followingCount: { type: 'integer' },
						bio: { type: 'string', nullable: true },
					},
				},
				live: {
					type: 'object',
					nullable: true,
					description:
						'Live broadcast details when `liveStatus` is `live`. Null when not live or when the profile could not be resolved.',
					properties: {
						roomId: { type: 'string' },
						title: { type: 'string', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						startedAt: {
							type: 'string',
							nullable: true,
							description:
								'ISO-8601 timestamp when the live stream started, when TikTok provides a valid start time.',
						},
						viewerCount: { type: 'integer' },
						enterCount: { type: 'integer' },
						streamId: { type: 'string' },
						streams: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									codecFamily: { type: 'string', enum: ['h264', 'h265'] },
									source: {
										type: 'string',
										enum: ['primary', 'hevc'],
										description:
											'Which stream bundle this variant came from (standard vs alternate encoding).',
									},
									qualityKey: { type: 'string' },
									qualityLabel: { type: 'string' },
									flvUrl: { type: 'string' },
									hlsUrl: { type: 'string' },
									cmafUrl: { type: 'string' },
									resolution: { type: 'string' },
									bitrate: { type: 'integer' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'tiktok.getProfileRegion': () => ({
		vendorId: 'tiktok.profile.region.get',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/region',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle to look up, with or without a leading @.',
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
						platform: { type: 'string', enum: ['tiktok'] },
						handle: { type: 'string' },
						profileUrl: { type: 'string' },
					},
				},
				region: {
					type: 'string',
					nullable: true,
					description:
						'Country or region code reported for the profile when available. Null when the profile could not be resolved.',
				},
			},
		},
	}),
	'tiktok.getProfileShowcaseProducts': () => ({
		vendorId: 'tiktok.profile.showcaseProducts.list',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/showcase-products',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['region', 'query', 'region'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description:
						'TikTok handle whose profile showcase products should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				region: {
					type: 'string',
					description:
						'Optional ISO 3166-1 country code for the request. Creator showcases are served from the US TikTok Shop only: omit it or send `US`, because other codes answer 400.',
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
						'Whether the showcase could be read: `private` for a private account, `not_found` for a missing or deactivated one. `found` with no products means the showcase is empty.',
				},
				products: {
					type: 'array',
					description:
						'Products shown on the TikTok profile showcase for this page. When the array is empty, `lookupStatus` says whether the account is private or missing, or shows no products.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							image: {
								type: 'object',
								nullable: true,
								properties: {
									url: { type: 'string', nullable: true },
									urls: { type: 'array', items: { type: 'string' } },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
								},
							},
							price: {
								type: 'object',
								nullable: true,
								properties: {
									currencyCode: { type: 'string', nullable: true },
									currencySymbol: { type: 'string', nullable: true },
									salePrice: { type: 'string', nullable: true },
									originalPrice: { type: 'string', nullable: true },
									discountPercent: {
										type: 'string',
										nullable: true,
										description:
											'Discount amount as shown by TikTok (often a percentage string).',
									},
								},
							},
							rating: {
								type: 'object',
								nullable: true,
								properties: {
									score: { type: 'number', nullable: true },
									reviewCount: { type: 'integer' },
								},
							},
							sales: {
								type: 'object',
								properties: { soldCount: { type: 'integer' } },
							},
							seller: {
								type: 'object',
								nullable: true,
								properties: { id: { type: 'string' } },
							},
							details: {
								type: 'object',
								additionalProperties: true,
								description:
									'Additional TikTok-native fields for this product that were not mapped into canonical fields.',
								properties: {},
							},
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
								'Cursor to pass in the next request when more products are available.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'tiktok.getProfileVideos': () => ({
		vendorId: 'tiktok.profile.videos.list',
		method: 'GET',
		path: '/v1/tiktok/profiles/{handle}/videos',
		fields: [
			['handle', 'path', 'handle'],
			['sortBy', 'query', 'sortBy'],
			['cursor', 'query', 'cursor'],
			['userId', 'query', 'userId'],
			['region', 'query', 'region'],
			['trim', 'query', 'trim'],
			['includePinned', 'query', 'includePinned'],
			['hostMedia', 'query', 'hostMedia'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					description: 'TikTok handle whose videos should be listed.',
				},
				sortBy: {
					type: 'string',
					enum: ['latest', 'popular'],
					description: 'Optional sort order for the returned TikTok videos.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				userId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Optional TikTok user id to speed up the request.',
				},
				region: {
					type: 'string',
					description: 'Optional ISO 3166-1 country code for the request.',
				},
				trim: {
					type: 'boolean',
					description:
						'Optional flag for a smaller response with fewer fields.',
				},
				includePinned: {
					type: 'boolean',
					description:
						'Whether to include videos pinned to the top of the profile. Default: `true`. Set `false` to leave pinned videos out; pages can then come back shorter or empty, so keep following `hasMore` and `cursor`. Send the same value on every page.',
				},
				hostMedia: {
					type: 'boolean',
					description:
						"When true, hosts source media for 90 days and returns delivery URLs in each video's `hostedMedia`.",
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
						'Whether videos could be listed for this handle: `found` (the list may still be empty), `private` (the account is private, so no videos are visible) or `not_found` (no such account). Treat unknown values like `not_found`.',
				},
				videos: {
					type: 'array',
					description:
						'TikTok videos for the requested profile page. Always empty when `lookupStatus` is `private` or `not_found`. With `found`, an empty array means no videos on this page (for example none in the selected sort window).',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							caption: { type: 'string', nullable: true },
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp when the video was created, when available.',
							},
							url: { type: 'string', nullable: true },
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN thumbnail or cover URL when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
							},
							durationMs: { type: 'integer', nullable: true },
							pinned: { type: 'boolean' },
							isAd: { type: 'boolean' },
							stats: { $ref: 'tiktok.Stat' },
							media: { $ref: 'tiktok.Media' },
							details: {
								type: 'object',
								additionalProperties: true,
								description:
									'Additional TikTok-native fields for this video (for example author, music, challenges, and full `video` and `statistics` objects). Keys that only duplicate the top-level fields are omitted.',
								properties: {},
							},
							hostedMedia: {
								type: 'array',
								description:
									'Present only when `hostMedia=true`: durable hosted copies of the source media (the CDN URLs above can expire), and/or per-asset failures for this video.',
								items: {
									type: 'object',
									description:
										'SocialFetch-hosted original media asset or per-asset failure.',
									properties: {
										status: { type: 'string', enum: ['stored', 'failed'] },
										type: { type: 'string', enum: ['image', 'video'] },
										role: {
											type: 'string',
											enum: ['display', 'thumbnail', 'video'],
										},
										originalUrl: {
											type: 'string',
											description:
												'Original CDN URL that was requested for hosting. Still transient; prefer `url` when status is stored.',
										},
										url: {
											type: 'string',
											description:
												'Public HTTPS URL of the stored file on the media CDN when status is stored. The link stays valid until the file is deleted at `retainedUntil`; save the file if you need it longer.',
										},
										expiresAt: {
											type: 'string',
											description:
												'ISO-8601 timestamp when the returned URL stops working. Same as `retainedUntil`, because the link stays valid until the file is deleted.',
										},
										retainedUntil: {
											type: 'string',
											description:
												'ISO-8601 timestamp when the stored object is deleted from SocialFetch storage (90-day tier).',
										},
										mime: { type: 'string' },
										bytes: { type: 'integer' },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
										entityId: {
											type: 'string',
											description:
												'Opaque parent entity id for this asset (post, reel, photo, or video id).',
										},
										postId: {
											type: 'string',
											description:
												'Legacy Instagram media id alias for `entityId`. Prefer `entityId`.',
										},
										errorCode: { type: 'string' },
										errorMessage: { type: 'string' },
									},
								},
							},
							labels: {
								$ref: 'tiktok.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'tiktok.Page' },
			},
		},
	}),
	'tiktok.getSong': () => ({
		vendorId: 'tiktok.song.get',
		method: 'GET',
		path: '/v1/tiktok/songs',
		fields: [['id', 'query', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'TikTok song or sound id. Use the trailing id from a music page URL, or `music.id` from a video lookup.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				song: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						album: { type: 'string', nullable: true },
						playUrl: { type: 'string', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						durationSec: { type: 'number', nullable: true },
						videoCount: { type: 'integer', nullable: true },
						isOriginal: { type: 'boolean', nullable: true },
						isArtist: { type: 'boolean', nullable: true },
						shareUrl: { type: 'string', nullable: true },
						artists: {
							type: 'array',
							description:
								"Credited artists who have a TikTok account, in TikTok's order. Empty for most original sounds and for artists without an account.",
							items: {
								type: 'object',
								properties: {
									handle: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									platformUserId: { type: 'string', nullable: true },
									secUid: { type: 'string', nullable: true },
									verified: { type: 'boolean', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'tiktok.getVideo': () => ({
		vendorId: 'tiktok.video.get',
		method: 'GET',
		path: '/v1/tiktok/videos',
		fields: [
			['url', 'query', 'url'],
			['region', 'query', 'region'],
			['trim', 'query', 'trim'],
			['downloadMedia', 'query', 'downloadMedia'],
			['getTranscript', 'query', 'getTranscript'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the video or photo post.',
				},
				region: {
					type: 'string',
					description:
						'Optional ISO 3166-1 country code used to route the request when needed.',
				},
				trim: {
					type: 'boolean',
					description:
						"Accepted for compatibility. It doesn't change this response: the same fields, `details` included, come back either way.",
				},
				downloadMedia: {
					type: 'boolean',
					description:
						'When true, downloads the media and returns links to the files in `downloads` when available. Adds 10 credits when media is found (11 total including the base lookup); when no media is returned the base lookup credit still applies.',
				},
				getTranscript: {
					type: 'boolean',
					description:
						'When true, includes the video transcript (WEBVTT) in `transcript` when one is available.',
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
						caption: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						durationMs: { type: 'integer', nullable: true },
						mediaType: { type: 'string', enum: ['video', 'slideshow'] },
						isAd: { type: 'boolean' },
					},
				},
				author: {
					type: 'object',
					nullable: true,
					properties: {
						platformUserId: { type: 'string' },
						secUid: { type: 'string' },
						handle: { type: 'string' },
						nickname: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						avatarUrl: { type: 'string', nullable: true },
						signature: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						privateAccount: { type: 'boolean' },
					},
				},
				music: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						playUrl: { type: 'string', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						durationSec: { type: 'number', nullable: true },
						isOriginal: { type: 'boolean' },
					},
				},
				metrics: { $ref: 'tiktok.Metric', nullable: true },
				media: {
					type: 'object',
					nullable: true,
					properties: {
						downloadUrl: { type: 'string', nullable: true },
						downloadWithoutWatermarkUrl: { type: 'string', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						dimensions: {
							type: 'object',
							properties: {
								width: { type: 'integer' },
								height: { type: 'integer' },
							},
						},
						slideshowImages: { type: 'array', items: { type: 'string' } },
					},
				},
				transcript: {
					type: 'object',
					nullable: true,
					description:
						'Populated only when `getTranscript=true` was passed and a transcript was available.',
					properties: {
						format: { type: 'string', enum: ['webvtt'] },
						content: { type: 'string' },
					},
				},
				downloads: {
					type: 'array',
					description:
						'Populated only when `downloadMedia=true` was passed and media was available.',
					items: {
						type: 'object',
						properties: {
							postId: { type: 'string' },
							originalUrl: {
								type: 'string',
								description:
									"The platform's own URL for the file. It can expire. When it isn't known, this is the same link as `cdnUrl`.",
							},
							cdnUrl: {
								type: 'string',
								description:
									"Link to the downloaded file, always on a Social Fetch domain. Normally it's on our media CDN and works until the file's retention ends (90 days).",
							},
							type: { type: 'string', enum: ['video', 'image'] },
						},
					},
				},
				shopProducts: {
					type: 'array',
					description:
						'TikTok Shop products linked from the video, in the order TikTok lists them. Empty when the video links none: a video that is only eligible for commission has no product here.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							sellerId: { type: 'string', nullable: true },
							currency: { type: 'string', nullable: true },
							price: {
								type: 'number',
								nullable: true,
								description:
									"Price TikTok reports for the product, in `currency`. `null` when TikTok does not publish one, which is the usual case: it rarely includes the price in a video's data.",
							},
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
				details: {
					type: 'object',
					additionalProperties: true,
					description:
						'Additional TikTok-native fields from the post (author, music, video, etc.), minus keys already promoted above.',
					properties: {},
				},
			},
		},
	}),
	'tiktok.getVideoCommentReplies': () => ({
		vendorId: 'tiktok.video.comments.replies.list',
		method: 'GET',
		path: '/v1/tiktok/videos/comments/replies',
		fields: [
			['commentId', 'query', 'commentId'],
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				commentId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'Parent comment id from List TikTok video comments (`data.comments[].id`).',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the TikTok video that contains the parent comment.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque cursor from a previous response to fetch the next page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['commentId', 'url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the parent comment thread was resolved for this request.',
				},
				replies: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string' },
							likes: { type: 'integer' },
							replyCount: { type: 'integer' },
							language: { type: 'string' },
							author: { $ref: 'tiktok.Author' },
							likedByCreator: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the video's creator liked this reply. Null when TikTok didn't say.",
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
							videoId: {
								type: 'string',
								nullable: true,
								description:
									"Id of the TikTok video the comment is on (the id in the video's link). Null when the source didn't say.",
							},
							parentCommentId: {
								type: 'string',
								nullable: true,
								description:
									"Id of the top-level comment this reply is under (`commentId` of the request). Null when the source didn't say.",
							},
							replyTo: {
								type: 'object',
								nullable: true,
								description:
									"The reply this one answers, when it answers another reply in the thread rather than the comment itself. Null for a direct reply to the comment, and when the source didn't say.",
								properties: {
									replyId: {
										type: 'string',
										nullable: true,
										description:
											'Id of the reply this one answers (a `replies[].id` of the same thread). Null when TikTok named only its author.',
									},
									handle: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									platformUserId: { type: 'string', nullable: true },
								},
							},
							labels: {
								$ref: 'tiktok.Label',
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
				totalReplies: {
					type: 'integer',
					nullable: true,
					description:
						'Total reply count reported for the parent comment when available; null when the thread could not be resolved. TikTok also counts hidden and removed replies, so paging to the end can list fewer replies than this.',
				},
			},
		},
	}),
	'tiktok.getVideoComments': () => ({
		vendorId: 'tiktok.video.comments.list',
		method: 'GET',
		path: '/v1/tiktok/videos/comments',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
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
						'Link to the TikTok video whose comments should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque cursor from a previous response to fetch the next page.',
				},
				trim: {
					type: 'boolean',
					description:
						"Accepted for compatibility. It doesn't change this response: every comment has the same fields either way.",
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
					description:
						"Top-level comments for the resolved video. Comments earlier pages returned are left out (about the last 250 are remembered), so a page can hold fewer comments, or none with `page.hasMore` still true: that page isn't charged, so keep…",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string' },
							likes: { type: 'integer' },
							replyCount: { type: 'integer' },
							language: { type: 'string' },
							author: { $ref: 'tiktok.Author' },
							likedByCreator: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the video's creator liked this comment. Null when TikTok didn't say.",
							},
							images: {
								type: 'array',
								description:
									'Photos attached to the comment (a photo comment). Empty for text-only comments.',
								items: {
									type: 'object',
									properties: {
										url: { type: 'string' },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
							videoId: {
								type: 'string',
								nullable: true,
								description:
									"Id of the TikTok video the comment is on (the id in the video's link). Null when the source didn't say.",
							},
							pinnedByCreator: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the video's creator pinned this comment to the top. Null when TikTok didn't say.",
							},
							labels: {
								$ref: 'tiktok.Label',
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
				totalComments: {
					type: 'integer',
					nullable: true,
					description:
						'Total comment count reported for the video when available; null when the video could not be resolved.',
				},
			},
		},
	}),
	'tiktok.getVideoDownload': () => ({
		vendorId: 'tiktok.video.download.get',
		method: 'GET',
		path: '/v1/tiktok/videos/download',
		fields: [
			['url', 'query', 'url'],
			['region', 'query', 'region'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the video or photo post.',
				},
				region: {
					type: 'string',
					description:
						'Optional ISO 3166-1 country code used to route the request when needed.',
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
						caption: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						durationMs: { type: 'integer', nullable: true },
						mediaType: { type: 'string', enum: ['video', 'slideshow'] },
						isAd: { type: 'boolean' },
					},
				},
				author: {
					type: 'object',
					nullable: true,
					properties: {
						platformUserId: { type: 'string' },
						secUid: { type: 'string' },
						handle: { type: 'string' },
						nickname: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						avatarUrl: { type: 'string', nullable: true },
						signature: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						privateAccount: { type: 'boolean' },
					},
				},
				music: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						playUrl: { type: 'string', nullable: true },
						coverUrl: { type: 'string', nullable: true },
						durationSec: { type: 'number', nullable: true },
						isOriginal: { type: 'boolean' },
					},
				},
				metrics: { $ref: 'tiktok.Metric', nullable: true },
				media: {
					type: 'object',
					nullable: true,
					properties: {
						downloadUrl: { type: 'string', nullable: true },
						downloadWithoutWatermarkUrl: { type: 'string', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						dimensions: {
							type: 'object',
							properties: {
								width: { type: 'integer' },
								height: { type: 'integer' },
							},
						},
						slideshowImages: { type: 'array', items: { type: 'string' } },
					},
				},
				transcript: {
					type: 'object',
					nullable: true,
					description:
						'Populated only when `getTranscript=true` was passed and a transcript was available.',
					properties: {
						format: { type: 'string', enum: ['webvtt'] },
						content: { type: 'string' },
					},
				},
				downloads: {
					type: 'array',
					description:
						'Populated only when `downloadMedia=true` was passed and media was available.',
					items: {
						type: 'object',
						properties: {
							postId: { type: 'string' },
							originalUrl: {
								type: 'string',
								description:
									"The platform's own URL for the file. It can expire. When it isn't known, this is the same link as `cdnUrl`.",
							},
							cdnUrl: {
								type: 'string',
								description:
									"Link to the downloaded file, always on a Social Fetch domain. Normally it's on our media CDN and works until the file's retention ends (90 days).",
							},
							type: { type: 'string', enum: ['video', 'image'] },
						},
					},
				},
				shopProducts: {
					type: 'array',
					description:
						'TikTok Shop products linked from the video, in the order TikTok lists them. Empty when the video links none: a video that is only eligible for commission has no product here.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							sellerId: { type: 'string', nullable: true },
							currency: { type: 'string', nullable: true },
							price: {
								type: 'number',
								nullable: true,
								description:
									"Price TikTok reports for the product, in `currency`. `null` when TikTok does not publish one, which is the usual case: it rarely includes the price in a video's data.",
							},
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
				details: {
					type: 'object',
					additionalProperties: true,
					description:
						'Additional TikTok-native fields from the post (author, music, video, etc.), minus keys already promoted above.',
					properties: {},
				},
			},
		},
	}),
	'tiktok.getVideoTranscript': () => ({
		vendorId: 'tiktok.video.transcript.get',
		method: 'GET',
		path: '/v1/tiktok/videos/transcript',
		fields: [
			['url', 'query', 'url'],
			['language', 'query', 'language'],
			['useAiFallback', 'query', 'useAiFallback'],
			['allowLongTranscription', 'query', 'allowLongTranscription'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					description:
						'Link to the TikTok video whose transcript should be returned.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Optional two-letter language code to request a transcript in a specific language when available.',
				},
				useAiFallback: {
					type: 'boolean',
					description:
						'When true and the video has no caption track, transcribes the audio with AI (videos up to 2 minutes). Adds 10 credits only when AI produced the transcript (15 total); caption reads and empty results stay at 5 credits.',
				},
				allowLongTranscription: {
					type: 'boolean',
					description:
						'Requires useAiFallback=true. Lifts the 2-minute AI limit. An AI transcript then costs 10 credits per started minute of video, short clips included (plus the base 5); caption reads and empty results stay at 5 credits. Long videos can take a minute or more.',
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
					properties: { id: { type: 'string' }, url: { type: 'string' } },
				},
				transcript: {
					type: 'object',
					nullable: true,
					description:
						'Transcript content when one is available for the resolved video.',
					properties: {
						format: {
							type: 'string',
							enum: ['webvtt', 'text'],
							description:
								'`webvtt` for a caption track (timed cues). `text` for an AI transcript, which is plain text; its timings, when available, are in `segments`.',
						},
						content: { type: 'string' },
						segments: {
							type: 'array',
							nullable: true,
							description:
								'Timed transcript segments (sentence or phrase level). Null or omitted when timings are not available. AI transcript timings are approximate.',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									startMs: { type: 'integer' },
									endMs: { type: 'integer' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'tiktok.listCollectionVideos': () => ({
		vendorId: 'tiktok.collection.videos.list',
		method: 'GET',
		path: '/v1/tiktok/collections/videos',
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
					description: 'Public TikTok collection URL.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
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
				collectionId: { type: 'string', nullable: true },
				videos: {
					type: 'array',
					description:
						'TikTok videos in the requested collection. An empty array can mean no public videos in this collection, or other cases—this route has no lookupStatus.',
					items: { $ref: 'tiktok.Video2' },
				},
				page: { $ref: 'tiktok.Page2' },
			},
		},
	}),
	'tiktok.listMusicVideos': () => ({
		vendorId: 'tiktok.music.videos.list',
		method: 'GET',
		path: '/v1/tiktok/music/{clipId}/videos',
		fields: [
			['clipId', 'path', 'clipId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				clipId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'TikTok music clip id whose videos should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['clipId'],
		},
		output: {
			type: 'object',
			properties: {
				clipId: { type: 'string' },
				videos: {
					type: 'array',
					description:
						'TikTok videos that use the requested music clip. An empty array can mean no public videos for this clip, or other cases—this route has no lookupStatus.',
					items: { $ref: 'tiktok.Video2' },
				},
				page: { $ref: 'tiktok.Page' },
			},
		},
	}),
	'tiktok.listShopProducts': () => ({
		vendorId: 'tiktok.shop.products.list',
		method: 'GET',
		path: '/v1/tiktok/shop/products',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['region', 'query', 'region'],
			['sortBy', 'query', 'sortBy'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public TikTok Shop store URL whose products should be listed: a `tiktok.com/shop/store/…` URL, or a store share link from the TikTok app (`vt.tiktok.com/…`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'Pagination cursor from a previous response. Omit to request the first page.',
				},
				region: {
					anyOf: [
						{
							type: 'string',
							enum: [
								'US',
								'GB',
								'DE',
								'FR',
								'IT',
								'ID',
								'MY',
								'MX',
								'PH',
								'SG',
								'ES',
								'TH',
								'VN',
								'BR',
								'JP',
								'IE',
							],
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Optional region code for the shop catalog. When omitted, the default catalog region is US. Catalogs: US, GB, DE, FR, IT, ID, MY, MX, PH, SG, ES, TH, VN, BR, JP. `IE` is accepted but TikTok Shop has no Irish catalog, so it returns no products.',
				},
				sortBy: {
					type: 'string',
					enum: ['top', 'new-releases'],
					description:
						'Optional product order: `top` for best-selling products first, or `new-releases` for the newest products first. Default: `top`. Send the same value on every page.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				shop: {
					type: 'object',
					nullable: true,
					description:
						'Store summary when `lookupStatus` is `found`; null when the store could not be resolved.',
					properties: {
						id: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						storeUrl: {
							type: 'string',
							nullable: true,
							description:
								'Canonical public URL for the shop storefront, when available.',
						},
						region: { type: 'string', nullable: true },
						rating: { type: 'number', nullable: true },
						soldCount: { type: 'integer', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						onSellProductCount: { type: 'integer', nullable: true },
						followerCount: { type: 'integer', nullable: true },
						videoCount: { type: 'integer', nullable: true },
					},
				},
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							image: {
								$ref: 'tiktok.Image',
								nullable: true,
								description:
									'Structured image size metadata when the image URL is available.',
							},
							shipFrom: { type: 'string', nullable: true },
							trustLabel: { type: 'string', nullable: true },
							labels: {
								type: 'array',
								description:
									'Promotional, shipping, and trust labels for the product card.',
								items: {
									type: 'object',
									properties: {
										text: { type: 'string' },
										type: { type: 'integer', nullable: true },
									},
								},
							},
							price: { $ref: 'tiktok.Price' },
							metrics: { $ref: 'tiktok.Metric2' },
							shop: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									logoUrl: { type: 'string', nullable: true },
								},
							},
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
								'Opaque cursor to pass as `cursor` on the next request when `hasMore` is true; otherwise null.',
						},
						hasMore: {
							type: 'boolean',
							description:
								'Whether another page of products can be requested for this store.',
						},
					},
				},
			},
		},
	}),
	'tiktok.listTrendingFeed': () => ({
		vendorId: 'tiktok.feed.trending.list',
		method: 'GET',
		path: '/v1/tiktok/feed/trending',
		fields: [
			['region', 'query', 'region'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				region: {
					type: 'string',
					description: 'Two-letter ISO 3166-1 country code for the request.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, requests a smaller response with fewer optional fields.',
				},
			},
			required: ['region'],
		},
		output: {
			type: 'object',
			properties: {
				items: {
					type: 'array',
					description:
						'Trending TikTok posts for this request. Repeat the same request for a fresh batch that may include new and overlapping posts.',
					items: {
						type: 'object',
						properties: {
							video: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									url: { type: 'string', nullable: true },
									caption: { type: 'string', nullable: true },
									createdAt: { type: 'string', nullable: true },
									region: { type: 'string', nullable: true },
									durationMs: { type: 'integer', nullable: true },
									mediaType: { type: 'string', enum: ['video', 'slideshow'] },
									isAd: { type: 'boolean' },
								},
							},
							author: {
								type: 'object',
								nullable: true,
								properties: {
									platformUserId: { type: 'string' },
									secUid: { type: 'string' },
									handle: { type: 'string', nullable: true },
									nickname: { type: 'string', nullable: true },
									verified: { type: 'boolean' },
									avatarUrl: { type: 'string', nullable: true },
									signature: { type: 'string', nullable: true },
									region: { type: 'string', nullable: true },
								},
							},
							metrics: { $ref: 'tiktok.Stat' },
							media: {
								type: 'object',
								properties: {
									thumbnailUrl: { type: 'string', nullable: true },
									downloadUrl: { type: 'string', nullable: true },
									downloadWithoutWatermarkUrl: {
										type: 'string',
										nullable: true,
									},
									slideshowImages: { type: 'array', items: { type: 'string' } },
								},
							},
							details: {
								type: 'object',
								additionalProperties: true,
								description:
									'Additional TikTok-native fields for this post, excluding fields already shown above.',
								properties: {},
							},
						},
					},
				},
				totalResults: { type: 'integer' },
			},
		},
	}),
	'tiktok.searchAdLibraryAds': () => ({
		vendorId: 'tiktok.adLibrary.ads.search.get',
		method: 'GET',
		path: '/v1/tiktok/ad-library/ads/search',
		fields: [
			['query', 'query', 'query'],
			['advertiserName', 'query', 'advertiserName'],
			['advertiserBusinessId', 'query', 'advertiserBusinessId'],
			['country', 'query', 'country'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['sortBy', 'query', 'sortBy'],
			['format', 'query', 'format'],
			['status', 'query', 'status'],
			['ageRanges', 'query', 'ageRanges'],
			['reach', 'query', 'reach'],
			['gender', 'query', 'gender'],
			['keywordOnly', 'query', 'keywordOnly'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 4096,
					description: 'Keyword to search the public TikTok Ads Library.',
				},
				advertiserName: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Search the public TikTok Ads Library by advertiser name.',
				},
				advertiserBusinessId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						"TikTok advertiser business ID, from `advertiserMatches[].businessId` or an ad's `advertiserBusinessId`. Pins an advertiser search to that exact advertiser. Requires `advertiserName`.",
				},
				country: {
					anyOf: [
						{
							type: 'string',
							enum: [
								'ALL',
								'AT',
								'BE',
								'BG',
								'BR',
								'CH',
								'CY',
								'CZ',
								'DE',
								'DK',
								'EE',
								'ES',
								'FI',
								'FR',
								'GB',
								'GR',
								'HR',
								'HU',
								'IE',
								'IS',
								'IT',
								'LI',
								'LT',
								'LU',
								'LV',
								'MT',
								'NL',
								'NO',
								'PL',
								'PT',
								'RO',
								'SE',
								'SI',
								'SK',
								'TR',
							],
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						"Country the ad was shown in (its targeting or delivery country, not the advertiser's). Case-insensitive. Omit it, or use `ALL`, for every supported country. The US isn't supported.",
				},
				startDate: {
					type: 'string',
					description:
						'Only ads last shown on or after this date (UTC, YYYY-MM-DD). Use with `endDate`. Without both, the search covers the last 30 days. A narrower window means fewer pages to read.',
				},
				endDate: {
					type: 'string',
					description:
						'Only ads last shown on or before this date (UTC, YYYY-MM-DD, inclusive). Use with `startDate`.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'last-shown'],
					description:
						"Order of the ads. `last-shown` lists the most recently shown ads first, by the day each ad was last shown: ads of an earlier day keep TikTok's order within that day, and today's ads are sorted by time within each page. When the full order isn't available, each page is still sorted by last-shown time, newest first, but not across pages; ads without a last-shown time come last. Results are TikTok's live data, so an ad shown again while you page can move. A page can be empty while `hasMore` is true; a page with no ads costs no credits.",
				},
				format: {
					type: 'string',
					enum: ['all', 'video', 'image', 'text'],
					description:
						'Ad format: `video`, `image` (photo or carousel ads) or `text`. Omit it, or use `all`, for every format.',
				},
				status: {
					type: 'string',
					enum: ['active', 'inactive', 'all'],
					description:
						'Delivery status: `active` (the default) for ads TikTok shows as currently delivering, `inactive` for ads no longer delivering, `all` for both.',
				},
				ageRanges: {
					type: 'string',
					maxLength: 4096,
					description:
						'Target age ranges, comma-separated: any of `13-17`, `18-24`, `25-34`, `35-44`, `45-54` and `55+`. Omit it, or use `all`, for every age.',
				},
				reach: {
					type: 'string',
					maxLength: 4096,
					description:
						'Unique reach (how many unique users saw the ad), comma-separated: any of `0-10K`, `10K-100K` and `100K+`. Case-insensitive. Omit it, or use `all`, for every reach.',
				},
				gender: {
					type: 'string',
					enum: ['all', 'female', 'male'],
					description:
						'Target gender: `female` or `male`. Omit it, or use `all`, for every gender.',
				},
				keywordOnly: {
					type: 'boolean',
					description:
						"With `query`, match the ads' keywords only, not advertiser names. This can return a different set of ads. Default `false`.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				advertiserName: {
					type: 'string',
					nullable: true,
					description:
						'Advertiser name filter that was evaluated, when searching by advertiser.',
				},
				resolvedAdvertiserName: {
					type: 'string',
					nullable: true,
					description:
						'Advertiser TikTok resolved `advertiserName` to, when searching by advertiser and a match was found.',
				},
				advertiserMatches: {
					type: 'array',
					description:
						'Advertisers TikTok matched to `advertiserName`. Empty for keyword searches or when none are reported.',
					items: {
						type: 'object',
						description:
							'An advertiser TikTok matched to the requested advertiser name.',
						properties: {
							name: { type: 'string' },
							businessId: {
								type: 'string',
								description:
									'TikTok advertiser business ID. Pass it as `advertiserBusinessId`, with this `name` as `advertiserName`, to search only this advertiser.',
							},
						},
					},
				},
				source: {
					type: 'string',
					nullable: true,
					enum: ['tiktok_ads_library', 'top_ads', null],
					description:
						'Listing source when reported. `tiktok_ads_library` is the public Ads Library.',
				},
				ads: {
					type: 'array',
					description:
						'Ads returned for the requested search. This array may be empty when no ads match. Ads earlier pages of the same search returned are left out (about the last 250 are remembered), so a page can hold fewer ads, or none with `page.hasMore`…',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							brandName: { type: 'string', nullable: true },
							cost: { type: 'number', nullable: true },
							ctr: { type: 'number', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							industryKey: { type: 'string', nullable: true },
							objective: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							firstShownAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the ad was first shown, when available.',
							},
							lastShownAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the ad was last shown, when available.',
							},
							estimatedAudience: { type: 'string', nullable: true },
							video: { $ref: 'tiktok.Video', nullable: true },
							advertiserBusinessId: {
								type: 'string',
								nullable: true,
								description:
									"TikTok business ID of the ad's advertiser when available. Pass it as `advertiserBusinessId` with `advertiserName` to search only that advertiser.",
							},
							format: {
								type: 'string',
								nullable: true,
								enum: ['video', 'images', null],
								description:
									'Creative format: `video` for video ads, `images` for photo or carousel ads. Null when no creative is reported.',
							},
							videos: {
								type: 'array',
								description:
									'Every video creative reported for the ad. `video` is the first entry. Empty for image ads.',
								items: { $ref: 'tiktok.Video' },
							},
							imageUrls: {
								type: 'array',
								description:
									'Image URLs for photo or carousel ads, in display order. Empty for video ads.',
								items: { type: 'string' },
							},
							category: {
								type: 'string',
								nullable: true,
								description:
									'Ad category as TikTok labels it, such as `News & Entertainment`, when available.',
							},
							moderation: { $ref: 'tiktok.Moderation' },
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
						totalResultsEstimate: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'tiktok.searchHashtags': () => ({
		vendorId: 'tiktok.search.hashtag.list',
		method: 'GET',
		path: '/v1/tiktok/search/hashtags',
		fields: [
			['hashtag', 'query', 'hashtag'],
			['region', 'query', 'region'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
			['labels', 'query', 'labels'],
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
				region: {
					type: 'string',
					description:
						'Optional ISO 3166-1 country code for the request. This sets the proxy region and does not filter results to that country only.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				trim: {
					type: 'boolean',
					nullable: true,
					description:
						'Whether to request a smaller response with fewer fields.',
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
				hashtag: { type: 'string' },
				region: { type: 'string', nullable: true },
				videos: {
					type: 'array',
					description:
						"TikTok videos matching the hashtag in order. Videos earlier pages of the same search returned are left out (about the last 250 are remembered), so a page can hold fewer videos, or none with `page.hasMore` still true: that page isn't…",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							caption: { type: 'string', nullable: true },
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp when the video was created, when available.',
							},
							url: { type: 'string', nullable: true },
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN thumbnail or cover URL when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
							},
							durationMs: { type: 'integer', nullable: true },
							pinned: { type: 'boolean' },
							isAd: { type: 'boolean' },
							stats: { $ref: 'tiktok.Stat' },
							media: { $ref: 'tiktok.Media' },
							details: {
								type: 'object',
								additionalProperties: true,
								description:
									'Additional TikTok-native fields for this video (for example author, music, challenges, and full `video` and `statistics` objects). Keys that only duplicate the top-level fields are omitted.',
								properties: {},
							},
							author: { $ref: 'tiktok.Author2' },
							labels: {
								$ref: 'tiktok.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				totalVideos: { type: 'integer' },
				page: { $ref: 'tiktok.Page' },
			},
		},
	}),
	'tiktok.searchLive': () => ({
		vendorId: 'tiktok.search.live.list',
		method: 'GET',
		path: '/v1/tiktok/search/live',
		fields: [
			['query', 'query', 'query'],
			['region', 'query', 'region'],
			['maxViewers', 'query', 'maxViewers'],
			['maxLikes', 'query', 'maxLikes'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 256,
					description: 'Keyword to search live streams for.',
				},
				region: {
					type: 'string',
					description:
						'Optional ISO 3166-1 country code. Defaults to US. It sets where part of the search runs from (US, CA, BR, MX, AU, ID and PH; other countries search from US), and does not limit results to that country: results lean toward US streams.',
				},
				maxViewers: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 1000000000,
					description:
						'Only return streams with at most this many current viewers.',
				},
				maxLikes: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 1000000000,
					description:
						'Only return streams with at most this many total likes on the stream so far.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				region: {
					type: 'string',
					description:
						'Country code the region-dependent part of the search ran from (US unless a supported region was requested).',
				},
				rooms: {
					type: 'array',
					description:
						'Live streams matching the keyword, most relevant first, each room once. Filters are applied before the list is returned.',
					items: {
						type: 'object',
						properties: {
							roomId: { type: 'string' },
							title: { type: 'string', nullable: true },
							viewerCount: { type: 'integer', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							startedAt: { type: 'string', nullable: true },
							hashtag: {
								type: 'string',
								nullable: true,
								description:
									'Topic tag TikTok shows on the stream (for example Gaming), when set.',
							},
							game: { type: 'string', nullable: true },
							owner: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									handle: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
									followerCount: { type: 'integer', nullable: true },
								},
							},
							url: { type: 'string', nullable: true },
						},
					},
				},
				totalRooms: { type: 'integer' },
			},
		},
	}),
	'tiktok.searchShopProducts': () => ({
		vendorId: 'tiktok.shop.products.search',
		method: 'GET',
		path: '/v1/tiktok/shop/products/search',
		fields: [
			['query', 'query', 'query'],
			['page', 'query', 'page'],
			['region', 'query', 'region'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for TikTok Shop products.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description:
						'1-based results page number. Omit to request the first page. Pagination is page-based.',
				},
				region: {
					anyOf: [
						{
							type: 'string',
							enum: [
								'US',
								'GB',
								'DE',
								'FR',
								'IT',
								'ID',
								'MY',
								'MX',
								'PH',
								'SG',
								'ES',
								'TH',
								'VN',
								'BR',
								'JP',
								'IE',
							],
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Optional country or region code for the product search catalog. Catalogs: US, GB, DE, FR, IT, ID, MY, MX, PH, SG, ES, TH, VN, BR, JP. `IE` is accepted but TikTok Shop has no Irish catalog, so it returns no products.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							image: {
								$ref: 'tiktok.Image',
								nullable: true,
								description:
									'Structured image size metadata when the image URL is available.',
							},
							shipFrom: { type: 'string', nullable: true },
							trustLabel: { type: 'string', nullable: true },
							labels: {
								type: 'array',
								description:
									'Promotional, shipping, and trust labels for the product card.',
								items: {
									type: 'object',
									properties: {
										text: { type: 'string' },
										type: { type: 'integer', nullable: true },
									},
								},
							},
							price: { $ref: 'tiktok.Price' },
							metrics: { $ref: 'tiktok.Metric2' },
							shop: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									logoUrl: { type: 'string', nullable: true },
								},
							},
							categories: {
								type: 'array',
								description:
									"The product's category path, top level first; empty when not reported.",
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string' },
										level: { type: 'integer', nullable: true },
									},
								},
							},
							video: {
								type: 'object',
								nullable: true,
								description:
									'The featured TikTok video for the product, when the search shows one; otherwise null.',
								properties: {
									id: { type: 'string' },
									url: { type: 'string', nullable: true },
									caption: { type: 'string', nullable: true },
									createdAt: { type: 'string', nullable: true },
									durationMs: { type: 'integer', nullable: true },
									author: {
										type: 'object',
										nullable: true,
										properties: {
											platformUserId: { type: 'string', nullable: true },
											secUid: { type: 'string', nullable: true },
											handle: { type: 'string', nullable: true },
											nickname: { type: 'string', nullable: true },
											followerCount: { type: 'integer', nullable: true },
										},
									},
									metrics: { $ref: 'tiktok.Metric' },
								},
							},
						},
					},
				},
				totalProducts: {
					type: 'integer',
					description:
						'Total matching products reported for the search, when available.',
				},
				page: {
					type: 'object',
					properties: {
						currentPage: { type: 'integer' },
						nextPage: {
							type: 'integer',
							nullable: true,
							description:
								'Next page number to request when more results are available; otherwise null.',
						},
						hasMore: {
							type: 'boolean',
							description:
								'Whether more product pages are likely available for this search.',
						},
					},
				},
			},
		},
	}),
	'tiktok.searchSuggestions': () => ({
		vendorId: 'tiktok.search.suggestions.list',
		method: 'GET',
		path: '/v1/tiktok/search/suggestions',
		fields: [
			['query', 'query', 'query'],
			['region', 'query', 'region'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for TikTok suggestions.',
				},
				region: {
					type: 'string',
					description:
						'Optional two-letter ISO 3166-1 country code for localized suggestions.',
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
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							position: {
								type: 'integer',
								nullable: true,
								description:
									'Zero-based rank of this suggestion in the returned list, when available.',
							},
							language: { type: 'string', nullable: true },
							score: { type: 'number', nullable: true },
						},
					},
				},
				totalSuggestions: { type: 'integer' },
			},
		},
	}),
	'tiktok.searchTop': () => ({
		vendorId: 'tiktok.search.top.list',
		method: 'GET',
		path: '/v1/tiktok/search/top',
		fields: [
			['query', 'query', 'query'],
			['datePosted', 'query', 'datePosted'],
			['sortBy', 'query', 'sortBy'],
			['region', 'query', 'region'],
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
					description: 'Search query text for TikTok Top results.',
				},
				datePosted: {
					type: 'string',
					enum: [
						'yesterday',
						'this-week',
						'this-month',
						'last-3-months',
						'last-6-months',
						'all-time',
					],
					description: 'Optional upload date filter for video results.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'most-liked', 'date-posted'],
					description: 'Optional sort order for search results.',
				},
				region: {
					type: 'string',
					description:
						'Optional two-letter ISO 3166-1 country code for localized search results. With a region other than US and a `datePosted` filter or `sortBy=date-posted`, results combine the newest matching posts worldwide with posts found from that region, filtered to the date window and sorted as asked. Not available for CU: such a request answers 400 `bad_request` (not charged).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response. A cursor may be used for a few requests in all, retries included; past that, the request answers 400 `bad_request` (not charged): start the search again without `cursor`.',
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
				query: { type: 'string' },
				items: {
					type: 'array',
					description:
						"Matching TikTok posts (videos and photo slideshows). Posts earlier pages of the same search returned are left out (about the last 250 are remembered), so a page can hold fewer posts, or none with `page.hasMore` still true: that page isn't…",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							caption: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							mediaType: { type: 'string', enum: ['video', 'slideshow'] },
							pinned: { type: 'boolean' },
							isAd: { type: 'boolean' },
							stats: { $ref: 'tiktok.Stat' },
							media: {
								type: 'object',
								properties: {
									downloadUrl: { type: 'string', nullable: true },
									downloadWithoutWatermarkUrl: {
										type: 'string',
										nullable: true,
									},
									slideshowImages: {
										type: 'array',
										description:
											'Ordered image URLs for photo slideshow posts. Empty for videos.',
										items: { type: 'string' },
									},
								},
							},
							author: { $ref: 'tiktok.Author2' },
							details: {
								type: 'object',
								additionalProperties: true,
								properties: {},
							},
							labels: {
								$ref: 'tiktok.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'tiktok.Page2' },
			},
		},
	}),
	'tiktok.searchUsers': () => ({
		vendorId: 'tiktok.users.search',
		method: 'GET',
		path: '/v1/tiktok/users/search',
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
					maxLength: 512,
					description: 'Search query text for TikTok users.',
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
				query: { type: 'string' },
				users: {
					type: 'array',
					description:
						"Users returned for the search query. Users earlier pages of the same search returned are left out (about the last 250 are remembered), so a page can hold fewer users, or none with `page.hasMore` still true: that page isn't charged, so…",
					items: {
						type: 'object',
						properties: {
							platform: { type: 'string', enum: ['tiktok'] },
							handle: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							bio: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							verified: { type: 'boolean' },
							profileUrl: { type: 'string' },
							privateAccount: { type: 'boolean' },
							platformUserId: { type: 'string' },
							secUid: {
								type: 'string',
								description:
									'TikTok stable user identifier for advanced integrations, when available.',
							},
							metrics: {
								type: 'object',
								properties: {
									followers: { type: 'integer', nullable: true },
									following: { type: 'integer', nullable: true },
									likes: { type: 'integer', nullable: true },
									posts: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
				totalUsers: { type: 'integer' },
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass in the next request when another page is available.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'tiktok.searchVideos': () => ({
		vendorId: 'tiktok.search.videos.list',
		method: 'GET',
		path: '/v1/tiktok/search',
		fields: [
			['query', 'query', 'query'],
			['datePosted', 'query', 'datePosted'],
			['sortBy', 'query', 'sortBy'],
			['region', 'query', 'region'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for TikTok videos.',
				},
				datePosted: {
					type: 'string',
					enum: [
						'yesterday',
						'this-week',
						'this-month',
						'last-3-months',
						'last-6-months',
						'all-time',
					],
					description: 'Optional upload date filter for video results.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'most-liked', 'date-posted'],
					description: 'Optional sort order for search results.',
				},
				region: {
					type: 'string',
					description:
						'Optional two-letter ISO 3166-1 country code for localized search results. With a region other than US and a `datePosted` filter or `sortBy=date-posted`, results combine the newest matching posts worldwide with posts found from that region, filtered to the date window and sorted as asked.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response. A later page can answer 503 (not charged); retry with the same `cursor`. A cursor may be used for a few requests in all, retries included; past that, the request answers 400 `bad_request` (not charged): start the search again without `cursor`.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, returns a smaller response with fewer fields.',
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
				query: { type: 'string' },
				videos: {
					type: 'array',
					description:
						"Matching TikTok videos. Videos earlier pages of the same search returned are left out (about the last 250 are remembered), so a page can hold fewer videos, or none with `page.hasMore` still true: that page isn't charged, so keep paging.",
					items: { $ref: 'tiktok.Video2' },
				},
				page: { $ref: 'tiktok.Page' },
			},
		},
	}),
};
export const tiktokDefinitions: Record<string, () => unknown> = {
	'tiktok.Author': () => ({
		type: 'object',
		properties: {
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			platformUserId: { type: 'string' },
			secUid: { type: 'string' },
		},
	}),
	'tiktok.Author2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			verified: { type: 'boolean' },
		},
	}),
	'tiktok.Ctr': () => ({
		type: 'object',
		properties: {
			metric: { type: 'string', nullable: true },
			analysis: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						second: { type: 'integer' },
						value: { type: 'number' },
					},
				},
			},
			duration: { type: 'integer', nullable: true },
			highlight: { type: 'array', items: { type: 'integer' } },
			percentile: { type: 'number', nullable: true },
		},
	}),
	'tiktok.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			video: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					url: { type: 'string' },
					caption: { type: 'string', nullable: true },
					createdAt: { type: 'string', nullable: true },
					region: { type: 'string', nullable: true },
					durationMs: { type: 'integer', nullable: true },
					mediaType: { type: 'string', enum: ['video', 'slideshow'] },
					isAd: { type: 'boolean' },
				},
			},
			author: {
				type: 'object',
				nullable: true,
				properties: {
					platformUserId: { type: 'string' },
					secUid: { type: 'string' },
					handle: { type: 'string' },
					nickname: { type: 'string', nullable: true },
					verified: { type: 'boolean' },
					avatarUrl: { type: 'string', nullable: true },
					signature: { type: 'string', nullable: true },
					region: { type: 'string', nullable: true },
					privateAccount: { type: 'boolean' },
				},
			},
			music: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					title: { type: 'string', nullable: true },
					author: { type: 'string', nullable: true },
					playUrl: { type: 'string', nullable: true },
					coverUrl: { type: 'string', nullable: true },
					durationSec: { type: 'number', nullable: true },
					isOriginal: { type: 'boolean' },
				},
			},
			metrics: { $ref: 'tiktok.Metric', nullable: true },
			media: {
				type: 'object',
				nullable: true,
				properties: {
					downloadUrl: { type: 'string', nullable: true },
					downloadWithoutWatermarkUrl: { type: 'string', nullable: true },
					thumbnailUrl: { type: 'string', nullable: true },
					dimensions: {
						type: 'object',
						properties: {
							width: { type: 'integer' },
							height: { type: 'integer' },
						},
					},
					slideshowImages: { type: 'array', items: { type: 'string' } },
				},
			},
			transcript: {
				type: 'object',
				nullable: true,
				description:
					'Populated only when `getTranscript=true` was passed and a transcript was available.',
				properties: {
					format: { type: 'string', enum: ['webvtt'] },
					content: { type: 'string' },
				},
			},
			downloads: {
				type: 'array',
				description:
					'Populated only when `downloadMedia=true` was passed and media was available.',
				items: {
					type: 'object',
					properties: {
						postId: { type: 'string' },
						originalUrl: {
							type: 'string',
							description:
								"The platform's own URL for the file. It can expire. When it isn't known, this is the same link as `cdnUrl`.",
						},
						cdnUrl: {
							type: 'string',
							description:
								"Link to the downloaded file, always on a Social Fetch domain. Normally it's on our media CDN and works until the file's retention ends (90 days).",
						},
						type: { type: 'string', enum: ['video', 'image'] },
					},
				},
			},
			shopProducts: {
				type: 'array',
				description:
					'TikTok Shop products linked from the video, in the order TikTok lists them. Empty when the video links none: a video that is only eligible for commission has no product here.',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						title: { type: 'string', nullable: true },
						sellerId: { type: 'string', nullable: true },
						currency: { type: 'string', nullable: true },
						price: {
							type: 'number',
							nullable: true,
							description:
								"Price TikTok reports for the product, in `currency`. `null` when TikTok does not publish one, which is the usual case: it rarely includes the price in a video's data.",
						},
						url: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
					},
				},
			},
			details: {
				type: 'object',
				additionalProperties: true,
				description:
					'Additional TikTok-native fields from the post (author, music, video, etc.), minus keys already promoted above.',
				properties: {},
			},
		},
	}),
	'tiktok.Image': () => ({
		type: 'object',
		properties: {
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			url: { anyOf: [{ type: 'string' }, { nullable: true }] },
		},
	}),
	'tiktok.Label': () => ({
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
	'tiktok.Media': () => ({
		type: 'object',
		properties: {
			downloadUrl: {
				type: 'string',
				nullable: true,
				description:
					'Source-platform CDN download URL, usually with watermark, when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
			},
			downloadWithoutWatermarkUrl: {
				type: 'string',
				nullable: true,
				description:
					'Source-platform CDN download URL without watermark when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Preferred over the watermarked URL when both are present.',
			},
		},
	}),
	'tiktok.Metric': () => ({
		type: 'object',
		properties: {
			views: { type: 'integer', nullable: true },
			likes: { type: 'integer', nullable: true },
			comments: { type: 'integer', nullable: true },
			shares: { type: 'integer', nullable: true },
			saves: { type: 'integer', nullable: true },
		},
	}),
	'tiktok.Metric2': () => ({
		type: 'object',
		properties: {
			sold: { type: 'integer', nullable: true },
			reviews: { type: 'integer', nullable: true },
			rating: { type: 'number', nullable: true },
		},
	}),
	'tiktok.Moderation': () => ({
		type: 'object',
		properties: {
			auditStatus: {
				type: 'string',
				nullable: true,
				description:
					'Review status code exactly as TikTok reports it, such as `1`. TikTok does not document these codes. Null when not reported.',
			},
			rejectionReason: {
				type: 'string',
				nullable: true,
				description:
					'Rejection details as TikTok reports them, when the ad was rejected. Null otherwise.',
			},
		},
	}),
	'tiktok.Page': () => ({
		type: 'object',
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more videos are available.',
			},
			hasMore: { type: 'boolean' },
		},
	}),
	'tiktok.Page2': () => ({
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
	'tiktok.Price': () => ({
		type: 'object',
		properties: {
			currencyCode: { type: 'string', nullable: true },
			currencySymbol: { type: 'string', nullable: true },
			current: { type: 'string', nullable: true },
			original: { type: 'string', nullable: true },
			discountText: { type: 'string', nullable: true },
			savingText: { type: 'string', nullable: true },
		},
	}),
	'tiktok.Stat': () => ({
		type: 'object',
		properties: {
			views: { type: 'integer' },
			likes: { type: 'integer' },
			comments: { type: 'integer' },
			shares: { type: 'integer' },
			saves: { type: 'integer' },
		},
	}),
	'tiktok.Video': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			durationSeconds: {
				type: 'number',
				nullable: true,
				description:
					'Video duration in seconds when available. Null for results from the public TikTok Ads Library, which does not report duration.',
			},
			coverUrl: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			urls: {
				type: 'object',
				nullable: true,
				properties: {
					p360: { type: 'string', nullable: true },
					p480: { type: 'string', nullable: true },
					p540: { type: 'string', nullable: true },
					p720: { type: 'string', nullable: true },
					p1080: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'tiktok.Video2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			caption: { type: 'string', nullable: true },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO-8601 timestamp when the video was created, when available.',
			},
			url: { type: 'string', nullable: true },
			thumbnailUrl: {
				type: 'string',
				nullable: true,
				description:
					'Source-platform CDN thumbnail or cover URL when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
			},
			durationMs: { type: 'integer', nullable: true },
			pinned: { type: 'boolean' },
			isAd: { type: 'boolean' },
			stats: { $ref: 'tiktok.Stat' },
			media: { $ref: 'tiktok.Media' },
			details: {
				type: 'object',
				additionalProperties: true,
				description:
					'Additional TikTok-native fields for this video (for example author, music, challenges, and full `video` and `statistics` objects). Keys that only duplicate the top-level fields are omitted.',
				properties: {},
			},
			labels: {
				$ref: 'tiktok.Label',
				nullable: true,
				description:
					"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
			},
		},
	}),
};
