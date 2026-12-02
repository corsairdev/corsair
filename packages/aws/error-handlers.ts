import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Every AWS error reaches here as core's ApiError (client.ts toApiError):
// throttling as 429, wrong credentials as 401, everything else with AWS's own
// status, and AWS's error code and message in the body. The client has
// already retried what can be retried (throttling for every operation, 5xx
// and network failures for reads only), so no handler retries again.
function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

function text(error: Error): string {
	return error.message.toLowerCase();
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 429;
			return (
				text(error).includes('throttl') || text(error).includes('rate exceeded')
			);
		},
		// client.ts sendWithRetries already made three attempts with backoff.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 401 || code === 403;
			return (
				text(error).includes('access denied') ||
				text(error).includes('not authorized')
			);
		},
		// 401: the stored keys are wrong or deactivated; 403: the IAM policy lacks the action.
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) =>
			status(error) === 404 || /notfound|nosuch/i.test(error.message),
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			return code !== undefined && code >= 400 && code < 500;
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			return code !== undefined && code >= 500;
		},
		// Reads were retried in the client; a write may already have landed.
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
