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
import type { TeamworkDeskContext } from '../index';

/** The name the plugin gives each event, by the name Teamwork Desk sends. */
const events = {
	'ticket.created': 'ticket.created',
	'ticket.assigned': 'ticket.assigned',
	'ticket.unassigned': 'ticket.unassigned',
	'ticket.customer.reply': 'ticket.customerReplied',
	'ticket.agent.reply': 'ticket.agentReplied',
	'ticket.note': 'ticket.noteAdded',
	'ticket.status': 'ticket.statusChanged',
	'ticket.priority': 'ticket.priorityChanged',
	'ticket.moved': 'ticket.moved',
	'ticket.merged': 'ticket.merged',
	'ticket.deleted': 'ticket.deleted',
	'ticket.tag.added': 'ticket.tagAdded',
	'ticket.tag.removed': 'ticket.tagRemoved',
	'ticket.happiness.added': 'ticket.ratingAdded',
	'thread.edited': 'message.edited',
	'thread.deleted': 'message.deleted',
	'customer.created': 'customer.created',
	'customer.edited': 'customer.updated',
	'customer.deleted': 'customer.deleted',
	'agent.created': 'agent.created',
	'agent.updated': 'agent.updated',
	'agent.deleted': 'agent.deleted',
	'inbox.created': 'inbox.created',
	'inbox.edited': 'inbox.updated',
	'inbox.deleted': 'inbox.deleted',
	'tag.created': 'tag.created',
	'tag.edited': 'tag.updated',
	'tag.deleted': 'tag.deleted',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'ticket.created': 'A ticket was created, by a customer or by an agent.',
	'ticket.assigned': 'A ticket was given to an agent.',
	'ticket.unassigned': 'A ticket has no agent any more.',
	'ticket.customerReplied': 'A customer replied to a ticket.',
	'ticket.agentReplied': 'An agent replied to a ticket.',
	'ticket.noteAdded': 'Somebody added a note to a ticket.',
	'ticket.statusChanged': 'A ticket got another status.',
	'ticket.priorityChanged': 'A ticket got another priority.',
	'ticket.moved': 'A ticket moved to another inbox.',
	'ticket.merged': 'A ticket was merged into another.',
	'ticket.deleted': 'A ticket was deleted.',
	'ticket.tagAdded': 'A ticket got a tag.',
	'ticket.tagRemoved': 'A tag was taken off a ticket.',
	'ticket.ratingAdded': 'A customer rated the answer to a ticket.',
	'message.edited': 'A message or note was changed.',
	'message.deleted': 'A message or note was deleted.',
	'customer.created': 'A customer was added.',
	'customer.updated': 'A customer was changed.',
	'customer.deleted': 'A customer was deleted, and their tickets with them.',
	'agent.created': 'An agent was added.',
	'agent.updated': 'An agent was changed.',
	'agent.deleted': 'An agent was deleted.',
	'inbox.created': 'An inbox was added.',
	'inbox.updated': 'An inbox was changed.',
	'inbox.deleted': 'An inbox was deleted.',
	'tag.created': 'A tag was added to the site.',
	'tag.updated': 'A tag was changed.',
	'tag.deleted': 'A tag was deleted from the site.',
};

// Desk sends 0 where nothing is set, such as a ticket without a priority.
const id = z.int().nonnegative();
const some = z
	.looseObject({ id: id.nullish(), name: z.string().nullish() })
	.nullish();
// The body depends on the event, and the event is named in a header.
const incoming = z.looseObject({
	id: id.nullish(),
	eventCreatorId: id.nullish(),
	ticket: z.looseObject({ id: id.nullish() }).nullish(),
	thread: z
		.looseObject({
			id: id.nullish(),
			ticketId: id.nullish(),
			threadType: some,
			agent: some,
			customer: some,
		})
		.nullish(),
	customer: some,
	agent: some,
	inbox: some,
	tag: some,
	status: some,
	priority: some,
	happinessrating: some,
	mergedToTicketId: id.nullish(),
	newInboxId: id.nullish(),
	oldInboxId: id.nullish(),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same for every attempt to deliver one event. */
	deliveryId: z.string().optional(),
	/** The agent who caused it. 999999999 is Desk itself. */
	creatorId: id.optional(),
	ticketId: id.optional(),
	/** The message or note. messages.list gives its text. */
	messageId: id.optional(),
	/** message or note. */
	messageKind: z.string().optional(),
	customerId: id.optional(),
	agentId: id.optional(),
	inboxId: id.optional(),
	oldInboxId: id.optional(),
	tagId: id.optional(),
	statusId: id.optional(),
	statusName: z.string().optional(),
	priorityId: id.optional(),
	/** The ticket that now holds the conversation. */
	mergedIntoTicketId: id.optional(),
	/** The answer the customer chose, such as great. */
	rating: z.string().optional(),
});

/** What an event is about, by the first part of its name. A bare `id` in the body is the id of that. */
const SUBJECT = {
	ticket: 'ticketId',
	thread: 'messageId',
	customer: 'customerId',
	agent: 'agentId',
	inbox: 'inboxId',
	tag: 'tagId',
} as const;

function read(
	event: Event,
	deliveryId: string | undefined,
	value: z.output<typeof incoming>,
): Payload | undefined {
	const subject = SUBJECT[event.split('.')[0] as keyof typeof SUBJECT];
	const { thread } = value;
	const found = {
		deliveryId,
		creatorId: value.eventCreatorId,
		ticketId: value.ticket?.id ?? thread?.ticketId,
		messageId: thread?.id,
		messageKind: thread?.threadType?.name,
		customerId: value.customer?.id ?? thread?.customer?.id,
		agentId: value.agent?.id ?? thread?.agent?.id,
		inboxId: value.newInboxId ?? value.inbox?.id,
		oldInboxId: value.oldInboxId,
		tagId: value.tag?.id,
		statusId: value.status?.id,
		statusName: value.status?.name,
		priorityId: value.priority?.id,
		mergedIntoTicketId: value.mergedToTicketId,
		rating: value.happinessrating?.name,
	};
	found[subject] ??= value.id;
	// Without it, the body belongs to another event than the header says.
	if (!found[subject]) return undefined;
	return normalized.parse({
		event,
		...Object.fromEntries(
			Object.entries(found).filter(([, part]) => Boolean(part)),
		),
	});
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
function parse(
	headers: RawWebhookRequest['headers'],
	body: unknown,
): Payload | undefined {
	const event = named(headers);
	if (!isEvent(event)) return undefined;
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success
			? read(event, header(headers, 'x-desk-delivery'), value.data)
			: undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const SIGNATURE = /^[0-9a-f]{64}$/i;
// The guide prints some events under other names than the help center. Both are taken.
const NEWER: Partial<Record<string, Event>> = {
	'note.added': 'ticket.note',
	'agent.added': 'agent.created',
	'customer.updated': 'customer.edited',
	'tag.updated': 'tag.edited',
	'inbox.updated': 'inbox.edited',
};
const named = (headers: RawWebhookRequest['headers']) => {
	const name = header(headers, 'x-desk-event');
	return name && Object.hasOwn(NEWER, name) ? NEWER[name] : name;
};
const isEvent = (name: string | undefined): name is Event =>
	name !== undefined && Object.hasOwn(events, name);
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNATURE.test(header(headers, 'x-desk-signature') ?? '') &&
	isEvent(named(headers));

/** Desk signs the body with the Secret Token of the webhook, as hex HMAC-SHA256. The name of the event is not signed. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = header(headers, 'x-desk-signature') ?? '';
	return Boolean(
		rawBody &&
			secret.trim() &&
			SIGNATURE.test(digest) &&
			timingSafeEqual(
				createHmac('sha256', secret.trim()).update(rawBody).digest(),
				Buffer.from(digest, 'hex'),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.headers, request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<TeamworkDeskContext, Incoming, Payload> {
	return {
		match: (request) =>
			match(request) && parse(request.headers, request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Teamwork Desk signature',
				};
			const data =
				changed.get(request) ??
				parse(request.headers, request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Teamwork Desk event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	ticket: {
		created: receive('ticket.created'),
		assigned: receive('ticket.assigned'),
		unassigned: receive('ticket.unassigned'),
		customerReplied: receive('ticket.customer.reply'),
		agentReplied: receive('ticket.agent.reply'),
		noteAdded: receive('ticket.note'),
		statusChanged: receive('ticket.status'),
		priorityChanged: receive('ticket.priority'),
		moved: receive('ticket.moved'),
		merged: receive('ticket.merged'),
		deleted: receive('ticket.deleted'),
		tagAdded: receive('ticket.tag.added'),
		tagRemoved: receive('ticket.tag.removed'),
		ratingAdded: receive('ticket.happiness.added'),
	},
	message: {
		edited: receive('thread.edited'),
		deleted: receive('thread.deleted'),
	},
	customer: {
		created: receive('customer.created'),
		updated: receive('customer.edited'),
		deleted: receive('customer.deleted'),
	},
	agent: {
		created: receive('agent.created'),
		updated: receive('agent.updated'),
		deleted: receive('agent.deleted'),
	},
	inbox: {
		created: receive('inbox.created'),
		updated: receive('inbox.edited'),
		deleted: receive('inbox.deleted'),
	},
	tag: {
		created: receive('tag.created'),
		updated: receive('tag.edited'),
		deleted: receive('tag.deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Teamwork Desk sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.headers, request.rawBody);
		return data ? events[data.event] : null;
	},
};

type Result = BeforeHookResult<TeamworkDeskContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: TeamworkDeskContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: TeamworkDeskContext,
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
			async before(
				ctx: TeamworkDeskContext,
				request: WebhookRequest<Incoming>,
			) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.headers, request.rawBody ?? request.payload)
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
