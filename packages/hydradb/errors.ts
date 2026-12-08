import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';

/**
 * HydraDbApiError rebuilds corsair/http's ApiError on the same base class,
 * keeping the status and the millisecond retryAfter, with the sensitive
 * parts stripped: the request keeps only its method and URL (the
 * Authorization header holds the API key), and the body is only the small
 * `{ success: false, error: { code, message } }` envelope, never the
 * provider's full response. The message is the provider's message or the
 * status text, never the key.
 */
export class HydraDbApiError extends ApiError {
	/** Machine-readable envelope code when present, e.g. `DATABASE_NOT_FOUND`. */
	readonly code?: string;
	/** The HTTP method of the failed request. */
	readonly method?: string;
	/** True on reads that can be replayed: GETs and idempotent POST reads. */
	readonly replaySafe: boolean;

	constructor(
		message: string,
		options: {
			status?: number;
			url?: string;
			code?: string;
			retryAfter?: number;
			method?: ApiRequestOptions['method'];
			replaySafe?: boolean;
		} = {},
	) {
		// The query string and the path can carry caller content (acl
		// principals and context ids are email addresses), so errors keep
		// only the origin of the URL.
		const url =
			/^(?:[a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^/?#]*)/.exec(options.url ?? '')?.[0] ??
			'';
		super(
			// Request stub: method and URL only, so the key in the Authorization
			// header, the query and the body never reach the error.
			{ method: options.method ?? 'GET', url },
			{
				url,
				ok: false,
				// Envelope failures arrive inside a 2xx, where there is no HTTP
				// status to keep.
				status: options.status ?? 200,
				statusText: '',
				// Only the small envelope error, built here, so the provider's
				// full body (which can echo request content) is never attached.
				body: {
					success: false,
					error: { code: options.code, message },
				},
			},
			message,
			options.retryAfter !== undefined
				? { retryAfter: options.retryAfter }
				: undefined,
		);
		this.name = 'HydraDbApiError';
		this.code = options.code;
		this.method = options.method;
		this.replaySafe = options.replaySafe ?? options.method === 'GET';
	}
}

/**
 * Transport failure (fetch rejected or timed out): no HTTP status, and the
 * original request setup error may contain credentials and is discarded.
 */
export class HydraDbTransportError extends Error {
	/** The HTTP method of the failed request. */
	readonly method?: string;
	/** True on reads that can be replayed: GETs and idempotent POST reads. */
	readonly replaySafe: boolean;

	constructor(
		message: string,
		options: {
			// unknown: the original fetch failure, forwarded to Error's untyped cause slot.
			cause?: unknown;
			method?: string;
			replaySafe?: boolean;
		} = {},
	) {
		super(
			message,
			options.cause !== undefined ? { cause: options.cause } : undefined,
		);
		this.name = 'HydraDbTransportError';
		this.method = options.method;
		this.replaySafe = options.replaySafe ?? options.method === 'GET';
	}
}
