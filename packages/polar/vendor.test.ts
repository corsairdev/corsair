// Literal requests and answers for Polar's API 2026-10: routes, bodies and error shapes from the
// reference pages and the OpenAPI spec (polar.sh/docs/api-reference/2026-10, fetched 2026-12-09).
// Build-only: nothing here was checked against a live account.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createPolarOperation } from './endpoints';
import { polarEndpointMeta } from './endpoints/catalog';
import type { PolarContext } from './index';
import { POLAR_DEFAULT_SCOPES, polar } from './index';

const KEY = 'polar_oat_test_7c2e9b41d0';
const API = 'https://api.polar.sh/v1';
const CUSTOMER = '992fae2a-2a17-4b7a-8d9e-e287cf90131b';
const PRODUCT = 'd8dd2de1-21b7-4a41-8bc3-ce909c0cfe23';
const ORG = '1dbfc517-0bbf-4301-9ba8-555ca42b9737';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(environment?: string): PolarContext {
	return {
		key: KEY,
		options: {},
		keys: { get_environment: async () => environment ?? null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PolarContext;
}

function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const [status, body, headers] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		if (body === undefined) return new Response(null, { status, headers });
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// The customer object on the Get Customer page, trimmed to the fields the tests read.
const DANA = {
	id: CUSTOMER,
	created_at: '2026-11-02T09:14:00Z',
	modified_at: null,
	metadata: { plan_source: 'signup-form' },
	external_id: 'usr_8f14e45f',
	email: 'dana.reyes@lumenlabs.dev',
	email_verified: true,
	type: 'individual',
	name: 'Dana Reyes',
	billing_address: { country: 'US', postal_code: '94105' },
	tax_id: null,
	organization_id: ORG,
	deleted_at: null,
	avatar_url:
		'https://www.gravatar.com/avatar/0bc83cb571cd1c50ba6f3e8a78ef1346',
};

describe('Polar API', () => {
	it('lists customers one page at a time', async () => {
		const page = {
			items: [DANA],
			pagination: { total_count: 31, max_page: 2 },
		};
		respond([200, page]);
		const result = await createPolarOperation('customers.list')(context(), {
			email: 'dana.reyes@lumenlabs.dev',
			page: 2,
			limit: 25,
		});
		const url = new URL(String(sent[0]?.url));
		expect(`${url.origin}${url.pathname}`).toBe(`${API}/customers/`);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			email: 'dana.reyes@lumenlabs.dev',
			page: '2',
			limit: '25',
		});
		expect(sent[0]?.method).toBe('GET');
		expect(result).toEqual(page);
	});

	it('sends the token and the API version on every call', async () => {
		respond([200, DANA]);
		await createPolarOperation('customers.get')(context(), { id: CUSTOMER });
		expect(sent[0]?.url).toBe(`${API}/customers/${CUSTOMER}`);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('polar-version')).toBe('2026-10');
		expect(sent[0]?.headers.get('accept')).toBe('application/json');
	});

	it('sends an account stored as sandbox to sandbox-api.polar.sh', async () => {
		respond([200, DANA]);
		await createPolarOperation('customers.get')(context('sandbox'), {
			id: CUSTOMER,
		});
		expect(sent[0]?.url).toBe(
			`https://sandbox-api.polar.sh/v1/customers/${CUSTOMER}`,
		);
	});

	it('creates a checkout with the exact body and leaves its client secret out', async () => {
		respond([
			201,
			{
				id: '5d1e8f3a-7c2b-4e9d-a6f0-3b8c1d4e7f20',
				status: 'open',
				client_secret: 'polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
				url: 'https://buy.polar.sh/polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
				expires_at: '2026-12-09T23:00:00Z',
				organization_id: ORG,
				product_id: PRODUCT,
			},
		]);
		const result = await createPolarOperation('checkouts.create')(context(), {
			products: [PRODUCT],
			customer_email: 'dana.reyes@lumenlabs.dev',
			external_customer_id: 'usr_8f14e45f',
			success_url:
				'https://app.lumenlabs.dev/billing/success?checkout_id={CHECKOUT_ID}',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/checkouts/`);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			products: [PRODUCT],
			customer_email: 'dana.reyes@lumenlabs.dev',
			external_customer_id: 'usr_8f14e45f',
			success_url:
				'https://app.lumenlabs.dev/billing/success?checkout_id={CHECKOUT_ID}',
		});
		expect(result).not.toHaveProperty('client_secret');
		expect(result).toMatchObject({
			status: 'open',
			url: 'https://buy.polar.sh/polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
		});
	});

	it('deletes a customer, anonymizing them when asked', async () => {
		respond([204, undefined]);
		await expect(
			createPolarOperation('customers.delete')(context(), {
				id: CUSTOMER,
				anonymize: true,
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(`${API}/customers/${CUSTOMER}?anonymize=true`);
		expect(sent[0]?.body).toBeUndefined();
	});

	it("keeps Polar's reason on a documented 404", async () => {
		respond([404, { error: 'ResourceNotFound', detail: 'Not found' }]);
		const error = await createPolarOperation('customers.get')(context(), {
			id: CUSTOMER,
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).toBe(
			'Polar 404: Not found (ResourceNotFound)',
		);
	});

	it('names the field of a 422 and drops the value Polar echoes back', async () => {
		respond([
			422,
			{
				detail: [
					{
						type: 'value_error',
						loc: ['body', 'customer_email'],
						msg: 'value is not a valid email address',
						input: 'dana.reyes@lumenlabs',
					},
				],
			},
		]);
		const error = (await createPolarOperation('checkouts.create')(context(), {
			products: [PRODUCT],
			customer_email: 'dana.reyes@lumenlabs',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'Polar 422: customer_email: value is not a valid email address',
		);
		expect(JSON.stringify(error.body)).not.toContain('dana.reyes');
	});

	it('retries a 429 after its Retry-After, and fails at once past a minute', async () => {
		respond(
			[429, { detail: 'Rate limit exceeded' }, { 'retry-after': '0' }],
			[200, DANA],
		);
		await expect(
			createPolarOperation('customers.get')(context(), { id: CUSTOMER }),
		).resolves.toMatchObject({ id: CUSTOMER });
		expect(sent).toHaveLength(2);

		jest.restoreAllMocks();
		sent = [];
		respond([429, { detail: 'Rate limit exceeded' }, { 'retry-after': '120' }]);
		const error = (await createPolarOperation('customers.get')(context(), {
			id: CUSTOMER,
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(120_000);
		expect(sent).toHaveLength(1);
	});

	it("leaves a webhook endpoint's signing secret out", async () => {
		respond([
			200,
			{
				id: '0c7e2a9d-4b1f-4e6c-8a3d-5f9b1e7c2a40',
				url: 'https://app.lumenlabs.dev/webhooks/polar',
				format: 'raw',
				secret: 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw',
				organization_id: ORG,
				events: ['order.paid'],
				enabled: true,
			},
		]);
		const result = await createPolarOperation('webhookEndpoints.get')(
			context(),
			{ id: '0c7e2a9d-4b1f-4e6c-8a3d-5f9b1e7c2a40' },
		);
		expect(result).not.toHaveProperty('secret');
		expect(result).toMatchObject({ events: ['order.paid'] });
	});

	it('lists license keys without the key string; licenseKeys.get returns it', async () => {
		const key = {
			id: 'b6e2f1a9-4c3d-4e5f-8a7b-0c1d2e3f4a55',
			organization_id: ORG,
			customer_id: CUSTOMER,
			benefit_id: '7b1f4f38-6a3c-4f0d-a5f6-3c2b2d8a9e10',
			key: 'LUMEN-5C1B8F2E-9A4D-4E7B-B3C6-0D8F1A2E4B9C',
			display_key: '****-4B9C',
			status: 'granted',
			limit_activations: 3,
			usage: 0,
			validations: 4,
		};
		respond(
			[200, { items: [key], pagination: { total_count: 1, max_page: 1 } }],
			[200, { ...key, activations: [] }],
		);
		const list = await createPolarOperation('licenseKeys.list')(context(), {});
		expect(JSON.stringify(list)).not.toContain('5C1B8F2E');
		expect(list).toMatchObject({ items: [{ display_key: '****-4B9C' }] });
		const one = await createPolarOperation('licenseKeys.get')(context(), {
			id: key.id,
		});
		expect(one).toMatchObject({ key: key.key, display_key: '****-4B9C' });
		expect(sent.map((call) => call.url)).toEqual([
			`${API}/license-keys/`,
			`${API}/license-keys/${key.id}`,
		]);
	});

	it('rates the reads that hand out a key or a presigned link destructive, and only those', () => {
		const levels = Object.fromEntries(
			Object.entries(polarEndpointMeta).map(([id, meta]) => [
				id,
				meta.riskLevel,
			]),
		);
		expect(levels['licenseKeys.get']).toBe('destructive');
		expect(levels['orders.getInvoice']).toBe('destructive');
		expect(levels['orders.getReceipt']).toBe('destructive');
		expect(levels['licenseKeys.list']).toBe('read');
		expect(levels['licenseKeys.getActivation']).toBe('read');
		expect(levels['webhookEndpoints.get']).toBe('read');
		expect(levels['webhookDeliveries.list']).toBe('read');
	});

	it('cleans checkout client secrets out of delivered event payloads', async () => {
		const payload = JSON.stringify({
			type: 'checkout.created',
			data: { id: 'c1', client_secret: 'polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ' },
		});
		respond([
			200,
			{
				items: [
					{
						id: 'd1',
						succeeded: true,
						http_code: 200,
						response: 'ok',
						webhook_event: { id: 'e1', type: 'checkout.created', payload },
					},
				],
				pagination: { total_count: 1, max_page: 1 },
			},
		]);
		const result = await createPolarOperation('webhookDeliveries.list')(
			context(),
			{},
		);
		expect(JSON.stringify(result)).not.toContain('polar_c_4kT9');
		expect(result).toMatchObject({
			items: [
				{
					webhook_event: {
						payload: JSON.stringify({
							type: 'checkout.created',
							data: { id: 'c1' },
						}),
					},
				},
			],
		});
	});
});

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

describe('credentials', () => {
	it('signs in at polar.sh, or sandbox.polar.sh with environment sandbox', () => {
		expect(polar().oauthConfig).toEqual({
			providerName: 'Polar',
			authUrl: 'https://polar.sh/oauth2/authorize',
			tokenUrl: 'https://api.polar.sh/v1/oauth2/token',
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [...POLAR_DEFAULT_SCOPES],
		});
		expect(polar({ environment: 'sandbox' }).oauthConfig).toMatchObject({
			authUrl: 'https://sandbox.polar.sh/oauth2/authorize',
			tokenUrl: 'https://sandbox-api.polar.sh/v1/oauth2/token',
		});
		expect(() =>
			polar({ environment: 'staging' as unknown as 'sandbox' }),
		).toThrow('"production" or "sandbox"');
	});

	it('refreshes an expired OAuth token and keeps the new refresh token', async () => {
		respond([
			200,
			{
				token_type: 'Bearer',
				access_token: 'polar_at_u_new',
				expires_in: 864000,
				refresh_token: 'polar_rt_u_new',
				scope: 'customers:read',
			},
		]);
		const stored = {
			set_access_token: jest.fn(async () => undefined),
			set_refresh_token: jest.fn(async () => undefined),
			set_expires_at: jest.fn(async () => undefined),
			set_scope: jest.fn(async () => undefined),
		};
		const keyBuilder = polar({ environment: 'sandbox' })
			.keyBuilder as unknown as KeyBuilder;
		await expect(
			keyBuilder(
				{
					authType: 'oauth_2',
					tenantId: 'harbor',
					keys: {
						get_integration_credentials: async () => ({
							client_id: 'polar_ci_7f2c',
							client_secret: 'polar_cs_9d4e',
						}),
						get_access_token: async () => 'polar_at_u_old',
						get_expires_at: async () => '1700000000',
						get_refresh_token: async () => 'polar_rt_u_old',
						...stored,
					},
				},
				'endpoint',
			),
		).resolves.toBe('polar_at_u_new');
		expect(sent[0]?.url).toBe('https://sandbox-api.polar.sh/v1/oauth2/token');
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('refresh_token')).toBe('polar_rt_u_old');
		expect(form.get('client_secret')).toBe('polar_cs_9d4e');
		expect(stored.set_refresh_token).toHaveBeenCalledWith('polar_rt_u_new');
	});

	it('reads the webhook secret from the option for the default tenant, stored for others', async () => {
		const keyBuilder = polar({ webhookSecret: ' whsec_option ' })
			.keyBuilder as unknown as KeyBuilder;
		const keys = { get_webhook_signature: async () => 'whsec_stored' };
		await expect(keyBuilder({ keys }, 'webhook')).resolves.toBe('whsec_option');
		await expect(
			keyBuilder({ tenantId: 'harbor', keys }, 'webhook'),
		).resolves.toBe('whsec_stored');
		await expect(
			keyBuilder(
				{
					tenantId: 'harbor',
					keys: { get_webhook_signature: async () => null },
				},
				'webhook',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
