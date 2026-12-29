import { endpoints } from './endpoints';

// The handler reads the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const file = {
	base64: Buffer.from('JPG').toString('base64'),
	filename: 'banner.jpg',
	contentType: 'image/jpeg',
};
const upload = endpoints.files.upload;
const mock = () => jest.spyOn(globalThis, 'fetch');

it('uploads a file as base64 with its type', async () => {
	const reply = { fileId: 'ST01FZ_abc12345678901234567890', type: 'MMS' };
	const spy = mock().mockImplementation(async () => Response.json(reply));
	expect(await upload(ctx, { file, type: 'MMS' })).toEqual(reply);
	await upload(ctx, { file, name: 'Lease', link: 'https://example.org' });
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://api.solapi.com/storage/v1/files');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer mock-access',
	);
	const bodies = spy.mock.calls.map(([, i]) => JSON.parse(String(i?.body)));
	expect(bodies).toEqual([
		{ file: 'SlBH', type: 'MMS', name: 'banner.jpg' },
		{
			file: 'SlBH',
			type: 'DOCUMENT',
			name: 'Lease',
			link: 'https://example.org',
		},
	]);
});
it('refuses a picture over the limit of its type and an http link', async () => {
	const spy = mock();
	const big = {
		...file,
		base64: Buffer.alloc(201 * 1024).toString('base64'),
	};
	await expect(upload(ctx, { file: big, type: 'MMS' })).rejects.toThrow();
	await expect(
		upload(ctx, { file: 'http://example.org/banner.jpg' }),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
});
it('says to check when the upload may have worked', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ name: 'x' }))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 2; i++)
		await expect(upload(ctx, { file })).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
