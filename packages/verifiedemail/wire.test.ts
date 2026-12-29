import { createCorsair } from 'corsair/core';
import { verifiedemail } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [verifiedemail({ key })] }).verifiedemail
	.api;
const openApi = createCorsair({
	plugins: [verifiedemail({ permissions: { mode: 'open' }, key })],
}).verifiedemail.api;

it('account.entitlements sends the documented GET request', async () => {
	const fixture = {
		entitlements: {
			payAsYouGo: { credits: 123, needed: 10 },
			autoVerify: { credits: 200, needed: 0 },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.entitlements({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.verified.email/v1/entitlements',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.entitlements rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.entitlements({})).rejects.toThrow(/response/);
});

it('emails.verify sends the documented GET request', async () => {
	const fixture = {
		verifications: [
			{
				email: 'test@example.com',
				score: 95,
				result: 'deliverable',
				isMX: true,
				role: null,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.emails.verify({ email: 'test@example.com' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.verified.email/v1/verifications',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		email: 'test@example.com',
	});
	expect(init?.body).toBeUndefined();
});
it('emails.verify rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.verify({ email: 'test@example.com' }),
	).rejects.toThrow(/response/);
});

it('emails.verifyBatch sends the documented GET request', async () => {
	const fixture = {
		verifications: [
			{
				email: 'test@example.com',
				score: 95,
				result: 'deliverable',
				isMX: true,
				role: null,
			},
			{ email: 'user@example.org', result: 'pending' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.emails.verifyBatch({
			email: ['test@example.com', 'user@example.org'],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.verified.email/v1/verifications',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		email: 'test@example.com,user@example.org',
	});
	expect(init?.body).toBeUndefined();
});
it('emails.verifyBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.emails.verifyBatch({
			email: ['test@example.com', 'user@example.org'],
		}),
	).rejects.toThrow(/response/);
});

it('lists.list sends the documented GET request', async () => {
	const fixture = {
		lists: [
			{
				id: 'd2220f77bbd94e2caa54f165641029ad',
				title: 'My Users List',
				status: 'ready',
				records: { total: 2 },
			},
		],
		metadata: { count: 1, offset: 0, limit: 10 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.lists.list({
			offset: 0,
			limit: 10,
			sortField: 'dateAdded',
			sortOrder: 'desc',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.verified.email/v1/lists');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		sortField: 'dateAdded',
		sortOrder: 'desc',
	});
	expect(init?.body).toBeUndefined();
});
it('lists.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.list({
			offset: 0,
			limit: 10,
			sortField: 'dateAdded',
			sortOrder: 'desc',
		}),
	).rejects.toThrow(/response/);
});

it('lists.get sends the documented GET request', async () => {
	const fixture = {
		list: {
			id: 'd2220f77bbd94e2caa54f165641029ad',
			title: 'My Users List',
			status: 'ready',
			records: { total: 2 },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.lists.get({ id: 'd2220f77bbd94e2caa54f165641029ad' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.verified.email/v1/lists/d2220f77bbd94e2caa54f165641029ad',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('lists.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.get({ id: 'd2220f77bbd94e2caa54f165641029ad' }),
	).rejects.toThrow(/response/);
});

it('downloads.list sends the documented GET request', async () => {
	const fixture = {
		downloads: [
			{ id: 'd2220f77bbd94e2caa54f165641029ad', status: 'completed' },
		],
		metadata: { count: 1, offset: 0, limit: 10 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.downloads.list({
			offset: 0,
			limit: 10,
			sortField: 'dateAdded',
			sortOrder: 'desc',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.verified.email/v1/downloads',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		sortField: 'dateAdded',
		sortOrder: 'desc',
	});
	expect(init?.body).toBeUndefined();
});
it('downloads.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.downloads.list({
			offset: 0,
			limit: 10,
			sortField: 'dateAdded',
			sortOrder: 'desc',
		}),
	).rejects.toThrow(/response/);
});

it('downloads.get sends the documented GET request', async () => {
	const fixture = {
		download: { id: 'd2220f77bbd94e2caa54f165641029ad', status: 'completed' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.downloads.get({ id: 'd2220f77bbd94e2caa54f165641029ad' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.verified.email/v1/downloads/d2220f77bbd94e2caa54f165641029ad',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('downloads.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.downloads.get({ id: 'd2220f77bbd94e2caa54f165641029ad' }),
	).rejects.toThrow(/response/);
});
