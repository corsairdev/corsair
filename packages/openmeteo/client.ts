import { ApiError } from 'corsair/http';

const maxJSON = 16 * 1024 * 1024;
function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function request(url: URL, accept: string) {
	const headers: Record<string, string> = {
		Accept: accept,
		'User-Agent': 'Corsair-Open-Meteo/0.1.0 (+https://corsair.dev)',
	};
	const method = 'GET';
	const base = url.origin;
	let response: Response;
	try {
		response = await fetch(url.href, {
			method,
			headers,
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('Could not reach Open-Meteo');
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
			'Open-Meteo ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	return response;
}

class Oversize extends Error {
	constructor() {
		super(
			'The Open-Meteo response exceeded the size limit. Request a smaller result.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Open-Meteo response');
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
		throw new Error('Could not read the Open-Meteo response');
	} finally {
		reader.releaseLock();
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function json(url: URL): Promise<unknown> {
	const response = await request(url, 'application/json');
	const data = await body(response, maxJSON);
	// A provider response must not expose the customer key, even on a 2xx.
	const key = url.searchParams.get('apikey');
	const encoded = key && encodeURIComponent(key);
	let echoed = false;
	// Inspect decoded field names and values, including escaped Unicode.
	const containsKey = (text: string) =>
		Boolean(key && (text.includes(key) || (encoded && text.includes(encoded))));
	let result: unknown;
	try {
		result = JSON.parse(data, (name, value: unknown) => {
			if (
				containsKey(name) ||
				(typeof value === 'string' && containsKey(value))
			)
				echoed = true;
			return value;
		});
	} catch {
		throw new Error('Invalid JSON from Open-Meteo');
	}
	if (echoed) throw new Error('Unexpected Open-Meteo response');
	return result;
}
