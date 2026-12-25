import { createCorsair } from 'corsair/core';
import { jumpseller } from './index';

const options = { login: 'fixture-login', key: 'fixture-token' };
const { api } = createCorsair({
	plugins: [jumpseller({ ...options, permissions: { mode: 'open' } })],
}).jumpseller;
// Some calls are made by name.
type Loose = Record<string, Record<string, (args: object) => Promise<object>>>;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const answer = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const body = () => JSON.parse(String(mock.mock.calls.at(-1)![1]!.body));

// The live answers without credentials, with a wrong token and with a wrong login on 25 December 2026.
it.each([
	'Authentication failed',
	'Wrong OAuth2 token provided',
	'Failed to Login',
])('reads "%s" as a refused sign-in', async (message) => {
	answer({ error: message, message }, 403);
	await expect(api.store.listLanguages({})).rejects.toMatchObject({
		status: 401,
	});
});

it('keeps a missing permission apart from a refused sign-in', async () => {
	answer({ message: 'Missing permissions.' }, 403);
	await expect(api.menus.list({})).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('lacks the permission'),
	});
});

it('says what a 404 can mean on a list and on a change', async () => {
	answer({ message: 'Customer not found: ann@example.com' }, 404);
	await expect(api.customerFields.list({ customer_id: 1 })).rejects.toThrow(
		'or it has none of these',
	);
	answer({ message: 'Email already registered: ann@example.com' }, 404);
	const error: Error = await api.customers
		.create({ email: 'ann@example.com' })
		.then(
			() => new Error('no failure'),
			(e) => e,
		);
	expect(error.message).toContain('a value is missing, taken or not accepted');
	expect(error.message).not.toContain('ann@');
});

const order = {
	id: 1026,
	status: 'Paid',
	checkout_url: 'https://your-store.jumpseller.com/checkout?token=abc',
	recovery_url: null,
	duplicate_url: 'https://your-store.jumpseller.com/cart/duplicate/abc',
	review_url: 'https://your-store.jumpseller.com/review/abc',
	tracking_url: 'https://carrier.example/t/1?token=kept',
	additional_information: 'https://example.com/reset?token=abc',
};
it('hides the links of an order wherever it comes, except in orders.getLinks', async () => {
	for (const [reply, run] of [
		[{ order }, () => api.orders.get({ id: 1026 })],
		[[{ order }], () => api.orders.list({})],
		[{ count: 1, orders: [order] }, () => api.orders.search({ query: 'ann' })],
		[{ order }, () => api.carts.get({ id: 1 })],
		[
			{ order_fulfillment: { id: 1, order } },
			() => api.fulfillments.get({ id: 1 }),
		],
	] as const) {
		answer(reply);
		const text = JSON.stringify(await run());
		expect(text).not.toMatch(/token=abc"?,"rec|duplicate\/abc|review\/abc/);
		expect(text).toContain('https://your-store.jumpseller.com/[set]');
		expect(text).toContain(order.tracking_url);
		expect(text).toContain(order.additional_information);
	}
	answer({ order });
	expect(await api.orders.getLinks({ id: 1026 })).toEqual({ order });
});

it('leaves out tokens, and refuses to save a hidden value', async () => {
	answer({ store: { name: 'A', hooks_token: 'private' } });
	expect(await api.store.getInfo({})).toEqual({ store: { name: 'A' } });
	const method = {
		id: 1,
		type: 'external',
		token: 'private',
		callback_url: 'https://rates.example.com/a?key=private',
		fetch_services_url: 'https://rates.example.com/b',
	};
	answer({ shipping_method: method });
	expect(await api.shippingMethods.get({ id: 1 })).toEqual({
		shipping_method: {
			id: 1,
			type: 'external',
			callback_url: 'https://rates.example.com/[set]',
			fetch_services_url: 'https://rates.example.com/[set]',
		},
	});
	await expect(
		api.shippingMethods.update({
			id: 1,
			callback_url: 'https://rates.example.com/[set]',
		}),
	).rejects.toThrow('stands for a value');
	await expect(
		api.webhooks.update({
			id: 1,
			event: 'order_paid',
			token: '*****************************ad2',
		}),
	).rejects.toThrow('token');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('always sends the safe status with a hidden product and a draft', async () => {
	answer({ product: { id: 1 } });
	await api.products.createHidden({ name: 'Shirt', price: 10 });
	expect(body()).toEqual({
		product: { name: 'Shirt', price: 10, status: 'disabled' },
	});
	answer({ page: { id: 1 } });
	await api.pages.createDraft({ title: 'About' });
	expect(body()).toEqual({ page: { title: 'About', status: 'draft' } });
});

it('returns the rates beside the carriers that gave none', async () => {
	const reply = {
		rates: [{ fulfillment_company: 'dhl', amount: '4.99' }],
		errors: [{ fulfillment_company: 'ctt', message: 'No service' }],
	};
	answer(reply);
	expect(
		await api.fulfillments.getRates({ order_id: 1, include_errors: true }),
	).toEqual(reply);
});

it('takes a document type by name or number, and a page template by name or id', async () => {
	const document = {
		order_id: 1,
		external_id: 'F-1',
		public_id: 'F-1',
		url: 'https://example.com/f',
	};
	for (const document_type of ['invoice', 1] as const) {
		answer({ order_document: {} });
		await api.documents.create({ ...document, document_type });
		expect(body().document.document_type).toBe(document_type);
	}
	answer({ page: { id: 1 } });
	await api.pages.setDisplay({ id: 1, template: 7, status: 'draft' });
	expect(body()).toEqual({ page: { template: 7, status: 'draft' } });
});

it.each([
	['products.update', 'product', { name: 'New' }],
	['products.setSelling', 'product', { price: 2 }],
	['pages.update', 'page', { body: '<p>Hi</p><script>greet()</script>' }],
	['pages.setDisplay', 'page', { permalink: 'about' }],
	['priceLists.update', 'price_list', { name: 'Wholesale' }],
])('%s sends the status the %s has along', async (id, name, change) => {
	const [group, verb] = id.split('.');
	const update = () =>
		(api as unknown as Loose)[group!]![verb!]!({ id: 7, ...change });
	answer({ [name]: { id: 7, status: 'hidden' } });
	answer({ [name]: { id: 7 } });
	expect(await update()).toEqual({ [name]: { id: 7 } });
	expect(mock.mock.calls.map(([, init]) => init!.method)).toEqual([
		'GET',
		'PUT',
	]);
	expect(body()).toEqual({ [name]: { ...change, status: 'hidden' } });
	// Without a status to keep, nothing is changed.
	for (const reply of [{}, { [name]: { id: 7 } }, []]) {
		mock.mockClear();
		answer(reply);
		await expect(update()).rejects.toThrow('nothing was changed');
		expect(mock).toHaveBeenCalledTimes(1);
	}
	mock.mockClear();
	answer({ [name]: { id: 7, status: 'hidden' } });
	answer({ message: 'Not saved' });
	await expect(update()).rejects.toThrow('Check the outcome');
});

it('makes an open order without a status, and sends the others as they are', async () => {
	const cart = { customer: { id: 1 }, products: [{ id: 2 }] };
	answer({ order: { id: 1 } });
	await api.orders.create({ ...cart, status: 'Created' });
	expect(body()).toEqual({ order: cart });
	answer({ order: { id: 1 } });
	await api.orders.create({ ...cart, status: 'Paid' });
	expect(body()).toEqual({ order: { ...cart, status: 'Paid' } });
});

describe('customerCategories.delete', () => {
	const remove = () => api.customerCategories.delete({ id: 9 });
	const list = (id: number, customer_category_id: number | null) => ({
		price_list: { id, status: 'public', customer_category_id },
	});
	const sent = () => mock.mock.calls.map(([, init]) => init!.method);

	it('deletes a category nothing uses, after it has read every page', async () => {
		answer(Array.from({ length: 100 }, (_, id) => list(id, null)));
		answer([list(100, 8)]);
		answer([{ promotion: { id: 1, customer_categories: [8] } }]);
		answer({ message: 'OK' });
		expect(await remove()).toEqual({ message: 'OK' });
		expect(sent()).toEqual(['GET', 'GET', 'GET', 'DELETE']);
		const second = new URL(String(mock.mock.calls[1]![0]));
		expect(second.searchParams.get('page')).toBe('2');
	});
	it('keeps one that a price list or promotion uses', async () => {
		answer(Array.from({ length: 100 }, (_, id) => list(id, null)));
		answer([list(100, 9)]);
		await expect(remove()).rejects.toThrow('price list 100 uses this category');
		answer([]);
		answer([{ promotion: { id: 4, customer_categories: [8, 9] } }]);
		await expect(remove()).rejects.toThrow('promotion 4 uses this category');
		expect(sent()).not.toContain('DELETE');
	});
	it('takes a store without the plan for promotions as one that has none', async () => {
		answer([]);
		answer(
			{
				message:
					'Promotion API endpoints are restricted to Pro plan and above.',
			},
			403,
		);
		answer({ message: 'OK' });
		expect(await remove()).toEqual({ message: 'OK' });
	});
	it('deletes only when each record says what it is for', async () => {
		answer([list(1, null)]);
		answer([
			{ promotion: { id: 2, customers: 'all' } },
			{
				promotion: {
					id: 3,
					customers: 'categories',
					customer_categories: [{ id: 8 }],
				},
			},
		]);
		answer({ message: 'OK' });
		expect(await remove()).toEqual({ message: 'OK' });
		mock.mockClear();
		answer([{ price_list: { id: 1 } }]);
		await expect(remove()).rejects.toThrow('nothing was deleted');
		for (const promotion of [
			{ id: 2 },
			{ id: 2, customers: 'categories' },
			{ id: 2, customers: 'not_in_categories', customer_categories: null },
			{ id: 2, customers: 'categories', customer_categories: 'vip' },
			{ id: 2, customer_categories: [{ name: 'vip' }] },
		]) {
			answer([]);
			answer([{ promotion }]);
			await expect(remove()).rejects.toThrow('nothing was deleted');
		}
		expect(sent()).not.toContain('DELETE');
	});
	it('stops when it cannot tell', async () => {
		answer({ message: 'Missing permissions.' }, 403);
		await expect(remove()).rejects.toThrow('nothing was deleted');
		for (const reply of [{}, [{}], [{ name: 'a' }]]) {
			answer(reply);
			await expect(remove()).rejects.toThrow('nothing was deleted');
		}
		await expect(remove()).rejects.toThrow('no answer');
		expect(sent()).not.toContain('DELETE');
	});
});

it('takes only the documented words for a finished change', async () => {
	for (const message of ['Product could not be deleted', 'Not saved', '']) {
		answer({ message });
		await expect(api.products.delete({ id: 1 })).rejects.toThrow(
			'Check the outcome',
		);
		answer({ message });
		await expect(
			api.stock.set({
				location_id: 1,
				product_id: 2,
				stock_unlimited: false,
				stock: 3,
			}),
		).rejects.toThrow('Check the outcome');
	}
	answer({ message: 'Stock location updated successfully.' });
	await api.stock.set({
		location_id: 1,
		product_id: 2,
		stock_unlimited: false,
		stock: 3,
	});
});

it('hides the link to a label outside fulfillments.getLabel', async () => {
	const label_url = 'https://bucket.example/label.pdf?X-Amz-Signature=private';
	answer([{ order_fulfillment: { id: 1, label_url } }]);
	expect(JSON.stringify(await api.fulfillments.list({}))).not.toContain(
		'private',
	);
	answer({ url: label_url, expires_at: '2027-01-01T00:00:00Z' });
	expect(await api.fulfillments.getLabel({ fulfillment_id: 1 })).toHaveProperty(
		'url',
		label_url,
	);
});

it('takes the items of a menu at every depth', async () => {
	const items = [
		{
			name: 'Shop',
			type: 'no_url' as const,
			children: [
				{
					name: 'New',
					type: 'products' as const,
					id: 3,
					children: [{ name: 'Us', type: 'contact' as const }],
				},
			],
		},
	];
	answer({ menu: { code: 'main' } });
	await api.menus.update({ code: 'main', items });
	expect(body()).toEqual({ menu: { items } });
});

const markup = [
	'<script src="https://evil.example/x.js"></script>',
	'< SCRIPT>x</script>',
	'<img src="x" onerror="x()">',
	'<img src=x/onerror=x()>',
	'<a href="javascript:x()">a</a>',
	'<a href="java&#115;cript&colon;x()">a</a>',
	'<a href="java&#x0a;script:x()">a</a>',
	'<iframe src="https://evil.example"></iframe>',
	'<a title=">" onclick="x()">a</a>',
	'<!-- <a title="--><img src=x onerror=x()>',
	'<style><a title="</style><img src=x onerror=x()>',
];
it.each(markup)('refuses %s in an ordinary edit', async (text) => {
	for (const run of [
		() => api.products.update({ id: 1, description: text }),
		() => api.products.createHidden({ name: 'a', price: 1, description: text }),
		() => api.categories.update({ id: 1, description: text }),
		() => api.pages.createDraft({ title: 'a', body: text }),
	])
		await expect(run()).rejects.toThrow('are not accepted here');
	expect(mock).not.toHaveBeenCalled();
});
it('checks a long text at once', async () => {
	answer({ category: { id: 1 } });
	const start = performance.now();
	for (const part of ['<', '<a ', ' on', '<a on', '< '])
		await api.categories
			.update({ id: 1, description: part.repeat(100_000) })
			.catch(() => undefined);
	// Before, 100,000 of the first one took more than ten seconds.
	expect(performance.now() - start).toBeLessThan(2000);
});
it('takes ordinary text and formatting', async () => {
	const description =
		'<h2 class="on">Learn JavaScript: the basics</h2><a href="https://example.org/a?on=1">Size = 4, based on = 5 &amp; more</a>';
	answer({ category: { id: 1 } });
	await api.categories.update({ id: 1, description });
	expect(body()).toEqual({ category: { description } });
});

// The calls are wrong on purpose, so the typed inputs are left aside.
it.each([
	['products.createHidden', { name: 'a', price: 1, status: 'available' }],
	['products.update', { id: 1, price: 2 }],
	['products.update', { id: 1, stock: 0 }],
	['products.update', { id: 1 }],
	['categories.update', { id: 1, permalink: 'a' }],
	['customers.update', { id: 1, email: 'ann@example.com' }],
	['customers.update', { id: 1, accepts_marketing: true }],
	['orders.update', { id: 1, status: 'Paid' }],
	['orders.update', { id: 1, tracking_number: '1' }],
	['orders.setShipment', { id: 1, tracking_number: '1' }],
	['pages.update', { id: 1, status: 'public' }],
	['digitalFiles.delete', { product_id: 25, digital_product_id: 104 }],
	['digitalFiles.get', { product_id: 25, digital_product_id: 104 }],
	[
		'menus.update',
		{
			code: 'main',
			items: [{ name: 'a', type: 'no_url', children: [{ nmae: 'typo' }] }],
		},
	],
	['orders.create', { customer: { id: 1 }, products: [{ id: 2 }] }],
	['pages.createDraft', { title: 'a', status: 'public' }],
	['fulfillments.create', { type: 'manual', location_id: '1' }],
	[
		'promotions.replace',
		{ id: 1, name: 'a', discount_target: 'order', enabled: false },
	],
	[
		'customerCategories.addCustomers',
		{ customer_category_id: 1, customers: [] },
	],
	[
		'customerCategories.addCustomers',
		{ customer_category_id: 1, customers: [{}] },
	],
	['products.setSelling', { id: 1, price: -1 }],
	['customFields.replace', { id: 1, label: 'a', type: 'text' }],
])('%s refuses %j', async (id, args) => {
	const [group, verb] = id.split('.');
	await expect(
		(api as unknown as Loose)[group!]![verb!]!(args),
	).rejects.toThrow('Invalid Jumpseller');
	expect(mock).not.toHaveBeenCalled();
});

it.each([
	['Pending Payment', 'Pending%20Payment'],
	['Paid', 'Paid'],
] as const)(
	'lists the orders of a customer with the status %s',
	async (status, part) => {
		answer([]);
		expect(
			await api.orders.listByCustomerAndStatus({ customer_id: 7, status }),
		).toEqual([]);
		expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(
			`/v1/customers/7/orders/status/${part}.json`,
		);
	},
);

it.each(['Pending%20Payment', 'pending_payment', 'Paid/../..', ''])(
	'takes no other status in the path: %s',
	async (status) => {
		await expect(
			(api as unknown as Loose).orders!.listByCustomerAndStatus!({
				customer_id: 7,
				status,
			}),
		).rejects.toThrow('Invalid');
		expect(mock).not.toHaveBeenCalled();
	},
);
