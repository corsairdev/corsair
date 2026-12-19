import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { HexPMEndpointInputs, HexPMOperation } from './index';
import { hexpm, hexpmEndpointSchemas } from './index';

const plugin = hexpm({ key: 'fixture' });
const {
	hexpm: { api },
} = createCorsair({ plugins: [plugin] });
function run(id: HexPMOperation, args: object) {
	const [group, fn] = id.split('.');
	const methods = api as unknown as Record<
		string,
		Record<string, (input: object) => Promise<unknown>>
	>;
	return methods[group!]![fn!]!(args);
}
type Example = {
	[K in HexPMOperation]: {
		id: K;
		args: HexPMEndpointInputs[K];
		method: string;
		url: string;
		reply: unknown;
		expected?: unknown;
		auth: boolean;
	};
}[HexPMOperation];
const examples: Example[] = [
	{
		url: 'https://hex.pm/api/packages/phoenix',
		reply: {
			name: 'phoenix',
			repository: 'hexpm',
			latest_version: '1.7.0',
			meta: { description: 'Web framework', licenses: ['MIT'], links: {} },
			releases: [
				{
					version: '1.7.0',
					url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0',
					has_docs: true,
					inserted_at: '2023-02-24T10:00:00Z',
				},
			],
			owners: [
				{
					username: 'chrismccord',
					url: 'https://hex.pm/api/users/chrismccord',
				},
			],
			downloads: { all: 257 },
		},
		method: 'GET',
		auth: false,
		id: 'packages.get',
		args: { name: 'phoenix' },
	},
	{
		url: 'https://hex.pm/api/packages?search=name%3Aphoenix*&per_page=3&page=1',
		reply: [
			{
				name: 'phoenix',
				repository: 'hexpm',
				latest_version: '1.7.0',
				meta: { description: 'Web framework', licenses: ['MIT'], links: {} },
				releases: [
					{
						version: '1.7.0',
						url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0',
						has_docs: true,
						inserted_at: '2023-02-24T10:00:00Z',
					},
				],
				owners: [
					{
						username: 'chrismccord',
						url: 'https://hex.pm/api/users/chrismccord',
					},
				],
				downloads: { all: 257 },
			},
		],
		method: 'GET',
		auth: false,
		id: 'packages.list',
		args: { search: 'name:phoenix*', per_page: 3, page: 1 },
	},
	{
		url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0?downloads=month&downloads_after=2025-01-01&downloads_before=2025-04-01',
		reply: {
			version: '1.7.0',
			url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0',
			has_docs: true,
			inserted_at: '2023-02-24T10:00:00Z',
			checksum: 'checksum',
			meta: { app: 'phoenix', elixir: '~> 1.11', build_tools: ['mix'] },
			requirements: {
				castore: { app: 'castore', optional: false, requirement: '>= 0.0.0' },
			},
			downloads: [['2025-01', 802]],
			retirement: null,
		},
		method: 'GET',
		auth: false,
		id: 'releases.get',
		args: {
			name: 'phoenix',
			version: '1.7.0',
			downloads: 'month',
			downloads_after: '2025-01-01',
			downloads_before: '2025-04-01',
		},
	},
	{
		url: 'https://hex.pm/api/packages/phoenix',
		reply: {
			name: 'phoenix',
			repository: 'hexpm',
			latest_version: '1.7.0',
			meta: { description: 'Web framework', licenses: ['MIT'], links: {} },
			releases: [
				{
					version: '1.7.0',
					url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0',
					has_docs: true,
					inserted_at: '2023-02-24T10:00:00Z',
				},
			],
			owners: [
				{
					username: 'chrismccord',
					url: 'https://hex.pm/api/users/chrismccord',
				},
			],
			downloads: { all: 257 },
		},
		method: 'GET',
		auth: false,
		id: 'releases.list',
		args: { name: 'phoenix', limit: 3, hasDocs: true },
		expected: {
			releases: [
				{
					version: '1.7.0',
					url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0',
					has_docs: true,
					inserted_at: '2023-02-24T10:00:00Z',
					retirement: null,
				},
			],
			total: 1,
			nextOffset: null,
		},
	},
	{
		url: 'https://hex.pm/api/packages/phoenix/owners',
		reply: [
			{
				username: 'chrismccord',
				url: 'https://hex.pm/api/users/chrismccord',
				level: 'full',
			},
		],
		method: 'GET',
		auth: false,
		id: 'owners.list',
		args: { name: 'phoenix' },
	},
	{
		url: 'https://hex.pm/api/packages/phoenix/owners/chrismccord',
		reply: {
			username: 'chrismccord',
			url: 'https://hex.pm/api/users/chrismccord',
			level: 'full',
		},
		method: 'GET',
		auth: false,
		id: 'owners.get',
		args: { name: 'phoenix', username: 'chrismccord' },
	},
	{
		url: 'https://hex.pm/api/packages/phoenix/audit-logs?page=1',
		reply: [
			{
				action: 'release.publish',
				params: { untrusted: 'omitted' },
				user_agent: 'omitted',
			},
		],
		method: 'GET',
		auth: false,
		id: 'packages.audit',
		args: { name: 'phoenix', page: 1 },
		expected: [{ action: 'release.publish' }],
	},
	{
		url: 'https://hex.pm/api/users/josevalim',
		reply: {
			username: 'chrismccord',
			url: 'https://hex.pm/api/users/chrismccord',
			full_name: null,
			packages: [
				{
					name: 'phoenix',
					repository: 'hexpm',
					url: 'https://hex.pm/api/packages/phoenix',
					html_url: 'https://hex.pm/packages/phoenix',
				},
			],
		},
		method: 'GET',
		auth: false,
		id: 'users.get',
		args: { username: 'josevalim' },
	},
	{
		url: 'https://hex.pm/api/repos',
		reply: [{ name: 'hexpm', inserted_at: null, updated_at: null }],
		method: 'GET',
		auth: true,
		id: 'repositories.list',
		args: {},
	},
	{
		url: 'https://hex.pm/api/repos/hexpm',
		reply: { name: 'hexpm', inserted_at: null, updated_at: null },
		method: 'GET',
		auth: false,
		id: 'repositories.get',
		args: { repository: 'hexpm' },
	},
	{
		url: 'https://hex.pm/api/users/me',
		reply: {
			username: 'chrismccord',
			url: 'https://hex.pm/api/users/chrismccord',
			full_name: null,
			packages: [
				{
					name: 'phoenix',
					repository: 'hexpm',
					url: 'https://hex.pm/api/packages/phoenix',
					html_url: 'https://hex.pm/packages/phoenix',
				},
			],
			organizations: [{ name: 'acme', role: 'read' }],
		},
		method: 'GET',
		auth: true,
		id: 'account.me',
		args: {},
	},
	{
		url: 'https://hex.pm/api/users/me/audit-logs?page=1',
		reply: [
			{
				action: 'release.publish',
				params: { untrusted: 'omitted' },
				user_agent: 'omitted',
			},
		],
		method: 'GET',
		auth: true,
		id: 'account.audit',
		args: { page: 1 },
		expected: [{ action: 'release.publish' }],
	},
	{
		url: 'https://hex.pm/api/orgs',
		reply: [{ name: 'acme', billing_active: true, seats: 3 }],
		method: 'GET',
		auth: true,
		id: 'organizations.list',
		args: {},
	},
	{
		url: 'https://hex.pm/api/orgs/acme',
		reply: { name: 'acme', billing_active: true, seats: 3 },
		method: 'GET',
		auth: true,
		id: 'organizations.get',
		args: { organization: 'acme' },
	},
	{
		url: 'https://hex.pm/api/orgs/acme/members',
		reply: [
			{
				username: 'chrismccord',
				url: 'https://hex.pm/api/users/chrismccord',
				role: 'read',
			},
		],
		method: 'GET',
		auth: true,
		id: 'organizations.members',
		args: { organization: 'acme' },
	},
	{
		url: 'https://hex.pm/api/orgs/acme/members/chrismccord',
		reply: {
			username: 'chrismccord',
			url: 'https://hex.pm/api/users/chrismccord',
			role: 'read',
		},
		method: 'GET',
		auth: true,
		id: 'organizations.member',
		args: { organization: 'acme', username: 'chrismccord' },
	},
	{
		url: 'https://hex.pm/api/orgs/acme/audit-logs?page=1',
		reply: [
			{
				action: 'release.publish',
				params: { untrusted: 'omitted' },
				user_agent: 'omitted',
			},
		],
		method: 'GET',
		auth: true,
		id: 'organizations.audit',
		args: { organization: 'acme', page: 1 },
		expected: [{ action: 'release.publish' }],
	},
	{
		url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0/staged',
		reply: {
			name: 'phoenix',
			version: '1.7.0',
			kind: 'release',
			status: 'staged',
			expires_at: '2026-01-02T00:00:00Z',
			checksum: 'checksum',
			approval_checksum: 'redacted',
		},
		method: 'GET',
		auth: true,
		id: 'staging.release',
		args: { name: 'phoenix', version: '1.7.0' },
		expected: {
			name: 'phoenix',
			version: '1.7.0',
			kind: 'release',
			status: 'staged',
			expires_at: '2026-01-02T00:00:00Z',
			checksum: 'checksum',
		},
	},
	{
		url: 'https://hex.pm/api/packages/phoenix/releases/1.7.0/docs/staged',
		reply: {
			name: 'phoenix',
			version: '1.7.0',
			kind: 'docs',
			status: 'staged',
			expires_at: '2026-01-02T00:00:00Z',
			checksum: 'checksum',
			approval_checksum: 'redacted',
		},
		method: 'GET',
		auth: true,
		id: 'staging.docs',
		args: { name: 'phoenix', version: '1.7.0' },
		expected: {
			name: 'phoenix',
			version: '1.7.0',
			kind: 'docs',
			status: 'staged',
			expires_at: '2026-01-02T00:00:00Z',
			checksum: 'checksum',
		},
	},
];
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());
it('covers the entire registry and every documented input', () => {
	const names = Object.keys(hexpmEndpointSchemas).sort();
	expect(plugin.keyBuilder).toBeDefined();
	expect(examples.map((a) => a.id).sort()).toEqual(names);
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<HexPMOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const a of examples)
		expect(
			hexpmEndpointSchemas[a.id].input.safeParse(docs.apiExamples[a.id].args)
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
	await expect(run('packages.get', { name: '..' })).rejects.toThrow();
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
		const err = await run('packages.get', { name: 'phoenix' }).catch(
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
	await expect(run('packages.get', { name: 'phoenix' })).rejects.toThrow(
		/Invalid/,
	);
	await expect(run('packages.get', { name: 'phoenix' })).rejects.toThrow(
		/Could not reach/,
	);
});

it('scopes configured credentials to the default tenant and prefers stored account keys', async () => {
	const build = plugin.keyBuilder!;
	type Ctx = Parameters<typeof build>[0];
	const base = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_api_key: async () => null },
	};
	const resolved = (overrides: object) =>
		build({ ...base, ...overrides } as unknown as Ctx, 'endpoint');
	await expect(resolved({})).resolves.toBe('fixture');
	await expect(resolved({ hasExplicitAccount: true })).resolves.toBe('');
	await expect(resolved({ tenantId: 'other' })).resolves.toBe('');
	await expect(resolved({ hasExplicitAccount: undefined })).resolves.toBe('');
	await expect(
		resolved({ keys: { get_api_key: async () => 'stored' } }),
	).resolves.toBe('stored');
	await expect(
		resolved({
			keys: {
				get_api_key: async () => {
					throw new Error('storage unavailable');
				},
			},
		}),
	).rejects.toThrow('stored');
	await expect(
		resolved({ keys: { get_api_key: async () => 'bad\nheader' } }),
	).rejects.toThrow();
});
it('sends the resolved key only to Hex.pm and hides sensitive profile fields', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json({
			name: 'app',
			repository: 'acme',
			meta: { description: null },
			owners: [{ username: 'user', email: 'redacted' }],
		}),
	);
	const reply = await api.packages.get({ name: 'app', repository: 'acme' });
	expect(reply.owners).toEqual([{ username: 'user' }]);
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://hex.pm/api/repos/acme/packages/app',
	);
	expect(new Headers(f.mock.calls[0]?.[1]?.headers).get('Authorization')).toBe(
		'fixture',
	);
});
it('requires a key before any restricted call, including private packages', async () => {
	const f = mock();
	const anon = createCorsair({ plugins: [hexpm()] }).hexpm.api;
	await expect(anon.account.me({})).rejects.toThrow();
	await expect(
		anon.packages.get({ repository: 'acme', name: 'app' }),
	).rejects.toThrow();
	await expect(
		anon.staging.release({ name: 'phoenix', version: '1.7.0' }),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it('keeps private keys and response bodies out of API failures', async () => {
	const f = mock().mockResolvedValueOnce(
		new Response('fixture', { status: 401 }),
	);
	const failure = await api.account.me({}).catch((error: unknown) => error);
	expect(failure).toMatchObject({ status: 401 });
	expect(JSON.stringify(failure) + String(failure)).not.toContain('fixture');
	expect(f).toHaveBeenCalledTimes(1);
});
