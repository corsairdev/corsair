import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const CURATED_BASE = 'https://api.curated.co';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

const PUBLICATION = /^[A-Za-z0-9][A-Za-z0-9_-]{0,64}$/;

export function publicationId(value: string): string {
	if (!PUBLICATION.test(value))
		throw new Error('curated: invalid publication_id');
	return encodeURIComponent(value);
}

export function articleUrl(value: string): string {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('curated: invalid url');
	}
	if (
		(url.protocol !== 'https:' && url.protocol !== 'http:') ||
		url.username ||
		url.password
	) {
		throw new Error('curated: invalid url');
	}
	return url.toString();
}

export async function curatedRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	query?: Record<string, string | undefined>;
	/** What a 404 means for this call. */
	notFound?: string;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n"]/.test(args.key)) {
		throw new AuthMissingError('curated', 'api_key');
	}
	const query = Object.fromEntries(
		Object.entries(args.query ?? {}).filter(
			(entry): entry is [string, string] => entry[1] !== undefined,
		),
	);
	const config: OpenAPIConfig = {
		BASE: CURATED_BASE,
		VERSION: '3',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Token token="${args.key}"`,
		},
	};
	const options: ApiRequestOptions =
		Object.keys(query).length === 0
			? { method: args.method, url: args.path }
			: { method: args.method, url: args.path, query };
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError)
			throw withoutSecrets(error, args.notFound ?? NOT_FOUND);
		throw error;
	}
}

// Curated answers 404 "Record not found" for a wrong API key and for an unknown publication alike.
const NOT_FOUND =
	'Record not found. Check the publication ID, and that the API key is right';

function withoutSecrets(error: ApiError, notFound: string): ApiError {
	const url = error.request.url.split('?')[0] ?? '';
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: error.status === 404 ? { error: { message: notFound } } : undefined,
		},
		`Curated HTTP ${error.status}`,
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

function num(value: unknown): number | undefined {
	return typeof value === 'number' ? value : undefined;
}

function rows(body: unknown, key: string): unknown[] {
	if (Array.isArray(body)) return body;
	const value = record(body)?.[key];
	return Array.isArray(value) ? value : [];
}

export function projectPublications(body: unknown): {
	publications: { id?: string; name?: string; key?: string }[];
} {
	return {
		publications: rows(body, 'data').map((item) => {
			const row = record(item);
			return {
				...(str(row?.id) ? { id: str(row?.id) } : {}),
				...(str(row?.name) ? { name: str(row?.name) } : {}),
				...(str(row?.key) ? { key: str(row?.key) } : {}),
			};
		}),
	};
}

export function projectIssues(body: unknown): {
	page?: number;
	total_pages?: number;
	total_results?: number;
	issues: {
		number?: string;
		title?: string;
		url?: string;
		published_at?: string;
	}[];
} {
	const row = record(body);
	return {
		...(num(row?.page) === undefined ? {} : { page: num(row?.page) }),
		...(num(row?.total_pages) === undefined
			? {}
			: { total_pages: num(row?.total_pages) }),
		...(num(row?.total_results) === undefined
			? {}
			: { total_results: num(row?.total_results) }),
		issues: rows(body, 'data').map((item) => {
			const issue = record(item);
			return {
				...(str(issue?.number) ? { number: str(issue?.number) } : {}),
				...(str(issue?.title) ? { title: str(issue?.title) } : {}),
				...(str(issue?.url) ? { url: str(issue?.url) } : {}),
				...(str(issue?.published_at)
					? { published_at: str(issue?.published_at) }
					: {}),
			};
		}),
	};
}

export function projectCategories(body: unknown): {
	categories: { code?: string; name?: string; sponsored?: boolean }[];
} {
	return {
		categories: rows(body, 'data').map((item) => {
			const row = record(item);
			return {
				...(str(row?.code) ? { code: str(row?.code) } : {}),
				...(str(row?.name) ? { name: str(row?.name) } : {}),
				...(typeof row?.sponsored === 'boolean'
					? { sponsored: row.sponsored }
					: {}),
			};
		}),
	};
}

export function projectSubscribers(body: unknown): {
	subscribers: { id?: string; email?: string }[];
} {
	const list = Array.isArray(body)
		? body
		: rows(body, 'data').length > 0
			? rows(body, 'data')
			: rows(body, 'email_subscribers');
	return {
		subscribers: list.map((item) => {
			const row = record(item);
			return {
				...(str(row?.id) ? { id: str(row?.id) } : {}),
				...(str(row?.email) ? { email: str(row?.email) } : {}),
			};
		}),
	};
}

export function projectCreated(body: unknown): {
	id?: string;
	number?: string;
	title?: string;
	url?: string;
} {
	const row = record(body);
	return {
		...(str(row?.id) ? { id: str(row?.id) } : {}),
		...(str(row?.number) ? { number: str(row?.number) } : {}),
		...(str(row?.title) ? { title: str(row?.title) } : {}),
		...(str(row?.url) ? { url: str(row?.url) } : {}),
	};
}
