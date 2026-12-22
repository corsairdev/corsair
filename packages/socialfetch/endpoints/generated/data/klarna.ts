// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const klarnaOperations: Record<string, () => unknown> = {
	'klarna.getCategoryFilters': () => ({
		vendorId: 'klarna.category.filters.get',
		method: 'GET',
		path: '/v1/klarna/category/filters',
		fields: [
			['category', 'query', 'category'],
			['country', 'query', 'country'],
			['filterId', 'query', 'filterId'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"Klarna product-list category: `cl52` (Game Consoles) or its page URL (`https://www.klarna.com/us/shopping/cl/cl52/Game-Consoles/`). A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				filterId: {
					anyOf: [
						{ type: 'string', pattern: '^(?:[A-Z_]{1,32}|\\d{1,12})$' },
						{ type: 'integer' },
					],
					description:
						"A filter id from this endpoint's `filters`, e.g. `BRAND` or `59491809` (Platform in Game Consoles): lists that filter's options with counts.",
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
						'`not_found` when Klarna has no category with this id in this country.',
				},
				categoryId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				filterId: { type: 'string', nullable: true },
				filters: {
					type: 'array',
					description:
						"The category's filters, each once; with `filterId`, that filter.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							group: { type: 'string', nullable: true },
							type: {
								type: 'string',
								nullable: true,
								description:
									'`OPTIONS` (pick options), `RANGE` (a from and to) or `INTERVAL` (at least a value).',
							},
							unit: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
						},
					},
				},
				options: {
					type: 'array',
					nullable: true,
					description:
						'With `filterId`: its options with product counts. Null without.',
					items: {
						type: 'object',
						properties: {
							value: {
								type: 'string',
								description:
									'What to pass in `filters` of `/v1/klarna/category`, after the filter id: `25`, `100_500` or `-90_-10`.',
							},
							name: { type: 'string', nullable: true },
							count: { type: 'integer', nullable: true },
							from: { type: 'number', nullable: true },
							to: { type: 'number', nullable: true },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
				range: {
					type: 'object',
					nullable: true,
					properties: {
						min: { type: 'number', nullable: true },
						max: { type: 'number', nullable: true },
					},
				},
				bands: {
					type: 'array',
					nullable: true,
					description:
						'With `filterId` for a range such as `PRICE`: the quick bands the category page offers (under 50, 50 to 700, over 700 in US game consoles). Null when it offers none.',
					items: {
						type: 'object',
						properties: {
							value: {
								type: 'string',
								description:
									'Pass it in `filters` after the filter id, e.g. `PRICE:50_700`.',
							},
							from: { type: 'number', nullable: true },
							to: { type: 'number', nullable: true },
							count: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'klarna.getCategoryGuide': () => ({
		vendorId: 'klarna.category.guide.get',
		method: 'GET',
		path: '/v1/klarna/category/guide',
		fields: [
			['category', 'query', 'category'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"Klarna product-list category: `cl52` (Game Consoles) or its page URL (`https://www.klarna.com/us/shopping/cl/cl52/Game-Consoles/`). A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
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
						'`not_found` when Klarna has no category with this id in this country; a category without guide text is `found` with nulls.',
				},
				categoryId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				description: {
					type: 'object',
					nullable: true,
					description:
						"The category's buying guide text; null when the site has none in this country.",
					properties: {
						intro: { type: 'string', nullable: true },
						body: {
							type: 'string',
							nullable: true,
							description:
								'The longer guide below the products, in Markdown, with its own headings.',
						},
					},
				},
				faq: {
					type: 'object',
					nullable: true,
					properties: {
						title: { type: 'string', nullable: true },
						questions: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									question: { type: 'string' },
									answer: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				buyingTips: {
					type: 'object',
					nullable: true,
					description:
						'Things to consider before buying; null when the site has none.',
					properties: {
						title: {
							type: 'string',
							nullable: true,
							description:
								'Heading, e.g. `Game Consoles: 3 things to consider before buying`.',
						},
						description: { type: 'string', nullable: true },
						tips: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									text: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'klarna.getDealFilters': () => ({
		vendorId: 'klarna.deals.filters.get',
		method: 'GET',
		path: '/v1/klarna/deals/filters',
		fields: [
			['country', 'query', 'country'],
			['minDiscount', 'query', 'minDiscount'],
			['category', 'query', 'category'],
			['brandId', 'query', 'brandId'],
			['storeId', 'query', 'storeId'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				minDiscount: {
					type: 'string',
					enum: ['5', '10', '25', '50'],
					description:
						'Only prices that dropped at least this much, in percent: `5`, `10` (default), `25` or `50`.',
				},
				category: {
					type: 'string',
					description:
						'Klarna category id, e.g. `cl52` (Game Consoles). Products and deals carry it as `category.id`.',
				},
				brandId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Klarna brand id, e.g. `310` (ASUS). `/v1/klarna/deals/filters` lists them.',
				},
				storeId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Klarna store id, e.g. `252237` (Best Buy in the US). `/v1/klarna/stores` lists them.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				market: { $ref: 'klarna.Market' },
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							count: { type: 'integer' },
						},
					},
				},
				brands: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							count: { type: 'integer' },
						},
					},
				},
				stores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							count: { type: 'integer' },
						},
					},
				},
				discounts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							minDiscount: { type: 'string' },
							count: { type: 'integer' },
						},
					},
				},
			},
		},
	}),
	'klarna.getProduct': () => ({
		vendorId: 'klarna.product.get',
		method: 'GET',
		path: '/v1/klarna/product',
		fields: [
			['productId', 'query', 'productId'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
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
						"Klarna product id (`3211644574`) or product page URL (`https://www.klarna.com/us/shopping/pl/cl52/3211644574/Game-Consoles/Sony-PlayStation-5-Slim-Digital-Edition-1TB/`). Ids are the same in every country. A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code for the product text, e.g. `en` or `de`. Default: the site's own language.",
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
						'`not_found` when Klarna has no product with this id in this country.',
				},
				productId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						article: { type: 'string', nullable: true },
						label: { type: 'string', nullable: true },
						brand: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string' },
								name: { type: 'string', nullable: true },
								logoUrl: { type: 'string', nullable: true },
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
						categoryRank: { type: 'integer', nullable: true },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						storeCount: { type: 'integer', nullable: true },
						lowestPrice: {
							type: 'object',
							nullable: true,
							properties: {
								amount: { type: 'number' },
								currency: { type: 'string' },
							},
						},
						installment: { $ref: 'klarna.Installment', nullable: true },
						images: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
						variantAttribute: { type: 'string', nullable: true },
						variants: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									price: {
										type: 'object',
										nullable: true,
										properties: {
											amount: { type: 'number' },
											currency: { type: 'string' },
										},
									},
									values: { type: 'array', items: { type: 'string' } },
									inStock: { type: 'boolean', nullable: true },
								},
							},
						},
						specifications: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									attributes: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												value: { type: 'string', nullable: true },
												description: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
						faq: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									question: { type: 'string' },
									answer: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'klarna.getProductOffers': () => ({
		vendorId: 'klarna.product.offers.list',
		method: 'GET',
		path: '/v1/klarna/product/offers',
		fields: [
			['productId', 'query', 'productId'],
			['country', 'query', 'country'],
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
						"Klarna product id (`3211644574`) or product page URL (`https://www.klarna.com/us/shopping/pl/cl52/3211644574/Game-Consoles/Sony-PlayStation-5-Slim-Digital-Edition-1TB/`). Ids are the same in every country. A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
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
						'`not_found` when Klarna has no product with this id in this country; a product nobody sells right now is `found` with no offers.',
				},
				productId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				summary: {
					type: 'object',
					nullable: true,
					properties: {
						offerCount: { type: 'integer', nullable: true },
						lowestPrice: {
							type: 'object',
							nullable: true,
							properties: {
								amount: { type: 'number' },
								currency: { type: 'string' },
							},
						},
						highestPrice: {
							type: 'object',
							nullable: true,
							properties: {
								amount: { type: 'number' },
								currency: { type: 'string' },
							},
						},
						lowestPriceInStock: {
							type: 'object',
							nullable: true,
							properties: {
								amount: { type: 'number' },
								currency: { type: 'string' },
							},
						},
						internationalOfferCount: { type: 'integer', nullable: true },
						condition: { type: 'string', nullable: true },
					},
				},
				offers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							store: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									logoUrl: { type: 'string', nullable: true },
								},
							},
							price: {
								type: 'object',
								nullable: true,
								properties: {
									amount: { type: 'number' },
									currency: { type: 'string' },
								},
							},
							shippingCost: {
								type: 'object',
								nullable: true,
								properties: {
									amount: { type: 'number' },
									currency: { type: 'string' },
								},
							},
							campaignPrice: {
								type: 'object',
								nullable: true,
								properties: {
									amount: { type: 'number' },
									currency: { type: 'string' },
								},
							},
							pricePerUnit: { type: 'string', nullable: true },
							stockStatus: {
								type: 'string',
								nullable: true,
								description:
									'`IN_STOCK`, `OUT_OF_STOCK` or another status the store reports.',
							},
							availability: { type: 'string', nullable: true },
							deliveryDaysMin: { type: 'integer', nullable: true },
							deliveryDaysMax: { type: 'integer', nullable: true },
							labels: { type: 'array', items: { type: 'string' } },
							attributes: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										value: { type: 'string', nullable: true },
									},
								},
							},
							installment: { $ref: 'klarna.Installment', nullable: true },
							storeSku: { type: 'string', nullable: true },
							isInternational: { type: 'boolean' },
						},
					},
				},
				stores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							logoUrl: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							labels: { type: 'array', items: { type: 'string' } },
							rating: { type: 'number', nullable: true },
							paymentMethods: { type: 'array', items: { type: 'string' } },
						},
					},
				},
			},
		},
	}),
	'klarna.getProductPriceHistory': () => ({
		vendorId: 'klarna.product.price_history.get',
		method: 'GET',
		path: '/v1/klarna/product/price-history',
		fields: [
			['productId', 'query', 'productId'],
			['country', 'query', 'country'],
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
						"Klarna product id (`3211644574`) or product page URL (`https://www.klarna.com/us/shopping/pl/cl52/3211644574/Game-Consoles/Sony-PlayStation-5-Slim-Digital-Edition-1TB/`). Ids are the same in every country. A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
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
						'`not_found` when Klarna has no product with this id in this country.',
				},
				productId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				period: {
					type: 'string',
					enum: ['3_months'],
					description:
						'The window the history covers: the last three months, as the site shows it.',
				},
				granularity: { type: 'string', enum: ['day'] },
				currency: { type: 'string', nullable: true },
				lowest: { type: 'number', nullable: true },
				highest: { type: 'number', nullable: true },
				points: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							at: { type: 'string', nullable: true },
							price: { type: 'number' },
							storeId: { type: 'string', nullable: true },
							storeName: { type: 'string', nullable: true },
						},
					},
				},
				stores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'klarna.getProductReviewSummary': () => ({
		vendorId: 'klarna.product.review_summary.get',
		method: 'GET',
		path: '/v1/klarna/product/reviews/summary',
		fields: [
			['productId', 'query', 'productId'],
			['country', 'query', 'country'],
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
						"Klarna product id (`3211644574`) or product page URL (`https://www.klarna.com/us/shopping/pl/cl52/3211644574/Game-Consoles/Sony-PlayStation-5-Slim-Digital-Edition-1TB/`). Ids are the same in every country. A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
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
						'`not_found` when Klarna has no product with this id in this country; a product with no reviews is `found` with zero counts.',
				},
				productId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				rating: { type: 'number', nullable: true },
				ratingCount: { type: 'integer' },
				userReviewCount: { type: 'integer' },
				proReviewCount: { type: 'integer' },
				userRatingDistribution: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rating: { type: 'integer' },
							count: { type: 'integer' },
						},
					},
				},
				proRatingDistribution: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rating: { type: 'integer' },
							count: { type: 'integer' },
						},
					},
				},
			},
		},
	}),
	'klarna.getProductReviews': () => ({
		vendorId: 'klarna.product.reviews.list',
		method: 'GET',
		path: '/v1/klarna/product/reviews',
		fields: [
			['productId', 'query', 'productId'],
			['country', 'query', 'country'],
			['type', 'query', 'type'],
			['language', 'query', 'language'],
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
						"Klarna product id (`3211644574`) or product page URL (`https://www.klarna.com/us/shopping/pl/cl52/3211644574/Game-Consoles/Sony-PlayStation-5-Slim-Digital-Edition-1TB/`). Ids are the same in every country. A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				type: {
					type: 'string',
					enum: ['user', 'pro'],
					description:
						"`user` (default): shoppers' reviews from stores. `pro`: professional reviews from magazines and review sites.",
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code, e.g. `en` or `de`: only reviews written in that language. Default: reviews in every language the country's site shows, which is the set `totalResults` and the review summary count.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					description: 'Reviews per page, 1 to 30. Default: 20.',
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
						'`not_found` when Klarna has no product with this id in this country; a product with no reviews is `found` with an empty list.',
				},
				productId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				type: { type: 'string', enum: ['user', 'pro'] },
				language: { type: 'string', nullable: true },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews of this type across every page, on every page. With `language` set Klarna gives no count, so it is null until the last page, which gives the number listed.',
				},
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						description:
							'A review Klarna gathers from stores (user) or from magazines and review sites (pro).',
						properties: {
							type: { type: 'string', enum: ['user', 'pro'] },
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							rating: { type: 'number', nullable: true },
							ratingMax: { type: 'number', nullable: true },
							author: { type: 'string', nullable: true },
							date: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							sourceName: { type: 'string', nullable: true },
							sourceDomain: { type: 'string', nullable: true },
							sourceLogoUrl: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							reviewedProduct: { type: 'string', nullable: true },
							pros: { type: 'string', nullable: true },
							cons: { type: 'string', nullable: true },
							helpfulCount: { type: 'integer', nullable: true },
							notHelpfulCount: { type: 'integer', nullable: true },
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
				page: { $ref: 'klarna.Page' },
			},
		},
	}),
	'klarna.getSearchSuggestions': () => ({
		vendorId: 'klarna.search.suggest.list',
		method: 'GET',
		path: '/v1/klarna/search/suggestions',
		fields: [
			['query', 'query', 'query'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'What a shopper has typed so far, e.g. `iphone` or `air fryer`.',
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				products: { type: 'array', items: { $ref: 'klarna.Product' } },
				suggestions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							type: {
								type: 'string',
								nullable: true,
								description:
									'`CATEGORY`, `FEATURE` (a filtered category), `STORE` or `BRAND`.',
							},
							url: { type: 'string', nullable: true },
							categoryName: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'klarna.getSimilarProducts': () => ({
		vendorId: 'klarna.product.similar.list',
		method: 'GET',
		path: '/v1/klarna/product/similar',
		fields: [
			['productId', 'query', 'productId'],
			['country', 'query', 'country'],
			['limit', 'query', 'limit'],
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
						"Klarna product id (`3211644574`) or product page URL (`https://www.klarna.com/us/shopping/pl/cl52/3211644574/Game-Consoles/Sony-PlayStation-5-Slim-Digital-Edition-1TB/`). Ids are the same in every country. A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					description: 'Products to return, 1 to 30. Default: 10.',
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
						'`not_found` when Klarna has no product with this id in this country.',
				},
				productId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				products: { type: 'array', items: { $ref: 'klarna.Product' } },
			},
		},
	}),
	'klarna.getStoreProducts': () => ({
		vendorId: 'klarna.store.products.list',
		method: 'GET',
		path: '/v1/klarna/store/products',
		fields: [
			['storeId', 'query', 'storeId'],
			['country', 'query', 'country'],
			['minDiscount', 'query', 'minDiscount'],
			['category', 'query', 'category'],
			['brandId', 'query', 'brandId'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				storeId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Klarna store id, e.g. `252237` (Best Buy in the US). `/v1/klarna/stores` lists them.',
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				minDiscount: {
					type: 'string',
					enum: ['5', '10', '25', '50'],
					description:
						'Only prices that dropped at least this much, in percent: `5`, `10` (default), `25` or `50`.',
				},
				category: {
					type: 'string',
					description:
						'Klarna category id, e.g. `cl52` (Game Consoles). Products and deals carry it as `category.id`.',
				},
				brandId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Klarna brand id, e.g. `310` (ASUS). `/v1/klarna/deals/filters` lists them.',
				},
				sort: {
					type: 'string',
					enum: [
						'popular',
						'price_low_to_high',
						'price_high_to_low',
						'biggest_drop',
						'name',
					],
					description:
						'Order: `popular` (default), `price_low_to_high`, `price_high_to_low`, `biggest_drop` or `name`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description: 'Deals per page, 1 to 60. Default: 30.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['storeId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Klarna has no store with this id in this country; a store with nothing on sale is `found` with an empty list.',
				},
				storeId: { type: 'string' },
				store: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
					},
				},
				market: { $ref: 'klarna.Market' },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Deals matching the filters. Klarna counts at most 10,000; `page.truncated` says when there are more than the list reaches.',
				},
				products: { type: 'array', items: { $ref: 'klarna.Product' } },
				page: { $ref: 'klarna.Page' },
			},
		},
	}),
	'klarna.listCategoryChildren': () => ({
		vendorId: 'klarna.category.children.list',
		method: 'GET',
		path: '/v1/klarna/categories/children',
		fields: [
			['category', 'query', 'category'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"Klarna category whose sub-categories to list: a tree such as `t19` (Gaming & Entertainment), a product list such as `cl165` (Game Controllers), or either's page URL. Leave it out for the top-level categories.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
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
						'`not_found` when Klarna has no category with this id in this country; a category with none below it is `found` with an empty list.',
				},
				parent: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
				market: { $ref: 'klarna.Market' },
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Category id: `t19` (a tree), `cl52` (a product list) or `100003492-100014243` (a sub-category of a list).',
							},
							kind: {
								type: 'string',
								enum: ['tree', 'list', 'subcategory'],
								description:
									'`tree` (pass it here for its categories), `list` (pass it as `category` to `/v1/klarna/category`) or `subcategory` (pass it as `subcategory` with its list).',
							},
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							productCount: { type: 'integer', nullable: true },
							children: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: {
											type: 'string',
											description:
												'Category id: `t19` (a tree), `cl52` (a product list) or `100003492-100014243` (a sub-category of a list).',
										},
										kind: {
											type: 'string',
											enum: ['tree', 'list', 'subcategory'],
											description:
												'`tree` (pass it here for its categories), `list` (pass it as `category` to `/v1/klarna/category`) or `subcategory` (pass it as `subcategory` with its list).',
										},
										name: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
										imageUrl: { type: 'string', nullable: true },
										productCount: { type: 'integer', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'klarna.listCategoryKeywords': () => ({
		vendorId: 'klarna.category.keywords.list',
		method: 'GET',
		path: '/v1/klarna/category/keywords',
		fields: [
			['category', 'query', 'category'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"Klarna category: a product list such as `cl52` (Game Consoles) or its page URL (`https://www.klarna.com/us/shopping/cl/cl52/Game-Consoles/`). A URL's country is used when `country` is not given. Or a tree category such as `t19` (Gaming & Entertainment).",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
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
						'`not_found` when Klarna has no category with this id in this country; a category without keywords is `found` with an empty list.',
				},
				categoryId: { type: 'string' },
				market: { $ref: 'klarna.Market' },
				keywords: {
					type: 'array',
					description:
						'Popular searches in the category, as its page lists them (40 for a list and 50 for a tree in the US, November 2026).',
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							url: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'klarna.listCategoryProducts': () => ({
		vendorId: 'klarna.category.products.list',
		method: 'GET',
		path: '/v1/klarna/category',
		fields: [
			['category', 'query', 'category'],
			['country', 'query', 'country'],
			['subcategory', 'query', 'subcategory'],
			['brandId', 'query', 'brandId'],
			['filters', 'query', 'filters'],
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
						"Klarna product-list category: `cl52` (Game Consoles) or its page URL (`https://www.klarna.com/us/shopping/cl/cl52/Game-Consoles/`). A URL's country is used when `country` is not given.",
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				subcategory: {
					type: 'string',
					pattern: '^\\d{1,12}-\\d{1,12}$',
					description:
						'Sub-category id from `/v1/klarna/categories/children`, e.g. `100003492-100014243` (Gamepads in `cl165`, Game Controllers).',
				},
				brandId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Klarna brand id, e.g. `310` (ASUS). `/v1/klarna/deals/filters` lists them.',
				},
				filters: {
					type: 'string',
					maxLength: 400,
					description:
						'Filters from `/v1/klarna/category/filters`, comma-separated `filterId:value` pairs, the `value` an option gives: an option id, `min_max` for a range or an interval such as `-90_-10`, e.g. `59491809:60530148,PRICE:100_500` (PlayStation 5 consoles from 100 to 500).',
				},
				sort: {
					type: 'string',
					enum: [
						'popular',
						'price_low_to_high',
						'price_high_to_low',
						'biggest_drop',
						'rating',
						'trending',
						'name',
					],
					description:
						'Order: `popular` (default), `price_low_to_high`, `price_high_to_low`, `biggest_drop`, `rating`, `trending` or `name`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 48,
					description: 'Products per page, 1 to 48. Default: 24.',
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
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Klarna has no category with this id in this country.',
				},
				categoryId: { type: 'string' },
				category: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						path: {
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
						hasSubcategories: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether it has sub-categories; `/v1/klarna/categories/children` lists them.',
						},
					},
				},
				market: { $ref: 'klarna.Market' },
				totalResults: { type: 'integer', nullable: true },
				products: { type: 'array', items: { $ref: 'klarna.Product' } },
				page: { $ref: 'klarna.Page' },
			},
		},
	}),
	'klarna.listDeals': () => ({
		vendorId: 'klarna.deals.list',
		method: 'GET',
		path: '/v1/klarna/deals',
		fields: [
			['country', 'query', 'country'],
			['minDiscount', 'query', 'minDiscount'],
			['category', 'query', 'category'],
			['brandId', 'query', 'brandId'],
			['storeId', 'query', 'storeId'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				minDiscount: {
					type: 'string',
					enum: ['5', '10', '25', '50'],
					description:
						'Only prices that dropped at least this much, in percent: `5`, `10` (default), `25` or `50`.',
				},
				category: {
					type: 'string',
					description:
						'Klarna category id, e.g. `cl52` (Game Consoles). Products and deals carry it as `category.id`.',
				},
				brandId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Klarna brand id, e.g. `310` (ASUS). `/v1/klarna/deals/filters` lists them.',
				},
				storeId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Klarna store id, e.g. `252237` (Best Buy in the US). `/v1/klarna/stores` lists them.',
				},
				sort: {
					type: 'string',
					enum: [
						'popular',
						'price_low_to_high',
						'price_high_to_low',
						'biggest_drop',
						'name',
					],
					description:
						'Order: `popular` (default), `price_low_to_high`, `price_high_to_low`, `biggest_drop` or `name`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description: 'Deals per page, 1 to 60. Default: 30.',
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
				market: { $ref: 'klarna.Market' },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Deals matching the filters. Klarna counts at most 10,000; `page.truncated` says when there are more than the list reaches.',
				},
				products: { type: 'array', items: { $ref: 'klarna.Product' } },
				page: { $ref: 'klarna.Page' },
			},
		},
	}),
	'klarna.listStores': () => ({
		vendorId: 'klarna.stores.list',
		method: 'GET',
		path: '/v1/klarna/stores',
		fields: [
			['country', 'query', 'country'],
			['query', 'query', 'query'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Only stores whose name contains this text, e.g. `best`.',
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
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Always `found`; a query no store matches gives an empty list.',
				},
				market: { $ref: 'klarna.Market' },
				totalResults: { type: 'integer' },
				stores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							dealCount: { type: 'integer' },
						},
					},
				},
				page: { $ref: 'klarna.Page' },
			},
		},
	}),
	'klarna.searchProducts': () => ({
		vendorId: 'klarna.search.list',
		method: 'GET',
		path: '/v1/klarna/search',
		fields: [
			['query', 'query', 'query'],
			['country', 'query', 'country'],
			['exact', 'query', 'exact'],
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
						'What to search for, e.g. `toaster` or `sony wh-1000xm5`.',
				},
				country: {
					type: 'string',
					description:
						"Two-letter country code of the Klarna shopping site, e.g. `US`, `GB`, `DE` or `SE`. Default: `US`. Prices are in that country's currency.",
				},
				exact: {
					type: 'string',
					enum: ['true', 'false'],
					description:
						'`true` searches the words as typed. Default `false`, as on the site: Klarna may read a category, brand or feature in the words as a filter (`toaster` lists the Toasters category); `interpretedAs` says what it read.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 48,
					description: 'Products per page, 1 to 48. Default: 24.',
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
				market: { $ref: 'klarna.Market' },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Products Klarna counts for the search. Only the first 1,000 can be paged through.',
				},
				interpretedAs: {
					type: 'object',
					nullable: true,
					description:
						'How Klarna read the words, on the first page; null on later pages and when nothing matched.',
					properties: {
						text: {
							type: 'string',
							nullable: true,
							description:
								'The words still searched as text; null when Klarna read them all as filters.',
						},
						category: {
							type: 'object',
							nullable: true,
							properties: {
								id: {
									type: 'string',
									description:
										'Category id, e.g. `cl94`; pass it as `category` to `/v1/klarna/category`.',
								},
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						subcategory: {
							type: 'object',
							nullable: true,
							properties: {
								id: {
									type: 'string',
									description:
										'Sub-category id, e.g. `100003567-100014541`; pass it as `subcategory` to `/v1/klarna/category`.',
								},
								name: { type: 'string', nullable: true },
							},
						},
						path: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
								},
							},
						},
						filters: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: {
										type: 'string',
										description:
											'Filter id, e.g. `BRAND`; pass it in `filters` of `/v1/klarna/category`.',
									},
									name: { type: 'string', nullable: true },
									options: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												value: {
													type: 'string',
													description:
														'Option value, e.g. `25`: `filters=BRAND:25` in `/v1/klarna/category`.',
												},
												name: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
					},
				},
				spellingSuggestion: {
					type: 'string',
					nullable: true,
					description:
						'The spelling Klarna suggests instead, on the first page, when it has one.',
				},
				categories: {
					type: 'array',
					description:
						'Categories the site shows beside the results, on the first page.',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Category id, e.g. `cl69`, or a sub-category id such as `100003567-100014541`.',
							},
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
				quickFilters: {
					type: 'array',
					description:
						'Filters the site offers above the results to narrow them, on the first page. Each takes the shape `filters` of `/v1/klarna/category` takes.',
					items: {
						type: 'object',
						description:
							'A filter the site offers above the results, with its options.',
						properties: {
							id: {
								type: 'string',
								description:
									'Filter id, e.g. `BRAND`; pass it in `filters` of `/v1/klarna/category`.',
							},
							name: { type: 'string', nullable: true },
							unit: { type: 'string', nullable: true },
							options: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										value: {
											type: 'string',
											description:
												'Option value, e.g. `25`: `filters=BRAND:25` in `/v1/klarna/category`.',
										},
										name: { type: 'string', nullable: true },
										imageUrl: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				products: { type: 'array', items: { $ref: 'klarna.Product' } },
				page: { $ref: 'klarna.Page' },
			},
		},
	}),
};
export const klarnaDefinitions: Record<string, () => unknown> = {
	'klarna.Installment': () => ({
		type: 'object',
		properties: {
			price: {
				type: 'object',
				properties: {
					amount: { type: 'number' },
					currency: { type: 'string' },
				},
			},
			termLength: { type: 'integer', nullable: true },
			interval: { type: 'string', nullable: true },
			interestRate: { type: 'number', nullable: true },
			paymentMethod: { type: 'string', nullable: true },
		},
	}),
	'klarna.Market': () => ({
		type: 'object',
		properties: {
			country: { type: 'string' },
			siteUrl: {
				type: 'string',
				description:
					"The country's Klarna shopping site, e.g. `https://www.klarna.com/us/shopping/`.",
			},
		},
	}),
	'klarna.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: { type: 'string', nullable: true },
			truncated: {
				type: 'boolean',
				description:
					'True when more rows exist than this list can reach: the list stops here before its end.',
			},
		},
	}),
	'klarna.Product': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			category: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			brand: { type: 'string', nullable: true },
			lowestPrice: {
				type: 'object',
				nullable: true,
				properties: {
					amount: { type: 'number' },
					currency: { type: 'string' },
				},
			},
			oldPrice: {
				type: 'object',
				nullable: true,
				properties: {
					amount: { type: 'number' },
					currency: { type: 'string' },
				},
			},
			priceDropPercent: { type: 'number', nullable: true },
			rating: { type: 'number', nullable: true },
			reviewCount: { type: 'integer', nullable: true },
			popularityRank: { type: 'integer', nullable: true },
			storeCount: { type: 'integer', nullable: true },
			stores: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
					},
				},
			},
			inStock: { type: 'boolean', nullable: true },
			condition: { type: 'string', nullable: true },
			installment: {
				$ref: 'klarna.Installment',
				nullable: true,
				description:
					'The pay-in-instalments price the card shows, e.g. 12 monthly payments; null when it shows none.',
			},
			topRated: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the card carries Klarna\'s "Top rated" ribbon in its category; null when the list shows no ribbons.',
			},
			variantCount: {
				type: 'integer',
				nullable: true,
				description:
					'How many variants (colours, sizes, editions) the card groups; null when it stands for one product.',
			},
		},
	}),
};
