// Commerce Layer's documented error bodies and what reaches the caller. Shapes and texts from
// docs.commercelayer.io/core/handling-errors (401 UNAUTHORIZED, 422 VALIDATION_ERROR with
// source.pointer and meta, 400 KEY_NOT_INCLUDED_IN_URL, 404 RECORD_NOT_FOUND), served as
// `application/vnd.api+json` like every Core API answer. Texts beyond the documented ones are
// illustrative. Build-only: no live organization answered these.
import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	COMMERCELAYER_RATE_LIMIT_CONFIG,
	clearCommercelayerTokens,
	commercelayerAccessToken,
	commercelayerRetryWaitMs,
} from './client';
import { createCommercelayerOperation } from './endpoints';
import type { CommercelayerContext } from './index';

function tokenFor(slug: string, n = 1): string {
	return `eyJhbGciOiJSUzUxMiJ9.${Buffer.from(
		JSON.stringify({ organization: { id: 'WXlEOFrjnr', slug }, n }),
	).toString('base64url')}.c2lnbmF0dXJl`;
}

const KEY = tokenFor('trailhead');

function contextWith(key: string): CommercelayerContext {
	return {
		key,
		options: {},
		keys: {
			get_api_key: async () => 'cl-secret-1',
			get_client_id: async () => 'cl-client-1',
		},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CommercelayerContext;
}

type Sent = { url: string; headers: Record<string, string>; body: string };
let sent: Sent[] = [];

// `unknown` because each case answers its own documented JSON body.
function answers(...replies: [number, unknown][]) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({ url: String(input), headers, body: String(init?.body) });
		const [status, body] = replies[
			Math.min(sent.length, replies.length) - 1
		] ?? [500, {}];
		const token = String(input).startsWith('https://auth.');
		return new Response(JSON.stringify(body), {
			status,
			headers: {
				'content-type': token
					? 'application/json'
					: 'application/vnd.api+json; charset=utf-8',
			},
		});
	});
}

beforeEach(() => {
	sent = [];
	clearCommercelayerTokens();
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the inputs differ per operation.
async function failure(
	id: string,
	input: unknown,
	key = KEY,
): Promise<ApiError> {
	const error = await createCommercelayerOperation(
		id as Parameters<typeof createCommercelayerOperation>[0],
	)(contextWith(key), input as never).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

describe("Commerce Layer's documented errors", () => {
	it('reads a JSON:API 422: the attribute, its reason and code, without the value sent', async () => {
		const body = {
			errors: [
				{
					title: 'must be less than or equal to 10',
					detail: 'quantity - must be less than or equal to 10',
					code: 'VALIDATION_ERROR',
					source: { pointer: '/data/attributes/quantity' },
					status: '422',
					meta: { error: 'less_than_or_equal_to', value: 100, count: 10 },
				},
			],
		};
		answers([422, body]);
		const error = await failure('lineItems.update', {
			lineItemId: 'saDFGhjkLZ',
			attributes: { quantity: 100 },
		});
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'Commerce Layer 422: quantity - must be less than or equal to 10 (VALIDATION_ERROR)',
		);
		// The vnd.api+json body is parsed; `meta.value` echoes what was sent and goes.
		expect(error.body).toEqual({
			errors: [
				{
					...body.errors[0],
					meta: { error: 'less_than_or_equal_to', count: 10 },
				},
			],
		});
		// The JSON:API envelope went out with the media type Commerce Layer reads.
		expect(sent[0]?.headers['content-type']).toBe('application/vnd.api+json');
		expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
			data: {
				type: 'line_items',
				id: 'saDFGhjkLZ',
				attributes: { quantity: 100 },
			},
		});
	});

	it.each([
		[
			'skus.get',
			{ skuId: 'BjwqSyPrKn' },
			401,
			{
				title: 'Access denied',
				detail:
					'You are not authorized to perform this action on the requested resource.',
				code: 'UNAUTHORIZED',
				status: '401',
			},
		],
		[
			'prices.update',
			{ priceId: 'yzkWXfgHQS', attributes: { amount_cents: 4900 } },
			400,
			{
				title: 'Key is not included in URL',
				detail: 'The URL does not support the key 10272',
				code: 'KEY_NOT_INCLUDED_IN_URL',
				status: '400',
			},
		],
		[
			'skus.get',
			{ skuId: 'XxYyZzKkJj' },
			404,
			{
				title: 'Record not found',
				detail: 'The requested resource was not found',
				code: 'RECORD_NOT_FOUND',
				status: '404',
			},
		],
	])(
		'%s (%j) keeps the detail and code of its documented error',
		async (id, input, status, entry) => {
			// A 401 on a token issued this minute is about access: no new token is asked for.
			const fresh = tokenFor('trailhead', 2);
			answers(
				[200, { access_token: fresh, expires_in: 7200 }],
				[status, { errors: [entry] }],
			);
			await commercelayerAccessToken({
				clientId: 'cl-client-1',
				clientSecret: 'cl-secret-1',
			});
			const error = await failure(id, input, fresh);
			expect(error.status).toBe(status);
			expect(error.message).toBe(
				`Commerce Layer ${status}: ${entry.detail} (${entry.code})`,
			);
			expect(sent).toHaveLength(2);
		},
	);

	it('joins several errors, up to five', async () => {
		answers([
			422,
			{
				errors: [
					{
						title: 'has already been taken',
						detail: 'code - has already been taken',
						code: 'VALIDATION_ERROR',
						source: { pointer: '/data/attributes/code' },
					},
					{
						title: 'must exist',
						detail: 'must exist',
						code: 'VALIDATION_ERROR',
						source: { pointer: '/data/relationships/shipping_category' },
					},
				],
			},
		]);
		const error = await failure('skus.create', {
			attributes: { code: 'TRAIL-TENT-2P', name: 'Trailhead 2P Tent' },
		});
		expect(error.message).toBe(
			'Commerce Layer 422: code - has already been taken (VALIDATION_ERROR); shipping_category: must exist (VALIDATION_ERROR)',
		);
	});
});

describe('access tokens', () => {
	it('asks once for a new token when Commerce Layer refuses an older one, and replays the call (Y94)', async () => {
		const renewed = tokenFor('trailhead', 3);
		answers(
			[401, { errors: [{ title: 'Invalid token', code: 'INVALID_TOKEN' }] }],
			[200, { access_token: renewed, expires_in: 7200 }],
			[200, { data: { id: 'BjwqSyPrKn', type: 'skus', attributes: {} } }],
		);
		const result = await createCommercelayerOperation('skus.get')(
			contextWith(KEY),
			{ skuId: 'BjwqSyPrKn' },
		);
		expect(result).toMatchObject({ data: { id: 'BjwqSyPrKn' } });
		expect(sent.map((call) => new URL(call.url).host)).toEqual([
			'trailhead.commercelayer.io',
			'auth.commercelayer.io',
			'trailhead.commercelayer.io',
		]);
		expect(sent[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
		expect(sent[2]?.headers['authorization']).toBe(`Bearer ${renewed}`);
	});

	it('gives up after one new token', async () => {
		const renewed = tokenFor('trailhead', 4);
		answers(
			[401, { errors: [{ title: 'Invalid token', code: 'INVALID_TOKEN' }] }],
			[200, { access_token: renewed, expires_in: 7200 }],
			[401, { errors: [{ title: 'Invalid token', code: 'INVALID_TOKEN' }] }],
		);
		const error = await failure('skus.get', { skuId: 'BjwqSyPrKn' });
		expect(error.status).toBe(401);
		expect(sent).toHaveLength(3);
	});

	it('sends the call to the organization its token names', async () => {
		answers([200, { data: { id: 'a', type: 'skus', attributes: {} } }]);
		await createCommercelayerOperation('skus.get')(
			contextWith(tokenFor('alpine-gear')),
			{ skuId: 'a' },
		);
		expect(sent[0]?.url).toBe(
			'https://alpine-gear.commercelayer.io/api/2026-05/skus/a',
		);
		expect(sent[0]?.headers['accept']).toBe('application/vnd.api+json');
	});
});

describe('what an error keeps', () => {
	it('returns when a sent value is empty, under a secret-named field and a normal one (Y91)', async () => {
		answers([
			422,
			{
				errors: [
					{
						title: "can't be blank",
						detail: "email - can't be blank.",
						code: 'VALIDATION_ERROR',
						source: { pointer: '/data/attributes/email' },
					},
				],
			},
		]);
		const error = await failure('customers.create', {
			attributes: { email: '', password: '', tax_exemption_code: '' },
		});
		expect(error.message).toBe(
			"Commerce Layer 422: email - can't be blank. (VALIDATION_ERROR)",
		);
	});

	it('keeps an amount the call sent; numbers are scrubbed only as ids (Y98)', async () => {
		answers([
			422,
			{
				errors: [
					{
						title: 'must be less than or equal to 100000',
						detail:
							'amount_cents - 150000 must be less than or equal to 100000',
						code: 'VALIDATION_ERROR',
						source: { pointer: '/data/attributes/amount_cents' },
					},
				],
			},
		]);
		const error = await failure('adjustments.create', {
			attributes: {
				name: 'Gift wrap',
				currency_code: 'USD',
				amount_cents: 150000,
			},
		});
		expect(error.message).toBe(
			'Commerce Layer 422: amount_cents - 150000 must be less than or equal to 100000 (VALIDATION_ERROR)',
		);
	});

	it("keeps Commerce Layer's own address and links when the call sent a word inside them (Y97)", async () => {
		answers([
			422,
			{
				errors: [
					{
						title: 'is reserved',
						detail:
							'metadata - the key source is reserved; see https://docs.commercelayer.io/core/handling-errors or write to support@commercelayer.io',
						code: 'VALIDATION_ERROR',
					},
				],
			},
		]);
		const error = await failure('customers.create', {
			attributes: {
				email: 'dana.reyes@trailhead-outfitters.com',
				metadata: { source: 'commercelayer' },
			},
		});
		expect(error.message).toBe(
			'Commerce Layer 422: metadata - the key source is reserved; see https://docs.commercelayer.io/core/handling-errors or write to support@commercelayer.io (VALIDATION_ERROR)',
		);
	});

	it('masks a VAT number sent as billing_info, whatever its length (Y100)', async () => {
		answers([
			422,
			{
				errors: [
					{
						title: 'is invalid',
						detail: 'billing_info - IT01234567890 is not a valid VAT number',
						code: 'VALIDATION_ERROR',
						source: { pointer: '/data/attributes/billing_info' },
					},
				],
			},
		]);
		const error = await failure('addresses.update', {
			addressId: 'iHHJulYqle',
			attributes: { billing_info: 'IT01234567890' },
		});
		expect(error.message).toBe(
			'Commerce Layer 422: billing_info - [REDACTED] is not a valid VAT number (VALIDATION_ERROR)',
		);
		expect(JSON.stringify(error.body)).not.toContain('IT01234567890');
	});

	it('never shows the access token', async () => {
		answers([500, `upstream failed for Bearer ${KEY}`]);
		const error = await failure('skus.get', { skuId: 'BjwqSyPrKn' });
		expect(error.message).not.toContain(KEY);
		expect(JSON.stringify(error.body)).not.toContain(KEY);
		expect(JSON.stringify(error.request)).not.toContain(KEY);
	});
});

describe('rate limits', () => {
	it('retries a 429 after 1, 2 and 4 seconds (Commerce Layer sends no Retry-After)', () => {
		expect(COMMERCELAYER_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
		const limited = new ApiError(
			{ method: 'GET', url: '/skus' },
			{
				url: 'https://trailhead.commercelayer.io/api/2026-05/skus',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Commerce Layer 429',
		);
		expect(
			[1, 2, 3, 4].map((n) => commercelayerRetryWaitMs(limited, n)),
		).toEqual([1000, 2000, 4000, undefined]);
	});

	it('retries a 429 and then answers', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		try {
			answers(
				[
					429,
					{
						errors: [{ title: 'Too many requests', code: 'TOO_MANY_REQUESTS' }],
					},
				],
				[200, { data: { id: 'a', type: 'skus', attributes: {} } }],
			);
			const call = createCommercelayerOperation('skus.get')(contextWith(KEY), {
				skuId: 'a',
			});
			await jest.advanceTimersByTimeAsync(1000);
			await expect(call).resolves.toMatchObject({ data: { id: 'a' } });
			assert.equal(sent.length, 2);
		} finally {
			jest.useRealTimers();
		}
	});
});
