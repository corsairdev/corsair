import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { AworkContext } from '../index';
import { HEADER, subscribe, unsubscribe } from '../subscribe';
import type { Raw } from '../transport';

/** The name the plugin gives each event, by the name awork sends. */
const events = {
	absence_added: 'absence.added',
	absence_updated: 'absence.updated',
	absence_deleted: 'absence.deleted',
	company_added: 'company.added',
	company_updated: 'company.updated',
	company_type_changed: 'company.typeChanged',
	company_deleted: 'company.deleted',
	project_added: 'project.added',
	project_updated: 'project.updated',
	project_status_changed: 'project.statusChanged',
	project_type_changed: 'project.typeChanged',
	project_deleted: 'project.deleted',
	project_comment_added: 'project.commentAdded',
	projectmember_added: 'project.memberAdded',
	projectmember_deleted: 'project.memberRemoved',
	task_added: 'task.added',
	task_updated: 'task.updated',
	task_status_changed: 'task.statusChanged',
	task_type_changed: 'task.typeChanged',
	task_deleted: 'task.deleted',
	task_comment_added: 'task.commentAdded',
	taskassignment_added: 'task.assigneeAdded',
	taskassignment_deleted: 'task.assigneeRemoved',
	tasklist_added: 'taskList.added',
	tasklist_updated: 'taskList.updated',
	tasklist_deleted: 'taskList.deleted',
	timetracking_added: 'timeEntry.added',
	timetracking_updated: 'timeEntry.updated',
	timetracking_type_changed: 'timeEntry.typeChanged',
	timetracking_deleted: 'timeEntry.deleted',
	user_added: 'user.added',
	user_updated: 'user.updated',
	user_status_changed: 'user.statusChanged',
	user_activation_changed: 'user.activationChanged',
	user_deleted: 'user.deleted',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'absence.added': 'Someone will be away, such as on holiday.',
	'absence.updated': 'An absence changed.',
	'absence.deleted': 'An absence was deleted.',
	'company.added': 'A company was added.',
	'company.updated': 'A company changed.',
	'company.typeChanged': 'A company got another type.',
	'company.deleted': 'A company was deleted.',
	'project.added': 'A project was made.',
	'project.updated': 'A project changed.',
	'project.statusChanged': 'A project got another status.',
	'project.typeChanged': 'A project got another type.',
	'project.deleted': 'A project was deleted.',
	'project.commentAdded':
		'Someone commented on a project. Get the text with projects.listComments.',
	'project.memberAdded': 'A person was added to a project.',
	'project.memberRemoved': 'A person was taken out of a project.',
	'task.added': 'A task was made.',
	'task.updated': 'A task changed.',
	'task.statusChanged': 'A task got another status, such as done.',
	'task.typeChanged': 'A task got another type of work.',
	'task.deleted': 'A task was deleted.',
	'task.commentAdded':
		'Someone commented on a task. Get the text with tasks.listComments.',
	'task.assigneeAdded': 'A person was put on a task.',
	'task.assigneeRemoved': 'A person was taken off a task.',
	'taskList.added': 'A task list was made.',
	'taskList.updated': 'A task list changed.',
	'taskList.deleted': 'A task list was deleted.',
	'timeEntry.added': 'Time was recorded, or a timer started.',
	'timeEntry.updated': 'A time entry changed.',
	'timeEntry.typeChanged': 'A time entry got another type of work.',
	'timeEntry.deleted': 'A time entry was deleted.',
	'user.added': 'A person was added to the workspace.',
	'user.updated': 'The details of a person changed.',
	'user.statusChanged': 'The status of a person changed.',
	'user.activationChanged': 'A person was activated or deactivated.',
	'user.deleted': 'A person was deleted.',
};

// Only the event and the id are required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const owner = z.looseObject({ id: words }).nullish().catch(undefined);
const incoming = z.looseObject({
	eventType: z.enum(Object.keys(events) as [Event, ...Event[]]),
	entityId: z.string().min(1),
	entityType: words,
	entityLink: words,
	timestamp: words,
	triggeredBy: owner,
	changes: z
		.array(z.looseObject({ property: z.string() }))
		.nullish()
		.catch(undefined),
	entity: z
		.looseObject({
			projectId: words,
			taskId: words,
			userId: words,
			companyId: words,
			taskStatusId: words,
			projectStatusId: words,
			project: owner,
			task: owner,
		})
		.nullish()
		.catch(undefined),
});
// Names, texts, notes, contact details and the old and new values stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The record it is about. entityType says what kind it is. */
	id: z.string(),
	entityType: words,
	/** When it happened. */
	time: words,
	/** Opens the record in awork. */
	link: words,
	/** The person or API user who did it. */
	actorId: words,
	projectId: words,
	taskId: words,
	/** Of an absence, a time entry, a comment, a member or an assignment. */
	userId: words,
	companyId: words,
	/** The status of the task or the project after the change. */
	statusId: words,
	/** Names of the fields that changed, without their values. awork does not always say. */
	changed: z.array(z.string()).nullish(),
});

const read = ({
	eventType,
	entityId,
	entityType,
	entityLink,
	timestamp,
	triggeredBy,
	changes,
	entity,
}: z.output<typeof incoming>): Payload => ({
	event: eventType,
	id: entityId,
	entityType,
	time: timestamp,
	link: entityLink,
	actorId: triggeredBy?.id,
	projectId: entity?.projectId ?? entity?.project?.id,
	taskId: entity?.taskId ?? entity?.task?.id,
	userId: entity?.userId,
	companyId: entity?.companyId,
	statusId: entity?.taskStatusId ?? entity?.projectStatusId,
	changed: changes?.map(({ property }) => property),
});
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
function parse(body: Raw): Payload | undefined {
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
	Boolean(header(headers, HEADER));

const digest = (value: string) => createHash('sha256').update(value).digest();

/** awork signs nothing. It sends back a header that the setup gave it, with a secret only the two know. */
function verify({ headers }: Delivery, secret: string) {
	const sent = header(headers, HEADER);
	return (
		Boolean(secret && sent) && timingSafeEqual(digest(sent!), digest(secret))
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<AworkContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid awork signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid awork event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	absence: {
		added: receive('absence_added'),
		updated: receive('absence_updated'),
		deleted: receive('absence_deleted'),
	},
	company: {
		added: receive('company_added'),
		updated: receive('company_updated'),
		typeChanged: receive('company_type_changed'),
		deleted: receive('company_deleted'),
	},
	project: {
		added: receive('project_added'),
		updated: receive('project_updated'),
		statusChanged: receive('project_status_changed'),
		typeChanged: receive('project_type_changed'),
		deleted: receive('project_deleted'),
		commentAdded: receive('project_comment_added'),
		memberAdded: receive('projectmember_added'),
		memberRemoved: receive('projectmember_deleted'),
	},
	task: {
		added: receive('task_added'),
		updated: receive('task_updated'),
		statusChanged: receive('task_status_changed'),
		typeChanged: receive('task_type_changed'),
		deleted: receive('task_deleted'),
		commentAdded: receive('task_comment_added'),
		assigneeAdded: receive('taskassignment_added'),
		assigneeRemoved: receive('taskassignment_deleted'),
	},
	taskList: {
		added: receive('tasklist_added'),
		updated: receive('tasklist_updated'),
		deleted: receive('tasklist_deleted'),
	},
	timeEntry: {
		added: receive('timetracking_added'),
		updated: receive('timetracking_updated'),
		typeChanged: receive('timetracking_type_changed'),
		deleted: receive('timetracking_deleted'),
	},
	user: {
		added: receive('user_added'),
		updated: receive('user_updated'),
		statusChanged: receive('user_status_changed'),
		activationChanged: receive('user_activation_changed'),
		deleted: receive('user_deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what awork sends.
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
	subscribe: (ctx, request) => subscribe(ctx, request, Object.keys(events)),
	unsubscribe,
};

type Result = BeforeHookResult<AworkContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: AworkContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: AworkContext,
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
			async before(ctx: AworkContext, request: WebhookRequest<Incoming>) {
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
