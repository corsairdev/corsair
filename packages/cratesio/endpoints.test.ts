// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { CratesIOEndpointInputs, CratesIOOperation } from './index';
import { cratesio, cratesioEndpointSchemas } from './index';

// Per-field examples come from the registry's /api/openapi.json components.
jest.mock('node:timers/promises', () => ({
	setTimeout: jest.fn(async () => {}),
}));
const plugin = cratesio();
const {
	cratesio: { api },
} = createCorsair({ plugins: [plugin] });
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function run(id: CratesIOOperation, args: object): Promise<unknown> {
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
	[K in CratesIOOperation]: {
		id: K;
		args: CratesIOEndpointInputs[K];
		method: string;
		url: string;
		reply: unknown;
		expected?: unknown;
		auth: boolean;
	};
}[CratesIOOperation];
const examples: Example[] = [
	{
		url: 'https://crates.io/api/v1/crates/serde?include=default_version%2Ckeywords%2Ccategories%2Cdownloads',
		reply: {
			crate: {
				default_version: '1.3.0',
				description: 'A generic serialization/deserialization framework',
				downloads: 123456789,
				id: 'serde',
				max_version: '2.0.0-beta.1',
				name: 'serde',
				num_versions: 13,
				recent_downloads: 456789,
			},
			versions: [
				{
					checksum:
						'e8dfc9d19bdbf6d17e22319da49161d5d0108e4188e8b680aef6299eed22df60',
					crate: 'serde',
					downloads: 123456,
					id: 42,
					license: 'MIT',
					num: '1.0.0',
					rust_version: '1.31',
					yanked: false,
				},
			],
			keywords: null,
			categories: [],
		},
		method: 'GET',
		auth: false,
		id: 'crates.get',
		args: { name: 'serde' },
	},
	{
		url: 'https://crates.io/api/v1/crates?q=serde&page=1&per_page=3',
		reply: {
			crates: [
				{
					default_version: '1.3.0',
					description: 'A generic serialization/deserialization framework',
					downloads: 123456789,
					id: 'serde',
					max_version: '2.0.0-beta.1',
					name: 'serde',
					num_versions: 13,
					recent_downloads: 456789,
				},
			],
			meta: { total: 1, next_page: null },
		},
		method: 'GET',
		auth: false,
		id: 'crates.search',
		args: { q: 'serde', page: 1, per_page: 3 },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/versions?per_page=3&include=release_tracks',
		reply: {
			versions: [
				{
					checksum:
						'e8dfc9d19bdbf6d17e22319da49161d5d0108e4188e8b680aef6299eed22df60',
					crate: 'serde',
					downloads: 123456,
					id: 42,
					license: 'MIT',
					num: '1.0.0',
					rust_version: '1.31',
					yanked: false,
				},
			],
			meta: { total: 1 },
		},
		method: 'GET',
		auth: false,
		id: 'versions.list',
		args: { name: 'serde', tracks: true, per_page: 3 },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/1.0.0',
		reply: {
			version: {
				checksum:
					'e8dfc9d19bdbf6d17e22319da49161d5d0108e4188e8b680aef6299eed22df60',
				crate: 'serde',
				downloads: 123456,
				id: 42,
				license: 'MIT',
				num: '1.0.0',
				rust_version: '1.31',
				yanked: false,
			},
		},
		method: 'GET',
		auth: false,
		id: 'versions.get',
		args: { name: 'serde', version: '1.0.0' },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/1.0.0/dependencies',
		reply: {
			dependencies: [
				{
					crate_id: 'serde',
					default_features: true,
					downloads: 123456,
					id: 169,
					kind: 'normal',
					req: '^1',
					version_id: 42,
					optional: false,
					features: [],
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'dependencies.list',
		args: { name: 'serde', version: '1.0.0' },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/reverse_dependencies?page=1&per_page=3',
		reply: {
			dependencies: [
				{
					crate_id: 'serde',
					default_features: true,
					downloads: 123456,
					id: 169,
					kind: 'normal',
					req: '^1',
					version_id: 42,
					optional: false,
					features: [],
				},
			],
			versions: [
				{
					checksum:
						'e8dfc9d19bdbf6d17e22319da49161d5d0108e4188e8b680aef6299eed22df60',
					crate: 'serde',
					downloads: 123456,
					id: 42,
					license: 'MIT',
					num: '1.0.0',
					rust_version: '1.31',
					yanked: false,
				},
			],
			meta: { total: 1 },
		},
		method: 'GET',
		auth: false,
		id: 'dependencies.reverse',
		args: { name: 'serde', page: 1, per_page: 3 },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/downloads?include=versions',
		reply: {
			version_downloads: [{ version: 42, date: '2019-12-13', downloads: 123 }],
			meta: { extra_downloads: [] },
		},
		method: 'GET',
		auth: false,
		id: 'downloads.crate',
		args: { name: 'serde', versions: true },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/1.0.0/downloads',
		reply: {
			version_downloads: [{ version: 42, date: '2019-12-13', downloads: 123 }],
		},
		method: 'GET',
		auth: false,
		id: 'downloads.version',
		args: { name: 'serde', version: '1.0.0' },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/owners',
		reply: {
			users: [
				{ id: 42, login: 'ghost', name: null, kind: 'user' },
				{
					id: 42,
					login: 'github:rust-lang:crates-io',
					name: 'Crates.io team',
					kind: 'team',
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'owners.list',
		args: { name: 'serde' },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/owner_user',
		reply: { users: [{ id: 42, login: 'ghost', name: null }] },
		method: 'GET',
		auth: false,
		id: 'owners.users',
		args: { name: 'serde' },
	},
	{
		url: 'https://crates.io/api/v1/crates/serde/owner_team',
		reply: {
			teams: [
				{ id: 42, login: 'github:rust-lang:crates-io', name: 'Crates.io team' },
			],
		},
		method: 'GET',
		auth: false,
		id: 'owners.teams',
		args: { name: 'serde' },
	},
	{
		url: 'https://crates.io/api/v1/categories?page=1&per_page=3',
		reply: {
			categories: [
				{
					category: 'Game development',
					crates_cnt: 42,
					description: 'Libraries for creating games.',
					id: 'game-development',
					slug: 'game-development',
				},
			],
			meta: { total: 1 },
		},
		method: 'GET',
		auth: false,
		id: 'categories.list',
		args: { page: 1, per_page: 3 },
	},
	{
		url: 'https://crates.io/api/v1/categories/game-development',
		reply: {
			category: {
				category: 'Game development',
				crates_cnt: 42,
				description: 'Libraries for creating games.',
				id: 'game-development',
				slug: 'game-development',
			},
		},
		method: 'GET',
		auth: false,
		id: 'categories.get',
		args: { slug: 'game-development' },
	},
	{
		url: 'https://crates.io/api/v1/keywords?page=1&per_page=3',
		reply: {
			keywords: [
				{
					crates_cnt: 42,
					created_at: '2017-01-06T14:23:11Z',
					id: 'http',
					keyword: 'http',
				},
			],
			meta: { total: 1 },
		},
		method: 'GET',
		auth: false,
		id: 'keywords.list',
		args: { page: 1, per_page: 3 },
	},
	{
		url: 'https://crates.io/api/v1/keywords/http',
		reply: {
			keyword: {
				crates_cnt: 42,
				created_at: '2017-01-06T14:23:11Z',
				id: 'http',
				keyword: 'http',
			},
		},
		method: 'GET',
		auth: false,
		id: 'keywords.get',
		args: { keyword: 'http' },
	},
	{
		url: 'https://crates.io/api/v1/category_slugs',
		reply: {
			category_slugs: [
				{
					id: 'game-development',
					slug: 'game-development',
					description: 'Libraries for creating games.',
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'categories.slugs',
		args: {},
	},
	{
		url: 'https://crates.io/api/v1/users/dtolnay?include=linked_accounts',
		reply: { user: { id: 42, login: 'ghost', name: null } },
		method: 'GET',
		auth: false,
		id: 'users.get',
		args: { login: 'dtolnay' },
	},
	{
		url: 'https://crates.io/api/v1/users/1/stats',
		reply: { total_downloads: 123 },
		method: 'GET',
		auth: false,
		id: 'users.stats',
		args: { id: 1 },
	},
	{
		url: 'https://crates.io/api/v1/teams/github%3Arust-lang%3Acrates-io',
		reply: {
			team: {
				id: 42,
				login: 'github:rust-lang:crates-io',
				name: 'Crates.io team',
			},
		},
		method: 'GET',
		auth: false,
		id: 'teams.get',
		args: { team: 'github:rust-lang:crates-io' },
	},
	{
		url: 'https://crates.io/api/v1/summary',
		reply: {
			num_crates: 42,
			num_downloads: 16384,
			new_crates: [
				{
					default_version: '1.3.0',
					description: 'A generic serialization/deserialization framework',
					downloads: 123456789,
					id: 'serde',
					max_version: '2.0.0-beta.1',
					name: 'serde',
					num_versions: 13,
					recent_downloads: 456789,
				},
			],
			just_updated: [],
			most_downloaded: [
				{
					default_version: '1.3.0',
					description: 'A generic serialization/deserialization framework',
					downloads: 123456789,
					id: 'serde',
					max_version: '2.0.0-beta.1',
					name: 'serde',
					num_versions: 13,
					recent_downloads: 456789,
				},
			],
			popular_keywords: [
				{
					crates_cnt: 42,
					created_at: '2017-01-06T14:23:11Z',
					id: 'http',
					keyword: 'http',
				},
			],
			popular_categories: [
				{
					category: 'Game development',
					crates_cnt: 42,
					description: 'Libraries for creating games.',
					id: 'game-development',
					slug: 'game-development',
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'registry.summary',
		args: {},
	},
	{
		url: 'https://crates.io/api/v1/site_metadata',
		reply: { read_only: false, banner_message: null },
		method: 'GET',
		auth: false,
		id: 'registry.status',
		args: {},
	},
];
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());
it('covers the entire registry and every documented input', () => {
	const names = Object.keys(cratesioEndpointSchemas).sort();
	expect(plugin.keyBuilder).toBeDefined();
	const authenticated = [
		'versions.yank',
		'versions.unyank',
		'owners.add',
		'owners.remove',
		'invitations.received',
		'invitations.forCrate',
		'invitations.accept',
		'invitations.decline',
		'invitations.revoke',
	];
	expect([...examples.map((a) => a.id), ...authenticated].sort()).toEqual(
		names,
	);
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<CratesIOOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as CratesIOOperation[])
		expect(
			cratesioEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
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
	await expect(run('crates.get', { name: '../foo' })).rejects.toThrow();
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
		const err = await run('crates.get', { name: 'serde' }).catch(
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
	await expect(run('crates.get', { name: 'serde' })).rejects.toThrow(/Invalid/);
	await expect(run('crates.get', { name: 'serde' })).rejects.toThrow(
		/Could not reach/,
	);
});

it('prevents ambiguous paging and ignored search filters', async () => {
	const f = mock();
	await expect(
		api.crates.search({ page: 1, seek: 'cursor' }),
	).rejects.toThrow();
	await expect(
		api.crates.search({ keyword: 'http', user_id: 1 }),
	).rejects.toThrow();
	await expect(
		api.versions.list({ name: 'serde', page: 1 } as { name: string }),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it('encodes repeated IDs and cursor query parameters independently', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json({ crates: [], meta: { total: 0 } }),
	);
	await api.crates.search({ ids: ['a', 'b'], seek: 'a+b=' });
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://crates.io/api/v1/crates?seek=a%2Bb%3D&ids%5B%5D=a&ids%5B%5D=b',
	);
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

it('keeps anonymous reads independent of invalid stored credentials', async () => {
	const invalid = createCorsair({
		plugins: [cratesio({ key: 'malformed key' })],
	}).cratesio.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ read_only: false, banner_message: null }),
		);
	await invalid.registry.status({});
	expect(
		new Headers(wire.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
});
