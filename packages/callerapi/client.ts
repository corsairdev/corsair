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

const PHONE = /^[+]?\d{8,15}$/;

export function callerPhone(value: string): string {
	const phone = value.trim();
	if (!PHONE.test(phone)) throw new Error('phone is invalid');
	return phone;
}

export function callerHttpsUrl(value: string): string {
	let url: URL;
	try {
		url = new URL(value.trim());
	} catch {
		throw new Error('url is invalid');
	}
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		!url.hostname
	) {
		throw new Error('url is invalid');
	}
	return url.toString();
}

export async function callerRequest<T>(args: {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	key: string;
	query?: Record<string, string>;
	body?: Record<string, string>;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('callerapi', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: 'https://api.callerapi.com',
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'x-auth': args.key,
		},
	};
	const options: ApiRequestOptions = args.body
		? {
				method: args.method,
				url: args.path,
				query: args.query,
				body: args.body,
				mediaType: 'application/json',
			}
		: {
				method: args.method,
				url: args.path,
				query: args.query,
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
	const url = (error.request.url.split('?')[0] ?? '')
		.split(key)
		.join('')
		// The looked-up phone number is customer data; keep it out of errors.
		.replace(/\/api\/lookup\/[^/]+/, '/api/lookup/{phone}');
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`CallerAPI HTTP ${error.status}`,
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

function malformed(): Error {
	return new Error('CallerAPI returned an unexpected response');
}

/** Every documented success body is a JSON object with `status: "success"`. */
export function successBody(body: unknown): Record<string, unknown> {
	const root = record(body);
	if (!root || root.status !== 'success') throw malformed();
	return root;
}

function optional(
	row: Record<string, unknown>,
	field: string,
	type: 'string' | 'boolean' | 'number',
): void {
	const value = row[field];
	if (value !== undefined && value !== null && typeof value !== type) {
		throw malformed();
	}
}

export function projectLookup(body: unknown): {
	entity_type?: string;
	is_spam?: boolean;
	reputation?: string;
	spam_score?: number;
	business_name?: string;
} {
	const data = record(successBody(body).data);
	if (!data) throw malformed();
	optional(data, 'entity_type', 'string');
	optional(data, 'is_spam', 'boolean');
	optional(data, 'reputation', 'string');
	optional(data, 'spam_score', 'number');
	const business = record(data.business_info);
	const name = business?.business_name;
	return {
		...(typeof data.entity_type === 'string'
			? { entity_type: data.entity_type }
			: {}),
		...(typeof data.is_spam === 'boolean' ? { is_spam: data.is_spam } : {}),
		...(typeof data.reputation === 'string'
			? { reputation: data.reputation }
			: {}),
		...(typeof data.spam_score === 'number'
			? { spam_score: data.spam_score }
			: {}),
		...(typeof name === 'string' ? { business_name: name } : {}),
	};
}

export function projectAccount(body: unknown): {
	email?: string;
	status?: string;
} {
	const row = successBody(body);
	optional(row, 'email', 'string');
	return {
		...(typeof row.email === 'string' ? { email: row.email } : {}),
		...(typeof row.status === 'string' ? { status: row.status } : {}),
	};
}

export function projectSubscriptions(body: unknown): {
	subscriptions: { id: string; active?: boolean }[];
} {
	const rows = successBody(body).data;
	if (!Array.isArray(rows)) throw malformed();
	return {
		subscriptions: rows.flatMap((item) => {
			const row = record(item);
			if (!row || typeof row.id !== 'string') throw malformed();
			optional(row, 'active', 'boolean');
			return [
				{
					id: row.id,
					...(typeof row.active === 'boolean' ? { active: row.active } : {}),
				},
			];
		}),
	};
}
