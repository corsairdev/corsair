import { createPublicKey, timingSafeEqual, verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { FitbitContext } from '../index';

/**
 * Google Health API webhooks (https://developers.google.com/health/notifications).
 *
 * A subscriber (set up by the app in its Google Cloud project) gets an HTTPS
 * POST with the subscriber's `endpointAuthorization.secret` in the
 * `Authorization` header and, on notifications, a Tink ECDSA P-256
 * signature of the raw body in `GOOGLE-HEALTH-API-SIGNATURE`. The body is a
 * JSON array of 1 to 99 notifications, each `{ data: { version,
 * clientProvidedSubscriptionName, healthUserId, operation, dataType,
 * intervals, recordId? } }`; a delivery can name several users.
 */

/** Google's public keyset for the signatures, rotated every 30 days. */
export const FITBIT_WEBHOOK_KEYSET_URL =
	'https://www.gstatic.com/googlehealthapi/webhooks/webhooks_public_keyset.json';

const SIGNATURE_HEADER = 'google-health-api-signature';
const VERIFICATION_USER_AGENT = 'Google-Health-API-Webhooks';

const civilDate = z.looseObject({
	year: z.number().int().nullish(),
	month: z.number().int().nullish(),
	day: z.number().int().nullish(),
});
const civilTime = z.looseObject({
	hours: z.number().int().nullish(),
	minutes: z.number().int().nullish(),
	seconds: z.number().int().nullish(),
});
const interval = z.looseObject({
	physicalTimeInterval: z
		.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
		})
		.nullish(),
	civilDateTimeInterval: z
		.looseObject({
			startDateTime: z
				.looseObject({ date: civilDate.nullish(), time: civilTime.nullish() })
				.nullish(),
			endDateTime: z
				.looseObject({ date: civilDate.nullish(), time: civilTime.nullish() })
				.nullish(),
		})
		.nullish(),
	civilIso8601TimeInterval: z
		.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
		})
		.nullish(),
});

/** One notification: which user's data of which type changed, and when. */
export const FitbitNotificationSchema = z.looseObject({
	data: z.looseObject({
		version: z.string().nullish(),
		clientProvidedSubscriptionName: z.string().nullish(),
		healthUserId: z.string().min(1),
		operation: z.string().describe('`UPSERT` or `DELETE`.'),
		dataType: z
			.string()
			.min(1)
			.describe('The data type token, such as `steps` or `sleep`.'),
		intervals: z.array(interval).nullish(),
		recordId: z
			.string()
			.nullish()
			.describe(
				'The deleted record, for a DELETE of an identifiable data type.',
			),
	}),
});

/** A delivery: 1 to 99 notifications, possibly for several users. */
export const FitbitNotificationBatchSchema = z
	.array(FitbitNotificationSchema)
	.min(1)
	.max(99);

/** The endpoint check Google sends when a subscriber is created or its endpoint changes. */
export const FitbitVerificationSchema = z
	.object({ type: z.literal('verification') })
	.strict();

export type FitbitNotification = z.output<typeof FitbitNotificationSchema>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() === name && typeof value === 'string') return value;
	}
}

// `unknown` because webhook bodies are untrusted JSON (or text) until parsed.
function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/**
 * The stored secrets: the subscriber's `endpointAuthorization.secret`, one
 * per line (a secret such as `Bearer abc` holds a space). Several lines cover
 * several subscribers and the overlap of a rotation.
 */
export function fitbitWebhookSecrets(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter((line) => line.length > 0);
}

/** The `Authorization` header matches one stored secret (constant-time per secret). */
export function fitbitAuthorizationMatches(
	request: Pick<WebhookRequest, 'headers'>,
	stored: string | undefined,
): boolean {
	const sent = header(request.headers, 'authorization');
	if (!sent) return false;
	const given = Buffer.from(sent);
	let matched = false;
	for (const secret of fitbitWebhookSecrets(stored)) {
		const expected = Buffer.from(secret);
		if (expected.length === given.length && timingSafeEqual(expected, given)) {
			matched = true;
		}
	}
	return matched;
}

type TinkKey = {
	keyId: number;
	prefix: 'TINK' | 'LEGACY' | 'RAW';
	key: ReturnType<typeof createPublicKey>;
};

/** Reads one protobuf varint at `at`; returns it and the next offset. */
function varint(bytes: Uint8Array, at: number): [number, number] {
	let value = 0;
	let shift = 0;
	let offset = at;
	for (;;) {
		const byte = bytes[offset];
		if (byte === undefined || shift > 28) throw new Error('bad varint');
		value |= (byte & 0x7f) << shift;
		offset += 1;
		if ((byte & 0x80) === 0) return [value >>> 0, offset];
		shift += 7;
	}
}

/** A big-endian coordinate as the 32 bytes P-256 needs (protobuf keeps a leading zero byte). */
function coordinate(bytes: Uint8Array): string {
	let start = 0;
	while (bytes.length - start > 32 && bytes[start] === 0) start += 1;
	if (bytes.length - start > 32) throw new Error('bad coordinate');
	const padded = new Uint8Array(32);
	padded.set(bytes.subarray(start), 32 - (bytes.length - start));
	return Buffer.from(padded).toString('base64url');
}

/**
 * A Tink `EcdsaPublicKey` (fields: version 1, params 2, x 3, y 4) as a
 * P-256 public key, the manual verification steps 3 to 5 of
 * https://developers.google.com/health/notifications#signature_verification.
 */
export function fitbitPublicKeyFromTink(value: string) {
	const bytes = new Uint8Array(Buffer.from(value, 'base64'));
	let x: Uint8Array | undefined;
	let y: Uint8Array | undefined;
	let offset = 0;
	while (offset < bytes.length) {
		const [tag, afterTag] = varint(bytes, offset);
		const field = tag >>> 3;
		const wire = tag & 7;
		if (wire === 0) {
			offset = varint(bytes, afterTag)[1];
		} else if (wire === 2) {
			const [length, start] = varint(bytes, afterTag);
			const chunk = bytes.subarray(start, start + length);
			if (field === 3) x = chunk;
			if (field === 4) y = chunk;
			offset = start + length;
		} else {
			throw new Error('unexpected protobuf wire type');
		}
	}
	if (!x || !y) throw new Error('EcdsaPublicKey without x and y');
	return createPublicKey({
		key: { kty: 'EC', crv: 'P-256', x: coordinate(x), y: coordinate(y) },
		format: 'jwk',
	});
}

// `unknown` because the keyset is fetched JSON, narrowed below.
export function fitbitKeysFromKeyset(keyset: unknown): TinkKey[] {
	if (typeof keyset !== 'object' || keyset === null) return [];
	const keys = (keyset as { key?: unknown }).key;
	if (!Array.isArray(keys)) return [];
	const out: TinkKey[] = [];
	for (const entry of keys) {
		if (typeof entry !== 'object' || entry === null) continue;
		const record = entry as Record<string, unknown>;
		const data = record.keyData as Record<string, unknown> | undefined;
		const prefix = record.outputPrefixType;
		if (
			record.status !== 'ENABLED' ||
			typeof record.keyId !== 'number' ||
			typeof data?.value !== 'string' ||
			data.typeUrl !==
				'type.googleapis.com/google.crypto.tink.EcdsaPublicKey' ||
			(prefix !== 'TINK' && prefix !== 'LEGACY' && prefix !== 'RAW')
		) {
			continue;
		}
		try {
			out.push({
				keyId: record.keyId >>> 0,
				prefix,
				key: fitbitPublicKeyFromTink(data.value),
			});
		} catch {
			// A key this code can't read is skipped; the others still verify.
		}
	}
	return out;
}

/**
 * Verifies `GOOGLE-HEALTH-API-SIGNATURE` over the raw body: a 5-byte Tink
 * prefix (version byte 0x01 for TINK, 0x00 for LEGACY, then the 4-byte key
 * id) and a DER ECDSA P-256 SHA-256 signature. LEGACY keys sign the body
 * with a zero byte appended, as Tink does.
 */
export function verifyFitbitSignature(
	rawBody: string,
	signature: string | undefined,
	keys: readonly TinkKey[],
): boolean {
	if (!signature) return false;
	const bytes = Buffer.from(signature, 'base64');
	const body = Buffer.from(rawBody, 'utf8');
	const attempts: { key: TinkKey; sig: Buffer; data: Buffer }[] = [];
	if (bytes.length > 5 && (bytes[0] === 0x01 || bytes[0] === 0x00)) {
		const keyId = bytes.readUInt32BE(1);
		for (const key of keys) {
			if (key.keyId !== keyId) continue;
			if (key.prefix === 'TINK' && bytes[0] === 0x01) {
				attempts.push({ key, sig: bytes.subarray(5), data: body });
			}
			if (key.prefix === 'LEGACY' && bytes[0] === 0x00) {
				attempts.push({
					key,
					sig: bytes.subarray(5),
					data: Buffer.concat([body, Buffer.from([0])]),
				});
			}
		}
	}
	for (const key of keys) {
		if (key.prefix === 'RAW') attempts.push({ key, sig: bytes, data: body });
	}
	return attempts.some(({ key, sig, data }) => {
		try {
			return verify('sha256', data, { key: key.key, dsaEncoding: 'der' }, sig);
		} catch {
			return false;
		}
	});
}

/** Keyset cache: refreshed hourly, and on an unknown key id at most once a minute. */
let cachedKeys: { keys: TinkKey[]; fetchedAt: number } | undefined;
const KEYSET_TTL_MS = 60 * 60 * 1000;
const KEYSET_MIN_REFRESH_MS = 60 * 1000;

async function fetchKeys(): Promise<TinkKey[]> {
	const response = await fetch(FITBIT_WEBHOOK_KEYSET_URL, {
		signal: AbortSignal.timeout(10_000),
	});
	if (!response.ok) throw new Error(`keyset HTTP ${response.status}`);
	const keys = fitbitKeysFromKeyset(await response.json());
	cachedKeys = { keys, fetchedAt: Date.now() };
	return keys;
}

/** For tests: forget the cached keyset. */
export function resetFitbitKeysetCache(): void {
	cachedKeys = undefined;
}

/**
 * `valid`, `invalid` (a bad or missing signature: Google discards the batch
 * on a 401, which is right), or `unavailable` when Google's keyset can't be
 * fetched. That is our failure, so the handler answers 503 and Google
 * retries with backoff instead of dropping the batch (Y96).
 */
async function checkSignature(
	request: WebhookRequest,
): Promise<'valid' | 'invalid' | 'unavailable'> {
	const raw = request.rawBody;
	const signature = header(request.headers, SIGNATURE_HEADER);
	if (raw === undefined || !signature) return 'invalid';
	const now = Date.now();
	let keys =
		cachedKeys && now - cachedKeys.fetchedAt < KEYSET_TTL_MS
			? cachedKeys.keys
			: undefined;
	try {
		keys = keys ?? (await fetchKeys());
	} catch {
		return 'unavailable';
	}
	if (verifyFitbitSignature(raw, signature, keys)) return 'valid';
	// A key Google rotated in since the last fetch: refresh once.
	if (cachedKeys && now - cachedKeys.fetchedAt >= KEYSET_MIN_REFRESH_MS) {
		let fresh: TinkKey[];
		try {
			fresh = await fetchKeys();
		} catch {
			return 'unavailable';
		}
		return verifyFitbitSignature(raw, signature, fresh) ? 'valid' : 'invalid';
	}
	return 'invalid';
}

function isVerification(request: RawWebhookRequest): boolean {
	return (
		FitbitVerificationSchema.safeParse(parseBody(request.body)).success &&
		(header(request.headers, 'user-agent') ?? '').includes(
			VERIFICATION_USER_AGENT,
		)
	);
}

const notifications: CorsairWebhook<
	FitbitContext,
	unknown,
	z.output<typeof FitbitNotificationBatchSchema>
> = {
	// Routes on the body: Hub retries and replays drop the Authorization and signature headers.
	match: (request) =>
		FitbitNotificationBatchSchema.safeParse(parseBody(request.body)).success,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true) {
			if (!fitbitAuthorizationMatches(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Authorization',
				};
			}
			const signature = await checkSignature(request);
			if (signature === 'unavailable') {
				return {
					success: false,
					statusCode: 503,
					error:
						"Google Health's signing keyset could not be fetched; retry later",
				};
			}
			if (signature === 'invalid') {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Google Health API signature',
				};
			}
		}
		const parsed = FitbitNotificationBatchSchema.safeParse(
			parseBody(request.rawBody ?? request.payload),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Google Health notification',
			};
		}
		const kept = await ownNotifications(ctx, parsed.data);
		const dropped = parsed.data.length - kept.length;
		return {
			success: true,
			data: kept,
			...(dropped > 0
				? {
						returnToSender: {
							kept: String(kept.length),
							dropped: String(dropped),
						},
					}
				: {}),
		};
	},
};

/**
 * Only the notifications about this tenant's own Google Health user (X30,
 * X55, Y96, Y104). Google sends one app-wide batch of up to 99 notifications
 * that can name several users; the tenant's `health_user_id` (stored at
 * sign-in, or with `keys.set_health_user_id`), or the default tenant's
 * `healthUserId` option, picks its own. Without either, nothing is kept: a
 * batch that reached the default tenant never hands it another tenant's data.
 */
async function ownNotifications(
	ctx: FitbitContext,
	items: z.output<typeof FitbitNotificationBatchSchema>,
): Promise<z.output<typeof FitbitNotificationBatchSchema>> {
	let own: string | undefined;
	if ((ctx.tenantId ?? 'default') === 'default' && ctx.options.healthUserId) {
		own = ctx.options.healthUserId;
	} else {
		try {
			own = await tryGetStoredKey(() => ctx.keys.get_health_user_id());
		} catch {
			// No key store (an app without a database) or no account for this tenant.
			own = undefined;
		}
	}
	return own ? items.filter((item) => item.data.healthUserId === own) : [];
}

const verification: CorsairWebhook<
	FitbitContext,
	unknown,
	z.output<typeof FitbitVerificationSchema>
> = {
	match: (request) => isVerification(request),
	// The handshake's first request carries the secret and must get 200; the
	// second carries none and must get 401 or 403
	// (https://developers.google.com/health/webhooks#endpoint_verification).
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!fitbitAuthorizationMatches(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Authorization',
			};
		}
		return { success: true, data: { type: 'verification' as const } };
	},
};

export const fitbitWebhooksNested = {
	notifications: { received: notifications },
	endpoint: { verification },
};

export const fitbitWebhookSchemas = {
	'notifications.received': {
		description:
			"Google Health sent data change notifications: which user (healthUserId), which data type and which time intervals changed (UPSERT or DELETE). Read the data with dataPoints.reconcile. Only the receiving tenant's own user's notifications are kept from a batch that names several users. When a user revokes access or deletes their account, Google sends no DELETE notifications for their data, only one notification with the system event `dataType` `user-revoked-access` or `user-deleted`: after the first the user's token no longer works (they must reconnect); after the second, delete what you stored for that user.",
		payload: FitbitNotificationBatchSchema,
	},
	'endpoint.verification': {
		description:
			'Google Health checked the endpoint while a subscriber was created or its endpoint changed.',
		payload: FitbitVerificationSchema,
	},
};

/** Google Health deliveries: a notification batch or the endpoint check. */
export function matchFitbitWebhook(request: RawWebhookRequest): boolean {
	return (
		isVerification(request) ||
		FitbitNotificationBatchSchema.safeParse(parseBody(request.body)).success
	);
}

/**
 * The tenant whose account stored this `healthUserId` (from identity.get at
 * sign-in). A delivery that names several users has no one tenant: it goes
 * to the tenant the URL names, or the default tenant, and the handler keeps
 * only that tenant's own users' notifications. Give each tenant its own
 * subscriber (`?tenantId=` in its endpoint, `subscriptionCreatePolicy:
 * MANUAL`) so batches never mix tenants.
 */
export function matchFitbitTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const parsed = FitbitNotificationBatchSchema.safeParse(
		parseBody(request.body),
	);
	if (!parsed.success) return null;
	const users = new Set(parsed.data.map((item) => item.data.healthUserId));
	const [only] = [...users];
	if (users.size !== 1 || !only || only.length > 64) return null;
	return { linkType: 'health_user_id', externalId: only };
}
