import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AvomaContext } from '../index';

export const avomaEvents = {
	notesReady: 'AINOTE',
	meetingBooked: 'MEETING_BOOKED_VIA_SCHEDULER',
	meetingCanceled: 'MEETING_BOOKED_VIA_SCHEDULER_CANCELED',
	meetingRescheduled: 'MEETING_BOOKED_VIA_SCHEDULER_RESCHEDULED',
} as const;
type Events = typeof avomaEvents;
type EventType = Events[keyof Events];
const supported = new Set<string>(Object.values(avomaEvents));
const routing = z.object({ event_type: z.string() });

function header(headers: RawWebhookRequest['headers'], key: string) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === key && typeof value === 'string') return value;
	}
}

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value) as unknown;
	} catch {
		return undefined;
	}
}

function schemaFor<T extends EventType>(event: T) {
	return z.looseObject({
		event_type: z.literal(event),
		event_label: z.string().nullish(),
		uuid: z.string().nullish(),
		meeting_uuid: z.string().nullish(),
		subject: z.string().nullish(),
	});
}

type Event<T extends EventType> = z.output<ReturnType<typeof schemaFor<T>>>;

export function matchAvomaWebhook(request: RawWebhookRequest) {
	const data = routing.safeParse(decode(request.body)).data;
	return Boolean(
		data &&
			supported.has(data.event_type) &&
			header(request.headers, 'x-avoma-signature'),
	);
}

export function matchAvomaTenant(request: RawWebhookRequest) {
	if (!matchAvomaWebhook(request)) return null;
	const organizationId = header(
		request.headers,
		'x-avoma-organization-id',
	)?.trim();
	return organizationId
		? { linkType: 'organization_id', externalId: organizationId }
		: null;
}

function verify(body: string, secret: string, signature: string) {
	if (!secret || !/^[a-f0-9]{64}$/i.test(signature)) return false;
	const expected = createHmac('sha256', secret).update(body).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

const sensitive =
	/^(?:audio_url|video_url|recording(?:_uuid|_url)?|transcript(?:ion)?_(?:uuid|text|vtt_url|url)|transcript(?:ion)?)$/i;

function withoutRecordingData(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(withoutRecordingData);
	if (value && typeof value === 'object')
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !sensitive.test(key))
				.map(([key, item]) => [key, withoutRecordingData(item)]),
		);
	return value;
}

function on<T extends EventType>(
	event: T,
): CorsairWebhook<AvomaContext, unknown, Event<T>> {
	const schema = schemaFor(event);
	return {
		match: (request) =>
			routing.safeParse(decode(request.body)).data?.event_type === event,
		handler: async (ctx, request) => {
			const signed = header(request.headers, 'x-avoma-signature');
			if (
				request.hubVerified !== true &&
				(!request.rawBody ||
					!signed ||
					!verify(request.rawBody, ctx.key, signed))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Avoma signature',
				};
			}
			const parsed = schema.safeParse(
				decode(request.rawBody ?? request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Avoma webhook event',
				};
			return {
				success: true,
				statusCode: 200,
				data: withoutRecordingData(parsed.data) as Event<T>,
			};
		},
	};
}

export const avomaWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(avomaEvents).map(([name, event]) => [name, on(event)]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			AvomaContext,
			unknown,
			Event<Events[K]>
		>;
	},
};
export const avomaWebhookSchemas = Object.fromEntries(
	Object.entries(avomaEvents).map(([name, event]) => [
		`events.${name}`,
		{
			description: `Avoma webhook for ${event}.`,
			get payload() {
				return schemaFor(event);
			},
		},
	]),
) as unknown as {
	[K in keyof Events as `events.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Events[K]>>;
	};
};
