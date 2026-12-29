import { ApiError } from 'corsair/http';
import { defer, scheduled } from './pace';

const base = 'https://api.datacite.org';
const mds = 'https://mds.datacite.org';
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
			'The DataCite response exceeded the size limit. Try a narrower query.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing DataCite response');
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
		throw new Error('Could not read the DataCite response');
	} finally {
		reader.releaseLock();
	}
}

type Query = Record<string, string | number | boolean | undefined>;

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
type Request = {
	method: Method;
	path: string;
	query?: Query;
	key?: string;
	attributes?: object;
};

async function send({ method, path, query, key, attributes }: Request) {
	// Only the repository verification call uses the authenticated MDS API.
	const check = path === '/doi';
	const origin = check ? mds : base;
	const url = new URL(path, origin);
	if (url.origin !== origin || url.username || url.password)
		throw new Error('Invalid DataCite request');
	for (const [name, value] of Object.entries(query ?? {})) {
		if (value !== undefined) url.searchParams.set(name, String(value));
	}
	const headers: Record<string, string> = {
		Accept: check ? 'text/plain' : 'application/vnd.api+json',
		'User-Agent':
			'Corsair-DataCite/0.1.0 (+https://corsair.dev; mailto:team@corsair.dev)',
	};
	if (key) headers.Authorization = 'Basic ' + key;
	if (attributes) headers['Content-Type'] = 'application/vnd.api+json';
	let response: Response;
	try {
		response = await fetch(url.href, {
			method,
			headers,
			body: attributes
				? JSON.stringify({ data: { type: 'dois', attributes } })
				: undefined,
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('Could not reach DataCite');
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
			{ url: origin, method },
			{ url: origin, status, ok: false, statusText: reason, body: undefined },
			'DataCite ' + status + ' ' + reason,
			{ retryAfter },
		);
	}

	if (check) {
		// MDS only lists DOIs for an authenticated repository. Never download
		// the repository's full list or include identifiers in the result.
		void response.body?.cancel().catch(() => {});
		if (
			response.status !== 200 ||
			!/^text\/plain(?:;|$)/i.test(response.headers.get('content-type') ?? '')
		)
			throw new Error('Unexpected DataCite account response');
		return { status: response.status };
	}
	if (method === 'DELETE') {
		void response.body?.cancel().catch(() => {});
		if (response.status !== 204)
			throw new Error('Unexpected DataCite delete response');
		return { status: response.status };
	}
	if (
		(method === 'POST' && response.status !== 201) ||
		(method === 'PUT' && ![200, 201].includes(response.status))
	) {
		void response.body?.cancel().catch(() => {});
		throw new Error('Unexpected DataCite write response');
	}
	const data = await body(response, 16 * 1024 * 1024);
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return JSON.parse(data) as unknown;
	} catch {
		throw new Error('Invalid JSON from DataCite');
	}
}

export function get(path: string, query: Query = {}, key?: string) {
	return scheduled(() => send({ method: 'GET', path, query, key }));
}

export function write(
	key: string,
	method: 'POST' | 'PUT' | 'DELETE',
	path: string,
	attributes?: object,
) {
	return scheduled(() => send({ method, path, key, attributes }));
}
