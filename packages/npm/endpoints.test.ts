// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { errorHandlers } from './error-handlers';
import type { NpmEndpointInputs, NpmOperation } from './index';
import { npm, npmEndpointSchemas } from './index';

const token = 'fixture';
const plugin = npm({ key: token });
const {
	npm: { api },
} = createCorsair({ plugins: [plugin] });
const anonymous = createCorsair({ plugins: [npm()] }).npm.api;
const pkg = { package: '@demo/widget' };
const manifest = {
	name: pkg.package,
	version: '1.2.3',
	dist: {
		tarball: 'https://registry.npmjs.org/@demo/widget/-/widget-1.2.3.tgz',
	},
	dependencies: { zod: '^4' },
};
const tags = { latest: '1.2.3' };
const when = '2026-04-01T12:00:00.000Z';
const metadata = {
	name: pkg.package,
	'dist-tags': tags,
	versions: { '1.2.3': manifest },
	time: { '1.2.3': when },
};
const team = { org: 'acme', team: 'developers' };
const snapshot = { ...pkg, period: 'last-day' };
const bulk = { packages: ['npm', 'express'], period: 'last-day' };
const dates = { start: '2026-04-01', end: '2026-04-01' };
const total = { ...dates, downloads: 21 };
const daily = { ...dates, downloads: [{ day: dates.start, downloads: 21 }] };
const handles = { alice: 'write', bob: 'read' };

// Metadata fields follow npm CLI's own stage list and view fixtures.
const stage = {
	id: '1de6f3db-2ed9-4d72-b3dd-8f0e2b474a2f',
	packageName: '@demo/widget',
	version: '1.2.3',
	tag: 'latest',
	createdAt: when,
	actor: 'octocat',
	actorType: 'user',
	status: 'awaiting_approval',
	shasum: '4f7f5f1d5bcf2f72f6e4d6c4f3b2812d8a2f6c19',
};
type Read = {
	[K in Exclude<NpmOperation, 'distTags.set' | 'distTags.remove'>]: {
		id: K;
		input: NpmEndpointInputs[K];
		path: string;
		response: object;
		expected?: object;
	};
}[Exclude<NpmOperation, 'distTags.set' | 'distTags.remove'>];
const reads: Read[] = [
	{
		id: 'staged.list',
		input: { ...pkg, page: 1, perPage: 10 },
		path: '/-/stage?page=1&perPage=10&package=%40demo%2Fwidget',
		response: { items: [stage], page: 1, perPage: 10, total: 11 },
	},
	{
		id: 'staged.get',
		input: { id: stage.id },
		path: '/-/stage/' + stage.id,
		response: stage,
	},
	{
		id: 'access.trustedPublishers',
		input: pkg,
		path: '/-/package/@demo%2Fwidget/trust',
		response: [
			{
				id: 'test-id-1',
				type: 'github',
				claims: {
					repository: 'owner/repo',
					workflow_ref: { file: 'test.yml' },
				},
				environment: 'production',
			},
			{
				id: 'test-id-2',
				type: 'gitlab',
				claims: {
					project_id: '12345',
					ref_path: 'refs/heads/main',
					pipeline_source: 'push',
				},
			},
		],
	},
	{
		id: 'account.whoami',
		input: {},
		path: '/-/whoami',
		response: { username: 'alice' },
	},
	{
		id: 'packages.search',
		input: {
			text: 'scope:demo a&b',
			from: 0,
			size: 10,
			quality: 0.5,
			popularity: 0,
			maintenance: 1,
		},
		path: '/-/v1/search?text=scope%3Ademo+a%26b&size=10&from=0&quality=0.5&popularity=0&maintenance=1',
		response: {
			objects: [
				{
					package: { name: 'npm', version: '11.0.0' },
					dependents: '7',
					downloads: { weekly: 15, monthly: 55 },
				},
			],
			total: 1,
			time: when,
		},
	},
	{
		id: 'packages.get',
		input: pkg,
		path: '/@demo%2Fwidget',
		response: metadata,
	},
	{
		id: 'packages.listVersions',
		input: pkg,
		path: '/@demo%2Fwidget',
		response: metadata,
		expected: {
			name: pkg.package,
			'dist-tags': tags,
			versions: [{ version: '1.2.3', publishedAt: when }],
		},
	},
	{
		id: 'packages.getVersion',
		input: { ...pkg, version: 'next' },
		path: '/@demo%2Fwidget/next',
		response: manifest,
	},
	{
		id: 'packages.attestations',
		input: { ...pkg, version: '1.2.3' },
		path: '/-/npm/v1/attestations/@demo%2Fwidget@1.2.3',
		response: {
			attestations: [
				{
					predicateType: 'https://slsa.dev/provenance/v1',
					bundle: {
						mediaType: 'application/vnd.dev.sigstore.bundle+json;version=0.3',
					},
					signedAccessSignatureUrl: 'temporary',
				},
			],
		},
		expected: {
			attestations: [
				{
					predicateType: 'https://slsa.dev/provenance/v1',
					bundle: {
						mediaType: 'application/vnd.dev.sigstore.bundle+json;version=0.3',
					},
				},
			],
		},
	},
	{
		id: 'distTags.list',
		input: pkg,
		path: '/-/package/@demo%2Fwidget/dist-tags',
		response: tags,
	},
	{
		id: 'access.visibility',
		input: pkg,
		path: '/-/package/@demo%2Fwidget/visibility',
		response: { public: false },
	},
	{
		id: 'access.collaborators',
		input: pkg,
		path: '/-/package/@demo%2Fwidget/collaborators',
		response: handles,
	},
	{
		id: 'users.packages',
		input: { user: 'test.user' },
		path: '/-/user/test.user/package',
		response: { npm: 'write' },
	},
	{
		id: 'organizations.packages',
		input: { org: 'acme' },
		path: '/-/org/acme/package',
		response: { '@acme/widget': 'read' },
	},
	{
		id: 'organizations.members',
		input: { org: 'acme' },
		path: '/-/org/acme/user',
		response: { alice: 'owner', bob: 'developer', carol: 'admin' },
	},
	{
		id: 'organizations.teams',
		input: { org: 'acme' },
		path: '/-/org/acme/team?format=cli',
		response: ['@acme:developers'],
	},
	{
		id: 'teams.members',
		input: team,
		path: '/-/team/acme/developers/user?format=cli',
		response: ['alice', 'bob'],
	},
	{
		id: 'teams.packages',
		input: team,
		path: '/-/team/acme/developers/package',
		response: { '@acme/widget': 'read-write' },
	},
	{
		id: 'downloads.total',
		input: snapshot,
		path: '/downloads/point/last-day/@demo%2Fwidget',
		response: { ...pkg, ...total },
	},
	{
		id: 'downloads.daily',
		input: { period: '2026-04-01:2026-04-01' },
		path: '/downloads/range/2026-04-01:2026-04-01',
		response: daily,
	},
	{
		id: 'downloads.bulkTotals',
		input: bulk,
		path: '/downloads/point/last-day/npm,express',
		response: { npm: { ...total, package: 'npm' }, express: null },
	},
	{
		id: 'downloads.bulkDaily',
		input: bulk,
		path: '/downloads/range/last-day/npm,express',
		response: { npm: { ...daily, package: 'npm' }, express: null },
	},
	{
		id: 'downloads.byVersion',
		input: pkg,
		path: '/versions/@demo%2Fwidget/last-week',
		response: { ...pkg, downloads: { '1.2.3': 21 } },
	},
];

const registry = 'https://registry.npmjs.org';
const dl = 'https://api.npmjs.org';
const tagPath = registry + '/-/package/@demo%2Fwidget/dist-tags';
const writes = [
	{
		id: 'distTags.set',
		method: 'PUT',
		input: { ...pkg, version: '1.2.3', tag: 'beta' },
		after: { ...tags, beta: '1.2.3' },
	},
	{
		id: 'distTags.remove',
		method: 'DELETE',
		input: { ...pkg, tag: 'beta' },
		after: tags,
	},
] as const;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(id: NpmOperation, args: object): Promise<unknown> {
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
function mockFetch() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unplanned request'));
}
afterEach(() => jest.restoreAllMocks());

it('exercises all registered operations and parses every documented example', () => {
	const names = Object.keys(npmEndpointSchemas).sort();
	expect([...reads, ...writes].map((c) => c.id).sort()).toEqual(names);
	expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(names);
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<NpmOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as NpmOperation[])
		expect(
			npmEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args).success,
		).toBe(true);
});

it.each(reads)(
	'$id builds the expected request and parses the result',
	async (c) => {
		const fetcher = mockFetch().mockResolvedValueOnce(
			Response.json(c.response),
		);
		await expect(invoke(c.id, c.input)).resolves.toEqual(
			c.expected ?? c.response,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		const downloads = c.id.startsWith('downloads.');
		expect(url).toBe((downloads ? dl : registry) + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body).toBeUndefined();
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			downloads ? null : 'Bearer ' + token,
		);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);

it.each(writes)('$id confirms the change against the registry', async (c) => {
	const fetcher = mockFetch()
		.mockResolvedValueOnce(Response.json({ ...tags, beta: '1.1.0' }))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json(c.after));
	await expect(invoke(c.id, c.input)).resolves.toEqual(c.after);
	expect(fetcher).toHaveBeenCalledTimes(3);
	expect(fetcher.mock.calls[0]).toEqual([
		tagPath,
		expect.objectContaining({ method: 'GET' }),
	]);
	const [url, init] = fetcher.mock.calls[1]!;
	expect(url).toBe(tagPath + '/beta');
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer ' + token,
	);
	expect(init?.body).toBe(c.method === 'PUT' ? '"1.2.3"' : undefined);
	if (c.method === 'PUT')
		expect(new Headers(init?.headers).get('Content-Type')).toBe(
			'application/json',
		);
	expect(fetcher.mock.calls[2]).toEqual([
		tagPath,
		expect.objectContaining({ method: 'GET' }),
	]);
	expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('destructive');
});

it('will not claim a tag change when the new map disagrees', async () => {
	const fetcher = mockFetch()
		.mockResolvedValueOnce(Response.json(tags))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(Response.json(tags));
	await expect(api.distTags.set(writes[0].input)).rejects.toThrow(
		'Check distTags.list',
	);
	expect(fetcher).toHaveBeenCalledTimes(3);
});

it.each([302, 401, 403, 429, 503])(
	'preserves HTTP %i and retry timing without reflecting secrets or resending the write',
	async (status) => {
		const fetcher = mockFetch()
			.mockResolvedValueOnce(Response.json({ ...tags, beta: '1.1.0' }))
			.mockResolvedValueOnce(
				new Response('private-token-value', {
					status,
					statusText: 'private-token-value',
					headers: { 'Retry-After': '8', Location: 'https://example.org' },
				}),
			);
		const error = await api.distTags
			.remove(writes[1].input)
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 8000 });
		expect(String(error) + JSON.stringify(error)).not.toMatch(
			/private-token-value|demo|widget|fixture/,
		);
		expect(fetcher).toHaveBeenCalledTimes(2);
	},
);
it('does not retry an ambiguous network failure', async () => {
	const fetcher = mockFetch()
		.mockResolvedValueOnce(Response.json(tags))
		.mockRejectedValueOnce(new Error('private-token-value'));
	await expect(api.distTags.set(writes[0].input)).rejects.toThrow(
		'Check distTags.list',
	);
	expect(fetcher).toHaveBeenCalledTimes(2);
});
it('does not write when the tag is current or the removal target does not exist', async () => {
	const fetcher = mockFetch()
		.mockResolvedValueOnce(Response.json(writes[0].after))
		.mockResolvedValueOnce(Response.json(tags));
	await expect(api.distTags.set(writes[0].input)).resolves.toEqual(
		writes[0].after,
	);
	await expect(api.distTags.remove(writes[1].input)).rejects.toThrow(
		'does not exist',
	);
	expect(fetcher.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
	]);
});
it('keeps status and retry hints if a tag write succeeded but confirmation failed', async () => {
	const fetcher = mockFetch()
		.mockResolvedValueOnce(Response.json(tags))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '4' } }),
		);
	await expect(api.distTags.set(writes[0].input)).rejects.toMatchObject({
		status: 429,
		retryAfter: 4000,
		message: expect.stringContaining('Check distTags.list'),
	});
	expect(fetcher.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'PUT',
		'GET',
	]);
});
it('defaults to the first page of staged versions and accepts an empty list', async () => {
	const response = { items: [], total: 0 };
	const fetcher = mockFetch().mockResolvedValueOnce(Response.json(response));
	await expect(api.staged.list({})).resolves.toEqual(response);
	expect(fetcher.mock.calls[0]![0]).toBe(
		registry + '/-/stage?page=0&perPage=100',
	);
});
it('surfaces quota limits with no automatic retries', async () => {
	const error = new ApiError(
		{ url: registry, method: 'GET' },
		{
			url: registry,
			ok: false,
			status: 429,
			statusText: 'Rate limited',
			body: undefined,
		},
		'Rate limited',
	);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
		maxRetries: 0,
	});
});

it('supports anonymous public reads and refuses protected calls before transport', async () => {
	const fetcher = mockFetch().mockResolvedValueOnce(Response.json(tags));
	await expect(anonymous.distTags.list(pkg)).resolves.toEqual(tags);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	await expect(anonymous.account.whoami({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(anonymous.teams.members(team)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(anonymous.distTags.set(writes[0].input)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(
		anonymous.distTags.remove(writes[1].input),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('uses the stored account instead of the configured default', async () => {
	const fetcher = mockFetch().mockResolvedValueOnce(
		Response.json({ username: 'alice' }),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'npm');
		const { npm: account } = createCorsair({
			plugins: [plugin],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('from-storage');
		await expect(account.api.account.whoami({})).resolves.toEqual({
			username: 'alice',
		});
		expect(
			new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer from-storage');
	} finally {
		cleanup();
	}
});

it('limits configured token fallback to the implicit default account', async () => {
	const resolve = plugin.keyBuilder!;
	type Ctx = Parameters<typeof resolve>[0];
	const ctx = {
		// The key builder only reads the credential getters below. The test omits the
		// account manager's persistence methods because it has no backing database.
		options: plugin.options,
		authType: 'api_key',
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_api_key: async () => null },
	};
	const key = (overrides: object) =>
		resolve({ ...ctx, ...overrides } as Ctx, 'endpoint');
	await expect(key({})).resolves.toBe(token);
	await expect(key({ tenantId: 'other' })).resolves.toBe('');
	await expect(key({ hasExplicitAccount: true })).resolves.toBe('');
	await expect(key({ hasExplicitAccount: undefined })).resolves.toBe('');
	await expect(
		key({
			keys: {
				get_api_key: async () => {
					throw new Error('broken storage');
				},
			},
		}),
	).rejects.toThrow('stored npm token');
	await expect(
		key({ keys: { get_api_key: async () => 'malformed\nheader' } }),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it.each([
	['packages.get', { package: '@demo/../admin' }],
	['packages.get', { package: '%2f..' }],
	['packages.getVersion', { ...pkg, version: '..' }],
	['packages.search', { text: 'a', size: 251 }],
	['distTags.remove', { ...pkg, tag: '../latest' }],
	['distTags.set', { ...pkg, version: 'latest', tag: 'beta' }],
	['distTags.set', { ...pkg, version: '1.0.0', tag: 'v2' }],
	['distTags.set', { ...pkg, version: '1.0.0', tag: '~1.2' }],
	['distTags.set', { ...pkg, version: '1.0.0-..', tag: 'beta' }],
	['staged.get', { id: '../versions' }],
	['teams.members', { org: '..', team: 'developers' }],
	['downloads.daily', { period: '2026-02-29' }],
	['downloads.total', { period: '2026-05-01:2026-04-20' }],
	[
		'downloads.bulkDaily',
		{ period: 'last-week', packages: ['zod', '@demo/widget'] },
	],
	['downloads.bulkDaily', { period: 'last-week', packages: ['zod', 'zod'] }],
	['downloads.bulkTotals', { period: 'last-week', packages: ['zod'] }],
	[
		'downloads.bulkTotals',
		{ period: '2024-01-01:2024-12-31', packages: ['zod', 'npm'] },
	],
] as const)(
	'refuses invalid %s arguments before transport',
	async (id, args) => {
		const fetcher = mockFetch();
		await expect(invoke(id, args)).rejects.toThrow();
		expect(fetcher).not.toHaveBeenCalled();
	},
);

it('uses npm’s abbreviated metadata media type only when requested', async () => {
	const example = {
		name: 'tiny-tarball',
		modified: '2015-05-16T22:27:54.741Z',
		'dist-tags': { latest: '1.0.0' },
		versions: {
			'1.0.0': {
				name: 'tiny-tarball',
				version: '1.0.0',
				_hasShrinkwrap: false,
				dist: {
					tarball:
						'https://registry.npmjs.org/tiny-tarball/-/tiny-tarball-1.0.0.tgz',
				},
			},
		},
	};
	const fetcher = mockFetch().mockResolvedValueOnce(Response.json(example));
	await expect(
		api.packages.get({ package: 'tiny-tarball', abbreviated: true }),
	).resolves.toEqual(example);
	expect(new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('Accept')).toBe(
		'application/vnd.npm.install-v1+json',
	);
});
it('strips arbitrary configuration, scripts and publisher credentials', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({
			...manifest,
			scripts: { install: 'run' },
			config: { password: 'redact' },
			_npmUser: { email: 'sensitive' },
			maintainers: [{ name: 'alice', email: 'sensitive' }],
		}),
	);
	await expect(
		api.packages.getVersion({ ...pkg, version: '1.2.3' }),
	).resolves.toEqual({ ...manifest, maintainers: [{ name: 'alice' }] });
});
it('rejects malformed or empty successes without exposing the body', async () => {
	mockFetch()
		.mockResolvedValueOnce(Response.json({ name: 'sensitive' }))
		.mockResolvedValueOnce(new Response('sensitive'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.packages.get(pkg)).rejects.toThrow(
		'Unexpected response for npm',
	);
	await expect(api.packages.listVersions(pkg)).rejects.toThrow(
		'Could not read the npm response',
	);
	await expect(api.downloads.daily(snapshot)).rejects.toThrow(
		'Could not read the npm response',
	);
});
