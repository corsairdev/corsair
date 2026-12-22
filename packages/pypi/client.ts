import { ApiError } from 'corsair/http';
import { SaxesParser } from 'saxes';

const base = 'https://pypi.org';
const simple = 'application/vnd.pypi.simple.v1+json';
const maxJSON = 16 * 1024 * 1024;
const maxRSS = 1024 * 1024;

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function request(
	path: string,
	accept: string,
	method: 'GET' | 'HEAD',
	etag?: string,
) {
	const headers: Record<string, string> = {
		Accept: accept,
		'User-Agent': 'Corsair-PyPI/0.1.0 (+https://corsair.dev)',
	};
	if (etag) headers['If-None-Match'] = etag;
	let response: Response;
	try {
		response = await fetch(base + path, {
			method,
			headers,
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('Could not reach PyPI');
	}
	if (!response.ok && !(etag && method === 'HEAD' && response.status === 304)) {
		void response.body?.cancel().catch(() => {});
		const status = response.status;
		const reason =
			status === 404
				? 'Resource not found'
				: status === 429
					? 'Rate limit reached'
					: 'Request failed';
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: reason, body: undefined },
			'PyPI ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	return response;
}

export async function checkIndex(project?: string, etag?: string) {
	// The root Simple API response contains every PyPI project. Only its headers
	// are needed to notice updates, even when no project filter is provided.
	const response = await request(
		project ? '/simple/' + project + '/' : '/simple/',
		simple,
		'HEAD',
		etag,
	);
	const serial = response.headers.get('x-pypi-last-serial');
	return {
		modified: response.status !== 304,
		etag:
			response.headers.get('etag') ??
			(response.status === 304 ? etag : undefined),
		serial: serial && /^\d+$/.test(serial) ? Number(serial) : undefined,
	};
}

class Oversize extends Error {
	constructor() {
		super(
			'The PyPI response exceeded the size limit. For large projects, request one release.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing PyPI response');
	const decoder = new TextDecoder('utf-8', { fatal: true });
	let size = 0;
	let result = '';
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) return result + decoder.decode();
			size += value.byteLength;
			if (size > limit) throw new Oversize();
			result += decoder.decode(value, { stream: true });
		}
	} catch (error) {
		void reader.cancel().catch(() => {});
		if (error instanceof Oversize) throw error;
		throw new Error('Could not read the PyPI response');
	} finally {
		reader.releaseLock();
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function json(path: string): Promise<unknown> {
	const response = await request(
		path,
		path.startsWith('/simple/') ? simple : 'application/json',
		'GET',
	);
	const data = await body(response, maxJSON);
	try {
		return JSON.parse(data);
	} catch {
		throw new Error('Invalid JSON from PyPI');
	}
}

export async function feed(path: string) {
	const data = await body(
		await request(path, 'application/rss+xml', 'GET'),
		maxRSS,
	);
	const parser = new SaxesParser();
	const stack: string[] = [];
	const items: Record<string, string>[] = [];
	let channel = false;
	let item: Record<string, string> | undefined;
	const append = (content: string) => {
		const field = stack[3];
		if (
			item &&
			stack.length === 4 &&
			field &&
			['title', 'link', 'pubDate', 'description', 'guid'].includes(field)
		)
			item[field] = (item[field] ?? '') + content;
	};
	try {
		parser.on('doctype', () => {
			throw new Error();
		});
		parser.on('opentag', (tag) => {
			stack.push(tag.name);
			if (stack.length > 16) throw new Error();
			const node = stack.join('/');
			if (node === 'rss/channel') channel = true;
			if (node === 'rss/channel/item') item = {};
		});
		parser.on('text', append);
		parser.on('cdata', append);
		parser.on('closetag', () => {
			if (item && stack.length === 3) {
				items.push(item);
				item = undefined;
			}
			stack.pop();
		});
		parser.write(data).close();
		if (!channel) throw new Error();
	} catch {
		throw new Error('Invalid RSS feed from PyPI');
	}
	return { items };
}
