import { z } from 'zod';

export const CalBooking = z
	.object({
		id: z.number().optional(),
		bookingId: z.number().optional(),
		webhookUpdatedAt: z.string().optional(),
		// Seat events each list one attendee, so the roster has its own clocks:
		// the last full list, and the last change to each email.
		rosterUpdatedAt: z.string().optional(),
		attendeeUpdatedAt: z.record(z.string(), z.string()).optional(),
		uid: z.string(),
		title: z.string().optional(),
		description: z.string().nullable().optional(),
		status: z.string().optional(),
		start: z.string().optional(),
		startTime: z.string().optional(),
		end: z.string().optional(),
		endTime: z.string().optional(),
		duration: z.number().optional(),
		length: z.number().optional(),
		eventTypeId: z.number().optional(),
		meetingUrl: z.string().nullable().optional(),
		location: z.string().nullable().optional(),
		createdAt: z.string().nullable().optional(),
		updatedAt: z.string().nullable().optional(),
		cancellationReason: z.string().nullable().optional(),
		reschedulingReason: z.string().nullable().optional(),
		rescheduledFromUid: z.string().nullish(),
		rescheduledToUid: z.string().nullish(),
		attendees: z
			.array(
				z
					.object({
						name: z.string().optional(),
						email: z.string(),
						timeZone: z.string().optional(),
					})
					.loose(),
			)
			.optional(),
		hosts: z
			.array(
				z
					.object({
						id: z.number(),
						name: z.string(),
						email: z.string().optional(),
						timeZone: z.string().optional(),
					})
					.loose(),
			)
			.optional(),
		// Custom metadata fields that can contain arbitrary data from Cal.com
		metadata: z.record(z.string(), z.unknown()).nullable().optional(),
	})
	.loose();

export type CalBooking = z.infer<typeof CalBooking>;

const id = z.union([z.string(), z.number()]);
const record = z.object({
	id: id.optional(),
	uid: z.string().optional(),
	uuid: z.string().optional(),
	name: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});

export const CalEventType = record.extend({
	slug: z.string().optional(),
	title: z.string().optional(),
	lengthInMinutes: z.number().optional(),
	teamId: id.nullish(),
	hidden: z.boolean().optional(),
});

export const CalSchedule = record.extend({
	timeZone: z.string().optional(),
	isDefault: z.boolean().optional(),
	availability: z
		.array(
			z.object({
				days: z.array(z.string()).optional(),
				startTime: z.string().optional(),
				endTime: z.string().optional(),
			}),
		)
		.optional(),
});

export const CalWebhookSubscription = record.extend({
	subscriberUrl: z.string().optional(),
	active: z.boolean().optional(),
	triggers: z.array(z.string()).optional(),
	version: z.string().optional(),
	eventTypeScope: z.string().optional(),
});

export const CalTeam = record.extend({
	slug: z.string().nullish(),
	parentId: id.nullish(),
});

export const CalContact = record.extend({
	email: z.string().optional(),
});

export const CalEvent = record.extend({
	title: z.string().optional(),
	slug: z.string().nullish(),
	status: z.string().optional(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
});

export const CalWorkflow = record.extend({
	active: z.boolean().optional(),
	trigger: z.string().optional(),
});

export const CalRoutingForm = record.extend({
	description: z.string().nullish(),
});

export const CalOutOfOffice = record.extend({
	start: z.string().optional(),
	end: z.string().optional(),
	timeZone: z.string().optional(),
});

export const CalEventTypeSequence = record.extend({
	slug: z.string().optional(),
	title: z.string().optional(),
});
