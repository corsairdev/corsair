import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { makeConfigCatRequest, tryGetStoredKey } from '../client';
import type { ConfigCatContext } from '../index';

/**
 * The request body to set on a ConfigCat webhook (`content` in webhooks.create)
 * so this plugin receives every change field ConfigCat offers. ConfigCat
 * replaces each ##Variable## when it sends the request; ##ChangeDetails## is a
 * JSON array. https://configcat.com/docs/advanced/notifications-webhooks/
 */
export const CONFIGCAT_WEBHOOK_CONTENT =
	'{"configId":"##ConfigId##","configName":"##ConfigName##","environmentId":"##EnvironmentId##","environmentName":"##EnvironmentName##","url":"##URL##","changeNotes":"##ChangeNotes##","changedBy":"##ChangedBy##","changeDetails":##ChangeDetails##}';

const changeDetail = z.looseObject({
	settingKey: z.string(),
	event: z.string(),
	details: z.string().nullish(),
});

const configChanged = z.looseObject({
	configId: z.string().nullish(),
	configName: z.string().nullish(),
	environmentId: z.string().nullish(),
	environmentName: z.string().nullish(),
	url: z.string().nullish(),
	changeNotes: z.string().nullish(),
	changedBy: z.string().nullish(),
	changeDetails: z.array(changeDetail).nullish(),
	/** The raw body, when the webhook's body template is not a JSON object. */
	body: z.string().optional(),
});

export type ConfigCatConfigChangedEvent = z.output<typeof configChanged>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
}

/**
 * ConfigCat sends a request id and a send time with every webhook call. Both
 * survive Hub's stored-header filter (it drops auth, token, key, secret and
 * signature headers), so Hub retries still route here.
 */
function deliveryHeaders(headers: RawWebhookRequest['headers']) {
	const id = header(headers, 'x-configcat-webhook-id');
	const timestamp = header(headers, 'x-configcat-webhook-timestamp');
	return id && timestamp && /^\d+$/.test(timestamp)
		? { id, timestamp }
		: undefined;
}

function rawText(value: unknown): string {
	if (value === undefined || value === null) return '';
	if (typeof value === 'string') return value;
	if (Buffer.isBuffer(value)) return value.toString('utf8');
	return JSON.stringify(value);
}

/** The body as the event: a JSON object as is, anything else as `body`. */
function eventOf(request: WebhookRequest): unknown {
	const source =
		request.rawBody !== undefined ? request.rawBody : request.payload;
	if (source !== null && typeof source === 'object' && !Buffer.isBuffer(source))
		return source;
	const text = rawText(source);
	if (!text.trim()) return {};
	try {
		const parsed: unknown = JSON.parse(text);
		if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed))
			return parsed;
	} catch {
		// Not JSON: the webhook uses a plain-text body template.
	}
	return { body: text };
}

/**
 * A delivery with its signature header, sent within the last hour (ConfigCat
 * stamps the send time and retries a failed call up to 5 times).
 */
function recentDelivery(request: WebhookRequest) {
	const delivery = deliveryHeaders(request.headers);
	const signatures = header(
		request.headers,
		'x-configcat-webhook-signature-v1',
	);
	if (!delivery || !signatures) return undefined;
	const maxAgeSeconds = 60 * 60;
	const futureSkewSeconds = 5 * 60;
	const ageSeconds = Math.floor(Date.now() / 1000) - Number(delivery.timestamp);
	if (ageSeconds > maxAgeSeconds || ageSeconds < -futureSkewSeconds)
		return undefined;
	return { ...delivery, signatures };
}

/**
 * Verifies `X-ConfigCat-Webhook-Signature-V1`: base64 HMAC-SHA-256 of the
 * request id, the timestamp and the raw body, keyed with the webhook's signing
 * key. The header lists one signature per signing key, comma-separated.
 */
export function verifyConfigCatSignature(
	request: WebhookRequest,
	signingKey: string,
) {
	const delivery = recentDelivery(request);
	if (!delivery || !signingKey) return false;
	const signatures = delivery.signatures;
	const expected = createHmac('sha256', signingKey)
		.update(delivery.id + delivery.timestamp + rawText(request.rawBody))
		.digest();
	return signatures.split(',').some((signature) => {
		const received = Buffer.from(signature.trim(), 'base64');
		return (
			received.length === expected.length && timingSafeEqual(received, expected)
		);
	});
}

/** Signing keys read for a config and environment are reused this long. */
const KEYS_TTL_MS = 5 * 60_000;
/** A config the account can't read (or with no webhook) is not asked for again this long. */
const MISSING_TTL_MS = 60_000;
/** Cached keys that fail are read again at most this often (a rotated key). */
const REFRESH_AFTER_MS = 30_000;
/** Cached configs and environments; past this the oldest entry goes first. */
const MAX_CACHED = 1_000;
/**
 * The most webhooks one lookup reads keys from. A config and environment with
 * more is read in batches: each lookup reads the next ten (back to the first
 * after the last), keeping the keys the earlier batches of the same cycle
 * found while they are under five minutes old.
 */
const MAX_WEBHOOKS = 10;
/**
 * API lookups (a config and environment not cached, or a refresh) one tenant
 * and API key may start per minute. Anyone can post a delivery naming random
 * ids, so each tenant's key gets a budget; a real account has few configs.
 */
const MAX_LOOKUPS_PER_MINUTE = 20;
const LOOKUP_WINDOW_MS = 60_000;

/**
 * `next`: where the next lookup's batch starts (0 = every webhook read).
 * `fetchedAt`: when this discovery cycle read its first batch, so keys an
 * earlier batch found expire on time.
 */
type CachedKeys = { keys: string[]; fetchedAt: number; next: number };
const keyCache = new Map<string, CachedKeys>();
type LookupBudget = { windowStart: number; used: number };
const lookupBudgets = new Map<string, LookupBudget>();

/** Drops every signing key read from the API and every lookup budget (tests). */
export function clearConfigCatWebhookKeys(): void {
	keyCache.clear();
	lookupBudgets.clear();
}

/** Stores an entry as the newest; past `max` entries the oldest is dropped (a Map keeps insertion order). */
export function setNewest<V>(
	map: Map<string, V>,
	key: string,
	value: V,
	max: number,
): void {
	map.delete(key);
	map.set(key, value);
	while (map.size > max) {
		const oldest = map.keys().next().value;
		if (oldest === undefined) break;
		map.delete(oldest);
	}
}

/** A tenant's key spent its lookups for this minute: the delivery is refused with 429 and ConfigCat retries it. */
class LookupLimitError extends Error {}

/** Takes one lookup from the owner's budget for the current minute. */
function takeLookup(owner: string): boolean {
	const now = Date.now();
	const current = lookupBudgets.get(owner);
	const budget =
		current && now - current.windowStart < LOOKUP_WINDOW_MS
			? current
			: { windowStart: now, used: 0 };
	if (budget.used >= MAX_LOOKUPS_PER_MINUTE) return false;
	budget.used += 1;
	setNewest(lookupBudgets, owner, budget, MAX_CACHED);
	return true;
}

/**
 * The Public API credentials in a webhook context: the `key` option for the
 * default tenant, otherwise the `api_key` stored on the tenant's account.
 */
async function apiKeyOf(ctx: ConfigCatContext): Promise<string | undefined> {
	if ((ctx.tenantId ?? 'default') === 'default' && ctx.options.key) {
		return ctx.options.key;
	}
	// Without a database (plugin options only) there is no keys accessor.
	return tryGetStoredKey(
		() => ctx.keys?.get_api_key() ?? Promise.resolve(undefined),
	);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * The config and environment a delivery names (CONFIGCAT_WEBHOOK_CONTENT puts
 * both in the body). Read before verification only to pick which webhooks'
 * signing keys to try.
 */
function scopeOf(request: WebhookRequest) {
	const event = eventOf(request) as Record<string, unknown>;
	const { configId, environmentId } = event;
	return typeof configId === 'string' &&
		UUID.test(configId) &&
		typeof environmentId === 'string' &&
		UUID.test(environmentId)
		? { configId, environmentId }
		: undefined;
}

// `unknown` because these answers are untrusted provider JSON, narrowed below.
type Loose = Record<string, unknown> | null | undefined;

/**
 * The signing keys of every webhook on a config and environment, read with
 * the tenant's own credentials (so a tenant only ever reads its own
 * webhooks): the config's product, the product's webhooks, then each
 * matching webhook's key1 and key2. Each webhook has its own keys, and a
 * tenant can have webhooks on many configs, environments and products.
 * Cached per tenant, API key, config and environment; `refresh` reads them again,
 * at most every 30 seconds.
 */
async function signingKeysFor(
	ctx: ConfigCatContext,
	scope: { configId: string; environmentId: string },
	refresh: boolean,
): Promise<string[]> {
	const key = await apiKeyOf(ctx);
	if (!key) return [];
	// Keyed by the credentials too (in memory only): keys read with one
	// account's API key never verify a delivery for another plugin instance or
	// tenant. A JSON array, so no two parts can run into each other.
	const owner = JSON.stringify([ctx.tenantId ?? 'default', key]);
	const cacheKey = JSON.stringify([
		ctx.tenantId ?? 'default',
		key,
		scope.configId,
		scope.environmentId,
	]);
	const cached = keyCache.get(cacheKey);
	const age = cached ? Date.now() - cached.fetchedAt : Number.POSITIVE_INFINITY;
	const fresh = cached?.keys.length ? age < KEYS_TTL_MS : age < MISSING_TTL_MS;
	// Unread webhooks left (`next`): a failed check reads the next batch at once.
	const refreshDue = age >= REFRESH_AFTER_MS || (cached?.next ?? 0) > 0;
	if (cached && fresh && !(refresh && refreshDue)) {
		return cached.keys;
	}
	if (!takeLookup(owner)) throw new LookupLimitError();
	const call = { key, options: ctx.options };
	const start = cached?.next ?? 0;
	// A batch continues the discovery cycle only while that cycle's keys are
	// fresh: expired keys (a webhook deleted since) never carry into a new
	// entry. An expired cycle starts again from the first webhook.
	const carry = start > 0 && cached !== undefined && age < KEYS_TTL_MS;
	const keys: string[] = carry ? [...cached.keys] : [];
	let fetchedAt = carry ? cached.fetchedAt : Date.now();
	let next = 0;
	try {
		const config = (await makeConfigCatRequest(call, {
			method: 'GET',
			path: '/v1/configs/{configId}',
			pathParameters: { configId: scope.configId },
		})) as Loose;
		const productId = (config?.product as Loose)?.productId;
		if (typeof productId === 'string') {
			const webhooks = await makeConfigCatRequest(call, {
				method: 'GET',
				path: '/v1/products/{productId}/webhooks',
				pathParameters: { productId },
			});
			const ids = (Array.isArray(webhooks) ? (webhooks as Loose[]) : [])
				.filter(
					(webhook) =>
						(webhook?.config as Loose)?.configId === scope.configId &&
						(webhook?.environment as Loose)?.environmentId ===
							scope.environmentId,
				)
				.map((webhook) => webhook?.webhookId)
				.filter((id): id is number => typeof id === 'number');
			const from = carry && start < ids.length ? start : 0;
			if (from === 0) {
				keys.length = 0;
				fetchedAt = Date.now();
			}
			next = from + MAX_WEBHOOKS < ids.length ? from + MAX_WEBHOOKS : 0;
			for (const webhookId of ids.slice(from, from + MAX_WEBHOOKS)) {
				let pair: Loose;
				try {
					pair = (await makeConfigCatRequest(call, {
						method: 'GET',
						path: '/v1/webhooks/{webhookId}/keys',
						pathParameters: { webhookId: String(webhookId) },
					})) as Loose;
				} catch (error) {
					// A webhook deleted after the list was read: the others still count.
					if (error instanceof ApiError && error.status === 404) continue;
					throw error;
				}
				for (const signingKey of [pair?.key1, pair?.key2]) {
					if (
						typeof signingKey === 'string' &&
						signingKey &&
						!keys.includes(signingKey)
					) {
						keys.push(signingKey);
					}
				}
			}
		}
	} catch (error) {
		// Credentials ConfigCat refuses (401), or not this account's config, or
		// gone (403, 404): refuse the delivery, and remember for a minute.
		// Anything else (a 429, a 5xx) fails the delivery so ConfigCat retries it.
		if (
			!(error instanceof ApiError) ||
			![401, 403, 404].includes(error.status)
		) {
			throw error;
		}
		// Keys an earlier batch carried over don't count for a config that is gone.
		keys.length = 0;
		next = 0;
	}
	setNewest(keyCache, cacheKey, { keys, fetchedAt, next }, MAX_CACHED);
	return keys;
}

/**
 * Checks a delivery's signature: first with the configured signing key
 * (`webhookSecret` or the stored `webhook_signature`), then with the keys of
 * the webhooks on the config and environment the delivery names.
 */
async function verifiedFor(
	ctx: ConfigCatContext,
	request: WebhookRequest,
): Promise<boolean> {
	if (ctx.key && verifyConfigCatSignature(request, ctx.key)) return true;
	// Cheap checks first: nothing is read from the API for an unsigned or stale request.
	if (!recentDelivery(request)) return false;
	const scope = scopeOf(request);
	if (!scope) return false;
	const keys = await signingKeysFor(ctx, scope, false);
	if (keys.some((signingKey) => verifyConfigCatSignature(request, signingKey)))
		return true;
	const again = await signingKeysFor(ctx, scope, true);
	return again.some(
		(signingKey) =>
			!keys.includes(signingKey) &&
			verifyConfigCatSignature(request, signingKey),
	);
}

function webhook(): CorsairWebhook<
	ConfigCatContext,
	unknown,
	ConfigCatConfigChangedEvent
> {
	return {
		match: (request) => Boolean(deliveryHeaders(request.headers)),
		handler: async (ctx, request) => {
			let verified = request.hubVerified === true;
			if (!verified) {
				try {
					verified = await verifiedFor(ctx, request);
				} catch (error) {
					if (!(error instanceof LookupLimitError)) throw error;
					return {
						success: false,
						statusCode: 429,
						error: 'Too many ConfigCat signing-key lookups; retry later',
					};
				}
			}
			if (!verified) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid ConfigCat webhook signature',
				};
			}
			const parsed = configChanged.safeParse(eventOf(request));
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid ConfigCat webhook body',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const configcatWebhooks = {
	configs: {
		changed: webhook(),
	},
};

export function matchConfigCatWebhook(request: RawWebhookRequest) {
	return Boolean(deliveryHeaders(request.headers));
}

/**
 * The organization a delivery belongs to. With CONFIGCAT_WEBHOOK_CONTENT the
 * body's `url` is the change's dashboard link,
 * https://app.configcat.com/v2/{organizationId}/{productId}/{configId}/{environmentId}.
 */
export function organizationIdOf(body: unknown): string | undefined {
	if (body === null || typeof body !== 'object') return undefined;
	const url = (body as Record<string, unknown>).url;
	if (typeof url !== 'string') return undefined;
	const id = /^https:\/\/app\.configcat\.com\/v2\/([^/?#]+)\//.exec(url)?.[1];
	return id && UUID.test(id) ? id.toLowerCase() : undefined;
}

/**
 * Routes a delivery to the account whose stored organization_id is the
 * organization the delivery names (X30: the tenant's own id, not the shared
 * endpoint). The signature is still checked with that account's own keys.
 */
export function matchConfigCatTenantWebhook(request: RawWebhookRequest) {
	if (!deliveryHeaders(request.headers)) return null;
	const body =
		typeof request.body === 'string' ? safeJson(request.body) : request.body;
	const externalId = organizationIdOf(body);
	return externalId ? { linkType: 'organization_id', externalId } : null;
}

function safeJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

export const configcatWebhookSchemas = {
	'configs.changed': {
		description:
			"ConfigCat published changes to a config in one environment. With the body template CONFIGCAT_WEBHOOK_CONTENT the event carries the config, environment, change notes, author and per-flag change details, and the plugin verifies it with the signing keys of that config and environment's webhooks (read with the account's API key) or a stored signing key.",
		payload: configChanged,
	},
};
