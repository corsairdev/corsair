import { endpoints } from './endpoints';

jest.mock('./auth', () => ({ accessToken: async () => 'mock-access' }));
// The handlers read the key alone from the bound context.
const ctx = { key: 'x' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const file = {
	base64: Buffer.from('mock').toString('base64'),
	filename: 'document.pdf',
	contentType: 'application/pdf',
};
const ownerId = '3c073fae-6172-4e75-8b92-f560d58cd47c';
const id = 'f47ac10b-58cc-4372-a567-0e02b2c3d479';
const made = () =>
	Response.json({
		data: {
			id,
			type: 'file',
			attributes: { name: 'document.pdf', state: 'pendingUpload' },
		},
	});
const target = (url = 'https://some.storage.service/upload?signature=1') =>
	Response.json({
		data: {
			id,
			type: 'fileUpload',
			attributes: {
				fileId: id,
				url,
				method: 'PUT',
				headers: { 'Content-Type': 'application/pdf' },
			},
		},
	});

it('uploads an image as a form', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ data: { id, type: 'image' } }),
	);
	expect(await endpoints.images.upload(ctx, { file })).toMatchObject({
		data: { id },
	});
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toContain('/integration_api/images/upload');
	expect(new Headers(init?.headers).get('Content-Type')).toBeNull();
	const sent = (init!.body as FormData).get('image') as File;
	expect([sent.name, await sent.text()]).toEqual(['document.pdf', 'mock']);
});
it('uploads a file in three steps, and keeps the token out of the storage', async () => {
	const spy = mock()
		.mockResolvedValueOnce(made())
		.mockResolvedValueOnce(target())
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await endpoints.files.upload(ctx, { ownerId, file })).toMatchObject({
		id,
		attributes: { state: 'pendingUpload' },
	});
	const [create, address, store] = spy.mock.calls;
	expect(JSON.parse(String(create![1]?.body))).toEqual({
		ownerId,
		name: 'document.pdf',
		mimeType: 'application/pdf',
		size: 4,
	});
	expect(JSON.parse(String(address![1]?.body))).toEqual({ fileId: id });
	expect(String(store![0])).toBe(
		'https://some.storage.service/upload?signature=1',
	);
	expect(store![1]?.method).toBe('PUT');
	const headers = new Headers(store![1]?.headers);
	expect(headers.get('Authorization')).toBeNull();
	expect(headers.get('Content-Type')).toBe('application/pdf');
});
it('says which file stayed empty when the storage refuses it', async () => {
	mock()
		.mockResolvedValueOnce(made())
		.mockResolvedValueOnce(target())
		.mockResolvedValueOnce(
			new Response('private', { status: 429, headers: { 'Retry-After': '4' } }),
		);
	const error = await endpoints.files
		.upload(ctx, { ownerId, file })
		.catch((e) => e);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('some.storage');
	expect(error.message).toContain(id + ' but did not get its content');
	expect(error.message).not.toContain('private');
});
it('names the file when Sharetribe gives no address for it', async () => {
	mock()
		.mockResolvedValueOnce(made())
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockResolvedValueOnce(made())
		.mockRejectedValueOnce(new Error('private'));
	expect(
		await endpoints.files.upload(ctx, { ownerId, file }).catch((e) => e),
	).toMatchObject({ status: 429, message: expect.stringContaining(id) });
	await expect(endpoints.files.upload(ctx, { ownerId, file })).rejects.toThrow(
		id,
	);
});
it('does not upload to an address without https', async () => {
	const spy = mock()
		.mockResolvedValueOnce(made())
		.mockResolvedValueOnce(target('http://some.storage.service/'));
	await expect(endpoints.files.upload(ctx, { ownerId, file })).rejects.toThrow(
		'no address',
	);
	expect(spy).toHaveBeenCalledTimes(2);
});
