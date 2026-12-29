import { WebhookSubscribeError } from 'corsair/core';
import { makePolarRequest } from '../client';
import { POLAR_WEBHOOK_EVENTS, polarWebhookContract } from './index';

const TARGET = 'https://hub.example/wh/polar/sub1';
const ID = '11111111-1111-4111-8111-111111111111';
const request = { target: TARGET, secret: 'hub-secret', resource: '' };

const ctx = (
	authType: 'api_key' | 'oauth_2' | 'managed' = 'api_key',
	organization: string | null = 'org-1',
) =>
	({
		key: 'polar_oat_test',
		authType,
		options: {},
		keys: {
			get_environment: async () => null,
			get_organization_id: async () => organization,
		},
	}) as never;

// unknown in this file: the JSON sent and answered differs with every call, and a catch can hold anything.
type Call = { method: string; url: string; body?: unknown };
let calls: Call[];

function respond(
	...answers: Array<[number, unknown] | ((c: Call) => [number, unknown])>
) {
	calls = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const call: Call = {
			method: init?.method ?? 'GET',
			url: String(input),
			body: init?.body ? JSON.parse(String(init.body)) : undefined,
		};
		calls.push(call);
		const next = answers.shift();
		if (!next) throw new Error(`unexpected call ${call.method} ${call.url}`);
		const [status, body] = typeof next === 'function' ? next(call) : next;
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

const endpoint = (over: Record<string, unknown> = {}) => ({
	id: ID,
	url: TARGET,
	format: 'raw',
	enabled: true,
	events: [...new Set(Object.values(POLAR_WEBHOOK_EVENTS))],
	secret: 'polar-made',
	...over,
});

afterEach(() => jest.restoreAllMocks());

describe('polar subscribe', () => {
	it('creates an endpoint for every event the plugin handles and returns the vendor secret', async () => {
		respond(
			[200, { items: [], pagination: { max_page: 1 } }],
			[201, endpoint()],
		);
		const out = await polarWebhookContract.subscribe!(ctx(), request);
		expect(out).toEqual({ vendorId: ID, secret: 'polar-made' });
		expect(calls[1]).toMatchObject({ method: 'POST' });
		expect(calls[1]?.body).toEqual({
			url: TARGET,
			format: 'raw',
			events: [...new Set(Object.values(POLAR_WEBHOOK_EVENTS))],
		});
	});

	it('sends organization_id only for oauth_2 accounts', async () => {
		respond(
			[200, { items: [], pagination: { max_page: 1 } }],
			[201, endpoint()],
		);
		await polarWebhookContract.subscribe!(ctx('oauth_2'), request);
		expect(calls[1]?.body).toMatchObject({ organization_id: 'org-1' });
	});

	it.each(['oauth_2', 'managed'] as const)(
		'asks Polar for the organization when a signed-in account has none saved (%s)',
		async (authType) => {
			respond(
				[200, { items: [], pagination: { max_page: 1 } }],
				[200, { items: [{ id: 'org-2' }] }],
				[201, endpoint()],
			);
			await polarWebhookContract.subscribe!(ctx(authType, null), request);
			expect(calls[1]?.url).toContain('/organizations/');
			expect(calls[2]?.body).toMatchObject({ organization_id: 'org-2' });
		},
	);

	it.each([[[]], [[{ id: 'org-2' }, { id: 'org-3' }]]])(
		'makes nothing when the sign-in does not have exactly one organization',
		async (items) => {
			respond(
				[200, { items: [], pagination: { max_page: 1 } }],
				[200, { items }],
			);
			await expect(
				polarWebhookContract.subscribe!(ctx('oauth_2', null), request),
			).rejects.toThrow('exactly one');
			expect(calls.map((c) => c.method)).toEqual(['GET', 'GET']);
		},
	);

	it('names the permission it lacks for that', async () => {
		respond([200, { items: [], pagination: { max_page: 1 } }], [403, {}]);
		await expect(
			polarWebhookContract.subscribe!(ctx('oauth_2', null), request),
		).rejects.toMatchObject({
			code: 'missing_scope',
			scope: 'organizations:read',
		});
	});

	it('lists every page and adopts an endpoint with the same url, with its secret', async () => {
		respond(
			[
				200,
				{
					items: [endpoint({ url: 'https://x/other' })],
					pagination: { max_page: 2 },
				},
			],
			[200, { items: [endpoint()], pagination: { max_page: 2 } }],
		);
		const out = await polarWebhookContract.subscribe!(ctx(), request);
		expect(out).toEqual({ vendorId: ID, secret: 'polar-made' });
		expect(calls.map((c) => c.method)).toEqual(['GET', 'GET']);
		expect(calls[0]?.url).toContain('limit=100');
	});

	it('does not make a second endpoint when the list cannot be read', async () => {
		respond([200, { detail: 'x' }]);
		await expect(
			polarWebhookContract.subscribe!(ctx(), request),
		).rejects.toThrow('list of webhook endpoints');
		expect(calls).toHaveLength(1);
	});

	it('repairs a disabled or incomplete endpoint it adopts, as raw', async () => {
		respond(
			[
				200,
				{
					items: [endpoint({ enabled: false, format: 'slack', events: ['x'] })],
					pagination: { max_page: 1 },
				},
			],
			[200, endpoint()],
		);
		const out = await polarWebhookContract.subscribe!(ctx(), request);
		expect(out).toEqual({ vendorId: ID, secret: 'polar-made' });
		expect(calls.map((c) => c.method)).toEqual(['GET', 'PATCH']);
		expect(calls[1]?.body).toMatchObject({ enabled: true, format: 'raw' });
	});

	it('renews an endpoint whose format is not raw', async () => {
		respond([200, endpoint({ format: 'discord' })], [200, endpoint()]);
		await polarWebhookContract.subscribe!(ctx(), {
			...request,
			current: { vendorId: ID },
		});
		expect(calls[1]?.body).toMatchObject({ format: 'raw' });
	});

	it('re-creates when the current endpoint is gone (404)', async () => {
		respond(
			[404, { error: 'ResourceNotFound', detail: 'x' }],
			[200, { items: [], pagination: { max_page: 1 } }],
			[201, endpoint({ id: 'new' })],
		);
		const out = await polarWebhookContract.subscribe!(ctx(), {
			...request,
			current: { vendorId: ID },
		});
		expect(out).toEqual({ vendorId: 'new', secret: 'polar-made' });
	});

	it('picks up a secret that was reset in Polar when it renews', async () => {
		respond([200, endpoint({ secret: 'reset-in-polar' })]);
		const out = await polarWebhookContract.subscribe!(ctx(), {
			...request,
			current: { vendorId: ID },
		});
		expect(out).toEqual({ vendorId: ID, secret: 'reset-in-polar' });
		expect(calls).toHaveLength(1);
	});

	it.each([
		['made', [[201, endpoint({ secret: 42 })]]],
		['renewed', [[200, endpoint({ secret: undefined })]]],
	] as const)(
		'refuses a %s endpoint without a usable secret',
		async (how, [answer]) => {
			const list: [number, unknown] = [200, { items: [] }];
			respond(...(how === 'made' ? [list] : []), [answer[0], answer[1]]);
			await expect(
				polarWebhookContract.subscribe!(ctx(), {
					...request,
					...(how === 'renewed' && { current: { vendorId: ID } }),
				}),
			).rejects.toThrow('Polar did not return the');
		},
	);

	it('patches a disabled endpoint when it renews, and returns the secret it has after that', async () => {
		respond(
			[200, endpoint({ enabled: false, secret: 'before' })],
			[200, endpoint()],
		);
		const out = await polarWebhookContract.subscribe!(ctx(), {
			...request,
			current: { vendorId: ID },
		});
		expect(out).toEqual({ vendorId: ID, secret: 'polar-made' });
		expect(calls[1]).toMatchObject({ method: 'PATCH' });
		expect(calls[1]?.body).toMatchObject({ url: TARGET, enabled: true });
	});

	it('maps 403 to missing_scope webhooks:write', async () => {
		respond([403, { error: 'NotPermitted', detail: 'no' }]);
		const error = await polarWebhookContract.subscribe!(ctx(), request).catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(WebhookSubscribeError);
		expect(error).toMatchObject({
			code: 'missing_scope',
			scope: 'webhooks:write',
		});
	});

	it('does not call a 401 a missing permission', async () => {
		respond([401, { error: 'Unauthorized', detail: 'no' }]);
		const error = await polarWebhookContract.subscribe!(ctx(), request).catch(
			(e: unknown) => e,
		);
		expect(error).toBeDefined();
		expect(error).not.toBeInstanceOf(WebhookSubscribeError);
	});

	it('unsubscribe deletes, and a 404 passes', async () => {
		respond([404, { error: 'ResourceNotFound', detail: 'x' }]);
		await expect(
			polarWebhookContract.unsubscribe!(ctx(), { vendorId: ID, resource: '' }),
		).resolves.toBeUndefined();
		expect(calls[0]).toMatchObject({ method: 'DELETE' });
	});

	it('unsubscribe throws other errors', async () => {
		respond([500, { error: 'x' }]);
		await expect(
			polarWebhookContract.unsubscribe!(ctx(), { vendorId: ID, resource: '' }),
		).rejects.toBeDefined();
	});

	it('the agent-facing request still strips the secret', async () => {
		respond([200, endpoint()]);
		const out = (await makePolarRequest(ctx(), {
			method: 'GET',
			path: '/webhooks/endpoints/{id}',
			pathParameters: { id: ID },
		})) as Record<string, unknown>;
		expect(out.secret).toBeUndefined();
		expect(out.url).not.toContain('/wh/polar');
	});
});
