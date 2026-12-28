import { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';

// The handler reads only the token and the renewal from the bound context.
const ctx = (extra: object = {}) => ({ key: 'mock-access', ...extra }) as never;
const file = {
	base64: Buffer.from('photo').toString('base64'),
	filename: 'photo.jpg',
	contentType: 'image/jpeg',
};
const args = { uploadable_type: 'deals', uploadable_id: 'Xq3vK9' } as const;
const reply = {
	id: 'f1',
	filename: 'photo.jpg',
	url: 'https://app.leadsimple.com/files/f1',
	public_access: false,
};
// A record without its ID.
const blankRecord = {
	id: '',
	filename: 'photo.jpg',
	url: 'https://app.leadsimple.com/files/f1',
	public_access: false,
};
const upload = endpoints.files.upload;
const mock = () => jest.spyOn(globalThis, 'fetch');

it('sends the file as a form', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json(reply, { status: 201 }),
	);
	expect(await upload(ctx(), { ...args, file })).toEqual(reply);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://api.leadsimple.com/rest/uploaded_files');
	expect(init?.method).toBe('POST');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	// fetch sets it, with the boundary of the form.
	expect(headers.get('Content-Type')).toBeNull();
	const form = init?.body as FormData;
	const sent = form.get('file') as File;
	expect([sent.name, sent.type, await sent.text()]).toEqual([
		'photo.jpg',
		'image/jpeg',
		'photo',
	]);
	expect([
		form.get('uploadable_type'),
		form.get('uploadable_id'),
		form.get('public_access'),
	]).toEqual(['deals', 'Xq3vK9', 'false']);
});
it('refuses an http link and an unknown field before any request', async () => {
	const spy = mock();
	await expect(
		upload(ctx(), { ...args, file: 'http://example.org/a.jpg' }),
	).rejects.toThrow();
	const extra = { ...args, file, other: 1 };
	await expect(upload(ctx(), extra)).rejects.toThrow('input at request.');
	expect(spy).not.toHaveBeenCalled();
});
it('says to check when the upload may have worked', async () => {
	mock()
		.mockResolvedValueOnce(Response.json('text'))
		.mockResolvedValueOnce(Response.json(blankRecord))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 3; i++)
		await expect(upload(ctx(), { ...args, file })).rejects.toThrow(
			'Check the outcome before retrying',
		);
	mock().mockResolvedValueOnce(Response.json({}, { status: 403 }));
	await expect(upload(ctx(), { ...args, file })).rejects.toBeInstanceOf(
		ApiError,
	);
});
