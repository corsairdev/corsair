import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { PendoContext } from '../index';
import { maskPendoOutput } from '../privacy';

const signatureHeader = 'x-pendo-signature';
const identifier = z.union([z.string().min(1), z.number().int()]);
const envelope = z.looseObject({
	subscription: z.looseObject({ id: identifier }),
	app: z
		.looseObject({
			id: identifier,
			name: z.string().optional(),
			platform: z.string().optional(),
		})
		.optional(),
	timestamp: z.union([z.number().finite(), z.string()]),
	visitorId: z.string().optional(),
	accountId: z.string().optional(),
	properties: z.record(z.string(), z.unknown()).optional(),
	userAgent: z.string().optional(),
	uniqueId: z.string().optional(),
});
const routePayload = envelope
	.extend({ event: z.string().optional(), eventType: z.string().optional() })
	.refine((payload) => Boolean(payload.event || payload.eventType));
const credentials = z.object({
	subscriptionId: z.string().min(1),
	secret: z.string().min(1),
});

function parsed(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function signature(headers: RawWebhookRequest['headers']): string | undefined {
	const matches = Object.entries(headers).filter(
		([header]) => header.toLowerCase() === signatureHeader,
	);
	if (matches.length !== 1) return;
	const value = matches[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

/** Verify the SHA-256 HMAC of the unmodified serialized request body. */
export function verifyPendoSignature(
	headers: RawWebhookRequest['headers'],
	rawBody: string,
	secret: string,
): boolean {
	const actual = signature(headers)?.match(/^(?:sha256=)?([\da-f]{64})$/i)?.[1];
	if (!actual || !secret) return false;
	const expected = createHmac('sha256', secret).update(rawBody).digest();
	return timingSafeEqual(expected, Buffer.from(actual, 'hex'));
}

export function matchPendoWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(signature(request.headers)) &&
		routePayload.safeParse(parsed(request.body)).success
	);
}

export function matchPendoTenant(request: RawWebhookRequest) {
	const result = routePayload.safeParse(parsed(request.body));
	return result.success
		? {
				linkType: 'subscription_id',
				externalId: String(result.data.subscription.id),
			}
		: null;
}

function notification<Schema extends z.ZodType<z.output<typeof envelope>>>(
	payload: Schema,
	description: string,
) {
	const webhook: CorsairWebhook<PendoContext, unknown, z.output<Schema>> = {
		match: (request) => payload.safeParse(parsed(request.body)).success,
		handler: async (ctx, request) => {
			const raw =
				request.rawBody ??
				(typeof request.payload === 'string' ? request.payload : undefined);
			const result = payload.safeParse(parsed(raw ?? request.payload));
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Pendo event payload',
				};
			if (request.hubVerified !== true) {
				const stored = credentials.safeParse(parsed(ctx.key));
				if (
					!raw ||
					!stored.success ||
					stored.data.subscriptionId !== String(result.data.subscription.id) ||
					!verifyPendoSignature(request.headers, raw, stored.data.secret)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Pendo subscription or signature',
					};
			}
			return {
				success: true,
				data: maskPendoOutput(result.data) as z.output<Schema>,
			};
		},
	};
	return { webhook, schema: { payload, description } };
}

function event<const Name extends string>(name: Name, description: string) {
	return notification(envelope.extend({ event: z.literal(name) }), description);
}

const pageLoaded = event(
	'pageLoaded',
	'A visitor loaded a tracked Pendo page.',
);
const featureClicked = event(
	'featureClicked',
	'A visitor clicked a tagged Pendo feature.',
);
const guideDisplayed = event(
	'guideDisplayed',
	'Pendo displayed a guide to a visitor.',
);
const trackEvent = event(
	'trackEventReceived',
	'Pendo received a Track Event from an instrumented application.',
);
const npsDisplayed = event(
	'npsDisplayed',
	'A visitor was shown an NPS survey.',
);
const npsSubmitted = event(
	'npsSubmitted',
	'A visitor submitted an NPS survey response.',
);
const pollDisplayed = event('pollDisplayed', 'Pendo displayed a guide poll.');
const pollSubmitted = event(
	'pollSubmitted',
	'A visitor submitted responses to a guide poll.',
);
const visitorCreated = event(
	'visitorCreated',
	'A visitor was observed in the application for the first time.',
);
const accountCreated = event(
	'accountCreated',
	'An account was observed in the application for the first time.',
);
const unsubscribed = notification(
	envelope.extend({ eventType: z.literal('unsubscribe') }),
	'A visitor unsubscribed from Orchestrate emails.',
);

export const pendoWebhooks = {
	pages: { loaded: pageLoaded.webhook },
	features: { clicked: featureClicked.webhook },
	guides: { displayed: guideDisplayed.webhook },
	trackEvents: { received: trackEvent.webhook },
	nps: { displayed: npsDisplayed.webhook, submitted: npsSubmitted.webhook },
	polls: { displayed: pollDisplayed.webhook, submitted: pollSubmitted.webhook },
	visitors: {
		created: visitorCreated.webhook,
		unsubscribed: unsubscribed.webhook,
	},
	accounts: { created: accountCreated.webhook },
};

export const pendoWebhookSchemas = {
	'pages.loaded': pageLoaded.schema,
	'features.clicked': featureClicked.schema,
	'guides.displayed': guideDisplayed.schema,
	'trackEvents.received': trackEvent.schema,
	'nps.displayed': npsDisplayed.schema,
	'nps.submitted': npsSubmitted.schema,
	'polls.displayed': pollDisplayed.schema,
	'polls.submitted': pollSubmitted.schema,
	'visitors.created': visitorCreated.schema,
	'accounts.created': accountCreated.schema,
	'visitors.unsubscribed': unsubscribed.schema,
};
