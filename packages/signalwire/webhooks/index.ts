import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SignalWireContext, SignalWirePluginOptions } from '../index';
export const events = { notification: 'events.notification' } as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	event_type: z.literal('notification'),
	eventId: z
		.string()
		.regex(/^[a-z0-9_-]{1,150}$/i)
		.optional(),
	resourceId: z
		.string()
		.regex(/^[a-z0-9_-]{1,150}$/i)
		.optional(),
});
function parse(body: unknown) {
	try {
		const data = typeof body === 'string' ? JSON.parse(body) : body;
		if (data && typeof data === 'object' && !Array.isArray(data))
			return eventSchema.parse({
				event_type: 'notification',
				eventId: data.event_id ?? data.id,
				resourceId: data.message_id ?? data.call_id ?? data.room_id,
			});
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
		header(request.headers, 'x-signalwire-sha256-signature') &&
			parse(request.body),
	);
}
function verify(
	request: {
		headers: RawWebhookRequest['headers'];
		rawBody?: string;
		url?: string;
	},
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'x-signalwire-sha256-signature');
	if (
		!secret?.trim() ||
		!request.url ||
		!rawBody ||
		!sig ||
		!/^[a-f0-9]{64}$/.test(sig) ||
		!parse(rawBody)
	)
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret)
			.update(request.url + rawBody)
			.digest(),
		Buffer.from(sig, 'hex'),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.event_type] : null;
	},
};
function receive(
	event: Event,
): CorsairWebhook<SignalWireContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid SignalWire signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid SignalWire event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = { events: { notification: receive('notification') } };
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'SignalWire ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = SignalWirePluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(ctx: SignalWireContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.event_type] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: request.headers,
											query: request.query,
											payload,
										});
										return { ...next, args: request };
									}
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
