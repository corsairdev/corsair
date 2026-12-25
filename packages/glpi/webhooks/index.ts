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
import type { GlpiContext } from '../index';
import { subscribe, unsubscribe } from '../subscribe';

/** The name the plugin gives each event, by the name GLPI sends. */
const events = {
	'Ticket.new': 'tickets.created',
	'Ticket.update': 'tickets.updated',
	'Ticket.delete': 'tickets.deleted',
	'Change.new': 'changes.created',
	'Change.update': 'changes.updated',
	'Change.delete': 'changes.deleted',
	'Problem.new': 'problems.created',
	'Problem.update': 'problems.updated',
	'Problem.delete': 'problems.deleted',
	'ITILFollowup.new': 'followups.created',
	'ITILFollowup.update': 'followups.updated',
	'ITILSolution.new': 'solutions.created',
	'ITILSolution.update': 'solutions.updated',
	'TicketTask.new': 'ticketTasks.created',
	'TicketTask.update': 'ticketTasks.updated',
	'TicketValidation.new': 'approvals.created',
	'TicketValidation.update': 'approvals.updated',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'tickets.created': 'A ticket was added.',
	'tickets.updated':
		'A ticket changed. This also fires when a followup, task, solution or approval is added to it.',
	'tickets.deleted': 'A ticket was moved to the trash or deleted for good.',
	'changes.created': 'A change was added.',
	'changes.updated':
		'A change changed. This also fires when a followup, task, solution or approval is added to it.',
	'changes.deleted': 'A change was moved to the trash or deleted for good.',
	'problems.created': 'A problem was added.',
	'problems.updated':
		'A problem changed. This also fires when a followup, task, solution or approval is added to it.',
	'problems.deleted': 'A problem was moved to the trash or deleted for good.',
	'followups.created': 'A followup was added.',
	'followups.updated': 'A followup changed.',
	'solutions.created': 'A solution was added.',
	'solutions.updated': 'A solution changed.',
	'ticketTasks.created': 'A task on a ticket was added.',
	'ticketTasks.updated': 'A task on a ticket changed.',
	'approvals.created': 'An approval on a ticket was asked for.',
	'approvals.updated':
		'An approval on a ticket changed, such as when it was answered.',
};

// The payload is the one this plugin sets in GLPI, so it has no texts and no names of people.
const incoming = z.object({
	event: z.string(),
	type: z.string(),
	id: z.number().int(),
	status: z.number().optional(),
	state: z.number().optional(),
	entity: z.number().optional(),
	private: z.boolean().optional(),
	parent: z.object({ type: z.string(), id: z.number().int() }).optional(),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** Id of the ticket, change, problem, followup, solution, task or approval. */
	id: z.number(),
	/** The state after the change, by the numbers of the operations. */
	status: z.number().optional(),
	/** Of a task: 0 information, 1 to do, 2 done. */
	state: z.number().optional(),
	/** The entity the ticket, change or problem belongs to. */
	entity: z.number().optional(),
	/** True when only technicians can read it. */
	private: z.boolean().optional(),
	/** What it was added to, such as { type: 'Ticket', id: 41 }. */
	parent: z.object({ type: z.string(), id: z.number() }).optional(),
});

function read({ type, event, ...rest }: z.output<typeof incoming>): Payload {
	return normalized.parse({ ...rest, event: `${type}.${event}` });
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
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(header(headers, 'x-glpi-signature'));

/** GLPI tries again for a while when the receiver is away, so an older delivery is fine. */
const SECONDS = 24 * 60 * 60;

/** GLPI signs the body followed by the time. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const time = header(headers, 'x-glpi-timestamp') ?? '';
	const signature = header(headers, 'x-glpi-signature') ?? '';
	if (!secret || !rawBody || !/^\d+$/.test(time)) return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) > SECONDS) return false;
	const expected = createHmac('sha256', secret)
		.update(rawBody + time)
		.digest();
	const sent = Buffer.from(signature, 'hex');
	return /^[0-9a-f]{64}$/i.test(signature) && timingSafeEqual(sent, expected);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(event: Event): CorsairWebhook<GlpiContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid GLPI signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid GLPI event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	tickets: {
		created: receive('Ticket.new'),
		updated: receive('Ticket.update'),
		deleted: receive('Ticket.delete'),
	},
	changes: {
		created: receive('Change.new'),
		updated: receive('Change.update'),
		deleted: receive('Change.delete'),
	},
	problems: {
		created: receive('Problem.new'),
		updated: receive('Problem.update'),
		deleted: receive('Problem.delete'),
	},
	followups: {
		created: receive('ITILFollowup.new'),
		updated: receive('ITILFollowup.update'),
	},
	solutions: {
		created: receive('ITILSolution.new'),
		updated: receive('ITILSolution.update'),
	},
	ticketTasks: {
		created: receive('TicketTask.new'),
		updated: receive('TicketTask.update'),
	},
	approvals: {
		created: receive('TicketValidation.new'),
		updated: receive('TicketValidation.update'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what GLPI sends.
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
	subscribe,
	unsubscribe,
};

type Result = BeforeHookResult<GlpiContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: GlpiContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: GlpiContext,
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
			async before(ctx: GlpiContext, request: WebhookRequest<Incoming>) {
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
