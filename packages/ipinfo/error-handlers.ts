import type { CorsairErrorHandler } from 'corsair/core';
import { IpinfoAPIError, IpinfoNetworkError } from './client';

function statusOf(error: Error): number | undefined {
	return error instanceof IpinfoAPIError ? error.status : undefined;
}

export const errorHandlers = {
	// IPinfo returns 429 when monthly quota is exhausted ("Upgrade to increase
	// your usage limits"). Do not retry exhausted quotas.
	QUOTA_ERROR: {
		match: (error: Error) =>
			error instanceof IpinfoAPIError && error.isQuotaExceeded,
		handler: async () => ({ maxRetries: 0 }),
	},
	// Transient 429 without quota-exhaustion wording (for example, edge bursts
	// or responses with Retry-After).
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			error instanceof IpinfoAPIError && error.isRateLimit,
		handler: async (error: Error) => ({
			maxRetries: 3,
			headersRetryAfterMs:
				error instanceof IpinfoAPIError ? error.retryAfter : undefined,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	// 403 (api.ipinfo.io) or 401 (ipinfo.io custom routes) for a valid token
	// whose plan does not include a paid or custom route (such as /lookup,
	// /AS{asn}, /domains, /ranges, or /resproxy).
	PLAN_ERROR: {
		match: (error: Error) =>
			error instanceof IpinfoAPIError && error.isPlanError,
		handler: async () => ({ maxRetries: 0 }),
	},
	// 401, 403 "Unknown token", or 400 "Invalid API token" / missing token.
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof IpinfoAPIError && error.isAuthError,
		handler: async () => ({ maxRetries: 0 }),
	},
	// 404 Wrong IP or ASN not found.
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusOf(error) === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	// 400 invalid IP or field, 422, or local Zod input validation error.
	VALIDATION_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return error.name === 'ZodError' || status === 400 || status === 422;
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// 408 timeout or 5xx upstream failure: retry read-only calls only.
	SERVER_ERROR: {
		match: (error: Error) =>
			error instanceof IpinfoAPIError &&
			error.readOnly &&
			(error.status === 408 || (error.status ?? 0) >= 500),
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	// Network / transport errors (including fetch TimeoutError) on read-only calls.
	NETWORK_ERROR: {
		match: (error: Error) =>
			error instanceof IpinfoNetworkError && error.readOnly,
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;

/**
 * Merges caller-provided error handlers ahead of built-in handlers so custom
 * matchers can preempt defaults while keeping DEFAULT last. A caller handler
 * named like a built-in replaces it.
 */
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const builtinOnly = Object.fromEntries(
		Object.entries(builtinRest).filter(([name]) => !(name in userRest)),
	);
	const fallback = userDefault ?? builtinDefault;
	return fallback
		? { ...userRest, ...builtinOnly, DEFAULT: fallback }
		: { ...userRest, ...builtinOnly };
}
