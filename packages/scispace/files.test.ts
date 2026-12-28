import { resolveFileInput } from 'corsair/http';
import { answer, api, FILE, failure, list, sent } from './mock';

jest.mock('corsair/http', () => {
	const real = jest.requireActual('corsair/http');
	return { ...real, resolveFileInput: jest.fn(real.resolveFileInput) };
});

const file = {
	base64: Buffer.from('Hello').toString('base64'),
	filename: 'other name.txt',
	contentType: 'text/plain',
};
const input = { path: FILE.path, file };
const lines = () =>
	sent.map(({ method, url }) => {
		const { pathname, searchParams } = new URL(url);
		return `${method} ${pathname} ${searchParams.get('path') ?? ''}`.trim();
	});

describe('files.upload', () => {
	it('looks into the folder, then sends the path and the file in this order', async () => {
		answer(
			list([{ ...FILE, path: '/Trials/other.txt' }]),
			Response.json(FILE, { status: 201 }),
		);
		expect(await api.files.upload(input)).toEqual({ ...FILE, replaced: false });
		expect(lines()).toEqual(['GET /v1/files /Trials', 'POST /v1/files']);
		expect(new URL(sent[0]!.url).searchParams.get('recursive')).toBe('false');
		expect(sent[1]!.headers.get('Content-Type')).toMatch(
			/^multipart\/form-data; boundary=/,
		);
		const parts = [...(await sent[1]!.formData())];
		expect(parts.map(([name]) => name)).toEqual(['path', 'file']);
		expect(parts[0]![1]).toBe(FILE.path);
		expect(await (parts[1]![1] as File).text()).toBe('Hello');
	});

	it('refuses a path that is taken, also far down a long folder', async () => {
		const full = Array.from({ length: 100 }, (_, i) => ({
			...FILE,
			path: `/Trials/${i}.txt`,
		}));
		answer(list(full, 101), list([FILE], 101));
		await expect(api.files.upload(input)).rejects.toMatchObject({
			status: 409,
			message: expect.stringContaining('files.replace'),
		});
		expect(sent.map(({ method }) => method)).toEqual(['GET', 'GET']);
	});

	it('knows a path in another form of the same letters', async () => {
		answer(list([{ ...FILE, path: '/Trials/caf\u00e9.txt' }]));
		await expect(
			api.files.upload({ path: '/Trials/cafe\u0301.txt', file }),
		).rejects.toMatchObject({ status: 409 });
	});

	it('takes a folder that is not there yet, and the top', async () => {
		answer(
			failure(404, 'resource_not_found', 'path'),
			Response.json(FILE, { status: 201 }),
			list([]),
			Response.json({ ...FILE, path: '/a.txt' }, { status: 201 }),
		);
		await api.files.upload(input);
		await api.files.upload({ path: '/a.txt', file });
		expect(lines()[2]).toBe('GET /v1/files /');
	});

	it('sends nothing when the look into the folder failed', async () => {
		// Each one is from 400 to 499, so that an approval is not used up.
		for (const [bad, status] of [
			[failure(401, 'unauthorized'), 401],
			[failure(503, 'service_unavailable'), 424],
			[Response.json({ object: 'list' }), 424],
			[new Error('offline'), 424],
		] as const) {
			answer(bad);
			await expect(api.files.upload(input)).rejects.toMatchObject({ status });
		}
		expect(sent.every(({ method }) => method === 'GET')).toBe(true);
	});

	it('says when the file itself cannot be read', async () => {
		await expect(
			api.files.replace({ ...input, file: { url: 'http://example.org/a' } }),
		).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining('nothing was sent'),
		});
		expect(sent).toHaveLength(0);
	});

	it('says so when another upload came in between', async () => {
		answer(list([]), Response.json(FILE, { status: 200 }));
		expect(await api.files.upload(input)).toMatchObject({ replaced: true });
	});

	it('sends the reader to files.list when the answer is lost', async () => {
		for (const lost of [
			new Error('offline'),
			failure(504, 'gateway_timeout'),
			new Response('', { status: 201 }),
			Response.json({}, { status: 201 }),
		]) {
			answer(list([]), lost);
			const error: Error = await api.files.upload(input).catch((e) => e);
			expect(error.name).toBe('SciSpaceUnclearError');
			expect(error.message).toContain('files.list');
		}
	});

	it('reads links over https only, up to 100 MB', async () => {
		answer(list([]), Response.json(FILE, { status: 201 }));
		await api.files.upload(input);
		expect(jest.mocked(resolveFileInput)).toHaveBeenLastCalledWith(
			file,
			expect.objectContaining({
				httpsOnly: true,
				maxBytes: 100 * 1024 * 1024,
			}),
		);
	});
});

describe('files.replace', () => {
	it('puts new content in a file that is there', async () => {
		answer(list([FILE]), Response.json(FILE));
		expect(await api.files.replace(input)).toEqual({ ...FILE, replaced: true });
		expect(lines()).toEqual(['GET /v1/files /Trials', 'POST /v1/files']);
	});
	it('does not make a new one', async () => {
		answer(list([]), failure(404, 'resource_not_found', 'path'));
		for (let i = 0; i < 2; i++)
			await expect(api.files.replace(input)).rejects.toMatchObject({
				status: 404,
				message: expect.stringContaining('files.upload'),
			});
		expect(sent.every(({ method }) => method === 'GET')).toBe(true);
	});
});

describe('files.delete', () => {
	const args = { file_id: FILE.id, path: FILE.path };
	const gone = { object: 'file', id: FILE.id, path: FILE.path, deleted: true };
	it('looks at the path first', async () => {
		answer(Response.json(FILE), Response.json(gone));
		expect(await api.files.delete(args)).toEqual(gone);
		expect(lines()).toEqual([
			`GET /v1/files/${FILE.id}`,
			`DELETE /v1/files/${FILE.id}`,
		]);
	});
	it('leaves a file that has moved, or that it cannot see', async () => {
		answer(
			Response.json({ ...FILE, path: '/Archive/note.txt' }),
			failure(404, 'resource_not_found', 'file_id'),
			Response.json({}),
			failure(500, 'internal_error'),
		);
		for (const status of [409, 404, 424, 424])
			await expect(api.files.delete(args)).rejects.toMatchObject({ status });
		expect(sent.every(({ method }) => method === 'GET')).toBe(true);
	});
	it('takes only a clear yes', async () => {
		answer(Response.json(FILE), Response.json({ ...gone, deleted: false }));
		await expect(api.files.delete(args)).rejects.toThrow('files.get');
	});
});

describe('files.download', () => {
	const download = (headers: Record<string, string>, body = 'a,b\n1,2\n') => {
		answer(new Response(body, { headers }));
		return api.files.download({ file_id: FILE.id });
	};
	it('gives a text file as text, with its full name', async () => {
		expect(
			await download({
				'Content-Type': 'text/csv; charset=UTF-8',
				'Content-Disposition':
					'attachment; filename="resum.csv"; filename*=UTF-8\'\'r%C3%A9sum%C3%A9%3B%201.csv',
			}),
		).toEqual({
			text: 'a,b\n1,2\n',
			contentType: 'text/csv',
			byteLength: 8,
			filename: 'résumé; 1.csv',
		});
		expect(lines()).toEqual([`GET /v1/files/${FILE.id}/content`]);
	});
	it('gives any other file as base64, and an empty one too', async () => {
		const plain = { 'Content-Disposition': 'attachment; filename="a.pdf"' };
		expect(
			await download({ ...plain, 'Content-Type': 'application/pdf' }),
		).toMatchObject({
			contentBase64: Buffer.from('a,b\n1,2\n').toString('base64'),
			filename: 'a.pdf',
		});
		expect(
			await download({ 'Content-Type': 'application/pdf' }, ''),
		).toMatchObject({ byteLength: 0 });
		// A name that cannot be read falls back to the plain one.
		expect(
			await download({
				'Content-Disposition': `${plain['Content-Disposition']}; filename*=UTF-8''%E0%A4%A`,
			}),
		).toMatchObject({ filename: 'a.pdf' });
	});
	it('gives a large file whole', async () => {
		const body = 'x'.repeat(2_000_000);
		expect(
			await download({ 'Content-Type': 'text/plain' }, body),
		).toMatchObject({ text: body });
	});
});
