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

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MIME = /^[a-z0-9.+-]+\/[a-z0-9.+-]+$/;

export function planlyId(value: string, label = 'id'): string {
	const id = value.trim();
	if (!ID.test(id)) throw new Error(`${label} is invalid`);
	return id;
}

export function planlyIds(values: string[]): string[] {
	if (values.length < 1 || values.length > 20)
		throw new Error('ids are invalid');
	return values.map((value) => planlyId(value));
}

export function planlyName(value: string): string {
	const name = value.trim();
	if (!name || name.length > 80 || /[\r\n]/.test(name)) {
		throw new Error('name is invalid');
	}
	return name;
}

export function planlyHttpsUrl(value: string): string {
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

export function planlyPageSize(value: number | undefined): number | undefined {
	if (value === undefined) return undefined;
	if (!Number.isInteger(value) || value < 1 || value > 50) {
		throw new Error('page_size is invalid');
	}
	return value;
}

export async function planlyRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	query?: Record<string, string>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('planly', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: 'https://app.planly.com',
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${args.key}`,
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
		const body = await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
		assertOk(body);
		return body;
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error, args.key);
		throw error;
	}
}

function assertOk(body: unknown) {
	if (!body || typeof body !== 'object' || Array.isArray(body)) return;
	const error = (body as { error?: unknown }).error;
	if (error !== null && error !== undefined) {
		throw new Error('Planly request failed');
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
		`Planly HTTP ${error.status}`,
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

function rowsOf(body: unknown): unknown[] {
	if (Array.isArray(body)) return body;
	const root = record(body);
	const data = root?.data;
	if (Array.isArray(data)) return data;
	const wrapped = record(data);
	if (Array.isArray(wrapped?.rows)) return wrapped.rows;
	return [];
}

export function projectIdName(
	body: unknown,
	extra?: (row: Record<string, unknown>) => Record<string, unknown>,
): { items: Record<string, unknown>[] } {
	return {
		items: rowsOf(body).flatMap((item) => {
			const row = record(item);
			if (!row || typeof row.id !== 'string') return [];
			return [{ id: row.id, ...(extra ? extra(row) : {}) }];
		}),
	};
}

export function projectCredits(body: unknown): { credits?: number } {
	const data = record(body)?.data;
	return typeof data === 'number' ? { credits: data } : {};
}

export function projectTexts(body: unknown): { texts: string[] } {
	const choices = record(record(body)?.data)?.choices;
	if (!Array.isArray(choices)) return { texts: [] };
	return {
		texts: choices.flatMap((item) => {
			const text = record(item)?.text;
			return typeof text === 'string' ? [text] : [];
		}),
	};
}

export function projectMediaId(body: unknown): { media_id?: string } {
	const root = record(body);
	const data = record(root?.data) ?? root;
	const id = data?.mediaId ?? data?.id;
	return typeof id === 'string' ? { media_id: id } : {};
}

export function projectTeamId(body: unknown): { team_id?: string } {
	const id = record(record(body)?.data)?.teamId;
	return typeof id === 'string' ? { team_id: id } : {};
}

export function projectTeam(body: unknown): {
	id?: string;
	name?: string;
	role?: number;
} {
	const root = record(body);
	const row = record(root?.data) ?? root;
	if (!row) return {};
	return {
		...(typeof row.id === 'string' ? { id: row.id } : {}),
		...(typeof row.name === 'string' ? { name: row.name } : {}),
		...(typeof row.role === 'number' ? { role: row.role } : {}),
	};
}

export function projectUsers(body: unknown): {
	users: { id: string; name?: string; role?: number }[];
} {
	return {
		users: rowsOf(body).flatMap((item) => {
			const row = record(item);
			if (!row || typeof row.id !== 'string') return [];
			return [
				{
					id: row.id,
					...(typeof row.fullname === 'string' ? { name: row.fullname } : {}),
					...(typeof row.role === 'number' ? { role: row.role } : {}),
				},
			];
		}),
	};
}
