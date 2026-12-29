import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { OktaContext } from '../index';

const payloadSchema = z
	.object({
		eventType: z.literal('com.okta.event_hook'),
		source: z.string().url(),
		eventId: z.string(),
		eventTypeVersion: z.string().nullish(),
		cloudEventsVersion: z.string().nullish(),
		data: z
			.object({
				events: z.array(
					z
						.object({
							eventType: z.string().nullish(),
							uuid: z.string().nullish(),
							published: z.string().nullish(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	})
	.passthrough();

type EventPayload = z.infer<typeof payloadSchema>;
type Headers = RawWebhookRequest['headers'];
const challengeHeader = 'x-okta-verification-challenge';

function header(headers: Headers, name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

function challengeId(request: RawWebhookRequest) {
	const value = request.query?.oktaHookId;
	return typeof value === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(value)
		? value
		: undefined;
}

function deliveryId(source: string) {
	const url = URL.parse(source);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.search ||
		url.hash
	)
		return undefined;
	return /^\/api\/v1\/eventHooks\/([A-Za-z0-9_-]{1,128})$/.exec(
		url.pathname,
	)?.[1];
}

function matchesChallenge(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, challengeHeader) && challengeId(request),
	);
}

function matchesDelivery(request: RawWebhookRequest) {
	const payload = payloadSchema.safeParse(decode(request.body));
	return payload.success && Boolean(deliveryId(payload.data.source));
}

export function matchOktaWebhook(request: RawWebhookRequest) {
	return matchesChallenge(request) || matchesDelivery(request);
}

export function matchOktaTenant(request: RawWebhookRequest) {
	const payload = payloadSchema.safeParse(decode(request.body));
	const externalId = payload.success
		? deliveryId(payload.data.source)
		: matchesChallenge(request)
			? challengeId(request)
			: undefined;
	return externalId ? { linkType: 'event_hook_id', externalId } : null;
}

function verified(request: WebhookRequest, secret: string) {
	const authorization = header(request.headers, 'authorization');
	if (!authorization || !secret) return false;
	const digest = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(digest(authorization), digest(secret));
}

const unauthorized = {
	success: false,
	statusCode: 401,
	error: 'Invalid Okta webhook authorization',
} as const;

const delivery: CorsairWebhook<OktaContext, unknown, EventPayload> = {
	match: matchesDelivery,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !verified(request, ctx.key))
			return unauthorized;
		const parsed = payloadSchema.safeParse(
			decode(request.rawBody ?? request.payload),
		);
		if (!parsed.success || !deliveryId(parsed.data.source)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Okta event hook payload',
			};
		}
		return {
			success: true,
			statusCode: request.hubVerified === true ? 200 : 204,
			data: parsed.data,
		};
	},
};

const challenge: CorsairWebhook<OktaContext, unknown, undefined> = {
	match: matchesChallenge,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !verified(request, ctx.key))
			return unauthorized;
		const value = header(request.headers, challengeHeader);
		if (!value || !challengeId({ ...request, body: request.payload })) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Okta verification challenge',
			};
		}
		return {
			success: true,
			statusCode: 200,
			returnToSender: { verification: value },
		};
	},
};

export const oktaWebhooks = { eventHooks: { delivery, challenge } };
export const oktaWebhookSchemas = {
	'eventHooks.delivery': {
		description: 'Deliver the complete verified Okta event hook batch.',
		payload: payloadSchema,
	},
	'eventHooks.challenge': {
		description: 'Return the Okta registration challenge to the sender.',
		payload: z.undefined(),
	},
};
