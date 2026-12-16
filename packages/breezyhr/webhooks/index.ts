import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BreezyHRContext } from '../index';

export const breezyhrEvents = {
	candidateAdded: 'candidateAdded',
	candidateDeleted: 'candidateDeleted',
	candidateStatusUpdated: 'candidateStatusUpdated',
	positionAdded: 'companyPositionAdded',
	positionUpdated: 'companyPositionUpdated',
	positionDeleted: 'companyPositionDeleted',
	positionStateUpdated: 'companyPositionStateUpdated',
	notePosted: 'companyNotePosted',
	noteUpdated: 'companyNoteUpdated',
	noteDeleted: 'companyNoteDeleted',
} as const;

type Events = typeof breezyhrEvents;
type EventName = Events[keyof Events];

const signatureHeader = 'x-hook-signature';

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

const eventType = z.object({
	type: z.string(),
	object: z
		.object({
			company_id: z.string().optional(),
			company: z.object({ _id: z.string() }).optional(),
		})
		.optional(),
});

function schemaFor<T extends EventName>(type: T) {
	return z.looseObject({
		type: z.literal(type),
		_id: z.string().nullish(),
		object: z.record(z.string(), z.unknown()).nullish(),
		creation_date: z.string().nullish(),
	});
}

type Event<T extends EventName> = z.output<ReturnType<typeof schemaFor<T>>>;

export function matchBreezyHRWebhook(request: RawWebhookRequest) {
	const result = eventType.safeParse(decode(request.body));
	return (
		Boolean(header(request.headers, signatureHeader)) &&
		result.success &&
		Object.values(breezyhrEvents).some((type) => type === result.data.type)
	);
}

export function matchBreezyHRTenant(request: RawWebhookRequest) {
	const result = eventType.safeParse(decode(request.body));
	const object = result.success ? result.data.object : undefined;
	const company = object?.company_id ?? object?.company?._id;
	return company ? { linkType: 'company_id', externalId: company } : null;
}

function verify(request: WebhookRequest, secret: string) {
	const signature = header(request.headers, signatureHeader);
	if (
		!signature ||
		!secret ||
		request.rawBody === undefined ||
		!/^[a-f\d]{64}$/i.test(signature)
	)
		return false;
	const digest = createHmac('sha256', secret).update(request.rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'hex'));
}

function handlerFor<T extends EventName>(
	type: T,
): CorsairWebhook<BreezyHRContext, unknown, Event<T>> {
	let schema: ReturnType<typeof schemaFor<T>> | undefined;
	return {
		match: (request) =>
			Boolean(header(request.headers, signatureHeader)) &&
			eventType.safeParse(decode(request.body)).data?.type === type,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid BreezyHR signature',
				};
			}
			const event = (schema ??= schemaFor(type)).safeParse(
				decode(request.rawBody ?? request.payload),
			);
			return event.success
				? { success: true, data: event.data }
				: { success: false, statusCode: 400, error: 'Invalid BreezyHR event' };
		},
	};
}

export const breezyhrWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(breezyhrEvents).map(([name, type]) => [
			name,
			handlerFor(type),
		]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			BreezyHRContext,
			unknown,
			Event<Events[K]>
		>;
	},
};

export const breezyhrWebhookSchemas = Object.fromEntries(
	Object.entries(breezyhrEvents).map(([name, type]) => [
		`events.${name}`,
		{
			description: `BreezyHR webhook for ${type}.`,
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
