// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const sephoraOperations: Record<string, () => unknown> = {
	'sephora.getBrandProducts': () => ({
		vendorId: 'sephora.brand.products.list',
		method: 'GET',
		path: '/v1/sephora/brand/products',
		fields: [
			['brand', 'query', 'brand'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				brand: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Brand name as Sephora shows it (`rhode`, `The Ordinary`), its slug (`the-ordinary`) or brand page URL (`https://www.sephora.com/brand/the-ordinary`). Case does not matter.',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'bestselling',
						'top_rated',
						'newest',
						'price_high_to_low',
						'price_low_to_high',
					],
					description:
						'Order of the products: `relevance` (default), `bestselling`, `top_rated`, `newest`, `price_high_to_low` or `price_low_to_high`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description: 'Products per page, 1 to 60. Default: 60.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['brand'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				brand: { type: 'string', nullable: true },
				totalResults: { type: 'integer', nullable: true },
				products: { type: 'array', items: { $ref: 'sephora.Product' } },
				facets: { type: 'array', items: { $ref: 'sephora.Facet' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'sephora.getCategory': () => ({
		vendorId: 'sephora.category.get',
		method: 'GET',
		path: '/v1/sephora/category',
		fields: [['category', 'query', 'category']],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						'Category id (`cat150006`), category page URL (`https://www.sephora.com/shop/skincare`) or its slug (`skincare`).',
				},
			},
			required: ['category'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				category: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						productCount: { type: 'integer', nullable: true },
						parents: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
								},
							},
						},
						children: {
							type: 'array',
							description:
								'Every subcategory below it, each parent before its children.',
							items: { $ref: 'sephora.Children' },
						},
					},
				},
			},
		},
	}),
	'sephora.getCategoryProducts': () => ({
		vendorId: 'sephora.category.products.list',
		method: 'GET',
		path: '/v1/sephora/category/products',
		fields: [
			['category', 'query', 'category'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						'Category id (`cat150006`), category page URL (`https://www.sephora.com/shop/skincare`) or its slug (`skincare`).',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'bestselling',
						'top_rated',
						'newest',
						'price_high_to_low',
						'price_low_to_high',
					],
					description:
						'Order of the products: `relevance` (default), `bestselling`, `top_rated`, `newest`, `price_high_to_low` or `price_low_to_high`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description: 'Products per page, 1 to 60. Default: 60.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['category'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				category: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
				totalResults: { type: 'integer', nullable: true },
				products: { type: 'array', items: { $ref: 'sephora.Product' } },
				facets: { type: 'array', items: { $ref: 'sephora.Facet' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'sephora.getProduct': () => ({
		vendorId: 'sephora.product.get',
		method: 'GET',
		path: '/v1/sephora/product',
		fields: [
			['productId', 'query', 'productId'],
			['skuId', 'query', 'skuId'],
		],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description:
						'Sephora product id (`P442563`) or product page URL (`https://www.sephora.com/product/aha-30-bha-2-peeling-solution-P442563`).',
				},
				skuId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{4,12}$' },
						{ type: 'integer' },
					],
					description:
						'Shade or size to select (`2210607`); `selectedSkuId` echoes it. Default: the one the product page opens on.',
				},
			},
			required: ['productId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						url: { type: 'string' },
						brand: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string' },
								url: { type: 'string', nullable: true },
							},
						},
						category: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string' },
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						breadcrumbs: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						lovesCount: { type: 'integer', nullable: true },
						description: { type: 'string', nullable: true },
						longDescription: { type: 'string', nullable: true },
						suggestedUsage: { type: 'string', nullable: true },
						currency: { type: 'string' },
						variationType: { type: 'string', nullable: true },
						selectedSkuId: { type: 'string', nullable: true },
						skus: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									url: { type: 'string', nullable: true },
									size: { type: 'string', nullable: true },
									variationValue: { type: 'string', nullable: true },
									variationDescription: { type: 'string', nullable: true },
									price: { type: 'number', nullable: true },
									listPrice: { type: 'number', nullable: true },
									salePrice: { type: 'number', nullable: true },
									valuePrice: { type: 'number', nullable: true },
									priceText: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									imageUrls: { type: 'array', items: { type: 'string' } },
									isOutOfStock: { type: 'boolean', nullable: true },
									isOnlyFewLeft: { type: 'boolean', nullable: true },
									isNew: { type: 'boolean', nullable: true },
									isLimitedEdition: { type: 'boolean', nullable: true },
									isOnlineOnly: { type: 'boolean', nullable: true },
									isSephoraExclusive: { type: 'boolean', nullable: true },
									isAppExclusive: { type: 'boolean', nullable: true },
									isMembersOnly: { type: 'boolean', nullable: true },
									isReturnable: { type: 'boolean', nullable: true },
									isPickupEligible: { type: 'boolean', nullable: true },
									isSameDayEligible: { type: 'boolean', nullable: true },
									maxPurchaseQuantity: { type: 'integer', nullable: true },
									attributes: {
										type: 'array',
										description:
											'Product attributes for this sku: skin type, finish, and so on.',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												label: { type: 'string' },
												values: { type: 'array', items: { type: 'string' } },
												codes: {
													type: 'array',
													description:
														"The same values as the site's codes, in the same order, e.g. `normalSk`.",
													items: { type: 'string' },
												},
											},
										},
									},
									ingredients: { type: 'string', nullable: true },
									disclosures: { type: 'string', nullable: true },
								},
							},
						},
						highlights: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
						videos: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									title: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
						reviewSummary: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string', nullable: true },
								pros: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string' },
											count: { type: 'integer', nullable: true },
										},
									},
								},
								cons: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string' },
											count: { type: 'integer', nullable: true },
										},
									},
								},
							},
						},
						relatedSearches: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'sephora.getProductQuestions': () => ({
		vendorId: 'sephora.product.questions.list',
		method: 'GET',
		path: '/v1/sephora/product/questions',
		fields: [
			['productId', 'query', 'productId'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description:
						'Sephora product id (`P442563`) or product page URL (`https://www.sephora.com/product/aha-30-bha-2-peeling-solution-P442563`).',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'oldest', 'most_answered', 'recently_answered'],
					description:
						'Order of the questions: `newest` (default), `oldest`, `most_answered` or `recently_answered`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Questions per page, 1 to 100. Default: 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['productId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Sephora has no product with this id; a product with no questions is `found` with an empty list.',
				},
				productId: { type: 'string' },
				totalResults: { type: 'integer', nullable: true },
				questions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							productId: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							details: { type: 'string', nullable: true },
							submittedAt: { type: 'string', nullable: true },
							authorNickname: { type: 'string', nullable: true },
							answerCount: { type: 'integer', nullable: true },
							helpfulCount: { type: 'integer', nullable: true },
							notHelpfulCount: { type: 'integer', nullable: true },
							answers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										text: { type: 'string', nullable: true },
										submittedAt: { type: 'string', nullable: true },
										authorNickname: { type: 'string', nullable: true },
										isBrandAnswer: { type: 'boolean', nullable: true },
										isBestAnswer: { type: 'boolean', nullable: true },
										helpfulCount: { type: 'integer', nullable: true },
										notHelpfulCount: { type: 'integer', nullable: true },
									},
								},
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'sephora.getProductReviews': () => ({
		vendorId: 'sephora.product.reviews.list',
		method: 'GET',
		path: '/v1/sephora/product/reviews',
		fields: [
			['productId', 'query', 'productId'],
			['sort', 'query', 'sort'],
			['rating', 'query', 'rating'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description:
						'Sephora product id (`P442563`) or product page URL (`https://www.sephora.com/product/aha-30-bha-2-peeling-solution-P442563`).',
				},
				sort: {
					type: 'string',
					enum: [
						'newest',
						'oldest',
						'highest_rating',
						'lowest_rating',
						'most_helpful',
					],
					description:
						'Order of the reviews: `newest` (default), `oldest`, `highest_rating`, `lowest_rating` or `most_helpful`.',
				},
				rating: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description:
						'Only reviews with this many stars, 1 to 5. Default: every rating.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Reviews per page, 1 to 100. Default: 30.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['productId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Sephora has no product with this id; a product with no reviews is `found` with an empty list.',
				},
				productId: { type: 'string' },
				totalResults: { type: 'integer', nullable: true },
				stats: {
					type: 'object',
					nullable: true,
					properties: {
						averageRating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						recommendedCount: { type: 'integer', nullable: true },
						notRecommendedCount: { type: 'integer', nullable: true },
						ratingDistribution: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									rating: { type: 'integer' },
									count: { type: 'integer' },
								},
							},
						},
						photoCount: { type: 'integer', nullable: true },
						firstReviewAt: {
							type: 'string',
							nullable: true,
							description:
								'When the first review was posted. ISO 8601 UTC; null when not shown.',
						},
						lastReviewAt: {
							type: 'string',
							nullable: true,
							description:
								'When the latest review was posted. ISO 8601 UTC; null when not shown.',
						},
					},
				},
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							productId: {
								type: 'string',
								nullable: true,
								description:
									'Product the review was written for; a related shade or size of the same family can differ from `productId`.',
							},
							rating: { type: 'integer', nullable: true },
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							submittedAt: { type: 'string', nullable: true },
							authorNickname: { type: 'string', nullable: true },
							authorLocation: { type: 'string', nullable: true },
							isRecommended: { type: 'boolean', nullable: true },
							isIncentivized: { type: 'boolean', nullable: true },
							isVerifiedPurchaser: { type: 'boolean', nullable: true },
							isStaff: { type: 'boolean', nullable: true },
							isSyndicated: { type: 'boolean', nullable: true },
							helpfulCount: { type: 'integer', nullable: true },
							notHelpfulCount: { type: 'integer', nullable: true },
							locale: { type: 'string', nullable: true },
							attributes: {
								type: 'array',
								description:
									'What the reviewer said about themselves: skin type, age range and more.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: { type: 'string', nullable: true },
										value: { type: 'string', nullable: true },
									},
								},
							},
							photos: { type: 'array', items: { $ref: 'sephora.Photo' } },
							videos: { type: 'array', items: { $ref: 'sephora.Photo' } },
							brandResponses: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string', nullable: true },
										text: { type: 'string', nullable: true },
										respondedAt: { type: 'string', nullable: true },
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
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'sephora.getSearchSuggestions': () => ({
		vendorId: 'sephora.search.suggestions.list',
		method: 'GET',
		path: '/v1/sephora/search/suggestions',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'What the shopper has typed so far, up to 100 characters (`lip`).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				suggestions: { type: 'array', items: { type: 'string' } },
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
				products: { type: 'array', items: { $ref: 'sephora.Product' } },
			},
		},
	}),
	'sephora.getStore': () => ({
		vendorId: 'sephora.store.get',
		method: 'GET',
		path: '/v1/sephora/store',
		fields: [['store', 'query', 'store']],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						'Store slug (`centerra`) or store page URL (`https://www.sephora.com/happening/stores/centerra`).',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				store: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
						type: { type: 'string', nullable: true },
						address: {
							type: 'object',
							properties: {
								line1: { type: 'string', nullable: true },
								line2: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
								postalCode: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
							},
						},
						phone: { type: 'string', nullable: true },
						latitude: { type: 'number', nullable: true },
						longitude: { type: 'number', nullable: true },
						timeZone: { type: 'string', nullable: true },
						hours: { $ref: 'sephora.Hour', nullable: true },
						curbsideHours: { $ref: 'sephora.Hour', nullable: true },
						specialHours: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									startDate: { type: 'string', nullable: true },
									endDate: { type: 'string', nullable: true },
									hours: { type: 'string', nullable: true },
									reason: { type: 'string', nullable: true },
								},
							},
						},
						services: {
							type: 'object',
							properties: {
								onlinePickup: { type: 'boolean', nullable: true },
								inStorePickup: { type: 'boolean', nullable: true },
								curbsidePickup: { type: 'boolean', nullable: true },
								beautyServices: { type: 'boolean', nullable: true },
								events: { type: 'boolean', nullable: true },
							},
						},
						message: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'sephora.listBrands': () => ({
		vendorId: 'sephora.brands.list',
		method: 'GET',
		path: '/v1/sephora/brands',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				totalBrands: { type: 'integer' },
				brands: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							name: { type: 'string' },
							slug: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							productCount: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'sephora.listCategories': () => ({
		vendorId: 'sephora.categories.list',
		method: 'GET',
		path: '/v1/sephora/categories',
		fields: [['depth', 'query', 'depth']],
		input: {
			type: 'object',
			properties: {
				depth: {
					type: 'integer',
					minimum: 0,
					maximum: 3,
					description:
						'Levels of subcategories to include under each top-level category, 0 to 3. Default: 0.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				totalProducts: { type: 'integer', nullable: true },
				categories: {
					type: 'array',
					description:
						'Top-level categories and their subcategories to `depth`, each parent before its children.',
					items: { $ref: 'sephora.Children' },
				},
			},
		},
	}),
	'sephora.listStores': () => ({
		vendorId: 'sephora.stores.list',
		method: 'GET',
		path: '/v1/sephora/stores',
		fields: [
			['country', 'query', 'country'],
			['region', 'query', 'region'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					enum: ['US', 'CA'],
					description:
						'Only stores in this country: `US` or `CA`. Default: both.',
				},
				region: {
					type: 'string',
					minLength: 2,
					maxLength: 60,
					description:
						'Only stores in this state or province, by code (`CA`, `ON`) or name (`California`, `Ontario`), as `/v1/sephora/store` gives it. Case does not matter.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Stores per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				totalResults: { type: 'integer' },
				stores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							slug: { type: 'string' },
							name: { type: 'string', nullable: true },
							url: { type: 'string' },
							country: { type: 'string', nullable: true },
							region: {
								type: 'string',
								nullable: true,
								description:
									'State or province code, e.g. `CO`, as `/v1/sephora/store` gives it.',
							},
							regionName: { type: 'string', nullable: true },
							isInsideKohls: { type: 'boolean' },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'sephora.search': () => ({
		vendorId: 'sephora.search.list',
		method: 'GET',
		path: '/v1/sephora/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Words to search for, up to 100 characters (`vitamin c serum`).',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'bestselling',
						'top_rated',
						'newest',
						'price_high_to_low',
						'price_low_to_high',
					],
					description:
						'Order of the products: `relevance` (default), `bestselling`, `top_rated`, `newest`, `price_high_to_low` or `price_low_to_high`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description: 'Products per page, 1 to 60. Default: 60.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				totalResults: { type: 'integer', nullable: true },
				products: { type: 'array', items: { $ref: 'sephora.Product' } },
				facets: { type: 'array', items: { $ref: 'sephora.Facet' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				relatedSearches: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
};
export const sephoraDefinitions: Record<string, () => unknown> = {
	'sephora.Children': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			productCount: { type: 'integer', nullable: true },
			parentId: { type: 'string', nullable: true },
			level: { type: 'integer' },
		},
	}),
	'sephora.Facet': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			label: { type: 'string', nullable: true },
			options: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						value: { type: 'string' },
						label: { type: 'string', nullable: true },
						count: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'sephora.Hour': () => ({
		type: 'object',
		properties: {
			monday: { type: 'string', nullable: true },
			tuesday: { type: 'string', nullable: true },
			wednesday: { type: 'string', nullable: true },
			thursday: { type: 'string', nullable: true },
			friday: { type: 'string', nullable: true },
			saturday: { type: 'string', nullable: true },
			sunday: { type: 'string', nullable: true },
		},
	}),
	'sephora.Photo': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			caption: { type: 'string', nullable: true },
		},
	}),
	'sephora.Product': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			brand: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			skuId: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			rating: { type: 'number', nullable: true },
			reviewCount: { type: 'integer', nullable: true },
			price: { type: 'number', nullable: true },
			listPrice: { type: 'number', nullable: true },
			valuePrice: { type: 'number', nullable: true },
			currency: { type: 'string' },
			size: { type: 'string', nullable: true },
			variationType: { type: 'string', nullable: true },
			variationValue: { type: 'string', nullable: true },
			variantCount: { type: 'integer', nullable: true },
			isOnSale: { type: 'boolean', nullable: true },
			isNew: { type: 'boolean', nullable: true },
			isBestseller: { type: 'boolean', nullable: true },
			isLimitedEdition: { type: 'boolean', nullable: true },
			isOnlineOnly: { type: 'boolean', nullable: true },
			isSephoraExclusive: { type: 'boolean', nullable: true },
		},
	}),
};
