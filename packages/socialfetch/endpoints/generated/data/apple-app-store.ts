// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const appleAppStoreOperations: Record<string, () => unknown> = {
	'appleAppStore.getApp': () => ({
		vendorId: 'apple_app_store.app.get',
		method: 'GET',
		path: '/v1/apple-app-store/apps/{appId}',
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
						{ type: 'string', minLength: 1, maxLength: 155 },
						{ type: 'integer' },
					],
					description:
						'App Store app id (digits, e.g. `284882215`) or bundle id (e.g. `com.facebook.Facebook`). An id with the `id` prefix used in App Store links (`id284882215`) is also accepted.',
				},
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, reviews and text are specific to it. A code Apple does not run a store for is refused. Default: `us`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}[-_][a-z]{2}$',
					description:
						"Language of the text, as `ll-cc`, e.g. `es-mx` or `ja-jp`. Changes the language of descriptions and price labels inside the storefront. Default: the storefront's own language.",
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
						'`not_found` when the app, developer or storefront has no match. An app removed from the store, one that never existed and one not offered in this storefront all look the same.',
				},
				storefront: { type: 'string' },
				app: { $ref: 'appleAppStore.App', nullable: true },
			},
		},
	}),
	'appleAppStore.getAppDetails': () => ({
		vendorId: 'apple_app_store.app.details.get',
		method: 'GET',
		path: '/v1/apple-app-store/apps/{appId}/details',
		fields: [
			['appId', 'path', 'appId'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 155 },
						{ type: 'integer' },
					],
					description:
						'Numeric App Store app id, e.g. `284882215`. An id with the `id` prefix used in App Store links (`id284882215`) is also accepted.',
				},
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, reviews and text are specific to it. A code Apple does not run a store for is refused. Default: `us`.',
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
						'`not_found` when the app, developer or storefront has no match. An app removed from the store, one that never existed and one not offered in this storefront all look the same.',
				},
				storefront: { type: 'string' },
				sources: {
					type: 'object',
					description:
						"Which parts are present. Each part is independent: when one is unavailable, the other is still returned and the missing part's field is null.",
					properties: {
						page: { type: 'string', enum: ['ok', 'failed', 'skipped'] },
						catalogue: { type: 'string', enum: ['ok', 'failed', 'skipped'] },
					},
				},
				details: {
					type: 'object',
					nullable: true,
					description:
						'What only the app record leaves out: featured reviews, similar apps, version label, in-app purchases (first 10) and more; null when it is temporarily unavailable or the app is not in this storefront.',
					properties: {
						id: { type: 'integer' },
						bundleId: { type: 'string', nullable: true },
						name: { type: 'string' },
						subtitle: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						developer: {
							type: 'object',
							properties: {
								id: { type: 'integer', nullable: true },
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						platforms: {
							type: 'array',
							description:
								'Platforms the app is offered on. `ios` covers iPhone and iPad.',
							items: {
								type: 'string',
								enum: ['ios', 'mac', 'tv', 'watch', 'vision', 'messages'],
							},
						},
						isEditorsChoice: { type: 'boolean' },
						editorsChoiceNote: { type: 'string', nullable: true },
						ratings: { $ref: 'appleAppStore.Rating' },
						chartPosition: {
							type: 'object',
							nullable: true,
							properties: {
								rank: { type: 'integer' },
								category: { type: 'string' },
							},
						},
						ageRating: {
							type: 'string',
							nullable: true,
							description:
								'Age rating on the current store tier, such as `4+` or `13+`.',
						},
						ageRatingDetails: { type: 'array', items: { type: 'string' } },
						hasInAppPurchases: { type: 'boolean' },
						inAppPurchases: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									price: { type: 'string' },
								},
							},
						},
						topInAppPurchases: {
							type: 'array',
							description:
								'Top in-app purchases and subscriptions, when the App Store features them.',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									productId: { type: 'string', nullable: true },
									name: { type: 'string' },
									description: { type: 'string', nullable: true },
									isSubscription: { type: 'boolean' },
								},
							},
						},
						currentVersion: {
							type: 'object',
							nullable: true,
							properties: {
								version: { type: 'string', nullable: true },
								releasedAt: { type: 'string', nullable: true },
								notes: { type: 'string', nullable: true },
							},
						},
						versionHistory: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									version: { type: 'string' },
									releasedAt: { type: 'string', nullable: true },
									notes: { type: 'string', nullable: true },
								},
							},
						},
						privacy: {
							type: 'object',
							properties: {
								policyUrl: { type: 'string', nullable: true },
								types: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											id: {
												type: 'string',
												description:
													'Stable id: `DATA_USED_TO_TRACK_YOU`, `DATA_LINKED_TO_YOU`, `DATA_NOT_LINKED_TO_YOU`, `DATA_NOT_COLLECTED` or `DATA_NOT_PROVIDED`.',
											},
											title: { type: 'string' },
											description: { type: 'string', nullable: true },
											categories: {
												type: 'array',
												items: {
													type: 'object',
													properties: {
														id: { type: 'string' },
														title: { type: 'string' },
														dataTypes: {
															type: 'array',
															items: { type: 'string' },
														},
													},
												},
											},
											purposes: {
												type: 'array',
												items: { $ref: 'appleAppStore.Purpose' },
											},
										},
									},
								},
							},
						},
						developerLinks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: ['website', 'support', 'other'],
									},
									label: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						compatibility: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									device: { type: 'string', nullable: true },
									requirement: { type: 'string' },
								},
							},
						},
						capabilities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: { type: 'string' },
									title: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
						accessibilityFeatures: { type: 'array', items: { type: 'string' } },
						accessibilityUrl: {
							type: 'string',
							nullable: true,
							description:
								"The developer's page about the app's accessibility support, when it lists one.",
						},
						copyright: { type: 'string', nullable: true },
						events: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string' },
									subtitle: { type: 'string', nullable: true },
									detail: { type: 'string', nullable: true },
									kind: { type: 'string', nullable: true },
									startAt: { type: 'string', nullable: true },
									endAt: { type: 'string', nullable: true },
								},
							},
						},
						featuredReviews: {
							type: 'array',
							description:
								'The reviews the App Store features for the app (about 8), with developer replies. For the full list use the reviews endpoint.',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string' },
									body: { type: 'string' },
									rating: { type: 'integer' },
									author: {
										type: 'object',
										properties: { name: { type: 'string', nullable: true } },
									},
									postedAt: { type: 'string', nullable: true },
									developerReply: {
										type: 'object',
										nullable: true,
										properties: {
											id: { type: 'string', nullable: true },
											body: { type: 'string' },
											postedAt: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
						similarApps: {
							type: 'array',
							items: { $ref: 'appleAppStore.SimilarApp' },
						},
						developerApps: {
							type: 'array',
							description:
								'More apps by the developer (up to 15). The developer endpoint is complete.',
							items: { $ref: 'appleAppStore.SimilarApp' },
						},
						featuredIn: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									heading: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
						bundleParents: {
							type: 'array',
							items: { $ref: 'appleAppStore.SimilarApp' },
						},
						screenshots: {
							type: 'object',
							properties: {
								iphone: { type: 'array', items: { type: 'string' } },
								ipad: { type: 'array', items: { type: 'string' } },
								mac: { type: 'array', items: { type: 'string' } },
								appleTv: { type: 'array', items: { type: 'string' } },
								watch: { type: 'array', items: { type: 'string' } },
								vision: { type: 'array', items: { type: 'string' } },
								messages: { type: 'array', items: { type: 'string' } },
							},
						},
						previewVideos: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									platform: {
										type: 'string',
										enum: [
											'iphone',
											'ipad',
											'mac',
											'tv',
											'watch',
											'vision',
											'other',
										],
									},
									url: { type: 'string' },
									posterUrl: { type: 'string', nullable: true },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
				catalogue: {
					type: 'object',
					nullable: true,
					description:
						"Per-platform record: ratings, age rating, chart positions, privacy purposes, requirements, tags and each platform's price, versions and media; null when it is temporarily unavailable or the app is not in this storefront.",
					properties: {
						ratings: { $ref: 'appleAppStore.Rating' },
						ageRating: {
							type: 'object',
							nullable: true,
							properties: {
								label: { type: 'string' },
								value: { type: 'integer', nullable: true },
								description: { type: 'string', nullable: true },
								descriptors: { type: 'array', items: { type: 'string' } },
							},
						},
						chartPositions: {
							type: 'object',
							properties: {
								appStore: { $ref: 'appleAppStore.AppStore', nullable: true },
								messages: { $ref: 'appleAppStore.AppStore', nullable: true },
							},
						},
						privacy: {
							type: 'object',
							properties: {
								managePrivacyChoicesUrl: { type: 'string', nullable: true },
								types: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											id: { type: 'string' },
											title: { type: 'string' },
											description: { type: 'string', nullable: true },
											categories: {
												type: 'array',
												items: {
													type: 'object',
													properties: {
														id: { type: 'string' },
														title: { type: 'string' },
														dataTypes: {
															type: 'array',
															items: { type: 'string' },
														},
													},
												},
											},
											purposes: {
												type: 'array',
												items: { $ref: 'appleAppStore.Purpose' },
											},
										},
									},
								},
							},
						},
						requirements: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									deviceFamily: { type: 'string' },
									text: { type: 'string' },
								},
							},
						},
						accessibility: {
							type: 'object',
							additionalProperties: {
								type: 'array',
								items: { type: 'string' },
							},
						},
						distributionKind: { type: 'string', nullable: true },
						isAppleArcade: { type: 'boolean' },
						isPreorder: { type: 'boolean' },
						gameCenterFeatures: { type: 'array', items: { type: 'string' } },
						macCompatible: { type: 'boolean', nullable: true },
						genres: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
									parentId: { type: 'integer', nullable: true },
								},
							},
						},
						tags: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string' },
								},
							},
						},
						developer: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer' },
								name: { type: 'string' },
								url: { type: 'string', nullable: true },
								hasApps: { type: 'boolean' },
								hasGames: { type: 'boolean' },
							},
						},
						events: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string' },
									subtitle: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									kind: { type: 'string', nullable: true },
									startAt: { type: 'string', nullable: true },
									endAt: { type: 'string', nullable: true },
									promotedAt: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									deepLink: { type: 'string', nullable: true },
									requirement: { type: 'string', nullable: true },
								},
							},
						},
						platforms: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									platform: {
										type: 'string',
										enum: ['ios', 'mac', 'tv', 'watch', 'vision'],
									},
									bundleId: { type: 'string', nullable: true },
									seller: { type: 'string', nullable: true },
									subtitle: { type: 'string', nullable: true },
									copyright: { type: 'string', nullable: true },
									releasedAt: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									price: {
										type: 'object',
										properties: {
											amount: { type: 'number', nullable: true },
											formatted: { type: 'string', nullable: true },
											currency: { type: 'string', nullable: true },
											type: { type: 'string', nullable: true },
										},
									},
									downloadSizeBytes: { type: 'integer', nullable: true },
									minimumOsVersion: { type: 'string', nullable: true },
									requirementsText: { type: 'string', nullable: true },
									languages: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												tag: { type: 'string' },
											},
										},
									},
									currentVersionBuildId: { type: 'integer', nullable: true },
									versionHistory: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												version: { type: 'string' },
												releasedAt: { type: 'string', nullable: true },
												notes: { type: 'string', nullable: true },
												buildId: { type: 'integer', nullable: true },
											},
										},
									},
									developerLinks: {
										type: 'object',
										properties: {
											website: { type: 'string', nullable: true },
											support: { type: 'string', nullable: true },
											privacyPolicy: { type: 'string', nullable: true },
										},
									},
									hasInAppPurchases: { type: 'boolean' },
									capabilities: {
										type: 'object',
										additionalProperties: { type: 'boolean' },
										description:
											'Capability flags the app declares, true ones only (e.g. `isGameCenterEnabled`, `isSiriSupported`).',
									},
									icon: { type: 'string', nullable: true },
									screenshots: {
										type: 'object',
										additionalProperties: {
											type: 'array',
											items: { type: 'string' },
										},
										description:
											'Screenshot URLs by device bucket (e.g. `iphone6+`, `ipadPro_2018`, `appleTV`).',
									},
									previewVideos: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												bucket: { type: 'string' },
												videoUrl: { type: 'string' },
												posterUrl: { type: 'string', nullable: true },
											},
										},
									},
									editorial: {
										type: 'object',
										nullable: true,
										properties: {
											tagline: { type: 'string', nullable: true },
											short: { type: 'string', nullable: true },
											standard: { type: 'string', nullable: true },
										},
									},
									editorialBadge: { type: 'string', nullable: true },
									mac: {
										type: 'object',
										nullable: true,
										properties: {
											runsOnAppleSilicon: { type: 'boolean' },
											runsOnIntel: { type: 'boolean' },
											requiresRosetta: { type: 'boolean' },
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
	'appleAppStore.getApps': () => ({
		vendorId: 'apple_app_store.apps.batch.get',
		method: 'GET',
		path: '/v1/apple-app-store/apps',
		fields: [
			['url', 'query', 'url', 'repeat'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'array',
					minItems: 1,
					maxItems: 200,
					description:
						'An App Store link, numeric app id or bundle id. Repeat `url` for each app, up to 200. A repeated id or bundle id is billed once; an id and its bundle id are separate references. Every app is looked up in `country`.',
					items: {
						type: 'string',
						description: 'App Store link, numeric app id or bundle id.',
					},
				},
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter App Store storefront (country) code, e.g. `us`, `gb`, `jp`. Every app in the request is looked up in this storefront, whatever storefront a pasted link names. Default: `us`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}[-_][a-z]{2}$',
					description:
						"Language of the text, as `ll-cc`, e.g. `es-mx` or `ja-jp`. Changes the language of descriptions and price labels inside the storefront. Default: the storefront's own language.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				storefront: { type: 'string' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							input: { type: 'string' },
							requestedAs: {
								type: 'string',
								enum: ['id', 'bundle_id'],
								description:
									'Whether the reference was taken as an app id or a bundle id.',
							},
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found'],
								description:
									'`not_found` when the app, developer or storefront has no match. An app removed from the store, one that never existed and one not offered in this storefront all look the same.',
							},
							app: { $ref: 'appleAppStore.App', nullable: true },
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requested: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
					},
				},
			},
		},
	}),
	'appleAppStore.getDeveloper': () => ({
		vendorId: 'apple_app_store.developer.get',
		method: 'GET',
		path: '/v1/apple-app-store/developers/{developerId}',
		fields: [
			['developerId', 'path', 'developerId'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				developerId: {
					anyOf: [
						{ type: 'string', pattern: '^(?:[iI][dD])?\\d{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'App Store developer id, e.g. `284882218` for Meta Platforms. It is the `developer.id` on every app.',
				},
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, reviews and text are specific to it. A code Apple does not run a store for is refused. Default: `us`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}[-_][a-z]{2}$',
					description:
						"Language of the text, as `ll-cc`, e.g. `es-mx` or `ja-jp`. Changes the language of descriptions and price labels inside the storefront. Default: the storefront's own language.",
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
						'`not_found` when the app, developer or storefront has no match. An app removed from the store, one that never existed and one not offered in this storefront all look the same.',
				},
				storefront: { type: 'string' },
				developer: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
						primaryGenre: {
							type: 'object',
							nullable: true,
							properties: { id: { type: 'integer' }, name: { type: 'string' } },
						},
					},
				},
				apps: { type: 'array', items: { $ref: 'appleAppStore.App' } },
				truncated: {
					type: 'boolean',
					description:
						'True when the list could not be completed and some apps are missing.',
				},
			},
		},
	}),
	'appleAppStore.listCharts': () => ({
		vendorId: 'apple_app_store.charts.list',
		method: 'GET',
		path: '/v1/apple-app-store/charts',
		fields: [
			['country', 'query', 'country'],
			['chart', 'query', 'chart'],
			['platform', 'query', 'platform'],
			['genre', 'query', 'genre'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, reviews and text are specific to it. A code Apple does not run a store for is refused. Default: `us`.',
				},
				chart: {
					type: 'string',
					enum: [
						'top-free',
						'top-paid',
						'top-grossing',
						'new',
						'new-free',
						'new-paid',
					],
					description:
						'`top-free`, `top-paid`, `top-grossing`, `new`, `new-free` or `new-paid`. `top-grossing` is available on iPhone and iPad; the `new` charts on iPhone only. Default: `top-free`.',
				},
				platform: {
					type: 'string',
					enum: ['iphone', 'ipad', 'mac'],
					description: '`iphone`, `ipad` or `mac`. Default: `iphone`.',
				},
				genre: {
					type: 'integer',
					minimum: 1,
					maximum: 9999,
					description:
						'Genre id to rank within, e.g. `6014` for Games or `6005` for Social Networking. Default: `36`, all apps.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description:
						'Ranks to return, 1-200 (1-100 for top-grossing and the new charts). Default: 100.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				storefront: { type: 'string' },
				chart: {
					type: 'string',
					enum: [
						'top-free',
						'top-paid',
						'top-grossing',
						'new',
						'new-free',
						'new-paid',
					],
				},
				platform: { type: 'string', enum: ['iphone', 'ipad', 'mac'] },
				genreId: { type: 'integer' },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							id: { type: 'integer' },
							app: {
								$ref: 'appleAppStore.App',
								nullable: true,
								description:
									"The app record; null when the app's record is unavailable in this storefront. The rank is kept.",
							},
						},
					},
				},
			},
		},
	}),
	'appleAppStore.listInAppPurchases': () => ({
		vendorId: 'apple_app_store.app.in_app_purchases.list',
		method: 'GET',
		path: '/v1/apple-app-store/apps/{appId}/in-app-purchases',
		fields: [
			['appId', 'path', 'appId'],
			['country', 'query', 'country'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 155 },
						{ type: 'integer' },
					],
					description:
						'Numeric App Store app id, e.g. `284882215`. An id with the `id` prefix used in App Store links (`id284882215`) is also accepted.',
				},
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, reviews and text are specific to it. A code Apple does not run a store for is refused. Default: `us`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-based), 10 products a page. The details route carries only the first 10; this list goes on to the end, and a large app can list thousands. The order can change, so de-duplicate on `id`. Default: 1.',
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
						'`not_found` when the app, developer or storefront has no match. An app removed from the store, one that never existed and one not offered in this storefront all look the same.',
				},
				storefront: { type: 'string' },
				appId: { type: 'integer' },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							productId: {
								type: 'string',
								nullable: true,
								description:
									"The developer's product identifier, e.g. `com.example.app.gems100`.",
							},
							name: { type: 'string' },
							description: { type: 'string', nullable: true },
							price: {
								type: 'object',
								properties: {
									amount: { type: 'number', nullable: true },
									formatted: { type: 'string', nullable: true },
									currency: { type: 'string', nullable: true },
								},
							},
							isSubscription: { type: 'boolean' },
							recurringPeriod: {
								type: 'string',
								nullable: true,
								description:
									'Renewal period of a subscription as an ISO-8601 duration, e.g. `P1M`.',
							},
							introOffers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										type: { type: 'string' },
										mode: { type: 'string', nullable: true },
										price: { type: 'number', nullable: true },
										formatted: { type: 'string', nullable: true },
										period: { type: 'string', nullable: true },
									},
								},
							},
							familyShareable: { type: 'boolean' },
							subscriptionFamily: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									rank: { type: 'integer', nullable: true },
								},
							},
							url: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'appleAppStore.Page' },
			},
		},
	}),
	'appleAppStore.listReviews': () => ({
		vendorId: 'apple_app_store.app.reviews.list',
		method: 'GET',
		path: '/v1/apple-app-store/apps/{appId}/reviews',
		fields: [
			['appId', 'path', 'appId'],
			['country', 'query', 'country'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 155 },
						{ type: 'integer' },
					],
					description:
						'Numeric App Store app id, e.g. `284882215`. An id with the `id` prefix used in App Store links (`id284882215`) is also accepted.',
				},
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, reviews and text are specific to it. A code Apple does not run a store for is refused. Default: `us`.',
				},
				sort: {
					type: 'string',
					enum: ['recent', 'helpful', 'favorable', 'critical'],
					description:
						"`recent` (newest first), `helpful` (Apple's own ranking), `favorable` (newest 5 star reviews only) or `critical` (newest 1 star reviews only). Default: `recent`.",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 5000,
					description:
						'Page number (1-based), 20 reviews a page, up to page 5,000. A deep page of a very long list can come back empty with `depthLimited: true`; ask again or try another sort; stop at the first empty page. Default: 1.',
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
						'`not_found` when the app, developer or storefront has no match. An app removed from the store, one that never existed and one not offered in this storefront all look the same.',
				},
				storefront: { type: 'string' },
				appId: { type: 'integer' },
				sort: {
					type: 'string',
					enum: ['recent', 'helpful', 'favorable', 'critical'],
				},
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string' },
							body: { type: 'string' },
							rating: { type: 'integer' },
							postedAt: { type: 'string', nullable: true },
							isEdited: { type: 'boolean' },
							author: {
								type: 'object',
								properties: { name: { type: 'string' } },
							},
							developerReply: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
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
				depthLimited: {
					type: 'boolean',
					description:
						'True when this deep page of a very long list is empty because it is temporarily unavailable, not because the list ended. Ask again, or try another sort or storefront.',
				},
				page: {
					$ref: 'appleAppStore.Page',
					description:
						'Page state. The last page with rows can still say `hasMore: true`; stop at the first empty page.',
				},
			},
		},
	}),
	'appleAppStore.searchApps': () => ({
		vendorId: 'apple_app_store.apps.search',
		method: 'GET',
		path: '/v1/apple-app-store/apps/search',
		fields: [
			['query', 'query', 'query'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['platform', 'query', 'platform'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search text.',
				},
				country: {
					type: 'string',
					pattern: '^[a-zA-Z]{2}$',
					description:
						'Two-letter storefront code, e.g. `us`, `gb` or `jp`, case-insensitive. Prices, ratings, reviews and text are specific to it. A code Apple does not run a store for is refused. Default: `us`.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}[-_][a-z]{2}$',
					description:
						"Language of the text, as `ll-cc`, e.g. `es-mx` or `ja-jp`. Changes the language of descriptions and price labels inside the storefront. Default: the storefront's own language.",
				},
				platform: {
					type: 'string',
					enum: ['iphone', 'ipad', 'mac'],
					description:
						'Where to search: `iphone` (iPhone and iPad apps), `ipad` or `mac`. Default: `iphone`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description:
						'Results to return, 1-200. Search often has 10 to 20 percent fewer results than asked for, so a shorter list is not an error. Default: 50.',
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
						'Always `found`. The search is fuzzy: a query with no real match can still return loosely related apps, so check `results[].name`; an empty list means nothing came back.',
				},
				storefront: { type: 'string' },
				query: { type: 'string' },
				platform: { type: 'string', enum: ['iphone', 'ipad', 'mac'] },
				results: {
					type: 'array',
					description:
						'Matching apps, best match first. A nonsense query can still return unrelated apps.',
					items: { $ref: 'appleAppStore.App' },
				},
				page: { $ref: 'appleAppStore.Page' },
			},
		},
	}),
};
export const appleAppStoreDefinitions: Record<string, () => unknown> = {
	'appleAppStore.App': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			bundleId: { type: 'string' },
			name: { type: 'string' },
			url: { type: 'string' },
			platforms: {
				type: 'array',
				items: { type: 'string', enum: ['ios', 'mac'] },
			},
			deviceFamilies: {
				type: 'array',
				description:
					'Device families the app supports. Empty for Mac apps. An iPad-only app lists just `ipad`.',
				items: { type: 'string', enum: ['iphone', 'ipad', 'ipod'] },
			},
			developer: {
				type: 'object',
				properties: {
					id: { type: 'integer' },
					name: { type: 'string' },
					url: { type: 'string', nullable: true },
				},
			},
			seller: {
				type: 'object',
				properties: {
					name: {
						type: 'string',
						description:
							'Legal seller name. Differs from the developer name for about a third of apps.',
					},
					url: { type: 'string', nullable: true },
				},
			},
			price: {
				type: 'object',
				properties: {
					amount: {
						type: 'number',
						nullable: true,
						description:
							'Price in the storefront currency; 0 for free apps. Null when Apple lists no price (some Apple Arcade games).',
					},
					currency: { type: 'string', nullable: true },
					formatted: {
						type: 'string',
						nullable: true,
						description:
							'Price as the App Store displays it, in the storefront language, e.g. `Free` or `$4.99`.',
					},
				},
			},
			ratings: {
				type: 'object',
				description:
					'Star ratings in this storefront. Apple keeps one count per storefront; there is no worldwide total.',
				properties: {
					average: { type: 'number', nullable: true },
					count: { type: 'integer' },
					currentVersion: {
						type: 'object',
						properties: {
							average: {
								type: 'number',
								nullable: true,
								description:
									'Average rating of the current version; null when it has no ratings.',
							},
							count: { type: 'integer' },
						},
					},
				},
			},
			ageRating: {
				type: 'string',
				nullable: true,
				description:
					"Age rating such as `4+` or `17+`. The app route and the details route return the current store tier when it is available; app records inside list responses can still carry Apple's older tier.",
			},
			contentAdvisories: {
				type: 'array',
				description:
					'Content descriptors behind the age rating, in the storefront language.',
				items: { type: 'string' },
			},
			genres: {
				type: 'array',
				items: {
					type: 'object',
					properties: { id: { type: 'integer' }, name: { type: 'string' } },
				},
			},
			primaryGenre: {
				type: 'object',
				nullable: true,
				properties: { id: { type: 'integer' }, name: { type: 'string' } },
			},
			currentVersion: {
				type: 'object',
				properties: {
					version: { type: 'string' },
					releasedAt: { type: 'string', nullable: true },
					notes: { type: 'string', nullable: true },
				},
			},
			releasedAt: { type: 'string', nullable: true },
			minimumOsVersion: { type: 'string', nullable: true },
			fileSizeBytes: { type: 'integer', nullable: true },
			languages: {
				type: 'array',
				description:
					'Language codes the app supports, as Apple lists them (e.g. `EN`, `ZH`).',
				items: { type: 'string' },
			},
			features: {
				type: 'array',
				description:
					'Feature flags Apple lists, e.g. `iosUniversal`, `gameCenter`.',
				items: { type: 'string' },
			},
			gameCenter: { type: 'boolean' },
			supportsDeviceLicensing: { type: 'boolean' },
			description: { type: 'string', nullable: true },
			icon: {
				type: 'object',
				properties: {
					url60: { type: 'string', nullable: true },
					url100: { type: 'string', nullable: true },
					url512: { type: 'string', nullable: true },
				},
			},
			screenshots: {
				type: 'object',
				properties: {
					iphone: { type: 'array', items: { type: 'string' } },
					ipad: { type: 'array', items: { type: 'string' } },
					appleTv: { type: 'array', items: { type: 'string' } },
					mac: { type: 'array', items: { type: 'string' } },
				},
			},
		},
	}),
	'appleAppStore.AppStore': () => ({
		type: 'object',
		properties: {
			chart: { type: 'string' },
			genreId: { type: 'integer', nullable: true },
			genre: { type: 'string', nullable: true },
			rank: { type: 'integer' },
		},
	}),
	'appleAppStore.Page': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page number when more pages exist; null on the last page.',
			},
		},
	}),
	'appleAppStore.Purpose': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string' },
			categories: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						title: { type: 'string' },
						dataTypes: { type: 'array', items: { type: 'string' } },
					},
				},
			},
		},
	}),
	'appleAppStore.Rating': () => ({
		type: 'object',
		properties: {
			average: {
				type: 'number',
				nullable: true,
				description:
					'Average rating, rounded to one decimal as the App Store displays it; use the app route for the precise average. Null when nobody has rated.',
			},
			count: { type: 'integer' },
			histogram: {
				type: 'object',
				properties: {
					five: { type: 'integer' },
					four: { type: 'integer' },
					three: { type: 'integer' },
					two: { type: 'integer' },
					one: { type: 'integer' },
				},
			},
		},
	}),
	'appleAppStore.SimilarApp': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			bundleId: { type: 'string', nullable: true },
			name: { type: 'string' },
			subtitle: { type: 'string', nullable: true },
			developerName: { type: 'string', nullable: true },
			rating: { type: 'number', nullable: true },
			ratingCountText: { type: 'string', nullable: true },
			ageRating: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
		},
	}),
};
