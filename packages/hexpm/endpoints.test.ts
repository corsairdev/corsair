// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { HexPMEndpointInputs, HexPMOperation } from './index';
import { hexpm, hexpmEndpointSchemas } from './index';

const plugin = hexpm({ key: 'fixture' });
const {
	hexpm: { api },
} = createCorsair({ plugins: [plugin] });
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function run(id: HexPMOperation, args: object, client = api): Promise<unknown> {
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
	[K in HexPMOperation]: {
		id: K;
		args: HexPMEndpointInputs[K];
		method: 'GET' | 'DELETE' | 'POST' | 'PUT';
		url: string;
		body?: object;
		status?: 200 | 202 | 204;
		reply?: unknown;
		expected?: unknown;
		auth: boolean;
	};
}[HexPMOperation];
const invitation = {
	username: 'ericmj',
	role: 'read',
	url: 'https://hex.pm/api/users/ericmj',
	expires_at: '2026-12-25T12:00:00Z',
};
const advisory = {
	id: 'GHSA-xxxx-xxxx-xxxx',
	aliases: [],
	summary: 'Upgrade to a supported release',
	affected: ['< 1.8.0'],
	published_at: '2026-01-01T00:00:00Z',
	modified_at: '2026-01-01T00:00:00Z',
	withdrawn_at: null,
	cvss_rating: null,
	cvss_score: null,
	api_url: 'https://api.osv.dev/v1/vulns/GHSA-xxxx-xxxx-xxxx',
	html_url: 'https://osv.dev/vulnerability/GHSA-xxxx-xxxx-xxxx',
};
const examples: Example[] = [
	{
		url: 'https://hex.pm/api/packages/phoenix',
		reply: {
			name: 'phoenix',
			security_advisories: [advisory],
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
			security_advisories: [advisory],
			meta: {
				app: 'phoenix',
				elixir: '~> 1.11',
				build_tools: ['mix'],
				source_url_pattern:
					'https://github.com/phoenixframework/phoenix/blob/v1.7.0/%{path}',
			},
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
			checksum: null,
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
			checksum: null,
		},
	},
	// Request examples from the Hex API's RetireAllReleases, RetireRelease
	// and OwnerAdd schemas. These operations return an empty HTTP 204.
	{
		id: 'packages.retireAll',
		args: {
			name: 'sample',
			repository: 'acme',
			reason: 'renamed',
			message: 'Renamed to plug_cowboy',
		},
		method: 'POST',
		url: 'https://hex.pm/api/repos/acme/packages/sample/retire',
		body: { reason: 'renamed', message: 'Renamed to plug_cowboy' },
		status: 204,
		auth: true,
	},
	{
		id: 'releases.retire',
		args: {
			name: 'sample',
			version: '1.0.0-rc.1+dev',
			reason: 'deprecated',
			message: 'This package has been deprecated in favor of ecto.',
		},
		method: 'POST',
		url: 'https://hex.pm/api/packages/sample/releases/1.0.0-rc.1%2Bdev/retire',
		body: {
			reason: 'deprecated',
			message: 'This package has been deprecated in favor of ecto.',
		},
		status: 204,
		auth: true,
	},
	{
		id: 'releases.unretire',
		args: { name: 'sample', repository: 'acme', version: '1.0.0' },
		method: 'DELETE',
		url: 'https://hex.pm/api/repos/acme/packages/sample/releases/1.0.0/retire',
		status: 204,
		auth: true,
	},
	{
		id: 'releases.revert',
		args: { name: 'sample', version: '1.0.0' },
		method: 'DELETE',
		url: 'https://hex.pm/api/packages/sample/releases/1.0.0',
		status: 204,
		auth: true,
	},
	{
		id: 'releases.deleteDocs',
		args: { name: 'sample', repository: 'acme', version: '1.0.0' },
		method: 'DELETE',
		url: 'https://hex.pm/api/repos/acme/packages/sample/releases/1.0.0/docs',
		status: 204,
		auth: true,
	},
	{
		id: 'owners.set',
		args: { name: 'sample', username: 'ericmj', level: 'maintainer' },
		method: 'PUT',
		url: 'https://hex.pm/api/packages/sample/owners/ericmj',
		body: { level: 'maintainer' },
		status: 204,
		auth: true,
	},
	{
		id: 'owners.remove',
		args: { name: 'sample', repository: 'acme', username: 'ericmj' },
		method: 'DELETE',
		url: 'https://hex.pm/api/repos/acme/packages/sample/owners/ericmj',
		status: 204,
		auth: true,
	},
	{
		id: 'organizations.inviteMember',
		args: { organization: 'acme', username: 'ericmj', role: 'read' },
		method: 'POST',
		url: 'https://hex.pm/api/orgs/acme/members',
		body: { name: 'ericmj', role: 'read' },
		status: 202,
		reply: { ...invitation, email: 'omitted', token: 'omitted' },
		expected: invitation,
		auth: true,
	},
	{
		id: 'organizations.updateMember',
		args: { organization: 'acme', username: 'ericmj', role: 'write' },
		method: 'POST',
		url: 'https://hex.pm/api/orgs/acme/members/ericmj',
		body: { role: 'write' },
		status: 200,
		reply: {
			username: 'ericmj',
			url: invitation.url,
			role: 'write',
			email: 'omitted',
		},
		expected: { username: 'ericmj', url: invitation.url, role: 'write' },
		auth: true,
	},
	{
		id: 'organizations.removeMember',
		args: { organization: 'acme', username: 'ericmj' },
		method: 'DELETE',
		url: 'https://hex.pm/api/orgs/acme/members/ericmj',
		status: 204,
		auth: true,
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
		const f = mock().mockResolvedValueOnce(
			c.status === 204
				? new Response(null, { status: 204 })
				: Response.json(c.reply, { status: c.status ?? 200 }),
		);
		await expect(run(c.id, c.args)).resolves.toEqual(
			c.status === 204 ? { status: 204 } : (c.expected ?? c.reply),
		);
		expect(f).toHaveBeenCalledTimes(1);
		const [url, init] = f.mock.calls[0]!;
		expect(url).toBe(c.url);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Content-Type')).toBe(
			c.body ? 'application/json' : null,
		);
		expect(init?.body).toBe(JSON.stringify(c.body));
		expect(headers.get('Authorization')).toBe(c.auth ? 'fixture' : null);
		expect(headers.get('User-Agent')).toContain('Corsair-');
	},
);
it.each(examples)('$id rejects malformed success data', async (c) => {
	const f = mock().mockResolvedValueOnce(
		Response.json(null, {
			status: c.status === 202 ? 202 : 200,
		}),
	);
	await expect(run(c.id, c.args)).rejects.toThrow();
	expect(f).toHaveBeenCalledTimes(1);
});
it.each(mutations)('$id requires a key and destructive access', async (c) => {
	jest.spyOn(console, 'log').mockImplementation(() => {});
	const f = mock();
	const anonymous = createCorsair({ plugins: [hexpm()] }).hexpm.api;
	const readonly = createCorsair({
		plugins: [hexpm({ key: 'fixture', permissions: { mode: 'readonly' } })],
	}).hexpm.api;
	expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('destructive');
	await expect(run(c.id, c.args, anonymous)).rejects.toThrow();
	await expect(run(c.id, c.args, readonly)).rejects.toThrow(
		/blocked|forbidden/,
	);
	expect(f).not.toHaveBeenCalled();
});
it('rejects unexpected member URLs without exposing the link', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json(
			{
				...invitation,
				url: invitation.url + '?token=omitted',
			},
			{ status: 202 },
		),
	);
	await expect(
		api.organizations.inviteMember({
			organization: 'acme',
			username: 'ericmj',
			role: 'read',
		}),
	).rejects.toThrow(
		/^Unexpected response for HexPM organizations.inviteMember$/,
	);
	expect(f).toHaveBeenCalledTimes(1);
});
it.each(mutations)(
	'$id never replays an ambiguous server failure',
	async (c) => {
		const retry = {
			match: () => true,
			handler: async () => ({ maxRetries: 1 }),
		};
		const configured = createCorsair({
			plugins: [
				hexpm({ key: 'fixture', errorHandlers: { SERVER_ERROR: retry } }),
			],
			errorHandlers: { NETWORK_ERROR: retry },
		}).hexpm.api;
		const f = mock().mockResolvedValueOnce(
			new Response('fixture / private data', {
				status: 503,
				headers: { 'Retry-After': '3' },
			}),
		);
		const failure = await run(c.id, c.args, configured).catch(
			(e: unknown) => e,
		);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({
			status: 503,
			request: { method: c.method, url: 'https://hex.pm' },
			retryAfter: 3000,
		});
		expect(JSON.stringify(failure) + String(failure)).not.toMatch(
			/fixture|private data|ericmj|acme/,
		);
		expect(f).toHaveBeenCalledTimes(1);
	},
);
it('does not retry an invitation after a transport failure, redirect or rate limit', async () => {
	const f = mock()
		.mockRejectedValueOnce(new Error('fixture'))
		.mockResolvedValueOnce(
			new Response(null, {
				status: 307,
				headers: { location: 'https://example.org' },
			}),
		)
		.mockResolvedValueOnce(new Response('fixture', { status: 429 }));
	const invite = () =>
		api.organizations.inviteMember({
			organization: 'acme',
			username: 'user',
			role: 'read',
		});
	await expect(invite()).rejects.toThrow('Could not reach Hex.pm');
	await expect(invite()).rejects.toMatchObject({ status: 307 });
	await expect(invite()).rejects.toMatchObject({ status: 429 });
	expect(f).toHaveBeenCalledTimes(3);
});
it('rejects changes with ambiguous targets, missing levels or invalid fields', async () => {
	const f = mock();
	const target = { name: 'sample', version: '1.0.0' };
	const user = { username: 'user', name: 'sample' };
	const org = { organization: 'acme', username: 'user' };
	await expect(
		run('packages.retireAll', { ...target, reason: 'other' }),
	).rejects.toThrow();
	await expect(
		run('releases.retire', { ...target, reason: 'broken' }),
	).rejects.toThrow();
	await expect(
		run('releases.retire', {
			...target,
			reason: 'invalid',
			message: 'a'.repeat(141),
		}),
	).rejects.toThrow();
	await expect(
		run('releases.unretire', { ...target, repository: 'a/../b' }),
	).rejects.toThrow();
	await expect(
		run('releases.revert', { ...target, version: '1.0.0/docs' }),
	).rejects.toThrow();
	await expect(
		run('releases.deleteDocs', { ...target, version: '1' }),
	).rejects.toThrow();
	await expect(run('owners.set', user)).rejects.toThrow();
	await expect(
		run('owners.set', { ...user, level: 'full', transfer: true }),
	).rejects.toThrow();
	await expect(
		run('owners.remove', { ...user, username: 'a%2Fb' }),
	).rejects.toThrow();
	await expect(
		run('organizations.inviteMember', { ...org, role: 'owner' }),
	).rejects.toThrow();
	await expect(run('organizations.updateMember', org)).rejects.toThrow();
	await expect(
		run('organizations.removeMember', { ...org, organization: '..' }),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it('sends replace only when requested and keeps paths out of the body', async () => {
	const f = mock().mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api.packages.retireAll({
		name: 'sample',
		reason: 'other',
		replace: true,
	});
	expect(f.mock.calls[0]?.[1]?.body).toBe(
		JSON.stringify({ reason: 'other', replace: true }),
	);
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
		// The key builder only reads the credential getters below. The test omits the
		// account manager's persistence methods because it has no backing database.
		options: plugin.options,
		authType: 'api_key',
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_api_key: async () => null },
	};
	const resolved = (overrides: object) =>
		build({ ...base, ...overrides } as Ctx, 'endpoint');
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
	const lookup = jest.fn().mockRejectedValue(new Error('store unavailable'));
	await expect(
		resolved({
			meteredOperationId: 'users.get',
			keys: { get_api_key: lookup },
		}),
	).resolves.toBe('');
	expect(lookup).not.toHaveBeenCalled();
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

it('validates credentials only for requests that will send them', async () => {
	const client = createCorsair({ plugins: [hexpm({ key: 'bad\nheader' })] })
		.hexpm.api;
	const f = mock().mockResolvedValueOnce(
		Response.json({
			name: 'app',
			repository: 'hexpm',
			meta: { description: null },
			owners: [],
		}),
	);
	await client.packages.get({ name: 'app' });
	await expect(
		client.packages.get({ name: 'app', repository: 'private' }),
	).rejects.toThrow();
	expect(f).toHaveBeenCalledTimes(1);
	expect(new Headers(f.mock.calls[0]?.[1]?.headers).has('Authorization')).toBe(
		false,
	);
});
