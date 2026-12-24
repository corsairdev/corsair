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
import type { OnfleetContext } from '../index';

/** The name the plugin gives each event, by the name Onfleet sends. */
const events = {
	taskStarted: 'task.started',
	taskEta: 'task.approaching',
	taskArrival: 'task.arrived',
	taskCompleted: 'task.completed',
	taskFailed: 'task.failed',
	workerDuty: 'worker.dutyChanged',
	taskCreated: 'task.created',
	taskUpdated: 'task.updated',
	taskDeleted: 'task.deleted',
	taskAssigned: 'task.assigned',
	taskUnassigned: 'task.unassigned',
	taskDelayed: 'task.delayed',
	taskCloned: 'task.cloned',
	smsRecipientResponseMissed: 'sms.received',
	workerCreated: 'worker.created',
	workerDeleted: 'worker.deleted',
	SMSRecipientOptOut: 'sms.optedOut',
	autoDispatchJobCompleted: 'dispatch.completed',
	taskBatchCreateJobCompleted: 'taskBatch.completed',
	routeOptimizationJobCompleted: 'optimization.completed',
	routePlanCreated: 'routePlan.created',
	routePlanStarted: 'routePlan.started',
	routePlanCompleted: 'routePlan.completed',
	workerUpdated: 'worker.updated',
	routePlanUpdated: 'routePlan.updated',
	routePlanUnassigned: 'routePlan.unassigned',
	routePlanAssigned: 'routePlan.assigned',
	routePlanDelayed: 'routePlan.delayed',
	predictedTaskDelay: 'task.delayPredicted',
	taskPredictedEta: 'task.arrivalPredicted',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'task.started': 'A driver started a task.',
	'task.approaching':
		'The driver is within the time you set as threshold. etaSeconds says how far.',
	'task.arrived':
		'The driver is within the distance you set as threshold. distance is in metres.',
	'task.completed': 'A task was completed successfully.',
	'task.failed': 'A task was completed as failed.',
	'worker.dutyChanged': 'A driver went on or off duty.',
	'task.created':
		'A task was created. Tasks from a file import in the dashboard or from tasks.createBatch send no event.',
	'task.updated':
		'A task changed, or its photos, signature or recipient feedback came in.',
	'task.deleted': 'A task was deleted.',
	'task.assigned':
		'A task moved to a driver or team, by itself or with its route plan. A task that is assigned while it is created sends no event.',
	'task.unassigned': 'A task was taken from its driver.',
	'task.delayed':
		'An active task is late by at least the time you set as threshold. delay is in seconds.',
	'task.cloned': 'A task was copied.',
	'sms.received':
		'A recipient answered a text message and Onfleet could not pass it on. Carries the message.',
	'worker.created': 'A driver was added.',
	'worker.deleted': 'A driver was removed.',
	'sms.optedOut': 'A recipient answered STOP and gets no more text messages.',
	'dispatch.completed': 'A run of teams.dispatch finished.',
	'taskBatch.completed':
		'A run of tasks.createBatch finished. Says how many tasks were made and failed.',
	'optimization.completed': 'A route optimization finished calculating.',
	'routePlan.created': 'A route plan was created.',
	'routePlan.started': 'A driver started a route plan.',
	'routePlan.completed': 'A route plan was completed.',
	'worker.updated': 'The details of a driver changed.',
	'routePlan.updated': 'A route plan changed.',
	'routePlan.unassigned': 'A route plan was taken from its driver.',
	'routePlan.assigned': 'A route plan went to a driver.',
	'routePlan.delayed': 'A route plan is late.',
	'task.delayPredicted':
		'An assigned task is expected to be late by at least the time you set as threshold.',
	'task.arrivalPredicted':
		'A new expected arrival time for a task. predictedArrivalTime is in milliseconds.',
};

/** Onfleet names some events differently in its guide and its deliveries, so the number counts. */
const triggers: Partial<Record<number, Event>> = {
	0: 'taskStarted',
	1: 'taskEta',
	2: 'taskArrival',
	3: 'taskCompleted',
	4: 'taskFailed',
	5: 'workerDuty',
	6: 'taskCreated',
	7: 'taskUpdated',
	8: 'taskDeleted',
	9: 'taskAssigned',
	10: 'taskUnassigned',
	12: 'taskDelayed',
	13: 'taskCloned',
	14: 'smsRecipientResponseMissed',
	15: 'workerCreated',
	16: 'workerDeleted',
	17: 'SMSRecipientOptOut',
	18: 'autoDispatchJobCompleted',
	19: 'taskBatchCreateJobCompleted',
	20: 'routeOptimizationJobCompleted',
	22: 'routePlanCreated',
	23: 'routePlanStarted',
	24: 'routePlanCompleted',
	25: 'workerUpdated',
	26: 'routePlanUpdated',
	27: 'routePlanUnassigned',
	28: 'routePlanAssigned',
	29: 'routePlanDelayed',
	30: 'predictedTaskDelay',
	31: 'taskPredictedEta',
};

// Only the trigger is required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const amount = z.number().nullish().catch(undefined);
const record = z
	.looseObject({
		id: words,
		shortId: words,
		worker: words,
		predictedArrivalTime: amount,
		tasks: z.array(z.string()).nullish().catch(undefined),
	})
	.nullish()
	.catch(undefined);
const incoming = z.looseObject({
	triggerId: z.number().refine((id) => triggers[id] !== undefined),
	time: amount,
	taskId: words,
	workerId: words,
	adminId: words,
	routePlanId: words,
	dispatchId: words,
	jobId: words,
	status: z.union([z.string(), z.number()]).nullish().catch(undefined),
	etaSeconds: amount,
	distance: amount,
	delay: amount,
	predictedArrivalTime: amount,
	tasksCreated: amount,
	tasksErrored: amount,
	from: words,
	to: words,
	body: words,
	SMS: words,
	recipient: z
		.looseObject({ id: words, phone: words })
		.nullish()
		.catch(undefined),
	newTasks: z
		.array(z.looseObject({ id: words }))
		.nullish()
		.catch(undefined),
	data: z
		.looseObject({ task: record, worker: record, routePlan: record })
		.nullish()
		.catch(undefined),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** When it happened, in milliseconds. */
	time: amount,
	taskId: words,
	/** The id shown in the dashboard. */
	shortId: words,
	workerId: words,
	adminId: words,
	routePlanId: words,
	dispatchId: words,
	jobId: words,
	taskIds: z.array(z.string()).optional(),
	onDuty: z.boolean().optional(),
	etaSeconds: amount,
	distance: amount,
	delay: amount,
	predictedArrivalTime: amount,
	tasksCreated: amount,
	tasksErrored: amount,
	status: words,
	from: words,
	to: words,
	message: words,
	recipientId: words,
});

function read(value: z.output<typeof incoming>): Payload {
	const { triggerId, status, data } = value;
	// The schema above lets only known triggers through.
	const event = triggers[triggerId]!;
	return {
		event,
		time: value.time,
		taskId: value.taskId ?? data?.task?.id,
		shortId: data?.task?.shortId ?? data?.routePlan?.shortId,
		workerId: value.workerId ?? data?.task?.worker ?? data?.routePlan?.worker,
		adminId: value.adminId,
		routePlanId: value.routePlanId ?? data?.routePlan?.id,
		dispatchId: value.dispatchId,
		jobId: value.jobId,
		taskIds:
			data?.routePlan?.tasks ??
			value.newTasks?.flatMap(({ id }) => (id ? [id] : [])),
		...(event === 'workerDuty'
			? { onDuty: status === 1 }
			: { status: status == null ? status : String(status) }),
		etaSeconds: value.etaSeconds,
		distance: value.distance,
		delay: value.delay,
		// The guide puts it in the task, and the example payload next to it.
		predictedArrivalTime:
			value.predictedArrivalTime ?? data?.task?.predictedArrivalTime,
		tasksCreated: value.tasksCreated,
		tasksErrored: value.tasksErrored,
		...(event === 'smsRecipientResponseMissed' && {
			from: value.from,
			to: value.to,
			message: value.body,
		}),
		...(event === 'SMSRecipientOptOut' && {
			recipientId: value.recipient?.id,
			from: value.recipient?.phone,
			message: value.SMS,
		}),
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
	Boolean(header(headers, 'x-onfleet-signature'));

/** Onfleet signs the raw body. The secret in its dashboard is a key written in hexadecimal. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = header(headers, 'x-onfleet-signature') ?? '';
	const key = secret.trim();
	return Boolean(
		rawBody &&
			/^(?:[a-f0-9]{2})+$/i.test(key) &&
			/^[a-f0-9]{128}$/i.test(digest) &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha512', Buffer.from(key, 'hex')).update(rawBody).digest(),
			) &&
			parse(rawBody),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<OnfleetContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Onfleet signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Onfleet event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	task: {
		started: receive('taskStarted'),
		approaching: receive('taskEta'),
		arrived: receive('taskArrival'),
		completed: receive('taskCompleted'),
		failed: receive('taskFailed'),
		created: receive('taskCreated'),
		updated: receive('taskUpdated'),
		deleted: receive('taskDeleted'),
		assigned: receive('taskAssigned'),
		unassigned: receive('taskUnassigned'),
		delayed: receive('taskDelayed'),
		cloned: receive('taskCloned'),
		delayPredicted: receive('predictedTaskDelay'),
		arrivalPredicted: receive('taskPredictedEta'),
	},
	worker: {
		dutyChanged: receive('workerDuty'),
		created: receive('workerCreated'),
		deleted: receive('workerDeleted'),
		updated: receive('workerUpdated'),
	},
	sms: {
		received: receive('smsRecipientResponseMissed'),
		optedOut: receive('SMSRecipientOptOut'),
	},
	dispatch: { completed: receive('autoDispatchJobCompleted') },
	taskBatch: { completed: receive('taskBatchCreateJobCompleted') },
	optimization: { completed: receive('routeOptimizationJobCompleted') },
	routePlan: {
		created: receive('routePlanCreated'),
		started: receive('routePlanStarted'),
		completed: receive('routePlanCompleted'),
		updated: receive('routePlanUpdated'),
		unassigned: receive('routePlanUnassigned'),
		assigned: receive('routePlanAssigned'),
		delayed: receive('routePlanDelayed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Onfleet sends.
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
	/** Onfleet asks a new address to send back the text in `check`. */
	handshake({ query, rawBody }) {
		const { check } = query;
		if (rawBody || typeof check !== 'string' || !/^[^\s<>]{1,512}$/.test(check))
			return null;
		return {
			status: 200,
			body: check,
			headers: {
				'Content-Type': 'text/plain',
				'X-Content-Type-Options': 'nosniff',
			},
		};
	},
};

type Result = BeforeHookResult<OnfleetContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: OnfleetContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: OnfleetContext,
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
			async before(ctx: OnfleetContext, request: WebhookRequest<Incoming>) {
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
