import { operations } from './endpoints/routes';
import {
	OuraEndpointInputSchemas,
	OuraEndpointOutputSchemas,
} from './endpoints/types';
import type {
	OuraContext,
	OuraKeyBuilderContext,
	OuraPluginOptions,
} from './index';
import { OURA_SCOPES, oura } from './index';

const app = oura<OuraPluginOptions>({
	authType: 'oauth_2',
	scopes: OURA_SCOPES,
	allowSubscriptionManagement: true,
});
const credentials = {
	client_id: 'fixture-id',
	client_secret: 'fixture-secret',
};
const subscription = {
	callback_url: 'https://example.com/receive',
	event_type: 'update',
	data_type: 'daily_activity',
	verification_token: 'check',
};
const keys = {
	get_integration_credentials: async () => credentials,
	get_access_token: async () => 'sample-user',
	get_expires_at: async () => null,
};
// These routing tests only need the credential readers, not the full account store.
const context = (meteredOperationId: string, tenantId = 'default') =>
	({
		meteredOperationId,
		tenantId,
		authType: 'oauth_2',
		keys,
	}) as unknown as OuraKeyBuilderContext;
afterEach(() => {
	jest.restoreAllMocks();
});

it('declares all 41 production V2 operations, three of them under two names, and supports all 11 consent scopes', () => {
	const expected = Object.keys(operations).sort();
	const ids = Object.entries(app.endpoints!).flatMap(([group, actions]) =>
		Object.keys(actions).map((name) => group + '.' + name),
	);
	expect(ids.sort()).toEqual(expected);
	expect(app.endpoints).not.toHaveProperty('sandbox');
	for (const surface of [
		app.endpointSchemas,
		app.endpointMeta,
		OuraEndpointInputSchemas,
		OuraEndpointOutputSchemas,
	]) {
		expect(
			Object.keys(surface ?? {}).some((key) => key.startsWith('sandbox')),
		).toBe(false);
	}
	expect(
		Object.values(operations).some((op) => op.path.startsWith('sandbox/')),
	).toBe(false);
	expect(
		new Set(Object.values(operations).map((op) => op.method + ' ' + op.path))
			.size,
	).toBe(41);
	expect(Object.keys(OuraEndpointInputSchemas)).toHaveLength(44);
	expect(Object.keys(OuraEndpointOutputSchemas)).toHaveLength(44);
	const { dailyActivity, dailyReadiness, dailySleep, summary } = app.endpoints!;
	expect(dailyActivity.list).toBe(summary.getActivity);
	expect(dailyReadiness.list).toBe(summary.getReadiness);
	expect(dailySleep.list).toBe(summary.getSleep);
	expect(app.oauthConfig?.scopes).toEqual([...OURA_SCOPES]);
	expect(OURA_SCOPES).toHaveLength(11);
});

it.each(Object.entries(operations))(
	'%s uses the correct method, path, parameters and credentials',
	async (id, route) => {
		const isApp = id.startsWith('subscriptions.');
		const input: Record<string, string | boolean> = {};
		if (route.path.includes('{document_id}')) input.document_id = 'example-id';
		if (route.path.includes('{id}')) input.id = 'example-id';
		if (id === 'subscriptions.create' || id === 'subscriptions.update')
			Object.assign(input, subscription);
		if (!isApp && !input.document_id && id !== 'profile.get') {
			input.next_token = 'page+two';
			input.fields = 'id';
			if (/heartrate|battery/.test(route.path)) {
				input.start_datetime = '2026-01-01T10:00:00Z';
				input.end_datetime = '2026-01-01T11:00:00Z';
				input.latest = false;
			} else if (!route.path.endsWith('ring_configuration')) {
				input.start_date = '2026-01-01';
				input.end_date = '2026-01-02';
			}
		}
		const response =
			id === 'subscriptions.list'
				? []
				: isApp
					? {
							...subscription,
							id: 'example-id',
							expiration_time: '2027-01-01T00:00:00Z',
						}
					: id === 'profile.get'
						? { id: 'example-id' }
						: { data: [] };
		const stub = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				route.method === 'DELETE'
					? new Response(null, { status: 204 })
					: Response.json(response),
			);
		const key = await app.keyBuilder!(context(id), 'endpoint');
		const [group, name] = id.split('.');
		// Table-driven dispatch covers the complete tree with inputs validated by the route.
		const tree = app.endpoints as Record<
			string,
			Record<string, (ctx: OuraContext, input: unknown) => Promise<unknown>>
		>;
		const request = tree[group!]![name!]!(
			{ key, options: app.options } as OuraContext,
			route.input.parse(input),
		);
		// An empty collection is an invalid single-document reply, even with HTTP 200.
		if (input.document_id)
			await expect(request).rejects.toMatchObject({ name: 'ZodError' });
		else
			await expect(request).resolves.toEqual(
				route.method === 'DELETE' ? undefined : response,
			);
		expect(stub).toHaveBeenCalledTimes(1);
		const [url, init] = stub.mock.calls[0]!;
		const target = new URL(String(url));
		expect(target.origin).toBe('https://api.ouraring.com');
		expect(target.pathname).toBe(
			'/v2/' + route.path.replace(/\{[^}]+\}/, 'example-id'),
		);
		expect(init?.method).toBe(route.method);
		const headers = new Headers(init?.headers);
		if (isApp) {
			expect(headers.has('authorization')).toBe(false);
			expect(headers.get('x-client-id')).toBe(credentials.client_id);
			expect(headers.get('x-client-secret')).toBe(credentials.client_secret);
			if ('verification_token' in input)
				expect(JSON.parse(String(init?.body))).toEqual(subscription);
			else expect(init?.body == null).toBe(true);
		} else {
			expect(headers.has('x-client-secret')).toBe(false);
			expect(headers.get('authorization')).toBe('Bearer sample-user');
		}
		const expectedQuery =
			route.method === 'GET' && !input.document_id && !isApp
				? Object.fromEntries(
						Object.entries(input).map(([k, v]) => [k, String(v)]),
					)
				: {};
		expect(Object.fromEntries(target.searchParams)).toEqual(expectedQuery);
	},
);

it('prevents account credentials from managing app-wide subscriptions', async () => {
	const ordinary = oura<OuraPluginOptions>({ authType: 'oauth_2' });
	const local = context('subscriptions.list');
	await expect(
		app.keyBuilder!(
			{
				...local,
				hub: {
					apiUrl: 'https://hub.example',
					projectApiKey: 'test-project',
					signingSecret: 'test-signing',
				},
			},
			'endpoint',
		),
	).resolves.toBe(JSON.stringify(credentials));
	await expect(
		ordinary.keyBuilder!(context('subscriptions.list'), 'endpoint'),
	).rejects.toThrow();
	await expect(
		app.keyBuilder!(context('subscriptions.create', 'customer'), 'endpoint'),
	).rejects.toThrow();
	expect(
		operations['subscriptions.create'].input.safeParse({
			...subscription,
			callback_url: 'http://example.com',
		}).success,
	).toBe(false);
	expect(
		operations['workout.get'].input.safeParse({
			document_id: '../personal_info',
		}).success,
	).toBe(false);
	expect(
		operations['heartRate.list'].input.safeParse({ start_date: '2026-01-01' })
			.success,
	).toBe(false);
});

it('keeps submitted tokens and provider echoes out of subscription errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ detail: 'sensitive-value' }, { status: 422 }),
		);
	const key = await app.keyBuilder!(
		context('subscriptions.create'),
		'endpoint',
	);
	// The HTTP client can reject with a network error or an API error.
	const err = await app
		.endpoints!.subscriptions.create({ key } as OuraContext, {
			...subscription,
			event_type: 'update',
			data_type: 'daily_sleep',
			verification_token: 'sensitive-value',
		})
		.catch((error: unknown) => error);
	expect(err).toMatchObject({ status: 422 });
	expect(JSON.stringify(err)).not.toContain('sensitive-value');
});

it('validates the published input example for each endpoint', () => {
	// Examples come from YAML and have no trusted shape before schema validation.
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<string, { args: unknown }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(
		Object.keys(operations).sort(),
	);
	for (const [name, route] of Object.entries(operations)) {
		expect(route.input.safeParse(docs.apiExamples[name]?.args).success).toBe(
			true,
		);
	}
});

it('accepts a valid single document and rejects a malformed subscription response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 'example-id', day: '2026-01-01' }),
		)
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await expect(
		app.endpoints!.dailyStress.get({ key: 'token' } as OuraContext, {
			document_id: 'example-id',
		}),
	).resolves.toEqual({ id: 'example-id', day: '2026-01-01' });
	const key = await app.keyBuilder!(context('subscriptions.list'), 'endpoint');
	await expect(
		app.endpoints!.subscriptions.list({ key } as OuraContext, {}),
	).rejects.toMatchObject({ name: 'ZodError' });
});

it('honors Retry-After in the HTTP client without another outer retry loop', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({}, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(
		app.endpoints!.dailyStress.get({ key: 'token' } as OuraContext, {
			document_id: 'example-id',
		}),
	).rejects.toMatchObject({ status: 429 });
	expect(send).toHaveBeenCalledTimes(4);
});
