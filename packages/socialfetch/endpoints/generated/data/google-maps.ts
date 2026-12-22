// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const googleMapsOperations: Record<string, () => unknown> = {
	'googleMaps.getBusiness': () => ({
		vendorId: 'google_maps.business.get',
		method: 'GET',
		path: '/v1/google-maps/business',
		fields: [
			['business', 'query', 'business'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				business: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'The business: its Google Maps link (`https://www.google.com/maps/place/…`), place id (`ChIJCar0f49ZwokR6ozLV-dHNTE`), CID (`3545819340560108778`) or feature id (`featureId` in search results).',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country to search from, as a two-letter country code (`US`, `GB`, `DE`). Default `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,4})?$',
					description:
						'Language of the answer as a language code (`en`, `en-GB`, `de`). Default `en`. Categories, opening hours and attributes follow it; reviews stay in the language they were written in.',
				},
			},
			required: ['business'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				business: {
					type: 'object',
					nullable: true,
					properties: {
						featureId: {
							type: 'string',
							description:
								'Google Maps feature id, e.g. `0x89c2598f7ff4aa09:0x313547e757cb8cea`: pass it as `business` to the business endpoint.',
						},
						placeId: { type: 'string', nullable: true },
						cid: {
							type: 'string',
							nullable: true,
							description:
								"Google's customer id for the listing (CID), e.g. `3545819340560108778`.",
						},
						name: { type: 'string', nullable: true },
						mapsUrl: { type: 'string' },
						categories: { type: 'array', items: { type: 'string' } },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						address: { type: 'string', nullable: true },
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
						addressParts: {
							type: 'object',
							properties: {
								street: { type: 'string', nullable: true },
								neighborhood: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								postalCode: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
								countryCode: { type: 'string', nullable: true },
							},
						},
						phoneInternational: { type: 'string', nullable: true },
						summary: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						timezone: { type: 'string', nullable: true },
						openingHours: {
							type: 'array',
							description:
								'Opening hours for the coming seven days; empty when the listing shows none.',
							items: {
								type: 'object',
								properties: {
									day: { type: 'string' },
									date: {
										type: 'string',
										nullable: true,
										description:
											'The date these hours are for, `YYYY-MM-DD`: the listing shows the coming seven days, holidays included.',
									},
									hours: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						attributes: {
							type: 'array',
							description:
								'Accessibility, amenities, service options and other attributes the listing shows.',
							items: {
								type: 'object',
								description:
									'An attribute the listing shows: accessibility, amenities, service options and the like.',
								properties: {
									group: { type: 'string', nullable: true },
									name: { type: 'string' },
									available: {
										type: 'boolean',
										description:
											"Whether the business offers it (false: the listing says it doesn't).",
									},
								},
							},
						},
						ratingDistribution: {
							type: 'object',
							nullable: true,
							properties: {
								one: { type: 'integer' },
								two: { type: 'integer' },
								three: { type: 'integer' },
								four: { type: 'integer' },
								five: { type: 'integer' },
							},
						},
						listingReviews: {
							type: 'array',
							description:
								"The reviews Google shows on the listing to a visitor who isn't signed in: up to 5, most relevant first, each with the owner's reply. Not every review: `reviewCount` gives the total.",
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									rating: { type: 'integer', nullable: true },
									text: { type: 'string', nullable: true },
									language: { type: 'string', nullable: true },
									publishedAt: { type: 'string', nullable: true },
									publishedAtText: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									author: {
										type: 'object',
										properties: {
											name: { type: 'string', nullable: true },
											profileUrl: { type: 'string', nullable: true },
											photoUrl: { type: 'string', nullable: true },
											reviewCount: { type: 'integer', nullable: true },
											photoCount: { type: 'integer', nullable: true },
											isLocalGuide: { type: 'boolean', nullable: true },
										},
									},
									photos: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: { type: 'string' },
												width: { type: 'integer', nullable: true },
												height: { type: 'integer', nullable: true },
											},
										},
									},
									ownerReply: {
										type: 'object',
										nullable: true,
										properties: {
											text: { type: 'string', nullable: true },
											publishedAt: { type: 'string', nullable: true },
											publishedAtText: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
						listingPhotos: {
							type: 'array',
							description:
								"The photos the listing shows to a visitor who isn't signed in (owner, customer and street-level photos). Not the full gallery.",
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
									id: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'googleMaps.searchBusinesses': () => ({
		vendorId: 'google_maps.businesses.search',
		method: 'GET',
		path: '/v1/google-maps/search',
		fields: [
			['query', 'query', 'query'],
			['location', 'query', 'location'],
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
						"What to search for, as you would type it into Google Maps: a kind of business (`coffee shop`) or a business's name (`Katz's Delicatessen`), up to 200 characters.",
				},
				location: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Where to search, e.g. `Seattle` or `Shoreditch, London`. Without it, Google searches around the `country` it answers from.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country to search from, as a two-letter country code (`US`, `GB`, `DE`). Default `US`.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,4})?$',
					description:
						'Language of the answer as a language code (`en`, `en-GB`, `de`). Default `en`. Categories, opening hours and attributes follow it; reviews stay in the language they were written in.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same query, location, country and language.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				location: { type: 'string', nullable: true },
				businesses: {
					type: 'array',
					description:
						"Businesses on this page, in Google's order. When nothing matches, Google may list nearby businesses instead.",
					items: {
						type: 'object',
						properties: {
							featureId: {
								type: 'string',
								description:
									'Google Maps feature id, e.g. `0x89c2598f7ff4aa09:0x313547e757cb8cea`: pass it as `business` to the business endpoint.',
							},
							placeId: { type: 'string', nullable: true },
							cid: {
								type: 'string',
								nullable: true,
								description:
									"Google's customer id for the listing (CID), e.g. `3545819340560108778`.",
							},
							name: { type: 'string', nullable: true },
							mapsUrl: { type: 'string' },
							categories: { type: 'array', items: { type: 'string' } },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							address: { type: 'string', nullable: true },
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
							summary: { type: 'string', nullable: true },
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
};
export const googleMapsDefinitions: Record<string, () => unknown> = {};
