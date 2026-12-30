// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests'; // Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { prestashop } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const expectedXml: Record<string, string> = JSON.parse(
	readFileSync(join(__dirname, 'xml-cases.json'), 'utf8'),
);
const baseUrl = 'https://shop.example.org/sub/';
const plugin = prestashop({
	key,
	baseUrl,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).prestashop.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		const files: Record<string, string> = {
			'images.getProductImage': 'image/png',
		};
		const mime = files[c.id];
		mock.mockResolvedValueOnce(
			mime
				? new Response(new Uint8Array([1, 2, 3]), {
						headers: { 'Content-Type': mime },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		if (mime)
			expect(result).toMatchObject({
				contentBase64: 'AQID',
				contentType: mime,
				byteLength: 3,
			});
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://shop.example.org/sub' + c.path,
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe(
			'Basic ' + Buffer.from(key + ':').toString('base64'),
		);
		expect(url.searchParams.get('output_format')).toBe(
			c.id === 'images.getProductImage' ? null : 'JSON',
		);
		url.searchParams.delete('output_format');
		if (c.id === 'images.addProductImage') {
			const file = (init?.body as FormData).get('image') as File;
			expect(file.type).toBe('image/png');
			expect(new Uint8Array(await file.arrayBuffer())).toEqual(
				new Uint8Array([1, 2, 3]),
			);
		} else expect(init?.body).toBe(expectedXml[c.id]);
		expect([...url.searchParams]).toEqual(
			Object.entries(c.args)
				.filter(([k]) => !['id', 'productId', 'imageId', 'body'].includes(k))
				.map(([k, v]) => [k, String(v)]),
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response(mime ? null : 'invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'products.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_base_url: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({ key: saved, baseUrl });
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
it.each([
	'http://shop.example.org',
	'https://user@shop.example.org',
	'file:///tmp/test',
])('refuses unsafe server %s', async (baseUrl) => {
	const account = createCorsair({
		plugins: [prestashop({ key, baseUrl })],
	}).prestashop;
	await expect(account.api.products.list({ limit: '0,1' })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
const vendorCases: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'vendor-samples.json'), 'utf8'),
);
it.each(vendorCases)(
	'checks the documented %s shape through transport',
	async (id, value) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(reply(value, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	mock.mockRejectedValueOnce(new Error('connection reset'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it.each(
	Object.entries({
		'products.create': ['price', 'reference', 'name'],
		'addresses.create': [
			'id_country',
			'alias',
			'lastname',
			'firstname',
			'address1',
			'city',
		],
		'categories.create': ['active', 'name', 'link_rewrite'],
		'combinations.create': ['id_product', 'minimal_quantity'],
		'contacts.create': ['name'],
		'contentManagementSystem.create': ['meta_title', 'link_rewrite'],
		'countries.create': [
			'id_zone',
			'iso_code',
			'contains_states',
			'need_identification_number',
			'display_tax_label',
			'name',
		],
		'groups.create': ['price_display_method', 'name'],
		'guests.create': ['id_customer'],
		'imageTypes.create': ['name', 'width', 'height'],
		'languages.create': [
			'name',
			'iso_code',
			'date_format_lite',
			'date_format_full',
		],
		'manufacturers.create': ['name'],
		'priceRanges.create': ['id_carrier', 'delimiter1', 'delimiter2'],
		'productCustomizationFields.create': [
			'id_product',
			'type',
			'required',
			'name',
		],
		'productFeatureValues.create': ['id_feature', 'value'],
		'productFeatures.create': ['name'],
		'productOptionValues.create': ['id_attribute_group', 'name'],
		'productOptions.create': ['group_type', 'name', 'public_name'],
		'productSuppliers.create': [
			'id_product',
			'id_product_attribute',
			'id_supplier',
		],
		'states.create': ['id_zone', 'id_country', 'iso_code', 'name'],
		'stockMovementReasons.create': ['name'],
		'suppliers.create': ['name'],
		'tags.create': ['id_lang', 'name'],
		'warehouses.create': [
			'id_address',
			'id_employee',
			'id_currency',
			'reference',
			'name',
			'management_type',
		],
		'weightRanges.create': ['id_carrier', 'delimiter1', 'delimiter2'],
		'zones.create': ['name'],
	}),
)('sends the required fields on %s', (id, fields) => {
	const c = cases.find((x) => x.id === id)!;
	const input = endpointSchemas[c.id].input.parse(c.args) as { body: object };
	for (const key of fields) expect(input.body).toHaveProperty(key);
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'products.list')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { passwd: true },
	};
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), ...content, passwd: key }, 200),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it.each(['/shop', '/shop/admin123/index.php?tab=1#section'])(
	'preserves the context of a pasted browser address',
	async (path) => {
		const c = cases[0]!;
		mock.mockResolvedValueOnce(reply(c.response, 200));
		const account = createCorsair({
			plugins: [
				prestashop({ key, baseUrl: 'https://shop.example.org' + path }),
			],
		}).prestashop;
		await account.api.products.list({ limit: '0,1' });
		expect(new URL(String(mock.mock.calls[0]?.[0])).pathname).toBe(
			'/shop/api/products',
		);
		expect(String(mock.mock.calls[0]?.[0])).not.toMatch(/tab=|#section/);
	},
);
it('uses delivery and a product_quantity field on order details', () => {
	expect(
		endpointSchemas['deliveries.get'].output.safeParse({ delivery: { id: 1 } })
			.success,
	).toBe(true);
	expect(expectedXml['orderDetails.update']).toContain(
		'<product_quantity>2</product_quantity>',
	);
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'prestashop');
		const account = createCorsair({
			plugins: [prestashop()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).prestashop;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(baseUrl);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.products.list({ limit: '0,1' })).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [prestashop({ key: bad, baseUrl })],
	}).prestashop;
	const error = await account.api.products
		.list({ limit: '0,1' })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'products.list')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});

it('R9 removes PUT replacements from every resource', () =>
	expect(
		Object.keys(endpointMeta).filter((k) => k.includes('.replace')),
	).toEqual([]));
it.each(['orderSlip.create', 'orderSlip.update'] as const)(
	'R9 requires approval for a credit slip %s',
	(k) => expect(endpointMeta[k].riskLevel).toBe('destructive'),
);
it.each([
	['groups.update', 'reduction'],
	['currencies.update', 'conversion_rate'],
	['products.update', 'price'],
	['combinations.update', 'price'],
] as const)('R9 limits money changes on %s', async (id, k) => {
	const args = { id: 1, body: { [k]: 90 } };
	expect(endpointSchemas[id].input.safeParse(args).success).toBe(false);
	expect(Reflect.get(endpointMeta, id + 'WithStatus')?.riskLevel).toBe(
		'destructive',
	);
});
it.each([
	['carts.create', 'cart_rows', 'cart_row'],
	[
		'combinations.createWithStatus',
		'product_option_values',
		'product_option_value',
	],
	['products.updateWithStatus', 'categories', 'category'],
])('R9 sends nested %s associations', async (id, key, tag) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, {
		...c.args,
		body: { associations: { [key!]: [{ id: 3 }] } },
	});
	expect(String(mock.mock.calls[0]![1]?.body)).toContain(
		'<associations><' +
			key +
			'><' +
			tag +
			'><id>3</id></' +
			tag +
			'></' +
			key +
			'></associations>',
	);
});
it('R9 filters a pasted admin address by date and order state', async () => {
	const app = createCorsair({
		plugins: [
			prestashop({
				key,
				baseUrl:
					'https://shop.example.org/sub/admin123/index.php/sell/catalog/products?_token=test',
			}),
		],
	}).prestashop;
	mock.mockResolvedValueOnce(reply({ orders: [] }, 200));
	await app.api.orders.list({
		date: 1,
		'filter[current_state]': '[1|2]',
		'filter[date_add]': '[2026-01-01,2026-02-01]',
		display: '[id,reference]',
	});
	const u = new URL(String(mock.mock.calls[0]![0]));
	expect(u.pathname).toBe('/sub/api/orders');
	expect(u.searchParams.get('date')).toBe('1');
	expect(u.searchParams.has('_token')).toBe(false);
});
it('identifies invalid product IDs', async () => {
	await expect(call('products.get', { id: {} })).rejects.toThrow('id');
	expect(mock).not.toHaveBeenCalled();
});
it('keeps a two-letter shop subdirectory', async () => {
	const shop = createCorsair({
		plugins: [prestashop({ key, baseUrl: 'https://shop.example.org/ps/' })],
	}).prestashop;
	mock.mockResolvedValueOnce(reply({ products: [] }, 200));
	await shop.api.products.list({});
	expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(
		'/ps/api/products',
	);
});
it('keeps a missing translation on creation', async () => {
	const c = cases.find((x) => x.id === 'products.create')!;
	mock.mockResolvedValueOnce(
		reply({ product: { id: 1, name: [{ id: 2, value: null }] } }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ product: { id: 1 } });
});
