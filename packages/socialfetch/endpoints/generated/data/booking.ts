// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const bookingOperations: Record<string, () => unknown> = {
	'booking.getProperty': () => ({
		vendorId: 'booking.property.get',
		method: 'GET',
		path: '/v1/booking/property',
		fields: [
			['url', 'query', 'url'],
			['language', 'query', 'language'],
			['currency', 'query', 'currency'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					maxLength: 2048,
					pattern:
						'^(?:[Hh][Tt][Tt][Pp][Ss]?:\\/\\/)?(?:[A-Za-z0-9-]+\\.)?[Bb][Oo][Oo][Kk][Ii][Nn][Gg]\\.[Cc][Oo][Mm]\\/[Hh][Oo][Tt][Ee][Ll]\\/[A-Za-z]{2}\\/[A-Za-z0-9_.-]{1,200}\\.[Hh][Tt][Mm][Ll]?(?:[?#].*)?$',
					description:
						'Booking.com property page URL, e.g. `https://www.booking.com/hotel/gb/the-savoy.html`: `url` from the property search endpoint. A language suffix and query string are ignored.',
				},
				language: {
					type: 'string',
					default: 'en-us',
					description:
						"Language of names, labels and descriptions, as the site's own code: `en-us`, `en-gb`, `de`, `fr`, `es`, `it`, `ja`, `zh-cn` and so on. Default `en-us`.",
				},
				currency: {
					type: 'string',
					default: 'USD',
					description:
						'Currency of the prices the page shows (meals, extra beds), as a three-letter code such as `USD`, `EUR`, `GBP` or `JPY`. Default `USD`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				property: {
					type: 'object',
					nullable: true,
					properties: {
						id: {
							type: 'integer',
							description:
								'Property id. Pass it as `propertyId` to the property reviews endpoint.',
						},
						name: { type: 'string' },
						url: { type: 'string' },
						pageName: { type: 'string' },
						accommodationType: {
							type: 'string',
							nullable: true,
							description:
								'Kind of property: `hotel`, `apartment`, `hostel`, `guest_house` and so on; null when unknown.',
						},
						accommodationTypeId: { type: 'integer', nullable: true },
						stars: { type: 'number', nullable: true },
						starsType: {
							type: 'string',
							nullable: true,
							enum: ['stars', 'squares', 'other', null],
							description:
								"`stars` for an official or property-provided star rating, `squares` for the site's own quality rating of homes.",
						},
						description: {
							type: 'string',
							nullable: true,
							description:
								"The property's description in `language`, as the page shows it: the site translates it where the property wrote none in that language.",
						},
						finePrint: { type: 'string', nullable: true },
						address: { type: 'string', nullable: true },
						city: { type: 'string', nullable: true },
						postalCode: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						countryCode: { type: 'string' },
						latitude: { type: 'number', nullable: true },
						longitude: { type: 'number', nullable: true },
						reviewScore: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						scores: { type: 'array', items: { $ref: 'booking.Score' } },
						currency: { type: 'string', nullable: true },
						brand: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer' },
								name: { type: 'string' },
								logo: { type: 'string', nullable: true },
							},
						},
						languagesSpoken: { type: 'array', items: { type: 'string' } },
						popularFacilities: {
							type: 'array',
							description:
								'The facilities the site lists as most popular, e.g. `Free WiFi`.',
							items: { type: 'string' },
						},
						highlights: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									category: { type: 'string' },
									items: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						meals: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										description:
											'Meal, lower case: `breakfast`, `brunch`, `lunch`, `dinner`, `hightea`, `cocktail_hour`.',
									},
									offer: {
										type: 'string',
										nullable: true,
										description:
											'How it is offered, lower case: `included` in the rate, `optional_paid` at extra cost, or `both`.',
									},
									price: {
										type: 'string',
										nullable: true,
										description:
											'Price as the site words it, in `currency`, e.g. `$55.38`; null when included or not shown.',
									},
									styles: { type: 'array', items: { type: 'string' } },
									cuisines: { type: 'array', items: { type: 'string' } },
									dietary: { type: 'array', items: { type: 'string' } },
									food: { type: 'array', items: { type: 'string' } },
									drinks: { type: 'array', items: { type: 'string' } },
									hours: {
										type: 'object',
										nullable: true,
										properties: {
											from: { type: 'string', nullable: true },
											until: { type: 'string', nullable: true },
										},
									},
									score: { type: 'number', nullable: true },
									scoreCount: { type: 'integer', nullable: true },
								},
							},
						},
						rooms: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									sizeM2: { type: 'number', nullable: true },
									beds: {
										type: 'array',
										description:
											"Beds in the room's first bed arrangement; empty when not given.",
										items: {
											type: 'object',
											properties: {
												type: {
													type: 'string',
													description:
														'Bed type, lower case, e.g. `extra_large_double_bed`, `single_bed`, `sofa_bed`.',
												},
												count: { type: 'integer', nullable: true },
											},
										},
									},
									bedArrangements: { type: 'integer', nullable: true },
									maxGuests: { type: 'integer', nullable: true },
									maxAdults: { type: 'integer', nullable: true },
									maxChildren: { type: 'integer', nullable: true },
									bathrooms: { type: 'integer', nullable: true },
									smoking: { type: 'boolean', nullable: true },
									facilities: { type: 'array', items: { type: 'string' } },
									photos: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						photos: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									url: {
										type: 'string',
										description:
											'Photo URL, up to 1024 by 768 pixels. Link only; not hosted by Social Fetch.',
									},
									caption: { type: 'string', nullable: true },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
								},
							},
						},
						photoCount: {
							type: 'integer',
							description:
								'Photos in the gallery; more than `photos` holds when the gallery is longer than the list.',
						},
						policies: {
							type: 'object',
							properties: {
								checkIn: {
									type: 'object',
									nullable: true,
									properties: {
										from: { type: 'string', nullable: true },
										until: { type: 'string', nullable: true },
									},
								},
								checkOut: {
									type: 'object',
									nullable: true,
									properties: {
										from: { type: 'string', nullable: true },
										until: { type: 'string', nullable: true },
									},
								},
								minCheckInAge: { type: 'integer', nullable: true },
								pets: {
									type: 'string',
									nullable: true,
									description:
										'Whether pets are allowed, lower case: `yes`, `no`, `upon_request`.',
								},
								petCharges: { type: 'string', nullable: true },
								childrenAllowed: { type: 'boolean', nullable: true },
								minChildAge: { type: 'integer', nullable: true },
								cribsAllowed: { type: 'boolean', nullable: true },
								extraBedsAllowed: { type: 'boolean', nullable: true },
								childRules: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											ageFrom: { type: 'integer', nullable: true },
											ageTo: { type: 'integer', nullable: true },
											bed: {
												type: 'string',
												nullable: true,
												description:
													'Bed it is for, lower case: `crib`, `extra_bed` or `existing_bed`.',
											},
											price: {
												type: 'string',
												nullable: true,
												description:
													"Price as the site words it in the property's currency, e.g. `£90`.",
											},
											priceType: { type: 'string', nullable: true },
											priceMode: { type: 'string', nullable: true },
										},
									},
								},
								groupLimit: {
									type: 'integer',
									nullable: true,
									description:
										'Rooms above which a booking counts as a group, with other terms.',
								},
								quietHours: {
									type: 'object',
									nullable: true,
									properties: {
										from: { type: 'string', nullable: true },
										until: { type: 'string', nullable: true },
									},
								},
								curfew: {
									type: 'object',
									nullable: true,
									properties: {
										from: { type: 'string', nullable: true },
										until: { type: 'string', nullable: true },
									},
								},
								partiesAllowed: { type: 'boolean', nullable: true },
								smokingAllowed: { type: 'boolean', nullable: true },
								acceptedCards: { type: 'array', items: { type: 'string' } },
								acceptsCash: { type: 'boolean', nullable: true },
								rules: {
									type: 'array',
									description:
										'Further house rules as the site words them, e.g. a local regulation or an ID requirement.',
									items: { type: 'string' },
								},
							},
						},
						questions: {
							type: 'array',
							description:
								"Guest questions with the property's answers, as the page shows them (up to 20).",
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									question: { type: 'string' },
									answer: { type: 'string', nullable: true },
									askedOn: { type: 'string', nullable: true },
									answeredOn: { type: 'string', nullable: true },
								},
							},
						},
						preferredPartner: { type: 'boolean', nullable: true },
						travelProud: { type: 'boolean', nullable: true },
						wheelchairAccessible: { type: 'boolean', nullable: true },
						sustainable: { type: 'boolean', nullable: true },
						newlyOpened: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'booking.listPropertyReviews': () => ({
		vendorId: 'booking.property.reviews.list',
		method: 'GET',
		path: '/v1/booking/properties/{propertyId}/reviews',
		fields: [
			['propertyId', 'path', 'propertyId'],
			['sort', 'query', 'sort'],
			['language', 'query', 'language'],
			['travellerType', 'query', 'travellerType'],
			['season', 'query', 'season'],
			['query', 'query', 'query'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				propertyId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Booking.com property id, e.g. `280149` (The Savoy, London): `id` from the property search endpoint.',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'newest',
						'oldest',
						'score_highest',
						'score_lowest',
					],
					default: 'relevance',
					description:
						"Order: `relevance` (the site's own), `newest`, `oldest`, `score_highest` or `score_lowest`. Default `relevance`.",
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2}(?:-[A-Za-z]{2})?$',
					description:
						'Only reviews written in this language, as a code such as `en`, `fr`, `de` or `zh`. Omit for every language.',
				},
				travellerType: {
					type: 'string',
					enum: [
						'families',
						'couples',
						'groups_of_friends',
						'solo_travellers',
						'business_travellers',
					],
					description:
						'Only reviews by this kind of guest: `families`, `couples`, `groups_of_friends`, `solo_travellers` or `business_travellers`. Omit for all.',
				},
				season: {
					type: 'string',
					enum: ['mar_may', 'jun_aug', 'sep_nov', 'dec_feb'],
					description:
						'Only stays in these months: `mar_may`, `jun_aug`, `sep_nov` or `dec_feb`. Omit for the whole year.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Only reviews that mention this text, e.g. `breakfast`, up to 100 characters.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					default: 25,
					description: 'Rows per page, 1 to 25. Default 25.',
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
					default: true,
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['propertyId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				propertyId: { type: 'integer' },
				totalCount: { type: 'integer', nullable: true },
				scores: { type: 'array', items: { $ref: 'booking.Score' } },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							score: { type: 'number', nullable: true },
							title: { type: 'string', nullable: true },
							positive: { type: 'string', nullable: true },
							negative: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							guest: {
								type: 'object',
								properties: {
									name: {
										type: 'string',
										nullable: true,
										description:
											'First name or nickname the guest shows; null when anonymous.',
									},
									anonymous: { type: 'boolean', nullable: true },
									countryCode: { type: 'string', nullable: true },
									country: { type: 'string', nullable: true },
									travellerType: {
										type: 'string',
										nullable: true,
										description:
											'Kind of trip: `families`, `couples`, `groups_of_friends`, `solo_travellers`, `business_travellers`.',
									},
									avatar: { type: 'string', nullable: true },
								},
							},
							stay: {
								type: 'object',
								properties: {
									roomName: { type: 'string', nullable: true },
									roomId: { type: 'integer', nullable: true },
									checkIn: { type: 'string', nullable: true },
									checkOut: { type: 'string', nullable: true },
									nights: { type: 'integer', nullable: true },
								},
							},
							photos: {
								type: 'array',
								description:
									'Photo URLs the guest added. Links only; not hosted by Social Fetch.',
								items: { type: 'string' },
							},
							helpfulVotes: { type: 'integer', nullable: true },
							propertyReply: { type: 'string', nullable: true },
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
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Pass as `cursor` to get the next page; null on the last page.',
						},
						offset: { type: 'integer' },
					},
				},
			},
		},
	}),
	'booking.searchProperties': () => ({
		vendorId: 'booking.properties.search',
		method: 'GET',
		path: '/v1/booking/search',
		fields: [
			['query', 'query', 'query'],
			['checkIn', 'query', 'checkIn'],
			['checkOut', 'query', 'checkOut'],
			['adults', 'query', 'adults'],
			['childrenAges', 'query', 'childrenAges', 'comma'],
			['rooms', 'query', 'rooms'],
			['currency', 'query', 'currency'],
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['filters', 'query', 'filters', 'comma'],
			['sort', 'query', 'sort'],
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
						'Where to stay: a city, region, district, landmark, airport or property name, e.g. `London`, `Cornwall` or `Heathrow Airport`.',
				},
				checkIn: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'Check-in date, `YYYY-MM-DD`, today or later. Default 14 days from today.',
				},
				checkOut: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'Check-out date, `YYYY-MM-DD`, after `checkIn` and at most 90 nights later. Default one night after check-in.',
				},
				adults: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					default: 2,
					description: 'Adults travelling, 1 to 30. Default 2.',
				},
				childrenAges: {
					type: 'array',
					maxItems: 10,
					description:
						'Ages of the children travelling, comma-separated, each 0 to 17, e.g. `5,9`. Omit when no children travel.',
					items: { type: 'integer', minimum: 0, maximum: 17 },
				},
				rooms: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					default: 1,
					description:
						'Rooms needed, 1 to 30 and no more than the adults. Default 1.',
				},
				currency: {
					type: 'string',
					default: 'USD',
					description:
						'Currency of every price, as a three-letter code such as `USD`, `EUR`, `GBP` or `JPY`. Default `USD`.',
				},
				language: {
					type: 'string',
					default: 'en-us',
					description:
						"Language of names, labels and descriptions, as the site's own code: `en-us`, `en-gb`, `de`, `fr`, `es`, `it`, `ja`, `zh-cn` and so on. Default `en-us`.",
				},
				country: {
					type: 'string',
					default: 'us',
					description:
						'Visitor country, as a two-letter code such as `us`, `gb`, `de` or `jp`. The site decides from it whether prices include taxes. Default `us`, where prices are shown before taxes and charges.',
				},
				filters: {
					type: 'array',
					maxItems: 20,
					description:
						"The site's own filters, comma-separated, e.g. `class=5` (5 stars), `review_score=90` (9+), `ht_id=204` (hotels) or `fc=2` (free cancellation). A first page lists them all in `availableFilters`. A filter the site does not apply to this search is answered with a 400, not charged, never with unfiltered results.",
					items: { type: 'string', pattern: '^[A-Za-z_]{1,40}=-?\\d{1,12}$' },
				},
				sort: {
					type: 'string',
					enum: [
						'popularity',
						'homes_first',
						'price_lowest_first',
						'price_highest_first',
						'stars_highest_first',
						'stars_lowest_first',
						'stars_and_price',
						'distance',
						'review_score',
					],
					default: 'price_lowest_first',
					description:
						'Order. `price_lowest_first` (default) is the order the site pages consistently: two 300-row walks of the same search share 275 to 300 rows. A row with a deal can sit a few places below where its discounted price would put it, as on the site. `popularity` is the site\'s own "top picks" order, with its paid placements (`sponsored`), but the site reshuffles it between requests: two 300-row walks of London shared 163 to 292 rows, and one walk returned up to 43 rows twice (dropped, see `page.droppedCount`), so paging it misses rows.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					default: 25,
					description: 'Rows per page, 1 to 100. Default 25.',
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
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the site matches the query to no destination.',
				},
				destination: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						type: {
							type: 'string',
							nullable: true,
							description:
								'Destination type: `city`, `region`, `country`, `district`, `landmark`, `airport`, `hotel` and so on.',
						},
						name: { type: 'string', nullable: true },
						countryCode: { type: 'string', nullable: true },
					},
				},
				stay: {
					type: 'object',
					description:
						'The stay the prices are for, with every default filled in, so a later page or a repeat search can ask for the same stay.',
					properties: {
						checkIn: { type: 'string' },
						checkOut: { type: 'string' },
						nights: { type: 'integer' },
						adults: { type: 'integer' },
						childrenAges: { type: 'array', items: { type: 'integer' } },
						rooms: { type: 'integer' },
						currency: { type: 'string' },
						language: { type: 'string' },
						country: { type: 'string' },
					},
				},
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Properties the site counts for the stay. It moves slightly from request to request as availability changes.',
				},
				properties: {
					type: 'array',
					description:
						'Properties on this page. A property the page before returned, or one the site repeats within the page, is left out and counted in `page.droppedCount`, so a page can hold fewer than `limit`.',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'integer',
								description:
									'Property id. Pass it as `propertyId` to the property reviews endpoint.',
							},
							name: { type: 'string' },
							url: { type: 'string', nullable: true },
							pageName: { type: 'string', nullable: true },
							accommodationType: {
								type: 'string',
								nullable: true,
								description:
									'Kind of property: `hotel`, `apartment`, `hostel`, `guest_house` and so on; null when unknown.',
							},
							accommodationTypeId: { type: 'integer', nullable: true },
							stars: { type: 'number', nullable: true },
							starsType: {
								type: 'string',
								nullable: true,
								enum: ['stars', 'squares', 'other', null],
								description:
									"`stars` for an official or property-provided star rating, `squares` for the site's own quality rating of homes.",
							},
							reviewScore: { type: 'number', nullable: true },
							reviewScoreLabel: { type: 'string', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							locationScore: { type: 'number', nullable: true },
							externalReviewScore: {
								type: 'number',
								nullable: true,
								description:
									'Score from reviews collected elsewhere, for a property with few of its own, when shown.',
							},
							externalReviewCount: { type: 'integer', nullable: true },
							address: { type: 'string', nullable: true },
							city: { type: 'string', nullable: true },
							countryCode: { type: 'string', nullable: true },
							latitude: { type: 'number', nullable: true },
							longitude: { type: 'number', nullable: true },
							district: {
								type: 'string',
								nullable: true,
								description:
									'Area as the site shows it, e.g. `Westminster Borough, London`.',
							},
							distanceFromCentre: {
								type: 'string',
								nullable: true,
								description:
									'Distance as the site words it, e.g. `0.3 miles from centre`.',
							},
							publicTransport: { type: 'string', nullable: true },
							photo: { type: 'string', nullable: true },
							price: {
								type: 'object',
								nullable: true,
								properties: {
									amount: {
										type: 'number',
										nullable: true,
										description:
											'Price of the whole stay for the rooms and guests asked, as the site shows it, in `currency`.',
									},
									currency: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
									taxesIncluded: {
										type: 'boolean',
										nullable: true,
										description:
											'Whether `amount` already includes taxes and charges. False when the site shows them on top (`taxesAndCharges`).',
									},
									taxesAndCharges: {
										type: 'number',
										nullable: true,
										description:
											'Taxes and charges the site adds on top of `amount`; null when `amount` includes them.',
									},
									originalAmount: {
										type: 'number',
										nullable: true,
										description:
											'Price before a discount, when the site shows one; null otherwise.',
									},
									perNight: {
										type: 'number',
										nullable: true,
										description:
											"The site's average nightly room rate, in `currency`, null when the site does not send it: it sends it only to visitors from the US, and not for every property.",
									},
									propertyAmount: {
										type: 'number',
										nullable: true,
										description:
											"The same stay in the property's own currency, when the site shows it.",
									},
									propertyCurrency: { type: 'string', nullable: true },
								},
							},
							soldOut: { type: 'boolean', nullable: true },
							freeCancellation: { type: 'boolean', nullable: true },
							noPrepayment: { type: 'boolean', nullable: true },
							mealPlan: {
								type: 'string',
								nullable: true,
								description:
									'Meals included, as the site words it, e.g. `Breakfast included`.',
							},
							rooms: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string', nullable: true },
										count: { type: 'integer', nullable: true },
										beds: { type: 'integer', nullable: true },
										bedrooms: { type: 'integer', nullable: true },
										bathrooms: { type: 'integer', nullable: true },
										area: { type: 'string', nullable: true },
									},
								},
							},
							highlights: {
								type: 'array',
								description:
									'Facilities the site highlights on the row, e.g. `Fitness centre`.',
								items: { type: 'string' },
							},
							sponsored: { type: 'boolean' },
							sustainabilityCertified: { type: 'boolean', nullable: true },
						},
					},
				},
				availableFilters: {
					type: 'array',
					description:
						'Filters the site offers for this search, on the first page only (empty on later pages).',
					items: {
						type: 'object',
						properties: {
							field: { type: 'string' },
							title: { type: 'string', nullable: true },
							options: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										label: { type: 'string', nullable: true },
										count: { type: 'integer', nullable: true },
										selected: { type: 'boolean' },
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
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Pass as `cursor` to get the next page; null on the last page.',
						},
						offset: { type: 'integer' },
						droppedCount: {
							type: 'integer',
							description:
								"Rows the site sent for this page that were left out because the page before, or this page, already had them: the site's order moved between requests. This page holds that many fewer than it could; keep following `nextCursor`.",
						},
					},
				},
			},
		},
	}),
};
export const bookingDefinitions: Record<string, () => unknown> = {
	'booking.Score': () => ({
		type: 'object',
		properties: {
			category: {
				type: 'string',
				description:
					'Category key: `staff`, `facilities`, `cleanliness`, `comfort`, `value`, `location`, `wifi`.',
			},
			label: { type: 'string', nullable: true },
			score: { type: 'number', nullable: true },
			count: { type: 'integer', nullable: true },
		},
	}),
};
