import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { PackagistEndpointInputs, PackagistOperation } from './index';
import { packagist, packagistEndpointSchemas } from './index';

const plugin = packagist();
const {
	packagist: { api },
} = createCorsair({ plugins: [plugin] });
function run(id: PackagistOperation, args: object) {
	const [group, fn] = id.split('.');
	const methods = api as unknown as Record<
		string,
		Record<string, (input: object) => Promise<unknown>>
	>;
	return methods[group!]![fn!]!(args);
}
type Example = {
	[K in PackagistOperation]: {
		id: K;
		args: PackagistEndpointInputs[K];
		method: string;
		url: string;
		reply: unknown;
		expected?: unknown;
		auth: boolean;
	};
}[PackagistOperation];
const examples: Example[] = [
	{
		url: 'https://packagist.org/packages/monolog/monolog.json',
		reply: {
			package: {
				name: 'monolog/monolog',
				versions: {
					'3.0.0': {
						name: 'monolog/monolog',
						version: '3.0.0',
						require: { php: '>=8.1' },
						license: ['MIT'],
					},
				},
				downloads: { total: 100, monthly: 10, daily: 1 },
			},
		},
		method: 'GET',
		auth: false,
		id: 'packages.get',
		args: { name: 'monolog/monolog' },
	},
	{
		url: 'https://packagist.org/search.json?q=monolog&page=1&per_page=5',
		reply: {
			results: [
				{
					name: 'monolog/monolog',
					description: 'Logging library',
					downloads: 123456,
					favers: 123,
				},
			],
			total: 1,
		},
		method: 'GET',
		auth: false,
		id: 'packages.search',
		args: { q: 'monolog', page: 1, per_page: 5 },
	},
	{
		url: 'https://packagist.org/explore/popular.json?page=1&per_page=5',
		reply: {
			packages: [
				{
					name: 'monolog/monolog',
					description: 'Logging library',
					downloads: 123456,
					favers: 123,
				},
			],
			total: 123456,
			next: 'https://packagist.org/explore/popular.json?page=2&per_page=5',
		},
		method: 'GET',
		auth: false,
		id: 'packages.popular',
		args: { page: 1, per_page: 5 },
	},
	{
		url: 'https://packagist.org/packages/list.json?vendor=composer',
		reply: { packageNames: ['composer/composer'] },
		method: 'GET',
		auth: false,
		id: 'packages.names',
		args: { vendor: 'composer' },
	},
	{
		url: 'https://packagist.org/packages/list.json?vendor=composer&fields%5B%5D=type&fields%5B%5D=repository&fields%5B%5D=abandoned',
		reply: {
			packages: { 'composer/composer': { type: 'library', abandoned: false } },
		},
		method: 'GET',
		auth: false,
		id: 'packages.directory',
		args: { vendor: 'composer' },
	},
	{
		url: 'https://packagist.org/packages/monolog/monolog/dependents.json?order_by=none',
		reply: {
			packages: [
				{
					name: 'monolog/monolog',
					description: 'Logging library',
					downloads: 123456,
					favers: 123,
					require: '^3.0',
					abandoned: 0,
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'packages.dependents',
		args: { name: 'monolog/monolog', order_by: 'none' },
	},
	{
		url: 'https://packagist.org/packages/monolog/monolog/stats.json',
		reply: {
			downloads: { total: 100, monthly: 10, daily: 1 },
			versions: ['3.0.0'],
			date: '2022-09-15',
		},
		method: 'GET',
		auth: false,
		id: 'stats.package',
		args: { name: 'monolog/monolog' },
	},
	{
		url: 'https://packagist.org/statistics.json',
		reply: { totals: { downloads: 345 } },
		method: 'GET',
		auth: false,
		id: 'stats.registry',
		args: {},
	},
	{
		url: 'https://repo.packagist.org/p2/monolog/monolog.json',
		reply: {
			minified: 'composer/2.0',
			packages: {
				'monolog/monolog': [
					{
						name: 'monolog/monolog',
						version: '3.0.0',
						require: { php: '>=8.1' },
						license: ['MIT'],
					},
					{ version: '2.0.0', require: '__unset' },
				],
			},
		},
		method: 'GET',
		auth: false,
		id: 'versions.list',
		args: { name: 'monolog/monolog', limit: 2 },
		expected: {
			versions: [
				{
					name: 'monolog/monolog',
					version: '3.0.0',
					require: { php: '>=8.1' },
					license: ['MIT'],
				},
				{ name: 'monolog/monolog', version: '2.0.0', license: ['MIT'] },
			],
			total: 2,
			nextOffset: null,
		},
	},
	{
		url: 'https://repo.packagist.org/p2/monolog/monolog.json',
		reply: {
			minified: 'composer/2.0',
			packages: {
				'monolog/monolog': [
					{
						name: 'monolog/monolog',
						version: '3.0.0',
						require: { php: '>=8.1' },
						license: ['MIT'],
					},
					{ version: '2.0.0', require: '__unset' },
				],
			},
		},
		method: 'GET',
		auth: false,
		id: 'versions.get',
		args: { name: 'monolog/monolog', version: '3.0.0' },
		expected: {
			name: 'monolog/monolog',
			version: '3.0.0',
			require: { php: '>=8.1' },
			license: ['MIT'],
		},
	},
	{
		url: 'https://packagist.org/metadata/changes.json',
		reply: {
			error: 'A starting cursor is required',
			timestamp: 16142636710498,
		},
		method: 'GET',
		auth: false,
		id: 'changes.start',
		args: {},
		expected: { timestamp: 16142636710498 },
	},
	{
		url: 'https://packagist.org/metadata/changes.json?since=16142636710498',
		reply: { actions: [{ type: 'resync', package: '*', time: 1614264954 }] },
		method: 'GET',
		auth: false,
		id: 'changes.list',
		args: { since: 16142636710498 },
	},
];
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());
it('covers the entire registry and every documented input', () => {
	const names = Object.keys(packagistEndpointSchemas).sort();
	expect(plugin.keyBuilder).toBeUndefined();
	expect(examples.map((a) => a.id).sort()).toEqual(names);
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<PackagistOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const a of examples)
		expect(
			packagistEndpointSchemas[a.id].input.safeParse(
				docs.apiExamples[a.id].args,
			).success,
		).toBe(true);
});
it.each(examples)(
	'$id uses the correct route and validates registry metadata',
	async (c) => {
		const f = mock().mockResolvedValueOnce(Response.json(c.reply));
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
		expect(headers.get('Authorization')).toBe(c.auth ? 'fixture' : null);
		expect(headers.get('User-Agent')).toContain('Corsair-');
	},
);
it.each(examples)('$id rejects malformed success data', async (c) => {
	const f = mock().mockResolvedValueOnce(Response.json(null));
	await expect(run(c.id, c.args)).rejects.toThrow();
	expect(f).toHaveBeenCalledTimes(1);
});
it('rejects unsafe inputs before opening a request', async () => {
	const f = mock();
	await expect(run('packages.get', { name: '../outside' })).rejects.toThrow();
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
		const err = await run('packages.get', { name: 'monolog/monolog' }).catch(
			(e: unknown) => e,
		);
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
		run('packages.get', { name: 'monolog/monolog' }),
	).rejects.toThrow(/Invalid/);
	await expect(
		run('packages.get', { name: 'monolog/monolog' }),
	).rejects.toThrow(/Could not reach/);
});

it('accepts only the documented initial cursor envelope for HTTP 400', async () => {
	const f = mock()
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'Missing since', timestamp: 16142636710498 },
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ error: 'Invalid' }, { status: 400 }),
		);
	await expect(api.changes.start({})).resolves.toEqual({
		timestamp: 16142636710498,
	});
	await expect(api.changes.start({})).rejects.toMatchObject({ status: 400 });
	expect(f).toHaveBeenCalledTimes(2);
});
it('uses returned dependents cursors, never arbitrary URLs', async () => {
	const f = mock().mockResolvedValueOnce(Response.json({ packages: [] }));
	const name = 'monolog/monolog';
	const next =
		'https://packagist.org/packages/monolog/monolog/dependents.json?after=8867&order_by=none&requires=all';
	await api.packages.dependents({ name, next });
	expect(f.mock.calls[0]?.[0]).toBe(next);
	for (const link of [
		next.replace('packagist.org', 'evil.example'),
		next.replace('monolog', 'foo'),
		next.replace('https://', 'https://abc@'),
	])
		await expect(
			api.packages.dependents({ name, next: link }),
		).rejects.toThrow();
	expect(f).toHaveBeenCalledTimes(1);
});
it('separates uncompressed dev manifests and refuses an absent version', async () => {
	const name = 'monolog/monolog';
	const f = mock().mockImplementation(async () =>
		Response.json({
			packages: {
				[name]: [
					{ name, version: 'dev-main', license: 'MIT' },
					{ name, version: 'dev-test' },
				],
			},
		}),
	);
	const rows = await api.versions.list({ name, dev: true, offset: 1 });
	expect(rows.versions).toEqual([{ name, version: 'dev-test' }]);
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://repo.packagist.org/p2/monolog/monolog~dev.json',
	);
	await expect(api.versions.get({ name, version: '2.3.4' })).rejects.toThrow(
		/Version not found/,
	);
});
