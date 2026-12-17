import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { paddle } from './index';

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
const plugin = paddle({ key: credential });
const resolve = (
	keys?: object,
	scope: object = { tenantId: 'default', hasExplicitAccount: false },
) => plugin.keyBuilder!({ ...scope, keys } as never, 'endpoint');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockClear());
afterAll(() => mock.mockRestore());
const smoke = cases.find((c) => c.id === 'products.list')!;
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
function reply(c: Fixture) {
	return new Response(c.status === 204 ? null : JSON.stringify(c.response), {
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
		'https://api.paddle.com' + c.path,
	);
	expect(Object.fromEntries(target.searchParams)).toEqual(c.query);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		...{ 'Paddle-Version': '1' },
		Accept: 'application/json',
		Authorization: 'Bearer ' + credential,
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
	mock.mockResolvedValueOnce(new Response(''));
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
			{ get_environment: async () => credential },
			{ tenantId: 'default', hasExplicitAccount: true },
		),
	).rejects.toThrow();
	const saved = await resolve({ get_api_key: async () => 'stored' });
	expect(saved).toContain('stored');
	expect(await resolve({})).toContain(credential);
});
it.each(['1234', '!!??'])(
	'omits provider echoes for short credentials',
	async (value) => {
		const key = await resolve({ get_api_key: async () => value });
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
		await createIntegrationAndAccount(db, 'paddle');
		const { paddle: account } = createCorsair({
			plugins: [paddle()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(credential);

		mock.mockResolvedValueOnce(reply(smoke));
		expect(await account.api.products.list({ per_page: 1 })).toEqual(
			smoke.response,
		);
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

it('rejects off-domain environments before fetching', async () => {
	const key = await resolve({
		get_api_key: async () => credential,
		get_environment: async () => 'https://example.org',
	});
	await expect(request(smoke, key)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('strips notification credentials and private destinations', async () => {
	const c = cases.find((c) => c.id === 'notificationSettings.get')!;
	const key = await resolve();
	mock.mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				...(c.response as object),
				data: {
					...(c.response as { data: object }).data,
					endpoint_secret_key: credential,
					destination: credential,
				},
			}),
		),
	);
	expect(JSON.stringify(await request(c, key))).not.toContain(credential);
});

it('uses the stored key and option-only connection fields for implicit default calls', async () => {
	const local = paddle({ key: 'fallback', environment: 'sandbox' });
	const keys = {
		get_api_key: async () => 'stored',
		get_environment: async () => null,
		get_client_id: async () => null,
	};
	const key = await local.keyBuilder!(
		{ keys, tenantId: 'default', hasExplicitAccount: false } as never,
		'endpoint',
	);

	mock.mockResolvedValueOnce(reply(smoke));
	await request(smoke, key);
	const [url, init] = mock.mock.calls[0]!;
	expect(new URL(String(url)).hostname).toBe('sandbox-api.paddle.com');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer stored');
});

it.each(['create', 'get', 'list', 'update'])(
	'keeps the signing key only on creation of a notification setting (%s)',
	async (name) => {
		const route = cases.find((c) => c.id === 'notificationSettings.' + name)!;
		const { data } = cases.find((c) => c.id === 'notificationSettings.get')!
			.response as { data: object };
		const response = (item: object) => ({
			...(route.response as object),
			data: name === 'list' ? [item] : item,
		});
		const secret = { endpoint_secret_key: credential };
		mock.mockResolvedValueOnce(
			reply({
				...route,
				response: response({
					...data,
					...secret,
					headers: { Authorization: 'hidden' },
					destination: 'hidden',
				}),
			}),
		);
		expect(await request(route, await resolve())).toEqual(
			response(name === 'create' ? { ...data, ...secret } : data),
		);
	},
);
