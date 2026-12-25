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
import type { TrengoContext } from '../index';

/** The name the plugin gives each event, by the name Trengo sends. */
const events = {
	POSTED: 'message.posted',
	NOTE: 'message.noteAdded',
	WHATSAPP_MESSAGE_READ: 'message.readOnWhatsApp',
	WHATSAPP_MESSAGE_DELIVERY_FAILED: 'message.failedOnWhatsApp',
	TICKET: 'ticket.changed',
	ASSIGNED: 'ticket.assigned',
	MERGED: 'ticket.merged',
	REOPENED: 'ticket.reopened',
	LABEL: 'ticket.labelChanged',
	FIRST_REPLY: 'ticket.firstReplyTimed',
	CALL: 'call.changed',
	CALL_MISSED: 'call.missed',
	CALL_ROUTED: 'call.routed',
	CONTACT: 'contact.changed',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'message.posted':
		'A message came in or went out. userId is set when a person in the account sent it.',
	'message.noteAdded': 'An internal note was added to a ticket.',
	'message.readOnWhatsApp': 'A WhatsApp message was read.',
	'message.failedOnWhatsApp': 'A WhatsApp message could not be delivered.',
	'ticket.changed':
		'A ticket was created, closed, or marked or unmarked as spam. Read it with tickets.get to see its status.',
	'ticket.assigned': 'A ticket was assigned to a person or a team.',
	'ticket.merged': 'A ticket was merged into this one and deleted.',
	'ticket.reopened': 'A ticket was opened again.',
	'ticket.labelChanged': 'A label was added to a ticket or taken off it.',
	'ticket.firstReplyTimed':
		'The time until the first reply by a person is known.',
	'call.changed':
		'A call started, ended or was recorded. duration is set once it ended.',
	'call.missed': 'A call was missed.',
	'call.routed': 'A caller chose an option in the phone menu.',
	'contact.changed':
		'A contact was created, changed or deleted. Read it with contacts.get.',
};

const text = z.string().min(1);
const fields = {
	ticketId: 'ticket_id',
	messageId: 'message_id',
	contactId: 'contact_id',
	channelId: 'channel_id',
	userId: 'user_id',
	teamId: 'team_id',
	labelId: 'label_id',
	message: 'message',
	parentMessageId: 'parent_message_id',
	parentTicketId: 'parent_ticket_id',
	mergedTicketId: 'merged_and_deleted_ticket_id',
	whatsappMessageId: 'whatsapp_message_id',
	readAt: 'read_at',
	assignedTo: 'assigned_to',
	status: 'status',
	direction: 'direction',
	duration: 'duration',
	failureReason: 'failure_reason',
	menuId: 'ivr_menu_id',
	menuRouteId: 'ivr_menu_route_number_id',
	targetMenuId: 'target_ivr_menu_id',
} as const;
// A form: every value is text, and nested values have names such as errors[0][code].
const incoming = z.record(z.string(), z.json());
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	ticketId: text.optional(),
	messageId: text.optional(),
	contactId: text.optional(),
	channelId: text.optional(),
	/** The person in the account who did it. */
	userId: text.optional(),
	teamId: text.optional(),
	labelId: text.optional(),
	/** The text of a message or note. */
	message: text.optional(),
	parentMessageId: text.optional(),
	parentTicketId: text.optional(),
	mergedTicketId: text.optional(),
	whatsappMessageId: text.optional(),
	readAt: text.optional(),
	/** TEAM or USER. */
	assignedTo: text.optional(),
	status: text.optional(),
	/** INBOUND or OUTBOUND, for a call. */
	direction: text.optional(),
	/** In seconds. */
	duration: text.optional(),
	/** Why nobody took a call, such as NO_AGENTS_AVAILABLE. */
	failureReason: text.optional(),
	menuId: text.optional(),
	menuRouteId: text.optional(),
	targetMenuId: text.optional(),
});

/** Trengo names the type only in the WhatsApp deliveries. The others are told apart by their fields. */
function kind(
	has: (name: string) => boolean,
	type: string | undefined,
): Event | undefined {
	if (
		type === 'WHATSAPP_MESSAGE_READ' ||
		type === 'WHATSAPP_MESSAGE_DELIVERY_FAILED'
	)
		return type;
	if (type || (!has('ticket_id') && !has('contact_id'))) return undefined;
	if (has('ivr_menu_route_number_id')) return 'CALL_ROUTED';
	if (has('failure_reason')) return 'CALL_MISSED';
	// Every call has a direction but a missed one, which can come without a reason.
	if (has('direction')) return 'CALL';
	if (has('from') || has('to')) return 'CALL_MISSED';
	if (has('message_id')) return has('contact_id') ? 'POSTED' : 'NOTE';
	if (!has('ticket_id')) return 'CONTACT';
	if (has('merged_and_deleted_ticket_id')) return 'MERGED';
	if (has('label_id')) return 'LABEL';
	if (has('assigned_to')) return 'ASSIGNED';
	if (
		has('first_human_response_time_with_business_hours') ||
		has('first_human_response_time_without_business_hours')
	)
		return 'FIRST_REPLY';
	return has('status') ? 'REOPENED' : 'TICKET';
}

function read(value: z.output<typeof incoming>): Payload | undefined {
	const at = (name: string) => {
		const found = Object.hasOwn(value, name) ? value[name] : undefined;
		return typeof found === 'string' || typeof found === 'number'
			? String(found) || undefined
			: undefined;
	};
	const event = kind((name) => Object.hasOwn(value, name), at('type'));
	return (
		event &&
		normalized.parse({
			event,
			...Object.fromEntries(
				Object.entries(fields).map(([name, sent]) => [name, at(sent)]),
			),
		})
	);
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(body: unknown): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body !== 'string'
				? body
				: body.trimStart().startsWith('{')
					? JSON.parse(body)
					: Object.fromEntries(new URLSearchParams(body)),
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const SIGNATURE = /^(\d{10});([a-f0-9]{64})$/;
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNATURE.test(header(headers, 'trengo-signature') ?? '');

/** `Trengo-Signature: <seconds>;<hex>`, the hex being HMAC-SHA256 of the seconds, a dot and the raw body. Older than five minutes is refused. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const [, time, digest] =
		SIGNATURE.exec(header(headers, 'trengo-signature') ?? '') ?? [];
	return Boolean(
		rawBody &&
			secret.trim() &&
			time &&
			digest &&
			Math.abs(Date.now() / 1000 - Number(time)) <= 300 &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(`${time}.${rawBody}`).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<TrengoContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Trengo signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Trengo event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	message: {
		posted: receive('POSTED'),
		noteAdded: receive('NOTE'),
		readOnWhatsApp: receive('WHATSAPP_MESSAGE_READ'),
		failedOnWhatsApp: receive('WHATSAPP_MESSAGE_DELIVERY_FAILED'),
	},
	ticket: {
		changed: receive('TICKET'),
		assigned: receive('ASSIGNED'),
		merged: receive('MERGED'),
		reopened: receive('REOPENED'),
		labelChanged: receive('LABEL'),
		firstReplyTimed: receive('FIRST_REPLY'),
	},
	call: {
		changed: receive('CALL'),
		missed: receive('CALL_MISSED'),
		routed: receive('CALL_ROUTED'),
	},
	contact: { changed: receive('CONTACT') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Trengo sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
};

type Result = BeforeHookResult<TrengoContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: TrengoContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: TrengoContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: TrengoContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
