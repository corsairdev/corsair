import { createHash } from 'node:crypto';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

// The shared Singapore domain. Model Studio recommends a workspace domain,
// https://{WorkspaceId}.{region}.maas.aliyuncs.com, set with the baseUrl option.
export const DASHSCOPE_API_BASE = 'https://dashscope-intl.aliyuncs.com';

/**
 * The shared domains of the other regions. A key works only in its own region.
 * Tokyo and Frankfurt have no shared domain, so they need the baseUrl option.
 * https://www.alibabacloud.com/help/en/model-studio/base-url
 */
export const DASHSCOPE_OTHER_BASES = [
	'https://dashscope.aliyuncs.com', // Beijing
	'https://dashscope-us.aliyuncs.com', // Virginia
	'https://cn-hongkong.dashscope.aliyuncs.com', // Hong Kong
] as const;

// error-handlers.ts owns retries, so the client makes one attempt and only
// reads Retry-After into the error.
const DASHSCOPE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

export class AlibabaAPIError extends Error {
	readonly status?: number;
	/** DashScope error code, e.g. InvalidApiKey or Throttling.RateQuota. */
	readonly code?: string;
	readonly requestId?: string;
	readonly retryAfter?: number;
	// unknown: error bodies are { request_id, code, message } but proxies can answer with text.
	readonly body?: unknown;

	constructor(message: string, cause?: Error) {
		super(message, cause ? { cause } : undefined);
		this.name = 'AlibabaAPIError';
		if (cause instanceof ApiError) {
			this.status = cause.status;
			this.body = cause.body;
			this.retryAfter = cause.retryAfter;
			this.code = readString(cause.body, 'code');
			this.requestId = readString(cause.body, 'request_id');
		}
	}
}

// unknown: error body shape is not guaranteed.
function readString(body: unknown, key: string): string | undefined {
	if (body && typeof body === 'object' && key in body) {
		const value = (body as Record<string, unknown>)[key];
		return typeof value === 'string' ? value : undefined;
	}
	return undefined;
}

/** Accepts the origin with or without the /api/v1 suffix the console shows. */
export function normalizeBaseUrl(baseUrl: string | undefined): string {
	return (baseUrl ?? DASHSCOPE_API_BASE)
		.replace(/\/+$/, '')
		.replace(/\/api\/v1$/, '');
}

type DashScopeRequestOptions = {
	method?: 'GET' | 'POST';
	path?: Record<string, string>;
	body?: object;
	/** Video synthesis only accepts asynchronous calls. */
	async?: boolean;
	baseUrl?: string;
};

// By a hash of the key, so no key stays in memory here. A promise, so calls made
// together share one lookup.
const bases = new Map<string, Promise<string | undefined>>();
const MAX_BASES = 1000;
const LOOKUP_TIMEOUT_MS = 5_000;

// unknown: a caught value can be anything, so its type is checked before its status is read.
const refusesKey = (error: unknown): boolean =>
	error instanceof AlibabaAPIError && error.status === 401;

// unknown: only the list itself matters here, not what a model looks like.
const ModelListSchema = z.object({
	output: z.object({ models: z.array(z.unknown()) }),
});

/**
 * Nothing in a key says which region it is from, so this asks with a free read.
 * Other regions are asked only about a key that Singapore refuses, and only a
 * model list counts as a yes: no key or prompt goes to a region on a guess.
 * Undefined when Singapore gave no clear answer.
 */
async function findBase(apiKey: string): Promise<string | undefined> {
	const ask = async (baseUrl: string) => {
		try {
			ModelListSchema.parse(
				await requestDashScope('api/v1/models', apiKey, {
					baseUrl,
					query: { page_size: 1 },
					timeoutMs: LOOKUP_TIMEOUT_MS,
				}),
			);
			return { baseUrl, error: undefined };
		} catch (error) {
			return { baseUrl, error };
		}
	};
	const first = await ask(DASHSCOPE_API_BASE);
	if (!first.error) return first.baseUrl;
	// An outage or a limit says nothing about the key.
	if (!refusesKey(first.error)) return undefined;
	const others = await Promise.all(DASHSCOPE_OTHER_BASES.map(ask));
	const accepted = others.find(({ error }) => !error);
	if (accepted) return accepted.baseUrl;
	throw (others.find(({ error }) => !refusesKey(error)) ?? first).error;
}

/** Calls the region the key is from, or the baseUrl option when it is set. */
// unknown: callers parse the body with the endpoint's zod output schema.
export async function makeDashScopeRequest(
	path: string,
	apiKey: string,
	options: DashScopeRequestOptions = {},
): Promise<unknown> {
	if (options.baseUrl) return requestDashScope(path, apiKey, options);

	const id = createHash('sha256').update(apiKey).digest('hex');
	let lookup = bases.get(id);
	if (!lookup) {
		if (bases.size >= MAX_BASES) bases.clear();
		lookup = findBase(apiKey);
		bases.set(id, lookup);
	}
	const forget = () => {
		if (bases.get(id) === lookup) bases.delete(id);
	};

	let baseUrl: string | undefined;
	try {
		baseUrl = await lookup;
	} finally {
		// Not known yet: this call goes to Singapore, the next one asks again.
		if (!baseUrl) forget();
	}
	try {
		return await requestDashScope(path, apiKey, { ...options, baseUrl });
	} catch (error) {
		// Look again next time, once the key is replaced or revoked.
		if (refusesKey(error)) forget();
		throw error;
	}
}

async function requestDashScope(
	path: string,
	apiKey: string,
	options: DashScopeRequestOptions & {
		query?: Record<string, number>;
		timeoutMs?: number;
	},
): Promise<unknown> {
	const { method = 'GET', body } = options;

	const config: OpenAPIConfig = {
		BASE: normalizeBaseUrl(options.baseUrl),
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		...(options.timeoutMs ? { TIMEOUT: options.timeoutMs } : {}),
		HEADERS: {
			Accept: 'application/json',
			...(options.async ? { 'X-DashScope-Async': 'enable' } : {}),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		path: options.path,
		query: options.query,
		body,
		mediaType: body ? 'application/json; charset=utf-8' : undefined,
	};

	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: DASHSCOPE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			const code = readString(error.body, 'code');
			const message = readString(error.body, 'message');
			throw new AlibabaAPIError(
				code || message
					? `${error.status} ${[code, message].filter(Boolean).join(': ')}`
					: error.message,
				error,
			);
		}
		if (error instanceof Error) {
			throw new AlibabaAPIError(error.message, error);
		}
		throw new AlibabaAPIError('Unknown DashScope API error');
	}
}
