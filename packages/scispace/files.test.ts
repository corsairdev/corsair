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
	/** SciSpace takes the file at whatever path it comes with. */
	const arrives = async (request: Request) => {
		const path = (await request.clone().formData()).get('path');
		return Response.json({ ...FILE, path }, { status: 201 });
	};
	const gone = () =>
		Response.json({ object: 'file', id: FILE.id, path: '/', deleted: true });
	const failed = () => api.files.upload(input).catch((error: Error) => error);

	it('brings the file under a name of its own, then moves it to its place', async () => {
		answer(arrives, Response.json(FILE));
		expect(await api.files.upload(input)).toEqual(FILE);
		const [post, patch] = sent;
		expect(`${post!.method} ${post!.url}`).toBe(
			'POST https://api.scispace.com/v1/files',
		);
		expect(post!.headers.get('Content-Type')).toMatch(
			/^multipart\/form-data; boundary=/,
		);
		const parts = [...(await post!.formData())];
		expect(parts.map(([name]) => name)).toEqual(['path', 'file']);
		expect(parts[0]![1]).toMatch(/^\/corsair-upload-[0-9a-f-]{36}$/);
		expect(await (parts[1]![1] as File).text()).toBe('Hello');
		expect(`${patch!.method} ${patch!.url}`).toBe(
			`PATCH https://api.scispace.com/v1/files/${FILE.id}`,
		);
		expect(await patch!.json()).toEqual({ new_path: FILE.path });
	});

	it('loses nothing when the path is taken, even at the last moment', async () => {
		answer(arrives, failure(409, 'name_conflict', 'new_path'), gone());
		expect(await failed()).toMatchObject({
			status: 409,
			message: expect.stringContaining('files.replace'),
		});
		// The only file that goes is the one that was just sent.
		expect(lines()).toEqual([
			'POST /v1/files',
			`PATCH /v1/files/${FILE.id}`,
			`DELETE /v1/files/${FILE.id}`,
		]);
	});

	it('says where a copy is left when that cannot be cleared away', async () => {
		for (const unsure of [
			failure(503, 'service_unavailable'),
			Response.json({}),
			Response.json({ id: FILE.id, path: '/', deleted: false }),
		]) {
			answer(arrives, failure(409, 'name_conflict'), unsure);
			expect(await failed()).toMatchObject({
				status: 409,
				message: expect.stringMatching(/may be left at \/corsair-upload-/),
			});
		}
	});

	it('asks the file where it is when the answer to the move is lost', async () => {
		answer(arrives, new Error('offline'), Response.json(FILE));
		expect(await api.files.upload(input)).toEqual(FILE);

		let waiting = '';
		answer(
			async (request) => {
				waiting = String((await request.clone().formData()).get('path'));
				return arrives(request);
			},
			failure(502, 'bad_gateway'),
			() => Response.json({ ...FILE, path: waiting }),
			gone(),
		);
		expect(await failed()).toMatchObject({
			status: 424,
			message: expect.stringContaining('nothing was changed. Try again.'),
		});

		answer(arrives, new Error('offline'), new Error('offline'));
		const open = await failed();
		expect(open).toMatchObject({
			name: 'SciSpaceUnclearError',
			message: expect.stringContaining(FILE.id),
		});
		expect(open).not.toHaveProperty('status');
	});

	it('can be tried again when the file itself got lost on the way', async () => {
		for (const lost of [
			new Error('offline'),
			failure(504, 'gateway_timeout'),
			new Response('', { status: 201 }),
			Response.json({}, { status: 201 }),
		]) {
			answer(lost);
			// Nothing happened at the path that was asked for, so an approval stays good.
			expect(await failed()).toMatchObject({
				status: 424,
				message: expect.stringContaining('Try again.'),
			});
		}
		expect(sent.every(({ method }) => method === 'POST')).toBe(true);
	});

	it('passes a refusal on', async () => {
		answer(failure(401, 'unauthorized'));
		expect(await failed()).toMatchObject({ status: 401 });
		answer(arrives, failure(401, 'unauthorized'), gone());
		expect(await failed()).toMatchObject({
			status: 401,
			message: expect.stringContaining('did not accept the API key'),
		});
	});

	it('waits as long as SciSpace says before it tries again', async () => {
		const limited = (seconds: string) => {
			const response = failure(429, 'rate_limit_exceeded');
			response.headers.set('Retry-After', seconds);
			return response;
		};
		answer(arrives, limited('61'), gone());
		expect(await failed()).toMatchObject({ status: 429, retryAfter: 61_000 });
		answer(arrives, limited('0'), gone(), arrives, Response.json(FILE));
		expect(await api.files.upload(input)).toEqual(FILE);
	});

	it('writes a path the way SciSpace keeps it', async () => {
		answer(arrives, Response.json(FILE));
		await api.files.upload({ path: '/Trials/cafe\u0301.txt', file });
		expect(await sent[1]!.json()).toEqual({
			new_path: '/Trials/caf\u00e9.txt',
		});
	});

	it('reads links over https only, up to 100 MB', async () => {
		answer(arrives, Response.json(FILE));
		await api.files.upload(input);
		expect(jest.mocked(resolveFileInput)).toHaveBeenLastCalledWith(
			file,
			expect.objectContaining({
				httpsOnly: true,
				maxBytes: 100 * 1024 * 1024,
			}),
		);
		sent.length = 0;
		await expect(
			api.files.upload({ ...input, file: { url: 'http://example.org/a' } }),
		).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining('nothing was sent'),
		});
		expect(sent).toHaveLength(0);
	});
});

describe('files.replace', () => {
	it('puts new content in a file that is there, also far down a long folder', async () => {
		const full = Array.from({ length: 100 }, (_, i) => ({
			...FILE,
			path: `/Trials/${i}.txt`,
		}));
		answer(list(full, 101), list([FILE], 101), Response.json(FILE));
		expect(await api.files.replace(input)).toEqual({ ...FILE, replaced: true });
		expect(lines()).toEqual([
			'GET /v1/files /Trials',
			'GET /v1/files /Trials',
			'POST /v1/files',
		]);
		expect(new URL(sent[0]!.url).searchParams.get('recursive')).toBe('false');
		expect((await sent[2]!.formData()).get('path')).toBe(FILE.path);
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

	it('says so when the old one went away in the meantime', async () => {
		answer(list([FILE]), Response.json(FILE, { status: 201 }));
		expect(await api.files.replace(input)).toMatchObject({ replaced: false });
	});

	it('sends nothing when the look into the folder failed', async () => {
		// Each one is from 400 to 499 and not 408, so that an approval is not used up.
		for (const [bad, status] of [
			[failure(401, 'unauthorized'), 401],
			[failure(408, 'timeout'), 424],
			[failure(503, 'service_unavailable'), 424],
			[Response.json({ object: 'list' }), 424],
			[new Error('offline'), 424],
		] as const) {
			answer(bad);
			await expect(api.files.replace(input)).rejects.toMatchObject({ status });
		}
		expect(sent.every(({ method }) => method === 'GET')).toBe(true);
	});

	it('sends the reader to files.list when the answer is lost', async () => {
		answer(list([FILE]), new Error('offline'));
		await expect(api.files.replace(input)).rejects.toMatchObject({
			name: 'SciSpaceUnclearError',
			message: expect.stringContaining('files.list'),
		});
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
