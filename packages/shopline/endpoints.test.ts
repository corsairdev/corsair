import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { shoplineEndpointMeta } from './endpoints/catalog';
import { shopline } from './index';

const handle = 'example-store';
const origin = `https://${handle}.myshopline.com`;
const token = 'mock-shopline-private-token';
const version = '/admin/openapi/v20261201';
const itemId = '5703943240925324252';
const locationId = '5421703880295066100';
function reply(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});
}
function connector() {
	return createCorsair({
		plugins: [shopline({ key: token, shopHandle: handle })],
	}).shopline;
}
afterEach(() => jest.restoreAllMocks());

it('extracts page_info from the same-store Link header and sends it for the next product page', async () => {
	const path = version + '/products/products.json';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply({ products: [] }, 200, {
				Link: `<${origin}${path}?limit=1&page_info=cursor%2B2>; rel="next", <https://example.com${path}?page_info=ignored>; rel="previous"`,
			}),
		)
		.mockResolvedValueOnce(reply({ products: [] }));
	const c = connector();
	const first = await c.api.products.list({ limit: '1' });
	expect(first).toMatchObject({ products: [], pageInfo: { next: 'cursor+2' } });
	expect(first.pageInfo?.previous).toBeUndefined();
	await c.api.products.list({ page_info: first.pageInfo?.next, limit: '1' });
	expect(
		new URL(String(mock.mock.calls[1]?.[0])).searchParams.get('page_info'),
	).toBe('cursor+2');
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe(`Bearer ${token}`);
});

it('loads stored handle and token independently, falling back only for the default account', async () => {
	const env = createTestDatabase();
	try {
		await createIntegrationAndAccount(env.db, 'shopline');
		const { shopline: c } = createCorsair({
			plugins: [shopline({ key: token, shopHandle: handle })],
			database: env.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await c.keys.issue_new_dek();
		expect(await c.keys.get_api_key()).toBeNull();
		expect(await c.keys.get_shop_handle()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				reply({ data: { name: 'Example Shop' } }),
			);
		await c.api.store.get({});
		await c.keys.set_shop_handle('tenant-shop');
		await c.api.store.get({});
		await c.keys.set_api_key('mock-shopline-stored-token');
		await c.api.store.get({});
		expect(
			mock.mock.calls.map(([url, init]) => [
				new URL(String(url)).hostname,
				new Headers(init?.headers).get('Authorization'),
			]),
		).toEqual([
			[handle + '.myshopline.com', `Bearer ${token}`],
			['tenant-shop.myshopline.com', `Bearer ${token}`],
			['tenant-shop.myshopline.com', 'Bearer mock-shopline-stored-token'],
		]);
	} finally {
		env.cleanup();
	}
});

it('adjusts inventory using the documented path, field names and numeric delta', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply({
			inventory_item_id: itemId,
			location_id: locationId,
			available_adjustment: -10,
		}),
	);
	await connector().api.inventory.adjust({
		inventory_item_id: itemId,
		location_id: locationId,
		available_adjustment: -10,
	});
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${origin}${version}/inventory_levels/adjust.json`);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json; charset=utf-8',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		inventory_item_id: itemId,
		location_id: locationId,
		available_adjustment: -10,
	});
	expect(shoplineEndpointMeta['inventory.adjust'].riskLevel).toBe(
		'destructive',
	);
	expect(shoplineEndpointMeta['orders.refund'].riskLevel).toBe('destructive');
});

it('keeps an unexpected 2xx write successful after removing checkout credentials', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(
				[
					'ok',
					{ checkout_token: 'mock-hidden', bank_account_number: '0000000' },
				],
				201,
			),
		);
	await expect(
		connector().api.products.create({ product: { title: 'Wool beanie' } }),
	).resolves.toEqual({ success: true, status: 201, body: ['ok', {}] });
});

it('returns a provider error with empty and punctuation-only customer fields', async () => {
	const message = 'Enter a valid customer name.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => reply({ message }, 400));
	await expect(
		connector().api.customers.create({
			customer: { first_name: '', last_name: '' },
		}),
	).rejects.toThrow(message);
	await expect(
		connector().api.customers.create({
			customer: { first_name: ' ', last_name: '-' },
		}),
	).rejects.toThrow(message);
});

it('authenticates the raw product event and rejects a mismatched store', async () => {
	const secret = 'mock private-app webhook signing secret';
	const c = createCorsair({
		plugins: [shopline({ shopHandle: handle, webhookSecret: secret })],
	});
	const body = { id: itemId, title: 'Wool beanie' };
	const raw = JSON.stringify(body, null, 2);
	const headers = {
		'X-Shopline-Shop-Domain': handle + '.myshopline.com',
		'X-Shopline-Topic': 'products/create',
		'X-Shopline-Hmac-Sha256': createHmac('sha256', secret)
			.update(raw)
			.digest('hex'),
	};
	await expect(processWebhook(c, headers, raw)).resolves.toMatchObject({
		action: 'products.create',
		response: { success: true },
	});
	await expect(
		c.shopline.webhooks.products.create.handler({
			payload: body,
			headers,
			rawBody: raw,
		}),
	).resolves.toMatchObject({ success: true, data: { id: itemId } });
	await expect(
		processWebhook(c, headers, JSON.stringify(body)),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	await expect(
		processWebhook(
			c,
			{ ...headers, 'X-Shopline-Shop-Domain': 'another.myshopline.com' },
			raw,
		),
	).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
});

it('does not retry an order-line discount after a server error', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ message: 'Temporary failure' }, 503));
	const c = connector();
	await expect(
		c.api.editOrderCombinationInterface.addProductDiscount({
			request: { id: itemId, line_item_id: 'example-line', discount: {} },
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('masks personal data in customer events and validates the email flag', async () => {
	const secret = 'mock private-app signing secret';
	const after = jest.fn();
	const c = createCorsair({
		plugins: [
			shopline({
				shopHandle: handle,
				webhookSecret: secret,
				webhookHooks: { customers: { update: { after } } },
			}),
		],
	});
	const deliver = (verified_email: unknown) => {
		const raw = JSON.stringify({
			id: itemId,
			verified_email,
			birthday: '2000-01-01',
			nick_name: 'Example nickname',
			default_address: { address1: '123 Example St', zip: '00000' },
		});
		return processWebhook(
			c,
			{
				'X-Shopline-Shop-Domain': handle + '.myshopline.com',
				'X-Shopline-Topic': 'customers/update',
				'X-Shopline-Hmac-Sha256': createHmac('sha256', secret)
					.update(raw)
					.digest('hex'),
			},
			raw,
		);
	};
	await expect(deliver(false)).resolves.toMatchObject({
		response: { success: true },
	});
	expect(after.mock.calls[0]?.[1]).toEqual({
		success: true,
		data: { id: itemId, verified_email: false },
	});
	await expect(deliver('false')).resolves.toMatchObject({
		response: { success: false, statusCode: 400 },
	});
});
