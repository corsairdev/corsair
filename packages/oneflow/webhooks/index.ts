import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { OneflowContext, OneflowPluginOptions } from '../index';
export const events = { callback: 'contracts.callback' } as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	callback_id: z.string().min(1).max(200),
	type: z.enum(['callback']),
});
const delivery = z.object({
	callback_id: eventSchema.shape.callback_id,
	signature: z.string().regex(/^[a-f0-9]{40}$/),
});
// Incoming deliveries may be raw JSON or an unvalidated object.
function decode(body: unknown) {
	try {
		const result = delivery.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return result.success ? result.data : undefined;
	} catch {
		return undefined;
	}
}
// Only decode can establish the shape of an external event.
function parse(body: unknown) {
	const evt = decode(body);
	if (!evt) return undefined;
	return eventSchema.parse({ ...evt, type: 'callback' });
}
export function match(request: RawWebhookRequest) {
	return Boolean(parse(request.body));
}
function verify(request: { rawBody?: string }, secret: string) {
	if (!secret?.trim()) return false;
	const evt = decode(request.rawBody);
	if (!evt) return false;
	// Oneflow mandates SHA-1(callback_id + sign key) for this wire protocol.
	// https://developer.oneflow.com/docs/webhooks-and-integration-responsibilities
	// Only the callback ID is authenticated. Discard unsigned contract data.
	const expected = createHash('sha1')
		.update(evt.callback_id + secret)
		.digest();
	const supplied = Buffer.from(evt.signature, 'hex');
	return (
		supplied.length === expected.length && timingSafeEqual(expected, supplied)
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.type] : null;
	},
};
type Notification = z.output<typeof eventSchema>;
// Only the wrapper below can supply a transformed event. A caller-supplied
// payload must never override a signed body.
const transformed = new WeakMap<WebhookRequest, Notification>();
function receive(
	event: Event,
): CorsairWebhook<OneflowContext, Notification, Notification> {
	return {
		match: (request) => parse(request.body)?.type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Oneflow signature',
				};
			const data = transformed.has(request)
				? eventSchema.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload);
			transformed.delete(request);
			if (!data || data.type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Oneflow event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = { contracts: { callback: receive('callback') } };
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Oneflow ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = OneflowPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	// Each wrapper keeps the original group and action keys. Object.entries
	// loses that relationship between the hook name and its payload.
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
							async before(ctx: OneflowContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.type] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: { ...request.headers },
											query: request.query,
											payload,
										});
										const args = { ...request };
										transformed.set(args, next.args.payload);
										return { ...next, args };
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
