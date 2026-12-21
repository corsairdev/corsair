import { ApiError } from 'corsair/http';

const base = 'https://ec.europa.eu';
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
		'User-Agent': 'Corsair-Eurostat/0.1.0 (+https://corsair.dev)',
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
		throw new Error('Could not reach Eurostat');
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
			'Eurostat ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	return response;
}

class Oversize extends Error {
	constructor() {
		super(
			'The Eurostat response exceeded the size limit. Request a smaller result.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Eurostat response');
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
		throw new Error('Could not read the Eurostat response');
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
		throw new Error('Invalid JSON from Eurostat');
	}
}
export async function text(path: string, accept: string) {
	return body(
		await request('/eurostat/api/dissemination/' + path, accept),
		maxJSON,
	);
}
