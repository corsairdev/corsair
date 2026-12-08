import { createHash, generateKeyPairSync, verify } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { ebay, ebayOAuth } from './index';

const { api } = createCorsair({
	plugins: [ebay({ key: 'mock-seller-token', sandbox: true })],
}).ebay;

beforeEach(() => {
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it('follows the order offset in the returned next link', async () => {
	const first = {
		total: 2,
		limit: 1,
		offset: 0,
		orders: [{ orderId: '12-34567-89012' }],
		next: 'https://api.sandbox.ebay.com/sell/fulfillment/v1/order?limit=1&offset=1',
	};
	const second = {
		total: 2,
		limit: 1,
		offset: 1,
		orders: [{ orderId: '12-34567-89013' }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const result = await api.orders.list({ limit: '1', offset: '0' });
	expect(result).toEqual(first);
	const nextOffset =
		new URL(result.next ?? '').searchParams.get('offset') ?? '0';
	await expect(
		api.orders.list({ limit: '1', offset: nextOffset }),
	).resolves.toEqual(second);
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		[
			'https://api.sandbox.ebay.com/sell/fulfillment/v1/order?limit=1&offset=0',
			'GET',
			undefined,
		],
		[
			'https://api.sandbox.ebay.com/sell/fulfillment/v1/order?limit=1&offset=1',
			'GET',
			undefined,
		],
	]);
});

it('sends the documented shipping fulfillment body', async () => {
	const body = {
		lineItems: [{ lineItemId: '1234567890', quantity: 1 }],
		shippingCarrierCode: 'USPS',
		trackingNumber: '12345678901234567890',
	};
	const location =
		'https://api.sandbox.ebay.com/sell/fulfillment/v1/order/12-34567-89012/shipping_fulfillment/9405509699937003457459';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response(null, { status: 201, headers: { Location: location } }),
		);
	await expect(
		api.orders.createShippingFulfillment({
			orderId: '12-34567-89012',
			...body,
		}),
	).resolves.toEqual({ location });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.sandbox.ebay.com/sell/fulfillment/v1/order/12-34567-89012/shipping_fulfillment',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		lineItems: [{ lineItemId: '1234567890', quantity: 1 }],
		shippingCarrierCode: 'USPS',
		trackingNumber: '12345678901234567890',
	});
});

it('deletes a disabled notification subscription', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api.subscription.delete({ subscription_id: 'sub-1234' }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.sandbox.ebay.com/commerce/notification/v1/subscription/sub-1234',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('preserves an eBay errors envelope', async () => {
	const response = {
		errors: [
			{
				errorId: 11001,
				domain: 'ACCESS',
				category: 'REQUEST',
				message: 'Invalid access token',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response, { status: 401 }));
	const error = await api.orders.list({}).catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		message: 'eBay 401: Invalid access token',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.sandbox.ebay.com/sell/fulfillment/v1/order',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('uses the eBay OAuth URLs and sends bearer credentials to the matching sandbox', async () => {
	expect(ebayOAuth({ sandbox: true })).toMatchObject({
		authUrl: 'https://auth.sandbox.ebay.com/oauth2/authorize',
		tokenUrl: 'https://api.sandbox.ebay.com/identity/v1/oauth2/token',
		tokenAuthMethod: 'basic',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ orders: [] }));
	await expect(api.orders.list({})).resolves.toEqual({ orders: [] });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.sandbox.ebay.com/sell/fulfillment/v1/order');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-seller-token',
	);
});

it('signs the exact refund body and request path for eBay', async () => {
	const pair = generateKeyPairSync('ed25519');
	const client = createCorsair({
		plugins: [
			ebay({
				key: 'fixture-seller-access',
				sandbox: true,
				refundSigning: {
					privateKey: String(
						pair.privateKey.export({ type: 'pkcs8', format: 'pem' }),
					),
					publicKeyJwe: 'fixture.public.key',
				},
			}),
		],
	}).ebay.api;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ refundId: 'refund-fixture' }));
	await client.orders.issueRefund({
		order_id: '12-34567-89012',
		reasonForRefund: 'BUYER_CANCEL',
		orderLevelRefundAmount: { value: '10.00', currency: 'USD' },
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://apiz.sandbox.ebay.com/sell/fulfillment/v1/order/12-34567-89012/issue_refund',
	);
	const headers = new Headers(init?.headers);
	expect(init?.body).toBeInstanceOf(Blob);
	const sentBody = await (init?.body as Blob).text();
	expect(headers.get('content-type')).toBe('application/json');
	const digest = `sha-256=:${createHash('sha256').update(sentBody).digest('base64')}:`;
	expect(headers.get('content-digest')).toBe(digest);
	const parameters =
		headers.get('signature-input')?.slice('sig1='.length) ?? '';
	expect(parameters).toMatch(
		/^\("content-digest" "x-ebay-signature-key" "@method" "@path" "@authority"\);created=\d+$/,
	);
	const signatureBase = [
		`"content-digest": ${digest}`,
		'"x-ebay-signature-key": fixture.public.key',
		'"@method": POST',
		'"@path": /sell/fulfillment/v1/order/12-34567-89012/issue_refund',
		'"@authority": apiz.sandbox.ebay.com',
		`"@signature-params": ${parameters}`,
	].join('\n');
	const signature = headers.get('signature')?.match(/^sig1=:(.*):$/)?.[1] ?? '';
	expect(
		verify(
			null,
			Buffer.from(signatureBase),
			pair.publicKey,
			Buffer.from(signature, 'base64'),
		),
	).toBe(true);
});
