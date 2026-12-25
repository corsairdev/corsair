import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from './client';
import { send, sendAuthorized } from './client';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { SafetycultureContext, SafetyculturePluginOptions } from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'inspections.started': 'TRIGGER_EVENT_INSPECTION_HAS_STARTED',
	'inspections.completionChanged': 'TRIGGER_EVENT_INSPECTION_COMPLETED_STATUS',
	'inspections.approvalRequested':
		'TRIGGER_EVENT_INSPECTION_APPROVAL_REQUESTED',
	'inspections.approved': 'TRIGGER_EVENT_INSPECTION_APPROVED',
	'inspections.archiveChanged': 'TRIGGER_EVENT_INSPECTION_ARCHIVED_STATUS',
	'inspections.deleted': 'TRIGGER_EVENT_INSPECTION_DELETED_STATUS',
	'inspections.ownerChanged': 'TRIGGER_EVENT_INSPECTION_OWNER',
	'actions.created': 'TRIGGER_EVENT_ACTION_CREATED',
	'actions.statusChanged': 'TRIGGER_EVENT_ACTION_STATUS_UPDATED',
	'actions.assigneesChanged': 'TRIGGER_EVENT_ACTION_COLLABORATORS_UPDATED',
	'actions.dueDateChanged': 'TRIGGER_EVENT_ACTION_DATE_DUE_UPDATED',
	'actions.priorityChanged': 'TRIGGER_EVENT_ACTION_PRIORITY_UPDATED',
	'actions.deleted': 'TRIGGER_EVENT_ACTION_DELETED',
	'issues.created': 'TRIGGER_EVENT_INCIDENT_CREATED',
	'issues.statusChanged': 'TRIGGER_EVENT_INCIDENT_STATUS_UPDATED',
	'issues.assigneesChanged': 'TRIGGER_EVENT_INCIDENT_COLLABORATORS_UPDATED',
	'issues.priorityChanged': 'TRIGGER_EVENT_INCIDENT_PRIORITY_UPDATED',
	'issues.categoryChanged': 'TRIGGER_EVENT_INCIDENT_CATEGORY_UPDATED',
	'issues.deleted': 'TRIGGER_EVENT_INCIDENT_DELETED',
	'training.courseEnrolled': 'TRIGGER_EVENT_TRAINING_COURSE_ENROLLED',
	'training.courseCompleted': 'TRIGGER_EVENT_TRAINING_COURSE_COMPLETED',
} as const;
const about: Record<Event, string> = {
	'inspections.started': 'Someone started an inspection.',
	'inspections.completionChanged':
		'An inspection was marked as complete, or as incomplete again. Read it with inspections.getDetails.',
	'inspections.approvalRequested':
		'Someone asked for the approval of an inspection.',
	'inspections.approved': 'An inspection was approved.',
	'inspections.archiveChanged': 'An inspection was archived or brought back.',
	'inspections.deleted': 'An inspection was deleted.',
	'inspections.ownerChanged': 'An inspection got an owner.',
	'actions.created': 'Someone created an action.',
	'actions.statusChanged': 'The status of an action changed.',
	'actions.assigneesChanged': 'An action was assigned to someone else.',
	'actions.dueDateChanged': 'An action got another due date.',
	'actions.priorityChanged': 'The priority of an action changed.',
	'actions.deleted': 'An action was deleted.',
	'issues.created': 'Someone reported an issue.',
	'issues.statusChanged': 'An issue was resolved or opened again.',
	'issues.assigneesChanged': 'An issue was assigned to someone else.',
	'issues.priorityChanged': 'The priority of an issue changed.',
	'issues.categoryChanged': 'An issue moved to another category.',
	'issues.deleted': 'An issue was deleted.',
	'training.courseEnrolled': 'Someone was put on a course.',
	'training.courseCompleted': 'Someone finished a course.',
};
const describe = (event: Event) => about[event];
const text = z.string().nullish();
const payload = z.looseObject({
	webhook_id: text,
	event: z.looseObject({
		date_triggered: text,
		event_types: z.array(z.string()),
		triggered_by: z.looseObject({ user: text, organization: text }).nullish(),
	}),
	resource: z.looseObject({ id: text, type: text }).nullish(),
	// Each kind of event has its own details. Only these IDs are used.
	data: z.looseObject({ user_id: text }).nullish(),
});
const response = z.object({
	event: z.string(),
	deliveryId: z
		.string()
		.optional()
		.describe('The same when Mitti sends an event again.'),
	at: z.string().optional(),
	id: z
		.string()
		.optional()
		.describe('The inspection, action, issue or course.'),
	kind: z
		.string()
		.optional()
		.describe('What the ID belongs to, such as INSPECTION or TASK.'),
	triggeredBy: z.string().optional().describe('The user who did it.'),
	userId: z
		.string()
		.optional()
		.describe('For training: the user who took the course.'),
	organizationId: z.string().optional(),
	webhookId: z
		.string()
		.optional()
		.describe(
			'The webhook that sent it, as webhookEndpoints.create returned it.',
		),
});
// A delivery names its event and the groups the event belongs to.
const typeOf = (_: Headers, body: Unchecked) => {
	const types = payload.safeParse(body).data?.event.event_types;
	return Object.values<string>(events).find((type) => types?.includes(type));
};
const dataOf = (headers: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	if (!found) return;
	return {
		event: typeOf(headers, body),
		deliveryId: header(headers, 'webhook-id'),
		at: found.event.date_triggered ?? undefined,
		id: found.resource?.id ?? undefined,
		kind: found.resource?.type ?? undefined,
		triggeredBy: found.event.triggered_by?.user ?? undefined,
		userId: found.data?.user_id ?? undefined,
		organizationId: found.event.triggered_by?.organization ?? undefined,
		webhookId: found.webhook_id ?? undefined,
	};
};
const SIGNATURE = 'x-safetyculture-signature';
const fromVendor = (headers: Headers) =>
	header(headers, SIGNATURE) !== undefined;

function verify({ headers, rawBody }: Delivery, secret: string) {
	const given = header(headers, SIGNATURE)?.trim() ?? '';
	if (!secret || rawBody === undefined || !/^[0-9a-f]{64}$/i.test(given))
		return false;
	return timingSafeEqual(
		Buffer.from(given, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}

type Account = Parameters<typeof sendAuthorized>[0];
const markOf = (target: string) =>
	createHash('sha256').update(target).digest('hex').slice(0, 16);
const hookRow = z.looseObject({
	webhook_id: z.string(),
	url: z.string(),
	enabled: z.boolean().nullish(),
	trigger_events: z.array(z.string()).nullish(),
});

// The operation hides the addresses. Here they tell our own webhook from others.
async function hooksOf(ctx: Account) {
	const { maskUrls: _, ...route }: Route = routes['webhookEndpoints.list'];
	const list = await send(ctx.key, 'webhookEndpoints.list', {}, route);
	return (
		z.looseObject({ webhook: z.array(hookRow).nullish() }).parse(list ?? {})
			.webhook ?? []
	);
}
// One secret signs every webhook of the organization. It is only read here: a new
// one would break the webhooks that other tools have.
const TOKEN: Route = {
	method: 'GET',
	path: '/webhooks/v1/token',
	query: [],
	riskLevel: 'read',
	description: 'Read the secret that signs webhooks.',
};
const remove = (ctx: Account, webhook_id: string) =>
	sendAuthorized(ctx, 'webhookEndpoints.delete', { webhook_id }).catch(
		(error) => {
			// Someone else removed it already.
			if (!(error instanceof ApiError && error.status === 404)) throw error;
		},
	);

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	// The address belongs to this connection, so every webhook on it is ours.
	async subscribe(ctx: Account, { target }) {
		try {
			const wanted: string[] = Object.values(events);
			const mine = (await hooksOf(ctx)).filter((h) => h.url === target);
			const { token } = z
				.looseObject({ token: z.string().min(1) })
				.parse(await send(ctx.key, 'webhooks.token', {}, TOKEN));
			const good = mine.find(
				(h) =>
					h.enabled !== false &&
					wanted.every((event) => h.trigger_events?.includes(event)),
			);
			const id =
				good?.webhook_id ??
				z
					.looseObject({ webhook: z.looseObject({ webhook_id: z.string() }) })
					.parse(
						await sendAuthorized(ctx, 'webhookEndpoints.create', {
							body: { url: target, trigger_events: wanted },
						}),
					).webhook.webhook_id;
			// The kept one works by now. An old one that stays does not undo that, but
			// unsubscribe has to know it.
			const kept = [id];
			for (const { webhook_id } of mine)
				if (webhook_id !== id)
					await remove(ctx, webhook_id).catch(() => kept.push(webhook_id));
			return { vendorId: kept.join(',') + '@' + markOf(target), secret: token };
		} catch (error) {
			if (error instanceof ApiError && error.status === 403)
				throw new WebhookSubscribeError('needs_admin');
			throw error;
		}
	},
	async unsubscribe(ctx: Account, { vendorId }) {
		const [ids = '', mark] = vendorId.split('@');
		const ours = ids.split(',');
		// Only these webhooks, and only while they are on our address: a newer one can be
		// there by now, or the account can belong to another organization.
		for (const { webhook_id, url } of await hooksOf(ctx))
			if (ours.includes(webhook_id) && markOf(url) === mark)
				await remove(ctx, webhook_id);
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<SafetycultureContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mitti (SafetyCulture) signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Mitti (SafetyCulture) event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	inspections: {
		started: hook('inspections.started'),
		completionChanged: hook('inspections.completionChanged'),
		approvalRequested: hook('inspections.approvalRequested'),
		approved: hook('inspections.approved'),
		archiveChanged: hook('inspections.archiveChanged'),
		deleted: hook('inspections.deleted'),
		ownerChanged: hook('inspections.ownerChanged'),
	},
	actions: {
		created: hook('actions.created'),
		statusChanged: hook('actions.statusChanged'),
		assigneesChanged: hook('actions.assigneesChanged'),
		dueDateChanged: hook('actions.dueDateChanged'),
		priorityChanged: hook('actions.priorityChanged'),
		deleted: hook('actions.deleted'),
	},
	issues: {
		created: hook('issues.created'),
		statusChanged: hook('issues.statusChanged'),
		assigneesChanged: hook('issues.assigneesChanged'),
		priorityChanged: hook('issues.priorityChanged'),
		categoryChanged: hook('issues.categoryChanged'),
		deleted: hook('issues.deleted'),
	},
	training: {
		courseEnrolled: hook('training.courseEnrolled'),
		courseCompleted: hook('training.courseCompleted'),
	},
};

type Hooks = SafetyculturePluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['inspections']>['started']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
