import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { LinqContext, LinqPluginOptions } from '../index';

const identifier = z.string().min(1);

// Project the 2026-02-03 events to operational details. Never forward message
// content, addresses, checkout links, routing headers or token prefixes.
const handle = z.object({
	id: identifier,
	is_me: z.boolean().nullish(),
	service: z.string().nullish(),
	status: z.string().nullish(),
	line_type: z.string().nullish(),
	joined_at: identifier.nullish(),
	left_at: identifier.nullish(),
});
const chat = z.object({
	id: identifier,
	is_group: z.boolean().nullish(),
	owner_handle: handle.nullish(),
});
const messageBase = z.object({
	id: identifier,
	chat,
	direction: identifier,
	sender_handle: handle.nullish(),
});
const delivery = {
	sent_at: identifier.nullish(),
	delivered_at: identifier.nullish(),
	read_at: identifier.nullish(),
};
const message = messageBase.extend({
	service: identifier,
	preferred_service: identifier.nullish(),
	parts: z.array(z.object({ type: identifier })),
	...delivery,
});
const messageEdit = messageBase.extend({
	part: z.object({ index: z.int() }),
	edited_at: identifier,
});
const messageFailure = z.object({
	chat_id: identifier.nullish(),
	message_id: identifier.nullish(),
	code: z.int(),
	detail_code: z.int().nullish(),
	service: identifier.nullish(),
	preferred_service: identifier.nullish(),
	failed_at: identifier,
});
const reaction = z.object({
	chat_id: identifier.nullish(),
	message_id: identifier.nullish(),
	part_index: z.int().nullish(),
	reaction_id: identifier.nullish(),
	reaction_type: identifier,
	is_from_me: z.boolean(),
	from_handle: handle.nullish(),
	service: identifier.nullish(),
	reacted_at: identifier.nullish(),
});

const pollBase = z.object({
	message_id: identifier,
	direction: identifier,
	chat,
	sender_handle: handle.nullish(),
	service: identifier,
});
const options = z.array(
	z.object({
		option_id: identifier,
		can_be_edited: z.boolean(),
		creator_handle: handle.nullish(),
	}),
);
const poll = z.object({ options, total_voters: z.int() });
const pollDelivery = pollBase.extend({
	poll,
	created_at: identifier,
	updated_at: identifier,
	received_at: identifier.nullish(),
	...delivery,
});
const pollUpdate = pollBase.extend({ added_options: options });
const pollFailure = pollBase.extend({
	poll,
	error: z.object({ code: z.int() }),
	failed_at: identifier,
});
const vote = pollBase.extend({ option_id: identifier });

const participantChange = z.object({
	chat_id: identifier.nullish(),
	participant: handle.nullish(),
	added_at: identifier.nullish(),
	removed_at: identifier.nullish(),
});
const groupUpdate = z.object({
	chat_id: identifier,
	changed_by_handle: handle.nullish(),
	updated_at: identifier,
});
const chatFailure = z.object({
	chat_id: identifier,
	error_code: z.int(),
	failed_at: identifier,
});
const createdChat = z.object({
	id: identifier,
	service: identifier.nullish(),
	handles: z.array(handle),
	is_group: z.boolean(),
	created_at: identifier,
	updated_at: identifier,
});
const typing = z.object({ chat_id: identifier });
const background = z.object({
	chat,
	background: z
		.object({
			type: identifier,
			style: identifier.nullish(),
			variant: identifier.nullish(),
		})
		.nullish(),
	actor_handle: handle.nullish(),
});

const numberChange = z.object({ changed_at: identifier });
const numberType = numberChange.extend({
	previous_line_type: identifier,
	new_line_type: identifier,
});
const numberStatus = numberChange.extend({
	previous_status: identifier,
	new_status: identifier,
	previous_reputation: identifier,
	new_reputation: identifier,
	previous_state: identifier.nullish(),
	new_state: identifier.nullish(),
	reason_codes: z.array(identifier).nullish(),
});
const receivedCard = z
	.object({ media_url: z.string().nullish(), hasMedia: z.boolean().optional() })
	.transform((card) => ({
		hasMedia: card.hasMedia ?? Boolean(card.media_url),
	}));
const location = z.object({
	chat_id: identifier.nullable(),
	began_at: identifier.nullable(),
	ends_at: identifier.nullish(),
	ended_at: identifier.nullish(),
});
const call = z.object({
	id: identifier,
	direction: identifier,
	status: identifier.nullish(),
	started_at: identifier.nullish(),
	ended_at: identifier.nullish(),
});

const audit = z.object({
	occurred_at: identifier,
	origin: identifier,
	actor: z.object({ id: identifier.nullish(), type: identifier }),
});
const retention = audit.extend({
	change: z.object({ from: z.boolean(), to: z.boolean() }).nullish(),
});
const environment = z.object({ type: identifier });
const move = audit.extend({
	change: z.object({ from: environment, to: environment }).nullish(),
});
const card = audit.extend({
	contact_card: z.object({ id: identifier }).nullish(),
});
const token = audit.extend({
	api_token: z
		.object({ id: identifier, expires_at: identifier.nullish() })
		.nullish(),
});
const environmentChange = audit.extend({
	environment: environment.nullish(),
	lines_moved_to_production: z.int().nullish(),
	tokens_revoked: z.int().nullish(),
});
const subscription = audit.extend({
	webhook_subscription: z
		.object({ id: identifier, events: z.array(identifier).nullish() })
		.nullish(),
});
const subscriptionEvents = subscription.extend({
	change: z
		.object({ from: z.array(identifier), to: z.array(identifier) })
		.nullish(),
});
const member = audit.extend({
	team_member: z
		.object({ id: identifier, role: identifier.nullish() })
		.nullish(),
	method: identifier.nullish(),
});
const payment = z.object({
	id: identifier,
	object: identifier,
	status: identifier,
	mode: identifier.nullish(),
	amount: z.int(),
	currency: identifier,
	created_at: identifier,
	updated_at: identifier.nullish(),
	stripe: z.object({ payment_intent_id: identifier.nullish() }).nullish(),
	metadata: z.object({ chat_id: identifier.nullish() }).nullish(),
});
const connection = z.object({ object: identifier, status: identifier });

function event<T extends string, S extends z.ZodType>(name: T, data: S) {
	return z.object({
		event_type: z.literal(name),
		api_version: z.literal('v3'),
		webhook_version: z.literal('2026-02-03'),
		event_id: identifier,
		created_at: identifier,
		trace_id: identifier,
		partner_id: identifier,
		data,
	});
}
function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const linqWebhookSchemas = {
	'message.sent': metadata(
		event('message.sent', message),
		'Receive the signed message.sent event.',
	),
	'message.received': metadata(
		event('message.received', message),
		'Receive the signed message.received event.',
	),
	'message.read': metadata(
		event('message.read', message),
		'Receive the signed message.read event.',
	),
	'message.delivered': metadata(
		event('message.delivered', message),
		'Receive the signed message.delivered event.',
	),
	'message.failed': metadata(
		event('message.failed', messageFailure),
		'Receive the signed message.failed event.',
	),
	'reaction.added': metadata(
		event('reaction.added', reaction),
		'Receive the signed reaction.added event.',
	),
	'reaction.removed': metadata(
		event('reaction.removed', reaction),
		'Receive the signed reaction.removed event.',
	),
	'poll.received': metadata(
		event('poll.received', pollDelivery),
		'Receive the signed poll.received event.',
	),
	'poll.sent': metadata(
		event('poll.sent', pollDelivery),
		'Receive the signed poll.sent event.',
	),
	'poll.delivered': metadata(
		event('poll.delivered', pollDelivery),
		'Receive the signed poll.delivered event.',
	),
	'poll.read': metadata(
		event('poll.read', pollDelivery),
		'Receive the signed poll.read event.',
	),
	'poll.updated': metadata(
		event('poll.updated', pollUpdate),
		'Receive the signed poll.updated event.',
	),
	'poll.failed': metadata(
		event('poll.failed', pollFailure),
		'Receive the signed poll.failed event.',
	),
	'poll.voteAdded': metadata(
		event('poll.vote.added', vote),
		'Receive the signed poll.vote.added event.',
	),
	'poll.voteRemoved': metadata(
		event('poll.vote.removed', vote),
		'Receive the signed poll.vote.removed event.',
	),
	'poll.reactionAdded': metadata(
		event('poll.reaction.added', reaction),
		'Receive the signed poll.reaction.added event.',
	),
	'participant.added': metadata(
		event('participant.added', participantChange),
		'Receive the signed participant.added event.',
	),
	'participant.removed': metadata(
		event('participant.removed', participantChange),
		'Receive the signed participant.removed event.',
	),
	'chat.groupNameUpdated': metadata(
		event('chat.group_name_updated', groupUpdate),
		'Receive the signed chat.group_name_updated event.',
	),
	'chat.groupIconUpdated': metadata(
		event('chat.group_icon_updated', groupUpdate),
		'Receive the signed chat.group_icon_updated event.',
	),
	'chat.groupNameUpdateFailed': metadata(
		event('chat.group_name_update_failed', chatFailure),
		'Receive the signed chat.group_name_update_failed event.',
	),
	'chat.groupIconUpdateFailed': metadata(
		event('chat.group_icon_update_failed', chatFailure),
		'Receive the signed chat.group_icon_update_failed event.',
	),
	'chat.created': metadata(
		event('chat.created', createdChat),
		'Receive the signed chat.created event.',
	),
	'chat.typingIndicatorStarted': metadata(
		event('chat.typing_indicator.started', typing),
		'Receive the signed chat.typing_indicator.started event.',
	),
	'chat.typingIndicatorStopped': metadata(
		event('chat.typing_indicator.stopped', typing),
		'Receive the signed chat.typing_indicator.stopped event.',
	),
	'chat.backgroundUpdated': metadata(
		event('chat.background_updated', background),
		'Receive the signed chat.background_updated event.',
	),
	'chat.backgroundUpdateFailed': metadata(
		event('chat.background_update_failed', chatFailure),
		'Receive the signed chat.background_update_failed event.',
	),
	'message.edited': metadata(
		event('message.edited', messageEdit),
		'Receive the signed message.edited event.',
	),
	'phoneNumber.statusUpdated': metadata(
		event('phone_number.status_updated', numberStatus),
		'Receive the signed phone_number.status_updated event.',
	),
	'phoneNumber.assigned': metadata(
		event('phone_number.assigned', numberChange),
		'Receive the signed phone_number.assigned event.',
	),
	'phoneNumber.released': metadata(
		event('phone_number.released', numberChange),
		'Receive the signed phone_number.released event.',
	),
	'phoneNumber.lineTypeUpdated': metadata(
		event('phone_number.line_type_updated', numberType),
		'Receive the signed phone_number.line_type_updated event.',
	),
	'contactCard.received': metadata(
		event('contact_card.received', receivedCard),
		'Receive the signed contact_card.received event.',
	),
	'location.sharingStarted': metadata(
		event('location.sharing.started', location),
		'Receive the signed location.sharing.started event.',
	),
	'location.sharingStopped': metadata(
		event('location.sharing.stopped', location),
		'Receive the signed location.sharing.stopped event.',
	),
	'callVoice.initiated': metadata(
		event('call_voice.initiated', call),
		'Receive the signed call_voice.initiated event.',
	),
	'callVoice.ringing': metadata(
		event('call_voice.ringing', call),
		'Receive the signed call_voice.ringing event.',
	),
	'callVoice.answered': metadata(
		event('call_voice.answered', call),
		'Receive the signed call_voice.answered event.',
	),
	'callVoice.ended': metadata(
		event('call_voice.ended', call),
		'Receive the signed call_voice.ended event.',
	),
	'callVoice.failed': metadata(
		event('call_voice.failed', call),
		'Receive the signed call_voice.failed event.',
	),
	'callVoice.declined': metadata(
		event('call_voice.declined', call),
		'Receive the signed call_voice.declined event.',
	),
	'callVoice.noAnswer': metadata(
		event('call_voice.no_answer', call),
		'Receive the signed call_voice.no_answer event.',
	),
	'zeroDayRetention.updated': metadata(
		event('zero_day_retention.updated', retention),
		'Receive the signed zero_day_retention.updated event.',
	),
	'phoneNumber.forwardingUpdated': metadata(
		event('phone_number.forwarding_updated', audit),
		'Receive the signed phone_number.forwarding_updated event.',
	),
	'environment.lineMoved': metadata(
		event('environment.line_moved', move),
		'Receive the signed environment.line_moved event.',
	),
	'contactCard.created': metadata(
		event('contact_card.created', card),
		'Receive the signed contact_card.created event.',
	),
	'contactCard.updated': metadata(
		event('contact_card.updated', card),
		'Receive the signed contact_card.updated event.',
	),
	'contactCard.deleted': metadata(
		event('contact_card.deleted', card),
		'Receive the signed contact_card.deleted event.',
	),
	'apiToken.created': metadata(
		event('api_token.created', token),
		'Receive the signed api_token.created event.',
	),
	'apiToken.renamed': metadata(
		event('api_token.renamed', token),
		'Receive the signed api_token.renamed event.',
	),
	'apiToken.expiryScheduled': metadata(
		event('api_token.expiry_scheduled', token),
		'Receive the signed api_token.expiry_scheduled event.',
	),
	'apiToken.expired': metadata(
		event('api_token.expired', token),
		'Receive the signed api_token.expired event.',
	),
	'apiToken.activated': metadata(
		event('api_token.activated', token),
		'Receive the signed api_token.activated event.',
	),
	'apiToken.deleted': metadata(
		event('api_token.deleted', token),
		'Receive the signed api_token.deleted event.',
	),
	'environment.created': metadata(
		event('environment.created', environmentChange),
		'Receive the signed environment.created event.',
	),
	'environment.renamed': metadata(
		event('environment.renamed', environmentChange),
		'Receive the signed environment.renamed event.',
	),
	'environment.deleted': metadata(
		event('environment.deleted', environmentChange),
		'Receive the signed environment.deleted event.',
	),
	'webhookSubscription.created': metadata(
		event('webhook_subscription.created', subscription),
		'Receive the signed webhook_subscription.created event.',
	),
	'webhookSubscription.deleted': metadata(
		event('webhook_subscription.deleted', subscription),
		'Receive the signed webhook_subscription.deleted event.',
	),
	'webhookSubscription.targetUrlChanged': metadata(
		event('webhook_subscription.target_url_changed', subscription),
		'Receive the signed webhook_subscription.target_url_changed event.',
	),
	'webhookSubscription.enabled': metadata(
		event('webhook_subscription.enabled', subscription),
		'Receive the signed webhook_subscription.enabled event.',
	),
	'webhookSubscription.disabled': metadata(
		event('webhook_subscription.disabled', subscription),
		'Receive the signed webhook_subscription.disabled event.',
	),
	'webhookSubscription.eventsUpdated': metadata(
		event('webhook_subscription.events.updated', subscriptionEvents),
		'Receive the signed webhook_subscription.events.updated event.',
	),
	'webhookSubscription.phoneNumbersUpdated': metadata(
		event('webhook_subscription.phone_numbers.updated', subscription),
		'Receive the signed webhook_subscription.phone_numbers.updated event.',
	),
	'webhookSubscription.routingHeadersSet': metadata(
		event('webhook_subscription.routing_headers_set', subscription),
		'Receive the signed webhook_subscription.routing_headers_set event.',
	),
	'webhookSubscription.routingHeadersCleared': metadata(
		event('webhook_subscription.routing_headers_cleared', subscription),
		'Receive the signed webhook_subscription.routing_headers_cleared event.',
	),
	'teamMember.added': metadata(
		event('team_member.added', member),
		'Receive the signed team_member.added event.',
	),
	'teamMember.signedIn': metadata(
		event('team_member.signed_in', member),
		'Receive the signed team_member.signed_in event.',
	),
	'teamMember.signedOut': metadata(
		event('team_member.signed_out', member),
		'Receive the signed team_member.signed_out event.',
	),
	'payment.succeeded': metadata(
		event('payment.succeeded', payment),
		'Receive the signed payment.succeeded event.',
	),
	'payment.canceled': metadata(
		event('payment.canceled', payment),
		'Receive the signed payment.canceled event.',
	),
	'payment.expired': metadata(
		event('payment.expired', payment),
		'Receive the signed payment.expired event.',
	),
	'payment.declined': metadata(
		event('payment.declined', payment),
		'Receive the signed payment.declined event.',
	),
	'payment.authorized': metadata(
		event('payment.authorized', payment),
		'Receive the signed payment.authorized event.',
	),
	'connection.created': metadata(
		event('connection.created', connection),
		'Receive the signed connection.created event.',
	),
	'connection.revoked': metadata(
		event('connection.revoked', connection),
		'Receive the signed connection.revoked event.',
	),
};
type Action = keyof typeof linqWebhookSchemas;

// The SDK accepts raw strings and parsed bodies. Neither input nor parsed JSON
// has a trusted shape until the selected event schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing precedes schema selection, so even a primitive or malformed body can arrive.
function actionOf(body: unknown): Action | null {
	const payload = parseBody(body);
	if (!payload || typeof payload !== 'object') return null;
	if (!('event_type' in payload)) return null;
	switch (payload.event_type) {
		case 'message.sent':
			return 'message.sent';
		case 'message.received':
			return 'message.received';
		case 'message.read':
			return 'message.read';
		case 'message.delivered':
			return 'message.delivered';
		case 'message.failed':
			return 'message.failed';
		case 'reaction.added':
			return 'reaction.added';
		case 'reaction.removed':
			return 'reaction.removed';
		case 'poll.received':
			return 'poll.received';
		case 'poll.sent':
			return 'poll.sent';
		case 'poll.delivered':
			return 'poll.delivered';
		case 'poll.read':
			return 'poll.read';
		case 'poll.updated':
			return 'poll.updated';
		case 'poll.failed':
			return 'poll.failed';
		case 'poll.vote.added':
			return 'poll.voteAdded';
		case 'poll.vote.removed':
			return 'poll.voteRemoved';
		case 'poll.reaction.added':
			return 'poll.reactionAdded';
		case 'participant.added':
			return 'participant.added';
		case 'participant.removed':
			return 'participant.removed';
		case 'chat.group_name_updated':
			return 'chat.groupNameUpdated';
		case 'chat.group_icon_updated':
			return 'chat.groupIconUpdated';
		case 'chat.group_name_update_failed':
			return 'chat.groupNameUpdateFailed';
		case 'chat.group_icon_update_failed':
			return 'chat.groupIconUpdateFailed';
		case 'chat.created':
			return 'chat.created';
		case 'chat.typing_indicator.started':
			return 'chat.typingIndicatorStarted';
		case 'chat.typing_indicator.stopped':
			return 'chat.typingIndicatorStopped';
		case 'chat.background_updated':
			return 'chat.backgroundUpdated';
		case 'chat.background_update_failed':
			return 'chat.backgroundUpdateFailed';
		case 'message.edited':
			return 'message.edited';
		case 'phone_number.status_updated':
			return 'phoneNumber.statusUpdated';
		case 'phone_number.assigned':
			return 'phoneNumber.assigned';
		case 'phone_number.released':
			return 'phoneNumber.released';
		case 'phone_number.line_type_updated':
			return 'phoneNumber.lineTypeUpdated';
		case 'contact_card.received':
			return 'contactCard.received';
		case 'location.sharing.started':
			return 'location.sharingStarted';
		case 'location.sharing.stopped':
			return 'location.sharingStopped';
		case 'call_voice.initiated':
			return 'callVoice.initiated';
		case 'call_voice.ringing':
			return 'callVoice.ringing';
		case 'call_voice.answered':
			return 'callVoice.answered';
		case 'call_voice.ended':
			return 'callVoice.ended';
		case 'call_voice.failed':
			return 'callVoice.failed';
		case 'call_voice.declined':
			return 'callVoice.declined';
		case 'call_voice.no_answer':
			return 'callVoice.noAnswer';
		case 'zero_day_retention.updated':
			return 'zeroDayRetention.updated';
		case 'phone_number.forwarding_updated':
			return 'phoneNumber.forwardingUpdated';
		case 'environment.line_moved':
			return 'environment.lineMoved';
		case 'contact_card.created':
			return 'contactCard.created';
		case 'contact_card.updated':
			return 'contactCard.updated';
		case 'contact_card.deleted':
			return 'contactCard.deleted';
		case 'api_token.created':
			return 'apiToken.created';
		case 'api_token.renamed':
			return 'apiToken.renamed';
		case 'api_token.expiry_scheduled':
			return 'apiToken.expiryScheduled';
		case 'api_token.expired':
			return 'apiToken.expired';
		case 'api_token.activated':
			return 'apiToken.activated';
		case 'api_token.deleted':
			return 'apiToken.deleted';
		case 'environment.created':
			return 'environment.created';
		case 'environment.renamed':
			return 'environment.renamed';
		case 'environment.deleted':
			return 'environment.deleted';
		case 'webhook_subscription.created':
			return 'webhookSubscription.created';
		case 'webhook_subscription.deleted':
			return 'webhookSubscription.deleted';
		case 'webhook_subscription.target_url_changed':
			return 'webhookSubscription.targetUrlChanged';
		case 'webhook_subscription.enabled':
			return 'webhookSubscription.enabled';
		case 'webhook_subscription.disabled':
			return 'webhookSubscription.disabled';
		case 'webhook_subscription.events.updated':
			return 'webhookSubscription.eventsUpdated';
		case 'webhook_subscription.phone_numbers.updated':
			return 'webhookSubscription.phoneNumbersUpdated';
		case 'webhook_subscription.routing_headers_set':
			return 'webhookSubscription.routingHeadersSet';
		case 'webhook_subscription.routing_headers_cleared':
			return 'webhookSubscription.routingHeadersCleared';
		case 'team_member.added':
			return 'teamMember.added';
		case 'team_member.signed_in':
			return 'teamMember.signedIn';
		case 'team_member.signed_out':
			return 'teamMember.signedOut';
		case 'payment.succeeded':
			return 'payment.succeeded';
		case 'payment.canceled':
			return 'payment.canceled';
		case 'payment.expired':
			return 'payment.expired';
		case 'payment.declined':
			return 'payment.declined';
		case 'payment.authorized':
			return 'payment.authorized';
		case 'connection.created':
			return 'connection.created';
		case 'connection.revoked':
			return 'connection.revoked';
		default:
			return null;
	}
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = header(request.headers, 'webhook-signature');
	if (!secret?.trim() || !request.rawBody || !signature) return false;

	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	if (
		!id ||
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
		!/^whsec_[A-Za-z0-9+/]+={0,2}$/.test(secret)
	)
		return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (!key.length) return false;
	const expected = createHmac('sha256', key)
		.update(id + '.' + timestamp + '.' + request.rawBody)
		.digest('base64');
	return signature
		.split(/\s+/)
		.some(
			(value) =>
				/^v1,[A-Za-z0-9+/]{43}=$/.test(value) &&
				timingSafeEqual(Buffer.from(expected), Buffer.from(value.slice(3))),
		);
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'webhook-signature') &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<LinqContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const linqWebhooks = {
	message: {
		sent: receiver('message.sent', linqWebhookSchemas['message.sent'].payload),
		received: receiver(
			'message.received',
			linqWebhookSchemas['message.received'].payload,
		),
		read: receiver('message.read', linqWebhookSchemas['message.read'].payload),
		delivered: receiver(
			'message.delivered',
			linqWebhookSchemas['message.delivered'].payload,
		),
		failed: receiver(
			'message.failed',
			linqWebhookSchemas['message.failed'].payload,
		),
		edited: receiver(
			'message.edited',
			linqWebhookSchemas['message.edited'].payload,
		),
	},
	reaction: {
		added: receiver(
			'reaction.added',
			linqWebhookSchemas['reaction.added'].payload,
		),
		removed: receiver(
			'reaction.removed',
			linqWebhookSchemas['reaction.removed'].payload,
		),
	},
	poll: {
		received: receiver(
			'poll.received',
			linqWebhookSchemas['poll.received'].payload,
		),
		sent: receiver('poll.sent', linqWebhookSchemas['poll.sent'].payload),
		delivered: receiver(
			'poll.delivered',
			linqWebhookSchemas['poll.delivered'].payload,
		),
		read: receiver('poll.read', linqWebhookSchemas['poll.read'].payload),
		updated: receiver(
			'poll.updated',
			linqWebhookSchemas['poll.updated'].payload,
		),
		failed: receiver('poll.failed', linqWebhookSchemas['poll.failed'].payload),
		voteAdded: receiver(
			'poll.voteAdded',
			linqWebhookSchemas['poll.voteAdded'].payload,
		),
		voteRemoved: receiver(
			'poll.voteRemoved',
			linqWebhookSchemas['poll.voteRemoved'].payload,
		),
		reactionAdded: receiver(
			'poll.reactionAdded',
			linqWebhookSchemas['poll.reactionAdded'].payload,
		),
	},
	participant: {
		added: receiver(
			'participant.added',
			linqWebhookSchemas['participant.added'].payload,
		),
		removed: receiver(
			'participant.removed',
			linqWebhookSchemas['participant.removed'].payload,
		),
	},
	chat: {
		groupNameUpdated: receiver(
			'chat.groupNameUpdated',
			linqWebhookSchemas['chat.groupNameUpdated'].payload,
		),
		groupIconUpdated: receiver(
			'chat.groupIconUpdated',
			linqWebhookSchemas['chat.groupIconUpdated'].payload,
		),
		groupNameUpdateFailed: receiver(
			'chat.groupNameUpdateFailed',
			linqWebhookSchemas['chat.groupNameUpdateFailed'].payload,
		),
		groupIconUpdateFailed: receiver(
			'chat.groupIconUpdateFailed',
			linqWebhookSchemas['chat.groupIconUpdateFailed'].payload,
		),
		created: receiver(
			'chat.created',
			linqWebhookSchemas['chat.created'].payload,
		),
		typingIndicatorStarted: receiver(
			'chat.typingIndicatorStarted',
			linqWebhookSchemas['chat.typingIndicatorStarted'].payload,
		),
		typingIndicatorStopped: receiver(
			'chat.typingIndicatorStopped',
			linqWebhookSchemas['chat.typingIndicatorStopped'].payload,
		),
		backgroundUpdated: receiver(
			'chat.backgroundUpdated',
			linqWebhookSchemas['chat.backgroundUpdated'].payload,
		),
		backgroundUpdateFailed: receiver(
			'chat.backgroundUpdateFailed',
			linqWebhookSchemas['chat.backgroundUpdateFailed'].payload,
		),
	},
	phoneNumber: {
		statusUpdated: receiver(
			'phoneNumber.statusUpdated',
			linqWebhookSchemas['phoneNumber.statusUpdated'].payload,
		),
		assigned: receiver(
			'phoneNumber.assigned',
			linqWebhookSchemas['phoneNumber.assigned'].payload,
		),
		released: receiver(
			'phoneNumber.released',
			linqWebhookSchemas['phoneNumber.released'].payload,
		),
		lineTypeUpdated: receiver(
			'phoneNumber.lineTypeUpdated',
			linqWebhookSchemas['phoneNumber.lineTypeUpdated'].payload,
		),
		forwardingUpdated: receiver(
			'phoneNumber.forwardingUpdated',
			linqWebhookSchemas['phoneNumber.forwardingUpdated'].payload,
		),
	},
	contactCard: {
		received: receiver(
			'contactCard.received',
			linqWebhookSchemas['contactCard.received'].payload,
		),
		created: receiver(
			'contactCard.created',
			linqWebhookSchemas['contactCard.created'].payload,
		),
		updated: receiver(
			'contactCard.updated',
			linqWebhookSchemas['contactCard.updated'].payload,
		),
		deleted: receiver(
			'contactCard.deleted',
			linqWebhookSchemas['contactCard.deleted'].payload,
		),
	},
	location: {
		sharingStarted: receiver(
			'location.sharingStarted',
			linqWebhookSchemas['location.sharingStarted'].payload,
		),
		sharingStopped: receiver(
			'location.sharingStopped',
			linqWebhookSchemas['location.sharingStopped'].payload,
		),
	},
	callVoice: {
		initiated: receiver(
			'callVoice.initiated',
			linqWebhookSchemas['callVoice.initiated'].payload,
		),
		ringing: receiver(
			'callVoice.ringing',
			linqWebhookSchemas['callVoice.ringing'].payload,
		),
		answered: receiver(
			'callVoice.answered',
			linqWebhookSchemas['callVoice.answered'].payload,
		),
		ended: receiver(
			'callVoice.ended',
			linqWebhookSchemas['callVoice.ended'].payload,
		),
		failed: receiver(
			'callVoice.failed',
			linqWebhookSchemas['callVoice.failed'].payload,
		),
		declined: receiver(
			'callVoice.declined',
			linqWebhookSchemas['callVoice.declined'].payload,
		),
		noAnswer: receiver(
			'callVoice.noAnswer',
			linqWebhookSchemas['callVoice.noAnswer'].payload,
		),
	},
	zeroDayRetention: {
		updated: receiver(
			'zeroDayRetention.updated',
			linqWebhookSchemas['zeroDayRetention.updated'].payload,
		),
	},
	environment: {
		lineMoved: receiver(
			'environment.lineMoved',
			linqWebhookSchemas['environment.lineMoved'].payload,
		),
		created: receiver(
			'environment.created',
			linqWebhookSchemas['environment.created'].payload,
		),
		renamed: receiver(
			'environment.renamed',
			linqWebhookSchemas['environment.renamed'].payload,
		),
		deleted: receiver(
			'environment.deleted',
			linqWebhookSchemas['environment.deleted'].payload,
		),
	},
	apiToken: {
		created: receiver(
			'apiToken.created',
			linqWebhookSchemas['apiToken.created'].payload,
		),
		renamed: receiver(
			'apiToken.renamed',
			linqWebhookSchemas['apiToken.renamed'].payload,
		),
		expiryScheduled: receiver(
			'apiToken.expiryScheduled',
			linqWebhookSchemas['apiToken.expiryScheduled'].payload,
		),
		expired: receiver(
			'apiToken.expired',
			linqWebhookSchemas['apiToken.expired'].payload,
		),
		activated: receiver(
			'apiToken.activated',
			linqWebhookSchemas['apiToken.activated'].payload,
		),
		deleted: receiver(
			'apiToken.deleted',
			linqWebhookSchemas['apiToken.deleted'].payload,
		),
	},
	webhookSubscription: {
		created: receiver(
			'webhookSubscription.created',
			linqWebhookSchemas['webhookSubscription.created'].payload,
		),
		deleted: receiver(
			'webhookSubscription.deleted',
			linqWebhookSchemas['webhookSubscription.deleted'].payload,
		),
		targetUrlChanged: receiver(
			'webhookSubscription.targetUrlChanged',
			linqWebhookSchemas['webhookSubscription.targetUrlChanged'].payload,
		),
		enabled: receiver(
			'webhookSubscription.enabled',
			linqWebhookSchemas['webhookSubscription.enabled'].payload,
		),
		disabled: receiver(
			'webhookSubscription.disabled',
			linqWebhookSchemas['webhookSubscription.disabled'].payload,
		),
		eventsUpdated: receiver(
			'webhookSubscription.eventsUpdated',
			linqWebhookSchemas['webhookSubscription.eventsUpdated'].payload,
		),
		phoneNumbersUpdated: receiver(
			'webhookSubscription.phoneNumbersUpdated',
			linqWebhookSchemas['webhookSubscription.phoneNumbersUpdated'].payload,
		),
		routingHeadersSet: receiver(
			'webhookSubscription.routingHeadersSet',
			linqWebhookSchemas['webhookSubscription.routingHeadersSet'].payload,
		),
		routingHeadersCleared: receiver(
			'webhookSubscription.routingHeadersCleared',
			linqWebhookSchemas['webhookSubscription.routingHeadersCleared'].payload,
		),
	},
	teamMember: {
		added: receiver(
			'teamMember.added',
			linqWebhookSchemas['teamMember.added'].payload,
		),
		signedIn: receiver(
			'teamMember.signedIn',
			linqWebhookSchemas['teamMember.signedIn'].payload,
		),
		signedOut: receiver(
			'teamMember.signedOut',
			linqWebhookSchemas['teamMember.signedOut'].payload,
		),
	},
	payment: {
		succeeded: receiver(
			'payment.succeeded',
			linqWebhookSchemas['payment.succeeded'].payload,
		),
		canceled: receiver(
			'payment.canceled',
			linqWebhookSchemas['payment.canceled'].payload,
		),
		expired: receiver(
			'payment.expired',
			linqWebhookSchemas['payment.expired'].payload,
		),
		declined: receiver(
			'payment.declined',
			linqWebhookSchemas['payment.declined'].payload,
		),
		authorized: receiver(
			'payment.authorized',
			linqWebhookSchemas['payment.authorized'].payload,
		),
	},
	connection: {
		created: receiver(
			'connection.created',
			linqWebhookSchemas['connection.created'].payload,
		),
		revoked: receiver(
			'connection.revoked',
			linqWebhookSchemas['connection.revoked'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<LinqContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<LinqContext, T, T>,
	hooks?: {
		before?: (
			ctx: LinqContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: LinqContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: LinqContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			// Authentication belongs to this one-use request, independent of the hook context.
			verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: LinqPluginOptions['webhookHooks'],
): LinqPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		message: {
			sent: guard(linqWebhooks.message.sent, hooks.message?.sent),
			received: guard(linqWebhooks.message.received, hooks.message?.received),
			read: guard(linqWebhooks.message.read, hooks.message?.read),
			delivered: guard(
				linqWebhooks.message.delivered,
				hooks.message?.delivered,
			),
			failed: guard(linqWebhooks.message.failed, hooks.message?.failed),
			edited: guard(linqWebhooks.message.edited, hooks.message?.edited),
		},
		reaction: {
			added: guard(linqWebhooks.reaction.added, hooks.reaction?.added),
			removed: guard(linqWebhooks.reaction.removed, hooks.reaction?.removed),
		},
		poll: {
			received: guard(linqWebhooks.poll.received, hooks.poll?.received),
			sent: guard(linqWebhooks.poll.sent, hooks.poll?.sent),
			delivered: guard(linqWebhooks.poll.delivered, hooks.poll?.delivered),
			read: guard(linqWebhooks.poll.read, hooks.poll?.read),
			updated: guard(linqWebhooks.poll.updated, hooks.poll?.updated),
			failed: guard(linqWebhooks.poll.failed, hooks.poll?.failed),
			voteAdded: guard(linqWebhooks.poll.voteAdded, hooks.poll?.voteAdded),
			voteRemoved: guard(
				linqWebhooks.poll.voteRemoved,
				hooks.poll?.voteRemoved,
			),
			reactionAdded: guard(
				linqWebhooks.poll.reactionAdded,
				hooks.poll?.reactionAdded,
			),
		},
		participant: {
			added: guard(linqWebhooks.participant.added, hooks.participant?.added),
			removed: guard(
				linqWebhooks.participant.removed,
				hooks.participant?.removed,
			),
		},
		chat: {
			groupNameUpdated: guard(
				linqWebhooks.chat.groupNameUpdated,
				hooks.chat?.groupNameUpdated,
			),
			groupIconUpdated: guard(
				linqWebhooks.chat.groupIconUpdated,
				hooks.chat?.groupIconUpdated,
			),
			groupNameUpdateFailed: guard(
				linqWebhooks.chat.groupNameUpdateFailed,
				hooks.chat?.groupNameUpdateFailed,
			),
			groupIconUpdateFailed: guard(
				linqWebhooks.chat.groupIconUpdateFailed,
				hooks.chat?.groupIconUpdateFailed,
			),
			created: guard(linqWebhooks.chat.created, hooks.chat?.created),
			typingIndicatorStarted: guard(
				linqWebhooks.chat.typingIndicatorStarted,
				hooks.chat?.typingIndicatorStarted,
			),
			typingIndicatorStopped: guard(
				linqWebhooks.chat.typingIndicatorStopped,
				hooks.chat?.typingIndicatorStopped,
			),
			backgroundUpdated: guard(
				linqWebhooks.chat.backgroundUpdated,
				hooks.chat?.backgroundUpdated,
			),
			backgroundUpdateFailed: guard(
				linqWebhooks.chat.backgroundUpdateFailed,
				hooks.chat?.backgroundUpdateFailed,
			),
		},
		phoneNumber: {
			statusUpdated: guard(
				linqWebhooks.phoneNumber.statusUpdated,
				hooks.phoneNumber?.statusUpdated,
			),
			assigned: guard(
				linqWebhooks.phoneNumber.assigned,
				hooks.phoneNumber?.assigned,
			),
			released: guard(
				linqWebhooks.phoneNumber.released,
				hooks.phoneNumber?.released,
			),
			lineTypeUpdated: guard(
				linqWebhooks.phoneNumber.lineTypeUpdated,
				hooks.phoneNumber?.lineTypeUpdated,
			),
			forwardingUpdated: guard(
				linqWebhooks.phoneNumber.forwardingUpdated,
				hooks.phoneNumber?.forwardingUpdated,
			),
		},
		contactCard: {
			received: guard(
				linqWebhooks.contactCard.received,
				hooks.contactCard?.received,
			),
			created: guard(
				linqWebhooks.contactCard.created,
				hooks.contactCard?.created,
			),
			updated: guard(
				linqWebhooks.contactCard.updated,
				hooks.contactCard?.updated,
			),
			deleted: guard(
				linqWebhooks.contactCard.deleted,
				hooks.contactCard?.deleted,
			),
		},
		location: {
			sharingStarted: guard(
				linqWebhooks.location.sharingStarted,
				hooks.location?.sharingStarted,
			),
			sharingStopped: guard(
				linqWebhooks.location.sharingStopped,
				hooks.location?.sharingStopped,
			),
		},
		callVoice: {
			initiated: guard(
				linqWebhooks.callVoice.initiated,
				hooks.callVoice?.initiated,
			),
			ringing: guard(linqWebhooks.callVoice.ringing, hooks.callVoice?.ringing),
			answered: guard(
				linqWebhooks.callVoice.answered,
				hooks.callVoice?.answered,
			),
			ended: guard(linqWebhooks.callVoice.ended, hooks.callVoice?.ended),
			failed: guard(linqWebhooks.callVoice.failed, hooks.callVoice?.failed),
			declined: guard(
				linqWebhooks.callVoice.declined,
				hooks.callVoice?.declined,
			),
			noAnswer: guard(
				linqWebhooks.callVoice.noAnswer,
				hooks.callVoice?.noAnswer,
			),
		},
		zeroDayRetention: {
			updated: guard(
				linqWebhooks.zeroDayRetention.updated,
				hooks.zeroDayRetention?.updated,
			),
		},
		environment: {
			lineMoved: guard(
				linqWebhooks.environment.lineMoved,
				hooks.environment?.lineMoved,
			),
			created: guard(
				linqWebhooks.environment.created,
				hooks.environment?.created,
			),
			renamed: guard(
				linqWebhooks.environment.renamed,
				hooks.environment?.renamed,
			),
			deleted: guard(
				linqWebhooks.environment.deleted,
				hooks.environment?.deleted,
			),
		},
		apiToken: {
			created: guard(linqWebhooks.apiToken.created, hooks.apiToken?.created),
			renamed: guard(linqWebhooks.apiToken.renamed, hooks.apiToken?.renamed),
			expiryScheduled: guard(
				linqWebhooks.apiToken.expiryScheduled,
				hooks.apiToken?.expiryScheduled,
			),
			expired: guard(linqWebhooks.apiToken.expired, hooks.apiToken?.expired),
			activated: guard(
				linqWebhooks.apiToken.activated,
				hooks.apiToken?.activated,
			),
			deleted: guard(linqWebhooks.apiToken.deleted, hooks.apiToken?.deleted),
		},
		webhookSubscription: {
			created: guard(
				linqWebhooks.webhookSubscription.created,
				hooks.webhookSubscription?.created,
			),
			deleted: guard(
				linqWebhooks.webhookSubscription.deleted,
				hooks.webhookSubscription?.deleted,
			),
			targetUrlChanged: guard(
				linqWebhooks.webhookSubscription.targetUrlChanged,
				hooks.webhookSubscription?.targetUrlChanged,
			),
			enabled: guard(
				linqWebhooks.webhookSubscription.enabled,
				hooks.webhookSubscription?.enabled,
			),
			disabled: guard(
				linqWebhooks.webhookSubscription.disabled,
				hooks.webhookSubscription?.disabled,
			),
			eventsUpdated: guard(
				linqWebhooks.webhookSubscription.eventsUpdated,
				hooks.webhookSubscription?.eventsUpdated,
			),
			phoneNumbersUpdated: guard(
				linqWebhooks.webhookSubscription.phoneNumbersUpdated,
				hooks.webhookSubscription?.phoneNumbersUpdated,
			),
			routingHeadersSet: guard(
				linqWebhooks.webhookSubscription.routingHeadersSet,
				hooks.webhookSubscription?.routingHeadersSet,
			),
			routingHeadersCleared: guard(
				linqWebhooks.webhookSubscription.routingHeadersCleared,
				hooks.webhookSubscription?.routingHeadersCleared,
			),
		},
		teamMember: {
			added: guard(linqWebhooks.teamMember.added, hooks.teamMember?.added),
			signedIn: guard(
				linqWebhooks.teamMember.signedIn,
				hooks.teamMember?.signedIn,
			),
			signedOut: guard(
				linqWebhooks.teamMember.signedOut,
				hooks.teamMember?.signedOut,
			),
		},
		payment: {
			succeeded: guard(
				linqWebhooks.payment.succeeded,
				hooks.payment?.succeeded,
			),
			canceled: guard(linqWebhooks.payment.canceled, hooks.payment?.canceled),
			expired: guard(linqWebhooks.payment.expired, hooks.payment?.expired),
			declined: guard(linqWebhooks.payment.declined, hooks.payment?.declined),
			authorized: guard(
				linqWebhooks.payment.authorized,
				hooks.payment?.authorized,
			),
		},
		connection: {
			created: guard(
				linqWebhooks.connection.created,
				hooks.connection?.created,
			),
			revoked: guard(
				linqWebhooks.connection.revoked,
				hooks.connection?.revoked,
			),
		},
	};
}
