import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BackblazeContext } from '../index';
export const events = { notification: 'bucket.notification' } as const;
type Event = keyof typeof events;
// Delivery and resource identifiers may be numbers or opaque strings.
// Ignore an unusable identifier without discarding the signed event.
const identifier = z
	.union([z.string().min(1), z.number()])
	.optional()
	.catch(undefined);
const payloadSchema = z.union([
	z.object({
		events: z
			.array(
				z.object({
					eventId: identifier,
					accountId: identifier,
					bucketName: identifier,
					objectName: identifier,
					bucketId: identifier,
					objectVersionId: identifier,
					eventType: z.union([
						z.literal('b2:TestEvent'),
						z.string().regex(/^b2:[A-Za-z]+:[A-Za-z]+$/),
					]),
					eventTimestamp: z.number().int().optional(),
				}),
			)
			.min(1),
	}),
	z.object({
		events: z.never().optional(),
		eventType: z.literal('b2:TestEvent'),
		eventId: identifier,
	}),
]);
const eventSchema = payloadSchema.transform((data) => ({
	...data,
	kind: 'notification' as const,
}));
// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(body: unknown) {
	try {
		const parsed = eventSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return parsed.success ? parsed.data : undefined;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-bz-event-notification-signature') &&
			parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'x-bz-event-notification-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const digest = /^v1=([0-9a-f]{64})$/.exec(supplied)?.[1];
	if (!digest) return false;
	return timingSafeEqual(
		Buffer.from(digest, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.kind] : null;
	},
};
function receive(
	event: Event,
	// The webhook receives an untrusted body and returns a validated event.
): CorsairWebhook<BackblazeContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Backblaze signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Backblaze event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = { bucket: { notification: receive('notification') } };
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: payloadSchema,
			response: eventSchema,
			description:
				'Backblaze ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);

import type { WebhookRequest, WebhookResponse } from 'corsair/core';
import type { BackblazePlugin, BackblazePluginOptions } from '../index';

type Delivery = z.output<typeof eventSchema>;
export type DeliveryHooks = {
	[G in keyof typeof webhooks]?: {
		[A in keyof (typeof webhooks)[G]]?: {
			before?: (
				ctx: BackblazeContext,
				request: WebhookRequest<Delivery>,
			) => void | Promise<void>;
			after?: (
				ctx: BackblazeContext,
				response: WebhookResponse<Delivery>,
			) => void | Promise<void>;
		};
	};
};
type Hooks = BackblazePlugin<BackblazePluginOptions>['webhookHooks'];
export function protectHooks(hooks: DeliveryHooks | undefined): Hooks {
	if (!hooks) return;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					{
						async before(ctx: BackblazeContext, request: WebhookRequest) {
							if (request.hubVerified === true || verify(request, ctx.key)) {
								const payload = parse(request.rawBody ?? request.payload);
								if (payload && events[payload.kind] === group + '.' + action)
									await hook?.before?.(ctx, {
										headers: { ...request.headers },
										query: request.query,
										payload,
									});
							}
							return { ctx, args: request, continue: true };
						},
						async after(
							ctx: BackblazeContext,
							response: WebhookResponse<Delivery>,
						) {
							if (response.success) await hook?.after?.(ctx, response);
						},
					},
				]),
			),
		]),
	) as Hooks;
}
