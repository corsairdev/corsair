import { ApiError, request } from 'corsair/http';
import type { TheOddsApiContext } from './context';
import {
	eventsList,
	eventsMarkets,
	eventsOdds,
	oddsGet,
	oddsLegacy,
	participantsList,
	scoresGet,
	sportsList,
} from './endpoints';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});
const mockRequest = jest.mocked(request);
function context(): TheOddsApiContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			events: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as TheOddsApiContext;
}
const calls = [
	{
		id: 'sports.list',
		path: '/v4/sports?apiKey=sk_test',
		sample: {},
		fn: sportsList,
	},
	{
		id: 'odds.get',
		path: '/v4/sports/abc/odds?regions=us&apiKey=sk_test',
		sample: { sport: 'abc', regions: 'us' },
		fn: oddsGet,
	},
	{
		id: 'scores.get',
		path: '/v4/sports/abc/scores?apiKey=sk_test',
		sample: { sport: 'abc' },
		fn: scoresGet,
	},
	{
		id: 'events.list',
		path: '/v4/sports/abc/events?apiKey=sk_test',
		sample: { sport: 'abc' },
		fn: eventsList,
	},
	{
		id: 'events.odds',
		path: '/v4/sports/abc/events/abc/odds?regions=us&apiKey=sk_test',
		sample: { sport: 'abc', eventId: 'abc', regions: 'us' },
		fn: eventsOdds,
	},
	{
		id: 'events.markets',
		path: '/v4/sports/abc/events/abc/markets?regions=us&apiKey=sk_test',
		sample: { sport: 'abc', eventId: 'abc', regions: 'us' },
		fn: eventsMarkets,
	},
	{
		id: 'participants.list',
		path: '/v4/sports/abc/participants?apiKey=sk_test',
		sample: { sport: 'abc' },
		fn: participantsList,
	},
	{
		id: 'odds.legacy',
		path: '/v3/odds?sport=abc&region=us&apiKey=sk_test',
		sample: { sport: 'abc', region: 'us' },
		fn: oddsLegacy,
	},
];
describe('the odds api endpoints', () => {
	beforeEach(() => jest.clearAllMocks());
	it('covers all 8 catalog operations', () => {
		expect(calls).toHaveLength(8);
	});
	it.each(calls)('$id calls $path and drops bookmaker prices', async (call) => {
		mockRequest.mockResolvedValue([
			{
				id: 'ev1',
				sport_key: 'basketball_nba',
				home_team: 'A',
				away_team: 'B',
				bookmakers: [{ key: 'draftkings', price: 1.5 }],
				email: 'hidden@example.com',
			},
		]);
		const run = call.fn as unknown as (
			ctx: TheOddsApiContext,
			input: unknown,
		) => Promise<{ events: { homeTeam?: string }[] }>;
		const result = await run(context(), call.sample);
		expect(JSON.stringify(result)).not.toContain('hidden@example.com');
		expect(JSON.stringify(result)).not.toContain('draftkings');
		expect(result.events[0]?.homeTeam).toBe('A');
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: call.path,
		});
	});
	it('strips the provider body from an HTTP 401', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/v4/sports' },
				{
					url: 'https://api.the-odds-api.com/v4/sports',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'secret' },
				},
				'unauthorized',
			),
		);
		await expect(sportsList(context(), {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
		});
	});
});
