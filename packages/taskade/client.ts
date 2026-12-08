import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Base URL of the Taskade public API v2. Every operation here is a JSON call. */
export const TASKADE_API_BASE = 'https://www.taskade.com/api/v2';

const DEFAULT_TIMEOUT_MS = 30_000;

/**
 * A request that got no HTTP answer (DNS failure, reset connection, timeout).
 * The message names only the error class. The transport's own message is not
 * copied, because a header error from fetch quotes the header value, and the
 * Authorization header holds the token.
 */
export class TaskadeNetworkError extends Error {
	/** True when the call only reads, so a retry can do no harm. */
	readonly readOnly: boolean;

	constructor(errorName: string, readOnly: boolean) {
		super(`Taskade request failed before a response arrived (${errorName})`);
		this.name = 'TaskadeNetworkError';
		this.readOnly = readOnly;
	}
}

/**
 * A token that fetch can not send as a header value. The message never
 * contains the token.
 */
export class TaskadeTokenFormatError extends Error {
	constructor() {
		super(
			'The Taskade token contains characters that are not allowed in an HTTP header. Use visible ASCII characters only, with no spaces or line breaks.',
		);
		this.name = 'TaskadeTokenFormatError';
	}
}

const SENDABLE_TOKEN = /^[\x21-\x7e]+$/;

/**
 * Refuses a token with control, space or non-ASCII characters before any
 * request. Fetch rejects such a header with an error that quotes the value.
 */
export function assertSendableToken(token: string): void {
	if (!token) throw new AuthMissingError('taskade', 'api_key');
	if (!SENDABLE_TOKEN.test(token)) throw new TaskadeTokenFormatError();
}

export type TaskadeRequest = {
	method?: 'GET' | 'POST' | 'DELETE';
	/** Path below the v2 base, for example `/listTasks`. */
	path: string;
	// unknown: a JSON body that the operation's input schema has already validated.
	body?: Record<string, unknown>;
	/** True when the operation only reads. Read failures from 5xx or the network can be retried. */
	readOnly: boolean;
	timeoutMs?: number;
};

// unknown: the raw response, which each operation validates with its zod output schema.
export async function makeTaskadeRequest(
	token: string,
	{
		method = 'POST',
		path,
		body,
		readOnly,
		timeoutMs = DEFAULT_TIMEOUT_MS,
	}: TaskadeRequest,
): Promise<unknown> {
	assertSendableToken(token);

	const config: OpenAPIConfig = {
		BASE: TASKADE_API_BASE,
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: timeoutMs,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${token}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		body,
		mediaType: body === undefined ? undefined : 'application/json',
	};

	try {
		return await request<unknown>(config, requestOptions);
	} catch (error) {
		// Core's ApiError goes through unchanged: the error handlers and core's
		// 429 logic read its status and retryAfter. Core already cuts the
		// credentials it sent out of the message.
		if (error instanceof ApiError) throw error;
		const errorName =
			error instanceof Error && /^[A-Za-z]+$/.test(error.name)
				? error.name
				: 'UnknownError';
		throw new TaskadeNetworkError(errorName, readOnly);
	}
}
