import type { KeyObject } from 'node:crypto';
import { createHash, createPublicKey, verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { KreaContext } from '../index';

/**
 * Krea posts the finished job to the `X-Webhook-URL` sent with a generation
 * (the `webhookUrl` input) once it completes, fails or is cancelled
 * (https://www.krea.ai/docs/developers/webhooks). The body has the shape of
 * `GET /jobs/{id}`. Each delivery is signed with Ed25519 by a key from
 * Krea's JWKS; the payload names no workspace, so Corsair routes it by the
 * `tenantId` on the webhook URL.
 */
export const KREA_JWKS_URL = 'https://api.krea.ai/.well-known/jwks.json';

export const KREA_WEBHOOK_HEADERS = {
	timestamp: 'x-krea-webhook-timestamp',
	url: 'x-krea-webhook-url',
	metadata: 'x-krea-webhook-metadata',
	signature: 'x-krea-webhook-signature',
} as const;

const statuses = ['completed', 'failed', 'cancelled'] as const;
type FinishedStatus = (typeof statuses)[number];

/** The finished job, as `GET /jobs/{id}` returns it; fields Krea adds are kept. */
const job = z.looseObject({
	job_id: z.string().min(1),
	status: z.enum(statuses),
	/** The model family that ran the job (`flux`, `krea-2`, ...). */
	type: z.string().nullish(),
	created_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	/** `urls` holds the results; a failed job may carry no result. */
	result: z.looseObject({}).nullish(),
	progress: z.number().nullish(),
});
export type KreaJobWebhookPayload = z.infer<typeof job>;

function parse(body: unknown): KreaJobWebhookPayload | undefined {
	try {
		const result = job.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return result.success ? result.data : undefined;
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const hits = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (hits.length !== 1) return undefined;
	const value = hits[0]?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

// ── Signing keys ────────────────────────────────────────────────────────────

export type KreaJwk = { kty?: string; crv?: string; kid?: string; x?: string };

/**
 * Krea publishes a new key 24 hours before it signs with it, so a set loaded
 * within the hour already holds every key in use. Its own example refetches
 * hourly; the docs allow at most 24 hours, which bounds how long a cached set
 * stands in while a refetch fails.
 */
const JWKS_FRESH_MS = 60 * 60 * 1000;
const JWKS_MAX_AGE_MS = 24 * 60 * 60 * 1000;
/** A failed fetch is not tried again for a minute, so an outage is not a fetch per delivery. */
const JWKS_RETRY_MS = 60 * 1000;
const TIMESTAMP_LEEWAY_SECONDS = 300;

let jwksCache: { keys: KeyObject[]; fetchedAt: number } | null = null;
let lastFailureAt = Number.NEGATIVE_INFINITY;
// Deliveries that need the keys while a fetch is under way share it.
let pendingFetch: Promise<KeyObject[]> | null = null;

// DER prefix that wraps a raw 32-byte Ed25519 key as SubjectPublicKeyInfo.
const ED25519_SPKI_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');

export function kreaKeyFromJwk(jwk: KreaJwk): KeyObject | null {
	if (jwk.kty !== 'OKP' || jwk.crv !== 'Ed25519' || typeof jwk.x !== 'string') {
		return null;
	}
	// JWK `x` is base64url without padding.
	const raw = Buffer.from(jwk.x, 'base64url');
	if (raw.length !== 32) return null;
	return createPublicKey({
		key: Buffer.concat([ED25519_SPKI_PREFIX, raw]),
		format: 'der',
		type: 'spki',
	});
}

async function loadKreaKeys(now: number): Promise<KeyObject[]> {
	const response = await fetch(KREA_JWKS_URL, {
		signal: AbortSignal.timeout(10_000),
	});
	if (!response.ok) {
		throw new Error(`Krea JWKS fetch failed with HTTP ${response.status}`);
	}
	const body = (await response.json()) as { keys?: unknown };
	const keys = (Array.isArray(body.keys) ? (body.keys as KreaJwk[]) : [])
		.map(kreaKeyFromJwk)
		.filter((key): key is KeyObject => key !== null);
	// A set with no Ed25519 key can verify nothing: a failed load, so the
	// delivery is retried instead of refused.
	if (keys.length === 0) {
		throw new Error('Krea JWKS answered without an Ed25519 key');
	}
	jwksCache = { keys, fetchedAt: now };
	return keys;
}

/**
 * Krea's signing keys: from a cache loaded within the hour, else fetched.
 * When the fetch fails, a set loaded within 24 hours still answers; with
 * none, it throws and the delivery is reported as "try again".
 */
export async function fetchKreaSigningKeys(
	now = Date.now(),
): Promise<KeyObject[]> {
	if (jwksCache && now - jwksCache.fetchedAt < JWKS_FRESH_MS) {
		return jwksCache.keys;
	}
	const usable =
		jwksCache && now - jwksCache.fetchedAt < JWKS_MAX_AGE_MS
			? jwksCache.keys
			: undefined;
	if (now - lastFailureAt < JWKS_RETRY_MS) {
		if (usable) return usable;
		throw new Error('Krea JWKS fetch failed under a minute ago');
	}
	if (!pendingFetch) {
		pendingFetch = loadKreaKeys(now)
			.catch((error: unknown) => {
				lastFailureAt = now;
				throw error;
			})
			.finally(() => {
				pendingFetch = null;
			});
	}
	try {
		return await pendingFetch;
	} catch (error) {
		if (usable) return usable;
		throw error;
	}
}

/** Clears the cached keys and the retry pause (tests, or after a rotation). */
export function resetKreaSigningKeys(): void {
	jwksCache = null;
	lastFailureAt = Number.NEGATIVE_INFINITY;
	pendingFetch = null;
}

// ── Verification ────────────────────────────────────────────────────────────

export type KreaVerifyOptions = {
	/**
	 * The `X-Webhook-URL` the jobs were sent with. When given,
	 * `X-Krea-Webhook-Url` must equal it exactly.
	 */
	webhookUrl?: string;
	/**
	 * The tenant handling the delivery. The signed `X-Krea-Webhook-Url` must
	 * name it in its `tenantId` query parameter (no `tenantId`, or
	 * `tenantId=default`, for the default tenant), so a delivery signed for
	 * one tenant's URL can't be replayed under another tenant.
	 */
	tenantId?: string;
	/** Keys to check against instead of fetching Krea's JWKS. */
	jwks?: KreaJwk[];
	/** Current time in ms, for the 5 minute timestamp window. */
	now?: number;
};

/** The tenant a signed webhook URL names: its `tenantId` query parameter, else `default`. */
function signedTenant(url: string): string | undefined {
	try {
		return new URL(url).searchParams.get('tenantId') || 'default';
	} catch {
		return undefined;
	}
}

/**
 * Krea's check, as its docs give it: the hex SHA-256 of
 * `timestamp \n url \n metadata \n raw body` (metadata empty when the header
 * is missing) is signed with Ed25519, and any key in the JWKS may have signed
 * it; the timestamp is within 5 minutes; the URL is the one the job was sent
 * with. Pass the body as received: re-serialized JSON hashes differently.
 */
export async function verifyKreaWebhookSignature(
	// unknown: only the headers and raw body are read, never the parsed payload.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody' | 'hubVerified'>,
	options: KreaVerifyOptions = {},
): Promise<{
	valid: boolean;
	error?: string;
	/** True when the check could not run (Krea's keys did not load); retry later. */
	retryable?: boolean;
}> {
	// Hub checked the signature before forwarding the delivery.
	if (request.hubVerified === true) return { valid: true };

	const timestamp = header(request.headers, KREA_WEBHOOK_HEADERS.timestamp);
	const url = header(request.headers, KREA_WEBHOOK_HEADERS.url);
	const signature = header(request.headers, KREA_WEBHOOK_HEADERS.signature);
	const metadata = header(request.headers, KREA_WEBHOOK_HEADERS.metadata) ?? '';
	if (!timestamp || !url || !signature) {
		return { valid: false, error: 'Missing Krea webhook signature headers' };
	}
	if (!request.rawBody) {
		return {
			valid: false,
			error: 'Missing raw body for Krea signature verification',
		};
	}
	if (options.webhookUrl !== undefined && url !== options.webhookUrl) {
		return {
			valid: false,
			error: 'Krea webhook was sent for a different webhook URL',
		};
	}
	if (
		options.tenantId !== undefined &&
		signedTenant(url) !== options.tenantId
	) {
		return {
			valid: false,
			error: 'Krea webhook was signed for another tenant',
		};
	}
	const now = options.now ?? Date.now();
	if (
		!/^\d{1,12}$/.test(timestamp) ||
		Math.abs(now / 1000 - Number(timestamp)) > TIMESTAMP_LEEWAY_SECONDS
	) {
		return {
			valid: false,
			error: 'Krea webhook timestamp is outside the 5 minute window',
		};
	}
	if (!/^[0-9a-f]{128}$/i.test(signature)) {
		return { valid: false, error: 'Krea webhook signature is not hex Ed25519' };
	}

	const message = Buffer.from(
		createHash('sha256')
			.update(`${timestamp}\n${url}\n${metadata}\n`, 'utf8')
			.update(request.rawBody, 'utf8')
			.digest('hex'),
		'utf8',
	);
	const signatureBytes = Buffer.from(signature, 'hex');
	let keys: KeyObject[];
	try {
		keys = options.jwks
			? options.jwks
					.map(kreaKeyFromJwk)
					.filter((key): key is KeyObject => key !== null)
			: await fetchKreaSigningKeys(now);
	} catch (error) {
		return {
			valid: false,
			retryable: true,
			error: `Could not load Krea's signing keys: ${error instanceof Error ? error.message : 'unknown error'}`,
		};
	}
	return keys.some((key) => verify(null, message, key, signatureBytes))
		? { valid: true }
		: { valid: false, error: 'Invalid Krea webhook signature' };
}

/**
 * Krea deliveries carry `X-Krea-Webhook-Signature` and a job body. Hub-routed
 * retries skip this matcher (Hub names the plugin), so the header check does
 * not stop them.
 */
export function matchKreaWebhook(request: RawWebhookRequest): boolean {
	return (
		header(request.headers, KREA_WEBHOOK_HEADERS.signature) !== undefined &&
		Boolean(parse(request.body))
	);
}

function webhook(
	status: FinishedStatus,
): CorsairWebhook<KreaContext, KreaJobWebhookPayload, KreaJobWebhookPayload> {
	return {
		match: (request) => parse(request.body)?.status === status,
		handler: async (ctx, request) => {
			const event = parse(request.rawBody ?? request.payload);
			if (!event || event.status !== status) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Krea job webhook',
				};
			}
			const tenantId = ctx.tenantId ?? 'default';
			const configured =
				tenantId === 'default'
					? ctx.options.webhookUrl?.trim() || undefined
					: undefined;
			const verification = await verifyKreaWebhookSignature(request, {
				webhookUrl: configured,
				tenantId,
			});
			if (verification.retryable) {
				// Throwing answers 500, which Krea retries for about 10 minutes; a
				// refusal (4xx) would lose the delivery.
				throw new Error(verification.error);
			}
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error ?? 'Invalid Krea webhook signature',
				};
			}
			return { success: true, data: event };
		},
	};
}

export const kreaWebhooksNested = {
	jobs: {
		completed: webhook('completed'),
		failed: webhook('failed'),
		cancelled: webhook('cancelled'),
	},
};

function webhookSchema(status: FinishedStatus, description: string) {
	const shape = job.extend({ status: z.literal(status) });
	return { description, payload: shape, response: shape };
}

const confirm =
	"Krea may deliver the same job more than once: deduplicate on `job_id` and `status`. The signature shows Krea sent it, not that the job is this workspace's (anyone with a Krea key can point a job at a known URL); jobs.get with the `job_id` answers 404 for another workspace's job.";

export const kreaWebhookSchemas = {
	'jobs.completed': webhookSchema(
		'completed',
		`A generation job finished; \`result.urls\` holds its outputs. ${confirm}`,
	),
	'jobs.failed': webhookSchema('failed', `A generation job failed. ${confirm}`),
	'jobs.cancelled': webhookSchema(
		'cancelled',
		`A generation job was cancelled. ${confirm}`,
	),
};
