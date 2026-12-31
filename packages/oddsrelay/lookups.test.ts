import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { answer, api, caught, KEY, sent } from './mock';

const examples: Record<string, object> = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);

describe('sports.search', () => {
	const row = (
		key: string,
		title: string,
		group: string,
		competition_key: string | null = key,
	) => ({ key, title, group, competition_key, markets: [], regions: ['uk'] });
	// Rows as OddsRelay really has them: one competition under many names.
	const rows = [
		row('basketball_premier_league', 'Premier League', 'Basketball', null),
		row(
			'soccer_eng_premier_league',
			'ENG Premier League',
			'Soccer',
			'soccer_english_premier_league',
		),
		row('soccer_english_premier_league', 'English Premier League', 'Soccer'),
		row('soccer_premier_league', 'Premier League', 'Soccer', null),
		row(
			'soccer_jordan_premier_league_2026_2027',
			'Jordan Premier League 2026/2027',
			'Soccer',
			'soccer_jordan_pro_league',
		),
		row(
			'basketball_nba',
			'NBA',
			'Basketball',
			'basketball_usa_nba_competition',
		),
		row('soccer_taça_de_portugal', 'Taça de Portugal', 'Soccer'),
		row('soccer_italy_serie_a', 'Italy Serie A', 'Soccer'),
		row('soccer_italy_serie_b', 'Italy Serie B', 'Soccer'),
		row('american_football_nfl', 'NFL', 'American Football'),
	];
	const page = (data: object[], next_cursor: string | null = null) =>
		Response.json({ meta: { next_cursor }, data });
	const find = async (search: string) => {
		answer(page(rows.slice(0, 4), 'two'), page(rows.slice(4)));
		return (await api.sports.search({ search, region: 'uk' })).data;
	};
	it('reads every page and gives a competition once', async () => {
		expect(await find('English premier LEAGUE')).toEqual([
			{
				key: 'soccer_english_premier_league',
				title: 'English Premier League',
				group: 'Soccer',
			},
		]);
		expect(sent.map((request) => request.url)).toEqual([
			'https://api.oddsrelay.io/v2/sports?region=uk',
			'https://api.oddsrelay.io/v2/sports?region=uk&cursor=two',
		]);
	});
	it('marks names that several competitions may share, and puts them last', async () => {
		const found = await find('premier league');
		expect(found.map((one) => one.key)).toEqual([
			'soccer_english_premier_league',
			'soccer_jordan_pro_league',
			'basketball_premier_league',
			'soccer_premier_league',
		]);
		expect(found.filter((one) => one.shared)).toHaveLength(2);
	});
	it.each([
		['nba', ['basketball_usa_nba_competition']],
		['taca portugal', ['soccer_taça_de_portugal']],
		['serie a', ['soccer_italy_serie_a']],
		['american football', ['american_football']],
		['curling', []],
		['!!!', []],
	])('finds %s', async (words, keys) => {
		expect((await find(words)).map((one) => one.key)).toEqual(keys);
	});
	it('finds a whole sport, also as football', async () => {
		const [first] = await find('football');
		expect(first).toEqual({ key: 'soccer', title: 'All Soccer' });
	});
	it('gives no half answer when the list does not end', async () => {
		answer(...Array.from({ length: 40 }, () => page(rows, 'on')));
		const error = await caught(api.sports.search({ search: 'curling' }));
		expect(error).toMatchObject({ status: 502 });
		expect(error.message).toContain('would miss some');
	});
	it('says how many more there are', async () => {
		answer(
			page(
				Array.from({ length: 33 }, (_, i) =>
					row(`tennis_open_${i}`, `Open ${i}`, 'Tennis'),
				),
			),
		);
		const { data, more } = await api.sports.search({ search: 'open' });
		expect([data.length, more]).toEqual([30, 3]);
	});
});

describe('coverage', () => {
	it('gives the market keys of one board, and asks without the key', async () => {
		const all = examples['/v2/coverage keyless'] as {
			products: Record<string, { bookmaker: string; sport: string }[]>;
			markets: Record<string, string[]>;
		};
		answer(Response.json(all), Response.json(all), Response.json(all));
		const got = await api.coverage.get({ product: 'standard' });
		expect(got.markets).toEqual(all.markets.standard);
		expect(got.bookmakers).toEqual(all.products.standard);
		expect(sent[0]!.headers.has('Authorization')).toBe(false);
		const [one] = all.products.standard!;
		const { bookmakers } = await api.coverage.get({
			product: 'standard',
			sport: one!.sport,
			bookmaker: one!.bookmaker,
		});
		expect(bookmakers).toEqual([one]);
		const none = await api.coverage.get({ product: 'standard', sport: 'x' });
		expect(none.bookmakers).toEqual([]);
	});
	it('gives the counts of the account for one sport', async () => {
		const all = {
			region: 'uk',
			generated_at: '2026-12-28T15:00:00Z',
			products: {
				raw: {
					bookmakers: [
						{
							key: 'bet365',
							name: 'Bet365',
							sports: {
								soccer: { events: 9, last_seen: null },
								golf: { events: 1 },
							},
						},
						{ key: 'tote', name: 'Tote', sports: { golf: { events: 2 } } },
					],
					exchanges: [],
				},
			},
		};
		answer(Response.json(all));
		expect(
			await api.coverage.getForKey({ product: 'raw', sport: 'soccer' }),
		).toEqual({
			region: 'uk',
			generated_at: all.generated_at,
			product: 'raw',
			bookmakers: [
				{
					key: 'bet365',
					name: 'Bet365',
					sports: { soccer: { events: 9, last_seen: null } },
				},
			],
			exchanges: [],
		});
		expect(sent[0]!.headers.get('Authorization')).toBe(`Bearer ${KEY}`);
	});
	it('does not take a broken table for an empty one', async () => {
		const wrong = [
			{},
			{ products: { raw: {} }, markets: { raw: [] } },
			{ products: { raw: { bookmakers: {}, exchanges: [] } } },
			{ products: { raw: { bookmakers: [{ key: 'bet365' }], exchanges: [] } } },
		];
		for (const run of [api.coverage.get, api.coverage.getForKey])
			for (const body of wrong) {
				answer(Response.json(body));
				const error = await caught(run({ product: 'raw' }));
				expect(error).toMatchObject({ status: 502 });
				expect(error.message).toContain('could not be read');
			}
	});
	it('says when a region has no such board', async () => {
		for (const [run, raw] of [
			[api.coverage.get, []],
			[api.coverage.getForKey, { bookmakers: [], exchanges: [] }],
		] as const) {
			answer(
				Response.json({
					region: 'us',
					products: { raw },
					markets: { raw: [] },
				}),
			);
			const error = await caught(run({ product: 'standard', region: 'us' }));
			expect(error).toMatchObject({ status: 404 });
			expect(error.message).toContain('standard is not served in region us');
		}
	});
});

describe('pricing.get', () => {
	const table = {
		rate_card: '2026-09',
		regions: {
			uk: {
				products: { raw: { whole: 40_000, dims: ['sports'] } },
				points: { raw: { sports: { soccer: 64.5 } }, standard: {} },
				historical: {
					snapshot: 1000,
					event: 100,
					closing: 50,
					file_per_mb: 10,
				},
			},
		},
	};
	it('gives one region, and the long table of points only when asked', async () => {
		answer(Response.json(table), Response.json(table), Response.json(table));
		const { points, ...short } = table.regions.uk;
		expect(await api.pricing.get({})).toEqual({
			rate_card: '2026-09',
			region: 'uk',
			...short,
		});
		expect(await api.pricing.get({ product: 'raw' })).toMatchObject({
			points: points.raw,
		});
		const error = await caught(api.pricing.get({ region: 'fr' }));
		expect(error.message).toContain('no prices for region fr');
	});
});
