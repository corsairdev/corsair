import { ApiError, toFileOutput } from 'corsair/http';
import { explain, isBadKey } from './errors';

type QueryValue = string | number | boolean | string[] | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** `file` returns the bytes as a file with this name. */
	file?: string;
};

const base = 'https://api.waterdata.usgs.gov';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('USGS Water IDs and names cannot contain a slash.');
	return encodeURIComponent(text);
}

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+(?:\.\d+)?$/.test(value)
		? Math.ceil(Number(value) * 1000)
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function read(response: Response) {
	const reader = response.body?.getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > maxBytes) {
			void reader.cancel().catch(() => {});
			throw new RangeError(
				'The USGS Water reply is larger than 32 MB. Ask for fewer stations or a shorter time.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

type Page = {
	features?: object[];
	links?: { rel?: string; href?: string }[];
	next?: string | null;
};
/** Some lists page by a cursor and others by an offset. The samples service sends a token. */
function nextCursor({ links = [], next }: Page) {
	const href = links.find((link) => link.rel === 'next')?.href;
	if (!href) return next ?? null;
	const { searchParams } = new URL(href);
	const offset = searchParams.get('offset');
	return searchParams.get('cursor') ?? (offset && `offset:${offset}`);
}
/** Turns next_cursor back into the input that USGS reads. */
export const pageAfter = (cursor = '') =>
	cursor.startsWith('offset:')
		? { offset: cursor.slice(7) }
		: { cursor: cursor || undefined };

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(
	{ path, query = {}, file }: Request,
	key: string,
): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		for (const one of Array.isArray(value) ? value : [value])
			if (one !== undefined) url.searchParams.append(name, String(one));
	const method = 'GET';
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Accept: file ? '*/*' : 'application/json',
				'User-Agent': 'Corsair-USGSWater/0.1.0 (+https://corsair.dev)',
				...(key && { 'X-Api-Key': key }),
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach USGS Water. Try again in a moment.');
	}
	if (!response.ok) {
		const text = bytes.toString('utf8');
		// A wrong key gets a 403. A 401 is what tells Corsair that the key is at fault.
		const status = isBadKey(text) ? 401 : response.status;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`USGS Water answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	// The first line of a table names its columns. A web page is not one, even in a 200.
	if (file && !/^\uFEFF?[\w"]/.test(bytes.subarray(0, 10).toString('utf8')))
		throw new Error('USGS Water did not send a table. Try again later.');
	if (file)
		return toFileOutput(bytes, 'text/csv', {
			filename: file,
			maxBytes,
			text: true,
		});
	let reply: Page;
	try {
		reply = JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('USGS Water sent a reply that is not valid JSON.');
	}
	return reply?.features ? { ...reply, next_cursor: nextCursor(reply) } : reply;
}
