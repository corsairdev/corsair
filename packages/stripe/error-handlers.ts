import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { stripeGeneratedEndpointMeta } from './endpoints/generated/catalog';

/**
 * Operations safe to send again after a dropped connection. A write may have
 * reached Stripe before the connection dropped, and core reruns the whole
 * call, so a write would run twice (each attempt carries a new idempotency
 * key). Reads are the hand-written ones below plus every generated `read`.
 */
const READS = new Set<string>([
	'balance.get',
	'charges.get',
	'charges.list',
	'coupons.list',
	'customers.get',
	'customers.list',
	'paymentIntents.get',
	'paymentIntents.list',
	'prices.list',
	'sources.get',
	...Object.entries(stripeGeneratedEndpointMeta)
		.filter(([, meta]) => meta.riskLevel === 'read')
		.map(([id]) => id),
]);

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 429) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('rate_limited') ||
				errorMessage.includes('ratelimited') ||
				error.message.includes('429')
			);
		},
		handler: async (error, context) => {
			let retryAfterMs: number | undefined;
			if (error instanceof ApiError && error.retryAfter !== undefined) {
				retryAfterMs = error.retryAfter;
			}

			return {
				maxRetries: 5,
				headersRetryAfterMs: retryAfterMs,
			};
		},
	},
	AUTH_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 401) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('invalid_api_key') ||
				errorMessage.includes('no_such_api_key') ||
				errorMessage.includes('authentication_required') ||
				errorMessage.includes('unauthorized')
			);
		},
		handler: async (error, context) => {
			console.log(
				`[STRIPE:${context.operation}] Authentication failed - check your API key`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	PERMISSION_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 403) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('permission_denied') ||
				errorMessage.includes('forbidden') ||
				errorMessage.includes('access_denied') ||
				errorMessage.includes('insufficient_permissions')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[STRIPE:${context.operation}] Permission denied: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	NOT_FOUND_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 404) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('no_such_customer') ||
				errorMessage.includes('no_such_charge') ||
				errorMessage.includes('no_such_payment_intent') ||
				errorMessage.includes('resource_missing')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[STRIPE:${context.operation}] Resource not found: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	NETWORK_ERROR: {
		match: (error, context) => {
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('network') ||
				errorMessage.includes('connection') ||
				errorMessage.includes('econnrefused') ||
				errorMessage.includes('enotfound') ||
				errorMessage.includes('etimedout') ||
				errorMessage.includes('fetch failed') ||
				errorMessage.includes('network error')
			);
		},
		handler: async (error, context) => {
			const read = READS.has(context.operation);
			console.warn(
				`[STRIPE:${context.operation}] Network error${read ? '' : ' on a write, not retried'}: ${error.message}`,
			);

			return {
				maxRetries: read ? 3 : 0,
			};
		},
	},
	DEFAULT: {
		match: (error, context) => {
			return true;
		},
		handler: async (error, context) => {
			console.error(
				`[STRIPE:${context.operation}] Unhandled error: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
} satisfies CorsairErrorHandler;
