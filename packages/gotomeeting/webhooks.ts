import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { decode } from './client';
import { events } from './events';
import type {
	GoToMeetingContext,
	GoToMeetingPlugin,
	GoToMeetingPluginOptions,
} from './index';
import { subscribe, unsubscribe } from './subscriptions';

type Name = keyof typeof events;
const names = Object.keys(events) as Name[];
const id = z
	.union([z.string().min(1), z.number().refine(Number.isInteger)])
	.transform(String);
const payload = z.object({
	product: z.literal('g2w'),
	eventName: z.enum(events),
	eventVersion: z.literal('1.0.0'),
	eventKey: z.string().min(1),
	webinarKey: id,
	registrantKey: id.optional(),
	sessionKey: id.optional(),
	accountKey: id.optional(),
	organizerKey: id.optional(),
	webinarCreatorKey: id.optional(),
	// Null for a webinar that isn't part of a series.
	recurrenceKey: id.nullish(),
});
const result = payload;
// SDK matchers can receive a parsed body or the raw vendor bytes.
function parse(value: unknown) {
	try {
		return payload.safeParse(typeof value === 'string' ? decode(value) : value)
			.data;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([h]) => h.toLowerCase() === name,
	);
	const value = entries[0]?.[1];
	return entries.length === 1 && typeof value === 'string' ? value : '';
}
function verify(
	headers: RawWebhookRequest['headers'],
	raw: string | undefined,
	secret: string,
) {
	const stamp = header(headers, 'x-webhook-signature-timestamp');
	const signature = header(headers, 'x-webhook-signature');
	if (
		!raw ||
		!secret ||
		!/^\d{13}$/.test(stamp) ||
		Math.abs(Date.now() - Number(stamp)) > 300000 ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(stamp + ':' + raw)
		.digest('base64');
	return (
		timingSafeEqual(Buffer.from(expected), Buffer.from(signature)) &&
		!!parse(raw)
	);
}
export function match(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-webhook-signature') && !!parse(request.body)
	);
}
export const webhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) => {
		const event = parse(rawBody);
		const name = names.find((k) => events[k] === event?.eventName);
		return name ? 'events.' + name : null;
	},
	// GoTo probes a callback with an empty GET. No event is dispatched.
	handshake: ({ rawBody, headers }, _secret: string) =>
		!rawBody && !header(headers, 'x-webhook-signature')
			? { status: 200 }
			: null,
	subscribe,
	unsubscribe,
} satisfies PluginWebhookContract;
function webhook(
	name: Name,
): CorsairWebhook<
	GoToMeetingContext,
	z.infer<typeof payload>,
	z.infer<typeof result>
> {
	return {
		match: (request) => parse(request.body)?.eventName === events[name],
		handler: async (ctx, request) => {
			if (
				!request.hubVerified &&
				!verify(request.headers, request.rawBody, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid GoTo signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.eventName !== events[name])
				return { success: false, statusCode: 400, error: 'Invalid GoTo event' };
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: Object.fromEntries(names.map((n) => [n, webhook(n)])) as Record<
		Name,
		ReturnType<typeof webhook>
	>,
};
export const webhookSchemas = Object.fromEntries(
	names.map((name) => [
		'events.' + name,
		{
			payload,
			response: result,
			description:
				'GoTo Webinar ' + events[name] + '. Deduplicate by eventKey.',
		},
	]),
);
type Hooks = GoToMeetingPlugin<GoToMeetingPluginOptions>['webhookHooks'];
export function protect(hooks: Hooks): Hooks {
	if (!hooks?.events) return hooks;
	const output = { ...hooks.events };
	for (const name of names) {
		const hook = output[name];
		const before = hook?.before;
		if (!before) continue;
		output[name] = {
			...hook,
			before: async (ctx, request) => {
				if (
					!request.hubVerified &&
					!verify(request.headers, request.rawBody, ctx.key)
				)
					return { ctx, args: request, continue: true };
				const data = parse(request.rawBody ?? request.payload);
				if (!data || data.eventName !== events[name])
					return { ctx, args: request, continue: true };
				const next = await before(ctx, { ...request, payload: data });
				return { ...next, args: request };
			},
		};
	}
	return { events: output };
}
