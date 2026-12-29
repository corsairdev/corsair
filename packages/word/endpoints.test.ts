import { createCorsair } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import { strFromU8, unzipSync } from 'fflate';
import { createDocument, WordDocument } from './docx';
import { shareId } from './drive';
import { word } from './index';

// Every call goes through the plugin, its schemas and core's transport; only
// fetch is fake. The fake drive keeps files with Graph's eTag rules: a new
// eTag on every save, and If-Match refused with 412 when it is stale.

type Item = {
	id: string;
	name: string;
	path: string;
	bytes: Uint8Array;
	version: number;
};

const BASE = 'https://graph.microsoft.com/v1.0/';
const DOCX =
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

let items: Map<string, Item>;
let calls: { method: string; url: string; headers: Record<string, string> }[];
let nextId: number;

function eTagOf(item: Item): string {
	return `"{${item.id}},${item.version}"`;
}

function json(item: Item) {
	return {
		id: item.id,
		name: item.name,
		eTag: eTagOf(item),
		size: item.bytes.byteLength,
		webUrl: `https://onedrive.example/${encodeURIComponent(item.path)}`,
		parentReference: { driveId: 'drive1' },
		file: { mimeType: DOCX },
		lastModifiedBy: { user: { displayName: 'Ana Silva' } },
	};
}

function add(path: string, bytes: Uint8Array): Item {
	const id = `item${nextId++}`;
	const item = {
		id,
		name: path.split('/').pop() as string,
		path,
		bytes,
		version: 1,
	};
	items.set(id, item);
	return item;
}

function byPath(path: string): Item | undefined {
	return [...items.values()].find((i) => i.path === path);
}

function respond(
	status: number,
	body?: unknown,
	type = 'application/json',
): Response {
	if (body instanceof Uint8Array) {
		return new Response(body, { status, headers: { 'content-type': type } });
	}
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: body === undefined ? {} : { 'content-type': type },
	});
}

async function bodyBytes(body: unknown): Promise<Uint8Array> {
	if (body instanceof Blob) return new Uint8Array(await body.arrayBuffer());
	if (body instanceof Uint8Array) return body;
	throw new Error(`unexpected body ${typeof body}`);
}

function fakeGraph() {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = new URL(String(input));
		const method = init?.method ?? 'GET';
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({ method, url: url.toString(), headers });
		const path = decodeURIComponent(url.pathname.replace('/v1.0/', ''));

		if (path === 'me') return respond(200, { displayName: 'Ana Silva' });

		const children = path.match(/^me\/drive\/root(?::\/(.+):)?\/children$/);
		if (children) {
			const dir = children[1] ?? '';
			const inside = [...items.values()].filter((i) => {
				const parent = i.path.includes('/')
					? i.path.slice(0, i.path.lastIndexOf('/'))
					: '';
				return parent === dir;
			});
			const subfolders = new Set(
				[...items.values()]
					.map((i) => i.path)
					.filter((p) => (dir ? p.startsWith(`${dir}/`) : true))
					.map((p) => p.slice(dir ? dir.length + 1 : 0).split('/'))
					.filter((parts) => parts.length > 1)
					.map((parts) => parts[0] as string),
			);
			return respond(200, {
				value: [
					...[...subfolders].map((name) => ({
						id: `folder-${name}`,
						name,
						folder: { childCount: 1 },
					})),
					...inside.map(json),
				],
			});
		}

		const search = path.match(/^me\/drive\/root\/search\(q='(.*)'\)$/);
		if (search) {
			const q = (search[1] ?? '').toLowerCase();
			const found = [...items.values()].filter(
				(i) => q === '.docx' || i.name.toLowerCase().includes(q),
			);
			return respond(200, { value: found.map(json) });
		}

		const create = path.match(/^me\/drive\/root:\/(.+):\/content$/);
		if (create && method === 'PUT') {
			const target = create[1] as string;
			const existing = byPath(target);
			const behavior = url.searchParams.get(
				'@microsoft.graph.conflictBehavior',
			);
			const bytes = await bodyBytes(init?.body);
			if (existing && behavior === 'fail') {
				return respond(409, {
					error: { code: 'nameAlreadyExists', message: 'exists' },
				});
			}
			if (existing && behavior === 'replace') {
				existing.bytes = bytes;
				existing.version += 1;
				return respond(200, json(existing));
			}
			return respond(201, json(add(target, bytes)));
		}

		let item: Item | undefined;
		let rest = '';
		const byId = path.match(
			/^(?:me\/drive|drives\/[^/]+)\/items\/([^/]+)(\/content)?$/,
		);
		const byP = path.match(/^me\/drive\/root:\/(.+)$/);
		const byShare = path.match(/^shares\/([^/]+)\/driveItem$/);
		if (byId) {
			item = items.get(byId[1] as string);
			rest = byId[2] ?? '';
		} else if (byP) item = byPath(byP[1] as string);
		else if (byShare) {
			item = [...items.values()].find(
				(i) => shareId(`https://onedrive.example/${i.path}`) === byShare[1],
			);
		}
		if (!item)
			return respond(404, {
				error: { code: 'itemNotFound', message: 'not found' },
			});

		if (rest === '/content' && method === 'GET') {
			if (url.searchParams.get('format') === 'pdf') {
				return respond(
					200,
					new TextEncoder().encode('%PDF-1.7 fake'),
					'application/pdf',
				);
			}
			return respond(200, item.bytes, DOCX);
		}
		if (rest === '/content' && method === 'PUT') {
			if (headers['if-match'] && headers['if-match'] !== eTagOf(item)) {
				return respond(412, {
					error: { code: 'resourceModified', message: 'eTag mismatch' },
				});
			}
			item.bytes = await bodyBytes(init?.body);
			item.version += 1;
			return respond(200, json(item));
		}
		return respond(200, json(item));
	});
}

function client() {
	return createCorsair({ plugins: [word({ key: 'test-graph-token' })] }).word
		.api;
}

function textOf(bytes: Uint8Array): string[] {
	const doc = WordDocument.open(bytes);
	return doc.blocks().map((b) => {
		const v = doc.view(b);
		return v.type === 'paragraph' ? v.text : JSON.stringify(v.rows);
	});
}

beforeEach(() => {
	items = new Map();
	calls = [];
	nextId = 1;
	fakeGraph();
});
afterEach(() => jest.restoreAllMocks());

describe('documents', () => {
	it('lists the .docx files and subfolders of a folder', async () => {
		add('Plan.docx', createDocument('x'));
		add('notes.txt', new Uint8Array([1]));
		add('Reports/Q3.docx', createDocument('x'));
		const root = await client().documents.list({});
		expect(root.documents.map((d) => d.name)).toEqual(['Plan.docx']);
		expect(root.folders).toEqual([{ name: 'Reports', path: 'Reports' }]);
		expect(calls[0]?.url).toContain('me/drive/root/children');
		expect(calls[0]?.headers.authorization).toBe('Bearer test-graph-token');
		const reports = await client().documents.list({ folder: 'Reports' });
		expect(reports.documents.map((d) => d.name)).toEqual(['Q3.docx']);
		expect(calls[1]?.url).toContain('root:/Reports:/children');
	});

	it('searches by words and returns only .docx files', async () => {
		add('a/Plan.docx', createDocument('x'));
		add('a/plan.txt', new Uint8Array([1]));
		const result = await client().documents.list({ query: 'plan' });
		expect(result.documents.map((d) => d.name)).toEqual(['Plan.docx']);
		expect(result.folders).toBeUndefined();
		expect(calls[0]?.url).toContain("search(q='plan')");
	});

	it('reads blocks with the eTag, a page at a time', async () => {
		const item = add(
			'Report.docx',
			createDocument('# Title\n\none\n\ntwo\n\nDear {{name}}'),
		);
		const first = await client().documents.read({
			path: 'Report.docx',
			maxBlocks: 2,
		});
		expect(first.document).toMatchObject({
			id: item.id,
			eTag: eTagOf(item),
			driveId: 'drive1',
		});
		expect(first.totalBlocks).toBe(4);
		expect(first.blocks).toEqual([
			{ index: 0, type: 'paragraph', text: 'Title', style: 'Heading 1' },
			{ index: 1, type: 'paragraph', text: 'one' },
		]);
		expect(first.nextBlock).toBe(2);
		expect(first.placeholders).toEqual(['name']);
		const second = await client().documents.read({
			itemId: item.id,
			fromBlock: 2,
		});
		expect(second.blocks.map((b) => b.index)).toEqual([2, 3]);
		expect(second.nextBlock).toBeUndefined();
	});

	it('finds a document by its link', async () => {
		add('Shared/Brief.docx', createDocument('hello'));
		const result = await client().documents.read({
			url: 'https://onedrive.example/Shared/Brief.docx',
		});
		expect(result.blocks[0]).toMatchObject({ text: 'hello' });
	});

	it('refuses a call that names the document twice or not at all', async () => {
		await expect(client().documents.read({} as never)).rejects.toThrow(
			/exactly one of itemId, path or url/,
		);
		await expect(
			client().documents.read({ itemId: 'a', path: 'b' }),
		).rejects.toThrow(/exactly one/);
	});

	it('refuses an old .doc file and says how to convert it', async () => {
		add('Old.doc', new Uint8Array([0xd0, 0xcf]));
		await expect(client().documents.read({ path: 'Old.doc' })).rejects.toThrow(
			/save it as a Word Document \(\.docx\)/,
		);
	});

	it('creates a document from Markdown and refuses to overwrite one by default', async () => {
		const ref = await client().documents.create({
			path: 'Reports/Q3',
			markdown: '# Q3\n\n- up',
		});
		expect(ref.name).toBe('Q3.docx');
		const stored = byPath('Reports/Q3.docx') as Item;
		expect(textOf(stored.bytes)).toEqual(['Q3', 'up']);
		const put = calls.find((c) => c.method === 'PUT');
		expect(put?.url).toContain('conflictBehavior=fail');
		await expect(
			client().documents.create({ path: 'Reports/Q3.docx' }),
		).rejects.toThrow(/already exists/);
		await expect(
			client().documents.create({
				path: 'Reports/Q3.docx',
				markdown: 'new',
				conflictBehavior: 'replace',
			}),
		).resolves.toMatchObject({ name: 'Q3.docx' });
		expect(textOf(stored.bytes)).toEqual(['new']);
	});

	it('uploads a .docx given as base64 and refuses a file that is not one', async () => {
		const bytes = createDocument('uploaded');
		const ref = await client().documents.upload({
			file: {
				base64: Buffer.from(bytes).toString('base64'),
				filename: 'x.docx',
			},
			path: 'In/x.docx',
		});
		expect(ref.name).toBe('x.docx');
		await expect(
			client().documents.upload({
				file: { base64: Buffer.from('hello').toString('base64') },
				path: 'In/y.docx',
			}),
		).rejects.toThrow(/not a valid zip/);
		expect(byPath('In/y.docx')).toBeUndefined();
	});

	it('downloads the .docx and converts it to PDF', async () => {
		const item = add('Doc.docx', createDocument('hi'));
		const file = await client().documents.download({ itemId: item.id });
		expect(file.file).toMatchObject({
			filename: 'Doc.docx',
			contentType: DOCX,
		});
		expect(Buffer.from(file.file.contentBase64 as string, 'base64')).toEqual(
			Buffer.from(item.bytes),
		);
		const pdf = await client().documents.exportPdf({ itemId: item.id });
		expect(pdf.file).toMatchObject({
			filename: 'Doc.pdf',
			contentType: 'application/pdf',
		});
		expect(calls.some((c) => c.url.includes('format=pdf'))).toBe(true);
	});

	it('replaces text and saves only if the document is still the one downloaded', async () => {
		const item = add('Doc.docx', createDocument('Hello ACME, ACME!'));
		const result = await client().documents.replaceText({
			itemId: item.id,
			find: 'ACME',
			replace: 'Acme',
		});
		expect(result).toMatchObject({ replaced: 2, changed: true });
		expect(result.document.eTag).toBe(eTagOf(item));
		expect(textOf(item.bytes)).toEqual(['Hello Acme, Acme!']);
		const put = calls.find((c) => c.method === 'PUT');
		expect(put?.headers['if-match']).toBe(`"{${item.id}},1"`);
	});

	it('does not save when nothing matched', async () => {
		const item = add('Doc.docx', createDocument('Hello'));
		const result = await client().documents.replaceText({
			itemId: item.id,
			find: 'zzz',
			replace: 'x',
		});
		expect(result).toMatchObject({ replaced: 0, changed: false });
		expect(calls.some((c) => c.method === 'PUT')).toBe(false);
	});

	it('refuses an edit when the document changed since it was read', async () => {
		const item = add('Doc.docx', createDocument('Hello'));
		const read = await client().documents.read({ itemId: item.id });
		item.version += 1;
		await expect(
			client().documents.replaceText({
				itemId: item.id,
				find: 'Hello',
				replace: 'Hi',
				eTag: read.document.eTag,
			}),
		).rejects.toThrow(/changed since you read it/);
		expect(calls.some((c) => c.method === 'PUT')).toBe(false);
	});

	it('saves nothing when the document changes while the edit runs', async () => {
		const item = add('Doc.docx', createDocument('Hello'));
		const realFetch = globalThis.fetch as jest.Mock;
		const inner = realFetch.getMockImplementation() as (
			i: unknown,
			init?: RequestInit,
		) => Promise<Response>;
		realFetch.mockImplementation(async (input: unknown, init?: RequestInit) => {
			// Someone saves the file between our download and our upload.
			if ((init?.method ?? 'GET') === 'PUT') item.version += 1;
			return inner(input, init);
		});
		await expect(
			client().documents.replaceText({
				itemId: item.id,
				find: 'Hello',
				replace: 'Hi',
			}),
		).rejects.toThrow(/changed by someone else while this edit ran/);
		expect(textOf(item.bytes)).toEqual(['Hello']);
	});

	it('fills a template into a new document and leaves the template as it was', async () => {
		const template = add(
			'Templates/Offer.docx',
			createDocument(
				'Dear {{name}},\n\nYour role is {{ role }}. {{name}} starts {{start}}.',
			),
		);
		const original = template.bytes;
		const result = await client().documents.fillTemplate({
			path: 'Templates/Offer.docx',
			values: { name: 'Ana', role: 'Designer', missing: 'x' },
			saveAs: { path: 'Offers/Ana.docx' },
		});
		expect(result.filled).toEqual({ name: 2, role: 1 });
		expect(result.notFound).toEqual(['missing']);
		expect(result.unfilled).toEqual(['start']);
		expect(template.bytes).toBe(original);
		expect(textOf((byPath('Offers/Ana.docx') as Item).bytes)).toEqual([
			'Dear Ana,',
			'Your role is Designer. Ana starts {{start}}.',
		]);
	});

	it('fills a template in place', async () => {
		const item = add('Letter.docx', createDocument('Hi {{name}}'));
		const result = await client().documents.fillTemplate({
			itemId: item.id,
			values: { name: 'Bo' },
		});
		expect(result.changed).toBe(true);
		expect(textOf(item.bytes)).toEqual(['Hi Bo']);
	});

	it('inserts Markdown after a block and says where it went', async () => {
		const item = add('Doc.docx', createDocument('one\n\nthree'));
		const result = await client().documents.insertContent({
			itemId: item.id,
			markdown: '## two\n\n| a | b |\n|---|---|\n| 1 | 2 |',
			position: 'after',
			block: 0,
		});
		expect(result).toMatchObject({ inserted: 2, firstBlock: 1 });
		expect(textOf(item.bytes)).toEqual([
			'one',
			'two',
			JSON.stringify([
				['a', 'b'],
				['1', '2'],
			]),
			'three',
		]);
	});

	it('asks for a block when the position needs one', async () => {
		const item = add('Doc.docx', createDocument('one'));
		await expect(
			client().documents.insertContent({
				itemId: item.id,
				markdown: 'x',
				position: 'before',
			}),
		).rejects.toThrow(/needs block/);
	});

	it('rewrites a paragraph and deletes blocks', async () => {
		const item = add('Doc.docx', createDocument('# Head\n\nold text\n\ngone'));
		await client().documents.updateParagraph({
			itemId: item.id,
			block: 1,
			text: 'new **text**',
		});
		const deleted = await client().documents.deleteBlocks({
			itemId: item.id,
			fromBlock: 2,
		});
		expect(deleted.deleted).toBe(1);
		expect(textOf(item.bytes)).toEqual(['Head', 'new text']);
	});

	it('says what is wrong with a block index', async () => {
		const item = add('Doc.docx', createDocument('only'));
		await expect(
			client().documents.updateParagraph({
				itemId: item.id,
				block: 4,
				text: 'x',
			}),
		).rejects.toThrow(/no block 4: the document has 1/);
	});
});

describe('refusals from the review', () => {
	it('never lets a path or id climb out of the drive', async () => {
		await expect(
			client().documents.read({ path: '../../../users' }),
		).rejects.toThrow(/not a path in the drive/);
		await expect(
			client().documents.create({ path: '../items/ABC' }),
		).rejects.toThrow(/not a path in the drive/);
		await expect(client().documents.read({ itemId: '..' })).rejects.toThrow(
			/not an id/,
		);
		expect(calls).toHaveLength(0);
	});

	it('makes no copy when no value matches a placeholder', async () => {
		add('T.docx', createDocument('Hi {{name}}'));
		await expect(
			client().documents.fillTemplate({
				path: 'T.docx',
				values: { other: 'x' },
				saveAs: { path: 'Copy.docx' },
			}),
		).rejects.toThrow(/no copy was made. The document has 1 placeholder/);
		expect(byPath('Copy.docx')).toBeUndefined();
	});

	it('refuses to rewrite a paragraph that holds a footnote, and says what to use', async () => {
		const item = add('F.docx', createDocument('plain'));
		const body = strFromU8(
			unzipSync(item.bytes)['word/document.xml'] as Uint8Array,
		).replace(
			'<w:t>plain</w:t></w:r>',
			'<w:t>plain</w:t></w:r><w:r><w:footnoteReference w:id="1"/></w:r>',
		);
		const parts = unzipSync(item.bytes);
		parts['word/document.xml'] = new TextEncoder().encode(body);
		const { zipSync } = await import('fflate');
		item.bytes = zipSync(parts);
		await expect(
			client().documents.updateParagraph({
				itemId: item.id,
				block: 0,
				text: 'new',
			}),
		).rejects.toThrow(/holds footnote.*replaceText/);
		expect(calls.some((c) => c.method === 'PUT')).toBe(false);
	});
});

describe('second review fixes', () => {
	it('checks inputs against the schema before running', async () => {
		const item = add('T.docx', createDocument('| a |\n|---|\n| 1 |\n| 2 |'));
		await expect(
			client().tables.deleteRows({
				itemId: item.id,
				table: 0,
				fromRow: '1',
			} as never),
		).rejects.toThrow(/Invalid input. fromRow/);
		expect(calls).toHaveLength(0);
	});

	it('refuses a saveAs that would replace the template itself', async () => {
		const item = add('T.docx', createDocument('Hi {{name}}'));
		const original = item.bytes;
		await expect(
			client().documents.fillTemplate({
				itemId: item.id,
				values: { name: 'A' },
				saveAs: { path: 'T.docx', conflictBehavior: 'replace' },
			}),
		).rejects.toThrow(/template itself/);
		expect(item.bytes).toBe(original);
	});

	it('refuses to upload a package whose document has no body', async () => {
		const parts = unzipSync(createDocument('x'));
		parts['word/document.xml'] = new TextEncoder().encode(
			'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"/>',
		);
		const { zipSync } = await import('fflate');
		await expect(
			client().documents.upload({
				file: { base64: Buffer.from(zipSync(parts)).toString('base64') },
				path: 'Bad.docx',
			}),
		).rejects.toThrow(/no body/);
		expect(byPath('Bad.docx')).toBeUndefined();
	});

	it('refuses content that changed between the version check and the download', async () => {
		const item = add('D.docx', createDocument('x'));
		const realFetch = globalThis.fetch as jest.Mock;
		const inner = realFetch.getMockImplementation() as (
			i: unknown,
			init?: RequestInit,
		) => Promise<Response>;
		realFetch.mockImplementation(async (input: unknown, init?: RequestInit) => {
			const response = await inner(input, init);
			if (String(input).endsWith('/content')) item.version += 1;
			return response;
		});
		await expect(client().documents.read({ itemId: item.id })).rejects.toThrow(
			/changed while it was being read/,
		);
	});
});

describe('third review fixes', () => {
	function failOnce(
		match: (url: string, method: string) => boolean,
		status: number,
	) {
		const realFetch = globalThis.fetch as jest.Mock;
		const inner = realFetch.getMockImplementation() as (
			i: unknown,
			init?: RequestInit,
		) => Promise<Response>;
		realFetch.mockImplementation(async (input: unknown, init?: RequestInit) => {
			if (match(String(input), init?.method ?? 'GET')) {
				return new Response(
					JSON.stringify({ error: { code: 'serviceNotAvailable' } }),
					{
						status,
						headers: { 'content-type': 'application/json' },
					},
				);
			}
			return inner(input, init);
		});
	}

	it('stops a replace copy when the destination lookup fails, leaving the template alone', async () => {
		const template = add('T.docx', createDocument('Hi {{name}}'));
		const original = template.bytes;
		failOnce(
			(url, method) => method === 'GET' && url.includes('root:/T.docx'),
			503,
		);
		await expect(
			client().documents.fillTemplate({
				itemId: template.id,
				values: { name: 'A' },
				saveAs: { path: 'T.docx', conflictBehavior: 'replace' },
			}),
		).rejects.toMatchObject({ status: 503 });
		expect(template.bytes).toBe(original);
		expect(calls.some((c) => c.method === 'PUT')).toBe(false);
	});

	it('replaces another existing file by its id, under If-Match', async () => {
		const template = add('T.docx', createDocument('Hi {{name}}'));
		const other = add('Out.docx', createDocument('old'));
		const result = await client().documents.fillTemplate({
			itemId: template.id,
			values: { name: 'A' },
			saveAs: { path: 'Out.docx', conflictBehavior: 'replace' },
		});
		expect(result.document.id).toBe(other.id);
		const put = calls.find((c) => c.method === 'PUT');
		expect(put?.url).toContain(`items/${other.id}/content`);
		expect(put?.headers['if-match']).toBe(`"{${other.id}},1"`);
		expect(textOf(other.bytes)).toEqual(['Hi A']);
	});

	it('creates the copy with fail when nothing is at the path', async () => {
		const template = add('T.docx', createDocument('Hi {{name}}'));
		await client().documents.fillTemplate({
			itemId: template.id,
			values: { name: 'A' },
			saveAs: { path: 'New.docx', conflictBehavior: 'replace' },
		});
		const put = calls.find((c) => c.method === 'PUT');
		expect(put?.url).toContain('conflictBehavior=fail');
	});

	it('stops reading a download once it passes the limit', async () => {
		const item = add('Big.docx', createDocument('x'));
		let sent = 0;
		let cancelled = false;
		const realFetch = globalThis.fetch as jest.Mock;
		const inner = realFetch.getMockImplementation() as (
			i: unknown,
			init?: RequestInit,
		) => Promise<Response>;
		realFetch.mockImplementation(async (input: unknown, init?: RequestInit) => {
			if (String(input).includes('format=pdf')) {
				// No Content-Length: the size is only known by reading.
				const chunk = new Uint8Array(8 * 1024 * 1024);
				const body = new ReadableStream<Uint8Array>({
					pull(controller) {
						sent += 1;
						if (sent > 8) controller.close();
						else controller.enqueue(chunk);
					},
					cancel() {
						cancelled = true;
					},
				});
				return new Response(body, {
					status: 200,
					headers: { 'content-type': 'application/pdf' },
				});
			}
			return inner(input, init);
		});
		await expect(
			client().documents.exportPdf({ itemId: item.id }),
		).rejects.toThrow(/more than the 52428800 bytes/);
		// Cancelled after the seventh 8 MB chunk passed 50 MB, before the last was read.
		expect(cancelled).toBe(true);
		expect(sent).toBeLessThan(9);
	});

	it('retries a refused download, and reports Retry-After in milliseconds', async () => {
		const item = add('R.docx', createDocument('retried'));
		const realFetch = globalThis.fetch as jest.Mock;
		const inner = realFetch.getMockImplementation() as (
			i: unknown,
			init?: RequestInit,
		) => Promise<Response>;
		let refused = 0;
		realFetch.mockImplementation(async (input: unknown, init?: RequestInit) => {
			if (String(input).endsWith('/content') && refused < 2) {
				refused += 1;
				return new Response('{}', {
					status: 429,
					headers: { 'retry-after': '0' },
				});
			}
			return inner(input, init);
		});
		const read = await client().documents.read({ itemId: item.id });
		expect(read.blocks[0]).toMatchObject({ text: 'retried' });
		expect(refused).toBe(2);

		realFetch.mockImplementation(async (input: unknown, init?: RequestInit) => {
			if (String(input).endsWith('/content')) {
				return new Response('{"error":{"code":"x"}}', {
					status: 503,
					headers: { 'retry-after': '60' },
				});
			}
			return inner(input, init);
		});
		await expect(
			client().documents.read({ itemId: item.id }),
		).rejects.toMatchObject({
			status: 503,
			retryAfter: 60_000,
		});
	});

	it('returns a download inline up to its limit when no file store is set', async () => {
		const item = add('M.docx', createDocument('x'.repeat(10)));
		// Pad the stored file past core's 700 KB inline default with an extra part.
		const { zipSync, unzipSync: unzip } = await import('fflate');
		const parts = unzip(item.bytes);
		parts['word/media/pad.bin'] = new Uint8Array(900_000).map(
			(_, i) => (i * 7919) % 251,
		);
		item.bytes = zipSync(parts, { level: 0 });
		const file = await client().documents.download({ itemId: item.id });
		expect(file.file.contentOmitted).toBeUndefined();
		expect(
			Buffer.from(file.file.contentBase64 as string, 'base64').byteLength,
		).toBe(item.bytes.byteLength);
	});

	it('keeps placeholder names out of input errors', async () => {
		const item = add('T.docx', createDocument('Hi {{name}}'));
		await expect(
			client().documents.fillTemplate({
				itemId: item.id,
				values: { 'person@example.com': 5 },
			} as never),
		).rejects.toThrow(
			expect.objectContaining({
				message: expect.not.stringContaining('person@example.com'),
			}),
		);
	});
});

describe('fifth review fixes', () => {
	it('hands back a 429 whose Retry-After is longer than it waits', async () => {
		const item = add('L.docx', createDocument('x'));
		const realFetch = globalThis.fetch as jest.Mock;
		const inner = realFetch.getMockImplementation() as (
			i: unknown,
			init?: RequestInit,
		) => Promise<Response>;
		let refused = 0;
		realFetch.mockImplementation(async (input: unknown, init?: RequestInit) => {
			if (String(input).endsWith('/content')) {
				refused += 1;
				return new Response('{}', {
					status: 429,
					headers: { 'retry-after': '60' },
				});
			}
			return inner(input, init);
		});
		const started = Date.now();
		await expect(
			client().documents.read({ itemId: item.id }),
		).rejects.toMatchObject({
			status: 429,
			retryAfter: 60_000,
		});
		expect(refused).toBe(1);
		expect(Date.now() - started).toBeLessThan(5_000);
	});
});

describe('tables', () => {
	const md = '| Region | Revenue |\n|---|---|\n| EU | 1 |\n| US | 2 |';

	it('updates a cell', async () => {
		const item = add('T.docx', createDocument(md));
		await client().tables.updateCell({
			itemId: item.id,
			table: 0,
			row: 2,
			column: 1,
			text: '3',
		});
		expect(textOf(item.bytes)).toEqual([
			JSON.stringify([
				['Region', 'Revenue'],
				['EU', '1'],
				['US', '3'],
			]),
		]);
	});

	it('adds rows that copy a body row, not the header', async () => {
		const item = add('T.docx', createDocument(md));
		const result = await client().tables.addRows({
			itemId: item.id,
			table: 0,
			rows: [['APAC', '4'], ['LATAM']],
		});
		expect(result.added).toBe(2);
		expect(textOf(item.bytes)).toEqual([
			JSON.stringify([
				['Region', 'Revenue'],
				['EU', '1'],
				['US', '2'],
				['APAC', '4'],
				['LATAM', ''],
			]),
		]);
		const xml = strFromU8(
			unzipSync(item.bytes)['word/document.xml'] as Uint8Array,
		);
		expect(xml.match(/<w:tblHeader\/>/g)).toHaveLength(1);
	});

	it('refuses a row wider than the table', async () => {
		const item = add('T.docx', createDocument(md));
		await expect(
			client().tables.addRows({
				itemId: item.id,
				table: 0,
				rows: [['a', 'b', 'c']],
			}),
		).rejects.toThrow(/3 values but row 2 has 2 cells/);
	});

	it('deletes rows but not every row', async () => {
		const item = add('T.docx', createDocument(md));
		await client().tables.deleteRows({ itemId: item.id, table: 0, fromRow: 1 });
		expect(textOf(item.bytes)).toEqual([
			JSON.stringify([
				['Region', 'Revenue'],
				['US', '2'],
			]),
		]);
		await expect(
			client().tables.deleteRows({
				itemId: item.id,
				table: 0,
				fromRow: 0,
				toRow: 1,
			}),
		).rejects.toThrow(/every row/);
	});
});

describe('comments', () => {
	it('adds a comment under the signed-in user name and lists it', async () => {
		const item = add('C.docx', createDocument('Revenue grew 14%.'));
		const added = await client().comments.add({
			itemId: item.id,
			block: 0,
			comment: 'Source?',
			anchorText: '14%',
		});
		expect(added.changed).toBe(true);
		expect(calls.some((c) => c.url.startsWith(`${BASE}me?`))).toBe(true);
		const listed = await client().comments.list({ itemId: item.id });
		expect(listed.comments).toEqual([
			expect.objectContaining({
				id: added.commentId,
				author: 'Ana Silva',
				text: 'Source?',
				anchorText: '14%',
			}),
		]);
		const read = await client().documents.read({ itemId: item.id });
		expect(read.comments).toBe(1);
	});

	it('uses the author given', async () => {
		const item = add('C.docx', createDocument('x'));
		await client().comments.add({
			itemId: item.id,
			block: 0,
			comment: 'hi',
			author: 'Reviewer Bot',
		});
		const listed = await client().comments.list({ itemId: item.id });
		expect(listed.comments[0]).toMatchObject({
			author: 'Reviewer Bot',
			initials: 'RB',
		});
		expect(calls.some((c) => c.url.startsWith(`${BASE}me?`))).toBe(false);
	});
});

describe('errors from Graph', () => {
	it('passes a missing document through with its status', async () => {
		await expect(
			client().documents.read({ itemId: 'nope' }),
		).rejects.toMatchObject({ status: 404 });
	});

	// unknown in the catch callbacks below: a rejected promise can hold any value.
	const refuse = (status: number, code: string, message: string) =>
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
			respond(status, {
				error: { code, message, innerError: { 'request-id': 'r1' } },
			}),
		);

	const everyFirstCall = [
		['list', () => client().documents.list({})],
		['read', () => client().documents.read({ path: 'Q3.docx' })],
		[
			'create',
			() => client().documents.create({ path: 'Q3.docx', markdown: 'Hi' }),
		],
		['comments', () => client().comments.list({ itemId: 'item1' })],
	] as const;

	it.each(everyFirstCall)(
		'says a work account has no OneDrive (%s)',
		async (_name, call) => {
			refuse(400, 'BadRequest', 'Tenant does not have a SPO license.');
			const error = await call().catch((e: unknown) => e);
			expect(error).toMatchObject({
				status: 400,
				message: expect.stringContaining('This work account has no OneDrive'),
				body: {
					error: {
						code: 'BadRequest',
						message: expect.stringContaining('personal Microsoft account'),
						innerError: { 'request-id': 'r1' },
					},
				},
				cause: { body: { error: { message: expect.stringContaining('SPO') } } },
			});
		},
	);

	it('says a OneDrive was never set up', async () => {
		refuse(404, 'ResourceNotFound', "User's mysite not found.");
		await expect(client().documents.list({})).rejects.toMatchObject({
			status: 404,
			message: expect.stringContaining('This OneDrive is not set up yet'),
		});
	});

	it('keeps both within the 200 characters Hub shows', async () => {
		for (const [status, message] of [
			[400, 'Tenant does not have a SPO license.'],
			[404, "User's mysite not found."],
		] as const) {
			refuse(status, 'x', message);
			const error = await client()
				.documents.list({})
				.catch((e: unknown) => e);
			expect((error as Error).message.length).toBeLessThanOrEqual(200);
		}
	});

	it('leaves any other refusal as Graph wrote it', async () => {
		refuse(400, 'BadRequest', 'The request is malformed.');
		await expect(client().documents.list({})).rejects.toMatchObject({
			status: 400,
			body: { error: { message: 'The request is malformed.' } },
		});
	});
});

describe('fixes shared with the PowerPoint plugin', () => {
	it('keeps what OneDrive answered when it refuses a save or a name', async () => {
		const item = add('Taken.docx', createDocument('one'));
		await expect(
			client().documents.create({ path: 'Taken', markdown: 'x' }),
		).rejects.toMatchObject({
			status: 409,
			message: expect.stringContaining('already exists'),
			body: { error: { code: 'nameAlreadyExists' } },
		});
		const realFetch = globalThis.fetch as jest.Mock;
		const inner = realFetch.getMockImplementation() as typeof fetch;
		realFetch.mockImplementation(async (...args: Parameters<typeof fetch>) => {
			if (args[1]?.method === 'PUT') item.version += 1;
			return inner(...args);
		});
		const refused = await client()
			.documents.replaceText({ itemId: item.id, find: 'one', replace: 'two' })
			.catch((e: unknown) => e);
		expect(refused).toMatchObject({
			status: 412,
			message: expect.stringContaining('changed by someone else'),
			body: { error: { code: 'resourceModified' } },
			cause: { status: 412, body: { error: { code: 'resourceModified' } } },
		});
		// The document that was being saved is not handed on with the error.
		const { request, cause } = refused as ApiError & { cause: ApiError };
		expect(request.method).toBe('PUT');
		expect(request).not.toHaveProperty('body');
		expect(cause.request).not.toHaveProperty('body');
	});

	it('refuses a path that names a folder', async () => {
		await expect(
			client().documents.create({ path: 'Reports/', markdown: 'x' }),
		).rejects.toThrow('names a folder');
		const { id } = add('T.docx', createDocument('{{a}}'));
		await expect(
			client().documents.fillTemplate({
				itemId: id,
				values: { a: 'b' },
				saveAs: { path: 'Out/', conflictBehavior: 'replace' },
			}),
		).rejects.toThrow('names a folder');
		expect(calls.filter((c) => c.method === 'PUT')).toEqual([]);
	});

	it.each(['$skiptoken', 'skipToken'])(
		'gives the next page from a link that spells it %s',
		async (name) => {
			jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
				respond(200, {
					value: [],
					'@odata.nextLink': `https://graph.microsoft.com/v1.0/x?${name}=page2`,
				}),
			);
			const list = await client().documents.list({ query: 'plan' });
			expect(list.nextCursor).toBe('page2');
			// Graph takes the name in any case.
			await client().documents.list({ query: 'plan', cursor: list.nextCursor });
			const next = new URL(
				String((globalThis.fetch as jest.Mock).mock.calls.at(-1)?.[0]),
			);
			expect(next.searchParams.get('$skiptoken')).toBe('page2');
		},
	);

	it('refuses an unknown field by name and place, and keeps values out', async () => {
		const { id } = add('U.docx', createDocument('one\n\none'));
		// A JavaScript caller can pass anything. "block" would have been left
		// out, and the text replaced in the whole document.
		const bad = (call: Promise<unknown>) =>
			call.then(
				() => 'did not fail',
				(e: Error) => e.message,
			);
		const c = client();
		expect(
			await bad(
				c.documents.replaceText({
					itemId: id,
					block: 1,
					find: 'one',
					replace: 'X',
				} as never),
			),
		).toContain('Unrecognized key: "block"');
		const file = { base64: 'eA==', filename: 'a.docx' };
		expect(
			await bad(
				c.files.edit({
					file,
					edits: [
						{ action: 'replaceText', find: 'a', replace: 'b' },
						{ action: 'updateParagraph', block: 0 },
					],
				} as never),
			),
		).toContain('edits[1].text:');
		expect(
			await bad(
				c.documents.fillTemplate({
					itemId: id,
					values: { secretName: 5 },
				} as never),
			),
		).not.toContain('secretName');
		expect(calls).toEqual([]);
	});
});
