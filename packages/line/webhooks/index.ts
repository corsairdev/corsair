import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { LINEContext, LINEPluginOptions } from '../index';
export const events = { batch: 'events.batch' } as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	event_type: z.literal('batch'),
	count: z.number().int().nonnegative(),
});
function parse(body: unknown) {
	try {
		const data = typeof body === 'string' ? JSON.parse(body) : body;
		if (
			!Array.isArray(data?.events) ||
			!data.events.every(
				(item: unknown) =>
					z.object({ type: z.string().min(1) }).safeParse(item).success,
			)
		)
			return;
		return eventSchema.parse({
			event_type: 'batch',
			count: data.events.length,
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
		header(request.headers, 'x-line-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'x-line-signature');
	if (
		!secret?.trim() ||
		!rawBody ||
		!sig ||
		!/^[A-Za-z0-9+/]{43}=$/.test(sig) ||
		!parse(rawBody)
	)
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(rawBody).digest(),
		Buffer.from(sig, 'base64'),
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
): CorsairWebhook<LINEContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid LINE signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid LINE event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = { events: { batch: receive('batch') } };
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'LINE ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = LINEPluginOptions['webhookHooks'];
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
							before(ctx: LINEContext, request: WebhookRequest) {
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
