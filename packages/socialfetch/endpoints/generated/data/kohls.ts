// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const kohlsOperations: Record<string, () => unknown> = {
	'kohls.getProductQuestions': () => ({
		vendorId: 'kohls.product.questions.list',
		method: 'GET',
		path: '/v1/kohls/product/questions',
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
						"Kohl's product id, the number after `prd-` in the product page URL (`1695762`), or the product page URL (`https://www.kohls.com/product/prd-1695762/gloria-vanderbilt-amanda-tapered-jeans-womens.jsp`).",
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
						"`not_found` when Kohl's has no product with this id; a product with no questions is `found` with an empty list.",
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
							authorLocation: { type: 'string', nullable: true },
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
										authorLocation: { type: 'string', nullable: true },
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
	'kohls.getProductReviews': () => ({
		vendorId: 'kohls.product.reviews.list',
		method: 'GET',
		path: '/v1/kohls/product/reviews',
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
						"Kohl's product id, the number after `prd-` in the product page URL (`1695762`), or the product page URL (`https://www.kohls.com/product/prd-1695762/gloria-vanderbilt-amanda-tapered-jeans-womens.jsp`).",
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
						"`not_found` when Kohl's has no product with this id; a product with no reviews is `found` with an empty list.",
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
						secondaryRatingAverages: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									label: { type: 'string', nullable: true },
									displayType: {
										type: 'string',
										nullable: true,
										enum: ['stars', 'slider', null],
										description:
											'How the site shows the rating: `stars` (more is better) or `slider` (a point between `minLabel` and `maxLabel`); null when unknown.',
									},
									averageRating: { type: 'number', nullable: true },
									maxValue: { type: 'integer', nullable: true },
									minLabel: { type: 'string', nullable: true },
									maxLabel: { type: 'string', nullable: true },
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
									'Product the review was written for; another colour, size or fit of the same product can differ from `productId`.',
							},
							productName: { type: 'string', nullable: true },
							rating: { type: 'integer', nullable: true },
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							isRatingsOnly: { type: 'boolean', nullable: true },
							submittedAt: { type: 'string', nullable: true },
							authorNickname: { type: 'string', nullable: true },
							authorLocation: { type: 'string', nullable: true },
							isRecommended: { type: 'boolean', nullable: true },
							isIncentivized: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the reviewer got the product free or a reward for reviewing it.',
							},
							isVerifiedPurchaser: { type: 'boolean', nullable: true },
							isStaff: { type: 'boolean', nullable: true },
							isSyndicated: { type: 'boolean', nullable: true },
							syndicationSource: { type: 'string', nullable: true },
							helpfulCount: { type: 'integer', nullable: true },
							notHelpfulCount: { type: 'integer', nullable: true },
							locale: { type: 'string', nullable: true },
							secondaryRatings: {
								type: 'array',
								description:
									'Ratings of single aspects, such as fit, quality and comfort. Fit is a scale from runs small to runs large, so a 5 on `Fit_22` means it runs large, not that the fit is good; see `displayType`, `minLabel`, `maxLabel` and `valueLabel`.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: {
											type: 'string',
											nullable: true,
											description:
												'Aspect label as the site shows it, e.g. "Fit"; null when unknown.',
										},
										displayType: {
											type: 'string',
											nullable: true,
											enum: ['stars', 'slider', null],
											description:
												'How the site shows the rating: `stars` (more is better) or `slider` (a point between `minLabel` and `maxLabel`); null when unknown.',
										},
										value: {
											type: 'number',
											nullable: true,
											description:
												'The rating, 1 to `maxValue`: stars, or for a slider the point from `minLabel` (1) to `maxLabel`.',
										},
										maxValue: { type: 'integer', nullable: true },
										valueLabel: {
											type: 'string',
											nullable: true,
											description:
												'The value as the site words it, e.g. "Runs large" for a 5 on fit; null when the site has no words for it.',
										},
										minLabel: { type: 'string', nullable: true },
										maxLabel: { type: 'string', nullable: true },
									},
								},
							},
							attributes: {
								type: 'array',
								description:
									'What the reviewer said about themselves, such as age range, body type and how long they have owned it.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: {
											type: 'string',
											nullable: true,
											description:
												'Field label as the site shows it, e.g. "Body Type"; null when unknown.',
										},
										value: { type: 'string', nullable: true },
										valueLabel: {
											type: 'string',
											nullable: true,
											description:
												'The value as the site shows it, e.g. "Curvy on Bottom"; null when unknown or free text.',
										},
									},
								},
							},
							pros: {
								type: 'array',
								description:
									'Tags the reviewer picked as pros; empty when none were offered.',
								items: { type: 'string' },
							},
							cons: { type: 'array', items: { type: 'string' } },
							badges: {
								type: 'array',
								description:
									'Badges the site shows beside the review, such as Verified Purchaser.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: { type: 'string', nullable: true },
									},
								},
							},
							photos: { type: 'array', items: { $ref: 'kohls.Photo' } },
							videos: { type: 'array', items: { $ref: 'kohls.Photo' } },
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
	'kohls.search': () => ({
		vendorId: 'kohls.search.list',
		method: 'GET',
		path: '/v1/kohls/search',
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
					description: 'Words to search for, up to 200 characters (`jeans`).',
				},
				sort: {
					type: 'string',
					enum: [
						'featured',
						'newest',
						'price_low_to_high',
						'price_high_to_low',
						'top_rated',
						'percent_off',
					],
					description:
						'Order of the products: `featured` (default), `newest`, `price_low_to_high`, `price_high_to_low`, `top_rated` or `percent_off`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same query and sort.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				correctedQuery: {
					type: 'string',
					nullable: true,
					description:
						'The words the site searched instead, when it corrected them.',
				},
				redirect: {
					type: 'object',
					nullable: true,
					description:
						"Set when the site sends this search to a category or brand page instead (`sephora`, `gift card`): `products` is then that page's first page, in its own order.",
					properties: {
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Products matching, across every page, as the site counts them.',
				},
				products: {
					type: 'array',
					description:
						"Products on this page, in the site's order. Kohl's sponsored cards load in the browser after the page, from its ad service, and are not included.",
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									"Kohl's product id, e.g. `2982007`. Pass it as `productId` to the product reviews and questions endpoints.",
							},
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							alternateImageUrl: { type: 'string', nullable: true },
							price: {
								type: 'object',
								nullable: true,
								properties: {
									currency: { type: 'string', enum: ['USD'] },
									regular: { $ref: 'kohls.Regular', nullable: true },
									sale: { $ref: 'kohls.Regular', nullable: true },
									yourPrice: {
										$ref: 'kohls.Regular',
										nullable: true,
										description:
											'The price after the offer codes the site applies at checkout (`offerCodes`); null without one.',
									},
									regularText: { type: 'string', nullable: true },
									regularLabel: { type: 'string', nullable: true },
									saleText: {
										type: 'string',
										nullable: true,
										description:
											'The sale price as the site writes it, e.g. `$24.00 - $40.00`.',
									},
									saleLabel: {
										type: 'string',
										nullable: true,
										description:
											'The label of the sale price, e.g. `Sale` or `Select Styles on Clearance`.',
									},
									yourPriceText: { type: 'string', nullable: true },
									priceType: {
										type: 'string',
										nullable: true,
										description:
											'Which prices apply, as the site tags them, e.g. `sale` or `clearance+regular`.',
									},
									offerCodes: { type: 'array', items: { type: 'string' } },
									promotions: { type: 'array', items: { type: 'string' } },
									isHidden: {
										type: 'boolean',
										nullable: true,
										description:
											'True when the site shows the price only in the cart (`hiddenText`).',
									},
									hiddenText: {
										type: 'string',
										nullable: true,
										description:
											'What the site shows instead of a hidden price, e.g. `FOR PRICE,ADD TO CART`.',
									},
								},
							},
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							colors: { type: 'array', items: { type: 'string' } },
							swatches: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										color: { type: 'string', nullable: true },
										imageUrl: { type: 'string', nullable: true },
									},
								},
							},
							variations: {
								type: 'string',
								nullable: true,
								description:
									'What a shopper chooses on the product page: `SizeAndColor`, `Size`, `Color` or `None`.',
							},
							badges: { type: 'array', items: { type: 'string' } },
							seller: {
								type: 'string',
								nullable: true,
								description:
									"Who sells it when not Kohl's itself: `Marketplace` or `Sephora`; null for Kohl's.",
							},
							skuIds: { type: 'array', items: { type: 'string' } },
							isAvailableForShipping: { type: 'boolean', nullable: true },
							isAvailableForPickup: { type: 'boolean', nullable: true },
							isCouponEligible: { type: 'boolean', nullable: true },
						},
					},
				},
				facets: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							label: { type: 'string', nullable: true },
							values: {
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
				},
				relatedSearches: { type: 'array', items: { type: 'string' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
						truncated: {
							type: 'boolean',
							description:
								'True when the list stops here before its end: more rows exist (see `totalResults`) but no further page can be read.',
						},
					},
				},
			},
		},
	}),
};
export const kohlsDefinitions: Record<string, () => unknown> = {
	'kohls.Photo': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			caption: { type: 'string', nullable: true },
		},
	}),
	'kohls.Regular': () => ({
		type: 'object',
		properties: {
			min: { type: 'number', nullable: true },
			max: {
				type: 'number',
				nullable: true,
				description:
					'Highest price, in US dollars; null when the product has one price.',
			},
		},
	}),
};
