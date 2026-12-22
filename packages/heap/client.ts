import { ApiError } from 'corsair/http';
import { z } from 'zod';

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export type Request = {
	method: 'GET' | 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	path: string;
	query?: object;
	body?: unknown;
	encoding?: 'form' | 'multipart';
	headers?: Record<string, string>;
	download?: boolean;
	empty?: number;
	repeat?: boolean;
};

function retryAfter(response: Response) {
	const value = response.headers.get('Retry-After');
	if (!value) return undefined;
	const wait = Number.isFinite(Number(value))
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(wait) ? Math.max(0, wait) : undefined;
}

// Keep provider data out of errors, including the URL, status text and response body.
function failure(status: number, method: Request['method'], wait?: number) {
	const url = '/';
	return new ApiError(
		{ url, method },
		{ url, status, statusText: 'Request failed', body: undefined, ok: false },
		'Heap request failed (' +
			status +
			'). Check the account before resubmitting.',
		{ retryAfter: wait },
	);
}

async function exchange(
	url: string,
	method: Request['method'],
	headers: Record<string, string>,
	body?: string | FormData,
	download = false,
	empty?: number,
) {
	try {
		const response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(120000),
		});
		if (!response.ok) {
			await response.body?.cancel().catch(() => {});
			throw failure(response.status, method, retryAfter(response));
		}
		if (empty === response.status && response.status === 204)
			return { status: 204 };
		const reader = response.body?.getReader();
		const chunks: Uint8Array[] = [];
		let size = 0;
		while (reader) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > 32 * 1024 * 1024) {
				await reader.cancel();
				throw new Error();
			}
			chunks.push(value);
		}
		const content = Buffer.concat(chunks).toString('utf8');
		if (!content.trim() && empty === response.status)
			return { status: response.status };
		if (download && content.trim() && !/^\s*[\[{<]/.test(content))
			return { content };
		if (
			url.endsWith('/api/add_account_properties') &&
			['OK', 'OK%'].includes(content.trim())
		)
			return content.trim();
		return JSON.parse(content) as unknown;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Heap did not return a valid response. Check the account before resubmitting.',
		);
	}
}

function fields(value: object, repeat = false, form = false) {
	const params = new URLSearchParams();
	for (const [field, item] of Object.entries(value)) {
		if (item === undefined) continue;
		if (Array.isArray(item) && repeat) {
			for (const entry of item) params.append(field, String(entry));
			continue;
		}
		params.append(
			field,
			Array.isArray(item) && !form
				? item.join(',')
				: typeof item === 'object'
					? JSON.stringify(item)
					: String(item),
		);
	}
	return params;
}
export const connection = z.object({
	key: z.string().regex(/^\d+$/),
	region: z.enum(['us', 'eu']),
	deletionKey: z.string().min(1).optional(),
});

export async function send(resolved: string, request: Request) {
	const credentials = connection.parse(JSON.parse(resolved));
	const { method, path, query, encoding } = request;
	const privacy = path.startsWith('/api/public/');
	const url = new URL(
		(!privacy && credentials.region === 'eu'
			? 'https://c.eu.heap-api.com'
			: 'https://heapanalytics.com') + path,
	);
	if (query) url.search = fields(query, request.repeat).toString();
	const headers: Record<string, string> = { ...request.headers };
	if (privacy) {
		if (!credentials.deletionKey)
			throw new Error('Heap requires a deletion key');
		const data = await exchange(
			url.origin + '/api/public/v0/auth_token',
			'POST',
			{
				Authorization:
					'Basic ' +
					Buffer.from(credentials.key + ':' + credentials.deletionKey).toString(
						'base64',
					),
			},
		);
		const grant = z.object({ access_token: z.string().min(1) }).safeParse(data);
		if (!grant.success) throw new Error('Heap authentication failed');
		headers.Authorization = 'Bearer ' + grant.data.access_token;
	} else
		request.body = { ...(request.body as object), app_id: credentials.key };
	let body: string | FormData | undefined;
	if (request.body !== undefined) {
		if (encoding === 'form') {
			headers['Content-Type'] = 'application/x-www-form-urlencoded';
			body = fields(request.body as object, false, true).toString();
		} else if (encoding === 'multipart') {
			body = new FormData();
			for (const [k, v] of Object.entries(request.body as object)) {
				if (v === undefined) continue;
				if (k === 'file' || k === 'content')
					body.set(
						k,
						new Blob([String(v)]),
						k === 'file' ? 'upload.csv' : 'content.html',
					);
				else body.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
			}
		} else {
			headers['Content-Type'] = 'application/json';
			body = JSON.stringify(request.body);
		}
	}
	const result = await exchange(
		url.toString(),
		method,
		headers,
		body,
		request.download,
		request.empty,
	);
	return result;
}
