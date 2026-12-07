import { request } from 'corsair/http';
import type { TheOddsApiContext } from './context';
import * as endpoints from './endpoints';
import { ODDS_ROUTES } from './endpoints/operations';
import type { TheOddsApiOperationId } from './endpoints/types';
import { EndpointInputSchemas } from './endpoints/types';
import { theoddsapi } from './index';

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

type Store = { upsertByEntityId: jest.Mock };
function context(): TheOddsApiContext & { db: Record<string, Store> } {
	const table = () => ({
		upsertByEntityId: jest.fn().mockResolvedValue(undefined),
	});
	return {
		key: 'odds_test_key',
		database: {},
		db: { sports: table(), events: table() },
	} as unknown as TheOddsApiContext & { db: Record<string, Store> };
}

const EVENT = {
	id: 'e912304de2b2ce35b473ce2ecd3d1502',
	sport_key: 'americanfootball_nfl',
	sport_title: 'NFL',
	commence_time: '2026-12-07T18:00:00Z',
	home_team: 'Kansas City Chiefs',
	away_team: 'Houston Texans',
};
const WITH_ODDS = {
	...EVENT,
	bookmakers: [
		{
			key: 'draftkings',
			title: 'DraftKings',
			last_update: '2026-12-02T12:10:29Z',
			markets: [
				{
					key: 'spreads',
					last_update: '2026-12-02T12:10:29Z',
					outcomes: [
						{ name: 'Houston Texans', price: 1.91, point: 7.5 },
						{ name: 'Kansas City Chiefs', price: 1.91, point: -7.5 },
					],
				},
			],
		},
	],
};
const snapshot = (data: unknown) => ({
	timestamp: '2025-10-18T12:00:00Z',
	previous_timestamp: '2025-10-18T11:55:00Z',
	next_timestamp: '2025-10-18T12:05:00Z',
	data,
});
const E = EVENT.id;

const CASES: Record<
	TheOddsApiOperationId,
	{
		input: Record<string, unknown>;
		path: string;
		query: Record<string, unknown>;
		body: unknown;
	}
> = {
	'sports.list': {
		input: { all: true },
		path: '/v4/sports',
		query: { all: true },
		body: [
			{
				key: 'americanfootball_nfl',
				active: true,
				group: 'American Football',
				description: 'US Football',
				title: 'NFL',
				has_outrights: false,
			},
		],
	},
	'odds.get': {
		input: {
			sport: 'americanfootball_nfl',
			regions: 'us',
			markets: 'h2h,spreads',
			oddsFormat: 'american',
			includeLinks: true,
		},
		path: '/v4/sports/americanfootball_nfl/odds',
		query: {
			regions: 'us',
			markets: 'h2h,spreads',
			oddsFormat: 'american',
			includeLinks: true,
		},
		body: [WITH_ODDS],
	},
	'scores.get': {
		input: { sport: 'basketball_nba', daysFrom: 1 },
		path: '/v4/sports/basketball_nba/scores',
		query: { daysFrom: 1 },
		body: [
			{
				...EVENT,
				completed: true,
				scores: [
					{ name: 'Houston Texans', score: '20' },
					{ name: 'Kansas City Chiefs', score: '34' },
				],
				last_update: '2026-12-01T23:30:12Z',
			},
		],
	},
	'events.list': {
		input: { sport: 'upcoming', commenceTimeFrom: '2026-12-01T00:00:00Z' },
		path: '/v4/sports/upcoming/events',
		query: { commenceTimeFrom: '2026-12-01T00:00:00Z' },
		body: [EVENT],
	},
	'events.odds': {
		input: {
			sport: 'americanfootball_nfl',
			eventId: E,
			regions: 'us',
			markets: 'player_pass_tds',
		},
		path: `/v4/sports/americanfootball_nfl/events/${E}/odds`,
		query: { regions: 'us', markets: 'player_pass_tds' },
		body: WITH_ODDS,
	},
	'events.markets': {
		input: { sport: 'americanfootball_nfl', eventId: E, bookmakers: 'fanduel' },
		path: `/v4/sports/americanfootball_nfl/events/${E}/markets`,
		query: { bookmakers: 'fanduel' },
		body: {
			...EVENT,
			bookmakers: [
				{ key: 'fanduel', title: 'FanDuel', markets: [{ key: 'h2h' }] },
			],
		},
	},
	'participants.list': {
		input: { sport: 'basketball_nba' },
		path: '/v4/sports/basketball_nba/participants',
		query: {},
		body: [
			{ id: 'par_01hqmkq6fdf1pvq7jgdd7hdmpf', full_name: 'Boston Celtics' },
		],
	},
	'historical.odds': {
		input: {
			sport: 'americanfootball_nfl',
			regions: 'us',
			date: '2025-10-18T12:00:00Z',
		},
		path: '/v4/historical/sports/americanfootball_nfl/odds',
		query: { regions: 'us', date: '2025-10-18T12:00:00Z' },
		body: snapshot([WITH_ODDS]),
	},
	'historical.events': {
		input: { sport: 'americanfootball_nfl', date: '2025-10-18T12:00:00Z' },
		path: '/v4/historical/sports/americanfootball_nfl/events',
		query: { date: '2025-10-18T12:00:00Z' },
		body: snapshot([EVENT]),
	},
	'historical.eventOdds': {
		input: {
			sport: 'americanfootball_nfl',
			eventId: E,
			regions: 'us',
			date: '2025-10-18T12:00:00Z',
		},
		path: `/v4/historical/sports/americanfootball_nfl/events/${E}/odds`,
		query: { regions: 'us', date: '2025-10-18T12:00:00Z' },
		body: snapshot(WITH_ODDS),
	},
	'historical.eventMarkets': {
		input: {
			sport: 'americanfootball_nfl',
			eventId: E,
			regions: 'us',
			date: '2025-10-18T12:00:00Z',
		},
		path: `/v4/historical/sports/americanfootball_nfl/events/${E}/markets`,
		query: { regions: 'us', date: '2025-10-18T12:00:00Z' },
		body: snapshot({ ...EVENT, bookmakers: [] }),
	},
	'odds.legacy': {
		input: { sport: 'upcoming', region: 'us', mkt: 'h2h' },
		path: '/v3/odds',
		query: { sport: 'upcoming', region: 'us', mkt: 'h2h' },
		body: {
			success: true,
			data: [
				{
					id: E,
					sport_key: 'americanfootball_nfl',
					sport_nice: 'NFL',
					teams: ['Houston Texans', 'Kansas City Chiefs'],
					home_team: 'Kansas City Chiefs',
					commence_time: 1765130400,
					sites_count: 1,
					sites: [{ site_key: 'draftkings', odds: { h2h: [3.4, 1.33] } }],
				},
			],
		},
	},
};

const plugin = theoddsapi();
const nested = plugin.endpoints as unknown as Record<
	string,
	Record<string, (ctx: TheOddsApiContext, input: unknown) => Promise<unknown>>
>;
function endpointFor(id: string) {
	const [group, action] = id.split('.') as [string, string];
	const fn = nested[group]?.[action];
	if (!fn) throw new Error(`no endpoint ${id}`);
	return fn;
}

beforeEach(() => mockRequest.mockReset());

describe('theoddsapi endpoints', () => {
	it('covers every route in the table, the endpoint tree and the metadata', () => {
		const ids = Object.keys(ODDS_ROUTES).sort();
		expect(ids).toHaveLength(12);
		expect(Object.keys(CASES).sort()).toEqual(ids);
		expect(Object.keys(EndpointInputSchemas).sort()).toEqual(ids);
		const metas = plugin.endpointMeta as Record<
			string,
			{ riskLevel: string; description: string }
		>;
		expect(Object.keys(metas).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas as object).sort()).toEqual(ids);
		for (const meta of Object.values(metas)) {
			expect(meta.riskLevel).toBe('read');
			expect(meta.description).toMatch(/cost|Free/i);
		}
		expect(Object.keys(endpoints)).toHaveLength(12);
	});

	it.each(Object.entries(CASES))(
		'%s calls its route and returns the whole response',
		async (id, { input, path, query, body }) => {
			mockRequest.mockResolvedValueOnce(body as never);
			const result = await endpointFor(id)(context(), input);
			expect(mockRequest).toHaveBeenCalledTimes(1);
			const [config, options] = mockRequest.mock.calls[0]!;
			expect(config.BASE).toBe('https://api.the-odds-api.com');
			expect(options.method).toBe('GET');
			expect(options.url).toBe(path);
			expect(options.query).toEqual({ ...query, apiKey: 'odds_test_key' });
			// Prices, scores and market keys all come through.
			expect(result).toEqual(body);
		},
	);

	it('saves sports by key and events by id, without prices', async () => {
		const ctx = context();
		mockRequest.mockResolvedValueOnce(CASES['sports.list'].body as never);
		await endpointFor('sports.list')(ctx, {});
		expect(ctx.db.sports!.upsertByEntityId).toHaveBeenCalledWith(
			'americanfootball_nfl',
			expect.objectContaining({ id: 'americanfootball_nfl', title: 'NFL' }),
		);
		mockRequest.mockResolvedValueOnce([WITH_ODDS] as never);
		await endpointFor('odds.get')(ctx, {
			sport: 'americanfootball_nfl',
			regions: 'us',
		});
		const [id, row] = (ctx.db.events!.upsertByEntityId as jest.Mock).mock
			.calls[0]!;
		expect(id).toBe(E);
		expect(row).toEqual(EVENT);
		expect(row).not.toHaveProperty('bookmakers');
	});

	it('needs regions or bookmakers for odds', async () => {
		await expect(
			endpointFor('odds.get')(context(), { sport: 'americanfootball_nfl' }),
		).rejects.toThrow('Pass regions or bookmakers');
		mockRequest.mockResolvedValueOnce([] as never);
		await endpointFor('odds.get')(context(), {
			sport: 'americanfootball_nfl',
			bookmakers: 'draftkings',
		});
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('rejects ids that would change the path and bad daysFrom', async () => {
		await expect(
			endpointFor('events.odds')(context(), {
				sport: 'americanfootball_nfl',
				eventId: '../../sports',
				regions: 'us',
			}),
		).rejects.toThrow('Invalid sport key or event id');
		await expect(
			endpointFor('scores.get')(context(), { sport: 'x', daysFrom: 4 }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('reads legacy commence times in either date format', async () => {
		for (const commence_time of [1765130400, '2025-12-07T18:00:00Z']) {
			const body = {
				success: true,
				data: [{ id: 'e1', sport_key: 'basketball_nba', commence_time }],
			};
			mockRequest.mockResolvedValueOnce(body as never);
			expect(
				await endpointFor('odds.legacy')(context(), {
					sport: 'basketball_nba',
					region: 'us',
					dateFormat: typeof commence_time === 'string' ? 'iso' : 'unix',
				}),
			).toEqual(body);
		}
	});

	it('rejects a response that is not odds data', async () => {
		mockRequest.mockResolvedValueOnce({ message: 'nope' } as never);
		await expect(endpointFor('sports.list')(context(), {})).rejects.toThrow();
	});
});
