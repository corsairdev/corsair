import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * HelixDB HTTP API. https://docs.helix-db.com/database/helix-db/query-guides/http-api
 * Cloud and local servers share the query routes. The origin comes from plugin options
 * because each Cloud gateway has its own host.
 */
const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

export type HelixFlags = {
	warm?: boolean;
	require_writer?: boolean;
	await_durable?: boolean;
};

export async function helixRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	baseUrl: string | undefined;
	databaseId: string | undefined;
	query?: Record<string, string | undefined>;
	body?: Record<string, unknown>;
	flags?: HelixFlags;
}): Promise<T> {
	if (!args.key.trim()) throw new AuthMissingError('helixdb', 'api_key');
	const query = definedQuery(args.query);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: `Bearer ${args.key}`,
	};
	const databaseId = databaseHeader(args.databaseId);
	if (databaseId) headers['X-Helix-Database-Id'] = databaseId;
	applyFlags(headers, args.flags);
	const config: OpenAPIConfig = {
		BASE: helixOrigin(args.baseUrl),
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};
	const options: ApiRequestOptions =
		args.body === undefined
			? Object.keys(query).length === 0
				? { method: args.method, url: args.path }
				: { method: args.method, url: args.path, query }
			: Object.keys(query).length === 0
				? {
						method: args.method,
						url: args.path,
						body: args.body,
						mediaType: 'application/json',
					}
				: {
						method: args.method,
						url: args.path,
						query,
						body: args.body,
						mediaType: 'application/json',
					};
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error);
		throw error;
	}
}

export function helixOrigin(baseUrl: string | undefined): string {
	if (!baseUrl?.trim()) {
		throw new Error(
			'helixdb: set baseUrl to the Helix Cloud gateway or local server origin',
		);
	}
	let url: URL;
	try {
		url = new URL(baseUrl.trim());
	} catch {
		throw new Error('helixdb: invalid baseUrl');
	}
	if (url.username || url.password) {
		throw new Error('helixdb: baseUrl must not include credentials');
	}
	const loopback = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
	if (url.protocol === 'http:' && !loopback) {
		throw new Error('helixdb: baseUrl must be https, or http on localhost');
	}
	if (url.protocol !== 'https:' && url.protocol !== 'http:') {
		throw new Error('helixdb: invalid baseUrl');
	}
	return url.origin;
}

export function databaseHeader(id: string | undefined): string | undefined {
	if (id === undefined || id.trim() === '') return undefined;
	if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,128}$/.test(id)) {
		throw new Error('helixdb: invalid databaseId');
	}
	return id;
}

function applyFlags(
	headers: Record<string, string>,
	flags: HelixFlags | undefined,
) {
	if (!flags) return;
	if (flags.warm !== undefined) headers['X-Helix-Warm'] = String(flags.warm);
	if (flags.require_writer !== undefined) {
		headers['X-Helix-Require-Writer'] = String(flags.require_writer);
	}
	if (flags.await_durable !== undefined) {
		headers['X-Helix-Await-Durable'] = String(flags.await_durable);
	}
}

function definedQuery(
	query: Record<string, string | undefined> | undefined,
): Record<string, string> {
	if (!query) return {};
	return Object.fromEntries(
		Object.entries(query).filter(
			(entry): entry is [string, string] => entry[1] !== undefined,
		),
	);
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
		`HelixDB HTTP ${error.status}`,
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
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message))
			return undefined;
		throw error;
	}
}

export function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

export function defined(
	input: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
}

export function projectObject(body: unknown): Record<string, unknown> {
	return record(body) ?? {};
}

export function projectCypher(body: unknown): {
	columns: string[];
	rows: unknown[][];
} {
	const root = record(body) ?? {};
	const columns = Array.isArray(root.columns)
		? root.columns.filter((cell): cell is string => typeof cell === 'string')
		: [];
	const rows = Array.isArray(root.rows)
		? root.rows.filter((row): row is unknown[] => Array.isArray(row))
		: [];
	return { columns, rows };
}

export function projectHealth(): { ok: true } {
	return { ok: true };
}
