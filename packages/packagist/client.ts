import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const base = 'https://packagist.org';
const hosts = [base, 'https://repo.packagist.org'] as const;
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
type Mutation = {
	method: 'POST' | 'PUT' | 'DELETE';
	key: string | undefined;
	repository?: string;
	noContent?: true;
};
export function mutate(path: string, mutation: Mutation) {
	return request(path, {}, base, mutation);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function request(
	path: string,
	query: Query = {},
	host: Host = base,
	mutation?: Mutation,
): Promise<unknown> {
	const method = mutation?.method ?? 'GET';
	const url = new URL(host + path);
	if (
		url.protocol !== 'https:' ||
		url.origin !== host ||
		url.username ||
		url.password ||
		!hosts.some((allowedOrigin) => allowedOrigin === url.origin)
	)
		throw new Error('Invalid Packagist API location');
	for (const [k, raw] of Object.entries(query)) {
		if (raw === undefined) continue;
		for (const v of Array.isArray(raw) ? raw : [raw])
			url.searchParams.append(k, String(v));
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'User-Agent':
			'Corsair-Packagist/0.1.0 (+https://corsair.dev; mailto=team@corsair.dev)',
	};
	const init: RequestInit = {
		method,
		headers,
		redirect: 'manual',
		credentials: 'omit',
		signal: AbortSignal.timeout(30000),
	};

	if (mutation) {
		if (
			host !== base ||
			!url.pathname.startsWith('/api/') ||
			url.search ||
			url.hash
		)
			throw new Error('Invalid Packagist mutation location');
		if (!mutation.key || !/^[^:\s]+:[^:\s]+$/.test(mutation.key))
			throw new AuthMissingError('packagist', 'api_key');
		headers.Authorization = 'Bearer ' + mutation.key;
		if (mutation.repository) {
			headers['Content-Type'] = 'application/json';
			init.body = JSON.stringify({ repository: mutation.repository });
		}
	}

	let response: Response;
	try {
		response = await fetch(url.href, init);
	} catch {
		throw new Error('Could not reach Packagist');
	}
	// A missing cursor is the documented bootstrap call. Only this route
	// returns the initial timestamp with HTTP 400. Validate that envelope below.
	const bootstrap =
		response.status === 400 && path === '/metadata/changes.json' && !url.search;
	const failure = () => {
		const status = response.status;
		const reason =
			status === 404
				? 'Resource not found'
				: status === 429
					? 'Rate limit reached'
					: 'Request failed';
		return new ApiError(
			{ url: host, method },
			{ url: host, status, ok: false, statusText: reason, body: undefined },
			'Packagist ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	};
	if (!response.ok && !bootstrap) {
		void response.body?.cancel().catch(() => {});
		throw failure();
	}
	if (mutation?.noContent) {
		void response.body?.cancel().catch(() => {});
		if (response.status !== 204)
			throw new Error('Unexpected Packagist deletion response');
		return { status: response.status };
	}
	// Count decoded bytes as registries may compress large metadata responses.
	const reader = response.body?.getReader();
	if (!reader)
		throw bootstrap ? failure() : new Error('Missing Packagist response');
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
		// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
		const parsed: unknown = JSON.parse(result + decoder.decode());
		if (
			bootstrap &&
			(!parsed ||
				typeof parsed !== 'object' ||
				!('timestamp' in parsed) ||
				!Number.isSafeInteger(parsed.timestamp) ||
				!('error' in parsed) ||
				typeof parsed.error !== 'string')
		)
			throw new Error();
		return parsed;
	} catch {
		void reader.cancel().catch(() => {});
		throw bootstrap
			? failure()
			: new Error('Invalid or oversized Packagist response');
	} finally {
		reader.releaseLock();
	}
}
