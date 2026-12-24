import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { makeWixRequest, WixAPIError } from '../client';
import type { WixContext } from '../index';
import type { WixRoute } from './routes';
import { wixRoutes } from './routes';
import { WixEndpointInputSchemas, WixEndpointOutputSchemas } from './types';

// shared handler input is a json bag across 166 operations; per-op zod
// schemas validate at the boundary, so a single union type is not practical
export type WixEndpointInput = Record<string, unknown>;

// responses are operation-specific json passed through to callers; they
// stay unknown on this shared handler type and callers narrow them
export type WixEndpoint = CorsairEndpoint<
	WixContext,
	WixEndpointInput,
	unknown
>;

const BODY_CONTROL_KEYS = new Set([
	'body',
	'query',
	'headers',
	'baseUrl',
	'siteId',
	'accountId',
]);

const QUERY_BODY_KEYS = new Set([
	'filter',
	'sort',
	'paging',
	'cursorPaging',
	'limit',
	'offset',
	'fields',
	'fieldsets',
	'search',
]);

function camelToSnake(value: string): string {
	return value
		.replace(/([A-Z])/g, '_$1')
		.replace(/^_/, '')
		.toLowerCase();
}

// path segments come from the shared input bag; ids are strings or
// numbers, but naming them tighter requires a 166-operation union
function encodePathPart(value: unknown): string {
	if (value === undefined || value === null || value === '') {
		throw new Error('[wix] missing required path parameter');
	}
	return encodeURIComponent(String(value));
}

// values are looked up by string key on the shared bag, so the return
// stays unknown until encodePathPart stringifies it
function resolvePathParam(input: WixEndpointInput, pathKey: string): unknown {
	// `receiptPreset.id` is the id of the object sent in the body.
	const [head, ...rest] = pathKey.split('.');
	if (head && rest.length > 0) {
		const parent = input[head];
		return typeof parent === 'object' && parent !== null
			? (parent as Record<string, unknown>)[rest.join('.')]
			: undefined;
	}
	const snake = camelToSnake(pathKey);
	const candidates = [pathKey, snake];
	for (const candidate of candidates) {
		if (input[candidate] !== undefined) return input[candidate];
	}
	return undefined;
}

export function resolvePath(
	path: string,
	input: WixEndpointInput,
	route?: Pick<WixRoute, 'pathParams'>,
): string {
	const pathOnly = path.split('?')[0] ?? path;
	let index = 0;
	return pathOnly.replace(/\{([^}]+)\}/g, (_match, placeholder: string) => {
		const mappedKey = route?.pathParams?.[index];
		index += 1;
		// An ID inside an object comes from that object alone, which is also what the
		// body sends. A field of the call that is named like it is not that ID.
		if (mappedKey !== undefined && !mappedKey.includes('.')) {
			const direct = input[mappedKey] ?? input[camelToSnake(mappedKey)];
			if (direct !== undefined) {
				return encodePathPart(direct);
			}
		}
		return encodePathPart(resolvePathParam(input, placeholder));
	});
}

/**
 * Adds a value to the address. Wix reads an object there as dotted names:
 * `{ paging: { limit: 5 } }` is `paging.limit=5`.
 */
function addToQuery(
	query: Record<string, unknown>,
	name: string,
	// one input value of any operation, checked by its zod schema before this
	value: unknown,
) {
	if (value === undefined || value === null) return;
	if (typeof value !== 'object' || Array.isArray(value)) {
		query[name] = value;
		return;
	}
	for (const [key, inner] of Object.entries(value)) {
		addToQuery(query, `${name}.${key}`, inner);
	}
}

function buildQuery(route: WixRoute, input: WixEndpointInput) {
	const query: Record<string, unknown> = {};
	// For queryBody and searchBody routes the query options belong in the POST
	// body (`{ query: {...} }`), not in the URL query string.
	if (!route.queryBody && !route.searchBody) {
		for (const [key, value] of Object.entries(input.query ?? {})) {
			addToQuery(query, key, value);
		}
	}
	for (const key of route.queryParams ?? []) {
		addToQuery(query, key, input[key] ?? input[camelToSnake(key)]);
	}
	// `limit` and `offset` alone would be ignored: page 2 would be page 1 again.
	// As in a query body, `paging` wins over them.
	if (route.queryParams?.includes('paging') && input.paging === undefined) {
		addToQuery(query, 'paging', { limit: input.limit, offset: input.offset });
	}
	return Object.keys(query).length > 0 ? query : undefined;
}

function buildQueryBody(input: WixEndpointInput): Record<string, unknown> {
	// Callers may pass Wix query options either as the `{ query: {...} }`
	// object or as top-level fields; both forms must reach the body query.
	// same shared-bag limitation as buildQuery: query is a json object
	// whose fields are operation-specific and validated by zod earlier
	const query: Record<string, unknown> = {
		...((input.query ?? {}) as Record<string, unknown>),
	};
	if (input.filter !== undefined) query.filter = input.filter;
	if (input.sort !== undefined) query.sort = input.sort;
	if (input.cursorPaging !== undefined) query.cursorPaging = input.cursorPaging;
	const paging = input.paging;
	if (paging !== undefined) {
		query.paging = paging;
	} else if (input.limit !== undefined || input.offset !== undefined) {
		query.paging = {
			...(input.limit !== undefined ? { limit: input.limit } : {}),
			...(input.offset !== undefined ? { offset: input.offset } : {}),
		};
	}
	if (input.fields !== undefined) query.fields = input.fields;
	if (input.fieldsets !== undefined) query.fieldsets = input.fieldsets;
	if (input.search !== undefined) query.search = input.search;
	return { query };
}

function buildSearchBody(input: WixEndpointInput): Record<string, unknown> {
	const search: Record<string, unknown> = {};
	if (typeof input.search === 'string') {
		search.search = { expression: input.search };
	} else if (
		input.search &&
		typeof input.search === 'object' &&
		!Array.isArray(input.search)
	) {
		// object check above already excluded arrays/null; search envelopes
		// are operation-specific json so a dedicated type is not practical
		const raw = input.search as Record<string, unknown>;
		if (raw.expression !== undefined && raw.search === undefined) {
			search.search = raw;
		} else {
			Object.assign(search, raw);
		}
	}
	if (input.filter !== undefined) search.filter = input.filter;
	if (input.sort !== undefined) search.sort = input.sort;
	if (input.cursorPaging !== undefined) {
		search.cursorPaging = input.cursorPaging;
	}
	const paging = input.paging;
	if (paging !== undefined) {
		search.paging = paging;
	} else if (input.limit !== undefined || input.offset !== undefined) {
		search.paging = {
			...(input.limit !== undefined ? { limit: input.limit } : {}),
			...(input.offset !== undefined ? { offset: input.offset } : {}),
		};
	}
	const body: Record<string, unknown> = { search };
	if (input.fields !== undefined) body.fields = input.fields;
	return body;
}

// assembled from the shared input bag after zod parse; each route's body
// shape differs, so the return stays unknown until the transport serializes it
function requestBody(route: WixRoute, input: WixEndpointInput): unknown {
	// A GET sends everything in its address.
	if (route.method === 'GET') return undefined;
	// resolvePath accepts both camelCase and snake_case path parameters, so
	// both forms must be excluded from the request body.
	const pathParams = new Set(
		(route.pathParams ?? []).flatMap((key) => [key, camelToSnake(key)]),
	);
	const queryParams = new Set(
		(route.queryParams ?? []).flatMap((key) => [key, camelToSnake(key)]),
	);

	if (route.searchBody) {
		const body = buildSearchBody(input);
		const extras = Object.fromEntries(
			Object.entries(input).filter(
				([key, value]) =>
					!pathParams.has(key) &&
					!queryParams.has(key) &&
					!BODY_CONTROL_KEYS.has(key) &&
					!QUERY_BODY_KEYS.has(camelToSnake(key)) &&
					!QUERY_BODY_KEYS.has(key) &&
					value !== undefined,
			),
		);
		return { ...body, ...extras };
	}

	if (route.queryBody) {
		const body = buildQueryBody(input);
		const extras = Object.fromEntries(
			Object.entries(input).filter(
				([key, value]) =>
					!pathParams.has(key) &&
					!queryParams.has(key) &&
					!BODY_CONTROL_KEYS.has(key) &&
					!QUERY_BODY_KEYS.has(camelToSnake(key)) &&
					!QUERY_BODY_KEYS.has(key) &&
					value !== undefined,
			),
		);
		return { ...body, ...extras };
	}

	const body = Object.fromEntries(
		Object.entries(input).filter(
			([key, value]) =>
				!pathParams.has(key) &&
				!queryParams.has(key) &&
				!BODY_CONTROL_KEYS.has(key) &&
				value !== undefined,
		),
	);
	return Object.keys(body).length > 0 ? body : undefined;
}

export function getRoute(key: string): WixRoute {
	const route = wixRoutes.find((candidate) => candidate.key === key);
	if (!route) {
		throw new Error(`[wix] missing route: ${key}`);
	}
	return route;
}

export function defineOp(key: string): WixEndpoint {
	const route = getRoute(key);
	return async (ctx, input = {}) => executeWixOperation(ctx, input, route);
}

const GUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * The site ID in what a person saved: the ID, or the address of the site's
 * dashboard, which holds it after `/dashboard/`.
 */
export function wixSiteId(saved: string): string {
	const inAddress = saved.split('/dashboard/')[1]?.split(/[/?#]/)[0];
	const id = (inAddress ?? saved).trim();
	if (!GUID.test(id)) {
		throw new WixAPIError(
			"[wix] The saved site ID is not a Wix site ID. Open the site's dashboard in Wix: the ID is in the address, after /dashboard/. Connect Wix again with it.",
		);
	}
	return id.toLowerCase();
}

/** The site a call is for when neither the call nor the plugin's options name one. */
async function savedSiteId(ctx: WixContext): Promise<string | undefined> {
	// An access token belongs to one site already.
	if (ctx.options?.authType !== 'api_key') return undefined;
	// A saved site belongs to the saved key. A key set in the options may be
	// another account's, so it is never paired with that site.
	if (ctx.options.key) {
		throw new WixAPIError(
			'[wix] Wix needs a site ID with an API key. Set `siteId` next to `key` in the plugin options, or pass `siteId` to the call.',
		);
	}
	const saved = await ctx.keys.get_site_id();
	if (!saved) throw new AuthMissingError('wix', 'site_id');
	return wixSiteId(saved);
}

export async function requestWixOperation(
	ctx: WixContext,
	input: WixEndpointInput,
	route: WixRoute,
) {
	// route keys are the same literal union as the schema maps; indexing
	// through string is the factory's only shared lookup
	const inputSchema =
		WixEndpointInputSchemas[route.key as keyof typeof WixEndpointInputSchemas];
	// parse returns a per-operation inferred type; the factory continues
	// as the shared bag because it cannot switch on 166 schema outputs
	const validated = (
		inputSchema ? inputSchema.parse(input ?? {}) : input
	) as WixEndpointInput;
	if (
		typeof validated.siteId === 'string' &&
		validated.siteId &&
		typeof validated.accountId === 'string' &&
		validated.accountId
	) {
		throw new Error(
			'[wix] siteId and accountId are mutually exclusive; set only one scope',
		);
	}
	const path = resolvePath(route.path, validated, route);
	// headers/siteId/accountId are string fields on ops that accept them;
	// the shared bag cannot name those fields without a 166-op union
	const headers =
		(validated.headers as Record<string, string> | undefined) ?? undefined;
	// Site-level scoping: an explicit per-call siteId always wins. When the
	// caller explicitly scopes the request to an account, the plugin-level
	// siteId default is suppressed so account-level calls are never polluted
	// with a site header (the client rejects any combination of both).
	const accountId = validated.accountId as string | undefined;
	const siteId =
		(validated.siteId as string | undefined) ??
		(accountId ? undefined : (ctx.options?.siteId ?? (await savedSiteId(ctx))));
	return makeWixRequest(path, ctx.key, {
		method: route.method,
		body: requestBody(route, validated),
		query: buildQuery(route, validated),
		headers,
		siteId,
		accountId,
		authType: ctx.options?.authType,
	});
}

export async function executeWixOperation(
	ctx: WixContext,
	input: WixEndpointInput,
	route: WixRoute,
) {
	let status: 'completed' | 'failed' = 'completed';
	try {
		const response = await requestWixOperation(ctx, input, route);
		// Responses are validated against the registered output schema so a
		// payload that breaks the declared contract fails loudly instead of
		// reaching consumers malformed.
		// same shared lookup as the input schema map; route.key is a string
		const outputSchema =
			WixEndpointOutputSchemas[
				route.key as keyof typeof WixEndpointOutputSchemas
			];
		return outputSchema ? outputSchema.parse(response) : response;
	} catch (error) {
		status = 'failed';
		throw error;
	} finally {
		try {
			await logEventFromContext(
				ctx,
				`wix.${route.group}.${route.name}`,
				{ method: route.method, path: route.path },
				status,
			);
		} catch (error) {
			console.warn('[wix] Failed to log operation event:', error);
		}
	}
}
