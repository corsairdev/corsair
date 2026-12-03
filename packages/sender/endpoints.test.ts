import { ApiError, request } from 'corsair/http';
import type { SenderContext } from './context';
import {
	campaignsGet,
	fieldsCreate,
	fieldsList,
	groupsGet,
	subscribersGet,
	subscribersUpdate,
	subscribersUpsert,
	workflowsList,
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

function context(): SenderContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as SenderContext;
}

describe('sender endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers every operation', () => {
		for (const fn of [
			fieldsCreate,
			subscribersUpsert,
			fieldsList,
			workflowsList,
			campaignsGet,
			groupsGet,
			subscribersGet,
			subscribersUpdate,
		]) {
			expect(fn).toEqual(expect.any(Function));
		}
	});

	it('POST /v2/fields', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await fieldsCreate(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v2/fields',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /v2/subscribers', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await subscribersUpsert(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v2/subscribers',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /v2/fields', async () => {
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
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v2/fields',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /v2/workflows', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await workflowsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v2/workflows',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /v2/campaigns/{campaign_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await campaignsGet(ctx, { campaign_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v2/campaigns/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /v2/groups/{group_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await groupsGet(ctx, { group_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v2/groups/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /v2/subscribers/{subscriber_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await subscribersGet(ctx, { subscriber_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v2/subscribers/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('PATCH /v2/subscribers/{subscriber_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await subscribersUpdate(ctx, {
			subscriber_id: 'abc',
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
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.sender.net');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'PATCH',
			url: '/v2/subscribers/abc',
			body: { title: 'Hello' },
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
			fieldsCreate(context(), { body: { title: 'Hello' } }),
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
		const result = await fieldsCreate(ctx, { body: { title: 'Hello' } });
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(warn).toHaveBeenCalledWith('Failed to save Sender record');
		warn.mockRestore();
	});

	it('does not store a row without an id', async () => {
		mockRequest.mockResolvedValue({ email: 'person@example.com' });
		const ctx = context();
		const result = await fieldsCreate(ctx, { body: { title: 'Hello' } });
		expect(result.records).toEqual([]);
		expect(ctx.db.records.upsertByEntityId).not.toHaveBeenCalled();
	});
});
