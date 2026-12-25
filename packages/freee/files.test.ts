import { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';

// The handler reads only the token and the renewal from the bound context.
const ctx = (extra: object = {}) => ({ key: 'mock-access', ...extra }) as never;
const file = {
	base64: Buffer.from('photo').toString('base64'),
	filename: 'photo.jpg',
	contentType: 'image/jpeg',
};
const args = { company_id: 1000001, description: 'Taxi to the fair' };
const reply = {
	receipt: {
		id: 101,
		description: 'Taxi to the fair',
		mime_type: 'image/jpeg',
		created_at: '2027-01-15T10:00:00+09:00',
		status: 'confirmed',
	},
};
const upload = endpoints.receipts.upload;
const mock = () => jest.spyOn(globalThis, 'fetch');

it('sends the file as a form', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json(reply, { status: 201 }),
	);
	expect(await upload(ctx(), { ...args, file })).toEqual(reply);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://api.freee.co.jp/api/1/receipts');
	expect(init?.method).toBe('POST');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	// fetch sets it, with the boundary of the form.
	expect(headers.get('Content-Type')).toBeNull();
	const form = init?.body as FormData;
	const sent = form.get('receipt') as File;
	expect([sent.name, sent.type, await sent.text()]).toEqual([
		'photo.jpg',
		'image/jpeg',
		'photo',
	]);
	expect(form.get('company_id')).toBe('1000001');
	expect(form.get('description')).toBe('Taxi to the fair');
	expect(form.has('document_type')).toBe(false);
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
it('renews a refused sign-in once and sends the file again', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockResolvedValueOnce(Response.json(reply, { status: 201 }));
	expect(
		await upload(ctx({ _refreshAuth: async () => 'fresh' }), { ...args, file }),
	).toEqual(reply);
	const [, init] = spy.mock.calls[1]!;
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer fresh');
	expect((init?.body as FormData).get('receipt')).toBeInstanceOf(File);
});
it('says to check when the upload may have worked', async () => {
	mock()
		.mockResolvedValueOnce(Response.json('text'))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 2; i++)
		await expect(upload(ctx(), { ...args, file })).rejects.toThrow(
			'Check the outcome before retrying',
		);
	mock().mockResolvedValueOnce(Response.json({}, { status: 403 }));
	await expect(upload(ctx(), { ...args, file })).rejects.toBeInstanceOf(
		ApiError,
	);
});
