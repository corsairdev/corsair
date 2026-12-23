import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const LOGBREW_API_BASE = 'https://api.logbrew.co';

/** A failure that never reached LogBrew, such as a network error or a timeout. */
export class LogBrewAPIError extends Error {
	constructor(message: string, options?: { cause?: Error }) {
		super(message, options);
		this.name = 'LogBrewAPIError';
	}
}

export type LogBrewQuery = Record<string, string | number | undefined>;

/** Encodes one path segment, such as an issue or trace ID. */
export function segment(value: string): string {
	return encodeURIComponent(value);
}

/**
 * Sends one authenticated GET to the LogBrew API. The token is a LogBrew API
 * token (`lbw_pat_…` or `lbw_org_…`) and rides in the `Authorization: Bearer`
 * header that core builds from `TOKEN`.
 *
 * Core's `ApiError` is rethrown unchanged: its `status` and `retryAfter` are
 * what the error handlers match. Core has already retried a 429 and honoured
 * `Retry-After` by the time an error reaches this function.
 */
// unknown: the body is provider JSON until the endpoint's output schema parses it.
export async function makeLogBrewRequest(
	path: string,
	apiKey: string,
	query: LogBrewQuery = {},
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: LOGBREW_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: { Accept: 'application/json' },
	};

	const kept = Object.entries(query).filter(
		(entry): entry is [string, string | number] => entry[1] !== undefined,
	);
	const options: ApiRequestOptions = {
		method: 'GET',
		url: path,
		query: Object.fromEntries(kept),
	};

	try {
		return await request<unknown>(config, options);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// DOMException (fetch timeouts) can fail instanceof Error across realms.
		if (error instanceof Error || error instanceof DOMException) {
			throw new LogBrewAPIError(error.message, { cause: error });
		}
		throw new LogBrewAPIError('Unknown LogBrew error');
	}
}
