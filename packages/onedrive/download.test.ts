import {
	download,
	downloadAsFormat,
	downloadByPath,
	downloadVersion,
} from './endpoints/items';
import { OnedriveEndpointOutputSchemas } from './endpoints/types';
import type { OnedriveContext } from './index';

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
const asked: string[] = [];
// Whether each request carried an Authorization header, in order.
const authorized: boolean[] = [];

const LINK = 'https://public.example.com/onedrive/dl?tempauth=abc';

const authOf = (url: string | URL | Request, init?: RequestInit) =>
	new Headers(
		init?.headers ?? (url instanceof Request ? url.headers : undefined),
	).has('Authorization');

/**
 * Graph as these downloads see it: an item read (no /content) answers `item`,
 * the item's own link answers `link`, and every /content answers the bytes.
 */
// The parts of a Graph drive item these downloads read.
type Item = {
	id?: string;
	name?: string;
	file?: { mimeType?: string };
	'@microsoft.graph.downloadUrl'?: string;
};

function graph(opts: {
	body: Uint8Array;
	contentType: string;
	item?: Item;
	link?: { status: number; contentType?: string };
}) {
	global.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
		const address = url instanceof Request ? url.url : String(url);
		asked.push(address);
		authorized.push(authOf(url, init));
		if (address.startsWith(LINK)) {
			const status = opts.link?.status ?? 200;
			return new Response(status === 200 ? opts.body : 'denied', {
				status,
				headers: { 'Content-Type': opts.link?.contentType ?? opts.contentType },
			});
		}
		if (!address.includes('/content')) {
			return new Response(JSON.stringify(opts.item ?? {}), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			});
		}
		return new Response(opts.body, {
			status: 200,
			headers: { 'Content-Type': opts.contentType },
		});
	}) as typeof fetch;
}

// The old behaviour: no link on the item, so the bytes come from /content.
function serve(body: Uint8Array, contentType: string) {
	graph({ body, contentType });
}

// unknown: the endpoints read only ctx.key here, not a full plugin context.
const ctx = { key: 'test-token' } as unknown as OnedriveContext;
const BASE = 'https://graph.microsoft.com/v1.0';
const asBase64 = {
	contentBase64: Buffer.from(PDF).toString('base64'),
	contentType: 'application/pdf',
	byteLength: PDF.byteLength,
	filename: 'a.pdf',
};

afterEach(() => {
	global.fetch = originalFetch;
	asked.length = 0;
	authorized.length = 0;
});

describe('onedrive downloads', () => {
	it('items.download returns a binary file byte for byte', async () => {
		serve(PDF, 'application/pdf');
		const out = await download(ctx, { item_id: 'item-1', file_name: 'a.pdf' });
		expect(out).toEqual(asBase64);
		expect(OnedriveEndpointOutputSchemas.itemsDownload.parse(out)).toEqual(out);
		expect(asked).toEqual([
			`${BASE}/me/drive/items/item-1`,
			`${BASE}/me/drive/items/item-1/content`,
		]);
	});

	it("reads the bytes from the item's own link, with no token, and returns the link", async () => {
		graph({
			body: PDF,
			contentType: 'application/octet-stream',
			item: {
				id: 'item-1',
				name: 'a.pdf',
				file: { mimeType: 'application/pdf' },
				'@microsoft.graph.downloadUrl': LINK,
			},
		});
		const out = await download(ctx, { item_id: 'item-1', file_name: 'a.pdf' });
		// The download host's octet-stream gives way to the item's own type.
		expect(out).toEqual({ ...asBase64, sourceUrl: LINK });
		expect(OnedriveEndpointOutputSchemas.itemsDownload.parse(out)).toEqual(out);
		expect(asked).toEqual([`${BASE}/me/drive/items/item-1`, LINK]);
		expect(authorized).toEqual([true, false]);
	});

	it('names the file after the item when the call gives no name', async () => {
		graph({
			body: PDF,
			contentType: 'application/octet-stream',
			item: {
				id: 'item-1',
				name: 'q3 report.pdf',
				file: { mimeType: 'application/pdf' },
				'@microsoft.graph.downloadUrl': LINK,
			},
		});
		const out = await download(ctx, { item_id: 'item-1' });
		expect(out.filename).toBe('q3 report.pdf');
	});

	it('falls back to /content when the link refuses, and returns no link then', async () => {
		graph({
			body: PDF,
			contentType: 'application/pdf',
			item: { '@microsoft.graph.downloadUrl': LINK },
			link: { status: 403 },
		});
		const out = await download(ctx, { item_id: 'item-1', file_name: 'a.pdf' });
		expect(out).toEqual(asBase64);
		expect(asked).toEqual([
			`${BASE}/me/drive/items/item-1`,
			LINK,
			`${BASE}/me/drive/items/item-1/content`,
		]);
	});

	it('takes no link that is not https', async () => {
		graph({
			body: PDF,
			contentType: 'application/pdf',
			item: { '@microsoft.graph.downloadUrl': 'http://public.example.com/x' },
		});
		const out = await download(ctx, { item_id: 'item-1', file_name: 'a.pdf' });
		expect(out).toEqual(asBase64);
		expect(asked).toHaveLength(2);
	});

	it('a conversion or a conditional read goes straight to /content, as before', async () => {
		graph({
			body: PDF,
			contentType: 'application/pdf',
			item: { '@microsoft.graph.downloadUrl': LINK },
		});
		await download(ctx, {
			item_id: 'item-1',
			file_name: 'a.pdf',
			format: 'pdf',
		});
		await download(ctx, {
			item_id: 'item-1',
			file_name: 'a.pdf',
			if_none_match: 'etag-1',
		});
		expect(asked).toEqual([
			`${BASE}/me/drive/items/item-1/content?format=pdf`,
			// The condition goes as an If-None-Match header, where Graph reads it.
			`${BASE}/me/drive/items/item-1/content`,
		]);
	});

	it('items.downloadByPath uses the link too', async () => {
		graph({
			body: PDF,
			contentType: 'application/pdf',
			item: { '@microsoft.graph.downloadUrl': LINK },
		});
		const out = await downloadByPath(ctx, {
			item_path: 'Docs/a.pdf',
			file_name: 'a.pdf',
		});
		expect(out).toEqual({ ...asBase64, sourceUrl: LINK });
		expect(asked).toEqual([`${BASE}/me/drive/root:/Docs/a.pdf`, LINK]);
	});

	it('the by-path, converted and version downloads keep the bytes too', async () => {
		serve(PDF, 'application/pdf');
		expect(
			await downloadByPath(ctx, {
				item_path: 'Docs/a.pdf',
				file_name: 'a.pdf',
			}),
		).toEqual(asBase64);
		expect(
			await downloadAsFormat(ctx, {
				path_and_filename: 'Docs/a.docx',
				format: 'pdf',
				file_name: 'a.pdf',
			}),
		).toEqual(asBase64);
		expect(
			await downloadVersion(ctx, {
				item_id: 'item-1',
				version_id: '2.0',
				file_name: 'a.pdf',
			}),
		).toEqual(asBase64);
		expect(asked).toEqual([
			`${BASE}/me/drive/root:/Docs/a.pdf`,
			`${BASE}/me/drive/root:/Docs/a.pdf:/content`,
			`${BASE}/me/drive/root:/Docs/a.docx:/content?format=pdf`,
			`${BASE}/me/drive/items/item-1/versions/2.0/content`,
		]);
	});

	it('returns a text file as text, including a CSV served as octet-stream', async () => {
		serve(new TextEncoder().encode('{"ok":true}'), 'application/json');
		const json = await download(ctx, {
			item_id: 'item-2',
			file_name: 'a.json',
		});
		expect(json.text).toBe('{"ok":true}');
		// OneDrive serves a CSV as application/octet-stream; its name makes it text.
		serve(new TextEncoder().encode('a,b\n1,2\n'), 'application/octet-stream');
		const csv = await download(ctx, { item_id: 'item-3', file_name: 'q3.csv' });
		expect(csv).toMatchObject({ text: 'a,b\n1,2\n', filename: 'q3.csv' });
	});
});
