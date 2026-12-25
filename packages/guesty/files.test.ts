import { endpoints } from './endpoints';
import { credential } from './test-credential';

// The handlers read the key alone from the bound context.
const ctx = { key: credential() } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const pdf = {
	base64: Buffer.from('%PDF-1.7 mock').toString('base64'),
	filename: 'contract.pdf',
	contentType: 'application/pdf',
};
const form = (init?: RequestInit) => init!.body as FormData;

it('saves a document without sharing it', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ _id: 'd1', isShared: false }, { status: 201 }),
	);
	const args = { ownerId: 'o1', file: pdf, name: 'Contract' };
	expect(await endpoints.ownerDocuments.create(ctx, args)).toMatchObject({
		_id: 'd1',
	});
	await endpoints.ownerDocuments.createShared(ctx, args);
	const [first, second] = spy.mock.calls;
	expect(String(first![0])).toBe(
		'https://open-api.guesty.com/v1/owners/o1/documents',
	);
	expect(new Headers(first![1]?.headers).get('Content-Type')).toBeNull();
	expect(form(first![1]).get('isShared')).toBe('false');
	expect(form(second![1]).get('isShared')).toBe('true');
	expect(form(first![1]).get('name')).toBe('Contract');
	expect(form(first![1]).has('ownerId')).toBe(false);
	const file = form(first![1]).get('file') as File;
	expect(file.name).toBe('contract.pdf');
	expect(await file.text()).toBe('%PDF-1.7 mock');
});
it('uploads a photo with its caption', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json([{ _id: 'p1' }], { status: 201 }),
	);
	const file = { ...pdf, filename: 'kitchen.jpg', contentType: 'image/jpeg' };
	await endpoints.photos.upload(ctx, {
		propertyId: '1',
		file,
		caption: 'Kitchen',
	});
	expect(String(spy.mock.calls[0]![0])).toMatch(
		/property-photos\/1\/upload\/blob$/,
	);
	expect(form(spy.mock.calls[0]![1]).get('caption')).toBe('Kitchen');
});
it('says a finished upload may have worked when its reply is odd', async () => {
	mock().mockResolvedValueOnce(new Response('"ok"'));
	await expect(
		endpoints.photos.upload(ctx, { propertyId: '1', file: pdf }),
	).rejects.toThrow('Check the outcome before retrying');
});
it('returns a document as a PDF, and nothing else as one', async () => {
	const spy = mock()
		.mockResolvedValueOnce(new Response('%PDF-1.7 mock'))
		.mockResolvedValueOnce(new Response('<html>'));
	const args = { ownerId: 'o1', documentId: 'd1' };
	expect(await endpoints.ownerDocuments.download(ctx, args)).toMatchObject({
		contentType: 'application/pdf',
		filename: 'guesty-d1.pdf',
	});
	expect(new Headers(spy.mock.calls[0]![1]?.headers).get('Accept')).toBe(
		'application/pdf',
	);
	await expect(endpoints.ownerDocuments.download(ctx, args)).rejects.toThrow(
		'Invalid or empty',
	);
});
