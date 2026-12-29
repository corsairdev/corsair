import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cashfree } from './index';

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
const plugin = cashfree({ key: credential, client_id: credential });
const resolve = (
	keys?: object,
	scope: object = { tenantId: 'default', hasExplicitAccount: false },
) => plugin.keyBuilder!({ ...scope, keys } as never, 'endpoint');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
const smoke = cases.find(
	(c) => c.id === 'downtime.fetchActiveEcosystemDowntimes',
)!;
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
		'https://api.cashfree.com' + c.path,
	);
	expect(Object.fromEntries(target.searchParams)).toEqual(c.query);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		...{},
		'x-client-id': credential,
		Accept: 'application/json',
		'x-client-secret': credential,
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
		await createIntegrationAndAccount(db, 'cashfree');
		const { cashfree: account } = createCorsair({
			plugins: [cashfree()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(credential);
		await account.keys.set_client_id(credential);
		mock.mockResolvedValueOnce(reply(smoke));
		expect(
			await account.api.downtime.fetchActiveEcosystemDowntimes({
				'x-api-version': '2026-01-01',
			}),
		).toEqual(smoke.response);
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

it('combines the stored secret with default client ID and sandbox options only in default scope', async () => {
	const local = cashfree({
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
	mock.mockResolvedValueOnce(reply(smoke));
	await request(smoke, key);
	const [url, init] = mock.mock.calls[0]!;
	expect(new URL(String(url)).hostname).toBe('sandbox.cashfree.com');
	expect(new Headers(init?.headers).get('x-client-id')).toBe(credential);
	expect(new Headers(init?.headers).get('x-client-secret')).toBe('stored');
	await expect(
		local.keyBuilder!(
			{ keys, tenantId: 'default', hasExplicitAccount: true } as never,
			'endpoint',
		),
	).rejects.toThrow();
});

it('sends a separate query parameter for each incident status', async () => {
	const incident = cases.find(
		(c) => c.id === 'downtime.fetchActiveEcosystemDowntimes',
	)!;
	const args = { ...incident.args, incident_status: ['ACTIVE', 'UPCOMING'] };
	mock.mockResolvedValueOnce(reply(incident));
	await request({ ...incident, args }, await resolve());
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll(
			'incident_status',
		),
	).toEqual(args.incident_status);
});
