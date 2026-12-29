// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { memberInputs } from './endpoints/types';
import type { DataCiteOperation } from './index';
import { datacite, dataciteEndpointSchemas } from './index';

const plugin = datacite();
const {
	datacite: { api },
} = createCorsair({ plugins: [plugin] });

jest.mock('./pace', () => ({
	scheduled: (run: () => Promise<unknown>) => run(),
	defer: jest.fn(),
}));

// Shortened JSON:API examples using DataCite's public records and identifiers.
const doi = {
	id: '10.5438/0012',
	type: 'dois',
	attributes: {
		doi: '10.5438/0012',
		publicationYear: 2017,
		titles: [
			{
				title:
					'DataCite Metadata Schema Documentation for the Publication and Citation of Research Data and Other Research Outputs',
			},
		],
		publisher: { name: 'DataCite' },
		creators: [{ name: 'DataCite Metadata Working Group', affiliation: [] }],
		types: { resourceTypeGeneral: 'Text' },
		citationCount: 21,
	},
};
const provider = {
	id: 'datacite',
	type: 'providers',
	attributes: { symbol: 'DATACITE', name: 'DataCite' },
};
const client = {
	id: 'datacite.datacite',
	type: 'clients',
	attributes: { symbol: 'DATACITE.DATACITE', name: 'DataCite' },
};
const prefix = {
	id: '10.5438',
	type: 'prefixes',
	attributes: { prefix: '10.5438' },
};
const clientPrefix = {
	id: '1',
	type: 'client-prefixes',
	attributes: { created: '2014-01-01' },
	relationships: {
		client: { data: { id: client.id, type: 'clients' } },
		prefix: { data: { type: 'prefixes', id: prefix.id } },
	},
};
const providerPrefix = {
	id: '1',
	type: 'provider-prefixes',
	attributes: { created: '2014-01-01' },
	relationships: {
		provider: { data: { id: provider.id, type: 'providers' } },
		prefix: { data: { type: 'prefixes', id: prefix.id } },
	},
};
const page = (item: object) => ({
	data: [item],
	meta: { total: 1, totalPages: 1, page: 1 },
	links: { self: 'https://api.datacite.org/', next: null },
});

// Shortened change record from https://support.datacite.org/docs/tracking-provenance.
const activity = {
	id: 'a61d0947-e836-4f9c-b19d-cec558438eae',
	type: 'activities',
	attributes: {
		'prov:generatedAtTime': '2019-03-28T20:58:22.251Z',
		'prov:wasDerivedFrom': 'https://doi.org/10.5438/jwvf-8a66',
		action: 'update',
		version: 5,
		changes: {
			types: [{ citeproc: 'article-journal' }, { citeproc: 'post-weblog' }],
		},
	},
};
const cases: {
	id: DataCiteOperation;
	run: () => Promise<object>;
	path: string;
	reply: object | string | null;
	result: object;
}[] = [
	{
		id: 'dois.activities',
		run: () =>
			api.dois.activities({ doi: '10.5438/jwvf-8a66', page: 1, size: 1 }),
		path: '/dois/10.5438/jwvf-8a66/activities?page%5Bnumber%5D=1&page%5Bsize%5D=1',
		reply: page(activity),
		result: page(activity),
	},
	{
		id: 'dois.get',
		run: () =>
			api.dois.get({ doi: '10.5438/0012', affiliation: true, publisher: true }),
		path: '/dois/10.5438/0012?publisher=true&affiliation=true',
		reply: { data: doi },
		result: { data: doi },
	},
	{
		id: 'dois.search',
		run: () =>
			api.dois.search({
				size: 1,
				query: 'climate',
				resourceTypeId: 'dataset',
				cursor: '1',
			}),
		path: '/dois?page%5Bsize%5D=1&page%5Bcursor%5D=1&query=climate&resource-type-id=dataset',
		reply: page(doi),
		result: page(doi),
	},
	{
		id: 'clients.get',
		run: () => api.clients.get({ clientId: 'datacite.datacite' }),
		path: '/clients/datacite.datacite',
		reply: { data: client },
		result: { data: client },
	},
	{
		id: 'clients.search',
		run: () => api.clients.search({ size: 1, page: 1, query: 'DataCite' }),
		path: '/clients?page%5Bnumber%5D=1&page%5Bsize%5D=1&query=DataCite',
		reply: page(client),
		result: page(client),
	},
	{
		id: 'prefixes.clients',
		run: () => api.prefixes.clients({ size: 1, prefix: '10.5438' }),
		path: '/client-prefixes?page%5Bsize%5D=1&prefix-id=10.5438',
		reply: page(clientPrefix),
		result: page(clientPrefix),
	},
	{
		id: 'providers.get',
		run: () => api.providers.get({ providerId: 'datacite' }),
		path: '/providers/datacite',
		reply: { data: provider },
		result: { data: provider },
	},
	{
		id: 'providers.search',
		run: () => api.providers.search({ size: 1, page: 1, query: 'DataCite' }),
		path: '/providers?page%5Bnumber%5D=1&page%5Bsize%5D=1&query=DataCite',
		reply: page(provider),
		result: page(provider),
	},
	{
		id: 'prefixes.providers',
		run: () => api.prefixes.providers({ size: 1, prefix: '10.5438' }),
		path: '/provider-prefixes?page%5Bsize%5D=1&prefix-id=10.5438',
		reply: page(providerPrefix),
		result: page(providerPrefix),
	},
	{
		id: 'prefixes.get',
		run: () => api.prefixes.get({ prefix: '10.5438' }),
		path: '/prefixes/10.5438',
		reply: { data: prefix },
		result: { data: prefix },
	},
	{
		id: 'prefixes.list',
		run: () => api.prefixes.list({ size: 1, year: 2024 }),
		path: '/prefixes?page%5Bsize%5D=1&year=2024',
		reply: page(prefix),
		result: page(prefix),
	},
];
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());

it('covers all public operations and accepts every documented example', () => {
	const names = Object.keys(dataciteEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(
		names.filter((id) => !Object.hasOwn(memberInputs, id)),
	);
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<DataCiteOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as DataCiteOperation[])
		expect(
			dataciteEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
		).toBe(true);
});

it.each(cases)(
	'$id sends the expected public request and validates the reply',
	async (c) => {
		const response =
			typeof c.reply === 'string'
				? new Response(c.reply)
				: Response.json(c.reply);
		const fetcher = mock().mockResolvedValueOnce(response);
		await expect(c.run()).resolves.toEqual(c.result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe('https://api.datacite.org' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(init?.body).toBeUndefined();
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBeNull();
		expect(headers.get('User-Agent')).toContain('Corsair-DataCite');

		expect(headers.get('User-Agent')).toContain('mailto:team@corsair.dev');
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id rejects a malformed success envelope', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ errors: ['private data'] }));
	await expect(c.run()).rejects.toThrow(/Unexpected|Invalid/);
});
it.each([
	['dois.get', () => api.dois.get({ doi: '10.5438/../x' })],
	['dois.search', () => api.dois.search({ page: 0 })],
	['dois.search', () => api.dois.search({ cursor: '1', sort: 'created' })],
	['dois.search', () => api.dois.search({ cursor: '1', page: 2 })],
	['dois.search', () => api.dois.search({ cursor: '1', size: 0 })],
	['clients.get', () => api.clients.get({ clientId: '../' })],
	['providers.search', () => api.providers.search({ size: 1001 })],
	['prefixes.get', () => api.prefixes.get({ prefix: '10.foo' })],
] as const)('rejects invalid %s input before transport', async (_id, run) => {
	const fetcher = mock();
	await expect(run()).rejects.toThrow(/Invalid input/);
	expect(fetcher).not.toHaveBeenCalled();
});
it.each([302, 404, 429, 503])(
	'preserves %i and retry information and hides raw response text',
	async (status) => {
		const fetcher = mock().mockResolvedValueOnce(
			new Response('secret response', {
				status,
				statusText: 'secret',
				headers: { 'Retry-After': '120', location: 'https://example.org' },
			}),
		);
		const error = await cases[0]!.run().catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/secret|10\.5438\/0012/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

it('hides contents of network errors and invalid responses', async () => {
	const first = () => cases[0]!.run();
	mock()
		.mockRejectedValueOnce(new Error('private input'))
		.mockResolvedValueOnce(new Response('private body'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(first()).rejects.toThrow('Could not reach');
	await expect(first()).rejects.toThrow('Invalid');
	await expect(first()).rejects.toThrow('Missing');
});

it('passes the cursor as data and never follows pagination links', async () => {
	const fetcher = mock().mockResolvedValueOnce(
		Response.json({
			...page(doi),
			links: { next: 'https://example.org/?page%5Bcursor%5D=abc' },
		}),
	);
	const result = await api.dois.search({
		cursor: 'a+b/c=',
		query: 'a&b',
		minCitations: 0,
		affiliation: false,
	});
	expect(result.data[0]?.attributes.publisher).toEqual({ name: 'DataCite' });
	expect(fetcher).toHaveBeenCalledTimes(1);
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://api.datacite.org/dois?page%5Bcursor%5D=a%2Bb%2Fc%3D&query=a%26b&has-citations=0&affiliation=false',
	);
});
it('accepts string publishers, nested DOI suffixes and missing optional metadata', async () => {
	const fetcher = mock().mockResolvedValueOnce(
		Response.json({
			data: {
				...doi,
				attributes: {
					doi: '10.5438/a/b',
					publisher: 'DataCite',
					publicationYear: '2017',
				},
			},
		}),
	);
	const result = await api.dois.get({ doi: '10.5438/a/b' });
	expect(result.data.attributes.publisher).toBe('DataCite');
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://api.datacite.org/dois/10.5438/a/b',
	);
});
