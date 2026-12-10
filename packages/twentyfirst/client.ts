import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

const MAX_MESSAGE_LENGTH = 300;
const DEFAULT_TIMEOUT_MS = 30_000;
// Publishing builds the component in a 21st sandbox and answers only when the
// build is done, so these routes get more time.
const BUILD_TIMEOUT_MS = 180_000;
const BUILD_ROUTES = new Set([
	'/components/publish',
	'/components/drafts',
	'/components/drafts/{draftId}/publish',
	'/components/drafts/{draftId}/source',
	'/component-workspaces/{componentId}/revision',
]);

type ProviderErrorBody = {
	error?: string;
	message?: string;
	request_id?: string;
	retryable?: boolean;
};

function readErrorBody(body: unknown): ProviderErrorBody {
	if (!body || typeof body !== 'object') return {};
	const value = body as Record<string, unknown>;
	return {
		error: typeof value.error === 'string' ? value.error : undefined,
		message:
			typeof value.message === 'string'
				? value.message.slice(0, MAX_MESSAGE_LENGTH)
				: undefined,
		request_id:
			typeof value.request_id === 'string' ? value.request_id : undefined,
		retryable:
			typeof value.retryable === 'boolean' ? value.retryable : undefined,
	};
}

/**
 * Rebuilds core's ApiError with only 21st's stable error fields (code,
 * message, request id, retryable). The request body, which can hold component
 * source or profile text, never reaches the error. Status and retryAfter are
 * kept so core's 429 handling still works.
 */
function sanitizeError(error: ApiError, options: ApiRequestOptions): ApiError {
	const body = readErrorBody(error.body);
	const code = body.error ? ` ${body.error}` : '';
	const detail = body.message ? `: ${body.message}` : '';
	return new ApiError(
		{ method: options.method, url: options.url },
		{
			url: options.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		`21st request failed (HTTP ${error.status}${code})${detail}`,
		{ retryAfter: error.retryAfter },
	);
}

export async function requestTwentyFirst<Output>(
	key: string,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
): Promise<Output> {
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE: 'https://21st.dev/api/v1',
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				ENCODE_PATH: encodeURIComponent,
				TIMEOUT: BUILD_ROUTES.has(options.url)
					? BUILD_TIMEOUT_MS
					: DEFAULT_TIMEOUT_MS,
				HEADERS: {
					Accept: 'application/json',
					Authorization: `Bearer ${key}`,
				},
			},
			options,
		);
	} catch (error) {
		if (error instanceof ApiError) throw sanitizeError(error, options);
		throw error;
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		throw new Error(
			`21st returned an unexpected response for ${options.method} ${options.url}`,
		);
	}
	return parsed.data;
}
