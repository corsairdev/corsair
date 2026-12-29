import { createCorsair } from 'corsair/core';
import { oddsrelay } from './index';

const key = process.env.ODDSRELAY_API_KEY;
/** They spend about 1,200 tokens together, most of them on one page of past prices. */
const paid = key && process.env.ODDSRELAY_LIVE_PAID === '1';
if (!key)
	process.stderr.write(
		'Skipping the OddsRelay live tests. Set ODDSRELAY_API_KEY to run them, and ODDSRELAY_LIVE_PAID=1 for the ones that spend tokens.\n',
	);

const { api } = createCorsair({
	plugins: [oddsrelay({ key, permissions: { mode: 'open' } })],
}).oddsrelay;
const free = key ? it : it.skip;
const spends = paid ? it : it.skip;
const DAY = 24 * 60 * 60 * 1000;
const day = (ago: number) =>
	new Date(Date.now() - ago * DAY).toISOString().slice(0, 10);
/** The next events of a sport that is played all year. */
const next = async () => {
	const { data } = await api.events.list({ sport: 'soccer', region: 'uk' });
	const events = data.filter((one) => one.status === 'upcoming').slice(0, 3);
	expect(events.length).toBeGreaterThan(0);
	return events.map((one) => one.id);
};

const nothing = (what: string) =>
	process.stderr.write(`OddsRelay has no ${what}, so that part was not run.\n`);

free('finds a competition by its name', async () => {
	const { data } = await api.sports.search({
		search: 'english premier league',
		region: 'uk',
	});
	expect(data[0]!.key).toBe('soccer_english_premier_league');
	const nba = await api.sports.search({ search: 'nba', region: 'us' });
	expect(nba.data.map((one) => one.key)).toContain(
		'basketball_usa_nba_competition',
	);
});

free('reads every list, table and state', async () => {
	const region = 'uk';
	const [sports, venues, regions, board, own, usage, prices, status, health] =
		await Promise.all([
			api.sports.list({ region }),
			api.bookmakers.list({ region }),
			api.regions.list({}),
			api.coverage.get({ product: 'raw', sport: 'soccer', region }),
			api.coverage.getForKey({ product: 'raw', sport: 'soccer', region }),
			api.usage.get({}),
			api.pricing.get({ region }),
			api.status.get({ region }),
			api.health.get({}),
		]);
	expect(sports.data.length).toBeGreaterThan(100);
	expect(venues.data.map((one) => one.key)).toContain('bet365');
	expect(regions.regions.map((one) => one.code)).toContain('uk');
	expect(board.markets).toContain('over_under');
	expect(board.markets).not.toContain('totals');
	expect(own.bookmakers.length).toBeGreaterThan(10);
	expect(usage.account.status).toBe('active');
	expect(prices.products.raw).toBeDefined();
	expect(status.products.raw).toBeDefined();
	expect(health.boards).toBeDefined();
});

free('follows what happens to events', async () => {
	const { meta } = await api.events.listStates({
		sports: ['soccer'],
		states: ['started'],
		commenceTimeFrom: `${day(3)}T00:00:00Z`,
		commenceTimeTo: `${day(1)}T00:00:00Z`,
		limit: 5,
	});
	const changes = await api.events.listChanges({ since: meta.since! });
	expect(changes.meta.next_since).toMatch(/\.\d+$/);
});

/** Yesterday's events of competitions whose past prices are under another name than sports.search gives. */
const renamed = async (sports: string[]) => {
	const { data } = await api.events.listStates({
		sports,
		states: ['started'],
		commenceTimeFrom: `${day(1)}T00:00:00Z`,
		commenceTimeTo: `${day(0)}T00:00:00Z`,
		region: 'uk',
		limit: 1000,
	});
	return data.filter(
		(one) => one.competition_key && one.competition_key !== one.sport_key,
	);
};

free('shows the name that past prices are under', async () => {
	const [one] = await renamed(['soccer']);
	if (!one) {
		nothing(`soccer under another name on ${day(1)}`);
		return;
	}
	const same = await renamed([one.competition_key!]);
	expect(same.map((event) => event.sport_key)).toContain(one.sport_key);
});

free('prices calls, and stops above the limit', async () => {
	const args = { sports: ['soccer'], markets: ['h2h'], region: 'uk' as const };
	const quoted = await api.odds.getRaw({ ...args, quote: true });
	expect(quoted.cost).toBeGreaterThan(0);
	await expect(
		api.odds.getRaw({ ...args, maxTokens: 0 }),
	).rejects.toMatchObject({ status: 400, body: { cost: expect.any(Number) } });
	await expect(
		api.odds.getRaw({ ...args, sports: ['footie'] }),
	).rejects.toMatchObject({ status: 400, body: { code: 'unknown_sport' } });
});

spends(
	'reads prices now',
	async () => {
		const eventIds = await next();
		const raw = await api.odds.getRaw({
			eventIds,
			markets: ['h2h'],
			bookmakers: ['bet365', 'sky_bet', 'betfair_exchange'],
			region: 'uk',
		});
		expect(raw).toMatchObject({ tokens: { cost: expect.any(Number) } });
		const board = await api.odds.getBoard({
			type: 'standard',
			sports: ['soccer'],
			markets: ['h2h'],
			bookmakers: ['bet365'],
			region: 'uk',
		});
		expect(board).toHaveProperty('data');
		const event = await api.odds.getEvent({
			id: eventIds[0]!,
			region: 'uk',
			maxTokens: 500,
		});
		expect(event).toMatchObject({ id: eventIds[0] });
	},
	60_000,
);

const past = { sports: ['tennis'], markets: ['h2h'], region: 'uk' as const };
spends(
	'reads the closing prices of a day, and how one event moved',
	async () => {
		const closing = await api.historical.getClosing({
			...past,
			date: day(2),
			limit: 5,
		});
		if (!('data' in closing) || !Array.isArray(closing.data))
			throw new Error('expected a page');
		const [event] = closing.data;
		if (!event) {
			nothing(`tennis on ${day(2)}`);
			return;
		}
		const changes = await api.historical.getEventOdds({
			id: event.id,
			from: `${day(2)}T00:00:00Z`,
			to: `${day(2)}T06:00:00Z`,
			markets: ['h2h'],
			region: 'uk',
			limit: 50,
		});
		expect(changes).toHaveProperty('data');
	},
	60_000,
);

spends(
	'finds past prices under that name',
	async () => {
		const [one] = await renamed(['soccer']);
		if (!one) {
			nothing(`soccer under another name on ${day(1)}`);
			return;
		}
		const closing = await api.historical.getClosing({
			sports: [one.sport_key!],
			markets: ['h2h'],
			region: 'uk',
			date: day(1),
			limit: 5,
		});
		if (!('data' in closing) || !Array.isArray(closing.data))
			throw new Error('expected a page');
		expect(closing.data.length).toBeGreaterThan(0);
	},
	60_000,
);

spends(
	'reads the prices at a time in the past',
	async () => {
		const then = await api.historical.getOdds({
			...past,
			date: `${day(2)}T12:00:00Z`,
			bookmakers: ['bet365'],
			limit: 5,
			maxTokens: 1000,
		});
		expect(then).toMatchObject({ meta: { timestamp: expect.any(String) } });
	},
	60_000,
);

spends(
	'downloads a file whole',
	async () => {
		const { data } = await api.historical.listFiles({
			tier: 'closing',
			from: day(2),
			to: day(2),
		});
		const [small] = data.sort((a, b) => a.size - b.size);
		if (!small) {
			nothing(`files of ${day(2)}`);
			return;
		}
		const file = await api.historical.downloadFile({
			tier: 'closing',
			sport: small.sport,
			day: small.day,
		});
		expect(file.byteLength).toBe(small.size);
	},
	60_000,
);
