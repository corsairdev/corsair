/**
 * HydraDB errors are the shared envelope: `{ success: false, error: { code,
 * message } }`, or a transport failure. The API key travels in the
 * Authorization header, so nothing from the failed request is attached here:
 * no `request`, no `body`, and no `cause` from an ApiError. The message is
 * the provider's message or the status text, never the key.
 */
export class HydraDbApiError extends Error {
	readonly status?: number;
	/** Machine-readable envelope code when present, e.g. `DATABASE_NOT_FOUND`. */
	readonly code?: string;
	/** Seconds from a Retry-After header, when HydraDB sent one. */
	readonly retryAfter?: number;
	/** The HTTP method of the failed request. */
	readonly method?: string;
	/** True on reads that can be replayed: GETs and idempotent POST reads. */
	readonly replaySafe: boolean;

	constructor(
		message: string,
		options: {
			cause?: Error;
			status?: number;
			code?: string;
			retryAfter?: number;
			method?: string;
			replaySafe?: boolean;
		} = {},
	) {
		super(message, options.cause ? { cause: options.cause } : undefined);
		this.name = 'HydraDbApiError';
		this.status = options.status;
		this.code = options.code;
		this.retryAfter = options.retryAfter;
		this.method = options.method;
		this.replaySafe = options.replaySafe ?? false;
	}
}
