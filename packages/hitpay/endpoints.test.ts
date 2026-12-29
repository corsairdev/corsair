import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hitpayEndpointMeta } from './endpoints/catalog';
import { hitpay } from './index';

const key = 'mock-hitpay-business-key';
const origin = 'https://api.hit-pay.com';
const sandbox = 'https://api.sandbox.hit-pay.com';
const id = '9a12fab4-d112-48af-9d6b-050d650b0a25';
function reply(body: unknown, status = 200) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
afterEach(() => jest.restoreAllMocks());

it('creates a hosted checkout with the two required auth headers and keeps its checkout URL', async () => {
	const checkout = {
		id,
		amount: '10.00',
		currency: 'SGD',
		status: 'pending',
		url: 'https://pay.hit-pay.com/example-order',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(checkout));
	const { hitpay: c } = createCorsair({
		plugins: [hitpay({ key, environment: 'sandbox' })],
	});
	await expect(
		c.api.paymentRequests.create({
			amount: 10,
			currency: 'SGD',
			payment_methods: ['paynow_online', 'card'],
		}),
	).resolves.toEqual(checkout);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${sandbox}/v1/payment-requests`);
	expect(new Headers(init?.headers).get('X-BUSINESS-API-KEY')).toBe(key);
	expect(new Headers(init?.headers).get('X-Requested-With')).toBe(
		'XMLHttpRequest',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		amount: 10,
		currency: 'SGD',
		payment_methods: ['paynow_online', 'card'],
	});
	expect(hitpayEndpointMeta['paymentRequests.create'].riskLevel).toBe(
		'destructive',
	);
});

it('uses the returned transfer cursor to fetch the next page', async () => {
	const cursor = 'opaque+cursor==';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ data: [], meta: { next_cursor: cursor } }))
		.mockResolvedValueOnce(reply({ data: [], meta: { next_cursor: null } }));
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });
	const first = await c.api.transfers.list({ per_page: 10 });
	const nextCursor = 'meta' in first ? first.meta?.next_cursor : undefined;
	expect(nextCursor).toBe(cursor);
	await c.api.transfers.list({ per_page: 10, cursor: nextCursor ?? undefined });
	const url = new URL(String(fetch.mock.calls[1]?.[0]));
	expect(url.pathname).toBe('/v1/transfers');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		per_page: '10',
		cursor,
	});
});

it('sends page numbers for beneficiary, location and remitter lists', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => reply({ data: [] }));
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });

	await c.api.beneficiaries.list({ page: 2 });
	await c.api.locations.list({ page: 3 });
	await c.api.remitters.list({ page: 4 });

	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		`${origin}/v1/beneficiaries?page=2`,
		`${origin}/v1/locations?page=3`,
		`${origin}/v1/remitters?page=4`,
	]);
});

it('keeps the stored key and separately selects the stored environment when using a database', async () => {
	const env = createTestDatabase();
	try {
		await createIntegrationAndAccount(env.db, 'hitpay');
		const { hitpay: c } = createCorsair({
			plugins: [hitpay({ key, environment: 'sandbox' })],
			database: env.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await c.keys.issue_new_dek();
		expect(await c.keys.get_api_key()).toBeNull();
		expect(await c.keys.get_environment()).toBeNull();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => reply({}));
		await c.api.account.getStatus({});
		await c.keys.set_environment('production');
		await c.api.account.getStatus({});
		await c.keys.set_api_key('mock-hitpay-stored');
		await c.api.account.getStatus({});
		expect(
			fetch.mock.calls.map(([url, init]) => [
				new URL(String(url)).origin,
				new Headers(init?.headers).get('X-BUSINESS-API-KEY'),
			]),
		).toEqual([
			[sandbox, key],
			[origin, key],
			[origin, 'mock-hitpay-stored'],
		]);
	} finally {
		env.cleanup();
	}
});

it('sends a merchant refund with the documented idempotency header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ id, status: 'succeeded' }));
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });
	await c.api.refunds.create({
		payment_id: id,
		amount: 2,
		idempotencyKey: 'refund-test-123',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${origin}/v1/refund`);
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'refund-test-123',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ payment_id: id, amount: 2 });
	expect(hitpayEndpointMeta['refunds.create'].riskLevel).toBe('destructive');
	expect(hitpayEndpointMeta['transfers.create'].riskLevel).toBe('destructive');
	expect(hitpayEndpointMeta['transfers.estimate'].riskLevel).toBe('read');
});

it('uploads bill files as multipart and blocks mock payouts on production', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ id }, 201));
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });
	await c.api.billFiles.upload({
		file: {
			base64: 'JVBERi0xLjUK',
			filename: 'bill.pdf',
			contentType: 'application/pdf',
		},
	});
	expect(
		(fetch.mock.calls[0]?.[1]?.body as FormData).get('file'),
	).toMatchObject({ name: 'bill.pdf' });
	await expect(c.api.payouts.mock({})).rejects.toThrow(
		'require the HitPay sandbox',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('preserves the provider reason with empty names and punctuation-only values', async () => {
	const message = 'The customer name and purpose are invalid.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => reply({ message }, 400));
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });
	await expect(
		c.api.paymentRequests.create({
			amount: 10,
			currency: 'SGD',
			name: '',
			purpose: '',
		}),
	).rejects.toThrow(message);
	await expect(
		c.api.paymentRequests.create({
			amount: 10,
			currency: 'SGD',
			name: ' ',
			purpose: '-',
		}),
	).rejects.toThrow(message);
});

it('strips nested bank identifiers from an unexpected successful transfer response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			[
				{
					beneficiary: {
						account_number: '0000000000',
						bank_routing_number: '0000',
					},
				},
			],
			201,
		),
	);
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });
	await expect(
		c.api.transfers.create({
			beneficiary_id: id,
			source_currency: 'sgd',
			source_amount: 10,
		}),
	).resolves.toEqual({
		success: true,
		status: 201,
		body: [{ beneficiary: {} }],
	});
});

it('matches and verifies the raw webhook body using its own endpoint salt', async () => {
	const business = 'mock-hitpay-business';
	const secret = 'mock-hitpay endpoint salt';
	const data = { id, business_id: business, status: 'completed' };
	const raw = JSON.stringify(data, null, 2);
	const headers = {
		'Hitpay-Event-Type': 'completed',
		'Hitpay-Event-Object': 'payment_request',
		'Hitpay-Signature': createHmac('sha256', secret).update(raw).digest('hex'),
	};
	const plugin = hitpay({ webhookSecret: secret, webhookBusinessId: business });
	const c = createCorsair({ plugins: [plugin] });
	expect(plugin.pluginTenantWebhookMatcher?.({ headers, body: data })).toEqual({
		linkType: 'webhook_business_id',
		externalId: business,
	});
	await expect(processWebhook(c, headers, raw)).resolves.toMatchObject({
		action: 'paymentRequests.completed',
		response: { success: true },
	});
	await expect(
		processWebhook(c, headers, JSON.stringify(data)),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
});

it('uploads binary parts inside multipart product variations', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ id }));
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });
	await c.api.products.create({
		name: 'Example product',
		price: 10,
		variations: [
			{
				image: {
					base64: 'aW1hZ2U=',
					filename: 'variation.png',
					contentType: 'image/png',
				},
				price: 12,
				quantity: 10,
				quantity_alert_level: 1,
			},
		],
	});
	const form = fetch.mock.calls[0]?.[1]?.body as FormData;
	expect(form.get('variations[0][image]')).toMatchObject({
		name: 'variation.png',
		size: 5,
	});
	expect(form.get('variations[0][price]')).toBe('12');
});

it('removes sent values echoed as provider error property names', async () => {
	const reference = 'mock-private-client-reference';
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		reply(
			{
				message: 'Invalid customer reference',
				errors: { [reference]: ['Invalid reference'] },
			},
			400,
		),
	);
	const { hitpay: c } = createCorsair({ plugins: [hitpay({ key })] });
	const error = await c.api.paymentRequests
		.create({
			amount: 10,
			currency: 'SGD',
			reference_number: reference,
		})
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		body: { errors: { '[REDACTED]#0': ['Invalid reference'] } },
	});
	expect(JSON.stringify(error)).not.toContain(reference);
});
