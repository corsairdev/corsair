import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import {
	getJobDivaSession,
	invalidateJobDivaSession,
	sessionKey,
} from './auth';
import type { JobDivaContext } from './index';

/**
 * JobDiva's HTTP API (https://api.jobdiva.com/jobdiva-api.html). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const JOBDIVA_API_BASE = 'https://api.jobdiva.com';

export const JOBDIVA_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeJobDivaPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid JobDiva path value');
	}
	return encodeURIComponent(value);
}

export type JobDivaHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type JobDivaRequest = {
	method: JobDivaHttpMethod;
	readOnly: boolean;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
};

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeJobDivaPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? JOBDIVA_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `${key}`,
		},
	} satisfies OpenAPIConfig;
}

function mediaTypeFor(options: JobDivaRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one JobDiva request and preserves the HTTP status in sanitized errors.
 */
export async function makeJobDivaRequest(
	ctx: JobDivaContext,
	options: JobDivaRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('jobdiva', 'api_key');
	}
	const base = JOBDIVA_API_BASE;
	const [storedClient, storedUser] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
		tryGetStoredKey(() => ctx.keys?.get_user_name?.()),
	]);
	const optionsForDefault =
		ctx.tenantId === 'default' ? ctx.options : undefined;
	const clientId =
		storedClient === undefined
			? optionsForDefault?.clientId
			: Number(storedClient);
	const userName = storedUser ?? optionsForDefault?.userName;
	if (
		clientId === undefined ||
		!Number.isSafeInteger(clientId) ||
		clientId <= 0 ||
		!userName?.trim()
	) {
		throw new Error(
			'Configure a JobDiva client ID and dedicated API username for this account.',
		);
	}
	const connection = { clientId, userName };
	const id = sessionKey(ctx.tenantId, connection, ctx.key);
	const session = await getJobDivaSession(id, connection, ctx.key);
	const config = configFor(base, session.authorization, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType
			? { responseType: options.responseType }
			: { requireJsonResponse: true }),
	};
	const send = () =>
		request<unknown>(config, requestOptions, {
			rateLimitConfig: {
				enabled: true,
				maxRetries: 0,
				initialRetryDelay: 1000,
				backoffMultiplier: 2,
				headerNames: { retryAfter: 'Retry-After' },
			},
		});
	try {
		try {
			return await send();
		} catch (error) {
			if (
				!(error instanceof ApiError) ||
				error.status !== 429 ||
				!options.readOnly ||
				error.retryAfter === undefined ||
				!Number.isFinite(error.retryAfter) ||
				error.retryAfter < 0 ||
				error.retryAfter > 60_000
			)
				throw error;
			await new Promise((resolve) => setTimeout(resolve, error.retryAfter));
			return await send();
		}
	} catch (error) {
		if (error instanceof ApiError) {
			if (error.status === 401) invalidateJobDivaSession(id, session);
			throw new ApiError(
				{ method: options.method, url: options.path },
				{
					url: base + options.path,
					ok: false,
					status: error.status,
					statusText: '',
					body: undefined,
				},
				`JobDiva request failed (HTTP ${error.status}).`,
				{ retryAfter: error.retryAfter },
			);
		}
		throw error;
	}
}
