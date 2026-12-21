import { ApiError } from 'corsair/http';

const base = 'https://nagerholidays.com';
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
		'User-Agent': 'Corsair-Nager.Date/0.1.0 (+https://corsair.dev)',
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
		throw new Error('Could not reach Nager.Date');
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
			'Nager.Date ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	return response;
}

class Oversize extends Error {
	constructor() {
		super(
			'The Nager.Date response exceeded the size limit. Request a smaller result.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Nager.Date response');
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
		throw new Error('Could not read the Nager.Date response');
	} finally {
		reader.releaseLock();
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function json(path: string, allowEmpty = false): Promise<unknown> {
	const response = await request(path, 'application/json');
	if (allowEmpty && response.status === 204) return [];
	const data = await body(response, maxJSON);
	try {
		return JSON.parse(data);
	} catch {
		throw new Error('Invalid JSON from Nager.Date');
	}
}
// Nager.Date documents this endpoint as a status-only check.
export async function today(path: string) {
	const response = await request(path, '*/*');
	void response.body?.cancel().catch(() => {});
	if (response.status !== 200 && response.status !== 204)
		throw new Error('Unexpected Nager.Date holiday status');
	return { isHoliday: response.status === 200 };
}
