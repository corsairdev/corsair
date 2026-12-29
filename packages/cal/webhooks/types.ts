import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhookMatcher,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { asRecord } from 'corsair/core';
import { z } from 'zod';
import { fromOpenApi } from '../endpoints/openapi-schema';
import { webhookExamples } from './example-schemas';
import type { CalWebhookTrigger } from './triggers';

const personSchema = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	timeZone: z.string().nullish(),
	language: z.looseObject({ locale: z.string().nullish() }).nullish(),
	locale: z.string().nullish(),
	absent: z.boolean().nullish(),
	noShow: z.boolean().nullish(),
});

const bookingFields = z.looseObject({
	id: z.number().nullish(),
	bookingId: z.number().nullish(),
	uid: z.string(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	length: z.number().nullish(),
	eventTypeId: z.number().nullish(),
	userId: z.union([z.string(), z.number()]).nullish(),
	organizationId: z.union([z.string(), z.number()]).nullish(),
	platformOAuthClientId: z.string().nullish(),
	meetingUrl: z.string().nullish(),
	location: z.string().nullish(),
	cancellationReason: z.string().nullish(),
	reschedulingReason: z.string().nullish(),
	rescheduledFromUid: z.string().nullish(),
	organizer: personSchema.nullish(),
	attendees: z.array(personSchema).nullish(),
	hosts: z.array(personSchema).nullish(),
	metadata: z.record(z.string(), z.unknown()).nullish(),
	attendeeIcsContent: z.string().nullish(),
	organizerIcsContent: z.string().nullish(),
});

function exampleFields(trigger: CalWebhookTrigger) {
	const fields = webhookExamples[trigger]?.().properties ?? {};
	return Object.fromEntries(
		Object.entries(fields).map(([field, schema]) => [
			field,
			fromOpenApi(schema, 'output').nullish(),
		]),
	);
}

function nestedBooking<const T extends CalWebhookTrigger>(triggerEvent: T) {
	return z.looseObject({
		triggerEvent: z.literal(triggerEvent),
		createdAt: z.string(),
		payload: bookingFields,
	});
}

function flatMeeting<const T extends 'MEETING_STARTED' | 'MEETING_ENDED'>(
	triggerEvent: T,
) {
	return bookingFields.extend({
		triggerEvent: z.literal(triggerEvent),
		createdAt: z.string(),
		updatedAt: z.string().nullish(),
		user: personSchema.nullish(),
		paid: z.boolean().nullish(),
	});
}

export const BookingCreatedEventSchema = nestedBooking('BOOKING_CREATED');
export const BookingCancelledEventSchema = nestedBooking('BOOKING_CANCELLED');
export const BookingRescheduledEventSchema = nestedBooking(
	'BOOKING_RESCHEDULED',
);
export const MeetingStartedEventSchema = flatMeeting('MEETING_STARTED');
export const MeetingEndedEventSchema = z.union([
	flatMeeting('MEETING_ENDED'),
	nestedBooking('MEETING_ENDED'),
]);
export const PingEventSchema = z.looseObject({
	triggerEvent: z.literal('PING'),
	createdAt: z.string().optional(),
	payload: z.record(z.string(), z.unknown()).optional(),
});

export type BookingCreatedEvent = z.infer<typeof BookingCreatedEventSchema>;
export type BookingCancelledEvent = z.infer<typeof BookingCancelledEventSchema>;
export type BookingRescheduledEvent = z.infer<
	typeof BookingRescheduledEventSchema
>;
export type MeetingStartedEvent = z.infer<typeof MeetingStartedEventSchema>;
export type MeetingEndedEvent = z.infer<typeof MeetingEndedEventSchema>;
export type PingEvent = z.infer<typeof PingEventSchema>;

export interface CalWebhookPayload {
	triggerEvent: string;
	createdAt: string;
	payload: {
		uid: string;
		[key: string]: unknown;
	};
}

const registration = z.looseObject({
	eventId: z.string(),
	platformOAuthClientId: z.string().nullish(),
	calEvent: z.looseObject({
		uid: z.string(),
		occurrenceId: z.string().nullish(),
		eventTypeId: z.number().nullish(),
		title: z.string().nullish(),
		slug: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		timeZone: z.string().nullish(),
		organizer: personSchema.nullish(),
		teamId: z.number().nullish(),
	}),
	registration: z.looseObject({
		uid: z.string(),
		status: z.enum([
			'PENDING_APPROVAL',
			'WAITLISTED',
			'PENDING_PAYMENT',
			'PENDING_CONFIRMATION',
			'OFFER_EXPIRED',
			'CONFIRMED',
			'DECLINED',
			'CANCELLED',
			'RESERVED',
		]),
		previousStatus: z.string().nullish(),
		rsvpResponse: z.enum(['YES', 'NO', 'MAYBE']).nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		phoneNumber: z.string().nullish(),
		responses: z.record(z.string(), z.unknown()).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
});

const calendarRejectionFields = z.looseObject({
	booking: z
		.looseObject({ uid: z.string().nullish(), id: z.number().nullish() })
		.nullish(),
	calendarEvent: z
		.looseObject({ id: z.string().nullish(), status: z.string().nullish() })
		.nullish(),
	declinedAttendee: personSchema.nullish(),
});
const calendarRejectionEnvelope = z.looseObject({
	triggerEvent: z.literal('CALENDAR_ENTRY_REJECTED'),
	createdAt: z.string(),
});
const CalendarEntryRejectedEventSchema = z.union([
	calendarRejectionEnvelope.extend({ payload: calendarRejectionFields }),
	calendarRejectionEnvelope.extend({
		...calendarRejectionFields.shape,
		payload: z.undefined().optional(),
	}),
]);

type LegacyWebhookEvents = {
	CALENDAR_ENTRY_REJECTED: z.infer<typeof CalendarEntryRejectedEventSchema>;
	BOOKING_CREATED: BookingCreatedEvent;
	BOOKING_CANCELLED: BookingCancelledEvent;
	BOOKING_RESCHEDULED: BookingRescheduledEvent;
	MEETING_STARTED: MeetingStartedEvent;
	MEETING_ENDED: MeetingEndedEvent;
	PING: PingEvent;
};

const legacySchemas = {
	CALENDAR_ENTRY_REJECTED: CalendarEntryRejectedEventSchema,
	BOOKING_CREATED: BookingCreatedEventSchema,
	BOOKING_CANCELLED: BookingCancelledEventSchema,
	BOOKING_RESCHEDULED: BookingRescheduledEventSchema,
	MEETING_STARTED: MeetingStartedEventSchema,
	MEETING_ENDED: MeetingEndedEventSchema,
	PING: PingEventSchema,
};

export type CalWebhookEvent<T extends CalWebhookTrigger> =
	T extends keyof LegacyWebhookEvents
		? LegacyWebhookEvents[T]
		: T extends `CAL_EVENT_REGISTRATION_${string}`
			? {
					triggerEvent: T;
					createdAt: string;
					payload: z.infer<typeof registration>;
				}
			: {
					triggerEvent: T;
					createdAt: string;
					payload: Record<string, unknown>;
				};

type CamelTrigger<Trigger extends string> =
	Trigger extends `${infer First}_${infer Rest}`
		? `${Lowercase<First>}${Capitalize<CamelTrigger<Rest>>}`
		: Lowercase<Trigger>;

export type CalWebhookOutputs = {
	[T in CalWebhookTrigger as CamelTrigger<T>]: CalWebhookEvent<T>;
};

const schemas = new Map<CalWebhookTrigger, z.ZodType>();

export function calWebhookSchema<T extends CalWebhookTrigger>(
	trigger: T,
): z.ZodType<CalWebhookEvent<T>> {
	let result = schemas.get(trigger);
	if (!result) {
		if (
			trigger === 'BOOKING_CREATED' ||
			trigger === 'BOOKING_CANCELLED' ||
			trigger === 'BOOKING_RESCHEDULED'
		) {
			result = nestedBooking(trigger).extend({
				payload: z.looseObject({
					...exampleFields(trigger),
					...bookingFields.shape,
				}),
			});
		} else if (trigger === 'MEETING_STARTED' || trigger === 'MEETING_ENDED') {
			const flat = z.looseObject({
				...exampleFields(trigger),
				...flatMeeting(trigger).shape,
			});
			result =
				trigger === 'MEETING_ENDED'
					? z.union([flat, nestedBooking(trigger)])
					: flat;
		} else if (Object.hasOwn(legacySchemas, trigger)) {
			result = legacySchemas[trigger as keyof typeof legacySchemas];
		} else {
			const example = webhookExamples[trigger]?.();
			const payload = trigger.startsWith('CAL_EVENT_REGISTRATION_')
				? registration
				: example
					? fromOpenApi(example, 'output')
					: z.looseObject({});
			result = z.looseObject({
				triggerEvent: z.literal(trigger),
				createdAt: z.string(),
				payload,
			});
		}
		schemas.set(trigger, result);
	}
	return result as z.ZodType<CalWebhookEvent<T>>;
}

export function parseCalWebhookBody(
	body: unknown,
): Record<string, unknown> | null {
	try {
		return asRecord(typeof body === 'string' ? JSON.parse(body) : body);
	} catch {
		return null;
	}
}

export function createCalMatch(triggerEvent: string): CorsairWebhookMatcher {
	return (request: RawWebhookRequest) =>
		parseCalWebhookBody(request.body)?.triggerEvent === triggerEvent;
}

export function signatureHeader(
	headers: RawWebhookRequest['headers'],
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-cal-signature-256',
	)?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

export function verifyCalWebhookSignature(
	request: WebhookRequest,
	secret?: string,
): { valid: boolean; error?: string } {
	// The Hub checked the signature, and core passes no secret for these.
	if (request.hubVerified === true) return { valid: true };
	if (!secret) return { valid: false, error: 'No secret provided' };
	if (!request.rawBody)
		return {
			valid: false,
			error: 'Missing raw body for signature verification',
		};
	const signature = signatureHeader(request.headers);
	if (!signature)
		return { valid: false, error: 'Missing x-cal-signature-256 header' };
	if (!/^[0-9a-f]{64}$/i.test(signature))
		return { valid: false, error: 'Invalid signature' };
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	const valid = timingSafeEqual(expected, Buffer.from(signature, 'hex'));
	return valid ? { valid } : { valid, error: 'Invalid signature' };
}
