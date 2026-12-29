import { download } from './endpoints/files';
import { DropboxEndpointOutputSchemas } from './endpoints/types';
import type { DropboxContext } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

// A PDF header, then bytes that are not valid UTF-8. Read as text, each of
// those would come back as U+FFFD and the file would be lost.
const PDF = new Uint8Array([
	0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0xff, 0xfe, 0x00, 0x80,
	0xc3, 0x28,
]);

const originalFetch = global.fetch;
const asked: Array<{ url: string; headers: Headers }> = [];

const LINK = 'https://uc1234.dl.dropboxusercontent.com/cd/0/get/abc/file';

/**
 * Dropbox as the download sees it: get_temporary_link answers `temporary`
 * (a 409 with none, as for an unsupported file), LINK answers the bytes, and
 * files/download answers the bytes too.
 */
function dropbox(opts: {
	body: Uint8Array;
	contentType: string;
	temporary?: { link: string; name?: string };
	link?: { status: number };
}) {
	global.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
		const address = url instanceof Request ? url.url : String(url);
		asked.push({ url: address, headers: new Headers(init?.headers) });
		if (address.endsWith('/files/get_temporary_link')) {
			return opts.temporary
				? new Response(
						JSON.stringify({
							link: opts.temporary.link,
							metadata: { name: opts.temporary.name },
						}),
						{ status: 200, headers: { 'Content-Type': 'application/json' } },
					)
				: new Response(
						JSON.stringify({ error_summary: 'unsupported_file/..' }),
						{ status: 409, headers: { 'Content-Type': 'application/json' } },
					);
		}
		if (address.startsWith(LINK) && opts.link && opts.link.status !== 200) {
			return new Response('gone', { status: opts.link.status });
		}
		return new Response(opts.body, {
			status: 200,
			headers: { 'Content-Type': opts.contentType },
		});
	}) as typeof fetch;
}

// No temporary link: the bytes come from files/download, as before.
function serve(body: Uint8Array, contentType: string) {
	dropbox({ body, contentType });
}

// unknown: the endpoint reads only ctx.key here, not a full plugin context.
const ctx = { key: 'test-token' } as unknown as DropboxContext;

afterEach(() => {
	global.fetch = originalFetch;
	asked.length = 0;
});

describe('dropbox files.download', () => {
	it('returns a binary file byte for byte, named from its path', async () => {
		serve(PDF, 'application/octet-stream');
		const out = await download(ctx, { path: '/Reports/q3.pdf' });
		expect(out).toEqual({
			contentBase64: Buffer.from(PDF).toString('base64'),
			contentType: 'application/octet-stream',
			byteLength: PDF.byteLength,
			filename: 'q3.pdf',
		});
		expect(DropboxEndpointOutputSchemas.filesDownload.parse(out)).toEqual(out);
	});

	it('reads the bytes from the temporary link, with no token, and returns it with its four-hour end', async () => {
		dropbox({
			body: PDF,
			contentType: 'application/pdf',
			temporary: { link: LINK, name: 'Q3 Report.pdf' },
		});
		const before = Date.now();
		const out = await download(ctx, { path: 'id:a4ayc_80_OEAAAAAAAAAXw' });
		expect(out).toMatchObject({
			contentBase64: Buffer.from(PDF).toString('base64'),
			contentType: 'application/pdf',
			filename: 'Q3 Report.pdf',
			sourceUrl: LINK,
		});
		const ends = Date.parse(out.sourceUrlExpiresAt ?? '');
		expect(ends).toBeGreaterThanOrEqual(before + 4 * 60 * 60_000);
		expect(ends).toBeLessThanOrEqual(Date.now() + 4 * 60 * 60_000);
		expect(DropboxEndpointOutputSchemas.filesDownload.parse(out)).toEqual(out);
		expect(asked.map((a) => a.url)).toEqual([
			'https://api.dropboxapi.com/2/files/get_temporary_link',
			LINK,
		]);
		expect(asked[0]?.headers.has('Authorization')).toBe(true);
		expect(asked[1]?.headers.has('Authorization')).toBe(false);
	});

	it('downloads as before when the link fails, and returns no link', async () => {
		dropbox({
			body: PDF,
			contentType: 'application/pdf',
			temporary: { link: LINK },
			link: { status: 410 },
		});
		const out = await download(ctx, { path: '/Reports/q3.pdf' });
		expect(out).not.toHaveProperty('sourceUrl');
		expect(out.filename).toBe('q3.pdf');
		expect(asked.map((a) => a.url)).toEqual([
			'https://api.dropboxapi.com/2/files/get_temporary_link',
			LINK,
			'https://content.dropboxapi.com/2/files/download',
		]);
	});

	it('sends the path in Dropbox-API-Arg to the content host', async () => {
		serve(PDF, 'application/octet-stream');
		await download(ctx, { path: '/Reports/q3.pdf' });
		const call = asked.find((a) => a.url.endsWith('/files/download'));
		expect(call?.url).toBe('https://content.dropboxapi.com/2/files/download');
		expect(call?.headers.get('Dropbox-API-Arg')).toBe(
			JSON.stringify({ path: '/Reports/q3.pdf' }),
		);
	});

	it('returns a text file as text, and names no file for an id reference', async () => {
		serve(new TextEncoder().encode('a,b\n1,2\n'), 'text/csv');
		const out = await download(ctx, { path: 'id:a4ayc_80_OEAAAAAAAAAXw' });
		expect(out.text).toBe('a,b\n1,2\n');
		expect(out.filename).toBeUndefined();
	});
});
