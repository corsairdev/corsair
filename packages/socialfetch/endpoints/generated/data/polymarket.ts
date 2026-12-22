// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const polymarketOperations: Record<string, () => unknown> = {
	'polymarket.getBooks': () => ({
		vendorId: 'polymarket.books.get',
		method: 'GET',
		path: '/v1/polymarket/books',
		fields: [
			['tokenIds', 'query', 'tokenIds', 'repeat'],
			['depth', 'query', 'depth'],
		],
		input: {
			type: 'object',
			properties: {
				tokenIds: {
					type: 'array',
					minItems: 1,
					maxItems: 150,
					description:
						'Outcome token ids, 1–150. Repeat the parameter or separate ids with commas. Token ids are the `tokenId` of a market outcome.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[0-9]{1,100}$' },
							{ type: 'integer' },
						],
					},
				},
				depth: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description:
						'Price levels returned per side, 1–200. Default: 20. Levels run from the best price outward.',
				},
			},
			required: ['tokenIds'],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							tokenId: { type: 'string' },
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found'],
								description:
									'`not_found` when the token has no order book: unknown, or its market has closed.',
							},
							book: {
								type: 'object',
								nullable: true,
								properties: {
									conditionId: { type: 'string', nullable: true },
									timestamp: { type: 'string', nullable: true },
									hash: { type: 'string', nullable: true },
									bids: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												price: { type: 'number' },
												shares: { type: 'number' },
											},
										},
									},
									asks: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												price: { type: 'number' },
												shares: { type: 'number' },
											},
										},
									},
									bidLevels: { type: 'integer' },
									askLevels: { type: 'integer' },
									lastTradePrice: { type: 'number', nullable: true },
									tickSize: { type: 'number', nullable: true },
									minOrderSize: { type: 'number', nullable: true },
									negRisk: { type: 'boolean', nullable: true },
								},
							},
						},
					},
				},
				summary: { $ref: 'polymarket.Summary' },
			},
		},
	}),
	'polymarket.getEvent': () => ({
		vendorId: 'polymarket.event.get',
		method: 'GET',
		path: '/v1/polymarket/events/{eventIdOrSlug}',
		fields: [
			['eventIdOrSlug', 'path', 'eventIdOrSlug'],
			['locale', 'query', 'locale'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				eventIdOrSlug: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					pattern: '^[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*$',
					description:
						'Event id (digits) or slug, as in polymarket.com/event/{slug}.',
				},
				locale: {
					type: 'string',
					enum: [
						'es',
						'fr',
						'de',
						'ja',
						'zh',
						'ko',
						'ru',
						'hi',
						'th',
						'tr',
						'vi',
						'pt',
						'it',
						'pl',
						'id',
						'bn',
						'uk',
						'zh-hant',
						'tl',
					],
					description:
						'Translate titles and market questions into this language. Descriptions stay in English.',
				},
				include: {
					type: 'array',
					maxItems: 2,
					description:
						'Extras to add, comma separated: `insights` (the written market context) and `annotations` (dated explanations of price moves). Each is one extra lookup and can be absent, in which case it is null.',
					items: { type: 'string', enum: ['insights', 'annotations'] },
				},
			},
			required: ['eventIdOrSlug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				event: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						description: { type: 'string', nullable: true },
						status: {
							type: 'string',
							enum: ['open', 'closed', 'inactive'],
							description:
								"Polymarket's own state: `open`, `closed` or `inactive`. An open event or market can carry an end date in the past.",
						},
						archived: { type: 'boolean' },
						featured: { type: 'boolean' },
						image: { type: 'string', nullable: true },
						icon: { type: 'string', nullable: true },
						startsAt: { type: 'string', nullable: true },
						endsAt: { type: 'string', nullable: true },
						closedAt: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						volume: { $ref: 'polymarket.Volume' },
						liquidity: {
							description:
								'Current liquidity in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
						openInterest: {
							description:
								'Value of all open positions in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
						commentCount: { type: 'integer', nullable: true },
						competitive: { type: 'number', nullable: true },
						negRisk: {
							type: 'boolean',
							description:
								'Whether the markets form a winner-takes-all group whose prices sum to about 100 percent.',
						},
						isUserCreated: { type: 'boolean' },
						resolutionSource: { type: 'string', nullable: true },
						metadata: { $ref: 'polymarket.Metadata', nullable: true },
						marketCount: { type: 'integer' },
						tags: { type: 'array', items: { $ref: 'polymarket.Tags' } },
						series: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									slug: { type: 'string' },
									title: { type: 'string' },
								},
							},
						},
						sports: { $ref: 'polymarket.Sport', nullable: true },
						markets: {
							type: 'array',
							items: {
								$ref: 'polymarket.Market',
								description:
									'A yes/no (or multi-outcome) market with its prices and rules.',
							},
						},
					},
				},
				insights: {
					$ref: 'polymarket.Insight',
					nullable: true,
					description:
						'The market context text. Null unless requested with `include=insights`, or when the event has none.',
				},
				annotations: {
					type: 'array',
					nullable: true,
					description:
						'Dated price-move explanations. Null unless requested with `include=annotations`, or when unavailable.',
					items: { $ref: 'polymarket.Annotation' },
				},
			},
		},
	}),
	'polymarket.getEventInsights': () => ({
		vendorId: 'polymarket.event.insights.get',
		method: 'GET',
		path: '/v1/polymarket/events/{eventIdOrSlug}/insights',
		fields: [['eventIdOrSlug', 'path', 'eventIdOrSlug']],
		input: {
			type: 'object',
			properties: {
				eventIdOrSlug: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					pattern: '^[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*$',
					description:
						'Event id (digits) or slug, as in polymarket.com/event/{slug}.',
				},
			},
			required: ['eventIdOrSlug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				eventId: { type: 'string', nullable: true },
				insights: { $ref: 'polymarket.Insight', nullable: true },
			},
		},
	}),
	'polymarket.getMarket': () => ({
		vendorId: 'polymarket.market.get',
		method: 'GET',
		path: '/v1/polymarket/markets/{marketIdSlugOrConditionId}',
		fields: [
			['marketIdSlugOrConditionId', 'path', 'marketIdSlugOrConditionId'],
			['locale', 'query', 'locale'],
		],
		input: {
			type: 'object',
			properties: {
				marketIdSlugOrConditionId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 300,
							pattern:
								'^(?:0x[0-9a-fA-F]{64}|[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*)$',
						},
						{ type: 'integer' },
					],
					description:
						'Market id (digits), slug, or condition id (0x and 64 hex digits).',
				},
				locale: {
					type: 'string',
					enum: [
						'es',
						'fr',
						'de',
						'ja',
						'zh',
						'ko',
						'ru',
						'hi',
						'th',
						'tr',
						'vi',
						'pt',
						'it',
						'pl',
						'id',
						'bn',
						'uk',
						'zh-hant',
						'tl',
					],
					description:
						'Translate titles and market questions into this language. Descriptions stay in English.',
				},
			},
			required: ['marketIdSlugOrConditionId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no market has this id, slug or condition id.',
				},
				market: {
					$ref: 'polymarket.Market',
					nullable: true,
					description:
						'A yes/no (or multi-outcome) market with its prices and rules.',
				},
			},
		},
	}),
	'polymarket.getMarketResolution': () => ({
		vendorId: 'polymarket.market.resolution.get',
		method: 'GET',
		path: '/v1/polymarket/markets/{conditionId}/resolution',
		fields: [['conditionId', 'path', 'conditionId']],
		input: {
			type: 'object',
			properties: {
				conditionId: {
					anyOf: [
						{ type: 'string', pattern: '^0x[0-9a-fA-F]{64}$' },
						{ type: 'integer' },
					],
					description:
						'Condition id of the market: 0x followed by 64 hex digits.',
				},
			},
			required: ['conditionId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				conditionId: { type: 'string' },
				resolution: {
					type: 'object',
					nullable: true,
					description:
						'The resolution record. Null when there is no record for this market; a market that is still trading can already have one. A record without an oracle question has `status: "resolved"` and null prices and question id.',
					properties: {
						status: {
							type: 'string',
							nullable: true,
							description:
								'Resolution state: `posed` (question asked), `proposed`, `disputed` or `resolved`.',
						},
						wasDisputed: { type: 'boolean' },
						extendedReview: { type: 'boolean' },
						proposedPrice: {
							type: 'string',
							nullable: true,
							description:
								"The first proposed answer as the oracle's number. Null when there is no proposal, or when the record carries no proposed price. For yes/no markets 1000000000000000000 means Yes and 0 means No.",
						},
						reproposedPrice: {
							type: 'string',
							nullable: true,
							description:
								'The answer proposed after a dispute. Null when there is none, or when the record carries no price.',
						},
						settledPrice: {
							type: 'string',
							nullable: true,
							description:
								'The final answer once settled. Null until a resolution is recorded, or when the record carries no settled price.',
						},
						updatedAt: { type: 'string', nullable: true },
						questionId: {
							type: 'string',
							nullable: true,
							description:
								"The oracle's question id. Null when the record carries no question id.",
						},
					},
				},
				status: { type: 'string', nullable: true },
				closedAt: { type: 'string', nullable: true },
				winningOutcome: { type: 'string', nullable: true },
				outcomes: { type: 'array', items: { $ref: 'polymarket.Outcome' } },
			},
		},
	}),
	'polymarket.getMarketStats': () => ({
		vendorId: 'polymarket.market.stats.get',
		method: 'GET',
		path: '/v1/polymarket/markets/{conditionId}/stats',
		fields: [['conditionId', 'path', 'conditionId']],
		input: {
			type: 'object',
			properties: {
				conditionId: {
					anyOf: [
						{ type: 'string', pattern: '^0x[0-9a-fA-F]{64}$' },
						{ type: 'integer' },
					],
					description:
						'Condition id of the market: 0x followed by 64 hex digits.',
				},
			},
			required: ['conditionId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				conditionId: { type: 'string' },
				openInterest: {
					description:
						'Value of all open positions in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
					anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
				},
				takerVolume: {
					description:
						'Volume traded by takers in this market, US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
					anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
				},
				eventId: { type: 'string', nullable: true },
				eventTakerVolume: {
					description:
						'Taker volume of the whole event, across all its markets. A number, or an exact decimal string when the value has more digits than a number can hold.',
					anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
				},
			},
		},
	}),
	'polymarket.getMarketsBatch': () => ({
		vendorId: 'polymarket.markets.batch.get',
		method: 'GET',
		path: '/v1/polymarket/markets/batch',
		fields: [
			['conditionIds', 'query', 'conditionIds', 'repeat'],
			['tokenIds', 'query', 'tokenIds', 'repeat'],
			['locale', 'query', 'locale'],
		],
		input: {
			type: 'object',
			properties: {
				conditionIds: {
					type: 'array',
					minItems: 1,
					maxItems: 100,
					description:
						'Condition ids to look up. Repeat the parameter or separate ids with commas.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^0x[0-9a-fA-F]{64}$' },
							{ type: 'integer' },
						],
					},
				},
				tokenIds: {
					type: 'array',
					minItems: 1,
					maxItems: 100,
					description:
						'Outcome token ids to look up. Repeat the parameter or separate ids with commas.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[0-9]{1,100}$' },
							{ type: 'integer' },
						],
					},
				},
				locale: {
					type: 'string',
					enum: [
						'es',
						'fr',
						'de',
						'ja',
						'zh',
						'ko',
						'ru',
						'hi',
						'th',
						'tr',
						'vi',
						'pt',
						'it',
						'pl',
						'id',
						'bn',
						'uk',
						'zh-hant',
						'tl',
					],
					description:
						'Translate titles and market questions into this language. Descriptions stay in English.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							idType: { type: 'string', enum: ['conditionId', 'tokenId'] },
							id: { type: 'string' },
							lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
							market: {
								$ref: 'polymarket.Market',
								nullable: true,
								description:
									'A yes/no (or multi-outcome) market with its prices and rules.',
							},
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
	'polymarket.getPerpsBook': () => ({
		vendorId: 'polymarket.perps.book.get',
		method: 'GET',
		path: '/v1/polymarket/perps/instruments/{instrumentId}/book',
		fields: [
			['instrumentId', 'path', 'instrumentId'],
			['depth', 'query', 'depth'],
		],
		input: {
			type: 'object',
			properties: {
				instrumentId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,6}$' },
						{ type: 'integer' },
					],
					description: 'Perps instrument id from the instruments list.',
				},
				depth: {
					type: 'string',
					enum: ['10', '100', '500', '1000'],
					description:
						'Price levels per side: 10, 100, 500 or 1000. Default: 10.',
				},
			},
			required: ['instrumentId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no instrument has this id (an unknown id answers an empty book).',
				},
				instrumentId: { type: 'string' },
				bids: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							price: { type: 'number' },
							quantity: { type: 'number' },
						},
					},
				},
				asks: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							price: { type: 'number' },
							quantity: { type: 'number' },
						},
					},
				},
				updatedAt: { type: 'string', nullable: true },
			},
		},
	}),
	'polymarket.getPrices': () => ({
		vendorId: 'polymarket.prices.get',
		method: 'GET',
		path: '/v1/polymarket/prices',
		fields: [['tokenIds', 'query', 'tokenIds', 'repeat']],
		input: {
			type: 'object',
			properties: {
				tokenIds: {
					type: 'array',
					minItems: 1,
					maxItems: 150,
					description:
						'Outcome token ids, 1–150. Repeat the parameter or separate ids with commas. Token ids are the `tokenId` of a market outcome.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[0-9]{1,100}$' },
							{ type: 'integer' },
						],
					},
				},
			},
			required: ['tokenIds'],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							tokenId: { type: 'string' },
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found'],
								description:
									'`not_found` when the token has no live prices: unknown, or its market has closed.',
							},
							price: {
								type: 'object',
								nullable: true,
								properties: {
									bestBid: { type: 'number', nullable: true },
									bestAsk: { type: 'number', nullable: true },
									midpoint: { type: 'number', nullable: true },
									spread: { type: 'number', nullable: true },
									lastTradePrice: { type: 'number', nullable: true },
									lastTradeSide: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				summary: { $ref: 'polymarket.Summary' },
			},
		},
	}),
	'polymarket.getSeries': () => ({
		vendorId: 'polymarket.series.get',
		method: 'GET',
		path: '/v1/polymarket/series/{idOrSlug}',
		fields: [
			['idOrSlug', 'path', 'idOrSlug'],
			['includeEvents', 'query', 'includeEvents'],
		],
		input: {
			type: 'object',
			properties: {
				idOrSlug: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					pattern: '^[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*$',
					description: 'Series id (digits) or slug.',
				},
				includeEvents: {
					type: 'boolean',
					description:
						"Add the series' most recent events with their markets' headline numbers (one more lookup). Default: false.",
				},
			},
			required: ['idOrSlug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				series: { $ref: 'polymarket.Serie', nullable: true },
				events: {
					type: 'array',
					nullable: true,
					description:
						"The series' events, newest end date first. Null unless requested with `includeEvents`.",
					items: { $ref: 'polymarket.Event' },
				},
			},
		},
	}),
	'polymarket.getTag': () => ({
		vendorId: 'polymarket.tag.get',
		method: 'GET',
		path: '/v1/polymarket/tags/{idOrSlug}',
		fields: [
			['idOrSlug', 'path', 'idOrSlug'],
			['include', 'query', 'include'],
		],
		input: {
			type: 'object',
			properties: {
				idOrSlug: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					pattern: '^[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*$',
					description: 'Tag id (digits) or slug, for example `politics`.',
				},
				include: {
					type: 'string',
					enum: ['related'],
					description:
						'`related` adds the tags most often used together with this one (one more lookup).',
				},
			},
			required: ['idOrSlug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tag: { $ref: 'polymarket.Tags', nullable: true },
				related: {
					type: 'array',
					nullable: true,
					description:
						'Related tags, closest first. Null unless requested with `include=related`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							label: { type: 'string' },
							slug: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							activeEvents: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'polymarket.getUsEvent': () => ({
		vendorId: 'polymarket.us.event.get',
		method: 'GET',
		path: '/v1/polymarket/us/events/{idOrSlug}',
		fields: [['idOrSlug', 'path', 'idOrSlug']],
		input: {
			type: 'object',
			properties: {
				idOrSlug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$',
					description: 'US exchange event id (digits) or slug.',
				},
			},
			required: ['idOrSlug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				event: { $ref: 'polymarket.Event2', nullable: true },
			},
		},
	}),
	'polymarket.getUsMarket': () => ({
		vendorId: 'polymarket.us.market.get',
		method: 'GET',
		path: '/v1/polymarket/us/markets/{idOrSlug}',
		fields: [
			['idOrSlug', 'path', 'idOrSlug'],
			['include', 'query', 'include', 'repeat'],
		],
		input: {
			type: 'object',
			properties: {
				idOrSlug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$',
					description: 'US exchange market id (digits) or slug.',
				},
				include: {
					type: 'array',
					maxItems: 1,
					description: '`book` adds the order book (one more lookup).',
					items: { type: 'string', enum: ['book'] },
				},
			},
			required: ['idOrSlug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				market: { $ref: 'polymarket.Market2', nullable: true },
				book: {
					type: 'object',
					nullable: true,
					properties: {
						bids: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									price: { type: 'number' },
									shares: { type: 'number' },
								},
							},
						},
						asks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									price: { type: 'number' },
									shares: { type: 'number' },
								},
							},
						},
						lastTradePrice: { type: 'number', nullable: true },
						openInterest: {
							description:
								'Open interest in shares. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
						volumeShares: {
							description:
								'Shares traded. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
						volume: {
							description:
								'Dollars traded. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
						highPrice: { type: 'number', nullable: true },
						lowPrice: { type: 'number', nullable: true },
					},
				},
			},
		},
	}),
	'polymarket.getUser': () => ({
		vendorId: 'polymarket.user.get',
		method: 'GET',
		path: '/v1/polymarket/users/{walletOrUsername}',
		fields: [['walletOrUsername', 'path', 'walletOrUsername']],
		input: {
			type: 'object',
			properties: {
				walletOrUsername: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^(?:0x[0-9a-fA-F]{40}|@?[A-Za-z0-9][A-Za-z0-9._-]{0,62})$',
					description:
						'Wallet address (0x and 40 hex digits) or username. A username costs one more lookup to find the wallet.',
				},
			},
			required: ['walletOrUsername'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no profile or trading history exists for the wallet or username.',
				},
				user: {
					type: 'object',
					nullable: true,
					properties: {
						wallet: { type: 'string' },
						name: { type: 'string', nullable: true },
						pseudonym: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						image: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						verified: { type: 'boolean', nullable: true },
						usernamePublic: { type: 'boolean', nullable: true },
						takerTier: { type: 'string', nullable: true },
						xUsername: { type: 'string', nullable: true },
					},
				},
				stats: { $ref: 'polymarket.Stat', nullable: true },
			},
		},
	}),
	'polymarket.getUserStats': () => ({
		vendorId: 'polymarket.user.stats.get',
		method: 'GET',
		path: '/v1/polymarket/users/{wallet}/stats',
		fields: [['wallet', 'path', 'wallet']],
		input: {
			type: 'object',
			properties: {
				wallet: {
					type: 'string',
					pattern: '^0x[0-9a-fA-F]{40}$',
					description: 'Wallet address: 0x followed by 40 hex digits.',
				},
			},
			required: ['wallet'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				wallet: { type: 'string' },
				stats: { $ref: 'polymarket.Stat', nullable: true },
				pnl: { $ref: 'polymarket.Pnl', nullable: true },
			},
		},
	}),
	'polymarket.listBiggestWins': () => ({
		vendorId: 'polymarket.biggest_wins.list',
		method: 'GET',
		path: '/v1/polymarket/biggest-wins',
		fields: [
			['window', 'query', 'window'],
			['category', 'query', 'category'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				window: {
					type: 'string',
					enum: ['day', 'week', 'month', 'all'],
					description: 'Time window. Default: `all`.',
				},
				category: {
					type: 'string',
					pattern: '^[a-z0-9][a-z0-9_-]{0,40}$',
					description:
						'Only this category, for example `sports`, `crypto` or `politics`. An unknown category returns an empty list.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Items per page, 1–500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				wins: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer', nullable: true },
							kind: { type: 'string', nullable: true },
							wallet: { type: 'string' },
							name: { type: 'string', nullable: true },
							image: { type: 'string', nullable: true },
							pnl: {
								description:
									'Profit in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							initialValue: {
								description:
									'Dollars the position started with. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							finalValue: {
								description:
									'Dollars the position ended with. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							resolvedAt: { type: 'string', nullable: true },
							conditionId: { type: 'string', nullable: true },
							positionId: { type: 'string', nullable: true },
							eventId: { type: 'string', nullable: true },
							eventSlug: { type: 'string', nullable: true },
							eventTitle: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listEventAnnotations': () => ({
		vendorId: 'polymarket.event.annotations.list',
		method: 'GET',
		path: '/v1/polymarket/events/{eventIdOrSlug}/annotations',
		fields: [
			['eventIdOrSlug', 'path', 'eventIdOrSlug'],
			['outcome', 'query', 'outcome'],
		],
		input: {
			type: 'object',
			properties: {
				eventIdOrSlug: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					pattern: '^[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*$',
					description:
						'Event id (digits) or slug, as in polymarket.com/event/{slug}.',
				},
				outcome: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Only annotations about this outcome, matched on its name without regard to case.',
				},
			},
			required: ['eventIdOrSlug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				eventId: { type: 'string', nullable: true },
				slug: { type: 'string', nullable: true },
				annotations: {
					type: 'array',
					description:
						'Newest first. Empty when the event has none: only events with large price moves carry annotations.',
					items: { $ref: 'polymarket.Annotation' },
				},
			},
		},
	}),
	'polymarket.listEventComments': () => ({
		vendorId: 'polymarket.event.comments.list',
		method: 'GET',
		path: '/v1/polymarket/events/{eventId}/comments',
		fields: [
			['eventId', 'path', 'eventId'],
			['sort', 'query', 'sort'],
			['holdersOnly', 'query', 'holdersOnly'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				eventId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,10}$' },
						{ type: 'integer' },
					],
					description: 'Event id (digits). Slugs are not accepted here.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'oldest'],
					description:
						'Order of top-level comments by time. Default: `newest`. Polymarket can sort by likes only on a route that stops after 250 rows, so it is not offered here.',
				},
				holdersOnly: {
					type: 'boolean',
					description: '`true` keeps comments by people who hold a position.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Top-level comments per page, 1–100. Default: 40. Replies come with their parent and do not count towards the limit.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['eventId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success. An event with no comments returns a found answer with an empty list; an event id that does not exist returns `not_found`.',
				},
				eventId: { type: 'string' },
				comments: {
					type: 'array',
					description:
						'Top-level comments in the requested order, each followed by its replies. Replies are separate rows with `parentCommentId`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							body: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							parentCommentId: {
								type: 'string',
								nullable: true,
								description:
									'Id of the comment this replies to. Null for a top-level comment.',
							},
							author: { $ref: 'polymarket.Author' },
							reactionCount: { type: 'integer', nullable: true },
							reportCount: { type: 'integer', nullable: true },
							media: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										url: { type: 'string' },
										type: { type: 'string', nullable: true },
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
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listEvents': () => ({
		vendorId: 'polymarket.events.list',
		method: 'GET',
		path: '/v1/polymarket/events',
		fields: [
			['status', 'query', 'status'],
			['tag', 'query', 'tag'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['ascending', 'query', 'ascending'],
			['featured', 'query', 'featured'],
			['seriesId', 'query', 'seriesId'],
			['minVolume', 'query', 'minVolume'],
			['maxVolume', 'query', 'maxVolume'],
			['minLiquidity', 'query', 'minLiquidity'],
			['startDateFrom', 'query', 'startDateFrom'],
			['startDateTo', 'query', 'startDateTo'],
			['endDateFrom', 'query', 'endDateFrom'],
			['endDateTo', 'query', 'endDateTo'],
			['locale', 'query', 'locale'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					enum: ['open', 'closed', 'all'],
					description:
						"Which items to list: `open` (default), `closed` (ended or resolved) or `all`. `open` is Polymarket's own flag and can outlast the end date.",
				},
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]*$',
					description: 'Only events with this tag: a tag id or slug.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Words to find in event titles. Titles are English, so search in English.',
				},
				sort: {
					type: 'string',
					enum: [
						'volume',
						'volume24h',
						'liquidity',
						'startDate',
						'endDate',
						'createdAt',
						'closedTime',
					],
					description: 'Sort field. Default: `volume`.',
				},
				ascending: {
					type: 'boolean',
					description:
						'Sort from smallest to largest. Default: false (largest first).',
				},
				featured: {
					type: 'boolean',
					description:
						'Only events Polymarket features (true) or only those it does not (false).',
				},
				seriesId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,10}$' },
						{ type: 'integer' },
					],
					description: 'Only events in this series.',
				},
				minVolume: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000000,
					description:
						'Only events with at least this much volume (US dollars).',
				},
				maxVolume: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000000,
					description:
						'Only events with at most this much volume (US dollars).',
				},
				minLiquidity: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000000,
					description: 'Only events with at least this much liquidity.',
				},
				startDateFrom: {
					type: 'string',
					description: 'Only events starting on or after this date.',
				},
				startDateTo: {
					type: 'string',
					description: 'Only events starting on or before this date.',
				},
				endDateFrom: {
					type: 'string',
					description: 'Only events ending on or after this date.',
				},
				endDateTo: {
					type: 'string',
					description: 'Only events ending on or before this date.',
				},
				locale: {
					type: 'string',
					enum: [
						'es',
						'fr',
						'de',
						'ja',
						'zh',
						'ko',
						'ru',
						'hi',
						'th',
						'tr',
						'vi',
						'pt',
						'it',
						'pl',
						'id',
						'bn',
						'uk',
						'zh-hant',
						'tl',
					],
					description:
						'Translate titles and market questions into this language. Descriptions stay in English.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						'Events per page, 1–25. Default: 20. Each event carries all of its markets and the busiest hold hundreds, so a page stays small. Use `cursor` for the next page.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				events: { type: 'array', items: { $ref: 'polymarket.Event' } },
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listLeaderboard': () => ({
		vendorId: 'polymarket.leaderboard.list',
		method: 'GET',
		path: '/v1/polymarket/leaderboard',
		fields: [
			['window', 'query', 'window'],
			['category', 'query', 'category'],
			['sortBy', 'query', 'sortBy'],
			['wallet', 'query', 'wallet'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				window: {
					type: 'string',
					enum: ['day', 'week', 'month', 'all'],
					description: 'Time window. Default: `all`.',
				},
				category: {
					type: 'string',
					pattern: '^[a-z0-9][a-z0-9_-]{0,40}$',
					description:
						'Only this category, for example `sports`, `crypto` or `politics`. An unknown category returns an empty list.',
				},
				sortBy: {
					type: 'string',
					enum: ['pnl', 'volume'],
					description:
						'Rank by profit (`pnl`, default) or traded volume (`volume`).',
				},
				wallet: {
					type: 'string',
					pattern: '^0x[0-9a-fA-F]{40}$',
					description:
						"Return this wallet's rank instead of the board: one row with `rankPnl` and `rankVolume`. A wallet that is not on the board for this window and category returns an empty list.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1–1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: {
								type: 'integer',
								nullable: true,
								description:
									'Position on the board, 1 is best. On a wallet lookup it is the rank for the sortBy you asked for.',
							},
							rankPnl: {
								type: 'integer',
								nullable: true,
								description:
									"The wallet's rank by profit. Only on a wallet lookup; null on a board row.",
							},
							rankVolume: {
								type: 'integer',
								nullable: true,
								description:
									"The wallet's rank by traded volume. Only on a wallet lookup; null on a board row.",
							},
							wallet: { type: 'string' },
							name: { type: 'string', nullable: true },
							image: { type: 'string', nullable: true },
							xUsername: { type: 'string', nullable: true },
							verified: { type: 'boolean', nullable: true },
							pnl: {
								description:
									'Profit in US dollars over the window. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							volume: {
								description:
									'Traded volume in US dollars. Polymarket reports 0 for a few rows whose volume is not known. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listMarketHolders': () => ({
		vendorId: 'polymarket.market.holders.list',
		method: 'GET',
		path: '/v1/polymarket/markets/{conditionId}/holders',
		fields: [
			['conditionId', 'path', 'conditionId'],
			['includePnl', 'query', 'includePnl'],
			['minBalance', 'query', 'minBalance'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				conditionId: {
					anyOf: [
						{ type: 'string', pattern: '^0x[0-9a-fA-F]{64}$' },
						{ type: 'integer' },
					],
					description:
						'Condition id of the market: 0x followed by 64 hex digits.',
				},
				includePnl: {
					type: 'boolean',
					description:
						"Add each holder's entry price, cost, current value and profit. Default: false.",
				},
				minBalance: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000,
					description: 'Only holders with at least this many shares.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1–1000. Default: 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: ['conditionId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no market has this condition id or it has no holders.',
				},
				conditionId: { type: 'string' },
				outcomes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							tokenId: { type: 'string' },
							outcomeIndex: { type: 'integer', nullable: true },
							holders: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										trader: { $ref: 'polymarket.Author' },
										verified: { type: 'boolean', nullable: true },
										shares: {
											description:
												'Shares held. A number, or an exact decimal string when the value has more digits than a number can hold.',
											anyOf: [
												{ type: 'number' },
												{ type: 'string' },
												{ nullable: true },
											],
										},
										averagePrice: { type: 'number', nullable: true },
										entryCost: {
											description:
												'Dollars paid in. Only with `includePnl`. A number, or an exact decimal string when the value has more digits than a number can hold.',
											anyOf: [
												{ type: 'number' },
												{ type: 'string' },
												{ nullable: true },
											],
										},
										currentValue: {
											description:
												'Current value in dollars. Only with `includePnl`. A number, or an exact decimal string when the value has more digits than a number can hold.',
											anyOf: [
												{ type: 'number' },
												{ type: 'string' },
												{ nullable: true },
											],
										},
										realizedPnl: {
											description:
												'Profit already taken. Only with `includePnl`. A number, or an exact decimal string when the value has more digits than a number can hold.',
											anyOf: [
												{ type: 'number' },
												{ type: 'string' },
												{ nullable: true },
											],
										},
										unrealizedPnl: {
											description:
												'Profit on paper. Only with `includePnl`. A number, or an exact decimal string when the value has more digits than a number can hold.',
											anyOf: [
												{ type: 'number' },
												{ type: 'string' },
												{ nullable: true },
											],
										},
										totalPnl: {
											description:
												'Realized plus unrealized profit. Only with `includePnl`. A number, or an exact decimal string when the value has more digits than a number can hold.',
											anyOf: [
												{ type: 'number' },
												{ type: 'string' },
												{ nullable: true },
											],
										},
									},
								},
							},
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listMarketTrades': () => ({
		vendorId: 'polymarket.market.trades.list',
		method: 'GET',
		path: '/v1/polymarket/markets/{conditionId}/trades',
		fields: [
			['conditionId', 'path', 'conditionId'],
			['side', 'query', 'side'],
			['minSize', 'query', 'minSize'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				conditionId: {
					anyOf: [
						{ type: 'string', pattern: '^0x[0-9a-fA-F]{64}$' },
						{ type: 'integer' },
					],
					description:
						'Condition id of the market: 0x followed by 64 hex digits.',
				},
				side: {
					type: 'string',
					enum: ['BUY', 'SELL'],
					description: 'Only trades on this side.',
				},
				minSize: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000,
					description: 'Only trades of at least this many US dollars.',
				},
				from: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'Only trades at or after this time, unix seconds.',
				},
				to: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'Only trades at or before this time, unix seconds.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1–1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: ['conditionId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success; `not_found` when the market does not exist. A market that exists with no trades yet returns an empty list.',
				},
				trades: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							transactionHash: { type: 'string', nullable: true },
							at: { type: 'string', nullable: true },
							side: { type: 'string' },
							price: { type: 'number', nullable: true },
							shares: {
								description:
									'Shares traded. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							outcome: { type: 'string', nullable: true },
							outcomeIndex: { type: 'integer', nullable: true },
							tokenId: { type: 'string', nullable: true },
							conditionId: { type: 'string', nullable: true },
							market: { $ref: 'polymarket.Market3' },
							trader: { $ref: 'polymarket.Author' },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listMarkets': () => ({
		vendorId: 'polymarket.markets.list',
		method: 'GET',
		path: '/v1/polymarket/markets',
		fields: [
			['status', 'query', 'status'],
			['tagId', 'query', 'tagId'],
			['sort', 'query', 'sort'],
			['ascending', 'query', 'ascending'],
			['minVolume', 'query', 'minVolume'],
			['maxVolume', 'query', 'maxVolume'],
			['minLiquidity', 'query', 'minLiquidity'],
			['maxLiquidity', 'query', 'maxLiquidity'],
			['conditionIds', 'query', 'conditionIds', 'repeat'],
			['tokenIds', 'query', 'tokenIds', 'repeat'],
			['sportsMarketType', 'query', 'sportsMarketType'],
			['locale', 'query', 'locale'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					enum: ['open', 'closed'],
					description:
						'Which markets to list: `open` (default) or `closed`. When you filter by `conditionIds` or `tokenIds` and omit this, open and closed markets are both searched.',
				},
				tagId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,10}$' },
						{ type: 'integer' },
					],
					description:
						'Only markets with this tag id. Find ids with the tags list.',
				},
				sort: {
					type: 'string',
					enum: [
						'volume',
						'volume24h',
						'liquidity',
						'startDate',
						'endDate',
						'createdAt',
						'closedTime',
					],
					description: 'Sort field. Default: `volume`.',
				},
				ascending: {
					type: 'boolean',
					description:
						'Sort from smallest to largest. Default: false (largest first).',
				},
				minVolume: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000000,
					description:
						'Only markets with at least this much volume (US dollars).',
				},
				maxVolume: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000000,
					description:
						'Only markets with at most this much volume (US dollars).',
				},
				minLiquidity: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000000,
					description: 'Only markets with at least this much liquidity.',
				},
				maxLiquidity: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000000,
					description: 'Only markets with at most this much liquidity.',
				},
				conditionIds: {
					type: 'array',
					minItems: 1,
					maxItems: 50,
					description:
						'Only these markets, by condition id, up to 50. Repeat the parameter or separate ids with commas. For more ids use the batch endpoint.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^0x[0-9a-fA-F]{64}$' },
							{ type: 'integer' },
						],
					},
				},
				tokenIds: {
					type: 'array',
					minItems: 1,
					maxItems: 30,
					description:
						'Only the markets these outcome tokens belong to, up to 30. Repeat the parameter or separate ids with commas. For more ids use the batch endpoint.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[0-9]{1,100}$' },
							{ type: 'integer' },
						],
					},
				},
				sportsMarketType: {
					type: 'string',
					pattern: '^[a-z0-9_]{1,60}$',
					description: 'Only sports markets of this kind, such as `moneyline`.',
				},
				locale: {
					type: 'string',
					enum: [
						'es',
						'fr',
						'de',
						'ja',
						'zh',
						'ko',
						'ru',
						'hi',
						'th',
						'tr',
						'vi',
						'pt',
						'it',
						'pl',
						'id',
						'bn',
						'uk',
						'zh-hant',
						'tl',
					],
					description:
						'Translate titles and market questions into this language. Descriptions stay in English.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1–100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				markets: {
					type: 'array',
					items: {
						$ref: 'polymarket.Market',
						description:
							'A yes/no (or multi-outcome) market with its prices and rules.',
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listMovers': () => ({
		vendorId: 'polymarket.movers.list',
		method: 'GET',
		path: '/v1/polymarket/movers',
		fields: [
			['category', 'query', 'category'],
			['locale', 'query', 'locale'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					enum: [
						'politics',
						'sports',
						'crypto',
						'finance',
						'tech',
						'culture',
						'world',
					],
					description:
						'Only markets in this category: `politics`, `sports`, `crypto`, `finance`, `tech`, `culture` or `world`. Any other value is rejected. Default: all.',
				},
				locale: {
					type: 'string',
					enum: [
						'es',
						'fr',
						'de',
						'ja',
						'zh',
						'ko',
						'ru',
						'hi',
						'th',
						'tr',
						'vi',
						'pt',
						'it',
						'pl',
						'id',
						'bn',
						'uk',
						'zh-hant',
						'tl',
					],
					description:
						'Translate titles and market questions into this language. Descriptions stay in English.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				movers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							marketId: { type: 'string' },
							slug: { type: 'string' },
							question: { type: 'string' },
							image: { type: 'string', nullable: true },
							eventSlug: { type: 'string', nullable: true },
							currentPrice: { type: 'number', nullable: true },
							dayChange: { type: 'number', nullable: true },
							changePercent: { type: 'number', nullable: true },
							outcomePrices: { type: 'array', items: { type: 'number' } },
							tokenIds: { type: 'array', items: { type: 'string' } },
							closed: { type: 'boolean' },
							history: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										at: { type: 'string' },
										price: { type: 'number', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'polymarket.listPerpsInstruments': () => ({
		vendorId: 'polymarket.perps.instruments.list',
		method: 'GET',
		path: '/v1/polymarket/perps/instruments',
		fields: [['category', 'query', 'category']],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					enum: ['index', 'commodity', 'crypto', 'equity', 'pre_ipo'],
					description: 'Only instruments of this kind.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				instruments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							symbol: { type: 'string' },
							displaySymbol: { type: 'string', nullable: true },
							category: { type: 'string', nullable: true },
							baseAsset: { type: 'string', nullable: true },
							quoteAsset: { type: 'string', nullable: true },
							fundingInterval: { type: 'string', nullable: true },
							maxLeverage: { type: 'integer', nullable: true },
							minNotional: {
								description:
									'Smallest order value in dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							closeOnly: { type: 'boolean', nullable: true },
							isolatedOnly: { type: 'boolean', nullable: true },
							priceDecimals: { type: 'integer', nullable: true },
							quantityDecimals: { type: 'integer', nullable: true },
							riskTiers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										fromNotional: {
											description:
												'Position value from which the tier applies, dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
											anyOf: [
												{ type: 'number' },
												{ type: 'string' },
												{ nullable: true },
											],
										},
										maxLeverage: { type: 'integer', nullable: true },
									},
								},
							},
							logoLight: { type: 'string', nullable: true },
							logoDark: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'polymarket.listPerpsKlines': () => ({
		vendorId: 'polymarket.perps.klines.list',
		method: 'GET',
		path: '/v1/polymarket/perps/instruments/{instrumentId}/klines',
		fields: [
			['instrumentId', 'path', 'instrumentId'],
			['interval', 'query', 'interval'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				instrumentId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,6}$' },
						{ type: 'integer' },
					],
					description: 'Perps instrument id from the instruments list.',
				},
				interval: {
					type: 'string',
					enum: ['1m', '5m', '15m', '30m', '1h', '4h', '6h', '12h', '1d', '1w'],
					description: 'Candle length. Default: `1h`.',
				},
				from: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description:
						'Start of the range, unix seconds. Default: 48 hours before `to`.',
				},
				to: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'End of the range, unix seconds. Default: now.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: ['instrumentId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success. An id that matches no instrument returns an empty list.',
				},
				instrumentId: { type: 'string' },
				interval: { type: 'string' },
				candles: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							at: { type: 'string' },
							open: { type: 'number', nullable: true },
							high: { type: 'number', nullable: true },
							low: { type: 'number', nullable: true },
							close: { type: 'number', nullable: true },
							volume: {
								description:
									'Volume in contracts. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							trades: { type: 'number', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listPerpsLeaderboard': () => ({
		vendorId: 'polymarket.perps.leaderboard.list',
		method: 'GET',
		path: '/v1/polymarket/perps/leaderboard',
		fields: [
			['window', 'query', 'window'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				window: {
					type: 'string',
					enum: ['day', 'week', 'month', 'all'],
					description: 'Time window. Default: `all`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1–100. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				window: { type: 'string' },
				totalAccounts: { type: 'integer', nullable: true },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							account: { type: 'string' },
							pnl: {
								description:
									'Profit in US dollars over the window. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							notional: {
								description:
									'Traded notional in dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							accountValue: {
								description:
									'Account value in dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							roi: { type: 'number', nullable: true },
							instrumentsTraded: { type: 'integer', nullable: true },
							topInstrumentIds: { type: 'array', items: { type: 'integer' } },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listPerpsTickers': () => ({
		vendorId: 'polymarket.perps.tickers.list',
		method: 'GET',
		path: '/v1/polymarket/perps/tickers',
		fields: [['instrumentId', 'query', 'instrumentId']],
		input: {
			type: 'object',
			properties: {
				instrumentId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,6}$' },
						{ type: 'integer' },
					],
					description: 'Only this instrument. Default: all.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tickers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							instrumentId: { type: 'integer' },
							symbol: { type: 'string' },
							indexPrice: { type: 'number', nullable: true },
							markPrice: { type: 'number', nullable: true },
							lastPrice: { type: 'number', nullable: true },
							midPrice: { type: 'number', nullable: true },
							openInterest: {
								description:
									'Open interest in contracts. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							longAccounts: { type: 'integer', nullable: true },
							shortAccounts: { type: 'integer', nullable: true },
							fundingRate: { type: 'number', nullable: true },
							nextFundingAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'polymarket.listPerpsTrades': () => ({
		vendorId: 'polymarket.perps.trades.list',
		method: 'GET',
		path: '/v1/polymarket/perps/instruments/{instrumentId}/trades',
		fields: [
			['instrumentId', 'path', 'instrumentId'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				instrumentId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,6}$' },
						{ type: 'integer' },
					],
					description: 'Perps instrument id from the instruments list.',
				},
				from: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description:
						'Start of the range, unix seconds. Default: 24 hours before `to`.',
				},
				to: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'End of the range, unix seconds. Default: now.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: ['instrumentId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success. An id that matches no instrument returns an empty list.',
				},
				instrumentId: { type: 'string' },
				trades: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							at: { type: 'string', nullable: true },
							side: { type: 'string', nullable: true },
							price: { type: 'number', nullable: true },
							quantity: {
								description:
									'Contracts traded. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							settlement: { type: 'boolean', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listPriceHistory': () => ({
		vendorId: 'polymarket.market.price_history.list',
		method: 'GET',
		path: '/v1/polymarket/tokens/{tokenId}/price-history',
		fields: [
			['tokenId', 'path', 'tokenId'],
			['interval', 'query', 'interval'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['bucketSeconds', 'query', 'bucketSeconds'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				tokenId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,100}$' },
						{ type: 'integer' },
					],
					description: "Outcome token id: a market outcome's `tokenId`.",
				},
				interval: {
					type: 'string',
					enum: ['1h', '6h', '1d', '1w', '1m', 'max', 'all'],
					description:
						'How far back to go: `1h`, `6h`, `1d`, `1w`, `1m` (one month), `max` or `all`. Default: `1w`. Ignored when `from` is given.',
				},
				from: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'Start of the range, unix seconds.',
				},
				to: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'End of the range, unix seconds. Default: now.',
				},
				bucketSeconds: {
					type: 'integer',
					minimum: 60,
					maximum: 86400,
					description:
						'Seconds per point, 60–86400. Default: chosen from the range.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1–1000. Default: 500.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: ['tokenId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tokenId: { type: 'string' },
				points: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							at: { type: 'string' },
							price: { type: 'number' },
							bucketSeconds: { type: 'integer', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listSeries': () => ({
		vendorId: 'polymarket.series.list',
		method: 'GET',
		path: '/v1/polymarket/series',
		fields: [
			['recurrence', 'query', 'recurrence'],
			['closed', 'query', 'closed'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				recurrence: {
					type: 'string',
					enum: ['daily', 'weekly', 'monthly', 'annual', 'hourly', 'quarterly'],
					description: 'Only series that add an event on this schedule.',
				},
				closed: {
					type: 'boolean',
					description:
						'Only series that have ended (true) or are still running (false).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Items per page, 1–50. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				series: { type: 'array', items: { $ref: 'polymarket.Serie' } },
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listSports': () => ({
		vendorId: 'polymarket.sports.list',
		method: 'GET',
		path: '/v1/polymarket/sports',
		fields: [['sport', 'query', 'sport']],
		input: {
			type: 'object',
			properties: {
				sport: {
					type: 'string',
					pattern: '^[a-z0-9_-]{1,40}$',
					description: 'Only this league, by code such as `nfl` or `epl`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				sports: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							code: { type: 'string' },
							name: { type: 'string', nullable: true },
							image: { type: 'string', nullable: true },
							resolutionSource: { type: 'string', nullable: true },
							tagIds: { type: 'array', items: { type: 'string' } },
							primaryTagId: { type: 'string', nullable: true },
							seriesId: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'polymarket.listTags': () => ({
		vendorId: 'polymarket.tags.list',
		method: 'GET',
		path: '/v1/polymarket/tags',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1–100. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tags: { type: 'array', items: { $ref: 'polymarket.Tags' } },
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listTeams': () => ({
		vendorId: 'polymarket.teams.list',
		method: 'GET',
		path: '/v1/polymarket/teams',
		fields: [
			['league', 'query', 'league'],
			['name', 'query', 'name'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				league: {
					type: 'string',
					pattern: '^[a-z0-9_-]{1,40}$',
					description: 'Only teams in this league, by code such as `nfl`.',
				},
				name: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					description: 'Only teams with this name.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1–100. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				teams: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							league: { type: 'string', nullable: true },
							abbreviation: { type: 'string', nullable: true },
							alias: { type: 'string', nullable: true },
							record: { type: 'string', nullable: true },
							logo: { type: 'string', nullable: true },
							color: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listTrades': () => ({
		vendorId: 'polymarket.trades.list',
		method: 'GET',
		path: '/v1/polymarket/trades',
		fields: [
			['wallet', 'query', 'wallet'],
			['eventId', 'query', 'eventId'],
			['side', 'query', 'side'],
			['minSize', 'query', 'minSize'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wallet: {
					type: 'string',
					pattern: '^0x[0-9a-fA-F]{40}$',
					description:
						"Only this wallet's trades. Without it the list is the live tape across all markets.",
				},
				eventId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,10}$' },
						{ type: 'integer' },
					],
					description: 'Only trades in this event.',
				},
				side: {
					type: 'string',
					enum: ['BUY', 'SELL'],
					description: 'Only trades on this side.',
				},
				minSize: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000000,
					description: 'Only trades of at least this many US dollars.',
				},
				from: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'Only trades at or after this time, unix seconds.',
				},
				to: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'Only trades at or before this time, unix seconds.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1–1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success; `not_found` when the market does not exist. A market that exists with no trades yet returns an empty list.',
				},
				trades: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							transactionHash: { type: 'string', nullable: true },
							at: { type: 'string', nullable: true },
							side: { type: 'string' },
							price: { type: 'number', nullable: true },
							shares: {
								description:
									'Shares traded. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							outcome: { type: 'string', nullable: true },
							outcomeIndex: { type: 'integer', nullable: true },
							tokenId: { type: 'string', nullable: true },
							conditionId: { type: 'string', nullable: true },
							market: { $ref: 'polymarket.Market3' },
							trader: { $ref: 'polymarket.Author' },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listUsEvents': () => ({
		vendorId: 'polymarket.us.events.list',
		method: 'GET',
		path: '/v1/polymarket/us/events',
		fields: [
			['status', 'query', 'status'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					enum: ['open', 'closed'],
					description: 'Which events to list: `open` (default) or `closed`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Events per page, 1–100. Default: 20. Each event carries all its markets; pages shift as events open or close, so de-duplicate by `id`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				events: { type: 'array', items: { $ref: 'polymarket.Event2' } },
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listUsSeries': () => ({
		vendorId: 'polymarket.us.series.list',
		method: 'GET',
		path: '/v1/polymarket/us/series',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1–100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				series: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							slug: { type: 'string' },
							title: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listUserActivity': () => ({
		vendorId: 'polymarket.user.activity.list',
		method: 'GET',
		path: '/v1/polymarket/users/{wallet}/activity',
		fields: [
			['wallet', 'path', 'wallet'],
			['type', 'query', 'type'],
			['conditionId', 'query', 'conditionId'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wallet: {
					type: 'string',
					pattern: '^0x[0-9a-fA-F]{40}$',
					description: 'Wallet address: 0x followed by 40 hex digits.',
				},
				type: {
					type: 'string',
					enum: [
						'TRADE',
						'SPLIT',
						'MERGE',
						'REDEEM',
						'REWARD',
						'CONVERSION',
						'YIELD',
						'MAKER_REBATE',
					],
					description: 'Only this kind of activity.',
				},
				conditionId: {
					anyOf: [
						{ type: 'string', pattern: '^0x[0-9a-fA-F]{64}$' },
						{ type: 'integer' },
					],
					description: 'Only activity in this market.',
				},
				from: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'Only activity at or after this time, unix seconds.',
				},
				to: {
					type: 'integer',
					minimum: 1,
					maximum: 4102444800,
					description: 'Only activity at or before this time, unix seconds.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1–1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: ['wallet'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success. A wallet with no activity, or one that does not exist, returns an empty list.',
				},
				wallet: { type: 'string' },
				activity: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: { type: 'string' },
							at: { type: 'string', nullable: true },
							side: { type: 'string', nullable: true },
							price: { type: 'number', nullable: true },
							shares: {
								description:
									'Shares involved. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							usdcSize: {
								description:
									'Dollar value of the activity. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							outcome: { type: 'string', nullable: true },
							outcomeIndex: { type: 'integer', nullable: true },
							tokenId: { type: 'string', nullable: true },
							conditionId: { type: 'string', nullable: true },
							market: { $ref: 'polymarket.Market3' },
							transactionHash: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.listUserPnl': () => ({
		vendorId: 'polymarket.user.pnl.list',
		method: 'GET',
		path: '/v1/polymarket/users/{wallet}/pnl',
		fields: [
			['wallet', 'path', 'wallet'],
			['interval', 'query', 'interval'],
			['fidelity', 'query', 'fidelity'],
		],
		input: {
			type: 'object',
			properties: {
				wallet: {
					type: 'string',
					pattern: '^0x[0-9a-fA-F]{40}$',
					description: 'Wallet address: 0x followed by 40 hex digits.',
				},
				interval: {
					type: 'string',
					enum: ['6h', '12h', '1d', '1w', '1m', 'all', 'max'],
					description: 'How far back to go. Default: `1m`.',
				},
				fidelity: {
					type: 'string',
					enum: ['1h', '3h', '12h', '18h', '1d'],
					description: 'Spacing of the points. Default: `1d`.',
				},
			},
			required: ['wallet'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success. A wallet that never traded returns an empty list.',
				},
				wallet: { type: 'string' },
				interval: { type: 'string', nullable: true },
				fidelity: { type: 'string', nullable: true },
				points: { type: 'array', items: { $ref: 'polymarket.Pnl' } },
			},
		},
	}),
	'polymarket.listUserPositions': () => ({
		vendorId: 'polymarket.user.positions.list',
		method: 'GET',
		path: '/v1/polymarket/users/{wallet}/positions',
		fields: [
			['wallet', 'path', 'wallet'],
			['status', 'query', 'status'],
			['sort', 'query', 'sort'],
			['eventId', 'query', 'eventId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wallet: {
					type: 'string',
					pattern: '^0x[0-9a-fA-F]{40}$',
					description: 'Wallet address: 0x followed by 40 hex digits.',
				},
				status: {
					type: 'string',
					enum: ['open', 'closed', 'redeemable', 'mergeable'],
					description: 'Which positions to list. Default: `open`.',
				},
				sort: {
					type: 'string',
					enum: [
						'currentValue',
						'totalPnl',
						'realizedPnl',
						'unrealizedPnl',
						'tokens',
						'price',
					],
					description: 'Sort field, largest first. Default: `currentValue`.',
				},
				eventId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,10}$' },
						{ type: 'integer' },
					],
					description: 'Only positions in this event.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1–1000. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 6000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other filters the same.',
				},
			},
			required: ['wallet'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` on success. A wallet with no positions, or one that does not exist, returns an empty list.',
				},
				wallet: { type: 'string' },
				positions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							tokenId: { type: 'string', nullable: true },
							conditionId: { type: 'string', nullable: true },
							market: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									slug: { type: 'string', nullable: true },
									eventSlug: { type: 'string', nullable: true },
									icon: { type: 'string', nullable: true },
									eventId: { type: 'string', nullable: true },
									endDate: { type: 'string', nullable: true },
								},
							},
							outcome: { type: 'string', nullable: true },
							outcomeIndex: { type: 'integer', nullable: true },
							oppositeOutcome: { type: 'string', nullable: true },
							oppositeTokenId: { type: 'string', nullable: true },
							status: { type: 'string', nullable: true },
							shares: {
								description:
									'Shares held now. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							totalShares: {
								description:
									'Shares ever bought. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							averagePrice: { type: 'number', nullable: true },
							entryCost: {
								description:
									'Dollars paid for the shares held. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							entryFees: {
								description:
									'Fees paid when the shares were bought, in dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							totalCost: {
								description:
									'Entry cost plus entry fees, in dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							currentPrice: { type: 'number', nullable: true },
							currentValue: {
								description:
									'Current value in dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							realizedPnl: {
								description:
									'Profit already taken. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							unrealizedPnl: {
								description:
									'Profit on paper. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							totalPnl: {
								description:
									'Realized plus unrealized profit. A number, or an exact decimal string when the value has more digits than a number can hold.',
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ nullable: true },
								],
							},
							percentPnl: { type: 'number', nullable: true },
							percentRealizedPnl: { type: 'number', nullable: true },
							archived: { type: 'boolean', nullable: true },
							redeemable: { type: 'boolean', nullable: true },
							mergeable: { type: 'boolean', nullable: true },
							negRisk: { type: 'boolean', nullable: true },
							firstEntryAt: { type: 'string', nullable: true },
							lastActivityAt: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'polymarket.Page' },
			},
		},
	}),
	'polymarket.search': () => ({
		vendorId: 'polymarket.search',
		method: 'GET',
		path: '/v1/polymarket/search',
		fields: [
			['query', 'query', 'query'],
			['types', 'query', 'types', 'comma'],
			['page', 'query', 'page'],
			['limitPerType', 'query', 'limitPerType'],
			['locale', 'query', 'locale'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search text. The index is English: other scripts return nothing.',
				},
				types: {
					type: 'array',
					minItems: 1,
					maxItems: 3,
					description:
						'What to search, comma separated: `events`, `tags`, `profiles`. Default: `events,tags`.',
					items: { type: 'string', enum: ['events', 'tags', 'profiles'] },
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1–100. Default: 1. Polymarket can stop a deep page early and report `hasMore: false`.',
				},
				limitPerType: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Items per page, 1–50. Default: 10.',
				},
				locale: {
					type: 'string',
					enum: [
						'es',
						'fr',
						'de',
						'ja',
						'zh',
						'ko',
						'ru',
						'hi',
						'th',
						'tr',
						'vi',
						'pt',
						'it',
						'pl',
						'id',
						'bn',
						'uk',
						'zh-hant',
						'tl',
					],
					description:
						'Translate titles and market questions into this language. Descriptions stay in English.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				events: { type: 'array', items: { $ref: 'polymarket.Event' } },
				tags: { type: 'array', items: { $ref: 'polymarket.Tags' } },
				profiles: { type: 'array', items: { $ref: 'polymarket.Profile' } },
				totalResults: { type: 'integer', nullable: true },
				page: {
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
				},
			},
		},
	}),
	'polymarket.searchUsers': () => ({
		vendorId: 'polymarket.users.search',
		method: 'GET',
		path: '/v1/polymarket/users',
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
					maxLength: 100,
					description: 'A username or part of one.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Items per page, 1–50. Default: 10.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				users: { type: 'array', items: { $ref: 'polymarket.Profile' } },
			},
		},
	}),
};
export const polymarketDefinitions: Record<string, () => unknown> = {
	'polymarket.Annotation': () => ({
		type: 'object',
		properties: {
			at: { type: 'string' },
			title: { type: 'string' },
			summary: { type: 'string', nullable: true },
			outcome: { type: 'string', nullable: true },
			priceBefore: { type: 'number', nullable: true },
			priceAfter: { type: 'number', nullable: true },
			priceChange: { type: 'number', nullable: true },
			sources: {
				type: 'array',
				items: {
					type: 'object',
					properties: { name: { type: 'string' }, url: { type: 'string' } },
				},
			},
		},
	}),
	'polymarket.Author': () => ({
		type: 'object',
		properties: {
			wallet: { type: 'string' },
			name: {
				type: 'string',
				nullable: true,
				description:
					'Chosen username, as Polymarket sends it. Null when the trader has not set one. Present even when the holder does not show it on their own profile (see `usernamePublic`).',
			},
			usernamePublic: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the holder shows the chosen username publicly on their profile. Null when Polymarket does not say, as on the trade tape.',
			},
			pseudonym: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			image: { type: 'string', nullable: true },
		},
	}),
	'polymarket.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`found` on success; `not_found` when the market does not exist. A market that exists with no trades yet returns an empty list.',
			},
			trades: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						transactionHash: { type: 'string', nullable: true },
						at: { type: 'string', nullable: true },
						side: { type: 'string' },
						price: { type: 'number', nullable: true },
						shares: {
							description:
								'Shares traded. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
						outcome: { type: 'string', nullable: true },
						outcomeIndex: { type: 'integer', nullable: true },
						tokenId: { type: 'string', nullable: true },
						conditionId: { type: 'string', nullable: true },
						market: { $ref: 'polymarket.Market3' },
						trader: { $ref: 'polymarket.Author' },
					},
				},
			},
			page: { $ref: 'polymarket.Page' },
		},
	}),
	'polymarket.Event': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string' },
			url: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string', nullable: true },
			status: {
				type: 'string',
				enum: ['open', 'closed', 'inactive'],
				description:
					"Polymarket's own state: `open`, `closed` or `inactive`. An open event or market can carry an end date in the past.",
			},
			archived: { type: 'boolean' },
			featured: { type: 'boolean' },
			image: { type: 'string', nullable: true },
			icon: { type: 'string', nullable: true },
			startsAt: { type: 'string', nullable: true },
			endsAt: { type: 'string', nullable: true },
			closedAt: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			volume: { $ref: 'polymarket.Volume' },
			liquidity: {
				description:
					'Current liquidity in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			openInterest: {
				description:
					'Value of all open positions in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			commentCount: { type: 'integer', nullable: true },
			competitive: { type: 'number', nullable: true },
			negRisk: {
				type: 'boolean',
				description:
					'Whether the markets form a winner-takes-all group whose prices sum to about 100 percent.',
			},
			isUserCreated: { type: 'boolean' },
			resolutionSource: { type: 'string', nullable: true },
			metadata: { $ref: 'polymarket.Metadata', nullable: true },
			marketCount: { type: 'integer' },
			tags: { type: 'array', items: { $ref: 'polymarket.Tags' } },
			series: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						title: { type: 'string' },
					},
				},
			},
			sports: { $ref: 'polymarket.Sport', nullable: true },
			markets: {
				type: 'array',
				items: {
					type: 'object',
					description:
						'The headline numbers of a market. Use the market endpoint for the full record.',
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						question: { type: 'string' },
						conditionId: { type: 'string', nullable: true },
						status: {
							type: 'string',
							enum: ['open', 'closed', 'inactive'],
							description:
								"Polymarket's own state: `open`, `closed` or `inactive`. An open event or market can carry an end date in the past.",
						},
						groupTitle: { type: 'string', nullable: true },
						outcomes: { type: 'array', items: { $ref: 'polymarket.Outcome' } },
						lastTradePrice: { type: 'number', nullable: true },
						bestBid: { type: 'number', nullable: true },
						bestAsk: { type: 'number', nullable: true },
						volume: {
							description:
								'All-time traded volume in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
						liquidity: {
							description:
								'Current liquidity in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
							anyOf: [
								{ type: 'number' },
								{ type: 'string' },
								{ nullable: true },
							],
						},
					},
				},
			},
		},
	}),
	'polymarket.Event2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string', nullable: true },
			category: { type: 'string', nullable: true },
			status: {
				type: 'string',
				enum: ['open', 'closed', 'inactive'],
				description:
					"Polymarket's own state: `open`, `closed` or `inactive`. An open event or market can carry an end date in the past.",
			},
			active: { type: 'boolean' },
			closed: { type: 'boolean' },
			archived: { type: 'boolean' },
			live: { type: 'boolean', nullable: true },
			period: { type: 'string', nullable: true },
			image: { type: 'string', nullable: true },
			seriesSlug: { type: 'string', nullable: true },
			startsAt: { type: 'string', nullable: true },
			endsAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			tags: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						label: { type: 'string' },
						slug: { type: 'string' },
					},
				},
			},
			marketCount: { type: 'integer' },
			markets: { type: 'array', items: { $ref: 'polymarket.Market2' } },
		},
	}),
	'polymarket.Insight': () => ({
		type: 'object',
		properties: {
			text: {
				type: 'string',
				description:
					"A written summary of the news and context behind the event's prices. Machine written; dates inside it may be old.",
			},
			updatedAt: { type: 'string', nullable: true },
		},
	}),
	'polymarket.Market': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string' },
			question: { type: 'string' },
			description: { type: 'string', nullable: true },
			conditionId: {
				type: 'string',
				nullable: true,
				description:
					'Condition id (0x and 64 hex digits). Null for a market without an order book.',
			},
			eventId: { type: 'string', nullable: true },
			eventSlug: { type: 'string', nullable: true },
			status: {
				type: 'string',
				enum: ['open', 'closed', 'inactive'],
				description:
					"Polymarket's own state: `open`, `closed` or `inactive`. An open event or market can carry an end date in the past.",
			},
			archived: { type: 'boolean' },
			groupTitle: {
				type: 'string',
				nullable: true,
				description:
					'Label inside a multi-market event, for example a candidate name.',
			},
			image: { type: 'string', nullable: true },
			icon: { type: 'string', nullable: true },
			outcomes: { type: 'array', items: { $ref: 'polymarket.Outcome' } },
			winningOutcome: {
				type: 'string',
				nullable: true,
				description:
					'Name of the outcome that won, once the market has closed with a clear winner.',
			},
			lastTradePrice: { type: 'number', nullable: true },
			bestBid: { type: 'number', nullable: true },
			bestAsk: { type: 'number', nullable: true },
			spread: { type: 'number', nullable: true },
			priceChange: {
				type: 'object',
				properties: {
					hour: { type: 'number', nullable: true },
					day: { type: 'number', nullable: true },
					week: { type: 'number', nullable: true },
					month: { type: 'number', nullable: true },
					year: { type: 'number', nullable: true },
				},
			},
			volume: { $ref: 'polymarket.Volume' },
			liquidity: {
				description:
					'Current order book liquidity in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			startsAt: { type: 'string', nullable: true },
			endsAt: { type: 'string', nullable: true },
			closedAt: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			resolution: {
				type: 'object',
				properties: {
					source: { type: 'string', nullable: true },
					umaStatus: {
						type: 'string',
						nullable: true,
						description:
							'Oracle state: `proposed`, `disputed`, `resolved` and so on. Null before any proposal.',
					},
					resolvedBy: { type: 'string', nullable: true },
				},
			},
			negRisk: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the market is part of a winner-takes-all group whose prices sum to about 100 percent.',
			},
			negRiskMarketId: { type: 'string', nullable: true },
			minOrderSize: { type: 'number', nullable: true },
			tickSize: { type: 'number', nullable: true },
			fees: {
				type: 'object',
				properties: {
					enabled: { type: 'boolean', nullable: true },
					type: { type: 'string', nullable: true },
					makerBaseFee: { type: 'number', nullable: true },
					takerBaseFee: { type: 'number', nullable: true },
					makerRebatesFeeShareBps: { type: 'number', nullable: true },
					schedule: {
						type: 'object',
						nullable: true,
						properties: {
							rate: { type: 'number', nullable: true },
							exponent: { type: 'number', nullable: true },
							takerOnly: { type: 'boolean', nullable: true },
							rebateRate: { type: 'number', nullable: true },
						},
					},
				},
			},
			cryptoMarketConfig: {
				type: 'object',
				nullable: true,
				description:
					'Settings of a short-lived up-or-down market on a crypto or commodity price.',
				properties: {
					id: { type: 'string', nullable: true },
					asset: { type: 'string', nullable: true },
					duration: { type: 'string', nullable: true },
					twapEnabled: { type: 'boolean', nullable: true },
					twapLookbackSeconds: { type: 'integer', nullable: true },
				},
			},
			acceptingOrders: { type: 'boolean', nullable: true },
			isUserCreated: { type: 'boolean' },
			sportsMarketType: {
				type: 'string',
				nullable: true,
				description:
					'Kind of sports market, for example `moneyline`. Null for other markets.',
			},
			line: { type: 'number', nullable: true },
			gameStartTime: { type: 'string', nullable: true },
			rewards: {
				type: 'object',
				nullable: true,
				properties: {
					dailyRate: { type: 'number', nullable: true },
					minSize: { type: 'number', nullable: true },
					maxSpread: { type: 'number', nullable: true },
				},
			},
		},
	}),
	'polymarket.Market2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string' },
			question: { type: 'string' },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			category: { type: 'string', nullable: true },
			marketType: { type: 'string', nullable: true },
			status: {
				type: 'string',
				enum: ['open', 'closed', 'inactive'],
				description:
					"Polymarket's own state: `open`, `closed` or `inactive`. An open event or market can carry an end date in the past.",
			},
			state: { type: 'string', nullable: true },
			active: { type: 'boolean' },
			closed: { type: 'boolean' },
			image: { type: 'string', nullable: true },
			startsAt: { type: 'string', nullable: true },
			endsAt: { type: 'string', nullable: true },
			gameStartsAt: { type: 'string', nullable: true },
			tickSize: { type: 'number', nullable: true },
			outcomes: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						price: { type: 'number', nullable: true },
						long: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether this is the side that pays out if the question is yes.',
						},
						team: { type: 'string', nullable: true },
					},
				},
			},
			bestBid: { type: 'number', nullable: true },
			bestAsk: { type: 'number', nullable: true },
		},
	}),
	'polymarket.Market3': () => ({
		type: 'object',
		properties: {
			title: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			eventSlug: { type: 'string', nullable: true },
			icon: { type: 'string', nullable: true },
		},
	}),
	'polymarket.Metadata': () => ({
		type: 'object',
		properties: {
			priceToBeat: {
				type: 'number',
				nullable: true,
				description:
					'For an up-or-down market: the price the outcome is measured against.',
			},
			finalPrice: { type: 'number', nullable: true },
			gameId: { type: 'string', nullable: true },
			league: { type: 'string', nullable: true },
			leagueTier: { type: 'string', nullable: true },
			tournament: { type: 'string', nullable: true },
			originalStart: {
				type: 'string',
				nullable: true,
				description:
					'When the event was first scheduled to start (ISO-8601, UTC).',
			},
		},
	}),
	'polymarket.Outcome': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			tokenId: {
				type: 'string',
				nullable: true,
				description:
					'Outcome token id, used for order books, prices and price history. A decimal string.',
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					'Current price as a probability between 0 and 1. Null when the market is not trading.',
			},
		},
	}),
	'polymarket.Page': () => ({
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
	'polymarket.Pnl': () => ({
		type: 'object',
		properties: {
			asOf: { type: 'string', nullable: true },
			sourceBlock: { type: 'integer', nullable: true },
			realizedMarket: {
				description:
					'Realized profit from trading, US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			realizedLp: {
				description:
					'Realized profit from providing liquidity. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			realizedCombo: {
				description:
					'Realized profit from combined positions. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			realized: {
				description:
					'All realized profit. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			unrealized: {
				description:
					'Profit on paper. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			positionPnl: {
				description:
					'Profit on positions: realized plus unrealized. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			tradePnl: {
				description:
					'Profit from trades. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			rewards: {
				description:
					'Liquidity reward income. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			makerRebate: {
				description:
					'Maker rebates received. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			takerRebate: {
				description:
					'Taker rebates received. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			yieldIncome: {
				description:
					'Yield income. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			referralIncome: {
				description:
					'Referral income. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			sponsoredIncome: {
				description:
					'Sponsored income. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			walletIncome: {
				description:
					'Income received by the wallet. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			feesRefunded: {
				description:
					'Fees refunded. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			fees: {
				description:
					'Fees paid. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			feesPaid: {
				description:
					"Fees paid, as Polymarket's separate total. A number, or an exact decimal string when the value has more digits than a number can hold.",
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			deposits: {
				description:
					'Dollars deposited. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			withdrawals: {
				description:
					'Dollars withdrawn. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			cashflowNet: {
				description:
					'Deposits minus withdrawals. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			settled: {
				description:
					'Settled profit: realized plus income. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			economic: {
				description:
					'Economic profit: settled plus unrealized. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			volume: {
				description:
					'Traded volume, US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			volumeUsdc: {
				description:
					"Traded volume in USDC, as Polymarket's separate total. A number, or an exact decimal string when the value has more digits than a number can hold.",
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			trades: {
				type: 'integer',
				nullable: true,
				description:
					"Number of trades counted in the profit and loss breakdown. The profile's headline count is a separate figure.",
			},
		},
	}),
	'polymarket.Profile': () => ({
		type: 'object',
		properties: {
			wallet: { type: 'string' },
			name: {
				type: 'string',
				nullable: true,
				description:
					'Chosen username, as Polymarket sends it. Present even when the holder does not show it on their own profile (see `usernamePublic`).',
			},
			usernamePublic: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the holder shows the chosen username publicly on their profile.',
			},
			pseudonym: { type: 'string', nullable: true },
			image: { type: 'string', nullable: true },
		},
	}),
	'polymarket.Serie': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			slug: { type: 'string' },
			title: { type: 'string' },
			seriesType: { type: 'string', nullable: true },
			recurrence: {
				type: 'string',
				nullable: true,
				description:
					'How often a new event is added: `daily`, `weekly`, `monthly` and so on.',
			},
			description: { type: 'string', nullable: true },
			image: { type: 'string', nullable: true },
			icon: { type: 'string', nullable: true },
			status: {
				type: 'string',
				enum: ['open', 'closed', 'inactive'],
				description:
					"Polymarket's own state: `open`, `closed` or `inactive`. An open event or market can carry an end date in the past.",
			},
			active: { type: 'boolean' },
			closed: { type: 'boolean' },
			archived: { type: 'boolean' },
			featured: { type: 'boolean' },
			volume: {
				$ref: 'polymarket.Volume',
				description:
					"Traded volume of the series' events in US dollars. Polymarket reports the all-time and 24-hour figures for a series; the other windows are null.",
			},
			liquidity: {
				description:
					'Current liquidity in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			commentCount: { type: 'integer', nullable: true },
			startDate: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
		},
	}),
	'polymarket.Sport': () => ({
		type: 'object',
		properties: {
			gameId: { type: 'integer', nullable: true },
			league: { type: 'string', nullable: true },
			leagueName: { type: 'string', nullable: true },
			score: { type: 'string', nullable: true },
			period: { type: 'string', nullable: true },
			elapsed: { type: 'string', nullable: true },
			live: { type: 'boolean', nullable: true },
			ended: { type: 'boolean', nullable: true },
			startTime: { type: 'string', nullable: true },
			week: { type: 'integer', nullable: true },
			teams: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string' },
						abbreviation: { type: 'string', nullable: true },
						record: { type: 'string', nullable: true },
						logo: { type: 'string', nullable: true },
						ordering: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'polymarket.Stat': () => ({
		type: 'object',
		properties: {
			trades: {
				type: 'integer',
				nullable: true,
				description:
					"Polymarket's headline trade count for the profile. It is a different counter from the one in the profit and loss breakdown.",
			},
			biggestWin: {
				description:
					'Largest single win in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			profileViews: { type: 'integer', nullable: true },
			joinedAt: { type: 'string', nullable: true },
			volume: {
				description:
					'All-time traded volume in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			realizedPnl: {
				description:
					'All-time realized profit in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			portfolioValue: {
				description:
					'Current value of open positions, US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
		},
	}),
	'polymarket.Summary': () => ({
		type: 'object',
		properties: {
			requested: { type: 'integer' },
			found: { type: 'integer' },
			notFound: {
				type: 'integer',
				description:
					'Token ids with no data: unknown, or the market has closed and no longer has an order book.',
			},
		},
	}),
	'polymarket.Tags': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			label: { type: 'string' },
			slug: { type: 'string' },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
		},
	}),
	'polymarket.Volume': () => ({
		type: 'object',
		properties: {
			total: {
				description:
					'All-time traded volume in US dollars. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			day: {
				description:
					'Volume in the last 24 hours. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			week: {
				description:
					'Volume in the last 7 days. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			month: {
				description:
					'Volume in the last 30 days. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
			year: {
				description:
					'Volume in the last 365 days. A number, or an exact decimal string when the value has more digits than a number can hold.',
				anyOf: [{ type: 'number' }, { type: 'string' }, { nullable: true }],
			},
		},
	}),
};
