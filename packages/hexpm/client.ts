import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const base = 'https://hex.pm';
const hosts = [base] as const;
type Host = (typeof hosts)[number];
type Query = Record<
	string,
	string | number | boolean | undefined | readonly string[]
>;
function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}
export async function get(path: string, query?: Query, host: Host = base) {
	return request(path, query, host);
}
export async function request(
	path: string,
	query: Query = {},
	host: Host = base,
	method = 'GET',
	key?: string,
): Promise<unknown> {
	const url = new URL(host + path);
	if (url.protocol !== 'https:' || url.origin !== host || !hosts.includes(host))
		throw new Error('Invalid Hex.pm API location');
	for (const [k, raw] of Object.entries(query)) {
		if (raw === undefined) continue;
		for (const v of Array.isArray(raw) ? raw : [raw])
			url.searchParams.append(k, String(v));
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'User-Agent': 'Corsair-HexPM/0.1.0 (+https://corsair.dev)',
	};
	if (key !== undefined) {
		if (!key) throw new AuthMissingError('hexpm', 'api_key');
		headers.Authorization = key;
	}
	const init: RequestInit = {
		method,
		headers,
		redirect: 'manual',
		credentials: 'omit',
		signal: AbortSignal.timeout(30000),
	};

	let response: Response;
	try {
		response = await fetch(url.href, init);
	} catch {
		throw new Error('Could not reach Hex.pm');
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
			{ url: host, method: 'GET' },
			{ url: host, status, ok: false, statusText: reason, body: undefined },
			'Hex.pm ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	// Count decoded bytes as registries may compress large metadata responses.
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Hex.pm response');
	const decoder = new TextDecoder('utf-8', { fatal: true });
	let result = '';
	let size = 0;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > 16 * 1024 * 1024) throw new Error();
			result += decoder.decode(value, { stream: true });
		}
		return JSON.parse(result + decoder.decode());
	} catch {
		void reader.cancel().catch(() => {});
		throw new Error('Invalid or oversized Hex.pm response');
	} finally {
		reader.releaseLock();
	}
}
