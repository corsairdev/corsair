// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const googleShoppingOperations: Record<string, () => unknown> = {
	'googleShopping.getProduct': () => ({
		vendorId: 'google_shopping.product.get',
		method: 'GET',
		path: '/v1/google-shopping/product',
		fields: [['productId', 'query', 'productId']],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 1024 },
						{ type: 'integer' },
					],
					description:
						'`productId` of a product from Google Shopping search results. It names the product and the search that found it.',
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
						'`not_found` when the search that found the product no longer lists it.',
				},
				productId: { type: 'string' },
				catalogId: { type: 'string', nullable: true },
				title: { type: 'string', nullable: true },
				googleProductId: { type: 'string', nullable: true },
				brand: { type: 'string', nullable: true },
				description: { type: 'string', nullable: true },
				rating: { type: 'number', nullable: true },
				reviewCount: { type: 'integer', nullable: true },
				images: { type: 'array', items: { type: 'string' } },
				highlights: { type: 'array', items: { type: 'string' } },
				specifications: {
					type: 'array',
					items: {
						type: 'object',
						properties: { name: { type: 'string' }, value: { type: 'string' } },
					},
				},
				lowestPrice: { type: 'number', nullable: true },
				typicalPriceLow: { type: 'number', nullable: true },
				typicalPriceHigh: { type: 'number', nullable: true },
				currency: { type: 'string', nullable: true },
				sellerCount: { type: 'integer' },
			},
		},
	}),
	'googleShopping.getProductPriceHistory': () => ({
		vendorId: 'google_shopping.product.price_history.get',
		method: 'GET',
		path: '/v1/google-shopping/product/price-history',
		fields: [['productId', 'query', 'productId']],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 1024 },
						{ type: 'integer' },
					],
					description:
						'`productId` of a product from Google Shopping search results. It names the product and the search that found it.',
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
						'`not_found` when the search that found the product no longer lists it.',
				},
				productId: { type: 'string' },
				catalogId: { type: 'string', nullable: true },
				title: { type: 'string', nullable: true },
				currency: { type: 'string', nullable: true },
				typicalPriceLow: {
					type: 'number',
					nullable: true,
					description:
						'Low end of the price Google calls typical; null when it shows none.',
				},
				typicalPriceHigh: { type: 'number', nullable: true },
				points: {
					type: 'array',
					description:
						'Daily lowest price over the period Google charts (up to about a year), oldest first. Empty when Google charts none for the product.',
					items: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							price: { type: 'number' },
							priceText: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'googleShopping.getProductReviews': () => ({
		vendorId: 'google_shopping.product.reviews.list',
		method: 'GET',
		path: '/v1/google-shopping/product/reviews',
		fields: [['productId', 'query', 'productId']],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 1024 },
						{ type: 'integer' },
					],
					description:
						'`productId` of a product from Google Shopping search results. It names the product and the search that found it.',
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
						'`not_found` when the search that found the product no longer lists it.',
				},
				productId: { type: 'string' },
				catalogId: { type: 'string', nullable: true },
				title: { type: 'string', nullable: true },
				rating: { type: 'number', nullable: true },
				reviewCount: { type: 'integer', nullable: true },
				distribution: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							stars: { type: 'integer' },
							count: { type: 'integer', nullable: true },
							percent: { type: 'number', nullable: true },
						},
					},
				},
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							rating: { type: 'number', nullable: true },
							author: { type: 'string', nullable: true },
							source: { type: 'string', nullable: true },
							dateText: {
								type: 'string',
								nullable: true,
								description:
									'When it was written, as Google writes it, e.g. `10 months ago`.',
							},
							url: { type: 'string', nullable: true },
						},
					},
				},
				truncated: {
					type: 'boolean',
					description:
						'True when `reviewCount` is larger than the reviews returned: Google shows only a selection.',
				},
			},
		},
	}),
	'googleShopping.getProductSellers': () => ({
		vendorId: 'google_shopping.product.sellers.list',
		method: 'GET',
		path: '/v1/google-shopping/product/sellers',
		fields: [['productId', 'query', 'productId']],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 1024 },
						{ type: 'integer' },
					],
					description:
						'`productId` of a product from Google Shopping search results. It names the product and the search that found it.',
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
						'`not_found` when the search that found the product no longer lists it.',
				},
				productId: { type: 'string' },
				catalogId: { type: 'string', nullable: true },
				title: { type: 'string', nullable: true },
				sellers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							merchant: { type: 'string', nullable: true },
							merchantId: { type: 'string', nullable: true },
							offerId: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							price: { type: 'number', nullable: true },
							priceText: { type: 'string', nullable: true },
							originalPrice: { type: 'number', nullable: true },
							originalPriceText: { type: 'string', nullable: true },
							currency: { type: 'string', nullable: true },
							discountText: { type: 'string', nullable: true },
							condition: { type: 'string', nullable: true },
							delivery: { type: 'string', nullable: true },
							returns: { type: 'string', nullable: true },
							availability: { type: 'string', nullable: true },
							merchantRating: { type: 'number', nullable: true },
							merchantReviewCount: { type: 'integer', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
				truncated: {
					type: 'boolean',
					description:
						'True when Google lists more stores than it sends in one answer (100 at most are returned).',
				},
			},
		},
	}),
	'googleShopping.search': () => ({
		vendorId: 'google_shopping.search.list',
		method: 'GET',
		path: '/v1/google-shopping/search',
		fields: [
			['query', 'query', 'query'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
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
						'Words to search for, up to 200 characters (`standing desk`).',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Market as a two-letter country code (`US`, `GB`, `DE`). Default `US`. Prices, stores and currency follow it.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,4})?$',
					description:
						'Language of the results as a language code (`en`, `en-GB`, `de`). Default `en`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same query, country and language.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				country: { type: 'string' },
				language: { type: 'string' },
				products: {
					type: 'array',
					description:
						'Products on this page. A product an earlier page already returned is left out.',
					items: {
						type: 'object',
						properties: {
							position: { type: 'integer' },
							productId: {
								type: 'string',
								description:
									'Id to pass to the product, sellers, reviews and price history endpoints.',
							},
							catalogId: {
								type: 'string',
								nullable: true,
								description:
									"Google's catalog id for the product; null when Google lists it only as one store's offer.",
							},
							offerId: {
								type: 'string',
								nullable: true,
								description:
									'Id of the offer the card shows; null for a catalog card priced from several stores.',
							},
							title: { type: 'string', nullable: true },
							price: {
								type: 'number',
								nullable: true,
								description:
									'Price shown, in `currency`. For a price from several stores (`$290+`), the lowest.',
							},
							priceText: { type: 'string', nullable: true },
							originalPrice: { type: 'number', nullable: true },
							originalPriceText: { type: 'string', nullable: true },
							currency: { type: 'string', nullable: true },
							groupId: {
								type: 'string',
								nullable: true,
								description:
									"Google's id for the product group the product belongs to, when shown.",
							},
							tag: {
								type: 'string',
								nullable: true,
								description:
									"Deal tag on the card, e.g. `14% OFF` or `Low price`, in the results' language.",
							},
							condition: {
								type: 'string',
								nullable: true,
								description:
									'Condition beside the price, e.g. `Refurbished` or `Pre-owned`; null for new.',
							},
							merchant: {
								type: 'string',
								nullable: true,
								description:
									'Store selling the offer shown, e.g. `Best Buy`; null for a price from several stores.',
							},
							moreMerchants: { type: 'boolean' },
							details: {
								type: 'array',
								description:
									'Delivery, returns and pickup lines the card shows, e.g. `Free delivery by Mon`, `30-day returns`.',
								items: { type: 'string' },
							},
							rating: { type: 'number', nullable: true },
							reviewCount: {
								type: 'integer',
								nullable: true,
								description:
									'Number of reviews behind the rating, as Google rounds it (`3.3K` is 3300).',
							},
							thumbnail: { type: 'string', nullable: true },
						},
					},
				},
				page: {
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
								'True when the list stops here before its end: Google still had products, but no further page is read (about 20 pages deep).',
						},
					},
				},
			},
		},
	}),
};
export const googleShoppingDefinitions: Record<string, () => unknown> = {};
