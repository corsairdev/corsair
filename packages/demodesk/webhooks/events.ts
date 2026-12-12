import { z } from 'zod';
import { event } from './verify';

// Preserve identifiers and timing metadata without forwarding customer content.
function demodeskEvent<T extends string, R extends 'demos' | 'recordings'>(
	action: T,
	resourceType: R,
) {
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
				attributes: z.object({
					demoId: z.number().nullish().catch(undefined),
					startDate: z.iso
						.datetime({ offset: true })
						.nullish()
						.catch(undefined),
					endDate: z.iso.datetime({ offset: true }).nullish().catch(undefined),
					duration: z.number().nullish().catch(undefined),
				}),
			}),
		}),
	);
}

const events = {
	meetingScheduled: demodeskEvent('demo.scheduled', 'demos'),
	meetingRescheduled: demodeskEvent('demo.rescheduled', 'demos'),
	meetingHandedOver: demodeskEvent('demo.handovered', 'demos'),
	meetingCanceled: demodeskEvent('demo.canceled', 'demos'),
	meetingStarted: demodeskEvent('demo.started', 'demos'),
	meetingEnded: demodeskEvent('demo.ended', 'demos'),
	meetingCallNoteUpdated: demodeskEvent('demo.call_note_updated', 'demos'),
	meetingEventResponseUpdated: demodeskEvent(
		'demo.event_response_updated',
		'demos',
	),
	recordingUploaded: demodeskEvent('recording.uploaded', 'recordings'),
	recordingTranscriptionPostprocessed: demodeskEvent(
		'recording.transcription_postprocessed',
		'recordings',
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
