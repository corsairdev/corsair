// Literal requests and answers for Polar's API 2026-10: routes, bodies and error shapes from the
// reference pages and the OpenAPI spec (polar.sh/docs/api-reference/2026-10, fetched 2026-12-09).
// Build-only: nothing here was checked against a live account.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createPolarOperation } from './endpoints';
import { polarEndpointMeta } from './endpoints/catalog';
import type {
	PolarEmptyAnswer,
	PolarOperationOutputs,
} from './endpoints/operation-types';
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
const JOHN = {
	id: CUSTOMER,
	created_at: '2026-11-02T09:14:00Z',
	modified_at: null,
	metadata: { plan_source: 'signup-form' },
	external_id: 'usr_8f14e45f',
	email: 'customer@example.com',
	email_verified: true,
	type: 'individual',
	name: 'John Doe',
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
			items: [JOHN],
			pagination: { total_count: 31, max_page: 2 },
		};
		respond([200, page]);
		const result = await createPolarOperation('customers.list')(context(), {
			email: 'customer@example.com',
			page: 2,
			limit: 25,
		});
		const url = new URL(String(sent[0]?.url));
		expect(`${url.origin}${url.pathname}`).toBe(`${API}/customers/`);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			email: 'customer@example.com',
			page: '2',
			limit: '25',
		});
		expect(sent[0]?.method).toBe('GET');
		expect(result).toEqual(page);
	});

	it('sends the token and the API version on every call', async () => {
		respond([200, JOHN]);
		await createPolarOperation('customers.get')(context(), { id: CUSTOMER });
		expect(sent[0]?.url).toBe(`${API}/customers/${CUSTOMER}`);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('polar-version')).toBe('2026-10');
		expect(sent[0]?.headers.get('accept')).toBe('application/json');
	});

	it('sends an account stored as sandbox to sandbox-api.polar.sh', async () => {
		respond([200, JOHN]);
		await createPolarOperation('customers.get')(context('sandbox'), {
			id: CUSTOMER,
		});
		expect(sent[0]?.url).toBe(
			`https://sandbox-api.polar.sh/v1/customers/${CUSTOMER}`,
		);
	});

	// The checkout url embeds the client secret (buy.polar.sh/polar_c_<secret>): it is the page the
	// customer pays on, so it stays, and checkouts.create needs approval for that reason (Y28, Y33).
	it('creates a checkout with the exact body; drops client_secret and keeps the url that embeds it', async () => {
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
			customer_email: 'customer@example.com',
			external_customer_id: 'usr_8f14e45f',
			success_url:
				'https://app.example.com/billing/success?checkout_id={CHECKOUT_ID}',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/checkouts/`);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			products: [PRODUCT],
			customer_email: 'customer@example.com',
			external_customer_id: 'usr_8f14e45f',
			success_url:
				'https://app.example.com/billing/success?checkout_id={CHECKOUT_ID}',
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
						msg: 'value is not a valid email address: The part after the @-sign is a special-use or reserved name that cannot be used with email.',
						input: 'customer@example.invalid',
					},
				],
			},
		]);
		const error = (await createPolarOperation('checkouts.create')(context(), {
			products: [PRODUCT],
			customer_email: 'customer@example.invalid',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'Polar 422: customer_email: value is not a valid email address: The part after the @-sign is a special-use or reserved name that cannot be used with email.',
		);
		expect(JSON.stringify(error.body)).not.toContain('customer@example');
	});

	// Polar documents only the Retry-After header on a 429, no body.
	it('retries a 429 after its Retry-After, and fails at once past a minute', async () => {
		respond([429, undefined, { 'retry-after': '0' }], [200, JOHN]);
		await expect(
			createPolarOperation('customers.get')(context(), { id: CUSTOMER }),
		).resolves.toMatchObject({ id: CUSTOMER });
		expect(sent).toHaveLength(2);

		jest.restoreAllMocks();
		sent = [];
		respond([429, undefined, { 'retry-after': '120' }]);
		const error = (await createPolarOperation('customers.get')(context(), {
			id: CUSTOMER,
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(120_000);
		expect(sent).toHaveLength(1);
	});

	it('keeps the waits of one call under a minute in all (Y64)', async () => {
		jest.useFakeTimers();
		try {
			respond([429, undefined, { 'retry-after': '40' }]);
			const pending = createPolarOperation('customers.get')(context(), {
				id: CUSTOMER,
			}).catch((caught: unknown) => caught);
			await jest.advanceTimersByTimeAsync(40_000);
			const error = (await pending) as ApiError;
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(40_000);
			// One 40 s wait; a second would make 80 s.
			expect(sent).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it("leaves a webhook endpoint's signing secret out", async () => {
		respond([
			200,
			{
				id: '0c7e2a9d-4b1f-4e6c-8a3d-5f9b1e7c2a40',
				url: 'https://app.example.com/webhooks/polar',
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

	it('leaves the key string out of license key reads; only rotate returns one', async () => {
		const key = {
			id: 'b6e2f1a9-4c3d-4e5f-8a7b-0c1d2e3f4a55',
			organization_id: ORG,
			customer_id: CUSTOMER,
			benefit_id: '7b1f4f38-6a3c-4f0d-a5f6-3c2b2d8a9e10',
			key: 'PRO-5C1B8F2E-9A4D-4E7B-B3C6-0D8F1A2E4B9C',
			display_key: '****-4B9C',
			status: 'granted',
			limit_activations: 3,
			usage: 0,
			validations: 4,
		};
		const rotated = {
			...key,
			key: 'PRO-0A7D3C1E-6B2F-4D8A-9E5C-1F4B7D2A8C6E',
			display_key: '****-8C6E',
		};
		respond(
			[200, { items: [key], pagination: { total_count: 1, max_page: 1 } }],
			[200, { ...key, activations: [] }],
			[200, rotated],
		);
		const list = await createPolarOperation('licenseKeys.list')(context(), {});
		expect(JSON.stringify(list)).not.toContain('5C1B8F2E');
		expect(list).toMatchObject({ items: [{ display_key: '****-4B9C' }] });
		const one = await createPolarOperation('licenseKeys.get')(context(), {
			id: key.id,
		});
		expect(one).not.toHaveProperty('key');
		expect(one).toMatchObject({ display_key: '****-4B9C' });
		const fresh = await createPolarOperation('licenseKeys.rotate')(context(), {
			id: key.id,
		});
		expect(fresh).toMatchObject({ key: rotated.key });
		expect(sent.map((call) => call.url)).toEqual([
			`${API}/license-keys/`,
			`${API}/license-keys/${key.id}`,
			`${API}/license-keys/${key.id}/rotate`,
		]);
	});

	it("leaves a license key grant's user_provided_key out of grants and customer state (Y27)", async () => {
		const grant = {
			id: '4e6a8c0e-2b4d-4f6a-8c0e-2b4d6f8a0c12',
			customer_id: CUSTOMER,
			benefit_id: '7b1f4f38-6a3c-4f0d-a5f6-3c2b2d8a9e10',
			is_granted: true,
			properties: {
				user_provided_key: 'PRO-5C1B8F2E-9A4D-4E7B-B3C6-0D8F1A2E4B9C',
				license_key_id: 'b6e2f1a9-4c3d-4e5f-8a7b-0c1d2e3f4a55',
				display_key: '****-4B9C',
			},
		};
		respond(
			[200, { items: [grant], pagination: { total_count: 1, max_page: 1 } }],
			[
				200,
				{
					...JOHN,
					granted_benefits: [{ ...grant, benefit_type: 'license_keys' }],
				},
			],
		);
		const grants = await createPolarOperation('benefitGrants.list')(
			context(),
			{},
		);
		const state = await createPolarOperation('customers.getState')(context(), {
			id: CUSTOMER,
		});
		for (const answer of [grants, state]) {
			expect(JSON.stringify(answer)).not.toContain('5C1B8F2E');
			expect(JSON.stringify(answer)).toContain('****-4B9C');
		}
	});

	it('returns only the host of every webhook endpoint url (X80, Y27)', async () => {
		const endpoint = {
			id: '0c7e2a9d-4b1f-4e6c-8a3d-5f9b1e7c2a40',
			organization_id: ORG,
			events: ['order.paid'],
			enabled: true,
		};
		respond([
			200,
			{
				items: [
					{
						...endpoint,
						format: 'slack',
						url: 'https://hooks.slack.com/services/T0001/B0002/XXXXXXXXXXXXXXXXXXXXXXXX',
					},
					{
						...endpoint,
						format: 'raw',
						url: 'https://app.example.com/webhooks/polar?token=f3a9c1',
					},
				],
				pagination: { total_count: 2, max_page: 1 },
			},
		]);
		const result = await createPolarOperation('webhookEndpoints.list')(
			context(),
			{},
		);
		expect(JSON.stringify(result)).not.toContain('XXXXXXXX');
		expect(JSON.stringify(result)).not.toContain('f3a9c1');
		expect(result).toMatchObject({
			items: [
				{ format: 'slack', url: 'https://hooks.slack.com/…' },
				{ format: 'raw', url: 'https://app.example.com/…' },
			],
		});
	});

	it('refuses an unknown key inside a request object before sending (Y36)', async () => {
		respond([201, JOHN]);
		await expect(
			createPolarOperation('customers.create')(context(), {
				email: 'customer@example.com',
				billing_address: {
					country: 'US',
					postal_code: '94105',
					vat_number: 'DE123',
				},
			} as never),
		).rejects.toThrow(
			// Y47: the object's own fields are named, never the key that was sent.
			/^Invalid input for polar customers\.create: billing_address: 1 unknown field; this object takes line1, line2, postal_code, city, state, country$/,
		);
		expect(sent).toHaveLength(0);
	});

	it("keeps zod's reason for a wrong input type, without the value (Y47)", async () => {
		respond([200, JOHN]);
		const error = await createPolarOperation('customers.list')(context(), {
			limit: 'twenty-five',
		} as never).catch((caught: unknown) => caught);
		expect(String(error)).toContain(
			'Invalid input for polar customers.list: limit: Invalid input: expected number, received string',
		);
		expect(String(error)).not.toContain('twenty-five');
		expect(sent).toHaveLength(0);
	});

	it('checks benefit properties against the member its type names', async () => {
		respond([201, { id: PRODUCT }]);
		const error = await createPolarOperation('benefits.create')(context(), {
			type: 'custom',
			description: 'Priority support',
			properties: { ntoe: 'Reply within a day' },
		} as never).catch((caught: unknown) => caught);
		expect(String(error)).toMatch(
			/^Error: Invalid input for polar benefits\.create: properties: 1 unknown field; this object takes /,
		);
		// Y47: the key that was sent is never named.
		expect(String(error)).not.toContain('ntoe');
		expect(sent).toHaveLength(0);
		// A feature flag takes any keys: the same object is sent as is.
		await createPolarOperation('benefits.create')(context(), {
			type: 'feature_flag',
			description: 'Beta dashboard',
			properties: { ntoe: 'Reply within a day' },
		}).catch(() => undefined);
		expect(sent).toHaveLength(1);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			type: 'feature_flag',
			description: 'Beta dashboard',
			properties: { ntoe: 'Reply within a day' },
		});
	});

	it('checks the extra values of event metadata next to _cost and _llm', async () => {
		respond([200, { inserted: 1, duplicates: 0 }]);
		await expect(
			createPolarOperation('events.ingest')(context(), {
				events: [
					{
						name: 'tokens.used',
						external_customer_id: 'usr_8f14e45f',
						metadata: { units: { count: 2 } },
					},
				],
			} as never),
		).rejects.toThrow(
			// The two event shapes are a union: zod names the event, not the field.
			/^Invalid input for polar events\.ingest: events\.0\.metadata\.<key>: Invalid input$/,
		);
		expect(sent).toHaveLength(0);
		// Typed without a cast: scalar keys sit next to the named ones.
		await createPolarOperation('events.ingest')(context(), {
			events: [
				{
					name: 'tokens.used',
					external_customer_id: 'usr_8f14e45f',
					metadata: { model: 'example-large', tokens: 812, cached: false },
				},
			],
		});
		expect(sent).toHaveLength(1);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			events: [
				{
					name: 'tokens.used',
					external_customer_id: 'usr_8f14e45f',
					metadata: { model: 'example-large', tokens: 812, cached: false },
				},
			],
		});
	});

	it('refuses a 2xx that is not JSON on a JSON read; a write that landed hands it back (Y90)', async () => {
		const ORDER = '6f1c3b0e-4a8d-4c3e-9b1a-2f0e7d5c8a14';
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('Service unavailable', {
					status: 200,
					headers: { 'content-type': 'text/plain' },
				}),
			)
			.mockResolvedValueOnce(
				new Response('Service unavailable', {
					status: 202,
					headers: { 'content-type': 'text/plain' },
				}),
			)
			.mockResolvedValueOnce(
				new Response('null', {
					status: 202,
					headers: { 'content-type': 'application/json' },
				}),
			);
		await expect(
			createPolarOperation('orders.get')(context(), { id: ORDER }),
		).rejects.toThrow('Polar orders.get answered without a valid JSON body');
		// The invoice is being made once Polar answers 202: an error here would
		// invite the agent to ask again.
		await expect(
			createPolarOperation('orders.generateInvoice')(context(), { id: ORDER }),
		).resolves.toBe('Service unavailable');
		await expect(
			createPolarOperation('orders.generateInvoice')(context(), { id: ORDER }),
		).resolves.toBeNull();
	});

	it('checks a system event as the system event it names; user events keep any name', async () => {
		const event = {
			id: 'e7b0a8f2-5d3c-4b1e-9a6f-0c2d4e8f1a3b',
			timestamp: '2026-11-02T09:20:00Z',
			organization_id: ORG,
			customer_id: CUSTOMER,
			customer: null,
			external_customer_id: 'usr_8f14e45f',
			label: 'Order paid',
			source: 'system',
			name: 'order.paid',
			metadata: { order_id: PRODUCT, amount: 1900 },
		};
		respond(
			[200, { ...event, metadata: { order_id: PRODUCT, amount: 'nineteen' } }],
			[200, event],
			[200, { ...event, source: 'user', metadata: { amount: 'nineteen' } }],
		);
		await expect(
			createPolarOperation('events.get')(context(), { id: event.id }),
		).rejects.toThrow(
			/^Polar events\.get response did not match its documented schema/,
		);
		await expect(
			createPolarOperation('events.get')(context(), { id: event.id }),
		).resolves.toMatchObject({ source: 'system', metadata: { amount: 1900 } });
		await expect(
			createPolarOperation('events.get')(context(), { id: event.id }),
		).resolves.toMatchObject({
			source: 'user',
			metadata: { amount: 'nineteen' },
		});
	});

	it('types license key reads without the key string; rotate keeps it', () => {
		// An empty 2xx is a success on every route (Y105): the documented shape is the other branch.
		type Get = Exclude<
			PolarOperationOutputs['licenseKeys.get'],
			PolarEmptyAnswer
		>;
		type Item = NonNullable<
			Exclude<
				PolarOperationOutputs['licenseKeys.list'],
				PolarEmptyAnswer
			>['items']
		>[number];
		type Rotated = Exclude<
			PolarOperationOutputs['licenseKeys.rotate'],
			PolarEmptyAnswer
		>;
		const getHasKey: 'key' extends keyof Get ? true : false = false;
		const listHasKey: 'key' extends keyof Item ? true : false = false;
		const rotatedHasKey: 'key' extends keyof Rotated ? true : false = true;
		expect([getHasKey, listHasKey, rotatedHasKey]).toEqual([
			false,
			false,
			true,
		]);
		expect(polarEndpointMeta['licenseKeys.get'].description).not.toMatch(
			/\bkey,|, key\b/,
		);
	});

	it('rates the ops that hand out a credential, a payable link or an access change destructive', () => {
		const levels = Object.fromEntries(
			Object.entries(polarEndpointMeta).map(([id, meta]) => [
				id,
				meta.riskLevel,
			]),
		);
		for (const id of [
			'orders.getInvoice',
			'orders.getReceipt',
			'licenseKeys.rotate',
			'licenseKeys.activate',
			'licenseKeys.deactivate',
			'checkouts.create',
			'checkouts.update',
			'checkoutLinks.create',
			'checkoutLinks.update',
			'files.create',
			'organizations.update',
			'customers.update',
			'customers.updateByExternalId',
			'customerSessions.create',
			'webhookEvents.redeliver',
		]) {
			expect([id, levels[id]]).toEqual([id, 'destructive']);
		}
		for (const id of [
			'licenseKeys.list',
			'licenseKeys.get',
			'licenseKeys.getActivation',
			'benefitGrants.list',
			'customers.getState',
			'webhookEndpoints.get',
			'webhookDeliveries.list',
		]) {
			expect([id, levels[id]]).toEqual([id, 'read']);
		}
	});

	it('cleans client_secret out of delivered event payloads; the checkout url stays', async () => {
		const payload = JSON.stringify({
			type: 'checkout.created',
			data: {
				id: 'c1',
				client_secret: 'polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
				url: 'https://buy.polar.sh/polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
			},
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
		expect(result).toMatchObject({
			items: [
				{
					webhook_event: {
						payload: JSON.stringify({
							type: 'checkout.created',
							data: {
								id: 'c1',
								url: 'https://buy.polar.sh/polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
							},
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
			authParams: { sub_type: 'organization' },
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

	it("sends every operation with the connection's own token, an organization access token or an OAuth token (Y65)", async () => {
		const docs = require('./plugin-docs.yaml') as {
			// `unknown` because example args are free-form YAML values.
			apiExamples: Record<string, { args: Record<string, unknown> }>;
		};
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({
				url: String(input),
				method: String(init?.method ?? 'GET'),
				headers: new Headers(init?.headers),
				body: init?.body,
			});
			return new Response(JSON.stringify({}), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			});
		});
		// Every credential kind is stored: an organization access token, the
		// OAuth app and an unexpired OAuth token, and a webhook secret.
		const keys = {
			get_api_key: async () => 'polar_oat_stored_41d0',
			get_integration_credentials: async () => ({
				client_id: 'polar_ci_7f2c',
				client_secret: 'polar_cs_9d4e',
			}),
			get_access_token: async () => 'polar_at_u_fresh',
			get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
			get_refresh_token: async () => 'polar_rt_u_fresh',
			get_webhook_signature: async () => 'whsec_stored',
			get_environment: async () => null,
		};
		const keyBuilder = polar().keyBuilder as unknown as KeyBuilder;
		const wrong: string[] = [];
		for (const id of Object.keys(docs.apiExamples)) {
			for (const [authType, token] of [
				['api_key', 'polar_oat_stored_41d0'],
				['oauth_2', 'polar_at_u_fresh'],
			] as const) {
				sent = [];
				const key = await keyBuilder(
					{ authType, tenantId: 'harbor', keys },
					'endpoint',
				);
				await createPolarOperation(
					id as Parameters<typeof createPolarOperation>[0],
				)(
					{
						key,
						options: {},
						keys,
						db: {},
						$getAccountId: async () => '',
						// `unknown` because a test context fills only the fields the endpoints read.
					} as unknown as PolarContext,
					docs.apiExamples[id]?.args as never,
				).catch(() => undefined);
				const headers = sent[0]?.headers;
				const credentials = [...(headers?.keys() ?? [])].filter((name) =>
					/auth|token|key|cookie|secret/i.test(name),
				);
				if (
					key !== token ||
					sent.length !== 1 ||
					headers?.get('authorization') !== `Bearer ${token}` ||
					credentials.join() !== 'authorization'
				) {
					wrong.push(`${id} (${authType})`);
				}
			}
		}
		expect(wrong).toEqual([]);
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

describe('review 6 rules (Y103, Y105, Y110, Y112)', () => {
	const ENDPOINT = '0c7e2a9d-4b1f-4e6c-8a3d-5f9b1e7c2a40';
	const ORDER = '6f1c3b0e-4a8d-4c3e-9b1a-2f0e7d5c8a14';
	// `unknown` because each case answers its own JSON body.
	const json = (status: number, body: unknown) =>
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});

	it("refuses inputs that break the spec's format before sending (Y103)", async () => {
		respond([200, {}]);
		const refused = async (id: string, input: Record<string, unknown>) =>
			createPolarOperation(id as Parameters<typeof createPolarOperation>[0])(
				context(),
				input as never,
			).catch((caught: unknown) => (caught as Error).message);
		expect(
			await refused('metrics.get', {
				start_date: 'yesterday',
				end_date: '2026-02-30',
				interval: 'day',
			}),
		).toMatch(
			/start_date: Invalid date: expected YYYY-MM-DD.*end_date: Invalid date/s,
		);
		expect(
			await refused('meters.getQuantities', {
				id: '42',
				start_timestamp: '2026-12-01T00:00:00Z',
				end_timestamp: 'now',
				interval: 'day',
			}),
		).toMatch(/id: Invalid UUID.*end_timestamp: Invalid date-time/s);
		expect(
			await refused('customers.create', { email: 'john.doe at example.com' }),
		).toMatch(/email: Invalid email address/);
		expect(sent).toEqual([]);
	});

	it('sends a two-value list filter as repeated keys, the form FastAPI reads (Y112)', async () => {
		const OTHER = '7a0d5e3c-2b9f-4c1a-8e6d-3f4b2a1c9e07';
		respond([200, { items: [], pagination: { total_count: 0, max_page: 0 } }]);
		await createPolarOperation('customers.list')(context(), {
			organization_id: [ORG, OTHER],
		});
		expect(sent[0]?.url).toBe(
			`${API}/customers/?organization_id=${ORG}&organization_id=${OTHER}`,
		);
	});

	it('returns { success: true } for an empty 2xx on reads and writes (Y105)', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(
				new Response(' \n', {
					status: 200,
					headers: { 'content-type': 'application/json' },
				}),
			)
			.mockResolvedValueOnce(new Response(null, { status: 201 }))
			.mockResolvedValueOnce(new Response(null, { status: 202 }));
		await expect(
			createPolarOperation('customers.get')(context(), { id: CUSTOMER }),
		).resolves.toEqual({ success: true });
		await expect(
			createPolarOperation('customers.list')(context(), {}),
		).resolves.toEqual({ success: true });
		await expect(
			createPolarOperation('customers.create')(context(), {
				email: 'customer@example.com',
			}),
		).resolves.toEqual({ success: true });
		await expect(
			createPolarOperation('orders.generateInvoice')(context(), { id: ORDER }),
		).resolves.toEqual({ success: true });
	});

	it('masks the body of a delete that answers with one, and a landed write of an unexpected shape (Y110)', async () => {
		const leaked = {
			id: ENDPOINT,
			url: 'https://hooks.slack.com/services/T0/B0/SECRETPATH',
			secret: 'whsec_LEAK',
			format: 'slack',
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(json(200, leaked))
			.mockResolvedValueOnce(json(200, { ...leaked, events: 'order.paid' }));
		const deleted = await createPolarOperation('webhookEndpoints.delete')(
			context(),
			{ id: ENDPOINT },
		);
		expect(deleted).toEqual({
			success: true,
			body: { id: ENDPOINT, url: 'https://hooks.slack.com/…', format: 'slack' },
		});
		// `events` is a list in Polar's schema: this answer doesn't parse, and
		// the write landed, so it comes back as it came, masked first.
		const updated = await createPolarOperation('webhookEndpoints.update')(
			context(),
			{ id: ENDPOINT, enabled: false },
		);
		expect(updated).toEqual({
			id: ENDPOINT,
			url: 'https://hooks.slack.com/…',
			format: 'slack',
			events: 'order.paid',
		});
	});
});

describe('CodeRabbit round on 5245cab25', () => {
	it('checks an explicit null against the member its type names', async () => {
		respond([201, JOHN]);
		await expect(
			createPolarOperation('customers.create')(context(), {
				type: 'individual',
				email: null,
			} as never),
		).rejects.toThrow(
			'Invalid input for polar customers.create: email: Invalid input: expected string, received null (for type individual)',
		);
		expect(sent).toEqual([]);
		// A team customer may leave its email null when the owner has one.
		await createPolarOperation('customers.create')(context(), {
			type: 'team',
			email: null,
			name: 'Northwind Outdoor',
			owner: { email: 'owner@example.com', name: 'Jane Doe' },
		});
		expect(sent).toHaveLength(1);
		expect(JSON.parse(String(sent[0]?.body))).toMatchObject({
			type: 'team',
			email: null,
		});
	});

	it('hands back a landed write whose body is not JSON and logs it as unexpected', async () => {
		const logged: unknown[] = [];
		const ctx = {
			...context(),
			database: {
				db: {
					insertInto: () => ({
						values: (row: { payload: unknown }) => {
							logged.push(row.payload);
							return { execute: async () => undefined };
						},
					}),
				},
			},
			// `unknown` because the test database fills only the insert the log makes.
		} as unknown as PolarContext;
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('{"status": "queued"', {
				status: 202,
				headers: { 'content-type': 'application/json' },
			}),
		);
		const invoice = await createPolarOperation('orders.generateInvoice')(ctx, {
			id: '3e2a6b0c-91b4-4f53-8f8e-0f2c1b6d7a41',
		});
		expect(invoice).toBe('{"status": "queued"');
		expect(logged).toEqual([
			{ operationId: 'orders.generateInvoice', unexpectedAnswer: true },
		]);
	});
});
