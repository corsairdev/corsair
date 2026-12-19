import { ApiError } from 'corsair/http';
import { defer, scheduled } from './pace';

const base = 'https://openlibrary.org';
function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

class Oversize extends Error {
	constructor() {
		super(
			'The Open Library response exceeded the size limit. Try a narrower query.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Open Library response');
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
		throw new Error('Could not read the Open Library response');
	} finally {
		reader.releaseLock();
	}
}

type Query = Record<string, string | number | boolean | undefined>;
async function read(url: string, allowEdition: boolean) {
	const method = 'GET';
	const headers = {
		Accept: 'application/json',
		'User-Agent':
			'Corsair-OpenLibrary/0.1.0 (+https://corsair.dev; mailto:team@corsair.dev)',
	};
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('Could not reach Open Library');
	}
	if (allowEdition && [301, 302, 303, 307, 308].includes(response.status)) {
		void response.body?.cancel().catch(() => {});
		const destination = response.headers.get('location');
		const target =
			destination && URL.canParse(destination, base)
				? new URL(destination, base)
				: null;
		if (
			target &&
			target.origin === base &&
			!target.username &&
			!target.password &&
			!target.search &&
			!target.hash &&
			/^\/books\/OL[0-9]+M\.json$/.test(target.pathname)
		)
			return { edition: target.pathname };
	}
	if (!response.ok) {
		void response.body?.cancel().catch(() => {});
		const status = response.status;
		const retryAfter = retryDelay(response.headers.get('retry-after'));
		if (status === 429 && retryAfter) defer(retryAfter);
		const reason =
			status === 404
				? 'Resource not found'
				: status === 429
					? 'Rate limit reached'
					: 'Request failed';
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: reason, body: undefined },
			'Open Library ' + status + ' ' + reason,
			{ retryAfter },
		);
	}
	return { data: await body(response, 16 * 1024 * 1024) };
}

export async function get(path: string, query: Query = {}) {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(query)) {
		if (value !== undefined) params.set(key, String(value));
	}
	const url = base + path + (params.size ? '?' + params.toString() : '');
	let reply = await scheduled(() => read(url, path.startsWith('/isbn/')));
	// ISBNs resolve to canonical edition records. Rebuild the URL from the validated path.
	if (reply.edition) {
		const edition = reply.edition;
		reply = await scheduled(() => read(base + edition, false));
	}
	if (reply.data === undefined)
		throw new Error('Missing Open Library response');
	const data = reply.data;

	try {
		return JSON.parse(data) as unknown;
	} catch {
		throw new Error('Invalid JSON from Open Library');
	}
}
