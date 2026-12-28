import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';

const risks: Record<string, { riskLevel: string }> = endpointMeta;

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// This client uses fetch directly. Let the endpoint binder handle short
		// throttles, and leave longer cooldowns and writes to the caller.
		handler: async (error?: Error) => {
			if (
				!(error instanceof ApiError) ||
				!Object.hasOwn(risks, error.request.url) ||
				risks[error.request.url]?.riskLevel !== 'read' ||
				// EngageBay counts the calls of a month. Without a time to wait for, the
				// month can be used up, and trying again would not help.
				error.retryAfter === undefined ||
				error.retryAfter > 60_000
			)
				return { maxRetries: 0 };
			return {
				maxRetries: 3,
				retryStrategy: 'exponential_backoff' as const,
				headersRetryAfterMs: error.retryAfter,
			};
		},
	},
	AUTH: {
		match: (error: Error) =>
			error instanceof ApiError &&
			(error.status === 401 || error.status === 403),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
