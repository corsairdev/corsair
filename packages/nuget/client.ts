import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const base = 'https://api.nuget.org';
const hosts = [
	base,
	'https://azuresearch-usnc.nuget.org',
	'https://dist.nuget.org',
] as const;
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
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function get(
	path: string,
	query: Query = {},
	host: Host = base,
): Promise<unknown> {
	const url = new URL(host + path);
	if (
		url.protocol !== 'https:' ||
		url.origin !== host ||
		url.username ||
		url.password ||
		!hosts.some((allowedOrigin) => allowedOrigin === url.origin)
	)
		throw new Error('Invalid NuGet API location');
	for (const [k, raw] of Object.entries(query)) {
		if (raw === undefined) continue;
		for (const v of Array.isArray(raw) ? raw : [raw])
			url.searchParams.append(k, String(v));
	}
	const response = await request(url, 'GET');
	return readMetadata(response);
}

// Pin authenticated requests to NuGet.org's PackagePublish/2.0.0 resource.
// Third-party feeds can interpret DELETE as permanent removal.
export async function changeListing(
	target: { id: string; version: string },
	method: 'DELETE' | 'POST',
	key: string | undefined,
) {
	if (!key || key.length > 4096 || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('nuget', 'api_key');
	const url = new URL(
		'https://www.nuget.org/api/v2/package/' +
			encodeURIComponent(target.id) +
			'/' +
			encodeURIComponent(target.version),
	);
	const response = await request(url, method, key);
	// The protocol specifies 204 for unlist. NuGetGallery can also
	// return an empty 200 for its EmptyResult, as it does for relist.
	const { status } = response;
	if (status !== 200 && !(method === 'DELETE' && status === 204)) {
		void response.body?.cancel().catch(() => {});
		throw new Error('Unexpected NuGet listing status');
	}
	if (response.body) {
		const reader = response.body.getReader();
		try {
			if (!(await reader.read()).done) throw new Error();
		} catch {
			void reader.cancel().catch(() => {});
			throw new Error('Unexpected NuGet listing response');
		} finally {
			reader.releaseLock();
		}
	}
	return { status };
}

async function request(
	url: URL,
	method: 'GET' | 'DELETE' | 'POST',
	key?: string,
) {
	const host = url.origin;
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'User-Agent': 'Corsair-NuGet/0.1.0 (+https://corsair.dev)',
	};
	if (method !== 'GET') {
		if (
			!key ||
			host !== 'https://www.nuget.org' ||
			!url.pathname.startsWith('/api/v2/package/')
		)
			throw new Error('Invalid NuGet listing request');
		headers['X-NuGet-ApiKey'] = key;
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
		throw new Error('Could not reach NuGet');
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
			'NuGet ' + status + ' ' + reason,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	return response;
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function readMetadata(response: Response): Promise<unknown> {
	// Count decoded bytes as registries may compress large metadata responses.
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing NuGet response');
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
		throw new Error('Invalid or oversized NuGet response');
	} finally {
		reader.releaseLock();
	}
}
