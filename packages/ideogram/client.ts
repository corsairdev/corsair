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
			signal: AbortSignal.timeout(method === 'GET' ? 30000 : 300000),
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
			void response.body?.cancel().catch(() => {});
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
					body: { error: reason },
					ok: false,
				},
				'Ideogram ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		const reader = response.body?.getReader();
		if (request.receipt === response.status)
			return { httpStatus: response.status };
		if (!reader) throw new Error();
		const chunks: Uint8Array[] = [];
		let size = 0;
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 25 * 1024 * 1024) {
				void reader.cancel().catch(() => {});
				throw new Error();
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		if (!size) throw new Error();
		if (request.text) {
			const text = bytes.toString('utf8');
			if (!text.trim() || /^[\s]*[<{[]/.test(text)) throw new Error();
			return { text };
		}
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Ideogram request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
