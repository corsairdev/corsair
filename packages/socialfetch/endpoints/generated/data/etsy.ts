// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const etsyOperations: Record<string, () => unknown> = {
	'etsy.getListing': () => ({
		vendorId: 'etsy.listing.get',
		method: 'GET',
		path: '/v1/etsy/listing',
		fields: [['listing', 'query', 'listing']],
		input: {
			type: 'object',
			properties: {
				listing: {
					type: 'string',
					description:
						"Etsy listing id, e.g. `1136507412`: the number in a listing's address. A listing URL such as https://www.etsy.com/listing/1136507412/ is also accepted.",
				},
			},
			required: ['listing'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"Whether the item was found. `not_found` covers an id or name that doesn't exist and a listing or shop that was removed or closed (Etsy doesn't tell those apart).",
				},
				listingId: { type: 'string' },
				listing: {
					type: 'object',
					nullable: true,
					properties: {
						listingId: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						description: { type: 'string', nullable: true },
						price: {
							type: 'number',
							nullable: true,
							description:
								'Price as shown, in `currency`, e.g. `26.25`: the sale price when the listing is on sale.',
						},
						originalPrice: {
							type: 'number',
							nullable: true,
							description:
								'Price before the sale, when the listing is on sale; otherwise null.',
						},
						currency: { type: 'string', nullable: true },
						minPrice: {
							type: 'number',
							nullable: true,
							description:
								"Lowest price across the listing's options (sizes, colours, personalisation), in `currency`.",
						},
						maxPrice: { type: 'number', nullable: true },
						availability: {
							type: 'string',
							nullable: true,
							description:
								"Stock status, e.g. `in_stock` or `out_of_stock`, from the listing's offer.",
						},
						quantity: { type: 'integer', nullable: true },
						images: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									thumbnailUrl: { type: 'string', nullable: true },
								},
							},
						},
						videoUrl: { type: 'string', nullable: true },
						categoryPath: {
							type: 'array',
							description:
								'Category from the top level down, e.g. `["Jewelry", "Earrings", "Hoop Earrings"]`.',
							items: { type: 'string' },
						},
						material: { type: 'string', nullable: true },
						shop: {
							type: 'object',
							properties: {
								shopId: { type: 'string', nullable: true },
								name: { type: 'string' },
								url: { type: 'string' },
								logoUrl: { type: 'string', nullable: true },
							},
						},
						rating: {
							type: 'number',
							nullable: true,
							description:
								"The listing's own average review rating, 0 to 5; null when it has no reviews. Never the shop's rating.",
						},
						reviewCount: {
							type: 'integer',
							nullable: true,
							description:
								'How many reviews of this listing the rating counts; 0 when it has none.',
						},
						reviews: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									rating: { type: 'number', nullable: true },
									date: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
									author: { type: 'string', nullable: true },
								},
							},
						},
						shipsFrom: {
							type: 'object',
							nullable: true,
							properties: {
								country: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
							},
						},
						shippingPrice: { type: 'number', nullable: true },
						faqs: {
							type: 'array',
							description:
								"The shop's frequently asked questions, as the listing shows them.",
							items: {
								type: 'object',
								properties: {
									question: { type: 'string' },
									answer: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'etsy.listSearchSuggestions': () => ({
		vendorId: 'etsy.search.suggestions.list',
		method: 'GET',
		path: '/v1/etsy/search/suggestions',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						"Text to complete, as typed into Etsy's search box, e.g. `soap` or `leather wal`.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				query: { type: 'string' },
				suggestions: {
					type: 'array',
					description:
						'Searches Etsy suggests, best first; empty when it suggests none.',
					items: { type: 'object', properties: { query: { type: 'string' } } },
				},
			},
		},
	}),
	'etsy.listShopListings': () => ({
		vendorId: 'etsy.shop.listings.list',
		method: 'GET',
		path: '/v1/etsy/shop/listings',
		fields: [
			['shop', 'query', 'shop'],
			['sort', 'query', 'sort'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				shop: {
					type: 'string',
					description:
						"Etsy shop name, e.g. `PlanetJune`: the last part of the shop's address. A shop URL such as https://www.etsy.com/shop/PlanetJune is also accepted. Not case-sensitive.",
				},
				sort: {
					type: 'string',
					enum: ['custom', 'newest', 'price_asc', 'price_desc'],
					description:
						"Order: `custom` (the shop's own order), `newest`, `price_asc` or `price_desc`. Omit for the shop's default order.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 256,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
			},
			required: ['shop'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"Whether the item was found. `not_found` covers an id or name that doesn't exist and a listing or shop that was removed or closed (Etsy doesn't tell those apart).",
				},
				shopName: { type: 'string' },
				shop: {
					type: 'object',
					nullable: true,
					properties: {
						shopId: { type: 'string', nullable: true },
						name: { type: 'string' },
						url: { type: 'string' },
						headline: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						owners: { type: 'array', items: { type: 'string' } },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						salesCount: { type: 'integer', nullable: true },
					},
				},
				listings: {
					type: 'array',
					description:
						"The shop's active listings on this page, in the order asked for; empty past the last page or for a shop with none.",
					items: { $ref: 'etsy.Listing' },
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Pass as `cursor` to get the next page; null on the last page.',
						},
						totalListings: { type: 'integer', nullable: true },
					},
				},
				truncated: {
					type: 'boolean',
					description:
						"Whether the list stops before the shop's last listing: true on page 100 of a longer catalogue (`page.totalListings` has the full count).",
				},
			},
		},
	}),
	'etsy.listSimilarListings': () => ({
		vendorId: 'etsy.listing.similar.list',
		method: 'GET',
		path: '/v1/etsy/listing/similar',
		fields: [['listing', 'query', 'listing']],
		input: {
			type: 'object',
			properties: {
				listing: {
					type: 'string',
					description:
						"Etsy listing id, e.g. `1136507412`: the number in a listing's address. A listing URL such as https://www.etsy.com/listing/1136507412/ is also accepted.",
				},
			},
			required: ['listing'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"Whether the item was found. `not_found` covers an id or name that doesn't exist and a listing or shop that was removed or closed (Etsy doesn't tell those apart).",
				},
				listingId: { type: 'string' },
				listings: {
					type: 'array',
					description:
						'Listings Etsy recommends beside this one (its "You may also like" row), in its order: mostly other shops\' listings, some of them ads (`isAd`). Empty when Etsy shows none.',
					items: { $ref: 'etsy.Listing' },
				},
			},
		},
	}),
};
export const etsyDefinitions: Record<string, () => unknown> = {
	'etsy.Listing': () => ({
		type: 'object',
		properties: {
			listingId: { type: 'string' },
			title: { type: 'string' },
			url: {
				type: 'string',
				description:
					"The listing's Etsy address, without tracking parameters, e.g. `https://www.etsy.com/listing/1136507412/opal-inlay-huggie-earrings-set-by`.",
			},
			imageUrl: { type: 'string', nullable: true },
			price: {
				type: 'number',
				nullable: true,
				description:
					'Price as shown, in `currency`, e.g. `26.25`: the sale price when the listing is on sale.',
			},
			originalPrice: {
				type: 'number',
				nullable: true,
				description:
					'Price before the sale, when the listing is on sale; otherwise null.',
			},
			currency: { type: 'string', nullable: true },
			shopId: { type: 'string', nullable: true },
			shopName: {
				type: 'string',
				nullable: true,
				description:
					"Name of the shop selling it, e.g. `CaitlynMinimalist`; null where the list doesn't show it (similar listings).",
			},
			isAd: {
				type: 'boolean',
				description:
					"Whether Etsy shows the listing as an ad (a seller paid for the spot). Always false in a shop's own listings.",
			},
			freeShipping: { type: 'boolean' },
		},
	}),
};
