import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

const GROUP_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,64}$/;
const PATH_KEY = /^[A-Za-z0-9_-]{8,200}$/;

export async function pushRequest<T>(args: {
	method: 'POST' | 'DELETE';
	path: string;
	key: string;
	base: string;
	body?: Record<string, unknown>;
	header?: boolean;
}): Promise<T> {
	if (!args.key.trim() || /[\u0000-\u001f\u007f]/.test(args.key)) {
		throw new AuthMissingError('pushbytechulus', 'api_key');
	}
	const headers: Record<string, string> = { Accept: 'application/json' };
	if (args.header !== false) headers['x-api-key'] = args.key;
	const config: OpenAPIConfig = {
		BASE: args.base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};
	const options: ApiRequestOptions =
		args.body === undefined
			? { method: args.method, url: args.path }
			: {
					method: args.method,
					url: args.path,
					body: args.body,
					mediaType: 'application/json',
				};
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error, args.key);
		throw error;
	}
}

function withoutSecrets(error: ApiError, key: string): ApiError {
	let url = error.request.url.split('?')[0] ?? '';
	if (key) url = url.split(key).join('');
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`Push by Techulus HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const NO_DEK_ERROR_PATTERN = /no dek found/i;

export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

export function groupId(value: string): string {
	if (!GROUP_ID.test(value))
		throw new Error('pushbytechulus: invalid group_id');
	return value;
}

export function pathKey(value: string): string {
	if (!PATH_KEY.test(value)) {
		throw new Error('pushbytechulus: key cannot be placed in a url');
	}
	return value;
}

export function ok(): { ok: true } {
	return { ok: true };
}
