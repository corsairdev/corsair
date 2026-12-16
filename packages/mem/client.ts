import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Mem public API. https://docs.mem.ai */
export const MEM_BASE = 'https://api.mem.ai';

/**
 * No transport retries on purpose: Mem also answers an exhausted monthly quota
 * with 429 and a Retry-After set to the quota reset, which core would wait out.
 */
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
	if (!ID.test(value)) throw new Error(`mem: invalid ${label}`);
	return encodeURIComponent(value);
}

export async function memRequest<T>(args: {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	key: string;
	query?: Record<string, string | number | undefined>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim()) throw new AuthMissingError('mem', 'api_key');
	const query = definedQuery(args.query);
	const config: OpenAPIConfig = {
		BASE: MEM_BASE,
		VERSION: '2',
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
		`Mem HTTP ${error.status}`,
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

function listOf(body: unknown, keys: string[]): unknown[] {
	if (Array.isArray(body)) return body;
	const root = record(body);
	if (!root) return [];
	for (const key of keys) {
		if (Array.isArray(root[key])) return root[key];
	}
	return [];
}

function titleOf(row: Record<string, unknown> | undefined): string | undefined {
	const title = str(row?.title);
	if (title) return title;
	const content = str(row?.content);
	const line = content?.split('\n')[0]?.replace(/^#\s*/, '').trim();
	return line || undefined;
}

function note(
	item: unknown,
	withContent: boolean,
): { id?: string; title?: string; content?: string } {
	const row = record(item);
	return defined({
		id: str(row?.id),
		title: titleOf(row),
		content: withContent ? str(row?.content) : undefined,
	});
}

export function projectNotes(
	body: unknown,
	withContent: boolean,
): {
	notes: { id?: string; title?: string; content?: string }[];
	next_page?: string;
	snapshot_id?: string;
} {
	const root = record(body);
	return defined({
		notes: listOf(body, ['notes', 'items', 'results']).map((item) =>
			note(item, withContent),
		),
		next_page: str(root?.next_page),
		snapshot_id: str(root?.snapshot_id),
	}) as {
		notes: { id?: string; title?: string; content?: string }[];
		next_page?: string;
		snapshot_id?: string;
	};
}

export function projectNote(body: unknown): {
	id?: string;
	title?: string;
	content?: string;
} {
	const root = record(body);
	const item = record(root?.note) ?? root;
	return note(item, true);
}

export function projectCollections(body: unknown): {
	collections: { id?: string; title?: string; description?: string }[];
	next_page?: string;
	snapshot_id?: string;
} {
	const root = record(body);
	const collections = listOf(body, ['collections', 'items', 'results']).map(
		(item) => {
			const row = record(item);
			return defined({
				id: str(row?.id),
				title: titleOf(row),
				description: str(row?.description),
			});
		},
	);
	return defined({
		collections,
		next_page: str(root?.next_page),
		snapshot_id: str(root?.snapshot_id),
	}) as {
		collections: { id?: string; title?: string; description?: string }[];
		next_page?: string;
		snapshot_id?: string;
	};
}

export function projectCollection(body: unknown): {
	id?: string;
	title?: string;
	description?: string;
} {
	const root = record(body);
	const row = record(root?.collection) ?? root;
	return defined({
		id: str(row?.id),
		title: titleOf(row),
		description: str(row?.description),
	});
}

export function projectSaved(body: unknown): { request_id?: string } {
	return defined({ request_id: str(record(body)?.request_id) });
}

export function projectDeleted(): { success: true } {
	return { success: true };
}
