import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SignrequestContext, SignrequestPluginOptions } from '../index';
export const events = {
	convert_error: 'events.convertError',
	converted: 'events.converted',
	sending_error: 'events.sendingError',
	sent: 'events.sent',
	declined: 'events.declined',
	cancelled: 'events.cancelled',
	expired: 'events.expired',
	signed: 'events.signed',
	viewed: 'events.viewed',
	downloaded: 'events.downloaded',
	signer_signed: 'events.signerSigned',
	signer_email_bounced: 'events.signerEmailBounced',
	signer_viewed_email: 'events.signerViewedEmail',
	signer_viewed: 'events.signerViewed',
	signer_forwarded: 'events.signerForwarded',
	signer_downloaded: 'events.signerDownloaded',
	signrequest_received: 'events.signrequestReceived',
} as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	event_time: z.string().regex(/^\d{10}$/),
	type: z.enum([
		'convert_error',
		'converted',
		'sending_error',
		'sent',
		'declined',
		'cancelled',
		'expired',
		'signed',
		'viewed',
		'downloaded',
		'signer_signed',
		'signer_email_bounced',
		'signer_viewed_email',
		'signer_viewed',
		'signer_forwarded',
		'signer_downloaded',
		'signrequest_received',
	]),
});
const delivery = z.object({
	event_time: eventSchema.shape.event_time,
	event_type: eventSchema.shape.type,
	event_hash: z.string().regex(/^[a-f0-9]{64}$/),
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
	return eventSchema.parse({ ...evt, type: evt.event_type });
}
export function match(request: RawWebhookRequest) {
	return Boolean(parse(request.body));
}
function verify(request: { rawBody?: string }, secret: string) {
	if (!secret?.trim()) return false;
	const evt = decode(request.rawBody);
	if (!evt) return false;
	// Only the timestamp and event type are covered by this signature.
	if (Math.abs(Math.floor(Date.now() / 1000) - Number(evt.event_time)) > 300)
		return false;
	const expected = createHmac('sha256', secret)
		.update(evt.event_time + evt.event_type)
		.digest();
	const supplied = Buffer.from(evt.event_hash, 'hex');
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
): CorsairWebhook<SignrequestContext, Notification, Notification> {
	return {
		match: (request) => parse(request.body)?.type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Signrequest signature',
				};
			const data = transformed.has(request)
				? eventSchema.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload);
			transformed.delete(request);
			if (!data || data.type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Signrequest event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: {
		convertError: receive('convert_error'),
		converted: receive('converted'),
		sendingError: receive('sending_error'),
		sent: receive('sent'),
		declined: receive('declined'),
		cancelled: receive('cancelled'),
		expired: receive('expired'),
		signed: receive('signed'),
		viewed: receive('viewed'),
		downloaded: receive('downloaded'),
		signerSigned: receive('signer_signed'),
		signerEmailBounced: receive('signer_email_bounced'),
		signerViewedEmail: receive('signer_viewed_email'),
		signerViewed: receive('signer_viewed'),
		signerForwarded: receive('signer_forwarded'),
		signerDownloaded: receive('signer_downloaded'),
		signrequestReceived: receive('signrequest_received'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Signrequest ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = SignrequestPluginOptions['webhookHooks'];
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
							async before(ctx: SignrequestContext, request: WebhookRequest) {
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
