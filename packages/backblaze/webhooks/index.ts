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
const eventSchema = z
	.object({
		events: z
			.array(
				z.object({
					eventId: z.string().min(1),
					eventType: z.string().regex(/^b2:[A-Za-z]+:[A-Za-z]+$/),
					eventTimestamp: z.number().int(),
				}),
			)
			.min(1),
	})
	.transform((data) => ({ ...data, kind: 'notification' as const }));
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
	if (!/^[a-f0-9]{64}$/.test(supplied)) return false;
	return timingSafeEqual(
		Buffer.from(supplied, 'hex'),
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
			payload: eventSchema,
			response: eventSchema,
			description:
				'Backblaze ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
