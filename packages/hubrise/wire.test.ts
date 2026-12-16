import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { HubRiseOperationId } from './index';
import { hubrise, hubriseEndpointSchemas } from './index';
import cases from './wire-cases.json';

const accessToken = 'local-hubrise-demo';
const api = () =>
	createCorsair({ plugins: [hubrise({ accessToken })] }).hubrise.api;
const location_id = '3r4s3-1';
function reply(body: unknown, status = 200, headers?: Record<string, string>) {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(body, { status, headers }));
}
function request(method: string, path: string) {
	const [url, opts] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(url)).toBe('https://api.hubrise.com/v1' + path);
	expect(opts?.method).toBe(method);
	expect(new Headers(opts?.headers).get('X-Access-Token')).toBe(accessToken);
	expect(new Headers(opts?.headers).get('Authorization')).toBeNull();
	return opts;
}
it('reads a page of orders and reuses the X-Cursor-Next token', async () => {
	reply([{ id: 'ord1', location_id, status: 'new' }], 200, {
		'X-Cursor-Next': 'next+/',
	});
	await expect(api().orders.list({ count: 2, status: 'new' })).resolves.toEqual(
		{
			items: [{ id: 'ord1', location_id, status: 'new' }],
			nextCursor: 'next+/',
		},
	);
	request('GET', '/location/orders?count=2&status=new');
	reply([]);
	await expect(api().orders.list({ cursor: 'next+/' })).resolves.toEqual({
		items: [],
		nextCursor: undefined,
	});
	request('GET', '/location/orders?cursor=next%2B%2F');
});
it('uses a raw array for a catalog stock patch with decimal quantities', async () => {
	const body = [
		{ sku_ref: 'S-1', stock: '3.125' },
		{ option_ref: 'O-1', stock: null },
	];
	reply(body);
	await expect(
		api().inventory.patchForCatalog({ catalog_id: 'cat/a', location_id, body }),
	).resolves.toEqual(body);
	expect(
		JSON.parse(
			String(
				request('PATCH', '/catalogs/cat%2Fa/locations/3r4s3-1/inventory')?.body,
			),
		),
	).toEqual(body);
});
it('sends an order line deletion and preserves the response state', async () => {
	const body = {
		items: [{ id: 'line_1', deleted: true as const }],
		status: 'accepted' as const,
	};
	reply({ id: 'ord1', location_id, ...body });
	await expect(
		api().orders.update({ location_id, order_id: 'ord1', body }),
	).resolves.toHaveProperty('items.0.deleted', true);
	expect(
		JSON.parse(
			String(request('PATCH', '/locations/3r4s3-1/orders/ord1')?.body),
		),
	).toEqual(body);
});
it('accepts a delivery quote without a request body or an automatic retry', async () => {
	reply({ message: 'Service unavailable' }, 503);
	await expect(
		api().deliveryQuotes.accept({
			location_id,
			order_id: 'ord1',
			id: 'quote_1',
		}),
	).rejects.toThrow('HubRise HTTP 503: Service unavailable');
	expect(
		request(
			'POST',
			'/locations/3r4s3-1/orders/ord1/delivery_quotes/quote_1/accept',
		)?.body,
	).toBeUndefined();
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('configures a passive callback and carries its response event map', async () => {
	const body = {
		url: null,
		events: { order: ['create', 'update'] as ('create' | 'update')[] },
	};
	reply(body);
	await expect(api().callbacks.upsert({ body })).resolves.toEqual(body);
	expect(JSON.parse(String(request('POST', '/callback')?.body))).toEqual(body);
});
it.each(['', ' ', '-'])(
	'keeps the upstream error for customer field value %j',
	async (s) => {
		reply(
			{
				message:
					'Invalid customer properties. Contact integration@hubrise.com.',
			},
			400,
		);
		await expect(
			api().customers.create({
				customer_list_id: 'list1',
				body: { first_name: s, phone_access_code: s },
			}),
		).rejects.toThrow(
			'HubRise HTTP 400: Invalid customer properties. Contact integration@hubrise.com.',
		);
		expect(
			JSON.parse(
				String(request('POST', '/customer_lists/list1/customers')?.body),
			),
		).toEqual({ first_name: s, phone_access_code: s });
	},
);
it('redacts phone access codes and order collection codes at any depth', async () => {
	reply({
		id: 'ord1',
		status: 'new',
		collection_code: 'test-pin',
		customer: {
			id: 'aa',
			phone_access_code: 'test-access',
			phone: '+44123456789',
		},
		delivery: { driver_phone_access_code: 'drv' },
	});
	await expect(api().orders.getCurrent({ order_id: 'ord1' })).resolves.toEqual({
		id: 'ord1',
		status: 'new',
		customer: { id: 'aa' },
		delivery: {},
	});
});
it('keeps guest order IDs nullable and accepts the documented waiting statuses', async () => {
	reply({ id: 'ord1', customer: { id: null } });
	await expect(
		api().orders.getCurrent({ order_id: 'ord1' }),
	).resolves.toHaveProperty('customer.id', null);
	for (const status of ['pickup_waiting', 'dropoff_waiting'] as const) {
		const body = { carrier: 'mock-carrier', status };
		reply({ id: 'delivery1', status });
		await expect(
			api().deliveries.create({ location_id: 'loc1', order_id: 'ord1', body }),
		).resolves.toHaveProperty('status', status);
		expect(
			JSON.parse(
				String(request('POST', '/locations/loc1/orders/ord1/delivery')?.body),
			),
		).toEqual(body);
	}
});
it('reports invalid record values without exposing customer-supplied keys', async () => {
	const privateRecord = { 'contact@example.test': undefined };
	const customer = {
		customer_list_id: 'list1',
		body: { custom_fields: privateRecord },
	};
	await expect(api().customers.create(customer as never)).rejects.toThrow(
		/^Invalid HubRise input\. body\.custom_fields: /,
	);
	const order = {
		body: {
			status: 'new',
			payments: [{ name: 'test', amount: '1.00 EUR', info: privateRecord }],
		},
	};
	await expect(api().orders.create(order as never)).rejects.toThrow(
		/^Invalid HubRise input\. body\.payments\.0\.info: /,
	);
	expect(fetch).not.toHaveBeenCalled();
});
it('returns a long rate limit immediately and preserves the vendor error', async () => {
	reply({ message: 'Too many requests' }, 429, { 'Retry-After': '500' });
	await expect(api().orders.list({})).rejects.toThrow(
		'HubRise HTTP 429: Too many requests',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});
it.each(cases)(
	'$method $route maps to $name',
	async ({ name, method, route, args }) => {
		const status = method === 'GET' ? 200 : 204;
		jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status }));
		const a = api() as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		const [group, action] = name.split('.') as [string, string];
		expect(
			hubriseEndpointSchemas[name as HubRiseOperationId].input.safeParse(args)
				.success,
		).toBe(true);
		await expect(a[group]?.[action]?.(args)).resolves.toEqual({
			ok: true,
			status,
		});
		request(
			method,
			route
				.slice(3)
				.replace(/\{(\w+)\}/g, (_, k: string) =>
					String((args as Record<string, unknown>)[k]),
				) + new URL(String(jest.mocked(fetch).mock.lastCall?.[0])).search,
		);
	},
);

it('creates status-only orders and rejects missing status or mixed customer selectors', async () => {
	reply({ id: 'ord1', status: 'new' }, 201);
	await expect(
		api().orders.create({ body: { status: 'new' } }),
	).resolves.toHaveProperty('id', 'ord1');
	expect(JSON.parse(String(request('POST', '/location/orders')?.body))).toEqual(
		{ status: 'new' },
	);
	await expect(api().orders.create({ body: {} } as never)).rejects.toThrow(
		'Invalid HubRise input.',
	);
	await expect(
		api().orders.create({
			body: {
				status: 'new',
				customer_id: '123',
				customer: { first_name: 'Jo' },
			},
		}),
	).rejects.toThrow('Choose an existing customer ID');
	await expect(
		api().orders.create({ body: { status: 'new', customer_list_id: '123' } }),
	).rejects.toThrow('Choose an existing customer ID');
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('sends the documented private ref filter with catalog images', async () => {
	reply([]);
	await expect(
		api().catalogImages.list({ catalog_id: 'cat1', private_ref: 'sample/ref' }),
	).resolves.toEqual([]);
	request('GET', '/catalogs/cat1/images?private_ref=sample%2Fref');
});
it('redacts a short customer name echoed by HubRise', async () => {
	reply({ message: 'Name Jo is invalid.' }, 400);
	await expect(
		api().customers.create({
			customer_list_id: 'list1',
			body: { first_name: 'Jo' },
		}),
	).rejects.toThrow('HubRise HTTP 400: Name [REDACTED] is invalid.');
});

it('uses the factory credential when the default database account has no stored key', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'hubrise');
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			plugins: [hubrise({ accessToken })],
		});
		const { keys, api } = corsair.hubrise;
		await keys.issue_new_dek();
		expect(await keys.get_access_token()).toBeNull();
		reply({ id: 'loc1' });
		await api.locations.current({});
		request('GET', '/location');
	} finally {
		await database.cleanup();
	}
});
