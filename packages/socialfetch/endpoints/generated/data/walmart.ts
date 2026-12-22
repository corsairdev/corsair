// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const walmartOperations: Record<string, () => unknown> = {
	'walmart.getCategoryProducts': () => ({
		vendorId: 'walmart.category.products.list',
		method: 'GET',
		path: '/v1/walmart/category/products',
		fields: [
			['category', 'query', 'category'],
			['sort', 'query', 'sort'],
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
						'Category id (`5427`, or `5427_486190` for a subcategory) or category page URL (`https://www.walmart.com/browse/baby/5427`).',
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
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['category'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Walmart has no category with this id. A department that is only a landing page (`4171`, Toys) is a 400 naming its subcategory ids.',
				},
				category: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
				breadcrumbs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							name: { type: 'string' },
							url: { type: 'string', nullable: true },
						},
					},
				},
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Products matching, across every page, as Walmart counts them; null when it does not say.',
				},
				products: { type: 'array', items: { $ref: 'walmart.Product' } },
				sponsoredProducts: {
					type: 'array',
					description:
						'Paid placements on this page. Walmart repeats them across pages, so they are kept apart from `products`.',
					items: { $ref: 'walmart.Product' },
				},
				page: { $ref: 'walmart.Page' },
			},
		},
	}),
	'walmart.getProduct': () => ({
		vendorId: 'walmart.product.get',
		method: 'GET',
		path: '/v1/walmart/product',
		fields: [['productId', 'query', 'productId']],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description:
						'Walmart item id (`16101019327`) or product page URL (`https://www.walmart.com/ip/Beautiful-3-Qt-Air-Fryer/16101019327`).',
				},
			},
			required: ['productId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				productId: { type: 'string' },
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						productId: { type: 'string', nullable: true },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
						brand: { type: 'string', nullable: true },
						brandUrl: { type: 'string', nullable: true },
						model: { type: 'string', nullable: true },
						manufacturerProductId: { type: 'string', nullable: true },
						upc: { type: 'string', nullable: true },
						productType: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						longDescription: { type: 'string', nullable: true },
						highlights: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									value: { type: 'string' },
								},
							},
						},
						specifications: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									value: { type: 'string' },
								},
							},
						},
						imageUrls: { type: 'array', items: { type: 'string' } },
						categories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						currency: { type: 'string' },
						price: { type: 'number', nullable: true },
						priceText: { type: 'string', nullable: true },
						wasPrice: { type: 'number', nullable: true },
						listPrice: { type: 'number', nullable: true },
						unitPriceText: { type: 'string', nullable: true },
						savingsText: { type: 'string', nullable: true },
						availability: { type: 'string', nullable: true },
						offerId: { type: 'string', nullable: true },
						seller: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
								type: {
									type: 'string',
									nullable: true,
									description:
										'`INTERNAL` for Walmart itself, `EXTERNAL` for a marketplace seller.',
								},
								url: { type: 'string', nullable: true },
								rating: { type: 'number', nullable: true },
								reviewCount: { type: 'integer', nullable: true },
							},
						},
						isFulfilledByWalmart: { type: 'boolean', nullable: true },
						conditionOffers: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									offerId: { type: 'string', nullable: true },
									condition: { type: 'string', nullable: true },
									price: { type: 'number', nullable: true },
									priceText: { type: 'string', nullable: true },
									availability: { type: 'string', nullable: true },
								},
							},
						},
						offerCount: {
							type: 'integer',
							nullable: true,
							description:
								'Offers for the item across every seller, the shown one included.',
						},
						additionalOfferCount: { type: 'integer', nullable: true },
						orderLimit: { type: 'integer', nullable: true },
						returnPolicy: { type: 'string', nullable: true },
						badges: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									key: { type: 'string', nullable: true },
									text: { type: 'string' },
								},
							},
						},
						variantDimensions: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									values: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'string' },
												name: { type: 'string', nullable: true },
												availability: { type: 'string', nullable: true },
												isSelected: { type: 'boolean' },
												swatchImageUrl: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
						variants: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									productId: { type: 'string' },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									values: { type: 'array', items: { type: 'string' } },
									price: { type: 'number', nullable: true },
									priceText: { type: 'string', nullable: true },
									availability: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'walmart.getProductReviews': () => ({
		vendorId: 'walmart.product.reviews.list',
		method: 'GET',
		path: '/v1/walmart/product/reviews',
		fields: [
			['productId', 'query', 'productId'],
			['sort', 'query', 'sort'],
			['rating', 'query', 'rating'],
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
						'Walmart item id (`16101019327`) or product page URL (`https://www.walmart.com/ip/Beautiful-3-Qt-Air-Fryer/16101019327`).',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'newest',
						'oldest',
						'highest_rating',
						'lowest_rating',
						'most_helpful',
					],
					description:
						'Order of the reviews: `relevance` (default), `newest`, `oldest`, `highest_rating`, `lowest_rating` or `most_helpful`.',
				},
				rating: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description:
						'Only reviews with this many stars, 1 to 5. Default: every rating.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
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
						'`not_found` when Walmart has no product with this id; a product with no reviews is `found` with an empty list.',
				},
				productId: { type: 'string' },
				productName: { type: 'string', nullable: true },
				totalResults: { type: 'integer', nullable: true },
				stats: {
					type: 'object',
					nullable: true,
					properties: {
						averageRating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						reviewsWithTextCount: { type: 'integer', nullable: true },
						recommendedPercentage: { type: 'number', nullable: true },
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
						aspects: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string' },
									mentionCount: { type: 'integer', nullable: true },
								},
							},
						},
						summary: {
							type: 'array',
							description:
								"The site's summary of what reviewers say; empty when it shows none.",
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									label: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
									polarity: { type: 'string', nullable: true },
								},
							},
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
									'Item the review was written for; another variant of the same product can differ from `productId`.',
							},
							rating: { type: 'integer', nullable: true },
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							submittedAt: { type: 'string', nullable: true },
							authorId: { type: 'string', nullable: true },
							authorNickname: { type: 'string', nullable: true },
							authorLocation: { type: 'string', nullable: true },
							isVerifiedPurchaser: { type: 'boolean' },
							isSyndicated: { type: 'boolean' },
							isRecommended: { type: 'boolean', nullable: true },
							helpfulCount: { type: 'integer', nullable: true },
							notHelpfulCount: { type: 'integer', nullable: true },
							locale: { type: 'string', nullable: true },
							sellerName: { type: 'string', nullable: true },
							fulfilledBy: { type: 'string', nullable: true },
							badges: { type: 'array', items: { type: 'string' } },
							features: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										value: { type: 'string' },
									},
								},
							},
							photos: { type: 'array', items: { $ref: 'walmart.Photo' } },
							videos: { type: 'array', items: { $ref: 'walmart.Photo' } },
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
				page: { $ref: 'walmart.Page' },
			},
		},
	}),
	'walmart.search': () => ({
		vendorId: 'walmart.search.list',
		method: 'GET',
		path: '/v1/walmart/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Words to search for, up to 200 characters (`air fryer`).',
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
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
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
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Products matching, across every page, as Walmart counts them; null when it does not say.',
				},
				products: { type: 'array', items: { $ref: 'walmart.Product' } },
				sponsoredProducts: {
					type: 'array',
					description:
						'Paid placements on this page. Walmart repeats them across pages, so they are kept apart from `products`.',
					items: { $ref: 'walmart.Product' },
				},
				page: { $ref: 'walmart.Page' },
				relatedSearches: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
};
export const walmartDefinitions: Record<string, () => unknown> = {
	'walmart.Page': () => ({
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
					'True when the list stops here before its end: more rows exist (see `totalResults`) but no further page can be read.',
			},
		},
	}),
	'walmart.Photo': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			caption: { type: 'string', nullable: true },
		},
	}),
	'walmart.Product': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			productId: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			brand: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			price: { type: 'number', nullable: true },
			wasPrice: { type: 'number', nullable: true },
			priceText: { type: 'string', nullable: true },
			unitPriceText: { type: 'string', nullable: true },
			currency: { type: 'string' },
			rating: { type: 'number', nullable: true },
			reviewCount: { type: 'integer', nullable: true },
			sellerId: { type: 'string', nullable: true },
			sellerName: { type: 'string', nullable: true },
			availability: { type: 'string', nullable: true },
			additionalOfferCount: {
				type: 'integer',
				nullable: true,
				description:
					"Other sellers' offers for the item, when the site counts them.",
			},
			isSponsored: { type: 'boolean' },
			badges: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						key: { type: 'string', nullable: true },
						text: { type: 'string' },
					},
				},
			},
			categoryPath: { type: 'string', nullable: true },
		},
	}),
};
