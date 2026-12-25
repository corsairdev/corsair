import { createCorsair } from 'corsair/core';
import { thesportsdb } from './index';

function sdk(key = '4817263950') {
	return createCorsair({
		plugins: [thesportsdb({ key, permissions: { mode: 'open' } })],
	}).thesportsdb.api;
}
function answer(body: object | string) {
	const text = typeof body === 'string' ? body : JSON.stringify(body);
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(text));
}
const rows = (count: number) =>
	Array.from({ length: count }, (_, i) => ({ idEvent: String(i + 1) }));
afterEach(() => jest.restoreAllMocks());

it('says that the free test key shortens a list', async () => {
	answer({ table: rows(5), events: rows(3), tvhighlights: rows(2) });
	const { leagues, events } = sdk('123');
	const day = { date: '2024-07-07' };
	await expect(leagues.getTable({ league_id: 4328 })).resolves.toMatchObject({
		note: expect.stringContaining('5 rows'),
	});
	await expect(events.listByDay(day)).resolves.toMatchObject({
		note: expect.stringContaining('3 rows'),
	});
	await expect(events.listHighlights(day)).resolves.toMatchObject({
		note: expect.stringContaining('2 rows'),
	});
	await expect(sdk().events.listByDay(day)).resolves.not.toHaveProperty('note');
});

it('says when a list is as long as the API allows', async () => {
	answer({ search: rows(10) });
	await expect(
		sdk().events.search({ name: 'Arsenal_vs_Chelsea' }),
	).resolves.toMatchObject({ note: expect.stringContaining('10 rows') });
	answer({ search: rows(9) });
	await expect(
		sdk().events.search({ name: 'Arsenal_vs_Chelsea' }),
	).resolves.not.toHaveProperty('note');
	answer({ livescore: rows(100) });
	await expect(
		sdk().livescores.listBySport({ sport: 'Soccer' }),
	).resolves.toMatchObject({ note: expect.stringContaining('100 rows') });
});

it('says why a list may be empty', async () => {
	answer({ livescore: null, events: null, list: [] });
	await expect(
		sdk().livescores.listBySport({ sport: 'Football' }),
	).resolves.toEqual({
		livescore: [],
		note: expect.stringContaining('American Football'),
	});
	await expect(
		sdk().events.listByDay({ date: '2024-07-07', sport: 'Football' }),
	).resolves.toMatchObject({ note: expect.stringContaining('UTC') });
	await expect(
		sdk().leagues.listBySport({ sport_id: 1 }),
	).resolves.toMatchObject({ note: expect.stringContaining('listSports') });
});

it.each(['all', 'ALL', '4328'])(
	'does not take %s as a sport, which reads another list',
	async (sport) => {
		const sent = answer({ livescore: [] });
		await expect(sdk().livescores.listBySport({ sport })).rejects.toThrow(
			'name of a sport',
		);
		expect(sent).not.toHaveBeenCalled();
	},
);
