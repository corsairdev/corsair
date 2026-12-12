import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { SavvycalContext } from '../index';
import { maskSavvycalOutput } from '../privacy';

const payload = z.object({
	id: z.string().min(1),
	occurred_at: z.string(),
	payload: z.looseObject({}),
	type: z.string(),
	version: z.string(),
});
const credential = z.object({
	webhookId: z.string(),
	secret: z.string().min(1),
});

function parse(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (matches.length !== 1) return undefined;
	const value = matches[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

const signatureHeader = 'x-savvycal-signature';
const webhookIdHeader = 'x-savvycal-webhook-id';

/** SavvyCal signs the raw HTTP body using HMAC SHA-256. */
export function verifySavvycalSignature(
	headers: RawWebhookRequest['headers'],
	body: string,
	secret: string,
): boolean {
	const signature = header(headers, signatureHeader);
	const match = signature && /^sha256=([a-f0-9]{64})$/i.exec(signature);
	if (!match || !match[1] || !secret) return false;
	const expected = createHmac('sha256', secret).update(body).digest();
	return timingSafeEqual(expected, Buffer.from(match[1], 'hex'));
}

export function matchSavvycalTenant(request: RawWebhookRequest) {
	const id = header(request.headers, webhookIdHeader);
	return id ? { linkType: 'webhook_id', externalId: id } : null;
}

function event<const Type extends string>(type: Type, description: string) {
	const schema = payload.extend({ type: z.literal(type) });
	const webhook: CorsairWebhook<
		SavvycalContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) => schema.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			const parsed = schema.safeParse(
				parse(request.rawBody ?? request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid SavvyCal webhook payload',
				};
			if (request.hubVerified !== true) {
				const stored = credential.safeParse(parse(ctx.key));
				if (
					!stored.success ||
					stored.data.webhookId !== header(request.headers, webhookIdHeader) ||
					request.rawBody === undefined ||
					!verifySavvycalSignature(
						request.headers,
						request.rawBody,
						stored.data.secret,
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid SavvyCal signature or webhook subscription',
					};
				}
			}
			return {
				success: true,
				data: maskSavvycalOutput(parsed.data) as z.output<typeof schema>,
			};
		},
	};
	return { webhook, schema: { payload: schema, description } };
}

const events = {
	approved: event(
		'event.approved',
		'Emitted when an event scheduled (with approval required) is approved by the organizer.',
	),
	attendeeAdded: event(
		'event.attendee.added',
		'Emitted when someone joins an event.',
	),
	attendeeCanceled: event(
		'event.attendee.canceled',
		'Emitted when someone cancels their attendance for an event.',
	),
	attendeeRescheduled: event(
		'event.attendee.rescheduled',
		'Emitted when someone reschedules their attendance for an event.',
	),
	canceled: event('event.canceled', 'Emitted when an event is canceled.'),
	changed: event(
		'event.changed',
		'Emitted any time an event is updated, providing details about the change.',
	),
	checkoutCompleted: event(
		'event.checkout.completed',
		'Emitted when someone books a paid event, after successful checkout.',
	),
	checkoutExpired: event(
		'event.checkout.expired',
		'Emitted when someone books a paid event, without paying and checkout expires.',
	),
	checkoutPending: event(
		'event.checkout.pending',
		'Emitted when someone books a paid event, but is still pending checkout.',
	),
	created: event(
		'event.created',
		'Emitted when someone schedules a new event (or when approval is granted by the organizer on an event that requires approval).',
	),
	declined: event(
		'event.declined',
		'Emitted when an event scheduled (with approval required) is declined.',
	),
	requested: event(
		'event.requested',
		'Emitted when someone requests a new event (with approval required).',
	),
	rescheduled: event(
		'event.rescheduled',
		'Emitted when an event is rescheduled.',
	),
};

const polls = {
	responseCreated: event(
		'poll.response.created',
		'Emitted when someone creates a new poll response.',
	),
	responseUpdated: event(
		'poll.response.updated',
		'Emitted when someone updates a poll response.',
	),
};

const workflows = {
	actionTriggered: event(
		'workflow.action.triggered',
		'Emitted when a workflow action is triggered.',
	),
};

export const savvycalWebhooks = {
	events: {
		approved: events.approved.webhook,
		attendeeAdded: events.attendeeAdded.webhook,
		attendeeCanceled: events.attendeeCanceled.webhook,
		attendeeRescheduled: events.attendeeRescheduled.webhook,
		canceled: events.canceled.webhook,
		changed: events.changed.webhook,
		checkoutCompleted: events.checkoutCompleted.webhook,
		checkoutExpired: events.checkoutExpired.webhook,
		checkoutPending: events.checkoutPending.webhook,
		created: events.created.webhook,
		declined: events.declined.webhook,
		requested: events.requested.webhook,
		rescheduled: events.rescheduled.webhook,
	},
	polls: {
		responseCreated: polls.responseCreated.webhook,
		responseUpdated: polls.responseUpdated.webhook,
	},
	workflows: { actionTriggered: workflows.actionTriggered.webhook },
};

export const savvycalWebhookSchemas = {
	'events.approved': events.approved.schema,
	'events.attendeeAdded': events.attendeeAdded.schema,
	'events.attendeeCanceled': events.attendeeCanceled.schema,
	'events.attendeeRescheduled': events.attendeeRescheduled.schema,
	'events.canceled': events.canceled.schema,
	'events.changed': events.changed.schema,
	'events.checkoutCompleted': events.checkoutCompleted.schema,
	'events.checkoutExpired': events.checkoutExpired.schema,
	'events.checkoutPending': events.checkoutPending.schema,
	'events.created': events.created.schema,
	'events.declined': events.declined.schema,
	'events.requested': events.requested.schema,
	'events.rescheduled': events.rescheduled.schema,
	'polls.responseCreated': polls.responseCreated.schema,
	'polls.responseUpdated': polls.responseUpdated.schema,
	'workflows.actionTriggered': workflows.actionTriggered.schema,
};

export function matchSavvycalWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(
			header(request.headers, signatureHeader) &&
				header(request.headers, webhookIdHeader),
		) &&
		Object.values(savvycalWebhooks).some((group) =>
			Object.values(group).some((entry) => entry.match(request)),
		)
	);
}
