import { createTextFile, upload } from './endpoints/files';
import { deleteItem, updateContent } from './endpoints/items';
import type { OnedriveContext } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

// unknown: the endpoints read only ctx.key and ctx.db here, not a full plugin context.
const ctx = { key: 'test-token', db: {} } as unknown as OnedriveContext;

type Sent = {
	method: string;
	url: string;
	type: string | null;
	ifMatch: string | null;
	body: Uint8Array;
};

const originalFetch = global.fetch;
let sent: Sent[] = [];

// Bytes that are not valid UTF-8: sent as text or JSON they would not survive.
const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0xff, 0xfe, 0x00, 0x80]);

/** Graph answers every request with a drive item, and keeps what it was sent. */
beforeEach(() => {
	sent = [];
	global.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
		const request = new Request(url, init);
		sent.push({
			method: request.method,
			url: request.url,
			type: request.headers.get('Content-Type'),
			ifMatch: request.headers.get('If-Match'),
			body: new Uint8Array(await request.arrayBuffer()),
		});
		return new Response(JSON.stringify({ id: 'item-1', name: 'notes.txt' }), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		});
	}) as typeof fetch;
});

afterAll(() => {
	global.fetch = originalFetch;
});

const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes);

describe('file content goes to OneDrive as it is', () => {
	it('createTextFile saves the text itself, not {"content":"..."}', async () => {
		await createTextFile(ctx, {
			name: 'notes.txt',
			content: 'line one\n{"x":1}',
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]!.method).toBe('PUT');
		expect(sent[0]!.url).toContain('/me/drive/root:/notes.txt:/content');
		expect(sent[0]!.type).toBe('text/plain; charset=utf-8');
		expect(text(sent[0]!.body)).toBe('line one\n{"x":1}');
	});

	it('upload sends the bytes behind its link, not {}', async () => {
		const link = `data:application/pdf;base64,${Buffer.from(PDF).toString('base64')}`;
		await upload(ctx, {
			file: { name: 'q3.pdf', s3key: link, mimetype: 'application/pdf' },
		});
		const put = sent.find((r) => r.method === 'PUT');
		expect(put?.url).toContain('/me/drive/root:/q3.pdf:/content');
		expect(put?.type).toBe('application/octet-stream');
		expect(Array.from(put!.body)).toEqual(Array.from(PDF));
	});

	it('updateContent replaces the content with text or a file, never with its own arguments', async () => {
		await updateContent(ctx, { item_id: 'item-1', content: 'new text' });
		expect(sent.map((r) => `${r.method} ${new URL(r.url).pathname}`)).toEqual([
			'PUT /v1.0/me/drive/items/item-1/content',
		]);
		expect(text(sent[0]!.body)).toBe('new text');
		expect(sent[0]!.type).toBe('text/plain; charset=utf-8');

		sent = [];
		await updateContent(ctx, {
			item_id: 'item-1',
			file: { base64: Buffer.from(PDF).toString('base64'), filename: 'q3.pdf' },
			description: 'Q3',
			file_system_info: { lastModifiedDateTime: '2026-12-01T00:00:00Z' },
		});
		expect(sent.map((r) => r.method)).toEqual(['PUT', 'PATCH']);
		expect(Array.from(sent[0]!.body)).toEqual(Array.from(PDF));
		expect(sent[0]!.type).toBe('application/octet-stream');
		// The description and the times go on the item, after its content.
		expect(JSON.parse(text(sent[1]!.body))).toEqual({
			description: 'Q3',
			fileSystemInfo: { lastModifiedDateTime: '2026-12-01T00:00:00Z' },
		});
	});

	it('sends If-Match as a header, where Graph reads it, not as a query it ignores', async () => {
		await updateContent(ctx, {
			item_id: 'item-1',
			content: 'v2',
			if_match_etag: '"etag-1"',
		});
		await deleteItem(ctx, { item_id: 'item-1', if_match: '"etag-2"' });
		expect(sent.map((r) => r.ifMatch)).toEqual(['"etag-1"', '"etag-2"']);
		for (const r of sent)
			expect(new URL(r.url).searchParams.has('if-match')).toBe(false);
	});

	it('updateContent with no new content refuses before it sends anything', async () => {
		await expect(
			updateContent(ctx, { item_id: 'item-1', description: 'Q3' }),
		).rejects.toThrow('content (text) or file');
		expect(sent).toHaveLength(0);
	});
});
