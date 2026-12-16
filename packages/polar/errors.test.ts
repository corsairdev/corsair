// Polar's documented error bodies and what reaches the caller. Shapes from the OpenAPI 2026-10
// components (ResourceNotFound, NotPermitted, Unauthorized, ProductNotDeletable,
// AlreadyCanceledSubscription, PaymentFailed: `{ error, detail }`; HTTPValidationError:
// `{ detail: [{ loc, msg, type, input, ctx }] }`), detail texts from each route's documented
// response description. The token check answers OAuth-style `{ error, error_description }`: that
// body is the sandbox's answer to an expired token (review 2). Validation `msg` texts other than
// pydantic's own are illustrative. Build-only: no live account answered these.
import { ApiError } from 'corsair/http';
import {
	POLAR_API_BASE,
	POLAR_RATE_LIMIT_CONFIG,
	polarRetryWaitMs,
	withoutRequestData,
} from './client';
import { createPolarOperation } from './endpoints';
import type { PolarContext } from './index';

const KEY = 'polar_oat_test_7c2e9b41d0';
const CUSTOMER = '992fae2a-2a17-4b7a-8d9e-e287cf90131b';
const PRODUCT = 'd8dd2de1-21b7-4a41-8bc3-ce909c0cfe23';
const ORDER = '3e2a6b0c-91b4-4f53-8f8e-0f2c1b6d7a41';
const SUBSCRIPTION = 'e5149aae-e521-42b9-b24c-abb3d71eef2e';

const context = {
	key: KEY,
	options: {},
	keys: { get_environment: async () => null },
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as PolarContext;

// `unknown` because each case answers its own documented JSON body.
function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		}),
	);
}

afterEach(() => jest.restoreAllMocks());

// `unknown` because the inputs differ per operation.
async function failure(id: string, input: unknown): Promise<ApiError> {
	const error = await createPolarOperation(
		id as Parameters<typeof createPolarOperation>[0],
	)(context, input as never).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

describe("Polar's documented errors", () => {
	it.each([
		[
			'licenseKeys.list',
			{},
			401,
			{
				error: 'Unauthorized',
				detail: 'Not authorized to manage license key.',
			},
		],
		[
			'products.update',
			{ id: PRODUCT, name: 'Example CLI Pro' },
			403,
			{
				error: 'NotPermitted',
				detail: "You don't have the permission to update this product.",
			},
		],
		[
			'products.delete',
			{ id: PRODUCT },
			409,
			{
				error: 'ProductNotDeletable',
				detail: 'Product is in use and cannot be deleted.',
			},
		],
		[
			'subscriptions.revoke',
			{ id: SUBSCRIPTION },
			403,
			{
				error: 'AlreadyCanceledSubscription',
				detail: 'This subscription is already revoked.',
			},
		],
		[
			'orders.finalize',
			{ id: ORDER },
			402,
			{
				error: 'PaymentFailed',
				detail:
					"The charge failed, or requires customer authentication (e.g. a 3DS challenge) that can't be completed off-session.",
			},
		],
	])(
		'%s keeps the error type and detail of its documented error',
		async (id, input, status, body) => {
			answer(status, body);
			const error = await failure(id, input);
			expect(error.status).toBe(status);
			expect(error.message).toBe(
				`Polar ${status}: ${body.detail} (${body.error})`,
			);
			expect(error.body).toEqual(body);
		},
	);

	it('reads the OAuth-style answer to a bad token (error_description)', async () => {
		const body = {
			error: 'invalid_token',
			error_description:
				'The access token provided is expired, revoked, malformed, or invalid for other reasons.',
		};
		answer(401, body);
		const error = await failure('customers.get', { id: CUSTOMER });
		expect(error.status).toBe(401);
		expect(error.message).toBe(
			'Polar 401: The access token provided is expired, revoked, malformed, or invalid for other reasons. (invalid_token)',
		);
		expect(error.body).toEqual(body);
	});

	it('keeps loc, msg and type of each validation entry and drops input and ctx', async () => {
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'prices', 0, 'price_currency'],
					msg: 'Value error, the organization can not sell in this currency',
					input: 'usd',
					ctx: { error: {} },
				},
				{
					type: 'missing',
					loc: ['body', 'organization_id'],
					msg: 'Field required',
					input: { name: 'Example CLI Pro' },
				},
			],
		});
		const error = await failure('products.create', {
			name: 'Example CLI Pro',
			recurring_interval: 'month',
			prices: [
				{ amount_type: 'fixed', price_amount: 1900, price_currency: 'usd' },
			],
		});
		expect(error.message).toBe(
			'Polar 422: prices.0.price_currency: Value error, the organization can not sell in this currency; organization_id: Field required',
		);
		expect(error.body).toEqual({
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'prices', 0, 'price_currency'],
					msg: 'Value error, the organization can not sell in this currency',
				},
				{
					type: 'missing',
					loc: ['body', 'organization_id'],
					msg: 'Field required',
				},
			],
		});
	});

	it('scrubs the values the call sent, never its field names or metadata keys (Y11)', async () => {
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'metadata', 'source'],
					msg: 'Value error, newsletter-signup is not an allowed source',
				},
			],
		});
		const error = await failure('customers.update', {
			id: CUSTOMER,
			metadata: { source: 'newsletter-signup' },
		});
		expect(error.message).toBe(
			'Polar 422: metadata.source: Value error, [REDACTED] is not an allowed source',
		);
	});

	it('keeps short words the call sent outside id, code and name fields (Y49)', async () => {
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'metadata', 'tier'],
					msg: 'Value error, tier b2 is not in the plan list',
				},
			],
		});
		const error = await failure('customers.update', {
			id: CUSTOMER,
			metadata: { tier: 'b2' },
		});
		expect(error.message).toBe(
			'Polar 422: metadata.tier: Value error, tier b2 is not in the plan list',
		);
	});

	it('keeps token counts: only whole secret words in a field name mark it secret (Y78, Y79)', async () => {
		// 12, 64 and 70 were sent under *_tokens fields and come back in Polar's
		// sentence; `tokens` is not a credential, so the whole sentence stays.
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'events', 0, 'metadata', '_llm', 'total_tokens'],
					msg: 'Value error, total 70 is not input 12 plus output 64',
				},
			],
		});
		const error = await failure('events.ingest', {
			events: [
				{
					name: 'llm.completion',
					external_customer_id: 'usr_8f14e45f',
					metadata: {
						_llm: {
							vendor: 'example',
							model: 'example-large',
							input_tokens: 12,
							output_tokens: 64,
							total_tokens: 70,
						},
					},
				},
			],
		});
		expect(error.message).toBe(
			'Polar 422: events.0.metadata._llm.total_tokens: Value error, total 70 is not input 12 plus output 64',
		);
	});

	it('returns when a sent value is empty, under a secret-named field and a normal one (Y91)', async () => {
		// An empty `key` (a secret name) was kept as a sent value: it matched
		// between any two non-letters, so the message gained a [REDACTED] after
		// its full stop, and a loop over indexOf('') never ends.
		answer(404, {
			error: 'ResourceNotFound',
			detail: 'License key not found.',
		});
		const error = await failure('licenseKeys.activate', {
			key: '',
			organization_id: '1dbfc517-0bbf-4301-9ba8-555ca42b9737',
			label: '',
		});
		expect(error.message).toBe(
			'Polar 404: License key not found. (ResourceNotFound)',
		);
	});

	it('keeps an amount the call sent; numbers are scrubbed only as ids (Y98)', async () => {
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'prices', 0, 'price_amount'],
					msg: 'Value error, 40000 is more than the 25000 limit for usd',
				},
			],
		});
		const error = await failure('products.create', {
			name: 'Pro plan',
			recurring_interval: 'month',
			prices: [
				{ amount_type: 'fixed', price_amount: 40000, price_currency: 'usd' },
			],
		});
		expect(error.message).toBe(
			'Polar 422: prices.0.price_amount: Value error, 40000 is more than the 25000 limit for usd',
		);
	});

	it("keeps Polar's own address and links when the call sent a word inside them (Y97)", async () => {
		// `polar` was sent as a metadata value: it goes where it stands alone,
		// never out of polar.sh, and support@polar.sh isn't a person's email.
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'metadata', 'source'],
					msg: 'Value error, source polar is reserved; see https://polar.sh/docs/api or write to support@polar.sh',
				},
			],
		});
		const error = await failure('customers.update', {
			id: CUSTOMER,
			metadata: { source: 'polar' },
		});
		expect(error.message).toBe(
			'Polar 422: metadata.source: Value error, source [REDACTED] is reserved; see https://polar.sh/docs/api or write to support@polar.sh',
		);
	});

	it("keeps Polar's own words the call sent (an enum value in loc) and scrubs the rest (Y11)", async () => {
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'select', 'slug'],
					msg: 'Value error, company_size is already used by another field',
					input: 'company_size',
				},
			],
		});
		const error = await failure('customFields.create', {
			type: 'select',
			slug: 'company_size',
			name: 'Company size',
			properties: { options: [{ value: '1-10', label: '1 to 10' }] },
		});
		expect(error.message).toBe(
			'Polar 422: select.slug: Value error, [REDACTED] is already used by another field',
		);
	});
});

describe('rebuilt errors', () => {
	function rebuilt(
		request: ConstructorParameters<typeof ApiError>[0],
		// `unknown` because the error body is free-form provider JSON.
		body: unknown,
	) {
		return withoutRequestData(
			new ApiError(
				request,
				{
					url: `${POLAR_API_BASE}/customers/${CUSTOMER}`,
					ok: false,
					status: 409,
					statusText: 'Conflict',
					body,
				},
				'Conflict',
			),
			KEY,
		);
	}

	it('drops the sent name, emails and phone numbers, the token and the request data', () => {
		const error = rebuilt(
			{
				method: 'PATCH',
				url: '/customers/{id}',
				path: { id: CUSTOMER },
				body: { name: 'John Doe', email: 'customer@example.com' },
			},
			{
				error: 'AmbiguousExternalCustomerID',
				detail: `John Doe conflicts with member@example.com (+1 415-555-0142, 415.555.0123) on ${CUSTOMER} (${KEY})`,
			},
		);
		expect(error.message).toBe(
			'Polar 409: [REDACTED] conflicts with [email] ([phone], [phone]) on [REDACTED] ([REDACTED]) (AmbiguousExternalCustomerID)',
		);
		expect(error.url).toBe(`${POLAR_API_BASE}/customers/{id}`);
		expect(error.request.headers).toBeUndefined();
		expect(JSON.stringify(error.request)).not.toContain('John');
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('scans a long error body quickly', () => {
		const started = Date.now();
		const error = rebuilt(
			{ method: 'POST', url: '/customers/', body: { name: 'Example Inc' } },
			{
				detail: `customer@Example.test is already a customer ${'a'.repeat(40_000)}`,
			},
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		expect(error.message).toContain('[email] is already a customer');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/customers/' },
			{
				url: `${POLAR_API_BASE}/customers/`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(POLAR_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a Retry-After up to a minute, else 1, 2 and 4 seconds, three times at most', () => {
		expect(polarRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(polarRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(polarRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(polarRetryWaitMs(limited(), 1)).toBe(1000);
		expect(polarRetryWaitMs(limited(), 2)).toBe(2000);
		expect(polarRetryWaitMs(limited(), 3)).toBe(4000);
		expect(polarRetryWaitMs(limited(), 4)).toBeUndefined();
	});
});

describe('review 6 rules (Y106, Y115, Y117)', () => {
	it('keeps the message whole when a sent identifier or name is only a space (Y106)', async () => {
		// A value with no letter or digit matched all over the message: every
		// space, every ` - ` and the gap before the full stop became [REDACTED].
		answer(404, {
			error: 'ResourceNotFound',
			detail: 'Customer with external ID   not found - check the id.',
		});
		const lookup = await failure('customers.getByExternalId', {
			external_id: ' ',
		});
		expect(lookup.message).toBe(
			'Polar 404: Customer with external ID   not found - check the id. (ResourceNotFound)',
		);
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'name'],
					msg: "Value error, name ' ' is blank - send a name or leave it out",
				},
			],
		});
		const named = await failure('customers.create', {
			email: 'customer@example.com',
			name: ' ',
		});
		expect(named.message).toBe(
			"Polar 422: name: Value error, name ' ' is blank - send a name or leave it out",
		);
	});

	it("scrubs a webhook URL's secret query value on its own, reordered or encoded (Y115)", async () => {
		// The whole URL is a sent value too, but Polar may echo it with its query
		// reordered (the secret decoded) or the secret alone, still encoded.
		const secret = 'q9Xv2L/mT7+rWc4=';
		const encoded = encodeURIComponent(secret);
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'url'],
					msg: `Value error, https://hooks.example.com/in?team=ops&secret=${secret} did not answer (sent secret=${encoded})`,
				},
			],
		});
		const error = await failure('webhookEndpoints.create', {
			url: `https://hooks.example.com/in?secret=${encoded}&team=ops`,
			format: 'raw',
			events: ['order.paid'],
		});
		expect(error.message).not.toContain('q9Xv2L');
		expect(error.message).toBe(
			'Polar 422: url: Value error, https://hooks.example.com/in?team=ops&secret=[REDACTED] did not answer (sent secret=[REDACTED])',
		);
	});

	it("keeps only Polar's own address out of a sent value that holds one (Y117)", async () => {
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'name'],
					msg: 'Value error, Private Client support@polar.sh is not a name; Northwind.polar.sh.evil.net is not a host; write to support@polar.sh',
				},
			],
		});
		const error = await failure('customers.create', {
			email: 'customer@example.com',
			name: 'Private Client support@polar.sh',
			metadata: { site: 'Northwind.polar.sh.evil.net' },
		});
		expect(error.message).toBe(
			'Polar 422: name: Value error, [REDACTED]support@polar.sh is not a name; [REDACTED] is not a host; write to support@polar.sh',
		);
	});
});

describe('CodeRabbit round on 5245cab25', () => {
	it('keeps the ApiError when a sent field name ends in a word Object inherits, like constructor', async () => {
		// `custom_constructor` once reached Object's inherited `constructor` in the
		// secret-name table, and the TypeError replaced the 422.
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'metadata', 'custom_constructor'],
					msg: 'Value error, northwind-outdoor is not allowed here',
				},
			],
		});
		const error = await failure('customers.create', {
			email: 'customer@example.com',
			metadata: { custom_constructor: 'northwind-outdoor' },
		});
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'Polar 422: metadata.custom_constructor: Value error, [REDACTED] is not allowed here',
		);
	});

	it('scrubs a customer email whose domain only starts with polar.sh', async () => {
		answer(422, {
			detail: [
				{
					type: 'value_error',
					loc: ['body', 'email'],
					msg: 'value is not a valid email address: jane@polar.sh.example is not deliverable; owner sam@polar.sh.example neither; write to support@polar.sh',
				},
			],
		});
		const error = await failure('customers.create', {
			email: 'jane@polar.sh.example',
		});
		expect(error.message).toBe(
			'Polar 422: email: value is not a valid email address: [email] is not deliverable; owner [email] neither; write to support@polar.sh',
		);
	});
});
