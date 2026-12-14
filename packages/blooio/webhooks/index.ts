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
import type { BlooioContext, BlooioPluginOptions } from '../index';

// Expose routing fields only. The provider may also include personal data or credentials.
const identifier = z.string().min(1);
function event<T extends string>(kind: T) {
	return z.object({
		id: identifier,
		type: z.literal(kind),
		created_at: z.number().nonnegative(),
		api_version: z.string().nullish(),
		organization_id: identifier.optional(),
		data: z.object({
			id: identifier.nullish(),
			message_id: identifier.nullish(),
			chat_id: identifier.nullish(),
			channel_id: identifier.nullish(),
			group_id: identifier.nullish(),
			call_id: identifier.nullish(),
			poll_id: identifier.nullish(),
			ticket_id: identifier.nullish(),
			status: z.string().nullish(),
			protocol: z.string().nullish(),
		}),
	});
}
function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const blooioWebhookSchemas = {
	'message.received': metadata(
		event('message.received'),
		'Blooio reported message.received.',
	),
	'message.updated': metadata(
		event('message.updated'),
		'Blooio reported message.updated.',
	),
	'message.queued': metadata(
		event('message.queued'),
		'Blooio reported message.queued.',
	),
	'message.pending': metadata(
		event('message.pending'),
		'Blooio reported message.pending.',
	),
	'message.sent': metadata(
		event('message.sent'),
		'Blooio reported message.sent.',
	),
	'message.delivered': metadata(
		event('message.delivered'),
		'Blooio reported message.delivered.',
	),
	'message.failed': metadata(
		event('message.failed'),
		'Blooio reported message.failed.',
	),
	'message.read': metadata(
		event('message.read'),
		'Blooio reported message.read.',
	),
	'message.reaction': metadata(
		event('message.reaction'),
		'Blooio reported message.reaction.',
	),
	'poll.created': metadata(
		event('poll.created'),
		'Blooio reported poll.created.',
	),
	'poll.received': metadata(
		event('poll.received'),
		'Blooio reported poll.received.',
	),
	'poll.voted': metadata(event('poll.voted'), 'Blooio reported poll.voted.'),
	'payment.received': metadata(
		event('payment.received'),
		'Blooio reported payment.received.',
	),
	'payment.completed': metadata(
		event('payment.completed'),
		'Blooio reported payment.completed.',
	),
	'payment.failed': metadata(
		event('payment.failed'),
		'Blooio reported payment.failed.',
	),
	'group.nameChanged': metadata(
		event('group.name_changed'),
		'Blooio reported group.name_changed.',
	),
	'group.iconChanged': metadata(
		event('group.icon_changed'),
		'Blooio reported group.icon_changed.',
	),
	'group.merged': metadata(
		event('group.merged'),
		'Blooio reported group.merged.',
	),
	'group.memberAdded': metadata(
		event('group.member_added'),
		'Blooio reported group.member_added.',
	),
	'group.memberRemoved': metadata(
		event('group.member_removed'),
		'Blooio reported group.member_removed.',
	),
	'group.channelRemoved': metadata(
		event('group.channel_removed'),
		'Blooio reported group.channel_removed.',
	),
	'contact.shared': metadata(
		event('contact.shared'),
		'Blooio reported contact.shared.',
	),
	'contact.merged': metadata(
		event('contact.merged'),
		'Blooio reported contact.merged.',
	),
	'contact.optedOut': metadata(
		event('contact.opted_out'),
		'Blooio reported contact.opted_out.',
	),
	'contact.optedIn': metadata(
		event('contact.opted_in'),
		'Blooio reported contact.opted_in.',
	),
	'typing.started': metadata(
		event('typing.started'),
		'Blooio reported typing.started.',
	),
	'typing.stopped': metadata(
		event('typing.stopped'),
		'Blooio reported typing.stopped.',
	),
	'safety.stateChanged': metadata(
		event('safety.state_changed'),
		'Blooio reported safety.state_changed.',
	),
	'safety.numberBanned': metadata(
		event('safety.number_banned'),
		'Blooio reported safety.number_banned.',
	),
	'chat.closed': metadata(event('chat.closed'), 'Blooio reported chat.closed.'),
	'identity.verified': metadata(
		event('identity.verified'),
		'Blooio reported identity.verified.',
	),
	'number.purchaseCompleted': metadata(
		event('number.purchase.completed'),
		'Blooio reported number.purchase.completed.',
	),
	'number.purchaseActionRequired': metadata(
		event('number.purchase.action_required'),
		'Blooio reported number.purchase.action_required.',
	),
	'number.purchaseFailed': metadata(
		event('number.purchase.failed'),
		'Blooio reported number.purchase.failed.',
	),
	'number.removed': metadata(
		event('number.removed'),
		'Blooio reported number.removed.',
	),
	'registration.brandUpdated': metadata(
		event('registration.brand.updated'),
		'Blooio reported registration.brand.updated.',
	),
	'registration.campaignUpdated': metadata(
		event('registration.campaign.updated'),
		'Blooio reported registration.campaign.updated.',
	),
	'registration.rcsBrandUpdated': metadata(
		event('registration.rcs_brand.updated'),
		'Blooio reported registration.rcs_brand.updated.',
	),
	'registration.rcsSenderUpdated': metadata(
		event('registration.rcs_sender.updated'),
		'Blooio reported registration.rcs_sender.updated.',
	),
	'registration.rcsChangeUpdated': metadata(
		event('registration.rcs_change.updated'),
		'Blooio reported registration.rcs_change.updated.',
	),
	'call.ringing': metadata(
		event('call.ringing'),
		'Blooio reported call.ringing.',
	),
	'call.answered': metadata(
		event('call.answered'),
		'Blooio reported call.answered.',
	),
	'call.ended': metadata(event('call.ended'), 'Blooio reported call.ended.'),
	'call.recordingReady': metadata(
		event('call.recording.ready'),
		'Blooio reported call.recording.ready.',
	),
	'handoff.created': metadata(
		event('handoff.created'),
		'Blooio reported handoff.created.',
	),
	'handoff.customerReply': metadata(
		event('handoff.customer_reply'),
		'Blooio reported handoff.customer_reply.',
	),
	'handoff.acknowledged': metadata(
		event('handoff.acknowledged'),
		'Blooio reported handoff.acknowledged.',
	),
	'handoff.resolved': metadata(
		event('handoff.resolved'),
		'Blooio reported handoff.resolved.',
	),
	'flow.event': metadata(event('flow.event'), 'Blooio reported flow.event.'),
};
type Action = keyof typeof blooioWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing precedes schema validation, so the untrusted body has no event type yet.
function actionOf(body: unknown): Action | null {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('type' in event)) return null;
	switch (event.type) {
		case 'message.received':
			return 'message.received';
		case 'message.updated':
			return 'message.updated';
		case 'message.queued':
			return 'message.queued';
		case 'message.pending':
			return 'message.pending';
		case 'message.sent':
			return 'message.sent';
		case 'message.delivered':
			return 'message.delivered';
		case 'message.failed':
			return 'message.failed';
		case 'message.read':
			return 'message.read';
		case 'message.reaction':
			return 'message.reaction';
		case 'poll.created':
			return 'poll.created';
		case 'poll.received':
			return 'poll.received';
		case 'poll.voted':
			return 'poll.voted';
		case 'payment.received':
			return 'payment.received';
		case 'payment.completed':
			return 'payment.completed';
		case 'payment.failed':
			return 'payment.failed';
		case 'group.name_changed':
			return 'group.nameChanged';
		case 'group.icon_changed':
			return 'group.iconChanged';
		case 'group.merged':
			return 'group.merged';
		case 'group.member_added':
			return 'group.memberAdded';
		case 'group.member_removed':
			return 'group.memberRemoved';
		case 'group.channel_removed':
			return 'group.channelRemoved';
		case 'contact.shared':
			return 'contact.shared';
		case 'contact.merged':
			return 'contact.merged';
		case 'contact.opted_out':
			return 'contact.optedOut';
		case 'contact.opted_in':
			return 'contact.optedIn';
		case 'typing.started':
			return 'typing.started';
		case 'typing.stopped':
			return 'typing.stopped';
		case 'safety.state_changed':
			return 'safety.stateChanged';
		case 'safety.number_banned':
			return 'safety.numberBanned';
		case 'chat.closed':
			return 'chat.closed';
		case 'identity.verified':
			return 'identity.verified';
		case 'number.purchase.completed':
			return 'number.purchaseCompleted';
		case 'number.purchase.action_required':
			return 'number.purchaseActionRequired';
		case 'number.purchase.failed':
			return 'number.purchaseFailed';
		case 'number.removed':
			return 'number.removed';
		case 'registration.brand.updated':
			return 'registration.brandUpdated';
		case 'registration.campaign.updated':
			return 'registration.campaignUpdated';
		case 'registration.rcs_brand.updated':
			return 'registration.rcsBrandUpdated';
		case 'registration.rcs_sender.updated':
			return 'registration.rcsSenderUpdated';
		case 'registration.rcs_change.updated':
			return 'registration.rcsChangeUpdated';
		case 'call.ringing':
			return 'call.ringing';
		case 'call.answered':
			return 'call.answered';
		case 'call.ended':
			return 'call.ended';
		case 'call.recording.ready':
			return 'call.recordingReady';
		case 'handoff.created':
			return 'handoff.created';
		case 'handoff.customer_reply':
			return 'handoff.customerReply';
		case 'handoff.acknowledged':
			return 'handoff.acknowledged';
		case 'handoff.resolved':
			return 'handoff.resolved';
		case 'flow.event':
			return 'flow.event';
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
	const signature = header(request.headers, 'x-blooio-signature');
	const match = signature?.match(/^t=(\d{10}),v1=([a-fA-F0-9]{64})$/);
	if (
		!match ||
		!match[2] ||
		!request.rawBody ||
		!secret?.trim() ||
		Math.abs(Date.now() / 1000 - Number(match[1])) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(match[1] + '.' + request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(match[2], 'hex'));
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-blooio-signature') &&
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
): CorsairWebhook<BlooioContext, T, T> {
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

export const blooioWebhooks = {
	message: {
		received: receiver(
			'message.received',
			blooioWebhookSchemas['message.received'].payload,
		),
		updated: receiver(
			'message.updated',
			blooioWebhookSchemas['message.updated'].payload,
		),
		queued: receiver(
			'message.queued',
			blooioWebhookSchemas['message.queued'].payload,
		),
		pending: receiver(
			'message.pending',
			blooioWebhookSchemas['message.pending'].payload,
		),
		sent: receiver(
			'message.sent',
			blooioWebhookSchemas['message.sent'].payload,
		),
		delivered: receiver(
			'message.delivered',
			blooioWebhookSchemas['message.delivered'].payload,
		),
		failed: receiver(
			'message.failed',
			blooioWebhookSchemas['message.failed'].payload,
		),
		read: receiver(
			'message.read',
			blooioWebhookSchemas['message.read'].payload,
		),
		reaction: receiver(
			'message.reaction',
			blooioWebhookSchemas['message.reaction'].payload,
		),
	},
	poll: {
		created: receiver(
			'poll.created',
			blooioWebhookSchemas['poll.created'].payload,
		),
		received: receiver(
			'poll.received',
			blooioWebhookSchemas['poll.received'].payload,
		),
		voted: receiver('poll.voted', blooioWebhookSchemas['poll.voted'].payload),
	},
	payment: {
		received: receiver(
			'payment.received',
			blooioWebhookSchemas['payment.received'].payload,
		),
		completed: receiver(
			'payment.completed',
			blooioWebhookSchemas['payment.completed'].payload,
		),
		failed: receiver(
			'payment.failed',
			blooioWebhookSchemas['payment.failed'].payload,
		),
	},
	group: {
		nameChanged: receiver(
			'group.nameChanged',
			blooioWebhookSchemas['group.nameChanged'].payload,
		),
		iconChanged: receiver(
			'group.iconChanged',
			blooioWebhookSchemas['group.iconChanged'].payload,
		),
		merged: receiver(
			'group.merged',
			blooioWebhookSchemas['group.merged'].payload,
		),
		memberAdded: receiver(
			'group.memberAdded',
			blooioWebhookSchemas['group.memberAdded'].payload,
		),
		memberRemoved: receiver(
			'group.memberRemoved',
			blooioWebhookSchemas['group.memberRemoved'].payload,
		),
		channelRemoved: receiver(
			'group.channelRemoved',
			blooioWebhookSchemas['group.channelRemoved'].payload,
		),
	},
	contact: {
		shared: receiver(
			'contact.shared',
			blooioWebhookSchemas['contact.shared'].payload,
		),
		merged: receiver(
			'contact.merged',
			blooioWebhookSchemas['contact.merged'].payload,
		),
		optedOut: receiver(
			'contact.optedOut',
			blooioWebhookSchemas['contact.optedOut'].payload,
		),
		optedIn: receiver(
			'contact.optedIn',
			blooioWebhookSchemas['contact.optedIn'].payload,
		),
	},
	typing: {
		started: receiver(
			'typing.started',
			blooioWebhookSchemas['typing.started'].payload,
		),
		stopped: receiver(
			'typing.stopped',
			blooioWebhookSchemas['typing.stopped'].payload,
		),
	},
	safety: {
		stateChanged: receiver(
			'safety.stateChanged',
			blooioWebhookSchemas['safety.stateChanged'].payload,
		),
		numberBanned: receiver(
			'safety.numberBanned',
			blooioWebhookSchemas['safety.numberBanned'].payload,
		),
	},
	chat: {
		closed: receiver(
			'chat.closed',
			blooioWebhookSchemas['chat.closed'].payload,
		),
	},
	identity: {
		verified: receiver(
			'identity.verified',
			blooioWebhookSchemas['identity.verified'].payload,
		),
	},
	number: {
		purchaseCompleted: receiver(
			'number.purchaseCompleted',
			blooioWebhookSchemas['number.purchaseCompleted'].payload,
		),
		purchaseActionRequired: receiver(
			'number.purchaseActionRequired',
			blooioWebhookSchemas['number.purchaseActionRequired'].payload,
		),
		purchaseFailed: receiver(
			'number.purchaseFailed',
			blooioWebhookSchemas['number.purchaseFailed'].payload,
		),
		removed: receiver(
			'number.removed',
			blooioWebhookSchemas['number.removed'].payload,
		),
	},
	registration: {
		brandUpdated: receiver(
			'registration.brandUpdated',
			blooioWebhookSchemas['registration.brandUpdated'].payload,
		),
		campaignUpdated: receiver(
			'registration.campaignUpdated',
			blooioWebhookSchemas['registration.campaignUpdated'].payload,
		),
		rcsBrandUpdated: receiver(
			'registration.rcsBrandUpdated',
			blooioWebhookSchemas['registration.rcsBrandUpdated'].payload,
		),
		rcsSenderUpdated: receiver(
			'registration.rcsSenderUpdated',
			blooioWebhookSchemas['registration.rcsSenderUpdated'].payload,
		),
		rcsChangeUpdated: receiver(
			'registration.rcsChangeUpdated',
			blooioWebhookSchemas['registration.rcsChangeUpdated'].payload,
		),
	},
	call: {
		ringing: receiver(
			'call.ringing',
			blooioWebhookSchemas['call.ringing'].payload,
		),
		answered: receiver(
			'call.answered',
			blooioWebhookSchemas['call.answered'].payload,
		),
		ended: receiver('call.ended', blooioWebhookSchemas['call.ended'].payload),
		recordingReady: receiver(
			'call.recordingReady',
			blooioWebhookSchemas['call.recordingReady'].payload,
		),
	},
	handoff: {
		created: receiver(
			'handoff.created',
			blooioWebhookSchemas['handoff.created'].payload,
		),
		customerReply: receiver(
			'handoff.customerReply',
			blooioWebhookSchemas['handoff.customerReply'].payload,
		),
		acknowledged: receiver(
			'handoff.acknowledged',
			blooioWebhookSchemas['handoff.acknowledged'].payload,
		),
		resolved: receiver(
			'handoff.resolved',
			blooioWebhookSchemas['handoff.resolved'].payload,
		),
	},
	flow: {
		event: receiver('flow.event', blooioWebhookSchemas['flow.event'].payload),
	},
};
type DeliveryResult<T> = BeforeHookResult<BlooioContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<BlooioContext, T, T>,
	hooks?: {
		before?: (
			ctx: BlooioContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: BlooioContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: BlooioContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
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
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: BlooioPluginOptions['webhookHooks'],
): BlooioPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		message: {
			received: guard(blooioWebhooks.message.received, hooks.message?.received),
			updated: guard(blooioWebhooks.message.updated, hooks.message?.updated),
			queued: guard(blooioWebhooks.message.queued, hooks.message?.queued),
			pending: guard(blooioWebhooks.message.pending, hooks.message?.pending),
			sent: guard(blooioWebhooks.message.sent, hooks.message?.sent),
			delivered: guard(
				blooioWebhooks.message.delivered,
				hooks.message?.delivered,
			),
			failed: guard(blooioWebhooks.message.failed, hooks.message?.failed),
			read: guard(blooioWebhooks.message.read, hooks.message?.read),
			reaction: guard(blooioWebhooks.message.reaction, hooks.message?.reaction),
		},
		poll: {
			created: guard(blooioWebhooks.poll.created, hooks.poll?.created),
			received: guard(blooioWebhooks.poll.received, hooks.poll?.received),
			voted: guard(blooioWebhooks.poll.voted, hooks.poll?.voted),
		},
		payment: {
			received: guard(blooioWebhooks.payment.received, hooks.payment?.received),
			completed: guard(
				blooioWebhooks.payment.completed,
				hooks.payment?.completed,
			),
			failed: guard(blooioWebhooks.payment.failed, hooks.payment?.failed),
		},
		group: {
			nameChanged: guard(
				blooioWebhooks.group.nameChanged,
				hooks.group?.nameChanged,
			),
			iconChanged: guard(
				blooioWebhooks.group.iconChanged,
				hooks.group?.iconChanged,
			),
			merged: guard(blooioWebhooks.group.merged, hooks.group?.merged),
			memberAdded: guard(
				blooioWebhooks.group.memberAdded,
				hooks.group?.memberAdded,
			),
			memberRemoved: guard(
				blooioWebhooks.group.memberRemoved,
				hooks.group?.memberRemoved,
			),
			channelRemoved: guard(
				blooioWebhooks.group.channelRemoved,
				hooks.group?.channelRemoved,
			),
		},
		contact: {
			shared: guard(blooioWebhooks.contact.shared, hooks.contact?.shared),
			merged: guard(blooioWebhooks.contact.merged, hooks.contact?.merged),
			optedOut: guard(blooioWebhooks.contact.optedOut, hooks.contact?.optedOut),
			optedIn: guard(blooioWebhooks.contact.optedIn, hooks.contact?.optedIn),
		},
		typing: {
			started: guard(blooioWebhooks.typing.started, hooks.typing?.started),
			stopped: guard(blooioWebhooks.typing.stopped, hooks.typing?.stopped),
		},
		safety: {
			stateChanged: guard(
				blooioWebhooks.safety.stateChanged,
				hooks.safety?.stateChanged,
			),
			numberBanned: guard(
				blooioWebhooks.safety.numberBanned,
				hooks.safety?.numberBanned,
			),
		},
		chat: { closed: guard(blooioWebhooks.chat.closed, hooks.chat?.closed) },
		identity: {
			verified: guard(
				blooioWebhooks.identity.verified,
				hooks.identity?.verified,
			),
		},
		number: {
			purchaseCompleted: guard(
				blooioWebhooks.number.purchaseCompleted,
				hooks.number?.purchaseCompleted,
			),
			purchaseActionRequired: guard(
				blooioWebhooks.number.purchaseActionRequired,
				hooks.number?.purchaseActionRequired,
			),
			purchaseFailed: guard(
				blooioWebhooks.number.purchaseFailed,
				hooks.number?.purchaseFailed,
			),
			removed: guard(blooioWebhooks.number.removed, hooks.number?.removed),
		},
		registration: {
			brandUpdated: guard(
				blooioWebhooks.registration.brandUpdated,
				hooks.registration?.brandUpdated,
			),
			campaignUpdated: guard(
				blooioWebhooks.registration.campaignUpdated,
				hooks.registration?.campaignUpdated,
			),
			rcsBrandUpdated: guard(
				blooioWebhooks.registration.rcsBrandUpdated,
				hooks.registration?.rcsBrandUpdated,
			),
			rcsSenderUpdated: guard(
				blooioWebhooks.registration.rcsSenderUpdated,
				hooks.registration?.rcsSenderUpdated,
			),
			rcsChangeUpdated: guard(
				blooioWebhooks.registration.rcsChangeUpdated,
				hooks.registration?.rcsChangeUpdated,
			),
		},
		call: {
			ringing: guard(blooioWebhooks.call.ringing, hooks.call?.ringing),
			answered: guard(blooioWebhooks.call.answered, hooks.call?.answered),
			ended: guard(blooioWebhooks.call.ended, hooks.call?.ended),
			recordingReady: guard(
				blooioWebhooks.call.recordingReady,
				hooks.call?.recordingReady,
			),
		},
		handoff: {
			created: guard(blooioWebhooks.handoff.created, hooks.handoff?.created),
			customerReply: guard(
				blooioWebhooks.handoff.customerReply,
				hooks.handoff?.customerReply,
			),
			acknowledged: guard(
				blooioWebhooks.handoff.acknowledged,
				hooks.handoff?.acknowledged,
			),
			resolved: guard(blooioWebhooks.handoff.resolved, hooks.handoff?.resolved),
		},
		flow: { event: guard(blooioWebhooks.flow.event, hooks.flow?.event) },
	};
}
