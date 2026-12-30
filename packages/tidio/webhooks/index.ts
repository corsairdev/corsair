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
import type { Unchecked } from '../client';
import type { TidioContext, TidioPlugin, TidioPluginOptions } from '../index';

// https://developers.tidio.com/reference/events
const events = {
	'contact.created': 'contacts.created',
	'contact.updated': 'contacts.updated',
	'conversation.operator_replied': 'conversations.operatorReplied',
	'conversation.solved_by_operator': 'conversations.solvedByOperator',
	'conversation.solved_by_lyro': 'conversations.solvedByLyro',
	'conversation.solved_automatically': 'conversations.solvedAutomatically',
	'ticket.created': 'tickets.created',
	'ticket.replied': 'tickets.replied',
	'ticket.status_updated': 'tickets.statusUpdated',
	'ticket.operator_assigned': 'tickets.operatorAssigned',
	'ticket.holder_changed': 'tickets.holderChanged',
	'customer_satisfaction.rated': 'ratings.created',
} as const;
type Event = keyof typeof events;

const text = z.string().nullish().catch(undefined);
const reply = z.object({
	message_id: text,
	author_id: text,
	author_type: text,
	message_type: text,
	message_content: text,
	created_at: text,
	attachments: z.array(z.string()).nullish().catch(undefined),
});
const incoming = z.object({
	topic: z.string(),
	webhook_id: text,
	created_at: z.number().nullish().catch(undefined),
	content: z.object({
		// The ticket number, or the contact's ID on contact events.
		id: z.union([z.string(), z.number()]).nullish().catch(undefined),
		ticket_id: z.number().nullish().catch(undefined),
		contact_id: text,
		link: text,
		status: text,
		subject: text,
		priority: text,
		assigned_operator_id: text,
		assigned_department_id: text,
		contact_email: text,
		new_holder: text,
		previous_holder: text,
		solved_at: text,
		reason: text,
		// Ticket events carry one message or a list. Chat events carry one with other field names.
		message: z
			.looseObject({
				id: text,
				operator_id: text,
				operator_name: text,
				message: text,
			})
			.nullish()
			.catch(undefined),
		messages: z
			.array(reply.nullish().catch(undefined))
			.nullish()
			.catch(undefined),
		type: text,
		date: text,
		score: z.number().nullish().catch(undefined),
		source: text,
		comment: text,
	}),
});
const message = z.object({
	id: text,
	text,
	authorType: text,
	authorId: text,
	authorName: text,
	visibility: text,
	createdAt: text,
	attachments: z.array(z.string()).nullish(),
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** Stays the same when Tidio sends the event again. */
	deliveryId: text,
	/** Unix time in seconds. Events can arrive out of order. */
	sentAt: z.number().nullish(),
	contactId: text,
	ticketId: z.union([z.string(), z.number()]).nullish(),
	link: text,
	status: text,
	subject: text,
	priority: text,
	assignedOperatorId: text,
	assignedDepartmentId: text,
	newHolder: text,
	previousHolder: text,
	solvedAt: text,
	reason: text,
	/** The new message, on reply events. */
	message: message.optional(),
	/** The messages so far, on other ticket events. */
	messages: z.array(message).optional(),
	rating: z
		.object({
			score: z.number().nullish(),
			of: text,
			source: text,
			comment: text,
			createdAt: text,
		})
		.optional(),
});
const fromTicket = (item: z.output<typeof reply>) => ({
	id: item.message_id,
	text: item.message_content,
	authorType: item.author_type,
	authorId: item.author_id,
	visibility: item.message_type,
	createdAt: item.created_at,
	attachments: item.attachments,
});

const descriptions: Record<Event, string> = {
	'contact.created': 'A contact was created.',
	'contact.updated': 'A contact changed.',
	'conversation.operator_replied': 'An operator wrote in a live chat.',
	'conversation.solved_by_operator': 'An operator marked a chat as solved.',
	'conversation.solved_by_lyro': 'Lyro considers a chat finished.',
	'conversation.solved_automatically':
		'A chat was solved by the automatic setting.',
	'ticket.created': 'A ticket was created.',
	'ticket.replied': 'Someone replied to a ticket or added a note.',
	'ticket.status_updated': 'A ticket changed status.',
	'ticket.operator_assigned': 'A ticket went to another operator.',
	'ticket.holder_changed':
		'A ticket moved between a person and the AI assistant.',
	'customer_satisfaction.rated':
		'A customer rated a chat or a ticket. It has the score, comment and time, but not who rated.',
};
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;

function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted input until this schema accepts it.
function parse(
	body: Unchecked,
	headers: RawWebhookRequest['headers'] = {},
): Payload | undefined {
	try {
		const value = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, value.topic)) return undefined;
		const { content } = value;
		const isContact = value.topic.startsWith('contact.');
		const isTicket = value.topic.startsWith('ticket.');
		const one = content.message;
		return normalized.parse({
			kind: value.topic,
			deliveryId: value.webhook_id,
			sentAt: value.created_at,
			contactId: isContact ? content.id : content.contact_id,
			ticketId: isTicket ? (content.ticket_id ?? content.id) : undefined,
			link: content.link,
			status: content.status,
			subject: content.subject,
			priority: content.priority,
			assignedOperatorId: content.assigned_operator_id,
			assignedDepartmentId: content.assigned_department_id,
			newHolder: content.new_holder,
			previousHolder: content.previous_holder,
			solvedAt: content.solved_at,
			reason: content.reason,
			message: !one
				? undefined
				: isTicket
					? fromTicket(reply.parse(one))
					: {
							id: one.id,
							text: one.message,
							authorType: 'operator',
							authorId: one.operator_id,
							authorName: one.operator_name,
							createdAt:
								typeof one.created_at === 'string' ? one.created_at : undefined,
						},
			messages: content.messages?.flatMap((item) =>
				item ? [fromTicket(item)] : [],
			),
			rating:
				value.topic === 'customer_satisfaction.rated'
					? {
							score: content.score,
							of: content.type,
							source: content.source,
							comment: content.comment,
							createdAt: content.date,
						}
					: undefined,
		});
	} catch {
		return undefined;
	}
}

type Signed = { headers: RawWebhookRequest['headers']; rawBody?: string };
// Tidio keeps retrying for almost 5 hours and does not say that it signs again.
const tolerance = 6 * 3600;

function verify({ headers, rawBody }: Signed, secret: string) {
	const parts = (header(headers, 'x-tidio-signature') ?? '').split(',');
	const values = (name: string) =>
		parts.flatMap((part) =>
			part.trim().startsWith(name + '=') ? part.trim().slice(2) : [],
		);
	const time = values('t')[0] ?? '';
	if (!rawBody || !secret?.trim() || !/^\d{1,12}$/.test(time)) return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) > tolerance) return false;
	const expected = createHmac('sha256', secret)
		.update(rawBody + '_' + time)
		.digest();
	// After a secret is rotated the header holds one signature for each secret.
	return values('s').some(
		(value) =>
			/^[a-f0-9]{64}$/.test(value) &&
			timingSafeEqual(Buffer.from(value, 'hex'), expected),
	);
}

export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-tidio-signature') && parse(req.body, req.headers),
	);
}

// A before hook works on the parsed event. Its result travels to the handler here.
const transformed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<TidioContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Tidio signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Tidio event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	contacts: {
		created: receive('contact.created'),
		updated: receive('contact.updated'),
	},
	conversations: {
		operatorReplied: receive('conversation.operator_replied'),
		solvedByOperator: receive('conversation.solved_by_operator'),
		solvedByLyro: receive('conversation.solved_by_lyro'),
		solvedAutomatically: receive('conversation.solved_automatically'),
	},
	tickets: {
		created: receive('ticket.created'),
		replied: receive('ticket.replied'),
		statusUpdated: receive('ticket.status_updated'),
		operatorAssigned: receive('ticket.operator_assigned'),
		holderChanged: receive('ticket.holder_changed'),
	},
	ratings: {
		created: receive('customer_satisfaction.rated'),
	},
};

// A before hook receives the event as this plugin reads it, not the raw delivery.
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: normalized.extend({ kind: z.literal(event as Event) }),
			response: normalized.extend({ kind: z.literal(event as Event) }),
			description: descriptions[event as Event],
		},
	]),
);

// Tidio has no API for webhooks. A person adds the address in the panel.
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const event = parse(request.rawBody, request.headers);
		return event ? events[event.kind] : null;
	},
};

type Result = BeforeHookResult<TidioContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: TidioContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: TidioContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = TidioPlugin<TidioPluginOptions>['webhookHooks'];

/** Runs a caller's hooks on verified, parsed events only. */
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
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
							async before(
								ctx: TidioContext,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(
										request.rawBody ?? request.payload,
										request.headers,
									);
									if (
										payload &&
										events[payload.kind] === group + '.' + action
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
