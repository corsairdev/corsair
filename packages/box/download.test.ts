import { download } from './endpoints/files';
import { BoxEndpointOutputSchemas } from './endpoints/types';
import type { BoxContext } from './index';

// Only logEventFromContext is used by the download path; loading the real
// module pulls in core's ESM build, which this package's Jest can't parse.
jest.mock('corsair/core', () => ({ logEventFromContext: jest.fn() }));

// A PDF header, then bytes that are not valid UTF-8. Read as text, each of
// those would come back as U+FFFD and the file would be lost.
const PDF = new Uint8Array([
	0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0xff, 0xfe, 0x00, 0x80,
	0xc3, 0x28,
]);

const originalFetch = global.fetch;
const asked: string[] = [];
// Each request's redirect mode and whether it carried a token, in order.
const sent: Array<{ redirect?: string; auth: boolean }> = [];

const LINK = 'https://dl.boxcloud.com/d/1/abc/download';

/**
 * Box as the download sees it: the file read answers `name`, the content
 * request answers `content` (a 302 to LINK by default), and LINK the bytes.
 */
function box(opts: {
	body: Uint8Array;
	contentType: string;
	name?: string;
	content?: { status: number; location?: string };
	link?: { status: number };
}) {
	global.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
		const address = url instanceof Request ? url.url : String(url);
		asked.push(address);
		const headers = new Headers(
			init?.headers ?? (url instanceof Request ? url.headers : undefined),
		);
		sent.push({
			...(init?.redirect ? { redirect: init.redirect } : {}),
			auth: headers.has('Authorization'),
		});
		const bytes = () =>
			new Response(opts.body, {
				status: 200,
				headers: { 'Content-Type': opts.contentType },
			});
		if (address.startsWith(LINK)) {
			return opts.link && opts.link.status !== 200
				? new Response('gone', { status: opts.link.status })
				: bytes();
		}
		if (address.includes('/content')) {
			// The client's own request follows redirects: it gets the bytes.
			if (init?.redirect !== 'manual') return bytes();
			const content = opts.content ?? { status: 302, location: LINK };
			return new Response(null, {
				status: content.status,
				headers: content.location ? { Location: content.location } : {},
			});
		}
		return new Response(JSON.stringify({ id: '123', name: opts.name }), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		});
	}) as typeof fetch;
}

// Box answering the content request with the bytes themselves, as a test double for "no link".
function serve(body: Uint8Array, contentType: string) {
	box({ body, contentType, content: { status: 200 } });
}

// unknown: the endpoint reads only ctx.key here, not a full plugin context.
const ctx = { key: 'test-token' } as unknown as BoxContext;

afterEach(() => {
	global.fetch = originalFetch;
	asked.length = 0;
	sent.length = 0;
});

describe('box files.download', () => {
	it('returns a binary file byte for byte, as base64', async () => {
		serve(PDF, 'application/pdf');
		const out = await download(ctx, { file_id: '123', version: '9' });
		expect(out).toEqual({
			contentBase64: Buffer.from(PDF).toString('base64'),
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
		});
		expect(BoxEndpointOutputSchemas.filesDownload.parse(out)).toEqual(out);
		expect(asked).toEqual([
			'https://api.box.com/2.0/files/123?fields=name',
			'https://api.box.com/2.0/files/123/content?version=9',
			'https://api.box.com/2.0/files/123/content?version=9',
		]);
	});

	it("reads the bytes from Box's own download link, with no token, and returns the link and the file's name", async () => {
		box({ body: PDF, contentType: 'application/pdf', name: 'q3 report.pdf' });
		const out = await download(ctx, { file_id: '123' });
		expect(out).toEqual({
			contentBase64: Buffer.from(PDF).toString('base64'),
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			filename: 'q3 report.pdf',
			sourceUrl: LINK,
		});
		expect(BoxEndpointOutputSchemas.filesDownload.parse(out)).toEqual(out);
		expect(asked).toEqual([
			'https://api.box.com/2.0/files/123?fields=name',
			'https://api.box.com/2.0/files/123/content',
			LINK,
		]);
		expect(sent[1]).toEqual({ redirect: 'manual', auth: true });
		expect(sent[2]).toEqual({ auth: false });
	});

	it('downloads as before when Box has no link yet (202) or the link fails, and returns no link', async () => {
		box({
			body: PDF,
			contentType: 'application/pdf',
			content: { status: 202 },
		});
		const waiting = await download(ctx, { file_id: '123' });
		expect(waiting).not.toHaveProperty('sourceUrl');
		expect(waiting.contentBase64).toBe(Buffer.from(PDF).toString('base64'));
		asked.length = 0;
		box({ body: PDF, contentType: 'application/pdf', link: { status: 403 } });
		const refused = await download(ctx, { file_id: '123' });
		expect(refused).not.toHaveProperty('sourceUrl');
		expect(asked).toEqual([
			'https://api.box.com/2.0/files/123?fields=name',
			'https://api.box.com/2.0/files/123/content',
			LINK,
			'https://api.box.com/2.0/files/123/content',
		]);
	});

	it('takes no link that is not https', async () => {
		box({
			body: PDF,
			contentType: 'application/pdf',
			content: { status: 302, location: 'http://dl.boxcloud.com/x' },
		});
		expect(await download(ctx, { file_id: '123' })).not.toHaveProperty(
			'sourceUrl',
		);
	});

	it('returns a text file as text', async () => {
		serve(new TextEncoder().encode('# Notes\n'), 'text/markdown');
		const out = await download(ctx, { file_id: '124' });
		expect(out.text).toBe('# Notes\n');
	});
});
