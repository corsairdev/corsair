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

const ID = /^\d{1,12}$/;

export type DpdCredentials = { username: string; password: string };

export function dpdCredentials(key: string): DpdCredentials {
	const splitAt = key.indexOf(':');
	const username = splitAt > 0 ? key.slice(0, splitAt).trim() : '';
	const password = splitAt > 0 ? key.slice(splitAt + 1) : '';
	if (
		!username ||
		!password.trim() ||
		username.length > 120 ||
		password.length > 200 ||
		/[\r\n:]/.test(username) ||
		/[\r\n]/.test(password)
	) {
		throw new AuthMissingError('getdpd', 'api_key');
	}
	return { username, password };
}

export function dpdId(value: string, label: string): string {
	const id = value.trim();
	if (!ID.test(id) || id === '0') throw new Error(`${label} is invalid`);
	return id;
}

export function dpdPage(value: number | undefined): number | undefined {
	if (value === undefined) return undefined;
	if (!Number.isSafeInteger(value) || value < 1) {
		throw new Error('page is invalid');
	}
	return value;
}

export function dpdEmailPrefix(value: string | undefined): string | undefined {
	if (value === undefined) return undefined;
	const email = value.trim();
	if (!email || email.length > 120 || /[\u0000\r\n]/.test(email)) {
		throw new Error('email is invalid');
	}
	return email;
}

export function dpdForm(fields: { key: string; value: string }[]): string {
	if (fields.length < 1 || fields.length > 1000) {
		throw new Error('fields are invalid');
	}
	const params = new URLSearchParams();
	const seen = new Set<string>();
	for (const field of fields) {
		const key = field.key.trim();
		if (!/^[A-Za-z0-9_]{1,40}$/.test(key) || seen.has(key)) {
			throw new Error('fields are invalid');
		}
		if (field.value.length > 5000 || /\u0000/.test(field.value)) {
			throw new Error('fields are invalid');
		}
		seen.add(key);
		params.append(key, field.value);
	}
	if (!seen.has('verify_sign')) throw new Error('verify_sign is invalid');
	return params.toString();
}

export async function dpdRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	query?: Record<string, unknown>;
	body?: string;
	mediaType?: string;
	emptyOnNotFound?: boolean;
}): Promise<T> {
	const credentials = dpdCredentials(args.key);
	const config: OpenAPIConfig = {
		BASE: 'https://api.getdpd.com/v2',
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		USERNAME: credentials.username,
		PASSWORD: credentials.password,
		HEADERS: { Accept: 'application/json' },
	};
	const options: ApiRequestOptions = args.body
		? {
				method: args.method,
				url: args.path,
				query: args.query,
				body: args.body,
				mediaType: args.mediaType ?? 'application/x-www-form-urlencoded',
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
		if (
			args.emptyOnNotFound &&
			error instanceof ApiError &&
			error.status === 404
		) {
			return [] as T;
		}
		if (error instanceof ApiError) throw withoutSecrets(error, args.key);
		throw error;
	}
}

function withoutSecrets(error: ApiError, key: string): ApiError {
	const credentials = dpdCredentials(key);
	const url = (error.request.url.split('?')[0] ?? '')
		.split(credentials.password)
		.join('')
		.split(credentials.username)
		.join('');
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`DPD HTTP ${error.status}`,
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

function invalidResponse(): never {
	throw new Error('DPD response is invalid');
}

// List operations return arrays; only storefronts.get returns one object.
function rows(body: unknown, single = false): Record<string, unknown>[] {
	if (single) return [record(body) ?? invalidResponse()];
	if (!Array.isArray(body)) invalidResponse();
	return body.map((item) => record(item) ?? invalidResponse());
}

// Missing or null fields stay undefined; a present field of the wrong type
// means the response is malformed.
function text(value: unknown): string | undefined {
	if (value === undefined || value === null) return undefined;
	if (typeof value !== 'string') invalidResponse();
	return value.trim() ? value : undefined;
}

function idOf(value: unknown): string | undefined {
	if (typeof value === 'number') {
		return Number.isInteger(value) ? String(value) : invalidResponse();
	}
	return text(value);
}

export function projectStorefronts(
	body: unknown,
	single = false,
): {
	storefronts: {
		id?: string;
		name?: string;
		type?: string;
		currency?: string;
	}[];
} {
	return {
		storefronts: rows(body, single).map((row) => ({
			id: idOf(row.id),
			name: text(row.name),
			type: text(row.type),
			currency: text(row.currency),
		})),
	};
}

export function projectCustomers(body: unknown): {
	customers: { id?: string }[];
} {
	return { customers: rows(body).map((row) => ({ id: idOf(row.id) })) };
}

export function projectPurchases(body: unknown): {
	purchases: { id?: string; status?: string }[];
} {
	return {
		purchases: rows(body).map((row) => ({
			id: idOf(row.id),
			status: text(row.status),
		})),
	};
}

export function projectSubscribers(body: unknown): {
	subscribers: { id?: string; status?: string }[];
} {
	return {
		subscribers: rows(body).map((row) => ({
			id: idOf(row.id),
			status: text(
				row.subscription === undefined || row.subscription === null
					? undefined
					: (record(row.subscription) ?? invalidResponse()).status,
			),
		})),
	};
}

export function projectPlain(body: unknown): { status?: string } {
	const status =
		typeof body === 'string' ? body.trim() : text(record(body)?.status);
	if (!status || status.length > 20 || /[^A-Za-z_]/.test(status)) {
		invalidResponse();
	}
	return { status };
}
