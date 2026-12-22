// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const gumtreeOperations: Record<string, () => unknown> = {
	'gumtree.getFilters': () => ({
		vendorId: 'gumtree.filters.get',
		method: 'GET',
		path: '/v1/gumtree/filters',
		fields: [['category', 'query', 'category']],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 80,
					pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
					description:
						'Category slug, e.g. `cars`, `bicycles` or `property-to-rent` (the `slug` from the categories endpoint).',
				},
			},
			required: ['category'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				category: { type: 'string' },
				categoryName: { type: 'string', nullable: true },
				filters: {
					type: 'array',
					description:
						'Filters the category offers, in the order the site shows them.',
					items: {
						type: 'object',
						properties: {
							key: {
								type: 'string',
								description:
									'Filter key as the site names it, e.g. `vehicle_make` or `price`.',
							},
							label: { type: 'string', nullable: true },
							type: {
								type: 'string',
								nullable: true,
								description:
									'`enum` (pick one), `multiple_selection`, `boolean`, `enum_range` (low and high picked from lists) or `range_freeform` (any numbers).',
							},
							options: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										value: { type: 'string' },
										label: { type: 'string' },
										count: { type: 'integer', nullable: true },
									},
								},
							},
							minOptions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										value: { type: 'string' },
										label: { type: 'string' },
									},
								},
							},
							maxOptions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										value: { type: 'string' },
										label: { type: 'string' },
									},
								},
							},
							minKey: { type: 'string', nullable: true },
							maxKey: { type: 'string', nullable: true },
						},
					},
				},
				sortOptions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							value: { type: 'string' },
							label: { type: 'string' },
						},
					},
				},
				distanceOptions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							value: { type: 'number' },
							label: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'gumtree.getListing': () => ({
		vendorId: 'gumtree.listing.get',
		method: 'GET',
		path: '/v1/gumtree/listings/{listingId}',
		fields: [['listingId', 'path', 'listingId']],
		input: {
			type: 'object',
			properties: {
				listingId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{6,12}$' },
						{ type: 'integer' },
					],
					description:
						'Gumtree listing id, the number at the end of the listing URL (e.g. `1510635374`), or the full listing URL.',
				},
			},
			required: ['listingId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the listing does not exist, has expired or was removed.',
				},
				listingId: { type: 'string' },
				listing: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						title: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						price: {
							type: 'object',
							nullable: true,
							properties: {
								amount: { type: 'number', nullable: true },
								currency: { type: 'string', enum: ['GBP'] },
								text: { type: 'string', nullable: true },
							},
						},
						postedAt: {
							type: 'string',
							nullable: true,
							description:
								'When the listing was posted or last bumped up, ISO 8601 UTC.',
						},
						postedAgo: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						town: { type: 'string', nullable: true },
						area: { type: 'string', nullable: true },
						postcodeDistrict: {
							type: 'string',
							nullable: true,
							description:
								'Postcode district (the first half of the postcode), e.g. `AB55`.',
						},
						locationId: { type: 'string', nullable: true },
						coordinates: {
							type: 'object',
							nullable: true,
							description:
								'Approximate map position; only when the seller lets the listing show a map.',
							properties: {
								latitude: { type: 'number' },
								longitude: { type: 'number' },
							},
						},
						categoryId: { type: 'string', nullable: true },
						categoryName: { type: 'string', nullable: true },
						categoryPath: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						attributes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									key: { type: 'string' },
									name: { type: 'string' },
									value: { type: 'string' },
									unit: { type: 'string', nullable: true },
								},
							},
						},
						historyCheck: {
							type: 'object',
							nullable: true,
							description:
								'Vehicle history check, on vehicle listings that show one; null otherwise.',
							properties: {
								extended: { type: 'boolean', nullable: true },
								notCategoryAOrB: {
									type: 'boolean',
									nullable: true,
									description:
										'Not recorded as written off for scrap (insurance category A or B).',
								},
								notCategoryCOrD: {
									type: 'boolean',
									nullable: true,
									description:
										'Not recorded as written off and repairable (category C or D).',
								},
								notCategorySOrN: {
									type: 'boolean',
									nullable: true,
									description:
										'Not recorded as written off with structural or non-structural damage (category S or N).',
								},
								notImported: { type: 'boolean', nullable: true },
								originalNumberPlate: { type: 'boolean', nullable: true },
								originalColour: { type: 'boolean', nullable: true },
							},
						},
						images: { type: 'array', items: { type: 'string' } },
						videoUrls: { type: 'array', items: { type: 'string' } },
						favouriteCount: { type: 'integer', nullable: true },
						featured: { type: 'boolean', nullable: true },
						urgent: { type: 'boolean', nullable: true },
						standout: { type: 'boolean', nullable: true },
						bumpedUp: { type: 'boolean', nullable: true },
						seller: {
							type: 'object',
							nullable: true,
							properties: {
								sellerId: {
									type: 'string',
									nullable: true,
									description:
										'The 32-character seller id the seller endpoints take (`/v1/gumtree/sellers/{sellerId}`); null when the listing shows no profile (job ads).',
								},
								sellerUserId: {
									type: 'string',
									nullable: true,
									description:
										"Seller's numeric user id, the same as `sellerUserId` on result cards. The seller endpoints don't take it.",
								},
								name: { type: 'string', nullable: true },
								type: { type: 'string', nullable: true },
								isTrade: { type: 'boolean', nullable: true },
								postingSince: { type: 'string', nullable: true },
								replySpeed: { type: 'string', nullable: true },
								replyRate: { type: 'string', nullable: true },
								rating: { $ref: 'gumtree.Rating', nullable: true },
								websiteUrl: { type: 'string', nullable: true },
								skills: { type: 'array', items: { type: 'string' } },
							},
						},
						reviews: {
							type: 'array',
							description:
								'Reviews of the seller shown on the listing (mostly trade sellers).',
							items: {
								type: 'object',
								properties: {
									reviewerName: { type: 'string', nullable: true },
									rating: { type: 'number', nullable: true },
									date: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
									source: { type: 'string', nullable: true },
								},
							},
						},
						questions: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									question: { type: 'string', nullable: true },
									answer: { type: 'string', nullable: true },
								},
							},
						},
						similarListingCount: {
							type: 'integer',
							nullable: true,
							description:
								'How many similar listings the page shows (see the similar endpoint).',
						},
					},
				},
			},
		},
	}),
	'gumtree.getSeller': () => ({
		vendorId: 'gumtree.seller.get',
		method: 'GET',
		path: '/v1/gumtree/sellers/{sellerId}',
		fields: [['sellerId', 'path', 'sellerId']],
		input: {
			type: 'object',
			properties: {
				sellerId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9a-f]{32}$' },
						{ type: 'integer' },
					],
					description:
						"Gumtree seller id: the 32-character id in the seller's profile URL (`gumtree.com/profile/account/<sellerId>`), also returned as `seller.sellerId` on a listing and as `sellerId` on a seller's listings. Not the numeric `sellerUserId`.",
				},
			},
			required: ['sellerId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				sellerId: { type: 'string' },
				seller: {
					type: 'object',
					nullable: true,
					description:
						'A Gumtree seller profile. No phone number or email is returned.',
					properties: {
						sellerId: {
							type: 'string',
							description:
								'The 32-character seller id, as the seller endpoints take it.',
						},
						sellerUserId: {
							type: 'string',
							nullable: true,
							description:
								"Seller's numeric user id, as result cards carry it; null when the profile has no live listing to read it from.",
						},
						url: { type: 'string' },
						name: { type: 'string', nullable: true },
						postingSince: { type: 'string', nullable: true },
						lastActiveAt: { type: 'string', nullable: true },
						itemsPosted: {
							type: 'integer',
							nullable: true,
							description:
								'Selling history: every item the seller has posted, live or not (the profile\'s "Total items"). Not the number for sale now: that is `liveListings`.',
						},
						itemsPostedByCategory: {
							type: 'array',
							description:
								'Selling history per top-level category (the profile\'s "Categories").',
							items: {
								type: 'object',
								properties: {
									category: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						liveListings: {
							type: 'integer',
							nullable: true,
							description:
								'Listings for sale now (the profile\'s "Listings: N items for sale"), the same number as `totalListings` from the seller listings endpoint.',
						},
						rating: { $ref: 'gumtree.Rating', nullable: true },
						reviews: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									reviewerName: { type: 'string', nullable: true },
									reviewerId: { type: 'string', nullable: true },
									rating: { type: 'number', nullable: true },
									date: { type: 'string', nullable: true },
									reviewerRole: {
										type: 'string',
										nullable: true,
										enum: ['buyer', 'seller', null],
									},
									category: { type: 'string', nullable: true },
									feedback: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						feedbackSummary: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									tag: { type: 'string' },
									sentiment: { type: 'string', nullable: true },
									count: { type: 'integer', nullable: true },
								},
							},
						},
						badges: { type: 'array', items: { type: 'string' } },
					},
				},
			},
		},
	}),
	'gumtree.listCategories': () => ({
		vendorId: 'gumtree.categories.list',
		method: 'GET',
		path: '/v1/gumtree/categories',
		fields: [['categoryId', 'query', 'categoryId']],
		input: {
			type: 'object',
			properties: {
				categoryId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Category whose subcategories to list, e.g. `2549` (For Sale). Default: `1`, the top level.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				category: { $ref: 'gumtree.Category', nullable: true },
				children: { type: 'array', items: { $ref: 'gumtree.Category' } },
			},
		},
	}),
	'gumtree.listLocationAreas': () => ({
		vendorId: 'gumtree.locations.children.list',
		method: 'GET',
		path: '/v1/gumtree/locations/children',
		fields: [['locationId', 'query', 'locationId']],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Location whose areas to list, e.g. `10000393` (England). Default: `10000392`, the whole UK.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				location: { $ref: 'gumtree.Category', nullable: true },
				children: { type: 'array', items: { $ref: 'gumtree.Category' } },
			},
		},
	}),
	'gumtree.listSellerListings': () => ({
		vendorId: 'gumtree.seller.listings.list',
		method: 'GET',
		path: '/v1/gumtree/sellers/{sellerId}/listings',
		fields: [
			['sellerId', 'path', 'sellerId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				sellerId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9a-f]{32}$' },
						{ type: 'integer' },
					],
					description:
						"Gumtree seller id: the 32-character id in the seller's profile URL (`gumtree.com/profile/account/<sellerId>`), also returned as `seller.sellerId` on a listing and as `sellerId` on a seller's listings. Not the numeric `sellerUserId`.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same filters.',
				},
			},
			required: ['sellerId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				sellerId: { type: 'string' },
				totalListings: {
					type: 'integer',
					nullable: true,
					description:
						'Listings for sale now, across every page (the profile\'s "Listings: N items for sale"). Not the selling history: that is `itemsPosted` on the seller endpoint.',
				},
				listings: { type: 'array', items: { $ref: 'gumtree.Listing' } },
				page: { $ref: 'gumtree.Page' },
			},
		},
	}),
	'gumtree.listSimilarListings': () => ({
		vendorId: 'gumtree.listing.similar.list',
		method: 'GET',
		path: '/v1/gumtree/listings/{listingId}/similar',
		fields: [['listingId', 'path', 'listingId']],
		input: {
			type: 'object',
			properties: {
				listingId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{6,12}$' },
						{ type: 'integer' },
					],
					description:
						'Gumtree listing id, the number at the end of the listing URL (e.g. `1510635374`), or the full listing URL.',
				},
			},
			required: ['listingId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the listing does not exist, has expired or was removed.',
				},
				listingId: { type: 'string' },
				listings: { type: 'array', items: { $ref: 'gumtree.Listing' } },
			},
		},
	}),
	'gumtree.listTrendingSearches': () => ({
		vendorId: 'gumtree.searches.trending.list',
		method: 'GET',
		path: '/v1/gumtree/trending',
		fields: [['locationId', 'query', 'locationId']],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Location id from the locations endpoint, e.g. `10000352` for Manchester. Default: `10000392`, the whole UK.',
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
						'`not_found` when Gumtree has no location with this id (the searches are then empty).',
				},
				locationId: { type: 'string' },
				searches: {
					type: 'array',
					description:
						'Popular searches in that area right now, most popular first, up to 30.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'gumtree.searchListings': () => ({
		vendorId: 'gumtree.listings.search',
		method: 'GET',
		path: '/v1/gumtree/search',
		fields: [
			['query', 'query', 'query'],
			['category', 'query', 'category'],
			['location', 'query', 'location'],
			['distance', 'query', 'distance'],
			['minPrice', 'query', 'minPrice'],
			['maxPrice', 'query', 'maxPrice'],
			['sort', 'query', 'sort'],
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
						'Search text, e.g. `road bike`. Leave it out to browse a whole category.',
				},
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 80,
					pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
					description:
						'Category slug, e.g. `cars`, `bicycles` or `property-to-rent` (the `slug` from the categories endpoint). Default: all categories.',
				},
				location: {
					type: 'string',
					minLength: 1,
					maxLength: 60,
					pattern: "^[A-Za-z0-9][A-Za-z0-9 '&.,-]*$",
					description:
						'Where to search: a place slug such as `london` or `manchester`, a postcode district such as `M1`, or a full postcode. Default: the whole UK.',
				},
				distance: {
					type: 'integer',
					description:
						'Radius in miles around `location`: 1, 3, 5, 10, 15, 30, 50, 75, 100 or 1000 (nationwide).',
				},
				minPrice: {
					type: 'integer',
					minimum: 0,
					maximum: 100000000,
					description: 'Lowest price in whole pounds, e.g. `100`.',
				},
				maxPrice: {
					type: 'integer',
					minimum: 0,
					maximum: 100000000,
					description: 'Highest price in whole pounds, e.g. `500`.',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'date',
						'price_lowest_first',
						'price_highest_first',
						'distance',
					],
					description:
						'`relevance`, `date` (newest first), `price_lowest_first`, `price_highest_first` or `distance` (nearest first). Default: `relevance`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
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
						'`not_found` when the category or location does not exist on Gumtree.',
				},
				query: { type: 'string', nullable: true },
				category: { type: 'string', nullable: true },
				location: { type: 'string', nullable: true },
				totalResults: { type: 'integer', nullable: true },
				listings: {
					type: 'array',
					description:
						"A page of listings, up to about 33. The site's pages overlap: a listing an earlier page returned is not returned again, so a page can hold fewer rows than the site shows.",
					items: { $ref: 'gumtree.Listing' },
				},
				relatedSearches: { type: 'array', items: { type: 'string' } },
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							slug: { type: 'string' },
							name: { type: 'string' },
							count: { type: 'integer', nullable: true },
						},
					},
				},
				page: { $ref: 'gumtree.Page' },
			},
		},
	}),
	'gumtree.searchLocations': () => ({
		vendorId: 'gumtree.locations.search',
		method: 'GET',
		path: '/v1/gumtree/locations',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 60,
					description:
						'Start of a place name or postcode, e.g. `manch`, `M1` or `SW1A 1AA`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				locations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							type: { type: 'string', nullable: true },
							city: { type: 'string', nullable: true },
							latitude: { type: 'number', nullable: true },
							longitude: { type: 'number', nullable: true },
						},
					},
				},
			},
		},
	}),
	'gumtree.suggestSearches': () => ({
		vendorId: 'gumtree.search.suggestions.list',
		method: 'GET',
		path: '/v1/gumtree/search/suggestions',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'What the user has typed so far, e.g. `bik`.',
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
							categories: {
								type: 'array',
								description:
									'Categories the site proposes for this search, when it proposes any.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string', nullable: true },
										slug: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
};
export const gumtreeDefinitions: Record<string, () => unknown> = {
	'gumtree.Category': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			slug: {
				type: 'string',
				description:
					'Slug used in URLs and in the `category` or `location` parameter.',
			},
			hasChildren: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether it has children of its own; null when unknown. The category tree marks only some parents (Cars lists its makes but is not marked), so in a category's child list an unmarked node is null: pass its id to find out.",
			},
		},
	}),
	'gumtree.Listing': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string' },
			url: { type: 'string' },
			price: {
				type: 'object',
				nullable: true,
				properties: {
					amount: { type: 'number', nullable: true },
					currency: { type: 'string', enum: ['GBP'] },
					text: { type: 'string', nullable: true },
				},
			},
			description: { type: 'string', nullable: true },
			postedAt: {
				type: 'string',
				nullable: true,
				description:
					'When the listing was posted or last bumped up, ISO 8601 UTC.',
			},
			postedAgo: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			postcodeDistrict: {
				type: 'string',
				nullable: true,
				description:
					'Postcode district (the first half of the postcode), e.g. `AB55`.',
			},
			locationId: { type: 'string', nullable: true },
			coordinates: {
				type: 'object',
				nullable: true,
				description:
					'Approximate map position; only when the seller lets the listing show a map.',
				properties: {
					latitude: { type: 'number' },
					longitude: { type: 'number' },
				},
			},
			distance: {
				type: 'string',
				nullable: true,
				description:
					'Distance from the searched location as shown, e.g. `2 miles`.',
			},
			imageUrl: { type: 'string', nullable: true },
			imageUrls: { type: 'array', items: { type: 'string' } },
			imageCount: { type: 'integer', nullable: true },
			hasVideo: { type: 'boolean', nullable: true },
			categoryId: { type: 'string', nullable: true },
			categoryIds: { type: 'array', items: { type: 'string' } },
			attributes: {
				type: 'array',
				description:
					'Attributes the listing shows (condition, brand, mileage and so on).',
				items: {
					type: 'object',
					properties: {
						key: { type: 'string' },
						name: { type: 'string' },
						value: { type: 'string' },
						unit: { type: 'string', nullable: true },
					},
				},
			},
			sellerId: {
				type: 'string',
				nullable: true,
				description:
					"The 32-character seller id the seller endpoints take. Seller listings carry it; search and similar results are null, because their cards don't: get it from the listing endpoint's `seller.sellerId`.",
			},
			sellerUserId: {
				type: 'string',
				nullable: true,
				description:
					"Seller's numeric user id, as the listing's own 'other ads' link carries it. The seller endpoints don't take it: pass `sellerId`.",
			},
			isTrade: { type: 'boolean', nullable: true },
			featured: { type: 'boolean', nullable: true },
			urgent: { type: 'boolean', nullable: true },
			standout: { type: 'boolean', nullable: true },
			bumpedUp: { type: 'boolean', nullable: true },
			favouriteCount: { type: 'integer', nullable: true },
			shippingAvailable: { type: 'boolean', nullable: true },
			status: { type: 'string', nullable: true },
		},
	}),
	'gumtree.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: { type: 'string', nullable: true },
			page: { type: 'integer' },
			lastPage: { type: 'integer', nullable: true },
		},
	}),
	'gumtree.Rating': () => ({
		type: 'object',
		properties: {
			average: { type: 'number', nullable: true },
			total: { type: 'integer', nullable: true },
			breakdown: {
				type: 'object',
				nullable: true,
				properties: {
					'1': { type: 'integer', nullable: true },
					'2': { type: 'integer', nullable: true },
					'3': { type: 'integer', nullable: true },
					'4': { type: 'integer', nullable: true },
					'5': { type: 'integer', nullable: true },
				},
			},
			source: {
				type: 'string',
				nullable: true,
				description:
					"`gumtree` for buyer and seller reviews, `google` for a business's Google reviews.",
			},
		},
	}),
};
