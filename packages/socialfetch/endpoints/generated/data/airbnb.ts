// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const airbnbOperations: Record<string, () => unknown> = {
	'airbnb.getListing': () => ({
		vendorId: 'airbnb.listing.get',
		method: 'GET',
		path: '/v1/airbnb/listings/{listingId}',
		fields: [['listingId', 'path', 'listingId']],
		input: {
			type: 'object',
			properties: {
				listingId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,19}$' },
						{ type: 'integer' },
					],
					description:
						'Airbnb listing id: the number in the listing URL (`airbnb.com/rooms/1900063`), e.g. `1900063`. The full listing URL also works. Search results return it as `listingId`.',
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
						'`not_found` when no listing has this id or the host removed it.',
				},
				listingId: { type: 'string' },
				listing: {
					type: 'object',
					nullable: true,
					properties: {
						listingId: { type: 'string' },
						url: { type: 'string' },
						name: { type: 'string', nullable: true },
						summary: {
							type: 'string',
							nullable: true,
							description:
								"The site's one-line summary, e.g. `Condo in Greater London · ★5.0 · 1 bedroom · 1 bed · 1 private bath`.",
						},
						propertyType: { type: 'string', nullable: true },
						roomType: {
							type: 'string',
							nullable: true,
							description:
								'`Entire home/apt`, `Private room`, `Shared room` or `Hotel room`.',
						},
						description: {
							type: 'string',
							nullable: true,
							description:
								'Full description as plain text, sections separated by blank lines.',
						},
						descriptionHtml: { type: 'string', nullable: true },
						overview: {
							type: 'array',
							description:
								'Overview lines, e.g. `1 king bed`, `Private attached bathroom`.',
							items: { type: 'string' },
						},
						maxGuests: { type: 'integer', nullable: true },
						bedrooms: { type: 'number', nullable: true },
						beds: { type: 'number', nullable: true },
						bathrooms: { type: 'number', nullable: true },
						bathroomsText: { type: 'string', nullable: true },
						petsAllowed: { type: 'boolean', nullable: true },
						location: {
							type: 'object',
							description:
								'Where the listing is, as precisely as the page shows it logged out.',
							properties: {
								name: { type: 'string', nullable: true },
								subtitle: {
									type: 'string',
									nullable: true,
									description:
										'Full place line, e.g. `Greater London, England, United Kingdom`.',
								},
								coordinates: {
									type: 'object',
									nullable: true,
									description:
										'Map position as the site shows it: for most homes an approximate point near the listing, never the exact address.',
									properties: {
										latitude: { type: 'number' },
										longitude: { type: 'number' },
									},
								},
								isApproximate: {
									type: 'boolean',
									nullable: true,
									description:
										'True when the map shows an area rather than the place (most homes until booked).',
								},
								breadcrumbs: {
									type: 'array',
									description:
										'Place hierarchy, e.g. `United Kingdom`, `England`, `London`.',
									items: { type: 'string' },
								},
							},
						},
						rating: {
							type: 'object',
							properties: {
								average: { type: 'number', nullable: true },
								reviewCount: { type: 'integer', nullable: true },
								categories: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											category: {
												type: 'string',
												description:
													'`cleanliness`, `accuracy`, `checkin`, `communication`, `location` or `value`.',
											},
											label: { type: 'string' },
											rating: { type: 'number', nullable: true },
										},
									},
								},
								distribution: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											stars: { type: 'integer' },
											share: { type: 'number', nullable: true },
										},
									},
								},
							},
						},
						isGuestFavorite: { type: 'boolean', nullable: true },
						isNew: { type: 'boolean', nullable: true },
						isLuxe: { type: 'boolean', nullable: true },
						host: {
							type: 'object',
							nullable: true,
							description:
								'The host, as the listing page shows them to anyone: no contact details.',
							properties: {
								userId: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
								profileUrl: { type: 'string', nullable: true },
								photoUrl: { type: 'string', nullable: true },
								isSuperhost: { type: 'boolean', nullable: true },
								isVerified: { type: 'boolean', nullable: true },
								yearsHosting: { type: 'integer', nullable: true },
								monthsHosting: { type: 'integer', nullable: true },
								rating: { type: 'number', nullable: true },
								reviewCount: { type: 'integer', nullable: true },
								responseRate: { type: 'string', nullable: true },
								responseTime: { type: 'string', nullable: true },
								about: { type: 'string', nullable: true },
								highlights: { type: 'array', items: { type: 'string' } },
							},
						},
						highlights: {
							type: 'array',
							description:
								'Highlights the page shows near the top. Some are summaries the site writes from reviews.',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										nullable: true,
										description:
											'Kind, e.g. `LISTING_GUEST_FAVORITE` or `LISTING_SELF_CHECKIN`.',
									},
									title: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
						amenities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									group: { type: 'string', nullable: true },
									name: { type: 'string' },
									description: { type: 'string', nullable: true },
									available: { type: 'boolean' },
								},
							},
						},
						houseRules: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									group: { type: 'string', nullable: true },
									title: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
						safetyAndProperty: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									group: { type: 'string', nullable: true },
									title: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
						sleepingArrangements: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									room: { type: 'string' },
									beds: { type: 'string', nullable: true },
								},
							},
						},
						photos: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: {
										type: 'string',
										description:
											'Photo URL. Link only; the image is not hosted by Social Fetch.',
									},
									caption: { type: 'string', nullable: true },
									room: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'airbnb.getListingAvailability': () => ({
		vendorId: 'airbnb.listing.availability.get',
		method: 'GET',
		path: '/v1/airbnb/listings/{listingId}/availability',
		fields: [
			['listingId', 'path', 'listingId'],
			['month', 'query', 'month'],
			['months', 'query', 'months'],
		],
		input: {
			type: 'object',
			properties: {
				listingId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,19}$' },
						{ type: 'integer' },
					],
					description:
						'Airbnb listing id: the number in the listing URL (`airbnb.com/rooms/1900063`), e.g. `1900063`. The full listing URL also works. Search results return it as `listingId`.',
				},
				month: {
					type: 'string',
					pattern: '^(\\d{4})-(0[1-9]|1[0-2])$',
					description:
						'First month to show, `YYYY-MM`, from last month to 23 months ahead. Default: this month (UTC).',
				},
				months: {
					type: 'integer',
					minimum: 1,
					maximum: 12,
					default: 12,
					description: 'How many months to show, 1 to 12. Default 12.',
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
						'`not_found` when no listing has this id or the host removed it.',
				},
				listingId: { type: 'string' },
				month: { type: 'string' },
				months: { type: 'integer' },
				availableDays: { type: 'integer' },
				days: {
					type: 'array',
					description:
						'Every day of the months shown, in order. Past days are never available.',
					items: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							available: { type: 'boolean' },
							availableForCheckIn: { type: 'boolean', nullable: true },
							availableForCheckOut: { type: 'boolean', nullable: true },
							bookable: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the day can be booked; null when the site does not say.',
							},
							minNights: { type: 'integer', nullable: true },
							maxNights: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'airbnb.listListingReviews': () => ({
		vendorId: 'airbnb.listing.reviews.list',
		method: 'GET',
		path: '/v1/airbnb/listings/{listingId}/reviews',
		fields: [
			['listingId', 'path', 'listingId'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['language', 'query', 'language'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				listingId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,19}$' },
						{ type: 'integer' },
					],
					description:
						'Airbnb listing id: the number in the listing URL (`airbnb.com/rooms/1900063`), e.g. `1900063`. The full listing URL also works. Search results return it as `listingId`.',
				},
				sort: {
					type: 'string',
					enum: [
						'most_recent',
						'most_relevant',
						'highest_rated',
						'lowest_rated',
					],
					default: 'most_recent',
					description:
						"Order: `most_recent`, `most_relevant` (the site's own ranking), `highest_rated` or `lowest_rated`. Default `most_recent`.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 24,
					description: 'Reviews per page, 1 to 50. Default 24.',
				},
				language: {
					type: 'string',
					enum: [
						'en',
						'ar',
						'az',
						'bg',
						'bs',
						'ca',
						'cs',
						'da',
						'de',
						'el',
						'es',
						'et',
						'fi',
						'fr',
						'ga',
						'he',
						'hi',
						'hr',
						'hu',
						'hy',
						'id',
						'is',
						'it',
						'ja',
						'ka',
						'kn',
						'ko',
						'lt',
						'lv',
						'mk',
						'mr',
						'ms',
						'mt',
						'nl',
						'no',
						'pl',
						'pt',
						'ro',
						'ru',
						'sk',
						'sl',
						'sq',
						'sr',
						'sv',
						'sw',
						'th',
						'tl',
						'tr',
						'uk',
						'vi',
						'zh',
						'zh-TW',
						'zh-HK',
					],
					default: 'en',
					description:
						"Language for translations, dates and topic names, e.g. `de`, `ja` or `zh-TW`. Default `en`. Each review's own `text` stays in the language it was written in.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					pattern: '^[A-Za-z0-9_.-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same parameters. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					default: true,
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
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
						'`not_found` when no listing has this id or the host removed it.',
				},
				listingId: { type: 'string' },
				sort: {
					type: 'string',
					enum: [
						'most_recent',
						'most_relevant',
						'highest_rated',
						'lowest_rated',
					],
				},
				language: {
					type: 'string',
					enum: [
						'en',
						'ar',
						'az',
						'bg',
						'bs',
						'ca',
						'cs',
						'da',
						'de',
						'el',
						'es',
						'et',
						'fi',
						'fr',
						'ga',
						'he',
						'hi',
						'hr',
						'hu',
						'hy',
						'id',
						'is',
						'it',
						'ja',
						'ka',
						'kn',
						'ko',
						'lt',
						'lv',
						'mk',
						'mr',
						'ms',
						'mt',
						'nl',
						'no',
						'pl',
						'pt',
						'ro',
						'ru',
						'sk',
						'sl',
						'sq',
						'sr',
						'sv',
						'sw',
						'th',
						'tl',
						'tr',
						'uk',
						'vi',
						'zh',
						'zh-TW',
						'zh-HK',
					],
				},
				totalCount: { type: 'integer', nullable: true },
				tags: {
					type: 'array',
					description:
						'Topics the site groups reviews under, with counts. First page only.',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							label: { type: 'string' },
							count: { type: 'integer', nullable: true },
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
							text: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							translatedText: {
								type: 'string',
								nullable: true,
								description:
									"The site's translation into the `language` asked for; null when it is already in that language.",
							},
							createdAt: { type: 'string', nullable: true },
							dateText: {
								type: 'string',
								nullable: true,
								description:
									'Date as shown in the `language` asked for, e.g. `November 2026` or `1 day ago`.',
							},
							reviewer: {
								type: 'object',
								nullable: true,
								properties: {
									profileId: {
										type: 'string',
										nullable: true,
										description:
											"Id of the reviewer's public profile, as the site links it (`airbnb.com/users/profile/<profileId>`).",
									},
									name: { type: 'string', nullable: true },
									photoUrl: { type: 'string', nullable: true },
									profileUrl: { type: 'string', nullable: true },
									subtitle: {
										type: 'string',
										nullable: true,
										description:
											'Line under the name, e.g. `London, United Kingdom` or `2 years on Airbnb`.',
									},
								},
							},
							stayDetails: {
								type: 'array',
								description:
									'Details about the stay the review shows, e.g. `Stayed a few nights`.',
								items: { type: 'string' },
							},
							roomType: {
								type: 'string',
								nullable: true,
								description:
									'Room stayed in, for a hotel or a property with several rooms.',
							},
							photos: { type: 'array', items: { type: 'string' } },
							hostResponse: {
								type: 'object',
								nullable: true,
								properties: {
									text: { type: 'string' },
									dateText: { type: 'string', nullable: true },
									host: {
										type: 'object',
										nullable: true,
										properties: {
											userId: { type: 'string', nullable: true },
											name: { type: 'string', nullable: true },
											photoUrl: { type: 'string', nullable: true },
											profileUrl: { type: 'string', nullable: true },
										},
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
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Pass as `cursor` to get the next page; null on the last page.',
						},
					},
				},
			},
		},
	}),
	'airbnb.searchStays': () => ({
		vendorId: 'airbnb.listings.search',
		method: 'GET',
		path: '/v1/airbnb/search',
		fields: [
			['location', 'query', 'location'],
			['checkIn', 'query', 'checkIn'],
			['checkOut', 'query', 'checkOut'],
			['adults', 'query', 'adults'],
			['children', 'query', 'children'],
			['infants', 'query', 'infants'],
			['pets', 'query', 'pets'],
			['currency', 'query', 'currency'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				location: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Where to stay: a city, region, neighbourhood or address, as you would type it on the site, e.g. `London` or `Hay-on-Wye`. Add the country to tell places apart, e.g. `Paris, France`.',
				},
				checkIn: {
					type: 'string',
					description:
						'Check-in date, `YYYY-MM-DD`. Pass it with `checkOut`. Default: no dates, so each listing is priced for the next dates it is free (its own `checkIn` and `checkOut` say which).',
				},
				checkOut: {
					type: 'string',
					description: 'Check-out date, `YYYY-MM-DD`, after `checkIn`.',
				},
				adults: {
					type: 'integer',
					minimum: 1,
					maximum: 16,
					default: 1,
					description: 'Adults, 1 to 16. Default 1.',
				},
				children: {
					type: 'integer',
					minimum: 0,
					maximum: 15,
					default: 0,
					description: 'Children aged 2 to 12, 0 to 15. Default 0.',
				},
				infants: {
					type: 'integer',
					minimum: 0,
					maximum: 5,
					default: 0,
					description: 'Infants under 2, 0 to 5. Default 0.',
				},
				pets: {
					type: 'integer',
					minimum: 0,
					maximum: 5,
					default: 0,
					description: 'Pets, 0 to 5. Default 0.',
				},
				currency: {
					type: 'string',
					default: 'USD',
					description:
						'Currency for prices, a three-letter code such as `USD`, `EUR` or `GBP`. Default `USD`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					pattern: '^[A-Za-z0-9_.-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same parameters. Omit it for the first page.',
				},
			},
			required: ['location'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when the site placed the location, with an empty list when nothing is free; `not_found` when it could not place it.',
				},
				location: { type: 'string' },
				resolvedLocation: {
					type: 'string',
					nullable: true,
					description:
						'The place the site matched it to, e.g. `London, United Kingdom`. Check it: a vague location can match somewhere else. Null when `lookupStatus` is `not_found`.',
				},
				checkIn: { type: 'string', nullable: true },
				checkOut: { type: 'string', nullable: true },
				adults: { type: 'integer' },
				children: { type: 'integer' },
				infants: { type: 'integer' },
				pets: { type: 'integer' },
				currency: { type: 'string' },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Matching stays the site reports, when it gives a number; null when it says only `Over 1,000`.',
				},
				totalResultsText: {
					type: 'string',
					nullable: true,
					description:
						"The site's own count line, e.g. `Over 1,000 homes in London`.",
				},
				listings: {
					type: 'array',
					description:
						"A page of up to 18 listings in the site's own order. The site re-ranks between requests, so a listing an earlier page returned is left out of later pages, and a page can hold fewer rows.",
					items: {
						type: 'object',
						properties: {
							listingId: {
								type: 'string',
								description:
									'Listing id. Pass it as `listingId` to the listing, reviews and availability endpoints.',
							},
							url: { type: 'string' },
							name: { type: 'string', nullable: true },
							title: {
								type: 'string',
								nullable: true,
								description:
									"Card heading, e.g. `Apartment in Shoreditch` or a hotel's name.",
							},
							subtitle: {
								type: 'string',
								nullable: true,
								description:
									'Card line under the heading, e.g. `Hotel in City of London`.',
							},
							area: { type: 'string', nullable: true },
							coordinates: {
								type: 'object',
								nullable: true,
								description:
									'Map position as the site shows it: for most homes an approximate point near the listing, never the exact address.',
								properties: {
									latitude: { type: 'number' },
									longitude: { type: 'number' },
								},
							},
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							isNew: { type: 'boolean' },
							isGuestFavorite: { type: 'boolean' },
							isSuperhost: { type: 'boolean' },
							badges: { type: 'array', items: { type: 'string' } },
							highlights: { type: 'array', items: { type: 'string' } },
							offers: { type: 'array', items: { type: 'string' } },
							photos: {
								type: 'array',
								description:
									'Photo URLs the card shows. Links only; not hosted by Social Fetch.',
								items: { type: 'string' },
							},
							propertyId: {
								type: 'string',
								nullable: true,
								description:
									'Hotel or property id, for a room in a hotel; null for a home.',
							},
							checkIn: {
								type: 'string',
								nullable: true,
								description:
									"Check-in date the price is for, `YYYY-MM-DD`: your `checkIn`, or the listing's next free dates when you passed none.",
							},
							checkOut: { type: 'string', nullable: true },
							price: {
								type: 'object',
								nullable: true,
								properties: {
									total: {
										type: 'number',
										nullable: true,
										description:
											'Total for the stay in `currency`, as the result card shows it.',
									},
									totalText: { type: 'string' },
									originalTotal: {
										type: 'number',
										nullable: true,
										description:
											'Total before a discount, when the card shows one struck through.',
									},
									originalTotalText: { type: 'string', nullable: true },
									currency: { type: 'string' },
									nights: { type: 'integer', nullable: true },
									perNight: { type: 'number', nullable: true },
									feesIncluded: {
										type: 'boolean',
										enum: [true],
										description:
											"Always true: the site's totals include the cleaning and service fees.",
									},
									taxesIncluded: {
										type: 'boolean',
										nullable: true,
										description:
											'Whether taxes are in the total: false when the site says `before taxes`; null when it says neither.',
									},
									breakdown: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												label: {
													type: 'string',
													description:
														'Line as shown, e.g. `5 nights x $331.10` or `Early booking discount`.',
												},
												amount: { type: 'number', nullable: true },
												amountText: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
					},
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
						lastPage: { type: 'integer', nullable: true },
						truncated: {
							type: 'boolean',
							description:
								"True when more stays match than the site's 15 pages reach: the list ends early. Narrow the search (dates, a smaller place) to reach the rest.",
						},
					},
				},
			},
		},
	}),
};
export const airbnbDefinitions: Record<string, () => unknown> = {};
