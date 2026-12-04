import { ApiError } from 'corsair/http';
import type { StripeAPIError } from './client';
import { toFormEncoded } from './client';
import { Customers } from './endpoints';
import {
	stripeGeneratedEndpointsNested as api,
	stripeGeneratedEndpointMeta,
	stripeGeneratedEndpointSchemas,
} from './endpoints/generated/catalog';
import {
	definition,
	stripeOperation,
	stripeOperationIds,
} from './endpoints/manifest';
import { inputSchema, outputSchema } from './endpoints/openapi-schema';
import { encodeStripePathValue, issueLocation } from './endpoints/operations';
import { errorHandlers } from './error-handlers';
import type { StripeContext } from './index';
import { stripe } from './index';

const ctx = { key: 'sk_test_fixture', db: {} } as StripeContext;

type Call = { url: string; init: RequestInit };
let calls: Call[] = [];
let replies: Response[] = [];

function reply(status: number, body: unknown) {
	replies.push(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		}),
	);
}

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
		calls.push({ url: String(input), init: init ?? {} });
		const next = replies.shift();
		if (!next) throw new Error('No reply queued');
		return next;
	});
});

afterEach(() => jest.restoreAllMocks());

function header(call: Call | undefined, name: string): string | null {
	return new Headers(call?.init.headers).get(name);
}

function leafIds(node: object, prefix = ''): string[] {
	return Object.entries(node).flatMap(([key, value]) =>
		typeof value === 'function'
			? [`${prefix}${key}`]
			: leafIds(value as object, `${prefix}${key}.`),
	);
}

describe('generated manifest', () => {
	it('has one entry per generated endpoint, with schemas and meta', () => {
		const ids = [...stripeOperationIds].sort();
		expect(leafIds(api).sort()).toEqual(ids);
		expect(Object.keys(stripeGeneratedEndpointSchemas).sort()).toEqual(ids);
		expect(Object.keys(stripeGeneratedEndpointMeta).sort()).toEqual(ids);
		expect(ids.length).toBeGreaterThan(500);
	});

	it('maps every path segment to a path field, and every field once', () => {
		for (const id of stripeOperationIds) {
			const operation = stripeOperation(id);
			const segments = [...operation.path.matchAll(/{([^}]+)}/g)].map(
				(m) => m[1],
			);
			const pathFields = operation.fields
				.filter(([, location]) => location === 'path')
				.map(([, , wire]) => wire);
			expect(pathFields.sort()).toEqual(segments.sort());
			const inputs = operation.fields.map(([field]) => field);
			expect(new Set(inputs).size).toBe(inputs.length);
		}
	});

	it('builds every input and output schema', () => {
		for (const id of stripeOperationIds) {
			expect(() => inputSchema(id)).not.toThrow();
			expect(() => outputSchema(id)).not.toThrow();
		}
		expect(() => definition('promotion_code')).not.toThrow();
		expect(() => stripeOperation('nope.nope')).toThrow(
			'Unknown Stripe operation',
		);
	});

	it('marks money movement and deletes destructive, reads read', () => {
		const meta = stripeGeneratedEndpointMeta as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta['refunds.create']?.riskLevel).toBe('destructive');
		expect(meta['payouts.create']?.riskLevel).toBe('destructive');
		expect(meta['paymentIntents.capture']?.riskLevel).toBe('destructive');
		expect(meta['invoices.sendInvoice']?.riskLevel).toBe('destructive');
		expect(meta['coupons.delete']?.riskLevel).toBe('destructive');
		expect(meta['promotionCodes.update']?.riskLevel).toBe('write');
		expect(meta['promotionCodes.list']?.riskLevel).toBe('read');
	});

	it('keeps the hand-written operations next to the generated ones', () => {
		const plugin = stripe();
		const endpoints = plugin.endpoints as unknown as Record<
			string,
			Record<string, unknown>
		>;
		expect(typeof endpoints.coupons?.create).toBe('function');
		expect(typeof endpoints.coupons?.update).toBe('function');
		expect(typeof endpoints.customers?.get).toBe('function');
		expect(typeof endpoints.customers?.search).toBe('function');
		expect(typeof endpoints.promotionCodes?.update).toBe('function');
		expect(typeof endpoints.balance?.get).toBe('function');
	});
});

describe('generated requests', () => {
	it('sends a form body in Stripe’s bracket form with the version and an idempotency key', async () => {
		reply(200, { id: 'promo_1', object: 'promotion_code', active: false });
		await api.promotionCodes.update(ctx, {
			promotion_code: 'promo_1',
			active: false,
			metadata: { reason: 'expired', note: 'a&b' },
		});
		const [call] = calls;
		expect(call?.url).toBe('https://api.stripe.com/v1/promotion_codes/promo_1');
		expect(call?.init.method).toBe('POST');
		expect(String(call?.init.body)).toBe(
			'active=false&metadata%5Breason%5D=expired&metadata%5Bnote%5D=a%26b',
		);
		expect(header(call, 'content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(header(call, 'stripe-version')).toBe('2026-11-18.endive');
		expect(header(call, 'idempotency-key')).toMatch(/^[0-9a-f-]{36}$/);
		expect(header(call, 'authorization')).toBe('Bearer sk_test_fixture');
	});

	it('encodes arrays of objects by index', () => {
		expect(
			decodeURIComponent(
				toFormEncoded({
					line_items: [
						{ price: 'price_1', quantity: 2 },
						{ price: 'price_2', quantity: 1 },
					],
					expand: ['customer'],
					description: '',
				}),
			),
		).toBe(
			'line_items[0][price]=price_1&line_items[0][quantity]=2&line_items[1][price]=price_2&line_items[1][quantity]=1&expand[0]=customer&description=',
		);
	});

	it('sends reads with a bracket query and no body or idempotency key', async () => {
		reply(200, { object: 'list', data: [], has_more: false, url: '/v1/x' });
		await api.promotionCodes.list(ctx, {
			active: true,
			created: { gte: 10 },
			expand: ['data.promotion'],
			limit: 3,
		});
		const [call] = calls;
		expect(decodeURIComponent(call?.url ?? '')).toBe(
			'https://api.stripe.com/v1/promotion_codes?active=true&created[gte]=10&expand[0]=data.promotion&limit=3',
		);
		expect(call?.init.body).toBeUndefined();
		expect(header(call, 'idempotency-key')).toBeNull();
	});

	it('encodes path values and refuses ones that climb out', () => {
		expect(encodeStripePathValue('coupon', 'a/b?c')).toBe('a%2Fb%3Fc');
		expect(() => encodeStripePathValue('coupon', '..')).toThrow(
			'Invalid Stripe path value',
		);
		expect(() => encodeStripePathValue('coupon', '')).toThrow('Empty');
	});

	it('uploads a file to files.stripe.com as multipart', async () => {
		reply(200, { id: 'file_1', object: 'file', purpose: 'business_logo' });
		await api.files.create(ctx, {
			purpose: 'business_logo',
			file: { base64: 'aGk=', filename: 'a.png', contentType: 'image/png' },
		});
		const [call] = calls;
		expect(call?.url).toBe('https://files.stripe.com/v1/files');
		const form = call?.init.body as FormData;
		expect(form.get('purpose')).toBe('business_logo');
		expect(await (form.get('file') as Blob).text()).toBe('hi');
	});

	it('returns a quote PDF as a file', async () => {
		replies.push(
			new Response(new Uint8Array([37, 80, 68, 70]), {
				status: 200,
				headers: { 'content-type': 'application/pdf' },
			}),
		);
		const file = await api.quotes.pdf(ctx, { quote: 'qt_1' });
		expect(calls[0]?.url).toBe('https://files.stripe.com/v1/quotes/qt_1/pdf');
		expect(file.contentType).toBe('application/pdf');
		expect(file.byteLength).toBe(4);
	});

	it('throws Stripe’s reason as an ApiError without the request body', async () => {
		reply(402, {
			error: {
				type: 'card_error',
				code: 'card_declined',
				decline_code: 'insufficient_funds',
				message: 'Your card has insufficient funds.',
				param: 'payment_method',
			},
		});
		const failure = api.paymentIntents.confirm(ctx, {
			intent: 'pi_1',
			payment_method: 'pm_card_chargeDeclinedInsufficientFunds',
		});
		await expect(failure).rejects.toBeInstanceOf(ApiError);
		await failure.catch((error: StripeAPIError) => {
			expect(error.name).toBe('StripeAPIError');
			expect(error.status).toBe(402);
			expect(error.code).toBe('card_declined');
			expect(error.message).toBe(
				'Stripe 402: Your card has insufficient funds. (insufficient_funds, param: payment_method)',
			);
			expect(JSON.stringify(error.request)).not.toContain('pm_card');
		});
	});

	it('gives the hand-written operations the same errors, which the handlers match', async () => {
		// Core retries a 429 three times before it throws.
		for (let attempt = 0; attempt < 4; attempt++) {
			reply(429, { error: { type: 'rate_limit_error', message: 'Too many' } });
		}
		const failure = Customers.get(ctx, { id: 'cus_1' });
		await expect(failure).rejects.toMatchObject({ status: 429 });
		await failure.catch((error: Error) => {
			expect(
				errorHandlers.RATE_LIMIT_ERROR.match(error, {
					operation: 'customers.get',
				} as never),
			).toBe(true);
		});
	});

	it('refuses unknown fields before sending', async () => {
		await expect(
			api.promotionCodes.update(ctx, {
				promotion_code: 'promo_1',
				activ: false,
			} as never),
		).rejects.toThrow('unknown field');
		expect(calls).toHaveLength(0);
	});
});

describe('review fixes', () => {
	it('keeps sent values, emails and search filters out of errors', async () => {
		reply(400, {
			error: {
				type: 'invalid_request_error',
				code: 'email_invalid',
				param: 'email',
				message:
					'Invalid email address: jane@example.com (sent as janedoe-123)',
				payment_method: { id: 'pm_1', billing_details: { name: 'Jane' } },
			},
		});
		const failure = api.customers.search(ctx, {
			query: "email:'jane@example.com'",
			page: 'janedoe-123',
		});
		await failure.catch((error: StripeAPIError) => {
			expect(error.message).toBe(
				'Stripe 400: Invalid email address: [REDACTED] (sent as [REDACTED]) (email_invalid, param: email)',
			);
			expect(error.url).toBe('https://api.stripe.com/v1/customers/search');
			expect(error.request.url).toBe('/v1/customers/search');
			expect(JSON.stringify(error.body)).not.toContain('Jane');
			expect(JSON.stringify(error.body)).not.toContain('jane@');
			expect(error.code).toBe('email_invalid');
		});
		await expect(failure).rejects.toMatchObject({ name: 'StripeAPIError' });
	});

	it('retries a dropped connection for reads only', async () => {
		const handler = errorHandlers.NETWORK_ERROR.handler;
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const context = (operation: string) =>
			({ pluginId: 'stripe', operation, input: {} }) as never;
		const error = new Error('fetch failed');
		expect(await handler(error, context('promotionCodes.list'))).toEqual({
			maxRetries: 3,
		});
		expect(await handler(error, context('customers.get'))).toEqual({
			maxRetries: 3,
		});
		expect(await handler(error, context('refunds.create'))).toEqual({
			maxRetries: 0,
		});
		expect(await handler(error, context('charges.create'))).toEqual({
			maxRetries: 0,
		});
		warn.mockRestore();
	});

	it('sends nested upload fields as separate form fields', async () => {
		reply(200, { id: 'file_1', object: 'file' });
		await api.files.create(ctx, {
			purpose: 'dispute_evidence',
			file: { base64: 'aGk=', filename: 'a.txt', contentType: 'text/plain' },
			file_link_data: { create: true, metadata: { source: 'test' } },
		});
		const form = calls[0]?.init.body as FormData;
		expect(form.get('file_link_data[create]')).toBe('true');
		expect(form.get('file_link_data[metadata][source]')).toBe('test');
	});

	it('names the field, not the caller’s own map key, in validation errors', async () => {
		await expect(
			api.promotionCodes.update(ctx, {
				promotion_code: 'promo_1',
				metadata: { 'jane@example.com': 5 },
			} as never),
		).rejects.toThrow(
			/^(?!.*jane@)Invalid Stripe request for promotionCodes\.update: metadata:/,
		);
		expect(issueLocation(['line_items', 0, 'price'])).toBe(
			'line_items.0.price',
		);
		expect(issueLocation(['metadata', 'order_id'])).toBe('metadata');
		expect(issueLocation(['custom', 'Jane Doe', 'x'])).toBe('custom');
	});

	it('marks writes Stripe calls non-reversible as destructive', () => {
		const meta = stripeGeneratedEndpointMeta as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta['billing.alerts.archive']?.riskLevel).toBe('destructive');
		expect(meta['identity.verificationSessions.redact']?.riskLevel).toBe(
			'destructive',
		);
	});
});

describe('nested unknown fields', () => {
	it('counts them without naming the caller’s keys', async () => {
		const { describeIssues: describestripe } = await import(
			'./endpoints/operations'
		);
		const message = describestripe('x.y', [
			{
				code: 'unrecognized_keys',
				path: ['output'],
				keys: ['jane@example.com', 'other'],
				message: 'Unrecognized keys: "jane@example.com", "other"',
			},
		]);
		expect(message).toBe('output: 2 unknown fields');
	});
});
