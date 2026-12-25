import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { usgswater } from './index';

const page = { type: 'FeatureCollection', features: [], links: [] };
const station = { location_ids: ['USGS-01646500'] };
function sdk(key?: string) {
	return createCorsair({
		plugins: [usgswater({ key, permissions: { mode: 'open' } })],
	}).usgswater.api;
}
function answer(body: object | string, init?: ResponseInit) {
	const text = typeof body === 'string' ? body : JSON.stringify(body);
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(text, init));
}
const sentKey = (sent: jest.SpyInstance) =>
	new Headers(sent.mock.calls[0]?.[1]?.headers).get('x-api-key');
const query = (sent: jest.SpyInstance) =>
	new URL(String(sent.mock.lastCall?.[0])).searchParams;
afterEach(() => jest.restoreAllMocks());

it('works without a key and sends none', async () => {
	const sent = answer(page);
	await sdk().readings.listLatest(station);
	expect(sentKey(sent)).toBeNull();
});
it('sends the key in the header, never in the address', async () => {
	const sent = answer(page);
	await sdk('fixture-key').readings.listLatest(station);
	expect(sentKey(sent)).toBe('fixture-key');
	expect(String(sent.mock.calls[0]?.[0])).not.toContain('fixture-key');
});
it('refuses a key that cannot be sent, without repeating it', async () => {
	const sent = answer(page);
	const error = await sdk('bad key\n')
		.readings.listLatest(station)
		.catch((e: Error) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain('bad key');
	expect(sent).not.toHaveBeenCalled();
});
it('reports a wrong key as a sign-in problem', async () => {
	// The answer of USGS to a wrong key, recorded on 2026-12-25.
	const error = {
		code: 'API_KEY_INVALID',
		message:
			'An invalid api_key was supplied. Get one at https://api.waterdata.usgs.gov',
	};
	answer({ error }, { status: 403 });
	await expect(
		sdk('fixture-key').readings.listLatest(station),
	).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('API key is not valid'),
	});
});
it.each([
	['cursor=MThi&limit=10', { cursor: 'MThi', offset: null }],
	['offset=10&limit=10', { cursor: null, offset: '10' }],
])('reads the next page from a link with %s', async (link, expected) => {
	const href = `https://api.waterdata.usgs.gov/ogcapi/v1/collections/daily/items?${link}`;
	const sent = answer({ ...page, links: [{ rel: 'next', href }] });
	const { next_cursor } = await sdk().readings.listDaily(station);
	await sdk().readings.listDaily({ ...station, cursor: next_cursor ?? '' });
	expect({
		cursor: query(sent).get('cursor'),
		offset: query(sent).get('offset'),
	}).toEqual(expected);
});
it('says that the last page is the last', async () => {
	answer(page);
	await expect(sdk().readings.listDaily(station)).resolves.toMatchObject({
		next_cursor: null,
	});
});
it('takes newest first only without a cursor', async () => {
	const sent = answer(page);
	await expect(
		sdk().readings.listDaily({ ...station, newest_first: true, cursor: 'a' }),
	).rejects.toThrow('leave cursor out');
	expect(sent).not.toHaveBeenCalled();
	await sdk().readings.listDaily({ ...station, newest_first: true });
	expect(query(sent).get('sortby')).toBe('-time');
});
it('sends lists and boxes in the form of each service', async () => {
	const sent = answer(page);
	const area = { west: -85, south: 41, east: -84, north: 42 };
	const location_ids = ['USGS-01646500', 'USGS-04183500'];
	await sdk().readings.listLatest({ location_ids, area });
	expect(query(sent).get('monitoring_location_id')).toBe(location_ids.join());
	expect(query(sent).get('bbox')).toBe('-85,41,-84,42');
	answer('Org_Identifier\n');
	await sdk().quality.getResults({ location_ids, area });
	expect(query(sent).getAll('monitoringLocationIdentifier')).toEqual(
		location_ids,
	);
	expect(query(sent).get('boundingBox')).toBe('-85,41,-84,42');
	await expect(
		sdk().locations.search({ area: { ...area, west: 170, east: -170 } }),
	).rejects.toThrow('west has to be smaller');
});
it('asks for a place before it downloads samples', async () => {
	const sent = answer('');
	await expect(
		sdk().quality.getResults({ parameters: ['00665'] }),
	).rejects.toThrow('name stations');
	expect(sent).not.toHaveBeenCalled();
});
it('explains an unknown station and a bad time without repeating them', async () => {
	answer(
		{ code: 'NotFound', description: 'identifier not found' },
		{ status: 404 },
	);
	await expect(
		sdk().locations.get({ location_id: 'USGS-999' }),
	).rejects.toThrow('no such station');
	answer(
		{ code: 'InvalidQuery', description: 'Invalid datetime format' },
		{ status: 400 },
	);
	await expect(
		sdk().readings.listDaily({ time: '2024-13-01' }),
	).rejects.toThrow('cannot read the time');
});
it('does not repeat a 429 that gives no waiting time', async () => {
	answer({ error: { code: 'OVER_RATE_LIMIT' } }, { status: 429 });
	const error = await sdk()
		.readings.listLatest(station)
		.catch((e: Error) => e);
	expect(String(error)).toContain('connect a free key');
	const { handler } = errorHandlers.RATE_LIMIT_ERROR;
	expect(await handler(error as Error)).toEqual({ maxRetries: 0 });
});

it('refuses a page that is not a table instead of saving it as one', async () => {
	for (const page of ['', '<html>Down for maintenance</html>']) {
		answer(page);
		await expect(
			sdk().quality.getSummary({ location_id: 'USGS-04183500' }),
		).rejects.toThrow('did not send a table');
	}
});
