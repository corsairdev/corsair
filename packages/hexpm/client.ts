import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const base = 'https://hex.pm';
export type Query = Record<string, string | number | undefined>;
type Mutation =
	| { method: 'DELETE'; body?: never; status?: never }
	| {
			method: 'POST' | 'PUT';
			body: Record<string, string | boolean | undefined>;
			status?: 200 | 202;
	  };
function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}
export function get(path: string, query?: Query, key?: string) {
	return request(path, { method: 'GET', query }, key);
}
export function write(
	path: string,
	key: string | undefined,
	mutation: Mutation,
) {
	return request(path, mutation, key);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function request(
	path: string,
	options: { method: 'GET'; query?: Query } | Mutation,
	key?: string,
): Promise<unknown> {
	const { method } = options;
	const url = new URL(base + '/api' + path);
	if (url.origin !== base || !url.pathname.startsWith('/api/'))
		throw new Error('Invalid Hex.pm API location');
	if (method === 'GET') {
		for (const [k, value] of Object.entries(options.query ?? {})) {
			if (value !== undefined) url.searchParams.set(k, String(value));
		}
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'User-Agent': 'Corsair-HexPM/0.1.0 (+https://corsair.dev)',
	};
	if (key !== undefined || method !== 'GET') {
		if (!key || !/^[!-~]+$/.test(key))
			throw new AuthMissingError('hexpm', 'api_key');
		headers.Authorization = key;
	}
	const init: RequestInit = {
		method,
		headers,
		redirect: 'manual',
		credentials: 'omit',
		signal: AbortSignal.timeout(30000),
	};
	if (method !== 'GET' && options.body) {
		headers['Content-Type'] = 'application/json';
		init.body = JSON.stringify(options.body);
	}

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
			{ url: base, method },
			{ url: base, status, ok: false, statusText: reason, body: undefined },
			'Hex.pm ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	// Most mutations return only HTTP 204. Never infer success from an
	// empty response where Hex requires a JSON object, or vice versa.
	const status = method === 'GET' ? 200 : (options.status ?? 204);
	if (response.status !== status) {
		void response.body?.cancel().catch(() => {});
		throw new Error('Unexpected Hex.pm success status');
	}
	if (status === 204) return { status: response.status };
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
