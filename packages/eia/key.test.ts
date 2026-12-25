import { createCorsair } from 'corsair/core';
import { eia } from './index';

const rows = { total: '0', dateFormat: 'YYYY', frequency: 'annual', data: [] };
const saved = 'fixture-key';
function sdk(key: string | undefined = saved) {
	return createCorsair({
		plugins: [eia({ key, permissions: { mode: 'open' } })],
	}).eia.api;
}
function answer(body: object, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body, { status }));
}
const query = (sent: jest.SpyInstance) =>
	new URL(String(sent.mock.lastCall?.[0])).searchParams;
afterEach(() => jest.restoreAllMocks());

it('keeps the key out of the reply, where EIA repeats it', async () => {
	const response = { ...rows, description: `asked with ${saved}` };
	answer({ response, request: { params: { api_key: saved } } });
	const reply = await sdk().datasets.getData({
		route: 'steo',
		columns: ['value'],
	});
	expect(JSON.stringify(reply)).not.toContain(saved);
	expect(reply).toMatchObject({ ...rows, description: 'asked with ***' });
});
it('keeps the key and the address out of errors', async () => {
	answer({ error: `Invalid ${saved} SECRET1`, code: 400 }, 400);
	const refused = await sdk()
		.series.get({ series_id: 'SECRET1.A' })
		.catch((e: Error) => e);
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error(`https://api.eia.gov/?api_key=${saved}`));
	const failed = await sdk()
		.series.get({ series_id: 'SECRET1.A' })
		.catch((e: Error) => e);
	for (const error of [refused, failed]) {
		expect(error).toBeInstanceOf(Error);
		const text = `${error} ${JSON.stringify(error)}`;
		expect(text).not.toContain(saved);
		expect(text).not.toContain('SECRET1');
	}
});
it.each(['', 'short', 'bad key here', 'fixture-key&x=1'])(
	'makes no call with the key %j',
	async (key) => {
		const sent = answer({ response: rows });
		await expect(sdk(key).datasets.browse({})).rejects.toThrow();
		expect(sent).not.toHaveBeenCalled();
	},
);
it.each(['API_KEY_INVALID', 'API_KEY_MISSING'])(
	'reports %s as a sign-in problem',
	async (code) => {
		// The answer to a wrong key, recorded on 2026-12-25.
		const message =
			'An invalid api_key was supplied. Get one at https://api.eia.gov:443';
		answer({ error: { code, message } }, 403);
		await expect(sdk().datasets.browse({})).rejects.toMatchObject({
			status: 401,
			message: expect.stringContaining('did not accept the API key'),
		});
	},
);
it('explains a wrong frequency', async () => {
	// The example of EIA's documentation.
	const error =
		"Invalid frequency 'millenially' provided. The only valid frequencies are 'monthly', 'quarterly', and 'annual'.";
	answer({ error, code: 400 }, 400);
	await expect(
		sdk().datasets.getData({ route: 'steo', columns: ['value'] }),
	).rejects.toThrow('does not have this frequency');
});
it('sends filters, dates, order and paging as EIA reads them', async () => {
	const sent = answer({ response: rows });
	await sdk().electricity.listRetailSales({
		states: ['CO', 'TX'],
		sectors: ['RES'],
		columns: ['price', 'sales'],
		frequency: 'quarterly',
		start: '2020-Q1',
		end: '2020-Q4',
		newest_first: false,
		limit: 50,
		offset: 100,
	});
	expect([...query(sent)]).toEqual([
		['data[]', 'price'],
		['data[]', 'sales'],
		['facets[stateid][]', 'CO'],
		['facets[stateid][]', 'TX'],
		['facets[sectorid][]', 'RES'],
		['frequency', 'quarterly'],
		['start', '2020-Q1'],
		['end', '2020-Q4'],
		['sort[0][column]', 'period'],
		['sort[0][direction]', 'asc'],
		['length', '50'],
		['offset', '100'],
		['api_key', saved],
	]);
});
it.each([
	{ route: '../users' },
	{ route: 'electricity//rto' },
	{ route: 'electricity?x=1' },
	{ route: 'electricity/retail-sales/data' },
	{ start: '2024-02-30' },
	{ start: '2024-13' },
	{ start: 'last week' },
	{ limit: 5001 },
	{ facets: { 'a][b': ['x'] } },
])('refuses %j before any call', async (wrong) => {
	const sent = answer({ response: rows });
	await expect(
		sdk().datasets.getData({ route: 'steo', columns: ['value'], ...wrong }),
	).rejects.toThrow('Invalid EIA Open Data input');
	expect(sent).not.toHaveBeenCalled();
});
