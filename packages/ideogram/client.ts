import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read stored Ideogram credentials');
	}
}
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<string, unknown>;
	body?: unknown;
	files?: string[];
	receipt?: number;
	text?: boolean;
	plain?: boolean;
};
function multipart(body: unknown, files: string[]) {
	const form = new FormData();
	for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
		if (value === undefined || value === null) continue;
		if (files.includes(key)) {
			for (const entry of Array.isArray(value) ? value : [value]) {
				const { filename, mediaType, base64 } = entry as {
					filename: string;
					mediaType: string;
					base64: string;
				};
				form.append(
					key,
					new Blob([Buffer.from(base64, 'base64')], { type: mediaType }),
					filename,
				);
			}
		} else if (
			Array.isArray(value) &&
			value.every((x) => typeof x === 'string')
		) {
			for (const v of value) form.append(key, v);
		} else
			form.append(
				key,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
	}
	return form;
}
async function readBytes(response: Response, limit: number) {
	const reader = response.body?.getReader();

	if (!reader) throw new Error();
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			void reader.cancel().catch(() => {});
			throw new Error();
		}
		chunks.push(value);
	}
	const bytes = Buffer.concat(chunks);
	if (!size) throw new Error();
	return bytes;
}
async function timedOutJob(response: Response, key: string) {
	try {
		const { generation_id: id } = JSON.parse(
			(await readBytes(response, 64 * 1024)).toString('utf8'),
		);
		if (
			typeof id === 'string' &&
			/^[\w-]{1,256}$/.test(id) &&
			!id.includes(key)
		)
			return id;
	} catch {
		/* Preserve the HTTP status for missing or malformed timeout bodies. */
	}
	return undefined;
}
export async function send(key: string, request: Request): Promise<unknown> {
	if (!key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('ideogram', 'api_key');
	const url = new URL('https://api.ideogram.ai' + request.path);
	for (const [name, value] of Object.entries(request.query ?? {}))
		if (value !== undefined)
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(name, String(item));
	const method = request.method ?? 'GET';
	const caution =
		method === 'GET' ? '' : ' Check the account before resubmitting.';
	try {
		const response = await fetch(url.href, {
			method,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(method === 'GET' ? 30000 : 510000),
			headers: {
				'Api-Key': key,
				...(request.body !== undefined && !request.files
					? {
							'Content-Type': request.plain ? 'text/plain' : 'application/json',
						}
					: {}),
			},
			body: request.files
				? multipart(request.body, request.files)
				: request.body === undefined
					? undefined
					: request.plain
						? String(request.body)
						: JSON.stringify(request.body),
		});
		if (!response.ok) {
			const job =
				response.status === 504 && method === 'POST'
					? await timedOutJob(response, key)
					: undefined;
			if (!response.bodyUsed) void response.body?.cancel().catch(() => {});
			const wait = response.headers.get('retry-after');
			const ms =
				wait === null
					? NaN
					: /^\d+(\.\d+)?$/.test(wait)
						? Number(wait) * 1000
						: Date.parse(wait) - Date.now();
			const status = response.status;
			const reason =
				(
					{
						400: 'Invalid request',
						401: 'Check the API key',
						403: 'Access denied',
						404: 'Resource missing',
						402: 'Insufficient credits',
						422: 'Invalid parameters',
						429: 'Rate limit or quota reached',
					} as Record<number, string>
				)[status] ?? 'Request failed';
			// Never include paths, response text or status text that can echo caller data.
			throw new ApiError(
				{ url: 'https://api.ideogram.ai', method },
				{
					url: 'https://api.ideogram.ai',
					status,
					statusText: reason,
					body: job ? { error: reason, generation_id: job } : { error: reason },
					ok: false,
				},
				'Ideogram ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		if (request.receipt === response.status)
			return { httpStatus: response.status };
		const bytes = await readBytes(response, 25 * 1024 * 1024);
		if (request.text) {
			const text = bytes.toString('utf8');
			if (!text.trim() || /^[\s]*[<{[]/.test(text)) throw new Error();
			return { text };
		}
		const result = JSON.parse(bytes.toString('utf8'));
		// This endpoint may start streaming a 200 response before processing fails.
		if (
			request.path === '/v2/image/remove-background/ideogram-1' &&
			(result?.error || result?.status_code >= 400)
		) {
			const code = result.status_code;
			const status =
				Number.isInteger(code) && code >= 400 && code <= 599 ? code : 502;
			const reason = 'Background removal failed';
			throw new ApiError(
				{ url: url.origin, method },
				{
					url: url.origin,
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'Ideogram ' + status + ' ' + reason + caution,
			);
		}
		return result;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Ideogram request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
