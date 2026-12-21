// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { vanta } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = vanta({
	key,
	clientId: 'vci_example',
	environment: 'commercial',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).vanta.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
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
const token = randomBytes(20).toString('hex');
const issuer = jest.fn(async (_url: string, _init?: RequestInit) =>
	Response.json({ access_token: token, expires_in: 3600 }),
);
const transport = jest
	.spyOn(globalThis, 'fetch')
	.mockImplementation((url, init) =>
		String(url).endsWith('/oauth/token')
			? issuer(String(url), init)
			: mock(url, init),
	);
const mock = jest
	.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>()
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => transport.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.vanta.com/v1' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + token);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, () => {
		for (const data of samples)
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'organization.get') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(JSON.parse(await resolve(scope))).toMatchObject({ key });
	expect(
		JSON.parse(
			await resolve(scope, {
				get_api_key: async () => saved,
				get_client_id: async () => null,
				get_environment: async () => null,
			}),
		),
	).toEqual({ key: saved, clientId: 'vci_example', environment: 'commercial' });
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '%2f', '?x', 'a/b', '#fragment', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ id: 'example', displayName: 'example', region: 'example' }),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'vanta');
		const { vanta: account } = createCorsair({
			plugins: [vanta()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_client_id('vci_example');
		await account.keys.set_environment('commercial');
		const result = await account.api.organization.get({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('reuses one client credentials grant for the same connection', async () => {
	const account = createCorsair({
		plugins: [vanta({ key, clientId: 'second', environment: 'gov' })],
	}).vanta;
	issuer.mockClear();
	for (let i = 0; i < 2; i++) {
		mock.mockResolvedValueOnce(
			Response.json({ id: '1', displayName: 'Example', region: 'us-east-1' }),
		);
		await account.api.organization.get({});
	}
	expect(issuer).toHaveBeenCalledTimes(1);
	expect(issuer.mock.calls[0]![0]).toBe(
		'https://api.vanta-gov.com/oauth/token',
	);
	expect(JSON.parse(String(issuer.mock.calls[0]![1]?.body))).toEqual({
		client_id: 'second',
		client_secret: key,
		scope: 'vanta-api.all:read',
		grant_type: 'client_credentials',
	});
});
