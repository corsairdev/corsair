import { ApiError, request } from 'corsair/http';
import { leadHash } from './client';
import type { MailblusterContext } from './context';
import {
	fieldsCreate,
	fieldsDelete,
	fieldsList,
	fieldsUpdate,
	leadsCreate,
	leadsDelete,
	leadsGet,
	leadsUpdate,
	ordersCreate,
	ordersDelete,
	ordersGet,
	ordersList,
	ordersUpdate,
	productsCreate,
	productsDelete,
	productsGet,
	productsList,
	productsUpdate,
} from './endpoints';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

const EMAIL = 'person@example.com';
const HASH = leadHash(EMAIL);

// Shapes from MailBluster's answers in the live run (12-05), trimmed.
const LEAD = {
	id: 507720691,
	firstName: 'Corsair',
	lastName: 'Plugin Test',
	fullName: 'Corsair Plugin Test',
	fields: {},
	email: EMAIL,
	timezone: null,
	ipAddress: null,
	subscribed: false,
	optInStatus: null,
	meta: {},
	tags: ['corsair-plugin-test'],
	createdAt: '2026-12-05T12:20:01.000Z',
	updatedAt: '2026-12-05T12:20:01.000Z',
};
const PRODUCT = {
	id: 'p-1',
	name: 'Test product',
	createdAt: '2026-12-05T12:20:02.000Z',
	updatedAt: '2026-12-05T12:20:02.000Z',
};
const ORDER = {
	id: 'o-1',
	currency: 'USD',
	totalPrice: '6.30',
	createdAt: '2026-12-05T12:20:03.000Z',
	updatedAt: '2026-12-05T12:20:03.000Z',
	lead: LEAD,
	campaign: null,
	orderItems: [
		{ price: '3.15', quantity: 2, totalPrice: '6.30', product: PRODUCT },
	],
};
const FIELD = {
	id: 9788646,
	fieldLabel: 'Gender',
	fieldMergeTag: 'gender',
	createdAt: '2022-08-14T03:57:01.293Z',
	updatedAt: '2022-08-14T03:59:43.012Z',
};
const PAGE = {
	total: 1,
	prevPageNo: null,
	pageNo: 1,
	nextPageNo: null,
	perPage: 10,
	totalPage: 1,
};

type Store = {
	upsertByEntityId: jest.Mock;
	deleteByEntityId: jest.Mock;
};

function context() {
	const table = (): Store => ({
		upsertByEntityId: jest.fn().mockResolvedValue(undefined),
		deleteByEntityId: jest.fn().mockResolvedValue(true),
	});
	const db = {
		leads: table(),
		fields: table(),
		products: table(),
		orders: table(),
	};
	return {
		ctx: { key: 'mb-key', database: {}, db } as unknown as MailblusterContext,
		db,
	};
}

/** The options of the nth request() call. */
function sent(n = 0) {
	const call = mockRequest.mock.calls[n];
	if (!call) throw new Error(`no request #${n}`);
	return { config: call[0], options: call[1] };
}

function httpError(status: number, message: string, body: unknown): ApiError {
	return new ApiError(
		{
			method: 'POST',
			url: '/api/leads',
			body: { email: EMAIL },
		},
		{
			url: `https://api.mailbluster.com/api/leads/${HASH}`,
			ok: false,
			status,
			statusText: 'Error',
			body,
		},
		message,
		{ retryAfter: 7 },
	);
}

describe('mailbluster endpoints', () => {
	beforeEach(() => jest.resetAllMocks());

	it('sends the bare key in Authorization', async () => {
		mockRequest.mockResolvedValue({ fields: [] });
		const { ctx } = context();
		await fieldsList(ctx, {});
		expect(sent().config.HEADERS).toMatchObject({ Authorization: 'mb-key' });
		expect(sent().config.BASE).toBe('https://api.mailbluster.com');
	});

	describe('leads', () => {
		it('creates a lead with the documented body and stores no email', async () => {
			mockRequest.mockResolvedValue({ message: 'Lead added', lead: LEAD });
			const { ctx, db } = context();
			const result = await leadsCreate(ctx, {
				email: EMAIL,
				subscribed: false,
				tags: ['a'],
				overrideExisting: true,
			});
			expect(sent().options).toMatchObject({
				method: 'POST',
				url: '/api/leads',
				body: {
					email: EMAIL,
					subscribed: false,
					tags: ['a'],
					overrideExisting: true,
				},
			});
			expect(result.lead.id).toBe(507720691);
			expect(db.leads.upsertByEntityId).toHaveBeenCalledWith(
				'507720691',
				expect.objectContaining({ id: '507720691', subscribed: false }),
			);
			expect(
				JSON.stringify(db.leads.upsertByEntityId.mock.calls),
			).not.toContain(EMAIL);
		});

		it('requires email and subscribed on create', async () => {
			const { ctx } = context();
			await expect(
				leadsCreate(ctx, { email: EMAIL } as never),
			).rejects.toThrow();
			expect(mockRequest).not.toHaveBeenCalled();
		});

		it('gets a lead by email through its lower-case MD5 hash', async () => {
			mockRequest.mockResolvedValue(LEAD);
			const { ctx } = context();
			const lead = await leadsGet(ctx, { email: ' Person@Example.com ' });
			expect(sent().options).toMatchObject({
				method: 'GET',
				url: `/api/leads/${HASH}`,
			});
			expect(lead.fullName).toBe('Corsair Plugin Test');
		});

		it('gets a lead by hash', async () => {
			mockRequest.mockResolvedValue(LEAD);
			const { ctx } = context();
			await leadsGet(ctx, { leadHash: HASH.toUpperCase() });
			expect(sent().options.url).toBe(`/api/leads/${HASH}`);
		});

		it('wants exactly one of email and leadHash', async () => {
			const { ctx } = context();
			await expect(leadsGet(ctx, {})).rejects.toThrow(/exactly one/);
			await expect(
				leadsGet(ctx, { email: EMAIL, leadHash: HASH }),
			).rejects.toThrow(/exactly one/);
			await expect(leadsGet(ctx, { leadHash: 'abc' })).rejects.toThrow(
				/32-character/,
			);
			expect(mockRequest).not.toHaveBeenCalled();
		});

		it('updates a lead: newEmail becomes email, tags go as addTags/removeTags', async () => {
			mockRequest.mockResolvedValue({ message: 'Lead updated', lead: LEAD });
			const { ctx } = context();
			await leadsUpdate(ctx, {
				email: EMAIL,
				newEmail: 'new@example.com',
				addTags: ['x'],
				removeTags: ['y'],
				subscribed: true,
			});
			expect(sent().options).toMatchObject({
				method: 'PUT',
				url: `/api/leads/${HASH}`,
				body: {
					email: 'new@example.com',
					addTags: ['x'],
					removeTags: ['y'],
					subscribed: true,
				},
			});
			expect(sent().options.body).not.toHaveProperty('newEmail');
			expect(sent().options.body).not.toHaveProperty('leadHash');
		});

		it('deletes a lead and checks the acknowledgement', async () => {
			mockRequest.mockResolvedValue({
				message: 'Lead deleted',
				leadHash: HASH,
			});
			const { ctx } = context();
			const result = await leadsDelete(ctx, { email: EMAIL });
			expect(sent().options).toMatchObject({
				method: 'DELETE',
				url: `/api/leads/${HASH}`,
			});
			expect(result.message).toBe('Lead deleted');

			mockRequest.mockResolvedValue({
				message: 'Lead deleted',
				leadHash: '0'.repeat(32),
			});
			await expect(leadsDelete(ctx, { email: EMAIL })).rejects.toThrow(
				/different lead/,
			);
		});
	});

	describe('fields', () => {
		it('creates, lists, updates and deletes', async () => {
			const { ctx, db } = context();
			mockRequest.mockResolvedValueOnce({
				message: 'Field added',
				field: FIELD,
			});
			await fieldsCreate(ctx, {
				fieldLabel: 'Gender',
				fieldMergeTag: 'gender',
			});
			expect(sent(0).options).toMatchObject({
				method: 'POST',
				url: '/api/fields',
				body: { fieldLabel: 'Gender', fieldMergeTag: 'gender' },
			});

			mockRequest.mockResolvedValueOnce({ fields: [FIELD] });
			const list = await fieldsList(ctx, {});
			expect(list.fields).toHaveLength(1);
			expect(db.fields.upsertByEntityId).toHaveBeenCalledWith(
				'9788646',
				expect.objectContaining({ fieldMergeTag: 'gender' }),
			);

			mockRequest.mockResolvedValueOnce({
				message: 'Field updated',
				field: FIELD,
			});
			await fieldsUpdate(ctx, {
				fieldId: 9788646,
				fieldLabel: 'Gender',
				fieldMergeTag: 'gender',
			});
			expect(sent(2).options).toMatchObject({
				method: 'PUT',
				url: '/api/fields/9788646',
				body: { fieldLabel: 'Gender', fieldMergeTag: 'gender' },
			});

			mockRequest.mockResolvedValueOnce({
				message: 'Field deleted',
				id: 9788646,
			});
			await fieldsDelete(ctx, { fieldId: 9788646 });
			expect(sent(3).options).toMatchObject({
				method: 'DELETE',
				url: '/api/fields/9788646',
			});
			expect(db.fields.deleteByEntityId).toHaveBeenCalledWith('9788646');
		});
	});

	describe('products', () => {
		it('lists with pageNo/perPage and returns the page meta', async () => {
			mockRequest.mockResolvedValue({ products: [PRODUCT], meta: PAGE });
			const { ctx } = context();
			const page = await productsList(ctx, { pageNo: 2, perPage: 50 });
			expect(sent().options).toMatchObject({
				method: 'GET',
				url: '/api/products',
				query: { pageNo: 2, perPage: 50 },
			});
			expect(page.meta?.totalPage).toBe(1);
		});

		it('sends no query when no page is asked for', async () => {
			mockRequest.mockResolvedValue({ products: [], meta: PAGE });
			const { ctx } = context();
			await productsList(ctx, {});
			expect(sent().options).not.toHaveProperty('query');
		});

		it('creates, gets, updates and deletes by id', async () => {
			const { ctx, db } = context();
			mockRequest.mockResolvedValueOnce({
				message: 'Product added',
				product: PRODUCT,
			});
			await productsCreate(ctx, { id: 'p-1', name: 'Test product' });
			expect(sent(0).options).toMatchObject({
				method: 'POST',
				url: '/api/products',
				body: { id: 'p-1', name: 'Test product' },
			});

			mockRequest.mockResolvedValueOnce(PRODUCT);
			const got = await productsGet(ctx, { productId: 'p/1' });
			expect(sent(1).options.url).toBe('/api/products/p%2F1');
			expect(got.name).toBe('Test product');

			mockRequest.mockResolvedValueOnce({
				message: 'Product updated',
				product: PRODUCT,
			});
			await productsUpdate(ctx, { productId: 'p-1', name: 'New' });
			expect(sent(2).options).toMatchObject({
				method: 'PUT',
				url: '/api/products/p-1',
				body: { name: 'New' },
			});

			mockRequest.mockResolvedValueOnce({
				message: 'Product deleted',
				id: 'p-1',
			});
			await productsDelete(ctx, { productId: 'p-1' });
			expect(sent(3).options.method).toBe('DELETE');
			expect(db.products.deleteByEntityId).toHaveBeenCalledWith('p-1');
		});

		it('refuses a delete acknowledged for another id', async () => {
			mockRequest.mockResolvedValue({
				message: 'Product deleted',
				id: 'other',
			});
			const { ctx } = context();
			await expect(productsDelete(ctx, { productId: 'p-1' })).rejects.toThrow(
				/another id/,
			);
		});
	});

	describe('orders', () => {
		const items = [
			{ id: 'p-1', name: 'Test product', price: 3.15, quantity: 2 },
		];

		it('creates an order with the customer and items', async () => {
			mockRequest.mockResolvedValue({ message: 'Order added', order: ORDER });
			const { ctx, db } = context();
			const result = await ordersCreate(ctx, {
				id: 'o-1',
				customer: { email: EMAIL, subscribed: false },
				currency: 'USD',
				totalPrice: 6.3,
				items,
			});
			expect(sent().options).toMatchObject({
				method: 'POST',
				url: '/api/orders',
				body: {
					id: 'o-1',
					customer: { email: EMAIL, subscribed: false },
					currency: 'USD',
					totalPrice: 6.3,
					items,
				},
			});
			expect(result.order.orderItems?.[0]?.product?.id).toBe('p-1');
			expect(db.orders.upsertByEntityId).toHaveBeenCalledWith(
				'o-1',
				expect.objectContaining({
					leadId: '507720691',
					totalPrice: '6.30',
					itemCount: 1,
				}),
			);
			expect(
				JSON.stringify(db.orders.upsertByEntityId.mock.calls),
			).not.toContain(EMAIL);
		});

		it('lists, gets, updates and deletes', async () => {
			const { ctx, db } = context();
			mockRequest.mockResolvedValueOnce({ orders: [ORDER], meta: PAGE });
			const list = await ordersList(ctx, { perPage: 5 });
			expect(sent(0).options).toMatchObject({ query: { perPage: 5 } });
			expect(list.orders[0]?.lead?.id).toBe(507720691);

			mockRequest.mockResolvedValueOnce(ORDER);
			await ordersGet(ctx, { orderId: 'o-1' });
			expect(sent(1).options).toMatchObject({
				method: 'GET',
				url: '/api/orders/o-1',
			});

			mockRequest.mockResolvedValueOnce({
				message: 'Order updated',
				order: ORDER,
			});
			await ordersUpdate(ctx, { orderId: 'o-1', totalPrice: 9.45, items });
			expect(sent(2).options).toMatchObject({
				method: 'PUT',
				url: '/api/orders/o-1',
				body: { totalPrice: 9.45, items },
			});
			expect(sent(2).options.body).not.toHaveProperty('orderId');
			expect(sent(2).options.body).not.toHaveProperty('customer');

			mockRequest.mockResolvedValueOnce({
				message: 'Order deleted',
				id: 'o-1',
			});
			await ordersDelete(ctx, { orderId: 'o-1' });
			expect(sent(3).options).toMatchObject({
				method: 'DELETE',
				url: '/api/orders/o-1',
			});
			expect(db.orders.deleteByEntityId).toHaveBeenCalledWith('o-1');
		});
	});

	describe('responses and errors', () => {
		it('accepts nulls and fields MailBluster adds', async () => {
			mockRequest.mockResolvedValue({
				...LEAD,
				firstName: null,
				tags: null,
				somethingNew: { a: 1 },
			});
			const { ctx } = context();
			const lead = await leadsGet(ctx, { leadHash: HASH });
			expect(lead).toHaveProperty('somethingNew');
		});

		it('throws on a body that is not the documented answer', async () => {
			mockRequest.mockResolvedValue({ unexpected: true });
			const { ctx } = context();
			await expect(
				leadsCreate(ctx, { email: EMAIL, subscribed: false }),
			).rejects.toThrow(/unexpected response to POST \/api\/leads/);
			mockRequest.mockResolvedValue({ unexpected: true });
			await expect(productsList(ctx, {})).rejects.toThrow(
				/unexpected response/,
			);
		});

		it('keeps status, retryAfter and the reason but drops bodies and the hashed URL', async () => {
			mockRequest.mockRejectedValue(
				httpError(429, 'Too Many Requests: slow down', { email: EMAIL }),
			);
			const { ctx } = context();
			const error = await leadsGet(ctx, { email: EMAIL }).catch((e) => e);
			expect(error).toBeInstanceOf(ApiError);
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(7);
			expect(error.message).toBe('Too Many Requests: slow down');
			expect(error.body).toBeUndefined();
			expect(error.request.body).toBeUndefined();
			expect(error.url).toBe(
				'https://api.mailbluster.com/api/leads/{lead_hash}',
			);
			expect(JSON.stringify(error)).not.toContain(EMAIL);
			expect(JSON.stringify(error)).not.toContain(HASH);
		});

		it('passes other errors through', async () => {
			mockRequest.mockRejectedValue(new TypeError('fetch failed'));
			const { ctx } = context();
			await expect(fieldsList(ctx, {})).rejects.toThrow('fetch failed');
		});

		it('keeps working without a database', async () => {
			mockRequest.mockResolvedValue({ products: [PRODUCT], meta: PAGE });
			const ctx = { key: 'k' } as MailblusterContext;
			await expect(productsList(ctx, {})).resolves.toHaveProperty('products');
		});
	});
});
