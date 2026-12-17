import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sellfy } from './index';

// Fixtures span all routes. Each route validates its own payloads.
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
const plugin = sellfy({ key: credential, store_key: credential });
const resolve = (
	keys?: object,
	scope: object = { tenantId: 'default', hasExplicitAccount: false },
) => plugin.keyBuilder!({ ...scope, keys } as never, 'endpoint');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
const smoke = cases.find((c) => c.id === 'ping.ping')!;
function request(c: Fixture, key: string) {
	const [g, a] = c.id.split('.');
	// Dynamic fixture IDs cannot express the endpoint-specific argument and result types.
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
		'https://api.sellfy.com' + c.path,
	);
	expect(Object.fromEntries(target.searchParams)).toEqual(c.query);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers(
		c.path.startsWith('/v1/storefront/')
			? { Accept: 'application/json', 'X-Sellfy-Store-Key': credential }
			: {
					...{},
					Accept: 'application/json',
					Authorization: 'Bearer ' + credential,
				},
	);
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
	const onlyStore = await resolve(
		{ get_store_key: async () => credential },
		{ tenantId: 'default', hasExplicitAccount: true },
	);
	await expect(request(smoke, onlyStore)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	const saved = await resolve({
		get_api_key: async () => 'stored',
		get_store_key: async () => credential,
	});
	expect(saved).toContain('stored');
	expect(await resolve({})).toContain(credential);
});
it.each(['1234', '!!??'])(
	'omits provider echoes for short credentials',
	async (value) => {
		const key = await resolve({
			get_api_key: async () => value,
			get_store_key: async () => credential,
		});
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
		await createIntegrationAndAccount(db, 'sellfy');
		const { sellfy: account } = createCorsair({
			plugins: [sellfy()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(credential);
		await account.keys.set_store_key(credential);
		mock.mockResolvedValueOnce(reply(smoke));
		expect(await account.api.ping.ping({})).toEqual(smoke.response);
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

it('never sends the secret to storefront routes and permits a separate default store key', async () => {
	const key = await resolve({
		get_api_key: async () => 'stored',
		get_store_key: async () => null,
	});
	const store = cases.find((c) => c.path === '/v1/storefront/store')!;
	mock.mockResolvedValueOnce(reply(store));
	await request(store, key);
	const headers = new Headers(mock.mock.calls[0]?.[1]?.headers);
	expect(headers.has('Authorization')).toBe(false);
	expect(headers.get('X-Sellfy-Store-Key')).toBe(credential);
	const scoped = await resolve(
		{ get_api_key: async () => 'stored' },
		{ tenantId: 'default', hasExplicitAccount: true },
	);
	await expect(request(store, scoped)).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('omits null storefront filters and preserves pagination', async () => {
	const c = cases.find((c) => c.id === 'storefront.listProducts')!;
	const args = { ...c.args, q: null, category: null, category_ids: null };
	mock.mockResolvedValueOnce(reply(c));
	await request({ ...c, args }, await resolve());
	expect(
		Object.fromEntries(new URL(String(mock.mock.calls[0]![0])).searchParams),
	).toEqual(c.query);
});
