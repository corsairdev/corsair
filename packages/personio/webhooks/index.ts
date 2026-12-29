import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { PersonioContext } from '../index';

export const personioEvents = {
	absencePeriodCreated: 'absence-period.created',
	absencePeriodDeleted: 'absence-period.deleted',
	absencePeriodUpdatedStatus: 'absence-period.updated.status',
	absencePeriodUpdatedTimerange: 'absence-period.updated.timerange',
	attendancePeriodCreated: 'attendance-period.created',
	attendancePeriodDeleted: 'attendance-period.deleted',
	attendancePeriodUpdated: 'attendance-period.updated',
	documentCreated: 'document.created',
	documentDeleted: 'document.deleted',
	documentSigned: 'document.signed',
	documentUpdated: 'document.updated',
	employmentCreated: 'employment.created',
	employmentDeleted: 'employment.deleted',
	employmentStarted: 'employment.started',
	employmentTerminated: 'employment.terminated',
	employmentUpdated: 'employment.updated',
	employmentUpdatedCostCenters: 'employment.updated.cost-centers',
	personCreated: 'person.created',
	personDeleted: 'person.deleted',
	personUpdated: 'person.updated',
} as const;

type Events = typeof personioEvents;
type EventName = Events[keyof Events];

function header(headers: RawWebhookRequest['headers'], key: string) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === key && typeof value === 'string') return value;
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

const signingHeader = 'x-personio-webhook-signature';
const timestampHeader = 'x-personio-webhook-timestamp';
const typeSchema = z.object({
	event_name: z.string(),
	company_id: z.string().nullish(),
});
const pingSchema = z.object({ event: z.literal('ping') });

function schemaFor<T extends EventName>(eventName: T) {
	return z.looseObject({
		event_name: z.literal(eventName),
		company_id: z.string().nullish(),
		occurred_at: z.string().nullish(),
		payload: z.record(z.string(), z.unknown()).nullish(),
	});
}

type Event<T extends EventName> = z.output<ReturnType<typeof schemaFor<T>>>;

export function matchPersonioWebhook(request: RawWebhookRequest) {
	if (!header(request.headers, signingHeader)) return false;
	const parsed = decode(request.body);
	if (pingSchema.safeParse(parsed).success) return true;
	const result = typeSchema.safeParse(parsed);
	return (
		result.success &&
		Object.values(personioEvents).some(
			(name) => name === result.data.event_name,
		)
	);
}

export function matchPersonioTenant(request: RawWebhookRequest) {
	const result = typeSchema.safeParse(decode(request.body));
	const companyId = result.success ? result.data.company_id : undefined;
	return companyId ? { linkType: 'company_id', externalId: companyId } : null;
}

export function verifyPersonioWebhook(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
) {
	const signature = header(request.headers, signingHeader);
	const timestamp = header(request.headers, timestampHeader);
	if (
		!signature ||
		!timestamp ||
		!secret ||
		request.rawBody === undefined ||
		!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(timestamp)
	)
		return false;
	const time = Date.parse(timestamp);
	if (!Number.isFinite(time) || Math.abs(now - time) > 300_000) return false;
	const digest = createHmac('sha256', secret)
		.update(timestamp)
		.update('.')
		.update(request.rawBody)
		.digest();
	return signature.split(',').some((entry) => {
		const hex = entry.trim();
		return (
			/^[a-f0-9]{64}$/.test(hex) &&
			timingSafeEqual(digest, Buffer.from(hex, 'hex'))
		);
	});
}

function handlerFor<T extends EventName>(
	type: T,
): CorsairWebhook<PersonioContext, unknown, Event<T>> {
	let schema: ReturnType<typeof schemaFor<T>> | undefined;
	return {
		match: (request) =>
			Boolean(header(request.headers, signingHeader)) &&
			typeSchema.safeParse(decode(request.body)).data?.event_name === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyPersonioWebhook(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Personio signature',
				};
			}
			const event = (schema ??= schemaFor(type)).safeParse(
				decode(request.rawBody ?? request.payload),
			);
			return event.success
				? { success: true, data: event.data }
				: { success: false, statusCode: 400, error: 'Invalid Personio event' };
		},
	};
}

const ping: CorsairWebhook<PersonioContext, unknown, undefined> = {
	match: (request) =>
		Boolean(header(request.headers, signingHeader)) &&
		pingSchema.safeParse(decode(request.body)).success,
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyPersonioWebhook(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Personio signature',
			};
		}
		return pingSchema.safeParse(decode(request.rawBody ?? request.payload))
			.success
			? { success: true, statusCode: 200 }
			: { success: false, statusCode: 400, error: 'Invalid Personio ping' };
	},
};

export const personioWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(personioEvents).map(([name, type]) => [
			name,
			handlerFor(type),
		]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			PersonioContext,
			unknown,
			Event<Events[K]>
		>;
	},
	registration: { ping },
};

const eventSchemas = Object.fromEntries(
	Object.entries(personioEvents).map(([name, type]) => [
		`events.${name}`,
		{
			description: `Personio webhook for ${type}.`,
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

export const personioWebhookSchemas = {
	...eventSchemas,
	'registration.ping': {
		description: 'Acknowledge Personio’s registration ping.',
		get payload() {
			return z.undefined();
		},
	},
};
