import { createCorsair } from 'corsair/core';
import { mailvalid } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [mailvalid({ key })] }).mailvalid.api;
const openApi = createCorsair({
	plugins: [mailvalid({ permissions: { mode: 'open' }, key })],
}).mailvalid.api;

it('account.credits sends the documented GET request', async () => {
	const fixture = { balance: 69372, lifetime_used: 1631 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.credits({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://mailvalid.io/api/v1/credits');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.credits rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.credits({})).rejects.toThrow(/response/);
});

it('emails.verify sends the documented POST request', async () => {
	const fixture = {
		success: true,
		credits_used: 1,
		result: {
			email: 'john@example.com',
			status: 'valid',
			is_valid: true,
			status_reason: 'mailbox_confirmed',
			confidence_score: 95,
			mx_records: [{ priority: 1, host: 'mx.example.com' }],
			smtp_response_code: 250,
			cached: false,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.emails.verify({ email: 'john@example.com' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://mailvalid.io/api/v1/verify/single',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({ email: 'john@example.com' });
});
it('emails.verify rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.verify({ email: 'john@example.com' }),
	).rejects.toThrow(/response/);
});

it('jobs.submit sends the documented POST request', async () => {
	const fixture = {
		job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
		status: 'pending',
		total_emails: 2,
		credits_reserved: 2,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.jobs.submit({
			emails: ['john@example.com', 'jane@example.org'],
			filename: 'leads.csv',
			webhook_url: 'https://example.com/hooks/account-a',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://mailvalid.io/api/v1/verify/bulk',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		emails: ['john@example.com', 'jane@example.org'],
		filename: 'leads.csv',
		webhook_url: 'https://example.com/hooks/account-a',
	});
});
it('jobs.submit rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.jobs.submit({
			emails: ['john@example.com', 'jane@example.org'],
			filename: 'leads.csv',
			webhook_url: 'https://example.com/hooks/account-a',
		}),
	).rejects.toThrow(/response/);
});

it('jobs.list sends the documented GET request', async () => {
	const fixture = {
		jobs: [
			{
				job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
				status: 'completed',
				total_emails: 2,
				processed_emails: 2,
				valid_count: 1,
				invalid_count: 1,
				progress_percentage: 100,
				credits_used: 2,
			},
		],
		total: 1,
		page: 1,
		page_size: 20,
		has_more: false,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.jobs.list({
			page: 1,
			page_size: 20,
			status: 'completed',
			sort: 'created_at',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://mailvalid.io/api/v1/verify/bulk',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		page_size: '20',
		status: 'completed',
		sort: 'created_at',
	});
	expect(init?.body).toBeUndefined();
});
it('jobs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.list({
			page: 1,
			page_size: 20,
			status: 'completed',
			sort: 'created_at',
		}),
	).rejects.toThrow(/response/);
});

it('jobs.get sends the documented GET request', async () => {
	const fixture = {
		job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
		status: 'completed',
		total_emails: 2,
		processed_emails: 2,
		valid_count: 1,
		invalid_count: 1,
		progress_percentage: 100,
		credits_used: 2,
		results: [
			{
				email: 'john@example.com',
				status: 'valid',
				is_valid: true,
				status_reason: 'mailbox_confirmed',
				confidence_score: 95,
				mx_records: [{ priority: 1, host: 'mx.example.com' }],
				smtp_response_code: 250,
				cached: false,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.jobs.get({
			job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
			limit: 1,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://mailvalid.io/api/v1/verify/bulk/03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '1',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('jobs.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.get({
			job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
			limit: 1,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('jobs.cancel sends the documented DELETE request', async () => {
	const fixture = {
		success: true,
		job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.jobs.cancel({
			job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://mailvalid.io/api/v1/verify/bulk/03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('jobs.cancel rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.jobs.cancel({ job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c' }),
	).rejects.toThrow(/response/);
});
