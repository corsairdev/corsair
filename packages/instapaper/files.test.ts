import { endpoints } from './endpoints';

// The handler reads only the key from the bound context.
const ctx = { key: JSON.stringify({ key: 'mock-access' }) } as never;
const file = (filename: string, contentType?: string) => ({
	base64: Buffer.from('# Notes').toString('base64'),
	filename,
	contentType,
});
const upload = endpoints.bookmarks.uploadFile;
const mock = () => jest.spyOn(globalThis, 'fetch');

it.each([
	['meeting-notes.md', 'application/octet-stream', 'text/markdown'],
	['notes.txt', 'text/plain', 'text/plain'],
	['notes', 'text/x-markdown', 'text/markdown'],
])('uploads %s as text', async (filename, contentType, expected) => {
	const reply = { id: 12345, title: 'Notes', category: 6 };
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({ folders: [{ id: 99, title: 'Notes', public: false }] }),
		)
		.mockResolvedValueOnce(Response.json(reply));
	expect(
		await upload(ctx, {
			file: file(filename, contentType),
			folder_id: 99,
			archived: false,
			tags: ['Work'],
		}),
	).toEqual(reply);
	const [url, init] = spy.mock.calls[1]!;
	expect(String(url)).toBe('https://www.instapaper.com/api/2/bookmarks/upload');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	// fetch sets it, with the boundary of the form.
	expect(headers.get('Content-Type')).toBeNull();
	const form = init?.body as FormData;
	const sent = form.get('file') as File;
	expect([sent.name, sent.type, await sent.text()]).toEqual([
		filename,
		expected,
		'# Notes',
	]);
	expect(form.get('folder_id')).toBe('99');
	expect(form.get('archived')).toBe('0');
	expect(form.get('tags')).toBe('[{"name":"Work"}]');
});
it('refuses another type and an http link before any request', async () => {
	const spy = mock();
	await expect(
		upload(ctx, { file: file('report.pdf', 'application/pdf') }),
	).rejects.toThrow('plain text and Markdown');
	await expect(
		upload(ctx, { file: 'http://example.org/notes.md' }),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
});
it.each([' 99', '099', -99, 'home'])(
	'refuses folder %j before any request',
	async (folder_id) => {
		const spy = mock();
		await expect(
			upload(ctx, { file: file('notes.md'), folder_id }),
		).rejects.toThrow('input at folder_id.');
		expect(spy).not.toHaveBeenCalled();
	},
);
it('says to check when the upload may have worked', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ title: 'x' }))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 2; i++)
		await expect(upload(ctx, { file: file('notes.md') })).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
