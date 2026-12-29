import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/* What goes in. The names are the ones OddsRelay uses, so its documentation applies as it is. Lists are arrays here. */

const key = z
	.string()
	.regex(/^[^\s,]{1,120}$/, 'one key without spaces or commas, such as soccer');
const keys = (max: number) => z.array(key).min(1).max(max);
const regionCode = z
	.string()
	.regex(
		/^[a-z][a-z0-9_-]{1,19}$/,
		'a region code in small letters, such as uk',
	);
const region = regionCode
	.optional()
	.describe(
		'One region code from regions.list, such as uk or us. Without it OddsRelay reads uk, or names the code to send.',
	);
const instant = z
	.string()
	.regex(
		/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,9})?)?(Z|[+-]\d{2}:\d{2})$/,
		'a date and time with its time zone, such as 2026-12-29T18:00:00Z',
	);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'a day such as 2026-12-27');
const commenceTimeFrom = instant
	.optional()
	.describe('Only events that start at this time or later.');
const commenceTimeTo = instant
	.optional()
	.describe('Only events that start at this time or earlier.');
const cursor = z
	.string()
	.min(1)
	.max(2000)
	.optional()
	.describe(
		'meta.next_cursor of the page before, with everything else the same. It works for 5 minutes.',
	);
const limit = (max: number) => z.int().min(1).max(max);
const eventId = z
	.string()
	.regex(/^[A-Za-z0-9_-]{1,120}$/, 'an event ID such as or_evt_da71d5873e85');
const eventIds = z.array(eventId).min(1).max(50);
const sports = keys(20).describe(
	'Keys from sports.list: a whole sport such as soccer, or a competition such as soccer_english_premier_league.',
);
const leagues = z
	.array(
		z
			.string()
			.trim()
			.regex(/^[^,]{1,200}$/, 'one name without a comma'),
	)
	.min(1)
	.max(40)
	.optional()
	.describe('Names of competitions, such as Premier League.');
const oddsFormat = z
	.enum(['decimal', 'american'])
	.optional()
	.describe('decimal (the default) or american.');
const exchangeKeys = keys(4)
	.optional()
	.describe(
		'Only these betting exchanges, by their keys from bookmakers.list.',
	);

/** On every operation that spends tokens. */
const spending = {
	maxTokens: z
		.int()
		.min(0)
		.default(500)
		.describe(
			'The most tokens this call may spend, 500 when left out. Above it nothing is read and nothing is spent. Ask the person before you raise it.',
		),
	quote: z
		.literal(true)
		.optional()
		.describe('true: only say what this call would cost. It is free.'),
};
const past = {
	region,
	bookmakers: keys(40)
		.optional()
		.describe(
			'Only these bookmakers, by their keys from bookmakers.list. The price stays the same, and the answer gets shorter.',
		),
	exchanges: exchangeKeys,
	exchangesOnly: z
		.literal(true)
		.optional()
		.describe('true: leave the bookmakers out.'),
	bookmakersOnly: z
		.literal(true)
		.optional()
		.describe('true: leave the exchanges out.'),
	cursor,
	...spending,
};
const pastMarkets = keys(20).describe(
	'Market keys of the raw board from coverage.get, such as h2h or over_under. The price stays the same, and the answer gets shorter.',
);
const pastSports = keys(20).describe(
	"Sport keys, or the start of one: soccer, soccer_premier_league. Here they are compared with an event's sport_key, not with its competition_key, so a key from sports.search can miss events without an error. To find the right ones, call events.listStates with that key, the state started, and commenceTimeFrom and commenceTimeTo around the time the events started, such as 2026-12-26T00:00:00Z and 2026-12-27T00:00:00Z. Read all its pages and pass each different sport_key.",
);
const bothSides = (args: {
	exchanges?: string[];
	exchangesOnly?: true;
	bookmakersOnly?: true;
}) => !(args.bookmakersOnly && (args.exchanges || args.exchangesOnly));
const ONE_SIDE = 'bookmakersOnly leaves no exchange to ask for';

const boards = [
	'standard',
	'2up',
	'dutching',
	'each-way',
	'extra-place',
	'bog',
] as const;
const product = z.enum([...boards, 'raw']);
const wholeSport = key
	.optional()
	.describe('Only this sport, such as soccer. It keeps the answer short.');
const oneBookmaker = key
	.optional()
	.describe('Only this bookmaker or exchange, by its key.');

export const oddsrelayEndpointInputSchemas = {
	'sports.search': z.strictObject({
		search: z
			.string()
			.trim()
			.min(1)
			.max(100)
			.describe(
				'Words from the name, such as english premier league, nba or tennis. Every word has to be in it.',
			),
		region,
	}),
	'sports.list': z.strictObject({ region, cursor }),
	'events.list': z.strictObject({
		sport: key.describe(
			'One key from sports.list: a whole sport such as tennis, or a competition.',
		),
		eventIds: eventIds.optional().describe('Only these events.'),
		commenceTimeFrom,
		commenceTimeTo,
		region,
		cursor,
	}),
	'events.listStates': z
		.strictObject({
			sports: sports.optional(),
			leagues,
			eventIds: eventIds
				.optional()
				.describe(
					'Look these events up, whatever their state. An ID that was merged brings the event it is now.',
				),
			states: z
				.array(z.enum(['scheduled', 'started', 'gone', 'merged']))
				.min(1)
				.optional()
				.describe(
					'Which states, scheduled when left out. The others need commenceTimeFrom and commenceTimeTo, at most 7 days apart.',
				),
			commenceTimeFrom,
			commenceTimeTo,
			region,
			limit: limit(1000).optional().describe('Events per page, 1000 at most.'),
			cursor,
		})
		.refine((args) => !(args.eventIds && args.cursor), {
			message: 'eventIds always bring one page, so there is no cursor',
			path: ['cursor'],
		}),
	'events.listChanges': z.strictObject({
		since: z
			.string()
			.regex(
				/^[0-9a-fA-F]{8}\.\d{1,20}$/,
				'a position such as 6a1b2c3d.1234, from meta.since or meta.next_since',
			)
			.describe(
				'meta.since of the first page of events.listStates, or meta.next_since of the call before.',
			),
		sports: sports.optional(),
		leagues,
		eventIds: eventIds.optional().describe('Only these events.'),
		commenceTimeFrom,
		commenceTimeTo,
		region,
		limit: limit(5000)
			.optional()
			.describe('Changes per call, 1000 when left out.'),
	}),
	'bookmakers.list': z.strictObject({ region }),
	'regions.list': z.strictObject({}),
	'coverage.get': z.strictObject({
		product: product.describe(
			'Which board. raw has the market keys for odds.getRaw and for the past.',
		),
		sport: wholeSport,
		bookmaker: oneBookmaker,
		region,
	}),
	'coverage.getForKey': z.strictObject({
		product: product.describe('Which board.'),
		sport: wholeSport,
		bookmaker: oneBookmaker,
		region,
	}),
	'odds.getBoard': z
		.strictObject({
			type: z
				.enum(boards)
				.describe(
					'standard: back and lay prices. 2up: bookmakers that pay out early at two goals up. dutching: the best prices that cover every outcome. each-way and extra-place: racing places. bog: best odds guaranteed.',
				),
			sports,
			markets: keys(20)
				.optional()
				.describe(
					'Market keys of this board from coverage.get, such as h2h or totals. Needed for standard and dutching, where every market adds to the price.',
				),
			bookmakers: keys(40)
				.optional()
				.describe(
					'Bookmaker keys from bookmakers.list. Name them: all of them cost far more on standard and dutching.',
				),
			exchanges: exchangeKeys,
			commenceTimeFrom,
			commenceTimeTo,
			inPlay: z
				.enum(['exclude', 'only'])
				.optional()
				.describe(
					'only: the events in play. For standard and dutching. Without it they are left out.',
				),
			oddsFormat: oddsFormat.describe(
				'decimal (the default) or american. standard and dutching have decimal only.',
			),
			region: regionCode
				.optional()
				.describe('The matched boards are for uk, the UK and Ireland, only.'),
			...spending,
		})
		.refine(
			(args) => !!args.markets || !['standard', 'dutching'].includes(args.type),
			{
				message:
					'name the markets you need. standard and dutching charge for every market when none is named. coverage.get lists them',
				path: ['markets'],
			},
		),
	'odds.getRaw': z
		.strictObject({
			sports: sports.optional(),
			eventIds: eventIds
				.optional()
				.describe(
					'Only these events, by their IDs from events.list. This is the way to pay for a few events: a competition or a time window alone costs as much as the whole sport.',
				),
			markets: keys(20).describe(
				'Market keys of the raw board from coverage.get, such as h2h or over_under. Each one adds to the price.',
			),
			bookmakers: keys(40)
				.optional()
				.describe(
					'Only these bookmakers or exchanges, by their keys from bookmakers.list. Without it every one is read and paid for.',
				),
			requireBookmakers: keys(40)
				.optional()
				.describe(
					'Only events that every one of these bookmakers has a price for.',
				),
			leagues,
			region: z
				.union([regionCode, z.array(regionCode).min(1).max(30)])
				.optional()
				.describe(
					'One region code from regions.list, or a list of them that is read as one board and priced as their sum. uk is always asked alone. Without it OddsRelay reads uk, or names the code to send.',
				),
			inPlay: z
				.enum(['exclude', 'include', 'only'])
				.optional()
				.describe(
					'exclude: before the start only, the default for sports. include: also in play, the default for eventIds. only: in play only.',
				),
			commenceTimeFrom,
			commenceTimeTo,
			updatedSince: z
				.string()
				.regex(
					/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/,
					'a time in the form 2026-12-29T18:00:00Z',
				)
				.optional()
				.describe('Only bookmakers whose prices moved at this time or later.'),
			exchangesOnly: z
				.literal(true)
				.optional()
				.describe('true: leave the bookmakers out.'),
			includeLinks: z
				.literal(true)
				.optional()
				.describe("true: add the link to each bookmaker's page of the event."),
			includeLiquidity: z
				.boolean()
				.optional()
				.describe('false: leave out how much can be staked on an exchange.'),
			includeReadTimes: z
				.literal(true)
				.optional()
				.describe('true: say when each bookmaker was last read.'),
			oddsFormat,
			limit: limit(250)
				.default(25)
				.describe('Events per page, 25 when left out and 250 at most.'),
			cursor,
			...spending,
		})
		.refine((args) => !!args.sports || !!args.eventIds, {
			message: 'name sports, or eventIds from events.list',
			path: ['sports'],
		})
		.refine(
			(args) =>
				!Array.isArray(args.region) ||
				args.region.length === 1 ||
				!args.region.includes('uk'),
			{ message: 'uk is asked in a call of its own', path: ['region'] },
		),
	'odds.getEvent': z.strictObject({
		id: eventId.describe('The ID of the event, or_evt_…, from events.list.'),
		region,
		inPlay: z
			.enum(['exclude', 'include', 'only'])
			.default('include')
			.describe(
				'include: before the start and in play, the default here. exclude: before the start only. only: in play only.',
			),
		includeLinks: z
			.literal(true)
			.optional()
			.describe("true: add the link to each bookmaker's page of the event."),
		includeLiquidity: z
			.boolean()
			.optional()
			.describe('false: leave out how much can be staked on an exchange.'),
		includeReadTimes: z
			.literal(true)
			.optional()
			.describe('true: say when each bookmaker was last read.'),
		oddsFormat,
		...spending,
	}),
	'historical.getOdds': z
		.strictObject({
			date: instant.describe(
				'The time to look back to. The prices are the ones that stood then. meta.previous_timestamp and meta.next_timestamp lead to the changes before and after it.',
			),
			sports: pastSports,
			markets: pastMarkets,
			eventIds: eventIds.optional().describe('Only these events.'),
			oddsFormat,
			includeLiquidity: z
				.boolean()
				.optional()
				.describe('false: leave out how much could be staked on an exchange.'),
			limit: limit(250)
				.optional()
				.describe(
					'Events per page, 250 when left out. Each page has the same price, so fewer events cost more in all.',
				),
			...past,
		})
		.refine(bothSides, { message: ONE_SIDE, path: ['bookmakersOnly'] }),
	'historical.getEventOdds': z
		.strictObject({
			id: eventId.describe('The ID of the event, or_evt_….'),
			from: instant.describe('The start of the time to look at.'),
			to: instant
				.optional()
				.describe(
					'Its end, 24 hours after the start at most and when left out.',
				),
			markets: pastMarkets,
			oddsFormat,
			limit: limit(5000)
				.optional()
				.describe(
					'Rows per page, 5000 when left out. Each page has the same price, so fewer rows cost more in all.',
				),
			...past,
		})
		.refine(bothSides, { message: ONE_SIDE, path: ['bookmakersOnly'] }),
	'historical.getClosing': z
		.strictObject({
			date: day.describe('The day the events started, in UTC.'),
			sports: pastSports,
			markets: pastMarkets,
			limit: limit(50)
				.optional()
				.describe(
					'Events per page, 50 when left out. Each page has the same price, so fewer events cost more in all.',
				),
			...past,
		})
		.refine(bothSides, { message: ONE_SIDE, path: ['bookmakersOnly'] }),
	'historical.listFiles': z.strictObject({
		tier: z
			.enum(['closing', '60s', '5s', '1s', 'changes'])
			.optional()
			.describe(
				'closing: opening and closing prices. 60s: the prices at every minute. changes: every change. 5s and 1s exist by arrangement only.',
			),
		sports: keys(20)
			.optional()
			.describe('Sport keys such as soccer or horse_racing.'),
		from: day.optional().describe('The first day, in UTC.'),
		to: day.optional().describe('The last day, in UTC.'),
		region,
	}),
	'historical.downloadFile': z.strictObject({
		tier: z
			.enum(['closing', '60s', '5s', '1s', 'changes'])
			.describe('The kind of file, as in historical.listFiles.'),
		sport: z
			.string()
			.regex(/^[a-z0-9_]{1,60}$/, 'a sport key such as horse_racing')
			.describe('The sport of the file, as historical.listFiles gives it.'),
		day: day.describe('The day of the file, in UTC.'),
		region,
		maxTokens: spending.maxTokens,
	}),
	'usage.get': z.strictObject({}),
	'pricing.get': z.strictObject({
		region: regionCode
			.default('uk')
			.describe('The region whose prices to read, uk when left out.'),
		product: product
			.optional()
			.describe(
				'Also give the points of this board: how much each sport, bookmaker and market counts. It is long.',
			),
	}),
	'status.get': z.strictObject({ region }),
	'health.get': z.strictObject({}),
};

/* What comes out. OddsRelay adds fields and values without a new version, so everything it adds comes through. */

const text = z.string().nullish();
const count = z.number().nullish();
const time = z.union([z.string(), z.number()]).nullish();
const words = z.array(z.string()).nullish();
/** null for a price at or below 1.0 in the American format, and where a side has none. */
const price = z.number().nullish();
const balance = z.union([z.number(), z.string()]).nullish();

const meta = z.looseObject({
	region: text,
	processed_at: time.describe('When these prices were put together.'),
	count: count.describe('How many are on this page.'),
	next_cursor: text.describe(
		'Pass it as cursor for the next page. null: no more.',
	),
});
const page = <T extends z.ZodType>(row: T) =>
	z.looseObject({ meta, data: z.array(row) });

const tokens = z
	.looseObject({
		cost: count.describe('What this call spent.'),
		remaining: balance.describe('What is left, or "unlimited".'),
	})
	.describe('Added by the plugin.');
const note = text.describe('Added by the plugin when nothing matched.');
const quoted = z
	.looseObject({
		cost: z.number(),
		remaining: balance,
		rate_card: z.string(),
	})
	.describe('The answer to quote: the price in tokens. Nothing was spent.');

const who = {
	sport_key: text,
	sport_title: text,
	competition_key: text,
	commence_time: time,
	home_team: text,
	away_team: text,
	event_name: text.describe('The name of an event without teams.'),
	venue: text.describe('The course of a race.'),
	previous_ids: words.describe('Older IDs of the same event.'),
};
const outcome = z.looseObject({
	name: z.string().describe("The outcome in the bookmaker's own words."),
	price: price.describe("A bookmaker's price."),
	back_price: price.describe('On an exchange: the price to back.'),
	lay_price: price.describe('On an exchange: the price to lay.'),
	available: count.describe('How much can be staked at lay_price, in GBP.'),
	back_available: count.describe(
		'How much can be staked at the back price, in GBP.',
	),
	side: text.describe('home, away, draw, over or under.'),
	point: count.describe('The line, such as 2.5.'),
	description: text.describe('The player, on a player market.'),
	team: text,
	unit: text.describe('What the line counts, such as corners.'),
});
const rawEvent = z.looseObject({
	id: z.string(),
	...who,
	in_play: z.boolean().nullish(),
	bookmakers: z.array(
		z.looseObject({
			key: z.string(),
			title: text,
			region: text,
			last_update: time.describe('When a price of it last moved.'),
			last_read: time,
			link: text,
			markets: z.array(
				z.looseObject({
					key: z.string(),
					last_update: time,
					outcomes: z.array(outcome),
					places: count,
					place_fraction: count,
				}),
			),
		}),
	),
});
const lay = z.array(
	z.looseObject({
		exchange: z.string(),
		price,
		available: count.describe('How much can be staked at this price, in GBP.'),
		places: count,
		link: text,
	}),
);
const boardEvent = z.looseObject({
	event_id: z.string(),
	...who,
	in_play: z.boolean().nullish(),
	markets: z.array(
		z.looseObject({
			key: z.string(),
			outcomes: z.array(
				z.looseObject({
					name: z.string(),
					point: count,
					back: z.array(
						z.looseObject({
							bookmaker: text,
							price,
							link: text,
							places: count,
							place_fraction: count,
							dutch_id: text.describe(
								'On dutching: the prices with the same ID cover every outcome together.',
							),
						}),
					),
					lay: z
						.union([lay, z.looseObject({ win: lay, place: lay })])
						.nullish(),
				}),
			),
		}),
	),
});
const state = z.looseObject({
	id: z.string(),
	state: z.string().describe('scheduled, started, gone or merged.'),
	merged_into: text.describe('The ID this event has now.'),
	state_since: time,
	regions: words,
	...who,
});
const seen = z.record(
	z.string(),
	z.looseObject({ events: count, last_seen: text }),
);
const venue = z.looseObject({ key: z.string(), name: text, sports: seen });

const carried = z.looseObject({
	bookmaker: z.string(),
	sport: z.string(),
	status: text.describe('live or interrupted_24h.'),
});
/** What OddsRelay sends before it is cut down to one board. It is checked first, so that a broken list is not taken for an empty one. */
export const coverageTables = {
	'coverage.get': z.looseObject({
		region: text,
		generated_at: text,
		products: z.record(z.string(), z.array(carried)),
		markets: z.record(z.string(), z.array(z.string())),
	}),
	'coverage.getForKey': z.looseObject({
		region: text,
		generated_at: text,
		products: z.record(
			z.string(),
			z.looseObject({ bookmakers: z.array(venue), exchanges: z.array(venue) }),
		),
	}),
};

export const oddsrelayEndpointOutputSchemas = {
	'sports.search': z.strictObject({
		data: z
			.array(
				z.strictObject({
					key: z
						.string()
						.describe(
							"Pass it as sports, or as sport. Past prices go by an event's sport_key instead.",
						),
					title: text,
					group: text.describe('The sport.'),
					shared: z
						.literal(true)
						.optional()
						.describe(
							'true: more than one competition may use this name, so look at the teams.',
						),
				}),
			)
			.describe('The best matches first.'),
		more: z
			.number()
			.optional()
			.describe('How many more matched. Add a word, such as the country.'),
	}),
	'sports.list': page(
		z.looseObject({
			key: z.string(),
			group: text,
			title: text,
			description: text,
			competition_key: text,
			regions: words,
			markets: words.describe(
				'Market keys on the matched boards. Empty outside uk: see coverage.get.',
			),
		}),
	),
	'events.list': page(
		z.looseObject({
			id: z.string(),
			...who,
			status: text.describe('upcoming or started.'),
			has_coverage: words.describe('The matched boards that carry it.'),
		}),
	),
	'events.listStates': z.looseObject({
		meta: meta.extend({
			since: text.describe('The position for events.listChanges.'),
			unknown_ids: words,
		}),
		data: z.array(state),
	}),
	'events.listChanges': z.looseObject({
		meta: meta.extend({
			next_since: z.string().describe('Pass it as since in the next call.'),
			more: z
				.boolean()
				.nullish()
				.describe('true: call again at once. false: wait about 30 seconds.'),
		}),
		data: z.array(
			z.looseObject({
				change: z.string(),
				at: time,
				event: state.describe('The event as it is after the change.'),
			}),
		),
	}),
	'bookmakers.list': page(
		z.looseObject({
			key: z.string(),
			name: text,
			regions: words,
			is_exchange: z.boolean().nullish(),
		}),
	),
	'regions.list': z.looseObject({
		default_region: text,
		regions: z.array(
			z.looseObject({
				code: z.string(),
				name: text,
				bookmakers: count,
				exchanges: words,
				coverage_model: text.describe(
					'matched: all boards. raw: odds.getRaw, odds.getEvent and the past only.',
				),
			}),
		),
	}),
	'coverage.get': z.strictObject({
		region: text,
		generated_at: text,
		product: z.string(),
		markets: z.array(z.string()).describe('The market keys of this board.'),
		bookmakers: z.array(carried),
	}),
	'coverage.getForKey': z.strictObject({
		region: text,
		generated_at: text,
		product: z.string(),
		bookmakers: z.array(venue),
		exchanges: z.array(venue),
	}),
	'odds.getBoard': z.union([page(boardEvent).extend({ tokens, note }), quoted]),
	'odds.getRaw': z.union([page(rawEvent).extend({ tokens, note }), quoted]),
	'odds.getEvent': z.union([rawEvent.extend({ tokens }), quoted]),
	'historical.getOdds': z.union([
		page(rawEvent).extend({
			meta: meta.extend({
				timestamp: text.describe('When these prices stood.'),
				previous_timestamp: text,
				next_timestamp: text,
			}),
			tokens,
			note,
		}),
		quoted,
	]),
	'historical.getEventOdds': z.union([
		z.looseObject({
			meta: z.looseObject({
				event_id: text,
				...who,
				next_cursor: text,
				gaps: z
					.array(z.looseObject({ timestamp: text, why: text }))
					.nullish()
					.describe('Where the recording stopped for a while.'),
			}),
			data: z.array(
				z.looseObject({
					timestamp: z.string(),
					bookmaker: z.string(),
					market: z.string(),
					outcome: text,
					price,
					back_price: price,
					lay_price: price,
					available: count,
					removed: z.boolean().nullish().describe('true: the price went away.'),
				}),
			),
			tokens,
			note,
		}),
		quoted,
	]),
	'historical.getClosing': z.union([
		z.looseObject({
			meta: z.looseObject({ date: text, count, next_cursor: text }),
			data: z.array(
				z.looseObject({
					id: z.string(),
					...who,
					bookmakers: z.array(
						z.looseObject({
							key: text,
							markets: z
								.array(
									z.looseObject({
										key: text,
										outcomes: z
											.array(
												z.looseObject({
													name: text,
													open_at: text,
													open_price: price,
													close_at: text,
													close_price: price,
													close_back_price: price,
													close_lay_price: price,
													high: price,
													low: price,
													moves: count,
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
						}),
					),
				}),
			),
			tokens,
			note,
		}),
		quoted,
	]),
	'historical.listFiles': z.looseObject({
		meta: z.looseObject({ count }),
		data: z.array(
			z.looseObject({
				name: z.string(),
				tier: z.string(),
				sport: z.string(),
				day: z.string(),
				size: z.number().describe('In bytes.'),
				cost: z.number().describe('Its price in tokens.'),
			}),
		),
	}),
	'historical.downloadFile': FileOutputSchema.extend({ tokens }),
	'usage.get': z.looseObject({
		plan: text,
		account: z.looseObject({ status: text, suspension_reason: text }),
		tokens: z.looseObject({
			used: count,
			remaining: balance,
			limit: balance,
			resets_at: text,
		}),
		regions: words,
		key: z.looseObject({ products: words, regions: words }),
		flood_cap: z.looseObject({ per_10s: count, per_min: count }),
	}),
	'pricing.get': z.strictObject({
		rate_card: z.string(),
		region: z.string(),
		products: z.record(
			z.string(),
			z.looseObject({
				whole: count.describe('The price of the whole board.'),
				dims: words.describe('The filters that lower it.'),
			}),
		),
		// OddsRelay documents these tables only as an object. In the live answers a filter holds numbers, letters, lists and
		// tables of its own, not the same for each board, so a stricter type would refuse the next row they add.
		points: z
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				'For each filter of the board, how much of the whole each value counts.',
			),
		historical: z
			.looseObject({
				snapshot: count,
				event: count,
				closing: count,
				file_per_mb: count,
			})
			.nullish()
			.describe('Tokens for one page, and for each MB of a file.'),
	}),
	'status.get': z.looseObject({
		region: text,
		products: z.record(z.string(), z.string()),
	}),
	'health.get': z.looseObject({
		status: z.string(),
		boards: z.record(
			z.string(),
			z.looseObject({ processed_at: text, age_s: count, count }),
		),
	}),
};
