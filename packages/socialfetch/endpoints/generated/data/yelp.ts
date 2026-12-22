// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const yelpOperations: Record<string, () => unknown> = {
	'yelp.getBusiness': () => ({
		vendorId: 'yelp.business.get',
		method: 'GET',
		path: '/v1/yelp/businesses/{alias}',
		fields: [['alias', 'path', 'alias']],
		input: {
			type: 'object',
			properties: {
				alias: {
					type: 'string',
					minLength: 2,
					maxLength: 2048,
					description: 'Yelp business alias or full business URL.',
				},
			},
			required: ['alias'],
		},
		output: {
			type: 'object',
			properties: {
				alias: { type: 'string' },
				businessId: { type: 'string' },
				name: { type: 'string' },
				url: { type: 'string' },
				rating: { type: 'number', nullable: true },
				reviewCount: { type: 'integer', nullable: true },
				isClaimed: { type: 'boolean', nullable: true },
				isClosed: { type: 'boolean', nullable: true },
				priceRange: { type: 'string', nullable: true },
				phone: { type: 'string', nullable: true },
				website: { type: 'string', nullable: true },
				address: { $ref: 'yelp.Address', nullable: true },
				coordinates: {
					type: 'object',
					nullable: true,
					properties: {
						latitude: { type: 'number' },
						longitude: { type: 'number' },
					},
				},
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							alias: { type: 'string' },
							title: { type: 'string' },
						},
					},
				},
				openingHours: {
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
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
			},
		},
	}),
	'yelp.getPhotos': () => ({
		vendorId: 'yelp.business.photos.list',
		method: 'GET',
		path: '/v1/yelp/businesses/{alias}/photos',
		fields: [
			['alias', 'path', 'alias'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				alias: {
					type: 'string',
					minLength: 2,
					maxLength: 2048,
					description: 'Yelp business alias or full business URL.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Cursor returned with the previous page.',
				},
			},
			required: ['alias'],
		},
		output: {
			type: 'object',
			properties: {
				alias: { type: 'string' },
				businessId: { type: 'string' },
				businessName: { type: 'string' },
				photos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							photoId: { type: 'string' },
							url: { type: 'string' },
							thumbnail: { type: 'string', nullable: true },
							caption: { type: 'string', nullable: true },
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
							uploadedAt: { type: 'string', nullable: true },
						},
					},
				},
				sourceMediaCount: {
					type: 'integer',
					description:
						'Total media positions reported by Yelp for this business, including videos. This is not a count of photos returned in this response.',
				},
				isTruncated: {
					type: 'boolean',
					description:
						'True when Yelp reports more media positions than those in this response. Request subsequent pages using page.nextCursor.',
				},
				page: { $ref: 'yelp.Page' },
			},
		},
	}),
	'yelp.getReviews': () => ({
		vendorId: 'yelp.reviews.list',
		method: 'GET',
		path: '/v1/yelp/businesses/{alias}/reviews',
		fields: [
			['alias', 'path', 'alias'],
			['category', 'query', 'category'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				alias: {
					type: 'string',
					minLength: 2,
					maxLength: 2048,
					description: 'Yelp business alias or full business URL.',
				},
				category: {
					type: 'string',
					enum: ['recommended', 'not_recommended', 'removed'],
					description: 'Review category to return.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Cursor returned with the previous page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['alias', 'category'],
		},
		output: {
			type: 'object',
			properties: {
				alias: { type: 'string' },
				category: {
					type: 'string',
					enum: ['recommended', 'not_recommended', 'removed'],
				},
				listing: {
					type: 'object',
					nullable: true,
					properties: {
						businessId: { type: 'string', nullable: true },
						businessName: { type: 'string', nullable: true },
						overallRating: { type: 'number', nullable: true },
						isClaimed: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the business owner has claimed the Yelp page; null when Yelp did not report it.',
						},
						recommendedReviewCount: { type: 'integer', nullable: true },
						notRecommendedReviewCount: { type: 'integer', nullable: true },
						removedReviewCount: { type: 'integer', nullable: true },
						stars: {
							type: 'object',
							description:
								"Yelp's source-observed rating distribution. Buckets are null when counts are unavailable or malformed; their sum may differ from the separately reported recommended review total.",
							properties: {
								five: { type: 'integer', nullable: true },
								four: { type: 'integer', nullable: true },
								three: { type: 'integer', nullable: true },
								two: { type: 'integer', nullable: true },
								one: { type: 'integer', nullable: true },
							},
						},
						starsTotal: {
							type: 'integer',
							nullable: true,
							description:
								'Sum of the five source-observed star buckets, when all buckets are available.',
						},
						starsReconciled: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether the source star-bucket sum equals Yelp's separately reported recommended review count; null when either is unavailable.",
						},
					},
				},
				discoveredCount: { type: 'integer', nullable: true },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							reviewId: { type: 'string', nullable: true },
							userId: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							link: { type: 'string', nullable: true },
							thumbnail: { type: 'string', nullable: true },
							address: {
								type: 'string',
								nullable: true,
								description:
									'Reviewer\'s home location as Yelp shows it. Recommended reviews give city and country (for example "Los Angeles, United States"); not-recommended and removed reviews give city and state or region (for example "Los Angeles, CA").',
							},
							friends: { type: 'integer', nullable: true },
							reviews: { type: 'integer', nullable: true },
							photos: { type: 'integer', nullable: true },
							eliteYear: {
								type: 'string',
								nullable: true,
								description:
									'Four-digit year of the reviewer\'s current Yelp Elite badge (for example "2026"); null when the reviewer is not Elite.',
							},
							rating: { type: 'number', nullable: true },
							date: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							isUpdated: { type: 'boolean', nullable: true },
							previousVersions: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										date: { type: 'string', nullable: true },
										rating: { type: 'number', nullable: true },
										text: { type: 'string', nullable: true },
									},
								},
							},
							reactions: {
								type: 'object',
								properties: {
									helpful: { type: 'integer', nullable: true },
									thanks: { type: 'integer', nullable: true },
									loveThis: { type: 'integer', nullable: true },
									ohNo: { type: 'integer', nullable: true },
								},
							},
							reviewPhotos: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										link: {
											type: 'string',
											nullable: true,
											description:
												'Yelp URL for the photo attached to this review, when available.',
										},
										caption: { type: 'string', nullable: true },
									},
								},
							},
							ownerReplies: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										comment: { type: 'string', nullable: true },
										date: { type: 'string', nullable: true },
										owner: {
											type: 'object',
											properties: {
												name: { type: 'string', nullable: true },
												role: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
							reason: { type: 'string', nullable: true },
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
				page: { $ref: 'yelp.Page' },
			},
		},
	}),
	'yelp.searchBusinesses': () => ({
		vendorId: 'yelp.businesses.search',
		method: 'GET',
		path: '/v1/yelp/businesses/search',
		fields: [
			['query', 'query', 'query'],
			['location', 'query', 'location'],
			['page', 'query', 'page'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Business name, service, or category to search for.',
				},
				location: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'City, neighbourhood, postcode or address to search near.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 24,
					description:
						'Page number, starting at 1. Each page has up to 10 businesses.',
				},
				sort: {
					type: 'string',
					enum: ['recommended', 'highest_rated', 'most_reviewed'],
					description:
						"Result order. `recommended` is Yelp's default ranking. `highest_rated` and `most_reviewed` use Yelp's own sorts.",
				},
			},
			required: ['location', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				location: { type: 'string' },
				sort: {
					type: 'string',
					enum: ['recommended', 'highest_rated', 'most_reviewed'],
					description:
						"Result order. `recommended` is Yelp's default ranking. `highest_rated` and `most_reviewed` use Yelp's own sorts.",
				},
				source: {
					type: 'string',
					enum: ['yelp', 'web_index'],
					description:
						"`yelp`: Yelp's own search results with verified listing data. `web_index`: fallback from a web search index when Yelp search is unavailable; fields it cannot see are null.",
				},
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Total results Yelp reports for this search (Yelp shows at most 240); null for web-index results.',
				},
				resolvedLocation: {
					type: 'string',
					nullable: true,
					description:
						'Where Yelp actually searched, as Yelp describes it (e.g. `Austin, Texas`). Check it for ambiguous place names: a bare `Glasgow` can resolve to Glasgow, Delaware; add the country to disambiguate. Null for web-index results.',
				},
				businesses: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							alias: { type: 'string' },
							name: { type: 'string' },
							url: { type: 'string' },
							ranking: {
								type: 'integer',
								nullable: true,
								description:
									"Position in Yelp's results for this search; null for web-index results.",
							},
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							priceRange: { type: 'string', nullable: true },
							phone: { type: 'string', nullable: true },
							categories: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										alias: { type: 'string', nullable: true },
										title: { type: 'string' },
									},
								},
							},
							address: { $ref: 'yelp.Address', nullable: true },
							coordinates: {
								type: 'object',
								nullable: true,
								properties: {
									latitude: { type: 'number' },
									longitude: { type: 'number' },
								},
							},
							photoUrl: { type: 'string', nullable: true },
							isClosed: {
								type: 'boolean',
								nullable: true,
								description:
									'True when the listing is marked closed; null when not reported.',
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
};
export const yelpDefinitions: Record<string, () => unknown> = {
	'yelp.Address': () => ({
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
	}),
	'yelp.Page': () => ({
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
};
