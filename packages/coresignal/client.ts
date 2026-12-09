import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const BASE_URL = 'https://api.coresignal.com';
const MAX_RETRY_WAIT_MS = 60_000;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

type Request = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	route: string;
	path: Record<string, string>;
	query: URLSearchParams;
	body: FormData | Record<string, unknown> | undefined;
	sentValues: Record<string, unknown>;
	read: boolean;
};

function pathSegment(value: string): string {
	if (value === '.' || value === '..')
		throw new Error('Invalid Coresignal path segment');
	return encodeURIComponent(value);
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

function safeDetail(
	body: unknown,
	key: string,
	sent: Record<string, unknown>,
): string | undefined {
	if (typeof body !== 'object' || body === null || !('detail' in body))
		return undefined;
	const detail = body.detail;
	if (Array.isArray(detail)) {
		// FastAPI's validation errors wrap untrusted request values under input and ctx.
		return 'Request validation failed (see the operation input schema)';
	}
	if (typeof detail !== 'string') return undefined;
	const values = new Set<string>([key]);
	function add(value: unknown) {
		if (typeof value === 'string' || typeof value === 'number') {
			const str = String(value);
			if (str) {
				values.add(str);
				values.add(encodeURIComponent(str));
			}
		} else if (Array.isArray(value)) {
			value.forEach(add);
		} else if (typeof value === 'object' && value !== null) {
			for (const [name, inner] of Object.entries(value)) {
				add(name);
				add(inner);
			}
		}
	}
	Object.values(sent).forEach(add);
	let cleaned = detail.split(key).join('[REDACTED]');
	for (const value of [...values].sort((a, b) => b.length - a.length)) {
		if (value.length < 6) {
			const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			cleaned = cleaned.replace(
				new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'gu'),
				'[REDACTED]',
			);
		} else {
			cleaned = cleaned.split(value).join('[REDACTED]');
		}
	}
	return cleaned
		.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[REDACTED]')
		.replace(
			/(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)|\d{3})[-. ]?\d{3}[-. ]?\d{4}\b/g,
			'[REDACTED]',
		);
}

/** Uses fetch because search responses carry both records and paging headers. */
export async function sendCoresignal(
	key: string,
	options: Request,
): Promise<Response> {
	if (!key) throw new AuthMissingError('coresignal', 'api_key');
	const path = options.route.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = options.path[name];
		if (!value) throw new Error('Missing Coresignal path parameter');
		// File names have a validated json/ prefix and a single file segment.
		return name === 'file_name'
			? value.split('/').map(pathSegment).join('/')
			: pathSegment(value);
	});
	const url = new URL(path, BASE_URL);
	url.search = options.query.toString();

	const headers = new Headers({ Accept: 'application/json', apikey: key });
	const payload = options.body;
	let body: RequestInit['body'];
	if (payload instanceof FormData) body = payload;
	else if (payload !== undefined) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(payload);
	}

	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(40_000),
		});
		if (response.ok) return response;
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		// 429 refuses the call before it runs. Coresignal recommends one retry for
		// read queries rejected with 503 and Retry-After.
		const canRetry =
			(response.status === 429 && attempt < 3) ||
			(response.status === 503 &&
				options.read &&
				retryAfter !== undefined &&
				attempt === 0);
		if (canRetry && wait <= MAX_RETRY_WAIT_MS) {
			await response.body?.cancel();
			await delay(wait);
			continue;
		}

		const errorBody: unknown = await response.json().catch(() => undefined);
		const detail = safeDetail(errorBody, key, options.sentValues);
		throw new ApiError(
			{ method: options.method, url: options.route },
			{
				url: BASE_URL + options.route,
				ok: false,
				status: response.status,
				statusText: '',
				body: detail ? { detail } : undefined,
			},
			`Coresignal HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
			{ retryAfter },
		);
	}
}

export async function downloadFile(response: Response): Promise<Uint8Array> {
	const maxBytes = 32 * 1024 * 1024;
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Coresignal returned an empty export file');
	const chunks: Uint8Array[] = [];
	let size = 0;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > maxBytes) {
				await reader.cancel();
				throw new Error(
					'Coresignal export file exceeds the 32 MiB download limit',
				);
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	const bytes = Buffer.concat(chunks);
	if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) {
		throw new Error('Coresignal returned an export file without a gzip header');
	}
	return bytes;
}
