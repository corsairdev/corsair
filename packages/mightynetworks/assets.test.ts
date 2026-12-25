import { endpoints } from './endpoints';

// The handler reads only the key from the bound context.
const ctx = {
	key: JSON.stringify({ key: 'mock-access', network: '12345' }),
} as never;
const file = {
	base64: Buffer.from('PNG').toString('base64'),
	filename: 'badge.png',
	contentType: 'image/png',
};
const mock = () => jest.spyOn(globalThis, 'fetch');

it('uploads a file as a form and returns its ID', async () => {
	const reply = {
		id: 1234,
		type: 'Asset',
		name: 'badge.png',
		content_type: 'image/png',
		size: 3,
	};
	const spy = mock().mockResolvedValueOnce(
		Response.json(reply, { status: 201 }),
	);
	expect(
		await endpoints.assets.upload(ctx, { file, asset_style: 'avatar' }),
	).toEqual(reply);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://api.mn.co/admin/v1/networks/12345/assets');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	// fetch sets it, with the boundary of the form.
	expect(headers.get('Content-Type')).toBeNull();
	const form = init?.body as FormData;
	expect(form.get('asset_style')).toBe('avatar');
	const sent = form.get('asset_file') as File;
	expect([sent.name, sent.type, await sent.text()]).toEqual([
		'badge.png',
		'image/png',
		'PNG',
	]);
});
it('refuses an http link and an unknown field before any request', async () => {
	const spy = mock();
	await expect(
		endpoints.assets.upload(ctx, { file: 'http://example.org/badge.png' }),
	).rejects.toThrow();
	const extra = { file, input_type: 'x' };
	await expect(endpoints.assets.upload(ctx, extra)).rejects.toThrow(
		'input at request',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('says to check when the upload may have worked', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ url: 'https://example.org/a' }))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 2; i++)
		await expect(endpoints.assets.upload(ctx, { file })).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
