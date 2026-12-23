import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Plausible Cloud. https://plausible.io/docs */
export const PLAUSIBLE_BASE = 'https://plausible.io';

/** Plausible site domains may hold Unicode letters (e.g. `münich.example`). */
const ID = /^[\p{L}\p{N}][\p{L}\p{N}._-]{0,252}$/u;

export function pathId(value: string, label: string): string {
	if (!ID.test(value)) throw new Error(`plausible: invalid ${label}`);
	return encodeURIComponent(value);
}

export async function plausibleRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	query?: Record<string, string | number | undefined>;
	body?: Record<string, unknown>;
	auth?: 'bearer' | 'basic' | 'none';
	headers?: Record<string, string>;
	/** Resolve with this response header's value instead of the body. */
	responseHeader?: string;
}): Promise<T> {
	if (!args.key.trim()) throw new AuthMissingError('plausible', 'api_key');
	const query = definedQuery(args.query);
	const config: OpenAPIConfig = {
		BASE: PLAUSIBLE_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			...authHeader(args.auth ?? 'bearer', args.key),
			...args.headers,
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
		// Core's default policy retries a 429 three times, honouring Retry-After.
		return await request<T>(
			config,
			args.responseHeader
				? { ...options, responseHeader: args.responseHeader }
				: options,
		);
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error);
		throw error;
	}
}

function authHeader(
	auth: 'bearer' | 'basic' | 'none',
	key: string,
): Record<string, string> {
	if (auth === 'none') return {};
	if (auth === 'basic') {
		return {
			Authorization: `Basic ${Buffer.from(`:${key}`).toString('base64')}`,
		};
	}
	return { Authorization: `Bearer ${key}` };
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
		`Plausible HTTP ${error.status}`,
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

function rows(body: unknown, key: string): unknown[] {
	const root = record(body);
	if (!root) return [];
	return Array.isArray(root[key]) ? root[key] : [];
}

function scalarRow(item: unknown): Record<string, string | number> {
	const row = record(item);
	if (!row) return {};
	const out: Record<string, string | number> = {};
	for (const [key, value] of Object.entries(row)) {
		if (typeof value === 'string' || typeof value === 'number')
			out[key] = value;
	}
	return out;
}

export function projectHealth(): { ok: true } {
	return { ok: true };
}

/** Plausible answers 202 either way; `x-plausible-dropped: 1` means bot filtering dropped it. */
export function projectAccepted(dropped: unknown): { accepted: boolean } {
	return { accepted: String(dropped ?? '').trim() !== '1' };
}

export function projectRealtime(body: unknown): { visitors: number } {
	if (typeof body === 'number') return { visitors: body };
	const visitors = record(body)?.visitors;
	return { visitors: typeof visitors === 'number' ? visitors : 0 };
}

export function projectBreakdown(body: unknown): {
	results: Record<string, string | number>[];
} {
	return { results: rows(body, 'results').map(scalarRow) };
}

type Revenue = {
	value?: number;
	currency?: string;
	short?: string;
	long?: string;
};
type MetricValue = number | Revenue | null;

/** Keeps each metric in its requested position; revenue metrics are objects or null. */
function metricValue(value: unknown): MetricValue {
	if (typeof value === 'number') return value;
	const row = record(value);
	if (!row) return null;
	return defined({
		value: typeof row.value === 'number' ? row.value : undefined,
		currency: str(row.currency),
		short: str(row.short),
		long: str(row.long),
	}) as Revenue;
}

export function projectQuery(body: unknown): {
	results: {
		metrics?: MetricValue[];
		dimensions?: string[];
	}[];
} {
	const results = rows(body, 'results').map((item) => {
		const row = record(item) ?? {};
		const metrics = Array.isArray(row.metrics)
			? row.metrics.map(metricValue)
			: undefined;
		const dimensions = Array.isArray(row.dimensions)
			? row.dimensions.filter(
					(value): value is string => typeof value === 'string',
				)
			: undefined;
		return defined({ metrics, dimensions });
	});
	return { results };
}

export function projectSites(body: unknown): {
	sites: { domain?: string; timezone?: string }[];
	after?: string;
} {
	const sites = rows(body, 'sites').map((item) => {
		const row = record(item);
		return defined({
			domain: str(row?.domain),
			timezone: str(row?.timezone),
		});
	});
	return withCursor(body, { sites });
}

/** Adds `meta.after`, the cursor for the next page, when Plausible returns one. */
function withCursor<T extends object>(
	body: unknown,
	out: T,
): T & { after?: string } {
	const after = str(record(record(body)?.meta)?.after);
	return after ? { ...out, after } : out;
}

export function projectSite(body: unknown): {
	domain?: string;
	timezone?: string;
	properties: string[];
} {
	const row = record(body);
	const properties = Array.isArray(row?.custom_properties)
		? row.custom_properties.filter(
				(value): value is string => typeof value === 'string',
			)
		: [];
	return defined({
		domain: str(row?.domain),
		timezone: str(row?.timezone),
		properties,
	}) as { domain?: string; timezone?: string; properties: string[] };
}

export function projectTeams(body: unknown): {
	teams: { id?: string; name?: string; api_available?: boolean }[];
	after?: string;
} {
	const teams = rows(body, 'teams').map((item) => {
		const row = record(item);
		const api = row?.api_available;
		return defined({
			id: str(row?.id),
			name: str(row?.name),
			api_available: typeof api === 'boolean' ? api : undefined,
		});
	});
	return withCursor(body, { teams });
}

export function projectGoals(body: unknown): {
	goals: {
		id?: string;
		goal_type?: string;
		display_name?: string;
		event_name?: string;
		page_path?: string;
	}[];
	after?: string;
} {
	const goals = rows(body, 'goals').map((item) => {
		const row = record(item);
		return defined({
			id: str(row?.id),
			goal_type: str(row?.goal_type),
			display_name: str(row?.display_name),
			event_name: str(row?.event_name),
			page_path: str(row?.page_path),
		});
	});
	return withCursor(body, { goals });
}

export function projectProps(body: unknown): { properties: string[] } {
	const properties = rows(body, 'custom_properties').flatMap((item) => {
		if (typeof item === 'string') return [item];
		const name = str(record(item)?.property);
		return name ? [name] : [];
	});
	return { properties };
}

export function projectGuests(body: unknown): {
	guests: { email?: string; role?: string; status?: string }[];
	after?: string;
} {
	const guests = rows(body, 'guests').map((item) => {
		const row = record(item);
		return defined({
			email: str(row?.email),
			role: str(row?.role),
			status: str(row?.status),
		});
	});
	return withCursor(body, { guests });
}

export function projectCapabilities(body: unknown): {
	authorized: boolean;
	data_domain?: string;
	features: Record<string, boolean>;
} {
	const root = record(body) ?? {};
	const features: Record<string, boolean> = {};
	for (const [key, value] of Object.entries(record(root.features) ?? {})) {
		if (typeof value === 'boolean') features[key] = value;
		else if (typeof record(value)?.enabled === 'boolean') {
			features[key] = record(value)?.enabled as boolean;
		}
	}
	return defined({
		authorized: root.authorized === true,
		data_domain: str(root.data_domain),
		features,
	}) as {
		authorized: boolean;
		data_domain?: string;
		features: Record<string, boolean>;
	};
}
