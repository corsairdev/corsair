import { ApiError } from 'corsair/http';
import type { TheOddsApiContext } from './context';
import { ODDS_ROUTES } from './endpoints/operations';
import type { TheOddsApiOperationId } from './endpoints/types';
import { EndpointOutputSchemas } from './endpoints/types';
import { theoddsapi } from './index';

// The bare context has no event log; only the API calls are under test.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

/**
 * Live suite: every route once against the real API. Needs THE_ODDS_API_KEY
 * (free Starter key, 500 credits a month, from https://the-odds-api.com);
 * skips without it. One run spends about 6 credits: one market and one
 * region per odds call. Historical routes need a paid plan, so a free key
 * checks that they answer with a refusal.
 */
const key = process.env.THE_ODDS_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn('THE_ODDS_API_KEY is not set; skipping the Odds API live suite');
}

const SPORT = process.env.THE_ODDS_API_SPORT ?? 'basketball_nba';
/** Historical odds are for paid plans; a free key gets a 401 that says so. */
const PAID_ONLY = new Set<TheOddsApiOperationId>([
	'historical.odds',
	'historical.eventOdds',
]);

live('The Odds API live', () => {
	const plugin = theoddsapi();
	const nested = plugin.endpoints as unknown as Record<
		string,
		Record<string, (ctx: TheOddsApiContext, input: unknown) => Promise<unknown>>
	>;
	const ctx = { key } as TheOddsApiContext;
	const date = '2025-10-18T12:00:00Z';
	let eventId = '';
	let pastEventId = '';

	beforeAll(async () => {
		const events = (await nested.events!.list!(ctx, { sport: SPORT })) as {
			id: string;
		}[];
		eventId = events[0]?.id ?? '';
		expect(eventId).not.toBe('');
		// Historical event routes need an event that existed at the snapshot.
		const past = (await nested.historical!.events!(ctx, {
			sport: SPORT,
			date,
		})) as { data: { id: string }[] };
		pastEventId = past.data[0]?.id ?? '';
		expect(pastEventId).not.toBe('');
	});

	const inputs = (): Record<
		TheOddsApiOperationId,
		Record<string, unknown>
	> => ({
		'sports.list': {},
		'odds.get': { sport: SPORT, regions: 'us', markets: 'h2h' },
		'scores.get': { sport: SPORT },
		'events.list': { sport: SPORT },
		'events.odds': { sport: SPORT, eventId, regions: 'us', markets: 'h2h' },
		'events.markets': { sport: SPORT, eventId, regions: 'us' },
		'participants.list': { sport: SPORT },
		'historical.odds': { sport: SPORT, regions: 'us', date },
		'historical.events': { sport: SPORT, date },
		'historical.eventOdds': {
			sport: SPORT,
			eventId: pastEventId,
			regions: 'us',
			date,
		},
		'historical.eventMarkets': {
			sport: SPORT,
			eventId: pastEventId,
			regions: 'us',
			date,
		},
		'odds.legacy': { sport: SPORT, region: 'us', mkt: 'h2h' },
	});

	it.each(Object.keys(ODDS_ROUTES) as TheOddsApiOperationId[])(
		'%s',
		async (id) => {
			const [group, action] = id.split('.') as [string, string];
			const call = nested[group]![action]!(ctx, inputs()[id]);
			if (PAID_ONLY.has(id)) {
				const outcome = await call.then(
					(result) => ({ result }),
					(error: unknown) => ({ error }),
				);
				if ('result' in outcome) {
					expect(
						EndpointOutputSchemas[id].safeParse(outcome.result).success,
					).toBe(true);
					return;
				}
				expect(outcome.error).toBeInstanceOf(ApiError);
				const error = outcome.error as ApiError;
				console.log(
					`${id}: refused on this plan, ${error.status} ${JSON.stringify(error.body)}`,
				);
				expect(error.status).toBe(401);
				expect(error.message).toContain(
					'HISTORICAL_UNAVAILABLE_ON_FREE_USAGE_PLAN',
				);
				expect(JSON.stringify(outcome.error)).not.toContain(key);
				return;
			}
			const result = await call;
			expect(EndpointOutputSchemas[id].safeParse(result).success).toBe(true);
			if (id === 'odds.get') {
				const games = result as { bookmakers?: { markets?: unknown[] }[] }[];
				// Prices come through (the PR's first version dropped them).
				expect(games.some((g) => (g.bookmakers?.length ?? 0) > 0)).toBe(true);
			}
		},
		30_000,
	);

	it('answers a bad key with a 401 that does not carry the key', async () => {
		const error = await nested.sports!.list!(
			{ key: 'not-a-real-key-123' } as TheOddsApiContext,
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).message).toMatch(/^The Odds API 401: /);
		expect(JSON.stringify(error)).not.toContain('not-a-real-key-123');
		expect((error as ApiError).message).not.toContain('not-a-real-key-123');
	});
});
