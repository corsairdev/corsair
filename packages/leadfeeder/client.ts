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

const ACCOUNT_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

function clean(
	query: Record<string, string | undefined> | undefined,
): Record<string, string> {
	return Object.fromEntries(
		Object.entries(query ?? {}).filter(
			(entry): entry is [string, string] => entry[1] !== undefined,
		),
	);
}

export async function leadfeederRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	base: string;
	query?: Record<string, string | undefined>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\u0000-\u001f\u007f]/.test(args.key)) {
		throw new AuthMissingError('leadfeeder', 'api_key');
	}
	const query = clean(args.query);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'X-Api-Key': args.key,
	};
	const config: OpenAPIConfig = {
		BASE: args.base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};
	const hasQuery = Object.keys(query).length > 0;
	const hasBody = args.body !== undefined;
	const options: ApiRequestOptions = hasBody
		? hasQuery
			? {
					method: args.method,
					url: args.path,
					body: args.body,
					mediaType: 'application/json',
					query,
				}
			: {
					method: args.method,
					url: args.path,
					body: args.body,
					mediaType: 'application/json',
				}
		: hasQuery
			? { method: args.method, url: args.path, query }
			: { method: args.method, url: args.path };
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
		`Leadfeeder HTTP ${error.status}`,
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

function collect(body: unknown): Record<string, unknown>[] {
	const row = record(body);
	if (!row) return [];
	const data = row.data ?? row;
	const list = Array.isArray(data) ? data : [data];
	return list.flatMap((item) => {
		const one = record(item);
		if (!one) return [];
		const attrs = record(one.attributes) ?? {};
		return [{ ...attrs, ...(one.id === undefined ? {} : { id: one.id }) }];
	});
}

export function accountId(value: string): string {
	if (!ACCOUNT_ID.test(value))
		throw new Error('leadfeeder: invalid account_id');
	return value;
}

export function day(value: string, label: string): string {
	if (!DAY.test(value)) throw new Error(`leadfeeder: invalid ${label}`);
	return value;
}

export function ipAddress(value: string): string {
	if (ipv4(value) || ipv6(value)) return value;
	throw new Error('leadfeeder: invalid ip');
}

function ipv4(value: string): boolean {
	const parts = value.split('.');
	if (parts.length !== 4) return false;
	return parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
}

function ipv6(value: string): boolean {
	if (value.length > 45 || value.includes('[') || value.includes('/')) {
		return false;
	}
	return /^[0-9a-fA-F:]+$/.test(value) && value.includes(':');
}

export function projectAccounts(body: unknown): {
	accounts: { id?: string; name?: string }[];
} {
	return {
		accounts: collect(body).map((row) => ({
			...(str(row.id) ? { id: str(row.id) } : {}),
			...(str(row.name) ? { name: str(row.name) } : {}),
		})),
	};
}

export function projectVisits(body: unknown): {
	visits: { id?: string; started_at?: string }[];
} {
	return {
		visits: collect(body).map((row) => ({
			...(str(row.id) ? { id: str(row.id) } : {}),
			...(str(row.started_at) ? { started_at: str(row.started_at) } : {}),
		})),
	};
}

export function projectFeeds(body: unknown): {
	feeds: { id?: string; name?: string }[];
} {
	return {
		feeds: collect(body).map((row) => ({
			...(str(row.id) ? { id: str(row.id) } : {}),
			...(str(row.name) ? { name: str(row.name) } : {}),
		})),
	};
}

function hostOf(value: unknown): string | undefined {
	const url = str(value);
	if (!url) return undefined;
	try {
		return new URL(url).hostname.replace(/^www\./, '') || undefined;
	} catch {
		return undefined;
	}
}

export function projectCompany(body: unknown): {
	company?: string;
	domain?: string;
} {
	const row = record(body);
	const related = record(
		record(record(record(row?.data)?.relationships)?.company)?.attributes,
	);
	const nested = related ?? record(row?.company) ?? collect(body)[0];
	const company = str(nested?.name) ?? str(nested?.company_name);
	const domain =
		str(nested?.domain) ?? str(nested?.website) ?? hostOf(nested?.url);
	return {
		...(company ? { company } : {}),
		...(domain ? { domain } : {}),
	};
}

export function projectTracker(body: unknown): {
	script?: string;
	status?: string;
} {
	const row = collect(body)[0];
	const script =
		str(record(row?.script)?.html) ??
		str(row?.script) ??
		str(row?.html) ??
		str(row?.snippet);
	return {
		...(script ? { script } : {}),
		...(str(row?.status) ? { status: str(row?.status) } : {}),
	};
}
