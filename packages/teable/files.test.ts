import { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';

// The handler reads only the token and the renewal from the bound context.
const ctx = (extra: object = {}) => ({ key: 'mock-access', ...extra }) as never;
const file = {
	base64: Buffer.from('photo').toString('base64'),
	filename: 'photo.jpg',
	contentType: 'image/jpeg',
};
const args = {
	tableId: 'tblR8kT2pVqXyZ1aBcD',
	recordId: 'recR8kT2pVqXyZ1aBcD',
	fieldId: 'fldR8kT2pVqXyZ1aBcD',
};
const reply = {
	id: 'recR8kT2pVqXyZ1aBcD',
	name: 'Write the brief',
	fields: {
		Task: 'Write the brief',
		Status: 'Todo',
		Done: false,
		Owner: {
			id: 'usrR8kT2pVqXyZ1aBcD',
			title: 'Sam Rivera',
			email: 'sam@example.org',
		},
	},
	autoNumber: 1,
	createdTime: '2026-12-01T10:00:00.000Z',
	createdBy: 'usrR8kT2pVqXyZ1aBcD',
};
const upload = endpoints.records.uploadAttachment;
const mock = () => jest.spyOn(globalThis, 'fetch');

it('sends the file as a form', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json(reply, { status: 201 }),
	);
	expect(await upload(ctx(), { ...args, file })).toEqual(reply);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://app.teable.ai/api/table/tblR8kT2pVqXyZ1aBcD/record/recR8kT2pVqXyZ1aBcD/fldR8kT2pVqXyZ1aBcD/uploadAttachment',
	);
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
	expect((init?.body as FormData).get('file')).toBeInstanceOf(File);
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
