import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Langbase API. https://langbase.com/docs/api-reference */
export const LANGBASE_BASE = 'https://api.langbase.com';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

const ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,128}$/;

export function pathId(value: string, label: string): string {
	if (!ID.test(value)) throw new Error(`langbase: invalid ${label}`);
	return encodeURIComponent(value);
}

export async function langbaseRequest<T>(args: {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	key: string;
	query?: Record<string, string | number | undefined>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim()) throw new AuthMissingError('langbase', 'api_key');
	const query = definedQuery(args.query);
	const config: OpenAPIConfig = {
		BASE: LANGBASE_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${args.key}`,
		},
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

function definedQuery(
	query: Record<string, string | number | undefined> | undefined,
): Record<string, string | number> {
	if (!query) return {};
	return Object.fromEntries(
		Object.entries(query).filter(
			(entry): entry is [string, string | number] => entry[1] !== undefined,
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
		`Langbase HTTP ${error.status}`,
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

function str(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function num(value: unknown): number | undefined {
	return typeof value === 'number' ? value : undefined;
}

export function rows(body: unknown, key: string): unknown[] {
	if (Array.isArray(body)) return body;
	const root = record(body);
	if (!root) return [];
	if (Array.isArray(root[key])) return root[key];
	if (Array.isArray(root.data)) return root.data;
	return [];
}

function stringMap(value: unknown): Record<string, string> {
	const root = record(value);
	if (!root) return {};
	const out: Record<string, string> = {};
	for (const [key, item] of Object.entries(root)) {
		if (typeof item === 'string') out[key] = item;
	}
	return out;
}

export function projectHealth(): { ok: true } {
	return { ok: true };
}

export function projectModels(body: unknown): { models: string[] } {
	const models = rows(body, 'models').flatMap((item) => {
		if (typeof item === 'string') return [item];
		const id = str(record(item)?.id);
		return id ? [id] : [];
	});
	return { models };
}

export function projectPipe(body: unknown): {
	name?: string;
	description?: string;
	status?: string;
	model?: string;
} {
	const root = record(body) ?? {};
	return defined({
		name: str(root.name),
		description: str(root.description),
		status: str(root.status),
		model: str(root.model),
	}) as {
		name?: string;
		description?: string;
		status?: string;
		model?: string;
	};
}

export function projectPipes(body: unknown): {
	pipes: ReturnType<typeof projectPipe>[];
} {
	return { pipes: rows(body, 'pipes').map((row) => projectPipe(row)) };
}

export function projectMemory(body: unknown): {
	name?: string;
	description?: string;
	owner_login?: string;
} {
	const root = record(body) ?? {};
	return defined({
		name: str(root.name),
		description: str(root.description),
		owner_login: str(root.owner_login),
	}) as { name?: string; description?: string; owner_login?: string };
}

export function projectMemories(body: unknown): {
	memories: ReturnType<typeof projectMemory>[];
} {
	return { memories: rows(body, 'memories').map((row) => projectMemory(row)) };
}

export function projectDocuments(body: unknown): {
	documents: { name?: string; status?: string }[];
} {
	const documents = rows(body, 'documents').flatMap((row) => {
		const item = record(row);
		if (!item) return [];
		return [defined({ name: str(item.name), status: str(item.status) })] as {
			name?: string;
			status?: string;
		}[];
	});
	return { documents };
}

export function projectThread(body: unknown): {
	id?: string;
	created_at?: number;
	metadata: Record<string, string>;
} {
	const root = record(body) ?? {};
	return {
		...defined({ id: str(root.id), created_at: num(root.created_at) }),
		metadata: stringMap(root.metadata),
	};
}

export function projectSuccess(body: unknown): { success: boolean } {
	const root = record(body);
	if (typeof root?.success === 'boolean') return { success: root.success };
	return { success: true };
}

export function projectMessages(body: unknown): {
	messages: { id?: string; role?: string; content?: string }[];
} {
	const listed = rows(body, 'messages');
	const source =
		listed.length > 0
			? listed
			: record(body)?.content !== undefined || record(body)?.role !== undefined
				? [body]
				: [];
	const messages = source.flatMap((row) => {
		const item = record(row);
		if (!item) return [];
		return [
			defined({
				id: str(item.id),
				role: str(item.role),
				content: str(item.content),
			}) as { id?: string; role?: string; content?: string },
		];
	});
	return { messages };
}

export function projectChunks(body: unknown): { chunks: string[] } {
	const chunks = rows(body, 'chunks').flatMap((item) => {
		if (typeof item === 'string') return [item];
		const text = str(record(item)?.text) ?? str(record(item)?.content);
		return text ? [text] : [];
	});
	return { chunks };
}

export function projectTraces(body: unknown): { traces: { id?: string }[] } {
	const traces = rows(body, 'traces').flatMap((row) => {
		const item = record(row);
		if (!item) return [];
		return [{ id: str(item.id) }];
	});
	return { traces };
}
