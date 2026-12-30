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
import type { SinchContext, SinchPluginOptions } from '../index';
export const events = {
	message: 'events.message',
	message_redaction: 'events.messageRedaction',
	message_observed_notification: 'events.messageObservedNotification',
	message_submit_notification: 'events.messageSubmitNotification',
	message_delivery_report: 'events.messageDeliveryReport',
	event: 'events.event',
	event_delivery_report: 'events.eventDeliveryReport',
	conversation_start_notification: 'events.conversationStartNotification',
	conversation_stop_notification: 'events.conversationStopNotification',
	conversation_delete_notification: 'events.conversationDeleteNotification',
	contact_create_notification: 'events.contactCreateNotification',
	contact_update_notification: 'events.contactUpdateNotification',
	contact_delete_notification: 'events.contactDeleteNotification',
	contact_merge_notification: 'events.contactMergeNotification',
	duplicated_contact_identities_notification:
		'events.duplicatedContactIdentitiesNotification',
	capability_notification: 'events.capabilityNotification',
	opt_in_notification: 'events.optInNotification',
	opt_out_notification: 'events.optOutNotification',
	channel_event_notification: 'events.channelEventNotification',
	unsupported_callback: 'events.unsupportedCallback',
	smart_conversation_notification: 'events.smartConversationNotification',
	record_notification: 'events.recordNotification',
} as const;
type Event = keyof typeof events;
const ref = z
	.string()
	.regex(/^[a-z0-9_-]{1,150}$/i)
	.optional()
	.catch(undefined);
const eventSchema = z.object({
	event_type: z.enum(Object.keys(events) as Event[]),
	nonce: ref,
	appId: ref,
	messageId: ref,
	message: z.record(z.string(), z.unknown()).optional(),
	conversationId: ref,
	contactId: ref,
});
function parse(body: unknown, nonce?: string) {
	try {
		const x = typeof body === 'string' ? JSON.parse(body) : body;
		const names = Object.keys(events).filter(
			(k) => x?.[k] && typeof x[k] === 'object',
		);
		const k = names[0];
		if (!k || names.length !== 1) return;
		const data = x[k];
		return eventSchema.safeParse({
			event_type: k,
			nonce,
			message: k === 'message' ? (data.message ?? data) : undefined,
			appId: x.app_id,
			messageId:
				data.message_id ??
				data.message?.id ??
				(['message', 'message_redaction'].includes(k) ? data.id : undefined),
			conversationId:
				data.conversation_id ??
				data.message?.conversation_id ??
				data.conversation?.id,
			contactId:
				data.contact_id ??
				data.message?.contact_id ??
				data.conversation?.contact_id ??
				data.contact?.id,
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
		header(request.headers, 'x-sinch-webhook-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'x-sinch-webhook-signature');
	const nonce = header(headers, 'x-sinch-webhook-signature-nonce');
	const time = header(headers, 'x-sinch-webhook-signature-timestamp');
	if (
		!rawBody ||
		!secret?.trim() ||
		!sig ||
		!nonce ||
		!time ||
		!/^\d+$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300 ||
		!parse(rawBody) ||
		header(headers, 'x-sinch-webhook-signature-algorithm') !== 'HmacSHA256'
	)
		return false;
	const digest = createHmac('sha256', secret)
		.update(rawBody + '.' + nonce + '.' + time)
		.digest('base64');
	return (
		sig.length === 44 &&
		timingSafeEqual(Buffer.from(digest), Buffer.from(sig, 'ascii'))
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
): CorsairWebhook<SinchContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Sinch signature',
				};
			const data = parse(
				request.rawBody ?? request.payload,
				header(request.headers, 'x-sinch-webhook-signature-nonce'),
			);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Sinch event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: {
		message: receive('message'),
		messageRedaction: receive('message_redaction'),
		messageObservedNotification: receive('message_observed_notification'),
		messageSubmitNotification: receive('message_submit_notification'),
		messageDeliveryReport: receive('message_delivery_report'),
		event: receive('event'),
		eventDeliveryReport: receive('event_delivery_report'),
		conversationStartNotification: receive('conversation_start_notification'),
		conversationStopNotification: receive('conversation_stop_notification'),
		conversationDeleteNotification: receive('conversation_delete_notification'),
		contactCreateNotification: receive('contact_create_notification'),
		contactUpdateNotification: receive('contact_update_notification'),
		contactDeleteNotification: receive('contact_delete_notification'),
		contactMergeNotification: receive('contact_merge_notification'),
		duplicatedContactIdentitiesNotification: receive(
			'duplicated_contact_identities_notification',
		),
		capabilityNotification: receive('capability_notification'),
		optInNotification: receive('opt_in_notification'),
		optOutNotification: receive('opt_out_notification'),
		channelEventNotification: receive('channel_event_notification'),
		unsupportedCallback: receive('unsupported_callback'),
		smartConversationNotification: receive('smart_conversation_notification'),
		recordNotification: receive('record_notification'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: z.looseObject({
				app_id: z.string().optional(),
				[event]: z.looseObject({}),
			}),
			response: eventSchema,
			description: 'Sinch ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = SinchPluginOptions['webhookHooks'];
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
							async before(ctx: SinchContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(
										request.rawBody ?? request.payload,
										header(request.headers, 'x-sinch-webhook-signature-nonce'),
									);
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
