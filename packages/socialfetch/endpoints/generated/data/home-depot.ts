// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const homeDepotOperations: Record<string, () => unknown> = {
	'homeDepot.getProduct': () => ({
		vendorId: 'home_depot.product.get',
		method: 'GET',
		path: '/v1/home-depot/product',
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
						'Home Depot item id, the Internet # on the product page (`100497597`), or product page URL (`https://www.homedepot.com/p/KitchenAid-Artisan-5-Qt-10-Speed-Pistachio-Green-Stand-Mixer-with-Flat-Beater-Wire-Whip-and-Dough-Hook-Attachments-KSM150PSPT/100497597`).',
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
						'`not_found` when homedepot.com has no product with this item id.',
				},
				productId: { type: 'string' },
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						name: { type: 'string', nullable: true },
						brand: { type: 'string', nullable: true },
						brandUrl: { type: 'string', nullable: true },
						modelNumber: { type: 'string', nullable: true },
						storeSku: { type: 'string', nullable: true },
						upc: { type: 'string', nullable: true },
						parentId: { type: 'string', nullable: true },
						productType: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						highlights: { type: 'array', items: { type: 'string' } },
						bullets: { type: 'array', items: { type: 'string' } },
						price: { $ref: 'homeDepot.Price' },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						images: { type: 'array', items: { type: 'string' } },
						categories: { type: 'array', items: { type: 'string' } },
						badges: { type: 'array', items: { $ref: 'homeDepot.Badge' } },
						specifications: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									group: { type: 'string', nullable: true },
									name: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						keyFeatures: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						availability: {
							type: 'string',
							nullable: true,
							enum: [
								'IN_STOCK',
								'LIMITED_STOCK',
								'BACKORDERED',
								'OUT_OF_STOCK',
								null,
							],
							description:
								'Stock status for a visitor with no store chosen: `IN_STOCK`, `LIMITED_STOCK`, `BACKORDERED` or `OUT_OF_STOCK` (no delivery or pickup option has it); null when the page does not say.',
						},
						channel: {
							type: 'string',
							nullable: true,
							description:
								'How it is sold: `Online`, `Shared` (online and in store), `Store Only` or `Browse Only`; null when not shown.',
						},
						buyable: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether it can be ordered now: true in stock, limited or backordered, false out of stock or discontinued; null when the stock is not known.',
						},
						discontinued: { type: 'boolean', nullable: true },
						returnPolicy: { type: 'string', nullable: true },
						quantityLimit: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'homeDepot.getProductQuestions': () => ({
		vendorId: 'home_depot.product.questions.list',
		method: 'GET',
		path: '/v1/home-depot/product/questions',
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
						'Home Depot item id, the Internet # on the product page (`100497597`), or product page URL (`https://www.homedepot.com/p/KitchenAid-Artisan-5-Qt-10-Speed-Pistachio-Green-Stand-Mixer-with-Flat-Beater-Wire-Whip-and-Dough-Hook-Attachments-KSM150PSPT/100497597`).',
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
						'`not_found` when Home Depot has no product with this id; a product with no questions is `found` with an empty list.',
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
	'homeDepot.getProductReviews': () => ({
		vendorId: 'home_depot.product.reviews.list',
		method: 'GET',
		path: '/v1/home-depot/product/reviews',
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
						'Home Depot item id, the Internet # on the product page (`100497597`), or product page URL (`https://www.homedepot.com/p/KitchenAid-Artisan-5-Qt-10-Speed-Pistachio-Green-Stand-Mixer-with-Flat-Beater-Wire-Whip-and-Dough-Hook-Attachments-KSM150PSPT/100497597`).',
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
						'`not_found` when Home Depot has no product with this id; a product with no reviews is `found` with an empty list.',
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
									'Item the review was written for; another colour or size of the same product can differ from `productId`.',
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
									'Whether the reviewer got the product free or a reward for an early review.',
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
									'Ratings of single aspects, such as quality, value or delivery: stars, or for a few products a scale between two ends.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: {
											type: 'string',
											nullable: true,
											description:
												'Aspect label as the site shows it, e.g. "Quality"; null when unknown.',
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
									'What the reviewer said about themselves, such as age range and gender.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: {
											type: 'string',
											nullable: true,
											description:
												'Field label as the site shows it, e.g. "Age Range"; null when unknown.',
										},
										value: { type: 'string', nullable: true },
										valueLabel: {
											type: 'string',
											nullable: true,
											description:
												'The value as the site shows it, e.g. "45 to 54"; null when unknown or free text.',
										},
									},
								},
							},
							pros: { type: 'array', items: { type: 'string' } },
							cons: { type: 'array', items: { type: 'string' } },
							badges: {
								type: 'array',
								description:
									'Badges the site shows beside the review, such as Top 1000 Contributor, DIY, Pro or Verified Purchaser.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: { type: 'string', nullable: true },
									},
								},
							},
							photos: { type: 'array', items: { $ref: 'homeDepot.Photo' } },
							videos: { type: 'array', items: { $ref: 'homeDepot.Photo' } },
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
	'homeDepot.listStores': () => ({
		vendorId: 'home_depot.stores.list',
		method: 'GET',
		path: '/v1/home-depot/stores',
		fields: [
			['zipCode', 'query', 'zipCode'],
			['radius', 'query', 'radius'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				zipCode: {
					type: 'string',
					pattern: '^\\d{5}$',
					description: 'US ZIP code to search around, e.g. `30339`.',
				},
				radius: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Search radius in miles, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['zipCode'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"Always `found`: no store within the radius, or a ZIP code the site can't place, is an empty list.",
				},
				zipCode: { type: 'string' },
				radius: { type: 'integer' },
				totalResults: { type: 'integer', nullable: true },
				stores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							street: { type: 'string', nullable: true },
							city: { type: 'string', nullable: true },
							state: { type: 'string', nullable: true },
							postalCode: { type: 'string', nullable: true },
							county: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							latitude: { type: 'number', nullable: true },
							longitude: { type: 'number', nullable: true },
							distanceMiles: { type: 'number', nullable: true },
							phone: { type: 'string', nullable: true },
							timeZone: { type: 'string', nullable: true },
							storeType: { type: 'string', nullable: true },
							hours: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										day: {
											type: 'string',
											enum: [
												'monday',
												'tuesday',
												'wednesday',
												'thursday',
												'friday',
												'saturday',
												'sunday',
											],
										},
										open: { type: 'string', nullable: true },
										close: { type: 'string', nullable: true },
									},
								},
							},
							services: {
								type: 'array',
								description:
									'Services the store offers, e.g. `toolRental`, `propane`, `keyCutting`.',
								items: { type: 'string' },
							},
						},
					},
				},
				page: { $ref: 'homeDepot.Page' },
			},
		},
	}),
	'homeDepot.search': () => ({
		vendorId: 'home_depot.search.list',
		method: 'GET',
		path: '/v1/home-depot/search',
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
						'Words to search for, up to 200 characters (`cordless drill`).',
				},
				sort: {
					type: 'string',
					enum: [
						'best_match',
						'top_sellers',
						'price_low_to_high',
						'price_high_to_low',
						'top_rated',
					],
					description:
						'Order of the products: `best_match` (default), `top_sellers`, `price_low_to_high`, `price_high_to_low` or `top_rated`.',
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
				correctedQuery: {
					type: 'string',
					nullable: true,
					description:
						'The words the site searched instead, when it corrected them.',
				},
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Products matching, across every page, as the site counts them.',
				},
				categories: {
					type: 'array',
					description:
						'The category the search landed on, broadest first, when the site narrowed it to one; empty otherwise.',
					items: { type: 'string' },
				},
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Item id, the Internet # (`100497597`); pass it as `productId` to the product, reviews and questions endpoints.',
							},
							url: { type: 'string' },
							name: { type: 'string', nullable: true },
							brand: { type: 'string', nullable: true },
							modelNumber: { type: 'string', nullable: true },
							storeSku: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							price: { $ref: 'homeDepot.Price' },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							badges: { type: 'array', items: { $ref: 'homeDepot.Badge' } },
							categories: { type: 'array', items: { type: 'string' } },
							availability: {
								type: 'string',
								nullable: true,
								enum: [
									'IN_STOCK',
									'LIMITED_STOCK',
									'BACKORDERED',
									'OUT_OF_STOCK',
									null,
								],
								description:
									'Stock status for a visitor with no store chosen: `IN_STOCK`, `LIMITED_STOCK`, `BACKORDERED` or `OUT_OF_STOCK` (no delivery or pickup option has it); null when the page does not say.',
							},
							channel: {
								type: 'string',
								nullable: true,
								description:
									'How it is sold: `Online`, `Shared` (online and in store), `Store Only` or `Browse Only`; null when not shown.',
							},
							isSponsored: { type: 'boolean' },
						},
					},
				},
				page: { $ref: 'homeDepot.Page' },
			},
		},
	}),
};
export const homeDepotDefinitions: Record<string, () => unknown> = {
	'homeDepot.Badge': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			label: { type: 'string', nullable: true },
			message: {
				type: 'string',
				nullable: true,
				description:
					'Badge detail, e.g. `Top Rated in Small Kitchen Appliances`; null when none.',
			},
		},
	}),
	'homeDepot.Page': () => ({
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
	}),
	'homeDepot.Photo': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			caption: { type: 'string', nullable: true },
		},
	}),
	'homeDepot.Price': () => ({
		type: 'object',
		properties: {
			current: {
				type: 'number',
				nullable: true,
				description:
					'The price shown, in US dollars; null when the site hides it.',
			},
			original: {
				type: 'number',
				nullable: true,
				description:
					'The price before a discount, in US dollars; null without a discount.',
			},
			currency: { type: 'string', enum: ['USD'] },
			unitOfMeasure: { type: 'string', nullable: true },
			dollarOff: { type: 'number', nullable: true },
			percentOff: { type: 'number', nullable: true },
			promotion: { type: 'string', nullable: true },
		},
	}),
};
