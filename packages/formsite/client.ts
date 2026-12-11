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

function clean(
	query: Record<string, string | undefined> | undefined,
): Record<string, string> {
	return Object.fromEntries(
		Object.entries(query ?? {}).filter(
			(entry): entry is [string, string] => entry[1] !== undefined,
		),
	);
}

export async function formsiteRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	key: string;
	base: string;
	query?: Record<string, string | undefined>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('formsite', 'api_key');
	}
	const query = clean(args.query);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: `bearer ${args.key}`,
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
		`Formsite HTTP ${error.status}`,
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

function num(value: unknown): number | undefined {
	return typeof value === 'number' ? value : undefined;
}

function rows(body: unknown, keys: string[]): unknown[] {
	if (Array.isArray(body)) return body;
	const row = record(body);
	if (!row) return [];
	for (const key of keys) {
		if (Array.isArray(row[key])) return row[key] as unknown[];
		const one = record(row[key]);
		if (one) return [one];
	}
	if (str(row.id) || str(row.name) || str(row.list_name)) return [row];
	return [];
}

const SERVER = /^fs[0-9]{1,4}$/;
const DIR = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;

export function formsiteHost(server: string | undefined): string {
	if (!server || !SERVER.test(server))
		throw new Error('formsite: invalid server');
	return `https://${server}.formsite.com`;
}

export function formsiteDir(value: string, label: string): string {
	if (!DIR.test(value)) throw new Error(`formsite: invalid ${label}`);
	return encodeURIComponent(value);
}

function pickForm(item: unknown): {
	directory?: string;
	name?: string;
	state?: string;
} {
	const row = record(item);
	return {
		...(str(row?.directory) ? { directory: str(row?.directory) } : {}),
		...(str(row?.name) ? { name: str(row?.name) } : {}),
		...(str(row?.state) ? { state: str(row?.state) } : {}),
	};
}

export function projectForms(body: unknown): {
	forms: { directory?: string; name?: string; state?: string }[];
} {
	return { forms: rows(body, ['forms', 'data']).map(pickForm) };
}

export function projectForm(body: unknown): {
	directory?: string;
	name?: string;
	state?: string;
} {
	return pickForm(rows(body, ['form', 'forms', 'data'])[0]);
}

export function projectItems(body: unknown): {
	items: { id?: string; position?: number; label?: string }[];
} {
	return {
		items: rows(body, ['items', 'data']).map((item) => {
			const row = record(item);
			const label = str(row?.label) ?? str(row?.name);
			const position = num(row?.position);
			return {
				...(str(row?.id) ? { id: str(row?.id) } : {}),
				...(position === undefined ? {} : { position }),
				...(label ? { label } : {}),
			};
		}),
	};
}

const ITEM_ID = /^[A-Za-z0-9_-]{1,40}$/;

// A text item carries `value`; a multiple choice item carries `values`, one
// entry per chosen answer, joined here into one string.
function itemText(
	item: Record<string, unknown> | undefined,
): string | undefined {
	if (typeof item?.value === 'string') return item.value;
	if (!Array.isArray(item?.values)) return undefined;
	// A choice can carry `other`, the free text typed next to an "Other" option.
	const chosen = item.values
		.map((choice) => {
			const row = record(choice);
			const value = typeof row?.value === 'string' ? row.value : undefined;
			const other = typeof row?.other === 'string' ? row.other : undefined;
			if (value && other) return `${value} (${other})`;
			return value ?? other;
		})
		.filter((value): value is string => value !== undefined);
	return chosen.length ? chosen.join(', ') : undefined;
}

function resultValues(
	row: Record<string, unknown> | undefined,
): Record<string, string> {
	const values: Record<string, string> = {};
	// Formsite documents `items` as an array of { id, position, value | values }.
	if (Array.isArray(row?.items)) {
		for (const entry of row.items) {
			const item = record(entry);
			const id = str(item?.id);
			const text = itemText(item);
			if (id && ITEM_ID.test(id) && text !== undefined) values[id] = text;
		}
		return values;
	}
	const items = record(row?.items);
	if (!items) return values;
	for (const [key, value] of Object.entries(items)) {
		if (!ITEM_ID.test(key)) continue;
		if (typeof value === 'string') values[key] = value;
		else {
			const inner = record(value);
			if (typeof inner?.value === 'string') values[key] = inner.value;
		}
	}
	return values;
}

export function projectResults(body: unknown): {
	results: { id?: string; date?: string; values: Record<string, string> }[];
} {
	return {
		results: rows(body, ['results', 'data']).map((item) => {
			const row = record(item);
			const date =
				str(row?.date_finish) ?? str(row?.date) ?? str(row?.date_start);
			return {
				...(str(row?.id) ? { id: str(row?.id) } : {}),
				...(date ? { date } : {}),
				values: resultValues(row),
			};
		}),
	};
}

export function projectHooks(body: unknown): {
	webhooks: { event?: string; url?: string }[];
} {
	return {
		webhooks: rows(body, ['webhooks', 'data']).map((item) => {
			const row = record(item);
			const event = str(row?.event) ?? str(row?.name);
			return {
				...(event ? { event } : {}),
				...(str(row?.url) ? { url: str(row?.url) } : {}),
			};
		}),
	};
}
