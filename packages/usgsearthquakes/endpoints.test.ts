// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { USGSEarthquakesOperation } from './index';
import { usgsearthquakes, usgsearthquakesEndpointSchemas } from './index';

const plugin = usgsearthquakes();
const {
	usgsearthquakes: { api },
} = createCorsair({ plugins: [plugin] });
// USGS FDSN January 2014 example query, reduced to one feature.
const feature = {
	type: 'Feature',
	id: 'ci11408890',
	geometry: { type: 'Point', coordinates: [-116.7776667, 33.6633333, 11.008] },
	properties: {
		mag: 1.29,
		place: '10km SSW of Idyllwild, CA',
		time: 1388620296020,
		updated: 1457728844428,
		tz: null,
		felt: null,
		status: 'reviewed',
		type: 'earthquake',
		alert: null,
	},
};
const events = {
	type: 'FeatureCollection',
	metadata: {
		generated: 1797682733000,
		url: 'https://earthquake.usgs.gov/fdsnws/event/1/query',
		title: 'USGS Earthquakes',
		status: 200,
		api: '2.9.0',
		limit: 1,
		offset: 1,
	},
	features: [feature],
};
const detail = {
	...feature,
	properties: {
		...feature.properties,
		products: {
			origin: [
				{
					id: 'urn:usgs-product:ci:origin:ci11408890:1457728843230',
					code: 'ci11408890',
					type: 'origin',
					source: 'ci',
					status: 'UPDATE',
					updateTime: 1457728843230,
					contents: {
						'contents.xml': { length: 195, contentType: 'application/xml' },
					},
				},
			],
		},
	},
};

const cases: {
	id: USGSEarthquakesOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: unknown;
}[] = [
	{
		id: 'events.search',
		args: {
			starttime: '2014-01-01',
			endtime: '2014-01-02',
			limit: 1,
			offset: 1,
		},
		path: '/fdsnws/event/1/query?format=geojson&starttime=2014-01-01&endtime=2014-01-02&limit=1&offset=1',
		reply: events,
		result: events,
	},
	{
		id: 'events.count',
		args: { starttime: '2014-01-01', endtime: '2014-01-02' },
		path: '/fdsnws/event/1/count?format=geojson&starttime=2014-01-01&endtime=2014-01-02',
		reply: { count: 325, maxAllowed: 20000 },
		result: { count: 325, maxAllowed: 20000 },
	},
	{
		id: 'events.get',
		args: { eventid: 'ci11408890' },
		path: '/fdsnws/event/1/query?format=geojson&eventid=ci11408890',
		reply: detail,
		result: detail,
	},
	{
		id: 'feeds.summary',
		args: { period: 'day', threshold: '4.5' },
		path: '/earthquakes/feed/v1.0/summary/4.5_day.geojson',
		reply: events,
		result: events,
	},
	{
		id: 'catalogs.list',
		args: {},
		path: '/fdsnws/event/1/catalogs',
		reply: '<Catalogs><Catalog>us</Catalog><Catalog>ci</Catalog></Catalogs>',
		result: { catalogs: ['us', 'ci'] },
	},
	{
		id: 'contributors.list',
		args: {},
		path: '/fdsnws/event/1/contributors',
		reply: '<Contributors><Contributor>us</Contributor></Contributors>',
		result: { contributors: ['us'] },
	},
	{
		id: 'service.version',
		args: {},
		path: '/fdsnws/event/1/version',
		reply: '2.9.0\n',
		result: { version: '2.9.0' },
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(
	id: USGSEarthquakesOperation,
	input: object,
): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(input);
}
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());

it('covers every operation and validates every documentation example', () => {
	const names = Object.keys(usgsearthquakesEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<USGSEarthquakesOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as USGSEarthquakesOperation[])
		expect(
			usgsearthquakesEndpointSchemas[id].input.safeParse(
				docs.apiExamples[id].args,
			).success,
		).toBe(true);
});
it.each(cases)(
	'$id sends a bounded read and validates the reply',
	async (c) => {
		const response =
			typeof c.reply === 'string' || c.reply === null
				? new Response(c.reply)
				: Response.json(c.reply);
		const fetcher = mock().mockResolvedValueOnce(response);
		await expect(request(c.id, c.args)).resolves.toEqual(c.result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe('https://earthquake.usgs.gov' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id refuses invalid payloads', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ error: 'private message' }));
	await expect(request(c.id, c.args)).rejects.toThrow();
});
it.each([
	['events.search', { latitude: 1 }],
	[
		'events.search',
		{ maxradiuskm: 1, maxradius: 1, latitude: 1, longitude: 1 },
	],
	['events.search', { limit: 20001 }],
	['events.search', { offset: 0 }],
	['events.search', { maxlatitude: 12, minlatitude: 13 }],
	['events.search', { starttime: '2024-01-02', endtime: '2024-01-01' }],
	['events.search', { callback: 'x' }],
	['events.search', { mindepth: -101 }],
	[
		'events.get',
		{ eventid: 'x', includedeleted: true, includesuperseded: true },
	],
	['feeds.summary', { threshold: 'all', period: '..' }],
	['events.count', { limit: 1 }],
] as const)('rejects invalid %s inputs before transport', async (id, args) => {
	const fetcher = mock();
	await expect(request(id, args)).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it.each([302, 401, 404, 429, 503])(
	'preserves status %i and retry delay without leaking raw errors',
	async (status) => {
		const fetcher = mock().mockResolvedValueOnce(
			new Response('private message', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '4', location: 'https://example.org' },
			}),
		);
		const c = cases[0]!;
		const error = await request(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/private|fixture-only|latitude|apikey|example.org/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('hides network failures and rejects malformed or missing JSON', async () => {
	mock()
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(new Response('private'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const c = cases[0]!;
	await expect(request(c.id, c.args)).rejects.toThrow('Could not reach');
	await expect(request(c.id, c.args)).rejects.toThrow('Invalid JSON');
	await expect(request(c.id, c.args)).rejects.toThrow('Missing');
});
it('accepts USGS products without attached files', async () => {
	const product = { ...detail.properties.products.origin[0], contents: [] };
	const response = {
		...detail,
		properties: {
			...detail.properties,
			products: { 'scitech-link': [product] },
		},
	};
	mock().mockResolvedValueOnce(Response.json(response));
	await expect(api.events.get({ eventid: feature.id })).resolves.toEqual(
		response,
	);
});
it('preserves zero coordinates and one-based offsets and bounds the default page', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json({ ...events, features: [] }),
	);
	await expect(
		api.events.search({
			latitude: 0,
			longitude: 0,
			maxradiuskm: 25,
			offset: 101,
		}),
	).resolves.toMatchObject({ features: [] });
	expect(f.mock.calls[0]?.[0]).toContain(
		'latitude=0&longitude=0&maxradiuskm=25&offset=101&limit=100',
	);
});
it.each([
	'<Catalogs><Catalog>x',
	'<!DOCTYPE Catalogs><Catalogs/>',
	'<Catalogs><Contributor>us</Contributor></Catalogs>',
	'<html/>',
])('refuses unsafe or malformed directories', async (text) => {
	mock().mockResolvedValueOnce(new Response(text));
	await expect(api.catalogs.list({})).rejects.toThrow('Invalid');
});
