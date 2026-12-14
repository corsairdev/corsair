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

const ID = /^[A-Za-z0-9_-]{1,80}$/;
const FIELD_TYPE = /^[A-Z0-9_]{3,32}$/;

export function softrId(value: string, label: string): string {
	const id = value.trim();
	if (!ID.test(id)) throw new Error(`${label} is invalid`);
	return id;
}

export function softrName(value: string): string {
	const name = value.trim();
	if (!name || name.length > 120 || /[\u0000\r\n]/.test(name)) {
		throw new Error('name is invalid');
	}
	return name;
}

export function softrDescription(
	value: string | undefined,
): string | undefined {
	if (value === undefined) return undefined;
	const description = value.trim();
	if (description.length > 500 || /[\u0000]/.test(description)) {
		throw new Error('description is invalid');
	}
	return description;
}

export function softrFieldType(value: string): string {
	const type = value.trim();
	if (!FIELD_TYPE.test(type)) throw new Error('type is invalid');
	return type;
}

export function softrQuery(value: string): string {
	const query = value.trim();
	if (!query || query.length > 120 || /[\u0000\r\n]/.test(query)) {
		throw new Error('query is invalid');
	}
	return query;
}

export function softrLimit(value: number | undefined): number {
	const limit = value ?? 10;
	if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
		throw new Error('limit is invalid');
	}
	return limit;
}

export function softrOffset(value: number | undefined): number {
	const offset = value ?? 0;
	if (!Number.isSafeInteger(offset) || offset < 0) {
		throw new Error('offset is invalid');
	}
	return offset;
}

export type SoftrField = {
	key: string;
	value: string | number | boolean;
};

export function softrFields(
	entries: SoftrField[],
): Record<string, SoftrField['value']> {
	if (entries.length < 1 || entries.length > 20) {
		throw new Error('fields are invalid');
	}
	const fields: Record<string, SoftrField['value']> = {};
	for (const entry of entries) {
		const key = entry.key.trim();
		if (!ID.test(key) || key in fields) throw new Error('fields are invalid');
		if (typeof entry.value === 'string') {
			if (entry.value.length > 500 || /[\u0000]/.test(entry.value)) {
				throw new Error('fields are invalid');
			}
			fields[key] = entry.value;
		} else if (typeof entry.value === 'number') {
			if (!Number.isFinite(entry.value)) throw new Error('fields are invalid');
			fields[key] = entry.value;
		} else if (typeof entry.value === 'boolean') {
			fields[key] = entry.value;
		} else {
			throw new Error('fields are invalid');
		}
	}
	return fields;
}

export async function softrRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	key: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('softr', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: 'https://tables-api.softr.io/api/v1',
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Softr-Api-Key': args.key,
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
		`Softr HTTP ${error.status}`,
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

function text(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim() ? value : undefined;
}

function count(value: unknown): number | undefined {
	return typeof value === 'number' && Number.isFinite(value)
		? value
		: undefined;
}

function invalidResponse(): never {
	throw new Error('Softr response is invalid');
}

function rows(body: unknown): Record<string, unknown>[] {
	const data = record(body)?.data;
	if (Array.isArray(data)) {
		return data.map((item) => record(item) ?? invalidResponse());
	}
	return [record(data) ?? invalidResponse()];
}

export function projectDatabases(body: unknown): {
	databases: { id?: string; name?: string; tables_count?: number }[];
} {
	return {
		databases: rows(body).map((row) => ({
			id: text(row.id),
			name: text(row.name),
			tables_count: count(row.tablesCount),
		})),
	};
}

export function projectTables(body: unknown): {
	tables: { id?: string; name?: string }[];
} {
	return {
		tables: rows(body).map((row) => ({
			id: text(row.id),
			name: text(row.name),
		})),
	};
}

export function projectFields(body: unknown): {
	fields: { id?: string; name?: string; type?: string }[];
} {
	return {
		fields: rows(body).map((row) => ({
			id: text(row.id),
			name: text(row.name),
			type: text(row.type),
		})),
	};
}

export function projectViews(body: unknown): {
	views: { id?: string; name?: string }[];
} {
	return {
		views: rows(body).map((row) => ({
			id: text(row.id),
			name: text(row.name),
		})),
	};
}

export function projectRecords(
	body: unknown,
	secret: string,
): {
	records: { id?: string; fields: { key: string; value: string }[] }[];
	total?: number;
} {
	return {
		records: rows(body).map((row) => ({
			id: text(row.id),
			fields: scalarFields(row.fields, secret),
		})),
		total: count(record(record(body)?.metadata)?.total),
	};
}

function scalarFields(
	value: unknown,
	secret: string,
): { key: string; value: string }[] {
	const source = record(value);
	if (!source) return [];
	const fields: { key: string; value: string }[] = [];
	for (const [key, raw] of Object.entries(source)) {
		if (fields.length >= 12) break;
		if (
			typeof raw !== 'string' &&
			typeof raw !== 'number' &&
			typeof raw !== 'boolean'
		) {
			continue;
		}
		const shown = String(raw);
		if (secret && shown.includes(secret)) continue;
		fields.push({ key, value: shown.slice(0, 120) });
	}
	return fields;
}
