import { createCorsair } from 'corsair/core';
import { cloudpdf } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [cloudpdf({ key, permissions: { mode: 'open' } })],
}).cloudpdf.api;

it('account.verify sends the documented GET request', async () => {
	const fixture = { message: 'Authorized', organizationName: 'Acme' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.verify({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.cloudpdf.io/v2/auth');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.verify rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.verify({})).rejects.toThrow(/response/);
});

it('account.get sends the documented GET request', async () => {
	const fixture = {
		organizationName: 'Acme',
		plan: 'Professional',
		allowedMonthlyUploads: 100,
		usedMonthlyUploads: 36,
		allowedMonthlyViews: 1999,
		usedMonthlyViews: 130,
		allowedStorage: 1073741824,
		usedStorage: 95751557,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.cloudpdf.io/v2/account');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.get({})).rejects.toThrow(/response/);
});

it('documents.get sends the documented GET request', async () => {
	const fixture = {
		id: '5e6665b0-c276-494f-abfc-01e7b1151461',
		name: 'sales.pdf',
		file: {
			id: '804ac929-7c46-404f-a166-72c6b3cea049',
			status: 'WaitingUpload',
			documentId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.get({ id: '5e6665b0-c276-494f-abfc-01e7b1151461' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.cloudpdf.io/v2/documents/5e6665b0-c276-494f-abfc-01e7b1151461',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('documents.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.get({ id: '5e6665b0-c276-494f-abfc-01e7b1151461' }),
	).rejects.toThrow(/response/);
});

it('files.get sends the documented GET request', async () => {
	const fixture = {
		id: '804ac929-7c46-404f-a166-72c6b3cea049',
		status: 'Completed',
		documentId: '5e6665b0-c276-494f-abfc-01e7b1151461',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.files.get({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			fileId: '804ac929-7c46-404f-a166-72c6b3cea049',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.cloudpdf.io/v2/documents/5e6665b0-c276-494f-abfc-01e7b1151461/files/804ac929-7c46-404f-a166-72c6b3cea049',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('files.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.files.get({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			fileId: '804ac929-7c46-404f-a166-72c6b3cea049',
		}),
	).rejects.toThrow(/response/);
});

it('documents.create sends the documented POST request', async () => {
	const fixture = {
		id: '5e6665b0-c276-494f-abfc-01e7b1151461',
		name: 'sales.pdf',
		file: {
			id: '804ac929-7c46-404f-a166-72c6b3cea049',
			status: 'WaitingUpload',
			documentId: '5e6665b0-c276-494f-abfc-01e7b1151461',
			uploadUrl: 'https://example.org/upload',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.create({
			name: 'sales.pdf',
			tags: ['sales'],
			defaultPermissions: { public: false },
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.cloudpdf.io/v2/documents',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'sales.pdf',
		tags: ['sales'],
		defaultPermissions: { public: false },
	});
});
it('documents.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.create({
			name: 'sales.pdf',
			tags: ['sales'],
			defaultPermissions: { public: false },
		}),
	).rejects.toThrow(/response/);
});

it('documents.update sends the documented PUT request', async () => {
	const fixture = {
		id: '5e6665b0-c276-494f-abfc-01e7b1151461',
		name: 'sales.pdf',
		file: {
			id: '804ac929-7c46-404f-a166-72c6b3cea049',
			status: 'WaitingUpload',
			documentId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.update({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			name: 'sales.pdf',
			defaultPermissions: { download: 'NotAllowed', public: false },
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.cloudpdf.io/v2/documents/5e6665b0-c276-494f-abfc-01e7b1151461',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'sales.pdf',
		defaultPermissions: { download: 'NotAllowed', public: false },
	});
});
it('documents.update rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.update({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			name: 'sales.pdf',
			defaultPermissions: { download: 'NotAllowed', public: false },
		}),
	).rejects.toThrow(/response/);
});

it('files.createVersion sends the documented POST request', async () => {
	const fixture = {
		id: '804ac929-7c46-404f-a166-72c6b3cea049',
		status: 'WaitingUpload',
		documentId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		uploadUrl: 'https://example.org/upload',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.files.createVersion({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			name: 'sales.pdf',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.cloudpdf.io/v2/documents/5e6665b0-c276-494f-abfc-01e7b1151461/files',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'sales.pdf' });
});
it('files.createVersion rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.files.createVersion({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			name: 'sales.pdf',
		}),
	).rejects.toThrow(/response/);
});

it('files.completeUpload sends the documented PATCH request', async () => {
	const fixture = {
		id: '804ac929-7c46-404f-a166-72c6b3cea049',
		status: 'Processing',
		documentId: '5e6665b0-c276-494f-abfc-01e7b1151461',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.files.completeUpload({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			fileId: '804ac929-7c46-404f-a166-72c6b3cea049',
			uploadCompleted: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.cloudpdf.io/v2/documents/5e6665b0-c276-494f-abfc-01e7b1151461/files/804ac929-7c46-404f-a166-72c6b3cea049',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({ uploadCompleted: true });
});
it('files.completeUpload rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.files.completeUpload({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			fileId: '804ac929-7c46-404f-a166-72c6b3cea049',
			uploadCompleted: true,
		}),
	).rejects.toThrow(/response/);
});
