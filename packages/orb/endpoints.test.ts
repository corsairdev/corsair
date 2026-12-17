import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { orb } from './index';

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
const plugin = orb({ key: credential });
const resolve = (
	keys?: object,
	scope: object = { tenantId: 'default', hasExplicitAccount: false },
) => plugin.keyBuilder!({ ...scope, keys } as never, 'endpoint');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
const smoke = cases.find((c) => c.id === 'availability.ping')!;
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
		'https://api.withorb.com/v1' + c.path,
	);
	expect(Object.fromEntries(target.searchParams)).toEqual(c.query);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		...{},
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
		await createIntegrationAndAccount(db, 'orb');
		const { orb: account } = createCorsair({
			plugins: [orb()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(credential);

		mock.mockResolvedValueOnce(reply(smoke));
		expect(await account.api.availability.ping({})).toEqual(smoke.response);
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

it('sends the stored key when default options also provide one', async () => {
	const key = await resolve({ get_api_key: async () => 'stored' });
	mock.mockResolvedValueOnce(reply(smoke));
	await request(smoke, key);
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer stored');
});

it.each([
	'fetchWebhookEndpoint',
	'updateWebhookEndpoint',
	'listWebhookEndpoints',
])('strips receiver credentials from %s', async (name) => {
	const route = cases.find((c) => c.id === 'webhookEndpoint.' + name)!;
	const summary = cases.find(
		(c) => c.id === 'webhookEndpoint.fetchWebhookEndpoint',
	)!.response as object;
	const response = (item: object) =>
		name === 'listWebhookEndpoints'
			? { ...(route.response as object), data: [item] }
			: item;
	mock.mockResolvedValueOnce(
		reply({
			...route,
			response: response({
				...summary,
				secret: 'hidden',
				headers: { Authorization: 'hidden' },
				url: 'hidden',
			}),
		}),
	);
	expect(await request(route, await resolve())).toEqual(response(summary));
});

it('encodes external IDs as one segment and rejects dot segments', async () => {
	const c = cases.find((c) => c.id === 'customer.fetchCustomerExternalId')!;
	const key = await resolve();
	const fetchCustomer = (external_customer_id: string) => {
		const args = { ...c.args, external_customer_id };
		return request({ ...c, args }, key);
	};
	for (const id of ['', '.', '..'])
		await expect(fetchCustomer(id)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(reply(c));
	await fetchCustomer('acme/europe west?#');
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		'https://api.withorb.com/v1/customers/external_customer_id/acme%2Feurope%20west%3F%23',
	);
});
it('omits null query fields', async () => {
	const c = cases.find((c) => c.id === 'creditNote.listCreditNotes')!;
	mock.mockResolvedValueOnce(reply(c));
	const args = { ...c.args, cursor: null };
	await request({ ...c, args }, await resolve());
	expect(new URL(String(mock.mock.calls[0]?.[0])).search).toBe('?limit=1');
});
