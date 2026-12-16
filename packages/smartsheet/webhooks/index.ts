import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { makeSmartsheetRequest, tryGetStoredKey } from '../client';
import type { SmartsheetContext } from '../index';

// Smartsheet webhooks (developers.smartsheet.com/api/smartsheet/guides/webhooks):
// - enabling a webhook, and every 100 callbacks after that, sends a
//   verification request: a `Smartsheet-Hook-Challenge` header and a body of
//   only `{ challenge, webhookId }`. The answer echoes the value in the
//   `Smartsheet-Hook-Response` header or a `smartsheetHookResponse` field.
// - every callback is signed: `Smartsheet-Hmac-SHA256` is the hex HMAC-SHA256
//   of the body with the webhook's `sharedSecret`. Each webhook (one per sheet)
//   has its own secret, so a tenant with several webhooks has several secrets:
//   the secret is looked up by the callback's `webhookId` (see secretFor).
// - event callbacks carry `scope` (`sheet` or `plan`), `scopeObjectId` and a
//   "skinny" `events` list; status change callbacks carry `newWebhookStatus`.
// Every match reads the body: Hub keeps no signature headers for retries.

const SIGNATURE_HEADER = 'smartsheet-hmac-sha256';
const CHALLENGE_HEADER = 'smartsheet-hook-challenge';

// Smartsheet ids are 64-bit integers sent as JSON numbers; they are read as
// numbers or digit strings.
const id = z.union([z.number(), z.string().regex(/^\d+$/)]);

const callbackCore = {
	webhookId: id,
	scopeObjectId: id.nullish(),
	nonce: z.string().nullish(),
	timestamp: z.string().nullish(),
};

/** One event of a sheet callback: what changed, never the changed data. */
const SheetEventSchema = z.looseObject({
	objectType: z.string(),
	eventType: z.string(),
	id: id.nullish(),
	rowId: id.nullish(),
	columnId: id.nullish(),
	userId: id.nullish(),
	changeAgent: z.string().nullish(),
	timestamp: z.string().nullish(),
});

/** One event of a plan callback (a user's seat type changed). */
const PlanEventSchema = z.looseObject({
	objectType: z.string(),
	eventType: z.string(),
	planId: id.nullish(),
	userId: id.nullish(),
	emailAddress: z.string().nullish(),
	seatType: z.string().nullish(),
	timestamp: z.string().nullish(),
});

export const SmartsheetVerificationSchema = z.looseObject({
	challenge: z.string().min(1),
	webhookId: id,
});

export const SmartsheetStatusChangeSchema = z.looseObject({
	...callbackCore,
	scope: z.string().nullish(),
	newWebhookStatus: z.string().min(1),
});

export const SmartsheetSheetCallbackSchema = z.looseObject({
	...callbackCore,
	scope: z.literal('sheet'),
	newWebhookStatus: z.null().optional(),
	events: z.array(SheetEventSchema),
});

export const SmartsheetPlanCallbackSchema = z.looseObject({
	...callbackCore,
	scope: z.literal('plan'),
	newWebhookStatus: z.null().optional(),
	events: z.array(PlanEventSchema),
});

const VerificationAnswerSchema = z.object({
	smartsheetHookResponse: z.string(),
});

/**
 * Parses a callback body. Smartsheet ids are 64-bit integers sent as JSON
 * numbers, so one past 2^53 is read as its decimal string (the id schemas take
 * digit strings) rather than a rounded number. Callbacks hold ids, types,
 * timestamps and emails, no free text, so such a number only ever follows a
 * key's colon.
 */
// `unknown` because a webhook body is untrusted text or JSON until parsed.
function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	const exact = value.replace(
		/("\s*:\s*)(-?\d{16,})(?=\s*[,}\]])/g,
		(whole, lead: string, digits: string) =>
			Number.isSafeInteger(Number(digits)) ? whole : `${lead}"${digits}"`,
	);
	try {
		return JSON.parse(exact);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
	return undefined;
}

/**
 * Checks `Smartsheet-Hmac-SHA256` against the raw body: the hex HMAC-SHA256
 * of the body keyed with the webhook's shared secret.
 */
export function verifySmartsheetSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER)?.trim();
	if (!secret || !signature || request.rawBody === undefined) return false;
	if (!/^[0-9a-f]{64}$/i.test(signature)) return false;
	const digest = createHmac('sha256', secret).update(request.rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'hex'));
}

/** The callback's `webhookId`, read from the raw text so a 64-bit id keeps every digit. */
function webhookIdOf(raw: unknown): string | undefined {
	const text =
		typeof raw === 'string'
			? raw
			: raw === undefined
				? ''
				: JSON.stringify(raw);
	return /"webhookId"\s*:\s*"?(\d{1,20})"?/.exec(text)?.[1];
}

/** A looked-up secret is reused this long. */
const SECRET_TTL_MS = 5 * 60_000;
/** A webhook id the account can't read is not asked for again this long. */
const MISSING_TTL_MS = 60_000;
const MAX_CACHED = 1_000;
/**
 * Secret lookups (API calls) per tenant per minute. A callback names any
 * webhook id it likes, so forged callbacks with random ids would otherwise
 * spend the tenant's 300 requests a minute; past this, a callback whose
 * secret isn't cached is refused (Smartsheet retries real ones later).
 */
const MAX_LOOKUPS_PER_MINUTE = 10;
const LOOKUP_WINDOW_MS = 60_000;

type CachedSecret = { secret?: string; fetchedAt: number; webhookId: string };
/**
 * Keyed by the account's API token and the webhook id, so two accounts in one
 * process (two plugin instances on the default tenant) never share a secret.
 */
const secretCache = new Map<string, CachedSecret>();
const lookupTimes = new Map<string, number[]>();
/**
 * How many times each webhook's secret was reset in this process. A lookup
 * that sees the count change while it was in flight may hold the old secret,
 * so it stores nothing.
 */
const resetCounts = new Map<string, number>();

/** Sets a value, dropping the oldest entries past MAX_CACHED (never all of them). */
function remember<V>(map: Map<string, V>, key: string, value: V): void {
	map.delete(key);
	while (map.size >= MAX_CACHED) {
		const oldest = map.keys().next();
		if (oldest.done) break;
		map.delete(oldest.value);
	}
	map.set(key, value);
}

/** Drops every looked-up webhook secret and lookup count (tests). */
export function clearSmartsheetWebhookSecrets(): void {
	secretCache.clear();
	lookupTimes.clear();
	resetCounts.clear();
}

/**
 * Forgets the cached secret of a webhook, for every account: after
 * `webhooks.resetSharedSecret` the old secret must stop verifying at once.
 */
export function forgetSmartsheetWebhookSecret(webhookId: string): void {
	for (const [key, entry] of secretCache) {
		if (entry.webhookId === webhookId) secretCache.delete(key);
	}
	// Lookups still in flight read the secret before the reset: see secretFor.
	remember(resetCounts, webhookId, (resetCounts.get(webhookId) ?? 0) + 1);
}

/** Counts one lookup for the tenant; false when it has used its minute's lookups. */
function takeLookup(tenant: string): boolean {
	const now = Date.now();
	const recent = (lookupTimes.get(tenant) ?? []).filter(
		(time) => now - time < LOOKUP_WINDOW_MS,
	);
	const allowed = recent.length < MAX_LOOKUPS_PER_MINUTE;
	if (allowed) recent.push(now);
	remember(lookupTimes, tenant, recent);
	return allowed;
}

/**
 * The account's API token in a webhook context: the `key` option for the
 * default tenant, otherwise the `api_key` stored on the tenant's account.
 */
async function apiTokenOf(ctx: SmartsheetContext): Promise<string | undefined> {
	if ((ctx.tenantId ?? 'default') === 'default' && ctx.options.key) {
		return ctx.options.key;
	}
	// Without a database (plugin options only) there is no keys accessor.
	return tryGetStoredKey(
		() => ctx.keys?.get_api_key() ?? Promise.resolve(undefined),
	);
}

/**
 * The `sharedSecret` of the webhook a callback names, from
 * `GET /webhooks/{webhookId}` with the tenant's own token (so a tenant only
 * ever reads its own webhooks), cached per token and webhook. `refresh` reads
 * it again (the cached one failed: the secret may have been reset). Reads
 * count against the tenant's lookups; past them only an unexpired cached
 * secret is used, and a callback that needs a read is answered 503 (thrown
 * here), which Smartsheet retries; so is one whose read a reset overtook. `fetched` says whether this call read it
 * from Smartsheet. A 429 or 5xx from the lookup is thrown as well.
 */
async function secretFor(
	ctx: SmartsheetContext,
	webhookId: string,
	refresh: boolean,
): Promise<{ secret?: string; fetched: boolean }> {
	const token = await apiTokenOf(ctx);
	if (!token) return { fetched: false };
	const cacheKey = JSON.stringify([token, webhookId]);
	const cached = secretCache.get(cacheKey);
	const age = cached ? Date.now() - cached.fetchedAt : Number.POSITIVE_INFINITY;
	const fresh =
		cached !== undefined &&
		(cached.secret ? age < SECRET_TTL_MS : age < MISSING_TTL_MS);
	if (fresh && !refresh) return { secret: cached.secret, fetched: false };
	if (!takeLookup(ctx.tenantId ?? 'default')) {
		throw new Error('Smartsheet webhook secret lookups are used up for now');
	}
	const resetsBefore = resetCounts.get(webhookId) ?? 0;
	let secret: string | undefined;
	try {
		// `unknown` fields because the body is untrusted provider JSON, narrowed below.
		const webhook = (await makeSmartsheetRequest(
			{ ...ctx, key: token },
			{
				method: 'GET',
				path: '/webhooks/{webhookId}',
				pathParameters: { webhookId },
			},
		)) as { sharedSecret?: unknown } | null;
		secret =
			typeof webhook?.sharedSecret === 'string' && webhook.sharedSecret
				? webhook.sharedSecret
				: undefined;
	} catch (error) {
		// Not this account's webhook (or gone): refuse, and remember for a minute.
		if (!(error instanceof ApiError) || ![403, 404].includes(error.status)) {
			throw error;
		}
	}
	if ((resetCounts.get(webhookId) ?? 0) !== resetsBefore) {
		// The secret was reset while this read was in flight, so the answer may
		// be the old secret: store nothing, and answer this callback 503 so
		// Smartsheet sends it again and the next read gets the new secret.
		throw new Error(
			'The Smartsheet webhook secret was reset during the lookup',
		);
	}
	remember(secretCache, cacheKey, { secret, fetchedAt: Date.now(), webhookId });
	return { secret, fetched: true };
}

/**
 * Checks a callback's signature: first with the configured secret
 * (`webhookSecret` or the stored `webhook_signature`), then with the secret of
 * the webhook the callback names.
 */
async function verifiedFor(
	ctx: SmartsheetContext,
	request: WebhookRequest,
): Promise<boolean> {
	if (ctx.key && verifySmartsheetSignature(request, ctx.key)) return true;
	const signature = header(request.headers, SIGNATURE_HEADER)?.trim();
	if (!signature || !/^[0-9a-f]{64}$/i.test(signature)) return false;
	const webhookId = webhookIdOf(request.rawBody ?? request.payload);
	if (!webhookId) return false;
	const first = await secretFor(ctx, webhookId, false);
	if (first.secret && verifySmartsheetSignature(request, first.secret)) {
		return true;
	}
	// A secret read just now is current, and a webhook the account can't read
	// stays refused for a minute; only a cached secret may predate a reset.
	if (first.fetched || first.secret === undefined) return false;
	const again = await secretFor(ctx, webhookId, true);
	return (
		again.secret !== undefined &&
		again.secret !== first.secret &&
		verifySmartsheetSignature(request, again.secret)
	);
}

function signedCallback<T extends z.ZodType>(
	schema: T,
): CorsairWebhook<SmartsheetContext, unknown, z.output<T>> {
	return {
		match: (request) => schema.safeParse(parseBody(request.body)).success,
		handler: async (ctx, request) => {
			// Hub checked the signature before delivering (rule: hubVerified).
			if (request.hubVerified !== true) {
				let verified: boolean;
				try {
					verified = await verifiedFor(ctx, request);
				} catch {
					// A 429 or 5xx reading the webhook's secret, or the tenant's
					// lookups used up. Smartsheet retries a 503 for sheet and plan
					// webhooks; a plan webhook answered 500 or 401 is disabled
					// (guides/webhooks/webhook-callbacks), so the delivery gets 503.
					return {
						success: false,
						statusCode: 503,
						error: 'Could not read the webhook secret; retry later',
					};
				}
				if (!verified) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Smartsheet-Hmac-SHA256 signature',
					};
				}
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Smartsheet callback',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

/**
 * The verification request: answered with the challenge in both the
 * `Smartsheet-Hook-Response` header and the `smartsheetHookResponse` field,
 * as Smartsheet accepts either. It carries no signature of its own.
 */
const verification: CorsairWebhook<
	SmartsheetContext,
	unknown,
	z.output<typeof VerificationAnswerSchema>
> = {
	match: (request) =>
		SmartsheetVerificationSchema.safeParse(parseBody(request.body)).success,
	handler: async (_ctx, request) => {
		const parsed = SmartsheetVerificationSchema.safeParse(
			parseBody(request.rawBody ?? request.payload),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Smartsheet verification request',
			};
		}
		const challenge = parsed.data.challenge;
		return {
			success: true,
			responseHeaders: { 'Smartsheet-Hook-Response': challenge },
			returnToSender: { smartsheetHookResponse: challenge },
			data: { smartsheetHookResponse: challenge },
		};
	},
};

export const smartsheetWebhooksNested = {
	webhook: {
		verification,
		statusChanged: signedCallback(SmartsheetStatusChangeSchema),
	},
	sheet: {
		events: signedCallback(SmartsheetSheetCallbackSchema),
	},
	plan: {
		events: signedCallback(SmartsheetPlanCallbackSchema),
	},
};

export const smartsheetWebhookSchemas = {
	'webhook.verification': {
		description:
			'Smartsheet checks the callback URL when a webhook is enabled and every 100 callbacks; the plugin echoes the challenge.',
		payload: SmartsheetVerificationSchema,
		response: VerificationAnswerSchema,
	},
	'webhook.statusChanged': {
		description:
			'Smartsheet disabled or re-enabled a webhook (newWebhookStatus), for example after the owner lost access to the sheet.',
		payload: SmartsheetStatusChangeSchema,
	},
	'sheet.events': {
		description:
			'Rows, cells, columns, comments, discussions or attachments of a watched sheet changed. Each event names the object and the change; read the sheet for the data.',
		payload: SmartsheetSheetCallbackSchema,
	},
	'plan.events': {
		description:
			"A plan-scoped webhook event, such as a user's seat type changing.",
		payload: SmartsheetPlanCallbackSchema,
	},
};

/** A Smartsheet request: its headers, or a body only Smartsheet sends. */
export function matchSmartsheetWebhook(request: RawWebhookRequest): boolean {
	if (
		header(request.headers, SIGNATURE_HEADER) ||
		header(request.headers, CHALLENGE_HEADER)
	) {
		return true;
	}
	const body = parseBody(request.body);
	return (
		SmartsheetVerificationSchema.safeParse(body).success ||
		SmartsheetStatusChangeSchema.safeParse(body).success ||
		SmartsheetSheetCallbackSchema.safeParse(body).success ||
		SmartsheetPlanCallbackSchema.safeParse(body).success
	);
}

/**
 * Each tenant owns its webhooks: a delivery whose URL names no tenant routes
 * to the account that stores its `webhookId` as `webhook_id`. A tenant with
 * several webhooks (one per sheet) puts `?tenantId=<tenant>` in each
 * callbackUrl instead. The id is read from the raw text, so a 64-bit id keeps
 * every digit.
 */
export function matchSmartsheetTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const found = webhookIdOf(request.body ?? null);
	return found ? { linkType: 'webhook_id', externalId: found } : null;
}
