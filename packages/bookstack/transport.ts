import { ApiError, toFileOutput } from 'corsair/http';
import type { Call } from './endpoints/operation';

export const limit = 256 * 1024 * 1024;
const caution = '. Check the outcome before retrying.';
export function failure(c: Call, r: Response, status = r.status, code = '') {
	const retry = r.headers.get('retry-after');
	const delay =
		retry &&
		(/^\d+$/.test(retry)
			? Number(retry) * 1000
			: Date.parse(retry) - Date.now());
	const detail = /^[\w.:-]{1,96}$/.test(code) ? ' ' + code : '';
	const message =
		'BookStack ' +
		c.id +
		' failed (' +
		status +
		detail +
		')' +
		(c.write && (status >= 500 || status < 400 || status === 408)
			? caution
			: '');
	return new ApiError(
		{ method: c.method as ApiError['request']['method'], url: c.id },
		{
			status,
			ok: false,
			url: c.id,
			statusText: 'Request failed',
			body: message,
		},
		message,
		{
			retryAfter:
				typeof delay === 'number' && Number.isFinite(delay)
					? Math.max(0, delay)
					: undefined,
		},
	);
}
export async function send(
	c: Call,
	url: URL,
	headers: Headers,
	body?: RequestInit['body'],
) {
	try {
		const response = await fetch(url, {
			method: c.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(120000),
		});
		if (response.ok) return response;
		// Error responses may contain user content. Keep only a bounded vendor code.
		let code = '';
		try {
			const raw = await read(c, response);
			const data = JSON.parse(String(raw));
			const value = data?.error?.code;
			if (typeof value === 'string' || typeof value === 'number')
				code = String(value);
		} catch {
			/* Text and empty refusals still retain the HTTP status. */
		}
		throw failure(c, response, response.status, code);
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw new Error('BookStack connection failed' + (c.write ? caution : ''));
	}
}
export async function read(c: Call, r: Response, file?: string) {
	try {
		const max = file
			? limit
			: c.id === 'attachments.get'
				? 80 * 1024 * 1024
				: 32 * 1024 * 1024;
		const chunks: Uint8Array[] = [];
		let size = 0;
		const reader = r.body?.getReader();
		while (reader) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > max) {
				await reader.cancel().catch(() => {});
				throw new RangeError();
			}
			chunks.push(value);
		}
		const data = Buffer.concat(chunks);
		if (file)
			return toFileOutput(
				data,
				mediaType(file, r.headers.get('content-type')),
				{
					filename: file,
					includeContent: true,
					maxBytes: limit,
				},
			);
		return data.toString();
	} catch (e) {
		throw new Error(
			(e instanceof RangeError
				? 'Response too large'
				: 'Cannot read BookStack response') + (c.write ? caution : ''),
		);
	}
}

export function mediaType(filename: string, header?: string | null) {
	if (header && !/^application\/octet-stream\b/i.test(header)) return header;
	const types: Record<string, string> = {
		md: 'text/markdown',
		markdown: 'text/markdown',
		txt: 'text/plain',
		html: 'text/html',
		pdf: 'application/pdf',
		zip: 'application/zip',
		png: 'image/png',
		jpg: 'image/jpeg',
		jpeg: 'image/jpeg',
		gif: 'image/gif',
		webp: 'image/webp',
		avif: 'image/avif',
		csv: 'text/csv',
		json: 'application/json',
	};
	const extension = filename.split('.').at(-1)?.toLowerCase() ?? '';
	return Object.hasOwn(types, extension)
		? types[extension]
		: 'application/octet-stream';
}
