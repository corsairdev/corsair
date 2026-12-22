import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { calEndpointMeta } from './endpoints/catalog';

function isRead(operation: string): boolean {
	const id = operation.replace(/^cal\./, '');
	return (
		Object.hasOwn(calEndpointMeta, id) &&
		calEndpointMeta[id as keyof typeof calEndpointMeta].riskLevel === 'read'
	);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error) => error instanceof ApiError && error.status === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error) =>
			error instanceof ApiError && error.status >= 500 && error.status <= 599,
		handler: async (_error, context) => ({
			maxRetries: isRead(context.operation) ? 2 : 0,
		}),
	},
	NETWORK_ERROR: {
		match: (error) =>
			!(error instanceof ApiError) &&
			/fetch failed|failed to fetch|network error|econnreset|econnrefused|enotfound|etimedout|socket hang up/i.test(
				error.message,
			),
		handler: async (_error, context) => ({
			maxRetries: isRead(context.operation) ? 2 : 0,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
