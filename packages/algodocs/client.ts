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

export async function algodocsRequest<T>(args: {
	method: 'GET';
	path: string;
	key: string;
	base: string;
}): Promise<T> {
	if (!args.key.trim() || /[\u0000-\u001f\u007f]/.test(args.key)) {
		throw new AuthMissingError('algodocs', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: args.base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'x-api-key': args.key,
		},
	};
	const options: ApiRequestOptions = { method: args.method, url: args.path };
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error);
		throw error;
	}
}

function withoutSecrets(error: ApiError): ApiError {
	const url = error.request.url.split('?')[0] ?? '';
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`Algodocs HTTP ${error.status}`,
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

function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

function str(value: unknown): string | undefined {
	if (typeof value === 'string' && value.length > 0) return value;
	if (typeof value === 'number') return String(value);
	return undefined;
}

function list(body: unknown): Record<string, unknown>[] {
	const rows = Array.isArray(body) ? body : [];
	return rows.flatMap((item) => {
		const row = record(item);
		return row ? [row] : [];
	});
}

export function projectUser(body: unknown): {
	full_name?: string;
	email?: string;
} {
	const row = record(body);
	return {
		...(str(row?.fullName) ? { full_name: str(row?.fullName) } : {}),
		...(str(row?.email) ? { email: str(row?.email) } : {}),
	};
}

export function projectNamed(body: unknown): {
	items: { id?: string; name?: string }[];
} {
	return {
		items: list(body).map((row) => ({
			...(str(row.id) ? { id: str(row.id) } : {}),
			...(str(row.name) ? { name: str(row.name) } : {}),
		})),
	};
}

export function projectFolders(body: unknown): {
	folders: { id?: string; name?: string; parent_id?: string | null }[];
} {
	return {
		folders: list(body).map((row) => ({
			...(str(row.id) ? { id: str(row.id) } : {}),
			...(str(row.name) ? { name: str(row.name) } : {}),
			...(row.parentId === null
				? { parent_id: null }
				: str(row.parentId)
					? { parent_id: str(row.parentId) }
					: {}),
		})),
	};
}
