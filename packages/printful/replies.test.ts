import { createCorsair } from 'corsair/core';
import { printfulEndpointMeta } from './endpoints/catalog';
import { printfulOperations } from './endpoints/manifest';
import { printful } from './index';

// Replies Printful sent on 2026-12-22, cut down to the parts its reference
// describes differently. Each one used to fail the output check.

const { api } = createCorsair({
	plugins: [printful({ key: 'mock-private-token' })],
}).printful;

beforeEach(() =>
	jest.spyOn(console, 'warn').mockImplementation(() => undefined),
);
afterEach(() => jest.restoreAllMocks());

// `unknown` because each reply has its own shape.
function answer(body: unknown) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body));
}

const options = [
	{ id: 'embroidery_type', value: 'flat' },
	{ id: 'thread_colors', value: [] },
	{ id: 'thread_colors_chest_left', value: ['#FFFFFF', '#000000'] },
	{ id: 'lifelike', value: false },
];

it('reads synced products whose options hold lists and booleans', async () => {
	const variant = { id: 1, sync_product_id: 5, options };
	const product = {
		code: 200,
		result: { sync_product: { id: 5 }, sync_variants: [variant] },
	};
	answer(product);
	await expect(api.products.get({ id: '5' })).resolves.toEqual(product);
	await expect(api.syncProducts.get({ id: '5' })).resolves.toEqual(product);
	const one = { code: 200, result: variant };
	answer(one);
	await expect(api.products.getSyncVariantById({ id: '1' })).resolves.toEqual(
		one,
	);
});

it('sends thread colors as the list Printful takes', async () => {
	const fetch = answer({ code: 200, result: { id: 5 } });
	await api.products.create({
		sync_product: { name: 'Tee' },
		sync_variants: [
			{
				variant_id: 4011,
				files: [{ url: 'https://example.com/a.png' }],
				options: [{ id: 'thread_colors_chest_left', value: ['#FFFFFF'] }],
			},
		],
	});
	const sent = JSON.parse(String(fetch.mock.calls[0]?.[1]?.body));
	expect(sent.sync_variants[0].options).toEqual([
		{ id: 'thread_colors_chest_left', value: ['#FFFFFF'] },
	]);
});

it('reads v1 catalog maps that arrive as lists', async () => {
	const products = {
		code: 200,
		result: [
			{
				id: 71,
				options: [
					{
						id: 'thread_colors',
						values: { '#FFFFFF': '1801 White' },
						additional_price_breakdown: [],
					},
					{
						id: 'inside_pocket',
						values: ['Yes', 'No'],
						additional_price_breakdown: { flat: '0.00', '3d': '1.50' },
					},
				],
			},
		],
	};
	answer(products);
	await expect(api.legacyCatalog.listProducts({})).resolves.toEqual(products);
});

it('reads the wrapped v1 category list', async () => {
	const body = {
		code: 200,
		result: { categories: [{ id: 24, parent_id: 6, title: 'T-shirts' }] },
	};
	answer(body);
	await expect(api.legacyCatalog.getCategories({})).resolves.toEqual(body);
});

it('reads v2 option values sent as a map or a list', async () => {
	const body = {
		data: {
			id: 71,
			product_options: [
				{ name: 'lifelike', type: 'bool', values: [true, false] },
				{ name: 'license_type', type: 'array', values: { NCAA: 'NCAA' } },
			],
		},
	};
	answer(body);
	await expect(api.catalog.getProduct({ id: 71 })).resolves.toEqual(body);
});

it('reads hex colors, one-variant images and disabled webhooks', async () => {
	const templates = { data: [{ background_color: '#008db5' }] };
	answer(templates);
	await expect(api.catalog.listMockupTemplates({ id: 71 })).resolves.toEqual(
		templates,
	);
	const images = { data: { catalog_variant_id: 4011, images: [] } };
	answer(images);
	await expect(api.catalog.listVariantImages({ id: 4011 })).resolves.toEqual(
		images,
	);
	const webhooks = { code: 200, result: { url: null, types: [], params: [] } };
	answer(webhooks);
	await expect(api.legacyWebhooks.get({})).resolves.toEqual(webhooks);
});

it('reads amounts sent as numbers when an order is made', async () => {
	const order = {
		code: 200,
		result: {
			id: 12,
			status: 'draft',
			costs: { subtotal: 13.41, digitization: 6.5, tax: '2.05', total: 27.31 },
			retail_costs: { subtotal: 20, tax: null },
			items: [{ id: 1, price: 13.41, retail_price: '20.00', options }],
		},
	};
	answer(order);
	await expect(
		api.legacyOrders.create({
			recipient: { name: 'Ada' },
			items: [{ variant_id: 4011, quantity: 1 }],
		}),
	).resolves.toEqual(order);
});

it('reads a deleted product, shipping dates and one new order item', async () => {
	const deleted = { code: 200, result: [], extra: [] };
	answer(deleted);
	await expect(api.products.delete({ id: '5' })).resolves.toEqual(deleted);
	const rates = {
		code: 200,
		result: [{ id: 'STANDARD', minDeliveryDate: '2026-12-29' }],
	};
	answer(rates);
	await expect(
		api.legacyShipping.calculateRates({
			recipient: { country_code: 'US' },
			items: [{ variant_id: '4011', quantity: 1 }],
		}),
	).resolves.toEqual(rates);
	const item = { data: { id: 3, source: 'catalog' }, _links: {} };
	answer(item);
	await expect(
		api.orders.updateItem({
			order_id: '12',
			order_item_id: 3,
			source: 'catalog',
			catalog_variant_id: 4011,
			quantity: 2,
		}),
	).resolves.toEqual(item);
});

it('refuses a deleted product answer that is not empty', async () => {
	answer({ code: 200, result: [123] });
	await expect(api.products.delete({ id: '5' })).rejects.toThrow(
		'did not match its documented schema',
	);
});

it('sends the documented default region, which Printful requires', async () => {
	const fetch = answer({ data: [] });
	const region = () =>
		new URL(String(fetch.mock.calls.at(-1)?.[0])).searchParams.get(
			'selling_region_name',
		);
	await api.catalog.listProducts({});
	expect(region()).toBe('worldwide');
	await api.catalog.listProducts({ selling_region_name: 'europe' });
	expect(region()).toBe('europe');
	await api.catalog.listVariants({ id: 71 });
	expect(region()).toBe('worldwide');
	// Works without one, so nothing is added.
	await api.catalog.listMockupStyles({ id: 71 });
	expect(region()).toBeNull();
});

it('says a write landed when its reply is unreadable', async () => {
	answer({ code: 200, result: 'nope' });
	await expect(
		api.legacyOrders.create({
			recipient: { name: 'Ada' },
			items: [{ variant_id: 4011, quantity: 1 }],
		}),
	).rejects.toThrow('do not send it again');
	await expect(api.legacyOrders.get({ id: '12' })).rejects.toThrow(
		/^Printful legacyOrders\.get response did not match/,
	);
	// A quote saves nothing, so it can be asked for again.
	await expect(
		api.legacyShipping.calculateRates({
			recipient: { country_code: 'US' },
			items: [{ variant_id: '4011', quantity: 1 }],
		}),
	).rejects.toThrow(/^Printful legacyShipping\.calculateRates response/);
});

it('marks every read that is not a GET as safe to send again', () => {
	const get = new Set(
		printfulOperations.filter((o) => o.method === 'GET').map((o) => o.id),
	);
	const reads = Object.entries(printfulEndpointMeta)
		.filter(([id, meta]) => meta.riskLevel === 'read' && !get.has(id))
		.map(([id]) => id);
	const marked = printfulOperations
		.filter(({ readOnly }) => readOnly)
		.map(({ id }) => id);
	expect(marked.sort()).toEqual(reads.sort());
	expect(marked).toHaveLength(5);
});
