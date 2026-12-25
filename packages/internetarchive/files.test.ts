import type { ApiError } from 'corsair/http';
import { z } from 'zod';
import { endpoints } from './endpoints';
import { fileSchemas, metadataHeaders } from './endpoints/files';

const credential = 'AKTEST:mock-access';
// The handlers read only the credential from the bound context.
const ctx = (key = credential) => ({ key }) as never;
const file = {
	base64: Buffer.from('report').toString('base64'),
	filename: 'local.pdf',
	contentType: 'application/pdf',
};
const mock = () => jest.spyOn(globalThis, 'fetch');
const at = (spy: ReturnType<typeof mock>, i: number) => {
	const [url, init] = spy.mock.calls[i]!;
	return { url: String(url), init, headers: new Headers(init?.headers) };
};
const redirect = (location: string, status = 302) =>
	new Response(null, { status, headers: { location } });
const available = () =>
	Response.json({ code: 'available', identifier: 'new-item' });
const target = { identifier: 'new-item', name: 'scans/Page 1 é.pdf' };
const path = 'new-item/scans/Page%201%20%C3%A9.pdf';
const item = {
	...target,
	file,
	title: 'Café',
	mediatype: 'texts' as const,
	collection: 'test_collection',
	metadata: { creator: 'Sam', subject: ['cats', 'dogs'], external_id: 'a' },
};

describe('files.download', () => {
	const args = { identifier: 'xfetch', name: 'xfetch_djvu.txt' };
	it('follows the redirect to the node that has the file, without keys', async () => {
		const spy = mock()
			.mockResolvedValueOnce(
				redirect(
					'https://ia601408.us.archive.org/26/items/xfetch/xfetch_djvu.txt',
				),
			)
			.mockResolvedValueOnce(
				new Response('Hello', { headers: { 'Content-Type': 'text/plain' } }),
			);
		expect(await endpoints.files.download(ctx(), args)).toMatchObject({
			text: 'Hello',
			filename: 'xfetch_djvu.txt',
		});
		expect(at(spy, 0).url).toBe(
			'https://archive.org/download/xfetch/xfetch_djvu.txt',
		);
		for (const i of [0, 1]) {
			expect(at(spy, i).headers.get('Authorization')).toBeNull();
			expect(at(spy, i).headers.get('User-Agent')).toMatch(/^Corsair-/);
			expect(at(spy, i).init?.redirect).toBe('manual');
		}
	});
	it.each([
		'https://example.org/a',
		'http://ia601408.us.archive.org/a',
		'https://archive.org.example.org/a',
		'https://notarchive.org/a',
		'https://a:b@archive.org/a',
	])('does not follow %s', async (location) => {
		const spy = mock().mockResolvedValueOnce(redirect(location));
		await expect(endpoints.files.download(ctx(), args)).rejects.toThrow(
			'failed with 302',
		);
		expect(spy).toHaveBeenCalledTimes(1);
	});
	it('keeps the status of a refusal', async () => {
		mock().mockResolvedValueOnce(new Response('private', { status: 404 }));
		const error: ApiError = await endpoints.files.download(ctx(), args).then(
			() => {
				throw new Error('not refused');
			},
			(e: ApiError) => e,
		);
		expect(error).toMatchObject({ status: 404 });
		expect(error.message).not.toContain('private');
	});
	it.each([
		'',
		'..',
		'a/../b',
		'/a',
		'a/',
		'a\\b',
		'a%2Fb',
		'%252e',
		'a\nb',
		' a',
	])('refuses the name %j', async (name) => {
		const spy = mock();
		await expect(
			endpoints.files.download(ctx(), { identifier: 'xfetch', name }),
		).rejects.toThrow('input at name.');
		expect(spy).not.toHaveBeenCalled();
	});
	it.each(['', '.', '..', 'a/b', 'a%2Fb', 'a b', 'a?b', 'a#b', 'a*'])(
		'refuses the identifier %j',
		async (identifier) => {
			const spy = mock();
			await expect(
				endpoints.files.download(ctx(), { identifier, name: 'a' }),
			).rejects.toThrow('input at identifier.');
			expect(spy).not.toHaveBeenCalled();
		},
	);
	it('keeps the status and the wait of a refusal whose text breaks off or is too long', async () => {
		const headers = { 'Retry-After': '4' };
		const broken = () =>
			new ReadableStream({ start: (s) => s.error(new Error('private')) });
		const long = () =>
			new ReadableStream({
				pull: (s) => s.enqueue(new Uint8Array(26 * 1024 * 1024)),
			});
		for (const body of [broken(), long()]) {
			mock().mockResolvedValueOnce(
				new Response(body, { status: 429, headers }),
			);
			await expect(endpoints.files.download(ctx(), args)).rejects.toMatchObject(
				{
					status: 429,
					retryAfter: 4000,
				},
			);
		}
	});
	it('returns a file over the usual inline size whole', async () => {
		const large = Buffer.alloc(3 * 1024 * 1024, 7);
		for (const type of ['application/pdf', 'text/plain']) {
			mock().mockResolvedValueOnce(
				new Response(large, { headers: { 'Content-Type': type } }),
			);
			const file = await endpoints.files.download(ctx(), args);
			expect(file.contentOmitted).toBeUndefined();
			expect(file.byteLength).toBe(large.length);
			const content =
				file.text === undefined
					? Buffer.from(file.contentBase64 ?? '', 'base64')
					: Buffer.from(file.text);
			expect(content.equals(large)).toBe(true);
		}
	});
	it('says when a file is too large', async () => {
		const part = new Uint8Array(26 * 1024 * 1024);
		const body = new ReadableStream({
			pull: (stream) => stream.enqueue(part),
		});
		mock().mockResolvedValueOnce(new Response(body));
		await expect(endpoints.files.download(ctx(), args)).rejects.toThrow(
			'over 50 MB',
		);
	});
});

describe('items.create', () => {
	it('checks the identifier, then uploads with the description in headers', async () => {
		const spy = mock()
			.mockResolvedValueOnce(available())
			.mockResolvedValueOnce(new Response(''));
		expect(await endpoints.items.create(ctx(), item)).toEqual({
			...target,
			details_url: 'https://archive.org/details/new-item',
			download_url: 'https://archive.org/download/' + path,
			http_status: 200,
		});
		const first = at(spy, 0);
		expect(first.url).toBe(
			'https://archive.org/services/check_identifier.php?output=json&identifier=new-item',
		);
		expect(first.headers.get('Authorization')).toBeNull();
		const { url, init, headers } = at(spy, 1);
		expect(url).toBe('https://s3.us.archive.org/' + path);
		expect(init?.method).toBe('PUT');
		expect(Buffer.from(init?.body as Uint8Array).toString()).toBe('report');
		expect(headers.get('Authorization')).toBe('LOW AKTEST:mock-access');
		expect(headers.get('Content-Type')).toBe('application/pdf');
		expect(headers.get('x-archive-auto-make-bucket')).toBe('1');
		expect(headers.get('x-archive-queue-derive')).toBe('1');
		expect(headers.get('x-archive-keep-old-version')).toBe('1');
		expect(headers.get('x-archive-meta-title')).toBe('uri(Caf%C3%A9)');
		expect(headers.get('x-archive-meta-mediatype')).toBe('texts');
		expect(headers.get('x-archive-meta-collection')).toBe('test_collection');
		expect(headers.get('x-archive-meta01-subject')).toBe('cats');
		expect(headers.get('x-archive-meta02-subject')).toBe('dogs');
		expect(headers.get('x-archive-meta-external--id')).toBe('a');
	});
	it.each([
		{ code: 'not_available' },
		{ code: 'invalid' },
		{},
		null,
		'available',
	])('uploads nothing after the check answers %j', async (answer) => {
		const spy = mock().mockResolvedValueOnce(Response.json(answer));
		await expect(endpoints.items.create(ctx(), item)).rejects.toThrow(
			'stopped before the upload',
		);
		expect(spy).toHaveBeenCalledTimes(1);
	});
	it('sends the keys on to a node of the Archive only', async () => {
		const spy = mock()
			.mockResolvedValueOnce(available())
			.mockResolvedValueOnce(
				redirect('https://ia600.s3dns.us.archive.org/x', 307),
			)
			.mockResolvedValueOnce(redirect('https://example.org/x', 307));
		await expect(endpoints.items.create(ctx(), item)).rejects.toThrow(
			'failed with 307',
		);
		expect(spy).toHaveBeenCalledTimes(3);
		expect(at(spy, 2).headers.get('Authorization')).toBe(
			'LOW AKTEST:mock-access',
		);
	});
	it('does not repeat a name from metadata in an error', async () => {
		const spy = mock();
		const metadata = { 'sam@example.org': 'x' };
		await expect(
			endpoints.items.create(ctx(), { ...item, metadata }),
		).rejects.toThrow('input at metadata.*.');
		expect(spy).not.toHaveBeenCalled();
	});
	it('writes a line break and a value that looks encoded as encoded text', () => {
		const headers = new Headers();
		metadataHeaders({ description: 'a\nb', notes: 'uri(x)' }, headers);
		expect(headers.get('x-archive-meta-description')).toBe('uri(a%0Ab)');
		expect(headers.get('x-archive-meta-notes')).toBe('uri(uri(x))');
	});
});

it('checks the result of every file operation', async () => {
	const runs = {
		'files.download': () => endpoints.files.download(ctx(), target),
		'files.upload': () => endpoints.files.upload(ctx(), { ...target, file }),
		'files.delete': () =>
			endpoints.files.delete(ctx(), { ...target, keep_old_version: true }),
		'items.create': () => endpoints.items.create(ctx(), item),
	};
	expect(Object.keys(runs).sort()).toEqual(Object.keys(fileSchemas).sort());
	for (const [id, run] of Object.entries(runs)) {
		const spy = mock();
		if (id === 'items.create') spy.mockResolvedValueOnce(available());
		spy.mockResolvedValueOnce(new Response(''));
		// The four schemas differ in type, and this only needs their check.
		const { output } = fileSchemas[id as keyof typeof fileSchemas];
		jest
			.spyOn(output as z.ZodType, 'safeParse')
			.mockReturnValueOnce(z.never().safeParse('private'));
		await expect(run()).rejects.toThrow(
			id === 'files.download'
				? 'Invalid Internet Archive files.download response.'
				: id +
						', but its result was unexpected. Check the outcome before retrying.',
		);
	}
});

describe('files.upload and files.delete', () => {
	it('keeps the old version unless told not to', async () => {
		const spy = mock().mockImplementation(async () => new Response(''));
		await endpoints.files.upload(ctx(), { ...target, file });
		await endpoints.files.upload(ctx(), {
			...target,
			file,
			keep_old_version: false,
			derive: false,
		});
		expect(at(spy, 0).url).toBe('https://s3.us.archive.org/' + path);
		expect(at(spy, 0).headers.get('x-archive-keep-old-version')).toBe('1');
		expect(at(spy, 0).headers.get('x-archive-auto-make-bucket')).toBeNull();
		expect(at(spy, 1).headers.get('x-archive-keep-old-version')).toBe('0');
		expect(at(spy, 1).headers.get('x-archive-queue-derive')).toBe('0');
	});
	it('takes only a blank answer for a finished upload or deletion', async () => {
		const long = () =>
			new ReadableStream({
				pull: (s) => s.enqueue(new Uint8Array(26 * 1024 * 1024)),
			});
		const runs = [
			() => endpoints.files.upload(ctx(), { ...target, file }),
			() =>
				endpoints.files.delete(ctx(), { ...target, keep_old_version: true }),
			() => endpoints.items.create(ctx(), item),
		];
		for (const said of [
			...[
				'Failed',
				'false',
				'{"success":false,"error":"private"}',
				'<html>',
				'{}',
			],
			'<Error><Code>AccessDenied</Code><Message>private</Message></Error>',
			long,
		])
			for (const [i, run] of runs.entries()) {
				const spy = mock();
				if (i === 2) spy.mockResolvedValueOnce(available());
				spy.mockResolvedValueOnce(
					new Response(typeof said === 'string' ? said : said()),
				);
				const error: Error = await run().then(
					() => {
						throw new Error('taken for done');
					},
					(e: Error) => e,
				);
				expect(error.message).toContain('Check the outcome before retrying');
				expect(error.message).not.toContain('private');
			}
	});
	it('deletes one file', async () => {
		const spy = mock().mockImplementation(
			async () => new Response(null, { status: 204 }),
		);
		const args = { ...target, keep_old_version: false };
		expect(await endpoints.files.delete(ctx(), args)).toBeNull();
		const { url, init, headers } = at(spy, 0);
		expect([init?.method, url]).toEqual([
			'DELETE',
			'https://s3.us.archive.org/' + path,
		]);
		expect(headers.get('x-archive-keep-old-version')).toBe('0');
		expect(headers.get('x-archive-cascade-delete')).toBe('0');
		expect(headers.get('Authorization')).toBe('LOW AKTEST:mock-access');
	});
	it('needs a decision about the old version before a deletion', async () => {
		const spy = mock();
		// Left out on purpose, which the type does not allow.
		const args = target as never;
		await expect(endpoints.files.delete(ctx(), args)).rejects.toThrow(
			'input at keep_old_version.',
		);
		expect(spy).not.toHaveBeenCalled();
	});
	it('names the code of a refusal, not its text', async () => {
		mock().mockImplementation(
			async () =>
				new Response(
					'<Error><Code>AccessDenied</Code><Message>private</Message></Error>',
					{ status: 403 },
				),
		);
		for (const run of [
			() => endpoints.files.upload(ctx(), { ...target, file }),
			() =>
				endpoints.files.delete(ctx(), { ...target, keep_old_version: true }),
		]) {
			const error: Error = await run().then(
				() => {
					throw new Error('not refused');
				},
				(e: Error) => e,
			);
			expect(error).toMatchObject({ status: 403 });
			expect(error.message).toContain('(AccessDenied)');
			expect(error.message).not.toContain('private');
		}
	});
	it('says to check when a change may have worked', async () => {
		const spy = mock()
			.mockRejectedValueOnce(new Error('private'))
			.mockResolvedValueOnce(new Response('<html>'))
			.mockResolvedValueOnce(new Response('', { status: 503 }));
		const args = { ...target, keep_old_version: true };
		for (let i = 0; i < 3; i++)
			await expect(endpoints.files.delete(ctx(), args)).rejects.toThrow(
				'Check the outcome before retrying',
			);
		expect(spy).toHaveBeenCalledTimes(3);
	});
	it('refuses an http link and a missing or half key before any request', async () => {
		const spy = mock();
		await expect(
			endpoints.files.upload(ctx(), {
				...target,
				file: 'http://example.org/a',
			}),
		).rejects.toThrow();
		const broken = 'AK';
		for (const key of ['', broken]) {
			for (const run of [
				() => endpoints.items.create(ctx(key), item),
				() => endpoints.files.upload(ctx(key), { ...target, file }),
				() =>
					endpoints.files.delete(ctx(key), {
						...target,
						keep_old_version: true,
					}),
			])
				await expect(run()).rejects.toThrow('auth-missing');
		}
		expect(spy).not.toHaveBeenCalled();
	});
});
