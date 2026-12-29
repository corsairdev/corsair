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
import type { SequenzyContext, SequenzyPluginOptions } from '../index';

const identifier = z.string().min(1);
function event<T extends string>(name: T) {
	return z.object({
		type: z.literal(name),
		id: identifier,
		object: z.literal('event'),
		created_at: identifier,
		metric: z.string().optional(),
		data: z.object({
			subscriber_id: identifier.nullish(),
			email_send_id: identifier.nullish(),
			message_id: identifier.nullish(),
			campaign_id: identifier.nullish(),
			sequence_id: identifier.nullish(),
			list_id: identifier.nullish(),
			sms_send_id: identifier.nullish(),
			bounce: z
				.object({ category: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			failure: z.object({ code: z.string().nullish() }).nullish(),
		}),
	});
}
// The filename and per-subscriber details are private. Retain aggregate outcomes only.
const count = z.int().nonnegative();
const reasonCounts = z.record(z.string().regex(/^[a-z0-9_]+$/i), count);
const importSummary = z.object({
	import_id: identifier,
	batch_id: identifier.nullish(),
	status: identifier,
	total_rows: count,
	processed_count: count.optional(),
	added_count: count,
	updated_count: count,
	skipped_count: count,
	failed_count: count,
	duplicate_rows: count.optional(),
	total_chunks: count.optional(),
	completed_chunks: count.optional(),
	failed_chunks: count.optional(),
	skipped_reasons: reasonCounts.nullish(),
	failed_reasons: reasonCounts.nullish(),
	completed_at: identifier.nullish(),
});
function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const sequenzyWebhookSchemas = {
	'email.sent': metadata(
		event('email.sent'),
		'Receive the signed email.sent event.',
	),
	'email.delivered': metadata(
		event('email.delivered'),
		'Receive the signed email.delivered event.',
	),
	'email.deliveryDelayed': metadata(
		event('email.delivery_delayed'),
		'Receive the signed email.delivery_delayed event.',
	),
	'email.bounced': metadata(
		event('email.bounced'),
		'Receive the signed email.bounced event.',
	),
	'email.failed': metadata(
		event('email.failed'),
		'Receive the signed email.failed event.',
	),
	'email.complained': metadata(
		event('email.complained'),
		'Receive the signed email.complained event.',
	),
	'email.opened': metadata(
		event('email.opened'),
		'Receive the signed email.opened event.',
	),
	'email.clicked': metadata(
		event('email.clicked'),
		'Receive the signed email.clicked event.',
	),
	'email.replied': metadata(
		event('email.replied'),
		'Receive the signed email.replied event.',
	),
	'email.received': metadata(
		event('email.received'),
		'Receive the signed email.received event.',
	),
	'email.unsubscribed': metadata(
		event('email.unsubscribed'),
		'Receive the signed email.unsubscribed event.',
	),
	'campaign.sent': metadata(
		event('campaign.sent'),
		'Receive the signed campaign.sent event.',
	),
	'sms.sent': metadata(event('sms.sent'), 'Receive the signed sms.sent event.'),
	'sms.delivered': metadata(
		event('sms.delivered'),
		'Receive the signed sms.delivered event.',
	),
	'sms.failed': metadata(
		event('sms.failed'),
		'Receive the signed sms.failed event.',
	),
	'sms.optedOut': metadata(
		event('sms.opted_out'),
		'Receive the signed sms.opted_out event.',
	),
	'subscriber.invalid': metadata(
		event('subscriber.invalid'),
		'Receive the signed subscriber.invalid event.',
	),
	'subscriber.created': metadata(
		event('subscriber.created'),
		'Receive the signed subscriber.created event.',
	),
	'subscriber.updated': metadata(
		event('subscriber.updated'),
		'Receive the signed subscriber.updated event.',
	),
	'subscriber.unsubscribed': metadata(
		event('subscriber.unsubscribed'),
		'Receive the signed subscriber.unsubscribed event.',
	),
	'subscriber.listSubscribed': metadata(
		event('subscriber.list_subscribed'),
		'Receive the signed subscriber.list_subscribed event.',
	),
	'subscriber.listUnsubscribed': metadata(
		event('subscriber.list_unsubscribed'),
		'Receive the signed subscriber.list_unsubscribed event.',
	),
	'subscriberImport.completed': metadata(
		event('subscriber_import.completed').extend({ data: importSummary }),
		'Receive the signed subscriber_import.completed event.',
	),
	'sequence.finished': metadata(
		event('sequence.finished'),
		'Receive the signed sequence.finished event.',
	),
	'sequence.failed': metadata(
		event('sequence.failed'),
		'Receive the signed sequence.failed event.',
	),
	'poll.answered': metadata(
		event('poll.answered'),
		'Receive the signed poll.answered event.',
	),
	'poll.commented': metadata(
		event('poll.commented'),
		'Receive the signed poll.commented event.',
	),
};
type Action = keyof typeof sequenzyWebhookSchemas;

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
	if (!('type' in payload)) return null;
	switch (payload.type) {
		case 'email.sent':
			return 'email.sent';
		case 'email.delivered':
			return 'email.delivered';
		case 'email.delivery_delayed':
			return 'email.deliveryDelayed';
		case 'email.bounced':
			return 'email.bounced';
		case 'email.failed':
			return 'email.failed';
		case 'email.complained':
			return 'email.complained';
		case 'email.opened':
			return 'email.opened';
		case 'email.clicked':
			return 'email.clicked';
		case 'email.replied':
			return 'email.replied';
		case 'email.received':
			return 'email.received';
		case 'email.unsubscribed':
			return 'email.unsubscribed';
		case 'campaign.sent':
			return 'campaign.sent';
		case 'sms.sent':
			return 'sms.sent';
		case 'sms.delivered':
			return 'sms.delivered';
		case 'sms.failed':
			return 'sms.failed';
		case 'sms.opted_out':
			return 'sms.optedOut';
		case 'subscriber.invalid':
			return 'subscriber.invalid';
		case 'subscriber.created':
			return 'subscriber.created';
		case 'subscriber.updated':
			return 'subscriber.updated';
		case 'subscriber.unsubscribed':
			return 'subscriber.unsubscribed';
		case 'subscriber.list_subscribed':
			return 'subscriber.listSubscribed';
		case 'subscriber.list_unsubscribed':
			return 'subscriber.listUnsubscribed';
		case 'subscriber_import.completed':
			return 'subscriberImport.completed';
		case 'sequence.finished':
			return 'sequence.finished';
		case 'sequence.failed':
			return 'sequence.failed';
		case 'poll.answered':
			return 'poll.answered';
		case 'poll.commented':
			return 'poll.commented';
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
	const signature = header(request.headers, 'x-sequenzy-signature');
	if (!secret?.trim() || !request.rawBody || !signature) return false;
	const timestamp = header(request.headers, 'x-sequenzy-timestamp');
	if (
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	)
		return false;
	const expected =
		'v1=' +
		createHmac('sha256', secret)
			.update('v1:' + timestamp + ':' + request.rawBody)
			.digest('hex');
	return signature
		.split(',')
		.map((item) => item.trim())
		.some(
			(value) =>
				/^v1=[0-9a-f]{64}$/.test(value) &&
				timingSafeEqual(Buffer.from(expected), Buffer.from(value)),
		);
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-sequenzy-signature') &&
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
): CorsairWebhook<SequenzyContext, T, T> {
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

export const sequenzyWebhooks = {
	email: {
		sent: receiver('email.sent', sequenzyWebhookSchemas['email.sent'].payload),
		delivered: receiver(
			'email.delivered',
			sequenzyWebhookSchemas['email.delivered'].payload,
		),
		deliveryDelayed: receiver(
			'email.deliveryDelayed',
			sequenzyWebhookSchemas['email.deliveryDelayed'].payload,
		),
		bounced: receiver(
			'email.bounced',
			sequenzyWebhookSchemas['email.bounced'].payload,
		),
		failed: receiver(
			'email.failed',
			sequenzyWebhookSchemas['email.failed'].payload,
		),
		complained: receiver(
			'email.complained',
			sequenzyWebhookSchemas['email.complained'].payload,
		),
		opened: receiver(
			'email.opened',
			sequenzyWebhookSchemas['email.opened'].payload,
		),
		clicked: receiver(
			'email.clicked',
			sequenzyWebhookSchemas['email.clicked'].payload,
		),
		replied: receiver(
			'email.replied',
			sequenzyWebhookSchemas['email.replied'].payload,
		),
		received: receiver(
			'email.received',
			sequenzyWebhookSchemas['email.received'].payload,
		),
		unsubscribed: receiver(
			'email.unsubscribed',
			sequenzyWebhookSchemas['email.unsubscribed'].payload,
		),
	},
	campaign: {
		sent: receiver(
			'campaign.sent',
			sequenzyWebhookSchemas['campaign.sent'].payload,
		),
	},
	sms: {
		sent: receiver('sms.sent', sequenzyWebhookSchemas['sms.sent'].payload),
		delivered: receiver(
			'sms.delivered',
			sequenzyWebhookSchemas['sms.delivered'].payload,
		),
		failed: receiver(
			'sms.failed',
			sequenzyWebhookSchemas['sms.failed'].payload,
		),
		optedOut: receiver(
			'sms.optedOut',
			sequenzyWebhookSchemas['sms.optedOut'].payload,
		),
	},
	subscriber: {
		invalid: receiver(
			'subscriber.invalid',
			sequenzyWebhookSchemas['subscriber.invalid'].payload,
		),
		created: receiver(
			'subscriber.created',
			sequenzyWebhookSchemas['subscriber.created'].payload,
		),
		updated: receiver(
			'subscriber.updated',
			sequenzyWebhookSchemas['subscriber.updated'].payload,
		),
		unsubscribed: receiver(
			'subscriber.unsubscribed',
			sequenzyWebhookSchemas['subscriber.unsubscribed'].payload,
		),
		listSubscribed: receiver(
			'subscriber.listSubscribed',
			sequenzyWebhookSchemas['subscriber.listSubscribed'].payload,
		),
		listUnsubscribed: receiver(
			'subscriber.listUnsubscribed',
			sequenzyWebhookSchemas['subscriber.listUnsubscribed'].payload,
		),
	},
	subscriberImport: {
		completed: receiver(
			'subscriberImport.completed',
			sequenzyWebhookSchemas['subscriberImport.completed'].payload,
		),
	},
	sequence: {
		finished: receiver(
			'sequence.finished',
			sequenzyWebhookSchemas['sequence.finished'].payload,
		),
		failed: receiver(
			'sequence.failed',
			sequenzyWebhookSchemas['sequence.failed'].payload,
		),
	},
	poll: {
		answered: receiver(
			'poll.answered',
			sequenzyWebhookSchemas['poll.answered'].payload,
		),
		commented: receiver(
			'poll.commented',
			sequenzyWebhookSchemas['poll.commented'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<SequenzyContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<SequenzyContext, T, T>,
	hooks?: {
		before?: (
			ctx: SequenzyContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: SequenzyContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: SequenzyContext, args: WebhookRequest<T>) {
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
			// Authentication belongs to this one-use request, independent of the hook context.
			verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: SequenzyPluginOptions['webhookHooks'],
): SequenzyPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		email: {
			sent: guard(sequenzyWebhooks.email.sent, hooks.email?.sent),
			delivered: guard(
				sequenzyWebhooks.email.delivered,
				hooks.email?.delivered,
			),
			deliveryDelayed: guard(
				sequenzyWebhooks.email.deliveryDelayed,
				hooks.email?.deliveryDelayed,
			),
			bounced: guard(sequenzyWebhooks.email.bounced, hooks.email?.bounced),
			failed: guard(sequenzyWebhooks.email.failed, hooks.email?.failed),
			complained: guard(
				sequenzyWebhooks.email.complained,
				hooks.email?.complained,
			),
			opened: guard(sequenzyWebhooks.email.opened, hooks.email?.opened),
			clicked: guard(sequenzyWebhooks.email.clicked, hooks.email?.clicked),
			replied: guard(sequenzyWebhooks.email.replied, hooks.email?.replied),
			received: guard(sequenzyWebhooks.email.received, hooks.email?.received),
			unsubscribed: guard(
				sequenzyWebhooks.email.unsubscribed,
				hooks.email?.unsubscribed,
			),
		},
		campaign: {
			sent: guard(sequenzyWebhooks.campaign.sent, hooks.campaign?.sent),
		},
		sms: {
			sent: guard(sequenzyWebhooks.sms.sent, hooks.sms?.sent),
			delivered: guard(sequenzyWebhooks.sms.delivered, hooks.sms?.delivered),
			failed: guard(sequenzyWebhooks.sms.failed, hooks.sms?.failed),
			optedOut: guard(sequenzyWebhooks.sms.optedOut, hooks.sms?.optedOut),
		},
		subscriber: {
			invalid: guard(
				sequenzyWebhooks.subscriber.invalid,
				hooks.subscriber?.invalid,
			),
			created: guard(
				sequenzyWebhooks.subscriber.created,
				hooks.subscriber?.created,
			),
			updated: guard(
				sequenzyWebhooks.subscriber.updated,
				hooks.subscriber?.updated,
			),
			unsubscribed: guard(
				sequenzyWebhooks.subscriber.unsubscribed,
				hooks.subscriber?.unsubscribed,
			),
			listSubscribed: guard(
				sequenzyWebhooks.subscriber.listSubscribed,
				hooks.subscriber?.listSubscribed,
			),
			listUnsubscribed: guard(
				sequenzyWebhooks.subscriber.listUnsubscribed,
				hooks.subscriber?.listUnsubscribed,
			),
		},
		subscriberImport: {
			completed: guard(
				sequenzyWebhooks.subscriberImport.completed,
				hooks.subscriberImport?.completed,
			),
		},
		sequence: {
			finished: guard(
				sequenzyWebhooks.sequence.finished,
				hooks.sequence?.finished,
			),
			failed: guard(sequenzyWebhooks.sequence.failed, hooks.sequence?.failed),
		},
		poll: {
			answered: guard(sequenzyWebhooks.poll.answered, hooks.poll?.answered),
			commented: guard(sequenzyWebhooks.poll.commented, hooks.poll?.commented),
		},
	};
}
