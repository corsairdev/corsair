// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const yahooFinanceOperations: Record<string, () => unknown> = {
	'yahooFinance.getAnalyst': () => ({
		vendorId: 'yahoo_finance.analyst.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/analyst',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
				recommendationTrend: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Analyst recommendation counts by period. Null when it is not available.',
				},
				upgradeDowngradeHistory: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Analyst rating changes with firm, from and to grade, action and date. Null when it is not available.',
				},
				financialData: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Analyst price targets and rating, cash, debt, revenue, margins, returns and growth. Null when it is not available.',
				},
				insights: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'The recommendation record (`targetPrice`, `provider`, `rating`) when available.',
				},
			},
		},
	}),
	'yahooFinance.getChart': () => ({
		vendorId: 'yahoo_finance.chart.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/chart',
		fields: [
			['symbol', 'path', 'symbol'],
			['interval', 'query', 'interval'],
			['range', 'query', 'range'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['events', 'query', 'events', 'comma'],
			['includeExtendedHours', 'query', 'includeExtendedHours'],
		],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
				interval: {
					type: 'string',
					enum: [
						'1m',
						'2m',
						'5m',
						'15m',
						'30m',
						'60m',
						'90m',
						'1h',
						'4h',
						'1d',
						'5d',
						'1wk',
						'1mo',
						'3mo',
					],
					description:
						'Bar size. Default: `1d`. `1m` bars cover the last 30 days, at most 8 days per request. `2m`, `5m`, `15m`, `30m` and `90m` cover at most 60 days; `60m`, `1h` and `4h` at most 730 days.',
				},
				range: {
					type: 'string',
					enum: [
						'1d',
						'5d',
						'1mo',
						'3mo',
						'6mo',
						'1y',
						'2y',
						'5y',
						'10y',
						'ytd',
						'max',
					],
					description:
						'A named window such as `1y`, `5y` or `max`. Ignored when `start` or `end` is sent; those define the window. Default: `1y` when neither is sent.',
				},
				start: {
					type: 'string',
					description:
						'Window start, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC. It takes precedence over `range`.',
				},
				end: {
					type: 'string',
					description:
						'Window end, as an ISO 8601 date or time or epoch seconds. It is exclusive: bars before it are returned. It takes precedence over `range`.',
				},
				events: {
					type: 'array',
					maxItems: 3,
					description:
						'Corporate events to include: `div`, `split`, `capitalGain`, comma-separated. Default: `div,split`.',
					items: { type: 'string', enum: ['div', 'split', 'capitalGain'] },
				},
				includeExtendedHours: {
					type: 'boolean',
					description:
						'Include pre-market and post-market bars. Default: false.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				interval: { type: 'string' },
				range: {
					type: 'string',
					nullable: true,
					description:
						'Named window, or null when explicit `start`/`end` were sent.',
				},
				bars: { type: 'integer' },
				truncated: {
					type: 'boolean',
					description:
						'True when the response was cut at the bar cap; narrow the window to get the rest.',
				},
				chart: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'The chart result: `meta`, `timestamp`, `indicators` and `events`, normalised. Epoch times are ISO 8601 UTC.',
				},
			},
		},
	}),
	'yahooFinance.getEarnings': () => ({
		vendorId: 'yahoo_finance.earnings.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/earnings',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
				earnings: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Quarterly and yearly earnings and revenue, with estimates and reported figures. Null when it is not available.',
				},
				earningsHistory: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Recent quarters with estimate, actual, difference and surprise percentage. Null when it is not available.',
				},
				earningsTrend: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Forward earnings and revenue estimates by period, with growth and analyst revisions. Null when it is not available.',
				},
				earningsGaap: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'GAAP earnings and revenue by quarter and year. Null when it is not available.',
				},
				earningsNonGaap: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Non-GAAP earnings and revenue by quarter and year. Null when it is not available.',
				},
				calendarEvents: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Next earnings date, earnings estimate range and dividend dates. Null when it is not available.',
				},
			},
		},
	}),
	'yahooFinance.getFund': () => ({
		vendorId: 'yahoo_finance.fund.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/fund',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
				fundProfile: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						"Fund family, category, legal type, expense ratio, total net assets in millions of the fund's currency, inception date and brokerages. Null when it is not available.",
				},
				fundPerformance: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Fund returns over several periods and category comparisons, plus risk measures such as beta, Sharpe ratio and standard deviation. Null when it is not available.',
				},
				topHoldings: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						"The fund's largest holdings with symbol, name and percentage of assets, plus asset, sector and bond-rating weights. Null when it is not available.",
				},
			},
		},
	}),
	'yahooFinance.getHolders': () => ({
		vendorId: 'yahoo_finance.holders.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/holders',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
				institutionOwnership: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Institutional holders with report date, shares, value and percent held. Null when it is not available.',
				},
				fundOwnership: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Fund holders with report date, shares, value and percent held. Null when it is not available.',
				},
				majorHoldersBreakdown: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Insider and institutional ownership percentages and institution count. Null when it is not available.',
				},
				majorDirectHolders: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Direct holders with name, relation, latest transaction date and position. Null when it is not available.',
				},
			},
		},
	}),
	'yahooFinance.getIndustry': () => ({
		vendorId: 'yahoo_finance.industry.get',
		method: 'GET',
		path: '/v1/yahoo-finance/industries/{industry}',
		fields: [['industry', 'path', 'industry']],
		input: {
			type: 'object',
			properties: {
				industry: {
					type: 'string',
					minLength: 1,
					maxLength: 80,
					description:
						'Industry key such as `software-infrastructure`, 1 to 80 characters; case-insensitive, spaces or underscores become hyphens.',
				},
			},
			required: ['industry'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				industry: { type: 'string' },
				data: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Overview, performance, top companies, performing and growth companies and research reports.',
				},
			},
		},
	}),
	'yahooFinance.getInsiders': () => ({
		vendorId: 'yahoo_finance.insiders.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/insiders',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
				insiderHolders: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Insider holders with name, relation, transaction description, latest transaction date and position. Null when it is not available.',
				},
				insiderTransactions: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Insider transactions with filer, transaction text, date, shares, value and ownership. Null when it is not available.',
				},
				netSharePurchaseActivity: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Insider buying and selling over the recent period, with net share and percent figures. Null when it is not available.',
				},
			},
		},
	}),
	'yahooFinance.getInsights': () => ({
		vendorId: 'yahoo_finance.insights.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/insights',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				insights: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Technical events, key technicals, valuation, company snapshot, recommendation, research reports, SEC reports and significant developments.',
				},
			},
		},
	}),
	'yahooFinance.getInstrument': () => ({
		vendorId: 'yahoo_finance.instrument.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}',
		fields: [
			['symbol', 'path', 'symbol'],
			['region', 'query', 'region'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
				region: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						'Market region, a two-letter code such as `US`, `GB` or `JP`.',
				},
				language: {
					type: 'string',
					maxLength: 24,
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$',
					description:
						'Language tag for names and news, e.g. `en-US` or `ja-JP`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: {
					type: 'string',
					description:
						"The symbol the quote resolved to, in Yahoo Finance's own capitalisation; the asked-for symbol when the lookup found nothing.",
				},
				instrument: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
				},
				quoteType: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
				},
				sources: {
					type: 'object',
					properties: {
						quote: { type: 'string', enum: ['ok', 'empty', 'not_found'] },
						quoteType: { type: 'string', enum: ['ok', 'empty', 'unavailable'] },
					},
				},
			},
		},
	}),
	'yahooFinance.getMarket': () => ({
		vendorId: 'yahoo_finance.market.get',
		method: 'GET',
		path: '/v1/yahoo-finance/markets',
		fields: [
			['region', 'query', 'region'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				region: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						'Market region, a two-letter code such as `US`, `GB` or `JP`.',
				},
				language: {
					type: 'string',
					maxLength: 24,
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$',
					description:
						'Language tag for names and news, e.g. `en-US` or `ja-JP`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				region: { type: 'string' },
				summary: {
					type: 'array',
					description:
						'Indices, futures and crypto from the market summary. The summary list is the same for every region.',
					items: { type: 'object', additionalProperties: true },
				},
				clock: { type: 'object', nullable: true, additionalProperties: true },
				lists: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Ticker lists for currencies, commodities, bonds and world indices.',
				},
				currencies: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.getOptions': () => ({
		vendorId: 'yahoo_finance.options.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/options',
		fields: [
			['symbol', 'path', 'symbol'],
			['expiration', 'query', 'expiration'],
			['straddle', 'query', 'straddle'],
		],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
				expiration: {
					type: 'string',
					description:
						'Expiry date in ISO 8601 form, for example `2026-12-18`. Must be one of the dates returned in `expirations`; omit it for the nearest expiry.',
				},
				straddle: {
					type: 'boolean',
					description: 'Pair calls and puts by strike. Default: false.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				expirations: { type: 'array', items: { type: 'string' } },
				strikes: { type: 'array', items: { type: 'number' } },
				hasMiniOptions: { type: 'boolean', nullable: true },
				quote: { type: 'object', nullable: true, additionalProperties: true },
				options: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
			},
		},
	}),
	'yahooFinance.getProfile': () => ({
		vendorId: 'yahoo_finance.profile.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/profile',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
				assetProfile: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Company address, website, sector and industry keys, business summary, employee count and officers. Null when it is not available.',
				},
				summaryProfile: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Shorter address, sector and industry keys, business summary and officers shared by many instrument kinds. Null when it is not available.',
				},
			},
		},
	}),
	'yahooFinance.getScreener': () => ({
		vendorId: 'yahoo_finance.screener.get',
		method: 'GET',
		path: '/v1/yahoo-finance/screeners/{screenerId}',
		fields: [
			['screenerId', 'path', 'screenerId'],
			['limit', 'query', 'limit'],
			['offset', 'query', 'offset'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				screenerId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 80 },
						{ type: 'integer' },
					],
					description:
						'Predefined screener id from the screeners list, e.g. `equity` or `MOST_ACTIVES`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Page size as an integer from 1 to 250. Default: 50.',
				},
				offset: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000,
					description:
						'Zero-based position to begin the list at. Default: 0; maximum: 1,000,000. Only the first 10,000 rows are available; past that the page is empty.',
				},
				sort: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Sort field from the screener field catalogue. Default: the screener's own order. An unknown field is refused for equity and ETF screens; other types are sent as given.",
				},
				order: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'Sort direction. Default: `desc`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['screenerId'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				screenerId: { type: 'string' },
				canonicalName: { type: 'string', nullable: true },
				title: { type: 'string', nullable: true },
				description: { type: 'string', nullable: true },
				quoteType: { type: 'string', nullable: true },
				total: { type: 'integer', nullable: true },
				start: { type: 'integer' },
				count: { type: 'integer' },
				quotes: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				page: { $ref: 'yahooFinance.Page' },
				windowClamped: {
					type: 'boolean',
					description:
						'True when the requested offset is past the reachable rows (later rows would repeat earlier ones); the page then carries only the rows inside the requested window.',
				},
			},
		},
	}),
	'yahooFinance.getSector': () => ({
		vendorId: 'yahoo_finance.sector.get',
		method: 'GET',
		path: '/v1/yahoo-finance/sectors/{sector}',
		fields: [['sector', 'path', 'sector']],
		input: {
			type: 'object',
			properties: {
				sector: {
					type: 'string',
					minLength: 1,
					maxLength: 80,
					description:
						'Sector key such as `technology`, 1 to 80 characters; case-insensitive, spaces or underscores become hyphens.',
				},
			},
			required: ['sector'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				sector: { type: 'string' },
				data: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Overview, performance, top companies, ETFs, funds, industries and research reports.',
				},
			},
		},
	}),
	'yahooFinance.getStatistics': () => ({
		vendorId: 'yahoo_finance.statistics.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/statistics',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
				defaultKeyStatistics: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Valuation, share count, float, short interest, ownership, beta and fiscal-period statistics. Null when it is not available.',
				},
				summaryDetail: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Market cap, previous close, day and 52-week ranges, dividend and yield, volume, bid and ask. Null when it is not available.',
				},
				financialData: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Analyst price targets and rating, cash, debt, revenue, margins, returns and growth. Null when it is not available.',
				},
				valuation: {
					type: 'array',
					description:
						'The nine valuation ratios, each with its raw `metric` id and a readable `label`.',
					items: {
						type: 'object',
						properties: {
							metric: { type: 'string' },
							periodType: { type: 'string', nullable: true },
							asOfDate: { type: 'string', nullable: true },
							currency: { type: 'string', nullable: true },
							value: {
								anyOf: [
									{ type: 'number' },
									{ type: 'string' },
									{ type: 'boolean' },
									{ nullable: true },
								],
							},
							label: {
								type: 'string',
								nullable: true,
								description:
									'Ratio name: marketCap, enterpriseValue, trailingPE, forwardPE, pegRatio, priceToSales, priceToBook, enterpriseValueToRevenue or enterpriseValueToEbitda.',
							},
						},
					},
				},
			},
		},
	}),
	'yahooFinance.getTranscript': () => ({
		vendorId: 'yahoo_finance.transcript.get',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/transcripts/{eventId}',
		fields: [
			['symbol', 'path', 'symbol'],
			['eventId', 'path', 'eventId'],
		],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
				eventId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 9999999999 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Transcript event id from the transcripts list, 1 to 9999999999.',
				},
			},
			required: ['eventId', 'symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				eventId: { type: 'integer' },
				reason: {
					type: 'string',
					nullable: true,
					enum: ['no_transcript_key', 'not_found', null],
					description:
						'`no_transcript_key` when the company has no transcript key (an ETF, for example); otherwise null.',
				},
				transcript: {
					type: 'object',
					nullable: true,
					additionalProperties: true,
					description:
						'Speakers, paragraphs (with sentence and word timing), one copy of the full text and metadata.',
				},
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.listCalendar': () => ({
		vendorId: 'yahoo_finance.calendar.list',
		method: 'GET',
		path: '/v1/yahoo-finance/calendar',
		fields: [
			['type', 'query', 'type'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['region', 'query', 'region'],
			['language', 'query', 'language'],
			['limit', 'query', 'limit'],
			['offset', 'query', 'offset'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				type: {
					type: 'string',
					enum: ['earnings', 'economic', 'splits', 'ipo'],
					description:
						'Calendar: `earnings`, `economic`, `splits` or `ipo`. Default: `earnings`.',
				},
				from: {
					type: 'string',
					description:
						'Window start, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				to: {
					type: 'string',
					description:
						'Window end: an ISO 8601 date or time. It is exclusive. Epoch seconds are also accepted.',
				},
				region: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						'Market region, a two-letter code such as `US`, `GB` or `JP`.',
				},
				language: {
					type: 'string',
					maxLength: 24,
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$',
					description:
						'Language tag for names and news, e.g. `en-US` or `ja-JP`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Page size as an integer from 1 to 250. Default: 100.',
				},
				offset: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000,
					description:
						'Zero-based position to begin the list at. Default: 0; maximum: 1,000,000. Only the first 10,000 rows are available; past that the page is empty.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['from', 'to'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				type: { type: 'string' },
				from: { type: 'string' },
				to: { type: 'string' },
				total: { type: 'integer', nullable: true },
				start: { type: 'integer' },
				count: { type: 'integer' },
				events: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				page: { $ref: 'yahooFinance.Page' },
			},
		},
	}),
	'yahooFinance.listFilings': () => ({
		vendorId: 'yahoo_finance.filings.list',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/filings',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				filings: {
					type: 'array',
					description:
						'SEC filings with `type` (also `formType`), title, date and EDGAR link.',
					items: { type: 'object', additionalProperties: true },
				},
				reports: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.listFinancials': () => ({
		vendorId: 'yahoo_finance.financials.list',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/financials',
		fields: [
			['symbol', 'path', 'symbol'],
			['statement', 'query', 'statement'],
			['period', 'query', 'period'],
		],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
				statement: {
					type: 'string',
					enum: ['income', 'balance-sheet', 'cash-flow'],
					description: 'Statement to return. Default: `income`.',
				},
				period: {
					type: 'string',
					enum: ['annual', 'quarterly', 'trailing'],
					description: 'Statement period. Default: `annual`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				statement: {
					type: 'string',
					description:
						'Statement returned: `income`, `balance-sheet` or `cash-flow`.',
				},
				period: { type: 'string' },
				metrics: { type: 'array', items: { type: 'string' } },
				series: { type: 'array', items: { $ref: 'yahooFinance.Serie' } },
				points: { type: 'array', items: { $ref: 'yahooFinance.Point' } },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.listFundamentals': () => ({
		vendorId: 'yahoo_finance.fundamentals.list',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/fundamentals',
		fields: [
			['symbol', 'path', 'symbol'],
			['metrics', 'query', 'metrics', 'comma'],
			['period', 'query', 'period'],
		],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
				metrics: {
					type: 'array',
					minItems: 1,
					maxItems: 100,
					description:
						'Metric names such as `TotalRevenue`, `NetIncome` or `FreeCashFlow`, 1 to 100, comma-separated. Unknown names are refused.',
					items: { type: 'string', minLength: 1, maxLength: 80 },
				},
				period: {
					type: 'string',
					enum: ['annual', 'quarterly', 'trailing'],
					description: 'Statement period. Default: `annual`.',
				},
			},
			required: ['metrics', 'symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				period: { type: 'string' },
				metrics: { type: 'array', items: { type: 'string' } },
				series: { type: 'array', items: { $ref: 'yahooFinance.Serie' } },
				points: { type: 'array', items: { $ref: 'yahooFinance.Point' } },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.listNews': () => ({
		vendorId: 'yahoo_finance.news.list',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/news',
		fields: [
			['symbol', 'path', 'symbol'],
			['region', 'query', 'region'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
				region: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						'Market region, a two-letter code such as `US`, `GB` or `JP`.',
				},
				language: {
					type: 'string',
					maxLength: 24,
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$',
					description:
						'Language tag for names and news, e.g. `en-US` or `ja-JP`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				items: {
					type: 'array',
					items: {
						type: 'object',
						additionalProperties: true,
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							publisher: {
								type: 'string',
								nullable: true,
								description:
									"Publisher name, or the article's domain when no name is provided.",
							},
							link: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							relatedTickers: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.listQuotes': () => ({
		vendorId: 'yahoo_finance.quotes.list',
		method: 'GET',
		path: '/v1/yahoo-finance/quotes',
		fields: [
			['symbols', 'query', 'symbols', 'comma'],
			['region', 'query', 'region'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				symbols: {
					type: 'array',
					minItems: 1,
					maxItems: 200,
					description:
						'Symbols, comma-separated, 1 to 200, e.g. `AAPL,MSFT`. Duplicates are dropped.',
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 40,
						pattern: '^[A-Za-z0-9^=.-]+$',
						description:
							'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
					},
				},
				region: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						'Market region, a two-letter code such as `US`, `GB` or `JP`.',
				},
				language: {
					type: 'string',
					maxLength: 24,
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$',
					description:
						'Language tag for names and news, e.g. `en-US` or `ja-JP`.',
				},
			},
			required: ['symbols'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						additionalProperties: true,
						properties: {
							symbol: { type: 'string' },
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found'],
								description:
									'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
							},
							instrument: {
								type: 'object',
								nullable: true,
								additionalProperties: true,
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
	'yahooFinance.listRelated': () => ({
		vendorId: 'yahoo_finance.related.list',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/related',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				recommendations: {
					type: 'array',
					items: {
						type: 'object',
						additionalProperties: true,
						properties: {
							symbol: { type: 'string' },
							score: { type: 'number', nullable: true },
						},
					},
				},
				recommendedSymbols: { type: 'array', items: { type: 'string' } },
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.listScreenerFields': () => ({
		vendorId: 'yahoo_finance.screener.fields.list',
		method: 'GET',
		path: '/v1/yahoo-finance/screener/fields',
		fields: [
			['instrumentType', 'query', 'instrumentType'],
			['includePremium', 'query', 'includePremium'],
		],
		input: {
			type: 'object',
			properties: {
				instrumentType: {
					type: 'string',
					enum: [
						'equity',
						'etf',
						'mutualfund',
						'crypto',
						'index',
						'future',
						'currency',
						'option',
					],
					description: 'Instrument type. Default: `equity`.',
				},
				includePremium: {
					type: 'boolean',
					description: 'Include fields flagged premium. Default: false.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				instrumentType: { type: 'string' },
				fields: {
					type: 'array',
					items: {
						type: 'object',
						additionalProperties: true,
						properties: {
							fieldId: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
							sortable: { type: 'boolean', nullable: true },
							dropdownSupported: { type: 'boolean', nullable: true },
							deprecated: { type: 'boolean', nullable: true },
							isPremium: { type: 'boolean', nullable: true },
							responseField: { type: 'string', nullable: true },
							categoryId: { type: 'string', nullable: true },
							categoryName: { type: 'string', nullable: true },
						},
					},
				},
				categories: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				count: { type: 'integer' },
			},
		},
	}),
	'yahooFinance.listScreeners': () => ({
		vendorId: 'yahoo_finance.screeners.list',
		method: 'GET',
		path: '/v1/yahoo-finance/screeners',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				screeners: {
					type: 'array',
					items: {
						type: 'object',
						additionalProperties: true,
						properties: {
							id: { type: 'string' },
							canonicalName: { type: 'string' },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							quoteType: { type: 'string', nullable: true },
						},
					},
				},
				count: { type: 'integer' },
			},
		},
	}),
	'yahooFinance.listTranscripts': () => ({
		vendorId: 'yahoo_finance.transcripts.list',
		method: 'GET',
		path: '/v1/yahoo-finance/instruments/{symbol}/transcripts',
		fields: [['symbol', 'path', 'symbol']],
		input: {
			type: 'object',
			properties: {
				symbol: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[A-Za-z0-9^=.-]+$',
					description:
						'Ticker symbol, case-insensitive, e.g. `AAPL`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `7203.T`.',
				},
			},
			required: ['symbol'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. HTTP 200 for both outcomes; branch on this field.',
				},
				symbol: { type: 'string' },
				transcripts: {
					type: 'array',
					description:
						'The newest transcripts: title, fiscal year and period, date, event id and page URL.',
					items: { type: 'object', additionalProperties: true },
				},
				sources: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						enum: ['ok', 'empty', 'not_found', 'unavailable'],
						description:
							'`ok`: the section is filled. `empty`: there are no records. `not_found`: the entity does not exist. `unavailable`: this optional section is temporarily unavailable; the rest is complete and `degraded` is true.',
					},
				},
			},
		},
	}),
	'yahooFinance.listTrending': () => ({
		vendorId: 'yahoo_finance.trending.list',
		method: 'GET',
		path: '/v1/yahoo-finance/trending',
		fields: [
			['region', 'query', 'region'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				region: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						'Market region, a two-letter code such as `US`, `GB` or `JP`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description:
						'Number of trending symbols to return, 1 to 250. Default: 25.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				region: { type: 'string' },
				count: { type: 'integer' },
				symbols: { type: 'array', items: { type: 'string' } },
				quotes: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
			},
		},
	}),
	'yahooFinance.lookup': () => ({
		vendorId: 'yahoo_finance.lookup',
		method: 'GET',
		path: '/v1/yahoo-finance/lookup',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['offset', 'query', 'offset'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text to search for, e.g. `apple`, `toyota` or `AAPL`.',
				},
				type: {
					type: 'string',
					enum: [
						'equity',
						'etf',
						'mutualfund',
						'index',
						'future',
						'currency',
						'cryptocurrency',
					],
					description: 'Instrument kind. Default: every kind.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Page size as an integer from 1 to 250. Default: 25.',
				},
				offset: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000,
					description:
						'Zero-based position to begin the list at. Default: 0; maximum: 1,000,000. Only the first 10,000 rows are available; past that the page is empty.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				query: { type: 'string' },
				type: { type: 'string', nullable: true },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Not reported by this endpoint; always null. Use `page.hasMore` and `count` to page.',
				},
				start: { type: 'integer' },
				count: { type: 'integer' },
				documents: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				page: { $ref: 'yahooFinance.Page' },
				windowClamped: {
					type: 'boolean',
					description:
						'True when the requested start is past the reachable rows; only rows inside the requested window are returned.',
				},
			},
		},
	}),
	'yahooFinance.search': () => ({
		vendorId: 'yahoo_finance.search',
		method: 'GET',
		path: '/v1/yahoo-finance/search',
		fields: [
			['query', 'query', 'query'],
			['region', 'query', 'region'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text to search for, e.g. `apple`, `toyota` or `AAPL`.',
				},
				region: {
					type: 'string',
					pattern: '^[A-Z]{2}$',
					description:
						'Market region, a two-letter code such as `US`, `GB` or `JP`.',
				},
				language: {
					type: 'string',
					maxLength: 24,
					pattern: '^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$',
					description:
						'Language tag for names and news, e.g. `en-US` or `ja-JP`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				query: { type: 'string' },
				count: { type: 'integer', nullable: true },
				quotes: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				news: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				lists: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				researchReports: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				screenerFieldResults: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
			},
		},
	}),
	'yahooFinance.searchScreener': () => ({
		vendorId: 'yahoo_finance.screener.search',
		method: 'POST',
		path: '/v1/yahoo-finance/screener',
		fields: [
			['instrumentType', 'body', 'instrumentType'],
			['filters', 'body', 'filters'],
			['query', 'body', 'query'],
			['sort', 'body', 'sort'],
			['order', 'body', 'order'],
			['limit', 'body', 'limit'],
			['offset', 'body', 'offset'],
			['cursor', 'body', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				instrumentType: {
					type: 'string',
					enum: [
						'equity',
						'etf',
						'mutualfund',
						'crypto',
						'index',
						'future',
						'currency',
						'option',
					],
					description:
						'Instrument type to screen. Default: `equity`. Crypto and currency screens are not limited to US instruments.',
				},
				filters: {
					type: 'array',
					maxItems: 20,
					description:
						'Filters combined with AND. Each is `{field, operator, value|values}`; the operator defaults to `EQ`. As JSON text: `[{"field":"sector","operator":"EQ","value":"Technology"}]`. When no filter sets `region` or `exchange`, equity, ETF, mutual fund, index, future and option screens are limited to US instruments; crypto and currency screens are not. Currency screens have no exchange filter. An unknown field is refused for equity and ETF screens (use the field catalogue); other instrument types pass fields through as given.',
					items: {
						type: 'object',
						required: ['field'],
						additionalProperties: true,
						properties: {
							field: { type: 'string', minLength: 1, maxLength: 200 },
							operator: {
								type: 'string',
								enum: [
									'EQ',
									'GT',
									'GTE',
									'LT',
									'LTE',
									'BTWN',
									'GTELT',
									'MATCH_PHRASE',
									'MATCH_ANY',
									'MATCH_ALL',
									'MUST_NOT',
								],
							},
							value: {
								anyOf: [
									{ type: 'string' },
									{ type: 'number' },
									{ type: 'boolean' },
								],
							},
							values: {
								type: 'array',
								maxItems: 20,
								items: {
									anyOf: [
										{ type: 'string' },
										{ type: 'number' },
										{ type: 'boolean' },
									],
								},
							},
						},
					},
				},
				query: {
					type: 'object',
					additionalProperties: true,
					description:
						'Raw screener query, for filters the structured form cannot express. It is sent as-is and no US default is added.',
				},
				sort: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Sort field from the screener field catalogue. Default: `intradaymarketcap` for equity and crypto, `ticker` for other types. An unknown field is refused for equity and ETF screens; other types are sent as given.',
				},
				order: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort direction. Default: `desc`, except `asc` (A to Z) when no `sort` is given and the type sorts by `ticker` (ETF, mutual fund, index, future, currency and option).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Page size as an integer from 1 to 250. Default: 50.',
				},
				offset: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000,
					description:
						'Zero-based position to begin the list at. Default: 0; maximum: 1,000,000. Only the first 10,000 rows are available; past that the page is empty.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			additionalProperties: true,
			properties: {
				instrumentType: { type: 'string' },
				total: { type: 'integer', nullable: true },
				start: { type: 'integer' },
				count: { type: 'integer' },
				quotes: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
				page: { $ref: 'yahooFinance.Page' },
				windowClamped: {
					type: 'boolean',
					description:
						'True when the requested offset is past the reachable rows; the page then carries only the rows inside the requested window.',
				},
			},
		},
	}),
};
export const yahooFinanceDefinitions: Record<string, () => unknown> = {
	'yahooFinance.Page': () => ({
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
	'yahooFinance.Point': () => ({
		type: 'object',
		properties: {
			metric: { type: 'string' },
			periodType: { type: 'string', nullable: true },
			asOfDate: { type: 'string', nullable: true },
			currency: { type: 'string', nullable: true },
			value: {
				anyOf: [
					{ type: 'number' },
					{ type: 'string' },
					{ type: 'boolean' },
					{ nullable: true },
				],
			},
		},
	}),
	'yahooFinance.Serie': () => ({
		type: 'object',
		properties: {
			metric: { type: 'string' },
			points: { type: 'array', items: { $ref: 'yahooFinance.Point' } },
		},
	}),
};
