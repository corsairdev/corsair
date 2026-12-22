// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const steamOperations: Record<string, () => unknown> = {
	'steam.browseApps': () => ({
		vendorId: 'steam.apps.browse',
		method: 'GET',
		path: '/v1/steam/apps/browse',
		fields: [
			['type', 'query', 'type'],
			['tags', 'query', 'tags', 'comma'],
			['excludeTags', 'query', 'excludeTags', 'comma'],
			['status', 'query', 'status'],
			['price', 'query', 'price'],
			['minDiscount', 'query', 'minDiscount'],
			['minReviewScore', 'query', 'minReviewScore'],
			['releasedFrom', 'query', 'releasedFrom'],
			['releasedTo', 'query', 'releasedTo'],
			['contentDescriptors', 'query', 'contentDescriptors', 'repeat'],
			[
				'excludeContentDescriptors',
				'query',
				'excludeContentDescriptors',
				'repeat',
			],
			['parentAppId', 'query', 'parentAppId'],
			['sort', 'query', 'sort'],
			['fields', 'query', 'fields'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				type: {
					type: 'string',
					enum: [
						'game',
						'dlc',
						'demo',
						'software',
						'video',
						'hardware',
						'mod',
						'series',
						'music',
					],
					description:
						'Only this kind of item. Without it, every kind is listed.',
				},
				tags: {
					type: 'array',
					minItems: 1,
					maxItems: 10,
					description:
						'Only apps with all of these tag ids, comma-separated, e.g. `1684,19`.',
					items: { type: 'integer', minimum: 1, maximum: 2147483647 },
				},
				excludeTags: {
					type: 'array',
					minItems: 1,
					maxItems: 20,
					description:
						'Leave out apps with any of these tag ids, comma-separated.',
					items: { type: 'integer', minimum: 1, maximum: 2147483647 },
				},
				status: {
					type: 'string',
					enum: ['released', 'coming_soon', 'any'],
					description:
						'`released` (default), `coming_soon` for apps not out yet, or `any`.',
				},
				price: {
					type: 'string',
					enum: ['free', 'paid'],
					description: 'Only free apps, or only apps that cost money.',
				},
				minDiscount: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Only apps discounted by at least this many percent.',
				},
				minReviewScore: {
					type: 'integer',
					minimum: 1,
					maximum: 9,
					description:
						'Only apps whose Steam review score is at least this, 1 to 9 (9 is overwhelmingly positive). Apps without reviews are left out.',
				},
				releasedFrom: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Only apps released on or after this date (UTC).',
				},
				releasedTo: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Only apps released on or before this date (UTC).',
				},
				contentDescriptors: {
					type: 'array',
					minItems: 1,
					maxItems: 10,
					description:
						'Only apps with all of these content descriptor ids, e.g. `3` for adult sexual content.',
					items: { type: 'integer', minimum: 1, maximum: 2147483647 },
				},
				excludeContentDescriptors: {
					type: 'array',
					minItems: 1,
					maxItems: 10,
					description:
						'Leave out apps with any of these content descriptor ids.',
					items: { type: 'integer', minimum: 1, maximum: 2147483647 },
				},
				parentAppId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Only DLC and demos of this app.',
				},
				sort: {
					type: 'string',
					enum: ['popular', 'name', 'appid'],
					description:
						"`popular` (default) is Steam's popularity order; `name` is A to Z; `appid` is by app id, which is stable and lists the whole catalogue page by page.",
				},
				fields: {
					type: 'string',
					enum: ['compact', 'ids'],
					description:
						'`compact` (default) returns app records; `ids` returns only app ids and allows up to 1,000 per page.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the prices are shown for, as an ISO 3166-1 alpha-2 code. Default: `US`.',
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Results per page. 1 to 100 for `compact` (default 25); 1 to 1,000 for `ids` (default 100).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				country: { type: 'string' },
				total: { type: 'integer' },
				fields: { type: 'string', enum: ['compact', 'ids'] },
				ids: { type: 'array', items: { type: 'integer' } },
				apps: { type: 'array', items: { $ref: 'steam.Apps' } },
				page: { $ref: 'steam.Page' },
			},
		},
	}),
	'steam.getApp': () => ({
		vendorId: 'steam.app.get',
		method: 'GET',
		path: '/v1/steam/apps/{appId}',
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
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the prices are shown for, as an ISO 3166-1 alpha-2 code. Default: `US`. An app not sold in this country returns `lookupStatus` `not_found` with `unavailableInCountry` true.',
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				country: { type: 'string' },
				app: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						type: {
							type: 'string',
							enum: [
								'game',
								'dlc',
								'demo',
								'software',
								'video',
								'music',
								'hardware',
								'mod',
								'series',
								'advertising',
								'unknown',
							],
						},
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
						isFree: { type: 'boolean', nullable: true },
						releaseDate: {
							type: 'string',
							nullable: true,
							description:
								'Release date as an ISO 8601 UTC timestamp, or null when unknown or not announced.',
						},
						comingSoon: { type: 'boolean', nullable: true },
						developers: { type: 'array', items: { type: 'string' } },
						publishers: { type: 'array', items: { type: 'string' } },
						tagIds: {
							type: 'array',
							description:
								'User tag ids, most voted first. Names are in the tags endpoint.',
							items: { type: 'integer' },
						},
						reviews: {
							$ref: 'steam.Review',
							nullable: true,
							description:
								'User review summary; null when there is none. Counts Steam purchases only.',
						},
						price: {
							$ref: 'steam.Price',
							nullable: true,
							description:
								'Price in the requested country; null for free apps and apps without a price.',
						},
						imageUrl: { type: 'string', nullable: true },
						shortDescription: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						descriptionText: { type: 'string', nullable: true },
						requiredAge: { type: 'integer', nullable: true },
						website: { type: 'string', nullable: true },
						support: {
							type: 'object',
							nullable: true,
							properties: {
								url: { type: 'string', nullable: true },
								email: { type: 'string', nullable: true },
							},
						},
						franchises: { type: 'array', items: { type: 'string' } },
						parentAppId: { type: 'integer', nullable: true },
						dlcIds: { type: 'array', items: { type: 'integer' } },
						demoIds: { type: 'array', items: { type: 'integer' } },
						packageIds: { type: 'array', items: { type: 'integer' } },
						releaseDateText: {
							type: 'string',
							nullable: true,
							description:
								'Release date in words, e.g. `Apr 18, 2011` or `Coming soon`.',
						},
						earlyAccess: { type: 'boolean', nullable: true },
						platforms: { $ref: 'steam.Platform' },
						categories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string', nullable: true },
								},
							},
						},
						genres: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
								},
							},
						},
						tags: { type: 'array', items: { $ref: 'steam.Tags' } },
						languages: { type: 'array', items: { $ref: 'steam.Language' } },
						controllerSupport: { type: 'string', nullable: true },
						contentDescriptors: {
							type: 'object',
							properties: {
								ids: { type: 'array', items: { type: 'integer' } },
								notes: { type: 'string', nullable: true },
							},
						},
						ratings: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									agency: { type: 'string' },
									rating: { type: 'string', nullable: true },
									descriptors: { type: 'string', nullable: true },
									requiredAge: { type: 'integer', nullable: true },
									generated: { type: 'boolean' },
									banned: { type: 'boolean' },
									interactiveElements: {
										type: 'string',
										nullable: true,
										description:
											'Interactive elements the agency lists, e.g. `Users Interact`; null when none.',
									},
								},
							},
						},
						metacritic: {
							type: 'object',
							nullable: true,
							properties: {
								score: { type: 'integer' },
								url: { type: 'string', nullable: true },
							},
						},
						recommendationCount: { type: 'integer', nullable: true },
						achievementCount: { type: 'integer', nullable: true },
						requirements: {
							type: 'object',
							properties: {
								windows: {
									type: 'object',
									nullable: true,
									properties: {
										minimum: { type: 'string', nullable: true },
										recommended: { type: 'string', nullable: true },
									},
								},
								mac: {
									type: 'object',
									nullable: true,
									properties: {
										minimum: { type: 'string', nullable: true },
										recommended: { type: 'string', nullable: true },
									},
								},
								linux: {
									type: 'object',
									nullable: true,
									properties: {
										minimum: { type: 'string', nullable: true },
										recommended: { type: 'string', nullable: true },
									},
								},
							},
						},
						legal: {
							type: 'object',
							properties: {
								notice: { type: 'string', nullable: true },
								drm: { type: 'string', nullable: true },
								thirdPartyAccount: { type: 'string', nullable: true },
							},
						},
						images: { $ref: 'steam.Image' },
						screenshots: { type: 'array', items: { $ref: 'steam.Screenshot' } },
						trailers: { type: 'array', items: { $ref: 'steam.Trailer' } },
						purchaseOptions: {
							type: 'array',
							items: { $ref: 'steam.PurchaseOption' },
						},
						reviewSummary: {
							type: 'object',
							description:
								'Review summaries. For every purchase type, use the review summary endpoint with `purchase=all`.',
							properties: {
								allLanguages: { $ref: 'steam.Review', nullable: true },
								requestedLanguage: {
									$ref: 'steam.Review',
									nullable: true,
									description:
										'Reviews written in the requested `language`, Steam purchases only.',
								},
							},
						},
						antiCheat: {
							type: 'object',
							nullable: true,
							properties: {
								name: {
									type: 'string',
									nullable: true,
									description:
										'Anti-cheat product, e.g. `Easy Anti-Cheat`, `BattlEye` or `VAC (Valve Anti-Cheat)`; null when the developer gives no name.',
								},
								kernelMode: { type: 'boolean' },
								bootProtection: {
									type: 'string',
									nullable: true,
									description:
										'Boot protection the app asks for, e.g. `secureboot_tpm2`; null when none.',
								},
							},
						},
						aiDisclosure: {
							type: 'string',
							nullable: true,
							description:
								"The developer's statement about AI-generated content; null when there is none.",
						},
						links: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: { type: 'integer' },
									platform: {
										type: 'string',
										nullable: true,
										description:
											'Where the link points, e.g. `youtube`, `discord`, `x`, `instagram`; null when not recognised.',
									},
									url: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				unavailableInCountry: {
					type: 'boolean',
					description:
						'True when the app exists but is not sold in the requested country; `lookupStatus` is then `not_found` and `app` is null. Omitted otherwise.',
				},
				name: {
					type: 'string',
					nullable: true,
					description:
						"The app's name when `unavailableInCountry` is true; omitted otherwise.",
				},
				incomplete: {
					type: 'array',
					description:
						'Parts of `app` that are temporarily unavailable and are empty or null in it. `store_item`: tags, languages, trailers, screenshots, compatibility ratings, purchase options, review summaries, anti-cheat, AI disclosure and links.',
					items: { type: 'string', enum: ['store_item', 'tag_names'] },
				},
			},
		},
	}),
	'steam.getAppAchievements': () => ({
		vendorId: 'steam.app.achievements.list',
		method: 'GET',
		path: '/v1/steam/apps/{appId}/achievements',
		fields: [
			['appId', 'path', 'appId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				total: { type: 'integer' },
				achievements: {
					type: 'array',
					description:
						'Achievements, most commonly earned first. Empty when the app has none.',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							hidden: { type: 'boolean' },
							unlockedPercent: { type: 'number', nullable: true },
							iconUrl: { type: 'string', nullable: true },
							iconGrayUrl: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'steam.getAppCommunity': () => ({
		vendorId: 'steam.app.community.get',
		method: 'GET',
		path: '/v1/steam/apps/{appId}/community',
		fields: [['appId', 'path', 'appId']],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				hubAccess: {
					type: 'string',
					nullable: true,
					enum: [
						'open',
						'mature_content_check',
						'login_required',
						'none',
						null,
					],
					description:
						'Which parts of the hub are available. Null when `lookupStatus` is `not_found`.',
				},
				hubAppId: {
					type: 'integer',
					nullable: true,
					description:
						"The app whose hub this is. DLC and demos share their game's hub, so it can differ from `appId`. Null when there is no hub.",
				},
				name: {
					type: 'string',
					nullable: true,
					description:
						"Name shown on the hub, or the app's name when it has no hub.",
				},
				url: { type: 'string', nullable: true },
				inGame: {
					type: 'integer',
					nullable: true,
					description:
						'Players in the app right now. Null unless `hubAccess` is `open`.',
				},
				inGroupChat: {
					type: 'integer',
					nullable: true,
					description:
						"People in the hub's group chat right now. Null unless `hubAccess` is `open`.",
				},
			},
		},
	}),
	'steam.getAppNews': () => ({
		vendorId: 'steam.app.news.list',
		method: 'GET',
		path: '/v1/steam/apps/{appId}/news',
		fields: [
			['appId', 'path', 'appId'],
			['limit', 'query', 'limit'],
			['before', 'query', 'before'],
			['feeds', 'query', 'feeds'],
			['full', 'query', 'full'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'News items per page, 1 to 100. Default: 20.',
				},
				before: {
					type: 'string',
					description:
						'Only items published before this date or timestamp (UTC).',
				},
				feeds: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: "^[\\w ,.\\-|']+$",
					description:
						"Only these feeds, comma-separated by feed name, e.g. `steam_community_announcements`. Each item's `feed.name` says which feed it came from.",
				},
				full: {
					type: 'boolean',
					description:
						"Return each item's full contents. By default contents are cut at 500 characters.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response, with the same filters, to get the next page.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				itemCount: {
					type: 'integer',
					nullable: true,
					description:
						'News items for the app in all, or matching `feeds` when given. Null when the app was not found.',
				},
				news: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							contents: {
								type: 'string',
								description:
									"Body. Steam announcements (`feed.type` 1) use Steam's BBCode; items from other feeds are HTML. `{STEAM_CLAN_IMAGE}` markers are replaced with `https://clan.akamai.steamstatic.com/images` so image paths resolve.",
							},
							publishedAt: { type: 'string', nullable: true },
							feed: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									label: { type: 'string', nullable: true },
									type: {
										type: 'integer',
										nullable: true,
										description:
											"`1` for the developer's Steam announcements, `0` for other feeds.",
									},
								},
							},
							isExternal: {
								type: 'boolean',
								description:
									"Whether the item links to another site rather than Steam. Developer announcements on Steam are false even when Steam's own flag is set.",
							},
							tags: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: { $ref: 'steam.Page2' },
			},
		},
	}),
	'steam.getAppPlayers': () => ({
		vendorId: 'steam.app.players.get',
		method: 'GET',
		path: '/v1/steam/apps/{appId}/players',
		fields: [['appId', 'path', 'appId']],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				playerCount: {
					type: 'integer',
					nullable: true,
					description:
						'Players in the app right now. Null when the app exists but Steam keeps no count for it, such as an unreleased app or a tool.',
				},
			},
		},
	}),
	'steam.getAppReviews': () => ({
		vendorId: 'steam.app.reviews.list',
		method: 'GET',
		path: '/v1/steam/apps/{appId}/reviews',
		fields: [
			['appId', 'path', 'appId'],
			['language', 'query', 'language'],
			['sort', 'query', 'sort'],
			['sentiment', 'query', 'sentiment'],
			['purchase', 'query', 'purchase'],
			['minPlaytimeHours', 'query', 'minPlaytimeHours'],
			['maxPlaytimeHours', 'query', 'maxPlaytimeHours'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['days', 'query', 'days'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				language: {
					type: 'string',
					description:
						'Language the reviews are written in, as a Steam name or short code such as `english` or `en`, or `all`. Default: `all`.',
				},
				sort: {
					type: 'string',
					enum: ['recent', 'updated', 'helpful'],
					description:
						"`recent` is newest first and reaches the first review; `updated` is by last edit; `helpful` is Steam's helpfulness ranking and only looks at the last `days` days. Default: `recent`.",
				},
				sentiment: {
					type: 'string',
					enum: ['all', 'positive', 'negative'],
					description:
						"Only reviews that recommend (`positive`) or don't recommend (`negative`) the app. Default: `all`.",
				},
				purchase: {
					type: 'string',
					enum: ['all', 'steam', 'other'],
					description:
						'`steam` is reviews by people who bought on Steam, `other` is activated keys and free copies. Default: `all`.',
				},
				minPlaytimeHours: {
					type: 'number',
					nullable: true,
					minimum: 0,
					maximum: 1000000,
					description:
						'Only reviews by players with at least this many hours in the app. Must not exceed `maxPlaytimeHours`.',
				},
				maxPlaytimeHours: {
					type: 'number',
					nullable: true,
					minimum: 0,
					maximum: 1000000,
					description:
						'Only reviews by players with at most this many hours in the app. Must be at least `minPlaytimeHours`.',
				},
				from: {
					type: 'string',
					pattern:
						'^\\d{4}-\\d{2}-\\d{2}(?:T\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d{1,3})?)?(?:Z|[+-]\\d{2}:\\d{2}))?$',
					description:
						'Only reviews written on or after this date (UTC). Must be on or before `to`.',
				},
				to: {
					type: 'string',
					pattern:
						'^\\d{4}-\\d{2}-\\d{2}(?:T\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d{1,3})?)?(?:Z|[+-]\\d{2}:\\d{2}))?$',
					description:
						'Only reviews written on or before this date (UTC). Must be on or after `from`.',
				},
				days: {
					type: 'integer',
					minimum: 1,
					maximum: 365,
					description:
						'With `sort=helpful`: how many days back to rank, 1 to 365. Default: 365.',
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
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response, with the same filters, to get the next page.',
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
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				summary: {
					type: 'object',
					nullable: true,
					description:
						"Totals for the reviews that match the filters; null when the app wasn't found, or when `sentiment` is `positive` or `negative` because no totals are available for a filtered list.",
					properties: {
						totalReviews: { type: 'integer' },
						positive: { type: 'integer' },
						negative: { type: 'integer' },
						score: { type: 'integer', nullable: true },
						scoreLabel: { type: 'string', nullable: true },
					},
				},
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							language: {
								type: 'string',
								description:
									'Language the review is written in, as Steam names it, e.g. `english` or `schinese`.',
							},
							text: { type: 'string', nullable: true },
							recommended: { type: 'boolean' },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							helpfulVotes: { type: 'integer' },
							funnyVotes: { type: 'integer' },
							helpfulScore: { type: 'number', nullable: true },
							commentCount: { type: 'integer' },
							steamPurchase: { type: 'boolean' },
							receivedForFree: { type: 'boolean' },
							earlyAccess: {
								type: 'boolean',
								description:
									'Whether the review was written while the app was in Early Access.',
							},
							primarilySteamDeck: { type: 'boolean' },
							refunded: { type: 'boolean' },
							reactions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										type: { type: 'integer' },
										count: { type: 'integer' },
									},
								},
							},
							hardware: {
								type: 'object',
								nullable: true,
								description:
									'Hardware the reviewer chose to share with the review; null when none.',
								properties: {
									os: { type: 'string', nullable: true },
									cpu: { type: 'string', nullable: true },
									gpu: { type: 'string', nullable: true },
									ramMb: { type: 'integer', nullable: true },
									vramMb: { type: 'integer', nullable: true },
								},
							},
							developerResponse: {
								type: 'object',
								nullable: true,
								description:
									"The developer's reply to the review; null when there is none.",
								properties: {
									text: { type: 'string' },
									respondedAt: { type: 'string', nullable: true },
								},
							},
							author: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
									gamesOwned: { type: 'integer' },
									reviewCount: { type: 'integer' },
									playtimeMinutes: { type: 'integer' },
									playtimeAtReviewMinutes: { type: 'integer' },
									playtimeLastTwoWeeksMinutes: { type: 'integer' },
									deckPlaytimeAtReviewMinutes: {
										type: 'integer',
										nullable: true,
										description:
											'Minutes played on Steam Deck when the review was written; null when not reported.',
									},
									lastPlayedAt: { type: 'string', nullable: true },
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
				page: { $ref: 'steam.Page2' },
			},
		},
	}),
	'steam.getAppReviewsHistogram': () => ({
		vendorId: 'steam.app.reviews.histogram.get',
		method: 'GET',
		path: '/v1/steam/apps/{appId}/reviews/histogram',
		fields: [['appId', 'path', 'appId']],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				granularity: {
					type: 'string',
					nullable: true,
					enum: ['month', 'week', null],
					description:
						'Length of each entry in `periods`: Steam uses weeks for young apps and months for older ones. Null when the app has no reviews.',
				},
				periods: {
					type: 'array',
					description:
						'Reviews per period since the first review, oldest first. Empty when the app has no reviews.',
					items: { $ref: 'steam.Period' },
				},
				recentDays: { type: 'array', items: { $ref: 'steam.Period' } },
			},
		},
	}),
	'steam.getAppReviewsSummary': () => ({
		vendorId: 'steam.app.reviews.summary.get',
		method: 'GET',
		path: '/v1/steam/apps/{appId}/reviews/summary',
		fields: [
			['appId', 'path', 'appId'],
			['language', 'query', 'language'],
			['purchase', 'query', 'purchase'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				language: {
					type: 'string',
					description:
						'Language the reviews are written in, as a Steam name or short code such as `english` or `en`, or `all`. Default: `all`.',
				},
				purchase: {
					type: 'string',
					enum: ['all', 'steam', 'other'],
					description:
						'`steam` is reviews by people who bought on Steam, `other` is activated keys and free copies. Default: `all`.',
				},
			},
			required: ['appId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				language: {
					type: 'string',
					nullable: true,
					description:
						'Language the summary covers: a Steam language name such as `english`, or `all`.',
				},
				purchase: {
					type: 'string',
					enum: ['all', 'steam', 'other'],
					description:
						'Which purchase types the totals cover: `all`, `steam` for Steam purchases only, or `other` for activated keys and free copies. Default: `all`.',
				},
				summary: {
					type: 'object',
					nullable: true,
					description:
						"Review totals for the language and purchase type; null when the app wasn't found.",
					properties: {
						totalReviews: { type: 'integer' },
						positive: { type: 'integer' },
						negative: { type: 'integer' },
						score: { type: 'integer', nullable: true },
						scoreLabel: { type: 'string', nullable: true },
						percentPositive: {
							type: 'integer',
							nullable: true,
							description:
								'Share of reviews that recommend the app, 0 to 100; null when there are none.',
						},
					},
				},
			},
		},
	}),
	'steam.getAppsBatch': () => ({
		vendorId: 'steam.apps.batch.get',
		method: 'GET',
		path: '/v1/steam/apps',
		fields: [
			['ids', 'query', 'ids', 'comma'],
			['fields', 'query', 'fields'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					minItems: 1,
					maxItems: 100,
					description:
						'Steam app ids, comma-separated, 1 to 100, e.g. `570,730,620`. Duplicates are dropped.',
					items: {
						anyOf: [
							{ type: 'integer', minimum: 1, maximum: 2147483647 },
							{ type: 'string', pattern: '^\\d+$' },
						],
					},
				},
				fields: {
					type: 'string',
					enum: ['compact', 'full'],
					description:
						'`compact` (default) returns the fields lists use. `full` adds a short description, franchises, platforms, category ids, tags, languages, trailers, screenshots, purchase options and images.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the prices are shown for, as an ISO 3166-1 alpha-2 code. Default: `US`. An app not sold in this country returns `lookupStatus` `not_found` with `unavailableInCountry` true.',
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				country: { type: 'string' },
				fields: { type: 'string', enum: ['compact', 'full'] },
				apps: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							appId: {
								type: 'integer',
								description:
									'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
							},
							lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
							app: {
								anyOf: [
									{
										type: 'object',
										properties: {
											id: { type: 'integer' },
											type: {
												type: 'string',
												enum: [
													'game',
													'dlc',
													'demo',
													'software',
													'video',
													'music',
													'hardware',
													'mod',
													'series',
													'advertising',
													'unknown',
												],
											},
											name: { type: 'string', nullable: true },
											url: { type: 'string' },
											isFree: { type: 'boolean', nullable: true },
											releaseDate: {
												type: 'string',
												nullable: true,
												description:
													'Release date as an ISO 8601 UTC timestamp, or null when unknown or not announced.',
											},
											comingSoon: { type: 'boolean', nullable: true },
											developers: { type: 'array', items: { type: 'string' } },
											publishers: { type: 'array', items: { type: 'string' } },
											tagIds: {
												type: 'array',
												description:
													'User tag ids, most voted first. Names are in the tags endpoint.',
												items: { type: 'integer' },
											},
											reviews: {
												$ref: 'steam.Review',
												nullable: true,
												description:
													'User review summary; null when there is none. Counts Steam purchases only.',
											},
											price: {
												$ref: 'steam.Price',
												nullable: true,
												description:
													'Price in the requested country; null for free apps and apps without a price.',
											},
											imageUrl: { type: 'string', nullable: true },
											shortDescription: { type: 'string', nullable: true },
											franchises: { type: 'array', items: { type: 'string' } },
											platforms: { $ref: 'steam.Platform' },
											categoryIds: {
												type: 'array',
												items: { type: 'integer' },
											},
											tags: { type: 'array', items: { $ref: 'steam.Tags' } },
											languages: {
												type: 'array',
												items: { $ref: 'steam.Language' },
											},
											trailers: {
												type: 'array',
												items: { $ref: 'steam.Trailer' },
											},
											screenshots: {
												type: 'array',
												items: { $ref: 'steam.Screenshot' },
											},
											purchaseOptions: {
												type: 'array',
												items: { $ref: 'steam.PurchaseOption' },
											},
											images: { $ref: 'steam.Image' },
										},
									},
									{ $ref: 'steam.Apps' },
									{ nullable: true },
								],
							},
							unavailableInCountry: {
								type: 'boolean',
								description:
									'True when the app exists but is not sold in the requested country; `lookupStatus` is then `not_found` and `app` is null. Omitted otherwise.',
							},
							name: {
								type: 'string',
								nullable: true,
								description:
									"The app's name when `unavailableInCountry` is true; omitted otherwise.",
							},
						},
					},
				},
			},
		},
	}),
	'steam.getCharts': () => ({
		vendorId: 'steam.charts.list',
		method: 'GET',
		path: '/v1/steam/charts',
		fields: [
			['chart', 'query', 'chart'],
			['country', 'query', 'country'],
			['week', 'query', 'week'],
			['language', 'query', 'language'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				chart: {
					type: 'string',
					enum: ['most_played', 'daily_peak', 'top_sellers'],
					description:
						"`most_played`: top 100 by players right now; `daily_peak`: top 100 by yesterday's peak players; `top_sellers`: top 100 by sales for a week. Default: `most_played`.",
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						"`top_sellers` uses this country's chart and prices; `most_played` and `daily_peak` ignore it and return `country` null. Must be a country Steam has a top-sellers chart for. Default: `US`.",
				},
				week: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						"With `top_sellers`: any date in the week you want; Steam snaps it to the week's start. Dates after today are refused. Default: the current week.",
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Entries to return, 1 to 100. Default: 100.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				chart: {
					type: 'string',
					enum: ['most_played', 'daily_peak', 'top_sellers'],
				},
				country: {
					type: 'string',
					nullable: true,
					description:
						'Country of a `top_sellers` chart; null for the other charts.',
				},
				asOf: {
					type: 'string',
					nullable: true,
					description:
						'When the data is from (ISO 8601 UTC): the last update for `most_played`, the day for `daily_peak`, the start of the week for `top_sellers`.',
				},
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							appId: { type: 'integer' },
							name: { type: 'string', nullable: true },
							url: { type: 'string' },
							isFree: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the app is free; null when the chart does not state it and the app carries no price.',
							},
							price: { $ref: 'steam.Price', nullable: true },
							currentPlayers: { type: 'integer', nullable: true },
							peakPlayers: {
								type: 'integer',
								nullable: true,
								description:
									"Peak players: today's so far for `most_played`, yesterday's for `daily_peak`.",
							},
							lastWeekRank: {
								type: 'integer',
								nullable: true,
								description:
									'Rank a week earlier; null when the app was not in the chart then.',
							},
							consecutiveWeeks: {
								type: 'integer',
								nullable: true,
								description:
									'Weeks in a row in the top sellers chart (`top_sellers` only).',
							},
						},
					},
				},
			},
		},
	}),
	'steam.getFeatured': () => ({
		vendorId: 'steam.featured.get',
		method: 'GET',
		path: '/v1/steam/featured',
		fields: [
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the prices are shown for, as an ISO 3166-1 alpha-2 code. Default: `US`.',
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				country: { type: 'string' },
				specials: { type: 'array', items: { $ref: 'steam.Special' } },
				comingSoon: { type: 'array', items: { $ref: 'steam.Special' } },
				topSellers: { type: 'array', items: { $ref: 'steam.Special' } },
				newReleases: { type: 'array', items: { $ref: 'steam.Special' } },
			},
		},
	}),
	'steam.getGroup': () => ({
		vendorId: 'steam.group.get',
		method: 'GET',
		path: '/v1/steam/groups/{name}',
		fields: [['name', 'path', 'name']],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					minLength: 2,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						"The group's URL name, the part after `steamcommunity.com/groups/`, e.g. `SteamDB`.",
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				name: { type: 'string' },
				group: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						url: { type: 'string' },
						headline: { type: 'string', nullable: true },
						summary: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						memberCount: { type: 'integer' },
						online: { type: 'integer', nullable: true },
						inGame: { type: 'integer', nullable: true },
						inChat: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'steam.getHardwareSurvey': () => ({
		vendorId: 'steam.hardware_survey.get',
		method: 'GET',
		path: '/v1/steam/hardware-survey',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				month: {
					type: 'string',
					description:
						'The survey month (ISO 8601 date of its first day), e.g. `2026-10-01`.',
				},
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							top: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string' },
									percent: { type: 'number' },
									change: { type: 'number', nullable: true },
								},
							},
							items: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										percent: { type: 'number' },
										change: { type: 'number', nullable: true },
										group: {
											type: 'boolean',
											description:
												'Whether the row totals a group of values, such as all of Windows.',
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
	'steam.getMarketItemPrice': () => ({
		vendorId: 'steam.market.item.price.get',
		method: 'GET',
		path: '/v1/steam/market/item',
		fields: [
			['appId', 'query', 'appId'],
			['name', 'query', 'name'],
			['currency', 'query', 'currency'],
		],
		input: {
			type: 'object',
			properties: {
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				name: {
					type: 'string',
					minLength: 1,
					maxLength: 250,
					description:
						"The item's market name, as `hashName` in the market search, e.g. `AK-47 | Redline (Field-Tested)`.",
				},
				currency: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description:
						'Currency id for the prices: 1 USD (default), 2 GBP, 3 EUR, 5 RUB, 6 PLN, 7 BRL, 8 JPY, 9 NOK, 10 IDR, 11 MYR, 12 PHP, 13 SGD, 14 THB, 15 VND, 16 KRW, 17 TRY, 18 UAH, 19 MXN, 20 CAD, 21 AUD, 22 NZD, 23 CNY, 24 INR.',
				},
			},
			required: ['appId', 'name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				appId: {
					type: 'integer',
					description:
						'Steam app id, the number in the store URL, e.g. `570` for Dota 2. A store app URL is also accepted.',
				},
				name: { type: 'string' },
				currency: { type: 'integer' },
				lowestPrice: { type: 'string', nullable: true },
				medianPrice: { type: 'string', nullable: true },
				volume: { type: 'integer', nullable: true },
			},
		},
	}),
	'steam.listTags': () => ({
		vendorId: 'steam.tags.list',
		method: 'GET',
		path: '/v1/steam/tags',
		fields: [
			['language', 'query', 'language'],
			['popular', 'query', 'popular'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
				popular: {
					type: 'boolean',
					description: 'Only the most popular tags, in popularity order.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					description:
						'Language of the tag names, as Steam names it, e.g. `english`.',
				},
				popular: { type: 'boolean' },
				tags: {
					type: 'array',
					description:
						'Tags: the full list, or the popular ones in popularity order.',
					items: {
						type: 'object',
						properties: { id: { type: 'integer' }, name: { type: 'string' } },
					},
				},
			},
		},
	}),
	'steam.searchApps': () => ({
		vendorId: 'steam.apps.search',
		method: 'GET',
		path: '/v1/steam/apps/search',
		fields: [
			['query', 'query', 'query'],
			['category', 'query', 'category'],
			['tags', 'query', 'tags', 'comma'],
			['developer', 'query', 'developer'],
			['publisher', 'query', 'publisher'],
			['sort', 'query', 'sort'],
			['onSale', 'query', 'onSale'],
			['os', 'query', 'os'],
			['maxPrice', 'query', 'maxPrice'],
			['supportedLanguage', 'query', 'supportedLanguage'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Words to search the store for, e.g. `portal`.',
				},
				category: {
					type: 'string',
					enum: [
						'games',
						'software',
						'dlc',
						'demos',
						'mods',
						'hardware',
						'videos',
						'soundtracks',
					],
					description:
						'Only this kind of item. Without it, search covers everything.',
				},
				tags: {
					type: 'array',
					minItems: 1,
					maxItems: 10,
					description:
						'Only apps with all of these tag ids, comma-separated, e.g. `1684,19`. Tag ids are in the tags endpoint.',
					items: { type: 'integer', minimum: 1, maximum: 2147483647 },
				},
				developer: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only apps by this developer, by name.',
				},
				publisher: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only apps by this publisher, by name.',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'released',
						'name',
						'price_low',
						'price_high',
						'reviews',
					],
					description:
						"`relevance` (default) is Steam's ranking and can reorder between requests, so a walk can repeat rows across pages. `released` (newest first) and `name` (A to Z) are stable; the others are as named.",
				},
				onSale: {
					type: 'boolean',
					description: 'Only apps with a discount right now.',
				},
				os: {
					type: 'string',
					enum: ['windows', 'mac', 'linux'],
					description: 'Only apps that run on this operating system.',
				},
				maxPrice: {
					description:
						'Highest price in whole currency units, e.g. `10`, or `free` for free apps only.',
					anyOf: [
						{ type: 'string', enum: ['free'] },
						{ type: 'number', nullable: true, minimum: 0, maximum: 1000 },
						{ nullable: true },
					],
				},
				supportedLanguage: {
					type: 'string',
					description:
						'Only apps with this language supported, as a short code such as `de`.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the prices are shown for, as an ISO 3166-1 alpha-2 code. Default: `US`.',
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Results per page, 1 to 100. Default: 25.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				country: { type: 'string' },
				total: { type: 'integer' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							type: {
								type: 'string',
								enum: ['app', 'package', 'bundle'],
								description:
									'`app` for apps and games; `package` and `bundle` for sold sets.',
							},
							name: { type: 'string' },
							url: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							releaseDateText: { type: 'string', nullable: true },
							platforms: {
								type: 'object',
								properties: {
									windows: { type: 'boolean' },
									mac: { type: 'boolean' },
									linux: { type: 'boolean' },
								},
							},
							reviews: {
								$ref: 'steam.Review',
								nullable: true,
								description:
									'User review summary; null when the app has none. Counts reviews in the requested language.',
							},
							isFree: { type: 'boolean' },
							price: { $ref: 'steam.Price', nullable: true },
							tagIds: { type: 'array', items: { type: 'integer' } },
						},
					},
				},
				page: { $ref: 'steam.Page' },
			},
		},
	}),
	'steam.searchMarketItems': () => ({
		vendorId: 'steam.market.items.search',
		method: 'GET',
		path: '/v1/steam/market/items',
		fields: [
			['query', 'query', 'query'],
			['appId', 'query', 'appId'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Words to search item names for, e.g. `ak-47`.',
				},
				appId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Only items of this app, e.g. `730` for Counter-Strike 2.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				total: { type: 'integer' },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							hashName: { type: 'string' },
							appId: { type: 'integer', nullable: true },
							appName: { type: 'string', nullable: true },
							listings: { type: 'integer' },
							lowestPriceCents: {
								type: 'integer',
								nullable: true,
								description:
									'Lowest sell price in hundredths of the wallet currency unit (divide by 100).',
							},
							lowestPrice: { type: 'string', nullable: true },
							iconUrl: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
							tradable: { type: 'boolean', nullable: true },
						},
					},
				},
				page: { $ref: 'steam.Page' },
			},
		},
	}),
	'steam.suggestApps': () => ({
		vendorId: 'steam.apps.suggest',
		method: 'GET',
		path: '/v1/steam/apps/suggest',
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
					maxLength: 200,
					description: 'Words to look up, e.g. `portal`.',
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the prices are shown for, as an ISO 3166-1 alpha-2 code. Default: `US`.',
				},
				language: {
					type: 'string',
					description:
						'Language of the text: a Steam language name or short code such as `german` or `de`. Default: `en`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				country: { type: 'string' },
				results: {
					type: 'array',
					description:
						"Up to ten best matches, as Steam's search box suggests them.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							type: { type: 'string', enum: ['app', 'package', 'bundle'] },
							name: { type: 'string' },
							url: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							price: {
								$ref: 'steam.Price',
								nullable: true,
								description:
									'Price in the requested country; null when the item has none.',
							},
							metascore: { type: 'integer', nullable: true },
							platforms: {
								type: 'object',
								properties: {
									windows: { type: 'boolean' },
									mac: { type: 'boolean' },
									linux: { type: 'boolean' },
								},
							},
							controllerSupport: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
};
export const steamDefinitions: Record<string, () => unknown> = {
	'steam.Apps': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			type: {
				type: 'string',
				enum: [
					'game',
					'dlc',
					'demo',
					'software',
					'video',
					'music',
					'hardware',
					'mod',
					'series',
					'advertising',
					'unknown',
				],
			},
			name: { type: 'string', nullable: true },
			url: { type: 'string' },
			isFree: { type: 'boolean', nullable: true },
			releaseDate: {
				type: 'string',
				nullable: true,
				description:
					'Release date as an ISO 8601 UTC timestamp, or null when unknown or not announced.',
			},
			comingSoon: { type: 'boolean', nullable: true },
			developers: { type: 'array', items: { type: 'string' } },
			publishers: { type: 'array', items: { type: 'string' } },
			tagIds: {
				type: 'array',
				description:
					'User tag ids, most voted first. Names are in the tags endpoint.',
				items: { type: 'integer' },
			},
			reviews: {
				$ref: 'steam.Review',
				nullable: true,
				description:
					'User review summary; null when there is none. Counts Steam purchases only.',
			},
			price: {
				$ref: 'steam.Price',
				nullable: true,
				description:
					'Price in the requested country; null for free apps and apps without a price.',
			},
			imageUrl: { type: 'string', nullable: true },
		},
	}),
	'steam.Image': () => ({
		type: 'object',
		properties: {
			header: { type: 'string', nullable: true },
			capsule: { type: 'string', nullable: true },
			background: { type: 'string', nullable: true },
			library: { type: 'string', nullable: true },
			libraryHero: { type: 'string', nullable: true },
		},
	}),
	'steam.Language': () => ({
		type: 'object',
		properties: {
			language: { type: 'string' },
			code: { type: 'string', nullable: true },
			interface: { type: 'boolean' },
			fullAudio: { type: 'boolean' },
			subtitles: { type: 'boolean' },
		},
	}),
	'steam.Page': () => ({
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
	'steam.Page2': () => ({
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
	'steam.Period': () => ({
		type: 'object',
		properties: {
			date: { type: 'string' },
			positive: { type: 'integer' },
			negative: {
				type: 'integer',
				description:
					"Reviews that don't recommend the app, written in the period.",
			},
		},
	}),
	'steam.Platform': () => ({
		type: 'object',
		properties: {
			windows: { type: 'boolean' },
			mac: { type: 'boolean' },
			linux: { type: 'boolean' },
			vr: { type: 'boolean' },
			steamDeck: {
				type: 'string',
				nullable: true,
				enum: ['unknown', 'unsupported', 'playable', 'verified', null],
			},
			steamOs: {
				type: 'string',
				nullable: true,
				enum: ['unknown', 'unsupported', 'playable', 'verified', null],
			},
			steamMachine: {
				type: 'string',
				nullable: true,
				enum: ['unknown', 'unsupported', 'playable', 'verified', null],
			},
			steamFrame: {
				type: 'string',
				nullable: true,
				enum: ['unknown', 'unsupported', 'playable', 'verified', null],
			},
		},
	}),
	'steam.Price': () => ({
		type: 'object',
		properties: {
			currency: { type: 'string', nullable: true },
			initial: {
				type: 'integer',
				nullable: true,
				description:
					'Price before any discount, in hundredths of the currency unit (divide by 100, also for yen and won). Null when only the discounted price is available and the currency could not be determined.',
			},
			final: {
				type: 'integer',
				nullable: true,
				description:
					'Price to pay now, in hundredths of the currency unit (divide by 100, also for yen and won).',
			},
			discountPercent: { type: 'integer' },
			initialFormatted: {
				type: 'string',
				nullable: true,
				description:
					'Price before discount as text, e.g. `$19.99`; null when there is no discount or no formatted price is available, as on suggestions and featured items.',
			},
			finalFormatted: {
				type: 'string',
				nullable: true,
				description:
					'Price now as text, e.g. `$9.99`; null when no formatted price is available, as on suggestions and featured items.',
			},
		},
	}),
	'steam.PurchaseOption': () => ({
		type: 'object',
		properties: {
			packageId: { type: 'integer', nullable: true },
			bundleId: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			price: { $ref: 'steam.Price' },
			canGift: { type: 'boolean' },
		},
	}),
	'steam.Review': () => ({
		type: 'object',
		properties: {
			count: {
				type: 'integer',
				description:
					'Number of reviews this summary counts. App and batch records count Steam purchases only; search rows count reviews in the requested language. Use the review summary endpoint with `purchase=all` for every purchase type.',
			},
			percentPositive: { type: 'integer', nullable: true },
			score: {
				type: 'integer',
				nullable: true,
				description:
					"Steam's review score, 0 (none) to 9 (overwhelmingly positive).",
			},
			label: { type: 'string', nullable: true },
		},
	}),
	'steam.Screenshot': () => ({
		type: 'object',
		properties: {
			thumbnailUrl: { type: 'string', nullable: true },
			url: { type: 'string' },
			mature: {
				type: 'boolean',
				description:
					'Whether Steam hides the screenshot behind a mature-content gate.',
			},
		},
	}),
	'steam.Special': () => ({
		type: 'object',
		properties: {
			type: {
				type: 'string',
				enum: ['app', 'package', 'bundle'],
				description:
					'What `id` is: an app, a package or a bundle. Bundles sell several apps together and have their own store URL.',
			},
			id: { type: 'integer' },
			name: { type: 'string' },
			url: { type: 'string' },
			imageUrl: { type: 'string', nullable: true },
			capsuleUrl: { type: 'string', nullable: true },
			discounted: { type: 'boolean' },
			price: {
				$ref: 'steam.Price',
				nullable: true,
				description:
					'Price; null when the app has no price (free or not out yet).',
			},
			discountEndsAt: { type: 'string', nullable: true },
			platforms: {
				type: 'object',
				properties: {
					windows: { type: 'boolean' },
					mac: { type: 'boolean' },
					linux: { type: 'boolean' },
				},
			},
			controllerSupport: { type: 'string', nullable: true },
		},
	}),
	'steam.Tags': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: {
				type: 'string',
				nullable: true,
				description:
					'Tag name in the requested language; null when the tag names are not available.',
			},
			votes: { type: 'integer' },
		},
	}),
	'steam.Trailer': () => ({
		type: 'object',
		properties: {
			name: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			mp4Url: {
				type: 'string',
				nullable: true,
				description:
					'Short silent MP4 preview, not the full trailer; null when there is no preview.',
			},
			webmUrl: {
				type: 'string',
				nullable: true,
				description:
					'Short silent WebM preview, not the full trailer; null when there is no preview.',
			},
			hlsUrl: { type: 'string', nullable: true },
			dashUrl: { type: 'string', nullable: true },
			dashAv1Url: { type: 'string', nullable: true },
			highlight: { type: 'boolean' },
		},
	}),
};
