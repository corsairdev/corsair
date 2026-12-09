import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const MAILERLITE_API_BASE = 'https://connect.mailerlite.com/api';
export const MAILERLITE_API_VERSION = '2026-11-21';

export type MailerLiteRequestOptions = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	url: string;
	query?: Record<string, string | number | boolean | undefined>;
	body?: object | readonly object[];
	headers?: Record<string, string>;
};

function sanitizeMailerLiteError(error: unknown): Error {
	// `unknown` because transport and fetch failures can reject with any value.
	if (error instanceof ApiError) {
		return new ApiError(
			{ method: error.request.method, url: '/api/[redacted]' },
			{
				url: `${MAILERLITE_API_BASE}/[redacted]`,
				ok: false,
				status: error.status,
				statusText: 'MailerLite API request failed',
				body: {},
			},
			`MailerLite API request failed (HTTP ${error.status})`,
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
	return new Error('MailerLite API request failed');
}

function isUnsafeIntegerToken(value: string): boolean {
	const digits = value.replace(/^-/, '').replace(/^0+(?=\d)/, '');
	return (
		digits.length > 16 || (digits.length === 16 && digits > '9007199254740991')
	);
}

export function parseMailerLiteImportResponse(rawBody: string): unknown {
	// `unknown` because this raw JSON is untrusted until the operation output
	// schema parses it. This scanner skips JSON strings and quotes only unsafe
	// integer tokens used by ID keys, before JSON.parse can round their digits.
	let cursor = 0;
	let copyFrom = 0;
	let losslessIdJson = '';
	while (cursor < rawBody.length) {
		if (rawBody[cursor] !== '"') {
			cursor += 1;
			continue;
		}
		const stringEnd = findJsonStringEnd(rawBody, cursor);
		if (stringEnd === -1) break;
		const parsedKey: unknown = JSON.parse(rawBody.slice(cursor, stringEnd + 1));
		let colon = stringEnd + 1;
		while (/\s/.test(rawBody[colon] ?? '')) colon += 1;
		if (
			parsedKey !== 'id' &&
			(typeof parsedKey !== 'string' || !parsedKey.endsWith('_id'))
		) {
			cursor = stringEnd + 1;
			continue;
		}
		if (rawBody[colon] !== ':') {
			cursor = stringEnd + 1;
			continue;
		}
		let valueStart = colon + 1;
		while (/\s/.test(rawBody[valueStart] ?? '')) valueStart += 1;
		const numberToken = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(
			rawBody.slice(valueStart),
		)?.[0];
		if (
			numberToken === undefined ||
			/[.eE]/.test(numberToken) ||
			!isUnsafeIntegerToken(numberToken)
		) {
			cursor = stringEnd + 1;
			continue;
		}
		const valueEnd = valueStart + numberToken.length;
		let tokenEnd = valueEnd;
		while (/\s/.test(rawBody[tokenEnd] ?? '')) tokenEnd += 1;
		const delimiter = rawBody[tokenEnd];
		if (delimiter === undefined || !',}]'.includes(delimiter)) {
			cursor = stringEnd + 1;
			continue;
		}
		losslessIdJson +=
			rawBody.slice(copyFrom, valueStart) + JSON.stringify(numberToken);
		copyFrom = valueEnd;
		cursor = valueEnd;
	}
	const parsed: unknown = JSON.parse(losslessIdJson + rawBody.slice(copyFrom));
	return parsed;
}

function findJsonStringEnd(source: string, start: number): number {
	for (let cursor = start + 1; cursor < source.length; cursor += 1) {
		if (source[cursor] === '\\') {
			cursor += 1;
		} else if (source[cursor] === '"') {
			return cursor;
		}
	}
	return -1;
}

function buildMailerLiteImportUrl(
	requestOptions: MailerLiteRequestOptions,
): string {
	const path = requestOptions.url.startsWith('/')
		? requestOptions.url
		: `/${requestOptions.url}`;
	const query = Object.entries(requestOptions.query ?? {})
		.filter(([, value]) => value !== undefined)
		.map(
			([key, value]) =>
				`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
		)
		.join('&');
	return `${MAILERLITE_API_BASE}${path}${query === '' ? '' : `?${query}`}`;
}

function parseRetryAfter(value: string | null): number | undefined {
	if (value === null || value.trim() === '') return undefined;
	const seconds = Number(value);
	if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
	const retryAt = Date.parse(value);
	return Number.isNaN(retryAt) ? undefined : Math.max(0, retryAt - Date.now());
}

const WRITE_RATE_LIMIT_CONFIG = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
} as const;

export async function makeMailerLiteRequest<T>(
	requestOptions: MailerLiteRequestOptions,
	apiKey?: string,
): Promise<T> {
	if (apiKey !== undefined && apiKey.length === 0) {
		throw new AuthMissingError('mailerlite', 'api_key');
	}

	const config: OpenAPIConfig = {
		BASE: MAILERLITE_API_BASE,
		VERSION: MAILERLITE_API_VERSION,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			'X-Version': MAILERLITE_API_VERSION,
			...(apiKey === undefined ? {} : { Authorization: `Bearer ${apiKey}` }),
		},
	};

	const options: ApiRequestOptions = {
		...requestOptions,
		mediaType: 'application/json; charset=utf-8',
	};

	try {
		// Keep Retry-After extraction enabled for writes, but never replay a
		// write automatically: MailerLite only documents idempotency on select
		// email routes, and many writes can send mail or change consent/data.
		return await request<T>(
			config,
			options,
			requestOptions.method === 'GET'
				? undefined
				: { rateLimitConfig: WRITE_RATE_LIMIT_CONFIG },
		);
	} catch (error) {
		throw sanitizeMailerLiteError(error);
	}
}

export async function makeMailerLiteLosslessImportRequest(
	requestOptions: MailerLiteRequestOptions,
	apiKey?: string,
): Promise<unknown> {
	// `unknown` because the lossless JSON is narrowed by each import operation's
	// response schema before it is returned to a caller.
	if (apiKey !== undefined && apiKey.length === 0) {
		throw new AuthMissingError('mailerlite', 'api_key');
	}

	try {
		const url = buildMailerLiteImportUrl(requestOptions);
		const headers = new Headers({
			Accept: 'application/json',
			'Content-Type': 'application/json',
			'X-Version': MAILERLITE_API_VERSION,
			...(apiKey === undefined ? {} : { Authorization: `Bearer ${apiKey}` }),
			...requestOptions.headers,
		});
		const response = await fetch(url, {
			method: requestOptions.method,
			headers,
			body:
				requestOptions.body === undefined
					? undefined
					: JSON.stringify(requestOptions.body),
			credentials: 'omit',
			signal: AbortSignal.timeout(20_000),
		});

		if (!response.ok) {
			const error = new ApiError(
				{
					method: requestOptions.method,
					url: requestOptions.url,
				},
				{
					url,
					ok: false,
					status: response.status,
					statusText: response.statusText,
					body: {},
				},
				`MailerLite API request failed (HTTP ${response.status})`,
				{ retryAfter: parseRetryAfter(response.headers.get('retry-after')) },
			);
			await response.body?.cancel().catch(() => undefined);
			throw error;
		}

		const rawBody = response.status === 204 ? '' : await response.text();
		const body =
			rawBody === ''
				? undefined
				: response.headers.get('content-type')?.toLowerCase().includes('json')
					? parseMailerLiteImportResponse(rawBody)
					: rawBody;

		return body;
	} catch (error) {
		throw sanitizeMailerLiteError(error);
	}
}
