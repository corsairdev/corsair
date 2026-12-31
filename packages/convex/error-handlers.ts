import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { ConvexAPIError } from './client';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError && error.status === 429) return true;
			if (error instanceof ConvexAPIError && error.status === 429) {
				return true;
			}
			const msg = error.message.toLowerCase();
			return (
				/\b429\b/.test(msg) ||
				msg.includes('rate_limit') ||
				msg.includes('too many requests')
			);
		},
		// Core's request() already tried a 429 three more times, waiting as long
		// as Convex asked.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError && error.status === 401) return true;
			if (error instanceof ConvexAPIError && error.status === 401) {
				return true;
			}
			const msg = error.message.toLowerCase();
			return (
				msg.includes('unauthorized') ||
				msg.includes('invalid_auth') ||
				/\b401\b/.test(msg)
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError && error.status === 403) return true;
			if (error instanceof ConvexAPIError && error.status === 403) {
				return true;
			}
			const msg = error.message.toLowerCase();
			return msg.includes('forbidden') || /\b403\b/.test(msg);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError && error.status === 404) return true;
			if (error instanceof ConvexAPIError && error.status === 404) {
				return true;
			}
			const msg = error.message.toLowerCase();
			return msg.includes('not found') || /\b404\b/.test(msg);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError && error.status >= 500) return true;
			if (error instanceof ConvexAPIError && error.status !== undefined) {
				return error.status >= 500;
			}
			return false;
		},
		// Convex may have run a call that ends in a server error, so only a read
		// is sent again: a second try could create or change something twice.
		handler: async (error: Error) => ({
			maxRetries: error instanceof ConvexAPIError && error.repeatable ? 2 : 0,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
