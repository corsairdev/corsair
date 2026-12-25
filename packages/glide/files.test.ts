import { endpoints } from './endpoints';

// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const file = {
	base64: Buffer.from('PNG').toString('base64'),
	filename: 'logo.png',
	contentType: 'image/png',
};
const started = (uploadLocation: string) =>
	Response.json({ data: { uploadID: 'upload-123', uploadLocation } });
const location =
	'https://storage.googleapis.com/glide-uploads/example?X-Goog-Algorithm=GOOG4-RSA-SHA256';

it('starts, stores and completes an upload', async () => {
	const url = 'https://storage.googleapis.com/glide-uploads/example.png';
	const spy = mock()
		.mockResolvedValueOnce(started(location))
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(Response.json({ data: { url } }));
	expect(await endpoints.files.upload(ctx, { appID: 'app1', file })).toEqual({
		data: { url },
	});
	expect(
		spy.mock.calls.map(([to, init]) => [init?.method, String(to)]),
	).toEqual([
		['POST', 'https://api.glideapps.com/apps/app1/uploads'],
		['PUT', location],
		['POST', 'https://api.glideapps.com/apps/app1/uploads/upload-123/complete'],
	]);
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		contentType: 'image/png',
		fileName: 'logo.png',
	});
	const stored = new Headers(spy.mock.calls[1]![1]?.headers);
	expect(stored.get('Authorization')).toBeNull();
	expect(stored.get('Content-Type')).toBe('image/png');
});
it('stops when the storage refuses the file or has no https', async () => {
	const spy = mock()
		.mockResolvedValueOnce(started(location))
		.mockResolvedValueOnce(new Response('private', { status: 403 }))
		.mockResolvedValueOnce(started('http://storage.googleapis.com/x'));
	await expect(
		endpoints.files.upload(ctx, { appID: 'app1', file }),
	).rejects.toThrow('did not get the content');
	await expect(
		endpoints.files.upload(ctx, { appID: 'app1', file }),
	).rejects.toThrow('no address');
	expect(spy).toHaveBeenCalledTimes(3);
});
it('names the upload when the last answer is lost', async () => {
	mock()
		.mockResolvedValueOnce(started(location))
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockRejectedValueOnce(new Error('private'));
	await expect(
		endpoints.files.upload(ctx, { appID: 'app1', file }),
	).rejects.toThrow(
		/may have published the file.*upload-123.*Check the outcome/,
	);
});
it.each([500, 503, 408])(
	'names the upload when the last answer is %i',
	async (status) => {
		mock()
			.mockResolvedValueOnce(started(location))
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(
				Response.json({}, { status, headers: { 'Retry-After': '4' } }),
			);
		const error = await endpoints.files
			.upload(ctx, { appID: 'app1', file })
			.catch((e) => e);
		expect(error).toMatchObject({ status, retryAfter: 4000 });
		expect(error.message).toMatch(
			/may have published the file.*upload-123.*Check the outcome/,
		);
	},
);
it('passes a clear refusal on', async () => {
	mock()
		.mockResolvedValueOnce(started(location))
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(Response.json({}, { status: 403 }));
	await expect(
		endpoints.files.upload(ctx, { appID: 'app1', file }),
	).rejects.toMatchObject({ status: 403 });
});
it('refuses an app ID that leaves its place in the path', async () => {
	const spy = mock();
	await expect(
		endpoints.files.upload(ctx, { appID: '../tables', file }),
	).rejects.toThrow('input at appID');
	expect(spy).not.toHaveBeenCalled();
});
