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
	'bookings.bookingCreated': schema('BOOKING_CREATED', 'Booking created.'),
	'bookings.bookingPaymentInitiated': schema(
		'BOOKING_PAYMENT_INITIATED',
		'Booking payment initiated.',
	),
	'bookings.bookingPaid': schema('BOOKING_PAID', 'Booking paid.'),
	'bookings.bookingRescheduled': schema(
		'BOOKING_RESCHEDULED',
		'Booking rescheduled.',
	),
	'bookings.bookingRequested': schema(
		'BOOKING_REQUESTED',
		'Booking requested.',
	),
	'bookings.bookingCancelled': schema(
		'BOOKING_CANCELLED',
		'Booking cancelled.',
	),
	'bookings.bookingRejected': schema('BOOKING_REJECTED', 'Booking rejected.'),
	'bookings.bookingSeatRejected': schema(
		'BOOKING_SEAT_REJECTED',
		'Booking seat rejected.',
	),
	'bookings.bookingNoShowUpdated': schema(
		'BOOKING_NO_SHOW_UPDATED',
		'Booking no show updated.',
	),
	'bookings.bookingLocationUpdated': schema(
		'BOOKING_LOCATION_UPDATED',
		'Booking location updated.',
	),
	'bookings.bookingTitleUpdated': schema(
		'BOOKING_TITLE_UPDATED',
		'Booking title updated.',
	),
	'bookings.bookingReassigned': schema(
		'BOOKING_REASSIGNED',
		'Booking reassigned.',
	),
	'bookings.bookingSeatAccepted': schema(
		'BOOKING_SEAT_ACCEPTED',
		'Booking seat accepted.',
	),
	'bookings.meetingEnded': schema('MEETING_ENDED', 'Meeting ended.'),
	'bookings.meetingStarted': schema('MEETING_STARTED', 'Meeting started.'),
	'bookings.instantMeeting': schema('INSTANT_MEETING', 'Instant meeting.'),
	'bookings.instantMeetingAccepted': schema(
		'INSTANT_MEETING_ACCEPTED',
		'Instant meeting accepted.',
	),
	'bookings.sequenceBookingCreated': schema(
		'SEQUENCE_BOOKING_CREATED',
		'Sequence booking created.',
	),
	'routing.formSubmitted': schema('FORM_SUBMITTED', 'Form submitted.'),
	'routing.formSubmittedNoEvent': schema(
		'FORM_SUBMITTED_NO_EVENT',
		'Form submitted no event.',
	),
	'routing.routingFormFallbackHit': schema(
		'ROUTING_FORM_FALLBACK_HIT',
		'Routing form fallback hit.',
	),
	'routing.wrongAssignmentReport': schema(
		'WRONG_ASSIGNMENT_REPORT',
		'Wrong assignment report.',
	),
	'video.recordingReady': schema('RECORDING_READY', 'Recording ready.'),
	'video.recordingTranscriptionGenerated': schema(
		'RECORDING_TRANSCRIPTION_GENERATED',
		'Recording transcription generated.',
	),
	'video.afterHostsCalVideoNoShow': schema(
		'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
		'After hosts Cal video no show.',
	),
	'video.afterGuestsCalVideoNoShow': schema(
		'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
		'After guests Cal video no show.',
	),
	'system.oooCreated': schema('OOO_CREATED', 'Out-of-office created.'),
	'system.ping': schema(
		'PING',
		'Verify the webhook receiver with a signed ping.',
	),
	'calendars.delegationCredentialError': schema(
		'DELEGATION_CREDENTIAL_ERROR',
		'Delegation credential error.',
	),
	'calendars.delegationCredentialSecretRotationFailed': schema(
		'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED',
		'Delegation credential secret rotation failed.',
	),
	'calendars.delegationCredentialRotationRequired': schema(
		'DELEGATION_CREDENTIAL_ROTATION_REQUIRED',
		'Delegation credential rotation required.',
	),
	'calendars.delegationCredentialSecretRotated': schema(
		'DELEGATION_CREDENTIAL_SECRET_ROTATED',
		'Delegation credential secret rotated.',
	),
	'calendars.calendarEntryRejected': schema(
		'CALENDAR_ENTRY_REJECTED',
		'Calendar entry rejected.',
	),
	'events.calEventRegistrationRequested': schema(
		'CAL_EVENT_REGISTRATION_REQUESTED',
		'Cal event registration requested.',
	),
	'events.calEventRegistrationConfirmed': schema(
		'CAL_EVENT_REGISTRATION_CONFIRMED',
		'Cal event registration confirmed.',
	),
	'events.calEventRegistrationWaitlisted': schema(
		'CAL_EVENT_REGISTRATION_WAITLISTED',
		'Cal event registration waitlisted.',
	),
	'events.calEventRegistrationDeclined': schema(
		'CAL_EVENT_REGISTRATION_DECLINED',
		'Cal event registration declined.',
	),
	'events.calEventRegistrationCancelled': schema(
		'CAL_EVENT_REGISTRATION_CANCELLED',
		'Cal event registration cancelled.',
	),
} as const;
