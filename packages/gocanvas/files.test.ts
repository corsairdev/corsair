import { endpoints } from './endpoints';

// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const pdf = () =>
	new Response('%PDF-1.7 mock', {
		headers: { 'content-type': 'application/pdf' },
	});

it.each([
	['downloadPdf', { submission_id: 160504422 }, '/pdf'],
	['downloadStandardPdf', { submission_id: 160504422 }, '/standard_pdf'],
	[
		'downloadReport',
		{ submission_id: 160504422, report_id: -2 },
		'/reports/-2',
	],
] as const)('submissions.%s returns a PDF', async (name, args, path) => {
	const spy = mock().mockResolvedValueOnce(pdf());
	// The table pairs each operation with its own input.
	const run = endpoints.submissions[name] as (
		ctx: never,
		args: object,
	) => Promise<{ contentType: string; filename?: string }>;
	const file = await run(ctx, args);
	expect(file.contentType).toBe('application/pdf');
	expect(file.filename).toMatch(/\.pdf$/);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://www.gocanvas.com/api/v3/submissions/160504422' + path,
	);
	const headers = new Headers(init?.headers);
	expect(headers.get('Accept')).toBe('application/pdf');
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
});
it('returns a photo with its own type and name', async () => {
	const spy = mock().mockImplementation(
		async () =>
			new Response('JPG', {
				headers: {
					'content-type': 'image/jpeg',
					'content-disposition': 'attachment; filename="photo.jpg"',
				},
			}),
	);
	const file = await endpoints.submissions.downloadValue(ctx, {
		submission_id: '02ED5FB2-9C61-4F18-AB17-543547DF899B',
		value_id: 641490,
	});
	expect(file).toMatchObject({
		contentType: 'image/jpeg',
		filename: 'photo.jpg',
	});
	await endpoints.referenceImages.download(ctx, { image_id: 9912 });
	expect(spy.mock.calls.map(([url]) => String(url))).toEqual([
		'https://www.gocanvas.com/api/v3/submissions/02ED5FB2-9C61-4F18-AB17-543547DF899B/values/641490',
		'https://www.gocanvas.com/api/v3/reference_images/9912',
	]);
});
it('does not take a page or nothing for a file', async () => {
	mock()
		.mockResolvedValueOnce(new Response('<html>'))
		.mockResolvedValueOnce(new Response(''));
	for (let i = 0; i < 2; i++)
		await expect(
			endpoints.submissions.downloadPdf(ctx, { submission_id: 1 }),
		).rejects.toThrow('Invalid or empty');
});
it('sends a photo under its GUID', async () => {
	const file = {
		base64: Buffer.from('JPG').toString('base64'),
		filename: 'photo.jpg',
		contentType: 'image/jpeg',
	};
	const spy = mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({ id: 641490 }));
	const upload = endpoints.submissions.uploadFile;
	const content_guid = '9f1c2b7e-photo-1';
	expect(
		await upload(ctx, { submission_id: 691911, content_guid, file }),
	).toBeNull();
	expect(
		await upload(ctx, {
			submission_id: '02ED5FB2-9C61',
			content_guid,
			file,
			displayed: true,
		}),
	).toEqual({ id: 641490 });
	const forms = spy.mock.calls.map(([, init]) => init?.body as FormData);
	expect(forms[0]!.get('submission_id')).toBe('691911');
	expect(forms[1]!.get('submission_guid')).toBe('02ED5FB2-9C61');
	expect(forms[1]!.get('response')).toBe(
		'{"content_guid":"9f1c2b7e-photo-1","displayed":true}',
	);
	const sent = forms[0]!.get(content_guid) as File;
	expect([sent.name, sent.type, await sent.text()]).toEqual([
		'photo.jpg',
		'image/jpeg',
		'JPG',
	]);
	await expect(
		upload(ctx, { submission_id: 1, content_guid: 'response', file }),
	).rejects.toThrow('input at content_guid');
	await expect(
		upload(ctx, {
			submission_id: 1,
			content_guid,
			file: 'http://example.org/photo.jpg',
		}),
	).rejects.toThrow();
	expect(spy).toHaveBeenCalledTimes(2);
});
