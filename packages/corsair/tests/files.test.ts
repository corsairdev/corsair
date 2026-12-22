import { z } from 'zod';
import type { FileSink } from '../async-core/files';
import {
	FILE_OUTPUT_MAX_BYTES,
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	setFileSink,
	toFileOutput,
} from '../async-core/files';
import type {
	DownloadDeps,
	TransportResponse,
} from '../async-core/public-download';
import {
	downloadPublicFile,
	filenameFromDisposition,
	isBlockedAddress,
	UnsafeUrlError,
} from '../async-core/public-download';
import { request } from '../async-core/request';

// A public address, so the resolver never needs the network.
const publicResolve = async () => ['93.184.216.34'];

function body(...chunks: Uint8Array[]): AsyncIterable<Uint8Array> {
	return (async function* () {
		for (const chunk of chunks) yield chunk;
	})();
}

type Reply = Partial<Omit<TransportResponse, 'body'>> & { body?: Uint8Array };

/** A transport that answers each request from a list, and records what was asked. */
function serving(...replies: Reply[]) {
	const asked: Array<{ url: string; addresses: readonly string[] }> = [];
	let cancelled = 0;
	const deps: DownloadDeps = {
		resolve: publicResolve,
		transport: async (url, addresses) => {
			asked.push({ url: url.toString(), addresses });
			const reply = replies[asked.length - 1] ?? replies[replies.length - 1]!;
			return {
				status: reply.status ?? 200,
				headers: reply.headers ?? {},
				body: body(reply.body ?? new Uint8Array()),
				cancel: () => {
					cancelled++;
				},
			};
		},
	};
	return { deps, asked, cancelled: () => cancelled };
}

const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x00, 0xff, 0xfe]);

describe('downloadPublicFile', () => {
	it('returns the bytes as sent, with the type and name the server states', async () => {
		const { deps, asked } = serving({
			headers: {
				'content-type': 'application/pdf; charset=binary',
				'content-disposition': `attachment; filename*=UTF-8''r%C3%A9sum%C3%A9.pdf`,
			},
			body: PDF,
		});
		const got = await downloadPublicFile(
			'https://files.example.com/a/b.pdf?sig=1',
			{},
			deps,
		);
		expect(Array.from(got.bytes)).toEqual(Array.from(PDF));
		expect(got.contentType).toBe('application/pdf');
		expect(got.filename).toBe('résumé.pdf');
		expect(got.url).toBe('https://files.example.com/a/b.pdf?sig=1');
		// The socket is pinned to the address that was checked.
		expect(asked[0]!.addresses).toEqual(['93.184.216.34']);
	});

	it('treats the old IPv6 site-local range as private', () => {
		expect(isBlockedAddress('fec0::1')).toBe(true);
		expect(isBlockedAddress('2606:4700::1111')).toBe(false);
	});

	it('refuses a host that resolves to a private address, before any request', async () => {
		const { deps, asked } = serving({ body: PDF });
		await expect(
			downloadPublicFile(
				'https://internal.example.com/x',
				{},
				{ ...deps, resolve: async () => ['93.184.216.34', '10.0.0.7'] },
			),
		).rejects.toThrow(UnsafeUrlError);
		for (const url of [
			'http://169.254.169.254/latest/meta-data/',
			'https://127.0.0.1/x',
			'https://[::1]/x',
			'file:///etc/passwd',
			'not a url',
		]) {
			await expect(downloadPublicFile(url, {}, deps)).rejects.toThrow(
				UnsafeUrlError,
			);
		}
		expect(asked).toEqual([]);
	});

	it('checks every redirect hop, and stops after three', async () => {
		const toPrivate = serving({
			status: 302,
			headers: { location: 'http://10.0.0.5/secret' },
		});
		const resolve = async (host: string) =>
			host === '10.0.0.5' ? ['10.0.0.5'] : ['93.184.216.34'];
		await expect(
			downloadPublicFile(
				'https://a.example.com/x',
				{},
				{ ...toPrivate.deps, resolve },
			),
		).rejects.toThrow(/private or reserved/);
		expect(toPrivate.asked).toHaveLength(1);
		// The redirect's own response is released; nothing is left open.
		expect(toPrivate.cancelled()).toBeGreaterThanOrEqual(1);

		const loop = serving({ status: 302, headers: { location: '/again' } });
		await expect(
			downloadPublicFile('https://a.example.com/x', {}, loop.deps),
		).rejects.toThrow(/redirected more than 3 times/);
		expect(loop.asked).toHaveLength(4);

		const once = serving(
			{ status: 301, headers: { location: 'https://cdn.example.com/f.png' } },
			{ headers: { 'content-type': 'image/png' }, body: PDF },
		);
		const got = await downloadPublicFile(
			'https://a.example.com/x',
			{},
			once.deps,
		);
		expect(got.url).toBe('https://cdn.example.com/f.png');
	});

	it('stays on https when asked, for the URL and for a redirect', async () => {
		const down = () =>
			serving(
				{ status: 302, headers: { location: 'http://cdn.example.com/f.mp4' } },
				{ headers: { 'content-type': 'video/mp4' }, body: PDF },
			);
		const strict = down();
		await expect(
			downloadPublicFile(
				'https://a.example.com/x',
				{ httpsOnly: true },
				strict.deps,
			),
		).rejects.toThrow(/stay on https/);
		// Only the first hop was asked, and it was released.
		expect(strict.asked).toHaveLength(1);
		expect(strict.cancelled()).toBeGreaterThanOrEqual(1);

		const plain = serving({ body: PDF });
		for (const url of [
			'http://a.example.com/x',
			'\u0000http://a.example.com/x',
			'ht\ntp://a.example.com/x',
			' HTTP://a.example.com/x',
		])
			await expect(
				downloadPublicFile(url, { httpsOnly: true }, plain.deps),
			).rejects.toThrow(/stay on https/);
		expect(plain.asked).toEqual([]);

		// Without the option a redirect to http still works, as before.
		const loose = await downloadPublicFile(
			'https://a.example.com/x',
			{},
			down().deps,
		);
		expect(loose.url).toBe('http://cdn.example.com/f.mp4');
	});

	it("holds a download to the caller's size limit, declared or not", async () => {
		const declared = serving({
			headers: { 'content-length': '2000000' },
			body: PDF,
		});
		await expect(
			downloadPublicFile(
				'https://a.example.com/x',
				{ maxBytes: 1_000_000 },
				declared.deps,
			),
		).rejects.toThrow(/larger than the 1 MB limit/);

		const silent = serving({ body: new Uint8Array(2048) });
		await expect(
			downloadPublicFile(
				'https://a.example.com/x',
				{ maxBytes: 1024 },
				silent.deps,
			),
		).rejects.toThrow(/larger than/);
		expect(silent.cancelled()).toBe(1);
	});

	it('reports a failed download with its status', async () => {
		const { deps } = serving({ status: 404 });
		await expect(
			downloadPublicFile('https://a.example.com/x', {}, deps),
		).rejects.toThrow('Could not download the file (404)');
	});

	it('reads a file name from either Content-Disposition form', () => {
		expect(filenameFromDisposition('attachment; filename="q3 plan.pdf"')).toBe(
			'q3 plan.pdf',
		);
		expect(filenameFromDisposition('inline; filename=plain.txt')).toBe(
			'plain.txt',
		);
		expect(filenameFromDisposition('inline')).toBeUndefined();
		expect(filenameFromDisposition(undefined)).toBeUndefined();
	});
});

describe('FileInputSchema', () => {
	it('takes a URL, a URL object or a base64 object, and nothing else', () => {
		expect(FileInputSchema.safeParse('https://x.test/a.pdf').success).toBe(
			true,
		);
		expect(
			FileInputSchema.safeParse({
				url: 'https://x.test/a.pdf',
				filename: 'a.pdf',
			}).success,
		).toBe(true);
		expect(
			FileInputSchema.safeParse({
				base64: 'JVBERg==',
				contentType: 'application/pdf',
			}).success,
		).toBe(true);
		expect(FileInputSchema.safeParse({}).success).toBe(false);
		expect(FileInputSchema.safeParse('').success).toBe(false);
		expect(FileInputSchema.safeParse(42).success).toBe(false);
	});

	// A Blob has no JSON form; an agent reading the schema must see real options.
	it('shows an agent three concrete shapes', () => {
		const shown = z.toJSONSchema(FileInputSchema) as {
			anyOf: Array<{ type: string; required?: string[] }>;
			description: string;
		};
		expect(shown.anyOf.map((option) => option.type)).toEqual([
			'string',
			'object',
			'object',
		]);
		expect(shown.anyOf[1]!.required).toEqual(['url']);
		expect(shown.anyOf[2]!.required).toEqual(['base64']);
		expect(shown.description).toContain('A file');
	});
});

describe('resolveFileInput', () => {
	it('downloads a URL and names the file from the address', async () => {
		const { deps } = serving({
			headers: { 'content-type': 'application/pdf' },
			body: PDF,
		});
		const file = await resolveFileInput(
			'https://files.example.com/docs/invoice-4471.pdf?token=abc',
			{},
			deps,
		);
		expect(file.filename).toBe('invoice-4471.pdf');
		expect(file.contentType).toBe('application/pdf');
		expect(Array.from(file.bytes)).toEqual(Array.from(PDF));
		expect(file.file).toBeInstanceOf(File);
		expect(file.file.name).toBe('invoice-4471.pdf');
		expect(file.file.type).toBe('application/pdf');
		expect(file.file.size).toBe(PDF.byteLength);
	});

	it('lets the caller name and type the file, over what the server says', async () => {
		const { deps } = serving({
			headers: {
				'content-type': 'application/octet-stream',
				'content-disposition': 'attachment; filename="download"',
			},
			body: PDF,
		});
		const file = await resolveFileInput(
			{
				url: 'https://files.example.com/get/9f2',
				filename: 'contract.pdf',
				contentType: 'application/pdf',
			},
			{},
			deps,
		);
		expect([file.filename, file.contentType]).toEqual([
			'contract.pdf',
			'application/pdf',
		]);

		// With nothing better, the server's name, then the fallback.
		const served = await resolveFileInput(
			'https://files.example.com/get/9f2',
			{ fallbackName: 'upload' },
			deps,
		);
		expect(served.filename).toBe('download');
		const bare = serving({ body: PDF });
		const fallback = await resolveFileInput(
			'https://files.example.com/get/9f2',
			{ fallbackName: 'upload' },
			bare.deps,
		);
		expect(fallback.filename).toBe('upload');
	});

	it('decodes base64 and data URLs without touching the network', async () => {
		const { deps, asked } = serving({ body: PDF });
		const b64 = Buffer.from(PDF).toString('base64');
		const fromObject = await resolveFileInput(
			{ base64: b64, filename: 'a.pdf', contentType: 'application/pdf' },
			{},
			deps,
		);
		expect(Array.from(fromObject.bytes)).toEqual(Array.from(PDF));
		expect(fromObject.filename).toBe('a.pdf');

		const fromData = await resolveFileInput(
			`data:image/png;base64,${b64}`,
			{},
			deps,
		);
		expect(fromData.contentType).toBe('image/png');
		expect(Array.from(fromData.bytes)).toEqual(Array.from(PDF));

		const text = await resolveFileInput(
			'data:text/plain,hello%20there',
			{},
			deps,
		);
		expect(new TextDecoder().decode(text.bytes)).toBe('hello there');

		// Media-type parameters are allowed, and percent escapes are bytes, not text.
		const withParams = await resolveFileInput(
			'data:text/plain;charset=utf-8;base64,aGk=',
			{},
			deps,
		);
		expect(withParams.contentType).toBe('text/plain');
		expect(new TextDecoder().decode(withParams.bytes)).toBe('hi');
		const binary = await resolveFileInput(
			'data:application/octet-stream,%FF%00',
			{},
			deps,
		);
		expect(Array.from(binary.bytes)).toEqual([255, 0]);
		// A non-ASCII character before an escape takes two bytes; the escape still decodes.
		const accented = await resolveFileInput('data:text/plain,é%20x', {}, deps);
		expect(new TextDecoder().decode(accented.bytes)).toBe('é x');
		expect(asked).toEqual([]);
	});

	it('holds every kind of input to the size limit, not only base64 and downloads', async () => {
		const { deps } = serving({ body: PDF });
		await expect(
			resolveFileInput('data:text/plain,ab', { maxBytes: 1 }, deps),
		).rejects.toThrow('limit');
		await expect(
			resolveFileInput(
				new Blob([new Uint8Array([1, 2])]),
				{ maxBytes: 1 },
				deps,
			),
		).rejects.toThrow('limit');
		await expect(
			resolveFileInput({ base64: 'AQI=' }, { maxBytes: 1 }, deps),
		).rejects.toThrow('limit');
	});

	it('refuses a byte limit that is not a whole number instead of guessing at it', async () => {
		// A 1.5-byte limit used to size a one-byte buffer and quietly return "a".
		for (const maxBytes of [
			1.5,
			2.9,
			-1,
			Number.NaN,
			Number.POSITIVE_INFINITY,
		]) {
			const { deps, asked } = serving({ body: PDF });
			await expect(
				resolveFileInput('data:text/plain,ab', { maxBytes }),
			).rejects.toThrow('maxBytes must be a whole number');
			await expect(
				downloadPublicFile(
					'https://files.example.com/a.pdf',
					{ maxBytes },
					deps,
				),
			).rejects.toThrow('maxBytes must be a whole number');
			expect(asked).toEqual([]);
			expect(() => toFileOutput(PDF, 'application/pdf', { maxBytes })).toThrow(
				'maxBytes must be a whole number',
			);
		}
		// Zero is a whole number: it allows nothing, and an empty file is refused anyway.
		await expect(
			resolveFileInput('data:text/plain,a', { maxBytes: 0 }),
		).rejects.toThrow(/larger than/);
	});

	it('percent-decodes a base64 data URL before reading the base64, as fetch does', async () => {
		// %2Fw%3D%3D is "/w==", which is the single byte 255.
		const escaped = await resolveFileInput(
			'data:application/octet-stream;base64,%2Fw%3D%3D',
		);
		expect(Array.from(escaped.bytes)).toEqual([255]);
		const atLimit = await resolveFileInput(
			'data:application/octet-stream;base64,%2Fw%3D%3D',
			{ maxBytes: 1 },
		);
		expect(Array.from(atLimit.bytes)).toEqual([255]);
		// Whitespace is not data, escaped or not, so it doesn't count toward the limit.
		const trailingNewline = await resolveFileInput(
			'data:application/octet-stream;base64,/w==%0A',
			{ maxBytes: 1 },
		);
		expect(Array.from(trailingNewline.bytes)).toEqual([255]);
		const spaced = await resolveFileInput(
			`data:application/octet-stream;base64,%2F${'%20'.repeat(50)}w%3D%3D${'%0D%0A'.repeat(50)}`,
			{ maxBytes: 1 },
		);
		expect(Array.from(spaced.bytes)).toEqual([255]);
		await expect(
			resolveFileInput('data:application/octet-stream;base64,AQI%3D', {
				maxBytes: 1,
			}),
		).rejects.toThrow(/larger than/);
		// Base64 is ASCII; an escaped byte past it is refused, not passed on.
		await expect(
			resolveFileInput('data:application/octet-stream;base64,%2F%C3%A9'),
		).rejects.toThrow('not valid base64');
		// Plain { base64 } is not a URL, so a % in it is still refused.
		await expect(resolveFileInput({ base64: '%2Fw%3D%3D' })).rejects.toThrow(
			'not valid base64',
		);
	});

	it('holds a percent-encoded data URL to the limit counting decoded bytes', async () => {
		// Ten escapes are ten bytes from thirty characters: at the limit, not over it.
		const ten = await resolveFileInput(`data:text/plain,${'%41'.repeat(10)}`, {
			maxBytes: 10,
		});
		expect(new TextDecoder().decode(ten.bytes)).toBe('A'.repeat(10));
		expect(ten.bytes.byteLength).toBe(10);
		await expect(
			resolveFileInput(`data:text/plain,${'%41'.repeat(11)}`, {
				maxBytes: 10,
			}),
		).rejects.toThrow(/larger than/);
		await expect(
			resolveFileInput(`data:text/plain,${'a'.repeat(11)}`, { maxBytes: 10 }),
		).rejects.toThrow(/larger than/);
	});

	it('refuses an oversized data URL without encoding the whole body', async () => {
		const encode = jest.spyOn(TextEncoder.prototype, 'encode');
		try {
			await expect(
				resolveFileInput(`data:text/plain,${'a'.repeat(1_000_000)}`, {
					maxBytes: 1024,
				}),
			).rejects.toThrow(/larger than/);
			expect(encode).not.toHaveBeenCalled();
		} finally {
			encode.mockRestore();
		}
	});

	it('refuses base64 that is not, that is empty, or that is over the limit', async () => {
		await expect(resolveFileInput({ base64: 'not base64 !!' })).rejects.toThrow(
			'not valid base64',
		);
		await expect(resolveFileInput({ base64: '====' })).rejects.toThrow();
		await expect(
			resolveFileInput(
				{ base64: Buffer.alloc(2048).toString('base64') },
				{ maxBytes: 1024 },
			),
		).rejects.toThrow(/larger than/);
	});

	it('refuses base64 cut short instead of returning part of the file', async () => {
		// A group of four left with one character holds no whole byte; Node would
		// drop it and return the rest.
		for (const base64 of ['AQIDZ', 'Z', 'AQ=', 'AQI==', 'AQ==AQ==', 'A===']) {
			await expect(resolveFileInput({ base64 })).rejects.toThrow(
				'not valid base64',
			);
		}
		// Padding stays optional, and the URL-safe alphabet still works.
		const decode = async (base64: string) =>
			Array.from((await resolveFileInput({ base64 })).bytes);
		expect(await decode('AQ')).toEqual([1]);
		expect(await decode('AQ==')).toEqual([1]);
		expect(await decode('AQI')).toEqual([1, 2]);
		expect(await decode('AQI=')).toEqual([1, 2]);
		expect(await decode('AQID')).toEqual([1, 2, 3]);
		expect(await decode('A Q I D\n')).toEqual([1, 2, 3]);
		expect(await decode('_-8')).toEqual(
			Array.from(Buffer.from('/+8=', 'base64')),
		);
		// Without padding the size is exact: two bytes fit a two-byte limit.
		expect(
			Array.from(
				(await resolveFileInput({ base64: 'AQI' }, { maxBytes: 2 })).bytes,
			),
		).toEqual([1, 2]);
		await expect(
			resolveFileInput({ base64: 'AQI' }, { maxBytes: 1 }),
		).rejects.toThrow(/larger than/);
	});

	it('takes a File or Blob as it is, for a TypeScript caller', async () => {
		const file = await resolveFileInput(
			new File([PDF], 'scan.pdf', { type: 'application/pdf' }),
		);
		expect([file.filename, file.contentType]).toEqual([
			'scan.pdf',
			'application/pdf',
		]);
		const blob = await resolveFileInput(new Blob([PDF]), {
			fallbackName: 'upload',
		});
		expect([blob.filename, blob.contentType]).toEqual([
			'upload',
			'application/octet-stream',
		]);
		expect(Array.from(blob.bytes)).toEqual(Array.from(PDF));
	});
});

describe('toFileOutput', () => {
	it('includes the content when it fits, and always the size and type', () => {
		const out = toFileOutput(PDF, 'application/pdf; charset=binary', {
			filename: 'a.pdf',
		});
		expect(out).toEqual({
			contentBase64: Buffer.from(PDF).toString('base64'),
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			filename: 'a.pdf',
		});
		expect(FileOutputSchema.safeParse(out).success).toBe(true);
	});

	it('leaves the content out when it is over the limit or was not asked for', () => {
		const big = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1);
		expect(toFileOutput(big, 'video/mp4')).toEqual({
			contentType: 'video/mp4',
			byteLength: FILE_OUTPUT_MAX_BYTES + 1,
			contentOmitted: 'over_limit',
		});
		expect(toFileOutput(PDF, null, { includeContent: false })).toEqual({
			contentType: 'application/octet-stream',
			byteLength: PDF.byteLength,
			contentOmitted: 'not_requested',
		});
		expect(
			toFileOutput(big, 'video/mp4', { maxBytes: big.byteLength })
				.contentBase64,
		).toBeDefined();
	});

	it("carries the app's own link on every result: inline, left out, or not asked for", () => {
		const link = {
			sourceUrl: 'https://public.example.com/dl/a.pdf?sig=x',
			sourceUrlExpiresAt: '2026-12-18T04:00:00.000Z',
		};
		const inline = toFileOutput(PDF, 'application/pdf', link);
		expect(inline).toMatchObject({
			...link,
			contentBase64: expect.any(String),
		});
		expect(FileOutputSchema.parse(inline)).toEqual(inline);
		const big = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1);
		expect(toFileOutput(big, 'video/mp4', link)).toEqual({
			contentType: 'video/mp4',
			byteLength: FILE_OUTPUT_MAX_BYTES + 1,
			...link,
			contentOmitted: 'over_limit',
		});
		expect(
			toFileOutput(PDF, 'application/pdf', { ...link, includeContent: false }),
		).toMatchObject({ ...link, contentOmitted: 'not_requested' });
		// A text file keeps its link beside its text.
		expect(
			toFileOutput(new TextEncoder().encode('a,b'), 'text/csv', link),
		).toMatchObject({ ...link, text: 'a,b' });
	});

	it('leaves the link out when the app gives none, and an expiry with no link is dropped', () => {
		expect(
			Object.keys(toFileOutput(PDF, 'application/pdf', { filename: 'a.pdf' })),
		).not.toContain('sourceUrl');
		const out = toFileOutput(PDF, 'application/pdf', {
			sourceUrlExpiresAt: '2026-12-18T04:00:00.000Z',
		});
		expect(out).not.toHaveProperty('sourceUrl');
		expect(out).not.toHaveProperty('sourceUrlExpiresAt');
	});

	it('returns a text file as text, so a CSV reads without decoding base64', () => {
		const csv = new TextEncoder().encode('name,city\nAnaïs,Zürich\n');
		const out = toFileOutput(csv, 'text/csv; charset=utf-8', {
			filename: 'people.csv',
		});
		expect(out).toEqual({
			text: 'name,city\nAnaïs,Zürich\n',
			contentType: 'text/csv',
			byteLength: csv.byteLength,
			filename: 'people.csv',
		});
		expect(FileOutputSchema.safeParse(out).success).toBe(true);
		// JSON, XML, YAML, SVG and the +json/+xml types are text too.
		for (const type of [
			'application/json',
			'application/ld+json',
			'application/xml',
			'application/atom+xml',
			'application/x-yaml',
			'image/svg+xml',
			'Text/Markdown',
		]) {
			expect(toFileOutput(csv, type).text).toBe('name,city\nAnaïs,Zürich\n');
		}
	});

	it('reads a text file as text when the server sends only a generic type but the name says text', () => {
		const csv = new TextEncoder().encode('a,b\n1,2\n');
		// Dropbox serves every file as application/octet-stream.
		expect(
			toFileOutput(csv, 'application/octet-stream', { filename: 'q3.csv' })
				.text,
		).toBe('a,b\n1,2\n');
		expect(toFileOutput(csv, null, { filename: 'NOTES.MD' }).text).toBe(
			'a,b\n1,2\n',
		);
		// A specific type from the server wins over the name, and a binary name stays base64.
		expect(
			toFileOutput(csv, 'image/png', { filename: 'q3.csv' }).text,
		).toBeUndefined();
		expect(
			toFileOutput(csv, 'application/octet-stream', { filename: 'q3.pdf' })
				.text,
		).toBeUndefined();
		expect(toFileOutput(csv, 'application/octet-stream').text).toBeUndefined();
	});

	it('keeps the bytes exact: a byte-order mark stays in the text', () => {
		const withBom = new Uint8Array([0xef, 0xbb, 0xbf, 0x61]);
		const { text } = toFileOutput(withBom, 'text/plain');
		expect(text).toBe('﻿a');
		expect(new TextEncoder().encode(text)).toEqual(withBom);
	});

	it('falls back to base64 when the bytes are not UTF-8, the type is not text, or text is turned off', () => {
		const latin1 = new Uint8Array([0x63, 0x61, 0x66, 0xe9]); // "café" in Latin-1
		expect(toFileOutput(latin1, 'text/plain')).toEqual({
			contentBase64: Buffer.from(latin1).toString('base64'),
			contentType: 'text/plain',
			byteLength: 4,
		});
		const ascii = new TextEncoder().encode('hello');
		expect(
			toFileOutput(ascii, 'application/octet-stream').text,
		).toBeUndefined();
		expect(toFileOutput(ascii, null).text).toBeUndefined();
		expect(toFileOutput(ascii, 'text/plain', { text: false })).toEqual({
			contentBase64: Buffer.from(ascii).toString('base64'),
			contentType: 'text/plain',
			byteLength: 5,
		});
		// The limit applies to text as it does to base64.
		expect(toFileOutput(ascii, 'text/plain', { maxBytes: 4 })).toEqual({
			contentType: 'text/plain',
			byteLength: 5,
			contentOmitted: 'over_limit',
		});
	});
});

describe("request with responseType 'binary'", () => {
	const config = { BASE: 'https://api.example.com', VERSION: '1' } as never;
	const realFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = realFetch;
	});

	it('returns a file as the bytes that were sent', async () => {
		globalThis.fetch = (async () =>
			new Response(PDF, {
				status: 200,
				headers: { 'Content-Type': 'application/pdf' },
			})) as typeof fetch;
		const got = await request<{ bytes: Uint8Array; contentType: string }>(
			config,
			{ method: 'GET', url: '/files/1/content', responseType: 'binary' },
		);
		expect(Array.from(got.bytes)).toEqual(Array.from(PDF));
		expect(got.contentType).toBe('application/pdf');
	});

	// The behaviour this replaces: every byte that is not valid UTF-8 is lost.
	it('without it, the same response comes back as damaged text', async () => {
		globalThis.fetch = (async () =>
			new Response(PDF, {
				status: 200,
				headers: { 'Content-Type': 'application/pdf' },
			})) as typeof fetch;
		const got = await request<string>(config, {
			method: 'GET',
			url: '/files/1/content',
		});
		expect(typeof got).toBe('string');
		expect(Array.from(new TextEncoder().encode(got))).not.toEqual(
			Array.from(PDF),
		);
	});

	it('returns an empty file for a 204, not undefined', async () => {
		globalThis.fetch = (async () =>
			new Response(null, { status: 204 })) as typeof fetch;
		const got = await request<{ bytes: Uint8Array }>(config, {
			method: 'GET',
			url: '/files/empty/content',
			responseType: 'binary',
		});
		expect(got.bytes.byteLength).toBe(0);
	});

	it('still reads an error response for its message', async () => {
		globalThis.fetch = (async () =>
			new Response(JSON.stringify({ message: 'No such file' }), {
				status: 404,
				headers: { 'Content-Type': 'application/json' },
			})) as typeof fetch;
		await expect(
			request(config, {
				method: 'GET',
				url: '/files/missing/content',
				responseType: 'binary',
			}),
		).rejects.toMatchObject({ status: 404, body: { message: 'No such file' } });
	});
});

describe('setFileSink', () => {
	afterEach(() => setFileSink(() => undefined));

	it("hands a host the bytes of a file over the limit, and the output carries the host's id", () => {
		const big = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1).fill(7);
		const held: Array<{
			bytes: Uint8Array;
			contentType: string;
			filename?: string;
		}> = [];
		setFileSink(() => (file) => {
			held.push(file);
			return 'held_1';
		});
		const out = toFileOutput(big, 'video/mp4; codecs=avc1', {
			filename: 'clip.mp4',
		});
		expect(out).toEqual({
			contentType: 'video/mp4',
			byteLength: FILE_OUTPUT_MAX_BYTES + 1,
			filename: 'clip.mp4',
			fileId: 'held_1',
		});
		expect(held).toHaveLength(1);
		expect(held[0]!.bytes).toBe(big);
		expect(held[0]!).toMatchObject({
			contentType: 'video/mp4',
			filename: 'clip.mp4',
		});
		expect(FileOutputSchema.parse(out)).toEqual(out);
	});

	it("keeps the app's link beside the host's id, and never hands the link to the sink", () => {
		const big = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1);
		const seen: Array<Parameters<FileSink>[0]> = [];
		setFileSink(() => (file) => {
			seen.push(file);
			return 'held_2';
		});
		const out = toFileOutput(big, 'application/pdf', {
			sourceUrl: 'https://public.example.com/dl/b.pdf',
		});
		expect(out).toEqual({
			contentType: 'application/pdf',
			byteLength: FILE_OUTPUT_MAX_BYTES + 1,
			sourceUrl: 'https://public.example.com/dl/b.pdf',
			fileId: 'held_2',
		});
		expect(seen[0]).not.toHaveProperty('sourceUrl');
	});

	it('leaves the content out as before when no sink is set or the sink declines', () => {
		const big = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1);
		const omitted = {
			contentType: 'video/mp4',
			byteLength: big.byteLength,
			contentOmitted: 'over_limit',
		};
		expect(toFileOutput(big, 'video/mp4')).toEqual(omitted);
		setFileSink(() => () => null);
		expect(toFileOutput(big, 'video/mp4')).toEqual(omitted);
	});

	it('is never asked for a file that fits or content nobody asked for', () => {
		const sink = jest.fn(() => 'held_1');
		setFileSink(() => sink);
		expect(toFileOutput(PDF, 'application/pdf').contentBase64).toBeDefined();
		const big = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1);
		expect(
			toFileOutput(big, 'video/mp4', { includeContent: false }).contentOmitted,
		).toBe('not_requested');
		expect(sink).not.toHaveBeenCalled();
	});

	it("caps a raised maxBytes at the host's limit, and keeps it where no sink is set", () => {
		const mid = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1);
		const raised = { maxBytes: FILE_OUTPUT_MAX_BYTES * 2 };
		expect(toFileOutput(mid, 'video/mp4', raised).contentBase64).toBeDefined();

		const sink = jest.fn(() => 'held_1');
		setFileSink(() => sink);
		expect(toFileOutput(mid, 'video/mp4', raised)).toEqual({
			contentType: 'video/mp4',
			byteLength: mid.byteLength,
			fileId: 'held_1',
		});
		expect(sink).toHaveBeenCalledTimes(1);

		// A finder that has no sink for this call leaves the endpoint's limit alone.
		setFileSink(() => undefined);
		expect(toFileOutput(mid, 'video/mp4', raised).contentBase64).toBeDefined();
	});

	it("takes the host's inlineMaxBytes, and an endpoint's lower maxBytes still wins", () => {
		const sink = jest.fn(() => 'held_1');
		setFileSink(() => sink, { inlineMaxBytes: 100 });
		expect(toFileOutput(new Uint8Array(101), 'image/png').fileId).toBe(
			'held_1',
		);
		expect(
			toFileOutput(new Uint8Array(100), 'image/png').contentBase64,
		).toBeDefined();
		expect(
			toFileOutput(new Uint8Array(60), 'image/png', { maxBytes: 50 }).fileId,
		).toBe('held_1');
		expect(sink).toHaveBeenCalledTimes(2);
		expect(() => setFileSink(() => sink, { inlineMaxBytes: 1.5 })).toThrow(
			RangeError,
		);
	});

	it('with everyFile, keeps a file that fits too and returns its content beside the id', () => {
		const held: string[] = [];
		const sink = jest.fn((file: { contentType: string }) => {
			held.push(file.contentType);
			return `held_${held.length}`;
		});
		setFileSink(() => sink, { everyFile: true });
		expect(toFileOutput(PDF, 'application/pdf')).toEqual({
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			fileId: 'held_1',
			contentBase64: Buffer.from(PDF).toString('base64'),
		});
		const csv = new TextEncoder().encode('a,b\n1,2\n');
		expect(toFileOutput(csv, 'text/csv', { filename: 'rows.csv' })).toEqual({
			contentType: 'text/csv',
			byteLength: csv.byteLength,
			filename: 'rows.csv',
			fileId: 'held_2',
			text: 'a,b\n1,2\n',
		});
		const big = new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1);
		expect(toFileOutput(big, 'video/mp4')).toEqual({
			contentType: 'video/mp4',
			byteLength: big.byteLength,
			fileId: 'held_3',
		});
		expect(
			toFileOutput(PDF, 'application/pdf', { includeContent: false }),
		).toEqual({
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			contentOmitted: 'not_requested',
		});
		expect(sink).toHaveBeenCalledTimes(3);

		setFileSink(() => () => null, { everyFile: true });
		const declined = toFileOutput(PDF, 'application/pdf');
		expect(declined.contentBase64).toBeDefined();
		expect('fileId' in declined).toBe(false);
	});
});
