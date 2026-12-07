import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { HiBobContext } from '../index';

export const bobEvents = {
	documentsESignCompleted: 'documents.eSign.completed',
	employeeAccessRevokedImmediately: 'employee.access.revoked.immediately',
	employeeActivated: 'employee.activated',
	employeeCreated: 'employee.created',
	employeeDeleted: 'employee.deleted',
	employeeInactivated: 'employee.inactivated',
	employeeJoined: 'employee.joined',
	employeeLeft: 'employee.left',
	employeeTemporaryLeave: 'employee.temporaryLeave',
	employeeUpdated: 'employee.updated',
	tableEntryCreated: 'table.entry.created',
	tableEntryUpdated: 'table.entry.updated',
	timeoffRequestApproved: 'timeoff.request.approved',
	timeoffRequestCancelled: 'timeoff.request.cancelled',
	timeoffRequestDeclined: 'timeoff.request.declined',
	timeoffRequestDeleted: 'timeoff.request.deleted',
	timeoffRequestImported: 'timeoff.request.imported',
	timeoffRequestRequested: 'timeoff.request.requested',
	timeoffRequestSetEndDate: 'timeoff.request.setEndDate',
	timeoffRequestUpdated: 'timeoff.request.updated',
	taskAssign: 'todo.assign',
	taskChangedStatus: 'todo.changedStatus',
	positionBudgetCreated: 'workforcePlanning.positionBudget.created',
	positionBudgetUpdated: 'workforcePlanning.positionBudget.updated',
	positionCreated: 'workforcePlanning.position.created',
	positionOpeningCreated: 'workforcePlanning.positionOpening.created',
	positionOpeningDeleted: 'workforcePlanning.positionOpening.deleted',
	positionOpeningUpdated: 'workforcePlanning.positionOpening.updated',
	positionUpdated: 'workforcePlanning.position.updated',
} as const;

type Events = typeof bobEvents;
type EventName = Events[keyof Events];

function header(headers: RawWebhookRequest['headers']) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === 'bob-signature' && typeof value === 'string')
			return value;
	}
}

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return value;
	}
}

const eventType = z.object({
	type: z.string(),
	companyId: z.union([z.string(), z.number()]).nullish(),
});
const pingBody = z.object({ text: z.literal('Ping test') });

function isPing(raw: unknown) {
	const body = decode(raw);
	return body === 'Ping test' || pingBody.safeParse(body).success;
}

function schemaFor<T extends EventName>(type: T) {
	return z.looseObject({
		type: z.literal(type),
		version: z.string().nullish(),
		companyId: z.union([z.string(), z.number()]).nullish(),
		triggeredBy: z.string().nullish(),
		triggeredAt: z.string().nullish(),
		data: z.record(z.string(), z.unknown()).nullish(),
	});
}

type Event<T extends EventName> = z.output<ReturnType<typeof schemaFor<T>>>;

export function matchHiBobWebhook(request: RawWebhookRequest) {
	if (isPing(request.body)) return true;
	const result = eventType.safeParse(decode(request.body));
	return (
		Boolean(header(request.headers)) &&
		result.success &&
		Object.values(bobEvents).some((type) => type === result.data.type)
	);
}

export function matchHiBobTenant(request: RawWebhookRequest) {
	const result = eventType.safeParse(decode(request.body));
	const companyId = result.success ? result.data.companyId : undefined;
	return companyId == null
		? null
		: { linkType: 'company_id', externalId: String(companyId) };
}

function verify(request: WebhookRequest, secret: string) {
	const signature = header(request.headers);
	if (
		!signature ||
		!secret ||
		request.rawBody === undefined ||
		!/^[A-Za-z0-9+/]{86}==$/.test(signature)
	) {
		return false;
	}
	const digest = createHmac('sha512', secret).update(request.rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'base64'));
}

function handlerFor<T extends EventName>(
	type: T,
): CorsairWebhook<HiBobContext, unknown, Event<T>> {
	let schema: ReturnType<typeof schemaFor<T>> | undefined;
	return {
		match: (request) =>
			Boolean(header(request.headers)) &&
			eventType.safeParse(decode(request.body)).data?.type === type,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Bob signature',
				};
			}
			const event = (schema ??= schemaFor(type)).safeParse(
				decode(request.rawBody ?? request.payload),
			);
			return event.success
				? { success: true, data: event.data }
				: { success: false, statusCode: 400, error: 'Invalid Bob event' };
		},
	};
}

const ping: CorsairWebhook<HiBobContext, unknown, undefined> = {
	match: (request) => isPing(request.body),
	handler: async (_ctx, request) =>
		isPing(request.rawBody ?? request.payload)
			? { success: true, statusCode: 200 }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Bob registration ping',
				},
};

export const hibobWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(bobEvents).map(([name, type]) => [name, handlerFor(type)]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			HiBobContext,
			unknown,
			Event<Events[K]>
		>;
	},
	registration: { ping },
};

const eventSchemas = Object.fromEntries(
	Object.entries(bobEvents).map(([name, type]) => [
		`events.${name}`,
		{
			description: `Bob webhook for ${type}.`,
			get payload() {
				return schemaFor(type);
			},
		},
	]),
) as unknown as {
	[K in keyof Events as `events.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Events[K]>>;
	};
};

export const hibobWebhookSchemas = {
	...eventSchemas,
	'registration.ping': {
		description: 'Acknowledge Bob’s registration ping.',
		get payload() {
			return z.undefined();
		},
	},
};
