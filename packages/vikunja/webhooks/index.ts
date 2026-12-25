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
import type { VikunjaContext } from '../index';

/** The name the plugin gives each event, by the name Vikunja sends. */
const events = {
	'task.created': 'task.created',
	'task.updated': 'task.updated',
	'task.deleted': 'task.deleted',
	'task.restored': 'task.restored',
	'task.purged': 'task.purged',
	'task.assignee.created': 'assignee.created',
	'task.assignee.deleted': 'assignee.deleted',
	'task.comment.created': 'comment.created',
	'task.comment.edited': 'comment.edited',
	'task.comment.deleted': 'comment.deleted',
	'task.attachment.created': 'attachment.created',
	'task.attachment.deleted': 'attachment.deleted',
	'task.reference.created': 'reference.created',
	'task.reference.updated': 'reference.updated',
	'task.reference.deleted': 'reference.deleted',
	'task.relation.created': 'relation.created',
	'task.relation.deleted': 'relation.deleted',
	'project.updated': 'project.updated',
	'project.deleted': 'project.deleted',
	'project.restored': 'project.restored',
	'project.purged': 'project.purged',
	'project.shared.user': 'project.sharedUser',
	'project.shared.team': 'project.sharedTeam',
	'task.reminder.fired': 'task.reminderFired',
	'task.overdue': 'task.overdue',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'task.created': 'A task was added. tasks.get with the id gives the rest.',
	'task.updated': 'A task was changed. tasks.get with the id gives the rest.',
	'task.deleted': 'A task went to the trash.',
	'task.restored':
		'A task came back from the trash. tasks.get with the id gives the rest.',
	'task.purged': 'A task was deleted for good.',
	'assignee.created':
		'A person was assigned to a task. tasks.get with the id gives the rest.',
	'assignee.deleted':
		'A person was taken off a task. tasks.get with the id gives the rest.',
	'comment.created':
		'A comment was added. tasks.get with the id gives the rest.',
	'comment.edited':
		'A comment was changed. tasks.get with the id gives the rest.',
	'comment.deleted':
		'A comment was deleted. tasks.get with the id gives the rest.',
	'attachment.created':
		'A file was added to a task. tasks.get with the id gives the rest.',
	'attachment.deleted':
		'A file of a task was deleted. tasks.get with the id gives the rest.',
	'reference.created':
		'A link to an item in another tool was added to a task. tasks.get with the id gives the rest.',
	'reference.updated':
		'A link to an item in another tool was changed. tasks.get with the id gives the rest.',
	'reference.deleted':
		'A link to an item in another tool was deleted. tasks.get with the id gives the rest.',
	'relation.created':
		'Two tasks were related. tasks.get with the id gives the rest.',
	'relation.deleted':
		'The relation of two tasks ended. tasks.get with the id gives the rest.',
	'project.updated':
		'A project was changed. projects.get with the id gives the rest.',
	'project.deleted': 'A project went to the trash.',
	'project.restored':
		'A project came back from the trash. projects.get with the id gives the rest.',
	'project.purged': 'A project was deleted for good.',
	'project.sharedUser':
		'A project was shared with a person. projects.get with the id gives the rest.',
	'project.sharedTeam':
		'A project was shared with a team. projects.get with the id gives the rest.',
	'task.reminderFired':
		'A reminder of a task is due. tasks.get with the id gives the rest.',
	'task.overdue': 'A task is overdue. tasks.get with the id gives the rest.',
};

// Only the name of the event and the id of its task or project are required: one odd field must not lose the event.
const ref = z.number().nullish().catch(undefined);
const words = z.string().nullish().catch(undefined);
const flag = z.boolean().nullish().catch(undefined);
const part = z.looseObject({ id: ref }).nullish().catch(undefined);
const incoming = z.looseObject({
	event_name: z.enum(Object.keys(events) as [Event, ...Event[]]),
	time: words,
	data: z.looseObject({
		task: z
			.looseObject({
				id: z.number(),
				project_id: ref,
				identifier: words,
				done: flag,
				due_date: words,
				priority: ref,
			})
			.nullish()
			.catch(undefined),
		project: z.looseObject({ id: z.number() }).nullish().catch(undefined),
		doer: part,
		assignee: part,
		user: part,
		team: part,
		comment: part,
		attachment: part,
		reference: part,
		relation: z
			.looseObject({ other_task_id: ref, relation_kind: words })
			.nullish()
			.catch(undefined),
	}),
});
// Titles, texts and names stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	time: words,
	taskId: ref,
	projectId: ref,
	/** The number people see, such as LAU-12. */
	identifier: words,
	done: flag,
	/** 0001-01-01T00:00:00Z means none. */
	dueDate: words,
	priority: ref,
	/** Who did it. Missing when the server did it by itself. */
	doerId: ref,
	/** The person assigned, reminded or given access. */
	userId: ref,
	teamId: ref,
	commentId: ref,
	attachmentId: ref,
	referenceId: ref,
	otherTaskId: ref,
	relationKind: words,
});

function read({ event_name, time, data }: z.output<typeof incoming>) {
	const { task, project } = data;
	if (!(event_name.startsWith('project.') ? project : task)) return undefined;
	return {
		event: event_name,
		time,
		taskId: task?.id,
		projectId: project?.id ?? task?.project_id,
		identifier: task?.identifier,
		done: task?.done,
		dueDate: task?.due_date,
		priority: task?.priority,
		doerId: data.doer?.id,
		userId: (data.assignee ?? data.user)?.id,
		teamId: data.team?.id,
		commentId: data.comment?.id,
		attachmentId: data.attachment?.id,
		referenceId: data.reference?.id,
		otherTaskId: data.relation?.other_task_id,
		relationKind: data.relation?.relation_kind,
	} satisfies Payload;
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

// Vikunja only sends the header when the webhook has a secret.
const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(header(headers, 'x-vikunja-signature'));

/** Vikunja signs the raw body with the secret of the webhook. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = header(headers, 'x-vikunja-signature');
	return Boolean(
		secret &&
			rawBody &&
			digest &&
			/^[a-f0-9]{64}$/i.test(digest) &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<VikunjaContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Vikunja signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Vikunja event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	task: {
		created: receive('task.created'),
		updated: receive('task.updated'),
		deleted: receive('task.deleted'),
		restored: receive('task.restored'),
		purged: receive('task.purged'),
		reminderFired: receive('task.reminder.fired'),
		overdue: receive('task.overdue'),
	},
	assignee: {
		created: receive('task.assignee.created'),
		deleted: receive('task.assignee.deleted'),
	},
	comment: {
		created: receive('task.comment.created'),
		edited: receive('task.comment.edited'),
		deleted: receive('task.comment.deleted'),
	},
	attachment: {
		created: receive('task.attachment.created'),
		deleted: receive('task.attachment.deleted'),
	},
	reference: {
		created: receive('task.reference.created'),
		updated: receive('task.reference.updated'),
		deleted: receive('task.reference.deleted'),
	},
	relation: {
		created: receive('task.relation.created'),
		deleted: receive('task.relation.deleted'),
	},
	project: {
		updated: receive('project.updated'),
		deleted: receive('project.deleted'),
		restored: receive('project.restored'),
		purged: receive('project.purged'),
		sharedUser: receive('project.shared.user'),
		sharedTeam: receive('project.shared.team'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Vikunja sends.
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

type Result = BeforeHookResult<VikunjaContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: VikunjaContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: VikunjaContext,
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
			async before(ctx: VikunjaContext, request: WebhookRequest<Incoming>) {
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
