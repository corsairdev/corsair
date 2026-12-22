// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const googlePlayOperations: Record<string, () => unknown> = {
	'googlePlay.getApp': () => ({
		vendorId: 'google_play.app.get',
		method: 'GET',
		path: '/v1/google-play/apps/{appId}',
		fields: [
			['appId', 'path', 'appId'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 400 },
						{ type: 'integer' },
					],
					description:
						'Google Play app id (the Android package name), e.g. `com.spotify.music`. A Google Play app link is also accepted.',
				},
				country: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, charts and search results follow it. Default: `us`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 10,
					description:
						'Language of the text, e.g. `en`, `de`, `pt-BR` or `ja`. Names, descriptions and labels follow it. Default: `en`.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Google Play has no such app or developer. An app removed from the store and one that never existed look the same.',
				},
				storefront: { type: 'string' },
				language: { type: 'string' },
				app: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						url: { type: 'string' },
						summary: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						icon: { type: 'string', nullable: true },
						headerImage: { type: 'string', nullable: true },
						screenshots: { type: 'array', items: { type: 'string' } },
						video: {
							type: 'object',
							nullable: true,
							properties: {
								url: { type: 'string' },
								thumbnail: { type: 'string', nullable: true },
							},
						},
						developer: {
							type: 'object',
							properties: {
								id: {
									type: 'string',
									nullable: true,
									description:
										'Developer id to pass to `googlePlay.getDeveloper`: a number for developers with their own page, otherwise the developer name.',
								},
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
								email: { type: 'string', nullable: true },
								website: { type: 'string', nullable: true },
								address: { type: 'string', nullable: true },
								phone: { type: 'string', nullable: true },
								legalName: { type: 'string', nullable: true },
							},
						},
						privacyPolicyUrl: { type: 'string', nullable: true },
						primaryGenre: { $ref: 'googlePlay.PrimaryGenre', nullable: true },
						tags: {
							type: 'array',
							description:
								'Further categories and tags the store shows, e.g. `Sandbox` or `Offline`.',
							items: { type: 'string' },
						},
						ratings: {
							type: 'object',
							properties: {
								average: { type: 'number', nullable: true },
								count: { type: 'integer', nullable: true },
								reviewCount: { type: 'integer', nullable: true },
								histogram: {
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
							},
						},
						installs: { type: 'string', nullable: true },
						installsMin: { type: 'integer', nullable: true },
						installsEstimate: { type: 'integer', nullable: true },
						price: { $ref: 'googlePlay.Price' },
						free: { type: 'boolean', nullable: true },
						inAppPurchases: {
							type: 'string',
							nullable: true,
							description:
								'In-app purchase price range, e.g. `$4.99 - $203.88 per item`; null when the app sells nothing inside it.',
						},
						containsAds: { type: 'boolean' },
						isEditorsChoice: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether the store shows its Editors' Choice badge on the app in this storefront; null when the page header could not be read.",
						},
						ageRating: { type: 'string', nullable: true },
						contentDescriptors: { type: 'string', nullable: true },
						interactiveElements: {
							type: 'string',
							nullable: true,
							description:
								'Interactive elements, e.g. `Users Interact, In-Game Purchases`.',
						},
						chartPosition: {
							type: 'object',
							nullable: true,
							properties: {
								chart: { type: 'string' },
								rank: { type: 'integer', nullable: true },
							},
						},
						version: {
							type: 'string',
							nullable: true,
							description:
								'Current version; null when it varies with the device, as for most large apps.',
						},
						minimumAndroidVersion: {
							type: 'string',
							nullable: true,
							description:
								'Lowest Android version that runs the app; null when it varies with the device.',
						},
						releasedAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						recentChanges: { type: 'string', nullable: true },
						permissions: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									group: { type: 'string' },
									permissions: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						dataSafety: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: {
										type: 'string',
										description:
											'A data safety statement, e.g. `Data is encrypted in transit`.',
									},
									detail: { type: 'string', nullable: true },
								},
							},
						},
						similarApps: {
							type: 'array',
							items: {
								$ref: 'googlePlay.SimilarApp',
								description:
									'A Google Play app as the store lists it in search results, charts and developer pages.',
							},
						},
						moreByDeveloper: {
							type: 'array',
							items: {
								$ref: 'googlePlay.SimilarApp',
								description:
									'A Google Play app as the store lists it in search results, charts and developer pages.',
							},
						},
					},
				},
			},
		},
	}),
	'googlePlay.getDeveloper': () => ({
		vendorId: 'google_play.developer.get',
		method: 'GET',
		path: '/v1/google-play/developers/{developerId}',
		fields: [
			['developerId', 'path', 'developerId'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				developerId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 200 },
						{ type: 'integer' },
					],
					description:
						'Developer id, e.g. `5700313618786177705` for Google LLC, or the developer name, e.g. `Spotify AB`. Use `developer.id` from any app.',
				},
				country: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, charts and search results follow it. Default: `us`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 10,
					description:
						'Language of the text, e.g. `en`, `de`, `pt-BR` or `ja`. Names, descriptions and labels follow it. Default: `en`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 3000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['developerId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Google Play has no such app or developer. An app removed from the store and one that never existed look the same.',
				},
				storefront: { type: 'string' },
				language: { type: 'string' },
				developer: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
						description: {
							type: 'string',
							nullable: true,
							description:
								"The developer's own description, on developer pages that have one.",
						},
						icon: { type: 'string', nullable: true },
						headerImage: { type: 'string', nullable: true },
					},
				},
				apps: {
					type: 'array',
					description:
						"The developer's apps, as their page lists them. Later pages carry fewer fields: price, installs, category and age rating are null there.",
					items: {
						$ref: 'googlePlay.SimilarApp',
						description:
							'A Google Play app as the store lists it in search results, charts and developer pages.',
					},
				},
				page: { $ref: 'googlePlay.Page' },
			},
		},
	}),
	'googlePlay.listCategories': () => ({
		vendorId: 'google_play.categories.list',
		method: 'GET',
		path: '/v1/google-play/categories',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							kind: {
								type: 'string',
								enum: ['all', 'app', 'game', 'kids'],
								description:
									'`app` or `game` categories, `all` for every app, `kids` for apps for children.',
							},
						},
					},
				},
			},
		},
	}),
	'googlePlay.listCharts': () => ({
		vendorId: 'google_play.charts.list',
		method: 'GET',
		path: '/v1/google-play/charts',
		fields: [
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['chart', 'query', 'chart'],
			['category', 'query', 'category'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, charts and search results follow it. Default: `us`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 10,
					description:
						'Language of the text, e.g. `en`, `de`, `pt-BR` or `ja`. Names, descriptions and labels follow it. Default: `en`.',
				},
				chart: {
					type: 'string',
					enum: [
						'top-free',
						'top-paid',
						'top-grossing',
						'new-free',
						'new-paid',
						'trending',
					],
					description:
						'`top-free`, `top-paid`, `top-grossing`, `new-free`, `new-paid` or `trending` (the fastest climbers). Default: `top-free`.',
				},
				category: {
					type: 'string',
					description:
						'Category id to rank within, e.g. `GAME`, `SOCIAL` or `GAME_PUZZLE`. Default: `APPLICATION`, all apps.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description:
						'Ranks to return, 1-200. Small categories rank fewer apps. Default: 100.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found'],
					description:
						'Always `found`. A category the store ranks nothing in returns an empty list.',
				},
				storefront: { type: 'string' },
				language: { type: 'string' },
				chart: {
					type: 'string',
					enum: [
						'top-free',
						'top-paid',
						'top-grossing',
						'new-free',
						'new-paid',
						'trending',
					],
				},
				category: { type: 'string' },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							id: { type: 'string' },
							app: {
								$ref: 'googlePlay.SimilarApp',
								description:
									'A Google Play app as the store lists it in search results, charts and developer pages.',
							},
						},
					},
				},
			},
		},
	}),
	'googlePlay.listLanguages': () => ({
		vendorId: 'google_play.languages.list',
		method: 'GET',
		path: '/v1/google-play/languages',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				languages: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							language: { type: 'string' },
							name: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'googlePlay.listReviews': () => ({
		vendorId: 'google_play.app.reviews.list',
		method: 'GET',
		path: '/v1/google-play/apps/{appId}/reviews',
		fields: [
			['appId', 'path', 'appId'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['sort', 'query', 'sort'],
			['stars', 'query', 'stars'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 400 },
						{ type: 'integer' },
					],
					description:
						'Google Play app id (the Android package name), e.g. `com.spotify.music`. A Google Play app link is also accepted.',
				},
				country: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, charts and search results follow it. Default: `us`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 10,
					description:
						'Language of the text, e.g. `en`, `de`, `pt-BR` or `ja`. Names, descriptions and labels follow it. Default: `en`.',
				},
				sort: {
					type: 'string',
					enum: ['recent', 'relevant', 'rating'],
					description:
						"`recent` (newest first), `relevant` (the store's own ranking) or `rating` (by stars). Default: `recent`.",
				},
				stars: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description:
						'Only reviews with this many stars, 1 to 5. Default: all.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 150,
					description: 'Reviews per page, 1-150. Default: 40.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 3000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Google Play has no such app or developer. An app removed from the store and one that never existed look the same.',
				},
				storefront: { type: 'string' },
				language: { type: 'string' },
				appId: { type: 'string' },
				sort: { type: 'string', enum: ['recent', 'relevant', 'rating'] },
				stars: { type: 'integer', nullable: true },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							body: { type: 'string' },
							rating: { type: 'integer' },
							postedAt: { type: 'string', nullable: true },
							helpfulCount: { type: 'integer', nullable: true },
							appVersion: { type: 'string', nullable: true },
							author: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									avatar: { type: 'string', nullable: true },
								},
							},
							developerReply: {
								type: 'object',
								nullable: true,
								properties: {
									author: { type: 'string', nullable: true },
									body: { type: 'string' },
									postedAt: { type: 'string', nullable: true },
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
				page: { $ref: 'googlePlay.Page' },
			},
		},
	}),
	'googlePlay.listStorefronts': () => ({
		vendorId: 'google_play.storefronts.list',
		method: 'GET',
		path: '/v1/google-play/storefronts',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				storefronts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							country: { type: 'string' },
							name: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'googlePlay.listSuggestions': () => ({
		vendorId: 'google_play.suggestions.list',
		method: 'GET',
		path: '/v1/google-play/suggestions',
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
					description: 'The start of a search, e.g. `spot`.',
				},
				country: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, charts and search results follow it. Default: `us`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 10,
					description:
						'Language of the text, e.g. `en`, `de`, `pt-BR` or `ja`. Names, descriptions and labels follow it. Default: `en`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'no_data'],
					description:
						'`found` when the store suggests at least one search; `no_data` when it suggests none.',
				},
				storefront: { type: 'string' },
				language: { type: 'string' },
				query: { type: 'string' },
				suggestions: {
					type: 'array',
					description:
						'Searches the store suggests, best first (usually up to 5). They follow the language more than the storefront.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'googlePlay.searchApps': () => ({
		vendorId: 'google_play.apps.search',
		method: 'GET',
		path: '/v1/google-play/apps/search',
		fields: [
			['query', 'query', 'query'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['price', 'query', 'price'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search text, e.g. `notes` or `photo editor`.',
				},
				country: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, charts and search results follow it. Default: `us`.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 10,
					description:
						'Language of the text, e.g. `en`, `de`, `pt-BR` or `ja`. Names, descriptions and labels follow it. Default: `en`.',
				},
				price: {
					type: 'string',
					enum: ['all', 'free', 'paid'],
					description:
						'`all`, `free` (free apps only) or `paid` (paid apps only). Default: `all`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 3000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found'],
					description:
						'Always `found`. An empty `results` list means the store has no app for the query.',
				},
				storefront: { type: 'string' },
				language: { type: 'string' },
				query: { type: 'string' },
				price: { type: 'string', enum: ['all', 'free', 'paid'] },
				results: {
					type: 'array',
					description:
						"Matching apps, best match first: the store's featured exact match, then the store's results. The store sets the page size (often 30 or 50). Later pages carry fewer fields: price, installs, category and age rating are null there.",
					items: {
						$ref: 'googlePlay.SimilarApp',
						description:
							'A Google Play app as the store lists it in search results, charts and developer pages.',
					},
				},
				page: {
					$ref: 'googlePlay.Page',
					description:
						'Broad queries have more pages: pass `page.nextCursor` as `cursor` while `page.hasMore` is true, with the same query, price, country and language.',
				},
			},
		},
	}),
};
export const googlePlayDefinitions: Record<string, () => unknown> = {
	'googlePlay.Page': () => ({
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
	'googlePlay.Price': () => ({
		type: 'object',
		properties: {
			amount: { type: 'number', nullable: true },
			currency: { type: 'string', nullable: true },
			formatted: {
				type: 'string',
				nullable: true,
				description:
					'Price as the store shows it, e.g. `$6.99`; null for free apps.',
			},
		},
	}),
	'googlePlay.PrimaryGenre': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'Category id, e.g. `MUSIC_AND_AUDIO`; null where the store lists only the name.',
			},
			name: { type: 'string' },
		},
	}),
	'googlePlay.SimilarApp': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			url: { type: 'string' },
			icon: { type: 'string', nullable: true },
			developer: {
				type: 'object',
				properties: {
					id: {
						type: 'string',
						nullable: true,
						description:
							'Developer id to pass to `googlePlay.getDeveloper`: a number for developers with their own page, otherwise the developer name.',
					},
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			rating: { type: 'number', nullable: true },
			price: { $ref: 'googlePlay.Price' },
			free: { type: 'boolean', nullable: true },
			summary: { type: 'string', nullable: true },
			primaryGenre: { $ref: 'googlePlay.PrimaryGenre', nullable: true },
			installs: { type: 'string', nullable: true },
			ageRating: { type: 'string', nullable: true },
			inAppPurchases: {
				type: 'string',
				nullable: true,
				description:
					'In-app purchase price range, e.g. `$0.99 - $49.99 per item`; null when none is shown.',
			},
			screenshots: { type: 'array', items: { type: 'string' } },
		},
	}),
};
