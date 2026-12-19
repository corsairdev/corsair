import { ApiError } from 'corsair/http';
import { SaxesParser } from 'saxes';

const base = 'https://earthquake.usgs.gov';
const maxJSON = 16 * 1024 * 1024;
function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function request(path: string, accept: string) {
	const headers: Record<string, string> = {
		Accept: accept,
		'User-Agent': 'Corsair-USGS-Earthquakes/0.1.0 (+https://corsair.dev)',
	};
	const method = 'GET';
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
		throw new Error('Could not reach USGS-Earthquakes');
	}
	if (!response.ok) {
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
			'USGS-Earthquakes ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	return response;
}

class Oversize extends Error {
	constructor() {
		super(
			'The USGS-Earthquakes response exceeded the size limit. Request a smaller result.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing USGS-Earthquakes response');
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
		throw new Error('Could not read the USGS-Earthquakes response');
	} finally {
		reader.releaseLock();
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function json(path: string): Promise<unknown> {
	const response = await request(path, 'application/json');
	const data = await body(response, maxJSON);
	try {
		return JSON.parse(data);
	} catch {
		throw new Error('Invalid JSON from USGS-Earthquakes');
	}
}
export async function version() {
	const text = await body(
		await request('/fdsnws/event/1/version', 'text/plain'),
		256,
	);
	return { version: text.trim() };
}

export async function directory(item: 'Catalog' | 'Contributor') {
	const root = item + 's';
	const xml = await body(
		await request('/fdsnws/event/1/' + root.toLowerCase(), 'application/xml'),
		256 * 1024,
	);
	const parser = new SaxesParser();
	const entries: string[] = [];
	let depth = 0;
	let value = '';
	try {
		parser.on('doctype', () => {
			throw new Error();
		});
		parser.on('opentag', (tag) => {
			depth++;
			if (depth > 2 || tag.name !== (depth === 1 ? root : item))
				throw new Error();
			value = '';
		});
		parser.on('text', (text) => {
			if (depth === 2) value += text;
			else if (text.trim()) throw new Error();
		});
		parser.on('closetag', () => {
			if (depth === 2) entries.push(value.trim());
			depth--;
		});
		parser.write(xml).close();
	} catch {
		throw new Error('Invalid USGS directory');
	}
	return entries;
}
