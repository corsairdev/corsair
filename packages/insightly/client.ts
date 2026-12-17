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
	encoding?: 'form' | 'multipart' | 'binary';
	headers?: Record<string, string>;
	download?: boolean;
	empty?: number[];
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
		'Insightly request failed (' +
			status +
			'). Check the account before resubmitting.',
		{ retryAfter: wait },
	);
}

async function exchange(
	url: string,
	method: Request['method'],
	headers: Record<string, string>,
	body?: string | Blob | FormData,
	download = false,
	empty?: number[],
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
		if (empty?.includes(response.status) && response.status === 204)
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
		if (
			download &&
			size &&
			!/json|html/i.test(response.headers.get('content-type') ?? '')
		)
			return { base64: Buffer.concat(chunks).toString('base64') };
		const content = Buffer.concat(chunks).toString('utf8');
		if (!content.trim() && empty?.includes(response.status))
			return { status: response.status };
		if (download && content.trim() && !/^\s*[\[{<]/.test(content))
			return { content };
		return JSON.parse(content) as unknown;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Insightly did not return a valid response. Check the account before resubmitting.',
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
	pod: z.string().regex(/^[a-z]{2,5}\d{1,3}$/),
});

export async function send(resolved: string, request: Request) {
	const credentials = connection.parse(JSON.parse(resolved));
	const { method, path, query, encoding } = request;
	const url = new URL(
		'https://api.' + credentials.pod + '.insightly.com' + path,
	);
	if (query) url.search = fields(query, request.repeat).toString();
	const headers: Record<string, string> = { ...request.headers };
	headers.Authorization =
		'Basic ' + Buffer.from(credentials.key + ':').toString('base64');
	let body: string | Blob | FormData | undefined;
	if (request.body !== undefined) {
		if (encoding === 'binary') {
			body = new Blob([Buffer.from(String(request.body), 'base64')]);
			headers['Content-Type'] = 'application/octet-stream';
		} else if (encoding === 'form') {
			headers['Content-Type'] = 'application/x-www-form-urlencoded';
			body = fields(request.body as object, false, true).toString();
		} else if (encoding === 'multipart') {
			body = new FormData();
			for (const [k, v] of Object.entries(request.body as object)) {
				if (v === undefined) continue;
				if (k === 'file')
					body.set(
						k,
						new Blob([Buffer.from(String(v), 'base64')]),
						String(
							(request.body as { file_name?: string }).file_name ?? 'upload',
						),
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
