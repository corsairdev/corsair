import { createHmac } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { createAdyenOperation } from './endpoints';
import type { AdyenContext } from './index';
import { adyenWebhooks, matchAdyenTenant } from './webhooks';
import { publishedFixture } from './webhooks/published-fixture';

const ctx = {
	key: 'fixture-api-key',
	options: { environment: 'test' },
	$getAccountId: async () => 'fixture-account',
} as AdyenContext;
const mockFetch = jest.spyOn(globalThis, 'fetch');
const json = (value: unknown, status = 200) =>
	new Response(JSON.stringify(value), {
		status,
		headers: { 'content-type': 'application/json' },
	});
afterEach(() => mockFetch.mockReset());

it('follows the Checkout and Management pagination parameters', async () => {
	const first = {
		data: [{ id: 'TestCompany', name: 'TestCompany' }],
		itemsTotal: 2,
		pagesTotal: 2,
	};
	const second = {
		...first,
		data: [{ id: 'SecondCompany', name: 'SecondCompany' }],
	};
	mockFetch
		.mockResolvedValueOnce(json(first))
		.mockResolvedValueOnce(json(second));
	const list = createAdyenOperation('companies.list');
	const pageNumber = 1;
	const response = await list(ctx, { pageNumber, pageSize: 1 });
	expect(response).toEqual(first);
	expect(response.pagesTotal).toBe(2);
	expect(await list(ctx, { pageNumber: pageNumber + 1, pageSize: 1 })).toEqual(
		second,
	);
	expect(mockFetch).toHaveBeenNthCalledWith(
		1,
		'https://management-test.adyen.com/v3/companies?pageNumber=1&pageSize=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(mockFetch).toHaveBeenNthCalledWith(
		2,
		'https://management-test.adyen.com/v3/companies?pageNumber=2&pageSize=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('retains the provider validation reason without request data', async () => {
	mockFetch.mockResolvedValueOnce(
		json(
			{
				status: 422,
				errorCode: '101',
				message: 'Invalid card number',
				errorType: 'validation',
			},
			422,
		),
	);
	const error: unknown = await createAdyenOperation('payments.create')(
		ctx,
		payment,
	).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 422,
		message: expect.stringContaining('Invalid card number'),
	});
	expect(JSON.stringify(error)).not.toContain(
		payment.paymentMethod.encryptedCardNumber,
	);
	expect(JSON.stringify(error)).not.toContain('fixture-api-key');
});

const payment = {
	amount: { currency: 'EUR', value: 1000 },
	merchantAccount: 'TestMerchant',
	reference: 'TestPayment-1407325143704',
	paymentMethod: {
		type: 'scheme' as const,
		encryptedCardNumber: 'test_4111111111111111',
		encryptedExpiryMonth: 'test_03',
		encryptedExpiryYear: 'test_2030',
		encryptedSecurityCode: 'test_737',
	},
	returnUrl: 'https://merchant.example/return',
};

it('posts the documented encrypted test card payment with an idempotency header', async () => {
	const response = {
		pspReference: '7914073381342284',
		resultCode: 'Authorised',
		merchantReference: payment.reference,
	};
	mockFetch.mockResolvedValueOnce(json(response));
	expect(
		await createAdyenOperation('payments.create')(ctx, {
			...payment,
			idempotencyKey: 'fixture-payment',
		}),
	).toEqual(response);
	expect(mockFetch).toHaveBeenCalledWith(
		'https://checkout-test.adyen.com/v72/payments',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(mockFetch.mock.calls[0]?.[1]?.body))).toEqual(
		payment,
	);
	expect(
		new Headers(mockFetch.mock.calls[0]?.[1]?.headers).get('idempotency-key'),
	).toBe('fixture-payment');
});

it('deletes a merchant webhook and accepts the documented 204', async () => {
	mockFetch.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await createAdyenOperation('merchants.webhooks.delete')(ctx, {
			merchantId: 'TestMerchant',
			webhookId: 'TEST_WEBHOOK',
		}),
	).toEqual({ success: true });
	expect(mockFetch).toHaveBeenCalledWith(
		'https://management-test.adyen.com/v3/merchants/TestMerchant/webhooks/TEST_WEBHOOK',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('uses the bound X-API-Key with the live Checkout prefix', async () => {
	mockFetch.mockResolvedValueOnce(json({ paymentMethods: [] }));
	const options = {
		environment: 'live',
		checkoutLivePrefix: 'testprefix-merchant',
	} as const;
	await createAdyenOperation('paymentMethods.list')(
		{ ...ctx, options },
		{ merchantAccount: 'TestMerchant' },
	);
	expect(mockFetch).toHaveBeenCalledWith(
		'https://testprefix-merchant-checkout-live.adyenpayments.com/checkout/v72/paymentMethods',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(
		new Headers(mockFetch.mock.calls[0]?.[1]?.headers).get('x-api-key'),
	).toBe('fixture-api-key');
});

it('verifies Adyen’s published Standard webhook signature and preserves its payload', async () => {
	const payload = structuredClone(publishedFixture.body);
	const handler = adyenWebhooks.notifications.standard.handler;
	expect(matchAdyenTenant({ headers: {}, body: payload })).toEqual({
		linkType: 'merchant_account',
		externalId: 'TestMerchant',
	});
	const signingCtx = { ...ctx, key: publishedFixture.key };
	expect(await handler(signingCtx, { headers: {}, payload })).toEqual({
		success: true,
		statusCode: 202,
		data: payload,
	});
	const item = payload.notificationItems[0];
	if (!item) throw new Error('Expected the published notification item');
	item.NotificationRequestItem.amount.value += 1;
	expect(await handler(signingCtx, { headers: {}, payload })).toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('verifies raw-body Management delivery and rejects edits after signing', async () => {
	const payload = {
		type: 'merchant.created',
		environment: 'test',
		createdAt: '2024-01-14T18:10:49+01:00',
		data: {
			merchantId: 'TestMerchant',
			companyId: 'TestCompany',
			status: 'Active',
		},
	};
	const rawBody = JSON.stringify(payload, null, 2);
	const signature = createHmac(
		'sha256',
		Buffer.from(publishedFixture.key, 'hex'),
	)
		.update(rawBody)
		.digest('base64');
	const headers = { HmacSignature: signature, Protocol: 'HmacSHA256' };
	const signingCtx = { ...ctx, key: publishedFixture.key };
	expect(matchAdyenTenant({ headers, body: rawBody })).toEqual({
		linkType: 'merchant_account',
		externalId: 'TestMerchant',
	});
	const handler = adyenWebhooks.notifications.management.handler;
	expect(await handler(signingCtx, { headers, payload, rawBody })).toEqual({
		success: true,
		statusCode: 202,
		data: payload,
	});
	expect(
		await handler(signingCtx, {
			headers,
			payload,
			rawBody: JSON.stringify(payload),
		}),
	).toMatchObject({ success: false, statusCode: 401 });
});

it('accepts both webhook formats after Hub verification without a signing key', async () => {
	const standard = publishedFixture.body;
	await expect(
		adyenWebhooks.notifications.standard.handler(
			{ ...ctx, key: '' },
			{
				headers: {},
				payload: standard,
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({ success: true, statusCode: 200, data: standard });
	const management = {
		type: 'merchant.created',
		data: { merchantId: 'TestMerchant' },
	};
	await expect(
		adyenWebhooks.notifications.management.handler(
			{ ...ctx, key: '' },
			{
				headers: {},
				rawBody: JSON.stringify(management),
				payload: management,
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({
		success: true,
		statusCode: 200,
		data: management,
	});
});
