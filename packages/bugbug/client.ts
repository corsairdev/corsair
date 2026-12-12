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

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function bugbugId(value: string, label: string): string {
	const id = value.trim().toLowerCase();
	if (!UUID.test(id)) throw new Error(`${label} is invalid`);
	return id;
}

export async function bugbugRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\u0000-\u001f\u007f"]/.test(args.key)) {
		throw new AuthMissingError('bugbug', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: 'https://api.bugbug.io',
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Token ${args.key}`,
		},
	};
	const options: ApiRequestOptions = args.body
		? {
				method: args.method,
				url: args.path,
				body: args.body,
				mediaType: 'application/json',
			}
		: { method: args.method, url: args.path };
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
	const url = (error.request.url.split('?')[0] ?? '').split(key).join('');
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`BugBug HTTP ${error.status}`,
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
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function num(value: unknown): number | undefined {
	return typeof value === 'number' && Number.isFinite(value)
		? value
		: undefined;
}

export function projectNamed(body: unknown): {
	items: { id?: string; name?: string }[];
} {
	const rows = record(body)?.results;
	const list = Array.isArray(rows) ? rows : [];
	return {
		items: list.flatMap((item) => {
			const row = record(item);
			if (!row) return [];
			return [
				{
					...(str(row.id) ? { id: str(row.id) } : {}),
					...(str(row.name) ? { name: str(row.name) } : {}),
				},
			];
		}),
	};
}

export function projectRun(body: unknown): {
	id?: string;
	status?: string;
	finished_steps?: number;
	total_steps?: number;
} {
	const row = record(body);
	return {
		...(str(row?.id) ? { id: str(row?.id) } : {}),
		...(str(row?.status) ? { status: str(row?.status) } : {}),
		...(num(row?.finishedSteps) !== undefined
			? { finished_steps: num(row?.finishedSteps) }
			: {}),
		...(num(row?.totalSteps) !== undefined
			? { total_steps: num(row?.totalSteps) }
			: {}),
	};
}
