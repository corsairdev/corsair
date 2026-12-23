// Generated from the Cal webhook trigger enum.
import { schema, webhook } from './handlers';
export const calWebhooksNested = {
	bookings: {
		bookingCreated: webhook('BOOKING_CREATED'),
		bookingPaymentInitiated: webhook('BOOKING_PAYMENT_INITIATED'),
		bookingPaid: webhook('BOOKING_PAID'),
		bookingRescheduled: webhook('BOOKING_RESCHEDULED'),
		bookingRequested: webhook('BOOKING_REQUESTED'),
		bookingCancelled: webhook('BOOKING_CANCELLED'),
		bookingRejected: webhook('BOOKING_REJECTED'),
		bookingSeatRejected: webhook('BOOKING_SEAT_REJECTED'),
		bookingNoShowUpdated: webhook('BOOKING_NO_SHOW_UPDATED'),
		bookingLocationUpdated: webhook('BOOKING_LOCATION_UPDATED'),
		bookingTitleUpdated: webhook('BOOKING_TITLE_UPDATED'),
		bookingReassigned: webhook('BOOKING_REASSIGNED'),
		bookingSeatAccepted: webhook('BOOKING_SEAT_ACCEPTED'),
		meetingEnded: webhook('MEETING_ENDED'),
		meetingStarted: webhook('MEETING_STARTED'),
		instantMeeting: webhook('INSTANT_MEETING'),
		instantMeetingAccepted: webhook('INSTANT_MEETING_ACCEPTED'),
		sequenceBookingCreated: webhook('SEQUENCE_BOOKING_CREATED'),
	},
	routing: {
		formSubmitted: webhook('FORM_SUBMITTED'),
		formSubmittedNoEvent: webhook('FORM_SUBMITTED_NO_EVENT'),
		routingFormFallbackHit: webhook('ROUTING_FORM_FALLBACK_HIT'),
		wrongAssignmentReport: webhook('WRONG_ASSIGNMENT_REPORT'),
	},
	video: {
		recordingReady: webhook('RECORDING_READY'),
		recordingTranscriptionGenerated: webhook(
			'RECORDING_TRANSCRIPTION_GENERATED',
		),
		afterHostsCalVideoNoShow: webhook('AFTER_HOSTS_CAL_VIDEO_NO_SHOW'),
		afterGuestsCalVideoNoShow: webhook('AFTER_GUESTS_CAL_VIDEO_NO_SHOW'),
	},
	system: {
		oooCreated: webhook('OOO_CREATED'),
		ping: webhook('PING'),
	},
	calendars: {
		delegationCredentialError: webhook('DELEGATION_CREDENTIAL_ERROR'),
		delegationCredentialSecretRotationFailed: webhook(
			'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED',
		),
		delegationCredentialRotationRequired: webhook(
			'DELEGATION_CREDENTIAL_ROTATION_REQUIRED',
		),
		delegationCredentialSecretRotated: webhook(
			'DELEGATION_CREDENTIAL_SECRET_ROTATED',
		),
		calendarEntryRejected: webhook('CALENDAR_ENTRY_REJECTED'),
	},
	events: {
		calEventRegistrationRequested: webhook('CAL_EVENT_REGISTRATION_REQUESTED'),
		calEventRegistrationConfirmed: webhook('CAL_EVENT_REGISTRATION_CONFIRMED'),
		calEventRegistrationWaitlisted: webhook(
			'CAL_EVENT_REGISTRATION_WAITLISTED',
		),
		calEventRegistrationDeclined: webhook('CAL_EVENT_REGISTRATION_DECLINED'),
		calEventRegistrationCancelled: webhook('CAL_EVENT_REGISTRATION_CANCELLED'),
	},
} as const;
export const calWebhookSchemas = {
	'bookings.bookingCreated': schema(
		'BOOKING_CREATED',
		'A booking was made and confirmed.',
	),
	'bookings.bookingPaymentInitiated': schema(
		'BOOKING_PAYMENT_INITIATED',
		'An attendee started paying for a booking.',
	),
	'bookings.bookingPaid': schema('BOOKING_PAID', 'A booking was paid for.'),
	'bookings.bookingRescheduled': schema(
		'BOOKING_RESCHEDULED',
		'A booking moved to a new time.',
	),
	'bookings.bookingRequested': schema(
		'BOOKING_REQUESTED',
		'A booking was requested and waits for the host to confirm it.',
	),
	'bookings.bookingCancelled': schema(
		'BOOKING_CANCELLED',
		'A booking was cancelled.',
	),
	'bookings.bookingRejected': schema(
		'BOOKING_REJECTED',
		'The host declined a booking request.',
	),
	'bookings.bookingSeatRejected': schema(
		'BOOKING_SEAT_REJECTED',
		'The host declined a seat in a seated booking.',
	),
	'bookings.bookingNoShowUpdated': schema(
		'BOOKING_NO_SHOW_UPDATED',
		'An attendee or the host was marked absent, or unmarked.',
	),
	'bookings.bookingLocationUpdated': schema(
		'BOOKING_LOCATION_UPDATED',
		'The location of a booking changed.',
	),
	'bookings.bookingTitleUpdated': schema(
		'BOOKING_TITLE_UPDATED',
		'The title of a booking changed.',
	),
	'bookings.bookingReassigned': schema(
		'BOOKING_REASSIGNED',
		'A booking was reassigned to another host.',
	),
	'bookings.bookingSeatAccepted': schema(
		'BOOKING_SEAT_ACCEPTED',
		'The host accepted a seat in a seated booking.',
	),
	'bookings.meetingEnded': schema(
		'MEETING_ENDED',
		'The scheduled end time of a meeting passed.',
	),
	'bookings.meetingStarted': schema(
		'MEETING_STARTED',
		'The scheduled start time of a meeting arrived.',
	),
	'bookings.instantMeeting': schema(
		'INSTANT_MEETING',
		'Someone asked for an instant meeting.',
	),
	'bookings.instantMeetingAccepted': schema(
		'INSTANT_MEETING_ACCEPTED',
		'A host accepted an instant meeting.',
	),
	'bookings.sequenceBookingCreated': schema(
		'SEQUENCE_BOOKING_CREATED',
		'A sequence of bookings was made.',
	),
	'routing.formSubmitted': schema(
		'FORM_SUBMITTED',
		'A routing form was submitted.',
	),
	'routing.formSubmittedNoEvent': schema(
		'FORM_SUBMITTED_NO_EVENT',
		'A routing form was submitted and no booking followed.',
	),
	'routing.routingFormFallbackHit': schema(
		'ROUTING_FORM_FALLBACK_HIT',
		'A routing form response matched no route and took the fallback.',
	),
	'routing.wrongAssignmentReport': schema(
		'WRONG_ASSIGNMENT_REPORT',
		'Someone reported that a booking went to the wrong host.',
	),
	'video.recordingReady': schema(
		'RECORDING_READY',
		'A Cal Video recording is ready to download.',
	),
	'video.recordingTranscriptionGenerated': schema(
		'RECORDING_TRANSCRIPTION_GENERATED',
		'The transcript of a Cal Video recording is ready.',
	),
	'video.afterHostsCalVideoNoShow': schema(
		'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
		'The host had not joined the Cal Video call after the set time.',
	),
	'video.afterGuestsCalVideoNoShow': schema(
		'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
		'The guest had not joined the Cal Video call after the set time.',
	),
	'system.oooCreated': schema(
		'OOO_CREATED',
		'An out-of-office entry was created.',
	),
	'system.ping': schema(
		'PING',
		'A test delivery sent from the webhook settings page.',
	),
	'calendars.delegationCredentialError': schema(
		'DELEGATION_CREDENTIAL_ERROR',
		'A delegation credential stopped working.',
	),
	'calendars.delegationCredentialSecretRotationFailed': schema(
		'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED',
		'Rotating a delegation credential secret failed.',
	),
	'calendars.delegationCredentialRotationRequired': schema(
		'DELEGATION_CREDENTIAL_ROTATION_REQUIRED',
		'A delegation credential secret needs rotating.',
	),
	'calendars.delegationCredentialSecretRotated': schema(
		'DELEGATION_CREDENTIAL_SECRET_ROTATED',
		'A delegation credential secret was rotated.',
	),
	'calendars.calendarEntryRejected': schema(
		'CALENDAR_ENTRY_REJECTED',
		'An attendee declined the calendar invitation.',
	),
	'events.calEventRegistrationRequested': schema(
		'CAL_EVENT_REGISTRATION_REQUESTED',
		'A guest asked to register for a Cal Event.',
	),
	'events.calEventRegistrationConfirmed': schema(
		'CAL_EVENT_REGISTRATION_CONFIRMED',
		'A guest registration for a Cal Event was confirmed.',
	),
	'events.calEventRegistrationWaitlisted': schema(
		'CAL_EVENT_REGISTRATION_WAITLISTED',
		'A guest joined the waitlist of a Cal Event.',
	),
	'events.calEventRegistrationDeclined': schema(
		'CAL_EVENT_REGISTRATION_DECLINED',
		'A guest registration for a Cal Event was declined.',
	),
	'events.calEventRegistrationCancelled': schema(
		'CAL_EVENT_REGISTRATION_CANCELLED',
		'A guest registration for a Cal Event was cancelled.',
	),
} as const;
