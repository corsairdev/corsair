import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { CronitorContext, CronitorPluginOptions } from '../index';
import { subscribe, unsubscribe } from './subscribe';
export const events = {
	Alert: 'monitors.alert',
	Recovery: 'monitors.recovery',
} as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	id: z.string().regex(/^[a-zA-Z0-9_-]{1,200}$/),
	type: z.enum(['Alert', 'Recovery']),
	severity: z.enum(['critical', 'warning', 'info']).optional(),
	dedup_key: z.string().max(200).optional(),
});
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
		header(request.headers, 'webhook-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'webhook-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const timestamp = header(headers, 'webhook-timestamp');
	const messageId = header(headers, 'webhook-id');
	if (
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300 ||
		!messageId ||
		messageId.length > 256 ||
		!/^[-_a-zA-Z0-9]+$/.test(messageId) ||
		supplied.length > 1024
	)
		return false;
	const encoded = /^whsec_([A-Za-z0-9+/]+={0,2})$/.exec(secret)?.[1];
	if (!encoded) return false;
	const decoded = Buffer.from(encoded, 'base64');
	if (
		!decoded.length ||
		decoded.toString('base64').replace(/=+$/, '') !== encoded.replace(/=+$/, '')
	)
		return false;
	const expected = createHmac('sha256', decoded)
		.update(messageId + '.' + timestamp + '.')
		.update(rawBody)
		.digest();
	return supplied.split(/\s+/).some((candidate) => {
		const raw = /^v1,([a-zA-Z0-9+/]{43}=)$/.exec(candidate)?.[1];
		if (!raw) return false;
		const bytes = Buffer.from(raw, 'base64');
		return (
			bytes.length === expected.length &&
			bytes.toString('base64') === raw &&
			timingSafeEqual(expected, bytes)
		);
	});
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.type] : null;
	},
	subscribe,
	unsubscribe,
};
type Notification = z.output<typeof eventSchema>;
// Only the wrapper below can supply a transformed event. A caller-supplied
// payload must never override a signed body.
const transformed = new WeakMap<WebhookRequest, Notification>();
function receive(
	event: Event,
): CorsairWebhook<CronitorContext, Notification, Notification> {
	return {
		match: (request) => parse(request.body)?.type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Cronitor signature',
				};
			const data = transformed.has(request)
				? parse(transformed.get(request))
				: parse(request.rawBody ?? request.payload);
			transformed.delete(request);
			if (!data || data.type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Cronitor event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	monitors: { alert: receive('Alert'), recovery: receive('Recovery') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Cronitor ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = CronitorPluginOptions['webhookHooks'];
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
							async before(ctx: CronitorContext, request: WebhookRequest) {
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
