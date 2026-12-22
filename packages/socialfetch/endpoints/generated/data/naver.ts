// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const naverOperations: Record<string, () => unknown> = {
	'naver.checkAdultTerm': () => ({
		vendorId: 'naver.search.adult.get',
		method: 'GET',
		path: '/v1/naver/search/adult',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				isAdult: {
					type: 'boolean',
					description:
						'Whether Naver treats the words as adult-only (성인 검색어) and hides results from visitors who have not verified their age.',
				},
			},
		},
	}),
	'naver.checkTypo': () => ({
		vendorId: 'naver.search.typo.get',
		method: 'GET',
		path: '/v1/naver/search/typo',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				corrected: { type: 'boolean' },
				correctedQuery: {
					type: 'string',
					nullable: true,
					description:
						'What Naver searched for instead, e.g. `아이폰` for `dkdlvhs` (Korean typed on an English keyboard); null when it kept the words.',
				},
			},
		},
	}),
	'naver.getBlog': () => ({
		vendorId: 'naver.blog.get',
		method: 'GET',
		path: '/v1/naver/blogs/{blogId}',
		fields: [['blogId', 'path', 'blogId']],
		input: {
			type: 'object',
			properties: {
				blogId: {
					anyOf: [
						{ type: 'string', pattern: '^[A-Za-z0-9][A-Za-z0-9_-]{1,49}$' },
						{ type: 'integer' },
					],
					description:
						'The blog id, as in `blog.naver.com/<id>`, e.g. `bit024`. A blog URL is accepted too.',
				},
			},
			required: ['blogId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				blog: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						lastPublishedAt: { type: 'string', nullable: true },
						visitorsTotalRecent: {
							type: 'integer',
							nullable: true,
							description:
								'Visitors over the days in `visitors`; null when the counter is hidden.',
						},
						visitors: {
							type: 'array',
							description:
								'Daily visitors for the last five days, oldest first, today last (today is partial). Empty when the owner hides the counter.',
							items: {
								type: 'object',
								properties: {
									date: { type: 'string' },
									visitors: { type: 'integer' },
								},
							},
						},
						recentPosts: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									postId: { type: 'string' },
									title: { type: 'string' },
									url: { type: 'string' },
									category: { type: 'string', nullable: true },
									tags: { type: 'array', items: { type: 'string' } },
									summary: {
										type: 'string',
										nullable: true,
										description:
											'The opening of the post as plain text, up to about 200 characters.',
									},
									thumbnailUrl: { type: 'string', nullable: true },
									publishedAt: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'naver.getPlace': () => ({
		vendorId: 'naver.place.get',
		method: 'GET',
		path: '/v1/naver/places/{placeId}',
		fields: [['placeId', 'path', 'placeId']],
		input: {
			type: 'object',
			properties: {
				placeId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{3,15}$' },
						{ type: 'integer' },
					],
					description:
						'The place id, as in `map.naver.com/p/entry/place/<id>` or `m.place.naver.com/restaurant/<id>`, e.g. `1195271893`. A place URL is accepted too.',
				},
			},
			required: ['placeId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				place: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						category: { type: 'string', nullable: true },
						categoryCodes: { type: 'array', items: { type: 'string' } },
						businessType: {
							type: 'string',
							nullable: true,
							description:
								"Naver's business type in the page path, e.g. `restaurant`, `hospital`, `place`.",
						},
						description: { type: 'string', nullable: true },
						address: { type: 'string', nullable: true },
						roadAddress: { type: 'string', nullable: true },
						directions: { type: 'string', nullable: true },
						phone: { type: 'string', nullable: true },
						isVirtualPhone: { type: 'boolean', nullable: true },
						coordinates: {
							type: 'object',
							nullable: true,
							properties: {
								latitude: { type: 'number' },
								longitude: { type: 'number' },
							},
						},
						conveniences: { type: 'array', items: { type: 'string' } },
						facilities: { type: 'array', items: { type: 'string' } },
						keywords: { type: 'array', items: { type: 'string' } },
						homepages: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									type: { type: 'string', nullable: true },
								},
							},
						},
						hours: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									day: { type: 'string' },
									open: { type: 'string', nullable: true },
									close: { type: 'string', nullable: true },
									breaks: { type: 'array', items: { type: 'string' } },
									lastOrder: { type: 'string', nullable: true },
									note: { type: 'string', nullable: true },
								},
							},
						},
						status: { type: 'string', nullable: true },
						statusNote: { type: 'string', nullable: true },
						rating: { type: 'number', nullable: true },
						visitorReviewCount: { type: 'integer', nullable: true },
						blogReviewCount: { type: 'integer', nullable: true },
						imageCount: { type: 'integer', nullable: true },
						imageUrls: { type: 'array', items: { type: 'string' } },
						menuImageUrls: { type: 'array', items: { type: 'string' } },
						menu: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									price: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									isRecommended: { type: 'boolean' },
								},
							},
						},
						reviewThemes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						reviewKeywords: {
							type: 'array',
							description:
								'The phrases visitors vote for (`음식이 맛있어요`), most voted first.',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						blogReviews: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									authorName: { type: 'string', nullable: true },
									source: { type: 'string', nullable: true },
									excerpt: { type: 'string', nullable: true },
								},
							},
						},
						bookingUrl: { type: 'string', nullable: true },
						microReviews: { type: 'array', items: { type: 'string' } },
						url: { type: 'string' },
					},
				},
			},
		},
	}),
	'naver.getPlaceRank': () => ({
		vendorId: 'naver.place.rank.get',
		method: 'GET',
		path: '/v1/naver/places/{placeId}/rank',
		fields: [
			['placeId', 'path', 'placeId'],
			['query', 'query', 'query', 'comma'],
			['depth', 'query', 'depth'],
			['list', 'query', 'list'],
			['latitude', 'query', 'latitude'],
			['longitude', 'query', 'longitude'],
		],
		input: {
			type: 'object',
			properties: {
				placeId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{3,15}$' },
						{ type: 'integer' },
					],
					description:
						'The place id, as in `map.naver.com/p/entry/place/<id>` or `m.place.naver.com/restaurant/<id>`, e.g. `1195271893`. A place URL is accepted too.',
				},
				query: {
					type: 'array',
					minItems: 1,
					maxItems: 5,
					description:
						'Keywords to check, comma-separated, up to 5, e.g. `제주 족발,연동 맛집`.',
					items: { type: 'string', minLength: 1, maxLength: 200 },
				},
				depth: {
					type: 'integer',
					minimum: 50,
					maximum: 300,
					default: 100,
					description: 'How far down each list to look, 50 to 300 places.',
				},
				list: {
					type: 'string',
					enum: ['mobile', 'desktop'],
					description:
						'Which Naver Map list to rank in. `mobile` (the default): the list the Naver Map app shows. `desktop`: the list desktop Naver Map (map.naver.com) shows. They often agree, but restaurant searches such as `맛집` are ordered differently on desktop.',
				},
				latitude: {
					type: 'number',
					minimum: 33,
					maximum: 39,
					description:
						'Latitude of the map centre the search is run from, inside South Korea. Default: Seoul City Hall (37.5666103). Naver Map ranks places partly by distance from it.',
				},
				longitude: {
					type: 'number',
					minimum: 124,
					maximum: 132,
					description:
						'Longitude of the map centre, inside South Korea. Default: Seoul City Hall (126.9783882).',
				},
			},
			required: ['placeId', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				placeId: { type: 'string' },
				placeName: {
					type: 'string',
					nullable: true,
					description:
						"The place's name, taken from a list it appears in; null when it ranks nowhere.",
				},
				coordinates: {
					type: 'object',
					properties: {
						latitude: { type: 'number' },
						longitude: { type: 'number' },
					},
				},
				list: {
					type: 'string',
					enum: ['mobile', 'desktop'],
					description:
						'Which Naver Map list to rank in. `mobile` (the default): the list the Naver Map app shows. `desktop`: the list desktop Naver Map (map.naver.com) shows.',
				},
				keywords: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							query: { type: 'string' },
							status: {
								type: 'string',
								enum: ['ranked', 'not_ranked', 'unavailable'],
								description:
									'`ranked`: the place is in the list at `rank`. `not_ranked`: it is not in the first `scanned` places. `unavailable`: Naver did not answer for this keyword this time; the other keywords are complete.',
							},
							rank: {
								type: 'integer',
								nullable: true,
								description:
									"The place's position in Naver Map's list, from 1; null when not ranked.",
							},
							total: { type: 'integer', nullable: true },
							scanned: { type: 'integer' },
						},
					},
				},
			},
		},
	}),
	'naver.getSearchBrief': () => ({
		vendorId: 'naver.search.brief.get',
		method: 'GET',
		path: '/v1/naver/search/brief',
		fields: [
			['query', 'query', 'query'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 10,
					default: 5,
					description: 'Results to keep from each source, 1 to 10.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				sections: {
					type: 'object',
					properties: {
						blogs: {
							type: 'string',
							enum: ['included', 'unavailable'],
							description:
								'`included`: the section is complete. `unavailable`: Naver did not answer for it this time, so it is empty; the other sections are complete.',
						},
						news: {
							type: 'string',
							enum: ['included', 'unavailable'],
							description:
								'`included`: the section is complete. `unavailable`: Naver did not answer for it this time, so it is empty; the other sections are complete.',
						},
						cafes: {
							type: 'string',
							enum: ['included', 'unavailable'],
							description:
								'`included`: the section is complete. `unavailable`: Naver did not answer for it this time, so it is empty; the other sections are complete.',
						},
						kin: {
							type: 'string',
							enum: ['included', 'unavailable'],
							description:
								'`included`: the section is complete. `unavailable`: Naver did not answer for it this time, so it is empty; the other sections are complete.',
						},
						web: {
							type: 'string',
							enum: ['included', 'unavailable'],
							description:
								'`included`: the section is complete. `unavailable`: Naver did not answer for it this time, so it is empty; the other sections are complete.',
						},
					},
				},
				blogs: { type: 'array', items: { $ref: 'naver.Blog' } },
				news: { type: 'array', items: { $ref: 'naver.News' } },
				cafes: { type: 'array', items: { $ref: 'naver.Cafe' } },
				kin: { type: 'array', items: { $ref: 'naver.Kin' } },
				web: { type: 'array', items: { $ref: 'naver.Web' } },
				newestAt: {
					type: 'string',
					nullable: true,
					description:
						'The most recent publication time across the dated results, ISO 8601.',
				},
			},
		},
	}),
	'naver.getSearchTrend': () => ({
		vendorId: 'naver.trends.search.get',
		method: 'GET',
		path: '/v1/naver/trends/search',
		fields: [
			['query', 'query', 'query', 'comma'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['timeUnit', 'query', 'timeUnit'],
			['device', 'query', 'device'],
			['gender', 'query', 'gender'],
			['ages', 'query', 'ages', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'array',
					minItems: 1,
					maxItems: 5,
					description:
						'Search terms to compare, comma-separated, up to 5, e.g. `아이폰,갤럭시`.',
					items: { type: 'string', minLength: 1, maxLength: 200 },
				},
				startDate: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description:
						'First day, `YYYY-MM-DD`. Default: one year before `endDate`.',
				},
				endDate: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description: 'Last day, `YYYY-MM-DD`. Default: yesterday in Korea.',
				},
				timeUnit: {
					type: 'string',
					enum: ['date', 'week', 'month'],
					default: 'week',
					description: 'One point per `date` (day), `week` or `month`.',
				},
				device: {
					type: 'string',
					enum: ['pc', 'mobile'],
					description:
						'Only searches or clicks from this device. Default: both.',
				},
				gender: {
					type: 'string',
					enum: ['female', 'male'],
					description: 'Only this gender. Default: both.',
				},
				ages: {
					type: 'array',
					minItems: 1,
					maxItems: 11,
					description:
						'Only these age groups, comma-separated: `0-12`, `13-18`, `19-24`, `25-29`, `30-34`, `35-39`, `40-44`, `45-49`, `50-54`, `55-59`, `60+`. Default: every age.',
					items: {
						type: 'string',
						enum: [
							'0-12',
							'13-18',
							'19-24',
							'25-29',
							'30-34',
							'35-39',
							'40-44',
							'45-49',
							'50-54',
							'55-59',
							'60+',
						],
					},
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
						'`no_data` when Naver has no search volume for any of the terms.',
				},
				startDate: {
					type: 'string',
					description:
						"First day the points cover, `YYYY-MM-DD`. For a weekly or monthly search trend this is the first day of the month the requested start falls in: Naver counts those from the month's start.",
				},
				endDate: { type: 'string' },
				timeUnit: { type: 'string', enum: ['date', 'week', 'month'] },
				series: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							query: { type: 'string' },
							points: {
								type: 'array',
								description:
									'The series, oldest first; periods with no data are left out.',
								items: { $ref: 'naver.Point' },
							},
						},
					},
				},
			},
		},
	}),
	'naver.getShoppingCategoryTrend': () => ({
		vendorId: 'naver.trends.shopping_category.get',
		method: 'GET',
		path: '/v1/naver/trends/shopping-category',
		fields: [
			['category', 'query', 'category'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['timeUnit', 'query', 'timeUnit'],
			['device', 'query', 'device'],
			['gender', 'query', 'gender'],
			['ages', 'query', 'ages', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					pattern: '^[0-9]{8}$',
					description:
						'Naver Shopping category id, e.g. `50000000` (패션의류). List them with the shopping categories endpoint.',
				},
				startDate: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description:
						'First day, `YYYY-MM-DD`. Default: one year before `endDate`.',
				},
				endDate: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description: 'Last day, `YYYY-MM-DD`. Default: yesterday in Korea.',
				},
				timeUnit: {
					type: 'string',
					enum: ['date', 'week', 'month'],
					default: 'week',
					description: 'One point per `date` (day), `week` or `month`.',
				},
				device: {
					type: 'string',
					enum: ['pc', 'mobile'],
					description:
						'Only searches or clicks from this device. Default: both.',
				},
				gender: {
					type: 'string',
					enum: ['female', 'male'],
					description: 'Only this gender. Default: both.',
				},
				ages: {
					type: 'array',
					minItems: 1,
					maxItems: 6,
					description:
						'Only these age groups, comma-separated: `10s`, `20s`, `30s`, `40s`, `50s`, `60s`. Default: every age.',
					items: {
						type: 'string',
						enum: ['10s', '20s', '30s', '40s', '50s', '60s'],
					},
				},
			},
			required: ['category'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'no_data'],
					description:
						'`not_found` for an unknown category id; `no_data` when the category had no clicks in the period.',
				},
				category: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						path: { type: 'string', nullable: true },
					},
				},
				startDate: {
					type: 'string',
					description:
						"First day the points cover, `YYYY-MM-DD`. For a weekly or monthly search trend this is the first day of the month the requested start falls in: Naver counts those from the month's start.",
				},
				endDate: { type: 'string' },
				timeUnit: { type: 'string', enum: ['date', 'week', 'month'] },
				points: { type: 'array', items: { $ref: 'naver.Point' } },
			},
		},
	}),
	'naver.getShoppingKeywordTrend': () => ({
		vendorId: 'naver.trends.shopping_keywords.get',
		method: 'GET',
		path: '/v1/naver/trends/shopping-keywords',
		fields: [
			['category', 'query', 'category'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['timeUnit', 'query', 'timeUnit'],
			['device', 'query', 'device'],
			['gender', 'query', 'gender'],
			['ages', 'query', 'ages', 'comma'],
			['query', 'query', 'query', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					pattern: '^[0-9]{8}$',
					description:
						'Naver Shopping category id, e.g. `50000000` (패션의류). List them with the shopping categories endpoint.',
				},
				startDate: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description:
						'First day, `YYYY-MM-DD`. Default: one year before `endDate`.',
				},
				endDate: {
					type: 'string',
					pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
					description: 'Last day, `YYYY-MM-DD`. Default: yesterday in Korea.',
				},
				timeUnit: {
					type: 'string',
					enum: ['date', 'week', 'month'],
					default: 'week',
					description: 'One point per `date` (day), `week` or `month`.',
				},
				device: {
					type: 'string',
					enum: ['pc', 'mobile'],
					description:
						'Only searches or clicks from this device. Default: both.',
				},
				gender: {
					type: 'string',
					enum: ['female', 'male'],
					description: 'Only this gender. Default: both.',
				},
				ages: {
					type: 'array',
					minItems: 1,
					maxItems: 6,
					description:
						'Only these age groups, comma-separated: `10s`, `20s`, `30s`, `40s`, `50s`, `60s`. Default: every age.',
					items: {
						type: 'string',
						enum: ['10s', '20s', '30s', '40s', '50s', '60s'],
					},
				},
				query: {
					type: 'array',
					minItems: 1,
					maxItems: 5,
					description:
						'Shopping keywords to compare inside the category, comma-separated, up to 5, e.g. `원피스,코트`.',
					items: { type: 'string', minLength: 1, maxLength: 200 },
				},
			},
			required: ['category', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'no_data'],
					description:
						'`not_found` for an unknown category id; `no_data` when none of the keywords had clicks in the period.',
				},
				category: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						path: { type: 'string', nullable: true },
					},
				},
				startDate: {
					type: 'string',
					description:
						"First day the points cover, `YYYY-MM-DD`. For a weekly or monthly search trend this is the first day of the month the requested start falls in: Naver counts those from the month's start.",
				},
				endDate: { type: 'string' },
				timeUnit: { type: 'string', enum: ['date', 'week', 'month'] },
				series: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							query: { type: 'string' },
							points: {
								type: 'array',
								description:
									'The series, oldest first. Every keyword in the answer has the same periods, with null where it had no clicks; a period no keyword had clicks in is left out.',
								items: {
									type: 'object',
									properties: {
										date: {
											type: 'string',
											description:
												"Start of the period, `YYYY-MM-DD` (the day, the week's Monday, or the month's first day).",
										},
										value: {
											type: 'number',
											nullable: true,
											description:
												'Relative interest, 0 to 100: 100 is the highest point across every keyword in this answer. Null when the keyword had no clicks in a period another keyword had.',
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
	'naver.listBlogPosts': () => ({
		vendorId: 'naver.blog.posts.list',
		method: 'GET',
		path: '/v1/naver/blogs/{blogId}/posts',
		fields: [
			['blogId', 'path', 'blogId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['categoryId', 'query', 'categoryId'],
		],
		input: {
			type: 'object',
			properties: {
				blogId: {
					anyOf: [
						{ type: 'string', pattern: '^[A-Za-z0-9][A-Za-z0-9_-]{1,49}$' },
						{ type: 'integer' },
					],
					description:
						'The blog id, as in `blog.naver.com/<id>`, e.g. `bit024`. A blog URL is accepted too.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					default: 1,
					description: 'Page number, from 1.',
				},
				limit: {
					type: 'integer',
					minimum: 5,
					maximum: 30,
					default: 30,
					description: 'Posts per page, 5 to 30.',
				},
				categoryId: {
					anyOf: [
						{
							type: 'integer',
							nullable: true,
							minimum: 0,
							maximum: 10000000,
							default: 0,
						},
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						"Only posts in this blog category (the `categoryNo` in the blog's links); 0, the default, is every category.",
				},
			},
			required: ['blogId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				blogId: { type: 'string' },
				total: { type: 'integer', nullable: true },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							postId: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string' },
							categoryId: { type: 'integer', nullable: true },
							parentCategoryId: { type: 'integer', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
							},
							publishedText: {
								type: 'string',
								nullable: true,
								description:
									'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
							},
							isPublic: {
								type: 'boolean',
								description:
									'Whether the post is open to everyone; `false` for a post Naver lists by title only.',
							},
						},
					},
				},
				page: { $ref: 'naver.Page' },
			},
		},
	}),
	'naver.listPlaceReviews': () => ({
		vendorId: 'naver.place.reviews.list',
		method: 'GET',
		path: '/v1/naver/places/{placeId}/reviews',
		fields: [
			['placeId', 'path', 'placeId'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['sort', 'query', 'sort'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				placeId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{3,15}$' },
						{ type: 'integer' },
					],
					description:
						'The place id, as in `map.naver.com/p/entry/place/<id>` or `m.place.naver.com/restaurant/<id>`, e.g. `1195271893`. A place URL is accepted too.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the same `sort`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Reviews per page, 1 to 50.',
				},
				sort: {
					type: 'string',
					enum: ['recent', 'relevance'],
					default: 'recent',
					description:
						"`recent` (newest first, the default) or `relevance` (Naver's order).",
				},
				labels: {
					type: 'boolean',
					default: true,
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['placeId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				placeId: { type: 'string' },
				rating: { type: 'number', nullable: true },
				total: { type: 'integer', nullable: true },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							rating: { type: 'number', nullable: true },
							body: { type: 'string', nullable: true },
							author: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									nickname: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									profileUrl: { type: 'string', nullable: true },
									reviewCount: { type: 'integer', nullable: true },
									photoCount: { type: 'integer', nullable: true },
									averageRating: { type: 'number', nullable: true },
								},
							},
							visitedOn: { type: 'string', nullable: true },
							createdOn: { type: 'string', nullable: true },
							visitedText: { type: 'string', nullable: true },
							visitCount: { type: 'integer', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							verification: {
								type: 'string',
								nullable: true,
								description:
									'How the visit was verified, e.g. `영수증` (receipt) or `예약` (booking).',
							},
							orderedItem: { type: 'string', nullable: true },
							keywords: { type: 'array', items: { type: 'string' } },
							mediaUrls: { type: 'array', items: { type: 'string' } },
							reply: {
								type: 'object',
								nullable: true,
								properties: {
									body: { type: 'string', nullable: true },
									repliedOn: { type: 'string', nullable: true },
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
						hasMore: { type: 'boolean' },
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass in the next request when more pages exist; null on the last page.',
						},
					},
				},
			},
		},
	}),
	'naver.listShoppingCategories': () => ({
		vendorId: 'naver.trends.shopping_categories.list',
		method: 'GET',
		path: '/v1/naver/trends/shopping-categories',
		fields: [['parent', 'query', 'parent']],
		input: {
			type: 'object',
			properties: {
				parent: {
					type: 'string',
					pattern: '^(0|[0-9]{8})$',
					default: '0',
					description:
						'List the subcategories of this category; `0`, the default, lists the top level.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				parent: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						path: { type: 'string', nullable: true },
					},
				},
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							path: { type: 'string', nullable: true },
							hasChildren: { type: 'boolean' },
						},
					},
				},
			},
		},
	}),
	'naver.searchBlogs': () => ({
		vendorId: 'naver.search.blogs.list',
		method: 'GET',
		path: '/v1/naver/search/blogs',
		fields: [
			['query', 'query', 'query'],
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
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					default: 1,
					description:
						'Page number, from 1. Naver serves at most 30 pages of a search.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'date'],
					default: 'relevance',
					description:
						"`relevance` (Naver's default order) or `date` (newest first).",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				sort: { type: 'string', enum: ['relevance', 'date'] },
				posts: { type: 'array', items: { $ref: 'naver.Blog' } },
				ads: {
					type: 'array',
					description:
						"Paid ads Naver showed among this page's posts, in page order. Usually empty for non-commercial words.",
					items: {
						type: 'object',
						description:
							'A paid ad (파워컨텐츠) Naver mixes into the blog results. `blogId` and `postId` are null: Naver shows the post only behind its ad link.',
						properties: {
							rank: {
								type: 'integer',
								description:
									"Position among this page's ad slots, from 1. Naver can show the same ad in more than one slot.",
							},
							title: { type: 'string' },
							url: {
								type: 'string',
								description:
									"Naver's ad click link, which leads to the advertiser's post.",
							},
							blogId: { type: 'string', nullable: true },
							postId: { type: 'string', nullable: true },
							snippet: { type: 'string', nullable: true },
							blogName: { type: 'string', nullable: true },
							blogUrl: { type: 'string', nullable: true },
							blogImageUrl: { type: 'string', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
							},
							publishedText: {
								type: 'string',
								nullable: true,
								description:
									'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
							},
							imageUrls: { type: 'array', items: { type: 'string' } },
							imageCount: { type: 'integer', nullable: true },
							isAd: {
								type: 'boolean',
								description:
									'Whether the result is a paid ad: always `false` in `posts`, `true` in `ads`.',
							},
							afterPostRank: {
								type: 'integer',
								description:
									'Rank of the last post above the ad on the page; 0 when the ad comes before the first post of page 1.',
							},
						},
					},
				},
				page: { $ref: 'naver.Page' },
			},
		},
	}),
	'naver.searchCafes': () => ({
		vendorId: 'naver.search.cafes.list',
		method: 'GET',
		path: '/v1/naver/search/cafes',
		fields: [
			['query', 'query', 'query'],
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
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					default: 1,
					description:
						'Page number, from 1. Naver serves at most 30 pages of a search.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'date'],
					default: 'relevance',
					description:
						"`relevance` (Naver's default order) or `date` (newest first).",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				sort: { type: 'string', enum: ['relevance', 'date'] },
				articles: { type: 'array', items: { $ref: 'naver.Cafe' } },
				page: { $ref: 'naver.Page' },
			},
		},
	}),
	'naver.searchEncyclopedia': () => ({
		vendorId: 'naver.search.encyclopedia.list',
		method: 'GET',
		path: '/v1/naver/search/encyclopedia',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							id: {
								type: 'string',
								description:
									"The entry's id, the last part of its URL, e.g. `1ys3nI3eT9u0G4NTirfz0Z`.",
							},
							title: { type: 'string' },
							url: { type: 'string' },
							otherTitles: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										language: { type: 'string', nullable: true },
										text: { type: 'string' },
									},
								},
							},
							summary: { type: 'string', nullable: true },
							category: { type: 'string', nullable: true },
							source: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
							contentType: {
								type: 'string',
								nullable: true,
								description:
									"Naver's kind of entry, e.g. `skb` (dictionary entry), `doc`, `magazine` or `long_form_video`.",
							},
							videoDuration: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							likeCount: { type: 'integer', nullable: true },
						},
					},
				},
				hasMore: {
					type: 'boolean',
					description:
						'Whether Naver has more entries than these. Only the first 30 can be fetched: Naver loads the rest only in its own page.',
				},
			},
		},
	}),
	'naver.searchImages': () => ({
		vendorId: 'naver.search.images.list',
		method: 'GET',
		path: '/v1/naver/search/images',
		fields: [
			['query', 'query', 'query'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					default: 1,
					description:
						'Page number, from 1. Naver serves at most 30 pages of a search.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				images: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							imageUrl: { type: 'string' },
							thumbnailUrl: { type: 'string', nullable: true },
							pageUrl: { type: 'string', nullable: true },
							sourceName: { type: 'string', nullable: true },
							sourceDomain: { type: 'string', nullable: true },
							section: {
								type: 'string',
								nullable: true,
								description:
									"Naver's section for the source, e.g. `blog`, `news`, `cafe`, `web`.",
							},
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
							isGif: { type: 'boolean' },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
							},
							publishedText: {
								type: 'string',
								nullable: true,
								description:
									'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
							},
						},
					},
				},
				page: { $ref: 'naver.Page' },
			},
		},
	}),
	'naver.searchKin': () => ({
		vendorId: 'naver.search.kin.list',
		method: 'GET',
		path: '/v1/naver/search/kin',
		fields: [
			['query', 'query', 'query'],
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
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					default: 1,
					description:
						'Page number, from 1. Naver serves at most 30 pages of a search.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'date'],
					default: 'relevance',
					description:
						"`relevance` (Naver's default order) or `date` (newest first).",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				sort: { type: 'string', enum: ['relevance', 'date'] },
				questions: { type: 'array', items: { $ref: 'naver.Kin' } },
				page: { $ref: 'naver.Page' },
			},
		},
	}),
	'naver.searchNews': () => ({
		vendorId: 'naver.search.news.list',
		method: 'GET',
		path: '/v1/naver/search/news',
		fields: [
			['query', 'query', 'query'],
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
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					default: 1,
					description:
						'Page number, from 1. Naver serves at most 30 pages of a search.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'date'],
					default: 'relevance',
					description:
						"`relevance` (Naver's default order) or `date` (newest first).",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				sort: { type: 'string', enum: ['relevance', 'date'] },
				articles: { type: 'array', items: { $ref: 'naver.News' } },
				page: { $ref: 'naver.Page' },
			},
		},
	}),
	'naver.searchPlaces': () => ({
		vendorId: 'naver.search.places.list',
		method: 'GET',
		path: '/v1/naver/search/places',
		fields: [
			['query', 'query', 'query'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['latitude', 'query', 'latitude'],
			['longitude', 'query', 'longitude'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 300,
					default: 1,
					description: 'Page number, from 1.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 50,
					description: 'Places per page, 1 to 50.',
				},
				latitude: {
					type: 'number',
					minimum: 33,
					maximum: 39,
					description:
						'Latitude of the map centre the search is run from, inside South Korea. Default: Seoul City Hall (37.5666103). Naver Map ranks places partly by distance from it.',
				},
				longitude: {
					type: 'number',
					minimum: 124,
					maximum: 132,
					description:
						'Longitude of the map centre, inside South Korea. Default: Seoul City Hall (126.9783882).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				total: { type: 'integer', nullable: true },
				places: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							id: { type: 'string' },
							name: { type: 'string' },
							category: { type: 'string', nullable: true },
							businessType: {
								type: 'string',
								nullable: true,
								description:
									"Naver's business type, e.g. `restaurant`, `hospital`, `place`.",
							},
							address: { type: 'string', nullable: true },
							roadAddress: { type: 'string', nullable: true },
							fullAddress: { type: 'string', nullable: true },
							phone: { type: 'string', nullable: true },
							virtualPhone: {
								type: 'string',
								nullable: true,
								description:
									"Naver's forwarding number (`0507-...`), when the place uses one.",
							},
							coordinates: {
								type: 'object',
								nullable: true,
								properties: {
									latitude: { type: 'number' },
									longitude: { type: 'number' },
								},
							},
							distance: {
								type: 'string',
								nullable: true,
								description:
									'Distance from the search centre as Naver prints it, e.g. `1.2km`.',
							},
							imageUrl: { type: 'string', nullable: true },
							imageCount: { type: 'integer', nullable: true },
							rating: { type: 'number', nullable: true },
							visitorReviewCount: { type: 'integer', nullable: true },
							blogReviewCount: { type: 'integer', nullable: true },
							bookingUrl: { type: 'string', nullable: true },
							hasBooking: { type: 'boolean', nullable: true },
							isDelivery: { type: 'boolean', nullable: true },
							isTakeOut: { type: 'boolean', nullable: true },
							isNewOpening: { type: 'boolean' },
							url: { type: 'string' },
						},
					},
				},
				page: { $ref: 'naver.Page' },
			},
		},
	}),
	'naver.searchWeb': () => ({
		vendorId: 'naver.search.web.list',
		method: 'GET',
		path: '/v1/naver/search/web',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search words, in Korean or any other language, e.g. `손흥민`. Control characters are removed.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				documents: { type: 'array', items: { $ref: 'naver.Web' } },
			},
		},
	}),
};
export const naverDefinitions: Record<string, () => unknown> = {
	'naver.Blog': () => ({
		type: 'object',
		properties: {
			rank: {
				type: 'integer',
				description:
					'Position among the posts (organic results), from 1. Ads never take a rank here.',
			},
			title: { type: 'string' },
			url: { type: 'string' },
			blogId: { type: 'string', nullable: true },
			postId: { type: 'string', nullable: true },
			snippet: { type: 'string', nullable: true },
			blogName: { type: 'string', nullable: true },
			blogUrl: { type: 'string', nullable: true },
			blogImageUrl: { type: 'string', nullable: true },
			publishedAt: {
				type: 'string',
				nullable: true,
				description:
					'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
			},
			publishedText: {
				type: 'string',
				nullable: true,
				description:
					'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
			},
			imageUrls: { type: 'array', items: { type: 'string' } },
			imageCount: { type: 'integer', nullable: true },
			isAd: {
				type: 'boolean',
				description:
					'Whether the result is a paid ad: always `false` in `posts`, `true` in `ads`.',
			},
		},
	}),
	'naver.Cafe': () => ({
		type: 'object',
		properties: {
			rank: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string' },
			cafeId: { type: 'string', nullable: true },
			articleId: { type: 'string', nullable: true },
			snippet: { type: 'string', nullable: true },
			cafeName: { type: 'string', nullable: true },
			cafeUrl: { type: 'string', nullable: true },
			publishedAt: {
				type: 'string',
				nullable: true,
				description:
					'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
			},
			publishedText: {
				type: 'string',
				nullable: true,
				description:
					'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
			},
			thumbnailUrl: { type: 'string', nullable: true },
		},
	}),
	'naver.Kin': () => ({
		type: 'object',
		properties: {
			rank: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string' },
			questionId: { type: 'string', nullable: true },
			directoryId: { type: 'string', nullable: true },
			snippet: { type: 'string', nullable: true },
			category: { type: 'array', items: { type: 'string' } },
			tags: { type: 'array', items: { type: 'string' } },
			answerCount: { type: 'integer', nullable: true },
			upvotes: { type: 'integer', nullable: true },
			answeredBy: { type: 'string', nullable: true },
			publishedAt: {
				type: 'string',
				nullable: true,
				description:
					'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
			},
			publishedText: {
				type: 'string',
				nullable: true,
				description:
					'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
			},
		},
	}),
	'naver.News': () => ({
		type: 'object',
		properties: {
			rank: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string' },
			naverNewsUrl: { type: 'string', nullable: true },
			snippet: { type: 'string', nullable: true },
			press: {
				type: 'object',
				properties: {
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					logoUrl: { type: 'string', nullable: true },
				},
			},
			publishedAt: {
				type: 'string',
				nullable: true,
				description:
					'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
			},
			publishedText: {
				type: 'string',
				nullable: true,
				description:
					'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
			},
			pageLabel: {
				type: 'string',
				nullable: true,
				description:
					'Print placement Naver shows for a newspaper, e.g. `A22면 TOP`.',
			},
			thumbnailUrl: { type: 'string', nullable: true },
			related: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						title: { type: 'string' },
						url: { type: 'string' },
						naverNewsUrl: { type: 'string', nullable: true },
						pressName: { type: 'string', nullable: true },
						publishedAt: {
							type: 'string',
							nullable: true,
							description:
								'When it was published, ISO 8601. Worked out from the date Naver prints, so it is exact to the unit printed (`5분 전` to the minute, `2026.11.14.` to the day); null when Naver printed no date.',
						},
						publishedText: {
							type: 'string',
							nullable: true,
							description:
								'The date as Naver printed it, e.g. `3시간 전` or `2026.11.14.`.',
						},
					},
				},
			},
		},
	}),
	'naver.Page': () => ({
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
	'naver.Point': () => ({
		type: 'object',
		properties: {
			date: {
				type: 'string',
				description:
					"Start of the period, `YYYY-MM-DD` (the day, the week's Monday, or the month's first day).",
			},
			value: {
				type: 'number',
				description:
					'Relative interest, 0 to 100: 100 is the highest point across every series in this answer.',
			},
		},
	}),
	'naver.Web': () => ({
		type: 'object',
		properties: {
			rank: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string' },
			snippet: { type: 'string', nullable: true },
			siteName: { type: 'string', nullable: true },
			siteUrl: { type: 'string', nullable: true },
			displayUrl: {
				type: 'string',
				nullable: true,
				description:
					'The breadcrumb Naver prints under the title, e.g. `namu.wiki › 손흥민`.',
			},
			faviconUrl: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			notice: {
				type: 'string',
				nullable: true,
				description:
					"Naver's note on the result, e.g. that the site is user-edited.",
			},
		},
	}),
};
