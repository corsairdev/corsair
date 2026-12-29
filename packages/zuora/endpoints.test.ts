import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zuora } from './index';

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
const plugin = zuora({ key: credential, client_id: credential });
const resolve = (
	keys?: object,
	scope: object = { tenantId: 'default', hasExplicitAccount: false },
) => plugin.keyBuilder!({ ...scope, keys } as never, 'endpoint');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
const smoke = cases.find((c) => c.id === 'catalog.getCatalog')!;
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
		'https://rest.zuora.com' + c.path,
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
		await createIntegrationAndAccount(db, 'zuora');
		const { zuora: account } = createCorsair({
			plugins: [zuora()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(credential);
		await account.keys.set_client_id(credential);
		mock.mockResolvedValueOnce(reply(smoke));
		expect(
			await account.api.catalog.getCatalog({ page: 1, pageSize: 1 }),
		).toEqual(smoke.response);
		expect(mock).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

import { connection } from './client';

const access = randomBytes(24).toString('hex');
function authReply() {
	return new Response(
		JSON.stringify({ access_token: access, expires_in: 3600 }),
	);
}
beforeAll(async () => {
	mock.mockResolvedValueOnce(authReply());
	const key = await resolve();
	await connection(key);
	await connection(key);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	expect(url).toBe('https://rest.zuora.com/oauth/token');
	expect(init).toMatchObject({
		method: 'POST',
		redirect: 'manual',
		body: new URLSearchParams({
			client_id: credential,
			client_secret: credential,
			grant_type: 'client_credentials',
		}).toString(),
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

it('uses the stored key and option-only connection fields for implicit default calls', async () => {
	const local = zuora({
		key: 'fallback',
		environment: 'rest.test.zuora.com',
		client_id: credential,
	});
	const keys = {
		get_api_key: async () => 'stored',
		get_environment: async () => null,
		get_client_id: async () => null,
	};
	const key = await local.keyBuilder!(
		{ keys, tenantId: 'default', hasExplicitAccount: false } as never,
		'endpoint',
	);
	mock.mockResolvedValueOnce(authReply());
	mock.mockResolvedValueOnce(reply(smoke));
	await request(smoke, key);
	const [url, init] = mock.mock.calls[0]!;
	expect(new URL(String(url)).hostname).toBe('rest.test.zuora.com');
	expect(init?.body).toBe(
		new URLSearchParams({
			client_id: credential,
			client_secret: 'stored',
			grant_type: 'client_credentials',
		}).toString(),
	);
	expect(mock.mock.calls[1]?.[0]).toContain('https://rest.test.zuora.com/');
});

it.each([
	[
		'paymentMethods.getBankAccountBalance',
		'payment-method-id',
		'8ad080ef846732d10184677e15a32c35',
	],
	[
		'dataQueries.getDataQueryJob',
		'job-id',
		'8ad080ef846732d10184677e15a32c35'.repeat(2),
	],
])(
	'allows compact IDs for %s but rejects path traversal',
	async (operation, field, id) => {
		const fixture = cases.find((c) => c.id === operation)!;
		const withId = (value: string) => ({
			...fixture,
			args: { ...fixture.args, [field]: value },
		});
		const key = await resolve();
		mock.mockResolvedValueOnce(reply(fixture));
		expect(await request(withId(id), key)).toEqual(fixture.response);
		expect(
			new URL(String(mock.mock.calls[0]?.[0])).pathname.split('/'),
		).toContain(id);
		await expect(request(withId('../other'), key)).rejects.toThrow();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it.each([
	'getCalloutTemplte',
	'getCalloutTemplates',
	'updateCalloutTemplate',
	'getGetNotificationDefinition',
	'getQueryNotificationDefinitions',
	'putUpdateNotificationDefinition',
])('omits callout signing and receiver credentials in %s', async (name) => {
	const fixture = cases.find((c) => c.id === 'notifications.' + name)!;
	const wrap = (item: object) => {
		const result = name.includes('NotificationDefinition')
			? { id: 'definition', callout: item }
			: item;
		return name.endsWith('s') ? { data: [result] } : result;
	};
	const summary = { id: 'callout', active: true };
	const data = {
		...summary,
		calloutHeaders: { Authorization: credential },
		calloutAuth: { username: credential, password: credential },
		hmacKey: credential,
		hmacSecret: credential,
		hmacValue: credential,
		hmacData: credential,
		customRequestBody: credential,
		calloutBaseurl: credential,
		calloutParams: { token: credential },
	};
	mock.mockResolvedValueOnce(reply({ ...fixture, response: wrap(data) }));
	expect(await request(fixture, await resolve())).toEqual(wrap(summary));
});

it.each(['getEinvoicingServiceProvider', 'getEinvoicingServiceProviders'])(
	'strips private certificates and API keys from %s',
	async (name) => {
		const fixture = cases.find((c) => c.id === 'eInvoicing.' + name)!;
		const wrap = (item: object) =>
			name.endsWith('s') ? { serviceProviders: [item], success: true } : item;
		const provider = {
			id: 'provider',
			clientCertificateType: 'PKCS12',
			use_certificate: true,
		};
		mock.mockResolvedValueOnce(
			reply({
				...fixture,
				response: wrap({
					...provider,
					clientCertificate: credential,
					apiKey: credential,
				}),
			}),
		);
		expect(await request(fixture, await resolve())).toEqual(wrap(provider));
	},
);

it('sends type-specific Zuora update fields while requiring an object ID', async () => {
	const fixture = cases.find((c) => c.id === 'actions.actionPostupdate')!;
	const body = {
		type: 'RatePlanCharge',
		objects: [
			{ Id: 'charge', TriggerEvent: 'SpecificDate', TriggerDate: '2027-01-01' },
		],
	};
	const key = await resolve();
	mock.mockResolvedValueOnce(reply(fixture));
	await request({ ...fixture, args: { body } }, key);
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(body);
	await expect(
		request(
			{
				...fixture,
				args: { body: { ...body, objects: [{ TriggerDate: '2027-01-01' }] } },
			},
			key,
		),
	).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each(['querySubscriptions', 'queryUsageByKey'])(
	'requests the ID on projected %s reads',
	async (name) => {
		const fixture = cases.find((c) => c.id === 'objectQueries.' + name)!;
		const args = { ...fixture.args, 'fields[]': ['accountId'] };
		const record = { accountId: 'account', id: 'item' };
		const response =
			name === 'querySubscriptions' ? { data: [record] } : record;
		mock.mockResolvedValueOnce(reply({ ...fixture, response }));
		expect(await request({ ...fixture, args }, await resolve())).toEqual(
			response,
		);
		expect(
			new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('fields[]'),
		).toEqual(['accountId', 'id']);
	},
);

it.each(['create', 'update', 'delete'])(
	'reports mixed %s action results without replaying the batch',
	async (action) => {
		const c = cases.find((c) => c.id === 'actions.actionPost' + action)!;
		const key = await resolve();
		for (const failed of [{ Success: false }, { success: false }]) {
			mock.mockResolvedValueOnce(
				reply({
					...c,
					response: [
						{ Success: true, Id: 'ok' },
						{ ...failed, Errors: ['private'] },
					],
				}),
			);
			await expect(request(c, key)).rejects.toThrow(
				/^Zuora rejected one or more items in actions\.\w+\. Check individual outcomes before retrying\.$/,
			);
			expect(mock).toHaveBeenCalledTimes(1);
			mock.mockClear();
		}
	},
);
