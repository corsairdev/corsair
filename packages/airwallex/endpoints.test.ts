import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { airwallex } from './index';

type Fixture = {
	id: string;
	method: string;
	risk: string;
	path: string;
	query: Record<string, string>;
	headers: Record<string, string>;
	args: { body?: unknown };
	status: number;
	response: unknown;
};
const cases: Fixture[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const credential = randomBytes(24).toString('hex');
const plugin = airwallex({ key: credential, client_id: credential });
const resolve = (
	keys?: object,
	scope: object = { tenantId: 'default', hasExplicitAccount: false },
) => plugin.keyBuilder!({ ...scope, keys } as never, 'endpoint');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
const smoke = cases.find((c) => c.id === 'balances.listCurrent')!;
function request(c: Fixture, key: string) {
	const [g, a] = c.id.split('.');
	const endpoint = (
		plugin.endpoints as unknown as Record<
			string,
			Record<string, (ctx: { key: string }, args: object) => Promise<unknown>>
		>
	)[g!]![a!]!;
	return endpoint({ key }, c.args);
}
function isReceipt(c: Fixture) {
	return JSON.stringify(c.response) === JSON.stringify({ status: c.status });
}
function reply(c: Fixture) {
	return new Response(isReceipt(c) ? null : JSON.stringify(c.response), {
		status: c.status,
	});
}
it('has an independent wire case for each endpoint', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(plugin.endpointMeta!).sort(),
	));
it.each(cases)('$id sends the specified request', async (c) => {
	const key = await resolve();
	mock.mockResolvedValueOnce(reply(c));
	expect(await request(c, key)).toEqual(c.response);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	const target = new URL(String(url));
	expect(target.origin + target.pathname).toBe(
		'https://api.airwallex.com' + c.path,
	);
	expect(Object.fromEntries(target.searchParams)).toEqual(c.query);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		...{ 'x-api-version': '2026-08-21' },
		Accept: 'application/json',
		Authorization: 'Bearer ' + access,
	});
	for (const [k, v] of Object.entries(c.headers)) headers.set(k, v);
	if (c.args.body !== undefined)
		headers.set('Content-Type', 'application/json');
	expect(Object.fromEntries(new Headers(init?.headers))).toEqual(
		Object.fromEntries(headers),
	);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.args.body,
	);
	expect(Reflect.get(plugin.endpointMeta!, c.id).riskLevel).toBe(c.risk);
	mock.mockResolvedValueOnce(new Response(isReceipt(c) ? 'malformed' : ''));
	await expect(request(c, key)).rejects.toThrow();
});
it('uses saved keys only and fails closed for selected, unnamed, legacy or non-default accounts', async () => {
	for (const scope of [
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'default' },
		{ tenantId: 'other', hasExplicitAccount: false },
		{},
	]) {
		for (const keys of [{}, undefined])
			await expect(resolve(keys, scope)).rejects.toThrow();
	}
	await expect(
		resolve(
			{ get_client_id: async () => credential },
			{ tenantId: 'default', hasExplicitAccount: true },
		),
	).rejects.toThrow();
	const saved = await resolve({
		get_api_key: async () => 'stored',
		get_client_id: async () => credential,
	});
	expect(saved).toContain('stored');
	expect(await resolve({})).toContain(credential);
});
it.each(['1234', '!!??'])(
	'omits provider echoes for short credentials',
	async (value) => {
		const key = await resolve({
			get_api_key: async () => value,
			get_client_id: async () => credential,
		});
		mock.mockResolvedValueOnce(authReply());
		await connection(key);
		mock.mockClear();
		mock.mockResolvedValueOnce(
			new Response(value + 'a'.repeat(80000), {
				status: 429,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await request(smoke, key).catch((e: Error) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
		expect(JSON.stringify(error)).not.toContain(value);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects unknown input, redirects, malformed responses and ambiguous writes without replay', async () => {
	const key = await resolve();
	await expect(
		request(
			{ ...smoke, args: { ...smoke.args, ...{ unknownField: '' } } },
			key,
		),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { Location: 'https://example.org' },
		}),
	);
	await expect(request(smoke, key)).rejects.toMatchObject({ status: 302 });
	mock.mockResolvedValueOnce(new Response('{}'));
	await expect(request(smoke, key)).rejects.toThrow();
	const write = cases.find((c) => c.risk === 'destructive')!;
	await expect(request(write, key)).rejects.toThrow(/outcome/);
	expect(mock).toHaveBeenCalledTimes(3);
});
it('runs the live smoke path against a temporary stored account with mocked transport', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'airwallex');
		const { airwallex: account } = createCorsair({
			plugins: [airwallex()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(credential);
		await account.keys.set_client_id(credential);
		mock.mockResolvedValueOnce(reply(smoke));
		expect(await account.api.balances.listCurrent({})).toEqual(smoke.response);
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

import { connection } from './client';

const access = randomBytes(24).toString('hex');
function authReply() {
	return new Response(
		JSON.stringify({
			token: access,
			expires_at: new Date(Date.now() + 3600000).toISOString(),
		}),
	);
}
beforeAll(async () => {
	mock.mockResolvedValueOnce(authReply());
	const key = await resolve();
	await connection(key);
	await connection(key);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	expect(url).toBe('https://api.airwallex.com/api/v1/authentication/login');
	expect(init).toMatchObject({
		method: 'POST',
		redirect: 'manual',
		headers: { 'x-client-id': credential, 'x-api-key': credential },
	});
	mock.mockClear();
});
it('rejects arbitrary hosts and never shares a token with a new credential set', async () => {
	const invalid = await resolve({
		get_api_key: async () => credential,
		get_client_id: async () => credential,
		get_environment: async () => 'example.org',
	});
	await expect(connection(invalid)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	const other = await resolve({
		get_api_key: async () => credential,
		get_client_id: async () => 'other',
	});
	mock.mockResolvedValueOnce(new Response('{}'));
	await expect(connection(other)).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('uses the saved API key with missing client and environment options in default scope', async () => {
	const local = airwallex({
		key: 'fallback',
		client_id: credential,
		environment: 'sandbox',
	});
	const keys = {
		get_api_key: async () => 'stored',
		get_client_id: async () => null,
		get_environment: async () => null,
	};
	const key = await local.keyBuilder!(
		{ keys, tenantId: 'default', hasExplicitAccount: false } as never,
		'endpoint',
	);
	mock.mockResolvedValueOnce(authReply()).mockResolvedValueOnce(reply(smoke));
	await request(smoke, key);
	expect(mock.mock.calls[0]).toEqual([
		'https://api.sandbox.airwallex.com/api/v1/authentication/login',
		expect.objectContaining({
			headers: { 'x-api-key': 'stored', 'x-client-id': credential },
		}),
	]);
	expect(mock.mock.calls[1]?.[0]).toBe(
		'https://api.sandbox.airwallex.com/api/v1/balances/current',
	);
});

it('drops login failures and renews expired tokens without replaying a request', async () => {
	const key = await resolve({
		get_api_key: async () => credential,
		get_client_id: async () => 'short-lived',
	});
	mock.mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				token: access,
				expires_at: new Date(Date.now() + 15000).toISOString(),
			}),
		),
	);
	await connection(key);
	mock.mockResolvedValueOnce(
		new Response(credential, { status: 429, headers: { 'Retry-After': '9' } }),
	);
	await expect(connection(key)).rejects.toMatchObject({
		status: 429,
		retryAfter: 9000,
	});
	expect(mock).toHaveBeenCalledTimes(2);
});

it.each(['createWebhook', 'retrieveWebhook', 'listWebhooks', 'updateWebhook'])(
	'keeps the signing secret only on creation (%s)',
	async (name) => {
		const route = cases.find((c) => c.id === 'webhooks.' + name)!;
		const item = cases.find((c) => c.id === 'webhooks.retrieveWebhook')!
			.response as object;
		const response = (value: object) =>
			name === 'listWebhooks' ? { items: [value] } : value;
		mock.mockResolvedValueOnce(
			reply({
				...route,
				response: response({
					...item,
					secret: credential,
					headers: { Authorization: 'hidden' },
					url: 'hidden',
				}),
			}),
		);
		expect(await request(route, await resolve())).toEqual(
			response(
				name === 'createWebhook' ? { ...item, secret: credential } : item,
			),
		);
	},
);

it('accepts a plain OK only for successful payer validation', async () => {
	const fixture = cases.find((c) => c.id === 'payers.payersValidate')!;
	const key = await resolve();
	mock.mockResolvedValueOnce(new Response('OK'));
	await expect(request(fixture, key)).resolves.toEqual({ status: 200 });
	mock.mockResolvedValueOnce(new Response('OK', { status: 400 }));
	await expect(request(fixture, key)).rejects.toMatchObject({ status: 400 });
});
it('encodes dimension filters as deep object query keys', async () => {
	const fixture = cases.find((c) => c.id === 'meters.listSummaries')!;
	const args = { ...fixture.args, dimension_filters: { model: 'a&b' } };
	mock.mockResolvedValueOnce(reply(fixture));
	await request({ ...fixture, args }, await resolve());
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.get(
			'dimension_filters[model]',
		),
	).toBe('a&b');
});
