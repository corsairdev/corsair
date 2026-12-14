import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class PdlAPIError extends Error {
	public readonly status?: number;
	public readonly statusText?: string;
	// Raw failed-response body; its shape depends on which failure layer
	// produced it, so handlers degrade it to text before matching.
	public readonly body?: unknown;
	public readonly retryAfter?: number;
	public readonly method?: PdlRequestOptions['method'];

	constructor(
		message: string,
		options: {
			cause?: Error;
			// Same untyped failure body as the field above.
			body?: unknown;
			method?: PdlRequestOptions['method'];
			status?: number;
			statusText?: string;
			retryAfter?: number;
		} = {},
	) {
		super(message, options.cause ? { cause: options.cause } : undefined);
		this.name = 'PdlAPIError';
		this.body = options.body;
		this.method = options.method;
		this.status = options.status;
		this.statusText = options.statusText;
		this.retryAfter = options.retryAfter;
	}
}

export const PDL_API_BASE_URL = 'https://api.peopledatalabs.com';
export const PDL_SANDBOX_BASE_URL = 'https://sandbox.api.peopledatalabs.com';

// Search pages and bulk batches can outlive the shared 20s default.
const PDL_TIMEOUT_MS = 120_000;

export type PdlRequestOptions = {
	method?: 'GET' | 'POST';
	body?: object;
	query?: Record<string, string | number | boolean | undefined>;
	baseUrl?: string;
};

function buildConfig(apiKey: string, baseUrl?: string): OpenAPIConfig {
	return {
		BASE: baseUrl ?? PDL_API_BASE_URL,
		VERSION: '1.0.0',
		TIMEOUT: PDL_TIMEOUT_MS,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// No TOKEN: the shared client turns TOKEN into an Authorization: Bearer
		// header, and PDL authenticates with X-Api-Key instead.
		HEADERS: {
			'X-Api-Key': apiKey,
		},
	};
}

/**
 * PDL's list-valued params (`required`, `data_include`) are documented as
 * comma-separated strings; the shared client would serialize arrays as
 * repeated keys.
 */
// Validated enrich inputs carry only strings, numbers, booleans, and string
// lists; a query param has no wire form beyond those, so anything else drops.
function queryScalar(value: unknown): string | number | boolean | undefined {
	return typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean'
		? value
		: undefined;
}

export function pdlQuery(
	// Callers pass different validated objects, so this reads an open record.
	input: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	return Object.fromEntries(
		Object.entries(input).map(([key, value]) => [
			key,
			Array.isArray(value) ? value.join(',') : queryScalar(value),
		]),
	);
}

export async function makePDLRequest<T>(
	endpoint: string,
	apiKey: string,
	options: PdlRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query, baseUrl } = options;

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		query,
		body: body !== undefined ? body : undefined,
		mediaType:
			body !== undefined ? 'application/json; charset=utf-8' : undefined,
	};

	try {
		return await request<T>(buildConfig(apiKey, baseUrl), requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			// Core already puts the provider's reason after the status word,
			// redacted. The raw body stays on `body`, out of the message.
			const message =
				error.message && error.message !== '[object Object]'
					? error.message
					: 'PDL request failed';
			throw new PdlAPIError(message, {
				cause: error,
				body: error.body,
				method,
				status: error.status,
				statusText: error.statusText,
				retryAfter: error.retryAfter,
			});
		}
		if (error instanceof Error) {
			throw new PdlAPIError(error.message, {
				cause: error,
				method,
			});
		}
		throw new PdlAPIError('Unknown PDL error', { method });
	}
}

/**
 * Enrichment, identify, and IP enrichment report "no match" as HTTP 404 — a
 * normal, billed outcome, not a failure.
 */
export async function requestPdlEnrichment<T>(
	endpoint: string,
	apiKey: string,
	options: PdlRequestOptions = {},
): Promise<T | null> {
	try {
		return await makePDLRequest<T>(endpoint, apiKey, options);
	} catch (error) {
		if (error instanceof PdlAPIError && error.status === 404) {
			return null;
		}
		throw error;
	}
}
