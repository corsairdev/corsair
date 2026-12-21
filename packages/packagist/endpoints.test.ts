// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { errorHandlers } from './error-handlers';
import type { PackagistEndpointInputs, PackagistOperation } from './index';
import { packagist, packagistEndpointSchemas } from './index';

const key = randomBytes(24).toString('hex');
const username = 'test-account';
const plugin = packagist({ username, key });
const {
	packagist: { api },
} = createCorsair({ plugins: [plugin] });
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function run(id: PackagistOperation, args: object): Promise<unknown> {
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
	return method(args);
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
		body?: object;
		status?: number;
	};
}[PackagistOperation];
// Requests and response examples from https://packagist.org/apidoc.
const name = 'monolog/monolog';
const repository = 'https://github.com/Seldaek/monolog';
const success = { status: 'success' };
const packageUrl = 'https://packagist.org/api/packages/' + name;
const examples: Example[] = [
	{
		id: 'packages.create',
		auth: true,
		method: 'POST',
		url: 'https://packagist.org/api/create-package',
		args: { repository },
		body: { repository },
		status: 202,
		reply: success,
	},
	{
		id: 'packages.edit',
		auth: true,
		method: 'PUT',
		url: packageUrl,
		args: { name, repository },
		body: { repository },
		reply: success,
	},
	{
		id: 'packages.update',
		auth: true,
		method: 'POST',
		url: 'https://packagist.org/api/update-package',
		args: { repository: 'https://packagist.org/monolog/monolog' },
		body: { repository: 'https://packagist.org/monolog/monolog' },
		status: 202,
		reply: { ...success, jobs: ['job-id'] },
	},
	{
		id: 'maintainers.add',
		auth: true,
		method: 'PUT',
		url: packageUrl + '/maintainers/seldaek',
		args: { name, username: 'seldaek' },
		reply: success,
	},
	{
		id: 'maintainers.remove',
		auth: true,
		method: 'DELETE',
		url: packageUrl + '/maintainers/seldaek',
		args: { name, username: 'seldaek' },
		reply: success,
	},
	{
		id: 'versions.delete',
		auth: true,
		method: 'DELETE',
		url: packageUrl + '/versions/1.0.0',
		args: { name, version: '1.0.0' },
		status: 204,
		reply: null,
		expected: { status: 204 },
	},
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
	expect(plugin.authConfig?.api_key?.account).toEqual(['username']);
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
		const f = mock().mockResolvedValueOnce(
			c.status === 204
				? new Response(null, { status: 204 })
				: Response.json(c.reply, { status: c.status ?? 200 }),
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
		expect(headers.get('Authorization')).toBe(
			c.auth ? 'Bearer ' + username + ':' + key : null,
		);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(
			c.auth ? 'destructive' : 'read',
		);
		if (c.body) {
			expect(headers.get('Content-Type')).toBe('application/json');
			expect(JSON.parse(String(init?.body))).toEqual(c.body);
		} else expect(init?.body).toBeUndefined();
		expect(url).not.toContain(key);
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
					'retry-after': '120',
					location: 'https://example.org/redirect',
				},
			}),
		);
		const err = await run('packages.get', { name: 'monolog/monolog' }).catch(
			(e: unknown) => e,
		);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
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
		next + '&apiToken=invalid',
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
it.each([
	'http://github.com/org/project',
	'https://localhost/group/project',
	'https://127.0.0.1/org/repo',
	'https://[::1]/org/repo',
	'https://github.com:444/org/repo',
	'https://github.com@elsewhere.org/org/repo',
	'https://person:pass@github.com/org/repo',
	'https://github.com.evil.example/org/repo',
	'https://github.com/org/repo?access=value',
	'https://github.com/org/repo#ref',
	'https://gitlab.com/org/../repo',
	'https://github.com/org/%2e%2e',
	'https://github.com/org/repo/edit',
	'https://packagist.org/api/create-package',
])(
	'rejects a noncanonical repository %s before transport',
	async (repository) => {
		const f = mock();
		await expect(api.packages.create({ repository })).rejects.toThrow(
			'Invalid input',
		);
		await expect(api.packages.edit({ name, repository })).rejects.toThrow(
			'Invalid input',
		);
		await expect(api.packages.update({ repository })).rejects.toThrow(
			'Invalid input',
		);
		expect(f).not.toHaveBeenCalled();
	},
);
it('sends nested GitLab repository paths and Packagist URLs only as data', async () => {
	const f = mock().mockImplementation(async () =>
		Response.json({ ...success, jobs: ['job-id'], type: 'manual' }),
	);
	for (const repository of [
		'https://gitlab.com/acme/tools/library.git',
		'https://packagist.org/packages/acme/library',
	]) {
		await expect(api.packages.update({ repository })).resolves.toMatchObject({
			jobs: ['job-id'],
		});
		expect(f).toHaveBeenLastCalledWith(
			'https://packagist.org/api/update-package',
			expect.objectContaining({
				body: JSON.stringify({ repository }),
			}),
		);
	}
	expect(f).toHaveBeenCalledTimes(2);
});
it('preserves branch separators and encodes identifiers as path data', async () => {
	const f = mock()
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(Response.json(success));
	await api.versions.delete({ name, version: 'dev-feature/new+api' });
	await api.maintainers.add({ name, username: 'acme+user' });
	expect(f.mock.calls.map(([url]) => url)).toEqual([
		packageUrl + '/versions/dev-feature/new%2Bapi',
		packageUrl + '/maintainers/acme%2Buser',
	]);
});
it.each([
	['maintainers.add', { name, username: '../test' }],
	['maintainers.remove', { name, username: '..' }],
	['maintainers.remove', { name: 'acme/../test', username }],
	['versions.delete', { name, version: 'dev-next/../main' }],
	['versions.delete', { name, version: '%2Fbranch' }],
	['packages.create', { repository, apiToken: 'ignored' }],
	['packages.edit', { name: '../invalid', repository }],
] as const)(
	'prevents invalid %s path and credential fields',
	async (op, input) => {
		const f = mock();
		await expect(run(op, input)).rejects.toThrow();
		expect(f).not.toHaveBeenCalled();
	},
);
it('validates the update job list, error status and deletion status', async () => {
	const f = mock()
		.mockResolvedValueOnce(Response.json(success))
		.mockResolvedValueOnce(Response.json({ status: 'error', message: key }))
		.mockResolvedValueOnce(Response.json(success));
	await expect(api.packages.update({ repository })).rejects.toThrow(
		'Unexpected',
	);
	await expect(api.packages.create({ repository })).rejects.toThrow(
		'Unexpected',
	);
	await expect(api.versions.delete({ name, version: '1.0.0' })).rejects.toThrow(
		'Unexpected',
	);
	expect(f).toHaveBeenCalledTimes(3);
});
it.each([307, 403, 406, 409, 429, 503])(
	'does not replay or expose mutation data after HTTP %i',
	async (status) => {
		const f = mock().mockResolvedValueOnce(
			new Response(key, {
				status,
				statusText: key,
				headers: { Location: 'https://example.org', 'Retry-After': '5' },
			}),
		);
		const err = await api.packages
			.edit({ name, repository })
			.catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 5000 });
		for (const value of [key, username, repository, name])
			expect(String(err) + JSON.stringify(err)).not.toContain(value);
		expect(f).toHaveBeenCalledTimes(1);
	},
);
it('keeps webhook, tenant and selected account credentials isolated', async () => {
	const build = plugin.keyBuilder!;
	const resolve = (scope: object, keys?: object) =>
		build(
			{ ...scope, keys, meteredOperationId: 'packages.create' } as Parameters<
				typeof build
			>[0],
			'endpoint',
		);
	const defaults = { tenantId: 'default', hasExplicitAccount: false };
	const saved = randomBytes(24).toString('hex');
	await expect(
		resolve(defaults, { get_api_key: async () => saved }),
	).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		resolve(defaults, { get_username: async () => 'saved' }),
	).rejects.toBeInstanceOf(AuthMissingError);
	for (const scope of [
		{},
		{ tenantId: 'default' },
		{ ...defaults, tenantId: 'other' },
		{ ...defaults, hasExplicitAccount: true },
	]) {
		await expect(resolve(scope)).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			resolve(scope, { get_api_key: async () => saved }),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			resolve(scope, { get_username: async () => 'saved' }),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
	await expect(
		build(defaults as Parameters<typeof build>[0], 'webhook'),
	).resolves.toBe('');
	await expect(
		resolve(defaults, {
			get_api_key: async () => {
				throw new Error(key);
			},
		}),
	).rejects.toThrow('Could not read Packagist credentials');
});
it('checks both fields before a mutation and never retries a transport failure', async () => {
	const f = mock().mockRejectedValueOnce(new Error(key));
	for (const options of [
		{},
		{ username },
		{ key },
		{ username, key: key + '\nunsafe' },
		{ username: 'a:b', key },
	]) {
		const anonymous = createCorsair({
			plugins: [packagist<{ username?: string; key?: string }>(options)],
		});
		await expect(
			anonymous.packagist.api.packages.create({ repository }),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
	expect(f).not.toHaveBeenCalled();
	await expect(api.packages.create({ repository })).rejects.toThrow(
		'Could not reach Packagist',
	);
	expect(f).toHaveBeenCalledTimes(1);
});
it('rejects a partial stored pair without falling back to a different username', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'packagist');
		const { packagist: account } = createCorsair({
			plugins: [plugin],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const saved = randomBytes(16).toString('hex');
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(saved);
		const f = mock().mockResolvedValueOnce(Response.json(success));
		await expect(
			account.api.packages.create({ repository }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(f).not.toHaveBeenCalled();
		await account.keys.set_username(username);
		await account.api.packages.create({ repository });
		expect(
			new Headers(f.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer ' + username + ':' + saved);
	} finally {
		cleanup();
	}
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
