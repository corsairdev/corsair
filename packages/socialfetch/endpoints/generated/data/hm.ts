// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const hmOperations: Record<string, () => unknown> = {
	'hm.getProduct': () => ({
		vendorId: 'hm.product.get',
		method: 'GET',
		path: '/v1/hm/products/{id}',
		fields: [
			['id', 'path', 'id'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{10}$' },
						{ type: 'integer' },
					],
					description:
						'The 10-digit article id from the product page URL, e.g. `1240531009`. A product page URL is accepted too.',
				},
				country: {
					type: 'string',
					description:
						'Two-letter country code of the H&M market, e.g. `GB` or `DE`. Default: `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code of the market's site, e.g. `en` or `fr`. Default: the market's main language.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found`, or `not_found` when H&M has no product with this id in the market.',
				},
				id: { type: 'string' },
				market: { $ref: 'hm.Market' },
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						productCode: { type: 'string', nullable: true },
						title: { type: 'string' },
						url: { type: 'string', nullable: true },
						vendor: { type: 'string', nullable: true },
						productType: { type: 'string', nullable: true },
						category: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						price: { $ref: 'hm.Price', nullable: true },
						compareAtPrice: { $ref: 'hm.Price', nullable: true },
						availableForSale: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether at least one size can be bought online now; null where H&M doesn't say.",
						},
						comingSoon: { type: 'boolean', nullable: true },
						soldInStores: { type: 'boolean', nullable: true },
						colorName: { type: 'string', nullable: true },
						colorCode: { type: 'string', nullable: true },
						featuredImage: { type: 'string', nullable: true },
						images: { type: 'array', items: { $ref: 'hm.Image' } },
						sizes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									sku: { type: 'string', nullable: true },
									label: { type: 'string', nullable: true },
									availability: {
										type: 'string',
										nullable: true,
										description:
											"Online stock as H&M states it, e.g. `InStock` or `OutOfStock`; null where it doesn't say.",
									},
									availableForSale: {
										type: 'boolean',
										nullable: true,
										description:
											"Whether the size can be bought online now; null where H&M doesn't say.",
									},
								},
							},
						},
						colors: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: {
										type: 'string',
										description:
											'Article id of the product in this colour; pass it to this endpoint.',
									},
									colorName: { type: 'string', nullable: true },
									colorCode: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									price: { $ref: 'hm.Price', nullable: true },
									compareAtPrice: { $ref: 'hm.Price', nullable: true },
									featuredImage: { type: 'string', nullable: true },
									comingSoon: { type: 'boolean', nullable: true },
								},
							},
						},
						composition: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									part: {
										type: 'string',
										nullable: true,
										description:
											'The part of the product, e.g. `Lining`; null when the whole product.',
									},
									materials: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												percent: { type: 'number', nullable: true },
											},
										},
									},
								},
							},
						},
						materials: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
						careInstructions: { type: 'array', items: { type: 'string' } },
						attributes: {
							type: 'array',
							description:
								'Product details as H&M lists them: fit, length, style and more.',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									values: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						audience: { type: 'string', nullable: true },
						breadcrumbs: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
						styleWith: {
							type: 'array',
							description:
								'Article ids H&M suggests wearing with it; pass one to this endpoint.',
							items: { type: 'string' },
						},
						rating: {
							type: 'object',
							nullable: true,
							properties: {
								average: { type: 'number', nullable: true },
								count: { type: 'integer', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'hm.getProductSuppliers': () => ({
		vendorId: 'hm.product.suppliers.get',
		method: 'GET',
		path: '/v1/hm/products/{id}/suppliers',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{10}$' },
						{ type: 'integer' },
					],
					description:
						'The 10-digit article id from the product page URL, e.g. `1337544001`. A product page URL is accepted too.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found`, or `not_found` when H&M lists no suppliers for the article.',
				},
				id: { type: 'string' },
				supplierCount: { type: 'integer' },
				factoryCount: { type: 'integer' },
				countries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							suppliers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string' },
										factories: {
											type: 'array',
											items: {
												type: 'object',
												properties: {
													id: { type: 'string' },
													name: { type: 'string' },
													address: { type: 'string', nullable: true },
													workers: { type: 'string', nullable: true },
												},
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'hm.listCategories': () => ({
		vendorId: 'hm.categories.list',
		method: 'GET',
		path: '/v1/hm/categories',
		fields: [
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					description:
						'Two-letter country code of the H&M market, e.g. `GB` or `DE`. Default: `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code of the market's site, e.g. `en` or `fr`. Default: the market's main language.",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				market: { $ref: 'hm.Market' },
				totalCount: { type: 'integer' },
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							parentId: { type: 'string', nullable: true },
							depth: { type: 'integer' },
							path: { type: 'array', items: { type: 'string' } },
							url: { type: 'string', nullable: true },
							groupTitle: { type: 'string', nullable: true },
							highlighted: { type: 'boolean', nullable: true },
						},
					},
				},
			},
		},
	}),
	'hm.listCountries': () => ({
		vendorId: 'hm.countries.list',
		method: 'GET',
		path: '/v1/hm/countries',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				totalCount: { type: 'integer' },
				countries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							code: { type: 'string' },
							name: { type: 'string' },
							region: { type: 'string', nullable: true },
							languages: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										code: { type: 'string' },
										locale: { type: 'string' },
										label: { type: 'string', nullable: true },
										onlineStore: {
											type: 'boolean',
											nullable: true,
											description:
												'Whether H&M runs an online store in this language, so categories and search work for it; null when it could not be checked.',
										},
									},
								},
							},
							onlineStore: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether H&M runs an online store in this country in any language; null when it could not be checked.',
							},
						},
					},
				},
			},
		},
	}),
	'hm.listProductReviews': () => ({
		vendorId: 'hm.product.reviews.list',
		method: 'GET',
		path: '/v1/hm/products/{id}/reviews',
		fields: [
			['id', 'path', 'id'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{10}$' },
						{ type: 'integer' },
					],
					description:
						'The 10-digit article id from the product page URL, e.g. `1240531009`. A product page URL is accepted too.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'oldest', 'highest_rating', 'lowest_rating'],
					description:
						'Order of the reviews: `newest` (default), `oldest`, `highest_rating` or `lowest_rating`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Reviews per page, 1 to 100. Default: 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				country: {
					type: 'string',
					description:
						'Two-letter country code of the H&M market, e.g. `GB` or `DE`. Default: `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code of the market's site, e.g. `en` or `fr`. Default: the market's main language.",
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when H&M has no product with this id in the market; a product with no reviews is `found` with an empty list.',
				},
				id: { type: 'string' },
				market: { $ref: 'hm.Market' },
				sort: {
					type: 'string',
					enum: ['newest', 'oldest', 'highest_rating', 'lowest_rating'],
				},
				totalResults: { type: 'integer', nullable: true },
				stats: {
					type: 'object',
					nullable: true,
					properties: {
						averageRating: { type: 'number', nullable: true },
						ratingCount: { type: 'integer', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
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
						fit: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									average: {
										type: 'number',
										nullable: true,
										description:
											'Average answer from 0 to 2 across the options, lowest first (e.g. Runs Small, True to Size, Runs Large).',
									},
									options: { type: 'array', items: { type: 'string' } },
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
							rating: { type: 'integer', nullable: true },
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							submittedAt: { type: 'string', nullable: true },
							purchasedAt: { type: 'string', nullable: true },
							helpfulCount: { type: 'integer', nullable: true },
							notHelpfulCount: { type: 'integer', nullable: true },
							isIncentivized: { type: 'boolean', nullable: true },
							locale: { type: 'string', nullable: true },
							fit: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										value: { type: 'string', nullable: true },
									},
								},
							},
							item: {
								type: 'object',
								nullable: true,
								description:
									'The colour and size the review was left on; reviews of every colour are listed together.',
								properties: {
									sku: { type: 'string', nullable: true },
									id: { type: 'string', nullable: true },
									colorName: { type: 'string', nullable: true },
									size: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
							photos: { type: 'array', items: { type: 'string' } },
							brandResponses: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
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
				page: { $ref: 'hm.Page' },
			},
		},
	}),
	'hm.listStores': () => ({
		vendorId: 'hm.stores.list',
		method: 'GET',
		path: '/v1/hm/stores',
		fields: [
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					description:
						'Two-letter country code of the H&M market, e.g. `GB` or `DE`. Default: `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code of the market's site, e.g. `en` or `fr`. Default: the market's main language.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description: 'Stores per page, 1 to 200. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				market: { $ref: 'hm.Market' },
				totalCount: { type: 'integer' },
				stores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							status: { type: 'string', nullable: true },
							storeClass: { type: 'string', nullable: true },
							storeType: { type: 'string', nullable: true },
							vendor: { type: 'string', nullable: true },
							phone: { type: 'string', nullable: true },
							address: {
								type: 'object',
								properties: {
									line1: { type: 'string', nullable: true },
									line2: { type: 'string', nullable: true },
									city: { type: 'string', nullable: true },
									state: { type: 'string', nullable: true },
									postalCode: { type: 'string', nullable: true },
									country: { type: 'string', nullable: true },
									countryCode: { type: 'string', nullable: true },
								},
							},
							latitude: { type: 'number', nullable: true },
							longitude: { type: 'number', nullable: true },
							timeZoneIndex: {
								type: 'integer',
								nullable: true,
								description:
									"The store's time zone as H&M numbers it (Microsoft's time zone index: `85` is London and Dublin, `140` South Africa).",
							},
							openingDate: { type: 'string', nullable: true },
							closingDate: { type: 'string', nullable: true },
							openingHours: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										day: { type: 'integer', nullable: true },
										name: { type: 'string', nullable: true },
										opens: { type: 'string', nullable: true },
										closes: { type: 'string', nullable: true },
									},
								},
							},
							openingHourExceptions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										date: { type: 'string' },
										closedAllDay: { type: 'boolean', nullable: true },
										opens: { type: 'string', nullable: true },
										closes: { type: 'string', nullable: true },
									},
								},
							},
							departments: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string', nullable: true },
										concepts: { type: 'array', items: { type: 'string' } },
									},
								},
							},
							campaigns: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: { $ref: 'hm.Page' },
			},
		},
	}),
	'hm.searchProducts': () => ({
		vendorId: 'hm.search.list',
		method: 'GET',
		path: '/v1/hm/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'What to search for, e.g. `jeans` or `linen shirt`.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'newest', 'price_low', 'price_high'],
					description:
						'`relevance` (default), `newest` first, `price_low` (lowest price first) or `price_high`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 72,
					description: 'Products per page, 1 to 72. Default: 36.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				country: {
					type: 'string',
					description:
						'Two-letter country code of the H&M market, e.g. `GB` or `DE`. Default: `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code of the market's site, e.g. `en` or `fr`. Default: the market's main language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				sort: {
					type: 'string',
					enum: ['relevance', 'newest', 'price_low', 'price_high'],
				},
				market: { $ref: 'hm.Market' },
				totalCount: { type: 'integer', nullable: true },
				pageNumber: { type: 'integer' },
				totalPages: { type: 'integer', nullable: true },
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							productCode: { type: 'string', nullable: true },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							vendor: { type: 'string', nullable: true },
							productType: { type: 'string', nullable: true },
							availableForSale: { type: 'boolean', nullable: true },
							stockState: { type: 'string', nullable: true },
							comingSoon: { type: 'boolean', nullable: true },
							newArrival: { type: 'boolean', nullable: true },
							isOnline: { type: 'boolean', nullable: true },
							price: { $ref: 'hm.Price', nullable: true },
							compareAtPrice: { $ref: 'hm.Price', nullable: true },
							memberPrice: { $ref: 'hm.Price', nullable: true },
							discountPercent: {
								type: 'number',
								nullable: true,
								description:
									'The sale discount H&M shows, e.g. `60` for `-60%`; null when the product is not on sale.',
							},
							colorName: { type: 'string', nullable: true },
							colorCode: { type: 'string', nullable: true },
							colorShades: { type: 'array', items: { type: 'string' } },
							featuredImage: { type: 'string', nullable: true },
							featuredImageAlt: { type: 'string', nullable: true },
							modelImage: { type: 'string', nullable: true },
							images: { type: 'array', items: { $ref: 'hm.Image' } },
							swatches: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										colorName: { type: 'string', nullable: true },
										colorCode: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
										image: { type: 'string', nullable: true },
									},
								},
							},
							sizes: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: { type: 'string', nullable: true },
										stockLevel: {
											type: 'integer',
											nullable: true,
											description:
												"H&M's stock indicator for the size: 0 when sold out, higher when in stock.",
										},
									},
								},
							},
							markers: { type: 'array', items: { type: 'string' } },
							hasVideo: { type: 'boolean', nullable: true },
							isMultipack: { type: 'boolean', nullable: true },
						},
					},
				},
				filters: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
							values: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string' },
										count: { type: 'integer', nullable: true },
									},
								},
							},
							min: { type: 'number', nullable: true },
							max: { type: 'number', nullable: true },
						},
					},
				},
				departments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							label: { type: 'string', nullable: true },
							count: { type: 'integer', nullable: true },
						},
					},
				},
				didYouMean: { type: 'array', items: { type: 'string' } },
				relatedSearches: { type: 'array', items: { type: 'string' } },
				page: { $ref: 'hm.Page' },
			},
		},
	}),
	'hm.suggestSearches': () => ({
		vendorId: 'hm.search.suggest.list',
		method: 'GET',
		path: '/v1/hm/search/suggest',
		fields: [
			['query', 'query', 'query'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'The start of a search to complete, e.g. `dre`.',
				},
				country: {
					type: 'string',
					description:
						'Two-letter country code of the H&M market, e.g. `GB` or `DE`. Default: `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Two-letter language code of the market's site, e.g. `en` or `fr`. Default: the market's main language.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				market: { $ref: 'hm.Market' },
				queries: {
					type: 'array',
					items: { type: 'object', properties: { text: { type: 'string' } } },
				},
				content: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
};
export const hmDefinitions: Record<string, () => unknown> = {
	'hm.Image': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			type: {
				type: 'string',
				nullable: true,
				description:
					'What the image shows, e.g. `Lookbook` or `DescriptiveStillLife`.',
			},
			alt: {
				type: 'string',
				nullable: true,
				description:
					"The image's alt text as H&M writes it; null where it has none.",
			},
		},
	}),
	'hm.Market': () => ({
		type: 'object',
		properties: {
			country: { type: 'string' },
			language: { type: 'string' },
			locale: { type: 'string' },
			currency: { type: 'string', nullable: true },
		},
	}),
	'hm.Page': () => ({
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
	'hm.Price': () => ({
		type: 'object',
		properties: {
			amount: { type: 'number', nullable: true },
			currency: { type: 'string', nullable: true },
			formatted: { type: 'string', nullable: true },
		},
	}),
};
