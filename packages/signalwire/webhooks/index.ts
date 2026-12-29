// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
// The provider leaves plugin-specific properties and customer-defined data open. Keep their values intact.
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
const ref = z.string().min(1).max(512).optional().catch(undefined);
const eventSchema = z.object({
	event_type: z.literal('notification'),
	eventType: ref,
	eventId: ref,
	resourceId: ref,
	callId: ref,
	callState: ref,
	status: ref,
	roomId: ref,
	recordingId: ref,
	state: ref,
	url: ref,
	brandId: ref,
	campaignId: ref,
	to: ref,
	from: ref,
	messageId: ref,
	message: z.record(z.string(), z.unknown()).optional(),
	sender: ref,
	text: z.string().optional(),
});
function parse(body: unknown) {
	try {
		const x = typeof body === 'string' ? JSON.parse(body) : body;
		if (!x || typeof x !== 'object' || Array.isArray(x)) return;
		const callId = x.params?.call_id ?? x.call_id;
		const message = x.message;
		const messageId =
			message?.message_id ??
			x.message_id ??
			(!x.event_type && !x.type && x.status ? x.id : undefined);
		return eventSchema.safeParse({
			event_type: 'notification',
			eventType: x.event_type ?? x.type,
			eventId: x.event_id ?? (x.event_type ? x.id : undefined),
			recordingId: x.params?.recording_id ?? x.recording_id,
			state: x.params?.state ?? x.state,
			url: x.params?.url ?? x.url,
			brandId: x.brand_id ?? x.params?.brand_id,
			campaignId: x.campaign_id ?? x.params?.campaign_id,
			to: x.to,
			from: x.from,
			callId,
			callState: x.params?.call_state ?? x.call_state,
			status: x.status ?? x.params?.status ?? message?.status,
			roomId: x.room_id,
			resourceId: messageId ?? callId ?? x.room_id,
			messageId,
			message: typeof message === 'object' ? message : undefined,
			sender: message?.from,
			text: message?.body,
		}).data;
	} catch {
		return;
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
		(header(request.headers, 'x-signalwire-sha256-signature') ||
			header(request.headers, 'x-signalwire-signature')) &&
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
	const strong = 'x-signalwire-sha256-signature';
	const modern = Object.keys(headers).some((k) => k.toLowerCase() === strong);
	const sig = header(headers, modern ? strong : 'x-signalwire-signature');
	if (
		!secret?.trim() ||
		!request.url ||
		!rawBody ||
		!sig ||
		!(modern ? /^[a-f0-9]{64}$/i : /^[a-f0-9]{40}$/i).test(sig) ||
		!parse(rawBody)
	)
		return false;
	return timingSafeEqual(
		createHmac(modern ? 'sha256' : 'sha1', secret)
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
			payload: z.looseObject({
				event_type: z.string().optional(),
				params: z.looseObject({}).optional(),
				message: z.looseObject({}).optional(),
				status: z.string().optional(),
			}),
			response: eventSchema,
			description: 'SignalWire ' + event + ' notification.',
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
