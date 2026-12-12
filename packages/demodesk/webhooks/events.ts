import { z } from 'zod';
import { event } from './verify';

// Preserve identifiers and timing metadata without forwarding customer content.
const meetingAttributes = z.object({
	startDate: z.iso.datetime({ offset: true }).nullish().catch(undefined),
	endDate: z.iso.datetime({ offset: true }).nullish().catch(undefined),
	duration: z.number().nullish().catch(undefined),
});
const recordingAttributes = z.object({
	demoId: z.number().nullish().catch(undefined),
	// The recording token identifies a resource. Its API lookup still needs a Bearer key.
	token: z.string().min(1).nullish().catch(undefined),
});

function demodeskEvent<
	T extends string,
	R extends 'demos' | 'recordings',
	A extends z.ZodType,
>(action: T, resourceType: R, attributes: A) {
	return event(
		action,
		z.object({
			meta: z.object({
				event: z.object({
					action: z.literal(action),
					apiVersion: z
						.string()
						.regex(/^v\d+$/)
						.nullish()
						.catch(undefined),
					createdAt: z.iso
						.datetime({ offset: true })
						.nullish()
						.catch(undefined),
				}),
			}),
			data: z.object({
				id: z.string(),
				type: z.literal(resourceType),
				attributes,
			}),
		}),
	);
}

function meetingEvent<T extends string>(action: T) {
	return demodeskEvent(action, 'demos', meetingAttributes);
}

const events = {
	meetingScheduled: meetingEvent('demo.scheduled'),
	meetingRescheduled: meetingEvent('demo.rescheduled'),
	meetingHandedOver: meetingEvent('demo.handovered'),
	meetingCanceled: meetingEvent('demo.canceled'),
	meetingStarted: meetingEvent('demo.started'),
	meetingEnded: meetingEvent('demo.ended'),
	meetingCallNoteUpdated: meetingEvent('demo.call_note_updated'),
	meetingEventResponseUpdated: meetingEvent('demo.event_response_updated'),
	recordingUploaded: demodeskEvent(
		'recording.uploaded',
		'recordings',
		recordingAttributes,
	),
	recordingTranscriptionPostprocessed: demodeskEvent(
		'recording.transcription_postprocessed',
		'recordings',
		recordingAttributes,
	),
};
export const webhooks = {
	events: {
		meetingScheduled: events.meetingScheduled.handler,
		meetingRescheduled: events.meetingRescheduled.handler,
		meetingHandedOver: events.meetingHandedOver.handler,
		meetingCanceled: events.meetingCanceled.handler,
		meetingStarted: events.meetingStarted.handler,
		meetingEnded: events.meetingEnded.handler,
		meetingCallNoteUpdated: events.meetingCallNoteUpdated.handler,
		meetingEventResponseUpdated: events.meetingEventResponseUpdated.handler,
		recordingUploaded: events.recordingUploaded.handler,
		recordingTranscriptionPostprocessed:
			events.recordingTranscriptionPostprocessed.handler,
	},
};
export const webhookSchemas = {
	'events.meetingScheduled': { response: events.meetingScheduled.schema },
	'events.meetingRescheduled': { response: events.meetingRescheduled.schema },
	'events.meetingHandedOver': { response: events.meetingHandedOver.schema },
	'events.meetingCanceled': { response: events.meetingCanceled.schema },
	'events.meetingStarted': { response: events.meetingStarted.schema },
	'events.meetingEnded': { response: events.meetingEnded.schema },
	'events.meetingCallNoteUpdated': {
		response: events.meetingCallNoteUpdated.schema,
	},
	'events.meetingEventResponseUpdated': {
		response: events.meetingEventResponseUpdated.schema,
	},
	'events.recordingUploaded': { response: events.recordingUploaded.schema },
	'events.recordingTranscriptionPostprocessed': {
		response: events.recordingTranscriptionPostprocessed.schema,
	},
};
