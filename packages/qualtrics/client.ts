import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
import { connectionSchema, endpointOrigin } from './config';
import { cleanQualtricsOutput, errorRedactor } from './privacy';

function asRecord(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function retryAfterMs(value: string | null) {
	if (!value) return;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const stamp = Date.parse(value);
	if (Number.isFinite(stamp)) return Math.max(0, stamp - Date.now());
}

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

export async function requestQualtrics(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	payload: unknown,
	sent: Record<string, unknown>,
	file: boolean,
) {
	if (!key) throw new AuthMissingError('qualtrics', 'api_key');
	const parsed = connectionSchema.safeParse(JSON.parse(key));
	if (!parsed.success) throw new AuthMissingError('qualtrics', 'api_key');
	const { token, datacenter } = parsed.data;
	const origin = endpointOrigin(datacenter);
	const url = new URL(`/API/v3${path}`, origin);
	url.search = query.toString();
	const headers = {
		'X-API-TOKEN': token,
		Accept: file ? '*/*' : 'application/json',
		...(payload === undefined ? {} : { 'Content-Type': 'application/json' }),
	};
	const body = payload === undefined ? payload : JSON.stringify(payload);
	let totalWait = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		const backoff = 1000 * 2 ** attempt;
		try {
			response = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'manual',
				signal: AbortSignal.timeout(file ? 120_000 : 30_000),
			});
		} catch {
			if (attempt >= 3 || method !== 'GET' || totalWait + backoff > 60_000)
				throw new Error('Qualtrics connection failed.');
			totalWait += backoff;
			await delay(backoff);
			continue;
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? backoff;
		if (
			attempt < 3 &&
			totalWait + wait <= 60_000 &&
			((response.status === 429 &&
				!(path.endsWith('/import-responses') && method === 'POST')) ||
				(method === 'GET' && response.status >= 500))
		) {
			await response.body?.cancel().catch(() => undefined);
			totalWait += wait;
			await delay(wait);
			continue;
		}
		if (response.ok && file) {
			const bytes = new Uint8Array(await response.arrayBuffer());
			return {
				body: bytes.length
					? toFileOutput(bytes, response.headers.get('Content-Type'))
					: undefined,
				status: response.status,
			};
		}
		const raw = await response.text().catch(() => {
			if (response.ok && method === 'GET')
				throw new Error('Unable to read the Qualtrics response.');
			return undefined;
		});
		let data: unknown;
		if (raw?.trim()) {
			try {
				data = JSON.parse(raw);
			} catch {
				data = raw;
			}
		}
		if (response.ok)
			return {
				body: cleanQualtricsOutput(data, [token]),
				status: response.status,
			};
		const source = asRecord(data);
		const meta = Object.hasOwn(source, 'meta') ? asRecord(source.meta) : source;
		const error = asRecord(meta.error);
		const scrub = errorRedactor([token], sent);
		const safe = (value: unknown) =>
			typeof value === 'string' ? scrub(value).slice(0, 4096) : undefined;
		const code = safe(error.errorCode);
		const message =
			safe(error.errorMessage) ?? safe(source.message) ?? safe(data);
		const requestId = safe(meta.requestId);
		throw new ApiError(
			{ method, url: 'Qualtrics REST API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: origin,
				body: {
					meta: {
						requestId,
						error: { errorCode: code, errorMessage: message },
					},
				},
			},
			`Qualtrics HTTP ${response.status}${code ? ` (${code})` : ''}${message ? `: ${message}` : ''}`,
			{ retryAfter },
		);
	}
}
