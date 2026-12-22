// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const tripadvisorOperations: Record<string, () => unknown> = {
	'tripadvisor.getAttraction': () => ({
		vendorId: 'tripadvisor.attraction.get',
		method: 'GET',
		path: '/v1/tripadvisor/attractions/{locationId}',
		fields: [['locationId', 'path', 'locationId']],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				place: {
					type: 'object',
					nullable: true,
					properties: {
						locationId: { type: 'integer' },
						type: {
							type: 'string',
							enum: ['hotel', 'restaurant', 'attraction'],
						},
						name: { type: 'string' },
						url: { type: 'string' },
						geoId: { type: 'integer', nullable: true },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						ratingCounts: { $ref: 'tripadvisor.RatingCount', nullable: true },
						subratings: {
							type: 'array',
							description:
								"Reviewers' averages per aspect; empty when the site shows none.",
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									rating: { type: 'number', nullable: true },
								},
							},
						},
						ranking: {
							type: 'string',
							nullable: true,
							description:
								'Rank in its city as the site words it, e.g. `#420 of 530 hotels in New York City`.',
						},
						address: {
							type: 'object',
							properties: {
								line1: { type: 'string', nullable: true },
								line2: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
								postalCode: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
								formatted: { type: 'string', nullable: true },
							},
						},
						coordinates: {
							type: 'object',
							nullable: true,
							properties: {
								latitude: { type: 'number' },
								longitude: { type: 'number' },
							},
						},
						phone: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						priceRange: { type: 'string', nullable: true },
						image: { type: 'string', nullable: true },
						isClosed: { type: 'boolean', nullable: true },
						description: { type: 'string', nullable: true },
						categories: {
							type: 'array',
							description:
								'Kinds of attraction the site files it under, e.g. `Observation Decks & Towers`; empty for other places.',
							items: { type: 'string' },
						},
						openingHours: {
							type: 'array',
							nullable: true,
							description:
								'Opening hours as the site gives them, one entry per span, e.g. `Monday 11:45-14:30`; null when it gives none.',
							items: { type: 'string' },
						},
						cuisines: { type: 'array', items: { type: 'string' } },
						amenities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									value: { type: 'boolean' },
								},
							},
						},
						roomFeatures: {
							type: 'array',
							description:
								'Room features a hotel lists, e.g. `Air conditioning`, `Desk`; empty for other places.',
							items: { type: 'string' },
						},
						languages: {
							type: 'array',
							description:
								"Languages a hotel's staff speak, e.g. `English`, `Spanish`; empty for other places.",
							items: { type: 'string' },
						},
						styles: { type: 'array', items: { type: 'string' } },
						roomCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'tripadvisor.getCruiseShip': () => ({
		vendorId: 'tripadvisor.cruise_ship.get',
		method: 'GET',
		path: '/v1/tripadvisor/cruise-ships/{locationId}',
		fields: [['locationId', 'path', 'locationId']],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				ship: {
					type: 'object',
					nullable: true,
					properties: {
						locationId: { type: 'integer' },
						name: { type: 'string' },
						url: { type: 'string' },
						cruiseLine: {
							type: 'object',
							nullable: true,
							properties: { id: { type: 'integer' }, name: { type: 'string' } },
						},
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						ratingCounts: { $ref: 'tripadvisor.RatingCount', nullable: true },
						image: { type: 'string', nullable: true },
						passengers: { type: 'integer', nullable: true },
						crew: { type: 'integer', nullable: true },
						launched: { type: 'integer', nullable: true },
						cabins: { type: 'integer', nullable: true },
						activities: { type: 'array', items: { type: 'string' } },
						dining: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									kind: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'tripadvisor.getHotel': () => ({
		vendorId: 'tripadvisor.hotel.get',
		method: 'GET',
		path: '/v1/tripadvisor/hotels/{locationId}',
		fields: [['locationId', 'path', 'locationId']],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				place: {
					type: 'object',
					nullable: true,
					properties: {
						locationId: { type: 'integer' },
						type: {
							type: 'string',
							enum: ['hotel', 'restaurant', 'attraction'],
						},
						name: { type: 'string' },
						url: { type: 'string' },
						geoId: { type: 'integer', nullable: true },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						ratingCounts: { $ref: 'tripadvisor.RatingCount', nullable: true },
						subratings: {
							type: 'array',
							description:
								"Reviewers' averages per aspect; empty when the site shows none.",
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									rating: { type: 'number', nullable: true },
								},
							},
						},
						ranking: {
							type: 'string',
							nullable: true,
							description:
								'Rank in its city as the site words it, e.g. `#420 of 530 hotels in New York City`.',
						},
						address: {
							type: 'object',
							properties: {
								line1: { type: 'string', nullable: true },
								line2: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
								postalCode: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
								formatted: { type: 'string', nullable: true },
							},
						},
						coordinates: {
							type: 'object',
							nullable: true,
							properties: {
								latitude: { type: 'number' },
								longitude: { type: 'number' },
							},
						},
						phone: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						priceRange: { type: 'string', nullable: true },
						image: { type: 'string', nullable: true },
						isClosed: { type: 'boolean', nullable: true },
						description: { type: 'string', nullable: true },
						categories: {
							type: 'array',
							description:
								'Kinds of attraction the site files it under, e.g. `Observation Decks & Towers`; empty for other places.',
							items: { type: 'string' },
						},
						openingHours: {
							type: 'array',
							nullable: true,
							description:
								'Opening hours as the site gives them, one entry per span, e.g. `Monday 11:45-14:30`; null when it gives none.',
							items: { type: 'string' },
						},
						cuisines: { type: 'array', items: { type: 'string' } },
						amenities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									value: { type: 'boolean' },
								},
							},
						},
						roomFeatures: {
							type: 'array',
							description:
								'Room features a hotel lists, e.g. `Air conditioning`, `Desk`; empty for other places.',
							items: { type: 'string' },
						},
						languages: {
							type: 'array',
							description:
								"Languages a hotel's staff speak, e.g. `English`, `Spanish`; empty for other places.",
							items: { type: 'string' },
						},
						styles: { type: 'array', items: { type: 'string' } },
						roomCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'tripadvisor.getPlace': () => ({
		vendorId: 'tripadvisor.place.get',
		method: 'GET',
		path: '/v1/tripadvisor/place',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'A Tripadvisor hotel, restaurant or attraction page, e.g. `https://www.tripadvisor.com/Attraction_Review-g187147-d188151-Reviews-Eiffel_Tower-Paris_Ile_de_France.html`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				place: {
					type: 'object',
					nullable: true,
					properties: {
						locationId: { type: 'integer' },
						type: {
							type: 'string',
							enum: ['hotel', 'restaurant', 'attraction'],
						},
						name: { type: 'string' },
						url: { type: 'string' },
						geoId: { type: 'integer', nullable: true },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						ratingCounts: { $ref: 'tripadvisor.RatingCount', nullable: true },
						subratings: {
							type: 'array',
							description:
								"Reviewers' averages per aspect; empty when the site shows none.",
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									rating: { type: 'number', nullable: true },
								},
							},
						},
						ranking: {
							type: 'string',
							nullable: true,
							description:
								'Rank in its city as the site words it, e.g. `#420 of 530 hotels in New York City`.',
						},
						address: {
							type: 'object',
							properties: {
								line1: { type: 'string', nullable: true },
								line2: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
								postalCode: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
								formatted: { type: 'string', nullable: true },
							},
						},
						coordinates: {
							type: 'object',
							nullable: true,
							properties: {
								latitude: { type: 'number' },
								longitude: { type: 'number' },
							},
						},
						phone: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						priceRange: { type: 'string', nullable: true },
						image: { type: 'string', nullable: true },
						isClosed: { type: 'boolean', nullable: true },
						description: { type: 'string', nullable: true },
						categories: {
							type: 'array',
							description:
								'Kinds of attraction the site files it under, e.g. `Observation Decks & Towers`; empty for other places.',
							items: { type: 'string' },
						},
						openingHours: {
							type: 'array',
							nullable: true,
							description:
								'Opening hours as the site gives them, one entry per span, e.g. `Monday 11:45-14:30`; null when it gives none.',
							items: { type: 'string' },
						},
						cuisines: { type: 'array', items: { type: 'string' } },
						amenities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									value: { type: 'boolean' },
								},
							},
						},
						roomFeatures: {
							type: 'array',
							description:
								'Room features a hotel lists, e.g. `Air conditioning`, `Desk`; empty for other places.',
							items: { type: 'string' },
						},
						languages: {
							type: 'array',
							description:
								"Languages a hotel's staff speak, e.g. `English`, `Spanish`; empty for other places.",
							items: { type: 'string' },
						},
						styles: { type: 'array', items: { type: 'string' } },
						roomCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'tripadvisor.getRestaurant': () => ({
		vendorId: 'tripadvisor.restaurant.get',
		method: 'GET',
		path: '/v1/tripadvisor/restaurants/{locationId}',
		fields: [['locationId', 'path', 'locationId']],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				place: {
					type: 'object',
					nullable: true,
					properties: {
						locationId: { type: 'integer' },
						type: {
							type: 'string',
							enum: ['hotel', 'restaurant', 'attraction'],
						},
						name: { type: 'string' },
						url: { type: 'string' },
						geoId: { type: 'integer', nullable: true },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						ratingCounts: { $ref: 'tripadvisor.RatingCount', nullable: true },
						subratings: {
							type: 'array',
							description:
								"Reviewers' averages per aspect; empty when the site shows none.",
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									rating: { type: 'number', nullable: true },
								},
							},
						},
						ranking: {
							type: 'string',
							nullable: true,
							description:
								'Rank in its city as the site words it, e.g. `#420 of 530 hotels in New York City`.',
						},
						address: {
							type: 'object',
							properties: {
								line1: { type: 'string', nullable: true },
								line2: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
								postalCode: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
								formatted: { type: 'string', nullable: true },
							},
						},
						coordinates: {
							type: 'object',
							nullable: true,
							properties: {
								latitude: { type: 'number' },
								longitude: { type: 'number' },
							},
						},
						phone: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						priceRange: { type: 'string', nullable: true },
						image: { type: 'string', nullable: true },
						isClosed: { type: 'boolean', nullable: true },
						description: { type: 'string', nullable: true },
						categories: {
							type: 'array',
							description:
								'Kinds of attraction the site files it under, e.g. `Observation Decks & Towers`; empty for other places.',
							items: { type: 'string' },
						},
						openingHours: {
							type: 'array',
							nullable: true,
							description:
								'Opening hours as the site gives them, one entry per span, e.g. `Monday 11:45-14:30`; null when it gives none.',
							items: { type: 'string' },
						},
						cuisines: { type: 'array', items: { type: 'string' } },
						amenities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									value: { type: 'boolean' },
								},
							},
						},
						roomFeatures: {
							type: 'array',
							description:
								'Room features a hotel lists, e.g. `Air conditioning`, `Desk`; empty for other places.',
							items: { type: 'string' },
						},
						languages: {
							type: 'array',
							description:
								"Languages a hotel's staff speak, e.g. `English`, `Spanish`; empty for other places.",
							items: { type: 'string' },
						},
						styles: { type: 'array', items: { type: 'string' } },
						roomCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'tripadvisor.listAttractionReviews': () => ({
		vendorId: 'tripadvisor.attraction.reviews.list',
		method: 'GET',
		path: '/v1/tripadvisor/attractions/{locationId}/reviews',
		fields: [
			['locationId', 'path', 'locationId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews in the list: those the US English site shows, written in English or translated into it.',
				},
				reviews: { type: 'array', items: { $ref: 'tripadvisor.Review' } },
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.listAttractionTypes': () => ({
		vendorId: 'tripadvisor.attraction_types.list',
		method: 'GET',
		path: '/v1/tripadvisor/attractions/types',
		fields: [['geoId', 'query', 'geoId']],
		input: {
			type: 'object',
			properties: {
				geoId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Tripadvisor geo id of a city or region, e.g. `60763` (New York City): the `g` number in a Tripadvisor address, or `locationId` of a `geo` search result.',
				},
			},
			required: ['geoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				geoId: { type: 'integer' },
				types: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							count: { type: 'integer', nullable: true },
							url: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'tripadvisor.listAttractions': () => ({
		vendorId: 'tripadvisor.attractions.list',
		method: 'GET',
		path: '/v1/tripadvisor/attractions',
		fields: [
			['geoId', 'query', 'geoId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				geoId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Tripadvisor geo id of a city or region, e.g. `60763` (New York City): the `g` number in a Tripadvisor address, or `locationId` of a `geo` search result.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
			},
			required: ['geoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				geoId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Places in the list, as the page counts them. Can be more than the list reaches: see `truncated`.',
				},
				truncated: {
					type: 'boolean',
					description:
						"True when the site's list stops before the end, at 10,000 places: paging ends there although `totalCount` is larger. Narrow by a smaller geo id to reach the rest.",
				},
				places: {
					type: 'array',
					description:
						"Places on this page, in the site's own order. Sponsored places are left out.",
					items: {
						type: 'object',
						properties: {
							locationId: { type: 'integer' },
							type: {
								type: 'string',
								enum: ['hotel', 'restaurant', 'attraction'],
							},
							name: { type: 'string' },
							url: { type: 'string' },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							ranking: {
								type: 'string',
								nullable: true,
								description:
									'Rank in its city as the site words it, e.g. `#86 of 1,219 hotels in London`.',
							},
							coordinates: {
								type: 'object',
								nullable: true,
								properties: {
									latitude: { type: 'number' },
									longitude: { type: 'number' },
								},
							},
							address: { type: 'string', nullable: true },
							phone: { type: 'string', nullable: true },
							priceRange: { type: 'string', nullable: true },
							cuisines: { type: 'array', items: { type: 'string' } },
							categories: { type: 'array', items: { type: 'string' } },
							description: { type: 'string', nullable: true },
							image: { type: 'string', nullable: true },
							award: {
								type: 'string',
								nullable: true,
								description:
									"The site's award for the year, e.g. `Travellers' Choice 2026`, when it shows one.",
							},
						},
					},
				},
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.listCruiseShipReviews': () => ({
		vendorId: 'tripadvisor.cruise_ship.reviews.list',
		method: 'GET',
		path: '/v1/tripadvisor/cruise-ships/{locationId}/reviews',
		fields: [
			['locationId', 'path', 'locationId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews in the list the page shows: those in English, or every language when the page has no language filter.',
				},
				reviews: {
					type: 'array',
					description:
						"Reviews on this page, newest first. The site's cruise pages give the month a review was posted, not the day; aspect ratings, trip type and owner replies are not shown there.",
					items: { $ref: 'tripadvisor.Review' },
				},
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.listHotelReviews': () => ({
		vendorId: 'tripadvisor.hotel.reviews.list',
		method: 'GET',
		path: '/v1/tripadvisor/hotels/{locationId}/reviews',
		fields: [
			['locationId', 'path', 'locationId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews in the list: those the US English site shows, written in English or translated into it.',
				},
				reviews: { type: 'array', items: { $ref: 'tripadvisor.Review' } },
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.listHotels': () => ({
		vendorId: 'tripadvisor.hotels.list',
		method: 'GET',
		path: '/v1/tripadvisor/hotels',
		fields: [
			['geoId', 'query', 'geoId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				geoId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Tripadvisor geo id of a city or region, e.g. `60763` (New York City): the `g` number in a Tripadvisor address, or `locationId` of a `geo` search result.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
			},
			required: ['geoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				geoId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Places in the list, as the page counts them. Can be more than the list reaches: see `truncated`.',
				},
				truncated: {
					type: 'boolean',
					description:
						"True when the site's list stops before the end, at 10,000 places: paging ends there although `totalCount` is larger. Narrow by a smaller geo id to reach the rest.",
				},
				places: {
					type: 'array',
					description:
						"Places on this page, in the site's own order. Sponsored places are left out.",
					items: {
						type: 'object',
						properties: {
							locationId: { type: 'integer' },
							type: {
								type: 'string',
								enum: ['hotel', 'restaurant', 'attraction'],
							},
							name: { type: 'string' },
							url: { type: 'string' },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							ranking: {
								type: 'string',
								nullable: true,
								description:
									'Rank in its city as the site words it, e.g. `#86 of 1,219 hotels in London`.',
							},
							coordinates: {
								type: 'object',
								nullable: true,
								properties: {
									latitude: { type: 'number' },
									longitude: { type: 'number' },
								},
							},
							address: { type: 'string', nullable: true },
							phone: { type: 'string', nullable: true },
							priceRange: { type: 'string', nullable: true },
							cuisines: { type: 'array', items: { type: 'string' } },
							categories: { type: 'array', items: { type: 'string' } },
							description: { type: 'string', nullable: true },
							image: { type: 'string', nullable: true },
							award: {
								type: 'string',
								nullable: true,
								description:
									"The site's award for the year, e.g. `Travellers' Choice 2026`, when it shows one.",
							},
						},
					},
				},
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.listPlaceReviews': () => ({
		vendorId: 'tripadvisor.place.reviews.list',
		method: 'GET',
		path: '/v1/tripadvisor/places/{locationId}/reviews',
		fields: [
			['locationId', 'path', 'locationId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews in the list: those the US English site shows, written in English or translated into it.',
				},
				reviews: { type: 'array', items: { $ref: 'tripadvisor.Review' } },
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.listRestaurantReviews': () => ({
		vendorId: 'tripadvisor.restaurant.reviews.list',
		method: 'GET',
		path: '/v1/tripadvisor/restaurants/{locationId}/reviews',
		fields: [
			['locationId', 'path', 'locationId'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				locationId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Tripadvisor location id, e.g. `93450`: the `d` number in a place's Tripadvisor address, or `locationId` from search.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['locationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locationId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews in the list: those the US English site shows, written in English or translated into it.',
				},
				reviews: { type: 'array', items: { $ref: 'tripadvisor.Review' } },
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.listRestaurants': () => ({
		vendorId: 'tripadvisor.restaurants.list',
		method: 'GET',
		path: '/v1/tripadvisor/restaurants',
		fields: [
			['geoId', 'query', 'geoId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				geoId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Tripadvisor geo id of a city or region, e.g. `60763` (New York City): the `g` number in a Tripadvisor address, or `locationId` of a `geo` search result.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
			},
			required: ['geoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				geoId: { type: 'integer' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Places in the list, as the page counts them. Can be more than the list reaches: see `truncated`.',
				},
				truncated: {
					type: 'boolean',
					description:
						"True when the site's list stops before the end, at 10,000 places: paging ends there although `totalCount` is larger. Narrow by a smaller geo id to reach the rest.",
				},
				places: {
					type: 'array',
					description:
						"Places on this page, in the site's own order. Sponsored places are left out.",
					items: {
						type: 'object',
						properties: {
							locationId: { type: 'integer' },
							type: {
								type: 'string',
								enum: ['hotel', 'restaurant', 'attraction'],
							},
							name: { type: 'string' },
							url: { type: 'string' },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							ranking: {
								type: 'string',
								nullable: true,
								description:
									'Rank in its city as the site words it, e.g. `#86 of 1,219 hotels in London`.',
							},
							coordinates: {
								type: 'object',
								nullable: true,
								properties: {
									latitude: { type: 'number' },
									longitude: { type: 'number' },
								},
							},
							address: { type: 'string', nullable: true },
							phone: { type: 'string', nullable: true },
							priceRange: { type: 'string', nullable: true },
							cuisines: { type: 'array', items: { type: 'string' } },
							categories: { type: 'array', items: { type: 'string' } },
							description: { type: 'string', nullable: true },
							image: { type: 'string', nullable: true },
							award: {
								type: 'string',
								nullable: true,
								description:
									"The site's award for the year, e.g. `Travellers' Choice 2026`, when it shows one.",
							},
						},
					},
				},
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
	'tripadvisor.search': () => ({
		vendorId: 'tripadvisor.locations.search',
		method: 'GET',
		path: '/v1/tripadvisor/search',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'What to look for: a place, hotel, restaurant or attraction name, e.g. `eiffel tower` or `savoy london`.',
				},
				type: {
					type: 'string',
					enum: ['geo', 'hotel', 'restaurant', 'attraction'],
					description:
						'Only matches of this kind: `geo` (cities and regions), `hotel`, `restaurant` or `attraction`. Omit for every kind.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							locationId: {
								type: 'integer',
								description:
									'Location id: pass it to the hotel, restaurant or attraction endpoints, or as `geoId` for a `geo` match.',
							},
							type: {
								type: 'string',
								description:
									'Kind of match: `geo`, `hotel`, `restaurant`, `attraction`, or another kind the site names, in lower case.',
							},
							name: {
								type: 'string',
								description:
									'Name with its location, as the site shows it, e.g. `The Savoy, London, England, United Kingdom`.',
							},
							url: { type: 'string', nullable: true },
							geoId: { type: 'integer', nullable: true },
							coordinates: {
								type: 'object',
								nullable: true,
								properties: {
									latitude: { type: 'number' },
									longitude: { type: 'number' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'tripadvisor.searchCruises': () => ({
		vendorId: 'tripadvisor.cruises.list',
		method: 'GET',
		path: '/v1/tripadvisor/cruises',
		fields: [
			['geoId', 'query', 'geoId'],
			['departureMonth', 'query', 'departureMonth'],
			['cabinType', 'query', 'cabinType'],
			['length', 'query', 'length'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				geoId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Tripadvisor geo id of the cruise destination, e.g. `147237` (Caribbean) or `28923` (Alaska): the `g` number in a Tripadvisor address, or `locationId` of a `geo` search result.',
				},
				departureMonth: {
					type: 'string',
					pattern: '^20\\d\\d-(0[1-9]|1[0-2])$',
					description:
						'Only cruises with a sailing that month, as `YYYY-MM`, e.g. `2027-01`.',
				},
				cabinType: {
					type: 'string',
					enum: ['inside', 'oceanview', 'balcony', 'suite'],
					description:
						'Only cruises offering this cabin: `inside`, `oceanview`, `balcony` or `suite`.',
				},
				length: {
					type: 'string',
					enum: ['1-2', '3-5', '6-9', '10-14', '15+', 'weekend'],
					description:
						'Only cruises of this length in days: `1-2`, `3-5`, `6-9`, `10-14`, `15+` or `weekend`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
			},
			required: ['geoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no cruise matches: the geo id is not a cruise destination, or the filters leave nothing.',
				},
				geoId: { type: 'integer' },
				totalCount: { type: 'integer', nullable: true },
				cruises: {
					type: 'array',
					description:
						'Cruises on this page, most popular first. Prices are not included.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: {
								type: 'string',
								description:
									"The cruise's name, e.g. `7 NIGHT Caribbean - Western CRUISE`.",
							},
							nights: { type: 'integer', nullable: true },
							destination: { type: 'string', nullable: true },
							departurePort: { type: 'string', nullable: true },
							arrivalPort: { type: 'string', nullable: true },
							cruiseLine: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
								},
							},
							ship: {
								type: 'object',
								nullable: true,
								properties: {
									locationId: {
										type: 'integer',
										nullable: true,
										description:
											'Tripadvisor location id of the ship: pass it to the cruise ship endpoints. Null for a new ship the site has no page for yet.',
									},
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
									rating: { type: 'number', nullable: true },
									reviewCount: { type: 'integer', nullable: true },
									image: { type: 'string', nullable: true },
								},
							},
							itinerary: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										day: { type: 'integer' },
										port: { type: 'string' },
									},
								},
							},
							sailings: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'integer' },
										departureDate: { type: 'string' },
									},
								},
							},
						},
					},
				},
				page: { $ref: 'tripadvisor.Page' },
			},
		},
	}),
};
export const tripadvisorDefinitions: Record<string, () => unknown> = {
	'tripadvisor.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			locationId: { type: 'integer' },
			place: {
				type: 'object',
				nullable: true,
				properties: {
					locationId: { type: 'integer' },
					type: { type: 'string', enum: ['hotel', 'restaurant', 'attraction'] },
					name: { type: 'string' },
					url: { type: 'string' },
					geoId: { type: 'integer', nullable: true },
					rating: { type: 'number', nullable: true },
					reviewCount: { type: 'integer', nullable: true },
					ratingCounts: { $ref: 'tripadvisor.RatingCount', nullable: true },
					subratings: {
						type: 'array',
						description:
							"Reviewers' averages per aspect; empty when the site shows none.",
						items: {
							type: 'object',
							properties: {
								name: { type: 'string' },
								rating: { type: 'number', nullable: true },
							},
						},
					},
					ranking: {
						type: 'string',
						nullable: true,
						description:
							'Rank in its city as the site words it, e.g. `#420 of 530 hotels in New York City`.',
					},
					address: {
						type: 'object',
						properties: {
							line1: { type: 'string', nullable: true },
							line2: { type: 'string', nullable: true },
							city: { type: 'string', nullable: true },
							region: { type: 'string', nullable: true },
							postalCode: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							formatted: { type: 'string', nullable: true },
						},
					},
					coordinates: {
						type: 'object',
						nullable: true,
						properties: {
							latitude: { type: 'number' },
							longitude: { type: 'number' },
						},
					},
					phone: { type: 'string', nullable: true },
					website: { type: 'string', nullable: true },
					priceRange: { type: 'string', nullable: true },
					image: { type: 'string', nullable: true },
					isClosed: { type: 'boolean', nullable: true },
					description: { type: 'string', nullable: true },
					categories: {
						type: 'array',
						description:
							'Kinds of attraction the site files it under, e.g. `Observation Decks & Towers`; empty for other places.',
						items: { type: 'string' },
					},
					openingHours: {
						type: 'array',
						nullable: true,
						description:
							'Opening hours as the site gives them, one entry per span, e.g. `Monday 11:45-14:30`; null when it gives none.',
						items: { type: 'string' },
					},
					cuisines: { type: 'array', items: { type: 'string' } },
					amenities: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								name: { type: 'string' },
								value: { type: 'boolean' },
							},
						},
					},
					roomFeatures: {
						type: 'array',
						description:
							'Room features a hotel lists, e.g. `Air conditioning`, `Desk`; empty for other places.',
						items: { type: 'string' },
					},
					languages: {
						type: 'array',
						description:
							"Languages a hotel's staff speak, e.g. `English`, `Spanish`; empty for other places.",
						items: { type: 'string' },
					},
					styles: { type: 'array', items: { type: 'string' } },
					roomCount: { type: 'integer', nullable: true },
				},
			},
		},
	}),
	'tripadvisor.Data2': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			locationId: { type: 'integer' },
			totalCount: {
				type: 'integer',
				nullable: true,
				description:
					'Reviews in the list: those the US English site shows, written in English or translated into it.',
			},
			reviews: { type: 'array', items: { $ref: 'tripadvisor.Review' } },
			page: { $ref: 'tripadvisor.Page' },
		},
	}),
	'tripadvisor.Data3': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			geoId: { type: 'integer' },
			totalCount: {
				type: 'integer',
				nullable: true,
				description:
					'Places in the list, as the page counts them. Can be more than the list reaches: see `truncated`.',
			},
			truncated: {
				type: 'boolean',
				description:
					"True when the site's list stops before the end, at 10,000 places: paging ends there although `totalCount` is larger. Narrow by a smaller geo id to reach the rest.",
			},
			places: {
				type: 'array',
				description:
					"Places on this page, in the site's own order. Sponsored places are left out.",
				items: {
					type: 'object',
					properties: {
						locationId: { type: 'integer' },
						type: {
							type: 'string',
							enum: ['hotel', 'restaurant', 'attraction'],
						},
						name: { type: 'string' },
						url: { type: 'string' },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						ranking: {
							type: 'string',
							nullable: true,
							description:
								'Rank in its city as the site words it, e.g. `#86 of 1,219 hotels in London`.',
						},
						coordinates: {
							type: 'object',
							nullable: true,
							properties: {
								latitude: { type: 'number' },
								longitude: { type: 'number' },
							},
						},
						address: { type: 'string', nullable: true },
						phone: { type: 'string', nullable: true },
						priceRange: { type: 'string', nullable: true },
						cuisines: { type: 'array', items: { type: 'string' } },
						categories: { type: 'array', items: { type: 'string' } },
						description: { type: 'string', nullable: true },
						image: { type: 'string', nullable: true },
						award: {
							type: 'string',
							nullable: true,
							description:
								"The site's award for the year, e.g. `Travellers' Choice 2026`, when it shows one.",
						},
					},
				},
			},
			page: { $ref: 'tripadvisor.Page' },
		},
	}),
	'tripadvisor.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Pass as `cursor` to get the next page; null on the last page.',
			},
			offset: { type: 'integer' },
		},
	}),
	'tripadvisor.RatingCount': () => ({
		type: 'object',
		properties: {
			'1': { type: 'integer', nullable: true },
			'2': { type: 'integer', nullable: true },
			'3': { type: 'integer', nullable: true },
			'4': { type: 'integer', nullable: true },
			'5': { type: 'integer', nullable: true },
		},
	}),
	'tripadvisor.Review': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			rating: { type: 'integer', nullable: true },
			language: { type: 'string', nullable: true },
			originalLanguage: {
				type: 'string',
				nullable: true,
				description:
					'Language the reviewer wrote in. Differs from `language` when the site translated the review.',
			},
			translated: {
				type: 'boolean',
				description:
					"Whether `title` and `text` are the site's machine translation.",
			},
			publishedAt: { type: 'string', nullable: true },
			travelDate: { type: 'string', nullable: true },
			tripType: {
				type: 'string',
				nullable: true,
				description:
					'Who they travelled with, in lower case: `couples`, `family`, `friends`, `solo` or `business`.',
			},
			helpfulVotes: { type: 'integer', nullable: true },
			pinned: {
				type: 'boolean',
				description:
					"Whether the owner pinned it to the top of the place's reviews. A pinned review comes first on the first page only, whatever its date.",
			},
			subratings: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						rating: { type: 'number', nullable: true },
					},
				},
			},
			photos: {
				type: 'array',
				description:
					'Photo URLs the reviewer added. Links only; not hosted by Social Fetch.',
				items: { type: 'string' },
			},
			author: {
				type: 'object',
				properties: {
					name: { type: 'string', nullable: true },
					username: { type: 'string', nullable: true },
					profileUrl: { type: 'string', nullable: true },
					avatar: { type: 'string', nullable: true },
					hometown: { type: 'string', nullable: true },
					contributions: { type: 'integer', nullable: true },
				},
			},
			ownerResponse: {
				type: 'object',
				nullable: true,
				properties: {
					text: { type: 'string' },
					publishedAt: { type: 'string', nullable: true },
					authorName: { type: 'string', nullable: true },
					role: { type: 'string', nullable: true },
					language: { type: 'string', nullable: true },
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
	}),
};
