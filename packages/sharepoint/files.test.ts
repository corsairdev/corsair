import { download, upload } from './endpoints/files';
import type { SharepointContext } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const SITE = 'contoso.sharepoint.com,1111,2222';
// unknown: the endpoints read only these parts of a plugin context here.
const ctx = {
	key: 'test-token',
	keys: { get_site_id: async () => SITE },
	db: {},
} as unknown as SharepointContext;

// A PDF header, then bytes that are not valid UTF-8. Read as text, each of
// those would come back as U+FFFD and the file would be lost.
const PDF = new Uint8Array([
	0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0xff, 0xfe, 0x00, 0x80,
	0xc3, 0x28,
]);
const LINK =
	'https://contoso.sharepoint.com/_layouts/15/download.aspx?tempauth=abc';

type Sent = {
	method: string;
	url: string;
	type: string | null;
	auth: boolean;
	body: Uint8Array;
};

const originalFetch = global.fetch;
let sent: Sent[] = [];

/** Graph and SharePoint's download host as these calls see them. */
function graph(
	opts: { link?: string | null; item?: Record<string, unknown> } = {},
) {
	global.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
		const request = new Request(url, init);
		sent.push({
			method: request.method,
			url: request.url,
			type: request.headers.get('Content-Type'),
			auth: request.headers.has('Authorization'),
			body: new Uint8Array(await request.arrayBuffer()),
		});
		if (request.url.startsWith(LINK) || request.url.endsWith(':/content')) {
			if (request.method === 'GET') {
				return new Response(PDF, {
					status: 200,
					headers: { 'Content-Type': 'application/octet-stream' },
				});
			}
		}
		if (request.method === 'GET') {
			const link = opts.link === undefined ? LINK : opts.link;
			return Response.json({
				id: 'item-1',
				name: 'q3 report.pdf',
				file: { mimeType: 'application/pdf' },
				...(link ? { '@microsoft.graph.downloadUrl': link } : {}),
				...opts.item,
			});
		}
		return Response.json({ id: 'item-2', name: 'up.pdf' });
	}) as typeof fetch;
}

beforeEach(() => {
	sent = [];
});

afterAll(() => {
	global.fetch = originalFetch;
});

const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes);

describe('files.download returns the file byte for byte', () => {
	it("reads the bytes from the item's own link, with no token, and returns the link", async () => {
		graph();
		const out = await download(ctx, {
			server_relative_url: '/Shared Documents/q3 report.pdf',
		});
		expect(out).toMatchObject({
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			filename: 'q3 report.pdf',
			sourceUrl: LINK,
		});
		expect(Array.from(Buffer.from(out.contentBase64!, 'base64'))).toEqual(
			Array.from(PDF),
		);
		const fromLink = sent.find((r) => r.url.startsWith(LINK));
		expect(fromLink?.auth).toBe(false);
	});

	it('falls back to /content as bytes when the item has no link', async () => {
		graph({ link: null });
		const out = await download(ctx, {
			server_relative_url: 'Shared Documents/q3 report.pdf',
		});
		expect(sent.some((r) => r.url.endsWith(':/content'))).toBe(true);
		expect(out.sourceUrl).toBeUndefined();
		expect(Array.from(Buffer.from(out.contentBase64!, 'base64'))).toEqual(
			Array.from(PDF),
		);
	});
});

describe('files.upload saves the file itself', () => {
	it('decodes content_base64 and sends the bytes, not the base64 as text', async () => {
		graph();
		await upload(ctx, {
			folder_server_relative_url: '/Shared Documents',
			file_name: 'up.pdf',
			content_base64: Buffer.from(PDF).toString('base64'),
		});
		const put = sent.find((r) => r.method === 'PUT');
		expect(put?.url).toContain(
			'/drive/root:/Shared%20Documents/up.pdf:/content',
		);
		expect(put?.type).toBe('application/octet-stream');
		expect(Array.from(put!.body)).toEqual(Array.from(PDF));
		expect(
			new URL(put!.url).searchParams.get('@microsoft.graph.conflictBehavior'),
		).toBeNull();
	});

	it('sends content_text as it is, and overwrite: false refuses to replace', async () => {
		graph();
		await upload(ctx, {
			folder_server_relative_url: 'Shared Documents',
			file_name: 'notes.txt',
			content_text: 'line one\n{"x":1}',
			overwrite: false,
		});
		const put = sent.find((r) => r.method === 'PUT');
		expect(put?.type).toBe('text/plain; charset=utf-8');
		expect(text(put!.body)).toBe('line one\n{"x":1}');
		expect(
			new URL(put!.url).searchParams.get('@microsoft.graph.conflictBehavior'),
		).toBe('fail');
	});

	it('refuses an upload with no file before it sends anything', async () => {
		graph();
		await expect(
			upload(ctx, {
				folder_server_relative_url: 'Shared Documents',
				file_name: 'x.pdf',
			}),
		).rejects.toThrow('content_text (text) or content_base64');
		expect(sent).toHaveLength(0);
	});
});
