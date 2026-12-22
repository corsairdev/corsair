import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Parameter = string | number | boolean | string[] | undefined;
export type Request = {
	path: string;
	method?: Method;
	query?: Record<string, Parameter>;
	body?: object;
	version?: number;
	writeToken?: string;
	format?: 'keys' | 'text';
	auth?: boolean;
};

function integer(s: string | null) {
	if (s === null || !/^\d+$/.test(s)) return;
	const value = Number(s);
	return Number.isSafeInteger(value) ? value : undefined;
}

// Use the offset alone. Never forward a key to a URL returned in a header.
function nextStart(links: string | null) {
	const next = links?.match(/<([^>]+)>\s*;\s*rel="?next"?(?:\s*[,;]|$)/i)?.[1];
	if (!next || !URL.canParse(next)) return;
	return integer(new URL(next).searchParams.get('start'));
}

async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > 32 * 1024 * 1024) {
			await reader.cancel();
			throw new Error('Zotero response too large');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

const errors: Record<number, string> = {
	401: 'Invalid Zotero API key.',
	403: 'Zotero refused access. Check the key’s library permissions.',
	404: 'Zotero could not find this resource.',
	409: 'The library is locked. Wait before retrying.',
	412: 'The version changed or a write token was already used. Read the library again before writing.',
	428: 'Zotero requires a version precondition.',
	429: 'Zotero request limit reached.',
};

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function request(key: string, options: Request): Promise<unknown> {
	const {
		method = 'GET',
		path,
		query,
		body,
		version,
		writeToken,
		format,
		auth,
	} = options;
	if (!key && (auth || method !== 'GET'))
		throw new AuthMissingError('zotero', 'api_key');
	const url = new URL('https://api.zotero.org/' + path);
	for (const [name, param] of Object.entries(query ?? {})) {
		if (param === undefined) continue;
		if (Array.isArray(param)) {
			if (['itemKey', 'searchKey', 'collectionKey', 'include'].includes(name))
				url.searchParams.set(name, param.join(','));
			else for (const item of param) url.searchParams.append(name, item);
		} else
			url.searchParams.set(
				name,
				typeof param === 'boolean' ? String(Number(param)) : String(param),
			);
	}
	const headers: Record<string, string> = {
		'Zotero-API-Version': '3',
		'User-Agent': 'Corsair Zotero integration (https://corsair.dev)',
	};
	if (key) headers['Zotero-API-Key'] = key;
	if (version !== undefined)
		headers['If-Unmodified-Since-Version'] = String(version);
	if (writeToken) headers['Zotero-Write-Token'] = writeToken;
	if (body) headers['Content-Type'] = 'application/json';
	try {
		const res = await fetch(url.toString(), {
			headers,
			method,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(45000),
		});
		const backoff = integer(res.headers.get('Backoff'));
		if (!res.ok) {
			await res.body?.cancel().catch(() => {});
			const retry = res.headers.get('Retry-After');
			const seconds = integer(retry);
			const delay =
				seconds !== undefined
					? seconds * 1000
					: retry
						? Date.parse(retry) - Date.now()
						: undefined;
			const wait =
				delay !== undefined && Number.isFinite(delay)
					? Math.max(0, delay)
					: undefined;
			const retryAfter =
				backoff === undefined ? wait : Math.max(wait ?? 0, backoff * 1000);
			const status = res.status;
			const message =
				status === 403 && path === 'keys/current'
					? 'Invalid Zotero API key.'
					: (errors[status] ?? 'Zotero request failed (' + status + ').');
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					ok: false,
					status,
					statusText: 'Request failed',
					body: undefined,
				},
				message,
				{ retryAfter },
			);
		}
		const lastModifiedVersion = integer(
			res.headers.get('Last-Modified-Version'),
		);
		const totalResults = integer(res.headers.get('Total-Results'));
		const next = nextStart(res.headers.get('Link'));
		const meta = {
			...(backoff !== undefined && { backoff }),
			...(lastModifiedVersion !== undefined && { lastModifiedVersion }),
			...(totalResults !== undefined && { totalResults }),
			...(next !== undefined && { nextStart: next }),
		};
		if (res.status === 204 && method !== 'GET' && method !== 'POST')
			return { ...meta, result: { status: 204 } };
		const raw = await read(res);
		if (
			method === 'PUT' &&
			path.includes('/collections/') &&
			res.status === 200 &&
			!raw.trim() &&
			lastModifiedVersion !== undefined
		)
			return { ...meta, result: { status: 200 } };
		if (format === 'keys')
			return { ...meta, result: raw.trim() ? raw.trim().split(/\s+/) : [] };
		if (format === 'text') return { ...meta, result: raw };
		// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
		const result: unknown = JSON.parse(raw);
		return { ...meta, result };
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid Zotero response. Check the library before submitting a change again.',
		);
	}
}
