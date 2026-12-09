import { ReconnectRequiredError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { HubConfig } from 'corsair/hub';
import { z } from 'zod';

/**
 * Shopify versions its Admin API quarterly and keeps each version for a year.
 * `2026-10` is the newest stable version at the time of writing; 2027-01 is a
 * release candidate and would change under callers.
 */
export const SHOPIFY_API_VERSION = '2026-10';

/** Admin API path for one shop. `shopDomain` is the `<shop>.myshopify.com` host. */
export function graphqlUrl(shopDomain: string): string {
	return `/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;
}

/**
 * A typed failure for one GraphQL operation. `extensions.code` is Shopify's
 * own taxonomy (`THROTTLED`, `ACCESS_DENIED`, `SHOP_INACTIVE`, ...), which the
 * error handlers match instead of guessing from HTTP status, because Shopify
 * answers most failures with HTTP 200.
 */
export class ShopifyAPIError extends Error {
	public readonly status?: number;
	public readonly code?: string;
	public readonly retryAfter?: number;
	/** True when the provider never processed the request, so a replay is safe. */
	public readonly transportFailure: boolean;
	/** Read verbs may be replayed on a 5xx; writes may not. */
	public readonly replaySafe: boolean;

	constructor(
		message: string,
		options: {
			status?: number;
			code?: string;
			retryAfter?: number;
			transportFailure?: boolean;
			replaySafe?: boolean;
		} = {},
	) {
		super(message);
		this.name = 'ShopifyAPIError';
		this.status = options.status;
		this.code = options.code;
		this.retryAfter = options.retryAfter;
		this.transportFailure = options.transportFailure ?? false;
		this.replaySafe = options.replaySafe ?? false;
	}
}

type GraphqlErrorEntry = {
	message?: string;
	extensions?: { code?: string };
};

type GraphqlEnvelope<T> = {
	data?: T | null;
	// An auth failure answers `{"errors": "[API] Invalid API key ..."}`: a bare
	// string, not the array every success-shaped payload uses. Both are read.
	errors?: string | GraphqlErrorEntry[];
	extensions?: {
		cost?: {
			requestedQueryCost?: number;
			actualQueryCost?: number | null;
			throttleStatus?: {
				maximumAvailable?: number;
				currentlyAvailable?: number;
				restoreRate?: number;
			};
		};
	};
};

export type ShopifyGraphqlResult<T> = {
	data: T;
	/** Cost points left after this call, when Shopify reported them. */
	currentlyAvailable?: number;
};

// unknown: `errors` is either a string or an array when it is present, and
// absent otherwise, so it is narrowed here rather than at every caller.
function errorEntries(raw: unknown): GraphqlErrorEntry[] {
	if (Array.isArray(raw)) {
		return raw.filter(
			(entry): entry is GraphqlErrorEntry =>
				typeof entry === 'object' && entry !== null,
		);
	}
	if (typeof raw === 'string') return [{ message: raw }];
	return [];
}

/** Shopify's own code for a failed operation, else undefined. */
function errorCode(entries: GraphqlErrorEntry[]): string | undefined {
	for (const entry of entries) {
		const code = entry.extensions?.code;
		if (code) return code;
	}
	return undefined;
}

/**
 * Throttling is the one retryable condition, and Shopify reports it in
 * `extensions.cost.throttleStatus`, not in a header. The wait is however long
 * the bucket needs at its restore rate to cover the query being retried. It is
 * not a full refill: a bucket that is 950 points short can still run a
 * 10-point query after a fifth of a second.
 */
export function throttleDelayMs(
	throttleStatus:
		| {
				maximumAvailable?: number;
				currentlyAvailable?: number;
				restoreRate?: number;
		  }
		| undefined,
	requestedCost: number | undefined,
): number | undefined {
	if (!throttleStatus?.restoreRate || throttleStatus.restoreRate <= 0) {
		return undefined;
	}
	const available = throttleStatus.currentlyAvailable ?? 0;
	const needed = Math.max(0, (requestedCost ?? 0) - available);
	const seconds = Math.ceil(needed / throttleStatus.restoreRate);
	return Math.max(0, seconds) * 1000;
}

/**
 * One click (`managed`): Corsair's Shopify app only accepts Admin API calls
 * from Corsair's networks (Shopify requires an IP allowlist for public apps),
 * so every call goes to Hub, which makes it. The key builder packs the store
 * token with the Hub details; Hub checks the store is connected for the
 * tenant and keeps nothing.
 */
export const SHOPIFY_RELAY_PATH = '/managed/shopify/graphql';
const SHOPIFY_RELAY_TIMEOUT_MS = 45_000;

const ShopifyManagedKeySchema = z.object({
	kind: z.literal('shopify_managed'),
	token: z.string().min(1),
	tenantId: z.string().min(1),
	hub: z.object({
		apiUrl: z.string().min(1),
		projectApiKey: z.string().min(1),
		instanceKey: z.string().min(1).optional(),
		multiAccount: z.boolean().optional(),
	}),
});
export type ShopifyManagedKey = z.infer<typeof ShopifyManagedKeySchema>;
export type ShopifyRelay = Omit<ShopifyManagedKey, 'kind' | 'token'>;

export function packShopifyManagedKey(input: {
	token: string;
	tenantId: string;
	hub: Pick<HubConfig, 'apiUrl' | 'projectApiKey'> &
		Partial<Pick<HubConfig, 'instanceKey' | 'multiAccount'>>;
}): string {
	const instanceKey = input.hub.instanceKey?.trim();
	const key: ShopifyManagedKey = {
		kind: 'shopify_managed',
		token: input.token,
		tenantId: input.tenantId,
		hub: {
			apiUrl: input.hub.apiUrl,
			projectApiKey: input.hub.projectApiKey,
			...(instanceKey ? { instanceKey } : {}),
			...(input.hub.multiAccount ? { multiAccount: true } : {}),
		},
	};
	return JSON.stringify(key);
}

/**
 * The packed one-click key, or null for a plain token. A Shopify token
 * (`shpat_…`, `shpua_…`) never starts with `{`; text that does but doesn't
 * parse stops here rather than going to Shopify as a token.
 */
export function unpackShopifyManagedKey(key: string): ShopifyManagedKey | null {
	const trimmed = key.trim();
	if (!trimmed.startsWith('{')) return null;
	// unknown: the key is text from the key builder; it is typed only after
	// the schema accepts it.
	let parsed: unknown;
	try {
		parsed = JSON.parse(trimmed);
	} catch {
		parsed = undefined;
	}
	const result = ShopifyManagedKeySchema.safeParse(parsed);
	if (!result.success) {
		throw new ShopifyAPIError(
			'The Shopify connection holds credentials this plugin cannot read. Reconnect Shopify.',
		);
	}
	return result.data;
}

const RelayEnvelopeSchema = z.object({
	status: z.number().int(),
	// unknown: Shopify's GraphQL body, read below like a direct response.
	body: z.unknown(),
	retryAfter: z.string().optional(),
});

/**
 * Shopify's Retry-After header as Hub passed it on, in milliseconds like
 * core's own reader (`ApiError.retryAfter` is a delay in ms): seconds, which
 * Shopify sends as "2.0", or an HTTP date.
 */
export function retryAfterMs(value: string | undefined): number | undefined {
	const text = value?.trim();
	if (!text) return undefined;
	if (/^\d+(\.\d+)?$/.test(text)) {
		const delay = Math.round(Number(text) * 1000);
		return Number.isSafeInteger(delay) ? delay : undefined;
	}
	if (!/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)/.test(text)) return undefined;
	const at = Date.parse(text.includes(',') ? text : `${text} GMT`);
	return Number.isFinite(at) ? Math.max(0, at - Date.now()) : undefined;
}

/**
 * Hub's answer turned into what `request()` gives for a direct call: the body
 * on a 2xx, an `ApiError` with Shopify's status otherwise, so the 401 renewal,
 * the 429 handler and replay safety work the same either way.
 */
async function relayGraphql<T>(
	relay: ShopifyRelay,
	input: { host: string; accessToken: string; body: Record<string, unknown> },
): Promise<T> {
	const url = `https://${input.host}${graphqlUrl(input.host)}`;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), SHOPIFY_RELAY_TIMEOUT_MS);
	let response: Response;
	// unknown: Hub's answer is untyped JSON until the envelope schema reads it.
	let payload: unknown;
	try {
		response = await fetch(
			`${relay.hub.apiUrl.replace(/\/+$/, '')}${SHOPIFY_RELAY_PATH}`,
			{
				method: 'POST',
				headers: {
					'content-type': 'application/json',
					authorization: `Bearer ${relay.hub.projectApiKey}`,
					'x-shopify-access-token': input.accessToken,
					...(relay.hub.instanceKey
						? { 'x-corsair-instance-key': relay.hub.instanceKey }
						: {}),
					...(relay.hub.multiAccount
						? { 'x-corsair-capabilities': 'multi-account' }
						: {}),
				},
				body: JSON.stringify({
					tenantId: relay.tenantId,
					shop: input.host,
					apiVersion: SHOPIFY_API_VERSION,
					...input.body,
				}),
				signal: controller.signal,
			},
		);
		const text = await response.text();
		try {
			payload = text ? (JSON.parse(text) as unknown) : null;
		} catch {
			throw new ShopifyAPIError(
				`Corsair Hub answered the Shopify call with something other than JSON (HTTP ${response.status}). Check the Hub API URL.`,
				// Hub's (or a proxy's) 401 isn't Shopify refusing the store
				// token, so it must not trigger a token renewal.
				{ status: response.status === 401 ? undefined : response.status },
			);
		}
	} catch (error) {
		if (controller.signal.aborted) {
			throw new ShopifyAPIError(
				`Corsair Hub did not answer the Shopify call within ${Math.round(SHOPIFY_RELAY_TIMEOUT_MS / 1000)} seconds.`,
				{ transportFailure: true },
			);
		}
		throw error;
	} finally {
		clearTimeout(timer);
	}

	if (response.status !== 200) {
		// Hub refused before reaching Shopify: the store isn't connected (a
		// reconnect), a bad project key, Shopify unreachable.
		const hubBody =
			typeof payload === 'object' && payload !== null
				? (payload as Record<string, unknown>)
				: {};
		const text = (value: unknown) =>
			typeof value === 'string' && value.trim() ? value.trim() : null;
		if (hubBody.errorType === 'reconnect_required') {
			throw new ReconnectRequiredError({
				message: text(hubBody.error) ?? undefined,
				connectUrl: text(hubBody.connectUrl),
				plugin: text(hubBody.plugin),
				tenantId: text(hubBody.tenantId),
				reason: text(hubBody.reason) ?? undefined,
			});
		}
		throw new ShopifyAPIError(
			`Corsair Hub refused the Shopify call (HTTP ${response.status}): ${text(hubBody.error) ?? 'no reason given'}`,
			{
				// A 401 here is Hub refusing the project key, not Shopify
				// refusing the store token, so it must not trigger a token renewal.
				status: response.status === 401 ? undefined : response.status,
				code: text(hubBody.code) ?? undefined,
				transportFailure: response.status === 502 || response.status === 504,
			},
		);
	}
	const envelope = RelayEnvelopeSchema.safeParse(payload);
	if (!envelope.success) {
		throw new ShopifyAPIError(
			'Corsair Hub answered the Shopify call in an unexpected shape.',
			{ status: response.status },
		);
	}
	const { status, body, retryAfter } = envelope.data;
	if (status >= 200 && status < 300) return body as T;
	const delayMs = retryAfterMs(retryAfter);
	throw new ApiError(
		{ method: 'POST', url },
		{ url, ok: false, status, statusText: '', body },
		`Shopify returned HTTP ${status}`,
		delayMs === undefined ? undefined : { retryAfter: delayMs },
	);
}

export async function makeShopifyGraphqlRequest<T>(input: {
	shopDomain: string;
	accessToken: string;
	query: string;
	// unknown: each operation supplies its own variable object; it is
	// serialised as JSON and never read here.
	variables?: Record<string, unknown>;
	/** Read verbs are replay-safe on a transport failure or 5xx. */
	replaySafe?: boolean;
	/**
	 * Called when Shopify returns data beside a field-level `ACCESS_DENIED`, as
	 * it does for customer PII on a plan that cannot read it. The call still
	 * succeeds; this is where a warning about the nulled fields goes.
	 */
	onPartial?: (message: string) => void;
	/** One click: send the call through Hub instead of to Shopify. */
	relay?: ShopifyRelay;
}): Promise<ShopifyGraphqlResult<T>> {
	const host = normaliseShopDomain(input.shopDomain);

	const config: OpenAPIConfig = {
		BASE: `https://${host}`,
		VERSION: SHOPIFY_API_VERSION,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			// Shopify's Admin API bearer is a literal header, not `Bearer <token>`.
			'X-Shopify-Access-Token': input.accessToken,
			'Content-Type': 'application/json',
			Accept: 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method: 'POST',
		url: graphqlUrl(host),
		body: input.variables
			? { query: input.query, variables: input.variables }
			: { query: input.query },
		mediaType: 'application/json',
	};

	const rateLimitConfig: RateLimitConfig = {
		// Retries belong to error-handlers.ts, which reads the cost bucket out
		// of the response body. Shopify reports throttling with HTTP 200, so
		// core's status-based retry would never see it anyway.
		maxRetries: 0,
		enabled: true,
		initialRetryDelay: 1000,
		backoffMultiplier: 2,
		// Kept even with no retries: request.ts reads `headerNames.retryAfter`
		// whenever `enabled` is true and would throw on a missing key.
		headerNames: { retryAfter: 'retry-after' },
	};

	let raw: GraphqlEnvelope<T>;
	try {
		raw = input.relay
			? await relayGraphql<GraphqlEnvelope<T>>(input.relay, {
					host,
					accessToken: input.accessToken,
					body: requestOptions.body as Record<string, unknown>,
				})
			: await request<GraphqlEnvelope<T>>(config, requestOptions, {
					rateLimitConfig,
				});
	} catch (error) {
		// Hub says the store is no longer connected: the caller needs the
		// reconnect link it carries, not a transport failure.
		if (error instanceof ReconnectRequiredError) throw error;
		throw toShopifyError(error, input.replaySafe ?? false);
	}

	// A 200 does not mean the operation ran. Every failure Shopify documents
	// arrives here, so the body decides.
	const entries = errorEntries(raw.errors);
	const hasData = raw.data !== undefined && raw.data !== null;
	if (entries.length > 0) {
		const code = errorCode(entries);
		const message =
			entries[0]?.message ?? 'Shopify returned an error with no message';

		// GraphQL can return usable data beside errors, and Shopify does exactly
		// that for a field-level denial: a store plan that cannot read customer
		// PII answers `data.customers` with the rows and every denied field set
		// to null, plus an ACCESS_DENIED entry. Throwing there would discard
		// rows the caller is allowed to see, so a field-level denial with data
		// present is surfaced as a warning and the call succeeds.
		//
		// Every entry has to be a field-level denial. One permitted code
		// followed by, say, INTERNAL_SERVER_ERROR means the response is
		// incomplete for a reason the caller has to know about, so it fails.
		const allFieldLevel = entries.every(
			(entry) => entry.extensions?.code === 'ACCESS_DENIED',
		);
		if (hasData && allFieldLevel) {
			input.onPartial?.(message);
			return {
				data: raw.data as T,
				currentlyAvailable:
					raw.extensions?.cost?.throttleStatus?.currentlyAvailable,
			};
		}

		const graphqlError = new ShopifyAPIError(message, {
			status: code === 'THROTTLED' ? 429 : 200,
			code,
			// A throttled request was rejected before it ran, so replaying it
			// cannot apply anything twice, even for a mutation.
			replaySafe: code === 'THROTTLED' || (input.replaySafe ?? false),
			retryAfter: delayFromRawError(raw),
		});
		replayMeta.set(graphqlError, {
			replaySafe: graphqlError.replaySafe,
			transportFailure: false,
		});
		throw graphqlError;
	}

	if (!hasData) {
		throw new ShopifyAPIError(
			'Shopify returned no data and no errors for this operation',
			{ status: 200, replaySafe: input.replaySafe ?? false },
		);
	}

	return {
		data: raw.data as T,
		currentlyAvailable:
			raw.extensions?.cost?.throttleStatus?.currentlyAvailable,
	};
}

/** Reads the documented backoff out of a throttled response body. */
// unknown: only `errors` and `extensions` are read here, and both are
// narrowed below; the data half belongs to the caller's output schema.
function delayFromRawError(raw: GraphqlEnvelope<unknown>): number | undefined {
	// MAX_COST_EXCEEDED and THROTTLED carry the cost detail under the first
	// error's extensions when they are reported as an array.
	if (Array.isArray(raw.errors)) {
		const cost = raw.extensions?.cost;
		if (cost) {
			return throttleDelayMs(cost.throttleStatus, cost.requestedQueryCost);
		}
	}
	return undefined;
}

/**
 * Replay safety per error, keyed by the error object.
 *
 * Core's `ApiError` must reach callers unchanged (R8: its `status` and
 * `retryAfter` are what the 429 handler matches), so the plugin cannot add a
 * field to it. A WeakMap carries the one extra fact the handlers need without
 * altering the error's identity, and entries are collected with the error.
 */
type ReplayMeta = {
	/** Safe to send the same request again without changing provider state. */
	replaySafe: boolean;
	/** The request never reached the provider. */
	transportFailure: boolean;
};

const replayMeta = new WeakMap<Error, ReplayMeta>();

/** Replay metadata for an error, or undefined when it was not recorded. */
export function getReplayMeta(error: Error): ReplayMeta | undefined {
	return replayMeta.get(error);
}

/**
 * Records replay safety for an error. Exported so a test can reproduce what
 * the client does for an error it cannot attach a field to, such as core's
 * `ApiError`.
 */
export function recordReplayMeta(error: Error, meta: ReplayMeta): void {
	replayMeta.set(error, meta);
}

/**
 * `shopDomain` is stored as the `<shop>.myshopify.com` host. Accepting a bare
 * handle or a full admin URL keeps a pasted value from failing at request time
 * with a DNS error that reads like a bad token.
 *
 * The result must be a real Shopify host: the access token is attached to the
 * request, so a typo or a tampered stored value would otherwise send that token
 * to whatever server the value names.
 */
export function normaliseShopDomain(value: string): string {
	const trimmed = value.trim();
	if (!trimmed) {
		throw new ShopifyAPIError(
			'A shop domain is required, e.g. my-store.myshopify.com',
		);
	}
	if (trimmed.includes('@')) {
		// `https://user:pass@host` would put credentials in front of the host.
		throw new ShopifyAPIError('A shop domain cannot contain credentials');
	}
	const withoutScheme = trimmed.replace(/^https?:\/\//i, '');
	const host = (withoutScheme.split('/')[0] ?? '').toLowerCase();
	if (host.includes(':')) {
		// A port is not part of a Shopify admin host, and `host:port` would send
		// the token to an address the caller did not mean.
		throw new ShopifyAPIError('A shop domain cannot include a port');
	}
	const cleaned = host.includes('.') ? host : `${host}.myshopify.com`;
	if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(cleaned)) {
		throw new ShopifyAPIError(
			`"${value}" is not a Shopify shop domain; it must end in .myshopify.com`,
		);
	}
	return cleaned;
}

// unknown: a thrown value can be an ApiError, a transport Error, or anything
// else, so each case is narrowed by an instanceof check.
function toShopifyError(
	error: unknown,
	replaySafe: boolean,
): ApiError | ShopifyAPIError {
	if (error instanceof ApiError) {
		// Passed through unchanged, as R8 requires. A Shopify error body can
		// echo request fields, but `ApiError.body` is already redacted by core
		// for the query params it knows, and the token travels in a header.
		replayMeta.set(error, { replaySafe, transportFailure: false });
		return error;
	}
	if (error instanceof ShopifyAPIError) {
		replayMeta.set(error, {
			replaySafe,
			transportFailure: error.transportFailure,
		});
		return error;
	}
	// A reset, DNS failure or abort may still have reached Shopify before the
	// connection dropped for a write, so replay safety follows the operation:
	// only reads and explicitly replayable calls are safe to send again.
	const wrapped = new ShopifyAPIError(
		error instanceof Error ? error.message : 'Unknown error',
		{
			transportFailure: true,
			replaySafe,
		},
	);
	replayMeta.set(wrapped, { replaySafe, transportFailure: true });
	return wrapped;
}
