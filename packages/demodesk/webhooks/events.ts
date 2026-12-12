import { z } from 'zod';
import { event } from './verify';

const events = {
	meetingScheduled: event(
		'demo.scheduled',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
							description: z.unknown().nullish(),
							startDate: z.string().nullish(),
							endDate: z.unknown().nullish(),
							duration: z.number().nullish(),
							participantEmail: z.unknown().nullish(),
							participantFirstName: z.unknown().nullish(),
							participantLastName: z.unknown().nullish(),
							participantCompany: z.unknown().nullish(),
							bookerEmail: z.unknown().nullish(),
							publicCancellationUrl: z.unknown().nullish(),
							publicReschedulingUrl: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	meetingRescheduled: event(
		'demo.rescheduled',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
							description: z.unknown().nullish(),
							startDate: z.string().nullish(),
							endDate: z.unknown().nullish(),
							duration: z.number().nullish(),
							participantEmail: z.unknown().nullish(),
							participantFirstName: z.unknown().nullish(),
							participantLastName: z.unknown().nullish(),
							participantCompany: z.unknown().nullish(),
							bookerEmail: z.unknown().nullish(),
							publicCancellationUrl: z.unknown().nullish(),
							publicReschedulingUrl: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	meetingHandedOver: event(
		'demo.handovered',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
							description: z.unknown().nullish(),
							startDate: z.string().nullish(),
							endDate: z.unknown().nullish(),
							duration: z.number().nullish(),
							participantEmail: z.unknown().nullish(),
							participantFirstName: z.unknown().nullish(),
							participantLastName: z.unknown().nullish(),
							participantCompany: z.unknown().nullish(),
							bookerEmail: z.unknown().nullish(),
							publicCancellationUrl: z.unknown().nullish(),
							publicReschedulingUrl: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	meetingCanceled: event(
		'demo.canceled',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
							description: z.unknown().nullish(),
							startDate: z.string().nullish(),
							endDate: z.unknown().nullish(),
							duration: z.number().nullish(),
							participantEmail: z.unknown().nullish(),
							participantFirstName: z.unknown().nullish(),
							participantLastName: z.unknown().nullish(),
							participantCompany: z.unknown().nullish(),
							bookerEmail: z.unknown().nullish(),
							publicCancellationUrl: z.unknown().nullish(),
							publicReschedulingUrl: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	meetingStarted: event(
		'demo.started',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotMeetingId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							pipedriveActivityId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotCompanyId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	meetingEnded: event(
		'demo.ended',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
							participantEmail: z.unknown().nullish(),
							participantName: z.unknown().nullish(),
							startDate: z.string().nullish(),
							endDate: z.unknown().nullish(),
							duration: z.number().nullish(),
							notes: z.unknown().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	meetingCallNoteUpdated: event(
		'demo.call_note_updated',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
							participantEmail: z.unknown().nullish(),
							participantName: z.unknown().nullish(),
							startDate: z.string().nullish(),
							endDate: z.unknown().nullish(),
							duration: z.number().nullish(),
							notes: z.unknown().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	meetingEventResponseUpdated: event(
		'demo.event_response_updated',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							token: z.string().nullish(),
							link: z.string().nullish(),
							createdVia: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							location: z.string().nullish(),
							name: z.string().nullish(),
							eventTypeName: z.unknown().nullish(),
							playbookName: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							googleEventId: z.unknown().nullish(),
							googleBeforeBufferEventId: z.unknown().nullish(),
							googleAfterBufferEventId: z.unknown().nullish(),
							office365EventId: z.unknown().nullish(),
							office365BeforeBufferEventId: z.unknown().nullish(),
							office365AfterBufferEventId: z.unknown().nullish(),
							tokens: z.record(z.string(), z.unknown()).nullish(),
							event: z
								.looseObject({
									start: z.unknown().nullish(),
									end: z.unknown().nullish(),
									attendees: z.unknown().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	recordingUploaded: event(
		'recording.uploaded',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							demoId: z.number().nullish(),
							token: z.string().nullish(),
							url: z.string().nullish(),
							temporaryVideoUrl: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotMeetingId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							pipedriveActivityId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotCompanyId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z
								.union([z.string(), z.number(), z.null()])
								.nullish(),
							pipedriveDealName: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	recordingTranscriptionPostprocessed: event(
		'recording.transcription_postprocessed',
		z.looseObject({
			meta: z
				.looseObject({
					event: z
						.looseObject({
							action: z.unknown().nullish(),
							apiVersion: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			data: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					attributes: z
						.looseObject({
							demoId: z.number().nullish(),
							token: z.string().nullish(),
							url: z.string().nullish(),
							temporaryVideoUrl: z.unknown().nullish(),
							hostId: z.number().nullish(),
							hostEmail: z.unknown().nullish(),
							attendeeClassification: z.unknown().nullish(),
							calendarOrganizerClassification: z.unknown().nullish(),
							salesforceEventId: z.unknown().nullish(),
							hubspotMeetingId: z.unknown().nullish(),
							pipedriveActivityId: z.unknown().nullish(),
							hubspotCompanyId: z.unknown().nullish(),
							hubspotCompanyName: z.unknown().nullish(),
							hubspotDealId: z.unknown().nullish(),
							hubspotDealName: z.unknown().nullish(),
							salesforceAccountId: z.unknown().nullish(),
							salesforceAccountName: z.unknown().nullish(),
							salesforceOpportunityId: z.unknown().nullish(),
							salesforceOpportunityName: z.unknown().nullish(),
							pipedriveDealId: z.unknown().nullish(),
							pipedriveDealName: z.unknown().nullish(),
							primaryAiSummaryPlaintext: z.unknown().nullish(),
							primaryAiSummaryHtml: z.unknown().nullish(),
							latestAiSummaryPlaintext: z.unknown().nullish(),
							latestAiSummaryHtml: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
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
