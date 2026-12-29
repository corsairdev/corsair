import { createCorsair } from 'corsair/core';
import { thesportsdb } from './index';

const saved = '4817263950';
function sdk(key: string | undefined = saved) {
	return createCorsair({
		plugins: [thesportsdb({ key, permissions: { mode: 'open' } })],
	}).thesportsdb.api;
}
function answer(body: object | string, status = 200) {
	const text = typeof body === 'string' ? body : JSON.stringify(body);
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(text, { status }));
}
const header = (sent: jest.SpyInstance) =>
	new Headers(sent.mock.lastCall?.[1]?.headers).get('x-api-key');
afterEach(() => jest.restoreAllMocks());

it('sends the key in a header, or in the address of the older API', async () => {
	const sent = answer({ all: [] });
	await sdk().leagues.list({});
	expect(header(sent)).toBe(saved);
	expect(String(sent.mock.lastCall?.[0])).not.toContain(saved);
	answer({ table: [] });
	await sdk().leagues.getTable({ league_id: 4328 });
	expect(header(sent)).toBeNull();
	expect(String(sent.mock.lastCall?.[0])).toBe(
		`https://www.thesportsdb.com/api/v1/json/${saved}/lookuptable.php?l=4328`,
	);
});
it.each(['', '12/34', '../123', 'a b', '123?x=1'])(
	'makes no call with the key %j',
	async (key) => {
		const sent = answer({ table: [] });
		await expect(sdk(key).leagues.getTable({ league_id: 1 })).rejects.toThrow();
		expect(sent).not.toHaveBeenCalled();
	},
);
it.each([
	// Both recorded on 2026-12-25.
	'Invalid Premium API key: Signup here: https://www.thesportsdb.com/pricing',
	'Missing API key in header, sign up at https://www.thesportsdb.com/pricing',
])('reports "%s" as a sign-in problem', async (Message) => {
	answer({ Message }, 400);
	const error = await sdk()
		.leagues.get({ league_id: 4328 })
		.catch((e: Error) => e);
	expect(error).toMatchObject({
		status: 401,
		message: expect.stringContaining('was not accepted'),
	});
	expect(String(error)).not.toContain(saved);
});
it('keeps the key and the address out of errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error(`https://www.thesportsdb.com/${saved}`));
	const lost = await sdk()
		.leagues.getTable({ league_id: 1 })
		.catch((e: Error) => e);
	answer({ Message: `Bad ${saved} SECRET1` }, 500);
	const failed = await sdk()
		.leagues.getTable({ league_id: 1 })
		.catch((e: Error) => e);
	for (const error of [lost, failed]) {
		expect(error).toBeInstanceOf(Error);
		const text = `${error} ${JSON.stringify(error)}`;
		expect(text).not.toContain(saved);
		expect(text).not.toContain('SECRET1');
	}
});
it('catches a refusal next to an empty list', async () => {
	// Recorded on 2026-12-25.
	answer({ events: [], Message: 'Invalid League ID passed' });
	await expect(
		sdk().events.listByDay({ date: '2024-07-07', league_id: 1 }),
	).rejects.toMatchObject({ status: 400 });
});
it('catches a refusal inside a 200', async () => {
	answer({ Message: 'Something is wrong' });
	await expect(sdk().teams.search({ name: 'x1' })).rejects.toThrow(
		'answered 400',
	);
});
it.each(['{"lookup":null}', '{"lookup":[]}', '{"Message":"No data found"}'])(
	'does not call %s a record',
	async (body) => {
		answer(body);
		await expect(sdk().teams.get({ team_id: 1 })).rejects.toMatchObject({
			status: 404,
		});
		await expect(sdk().events.listTv({ event_id: 1 })).resolves.toEqual({
			lookup: [],
			note: expect.stringContaining('Fans fill it in'),
		});
	},
);
it('returns an empty list for a league without a table, and for a day without events', async () => {
	answer('');
	await expect(sdk().leagues.getTable({ league_id: 1 })).resolves.toEqual({
		table: [],
		note: expect.stringContaining('featured soccer leagues'),
	});
	answer('{"events":null}');
	await expect(
		sdk().events.listByDay({ date: '1900-10-10' }),
	).resolves.toMatchObject({ events: [] });
	// Only the table has blank pages. A blank day is a fault, not a day without events.
	answer('');
	await expect(sdk().events.listByDay({ date: '2024-07-07' })).rejects.toThrow(
		'not valid JSON',
	);
	await expect(sdk().leagues.list({})).rejects.toThrow('not valid JSON');
});
it('reads replies that start with a byte order mark', async () => {
	answer('\uFEFF{"all":[{"idSport":"102"}]}');
	await expect(sdk().reference.listSports({})).resolves.toEqual({
		all: [{ idSport: '102' }],
	});
});
it('writes names the way the API reads them', async () => {
	const sent = answer({ search: [] });
	await sdk().teams.search({ name: ' Bayern  München ' });
	expect(new URL(String(sent.mock.lastCall?.[0])).pathname).toBe(
		'/api/v2/json/search/team/Bayern_M%C3%BCnchen',
	);
	for (const name of ['..', 'a/b', 'a?b', '%2e%2e'])
		await expect(sdk().teams.search({ name })).rejects.toThrow('at name');
	expect(sent).toHaveBeenCalledTimes(1);
});
