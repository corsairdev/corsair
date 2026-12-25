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
import type { NiftyContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name Nifty sends. */
const events = {
	'task.created': 'task.created',
	'task.updated': 'task.changed',
	'task.removed': 'task.deleted',
	'task.force_deleted': 'task.purged',
	'message.created': 'message.created',
	'message.updated': 'message.changed',
	'message.removed': 'message.deleted',
	'message.force_deleted': 'message.purged',
	'project.created': 'project.created',
	'project.updated': 'project.changed',
	'project.removed': 'project.deleted',
	'project.force_deleted': 'project.purged',
	'list.created': 'list.created',
	'list.updated': 'list.changed',
	'list.removed': 'list.deleted',
	'list.force_deleted': 'list.purged',
	'status.created': 'status.created',
	'status.updated': 'status.changed',
	'status.removed': 'status.deleted',
	'status.force_deleted': 'status.purged',
	'document.created': 'document.created',
	'document.updated': 'document.changed',
	'document.removed': 'document.deleted',
	'document.force_deleted': 'document.purged',
	'file.created': 'file.created',
	'file.updated': 'file.changed',
	'file.removed': 'file.deleted',
	'file.force_deleted': 'file.purged',
	'member.created': 'member.created',
	'member.updated': 'member.changed',
	'member.removed': 'member.deleted',
	'member.force_deleted': 'member.purged',
	'goal.created': 'goal.created',
	'goal.updated': 'goal.changed',
	'goal.removed': 'goal.deleted',
	'goal.force_deleted': 'goal.purged',
	'timeEntry.created': 'timeEntry.created',
	'timeEntry.updated': 'timeEntry.changed',
	'timeEntry.removed': 'timeEntry.deleted',
	'timeEntry.force_deleted': 'timeEntry.purged',
	'message.restored': 'message.restored',
	'project.restored': 'project.restored',
	'document.restored': 'document.restored',
	'file.restored': 'file.restored',
	'task.assignees.added': 'task.assigned',
	'task.assignees.removed': 'task.unassigned',
	'project.members.added': 'project.memberAdded',
	'project.members.removed': 'project.memberRemoved',
	'taskRequest.ask': 'taskRequest.asked',
	'taskRequest.respond': 'taskRequest.answered',
	'taskRequest.decline': 'taskRequest.declined',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'task.created': 'A task was created.',
	'task.changed': 'A task was changed.',
	'task.deleted': 'A task was deleted. It may still be in the trash.',
	'task.purged': 'A task was deleted for good.',
	'message.created': 'A message was created.',
	'message.changed': 'A message was changed.',
	'message.deleted': 'A message was deleted. It may still be in the trash.',
	'message.purged': 'A message was deleted for good.',
	'project.created': 'A project was created.',
	'project.changed': 'A project was changed.',
	'project.deleted': 'A project was deleted. It may still be in the trash.',
	'project.purged': 'A project was deleted for good.',
	'list.created': 'A list was created.',
	'list.changed': 'A list was changed.',
	'list.deleted': 'A list was deleted. It may still be in the trash.',
	'list.purged': 'A list was deleted for good.',
	'status.created': 'A status was created.',
	'status.changed': 'A status was changed.',
	'status.deleted': 'A status was deleted. It may still be in the trash.',
	'status.purged': 'A status was deleted for good.',
	'document.created': 'A document was created.',
	'document.changed': 'A document was changed.',
	'document.deleted': 'A document was deleted. It may still be in the trash.',
	'document.purged': 'A document was deleted for good.',
	'file.created': 'A file was created.',
	'file.changed': 'A file was changed.',
	'file.deleted': 'A file was deleted. It may still be in the trash.',
	'file.purged': 'A file was deleted for good.',
	'member.created': 'A member was created.',
	'member.changed': 'A member was changed.',
	'member.deleted': 'A member was deleted. It may still be in the trash.',
	'member.purged': 'A member was deleted for good.',
	'goal.created': 'A goal was created.',
	'goal.changed': 'A goal was changed.',
	'goal.deleted': 'A goal was deleted. It may still be in the trash.',
	'goal.purged': 'A goal was deleted for good.',
	'timeEntry.created': 'A time entry was created.',
	'timeEntry.changed': 'A time entry was changed.',
	'timeEntry.deleted':
		'A time entry was deleted. It may still be in the trash.',
	'timeEntry.purged': 'A time entry was deleted for good.',
	'message.restored': 'A message came back from the trash.',
	'project.restored': 'A project came back from the trash.',
	'document.restored': 'A document came back from the trash.',
	'file.restored': 'A file came back from the trash.',
	'task.assigned': 'Someone was assigned to a task. relatedId is the member.',
	'task.unassigned':
		'Someone is no longer assigned to a task. relatedId is the member.',
	'project.memberAdded':
		'Someone was added to a project. relatedId is the member.',
	'project.memberRemoved':
		'Someone was removed from a project. relatedId is the member.',
	'taskRequest.asked':
		'Someone was asked to approve, answer, send files or acknowledge.',
	'taskRequest.answered': 'A request was answered.',
	'taskRequest.declined': 'A request was declined.',
};

const id = z.string().min(1);
const maybe = id.nullish().catch(undefined);
const incoming = z.looseObject({
	eventId: id,
	type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	aggregateId: id,
	teamId: id,
	timestamp: z.string(),
	projectId: maybe,
	triggeredBy: z
		.looseObject({ source: z.string(), teamMemberId: maybe, agentId: maybe })
		.nullish()
		.catch(undefined),
	// Holds the record under its own name, or the two ids of a link.
	payload: z.record(z.string(), z.json()),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same on every retry. */
	eventId: id,
	/** The record the event is about. */
	id,
	teamId: id,
	timestamp: z.string(),
	/** human, agent or system. */
	source: z.string().optional(),
	/** The member who caused it. */
	memberId: id.optional(),
	/** The agent that caused it. */
	agentId: id.optional(),
	projectId: id.optional(),
	taskId: id.optional(),
	chatId: id.optional(),
	documentId: id.optional(),
	/** The member that was added or removed. */
	relatedId: id.optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	const { payload, triggeredBy } = value;
	const record = Object(payload[value.type.split('.')[0]!]);
	const found = {
		source: triggeredBy?.source,
		memberId: triggeredBy?.teamMemberId,
		agentId: triggeredBy?.agentId,
		projectId: record.projectId ?? value.projectId,
		taskId: record.taskId,
		chatId: record.chatId,
		documentId: record.documentId,
		relatedId: payload.relatedId,
	};
	return {
		event: value.type,
		eventId: value.eventId,
		id: value.aggregateId,
		teamId: value.teamId,
		timestamp: value.timestamp,
		// An id that is missing or odd is left out; it never drops the event.
		...Object.fromEntries(
			Object.entries(found).filter(
				([, text]) => typeof text === 'string' && text,
			),
		),
	};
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
	/^t=\d+,v1=[a-f0-9]{64}$/.test(
		header(headers, 'x-webhook-signature') ?? '',
	) && Boolean(header(headers, 'x-webhook-event'));

/** Nifty signs the time and the raw body. An old delivery is refused, so nobody can send it again. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const [, time, digest] =
		/^t=(\d+),v1=([a-f0-9]{64})$/.exec(
			header(headers, 'x-webhook-signature') ?? '',
		) ?? [];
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
): CorsairWebhook<NiftyContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Nifty signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Nifty event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	task: {
		created: receive('task.created'),
		changed: receive('task.updated'),
		deleted: receive('task.removed'),
		purged: receive('task.force_deleted'),
		assigned: receive('task.assignees.added'),
		unassigned: receive('task.assignees.removed'),
	},
	message: {
		created: receive('message.created'),
		changed: receive('message.updated'),
		deleted: receive('message.removed'),
		purged: receive('message.force_deleted'),
		restored: receive('message.restored'),
	},
	project: {
		created: receive('project.created'),
		changed: receive('project.updated'),
		deleted: receive('project.removed'),
		purged: receive('project.force_deleted'),
		restored: receive('project.restored'),
		memberAdded: receive('project.members.added'),
		memberRemoved: receive('project.members.removed'),
	},
	list: {
		created: receive('list.created'),
		changed: receive('list.updated'),
		deleted: receive('list.removed'),
		purged: receive('list.force_deleted'),
	},
	status: {
		created: receive('status.created'),
		changed: receive('status.updated'),
		deleted: receive('status.removed'),
		purged: receive('status.force_deleted'),
	},
	document: {
		created: receive('document.created'),
		changed: receive('document.updated'),
		deleted: receive('document.removed'),
		purged: receive('document.force_deleted'),
		restored: receive('document.restored'),
	},
	file: {
		created: receive('file.created'),
		changed: receive('file.updated'),
		deleted: receive('file.removed'),
		purged: receive('file.force_deleted'),
		restored: receive('file.restored'),
	},
	member: {
		created: receive('member.created'),
		changed: receive('member.updated'),
		deleted: receive('member.removed'),
		purged: receive('member.force_deleted'),
	},
	goal: {
		created: receive('goal.created'),
		changed: receive('goal.updated'),
		deleted: receive('goal.removed'),
		purged: receive('goal.force_deleted'),
	},
	timeEntry: {
		created: receive('timeEntry.created'),
		changed: receive('timeEntry.updated'),
		deleted: receive('timeEntry.removed'),
		purged: receive('timeEntry.force_deleted'),
	},
	taskRequest: {
		asked: receive('taskRequest.ask'),
		answered: receive('taskRequest.respond'),
		declined: receive('taskRequest.decline'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Nifty sends.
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
	...subscriber(Object.keys(events)),
};

type Result = BeforeHookResult<NiftyContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: NiftyContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: NiftyContext,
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
			async before(ctx: NiftyContext, request: WebhookRequest<Incoming>) {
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
