import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { CopperContext } from '../index';

const entities = [
	'lead',
	'person',
	'company',
	'opportunity',
	'project',
	'task',
	'activity_log',
] as const;
const events = ['new', 'update', 'delete'] as const;
type Entity = (typeof entities)[number];
type Event = (typeof events)[number];

function body(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

const subscriptionId = z.union([z.number(), z.string()]);
const eventSchema = z.looseObject({
	type: z.enum(entities),
	event: z.enum(events),
	subscription_id: subscriptionId,
	ids: z.array(z.number()).nullish(),
	timestamp: z.string().nullish(),
	updated_attributes: z.record(z.string(), z.unknown()).nullish(),
});
type Payload = z.output<typeof eventSchema>;

function authorization(headers: RawWebhookRequest['headers']) {
	for (const [key, value] of Object.entries(headers)) {
		if (key.toLowerCase() === 'authorization' && typeof value === 'string')
			return value;
	}
}

export function matchCopperWebhook(request: RawWebhookRequest) {
	return (
		Boolean(authorization(request.headers)) &&
		eventSchema.safeParse(body(request.body)).success
	);
}

export function matchCopperTenant(request: RawWebhookRequest) {
	const result = eventSchema.safeParse(body(request.body));
	return result.success
		? {
				linkType: 'subscription_id',
				externalId: String(result.data.subscription_id),
			}
		: null;
}

function webhook(
	type: Entity,
	event: Event,
): CorsairWebhook<CopperContext, unknown, Payload> {
	return {
		match: (request) => {
			if (!authorization(request.headers)) return false;
			const result = eventSchema.safeParse(body(request.body));
			return (
				result.success &&
				result.data.type === type &&
				result.data.event === event
			);
		},
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const actual = authorization(request.headers);
				const expected = ctx.key;
				if (
					!actual ||
					!expected ||
					!timingSafeEqual(
						createHash('sha256').update(actual).digest(),
						createHash('sha256').update(expected).digest(),
					)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Copper webhook authorization',
					};
			}
			const result = eventSchema.safeParse(
				body(request.rawBody ?? request.payload),
			);
			if (
				!result.success ||
				result.data.type !== type ||
				result.data.event !== event
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Copper event',
				};
			}
			return { success: true, data: result.data };
		},
	};
}

export const copperWebhooksNested = Object.fromEntries(
	entities.map((type) => [
		type,
		Object.fromEntries(events.map((event) => [event, webhook(type, event)])),
	]),
) as {
	[T in Entity]: {
		[E in Event]: CorsairWebhook<CopperContext, unknown, Payload>;
	};
};

export const copperWebhookSchemas = Object.fromEntries(
	entities.flatMap((type) =>
		events.map((event) => [
			`${type}.${event}`,
			{
				description: `Copper ${event} event for ${type} records.`,
				get payload() {
					return eventSchema.extend({
						type: z.literal(type),
						event: z.literal(event),
					});
				},
			},
		]),
	),
) as unknown as Record<
	`${Entity}.${Event}`,
	{ description: string; payload: z.ZodType<Payload> }
>;
