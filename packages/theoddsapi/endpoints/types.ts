import { z } from 'zod';

/**
 * Inputs and outputs of every operation, from The Odds API's v4 reference
 * (https://the-odds-api.com/api-reference/v4/schema.yml) and responses seen
 * live. Documented fields are typed and optional; objects keep any field the
 * API adds later (new markets, bookmaker fields).
 */

const Text = z.string().nullable().optional();
/** ISO 8601 string, or Unix seconds with `dateFormat: 'unix'`. */
const Time = z.union([z.string(), z.number()]).nullable().optional();

export const SportSchema = z
	.object({
		key: z.string(),
		active: z.boolean().nullable().optional(),
		group: Text,
		description: Text,
		title: Text,
		has_outrights: z.boolean().nullable().optional(),
	})
	.loose();

export const OutcomeSchema = z
	.object({
		name: Text,
		price: z.number().nullable().optional(),
		point: z.number().nullable().optional(),
		description: Text,
		link: Text,
		sid: Text,
		bet_limit: z.number().nullable().optional(),
		multiplier: z.number().nullable().optional(),
	})
	.loose();

export const MarketSchema = z
	.object({
		key: z.string(),
		last_update: Time,
		link: Text,
		sid: Text,
		outcomes: z.array(OutcomeSchema).nullable().optional(),
	})
	.loose();

export const BookmakerSchema = z
	.object({
		key: z.string(),
		title: Text,
		last_update: Time,
		link: Text,
		sid: Text,
		markets: z.array(MarketSchema).nullable().optional(),
	})
	.loose();

/** An event with no odds (events lists). */
export const EventSchema = z
	.object({
		id: z.string(),
		sport_key: Text,
		sport_title: Text,
		commence_time: Time,
		home_team: Text,
		away_team: Text,
		home_rotation: z.union([z.number(), z.string()]).nullable().optional(),
		away_rotation: z.union([z.number(), z.string()]).nullable().optional(),
	})
	.loose();

/** An event with each bookmaker's markets and prices. */
export const EventOddsSchema = EventSchema.extend({
	bookmakers: z.array(BookmakerSchema).nullable().optional(),
}).loose();

export const ScoreSchema = z
	.object({ name: Text, score: z.union([z.string(), z.number()]).nullish() })
	.loose();

export const EventScoresSchema = EventSchema.extend({
	completed: z.boolean().nullable().optional(),
	scores: z.array(ScoreSchema).nullable().optional(),
	last_update: Time,
}).loose();

export const ParticipantSchema = z
	.object({ id: z.string(), full_name: Text })
	.loose();

/** Historical responses wrap one snapshot: `{ timestamp, previous_timestamp, next_timestamp, data }`. */
function snapshot<T extends z.ZodType>(data: T) {
	return z
		.object({
			timestamp: Time,
			previous_timestamp: Time,
			next_timestamp: Time,
			data,
		})
		.loose();
}

/** v3 `/v3/odds` (legacy): `{ success, data: [...] }`. */
export const LegacyOddsSchema = z
	.object({
		success: z.boolean().optional(),
		data: z.array(
			z
				.object({
					id: Text,
					sport_key: Text,
					sport_nice: Text,
					teams: z.array(z.string()).nullable().optional(),
					home_team: Text,
					commence_time: Time, // Unix seconds, or ISO with dateFormat: iso
					sites_count: z.number().nullable().optional(),
					sites: z
						.array(z.record(z.string(), z.unknown()))
						.nullable()
						.optional(),
				})
				.loose(),
		),
	})
	.loose();

// ── Inputs ──────────────────────────────────────────────────────────────────

const Sport = z
	.string()
	.min(1)
	.describe(
		'Sport key from sports.list (`basketball_nba`, `soccer_epl`), or `upcoming` for the next games across all sports.',
	);
const EventId = z
	.string()
	.min(1)
	.describe('Event id from events.list or odds.get.');
const Regions = z
	.string()
	.min(1)
	.describe(
		'Comma-separated bookmaker regions: `us`, `us2`, `us_dfs`, `us_ex`, `uk`, `eu`, `au`, `ca`, `de`, `fr`, `se`, `fi`. Each region multiplies the cost.',
	);
const Markets = z
	.string()
	.min(1)
	.describe(
		'Comma-separated market keys. Featured markets: `h2h`, `spreads`, `totals`, `outrights` (default `h2h`). Each market multiplies the cost.',
	);
const Bookmakers = z
	.string()
	.min(1)
	.describe(
		'Comma-separated bookmaker keys (`draftkings,fanduel`); takes priority over regions. Every 10 bookmakers cost as one region.',
	);
const DateFormat = z.enum(['iso', 'unix']).optional();
const OddsFormat = z.enum(['decimal', 'american']).optional();
const EventIds = z
	.string()
	.min(1)
	.describe('Comma-separated event ids to keep.');
const IsoTime = z
	.string()
	.min(1)
	.describe('ISO 8601 time such as `2026-12-01T00:00:00Z`.');
const SnapshotDate = z
	.string()
	.min(1)
	.describe(
		'ISO 8601 time of the snapshot; the closest snapshot at or before it is returned (`2025-10-18T12:00:00Z`).',
	);

/** Either regions or bookmakers selects the bookmakers to return. */
function needsBookmakers<T extends z.ZodObject>(schema: T) {
	return schema.refine(
		(input) =>
			'regions' in input && input.regions !== undefined
				? true
				: 'bookmakers' in input && input.bookmakers !== undefined,
		{ message: 'Pass regions or bookmakers', path: ['regions'] },
	);
}

const OddsFields = {
	sport: Sport,
	regions: Regions.optional(),
	markets: Markets.optional(),
	dateFormat: DateFormat,
	oddsFormat: OddsFormat,
	eventIds: EventIds.optional(),
	bookmakers: Bookmakers.optional(),
	commenceTimeFrom: IsoTime.optional(),
	commenceTimeTo: IsoTime.optional(),
	includeLinks: z.boolean().optional(),
	includeSids: z.boolean().optional(),
	includeBetLimits: z.boolean().optional(),
	includeRotationNumbers: z.boolean().optional(),
};

const EventOddsFields = {
	sport: Sport,
	eventId: EventId,
	regions: Regions.optional(),
	markets: z
		.string()
		.min(1)
		.describe(
			'Comma-separated market keys; any market is accepted here (`h2h,player_points,alternate_spreads`).',
		)
		.optional(),
	dateFormat: DateFormat,
	oddsFormat: OddsFormat,
	bookmakers: Bookmakers.optional(),
	includeLinks: z.boolean().optional(),
	includeSids: z.boolean().optional(),
	includeBetLimits: z.boolean().optional(),
	includeMultipliers: z.boolean().optional(),
	includeRotationNumbers: z.boolean().optional(),
};

const EventFilterFields = {
	sport: Sport,
	dateFormat: DateFormat,
	eventIds: EventIds.optional(),
	commenceTimeFrom: IsoTime.optional(),
	commenceTimeTo: IsoTime.optional(),
	includeRotationNumbers: z.boolean().optional(),
};

const MarketsFields = {
	sport: Sport,
	eventId: EventId,
	regions: Regions.optional(),
	bookmakers: Bookmakers.optional(),
	dateFormat: DateFormat,
};

export const SportsListInputSchema = z.object({
	/** Include sports that are out of season. */
	all: z.boolean().optional(),
});
export const OddsGetInputSchema = needsBookmakers(z.object(OddsFields));
export const ScoresGetInputSchema = z.object({
	sport: Sport,
	/** Also return games completed up to this many days ago (1-3); costs 2 instead of 1. */
	daysFrom: z.number().int().min(1).max(3).optional(),
	dateFormat: DateFormat,
	eventIds: EventIds.optional(),
});
export const EventsListInputSchema = z.object(EventFilterFields);
export const EventsOddsInputSchema = needsBookmakers(z.object(EventOddsFields));
export const EventsMarketsInputSchema = needsBookmakers(
	z.object(MarketsFields),
);
export const ParticipantsListInputSchema = z.object({ sport: Sport });
export const HistoricalOddsInputSchema = needsBookmakers(
	z.object({ ...OddsFields, date: SnapshotDate }),
);
export const HistoricalEventsInputSchema = z.object({
	...EventFilterFields,
	date: SnapshotDate,
});
export const HistoricalEventOddsInputSchema = needsBookmakers(
	z.object({ ...EventOddsFields, date: SnapshotDate }),
);
export const HistoricalEventMarketsInputSchema = needsBookmakers(
	z.object({ ...MarketsFields, date: SnapshotDate }),
);
export const OddsLegacyInputSchema = z.object({
	sport: Sport,
	/** v3 region: `us`, `uk`, `eu` or `au`. */
	region: z.string().min(1),
	/** v3 market: `h2h`, `spreads` or `totals` (default `h2h`). */
	mkt: z.string().min(1).optional(),
	dateFormat: DateFormat,
	oddsFormat: OddsFormat,
});

export const EndpointInputSchemas = {
	'sports.list': SportsListInputSchema,
	'odds.get': OddsGetInputSchema,
	'scores.get': ScoresGetInputSchema,
	'events.list': EventsListInputSchema,
	'events.odds': EventsOddsInputSchema,
	'events.markets': EventsMarketsInputSchema,
	'participants.list': ParticipantsListInputSchema,
	'historical.odds': HistoricalOddsInputSchema,
	'historical.events': HistoricalEventsInputSchema,
	'historical.eventOdds': HistoricalEventOddsInputSchema,
	'historical.eventMarkets': HistoricalEventMarketsInputSchema,
	'odds.legacy': OddsLegacyInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'sports.list': z.array(SportSchema),
	'odds.get': z.array(EventOddsSchema),
	'scores.get': z.array(EventScoresSchema),
	'events.list': z.array(EventSchema),
	'events.odds': EventOddsSchema,
	'events.markets': EventOddsSchema,
	'participants.list': z.array(ParticipantSchema),
	'historical.odds': snapshot(z.array(EventOddsSchema)),
	'historical.events': snapshot(z.array(EventSchema)),
	'historical.eventOdds': snapshot(EventOddsSchema),
	'historical.eventMarkets': snapshot(EventOddsSchema),
	'odds.legacy': LegacyOddsSchema,
} as const;

export type TheOddsApiOperationId = keyof typeof EndpointInputSchemas;

export type TheOddsApiEndpointInputs = {
	[K in TheOddsApiOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};

export type TheOddsApiEndpointOutputs = {
	[K in TheOddsApiOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
