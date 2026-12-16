import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.coresignal.com';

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
	body: Record<string, unknown> | undefined;
	sentValues: Record<string, unknown>;
	retryOnServerError: boolean;
	singleAttempt?: boolean;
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

function providerDetail(
	data: unknown,
	key: string,
	sent: Record<string, unknown>,
) {
	const { detail, message: gatewayMessage, request_id } = asErrorRecord(data);
	const scrub = redactProviderText(key, sent, 'coresignal.com');
	const metadata =
		typeof request_id === 'string' ? { request_id: scrub(request_id) } : {};
	if (typeof detail === 'string') {
		const message = scrub(detail);
		return { message, body: { ...metadata, detail: message } };
	}
	if (!Array.isArray(detail)) {
		const message =
			typeof gatewayMessage === 'string' ? scrub(gatewayMessage) : undefined;
		return { message, body: { ...metadata, ...(message ? { message } : {}) } };
	}
	const issues = detail.map(asErrorRecord).map(({ loc, msg, type }) => ({
		loc: Array.isArray(loc)
			? loc.flatMap<string | number>((part: unknown) =>
					typeof part === 'string'
						? [part]
						: typeof part === 'number'
							? [part]
							: [],
				)
			: [],
		msg: typeof msg === 'string' ? scrub(msg) : undefined,
		type: typeof type === 'string' ? scrub(type) : undefined,
	}));
	const message = issues
		.map(({ loc, msg, type }) =>
			[loc.join('.'), msg ?? type].filter(Boolean).join(': '),
		)
		.filter(Boolean)
		.join('; ');
	return { message, body: { ...metadata, detail: issues } };
}

/** Uses fetch because search responses carry both records and paging headers. */
export async function sendCoresignal(
	key: string,
	options: Request,
): Promise<Response> {
	if (!key) throw new AuthMissingError('coresignal', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Coresignal API key contains invalid characters');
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
	if (payload !== undefined) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(payload);
	}

	let retryWaitRemaining = 60_000;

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
			(response.status === 429 && attempt < 3 && !options.singleAttempt) ||
			(response.status === 503 &&
				options.retryOnServerError &&
				retryAfter !== undefined &&
				attempt === 0);
		if (canRetry && wait <= retryWaitRemaining) {
			await response.body?.cancel().catch(() => undefined);
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}

		const errorBody: unknown = await response.json().catch(() => undefined);
		const { message, body: safeBody } = providerDetail(
			errorBody,
			key,
			options.sentValues,
		);
		throw new ApiError(
			{ method: options.method, url: options.route },
			{
				url: BASE_URL + options.route,
				ok: false,
				status: response.status,
				statusText: '',
				body: Object.keys(safeBody).length ? safeBody : undefined,
			},
			`Coresignal HTTP ${response.status}${message ? `: ${message}` : ''}`,
			{ retryAfter },
		);
	}
}

export const MAX_DOWNLOAD_BYTES = 32 * 1024 * 1024;

export async function downloadFile(response: Response): Promise<Uint8Array> {
	const maxBytes = MAX_DOWNLOAD_BYTES;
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
