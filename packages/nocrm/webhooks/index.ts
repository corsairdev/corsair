import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { NocrmContext } from '../context';

/** Every event noCRM documents (advanced ones need the Dream Team edition). */
export const NOCRM_WEBHOOK_EVENTS = {
	'leads.created': 'lead.creation',
	'leads.statusChanged': 'lead.status.changed',
	'leads.statusChangedToCancelled': 'lead.status.changed.to.cancelled',
	'leads.statusChangedToLost': 'lead.status.changed.to.lost',
	'leads.statusChangedToStandby': 'lead.status.changed.to.standby',
	'leads.statusChangedToTodo': 'lead.status.changed.to.todo',
	'leads.statusChangedToWon': 'lead.status.changed.to.won',
	'leads.assigned': 'lead.assigned',
	'leads.commented': 'lead.commented',
	'leads.contentChanged': 'lead.content_has_changed',
	'leads.deleted': 'lead.deleted',
	'leads.manualTrigger': 'lead.manual.trigger',
	'leads.stepChanged': 'lead.step.changed',
	'leads.unassigned': 'lead.unassigned',
	'account.defaultFieldCreated': 'account.default_field.created',
	'account.defaultFieldDeleted': 'account.default_field.deleted',
	'account.defaultFieldUpdated': 'account.default_field.updated',
	'account.stepCreated': 'account.step.created',
	'account.stepDeleted': 'account.step.deleted',
	'account.stepUpdated': 'account.step.updated',
	'account.pipelineUpdated': 'account.step.pipeline.updated',
	'clientFolders.created': 'client_folder.created',
	'prospects.created': 'prospect.created',
	'prospects.updated': 'prospect.updated',
	'tasks.statusChanged': 'task.status.changed',
	'tasks.statusChangedToDone': 'task.status.changed.to.done',
	'tasks.statusChangedToStandby': 'task.status.changed.to.standby',
	'tasks.statusChangedToTodo': 'task.status.changed.to.todo',
} as const;

type WebhookPath = keyof typeof NOCRM_WEBHOOK_EVENTS;
type EventName = (typeof NOCRM_WEBHOOK_EVENTS)[WebhookPath];

const DESCRIPTIONS: Record<WebhookPath, string> = {
	'leads.created': 'A lead was created. Carries the lead.',
	'leads.statusChanged': "A lead's status changed (any status).",
	'leads.statusChangedToCancelled': 'A lead was cancelled.',
	'leads.statusChangedToLost': 'A lead was lost.',
	'leads.statusChangedToStandby': 'A lead was put on standby.',
	'leads.statusChangedToTodo': 'A lead went back to to-do.',
	'leads.statusChangedToWon': 'A lead was won.',
	'leads.assigned': 'A lead was reassigned.',
	'leads.commented': 'A lead got a comment.',
	'leads.contentChanged': "A lead's description changed.",
	'leads.deleted': 'A lead was moved to the trash.',
	'leads.manualTrigger':
		'Someone ran the webhook from the lead action menu (manual webhook).',
	'leads.stepChanged': "A lead's pipeline step changed.",
	'leads.unassigned': 'A lead was created unassigned.',
	'account.defaultFieldCreated': 'A default field was created.',
	'account.defaultFieldDeleted': 'A default field was deleted.',
	'account.defaultFieldUpdated': 'A default field was updated.',
	'account.stepCreated': 'A pipeline step was created.',
	'account.stepDeleted': 'A pipeline step was deleted.',
	'account.stepUpdated': 'A pipeline step was updated.',
	'account.pipelineUpdated': 'A pipeline was updated (renamed, ...).',
	'clientFolders.created': 'A client folder was created.',
	'prospects.created': 'A prospect was added to a prospecting list.',
	'prospects.updated': 'One or more prospects were updated.',
	'tasks.statusChanged': "A post-sales task's status changed.",
	'tasks.statusChangedToDone': 'A post-sales task was done.',
	'tasks.statusChangedToStandby': 'A post-sales task was put on standby.',
	'tasks.statusChangedToTodo': 'A post-sales task went back to to-do.',
};

/**
 * The webhook event noCRM POSTs, wrapped as {"webhook_event": {...}} (the
 * plugin unwraps it): the same object GET /api/v2/webhook_events returns. `data` is the lead, step, field, prospect or task the event is
 * about; `comments` only come with email notifications.
 */
export const NocrmWebhookEventSchema = z
	.object({
		id: z.union([z.number(), z.string()]),
		event: z.string(),
		signature: z.string(),
		data: z.unknown().optional(),
		event_params: z.unknown().optional(),
		has_succeeded: z.boolean().nullish(),
		try_count: z.number().nullish(),
		last_returned_code: z.number().nullish(),
		extended_info: z.unknown().optional(),
		comments: z.unknown().optional(),
	})
	.passthrough();
export type NocrmWebhookEvent = z.infer<typeof NocrmWebhookEventSchema>;

/** The body as delivered, before the handler unwraps it. */
export const NocrmWebhookDeliverySchema = z
	.object({ webhook_event: NocrmWebhookEventSchema })
	.passthrough();
export type NocrmWebhookDelivery = z.infer<typeof NocrmWebhookDeliverySchema>;

type AnyRequest = {
	body?: unknown;
	payload?: unknown;
	rawBody?: string;
};

const isObject = (v: unknown): v is Record<string, unknown> =>
	Boolean(v) && typeof v === 'object' && !Array.isArray(v);

/** noCRM POSTs {"webhook_event": {...}}; the event is the inner object. */
function bodyOf(request: AnyRequest): Record<string, unknown> | null {
	const outer = outerOf(request);
	if (!outer) return null;
	return isObject(outer.webhook_event) ? outer.webhook_event : outer;
}

function outerOf(request: AnyRequest): Record<string, unknown> | null {
	const body = request.body ?? request.payload;
	if (body && typeof body === 'object' && !Array.isArray(body))
		return body as Record<string, unknown>;
	if (typeof request.rawBody === 'string') {
		try {
			const parsed: unknown = JSON.parse(request.rawBody);
			return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
				? (parsed as Record<string, unknown>)
				: null;
		} catch {
			return null;
		}
	}
	return null;
}

function eventOf(request: AnyRequest): string | undefined {
	const body = bodyOf(request);
	if (!body || typeof body.event !== 'string') return undefined;
	if (typeof body.signature !== 'string' || body.id === undefined)
		return undefined;
	return body.event;
}

/** A request looks like a noCRM webhook event. */
export function matchNocrmWebhook(request: RawWebhookRequest): boolean {
	const event = eventOf(request);
	return (
		event !== undefined &&
		(Object.values(NOCRM_WEBHOOK_EVENTS) as string[]).includes(event)
	);
}

/**
 * noCRM signs each event with SHA-1 of the event id followed by the API key
 * chosen for the webhook (checked live 12-05; the reference says "the id of
 * the object", but the event id is what matches).
 */
export function nocrmSignature(eventId: string | number, apiKey: string) {
	return createHash('sha1').update(`${eventId}${apiKey}`).digest('hex');
}

export function verifyNocrmSignature(
	request: Pick<WebhookRequest<unknown>, 'payload' | 'rawBody'>,
	apiKey: string,
): boolean {
	const body = bodyOf(request);
	if (!apiKey || !body) return false;
	const { id, signature } = body;
	if (
		(typeof id !== 'number' && typeof id !== 'string') ||
		typeof signature !== 'string' ||
		!/^[0-9a-f]{40}$/i.test(signature)
	)
		return false;
	const expected = Buffer.from(nocrmSignature(id, apiKey), 'hex');
	return timingSafeEqual(expected, Buffer.from(signature.toLowerCase(), 'hex'));
}

function webhookFor(
	event: EventName,
): CorsairWebhook<NocrmContext, NocrmWebhookDelivery, NocrmWebhookEvent> {
	return {
		match: (request) => eventOf(request) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyNocrmSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid noCRM webhook signature',
				};
			}
			const parsed = NocrmWebhookEventSchema.safeParse(bodyOf(request));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid noCRM webhook payload',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

export const nocrmWebhooksNested = {
	leads: {
		created: webhookFor('lead.creation'),
		statusChanged: webhookFor('lead.status.changed'),
		statusChangedToCancelled: webhookFor('lead.status.changed.to.cancelled'),
		statusChangedToLost: webhookFor('lead.status.changed.to.lost'),
		statusChangedToStandby: webhookFor('lead.status.changed.to.standby'),
		statusChangedToTodo: webhookFor('lead.status.changed.to.todo'),
		statusChangedToWon: webhookFor('lead.status.changed.to.won'),
		assigned: webhookFor('lead.assigned'),
		commented: webhookFor('lead.commented'),
		contentChanged: webhookFor('lead.content_has_changed'),
		deleted: webhookFor('lead.deleted'),
		manualTrigger: webhookFor('lead.manual.trigger'),
		stepChanged: webhookFor('lead.step.changed'),
		unassigned: webhookFor('lead.unassigned'),
	},
	account: {
		defaultFieldCreated: webhookFor('account.default_field.created'),
		defaultFieldDeleted: webhookFor('account.default_field.deleted'),
		defaultFieldUpdated: webhookFor('account.default_field.updated'),
		stepCreated: webhookFor('account.step.created'),
		stepDeleted: webhookFor('account.step.deleted'),
		stepUpdated: webhookFor('account.step.updated'),
		pipelineUpdated: webhookFor('account.step.pipeline.updated'),
	},
	clientFolders: { created: webhookFor('client_folder.created') },
	prospects: {
		created: webhookFor('prospect.created'),
		updated: webhookFor('prospect.updated'),
	},
	tasks: {
		statusChanged: webhookFor('task.status.changed'),
		statusChangedToDone: webhookFor('task.status.changed.to.done'),
		statusChangedToStandby: webhookFor('task.status.changed.to.standby'),
		statusChangedToTodo: webhookFor('task.status.changed.to.todo'),
	},
} as const;

export const nocrmWebhookSchemas = Object.fromEntries(
	(Object.keys(NOCRM_WEBHOOK_EVENTS) as WebhookPath[]).map((path) => [
		path,
		{
			description: `${DESCRIPTIONS[path]} noCRM event ${NOCRM_WEBHOOK_EVENTS[path]}.`,
			payload: NocrmWebhookDeliverySchema,
			response: NocrmWebhookEventSchema,
		},
	]),
) as Record<
	WebhookPath,
	{
		description: string;
		payload: typeof NocrmWebhookDeliverySchema;
		response: typeof NocrmWebhookEventSchema;
	}
>;
