import { ApiError } from 'corsair/http';
import { defer, scheduled } from './pace';

const base = 'https://api.ror.org/v2';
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
			'The Research Organization Registry (ROR) response exceeded the size limit. Try a narrower query.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader)
		throw new Error('Missing Research Organization Registry (ROR) response');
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
		throw new Error(
			'Could not read the Research Organization Registry (ROR) response',
		);
	} finally {
		reader.releaseLock();
	}
}

type Query = Record<string, string | number | boolean | undefined>;
async function read(url: string) {
	const method = 'GET';
	const headers = {
		Accept: 'application/json',
		'User-Agent':
			'Corsair-ROR/0.1.0 (+https://corsair.dev; mailto:team@corsair.dev)',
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
		throw new Error('Could not reach Research Organization Registry (ROR)');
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
			'Research Organization Registry (ROR) ' + status + ' ' + reason,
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
	const { data } = await scheduled(() => read(url));

	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return JSON.parse(data) as unknown;
	} catch {
		throw new Error('Invalid JSON from Research Organization Registry (ROR)');
	}
}
