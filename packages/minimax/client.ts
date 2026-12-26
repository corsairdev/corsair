import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

export class MinimaxAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'MinimaxAPIError';
	}
}

// Matches only corsair's "no DEK on this account" error
// (packages/corsair/core/auth/key-manager.ts: `No DEK found for account
// (tenant: "...", integration: "...")`). No dedicated error class exists for
// this state, so message matching is the only handle available; kept narrow on
// purpose so it can't accidentally swallow an unrelated failure.
const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Safely reads the stored API key from the account key manager.
 *
 * `ctx.keys.get_api_key()` throws (rather than returning null) when the
 * account has no DEK at all — a fully valid state for accounts that only ever
 * configure the key via plugin options and never touch the key manager, and
 * must resolve to "no stored key" rather than abort the call. Anything else
 * thrown (decryption failure, database error, ...) is a real operational
 * problem, not an absent key, and must propagate.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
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
 * The transport's own retry loop is disabled (`maxRetries: 0`) so the plugin's
 * error handlers are the single owner of retries (core drives them in
 * `core/endpoints/bind.ts`); this keeps a sustained 429 to one request per
 * handler attempt instead of stacking the transport's default retries on top.
 * Only 429 is treated as a rate limit: there is no 5xx retry handler, and
 * retrying a 503 would re-send non-idempotent generation requests that may
 * already have been accepted and billed.
 */
const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
	},
	isRateLimitError: (status) => status === 429,
};

export const MINIMAX_API_BASE = 'https://api.minimax.io';

/** Each platform has its own accounts and keys, and refuses a key of the other. */
export const MINIMAX_API_BASES = {
	global: MINIMAX_API_BASE,
	china: 'https://api.minimax.cn',
} as const;
export type MinimaxRegion = keyof typeof MINIMAX_API_BASES;

// Query values are flat scalars or shallow nested objects: the V2 task-list
// endpoints take `filter[...]` keys, which the shared transport expands from a
// nested object, while repeated keys are expressed as arrays.
export type MinimaxQueryValue =
	| string
	| number
	| boolean
	| undefined
	| readonly (string | number)[]
	| { readonly [key: string]: MinimaxQueryValue };

export type MinimaxRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	// Bodies are endpoint-specific JSON (already validated by the zod input
	// schemas before send), so the shared transport stays generic over a JSON
	// record instead of a closed per-endpoint union.
	body?: Record<string, unknown>;
	query?: Record<string, MinimaxQueryValue>;
	/** Multipart body, for the endpoints that take a file. */
	formData?: Record<string, string | File | undefined>;
	headers?: Record<string, string>;
	/** Return the bytes of a file instead of parsed JSON. */
	binary?: boolean;
	timeoutMs?: number;
};

/** What the transport returns for a `binary` request. */
export type MinimaxBinary = { bytes: Uint8Array; contentType: string | null };

// MiniMax answers many endpoints with HTTP 200 plus a non-zero
// `base_resp.status_code` (see the error-code reference). This envelope lets
// the client turn those into real errors without type assertions; only
// `base_resp` is inspected, the rest of the wire body stays unbounded.
const BaseRespEnvelopeSchema = z
	.object({
		base_resp: z
			.object({
				status_code: z.number(),
				status_msg: z.string().optional(),
			})
			.passthrough(),
	})
	.passthrough();

const BinarySchema = z.object({
	bytes: z.instanceof(Uint8Array),
	contentType: z.string().nullable(),
});

// By a hash of the key, so no key stays in memory here. A promise, so calls made
// together share one lookup.
const regions = new Map<string, Promise<MinimaxRegion | undefined>>();
const MAX_REGIONS = 1000;

// For each platform, so a lookup takes 10 seconds at most.
const LOOKUP_TIMEOUT_MS = 5_000;

/** 401, or the same answer in an HTTP 200 envelope: 1004 "not authorized" and 2049 "invalid API Key". */
const refusesKey = (error: Error): boolean =>
	error instanceof ApiError
		? error.status === 401
		: error instanceof MinimaxAPIError &&
			(error.code === '1004' || error.code === '2049');

// unknown: only the list itself matters here, not what a model looks like.
const ModelListSchema = z.object({ data: z.array(z.unknown()) });

/**
 * Nothing in a key says which platform it is from, so this asks with a free
 * read. China is asked only about a key that the global platform refuses, and
 * only a model list counts as a yes: no key, prompt or file goes there on a
 * guess. Undefined when the global platform gave no clear answer.
 */
async function findRegion(apiKey: string): Promise<MinimaxRegion | undefined> {
	const ask = async (region: MinimaxRegion): Promise<Error | undefined> => {
		try {
			ModelListSchema.parse(
				await requestMinimax('/v1/models', apiKey, {
					region,
					timeoutMs: LOOKUP_TIMEOUT_MS,
				}),
			);
			return undefined;
		} catch (error) {
			if (error instanceof Error) return error;
			throw error;
		}
	};
	const globalError = await ask('global');
	if (!globalError) return 'global';
	// An outage or a limit says nothing about the key.
	if (!refusesKey(globalError)) return undefined;
	const chinaError = await ask('china');
	if (!chinaError) return 'china';
	throw refusesKey(chinaError) ? globalError : chinaError;
}

/** Calls the API of the platform the key is from. */
export async function makeMinimaxRequest<T>(
	endpoint: string,
	apiKey?: string,
	options: MinimaxRequestOptions = {},
): Promise<T> {
	// An explicitly empty key means no credentials are configured. Every
	// MiniMax endpoint requires the key, so fail fast with Corsair's
	// missing-auth error instead of sending a request that the provider answers
	// with 401 / status_code 1004. The keyBuilder already throws
	// AuthMissingError when nothing is stored; this stays as a guard for
	// callers that pass an empty key directly.
	if (apiKey !== undefined && apiKey.length === 0) {
		throw new AuthMissingError('minimax', 'api_key');
	}
	if (apiKey === undefined) return requestMinimax<T>(endpoint, apiKey, options);

	const id = createHash('sha256').update(apiKey).digest('hex');
	let lookup = regions.get(id);
	if (!lookup) {
		if (regions.size >= MAX_REGIONS) regions.clear();
		lookup = findRegion(apiKey);
		regions.set(id, lookup);
	}
	const forget = () => {
		if (regions.get(id) === lookup) regions.delete(id);
	};

	let region: MinimaxRegion | undefined;
	try {
		region = await lookup;
	} finally {
		// Not known yet: this call goes to the global platform, the next one asks again.
		if (!region) forget();
	}
	try {
		return await requestMinimax<T>(endpoint, apiKey, { ...options, region });
	} catch (error) {
		// Look again next time, once the key is replaced or revoked.
		if (error instanceof Error && refusesKey(error)) forget();
		throw error;
	}
}

// unknown: the transport's body is only narrowed here. MiniMax answers a file
// request it refuses with HTTP 200 and a JSON envelope in place of the file.
function jsonOf(response: unknown): unknown {
	const file = BinarySchema.safeParse(response).data;
	if (!file?.contentType?.toLowerCase().includes('json')) return undefined;
	try {
		return JSON.parse(new TextDecoder().decode(file.bytes));
	} catch {
		return undefined;
	}
}

async function requestMinimax<T>(
	endpoint: string,
	apiKey: string | undefined,
	options: MinimaxRequestOptions & { region?: MinimaxRegion },
): Promise<T> {
	const { method = 'GET', body, query, formData, region = 'global' } = options;

	const config: OpenAPIConfig = {
		BASE: MINIMAX_API_BASES[region],
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// Video, music and audio generation are long-running requests that can
		// exceed the shared 20s default.
		TIMEOUT: options.timeoutMs ?? 60_000,
		HEADERS: {
			// fetch sets the multipart type itself, with its boundary.
			...(formData ? {} : { 'Content-Type': 'application/json' }),
			...options.headers,
			...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: body !== undefined ? body : undefined,
		formData,
		mediaType: formData ? undefined : 'application/json; charset=utf-8',
		query,
		...(options.binary ? { responseType: 'binary' as const } : {}),
	};

	try {
		const response = await request<T>(config, requestOptions, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});

		const envelope = BaseRespEnvelopeSchema.safeParse(
			options.binary ? jsonOf(response) : response,
		);
		if (envelope.success && envelope.data.base_resp.status_code !== 0) {
			const { status_code, status_msg } = envelope.data.base_resp;
			throw new MinimaxAPIError(
				status_msg ?? 'MiniMax request failed',
				String(status_code),
			);
		}

		return response;
	} catch (error) {
		// Rethrow transport errors (ApiError, MinimaxAPIError) untouched so
		// retry-after metadata survives for the plugin's error handlers.
		if (error instanceof Error) {
			throw error;
		}
		throw new MinimaxAPIError('Unknown error');
	}
}
