import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { schemaFromOpenApi } from '../endpoints/openapi-schema';
import type { TwitchContext } from '../index';
import { eventDefinitions } from './events';

const prefix = 'twitch-eventsub-';
const maxAgeMs = 10 * 60 * 1000;
const notification = 'notification';
const challenge = 'webhook_callback_verification';
const revocation = 'revocation';

const subscriptionSchema = z
	.object({
		id: z.string().min(1),
		type: z.string().min(1),
		version: z.string().min(1),
		status: z.string().nullish(),
		condition: z.looseObject({}).nullish(),
		transport: z
			.looseObject({
				method: z.string().nullish(),
				callback: z.string().nullish(),
			})
			.nullish(),
	})
	.passthrough();

const envelopeSchema = z.looseObject({ subscription: subscriptionSchema });
const challengeSchema = envelopeSchema.extend({ challenge: z.string().min(1) });
const revocationSchema = envelopeSchema;

function header(
	headers: RawWebhookRequest['headers'],
	field: string,
): string | undefined {
	const values = Object.entries(headers)
		.filter(([key]) => key.toLowerCase() === prefix + field)
		.map(([, value]) => value);
	return values.length === 1 && typeof values[0] === 'string'
		? values[0]
		: undefined;
}

export function matchesTwitchWebhook({ headers }: RawWebhookRequest): boolean {
	return [notification, challenge, revocation].some(
		(type) => type === header(headers, 'message-type'),
	);
}

export function matchTwitchTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchesTwitchWebhook(request)) return null;
	const envelope = envelopeSchema.safeParse(eventPayload(request.body));
	if (!envelope.success) return null;
	return {
		linkType: 'subscription_id',
		externalId: envelope.data.subscription.id,
	};
}

function isFreshTimestamp(
	headers: RawWebhookRequest['headers'],
	now = Date.now(),
): boolean {
	const timestamp = header(headers, 'message-timestamp');
	const time = timestamp === undefined ? Number.NaN : Date.parse(timestamp);
	return Number.isFinite(time) && Math.abs(now - time) <= maxAgeMs;
}

export function verifyTwitchWebhook(
	secret: string,
	request: WebhookRequest,
	now = Date.now(),
): boolean {
	const id = header(request.headers, 'message-id');
	const timestamp = header(request.headers, 'message-timestamp');
	const signature = header(request.headers, 'message-signature');
	if (
		!secret ||
		!id ||
		!timestamp ||
		!signature ||
		request.rawBody === undefined
	)
		return false;
	if (!/^sha256=[0-9a-f]{64}$/i.test(signature)) return false;
	if (!isFreshTimestamp(request.headers, now)) return false;

	const expected = createHmac('sha256', secret)
		.update(id)
		.update(timestamp)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature.slice(7), 'hex'));
}

function acceptsDelivery(ctx: TwitchContext, request: WebhookRequest): boolean {
	return request.hubVerified === true
		? isFreshTimestamp(request.headers)
		: verifyTwitchWebhook(ctx.key, request);
}

function eventPayload(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

type EventDefinition = (typeof eventDefinitions)[keyof typeof eventDefinitions];
type EventPayload = z.output<typeof envelopeSchema>;
type EventHandler = CorsairWebhook<TwitchContext, unknown, EventPayload>;

const invalidSignature = {
	success: false,
	statusCode: 401,
	error: 'Invalid Twitch webhook signature',
};
const invalidPayload = {
	success: false,
	statusCode: 400,
	error: 'Invalid Twitch webhook payload',
};

function createEventHandler(definition: EventDefinition) {
	const batch = definition.type === 'drop.entitlement.grant';
	const fields = z.lazy(() =>
		schemaFromOpenApi(definition.fields, 'response', new Map()),
	);
	const schema = z.lazy(() =>
		batch
			? envelopeSchema.extend({ events: fields })
			: envelopeSchema.extend({ event: fields }),
	);
	const handler: EventHandler = {
		match: ({ headers, body }) => {
			if (header(headers, 'message-type') !== notification) return false;
			const envelope = envelopeSchema.safeParse(eventPayload(body));
			return (
				envelope.success &&
				envelope.data.subscription.type === definition.type &&
				envelope.data.subscription.version === definition.version
			);
		},
		handler: async (ctx, request) => {
			if (!acceptsDelivery(ctx, request)) {
				return invalidSignature;
			}
			const parsed = schema.safeParse(
				eventPayload(request.rawBody ?? request.payload),
			);
			if (
				!parsed.success ||
				header(request.headers, 'message-type') !== notification ||
				parsed.data.subscription.type !== definition.type ||
				parsed.data.subscription.version !== definition.version
			)
				return invalidPayload;
			return { success: true, data: parsed.data };
		},
	};
	return { handler, schema };
}

type EventName = keyof typeof eventDefinitions;
const notificationHandlers = Object.fromEntries(
	Object.entries(eventDefinitions).map(([name, definition]) => [
		name,
		createEventHandler(definition),
	]),
) as Record<EventName, ReturnType<typeof createEventHandler>>;

function lifecycle(type: typeof challenge | typeof revocation): EventHandler {
	return {
		match: ({ headers }) => header(headers, 'message-type') === type,
		handler: async (ctx, request) => {
			if (!acceptsDelivery(ctx, request)) {
				return invalidSignature;
			}
			if (header(request.headers, 'message-type') !== type)
				return invalidPayload;
			const payload = eventPayload(request.rawBody ?? request.payload);
			if (type === challenge) {
				const result = challengeSchema.safeParse(payload);
				if (!result.success) return invalidPayload;
				return {
					success: true,
					returnToSender: { validationToken: result.data.challenge },
					responseHeaders: { 'content-type': 'text/plain; charset=utf-8' },
				};
			}
			const result = revocationSchema.safeParse(payload);
			if (!result.success) return invalidPayload;
			return { success: true, data: result.data };
		},
	};
}

export const twitchWebhooks = {
	eventSub: {
		...(Object.fromEntries(
			Object.entries(notificationHandlers).map(([key, entry]) => [
				key,
				entry.handler,
			]),
		) as Record<EventName, EventHandler>),
		challenge: lifecycle(challenge),
		revocation: lifecycle(revocation),
	},
};

export const twitchWebhookSchemas = {
	...Object.fromEntries(
		Object.entries(notificationHandlers).map(([key, entry]) => [
			`eventSub.${key}`,
			entry.schema,
		]),
	),
	'eventSub.challenge': challengeSchema,
	'eventSub.revocation': revocationSchema,
};
