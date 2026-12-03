import { ApiError, request } from 'corsair/http';
import type { MailblusterContext } from './context';
import {
	fieldsList,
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

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

function context(): MailblusterContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as MailblusterContext;
}

describe('mailbluster endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers every operation', () => {
		for (const fn of [
			leadsCreate,
			leadsGet,
			leadsUpdate,
			leadsDelete,
			fieldsList,
			productsCreate,
			productsList,
			productsGet,
			productsUpdate,
			productsDelete,
			ordersCreate,
			ordersList,
			ordersGet,
			ordersUpdate,
			ordersDelete,
		]) {
			expect(fn).toEqual(expect.any(Function));
		}
	});

	it('POST /api/leads', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsCreate(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/leads',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/leads/{lead_hash}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsGet(ctx, { lead_hash: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/leads/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('PUT /api/leads/{lead_hash}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsUpdate(ctx, {
			lead_hash: 'abc',
			body: { title: 'Hello' },
		});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'PUT',
			url: '/api/leads/abc',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('DELETE /api/leads/{lead_hash}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsDelete(ctx, { lead_hash: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'DELETE',
			url: '/api/leads/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/fields', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await fieldsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/fields',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /api/products', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await productsCreate(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/products',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/products', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await productsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/products',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/products/{product_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await productsGet(ctx, { product_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/products/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('PUT /api/products/{product_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await productsUpdate(ctx, {
			product_id: 'abc',
			body: { title: 'Hello' },
		});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'PUT',
			url: '/api/products/abc',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('DELETE /api/products/{product_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await productsDelete(ctx, { product_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'DELETE',
			url: '/api/products/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /api/orders', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await ordersCreate(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/orders',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/orders', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await ordersList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/orders',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/orders/{order_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await ordersGet(ctx, { order_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/orders/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('PUT /api/orders/{order_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await ordersUpdate(ctx, {
			order_id: 'abc',
			body: { title: 'Hello' },
		});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'PUT',
			url: '/api/orders/abc',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('DELETE /api/orders/{order_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await ordersDelete(ctx, { order_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.mailbluster.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'DELETE',
			url: '/api/orders/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});

	it('strips provider error details', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/secret' },
				{
					url: 'https://example.test/secret?key=sk_test',
					ok: false,
					status: 400,
					statusText: 'Bad',
					body: { message: 'secret-body' },
				},
				'Bad',
			),
		);
		await expect(
			leadsCreate(context(), { body: { title: 'Hello' } }),
		).rejects.toMatchObject({
			body: undefined,
			url: '',
		});
	});

	it('still returns the record when the database write fails', async () => {
		mockRequest.mockResolvedValue({ id: 'rec_1' });
		const ctx = context();
		const upsert = ctx.db.records.upsertByEntityId as unknown as jest.Mock;
		upsert.mockRejectedValue(new Error('db down'));
		const warn = jest
			.spyOn(console, 'warn')
			.mockImplementation(() => undefined);
		const result = await leadsCreate(ctx, { body: { title: 'Hello' } });
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(warn).toHaveBeenCalledWith('Failed to save MailBluster record');
		warn.mockRestore();
	});

	it('does not store a row without an id', async () => {
		mockRequest.mockResolvedValue({ email: 'person@example.com' });
		const ctx = context();
		const result = await leadsCreate(ctx, { body: { title: 'Hello' } });
		expect(result.records).toEqual([]);
		expect(ctx.db.records.upsertByEntityId).not.toHaveBeenCalled();
	});
});
