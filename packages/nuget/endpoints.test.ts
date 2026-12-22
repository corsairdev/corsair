// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { NuGetEndpointInputs, NuGetOperation } from './index';
import { nuget, nugetEndpointSchemas } from './index';

const plugin = nuget({ key: 'fixture' });
const {
	nuget: { api },
} = createCorsair({ plugins: [plugin] });
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function run(id: NuGetOperation, args: object, client = api): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(client, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(client, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
type Example = {
	[K in NuGetOperation]: {
		id: K;
		args: NuGetEndpointInputs[K];
		method: 'GET' | 'DELETE' | 'POST';
		url: string;
		reply?: unknown;
		status?: 200 | 204;
		expected?: unknown;
		auth: boolean;
	};
}[NuGetOperation];
const examples: Example[] = [
	{
		url: 'https://azuresearch-usnc.nuget.org/query?q=Newtonsoft.Json&take=3&semVerLevel=2.0.0',
		reply: {
			totalHits: 1,
			data: [
				{
					id: 'Newtonsoft.Json',
					version: '13.0.3',
					totalDownloads: 147,
					authors: ['James'],
					versions: [{ version: '13.0.3', downloads: 147 }],
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'packages.search',
		args: { q: 'Newtonsoft.Json', take: 3 },
	},
	{
		url: 'https://azuresearch-usnc.nuget.org/autocomplete?q=Newtonsoft&take=5&semVerLevel=2.0.0',
		reply: { totalHits: 2, data: ['Newtonsoft.Json'] },
		method: 'GET',
		auth: false,
		id: 'packages.suggest',
		args: { q: 'Newtonsoft', take: 5 },
	},
	{
		url: 'https://azuresearch-usnc.nuget.org/autocomplete?id=Newtonsoft.Json&semVerLevel=2.0.0',
		reply: { data: ['4.3.0-preview3-4168'] },
		method: 'GET',
		auth: false,
		id: 'versions.suggest',
		args: { id: 'Newtonsoft.Json', take: 4 },
	},
	{
		url: 'https://api.nuget.org/v3-flatcontainer/newtonsoft.json/index.json',
		reply: { versions: ['0.5.0', '0.7.0', '1.0.0'] },
		method: 'GET',
		auth: false,
		id: 'versions.list',
		args: { id: 'Newtonsoft.Json' },
	},
	{
		url: 'https://api.nuget.org/v3/registration5-gz-semver2/newtonsoft.json/13.0.3.json',
		reply: {
			catalogEntry:
				'https://api.nuget.org/v3/catalog0/data/2023.03.08.07.46.17/newtonsoft.json.13.0.3.json',
			listed: true,
		},
		method: 'GET',
		auth: false,
		id: 'versions.get',
		args: { id: 'Newtonsoft.Json', version: '13.0.3' },
	},
	{
		id: 'versions.unlist',
		args: { id: 'Contoso.Sample', version: '1.0.0-preview.3' },
		url: 'https://www.nuget.org/api/v2/package/Contoso.Sample/1.0.0-preview.3',
		method: 'DELETE',
		auth: true,
		status: 204,
		expected: { status: 204 },
	},
	{
		id: 'versions.relist',
		args: { id: 'Contoso.Sample', version: '1.0.0.1' },
		url: 'https://www.nuget.org/api/v2/package/Contoso.Sample/1.0.0.1',
		method: 'POST',
		auth: true,
		status: 200,
		expected: { status: 200 },
	},
	{
		url: 'https://api.nuget.org/v3/registration5-gz-semver2/newtonsoft.json/index.json',
		reply: {
			count: 1,
			items: [
				{
					'@id':
						'https://api.nuget.org/v3/registration5-gz-semver2/newtonsoft.json/index.json#page/13.0.3/13.0.3',
					count: 1,
					lower: '13.0.3',
					upper: '13.0.3',
					items: [
						{ catalogEntry: { id: 'Newtonsoft.Json', version: '13.0.3' } },
					],
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'registrations.index',
		args: { id: 'Newtonsoft.Json' },
	},
	{
		url: 'https://api.nuget.org/v3/registration5-gz-semver2/microsoft.extensions.logging/page/1.0.0-rc1-final/3.1.23.json',
		reply: {
			count: 1,
			lower: '1.0.0-rc1-final',
			upper: '3.1.23',
			items: [
				{
					catalogEntry: {
						id: 'Newtonsoft.Json',
						version: '13.0.3',
						dependencyGroups: [
							{
								targetFramework: 'net6.0',
								dependencies: [{ id: 'System.Runtime', range: '[4.0.0, )' }],
							},
						],
					},
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'registrations.page',
		args: {
			id: 'Microsoft.Extensions.Logging',
			lower: '1.0.0-rc1-final',
			upper: '3.1.23',
		},
	},
	{
		url: 'https://api.nuget.org/v3/catalog0/index.json',
		reply: {
			count: 1,
			items: [
				{
					'@id': 'https://api.nuget.org/v3/catalog0/page0.json',
					commitTimeStamp: '2015-02-01T06:30:11.7477681Z',
					count: 540,
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'catalog.index',
		args: { limit: 2 },
		expected: {
			count: 1,
			items: [
				{
					'@id': 'https://api.nuget.org/v3/catalog0/page0.json',
					commitTimeStamp: '2015-02-01T06:30:11.7477681Z',
					count: 540,
				},
			],
			nextOffset: null,
		},
	},
	{
		url: 'https://api.nuget.org/v3/catalog0/page0.json',
		reply: {
			count: 1,
			items: [
				{
					'@id':
						'https://api.nuget.org/v3/catalog0/data/2023.03.08.07.46.17/newtonsoft.json.13.0.3.json',
					'@type': 'nuget:PackageDetails',
					commitTimeStamp: '2015-02-01T06:30:11.7477681Z',
					'nuget:id': 'Newtonsoft.Json',
					'nuget:version': '13.0.3',
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'catalog.page',
		args: { page: 0 },
	},
	{
		url: 'https://api.nuget.org/v3/catalog0/data/2023.03.08.07.46.17/newtonsoft.json.13.0.3.json',
		reply: {
			id: 'Newtonsoft.Json',
			version: '13.0.3',
			'@type': ['PackageDetails', 'catalog:Permalink'],
			packageSize: 1234,
			repository: '',
		},
		method: 'GET',
		auth: false,
		id: 'catalog.entry',
		args: {
			url: 'https://api.nuget.org/v3/catalog0/data/2023.03.08.07.46.17/newtonsoft.json.13.0.3.json',
		},
	},
	{
		url: 'https://api.nuget.org/v3/index.json',
		reply: {
			version: '3.0.0',
			resources: [
				{
					'@id': 'https://api.nuget.org/v3-flatcontainer/',
					'@type': 'PackageBaseAddress/3.0.0',
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'registry.services',
		args: {},
	},
	{
		url: 'https://api.nuget.org/v3-index/repository-signatures/5.0.0/index.json',
		reply: { allRepositorySigned: true, signingCertificates: [] },
		method: 'GET',
		auth: false,
		id: 'registry.signatures',
		args: {},
	},
	{
		url: 'https://dist.nuget.org/tools.json',
		reply: {
			'nuget.exe': [
				{
					version: '4.8.0-preview3',
					url: 'https://dist.nuget.org/win-x86-commandline/v4.8.0-preview3/nuget.exe',
					stage: 'EarlyAccessPreview',
					uploaded: '2018-07-06T23:00:00.0000000Z',
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'tools.list',
		args: {},
	},
];
const mutations = examples.filter((c) => c.method !== 'GET');
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());
it('covers the entire registry and every documented input', () => {
	const names = Object.keys(nugetEndpointSchemas).sort();
	expect(plugin.keyBuilder).toBeDefined();
	expect(examples.map((a) => a.id).sort()).toEqual(names);
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<NuGetOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const a of examples)
		expect(
			nugetEndpointSchemas[a.id].input.safeParse(docs.apiExamples[a.id].args)
				.success,
		).toBe(true);
});
it.each(examples)(
	'$id uses the correct route and validates registry metadata',
	async (c) => {
		const f = mock().mockResolvedValueOnce(
			c.status
				? new Response(null, { status: c.status })
				: Response.json(c.reply),
		);
		await expect(run(c.id, c.args)).resolves.toEqual(c.expected ?? c.reply);
		expect(f).toHaveBeenCalledTimes(1);
		const [url, init] = f.mock.calls[0]!;
		expect(url).toBe(c.url);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBeNull();
		expect(headers.get('X-NuGet-ApiKey')).toBe(c.auth ? 'fixture' : null);
		expect(init?.body).toBeUndefined();
		expect(headers.get('User-Agent')).toContain('Corsair-');
	},
);
it.each(examples)('$id rejects malformed success data', async (c) => {
	const f = mock().mockResolvedValueOnce(Response.json(null));
	await expect(run(c.id, c.args)).rejects.toThrow();
	expect(f).toHaveBeenCalledTimes(1);
});
it('handles the gallery implementation’s empty 200 response to unlist', async () => {
	const f = mock().mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(
		api.versions.unlist({ id: 'Contoso.Sample', version: '1.0.0' }),
	).resolves.toEqual({ status: 200 });
	expect(f).toHaveBeenCalledTimes(1);
});
it.each(mutations)(
	'$id requires a valid key and destructive access',
	async (c) => {
		jest.spyOn(console, 'log').mockImplementation(() => {});
		const f = mock();
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('destructive');
		for (const key of [
			undefined,
			'',
			'bad\nheader',
			' '.repeat(2),
			'x'.repeat(4097),
		]) {
			const client = createCorsair({ plugins: [nuget({ key })] }).nuget.api;
			await expect(run(c.id, c.args, client)).rejects.toThrow();
		}
		const readonly = createCorsair({
			plugins: [nuget({ key: 'fixture', permissions: { mode: 'readonly' } })],
		}).nuget.api;
		await expect(run(c.id, c.args, readonly)).rejects.toThrow(
			/blocked|forbidden/,
		);
		expect(f).not.toHaveBeenCalled();
	},
);
it.each(mutations)(
	'$id only allows a single version with no other parameters',
	async (c) => {
		const f = mock();
		for (const malformed of [
			{ id: '..' },
			{ id: 'sample/other' },
			{ id: 'sample?type=delete' },
			{ version: '1.0.0#test' },
			{ version: '../1.0.0' },
			{ version: '1.*' },
			{ version: '1.0.0?type=delete' },
			{ version: 'latest' },
			{ type: 'delete' },
			{ repository: 'https://example.org' },
		]) {
			await expect(run(c.id, { ...c.args, ...malformed })).rejects.toThrow(
				/Invalid input/,
			);
		}
		expect(f).not.toHaveBeenCalled();
	},
);
it.each(mutations)(
	'$id refuses redirects, masks errors and never retries a change',
	async (c) => {
		const retry = {
			match: () => true,
			handler: async () => ({ maxRetries: 1 }),
		};
		const client = createCorsair({
			plugins: [
				nuget({ key: 'fixture', errorHandlers: { SERVER_ERROR: retry } }),
			],
			errorHandlers: { NETWORK_ERROR: retry },
		}).nuget.api;
		const f = mock();
		for (const status of [307, 401, 403, 404, 429, 503]) {
			f.mockResolvedValueOnce(
				new Response('fixture', {
					status,
					statusText: 'fixture',
					headers: {
						location: 'https://example.org/fixture',
						'retry-after': '2',
					},
				}),
			);
			const err = await run(c.id, c.args, client).catch((e: unknown) => e);
			expect(err).toBeInstanceOf(ApiError);
			expect(err).toMatchObject({
				status,
				retryAfter: 2000,
				request: { method: c.method, url: 'https://www.nuget.org' },
			});
			expect(String(err) + JSON.stringify(err)).not.toMatch(/fixture|Contoso/);
		}
		f.mockRejectedValueOnce(new Error('fixture'));
		await expect(run(c.id, c.args, client)).rejects.toThrow(
			/^Could not reach NuGet$/,
		);
		f.mockResolvedValueOnce(new Response(null, { status: 202 }));
		await expect(run(c.id, c.args, client)).rejects.toThrow(
			'Unexpected NuGet listing status',
		);
		expect(f).toHaveBeenCalledTimes(8);
	},
);
it('does not touch stored keys for public reads and limits fallback to the implicit default account', async () => {
	const build = plugin.keyBuilder!;
	type Ctx = Parameters<typeof build>[0];
	const get_api_key = jest.fn(async () => null);
	const resolved = (overrides: object) =>
		build(
			{
				// The key builder only reads the credential getters below. The test omits the
				// account manager's persistence methods because it has no backing database.
				options: plugin.options,
				authType: 'api_key',
				tenantId: 'default',
				hasExplicitAccount: false,
				meteredOperationId: 'versions.unlist',
				keys: { get_api_key },
				...overrides,
			} as Ctx,
			'endpoint',
		);
	for (const example of examples.filter((c) => !c.auth)) {
		await expect(resolved({ meteredOperationId: example.id })).resolves.toBe(
			'',
		);
	}
	expect(get_api_key).not.toHaveBeenCalled();
	await expect(resolved({})).resolves.toBe('fixture');
	await expect(resolved({ hasExplicitAccount: true })).resolves.toBe('');
	await expect(resolved({ hasExplicitAccount: undefined })).resolves.toBe('');
	await expect(resolved({ tenantId: 'other' })).resolves.toBe('');
	await expect(
		resolved({ keys: { get_api_key: async () => 'stored' } }),
	).resolves.toBe('stored');
	await expect(
		resolved({
			keys: {
				get_api_key: async () => {
					throw new Error('fixture');
				},
			},
		}),
	).rejects.toThrow(/^Could not read the stored NuGet API key$/);
});
it('rejects unsafe inputs before opening a request', async () => {
	const f = mock();
	await expect(run('packages.search', { q: '' })).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it.each([302, 404, 429, 503])(
	'does not replay or leak a %i response',
	async (status) => {
		const f = mock().mockResolvedValueOnce(
			new Response('PRIVATE DATA', {
				status,
				headers: {
					'retry-after': '7',
					location: 'https://example.org/redirect',
				},
			}),
		);
		const err = await run('packages.search', {
			q: 'Newtonsoft.Json',
			take: 3,
		}).catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 7000 });
		expect(String(err) + JSON.stringify(err)).not.toContain('PRIVATE DATA');
		expect(f).toHaveBeenCalledTimes(1);
		if (status === 429) {
			expect(errorHandlers.RATE_LIMIT_ERROR.match(err as Error)).toBe(true);
			expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
				maxRetries: 0,
			});
		}
	},
);
it('masks malformed JSON and transport errors', async () => {
	mock()
		.mockResolvedValueOnce(new Response('PRIVATE DATA'))
		.mockRejectedValueOnce(new Error('PRIVATE DATA'));
	await expect(
		run('packages.search', { q: 'Newtonsoft.Json', take: 3 }),
	).rejects.toThrow(/Invalid/);
	await expect(
		run('packages.search', { q: 'Newtonsoft.Json', take: 3 }),
	).rejects.toThrow(/Could not reach/);
});

it('only follows NuGet catalog records with timestamped paths', async () => {
	const f = mock();
	for (const url of [
		'https://other.example/v3/catalog0/data/2018.01.01.01.01.01/content.json',
		'https://api.nuget.org/v3/catalog0/data/../outside.json',
		'https://api.nuget.org/v3/catalog0/data/2023.03.08.07.46.17/pkg.1.json?other=1',
	])
		await expect(api.catalog.entry({ url })).rejects.toThrow();
	await expect(
		api.versions.get({ id: '../path', version: '1.0.0' }),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it.each([
	{ paging: {}, data: ['1', '2', '3'] },
	{ paging: { take: 1 }, data: ['1'] },
	{ paging: { skip: 1 }, data: ['2', '3'] },
	{ paging: { skip: 1, take: 1 }, data: ['2'] },
	{ paging: { skip: 3, take: 1 }, data: [] },
])(
	'pages version suggestions for $paging without changing totalHits',
	async ({ paging, data }) => {
		const f = mock().mockResolvedValueOnce(
			Response.json({ totalHits: 3, data: ['1', '2', '3'] }),
		);
		await expect(
			api.versions.suggest({ id: 'Pkg', prerelease: true, ...paging }),
		).resolves.toEqual({ totalHits: 3, data });
		expect(f.mock.calls[0]?.[0]).toBe(
			'https://azuresearch-usnc.nuget.org/autocomplete?id=Pkg&prerelease=true&semVerLevel=2.0.0',
		);
	},
);

it('compares catalog fractions inclusively across time zones and precisions', async () => {
	const items = ['1234560', '1234567', '12345670', '1234568', '124'].map(
		(fraction) => ({
			'@id': 'https://api.nuget.org/v3/catalog0/page0.json',
			count: 10,
			commitTimeStamp: '2022-05-01T00:00:00.' + fraction + 'Z',
		}),
	);
	mock().mockResolvedValueOnce(Response.json({ count: items.length, items }));
	const result = await api.catalog.index({
		after: '2022-05-01T01:00:00.1234567+01:00',
	});
	expect(result.items).toEqual(items.slice(1));
});

it('filters index pages by time and returns the next page offset', async () => {
	const items = ['2020', '2022', '2023'].map((year) => ({
		'@id': 'https://api.nuget.org/v3/catalog0/page0.json',
		count: 10,
		commitTimeStamp: year + '-05-01T00:00:00Z',
	}));
	mock().mockResolvedValueOnce(Response.json({ count: 3, items }));
	const data = await api.catalog.index({
		after: '2022-05-01T00:00:00Z',
		limit: 1,
	});
	expect(data.items).toEqual([items[1]]);
	expect(data.nextOffset).toBe(1);
	expect(data.count).toBe(2);
});
it('parses the NuGet delete record format', () => {
	const result = nugetEndpointSchemas['catalog.entry'].output.parse({
		'@type': ['PackageDelete', 'catalog:Permalink'],
		id: 'netstandard1.4_lib',
		version: '1.0.0',
		published: '2017-11-02T00:40:00.1969812Z',
	});
	expect(result['@type']).toContain('PackageDelete');
});

it('rejects an unexpected registry origin before connecting', async () => {
	const { get } = await import('./client');
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('should not reach transport'));
	try {
		await expect(
			get('/catalog', {}, 'https://example.invalid' as never),
		).rejects.toThrow(/Invalid/);
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		fetch.mockRestore();
	}
});
