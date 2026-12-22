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
		'Marketo request failed (' +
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
		const bytes = Buffer.concat(chunks);
		const content = bytes.toString('utf8');
		// Ranges may begin inside a UTF-8 character or look like JSON.
		if (
			download &&
			size &&
			!/json|html/i.test(response.headers.get('content-type') ?? '')
		)
			return { content, base64: bytes.toString('base64') };
		if (!content.trim() && empty === response.status)
			return { status: response.status };
		return JSON.parse(content) as unknown;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Marketo did not return a valid response. Check the account before resubmitting.',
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
	key: z.string().regex(/^[!-~]+$/),
	clientId: z.string().regex(/^[!-~]+$/),
	munchkinId: z.string().regex(/^\d{3}-[A-Za-z]{3}-\d{3}$/),
});

import { createHash } from 'node:crypto';

const cache = new Map<string, { token: string; until: number }>();
const grant = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
async function access(id: string, credentials: z.output<typeof connection>) {
	const saved = cache.get(id);
	if (saved && saved.until > Date.now()) return saved.token;
	cache.delete(id);
	const now = Date.now();
	const query = new URLSearchParams({
		grant_type: 'client_credentials',
		client_id: credentials.clientId,
		client_secret: credentials.key,
	});
	const data = await exchange(
		'https://' +
			credentials.munchkinId.toLowerCase() +
			'.mktorest.com' +
			'/identity/oauth/token?' +
			query.toString(),
		'GET',
		{},
	);
	const parsed = grant.safeParse(data);
	if (!parsed.success)
		throw new Error('Marketo client credentials exchange failed');
	const { access_token, expires_in } = parsed.data;
	if (cache.size >= 100) cache.delete(cache.keys().next().value ?? '');
	cache.set(id, {
		token: access_token,
		until: now + expires_in * 1000 - 60000,
	});
	return access_token;
}

export async function send(resolved: string, request: Request) {
	const credentials = connection.parse(JSON.parse(resolved));
	const { method, path, query, encoding } = request;
	const url = new URL(
		'https://' + credentials.munchkinId.toLowerCase() + '.mktorest.com' + path,
	);
	if (query) url.search = fields(query, request.repeat).toString();
	const headers: Record<string, string> = { ...request.headers };
	const id = createHash('sha256').update(resolved).digest('hex');
	headers.Authorization = 'Bearer ' + (await access(id, credentials));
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
	try {
		const result = await exchange(
			url.toString(),
			method,
			headers,
			body,
			request.download,
			request.empty,
		);
		const envelope = z
			.object({
				success: z.boolean().optional(),
				errors: z
					.array(
						z.object({ code: z.union([z.string(), z.number()]).optional() }),
					)
					.nullish(),
			})
			.safeParse(result);
		if (
			envelope.success &&
			(envelope.data.success === false || envelope.data.errors?.length)
		) {
			const code = String(envelope.data.errors?.[0]?.code);
			throw failure(
				['601', '602'].includes(code)
					? 401
					: ['606', '607'].includes(code)
						? 429
						: 400,
				method,
			);
		}
		return result;
	} catch (error) {
		if (error instanceof ApiError && error.status === 401) cache.delete(id);
		throw error;
	}
}
