import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SUPABIRD_API_BASE = 'https://api.supabird.io/v1';

// A long call answers 202 with a job_id after about 20 seconds, which is also
// core's default timeout.
const TIMEOUT_MS = 30_000;

export type SupabirdRequest = {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	query?: Record<string, string | number | undefined>;
	// unknown: each operation sends other fields, and its zod input schema checked them.
	body?: Record<string, unknown>;
	/** For calls that create something: the operation to look at before sending it again. */
	checkWith?: string;
};

/** SupaBird answers errors as `{ error: <code>, message }`. */
function describeError(error: ApiError): string {
	// unknown: an error body comes from outside and is not checked before this.
	const body = (error.body ?? {}) as { error?: unknown };
	const code = typeof body.error === 'string' ? body.error : '';
	// error.message holds the provider's reason and code, with keys and email
	// addresses already removed by core; the raw body is never copied.
	let message = `SupaBird ${error.status}: ${error.message}`;
	if (code === 'plan_required') {
		message +=
			' SupaBird is a paid app with a free trial; API calls need a Pro or trial account.';
	}
	if (code === 'social_set_required') {
		message += ' Call socialSets.list and pass social_set.';
	}
	return message;
}

const doubt = (checkWith: string) =>
	` SupaBird may still have saved it: check ${checkWith} before sending it again.`;

/**
 * A write whose answer can't be read may still have been saved.
 * unknown: the raw answer, which only `schema` can narrow.
 */
export function parseWriteResponse<T>(
	schema: { parse: (value: unknown) => T },
	response: unknown,
	checkWith: string,
): T {
	try {
		return schema.parse(response);
	} catch (error) {
		throw new Error(
			'SupaBird answered with something unexpected.' + doubt(checkWith),
			{ cause: error },
		);
	}
}

// unknown: the raw JSON answer. The endpoint's zod output schema narrows it.
export async function makeSupabirdRequest(
	apiKey: string,
	{ method, path, query, body, checkWith }: SupabirdRequest,
): Promise<unknown> {
	if (!apiKey) throw new AuthMissingError('supabird', 'api_key');

	const config: OpenAPIConfig = {
		BASE: SUPABIRD_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: { Accept: 'application/json' },
		TIMEOUT: TIMEOUT_MS,
	};
	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		query,
		body,
		mediaType: body ? 'application/json' : undefined,
	};

	try {
		// Core retries a 429 itself, honouring Retry-After.
		return await request<unknown>(config, requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			// The same error object, so its status and retryAfter reach the handlers.
			error.message =
				describeError(error) +
				(checkWith && error.status >= 500 ? doubt(checkWith) : '');
			throw error;
		}
		throw new Error(
			'SupaBird request failed before an answer arrived.' +
				(checkWith ? doubt(checkWith) : ''),
			{ cause: error },
		);
	}
}
