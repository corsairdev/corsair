import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { InfobipContext, InfobipPluginOptions } from '../index';
export const events = {
	delivery: 'events.delivery',
	inbound: 'events.inbound',
} as const;
type Event = keyof typeof events;
const eventSchema = z.object({ event_type: z.enum(['delivery', 'inbound']) });
function parse(body: unknown) {
	try {
		const x = (typeof body === 'string' ? JSON.parse(body) : body)
			?.results?.[0];
		return eventSchema.safeParse({
			event_type: x?.status ? 'delivery' : x?.from ? 'inbound' : null,
		}).data;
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
		header(request.headers, 'x-hub-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'x-hub-signature')?.replace(/^sha256=/i, '');
	if (!secret?.trim() || !rawBody || !supplied || !parse(rawBody)) return false;
	if (
		!/^[a-f0-9]{64}$/i.test(supplied) &&
		!/^[A-Za-z0-9+/]{43}=$/.test(supplied)
	)
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(rawBody).digest(),
		Buffer.from(supplied, supplied.length === 64 ? 'hex' : 'base64'),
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
): CorsairWebhook<InfobipContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Infobip signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Infobip event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: { delivery: receive('delivery'), inbound: receive('inbound') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Infobip ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = InfobipPluginOptions['webhookHooks'];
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
							before(ctx: InfobipContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.event_type] === group + '.' + action
									)
										return before(ctx, { ...request, payload });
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
