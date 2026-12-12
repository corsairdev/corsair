import { createCorsair } from 'corsair/core';
import { cleanIqairError, protectIqairOutput } from './client';
import { getIqairInputSchema, getIqairOutputSchema } from './endpoints';
import { iqair } from './index';
import wireExamples from './reference-examples.json';

const KEY = 'mock-airvisual-access';
const BASE = 'https://api.airvisual.com';

function api(key = KEY) {
	return createCorsair({ plugins: [iqair({ key })] }).iqair.api;
}

afterEach(() => jest.restoreAllMocks());

it('accepts every JSON success example in the AirVisual Postman collection', () => {
	for (const [operation, cases] of Object.entries(wireExamples)) {
		const schema = getIqairOutputSchema(operation);
		for (const data of cases) expect(schema.safeParse(data).success).toBe(true);
	}
});

const locations = { city: 'Los Angeles', state: 'California', country: 'USA' };
const station = {
	station: 'Gangnam',
	city: 'Seoul',
	state: 'Seoul',
	country: 'South Korea',
};
const list = { status: 'success', data: [{ city: 'Los Angeles' }] };
const current = {
	status: 'success',
	data: {
		...locations,
		current: {
			pollution: { aqius: 36, aqicn: 19, mainus: 'p2', maincn: 'p1' },
		},
	},
};

it('sends literal country, state and city list requests', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status: 'success', data: [{ country: 'USA' }] }),
		)
		.mockResolvedValueOnce(
			Response.json({ status: 'success', data: [{ state: 'California' }] }),
		)
		.mockResolvedValueOnce(Response.json(list));
	const client = api();
	await expect(client.countries.list({})).resolves.toMatchObject({
		data: [{ country: 'USA' }],
	});
	await expect(client.states.list({ country: 'USA' })).resolves.toMatchObject({
		data: [{ state: 'California' }],
	});
	await expect(
		client.cities.list({ state: 'California', country: 'USA' }),
	).resolves.toEqual(list);
	expect(wire.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		[`${BASE}/v2/countries?key=${KEY}`, 'GET'],
		[`${BASE}/v2/states?country=USA&key=${KEY}`, 'GET'],
		[`${BASE}/v2/cities?state=California&country=USA&key=${KEY}`, 'GET'],
	]);
});

it('reads the named city and uses IP or GPS on the nearest city route', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(current));
	const client = api();
	await expect(client.cities.get(locations)).resolves.toMatchObject(current);
	await client.cities.getNearest({});
	await client.cities.getNearest({ lat: 35.98, lon: 140.33 });
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		`${BASE}/v2/city?city=Los+Angeles&state=California&country=USA&key=${KEY}`,
		`${BASE}/v2/nearest_city?key=${KEY}`,
		`${BASE}/v2/nearest_city?lat=35.98&lon=140.33&key=${KEY}`,
	]);
});

it('routes stations requests with documented filters', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status: 'success', data: [{ station: 'Gangnam' }] }),
		)
		.mockImplementation(async () =>
			Response.json({
				status: 'success',
				data: { name: 'Gangnam', city: 'Seoul' },
			}),
		);
	const client = api();
	await client.stations.list({
		city: 'Seoul',
		state: 'Seoul',
		country: 'South Korea',
	});
	await client.stations.get(station);
	await client.stations.getNearest({ lat: 47.52, lon: -52.81 });
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		`${BASE}/v2/stations?city=Seoul&state=Seoul&country=South+Korea&key=${KEY}`,
		`${BASE}/v2/station?station=Gangnam&city=Seoul&state=Seoul&country=South+Korea&key=${KEY}`,
		`${BASE}/v2/nearest_station?lat=47.52&lon=-52.81&key=${KEY}`,
	]);
});

it('sends ranking filters and handles a legitimate empty array', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 'success', data: [] }));
	await expect(
		api().cities.listRanking({ country: 'USA', sort: 'desc' }),
	).resolves.toEqual({ status: 'success', data: [] });
	const query = new URL(String(wire.mock.calls[0]?.[0])).searchParams;
	expect([...query.entries()].sort()).toEqual([
		['country', 'USA'],
		['key', KEY],
		['sort', 'desc'],
	]);
});

it('refuses a partial coordinate pair and unknown fields before fetch', async () => {
	// @ts-expect-error Missing longitude at the typed API boundary.
	await expect(api().cities.getNearest({ lat: 35.98 })).rejects.toThrow(
		'Provide lat and lon together',
	);
	await expect(
		api().cities.get({
			...locations,
			unrelated: 'private data',
		} as typeof locations),
	).rejects.toThrow('unknown field');
});

it('refuses an empty 200 or success without data', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(Response.json({ status: 'success' }));
	await expect(api().countries.list({})).rejects.toThrow(
		'without a valid JSON data envelope',
	);
	await expect(api().countries.list({})).rejects.toThrow('without data');
});

it('maps a documented quota error and never retries it as a short burst', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				status: 'fail',
				data: { message: 'call_limit_reached' },
			},
			{ status: 429 },
		),
	);
	await expect(api().countries.list({})).rejects.toMatchObject({
		status: 429,
		message: 'AirVisual 429: call_limit_reached',
	});
	expect(wire).toHaveBeenCalledTimes(1);
});

it('scrubs empty echoes, digit and punctuation credentials and long text', () => {
	expect(cleanIqairError('Incorrect API key', '', ['', ''])).toBe(
		'Incorrect API key',
	);
	expect(cleanIqairError('Credential 7942 invalid', '7942', [])).toBe(
		'Credential [REDACTED] invalid',
	);
	expect(cleanIqairError('Credential !!! invalid', '!!!', [])).toBe(
		'Credential [REDACTED] invalid',
	);
	const start = performance.now();
	expect(cleanIqairError('a'.repeat(80_000), KEY, [])).toHaveLength(480);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
	expect(protectIqairOutput({ aqius: 7942, api_key: '7942' }, '7942')).toEqual({
		aqius: 7942,
	});
});

it('accepts a pair or IP in both registered nearest-location schemas', () => {
	for (const id of ['cities.getNearest', 'stations.getNearest']) {
		const schema = getIqairInputSchema(id);
		for (const input of [
			{},
			{ lat: 0, lon: 0 },
			{ ip: '203.0.113.9' },
			{ ip: '2001:db8::9' },
		]) {
			expect(schema.safeParse(input).success).toBe(true);
		}
		for (const input of [
			{ lat: 0 },
			{ lon: 0 },
			{ ip: '203.0.113.9, 203.0.113.10' },
			{ lat: 0, lon: 0, ip: '203.0.113.9' },
		]) {
			expect(schema.safeParse(input).success).toBe(false);
		}
	}
});

it('sends a supplied IP in x-forwarded-for without putting it in the URL or errors', async () => {
	const ip = '2001:db8::f';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(current))
		.mockResolvedValueOnce(
			Response.json(
				{ status: 'fail', data: { message: `No measurements near ${ip}` } },
				{ status: 400 },
			),
		);
	await api().cities.getNearest({ ip });
	await expect(api().stations.getNearest({ ip })).rejects.toMatchObject({
		message: 'AirVisual 400: No measurements near [REDACTED]',
	});
	expect(
		wire.mock.calls.map(([url, init]) => [
			url,
			new Headers(init?.headers).get('x-forwarded-for'),
		]),
	).toEqual([
		[`${BASE}/v2/nearest_city?key=${KEY}`, ip],
		[`${BASE}/v2/nearest_station?key=${KEY}`, ip],
	]);
});
