import { ApiError, request } from 'corsair/http';
import type { NocrmContext } from './context';
import {
	leadsAddTag,
	leadsAppend,
	leadsAssign,
	leadsCancel,
	leadsCreate,
	leadsDelete,
	leadsDuplicate,
	leadsStandby,
	teamsList,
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

function context(): NocrmContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as NocrmContext;
}

describe('nocrm endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers every operation', () => {
		for (const fn of [
			leadsAddTag,
			leadsAppend,
			leadsAssign,
			leadsCancel,
			leadsStandby,
			leadsCreate,
			leadsDelete,
			leadsDuplicate,
			teamsList,
		]) {
			expect(fn).toEqual(expect.any(Function));
		}
	});

	it('GET /api/simple/leads/{lead_id}/add_tag', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsAddTag(ctx, {
			account: 'acme',
			lead_id: 'abc',
			tag: 'abc',
		});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/simple/leads/abc/add_tag?tag=abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('PUT /api/v2/leads/{lead_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsAppend(ctx, {
			account: 'acme',
			lead_id: 'abc',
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
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'PUT',
			url: '/api/v2/leads/abc',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /api/v2/leads/{lead_id}/assign', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsAssign(ctx, {
			account: 'acme',
			lead_id: 'abc',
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
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/v2/leads/abc/assign',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/simple/leads/{lead_id}/cancelled', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsCancel(ctx, { account: 'acme', lead_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/simple/leads/abc/cancelled',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/simple/leads/{lead_id}/standby', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsStandby(ctx, {
			account: 'acme',
			lead_id: 'abc',
			days: 2,
		});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/simple/leads/abc/standby?days=2',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /api/v2/leads', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsCreate(ctx, {
			account: 'acme',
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
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/v2/leads',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('DELETE /api/v2/leads/{lead_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsDelete(ctx, { account: 'acme', lead_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'DELETE',
			url: '/api/v2/leads/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /api/v2/leads/{lead_id}/duplicate_lead', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await leadsDuplicate(ctx, {
			account: 'acme',
			lead_id: 'abc',
		});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/v2/leads/abc/duplicate_lead',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /api/v2/teams', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await teamsList(ctx, { account: 'acme' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://acme.nocrm.io');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'X-API-KEY': 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/v2/teams',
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
			leadsAddTag(context(), { account: 'acme', lead_id: 'abc', tag: 'abc' }),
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
		const result = await leadsAddTag(ctx, {
			account: 'acme',
			lead_id: 'abc',
			tag: 'abc',
		});
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(warn).toHaveBeenCalledWith('Failed to save noCRM record');
		warn.mockRestore();
	});

	it('does not store a row without an id', async () => {
		mockRequest.mockResolvedValue({ email: 'person@example.com' });
		const ctx = context();
		const result = await leadsAddTag(ctx, {
			account: 'acme',
			lead_id: 'abc',
			tag: 'abc',
		});
		expect(result.records).toEqual([]);
		expect(ctx.db.records.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('rejects an account that is not a subdomain', async () => {
		await expect(
			leadsAddTag(context(), {
				account: 'Bad_Host',
				lead_id: 'abc',
				tag: 'abc',
			}),
		).rejects.toThrow('Account must be a subdomain');
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
