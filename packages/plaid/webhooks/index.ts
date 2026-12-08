import type { KeyObject } from 'node:crypto';
import {
	createHash,
	createPublicKey,
	timingSafeEqual,
	verify,
} from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { resolvePlaidTarget } from '../auth';
import { makePlaidRequest } from '../client';
import type { PlaidContext } from '../index';
import { plaidEvents } from './events';

const jwtHeader = z.object({
	alg: z.literal('ES256'),
	kid: z.string().regex(/^[A-Za-z0-9_-]{1,180}$/),
});
const jwtPayload = z.object({
	iat: z.number().int(),
	request_body_sha256: z.string().regex(/^[0-9a-f]{64}$/),
});
const jwkSchema = z.object({
	key: z.object({
		alg: z.literal('ES256'),
		kty: z.literal('EC'),
		crv: z.literal('P-256'),
		kid: z.string(),
		x: z.string(),
		y: z.string(),
		expired_at: z.number().int().nullish(),
	}),
});
const payloadSchema = z
	.object({
		webhook_type: z.string(),
		webhook_code: z.string(),
		environment: z.enum(['sandbox', 'production']).nullish(),
		item_id: z.string().nullish(),
		link_session_id: z.string().nullish(),
		identity_verification_id: z.string().nullish(),
		user_id: z.string().nullish(),
		transfer_id: z.string().nullish(),
	})
	.passthrough();
type Payload = z.infer<typeof payloadSchema>;

const webhookTypes: Readonly<Record<string, readonly string[]>> = plaidEvents;
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}
function verificationHeader(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'plaid-verification',
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 4096 ? value : undefined;
}
function supported(payload: Payload) {
	return (
		webhookTypes[payload.webhook_type]?.includes(payload.webhook_code) ?? false
	);
}
export function matchPlaidWebhook(request: RawWebhookRequest) {
	const result = payloadSchema.safeParse(decode(request.body));
	return Boolean(
		verificationHeader(request.headers) &&
			result.success &&
			supported(result.data),
	);
}
export function matchPlaidTenant(request: RawWebhookRequest) {
	if (!verificationHeader(request.headers)) return null;
	const result = payloadSchema.safeParse(decode(request.body));
	if (!result.success || !supported(result.data)) return null;
	const callback = request.query?.plaidCallback;
	if (
		typeof callback === 'string' &&
		/^[A-Za-z0-9_-]{32,128}$/.test(callback)
	) {
		return { linkType: 'plaid_callback_id', externalId: callback };
	}
	const payload = result.data;
	for (const linkType of [
		'item_id',
		'link_session_id',
		'identity_verification_id',
		'user_id',
		'transfer_id',
	] as const) {
		const externalId = payload[linkType];
		if (externalId) return { linkType, externalId };
	}
	return null;
}

type CacheEntry = { key: KeyObject; expiresAt: number };
const cache = new Map<string, Promise<CacheEntry>>();
const ttlMs = 5 * 60_000;

async function loadKey(ctx: PlaidContext, kid: string): Promise<CacheEntry> {
	const body = await makePlaidRequest(ctx, {
		method: 'POST',
		path: '/webhook_verification_key/get',
		body: { key_id: kid },
	});
	const parsed = jwkSchema.safeParse(body);
	if (!parsed.success || parsed.data.key.kid !== kid)
		throw new Error('Invalid Plaid webhook verification key');
	const jwk = parsed.data.key;
	const expiresAt = Math.min(
		Date.now() + ttlMs,
		jwk.expired_at ? jwk.expired_at * 1000 : Infinity,
	);
	if (expiresAt <= Date.now())
		throw new Error('Expired Plaid webhook verification key');
	return { key: createPublicKey({ key: jwk, format: 'jwk' }), expiresAt };
}

async function verificationKey(ctx: PlaidContext, host: string, kid: string) {
	const id = `${host}:${kid}`;
	const cached = cache.get(id);
	if (cached) {
		const entry = await cached;
		if (entry.expiresAt > Date.now()) return entry.key;
		if (cache.get(id) !== cached) return verificationKey(ctx, host, kid);
		cache.delete(id);
	}
	const next = loadKey(ctx, kid);
	cache.set(id, next);
	if (cache.size > 256) {
		const oldest = cache.keys().next().value;
		if (oldest !== undefined) cache.delete(oldest);
	}
	try {
		return (await next).key;
	} catch (error) {
		if (cache.get(id) === next) cache.delete(id);
		throw error;
	}
}

async function verifyWebhook(ctx: PlaidContext, request: WebhookRequest) {
	const token = verificationHeader(request.headers);
	const raw = request.rawBody;
	if (
		!raw ||
		!token ||
		!/^[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]{86}$/.test(token)
	)
		return false;
	const [h, p, sig] = token.split('.') as [string, string, string];
	const header = jwtHeader.safeParse(
		decode(Buffer.from(h, 'base64url').toString('utf8')),
	);
	const claims = jwtPayload.safeParse(
		decode(Buffer.from(p, 'base64url').toString('utf8')),
	);
	if (!header.success || !claims.success) return false;
	const now = Math.floor(Date.now() / 1000);
	if (claims.data.iat < now - 300 || claims.data.iat > now + 30) return false;
	const actual = createHash('sha256').update(raw).digest();
	if (
		!timingSafeEqual(
			actual,
			Buffer.from(claims.data.request_body_sha256, 'hex'),
		)
	)
		return false;
	const target = await resolvePlaidTarget(ctx);
	const key = await verificationKey(ctx, target.base, header.data.kid);
	return verify(
		'sha256',
		Buffer.from(`${h}.${p}`),
		{ key, dsaEncoding: 'ieee-p1363' },
		Buffer.from(sig, 'base64url'),
	);
}

const delivery: CorsairWebhook<PlaidContext, unknown, Payload> = {
	match: matchPlaidWebhook,
	handler: async (ctx, request) => {
		try {
			if (
				request.hubVerified !== true &&
				!(await verifyWebhook(ctx, request))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Plaid webhook signature',
				};
			}
		} catch {
			return {
				success: false,
				statusCode: 503,
				error: 'Plaid webhook verification key is unavailable',
			};
		}
		const result = payloadSchema.safeParse(
			decode(request.rawBody ?? request.payload),
		);
		return result.success && supported(result.data)
			? { success: true, statusCode: 200, data: result.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Unknown or malformed Plaid webhook event',
				};
	},
};

export const plaidWebhooks = { events: { delivery } };
export const plaidWebhookSchemas = {
	'events.delivery': {
		description:
			'Deliver a verified Plaid product webhook with its original event fields.',
		payload: payloadSchema,
	},
};
