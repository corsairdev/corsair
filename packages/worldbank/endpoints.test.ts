// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { WorldBankOperation } from './index';
import { worldbank, worldbankEndpointSchemas } from './index';

const plugin = worldbank();
const {
	worldbank: { api },
} = createCorsair({ plugins: [plugin] });
// v2 country, indicator, classification and metadata responses, with long prose omitted.
const pagination = { page: 1, pages: 1, per_page: '50', total: 1 };
const usa = {
	id: 'USA',
	iso2Code: 'US',
	name: 'United States',
	region: { id: 'NAC', iso2code: 'XU', value: 'North America' },
	incomeLevel: { id: 'HIC', iso2code: 'XD', value: 'High income' },
	lendingType: { id: 'LNX', iso2code: 'XX', value: 'Not classified' },
	capitalCity: 'Washington D.C.',
	longitude: '-77.032',
	latitude: '38.8895',
};
const wdi = {
	id: '2',
	lastupdated: '2026-12-16',
	name: 'World Development Indicators',
	code: 'WDI',
	description: '',
	url: '',
	dataavailability: 'Y',
	metadataavailability: 'Y',
	concepts: '3',
};
const population = {
	indicator: { id: 'SP.POP.TOTL', value: 'Population, total' },
	country: { id: 'US', value: 'United States' },
	countryiso3code: 'USA',
	date: '2020',
	value: 331578104,
	unit: '',
	obs_status: '',
	decimal: 0,
};
const series = {
	id: 'SP.POP.TOTL',
	name: 'Population, total',
	unit: '',
	source: { id: '2', value: wdi.name },
	topics: [],
};
const concepts = {
	...pagination,
	source: [
		{ id: '2', name: wdi.name, concept: [{ id: 'Country', value: 'Country' }] },
	],
};
const metaTypes = {
	...pagination,
	source: [
		{
			id: '2',
			concept: [
				{
					id: 'Country',
					metatype: [
						{
							id: '2-alphacode',
							value: '2-alpha code',
							description: '2-alpha code',
						},
					],
				},
			],
		},
	],
};
const meta = {
	...pagination,
	source: [
		{
			id: '2',
			concept: [
				{
					id: 'Series',
					variable: [
						{
							id: 'SP.POP.TOTL',
							metatype: [{ id: 'Aggregationmethod', value: 'Sum' }],
						},
					],
				},
			],
		},
	],
};

const cases: {
	id: WorldBankOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: unknown;
}[] = [
	{
		id: 'observations.list',
		args: { countries: ['USA'], indicators: ['SP.POP.TOTL'], date: '2020' },
		path: '/v2/country/USA/indicator/SP.POP.TOTL?format=json&date=2020',
		reply: [pagination, [population]],
		result: { pagination, items: [population] },
	},
	{
		id: 'countries.list',
		args: {},
		path: '/v2/country?format=json',
		reply: [pagination, [usa]],
		result: { pagination, items: [usa] },
	},
	{
		id: 'countries.get',
		args: { code: 'USA' },
		path: '/v2/country/USA?format=json',
		reply: [pagination, [usa]],
		result: { pagination, items: [usa] },
	},
	{
		id: 'regions.list',
		args: {},
		path: '/v2/region?format=json',
		reply: [
			pagination,
			[
				{
					id: '',
					code: 'AFE',
					iso2code: 'ZH',
					name: 'Africa Eastern and Southern',
				},
			],
		],
		result: {
			pagination,
			items: [
				{
					id: '',
					code: 'AFE',
					iso2code: 'ZH',
					name: 'Africa Eastern and Southern',
				},
			],
		},
	},
	{
		id: 'incomeLevels.list',
		args: {},
		path: '/v2/incomelevel?format=json',
		reply: [pagination, [{ id: 'HIC', iso2code: 'XD', value: 'High income' }]],
		result: {
			pagination,
			items: [{ id: 'HIC', iso2code: 'XD', value: 'High income' }],
		},
	},
	{
		id: 'lendingTypes.list',
		args: {},
		path: '/v2/lendingtype?format=json',
		reply: [pagination, [{ id: 'IBD', iso2code: 'XF', value: 'IBRD' }]],
		result: {
			pagination,
			items: [{ id: 'IBD', iso2code: 'XF', value: 'IBRD' }],
		},
	},
	{
		id: 'topics.list',
		args: {},
		path: '/v2/topic?format=json',
		reply: [
			pagination,
			[
				{
					id: '1',
					value: 'Agriculture & Rural Development',
					sourceNote: 'Agriculture',
				},
			],
		],
		result: {
			pagination,
			items: [
				{
					id: '1',
					value: 'Agriculture & Rural Development',
					sourceNote: 'Agriculture',
				},
			],
		},
	},
	{
		id: 'indicators.list',
		args: { per_page: 2 },
		path: '/v2/indicator?format=json&per_page=2',
		reply: [pagination, [series]],
		result: { pagination, items: [series] },
	},
	{
		id: 'indicators.get',
		args: { indicator: 'SP.POP.TOTL' },
		path: '/v2/indicator/SP.POP.TOTL?format=json',
		reply: [pagination, [series]],
		result: { pagination, items: [series] },
	},
	{
		id: 'sources.list',
		args: {},
		path: '/v2/source?format=json',
		reply: [pagination, [wdi]],
		result: { pagination, items: [wdi] },
	},
	{
		id: 'sources.get',
		args: { source: 2 },
		path: '/v2/source/2?format=json',
		reply: [pagination, [wdi]],
		result: { pagination, items: [wdi] },
	},
	{
		id: 'sources.concepts',
		args: { source: 2 },
		path: '/v2/sources/2/concepts?format=json',
		reply: concepts,
		result: concepts,
	},
	{
		id: 'metadata.types',
		args: { source: 2 },
		path: '/v2/sources/2/metatypes?format=json',
		reply: metaTypes,
		result: metaTypes,
	},
	{
		id: 'metadata.get',
		args: { source: 2, concept: 'series', variables: ['SP.POP.TOTL'] },
		path: '/v2/sources/2/series/SP.POP.TOTL/metadata?format=json',
		reply: meta,
		result: meta,
	},
	{
		id: 'metadata.search',
		args: { source: 2, query: 'solid fuel' },
		path: '/v2/sources/2/search/solid%20fuel?format=json',
		reply: meta,
		result: meta,
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: WorldBankOperation, input: object): Promise<unknown> {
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
	const names = Object.keys(worldbankEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<WorldBankOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as WorldBankOperation[])
		expect(
			worldbankEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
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
		expect(url).toBe('https://api.worldbank.org' + c.path);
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
	['observations.list', { indicators: ['../'] }],
	['observations.list', { indicators: ['X', 'Y'] }],
	['observations.list', { indicators: ['X'], date: '2020', mrv: 2 }],
	['observations.list', { indicators: ['X'], frequency: 'M' }],
	['observations.list', { indicators: ['X'], countries: ['.'] }],
	['observations.list', { indicators: ['X'], date: '2020Q5' }],
	['countries.list', { page: 0 }],
	['countries.get', { code: '..' }],
	['sources.list', { language: '../' }],
	['metadata.search', { source: 2, query: '..' }],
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
				headers: { 'Retry-After': '120', location: 'https://example.org' },
			}),
		);
		const c = cases[0]!;
		const error = await request(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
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
it('encodes year-to-date filters for all economies', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json([pagination, [population]]),
	);
	await api.observations.list({ indicators: ['DPANUSSPB'], date: 'YTD:2013' });
	expect(f.mock.calls[0]?.[0]).toContain(
		'/country/all/indicator/DPANUSSPB?format=json&date=YTD%3A2013',
	);
});
it('combines multiple countries and indicators, preserving missing values and string counters', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json([
			{ ...pagination, total: '2' },
			[
				{ ...population, value: null },
				{ ...population, value: '331578104' },
			],
		]),
	);
	const result = await api.observations.list({
		countries: ['USA', 'IND'],
		indicators: ['SP.POP.TOTL', 'NY.GDP.MKTP.CD'],
		source: 2,
		page: 2,
		per_page: 2,
		language: 'fr',
		mrv: 3,
		frequency: 'Y',
		gapfill: true,
		footnote: true,
	});
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://api.worldbank.org/v2/fr/country/USA;IND/indicator/SP.POP.TOTL;NY.GDP.MKTP.CD?format=json&page=2&per_page=2&source=2&mrv=3&frequency=Y&footnote=Y&gapfill=Y',
	);
	expect(result.items[0]?.value).toBeNull();
	expect(result.pagination.total).toBe('2');
});
it('only maps null rows to an empty page when total is zero and rejects HTTP 200 errors', async () => {
	mock()
		.mockResolvedValueOnce(Response.json([{ ...pagination, total: 0 }, null]))
		.mockResolvedValueOnce(Response.json([pagination, null]))
		.mockResolvedValueOnce(
			Response.json([{ message: [{ value: 'private' }] }]),
		);
	await expect(api.countries.list({})).resolves.toMatchObject({ items: [] });
	await expect(api.countries.list({})).rejects.toThrow('Unexpected');
	await expect(api.countries.list({})).rejects.toThrow(
		'Unexpected World Bank page',
	);
});

it('addresses scoped metadata by concept, metatype and escaped query', async () => {
	const f = mock()
		.mockResolvedValueOnce(Response.json(metaTypes))
		.mockResolvedValueOnce(Response.json(meta))
		.mockResolvedValueOnce(Response.json(meta));
	const scope = { source: 2, concept: 'series' };
	await api.metadata.types(scope);
	await api.metadata.get({
		...scope,
		variables: ['SP.POP.TOTL'],
		metatype: 'Aggregationmethod',
	});
	await api.metadata.search({ ...scope, query: 'solid fuel' });
	expect(
		f.mock.calls.map(([target]) => new URL(String(target)).pathname),
	).toEqual([
		'/v2/sources/2/concepts/series/metatypes',
		'/v2/sources/2/series/SP.POP.TOTL/metatypes/Aggregationmethod/metadata',
		'/v2/sources/2/concepts/series/search/solid%20fuel',
	]);
});
