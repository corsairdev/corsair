import { ApiError, request } from 'corsair/http';
import type { EversignContext } from './context';
import {
	bulkJobsList,
	bulkJobsStatus,
	businessesList,
	documentsAudit,
	documentsCreate,
	documentsDelete,
	documentsList,
	documentsReassign,
	templatesCreate,
	templatesList,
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

function context(): EversignContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as EversignContext;
}

describe('eversign endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers every operation', () => {
		for (const fn of [
			documentsCreate,
			templatesCreate,
			documentsDelete,
			bulkJobsStatus,
			bulkJobsList,
			documentsAudit,
			businessesList,
			documentsList,
			templatesList,
			documentsReassign,
		]) {
			expect(fn).toEqual(expect.any(Function));
		}
	});

	it('POST /document', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await documentsCreate(ctx, {
			business_id: 'abc',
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
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/document?access_key=sk_test&business_id=abc',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /document', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await templatesCreate(ctx, {
			business_id: 'abc',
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
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/document?access_key=sk_test&business_id=abc',
			body: { is_template: 1, title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('DELETE /document', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await documentsDelete(ctx, {
			business_id: 'abc',
			document_hash: 'abc',
			cancel: 'abc',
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
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'DELETE',
			url: '/document?access_key=sk_test&business_id=abc&document_hash=abc&cancel=abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /bulk_job/{bulk_id}/status', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await bulkJobsStatus(ctx, {
			bulk_id: 'abc',
			business_id: 'abc',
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
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/bulk_job/abc/status?access_key=sk_test&business_id=abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /bulk_job', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await bulkJobsList(ctx, { business_id: 'abc', limit: 2 });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/bulk_job?access_key=sk_test&business_id=abc&limit=2',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /document/{document_hash}/audit_log', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await documentsAudit(ctx, {
			document_hash: 'abc',
			business_id: 'abc',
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
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/document/abc/audit_log?access_key=sk_test&business_id=abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /business', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await businessesList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/business?access_key=sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /document', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await documentsList(ctx, {
			business_id: 'abc',
			type: 'abc',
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
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/document?access_key=sk_test&business_id=abc&type=abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /document', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await templatesList(ctx, { business_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/document?access_key=sk_test&type=templates&business_id=abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /reassign', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await documentsReassign(ctx, {
			business_id: 'abc',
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
			'https://api.eversign.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/reassign?access_key=sk_test&business_id=abc',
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
			documentsCreate(context(), {
				business_id: 'abc',
				body: { title: 'Hello' },
			}),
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
		const result = await documentsCreate(ctx, {
			business_id: 'abc',
			body: { title: 'Hello' },
		});
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(warn).toHaveBeenCalledWith('Failed to save Eversign record');
		warn.mockRestore();
	});

	it('does not store a row without an id', async () => {
		mockRequest.mockResolvedValue({ email: 'person@example.com' });
		const ctx = context();
		const result = await documentsCreate(ctx, {
			business_id: 'abc',
			body: { title: 'Hello' },
		});
		expect(result.records).toEqual([]);
		expect(ctx.db.records.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('drops a rejected response body', async () => {
		mockRequest.mockResolvedValue({
			success: false,
			error: { info: 'secret-body' },
		});
		await expect(
			documentsCreate(context(), {
				business_id: 'abc',
				body: { title: 'Hello' },
			}),
		).rejects.toThrow('Request was rejected');
	});
});
