import { createCorsair } from 'corsair/core';
import { shareId } from './drive';
import { powerpoint } from './index';
import type { SlideContent } from './pptx';
import { createDeck, Deck } from './pptx';

// fetch is fake. The fake drive keeps files with Graph's eTag rules: a new
// eTag on every save, and If-Match refused with 412 when it is stale.

export type Item = {
	id: string;
	name: string;
	path: string;
	bytes: Uint8Array;
	version: number;
};

const BASE = 'https://graph.microsoft.com/v1.0/';
const PPTX =
	'application/vnd.openxmlformats-officedocument.presentationml.presentation';

export let items: Map<string, Item>;
export let calls: {
	method: string;
	url: string;
	headers: Record<string, string>;
}[];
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
		file: { mimeType: PPTX },
		lastModifiedBy: { user: { displayName: 'Ana Silva' } },
	};
}

export function add(path: string, bytes: Uint8Array): Item {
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

export function byPath(path: string): Item | undefined {
	return [...items.values()].find((i) => i.path === path);
}

export function respond(
	status: number,
	// unknown: any JSON body, or a file's bytes.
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

// unknown: whatever the plugin sent as a body.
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
				(i) => q === '.pptx' || i.name.toLowerCase().includes(q),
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
			return respond(200, item.bytes, PPTX);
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

export function client() {
	return createCorsair({ plugins: [powerpoint({ key: 'test-graph-token' })] })
		.powerpoint.api;
}

/** Starts each test of a file with an empty drive. */
export function useFakeDrive(): void {
	beforeEach(() => {
		items = new Map();
		calls = [];
		nextId = 1;
		fakeGraph();
	});
	afterEach(() => jest.restoreAllMocks());
}

export const deckOf = (slides: SlideContent[]): Uint8Array =>
	createDeck(slides).deck.save();

/** A saved deck's slides, as a read shows them. */
export function slidesIn(bytes: Uint8Array) {
	const deck = Deck.open(bytes);
	return deck.slides().map((part, i) => deck.view(part, i + 1));
}

/** All the text on each slide, shape by shape. */
export const textIn = (bytes: Uint8Array): string[][] =>
	slidesIn(bytes).map((slide) =>
		slide.shapes.map((s) =>
			s.rows
				? JSON.stringify(s.rows)
				: (s.paragraphs ?? []).map((p) => p.text).join('\n'),
		),
	);
