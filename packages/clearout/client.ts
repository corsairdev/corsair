import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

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
	const detail =
		asErrorRecord(asErrorRecord(body).error).message ??
		asErrorRecord(body).message;
	return typeof detail === 'string'
		? redactProviderText(key, sent)(detail)
		: undefined;
}

const CLEAROUT_HOST = 'https://api.clearout.io';

type ClearoutRequest = {
	method: 'GET' | 'POST';
	path: string;
	query: URLSearchParams;
	body: Record<string, unknown> | FormData | undefined;
	input: Record<string, unknown>;
};

export function clearoutOrigin(value: string | undefined): string {
	if (!value) return CLEAROUT_HOST;
	let origin: URL;
	try {
		origin = new URL(value);
	} catch {
		throw new Error(
			'Use the HTTPS Clearout API origin from the account dashboard',
		);
	}
	if (
		origin.protocol !== 'https:' ||
		origin.username ||
		origin.password ||
		origin.port ||
		origin.search ||
		origin.hash ||
		!['/', '/v2', '/v2/'].includes(origin.pathname) ||
		!/^api(?:\.[a-z]{2})?\.clearout\.io$/.test(origin.hostname)
	)
		throw new Error(
			'Use the HTTPS Clearout API origin from the account dashboard',
		);
	return origin.origin;
}

function readServiceError(data: unknown) {
	if (typeof data !== 'object' || data === null || !('error' in data))
		return undefined;
	const nested = data.error;
	if (typeof nested !== 'object' || nested === null) return undefined;
	if (!('code' in nested)) return undefined;
	return typeof nested.code === 'number' ||
		(typeof nested.code === 'string' && /^\d+$/.test(nested.code))
		? Number(nested.code)
		: undefined;
}

export async function sendClearout(
	key: string,
	base: string,
	request: ClearoutRequest,
): Promise<unknown> {
	const isAutocomplete = request.path === '/public/companies/autocomplete';
	if (!isAutocomplete && !key)
		throw new AuthMissingError('clearout', 'api_key');
	if (!isAutocomplete && !/^[\x21-\x7e]+$/.test(key))
		throw new Error('Clearout API key contains invalid characters');
	const url = new URL(request.path, base);
	url.search = request.query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		...(!isAutocomplete ? { Authorization: `Bearer ${key}` } : {}),
	});

	let body: RequestInit['body'];
	if (request.body instanceof FormData) body = request.body;
	else if (request.body !== undefined) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(request.body);
	}
	const timeout =
		typeof request.input.timeout === 'number' ? request.input.timeout : 130_000;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: request.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(
				Math.max(1000, Math.min(timeout, 180_000)) + 5000,
			),
		});
		const reset = response.headers.get('x-ratelimit-reset');
		const resetWait =
			reset !== null && /^\d+$/.test(reset) ? Number(reset) * 1000 : undefined;
		const retryAfter =
			retryAfterMs(response.headers.get('Retry-After')) ?? resetWait;
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (response.status === 429 && attempt < 3 && wait <= MAX_RETRY_WAIT_MS) {
			await response.body?.cancel().catch(() => undefined);
			await delay(wait);
			continue;
		}
		const data: unknown = await response.json().catch(() => undefined);
		const code = readServiceError(data);
		const accountedFailure =
			typeof data === 'object' &&
			data !== null &&
			'status' in data &&
			(data.status === 'error' ||
				data.status === 'failed' ||
				data.status === 'failure');
		if (response.ok && !accountedFailure) {
			if (data === undefined) throw new Error('Clearout returned invalid JSON');
			return data;
		}
		const status = response.ok ? (code === 1030 ? 429 : 400) : response.status;
		const message = safeDetail(data, key, request.input);
		const additionalInfo = asErrorRecord(
			asErrorRecord(asErrorRecord(data).error).additional_info,
		);
		const queueId = additionalInfo.queue_id;
		const queued =
			status === 524 &&
			request.path === '/v2/email_finder/instant' &&
			request.input.queue !== false &&
			typeof queueId === 'string' &&
			queueId.length <= 256 &&
			/^[A-Za-z0-9_-]+$/.test(queueId) &&
			queueId !== key;
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: base + request.path,
				ok: false,
				status,
				statusText: '',
				body: {
					...(code !== undefined ? { code } : {}),
					...(message ? { message } : {}),
					...(queued ? { additional_info: { queue_id: queueId } } : {}),
				},
			},
			`Clearout HTTP ${status}${message ? `: ${message}` : ''}`,
			{ retryAfter },
		);
	}
}
