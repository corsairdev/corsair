import { endpoints } from './endpoints';

jest.mock('./auth', () => ({
	accessToken: async () => 'mock-access',
	forget: async () => undefined,
}));
// The handlers read only the credential from the bound context.
const ctx = {
	key: JSON.stringify({ key: 'secret', client_id: 'client' }),
} as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const target = { workerId: 'W1', documentId: '97155644' };
const file = {
	base64: Buffer.from('%PDF-1').toString('base64'),
	filename: 'offer.pdf',
	contentType: 'application/pdf',
};
const upload = { workerId: 'W1', file, category: '15', workerVisible: false };

it('returns the document as a file', async () => {
	const document = 'data:application/pdf;base64,' + file.base64;
	const spy = mock().mockResolvedValueOnce(
		Response.json({
			content: [{ docId: '97155644', name: 'samplepdf.pdf', document }],
		}),
	);
	expect(await endpoints.documents.download(ctx, target)).toMatchObject({
		contentBase64: file.base64,
		contentType: 'application/pdf',
		filename: 'samplepdf.pdf',
	});
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://api.paychex.com/workers/W1/documents/97155644',
	);
});
it.each([{ content: [] }, { content: [{ document: 'private' }] }])(
	'does not take %j for a file',
	async (body) => {
		mock().mockResolvedValueOnce(Response.json(body));
		await expect(endpoints.documents.download(ctx, target)).rejects.toThrow(
			/^Paychex documents.download returned no file\.$/,
		);
	},
);
it('uploads a form and tells nobody unless asked', async () => {
	const reply = {
		content: [{ docId: '1', name: 'offer.pdf', workerVisible: false }],
	};
	const spy = mock().mockImplementation(async () => Response.json(reply));
	expect(await endpoints.documents.upload(ctx, upload)).toEqual(reply);
	await endpoints.documents.upload(ctx, { ...upload, notifyWorker: true });
	const [url, init] = spy.mock.calls[0]!;
	expect([init?.method, String(url)]).toEqual([
		'POST',
		'https://api.paychex.com/workers/W1/documents',
	]);
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	// fetch sets it, with the boundary of the form.
	expect(headers.get('Content-Type')).toBeNull();
	const form = init?.body as FormData;
	const sent = form.get('file') as File;
	expect([sent.name, await sent.text()]).toEqual(['offer.pdf', '%PDF-1']);
	expect(JSON.parse(await (form.get('metadata') as File).text())).toEqual({
		category: '15',
		workerVisible: false,
	});
	expect(form.get('notificationToggle')).toBe('false');
	expect(
		(spy.mock.calls[1]![1]?.body as FormData).get('notificationToggle'),
	).toBe('true');
});
it('refuses an http link, a bad ID and an unknown field before any request', async () => {
	const spy = mock();
	await expect(
		endpoints.documents.upload(ctx, {
			...upload,
			file: 'http://example.org/a.pdf',
		}),
	).rejects.toThrow();
	for (const documentId of ['', '..', 'a/b', '%2e%2e', 'a b'])
		await expect(
			endpoints.documents.download(ctx, { ...target, documentId }),
		).rejects.toThrow('input at documentId.');
	const extra = { ...upload, name: 'a' };
	await expect(endpoints.documents.upload(ctx, extra)).rejects.toThrow(
		'input at request.',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('says to check when the upload may have worked', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ content: 'text' }))
		.mockResolvedValueOnce(Response.json({ status: 'rejected' }))
		.mockResolvedValueOnce(Response.json({ content: [] }))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 4; i++)
		await expect(endpoints.documents.upload(ctx, upload)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
