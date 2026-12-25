import { createCorsair } from 'corsair/core';
import { jumpseller } from './index';

const options = { login: 'fixture-login', key: 'fixture-token' };
const { api } = createCorsair({
	plugins: [jumpseller({ ...options, permissions: { mode: 'open' } })],
}).jumpseller;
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
	await api.pages.setDisplay({ id: 1, template: 7 });
	expect(body()).toEqual({ page: { template: 7 } });
});

// The calls are wrong on purpose, so the typed inputs are left aside.
type Loose = Record<string, Record<string, (args: object) => Promise<object>>>;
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
