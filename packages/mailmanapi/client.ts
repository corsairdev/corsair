import { asRecord } from 'corsair/core';
import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const MAILMANAPI_BASE = 'https://mailmanapi.com';

export type MailmanApiRequest = {
	method: 'GET' | 'POST';
	path: string;
	query?: Record<string, string | undefined>;
	body?: object;
	headers?: Record<string, string>;
};

export type MailmanApiErrorBody = {
	code?: string;
	message?: string;
	/** What to change so that the call works, in one sentence. */
	fix?: string;
	field?: string;
	/** Seconds. The same number as the Retry-After header. */
	retry_after?: number;
	/** What support@mailmanapi.com needs to find the call. */
	request_id?: string;
};

// unknown: a field of an error body from outside, which nothing has checked yet.
const text = (value: unknown) =>
	typeof value === 'string' ? value : undefined;

/**
 * Some refusals quote the letter: where one of its pictures is, or every
 * character that can't be printed, which for a letter in Chinese is the whole
 * letter. The words around the quote are enough to fix it.
 * unknown: like `text`, it takes a field that nothing has checked yet.
 */
const withoutLetter = (value: unknown) =>
	text(value)
		?.replace(/=".*"/gs, '="…"')
		.replace(/url\(.*\)/gs, 'url(…)')
		.replace(/: \P{ASCII}[^!-~]*/gu, '.');

// unknown: a proxy in between can answer with HTML instead of the documented { error } object.
export function readError(body: unknown): MailmanApiErrorBody {
	const error = asRecord(asRecord(body)?.error);
	return {
		code: text(error?.code),
		message: withoutLetter(error?.message),
		fix: withoutLetter(error?.fix),
		field: text(error?.field),
		request_id: text(error?.request_id),
		retry_after:
			typeof error?.retry_after === 'number' ? error.retry_after : undefined,
	};
}

// core would wait as long as Retry-After says, and a call without a key can be
// told to wait an hour. So a 429 comes back at once, and the error handler
// decides whether the wait is short enough.
const rateLimitConfig: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

/** Calls that got no HTTP answer: a dropped connection or a timeout. */
const unanswered = new WeakSet<Error>();
export const gotNoAnswer = (error: Error) => unanswered.has(error);

/**
 * core's ApiError without the request in it, which holds the letter and two
 * street addresses. The status, the API's own words and retryAfter stay.
 */
function withoutRequest(error: ApiError, { method, path }: MailmanApiRequest) {
	const details = readError(error.body);
	const url = MAILMANAPI_BASE + path;
	const words = [details.message, details.fix].filter(Boolean).join(' ');
	return new ApiError(
		{ method, url },
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: { error: details },
		},
		`MailmanAPI answered ${error.status}${details.code ? ` ${details.code}` : ''}. ${words || error.statusText}`,
		{
			retryAfter:
				error.retryAfter ??
				(details.retry_after === undefined
					? undefined
					: details.retry_after * 1000),
		},
	);
}

// unknown: each operation checks the reply with its own output schema.
export async function makeMailmanApiRequest(
	apiKey: string,
	sent: MailmanApiRequest,
): Promise<unknown> {
	const { method, path, query, body, headers } = sent;
	const config: OpenAPIConfig = {
		BASE: MAILMANAPI_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// A draft fetches a linked PDF and renders the pages before it answers.
		TIMEOUT: 60_000,
		HEADERS: {
			Accept: 'application/json',
			...(apiKey && { Authorization: `Bearer ${apiKey}` }),
		},
	};
	try {
		return await request<unknown>(
			config,
			{
				method,
				url: path,
				query,
				body,
				headers,
				mediaType: body && 'application/json',
			},
			{ rateLimitConfig },
		);
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequest(error, sent);
		if (error instanceof Error) unanswered.add(error);
		throw error;
	}
}
