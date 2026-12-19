// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpoints } from './endpoints';
import { rubygems } from './index';

type Case = {
	id: keyof typeof endpointMeta;
	method: string;
	path: string;
	auth: boolean;
	args: object;
	query: Record<string, string>;
	form: Record<string, string> | null;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());

// Reduced examples from https://guides.rubygems.org/rubygems-org-api/
// and RubyGems.org public JSON. Keep the nested shapes without user data.
const gem = {
	name: 'rails',
	version: '8.1.3.1',
	downloads: 769153204,
	version_downloads: 78333,
	platform: 'ruby',
	ruby_abi: null,
	licenses: ['MIT'],
	metadata: { rubygems_mfa_required: 'true' },
	yanked: false,
	dependencies: {
		runtime: [{ name: 'activesupport', requirements: '= 8.1.3.1' }],
		development: [],
	},
};
const release = {
	name: 'coulda',
	version: '0.7.1',
	number: '0.7.1',
	prerelease: false,
	ruby_version: null,
	licenses: null,
	requirements: null,
	platform: 'ruby',
	created_at: '2011-08-08T21:23:40.254Z',
	downloads_count: 9676,
};
const owner = { id: 1, handle: 'qrush', email: null };
const name = 'rake';
const url = 'https://example.com/webhooks/rubygems';
const responses: Record<Case['id'], unknown> = {
	'gems.get': gem,
	'gems.mine': [gem],
	'gems.search': [gem],
	'gems.reverseDependencies': ['coulda_web_steps'],
	'gems.autocomplete': ['rake', 'rake-compiler'],
	'versions.get': release,
	'versions.list': [
		{
			number: '0.7.1',
			downloads_count: 9676,
			requirements: null,
			ruby_version: null,
			licenses: null,
			metadata: {},
		},
	],
	'versions.contents': {
		'MIT-LICENSE': {
			sha256:
				'717ba1949502290f8e47688ae2e323acd06c8ca47aec9f7596b15f678c1af4a2',
		},
	},
	'versions.latest': { version: '4.2.1' },
	'versions.timeframe': [release],
	'versions.reverseDependencies': ['coulda_web_steps-0.1.0'],
	'versions.attestations': [
		{
			mediaType: 'application/vnd.dev.sigstore.bundle.v0.3+json',
			messageSignature: {},
			verificationMaterial: {},
		},
	],
	'downloads.total': { total: 461672727 },
	'downloads.version': { version_downloads: 3142, total_downloads: 3142 },
	'downloads.top': {
		gems: [[{ number: '1.6.2', full_name: 'jmespath-1.6.2' }, 648386198]],
	},
	'owners.list': [
		{ ...owner, role: 'owner' },
		{ id: 3, handle: null, role: 'owner' },
	],
	'owners.gems': [gem],
	'profiles.get': owner,
	'activity.latest': [gem],
	'activity.updated': [gem],
	'subscriptions.list': {
		'all gems': [{ url, failure_count: 1 }],
		rails: [{ url, failure_count: 0 }],
	},
	'subscriptions.create':
		'Successfully created webhook for ' + name + ' to ' + url,
	'subscriptions.remove':
		'Successfully removed webhook for ' + name + ' to ' + url,
	'subscriptions.fire':
		'Successfully deployed webhook for ' +
		name +
		' to ' +
		url +
		'\nResponse: 200\nAuthorization: ' +
		key,
};
const receipts = {
	'subscriptions.create': { action: 'created' },
	'subscriptions.remove': { action: 'removed' },
	'subscriptions.fire': { action: 'deployed' },
	'subscriptions.list': {
		'all gems': [{ failure_count: 1 }],
		rails: [{ failure_count: 0 }],
	},
};
const reply = (body: unknown, status = 200) =>
	new Response(typeof body === 'string' ? body : JSON.stringify(body), {
		status,
	});
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Case['id'], args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(endpoints, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(endpoints, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method({ key }, args);
}
it('accepts a profile without a public handle', async () => {
	const profile = { id: 3, handle: null };
	mock.mockResolvedValueOnce(reply(profile));
	await expect(call('profiles.get', { handle: '3' })).resolves.toEqual(profile);
});
it('has a wire case for every endpoint', () => {
	expect(cases).toHaveLength(24);
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the request and published response',
	async (c) => {
		mock.mockResolvedValueOnce(
			reply(responses[c.id], c.id === 'subscriptions.create' ? 201 : 200),
		);
		const expected = Object.hasOwn(receipts, c.id)
			? receipts[c.id as keyof typeof receipts]
			: responses[c.id];
		expect(await call(c.id, c.args)).toEqual(expected);
		const [target, init] = mock.mock.calls[0]!;
		const sent = new URL(String(target));
		expect(sent.origin + sent.pathname).toBe('https://rubygems.org' + c.path);
		expect(Object.fromEntries(sent.searchParams)).toEqual(c.query);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe(c.auth ? key : null);
		expect(endpointMeta[c.id].riskLevel).toBe(c.form ? 'destructive' : 'read');
		if (c.form) {
			expect(headers.get('Content-Type')).toBe(
				'application/x-www-form-urlencoded',
			);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(c.form);
		} else expect(init?.body).toBeUndefined();
		mock.mockResolvedValueOnce(new Response(''));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('guards public reads and account credentials separately', async () => {
	const plugin = rubygems({ key, webhookSecret: key });
	const resolve = (scope: object, keys?: object, op = 'gems.mine') =>
		plugin.keyBuilder!(
			{ ...scope, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
	for (const other of [
		{},
		{ tenantId: 'default' },
		{ ...scope, hasExplicitAccount: true },
		{ ...scope, tenantId: 'second' },
	]) {
		await expect(resolve(other)).rejects.toThrow();
		await expect(
			plugin.keyBuilder!(other as never, 'webhook'),
		).rejects.toThrow();
		expect(await resolve(other, {}, 'gems.get')).toBe('');
	}
	const client = createCorsair({ plugins: [rubygems()] });
	mock.mockResolvedValueOnce(reply(gem));
	expect(await client.rubygems.api.gems.get({ name: 'rails' })).toEqual(gem);
	await expect(client.rubygems.api.gems.mine({})).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('reads both gated resources using a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'rubygems');
		const { rubygems: account } = createCorsair({
			plugins: [rubygems()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		mock.mockResolvedValueOnce(reply([])).mockResolvedValueOnce(reply({}));
		expect(await account.api.gems.mine({})).toEqual([]);
		expect(await account.api.subscriptions.list({})).toEqual({});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([key, key]);
	} finally {
		cleanup();
	}
});
it('encodes the requested platform and ABI and validates filters', async () => {
	mock.mockResolvedValueOnce(reply(release));
	await call('versions.get', {
		name: 'nokogiri',
		version: '1.19.0.rc1',
		platform: 'x86_64-linux',
		ruby_abi: '3.4',
	});
	expect(
		Object.fromEntries(new URL(String(mock.mock.calls[0]?.[0])).searchParams),
	).toEqual({ platform: 'x86_64-linux', ruby_abi: '3.4' });
	for (const invalid of ['..', '.', 'x/y', 'x?q=1', 'a%2fb'])
		await expect(call('gems.get', { name: invalid })).rejects.toThrow(
			'Invalid',
		);
	await expect(
		call('versions.timeframe', {
			from: '2026-01-01T00:00:00Z',
			to: '2026-01-10T00:00:00Z',
		}),
	).rejects.toThrow('Invalid');
	await expect(
		call('subscriptions.create', { gem_name: name, url: 'http://example.com' }),
	).rejects.toThrow('Invalid');
	await expect(
		call('subscriptions.create', {
			gem_name: name,
			url: 'https://user:password@example.com',
		}),
	).rejects.toThrow('Invalid');
	expect(mock).toHaveBeenCalledTimes(1);
});
it.each([301, 401, 403, 429, 500])(
	'does not echo provider details or retry mutations on HTTP %i',
	async (status) => {
		mock.mockResolvedValueOnce(
			new Response(key + url, { status, headers: { 'Retry-After': '7' } }),
		);
		const error = await call('subscriptions.fire', {
			gem_name: name,
			url,
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(JSON.stringify(error)).not.toContain(url);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects a misleading or malformed success and never retries ambiguous delivery', async () => {
	mock
		.mockResolvedValueOnce(
			reply('Successfully deployed webhook for another gem to ' + url),
		)
		.mockRejectedValueOnce(new Error(key));
	for (let i = 0; i < 2; i++)
		await expect(
			call('subscriptions.fire', { gem_name: name, url }),
		).rejects.toThrow('outcome');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('preserves a 500 after possible delivery and never repeats a test via the SDK', async () => {
	const { rubygems: account } = createCorsair({
		plugins: [rubygems({ key, permissions: { mode: 'open' } })],
	});
	mock.mockResolvedValueOnce(
		new Response(key + url, { status: 500, headers: { 'Retry-After': '1' } }),
	);
	await expect(
		account.api.subscriptions.fire({ gem_name: name, url }),
	).rejects.toMatchObject({
		status: 500,
		message: expect.stringContaining('Check receipt before retrying.'),
	});
	expect(mock).toHaveBeenCalledTimes(1);
});
