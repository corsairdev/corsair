import { setTimeout as pause } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const base = 'https://crates.io';
const hosts = [base] as const;
type Host = (typeof hosts)[number];
// Serialize request starts within this module, even across different tenants.
let next = Promise.resolve();
function throttle() {
	const turn = next;
	next = turn.then(() => pause(1050));
	return turn;
}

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
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function request(
	path: string,
	query: Query = {},
	host: Host = base,
	method: 'GET' | 'PUT' | 'DELETE' | 'PATCH' = 'GET',
	auth?: { key: string; body?: object },
): Promise<unknown> {
	const url = new URL(host + path);
	if (
		url.protocol !== 'https:' ||
		url.origin !== host ||
		url.username ||
		url.password ||
		!hosts.some((allowedOrigin) => allowedOrigin === url.origin)
	)
		throw new Error('Invalid crates.io API location');
	for (const [k, raw] of Object.entries(query)) {
		if (raw === undefined) continue;
		for (const v of Array.isArray(raw) ? raw : [raw])
			url.searchParams.append(k, String(v));
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'User-Agent': 'Corsair-CratesIO/0.1.0 (+https://corsair.dev)',
	};
	if (auth) {
		if (!auth.key) throw new AuthMissingError('cratesio', 'api_key');
		headers.Authorization = auth.key;
		if (auth.body) headers['Content-Type'] = 'application/json';
	}
	// Queue time is separate from the network timeout for each request.
	await throttle();
	const init: RequestInit = {
		body: auth?.body ? JSON.stringify(auth.body) : undefined,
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
		throw new Error('Could not reach crates.io');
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
			{ url: host, method },
			{ url: host, status, ok: false, statusText: reason, body: undefined },
			'crates.io ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	// Count decoded bytes as registries may compress large metadata responses.
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing crates.io response');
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
		throw new Error('Invalid or oversized crates.io response');
	} finally {
		reader.releaseLock();
	}
}
