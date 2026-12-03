import { ApiError, request } from 'corsair/http';
import type { SendfoxContext } from './context';
import {
	accountMe,
	automationsList,
	campaignsGet,
	campaignsList,
	contactsCreate,
	contactsGet,
	contactsGetByEmail,
	contactsList,
	contactsUnsubscribe,
	contactsUnsubscribed,
	fieldsGet,
	fieldsList,
	formsList,
	listsContacts,
	listsCreate,
	listsGet,
	listsList,
	listsRemoveContact,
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

function context(): SendfoxContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as SendfoxContext;
}

describe('sendfox endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers every operation', () => {
		for (const fn of [
			contactsCreate,
			listsCreate,
			listsRemoveContact,
			automationsList,
			campaignsGet,
			campaignsList,
			fieldsGet,
			contactsGetByEmail,
			contactsGet,
			contactsList,
			listsContacts,
			accountMe,
			formsList,
			listsGet,
			listsList,
			fieldsList,
			contactsUnsubscribed,
			contactsUnsubscribe,
		]) {
			expect(fn).toEqual(expect.any(Function));
		}
	});

	it('POST /contacts', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await contactsCreate(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/contacts',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('POST /lists', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await listsCreate(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/lists',
			body: { title: 'Hello' },
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('DELETE /lists/{list_id}/contacts/{contact_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await listsRemoveContact(ctx, {
			list_id: 'abc',
			contact_id: 'abc',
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
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'DELETE',
			url: '/lists/abc/contacts/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /automations', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await automationsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/automations',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /campaigns/{campaign_id}', async () => {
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
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/campaigns/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /campaigns', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await campaignsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/campaigns',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /contact-fields', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await fieldsGet(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/contact-fields',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /contacts', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await contactsGetByEmail(ctx, { email: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/contacts?email=abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /contacts/{contact_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await contactsGet(ctx, { contact_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/contacts/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /contacts', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await contactsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/contacts',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /lists/{list_id}/contacts', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await listsContacts(ctx, { list_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/lists/abc/contacts',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /me', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await accountMe(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/me',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /forms', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await formsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/forms',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /lists/{list_id}', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await listsGet(ctx, { list_id: 'abc' });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/lists/abc',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /lists', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await listsList(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/lists',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /contact-fields', async () => {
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
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/contact-fields',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('GET /contacts/unsubscribed', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await contactsUnsubscribed(ctx, {});
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/contacts/unsubscribed',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('PATCH /unsubscribe', async () => {
		mockRequest.mockResolvedValue({
			id: 'rec_1',
			email: 'person@example.com',
			content: 'secret-body',
		});
		const ctx = context();
		const result = await contactsUnsubscribe(ctx, { body: { title: 'Hello' } });
		expect(JSON.stringify(result)).not.toContain('person@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-body');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('rec_1', {
			id: 'rec_1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.sendfox.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'PATCH',
			url: '/unsubscribe',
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
			contactsCreate(context(), { body: { title: 'Hello' } }),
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
		const result = await contactsCreate(ctx, { body: { title: 'Hello' } });
		expect(result.records).toEqual([{ id: 'rec_1' }]);
		expect(warn).toHaveBeenCalledWith('Failed to save SendFox record');
		warn.mockRestore();
	});

	it('does not store a row without an id', async () => {
		mockRequest.mockResolvedValue({ email: 'person@example.com' });
		const ctx = context();
		const result = await contactsCreate(ctx, { body: { title: 'Hello' } });
		expect(result.records).toEqual([]);
		expect(ctx.db.records.upsertByEntityId).not.toHaveBeenCalled();
	});
});
