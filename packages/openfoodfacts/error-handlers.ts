import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const stop = async () => ({ maxRetries: 0 });
/** The client calls fetch itself, so the retry happens here. Every operation is a read. */
const waitUpTo = (longest: number) => ({
	match: (error: Error) => error instanceof ApiError && error.status === 429,
	handler: async (error?: Error) => {
		const wait = error instanceof ApiError ? error.retryAfter : undefined;
		if ((wait ?? 0) > longest) return { maxRetries: 0 };
		return {
			maxRetries: 3,
			retryStrategy: 'exponential_backoff' as const,
			headersRetryAfterMs: wait,
		};
	},
});
/** Corsair Cloud stops a script after 25 seconds, and Open Food Facts asks for a wait of 60. So the agent hears it at once. */
export const cloudRateLimit = waitUpTo(5_000);
export const errorHandlers = {
	RATE_LIMIT_ERROR: waitUpTo(60_000),
	// Its server answers 503 when all callers together are too many, often for a
	// second or two. Its docs ask for a wait that doubles.
	BUSY_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 503,
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError && [401, 403].includes(error.status),
		handler: stop,
	},
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
