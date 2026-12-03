// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type { CalOperation } from './manifest';
export const operationData0: Record<string, () => CalOperation> = {
	'allowlists.get': () => ({
		id: 'allowlists.get',
		method: 'GET',
		path: '/v2/allowlists/{service}',
		version: null,
		request: 'none',
		fields: [['service', 'path', 'service']],
		input: {
			type: 'object',
			properties: { service: { type: 'string' } },
			required: ['service'],
		},
		output: { $ref: 'GetAllowlistOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'allowlists.list': () => ({
		id: 'allowlists.list',
		method: 'GET',
		path: '/v2/allowlists',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'GetAllowlistsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookingAttendees.add': () => ({
		id: 'bookingAttendees.add',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/attendees',
		version: '2024-08-13',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['name', 'body', 'name'],
			['timeZone', 'body', 'timeZone'],
			['phoneNumber', 'body', 'phoneNumber'],
			['language', 'body', 'language'],
			['email', 'body', 'email'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				name: { type: 'string', description: 'The name of the attendee.' },
				timeZone: {
					type: 'string',
					description: 'The time zone of the attendee.',
				},
				phoneNumber: {
					type: 'string',
					description:
						'The phone number of the attendee in international format.',
				},
				language: {
					type: 'string',
					description:
						'The preferred language of the attendee. Used for booking confirmation.',
					enum: [
						'ar',
						'ca',
						'de',
						'es',
						'eu',
						'he',
						'id',
						'ja',
						'lv',
						'pl',
						'ro',
						'sr',
						'th',
						'vi',
						'az',
						'cs',
						'el',
						'es-419',
						'fi',
						'hr',
						'it',
						'km',
						'nl',
						'pt',
						'ru',
						'sv',
						'tr',
						'zh-CN',
						'bg',
						'da',
						'en',
						'et',
						'fr',
						'hu',
						'iw',
						'ko',
						'no',
						'pt-BR',
						'sk',
						'sl',
						'ta',
						'uk',
						'zh-TW',
						'bn',
					],
				},
				email: {
					type: 'string',
					format: 'email',
					description: 'The email of the attendee.',
				},
			},
			required: ['bookingUid', 'email', 'name', 'timeZone'],
		},
		output: { $ref: 'AddAttendeeOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookingAttendees.get': () => ({
		id: 'bookingAttendees.get',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/attendees/{attendeeId}',
		version: '2024-08-13',
		request: 'none',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['attendeeId', 'path', 'attendeeId'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				attendeeId: { type: 'number' },
			},
			required: ['attendeeId', 'bookingUid'],
		},
		output: { $ref: 'GetBookingAttendeeOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookingAttendees.list': () => ({
		id: 'bookingAttendees.list',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/attendees',
		version: '2024-08-13',
		request: 'none',
		fields: [['bookingUid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { bookingUid: { type: 'string' } },
			required: ['bookingUid'],
		},
		output: { $ref: 'GetBookingAttendeesOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookingEmailVerification.checkRequired': () => ({
		id: 'bookingEmailVerification.checkRequired',
		method: 'GET',
		path: '/v2/bookings/verification/email/check',
		version: null,
		request: 'none',
		fields: [
			['email', 'query', 'email'],
			['userSessionEmail', 'query', 'userSessionEmail'],
		],
		input: {
			type: 'object',
			properties: {
				email: { type: 'string' },
				userSessionEmail: { type: 'string' },
			},
			required: ['email'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookingEmailVerification.sendCode': () => ({
		id: 'bookingEmailVerification.sendCode',
		method: 'POST',
		path: '/v2/bookings/verification/email/send-code',
		version: null,
		request: 'json',
		fields: [
			['email', 'body', 'email'],
			['username', 'body', 'username'],
			['language', 'body', 'language'],
			['isVerifyingEmail', 'body', 'isVerifyingEmail'],
			['eventTypeId', 'body', 'eventTypeId'],
		],
		input: {
			type: 'object',
			properties: {
				email: { type: 'string', format: 'email' },
				username: { type: 'string' },
				language: { type: 'string' },
				isVerifyingEmail: { type: 'boolean' },
				eventTypeId: {
					type: 'number',
					description:
						"Id of the event type being booked. When provided, the email honours the hide-branding setting of the event type's owner or team.",
				},
			},
			required: ['email'],
		},
		output: { $ref: 'SendVerificationEmailOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookingEmailVerification.verifyCode': () => ({
		id: 'bookingEmailVerification.verifyCode',
		method: 'POST',
		path: '/v2/bookings/verification/email/verify-code',
		version: null,
		request: 'json',
		fields: [
			['email', 'body', 'email'],
			['code', 'body', 'code'],
		],
		input: {
			type: 'object',
			properties: {
				email: { type: 'string', format: 'email' },
				code: { type: 'string' },
			},
			required: ['code', 'email'],
		},
		output: { $ref: 'VerifyEmailCodeOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.addGuests': () => ({
		id: 'bookings.addGuests',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/guests',
		version: '2024-08-13',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['guests', 'body', 'guests'],
			['contactIds', 'body', 'contactIds'],
			['contactTagIds', 'body', 'contactTagIds'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				guests: {
					type: 'array',
					description:
						'Array of guests to add to the booking. Maximum 100 guests per request. Required unless `contactIds` or `contactTagIds` is given.',
					items: { $ref: 'Guest' },
				},
				contactIds: {
					type: 'array',
					description:
						"Ids of the authenticated user's own contacts, from `GET /v2/contacts`. Each contact is added at its email and with its name, and they count with `guests` and `contactTagIds` toward the 100 guests a booking can have, once per email. Requires the `contacts` feature. A contact the user doesn't own is a 400.",
					minItems: 1,
					maxItems: 100,
					items: { type: 'string', format: 'uuid' },
				},
				contactTagIds: {
					type: 'array',
					description:
						"Ids of the authenticated user's own contact tags, from the `tags` of each contact in `GET /v2/contacts`. Every contact with one of these tags is added, and they count with `guests` and `contactIds` toward the 100 guests a booking can have, once per email. Tags that don't fit are refused whole. Requires the `contacts` feature. A tag the user doesn't own is a 400.",
					minItems: 1,
					maxItems: 20,
					items: { type: 'string', format: 'uuid' },
				},
			},
			required: ['bookingUid'],
		},
		output: { $ref: 'AddGuestsOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.cancel': () => ({
		id: 'bookings.cancel',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/cancel',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['uid', 'path', 'bookingUid'],
			['cancellationReason', 'body', 'cancellationReason'],
			['cancelSubsequentBookings', 'body', 'cancelSubsequentBookings'],
			['seatUid', 'body', 'seatUid'],
			['allRemainingBookings', 'body', 'cancelSubsequentBookings'],
		],
		input: {
			type: 'object',
			properties: {
				uid: { type: 'string' },
				cancellationReason: { type: 'string' },
				cancelSubsequentBookings: {
					type: 'boolean',
					description:
						'For recurring non-seated booking only - if true, cancel booking with the bookingUid of the individual recurrence and all recurrences that come after it.',
				},
				seatUid: {
					type: 'string',
					description: 'Uid of the specific seat within booking.',
				},
				allRemainingBookings: {
					type: 'boolean',
					description: 'Legacy alias for cancelSubsequentBookings.',
				},
			},
			required: ['uid'],
		},
		output: { $ref: 'CancelBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [
			{ $ref: 'CancelBookingInput_2024_08_13' },
			{ $ref: 'CancelSeatedBookingInput_2024_08_13' },
		],
	}),
	'bookings.confirm': () => ({
		id: 'bookings.confirm',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/confirm',
		version: '2026-02-25',
		request: 'none',
		fields: [['uid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { uid: { type: 'string' } },
			required: ['uid'],
		},
		output: { $ref: 'GetBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.confirmSeats': () => ({
		id: 'bookings.confirmSeats',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/seats/confirm',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['seatUids', 'body', 'seatUids'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				seatUids: {
					type: 'array',
					description:
						'Seat UIDs to confirm. A seat that is already confirmed stays confirmed. Duplicate UIDs in one request are confirmed once.',
					minItems: 1,
					maxItems: 500,
					items: { type: 'string', minLength: 1 },
				},
			},
			required: ['bookingUid', 'seatUids'],
		},
		output: { $ref: 'ConfirmBookingSeatsOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.create': () => ({
		id: 'bookings.create',
		method: 'POST',
		path: '/v2/bookings',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['start', 'body', 'start'],
			['attendee', 'body', 'attendee'],
			['bookingFieldsResponses', 'body', 'bookingFieldsResponses'],
			['leadEnrichmentOptOut', 'body', 'leadEnrichmentOptOut'],
			['eventTypeId', 'body', 'eventTypeId'],
			['eventTypeSlug', 'body', 'eventTypeSlug'],
			['username', 'body', 'username'],
			['teamSlug', 'body', 'teamSlug'],
			['organizationSlug', 'body', 'organizationSlug'],
			['usernames', 'body', 'usernames'],
			['hostUsernames', 'body', 'hostUsernames'],
			['guests', 'body', 'guests'],
			['meetingUrl', 'body', 'meetingUrl'],
			['location', 'body', 'location'],
			['metadata', 'body', 'metadata'],
			['lengthInMinutes', 'body', 'lengthInMinutes'],
			['routing', 'body', 'routing'],
			['emailVerificationCode', 'body', 'emailVerificationCode'],
			['allowConflicts', 'body', 'allowConflicts'],
			['allowBookingOutOfBounds', 'body', 'allowBookingOutOfBounds'],
			['skipBookingLimits', 'body', 'skipBookingLimits'],
			['instant', 'body', 'instant'],
			[
				'instantMeetingExpiresInSeconds',
				'body',
				'instantMeetingExpiresInSeconds',
			],
			['recurrenceCount', 'body', 'recurrenceCount'],
		],
		input: {
			type: 'object',
			properties: {
				start: {
					anyOf: [
						{
							type: 'string',
							format: 'date-time',
							description:
								'The start time of the booking in ISO 8601 format in UTC timezone.',
						},
						{
							type: 'string',
							format: 'date-time',
							description:
								'The start time of the instant meeting in ISO 8601 format in UTC timezone. Defaults to the time the request is received.',
						},
					],
				},
				attendee: {
					description: "The attendee's details.",
					allOf: [{ $ref: 'CreateBookingAttendee' }],
				},
				bookingFieldsResponses: {
					type: 'object',
					description:
						'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
					additionalProperties: true,
				},
				leadEnrichmentOptOut: {
					type: 'boolean',
					description:
						"The booker's answer to the lead enrichment opt-out, for an event type with a workflow that looks bookers up with lead enrichment. Send `true` when the booker ticked the opt-out and `false` when they were shown it and left it unticked. Sending `false` asserts that the booker saw the opt-out. Leave it out when the booker was not shown it: a booking without an answer is never looked up.",
				},
				eventTypeId: {
					type: 'number',
					description:
						'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
				},
				eventTypeSlug: {
					type: 'string',
					description:
						'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
				},
				username: {
					type: 'string',
					description:
						'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
				},
				teamSlug: {
					type: 'string',
					description:
						'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
				},
				organizationSlug: {
					type: 'string',
					description:
						'The organization slug. Optional, only used when booking with eventTypeSlug + username, eventTypeSlug + teamSlug, or usernames.',
				},
				usernames: {
					type: 'array',
					description:
						"Usernames of the hosts for a dynamic group booking (no stored event type) - every listed user must be available. Must contain 2 to 20 distinct usernames, and can't be combined with eventTypeId, eventTypeSlug, username or teamSlug. Pass organizationSlug when the users belong to an organization; without it only users outside any organization are found. Platform managed users can only be booked with their own OAuth client's credentials or one of its access tokens; to any other request they are reported as not found. Duration defaults to 30 minutes and can be changed with lengthInMinutes (15, 30, 45, 60 or 90).",
					minItems: 2,
					maxItems: 20,
					uniqueItems: true,
					items: { type: 'string' },
				},
				hostUsernames: {
					type: 'array',
					description:
						"Only for collective event types: books just these hosts instead of every host. The organizer is whichever of them comes first in the event type's host order, not in this list. For a team in an organization, use the hosts' organization usernames. Fetch slots with the same hostUsernames first. Every username must be a host of the event type, otherwise the request fails with 400 and the message \"invalid_hosts\". At most 50 distinct usernames of at most 255 characters each. Leaving it out, or passing an empty list, books every host. Ignored for other event types and for dynamic group bookings (usernames). A seated or recurring collective event type refuses it with 400. Can't be sent with instant or recurrenceCount, and rescheduling a booking keeps the hosts of the original booking.",
					items: { type: 'string' },
				},
				guests: {
					type: 'array',
					description: 'An optional list of guest emails attending the event.',
					items: { type: 'string' },
				},
				meetingUrl: {
					type: 'string',
					format: 'uri',
					description:
						"Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
				},
				location: {
					description:
						'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
					oneOf: [
						{ $ref: 'BookingInputAddressLocation_2024_08_13' },
						{ $ref: 'BookingInputAttendeeAddressLocation_2024_08_13' },
						{ $ref: 'BookingInputAttendeeDefinedLocation_2024_08_13' },
						{ $ref: 'BookingInputAttendeePhoneLocation_2024_08_13' },
						{ $ref: 'BookingInputIntegrationLocation_2024_08_13' },
						{ $ref: 'BookingInputLinkLocation_2024_08_13' },
						{ $ref: 'BookingInputPhoneLocation_2024_08_13' },
						{ $ref: 'BookingInputOrganizersDefaultAppLocation_2024_08_13' },
					],
				},
				metadata: {
					type: 'object',
					description:
						'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
					additionalProperties: { type: 'string' },
				},
				lengthInMinutes: {
					type: 'number',
					description:
						'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here. If not provided then event type default length will be used for the booking.',
					minimum: 1,
				},
				routing: {
					description:
						'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
					allOf: [{ $ref: 'Routing' }],
				},
				emailVerificationCode: {
					type: 'string',
					description:
						'Email verification code required when event type has email verification enabled.',
				},
				allowConflicts: {
					type: 'boolean',
					description:
						'When true, availability conflict checks are bypassed for an authenticated user who has access through the existing event owner, host, assigned user, team admin or organization admin checks. Team- and organization-scoped keys are restricted to events in their stored team or organization. Otherwise this parameter is silently ignored. Only supported on the 2026-02-25 and 2026-05-01 API versions.',
				},
				allowBookingOutOfBounds: {
					type: 'boolean',
					description:
						'When true, booking time out-of-bounds checks are bypassed, allowing bookings outside the normally permitted scheduling window, for an authenticated user who has access through the existing event owner, host, assigned user, team admin or organization admin checks. Team- and organization-scoped keys are restricted to events in their stored team or organization. Otherwise this parameter is silently ignored. Only supported on the 2026-02-25 and 2026-05-01 API versions.',
				},
				skipBookingLimits: {
					type: 'boolean',
					description:
						'When true, booking limit checks (event type, team, and per-host count and duration limits) are bypassed for an authenticated user who has access through the existing event owner, host, assigned user, team admin or organization admin checks. Team- and organization-scoped keys are restricted to events in their stored team or organization. Otherwise this parameter is silently ignored. Only supported on the 2026-02-25 and 2026-05-01 API versions.',
				},
				instant: {
					type: 'boolean',
					description:
						'Flag indicating if the booking is an instant booking. Only available for team events.',
				},
				instantMeetingExpiresInSeconds: {
					type: 'number',
					description:
						"How many seconds hosts have to accept the instant meeting. It can only shorten the event type's instant meeting expiry setting, which defaults to 90 seconds: a longer value is capped to that setting, and leaving it out uses the setting. The applied value is returned as instantMeetingExpiresInSeconds.",
					minimum: 1,
				},
				recurrenceCount: {
					type: 'number',
					description:
						"The number of recurrences. If not provided then event type recurrence count will be used. Can't be more than event type recurrence count",
					minimum: 1,
					maximum: 32,
				},
			},
			required: ['attendee'],
		},
		output: { $ref: 'CreateBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [
			{ $ref: 'CreateBookingInput_2024_08_13' },
			{ $ref: 'CreateInstantBookingInput_2024_08_13' },
			{ $ref: 'CreateRecurringBookingInput_2024_08_13' },
		],
	}),
	'bookings.decline': () => ({
		id: 'bookings.decline',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/decline',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['uid', 'path', 'bookingUid'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				uid: { type: 'string' },
				reason: {
					type: 'string',
					description:
						'Reason for declining a booking that requires a confirmation',
				},
			},
			required: ['uid'],
		},
		output: { $ref: 'GetBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.declineSeats': () => ({
		id: 'bookings.declineSeats',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/seats/decline',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['seatUids', 'body', 'seatUids'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				seatUids: {
					type: 'array',
					description:
						'Seat UIDs to decline. A waiting or confirmed seat becomes declined. A seat that is already declined stays declined. Duplicate UIDs in one request are declined once.',
					minItems: 1,
					maxItems: 500,
					items: { type: 'string', minLength: 1 },
				},
				reason: {
					type: 'string',
					description:
						"Reason for declining these seats. Shown on each declined seat's email and in that seat's booking-rejected workflow. Omit it to decline without a reason.",
					maxLength: 1000,
				},
			},
			required: ['bookingUid', 'seatUids'],
		},
		output: { $ref: 'DeclineBookingSeatsOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.get': () => ({
		id: 'bookings.get',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}',
		version: '2026-02-25',
		request: 'none',
		fields: [['uid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { uid: { type: 'string' } },
			required: ['uid'],
		},
		output: { $ref: 'GetBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.getBySeat': () => ({
		id: 'bookings.getBySeat',
		method: 'GET',
		path: '/v2/bookings/by-seat/{seatUid}',
		version: '2026-02-25',
		request: 'none',
		fields: [['seatUid', 'path', 'seatUid']],
		input: {
			type: 'object',
			properties: { seatUid: { type: 'string' } },
			required: ['seatUid'],
		},
		output: { $ref: 'GetBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.getCalendarLinks': () => ({
		id: 'bookings.getCalendarLinks',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/calendar-links',
		version: '2026-02-25',
		request: 'none',
		fields: [['bookingUid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { bookingUid: { type: 'string' } },
			required: ['bookingUid'],
		},
		output: { $ref: 'CalendarLinksOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.getRoutingTrace': () => ({
		id: 'bookings.getRoutingTrace',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/routing-trace',
		version: '2024-08-13',
		request: 'none',
		fields: [['bookingUid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { bookingUid: { type: 'string' } },
			required: ['bookingUid'],
		},
		output: { $ref: 'GetBookingRoutingTraceOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.list': () => ({
		id: 'bookings.list',
		method: 'GET',
		path: '/v2/bookings',
		version: '2026-05-01',
		request: 'none',
		fields: [
			['status', 'query', 'status'],
			['attendeeEmail', 'query', 'attendeeEmail'],
			['attendeeName', 'query', 'attendeeName'],
			['bookingUid', 'query', 'bookingUid'],
			['eventTypeIds', 'query', 'eventTypeIds'],
			['eventTypeId', 'query', 'eventTypeId'],
			['teamsIds', 'query', 'teamsIds'],
			['teamId', 'query', 'teamId'],
			['afterStart', 'query', 'afterStart'],
			['beforeEnd', 'query', 'beforeEnd'],
			['afterCreatedAt', 'query', 'afterCreatedAt'],
			['beforeCreatedAt', 'query', 'beforeCreatedAt'],
			['afterUpdatedAt', 'query', 'afterUpdatedAt'],
			['beforeUpdatedAt', 'query', 'beforeUpdatedAt'],
			['sortStart', 'query', 'sortStart'],
			['sortEnd', 'query', 'sortEnd'],
			['sortCreated', 'query', 'sortCreated'],
			['sortUpdatedAt', 'query', 'sortUpdatedAt'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
		],
		input: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					enum: ['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'],
					description:
						'Filter bookings by a single status. Pass one (e.g. `?status=upcoming`) or omit to walk all statuses ordered by `Booking.uuid DESC`. To list bookings across multiple statuses, issue parallel requests, one per status.',
				},
				attendeeEmail: {
					type: 'string',
					description: "Filter bookings by the attendee's email address.",
				},
				attendeeName: {
					type: 'string',
					description: "Filter bookings by the attendee's name.",
				},
				bookingUid: {
					type: 'string',
					description: 'Filter bookings by the booking Uid.',
				},
				eventTypeIds: {
					type: 'string',
					minItems: 1,
					description:
						'Filter bookings by event type ids. Event type ids must be separated by a comma.',
				},
				eventTypeId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: 'Filter bookings by event type id.',
				},
				teamsIds: {
					type: 'string',
					minItems: 1,
					description:
						'Filter bookings by team ids that user is part of. Team ids must be separated by a comma.',
				},
				teamId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: 'Filter bookings by team id that user is part of',
				},
				afterStart: {
					type: 'string',
					description: 'Filter bookings with start after this date string.',
				},
				beforeEnd: {
					type: 'string',
					description: 'Filter bookings with end before this date string.',
				},
				afterCreatedAt: {
					type: 'string',
					description:
						'Filter bookings that have been created after this date string.',
				},
				beforeCreatedAt: {
					type: 'string',
					description:
						'Filter bookings that have been created before this date string.',
				},
				afterUpdatedAt: {
					type: 'string',
					description:
						'Filter bookings that have been updated after this date string.',
				},
				beforeUpdatedAt: {
					type: 'string',
					description:
						'Filter bookings that have been updated before this date string.',
				},
				sortStart: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort results by their start time in ascending or descending order.',
				},
				sortEnd: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort results by their end time in ascending or descending order.',
				},
				sortCreated: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort results by their creation time (when booking was made) in ascending or descending order.',
				},
				sortUpdatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort results by their updated time (for example when booking status changes) in ascending or descending order.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque cursor for cursor-based pagination. Pass the `pagination.nextCursor` value from a previous response to fetch the next page. Omit to fetch the first page.',
				},
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 100,
					description: 'The number of items to return',
				},
				take: {
					type: 'number',
					minimum: 1,
					description: 'Legacy page size. Uses API version 2024-08-13.',
				},
				skip: {
					type: 'number',
					minimum: 0,
					description: 'Legacy offset. Uses API version 2024-08-13.',
				},
			},
			required: [],
		},
		output: { $ref: 'GetBookingsOutput_2026_05_01' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.listConferencingSessions': () => ({
		id: 'bookings.listConferencingSessions',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/conferencing-sessions',
		version: '2026-02-25',
		request: 'none',
		fields: [['bookingUid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { bookingUid: { type: 'string' } },
			required: ['bookingUid'],
		},
		output: { $ref: 'GetBookingVideoSessionsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.listRecordings': () => ({
		id: 'bookings.listRecordings',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/recordings',
		version: '2026-02-25',
		request: 'none',
		fields: [['bookingUid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { bookingUid: { type: 'string' } },
			required: ['bookingUid'],
		},
		output: { $ref: 'GetBookingRecordingsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.listReferences': () => ({
		id: 'bookings.listReferences',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/references',
		version: '2026-02-25',
		request: 'none',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				type: {
					type: 'string',
					enum: [
						'google_calendar',
						'office365_calendar',
						'daily_video',
						'google_video',
						'office365_video',
						'zoom_video',
					],
					description: 'Filter booking references by type',
				},
			},
			required: ['bookingUid'],
		},
		output: { $ref: 'BookingReferencesOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.listTranscripts': () => ({
		id: 'bookings.listTranscripts',
		method: 'GET',
		path: '/v2/bookings/{bookingUid}/transcripts',
		version: '2026-02-25',
		request: 'none',
		fields: [['bookingUid', 'path', 'bookingUid']],
		input: {
			type: 'object',
			properties: { bookingUid: { type: 'string' } },
			required: ['bookingUid'],
		},
		output: { $ref: 'GetBookingTranscriptsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.markAbsent': () => ({
		id: 'bookings.markAbsent',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/mark-absent',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['host', 'body', 'host'],
			['attendees', 'body', 'attendees'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				host: { type: 'boolean', description: 'Whether the host was absent' },
				attendees: {
					type: 'array',
					minItems: 1,
					items: { $ref: 'MarkAbsentAttendee' },
				},
			},
			required: ['bookingUid'],
		},
		output: { $ref: 'MarkAbsentBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.reassign': () => ({
		id: 'bookings.reassign',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/reassign',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['userUuid', 'body', 'userUuid'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				userUuid: {
					type: 'string',
					format: 'uuid',
					description:
						"UUID of the user to reassign the booking to. Omit it to let Cal.com pick an available round robin host. For a managed event booking, list the eligible users with `GET /v2/bookings/{bookingUid}/reassignment-candidates` and pass a candidate's `uuid`.",
				},
				reason: {
					type: 'string',
					description:
						'Reason for reassigning the booking. Only recorded when `userUuid` is set.',
				},
			},
			required: ['bookingUid'],
		},
		output: { $ref: 'ReassignBookingOutput_2026_02_25' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.reassignToHost': () => ({
		id: 'bookings.reassignToHost',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/reassign/{userId}',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['userId', 'path', 'userId'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				userId: { type: 'number' },
				reason: {
					type: 'string',
					description: 'Reason for reassigning the booking',
				},
			},
			required: ['bookingUid', 'userId'],
		},
		output: { $ref: 'ReassignBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.requestReschedule': () => ({
		id: 'bookings.requestReschedule',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/request-reschedule',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['rescheduleReason', 'body', 'rescheduleReason'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				rescheduleReason: {
					type: 'string',
					description: 'Reason for requesting to reschedule the booking',
				},
			},
			required: ['bookingUid'],
		},
		output: { $ref: 'RequestRescheduleOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'bookings.reschedule': () => ({
		id: 'bookings.reschedule',
		method: 'POST',
		path: '/v2/bookings/{bookingUid}/reschedule',
		version: '2026-02-25',
		request: 'json',
		fields: [
			['uid', 'path', 'bookingUid'],
			['start', 'body', 'start'],
			['lengthInMinutes', 'body', 'lengthInMinutes'],
			['rescheduledBy', 'body', 'rescheduledBy'],
			['reschedulingReason', 'body', 'reschedulingReason'],
			['emailVerificationCode', 'body', 'emailVerificationCode'],
			['rescheduleWithSameHost', 'body', 'rescheduleWithSameHost'],
			['allowConflicts', 'body', 'allowConflicts'],
			['allowBookingOutOfBounds', 'body', 'allowBookingOutOfBounds'],
			['skipBookingLimits', 'body', 'skipBookingLimits'],
			['seatUid', 'body', 'seatUid'],
		],
		input: {
			type: 'object',
			properties: {
				uid: { type: 'string' },
				start: {
					type: 'string',
					format: 'date-time',
					description: 'Start time in ISO 8601 format for the new booking',
				},
				lengthInMinutes: {
					type: 'number',
					description:
						'If the event type has multiple possible lengths, you can pass the new booking length here. If not provided then the original booking length is kept.',
					minimum: 1,
				},
				rescheduledBy: {
					type: 'string',
					description:
						'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation. If event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type owner will have to confirm the rescheduled booking.',
				},
				reschedulingReason: {
					type: 'string',
					description: 'Reason for rescheduling the booking',
				},
				emailVerificationCode: {
					type: 'string',
					description:
						'Email verification code required when event type has email verification enabled.',
				},
				rescheduleWithSameHost: {
					type: 'boolean',
					description:
						'Only for round robin event types that let the person rescheduling choose the host. True keeps the original host, false lets round robin pick from the whole team. Ignored for every other event type.',
				},
				allowConflicts: {
					type: 'boolean',
					description:
						'When true, availability conflict checks are bypassed for an authenticated user who has access through the existing event owner, host, assigned user, team admin or organization admin checks. Team- and organization-scoped keys are restricted to events in their stored team or organization. Otherwise this parameter is silently ignored. Only supported on the 2026-02-25 and 2026-05-01 API versions.',
				},
				allowBookingOutOfBounds: {
					type: 'boolean',
					description:
						'When true, booking time out-of-bounds checks are bypassed, allowing bookings outside the normally permitted scheduling window, for an authenticated user who has access through the existing event owner, host, assigned user, team admin or organization admin checks. Team- and organization-scoped keys are restricted to events in their stored team or organization. Otherwise this parameter is silently ignored. Only supported on the 2026-02-25 and 2026-05-01 API versions.',
				},
				skipBookingLimits: {
					type: 'boolean',
					description:
						'When true, booking limit checks (event type, team, and per-host count and duration limits) are bypassed for an authenticated user who has access through the existing event owner, host, assigned user, team admin or organization admin checks. Team- and organization-scoped keys are restricted to events in their stored team or organization. Otherwise this parameter is silently ignored. Only supported on the 2026-02-25 and 2026-05-01 API versions.',
				},
				seatUid: {
					type: 'string',
					description: 'Uid of the specific seat within booking.',
				},
			},
			required: ['start', 'uid'],
		},
		output: { $ref: 'RescheduleBookingOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [
			{ $ref: 'RescheduleBookingInput_2024_08_13' },
			{ $ref: 'RescheduleSeatedBookingInput_2024_08_13' },
		],
	}),
	'bookings.updateLocation': () => ({
		id: 'bookings.updateLocation',
		method: 'PATCH',
		path: '/v2/bookings/{bookingUid}/location',
		version: '2024-08-13',
		request: 'json',
		fields: [
			['bookingUid', 'path', 'bookingUid'],
			['location', 'body', 'location'],
			['notifyHosts', 'body', 'notifyHosts'],
		],
		input: {
			type: 'object',
			properties: {
				bookingUid: { type: 'string' },
				location: {
					description:
						'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
					oneOf: [
						{ $ref: 'UpdateInputAddressLocation_2024_08_13' },
						{ $ref: 'UpdateBookingInputAttendeeAddressLocation_2024_08_13' },
						{ $ref: 'UpdateBookingInputAttendeeDefinedLocation_2024_08_13' },
						{ $ref: 'UpdateBookingInputAttendeePhoneLocation_2024_08_13' },
						{ $ref: 'UpdateBookingInputIntegrationLocation_2024_08_13' },
						{ $ref: 'UpdateBookingInputLinkLocation_2024_08_13' },
						{ $ref: 'UpdateBookingInputPhoneLocation_2024_08_13' },
					],
				},
				notifyHosts: {
					type: 'boolean',
					description:
						'Set to false to skip the location-change emails to hosts. Attendee notifications and the BOOKING_LOCATION_UPDATED webhook are unaffected.',
				},
			},
			required: ['bookingUid'],
		},
		output: { $ref: 'UpdateBookingLocationOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendarEvents.get': () => ({
		id: 'calendarEvents.get',
		method: 'GET',
		path: '/v2/calendars/{calendar}/event/{eventUid}',
		version: null,
		request: 'none',
		fields: [
			['calendar', 'path', 'calendar'],
			['eventUid', 'path', 'eventUid'],
		],
		input: {
			type: 'object',
			properties: {
				calendar: { type: 'string', enum: ['google'] },
				eventUid: {
					type: 'string',
					description:
						'The Google Calendar event ID. You can retrieve this by getting booking references from the following endpoints: - For team events: https://cal.com/docs/api-reference/v2/orgs-teams-bookings/get-booking-references-for-a-booking - For user events: https://cal.com/docs/api-reference/v2/bookings/get-booking-references-for-a-booking',
				},
			},
			required: ['calendar', 'eventUid'],
		},
		output: { $ref: 'GetUnifiedCalendarEventOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendarEvents.update': () => ({
		id: 'calendarEvents.update',
		method: 'PATCH',
		path: '/v2/calendars/{calendar}/events/{eventUid}',
		version: null,
		request: 'json',
		fields: [
			['calendar', 'path', 'calendar'],
			['eventUid', 'path', 'eventUid'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['title', 'body', 'title'],
			['description', 'body', 'description'],
			['attendees', 'body', 'attendees'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				calendar: { type: 'string', enum: ['google'] },
				eventUid: {
					type: 'string',
					description:
						'The Google Calendar event ID. You can retrieve this by getting booking references from the following endpoints: - For team events: https://cal.com/docs/api-reference/v2/orgs-teams-bookings/get-booking-references-for-a-booking - For user events: https://cal.com/docs/api-reference/v2/bookings/get-booking-references-for-a-booking',
				},
				start: {
					type: 'object',
					description:
						'Start date and time of the calendar event with timezone information',
					properties: {
						time: { type: 'string', format: 'date-time' },
						timeZone: { type: 'string' },
					},
				},
				end: {
					type: 'object',
					description:
						'End date and time of the calendar event with timezone information',
					properties: {
						time: { type: 'string', format: 'date-time' },
						timeZone: { type: 'string' },
					},
				},
				title: { type: 'string', description: 'Title of the calendar event' },
				description: {
					type: 'string',
					nullable: true,
					description: 'Detailed description of the calendar event',
				},
				attendees: {
					type: 'array',
					nullable: true,
					description:
						'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
					items: { $ref: 'UpdateCalendarEventAttendee' },
				},
				status: {
					nullable: true,
					description:
						'Status of the event (accepted, pending, declined, cancelled)',
					allOf: [{ $ref: 'CalendarEventStatus' }],
				},
			},
			required: ['calendar', 'eventUid'],
		},
		output: { $ref: 'GetUnifiedCalendarEventOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendars.checkConnection': () => ({
		id: 'calendars.checkConnection',
		method: 'GET',
		path: '/v2/calendars/{calendar}/check',
		version: null,
		request: 'none',
		fields: [['calendar', 'path', 'calendar']],
		input: {
			type: 'object',
			properties: {
				calendar: { type: 'string', enum: ['apple', 'google', 'office365'] },
			},
			required: ['calendar'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendars.checkIcsFeed': () => ({
		id: 'calendars.checkIcsFeed',
		method: 'GET',
		path: '/v2/calendars/ics-feed/check',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendars.disconnect': () => ({
		id: 'calendars.disconnect',
		method: 'POST',
		path: '/v2/calendars/{calendar}/disconnect',
		version: null,
		request: 'json',
		fields: [
			['calendar', 'path', 'calendar'],
			['id', 'body', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				calendar: { type: 'string', enum: ['apple', 'google', 'office365'] },
				id: {
					type: 'integer',
					description:
						'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
				},
			},
			required: ['calendar', 'id'],
		},
		output: { $ref: 'DeletedCalendarCredentialsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendars.getConnectUrl': () => ({
		id: 'calendars.getConnectUrl',
		method: 'GET',
		path: '/v2/calendars/{calendar}/connect',
		version: null,
		request: 'none',
		fields: [
			['calendar', 'path', 'calendar'],
			['isDryRun', 'query', 'isDryRun'],
			['redir', 'query', 'redir'],
		],
		input: {
			type: 'object',
			properties: {
				calendar: { type: 'string', enum: ['office365', 'google'] },
				isDryRun: { type: 'boolean' },
				redir: {
					type: 'string',
					description: 'Redirect URL after successful calendar authorization.',
				},
			},
			required: ['calendar', 'isDryRun'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendars.list': () => ({
		id: 'calendars.list',
		method: 'GET',
		path: '/v2/calendars',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'ConnectedCalendarsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendars.listBusyTimes': () => ({
		id: 'calendars.listBusyTimes',
		method: 'GET',
		path: '/v2/calendars/busy-times',
		version: null,
		request: 'none',
		fields: [
			['loggedInUsersTz', 'query', 'loggedInUsersTz'],
			['timeZone', 'query', 'timeZone'],
			['dateFrom', 'query', 'dateFrom'],
			['dateTo', 'query', 'dateTo'],
			['calendar', 'query', 'calendar'],
		],
		input: {
			type: 'object',
			properties: {
				loggedInUsersTz: {
					type: 'string',
					description:
						'Deprecated: Use timeZone instead. The timezone of the user represented as a string',
				},
				timeZone: {
					type: 'string',
					description:
						'The timezone for the busy times query represented as a string',
				},
				dateFrom: {
					type: 'string',
					description: 'The starting date for the busy times query',
				},
				dateTo: {
					type: 'string',
					description: 'The ending date for the busy times query',
				},
				calendar: {
					type: 'array',
					items: { type: 'string', pattern: '^\\d+,.+$' },
					description:
						'Calendar to load busy times from, formatted as credentialId,externalId. Repeat the parameter to load multiple calendars, e.g. calendar=135,alice@example.com&calendar=200,bob@example.com. At least one calendar is required.',
				},
			},
			required: ['dateFrom', 'dateTo'],
		},
		output: { $ref: 'GetBusyTimesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'calendars.saveCredentials': () => ({
		id: 'calendars.saveCredentials',
		method: 'POST',
		path: '/v2/calendars/{calendar}/credentials',
		version: null,
		request: 'json',
		fields: [
			['calendar', 'path', 'calendar'],
			['username', 'body', 'username'],
			['password', 'body', 'password'],
		],
		input: {
			type: 'object',
			properties: {
				calendar: { type: 'string', enum: ['apple'] },
				username: { type: 'string', minLength: 1 },
				password: { type: 'string', minLength: 1 },
			},
			required: ['calendar', 'password', 'username'],
		},
		output: null,
		empty: true,
		bodyAlternatives: [],
	}),
	'calendars.saveIcsFeed': () => ({
		id: 'calendars.saveIcsFeed',
		method: 'POST',
		path: '/v2/calendars/ics-feed/save',
		version: null,
		request: 'json',
		fields: [
			['urls', 'body', 'urls'],
			['readOnly', 'body', 'readOnly'],
		],
		input: {
			type: 'object',
			properties: {
				urls: {
					type: 'array',
					description: 'An array of ICS URLs',
					minItems: 1,
					items: { type: 'string' },
				},
				readOnly: {
					type: 'boolean',
					description: 'Whether to allowing writing to the calendar or not',
				},
			},
			required: ['urls'],
		},
		output: { $ref: 'CreateIcsFeedOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'conferencing.connect': () => ({
		id: 'conferencing.connect',
		method: 'POST',
		path: '/v2/conferencing/{app}/connect',
		version: null,
		request: 'none',
		fields: [['app', 'path', 'app']],
		input: {
			type: 'object',
			properties: {
				app: {
					type: 'string',
					enum: ['google-meet'],
					description: 'Conferencing application type',
				},
			},
			required: ['app'],
		},
		output: { $ref: 'ConferencingAppOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'conferencing.disconnect': () => ({
		id: 'conferencing.disconnect',
		method: 'DELETE',
		path: '/v2/conferencing/{app}/disconnect',
		version: null,
		request: 'none',
		fields: [['app', 'path', 'app']],
		input: {
			type: 'object',
			properties: {
				app: {
					type: 'string',
					enum: ['google-meet', 'zoom', 'msteams'],
					description: 'Conferencing application type',
				},
			},
			required: ['app'],
		},
		output: { $ref: 'DisconnectConferencingAppOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'conferencing.getAuthUrl': () => ({
		id: 'conferencing.getAuthUrl',
		method: 'GET',
		path: '/v2/conferencing/{app}/oauth/auth-url',
		version: null,
		request: 'none',
		fields: [
			['app', 'path', 'app'],
			['returnTo', 'query', 'returnTo'],
			['onErrorReturnTo', 'query', 'onErrorReturnTo'],
		],
		input: {
			type: 'object',
			properties: {
				app: {
					type: 'string',
					enum: ['zoom', 'msteams'],
					description: 'Conferencing application type',
				},
				returnTo: { type: 'string' },
				onErrorReturnTo: { type: 'string' },
			},
			required: ['app', 'onErrorReturnTo', 'returnTo'],
		},
		output: { $ref: 'GetConferencingAppsOauthUrlResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'conferencing.getDefault': () => ({
		id: 'conferencing.getDefault',
		method: 'GET',
		path: '/v2/conferencing/default',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'GetDefaultConferencingAppOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'conferencing.list': () => ({
		id: 'conferencing.list',
		method: 'GET',
		path: '/v2/conferencing',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'ConferencingAppsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'conferencing.setDefault': () => ({
		id: 'conferencing.setDefault',
		method: 'POST',
		path: '/v2/conferencing/{app}/default',
		version: null,
		request: 'none',
		fields: [['app', 'path', 'app']],
		input: {
			type: 'object',
			properties: {
				app: {
					type: 'string',
					enum: ['google-meet', 'zoom', 'msteams', 'daily-video'],
					description: 'Conferencing application type',
				},
			},
			required: ['app'],
		},
		output: { $ref: 'SetDefaultConferencingAppOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.addTag': () => ({
		id: 'contacts.addTag',
		method: 'POST',
		path: '/v2/contacts/{id}/tags',
		version: null,
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['tagId', 'body', 'tagId'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: "The contact's `id` from `GET /v2/contacts`.",
				},
				tagId: {
					type: 'string',
					format: 'uuid',
					description:
						"The id of one of the user's own tags, from `GET /v2/contacts/tags`.",
				},
			},
			required: ['id', 'tagId'],
		},
		output: { $ref: 'ContactTagChangeOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.create': () => ({
		id: 'contacts.create',
		method: 'POST',
		path: '/v2/contacts',
		version: null,
		request: 'json',
		fields: [
			['email', 'body', 'email'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				email: {
					type: 'string',
					description:
						'The email address to add. It is checked for its format and mail server, and stored lowercased.',
					minLength: 1,
					maxLength: 254,
				},
				name: {
					type: 'string',
					description: "The contact's name. Leave out when there is none.",
					maxLength: 50,
				},
			},
			required: ['email'],
		},
		output: { $ref: 'CreateContactOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.createTag': () => ({
		id: 'contacts.createTag',
		method: 'POST',
		path: '/v2/contacts/tags',
		version: null,
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['color', 'body', 'color'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					description: "The tag's name.",
					minLength: 1,
					maxLength: 50,
				},
				color: {
					type: 'string',
					description: 'A hex color. Leave out for the default.',
					pattern: '^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$',
				},
			},
			required: ['name'],
		},
		output: { $ref: 'CreateContactTagOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.delete': () => ({
		id: 'contacts.delete',
		method: 'DELETE',
		path: '/v2/contacts/{id}',
		version: null,
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: "The contact's `id` from `GET /v2/contacts`.",
				},
			},
			required: ['id'],
		},
		output: { $ref: 'RemoveContactOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.dismissSuggestion': () => ({
		id: 'contacts.dismissSuggestion',
		method: 'POST',
		path: '/v2/contacts/suggestions/dismissals',
		version: null,
		request: 'json',
		fields: [['email', 'body', 'email']],
		input: {
			type: 'object',
			properties: {
				email: {
					type: 'string',
					description:
						"The suggestion's email from `GET /v2/contacts/suggestions`. It is matched without regard to case or surrounding spaces.",
					minLength: 1,
					maxLength: 254,
				},
			},
			required: ['email'],
		},
		output: { $ref: 'DismissContactSuggestionOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.getNote': () => ({
		id: 'contacts.getNote',
		method: 'GET',
		path: '/v2/contacts/{id}/note',
		version: null,
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: "The contact's `id` from `GET /v2/contacts`.",
				},
			},
			required: ['id'],
		},
		output: { $ref: 'GetContactNoteOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.list': () => ({
		id: 'contacts.list',
		method: 'GET',
		path: '/v2/contacts',
		version: null,
		request: 'none',
		fields: [
			['search', 'query', 'search'],
			['contactIds', 'query', 'contactIds'],
			['tagIds', 'query', 'tagIds'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				search: {
					type: 'string',
					maxLength: 100,
					description: "Part of a contact's name or email, to narrow the list.",
				},
				contactIds: {
					type: 'array',
					maxItems: 100,
					items: { type: 'string', format: 'uuid' },
					description:
						'Contact ids from an earlier `GET /v2/contacts`, to list only those contacts. Separate ids with commas, or repeat the parameter once per id.',
				},
				tagIds: {
					type: 'array',
					maxItems: 100,
					items: { type: 'string', format: 'uuid' },
					description:
						'Tag ids from `GET /v2/contacts/tags`, to list only contacts carrying at least one of them. Separate ids with commas, or repeat the parameter once per id.',
				},
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 50,
					description: 'Maximum number of contacts to return.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque cursor from pagination.nextCursor. Omit for the first page; keep the same search, contactIds and tagIds on subsequent pages.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListContactsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.listMeetings': () => ({
		id: 'contacts.listMeetings',
		method: 'GET',
		path: '/v2/contacts/{id}/history',
		version: null,
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['status', 'query', 'status'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: "The contact's `id` from `GET /v2/contacts`.",
				},
				status: {
					type: 'string',
					enum: ['upcoming', 'past'],
					description:
						'Which meetings to list: `upcoming` soonest first, or `past` newest first, from `summary.coveredSince` onwards.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque cursor from pagination.nextCursor. Omit for the first page; keep the same status on subsequent pages.',
				},
			},
			required: ['id', 'status'],
		},
		output: { $ref: 'GetContactHistoryOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.listSuggestions': () => ({
		id: 'contacts.listSuggestions',
		method: 'GET',
		path: '/v2/contacts/suggestions',
		version: null,
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 50,
					description: 'Maximum number of suggestions to return.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque cursor from pagination.nextCursor. Omit for the first page.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListContactSuggestionsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.listTags': () => ({
		id: 'contacts.listTags',
		method: 'GET',
		path: '/v2/contacts/tags',
		version: null,
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 50,
					description: 'Maximum number of tags to return.',
				},
				cursor: {
					type: 'string',
					format: 'uuid',
					description:
						'The pagination.nextCursor value from the previous page. Omit for the first page.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListContactTagsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.removeTag': () => ({
		id: 'contacts.removeTag',
		method: 'DELETE',
		path: '/v2/contacts/{id}/tags/{tagId}',
		version: null,
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['tagId', 'path', 'tagId'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: "The contact's `id` from `GET /v2/contacts`.",
				},
				tagId: {
					type: 'string',
					description: "The tag's `id` from the contact's `tags`.",
				},
			},
			required: ['id', 'tagId'],
		},
		output: { $ref: 'ContactTagChangeOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'contacts.update': () => ({
		id: 'contacts.update',
		method: 'PATCH',
		path: '/v2/contacts/{id}',
		version: null,
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['name', 'body', 'name'],
			['note', 'body', 'note'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: "The contact's `id` from `GET /v2/contacts`.",
				},
				name: {
					type: 'string',
					description:
						"The contact's new name. A contact on Cal (`type: calUser`) can't have its name changed.",
					minLength: 1,
					maxLength: 50,
				},
				note: {
					type: 'string',
					nullable: true,
					description:
						"The user's private note on the contact, which replaces the stored note. To add to it, read it with `GET /v2/contacts/{id}/note` and send the whole new note. An empty string or null clears it. It is trimmed, and scripts and event handlers are removed, as on the Contacts page. Any contact can have a note, including one on Cal.",
					maxLength: 2000,
				},
			},
			required: ['id'],
		},
		output: { $ref: 'UpdateContactOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'credits.charge': () => ({
		id: 'credits.charge',
		method: 'POST',
		path: '/v2/credits/charge',
		version: null,
		request: 'json',
		fields: [
			['credits', 'body', 'credits'],
			['creditFor', 'body', 'creditFor'],
			['externalRef', 'body', 'externalRef'],
		],
		input: {
			type: 'object',
			properties: {
				credits: {
					type: 'number',
					description: 'Number of credits to charge',
					minimum: 1,
					maximum: 10000,
				},
				creditFor: {
					type: 'string',
					description: 'What the credits are being charged for',
					enum: ['SMS', 'CAL_AI_PHONE_CALL', 'AI_AGENT'],
				},
				externalRef: {
					type: 'string',
					description: 'Unique external reference for idempotency',
					minLength: 1,
					maxLength: 255,
				},
			},
			required: ['creditFor', 'credits'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'credits.getAvailable': () => ({
		id: 'credits.getAvailable',
		method: 'GET',
		path: '/v2/credits/available',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'destinationCalendars.update': () => ({
		id: 'destinationCalendars.update',
		method: 'PUT',
		path: '/v2/destination-calendars',
		version: null,
		request: 'json',
		fields: [
			['integration', 'body', 'integration'],
			['externalId', 'body', 'externalId'],
			['delegationCredentialId', 'body', 'delegationCredentialId'],
		],
		input: {
			type: 'object',
			properties: {
				integration: {
					type: 'string',
					description:
						'The calendar service you want to integrate, as returned by the /calendars endpoint',
					enum: ['apple_calendar', 'google_calendar', 'office365_calendar'],
				},
				externalId: {
					type: 'string',
					description:
						'Unique identifier used to represent the specific calendar, as returned by the /calendars endpoint',
				},
				delegationCredentialId: { type: 'string' },
			},
			required: ['externalId', 'integration'],
		},
		output: { $ref: 'DestinationCalendarsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'discover.bookBusiness': () => ({
		id: 'discover.bookBusiness',
		method: 'POST',
		path: '/v2/discover/booking-jobs',
		version: null,
		request: 'json',
		fields: [
			['businessUrl', 'body', 'businessUrl'],
			['service', 'body', 'service'],
			['area', 'body', 'area'],
			['daysFromToday', 'body', 'daysFromToday'],
			['partOfDay', 'body', 'partOfDay'],
			['budgetDollars', 'body', 'budgetDollars'],
			['idempotencyKey', 'body', 'idempotencyKey'],
		],
		input: {
			type: 'object',
			properties: {
				businessUrl: {
					type: 'string',
					description:
						"The business's URL, exactly as a `search_listings` web business gave it in `webBusinesses[].url`. Only a business found by your own search in the last 24 hours can be booked.",
					maxLength: 2048,
				},
				service: {
					type: 'string',
					description: 'What to book, in plain words, such as `haircut`.',
					minLength: 1,
					maxLength: 80,
				},
				area: {
					type: 'string',
					description:
						"The user's area as they gave it: a ZIP code, neighborhood or city.",
					minLength: 1,
					maxLength: 120,
				},
				daysFromToday: {
					type: 'number',
					description:
						'The day the user asked for, in days from today in their saved time zone: `0` today, `1` tomorrow.',
					minimum: 0,
					maximum: 60,
				},
				partOfDay: {
					type: 'string',
					description:
						"The part of that day the user asked for, on the business's local clock; `any` when they did not say.",
					enum: ['morning', 'afternoon', 'evening', 'any'],
				},
				budgetDollars: {
					type: 'number',
					description:
						'The most the user wants to pay for the service, in US dollars, when they said so.',
					minimum: 1,
					maximum: 100000,
				},
				idempotencyKey: {
					type: 'string',
					description:
						'A key you generate once per booking, such as a UUID. Send the same key to retry the same request: you get its job back, and no second job starts.',
					minLength: 1,
					maxLength: 100,
				},
			},
			required: [
				'area',
				'businessUrl',
				'daysFromToday',
				'idempotencyKey',
				'partOfDay',
				'service',
			],
		},
		output: { $ref: 'CreateDiscoverBookingJobOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'discover.callBusiness': () => ({
		id: 'discover.callBusiness',
		method: 'POST',
		path: '/v2/discover/business-calls',
		version: null,
		request: 'json',
		fields: [
			['businessUrl', 'body', 'businessUrl'],
			['service', 'body', 'service'],
			['timing', 'body', 'timing'],
			['staff', 'body', 'staff'],
			['notes', 'body', 'notes'],
			['daysFromToday', 'body', 'daysFromToday'],
			['callerName', 'body', 'callerName'],
		],
		input: {
			type: 'object',
			properties: {
				businessUrl: {
					type: 'string',
					description:
						"The business's URL, exactly as a `search_listings` web business gave it in `webBusinesses[].url`. Only a business found by your own search in the last 24 hours can be called.",
					maxLength: 2048,
				},
				service: {
					type: 'string',
					description:
						'What to book, in plain words, such as `upright piano full tuning and pitch raise`. Put when the user can come in `timing`, the staff member they asked for in `staff` and their booking details in `notes`. Never put contact details (phone, email, address) in it.',
					minLength: 1,
					maxLength: 120,
				},
				timing: {
					type: 'string',
					description:
						'When the user can come, in their words, such as `Thursday after 5 or Friday morning`. Leave it out when they named no window. Never put contact details in it.',
					minLength: 1,
					maxLength: 120,
				},
				staff: {
					type: 'string',
					description:
						"The staff member the user asked for, in their words, such as `Sam`. Leave it out when they named none; never take one from the business's page.",
					minLength: 1,
					maxLength: 80,
				},
				notes: {
					type: 'string',
					description:
						'Booking details the user gave for this booking, such as `allergic to lavender`. Only what they said, never contact details. Leave it out when they gave none.',
					minLength: 1,
					maxLength: 200,
				},
				daysFromToday: {
					type: 'number',
					description:
						'The day the user asked for, in days from today in their saved time zone: 0 today, 1 tomorrow. Cal asks the business for that date. Leave it out when the user named no day.',
					minimum: 0,
					maximum: 60,
				},
				callerName: {
					type: 'string',
					description:
						'The name the user gave for themselves, which Cal gives on the call. Leave it out to use the account name; never a name from a search result.',
					minLength: 1,
					maxLength: 80,
				},
			},
			required: ['businessUrl', 'service'],
		},
		output: { $ref: 'CallDiscoverBusinessOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'discover.getListings': () => ({
		id: 'discover.getListings',
		method: 'GET',
		path: '/v2/discover/listings',
		version: null,
		request: 'none',
		fields: [
			['ids', 'query', 'ids'],
			['includeNextAvailable', 'query', 'includeNextAvailable'],
		],
		input: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					minItems: 1,
					maxItems: 50,
					items: { type: 'integer', minimum: 1, maximum: 2147483647 },
					description:
						'Discover listing ids, such as the `listingId` values a Discover search returned. Repeat the parameter (`ids=12&ids=34`) or separate the ids with commas (`ids=12,34`). Duplicates are read once.',
				},
				includeNextAvailable: {
					type: 'boolean',
					description:
						"Also look up each listing's earliest open slot in the next 7 days. Only the first 10 listings are checked, so list the ones you care about first.",
				},
			},
			required: ['ids'],
		},
		output: { $ref: 'GetDiscoverListingsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'discover.listFavorites': () => ({
		id: 'discover.listFavorites',
		method: 'GET',
		path: '/v2/discover/favorites',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'ListDiscoverFavoritesOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'discover.requestService': () => ({
		id: 'discover.requestService',
		method: 'POST',
		path: '/v2/discover/service-requests',
		version: null,
		request: 'json',
		fields: [
			['service', 'body', 'service'],
			['category', 'body', 'category'],
			['subcategory', 'body', 'subcategory'],
			['searchedArea', 'body', 'searchedArea'],
		],
		input: {
			type: 'object',
			properties: {
				service: {
					type: 'string',
					description:
						"The service in two or three words, as a provider would list it, such as dentist or piano lessons. Never the user's own words or personal details.",
					minLength: 1,
					maxLength: 80,
				},
				category: {
					type: 'string',
					description: 'The Discover category it belongs to.',
					enum: [
						'medical',
						'barbers',
						'coaching',
						'consulting',
						'lessons',
						'pets',
						'sports',
						'dance',
						'social',
						'online-services',
						'saas',
						'home-services',
						'other',
					],
				},
				subcategory: {
					type: 'string',
					description:
						'The subcategory slug within that category, when one fits. A subcategory outside the category is ignored.',
					maxLength: 64,
					pattern: '^[a-z0-9-]+$',
				},
				searchedArea: {
					type: 'string',
					description:
						'The `searchedArea` a `search_listings` (`GET /v2/discover/listings/search`) result returned when it found nothing, copied as given; it decides the region the request is matched in, and a repeat returns the open request only from the same region. Leave it out when there was none.',
					maxLength: 120,
				},
			},
			required: ['category', 'service'],
		},
		output: { $ref: 'RecordDiscoverServiceRequestOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'discover.search': () => ({
		id: 'discover.search',
		method: 'GET',
		path: '/v2/discover/listings/search',
		version: null,
		request: 'none',
		fields: [
			['category', 'query', 'category'],
			['subcategory', 'query', 'subcategory'],
			['query', 'query', 'query'],
			['neighborhood', 'query', 'neighborhood'],
			['onlineOnly', 'query', 'onlineOnly'],
			['localQuery', 'query', 'localQuery'],
			['area', 'query', 'area'],
			['maximumPrice', 'query', 'maximumPrice'],
			['maximumDurationMinutes', 'query', 'maximumDurationMinutes'],
			['availableWithin', 'query', 'availableWithin'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					enum: [
						'medical',
						'barbers',
						'coaching',
						'consulting',
						'lessons',
						'pets',
						'sports',
						'dance',
						'social',
						'online-services',
						'saas',
						'home-services',
						'other',
					],
					description:
						'The Discover category the need maps to, such as `medical` for tooth pain.',
				},
				subcategory: {
					type: 'string',
					enum: [
						'dentistry',
						'therapy',
						'physiotherapy',
						'nutrition',
						'somatic-and-breathwork',
						'doula',
						'general-care',
						'haircuts',
						'beard-and-shave',
						'coloring',
						'kids-cuts',
						'nails',
						'waxing',
						'lashes',
						'skin-and-spa',
						'massage',
						'tattoo',
						'life',
						'career',
						'executive',
						'mindset',
						'spiritual',
						'business',
						'tech-and-ai',
						'finance-and-tax',
						'legal',
						'real-estate',
						'marketing',
						'hr',
						'academic',
						'language',
						'music-and-voice',
						'arts',
						'chess',
						'veterinary',
						'grooming',
						'training',
						'sitting',
						'fitness',
						'yoga',
						'tennis',
						'swimming',
						'skiing',
						'salsa',
						'ballet',
						'hip-hop',
						'ballroom',
						'clubs',
						'workshops',
						'networking',
						'tours',
						'photoshoots-and-studios',
						'pop-ups-and-showrooms',
						'design',
						'development',
						'writing',
						'virtual-assistance',
						'legal-advice',
						'product-demos',
						'onboarding',
						'customer-support',
						'sales',
						'cleaning',
						'repairs',
						'heating-and-cooling',
						'inspections',
						'auto',
					],
					description:
						"A subcategory of `category`, such as `dentistry` under `medical`. Ignored without its category, and named in `ignoredFilters` when it is not one of the category's.",
				},
				query: {
					type: 'string',
					maxLength: 100,
					description:
						'Free text matched against the title, description, provider and subcategory. Never a place.',
				},
				neighborhood: {
					type: 'string',
					maxLength: 80,
					description:
						'A neighborhood of a launch region, such as `Capitol Hill`, for in-person listings there only. An unknown name comes back in `ignoredFilters`.',
				},
				onlineOnly: {
					type: 'boolean',
					description:
						'Keep only online listings and search them everywhere, whatever `area` says. Online searches never fall back to the web.',
				},
				localQuery: {
					type: 'string',
					maxLength: 100,
					description:
						"For the web fallback, the need in the area's local language when it is not English, such as `Zahnarzt` for a dentist in Hamburg.",
				},
				area: {
					type: 'string',
					maxLength: 80,
					description:
						'The place to search around: a ZIP code, neighborhood or city. Without it, the search uses your saved ZIP code, and answers `areaNeeded` when there is none. Pass `anywhere` for results from anywhere.',
				},
				maximumPrice: {
					type: 'number',
					minimum: 0,
					description:
						'The highest price, in whole currency units: 50 means $50, 0 means free only.',
				},
				maximumDurationMinutes: {
					type: 'number',
					minimum: 1,
					description: 'The longest session, in minutes.',
				},
				availableWithin: {
					type: 'string',
					enum: ['today', 'tomorrow', 'this_week'],
					description:
						'Only listings with a real open slot in this window, in your saved time zone. `this_week` means the next 7 days.',
				},
			},
			required: [],
		},
		output: { $ref: 'SearchDiscoverListingsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypePrivateLinks.create': () => ({
		id: 'eventTypePrivateLinks.create',
		method: 'POST',
		path: '/v2/event-types/{eventTypeId}/private-links',
		version: '2024-09-04',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['expiresAt', 'body', 'expiresAt'],
			['maxUsageCount', 'body', 'maxUsageCount'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				expiresAt: {
					type: 'string',
					format: 'date-time',
					description: 'Expiration date for time-based links',
				},
				maxUsageCount: {
					type: 'number',
					description:
						'Maximum number of times the link can be used. Pass `-1` to opt out of the count cap (the link is then gated only by `expiresAt`, or unbounded if that is also unset). If omitted and expiresAt is not provided, defaults to 1 (one time use).',
				},
			},
			required: ['eventTypeId'],
		},
		output: { $ref: 'CreatePrivateLinkOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypePrivateLinks.delete': () => ({
		id: 'eventTypePrivateLinks.delete',
		method: 'DELETE',
		path: '/v2/event-types/{eventTypeId}/private-links/{linkId}',
		version: '2024-09-04',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['linkId', 'path', 'linkId'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				linkId: { type: 'string' },
			},
			required: ['eventTypeId', 'linkId'],
		},
		output: { $ref: 'DeletePrivateLinkOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypePrivateLinks.list': () => ({
		id: 'eventTypePrivateLinks.list',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/private-links',
		version: '2024-09-04',
		request: 'none',
		fields: [['eventTypeId', 'path', 'eventTypeId']],
		input: {
			type: 'object',
			properties: { eventTypeId: { type: 'number' } },
			required: ['eventTypeId'],
		},
		output: { $ref: 'GetPrivateLinksOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypePrivateLinks.update': () => ({
		id: 'eventTypePrivateLinks.update',
		method: 'PATCH',
		path: '/v2/event-types/{eventTypeId}/private-links/{linkId}',
		version: '2024-09-04',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['linkId', 'path', 'linkId'],
			['expiresAt', 'body', 'expiresAt'],
			['maxUsageCount', 'body', 'maxUsageCount'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				linkId: { type: 'string' },
				expiresAt: {
					type: 'string',
					format: 'date-time',
					description: 'New expiration date for time-based links',
				},
				maxUsageCount: {
					type: 'number',
					description:
						'New maximum number of times the link can be used. Pass `-1` to opt out of the count cap.',
				},
			},
			required: ['eventTypeId', 'linkId'],
		},
		output: { $ref: 'UpdatePrivateLinkOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeSequences.book': () => ({
		id: 'eventTypeSequences.book',
		method: 'POST',
		path: '/v2/event-type-sequences/{uid}/bookings',
		version: null,
		request: 'json',
		fields: [
			['uid', 'path', 'uid'],
			['idempotencyKey', 'header', 'Idempotency-Key'],
			['start', 'body', 'start'],
			['attendee', 'body', 'attendee'],
			['bookingFieldsResponses', 'body', 'bookingFieldsResponses'],
			['emailVerificationCode', 'body', 'emailVerificationCode'],
		],
		input: {
			type: 'object',
			properties: {
				uid: {
					type: 'string',
					format: 'uuid',
					description: "The sequence's `uid`.",
				},
				idempotencyKey: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'A stable key to replay the same sequence booking without creating another one.',
				},
				start: {
					type: 'string',
					format: 'date-time',
					description:
						"When the first segment starts, as an RFC 3339 date-time with an offset (`Z` or `±HH:MM`), as `GET /v2/event-type-sequences/{uid}/slots` returns it. A day that doesn't exist, such as February 31, is refused. The other segments follow back to back.",
				},
				attendee: { $ref: 'BookEventTypeSequenceAttendeeInput' },
				bookingFieldsResponses: {
					type: 'object',
					description:
						"Answers to the sequence's `bookingFields`, keyed by their `slug`. A `null` answer is read as an empty one, as on `/v2/bookings`. Each segment receives only the answers to its own event type's questions. Guests are added through a `guests` field when a segment asks for one; name and email come from `attendee`.",
					additionalProperties: true,
				},
				emailVerificationCode: {
					type: 'string',
					description:
						"The code sent to the booker's email, required when any segment's event type asks the booker to verify their email. One code is checked for every such segment.",
					maxLength: 32,
				},
			},
			required: ['attendee', 'start', 'uid'],
		},
		output: { $ref: 'SequenceBookingResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeSequences.get': () => ({
		id: 'eventTypeSequences.get',
		method: 'GET',
		path: '/v2/event-type-sequences/{uid}',
		version: null,
		request: 'none',
		fields: [['uid', 'path', 'uid']],
		input: {
			type: 'object',
			properties: {
				uid: {
					type: 'string',
					format: 'uuid',
					description: "The sequence's `uid`.",
				},
			},
			required: ['uid'],
		},
		output: { $ref: 'PublicEventTypeSequenceResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeSequences.listSlots': () => ({
		id: 'eventTypeSequences.listSlots',
		method: 'GET',
		path: '/v2/event-type-sequences/{uid}/slots',
		version: null,
		request: 'none',
		fields: [
			['uid', 'path', 'uid'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['timeZone', 'query', 'timeZone'],
		],
		input: {
			type: 'object',
			properties: {
				uid: {
					type: 'string',
					format: 'uuid',
					description: "The sequence's `uid`.",
				},
				start: {
					type: 'string',
					description:
						'Time starting from which available slots should be checked. Must be in UTC timezone as ISO 8601 datestring. You can pass date without hours which defaults to start of day or specify hours: 2024-08-13 (will have hours 00:00:00 aka at very beginning of the date) or you can specify hours manually like 2024-08-13T09:00:00Z',
				},
				end: {
					type: 'string',
					description:
						'Time until which available slots should be checked. Must be in UTC timezone as ISO 8601 datestring. You can pass date without hours which defaults to end of day or specify hours: 2024-08-20 (will have hours 23:59:59 aka at the very end of the date) or you can specify hours manually like 2024-08-20T18:00:00Z',
				},
				timeZone: {
					type: 'string',
					description:
						'Time zone in which the available slots should be returned. Defaults to UTC.',
				},
			},
			required: ['end', 'start', 'uid'],
		},
		output: { $ref: 'GetSequenceSlotsResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeWebhooks.create': () => ({
		id: 'eventTypeWebhooks.create',
		method: 'POST',
		path: '/v2/event-types/{eventTypeId}/webhooks',
		version: null,
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['payloadTemplate', 'body', 'payloadTemplate'],
			['active', 'body', 'active'],
			['subscriberUrl', 'body', 'subscriberUrl'],
			['triggers', 'body', 'triggers'],
			['secret', 'body', 'secret'],
			['customHeaders', 'body', 'customHeaders'],
			['version', 'body', 'version'],
			['time', 'body', 'time'],
			['timeUnit', 'body', 'timeUnit'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				payloadTemplate: {
					type: 'string',
					description:
						'The template of the payload that will be sent to the subscriberUrl, check cal.com/help/webhooks for more information',
				},
				active: { type: 'boolean' },
				subscriberUrl: { type: 'string' },
				triggers: {
					type: 'array',
					items: {
						type: 'string',
						enum: [
							'BOOKING_CREATED',
							'BOOKING_PAYMENT_INITIATED',
							'BOOKING_PAID',
							'BOOKING_RESCHEDULED',
							'BOOKING_REQUESTED',
							'BOOKING_CANCELLED',
							'BOOKING_REJECTED',
							'BOOKING_SEAT_REJECTED',
							'BOOKING_NO_SHOW_UPDATED',
							'BOOKING_LOCATION_UPDATED',
							'BOOKING_TITLE_UPDATED',
							'BOOKING_REASSIGNED',
							'BOOKING_SEAT_ACCEPTED',
							'FORM_SUBMITTED',
							'MEETING_ENDED',
							'MEETING_STARTED',
							'RECORDING_READY',
							'INSTANT_MEETING',
							'INSTANT_MEETING_ACCEPTED',
							'RECORDING_TRANSCRIPTION_GENERATED',
							'OOO_CREATED',
							'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
							'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
							'FORM_SUBMITTED_NO_EVENT',
							'ROUTING_FORM_FALLBACK_HIT',
							'DELEGATION_CREDENTIAL_ERROR',
							'WRONG_ASSIGNMENT_REPORT',
							'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED',
							'DELEGATION_CREDENTIAL_ROTATION_REQUIRED',
							'DELEGATION_CREDENTIAL_SECRET_ROTATED',
							'CALENDAR_ENTRY_REJECTED',
							'CAL_EVENT_REGISTRATION_REQUESTED',
							'CAL_EVENT_REGISTRATION_CONFIRMED',
							'CAL_EVENT_REGISTRATION_WAITLISTED',
							'CAL_EVENT_REGISTRATION_DECLINED',
							'CAL_EVENT_REGISTRATION_CANCELLED',
							'SEQUENCE_BOOKING_CREATED',
						],
					},
				},
				secret: { type: 'string' },
				customHeaders: {
					type: 'array',
					description:
						'Static HTTP headers sent on every webhook delivery (e.g. Authorization). Max 10 headers, values up to 4 KiB, stored encrypted and redacted on read. Changing `subscriberUrl` drops the stored values unless you send them again. An instance without the webhook header keyring (`CALCOM_KEYRING_WEBHOOK_HEADERS`) answers 400 to any request that sends headers.',
					items: { $ref: 'WebhookCustomHeaderInput' },
				},
				version: {
					type: 'string',
					description:
						"The payload format version of the webhook. Version 2026-07-27 adds generated ICS calendar content (`attendeeIcsContent`, `organizerIcsContent`) to BOOKING_CREATED, BOOKING_RESCHEDULED, BOOKING_CANCELLED, BOOKING_SEAT_ACCEPTED, and BOOKING_PAID (when the payment accepted the booking) payloads. Every version's builder-produced payload carries a `payload.platformOAuthClientId` field naming the owning platform OAuth client (`null` for non-platform events; for the flat-delivered MEETING_STARTED/MEETING_ENDED bodies the field appears at the top level of the body). Zapier deliveries, custom payload templates that do not reference the field, the `AFTER_HOSTS_CAL_VIDEO_NO_SHOW` / `AFTER_GUESTS_CAL_VIDEO_NO_SHOW` bodies (delivered verbatim from the fire-time blob, never built) and the legacy `FORM_SUBMITTED_NO_EVENT` fallback delivery omit it.",
					enum: ['2021-10-20', '2026-07-27'],
				},
				time: {
					type: 'number',
					description:
						'How long after the booking start time the no-show triggers are evaluated. Required, together with timeUnit, when subscribing to AFTER_HOSTS_CAL_VIDEO_NO_SHOW or AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
					minimum: 1,
				},
				timeUnit: {
					type: 'string',
					description: 'The unit of the no-show time value',
					enum: ['DAY', 'HOUR', 'MINUTE'],
				},
			},
			required: ['active', 'eventTypeId', 'subscriberUrl', 'triggers'],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeWebhooks.delete': () => ({
		id: 'eventTypeWebhooks.delete',
		method: 'DELETE',
		path: '/v2/event-types/{eventTypeId}/webhooks/{webhookId}',
		version: null,
		request: 'none',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['eventTypeId', 'path', 'eventTypeId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: { type: 'string' },
				eventTypeId: { type: 'number' },
			},
			required: ['eventTypeId', 'webhookId'],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeWebhooks.deleteAll': () => ({
		id: 'eventTypeWebhooks.deleteAll',
		method: 'DELETE',
		path: '/v2/event-types/{eventTypeId}/webhooks',
		version: null,
		request: 'none',
		fields: [['eventTypeId', 'path', 'eventTypeId']],
		input: {
			type: 'object',
			properties: { eventTypeId: { type: 'number' } },
			required: ['eventTypeId'],
		},
		output: { $ref: 'DeleteManyWebhooksOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeWebhooks.get': () => ({
		id: 'eventTypeWebhooks.get',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/webhooks/{webhookId}',
		version: null,
		request: 'none',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['eventTypeId', 'path', 'eventTypeId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: { type: 'string' },
				eventTypeId: { type: 'number' },
			},
			required: ['eventTypeId', 'webhookId'],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeWebhooks.list': () => ({
		id: 'eventTypeWebhooks.list',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/webhooks',
		version: null,
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				take: {
					type: 'number',
					minimum: 1,
					maximum: 250,
					description: 'Maximum number of items to return',
				},
				skip: {
					type: 'number',
					minimum: 0,
					description: 'Number of items to skip',
				},
			},
			required: ['eventTypeId'],
		},
		output: { $ref: 'EventTypeWebhooksOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypeWebhooks.update': () => ({
		id: 'eventTypeWebhooks.update',
		method: 'PATCH',
		path: '/v2/event-types/{eventTypeId}/webhooks/{webhookId}',
		version: null,
		request: 'json',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['eventTypeId', 'path', 'eventTypeId'],
			['payloadTemplate', 'body', 'payloadTemplate'],
			['active', 'body', 'active'],
			['subscriberUrl', 'body', 'subscriberUrl'],
			['triggers', 'body', 'triggers'],
			['secret', 'body', 'secret'],
			['customHeaders', 'body', 'customHeaders'],
			['version', 'body', 'version'],
			['time', 'body', 'time'],
			['timeUnit', 'body', 'timeUnit'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: { type: 'string' },
				eventTypeId: { type: 'number' },
				payloadTemplate: {
					type: 'string',
					description:
						'The template of the payload that will be sent to the subscriberUrl, check cal.com/help/webhooks for more information',
				},
				active: { type: 'boolean' },
				subscriberUrl: { type: 'string' },
				triggers: {
					type: 'array',
					items: {
						type: 'string',
						enum: [
							'BOOKING_CREATED',
							'BOOKING_PAYMENT_INITIATED',
							'BOOKING_PAID',
							'BOOKING_RESCHEDULED',
							'BOOKING_REQUESTED',
							'BOOKING_CANCELLED',
							'BOOKING_REJECTED',
							'BOOKING_SEAT_REJECTED',
							'BOOKING_NO_SHOW_UPDATED',
							'BOOKING_LOCATION_UPDATED',
							'BOOKING_TITLE_UPDATED',
							'BOOKING_REASSIGNED',
							'BOOKING_SEAT_ACCEPTED',
							'FORM_SUBMITTED',
							'MEETING_ENDED',
							'MEETING_STARTED',
							'RECORDING_READY',
							'INSTANT_MEETING',
							'INSTANT_MEETING_ACCEPTED',
							'RECORDING_TRANSCRIPTION_GENERATED',
							'OOO_CREATED',
							'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
							'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
							'FORM_SUBMITTED_NO_EVENT',
							'ROUTING_FORM_FALLBACK_HIT',
							'DELEGATION_CREDENTIAL_ERROR',
							'WRONG_ASSIGNMENT_REPORT',
							'DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED',
							'DELEGATION_CREDENTIAL_ROTATION_REQUIRED',
							'DELEGATION_CREDENTIAL_SECRET_ROTATED',
							'CALENDAR_ENTRY_REJECTED',
							'CAL_EVENT_REGISTRATION_REQUESTED',
							'CAL_EVENT_REGISTRATION_CONFIRMED',
							'CAL_EVENT_REGISTRATION_WAITLISTED',
							'CAL_EVENT_REGISTRATION_DECLINED',
							'CAL_EVENT_REGISTRATION_CANCELLED',
							'SEQUENCE_BOOKING_CREATED',
						],
					},
				},
				secret: { type: 'string' },
				customHeaders: {
					type: 'array',
					description:
						'Static HTTP headers sent on every webhook delivery (e.g. Authorization). Max 10 headers, values up to 4 KiB, stored encrypted and redacted on read. Changing `subscriberUrl` drops the stored values unless you send them again. An instance without the webhook header keyring (`CALCOM_KEYRING_WEBHOOK_HEADERS`) answers 400 to any request that sends headers.',
					items: { $ref: 'WebhookCustomHeaderInput' },
				},
				version: {
					type: 'string',
					description:
						"The payload format version of the webhook. Version 2026-07-27 adds generated ICS calendar content (`attendeeIcsContent`, `organizerIcsContent`) to BOOKING_CREATED, BOOKING_RESCHEDULED, BOOKING_CANCELLED, BOOKING_SEAT_ACCEPTED, and BOOKING_PAID (when the payment accepted the booking) payloads. Every version's builder-produced payload carries a `payload.platformOAuthClientId` field naming the owning platform OAuth client (`null` for non-platform events; for the flat-delivered MEETING_STARTED/MEETING_ENDED bodies the field appears at the top level of the body). Zapier deliveries, custom payload templates that do not reference the field, the `AFTER_HOSTS_CAL_VIDEO_NO_SHOW` / `AFTER_GUESTS_CAL_VIDEO_NO_SHOW` bodies (delivered verbatim from the fire-time blob, never built) and the legacy `FORM_SUBMITTED_NO_EVENT` fallback delivery omit it.",
					enum: ['2021-10-20', '2026-07-27'],
				},
				time: {
					type: 'number',
					description:
						'How long after the booking start time the no-show triggers are evaluated. Required, together with timeUnit, when subscribing to AFTER_HOSTS_CAL_VIDEO_NO_SHOW or AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
					minimum: 1,
				},
				timeUnit: {
					type: 'string',
					description: 'The unit of the no-show time value',
					enum: ['DAY', 'HOUR', 'MINUTE'],
				},
			},
			required: ['eventTypeId', 'webhookId'],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.create': () => ({
		id: 'eventTypes.create',
		method: 'POST',
		path: '/v2/event-types',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['calendarInvites', 'body', 'calendarInvites'],
			['lengthInMinutes', 'body', 'lengthInMinutes'],
			['lengthInMinutesOptions', 'body', 'lengthInMinutesOptions'],
			['title', 'body', 'title'],
			['slug', 'body', 'slug'],
			['description', 'body', 'description'],
			['slotInterval', 'body', 'slotInterval'],
			['minimumBookingNotice', 'body', 'minimumBookingNotice'],
			['beforeEventBuffer', 'body', 'beforeEventBuffer'],
			['afterEventBuffer', 'body', 'afterEventBuffer'],
			['scheduleId', 'body', 'scheduleId'],
			['bookingLimitsCount', 'body', 'bookingLimitsCount'],
			['bookerActiveBookingsLimit', 'body', 'bookerActiveBookingsLimit'],
			['onlyShowFirstAvailableSlot', 'body', 'onlyShowFirstAvailableSlot'],
			['bookingLimitsDuration', 'body', 'bookingLimitsDuration'],
			['bookingWindow', 'body', 'bookingWindow'],
			['offsetStart', 'body', 'offsetStart'],
			['bookerLayouts', 'body', 'bookerLayouts'],
			['confirmationPolicy', 'body', 'confirmationPolicy'],
			['recurrence', 'body', 'recurrence'],
			[
				'requiresBookerEmailVerification',
				'body',
				'requiresBookerEmailVerification',
			],
			[
				'skipAttendeeEmailDeliverabilityCheck',
				'body',
				'skipAttendeeEmailDeliverabilityCheck',
			],
			['emailSettings', 'body', 'emailSettings'],
			['hideCalendarNotes', 'body', 'hideCalendarNotes'],
			[
				'lockTimeZoneToggleOnBookingPage',
				'body',
				'lockTimeZoneToggleOnBookingPage',
			],
			['color', 'body', 'color'],
			['seats', 'body', 'seats'],
			['customName', 'body', 'customName'],
			['destinationCalendar', 'body', 'destinationCalendar'],
			['useDestinationCalendarEmail', 'body', 'useDestinationCalendarEmail'],
			['hideCalendarEventDetails', 'body', 'hideCalendarEventDetails'],
			['successRedirectUrl', 'body', 'successRedirectUrl'],
			['hideOrganizerEmail', 'body', 'hideOrganizerEmail'],
			['calVideoSettings', 'body', 'calVideoSettings'],
			['hidden', 'body', 'hidden'],
			[
				'bookingRequiresAuthentication',
				'body',
				'bookingRequiresAuthentication',
			],
			['disableCancelling', 'body', 'disableCancelling'],
			['disableRescheduling', 'body', 'disableRescheduling'],
			['interfaceLanguage', 'body', 'interfaceLanguage'],
			['weekStart', 'body', 'weekStart'],
			[
				'allowReschedulingPastBookings',
				'body',
				'allowReschedulingPastBookings',
			],
			[
				'allowReschedulingCancelledBookings',
				'body',
				'allowReschedulingCancelledBookings',
			],
			['showOptimizedSlots', 'body', 'showOptimizedSlots'],
			['useIsolatedAvailability', 'body', 'useIsolatedAvailability'],
			['privateNoteEnabled', 'body', 'privateNoteEnabled'],
			['privateNoteMode', 'body', 'privateNoteMode'],
			['privateNoteTemplate', 'body', 'privateNoteTemplate'],
			['locations', 'body', 'locations'],
			['bookingFields', 'body', 'bookingFields'],
			['crm', 'body', 'crm'],
		],
		input: {
			type: 'object',
			properties: {
				calendarInvites: {
					description:
						'Write-only host and guest calendar-invite description settings. These are saved separately from the event type and are not returned by event-type read endpoints.',
					allOf: [{ $ref: 'CalendarInvitesInput_2024_06_14' }],
				},
				lengthInMinutes: { type: 'number', minimum: 1 },
				lengthInMinutesOptions: {
					type: 'array',
					description:
						'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
					minItems: 1,
					uniqueItems: true,
					items: { type: 'number', minimum: 1 },
				},
				title: { type: 'string' },
				slug: { type: 'string' },
				description: { type: 'string' },
				slotInterval: {
					type: 'number',
					description:
						'Number representing length of each slot when event is booked. By default it equal length of the event type. If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
				},
				minimumBookingNotice: {
					type: 'number',
					description:
						'Minimum number of minutes before the event that a booking can be made.',
					minimum: 0,
				},
				beforeEventBuffer: {
					type: 'number',
					description:
						'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
				},
				afterEventBuffer: {
					type: 'number',
					description:
						'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
				},
				scheduleId: {
					type: 'number',
					description:
						"If you want that this event has different schedule than user's default one you can specify it here.",
				},
				bookingLimitsCount: {
					description: 'Limit how many times this event can be booked',
					oneOf: [
						{ $ref: 'BaseBookingLimitsCount_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				bookerActiveBookingsLimit: {
					description:
						'Limit the number of active bookings a booker can make for this event type.',
					oneOf: [
						{ $ref: 'BookerActiveBookingsLimit_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				onlyShowFirstAvailableSlot: {
					type: 'boolean',
					description:
						'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
				},
				bookingLimitsDuration: {
					description:
						'Limit total amount of time that this event can be booked',
					oneOf: [
						{ $ref: 'BaseBookingLimitsDuration_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				bookingWindow: {
					description: 'Limit how far in the future this event can be booked',
					oneOf: [
						{ $ref: 'BusinessDaysWindow_2024_06_14' },
						{ $ref: 'CalendarDaysWindow_2024_06_14' },
						{ $ref: 'RangeWindow_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				offsetStart: {
					type: 'number',
					description:
						'Offset timeslots shown to bookers by a specified number of minutes',
					minimum: 0,
				},
				bookerLayouts: {
					description:
						'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
					allOf: [{ $ref: 'BookerLayouts_2024_06_14' }],
				},
				confirmationPolicy: {
					description:
						'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
					oneOf: [
						{ $ref: 'BaseConfirmationPolicy_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				recurrence: {
					description: 'Create a recurring event type.',
					oneOf: [
						{ $ref: 'Recurrence_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				requiresBookerEmailVerification: { type: 'boolean' },
				skipAttendeeEmailDeliverabilityCheck: {
					type: 'boolean',
					description:
						'When true, skips the MX deliverability check for attendee emails on booking. Format validation and watchlist still apply. Requires the editor to belong to an organization (including platform orgs).',
				},
				emailSettings: {
					description:
						'Email settings for this event type. Personal event types require an accepted organization membership; team event types require an organization team. This does not include emails sent by custom email workflows.',
					allOf: [{ $ref: 'EmailSettings_2024_06_14' }],
				},
				hideCalendarNotes: { type: 'boolean' },
				lockTimeZoneToggleOnBookingPage: { type: 'boolean' },
				color: { $ref: 'EventTypeColor_2024_06_14' },
				seats: {
					description: 'Create an event type with multiple seats.',
					oneOf: [
						{ $ref: 'Seats_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				customName: {
					type: 'string',
					description:
						'Customizable event name with valid variables: {Link title}, {Event type title} (legacy), {Organiser}, {Scheduler}, {Location}, {Organiser first name}, {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION}, {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
				},
				destinationCalendar: { $ref: 'DestinationCalendar_2024_06_14' },
				useDestinationCalendarEmail: { type: 'boolean' },
				hideCalendarEventDetails: { type: 'boolean' },
				successRedirectUrl: {
					type: 'string',
					format: 'uri',
					description:
						'A valid URL where the booker will redirect to, once the booking is completed successfully',
				},
				hideOrganizerEmail: {
					type: 'boolean',
					description:
						"Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
				},
				calVideoSettings: {
					description:
						"Cal video settings for the event type. Platform customers can't manage this property because currently we have no way of determining if managed user is a host or an attendee.",
					allOf: [{ $ref: 'CalVideoSettings' }],
				},
				hidden: { type: 'boolean' },
				bookingRequiresAuthentication: {
					type: 'boolean',
					description:
						'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
				},
				disableCancelling: {
					description: 'Settings for disabling cancelling of this event type.',
					allOf: [{ $ref: 'DisableCancelling_2024_06_14' }],
				},
				disableRescheduling: {
					description:
						'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
					allOf: [{ $ref: 'DisableRescheduling_2024_06_14' }],
				},
				interfaceLanguage: {
					type: 'string',
					description:
						"Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
					enum: [
						'',
						'en',
						'ar',
						'az',
						'bg',
						'bn',
						'ca',
						'cs',
						'da',
						'de',
						'el',
						'es',
						'es-419',
						'eu',
						'et',
						'fi',
						'fr',
						'he',
						'hu',
						'it',
						'ja',
						'km',
						'ko',
						'nl',
						'no',
						'pl',
						'pt-BR',
						'pt',
						'ro',
						'ru',
						'sk-SK',
						'sl',
						'sr',
						'sv',
						'tr',
						'uk',
						'vi',
						'zh-CN',
						'zh-TW',
					],
				},
				weekStart: {
					type: 'string',
					nullable: true,
					description:
						"Day the booking page calendar starts the week on. Overrides the host's account setting for this event type only. Omit or set to null to inherit the account setting.",
					enum: [
						'Sunday',
						'Monday',
						'Tuesday',
						'Wednesday',
						'Thursday',
						'Friday',
						'Saturday',
					],
				},
				allowReschedulingPastBookings: {
					type: 'boolean',
					description:
						'Enabling this option allows for past events to be rescheduled.',
				},
				allowReschedulingCancelledBookings: {
					type: 'boolean',
					description:
						'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
				},
				showOptimizedSlots: {
					type: 'boolean',
					description: 'Arrange time slots to optimize availability.',
				},
				useIsolatedAvailability: {
					type: 'boolean',
					description:
						'When true, only this event type\'s own Cal.com bookings block the slot. The availability schedule and connected calendars still apply. Same as "Consider only this booking link\'s bookings" in the web app. Requires an organization with at least 15 members.',
				},
				privateNoteEnabled: {
					type: 'boolean',
					description:
						'When enabled, a private note calendar event is created alongside the booking with the resolved template as its description. Only visible to the host.',
				},
				privateNoteMode: {
					description:
						'How private notes are delivered: as an additional host event or by sending separate host and guest invites.',
					allOf: [{ $ref: 'PrivateNoteMode' }],
				},
				privateNoteTemplate: {
					type: 'string',
					description:
						'Template for the private note content. Supports variables like {Attendee name}, {Link title}, {Event type title} (legacy), {Location}, {Host name}, {Event duration}, and custom booking field names.',
				},
				locations: {
					type: 'array',
					description:
						'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.com web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
					items: {
						oneOf: [
							{ $ref: 'InputAddressLocation_2024_06_14' },
							{ $ref: 'InputLinkLocation_2024_06_14' },
							{ $ref: 'InputIntegrationLocation_2024_06_14' },
							{ $ref: 'InputPhoneLocation_2024_06_14' },
							{ $ref: 'InputAttendeeAddressLocation_2024_06_14' },
							{ $ref: 'InputAttendeePhoneLocation_2024_06_14' },
							{ $ref: 'InputAttendeeDefinedLocation_2024_06_14' },
						],
					},
				},
				bookingFields: {
					type: 'array',
					description:
						"Booking fields for the event type. Omit this property to use the default fields. Provide an array to customize default fields or add custom booking fields. At least one of `email` or `attendeePhoneNumber` must be visible and required. The array cannot be empty, contain duplicate default fields or custom slugs, or use a default field's slug for a custom field. Omitted default fields are added with their default settings. Workflow-added fields are read-only and ignored.",
					items: {
						oneOf: [
							{ $ref: 'SystemFullNameFieldInput_2026_06_12' },
							{ $ref: 'SystemSplitNameFieldInput_2026_06_12' },
							{ $ref: 'SystemEmailFieldInput_2026_06_12' },
							{ $ref: 'SystemLocationFieldInput_2026_06_12' },
							{ $ref: 'SystemTitleFieldInput_2026_06_12' },
							{ $ref: 'SystemNotesFieldInput_2026_06_12' },
							{ $ref: 'SystemGuestsFieldInput_2026_06_12' },
							{ $ref: 'SystemRescheduleReasonFieldInput_2026_06_12' },
							{ $ref: 'SystemAttendeePhoneFieldInput_2026_06_12' },
							{ $ref: 'SystemSmsReminderFieldInput_2026_06_12' },
							{ $ref: 'SystemAiAgentPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomAddressFieldInput_2026_06_12' },
							{ $ref: 'CustomShortTextFieldInput_2026_06_12' },
							{ $ref: 'CustomNumberFieldInput_2026_06_12' },
							{ $ref: 'CustomLongTextFieldInput_2026_06_12' },
							{ $ref: 'CustomSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxFieldInput_2026_06_12' },
							{ $ref: 'CustomRadioGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomUrlFieldInput_2026_06_12' },
						],
					},
				},
				crm: {
					description:
						'CRM app settings for the event type, mirroring the event type Apps tab toggles. The credential is resolved server-side — the app must be installed for the event type owner.',
					allOf: [{ $ref: 'CrmSettingsInput_2026_06_12' }],
				},
			},
			required: ['lengthInMinutes', 'slug', 'title'],
		},
		output: { $ref: 'CreateEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.createBookingField': () => ({
		id: 'eventTypes.createBookingField',
		method: 'POST',
		path: '/v2/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['bookingFields', 'body', 'bookingFields'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				bookingFields: {
					type: 'array',
					description:
						"Booking fields to add or use as a replacement. The array cannot be empty, contain duplicate default fields or custom slugs, or use a default field's slug for a custom field. When replacing fields, at least one of `email` or `attendeePhoneNumber` must remain visible and required. Workflow-added fields are read-only and ignored when replacing fields.",
					minItems: 1,
					items: {
						oneOf: [
							{ $ref: 'SystemFullNameFieldInput_2026_06_12' },
							{ $ref: 'SystemSplitNameFieldInput_2026_06_12' },
							{ $ref: 'SystemEmailFieldInput_2026_06_12' },
							{ $ref: 'SystemLocationFieldInput_2026_06_12' },
							{ $ref: 'SystemTitleFieldInput_2026_06_12' },
							{ $ref: 'SystemNotesFieldInput_2026_06_12' },
							{ $ref: 'SystemGuestsFieldInput_2026_06_12' },
							{ $ref: 'SystemRescheduleReasonFieldInput_2026_06_12' },
							{ $ref: 'SystemAttendeePhoneFieldInput_2026_06_12' },
							{ $ref: 'SystemSmsReminderFieldInput_2026_06_12' },
							{ $ref: 'SystemAiAgentPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomAddressFieldInput_2026_06_12' },
							{ $ref: 'CustomShortTextFieldInput_2026_06_12' },
							{ $ref: 'CustomNumberFieldInput_2026_06_12' },
							{ $ref: 'CustomLongTextFieldInput_2026_06_12' },
							{ $ref: 'CustomSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxFieldInput_2026_06_12' },
							{ $ref: 'CustomRadioGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomUrlFieldInput_2026_06_12' },
						],
					},
				},
			},
			required: ['bookingFields', 'eventTypeId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.delete': () => ({
		id: 'eventTypes.delete',
		method: 'DELETE',
		path: '/v2/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'none',
		fields: [['eventTypeId', 'path', 'eventTypeId']],
		input: {
			type: 'object',
			properties: { eventTypeId: { type: 'number' } },
			required: ['eventTypeId'],
		},
		output: { $ref: 'DeleteEventTypeOutput_2024_06_14' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.deleteBookingField': () => ({
		id: 'eventTypes.deleteBookingField',
		method: 'DELETE',
		path: '/v2/event-types/{eventTypeId}/booking-fields/{slug}',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['slug', 'path', 'slug'],
		],
		input: {
			type: 'object',
			properties: { eventTypeId: { type: 'number' }, slug: { type: 'string' } },
			required: ['eventTypeId', 'slug'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.get': () => ({
		id: 'eventTypes.get',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'none',
		fields: [['eventTypeId', 'path', 'eventTypeId']],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'integer' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
			},
			required: ['eventTypeId'],
		},
		output: { $ref: 'GetEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.getCalendarInvites': () => ({
		id: 'eventTypes.getCalendarInvites',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/calendar-invites',
		version: '2026-06-12',
		request: 'none',
		fields: [['eventTypeId', 'path', 'eventTypeId']],
		input: {
			type: 'object',
			properties: { eventTypeId: { type: 'number' } },
			required: ['eventTypeId'],
		},
		output: { $ref: 'EventTypeCalendarInvitesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.getCrmSyncErrors': () => ({
		id: 'eventTypes.getCrmSyncErrors',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/crm-sync-errors',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['appSlug', 'query', 'appSlug'],
			['includeDismissed', 'query', 'includeDismissed'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				appSlug: {
					type: 'string',
					description:
						'CRM app slug connected to the event type, for example `salesforce`.',
				},
				includeDismissed: {
					type: 'boolean',
					description:
						'When true, returns dismissed historical errors as well as active errors. Defaults to false.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque cursor from `pagination.nextCursor`. Omit to fetch the first page of CRM sync errors.',
				},
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 100,
					description: 'Maximum number of CRM sync errors to return.',
				},
			},
			required: ['appSlug', 'eventTypeId'],
		},
		output: { $ref: 'GetCrmSyncErrorsOutput_2024_06_14' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.getHistory': () => ({
		id: 'eventTypes.getHistory',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/history',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 50,
					description:
						'The number of audit logs to return. Defaults to 25 and cannot exceed 50.',
				},
				cursor: {
					type: 'string',
					maxLength: 2048,
					description:
						'Cursor from the previous response. Pass `pagination.nextCursor` to fetch the next page of audit logs.',
				},
			},
			required: ['eventTypeId'],
		},
		output: { $ref: 'GetEventTypeHistoryOutput_2024_06_14' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.getSchedulingConfig': () => ({
		id: 'eventTypes.getSchedulingConfig',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/scheduling-config',
		version: '2026-06-12',
		request: 'none',
		fields: [['eventTypeId', 'path', 'eventTypeId']],
		input: {
			type: 'object',
			properties: { eventTypeId: { type: 'number' } },
			required: ['eventTypeId'],
		},
		output: { $ref: 'GetSchedulingConfigOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.list': () => ({
		id: 'eventTypes.list',
		method: 'GET',
		path: '/v2/event-types',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['username', 'query', 'username'],
			['eventSlug', 'query', 'eventSlug'],
			['usernames', 'query', 'usernames'],
			['orgSlug', 'query', 'orgSlug'],
			['orgId', 'query', 'orgId'],
			['sortCreatedAt', 'query', 'sortCreatedAt'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description:
						'The username of the user to get event types for. If only username provided will get all event types.',
				},
				eventSlug: {
					type: 'string',
					description:
						'Slug of event type to return. Notably, if eventSlug is provided then username must be provided too, because multiple users can have event with same slug.',
				},
				usernames: {
					type: 'string',
					description:
						'Get dynamic event type for multiple usernames separated by comma. e.g `usernames=alice,bob`',
				},
				orgSlug: {
					type: 'string',
					description:
						"slug of the user's organization if he is in one, orgId is not required if using this parameter",
				},
				orgId: {
					type: 'number',
					description:
						'ID of the organization of the user you want the get the event-types of, orgSlug is not needed when using this parameter',
				},
				sortCreatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort event types by creation date. When not provided, no explicit ordering is applied.',
				},
			},
			required: [],
		},
		output: { $ref: 'GetEventTypesOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.listBookingFields': () => ({
		id: 'eventTypes.listBookingFields',
		method: 'GET',
		path: '/v2/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'none',
		fields: [['eventTypeId', 'path', 'eventTypeId']],
		input: {
			type: 'object',
			properties: { eventTypeId: { type: 'number' } },
			required: ['eventTypeId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.replaceBookingFields': () => ({
		id: 'eventTypes.replaceBookingFields',
		method: 'PUT',
		path: '/v2/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['bookingFields', 'body', 'bookingFields'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				bookingFields: {
					type: 'array',
					description:
						"Booking fields to add or use as a replacement. The array cannot be empty, contain duplicate default fields or custom slugs, or use a default field's slug for a custom field. When replacing fields, at least one of `email` or `attendeePhoneNumber` must remain visible and required. Workflow-added fields are read-only and ignored when replacing fields.",
					minItems: 1,
					items: {
						oneOf: [
							{ $ref: 'SystemFullNameFieldInput_2026_06_12' },
							{ $ref: 'SystemSplitNameFieldInput_2026_06_12' },
							{ $ref: 'SystemEmailFieldInput_2026_06_12' },
							{ $ref: 'SystemLocationFieldInput_2026_06_12' },
							{ $ref: 'SystemTitleFieldInput_2026_06_12' },
							{ $ref: 'SystemNotesFieldInput_2026_06_12' },
							{ $ref: 'SystemGuestsFieldInput_2026_06_12' },
							{ $ref: 'SystemRescheduleReasonFieldInput_2026_06_12' },
							{ $ref: 'SystemAttendeePhoneFieldInput_2026_06_12' },
							{ $ref: 'SystemSmsReminderFieldInput_2026_06_12' },
							{ $ref: 'SystemAiAgentPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomAddressFieldInput_2026_06_12' },
							{ $ref: 'CustomShortTextFieldInput_2026_06_12' },
							{ $ref: 'CustomNumberFieldInput_2026_06_12' },
							{ $ref: 'CustomLongTextFieldInput_2026_06_12' },
							{ $ref: 'CustomSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxFieldInput_2026_06_12' },
							{ $ref: 'CustomRadioGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomUrlFieldInput_2026_06_12' },
						],
					},
				},
			},
			required: ['bookingFields', 'eventTypeId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.update': () => ({
		id: 'eventTypes.update',
		method: 'PATCH',
		path: '/v2/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['calendarInvites', 'body', 'calendarInvites'],
			['lengthInMinutes', 'body', 'lengthInMinutes'],
			['lengthInMinutesOptions', 'body', 'lengthInMinutesOptions'],
			['title', 'body', 'title'],
			['slug', 'body', 'slug'],
			['description', 'body', 'description'],
			['slotInterval', 'body', 'slotInterval'],
			['minimumBookingNotice', 'body', 'minimumBookingNotice'],
			['beforeEventBuffer', 'body', 'beforeEventBuffer'],
			['afterEventBuffer', 'body', 'afterEventBuffer'],
			['scheduleId', 'body', 'scheduleId'],
			['bookingLimitsCount', 'body', 'bookingLimitsCount'],
			['bookerActiveBookingsLimit', 'body', 'bookerActiveBookingsLimit'],
			['onlyShowFirstAvailableSlot', 'body', 'onlyShowFirstAvailableSlot'],
			['bookingLimitsDuration', 'body', 'bookingLimitsDuration'],
			['bookingWindow', 'body', 'bookingWindow'],
			['offsetStart', 'body', 'offsetStart'],
			['bookerLayouts', 'body', 'bookerLayouts'],
			['confirmationPolicy', 'body', 'confirmationPolicy'],
			['bookingProposalCount', 'body', 'bookingProposalCount'],
			['recurrence', 'body', 'recurrence'],
			[
				'requiresBookerEmailVerification',
				'body',
				'requiresBookerEmailVerification',
			],
			[
				'skipAttendeeEmailDeliverabilityCheck',
				'body',
				'skipAttendeeEmailDeliverabilityCheck',
			],
			['emailSettings', 'body', 'emailSettings'],
			['hideCalendarNotes', 'body', 'hideCalendarNotes'],
			[
				'lockTimeZoneToggleOnBookingPage',
				'body',
				'lockTimeZoneToggleOnBookingPage',
			],
			['color', 'body', 'color'],
			['seats', 'body', 'seats'],
			['customName', 'body', 'customName'],
			['destinationCalendar', 'body', 'destinationCalendar'],
			['useDestinationCalendarEmail', 'body', 'useDestinationCalendarEmail'],
			['hideCalendarEventDetails', 'body', 'hideCalendarEventDetails'],
			['successRedirectUrl', 'body', 'successRedirectUrl'],
			['hideOrganizerEmail', 'body', 'hideOrganizerEmail'],
			['calVideoSettings', 'body', 'calVideoSettings'],
			['hidden', 'body', 'hidden'],
			[
				'bookingRequiresAuthentication',
				'body',
				'bookingRequiresAuthentication',
			],
			['disableCancelling', 'body', 'disableCancelling'],
			['disableRescheduling', 'body', 'disableRescheduling'],
			['interfaceLanguage', 'body', 'interfaceLanguage'],
			['weekStart', 'body', 'weekStart'],
			[
				'allowReschedulingPastBookings',
				'body',
				'allowReschedulingPastBookings',
			],
			[
				'allowReschedulingCancelledBookings',
				'body',
				'allowReschedulingCancelledBookings',
			],
			['showOptimizedSlots', 'body', 'showOptimizedSlots'],
			['useIsolatedAvailability', 'body', 'useIsolatedAvailability'],
			['privateNoteEnabled', 'body', 'privateNoteEnabled'],
			['privateNoteMode', 'body', 'privateNoteMode'],
			['privateNoteTemplate', 'body', 'privateNoteTemplate'],
			[
				'allowAffectingUpcomingBookings',
				'body',
				'allowAffectingUpcomingBookings',
			],
			['locations', 'body', 'locations'],
			['bookingFields', 'body', 'bookingFields'],
			['crm', 'body', 'crm'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				calendarInvites: {
					description:
						'Write-only host and guest calendar-invite description settings. These are saved separately from the event type and are not returned by event-type read endpoints.',
					allOf: [{ $ref: 'CalendarInvitesInput_2024_06_14' }],
				},
				lengthInMinutes: { type: 'number' },
				lengthInMinutesOptions: {
					type: 'array',
					description:
						'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
					items: { type: 'number' },
				},
				title: { type: 'string' },
				slug: { type: 'string' },
				description: { type: 'string' },
				slotInterval: {
					type: 'number',
					description:
						'Number representing length of each slot when event is booked. By default it equal length of the event type. If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
				},
				minimumBookingNotice: {
					type: 'number',
					description:
						'Minimum number of minutes before the event that a booking can be made.',
				},
				beforeEventBuffer: {
					type: 'number',
					description:
						'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
				},
				afterEventBuffer: {
					type: 'number',
					description:
						'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
				},
				scheduleId: {
					type: 'number',
					description:
						"If you want that this event has different schedule than user's default one you can specify it here.",
				},
				bookingLimitsCount: {
					description: 'Limit how many times this event can be booked',
					oneOf: [
						{ $ref: 'BaseBookingLimitsCount_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				bookerActiveBookingsLimit: {
					description:
						'Limit the number of active bookings a booker can make for this event type.',
					oneOf: [
						{ $ref: 'BookerActiveBookingsLimit_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				onlyShowFirstAvailableSlot: {
					type: 'boolean',
					description:
						'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
				},
				bookingLimitsDuration: {
					description:
						'Limit total amount of time that this event can be booked',
					oneOf: [
						{ $ref: 'BaseBookingLimitsDuration_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				bookingWindow: {
					description: 'Limit how far in the future this event can be booked',
					oneOf: [
						{ $ref: 'BusinessDaysWindow_2024_06_14' },
						{ $ref: 'CalendarDaysWindow_2024_06_14' },
						{ $ref: 'RangeWindow_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				offsetStart: {
					type: 'number',
					description:
						'Offset timeslots shown to bookers by a specified number of minutes',
				},
				bookerLayouts: {
					description:
						'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
					allOf: [{ $ref: 'BookerLayouts_2024_06_14' }],
				},
				confirmationPolicy: {
					description:
						'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
					oneOf: [
						{ $ref: 'BaseConfirmationPolicy_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				bookingProposalCount: {
					type: 'number',
					nullable: true,
					description:
						'Maximum number of timeslots a proposal may include. The client chooses from 1 through this maximum. Set to null to use the default single-slot booking flow.',
				},
				recurrence: {
					description: 'Create a recurring event type.',
					oneOf: [
						{ $ref: 'Recurrence_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				requiresBookerEmailVerification: { type: 'boolean' },
				skipAttendeeEmailDeliverabilityCheck: {
					type: 'boolean',
					description:
						'When true, skips the MX deliverability check for attendee emails on booking. Format validation and watchlist still apply. Requires the editor to belong to an organization (including platform orgs).',
				},
				emailSettings: {
					description:
						'Email settings for this event type. Personal event types require an accepted organization membership; team event types require an organization team. This does not include emails sent by custom email workflows.',
					allOf: [{ $ref: 'EmailSettings_2024_06_14' }],
				},
				hideCalendarNotes: { type: 'boolean' },
				lockTimeZoneToggleOnBookingPage: { type: 'boolean' },
				color: { $ref: 'EventTypeColor_2024_06_14' },
				seats: {
					description: 'Create an event type with multiple seats.',
					oneOf: [
						{ $ref: 'Seats_2024_06_14' },
						{ $ref: 'Disabled_2024_06_14' },
					],
				},
				customName: {
					type: 'string',
					description:
						'Customizable event name with valid variables: {Link title}, {Event type title} (legacy), {Organiser}, {Scheduler}, {Location}, {Organiser first name}, {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION}, {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
				},
				destinationCalendar: { $ref: 'DestinationCalendar_2024_06_14' },
				useDestinationCalendarEmail: { type: 'boolean' },
				hideCalendarEventDetails: { type: 'boolean' },
				successRedirectUrl: {
					type: 'string',
					description:
						'A valid URL where the booker will redirect to, once the booking is completed successfully',
				},
				hideOrganizerEmail: {
					type: 'boolean',
					description:
						"Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
				},
				calVideoSettings: {
					description: 'Cal video settings for the event type',
					allOf: [{ $ref: 'CalVideoSettings' }],
				},
				hidden: { type: 'boolean' },
				bookingRequiresAuthentication: {
					type: 'boolean',
					description:
						'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
				},
				disableCancelling: {
					description: 'Settings for disabling cancelling of this event type.',
					allOf: [{ $ref: 'DisableCancelling_2024_06_14' }],
				},
				disableRescheduling: {
					description:
						'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
					allOf: [{ $ref: 'DisableRescheduling_2024_06_14' }],
				},
				interfaceLanguage: {
					type: 'string',
					description:
						"Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
					enum: [
						'',
						'en',
						'ar',
						'az',
						'bg',
						'bn',
						'ca',
						'cs',
						'da',
						'de',
						'el',
						'es',
						'es-419',
						'eu',
						'et',
						'fi',
						'fr',
						'he',
						'hu',
						'it',
						'ja',
						'km',
						'ko',
						'nl',
						'no',
						'pl',
						'pt-BR',
						'pt',
						'ro',
						'ru',
						'sk-SK',
						'sl',
						'sr',
						'sv',
						'tr',
						'uk',
						'vi',
						'zh-CN',
						'zh-TW',
					],
				},
				weekStart: {
					type: 'string',
					description:
						"Day the booking page calendar starts the week on. Overrides the host's account setting for this event type only. Omit or set to null to inherit the account setting.",
					enum: [
						'Sunday',
						'Monday',
						'Tuesday',
						'Wednesday',
						'Thursday',
						'Friday',
						'Saturday',
					],
				},
				allowReschedulingPastBookings: {
					type: 'boolean',
					description:
						'Enabling this option allows for past events to be rescheduled.',
				},
				allowReschedulingCancelledBookings: {
					type: 'boolean',
					description:
						'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
				},
				showOptimizedSlots: {
					type: 'boolean',
					description: 'Arrange time slots to optimize availability.',
				},
				useIsolatedAvailability: {
					type: 'boolean',
					description:
						'When true, only this event type\'s own Cal.com bookings block the slot. The availability schedule and connected calendars still apply. Same as "Consider only this booking link\'s bookings" in the web app. Requires an organization with at least 15 members.',
				},
				privateNoteEnabled: {
					type: 'boolean',
					description:
						'When enabled, a private note calendar event is created alongside the booking with the resolved template as its description. Only visible to the host.',
				},
				privateNoteMode: {
					description:
						'How private notes are delivered: as an additional host event or by sending separate host and guest invites.',
					allOf: [{ $ref: 'PrivateNoteMode' }],
				},
				privateNoteTemplate: {
					type: 'string',
					description:
						'Template for the private note content. Supports variables like {Attendee name}, {Link title}, {Event type title} (legacy), {Location}, {Host name}, {Event duration}, and custom booking field names.',
				},
				allowAffectingUpcomingBookings: {
					type: 'boolean',
					description:
						'Allows this update to affect upcoming bookings when a live confirmation session exists. Not stored and not returned. `true` confirms the edit: - Turning seats off cancels every attendee and booking attempt, and new bookings are taken one at a time. - Turning confirmation off rejects pending requests, leaves accepted attendees, and confirms new booking attempts until the seats are full. - Setting the seat cap below the seats already accepted keeps existing bookings and their seats, and applies the lower cap to new bookings and later confirmations. `false` and omitting the field leave the update refused when it would affect upcoming bookings.',
				},
				locations: {
					type: 'array',
					description:
						'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.com web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
					items: {
						oneOf: [
							{ $ref: 'InputAddressLocation_2024_06_14' },
							{ $ref: 'InputLinkLocation_2024_06_14' },
							{ $ref: 'InputIntegrationLocation_2024_06_14' },
							{ $ref: 'InputPhoneLocation_2024_06_14' },
							{ $ref: 'InputAttendeeAddressLocation_2024_06_14' },
							{ $ref: 'InputAttendeePhoneLocation_2024_06_14' },
							{ $ref: 'InputAttendeeDefinedLocation_2024_06_14' },
						],
					},
				},
				bookingFields: {
					type: 'array',
					description:
						"Booking fields for the event type. Omit this property to keep the current fields. Provide an array to replace them, customize default fields, or add custom booking fields. At least one of `email` or `attendeePhoneNumber` must be visible and required. The array cannot be empty, contain duplicate default fields or custom slugs, or use a default field's slug for a custom field. Omitted default fields are restored with their default settings. Workflow-added fields are read-only and ignored.",
					items: {
						oneOf: [
							{ $ref: 'SystemFullNameFieldInput_2026_06_12' },
							{ $ref: 'SystemSplitNameFieldInput_2026_06_12' },
							{ $ref: 'SystemEmailFieldInput_2026_06_12' },
							{ $ref: 'SystemLocationFieldInput_2026_06_12' },
							{ $ref: 'SystemTitleFieldInput_2026_06_12' },
							{ $ref: 'SystemNotesFieldInput_2026_06_12' },
							{ $ref: 'SystemGuestsFieldInput_2026_06_12' },
							{ $ref: 'SystemRescheduleReasonFieldInput_2026_06_12' },
							{ $ref: 'SystemAttendeePhoneFieldInput_2026_06_12' },
							{ $ref: 'SystemSmsReminderFieldInput_2026_06_12' },
							{ $ref: 'SystemAiAgentPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomAddressFieldInput_2026_06_12' },
							{ $ref: 'CustomShortTextFieldInput_2026_06_12' },
							{ $ref: 'CustomNumberFieldInput_2026_06_12' },
							{ $ref: 'CustomLongTextFieldInput_2026_06_12' },
							{ $ref: 'CustomSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxFieldInput_2026_06_12' },
							{ $ref: 'CustomRadioGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomUrlFieldInput_2026_06_12' },
						],
					},
				},
				crm: {
					description:
						'CRM app settings for the event type, mirroring the event type Apps tab toggles. The credential is resolved server-side — the app must be installed for the event type owner.',
					allOf: [{ $ref: 'CrmSettingsInput_2026_06_12' }],
				},
			},
			required: ['eventTypeId'],
		},
		output: { $ref: 'UpdateEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.updateBookingFields': () => ({
		id: 'eventTypes.updateBookingFields',
		method: 'PATCH',
		path: '/v2/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['bookingFields', 'body', 'bookingFields'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				bookingFields: {
					type: 'array',
					description:
						"Booking fields to update. Identify each field by `slug` and include at least one property to change. `field` and a custom field's `type` cannot be changed. Null values and repeated slugs are not allowed, except `showWhen: null`, which removes a follow-up condition. Workflow-added fields are read-only.",
					minItems: 1,
					items: {
						allOf: [
							{ type: 'object', required: ['slug'] },
							{
								anyOf: [
									{
										$ref: 'PartialOmitSystemFullNameFieldInput_2026_06_12Field',
									},
									{
										$ref: 'PartialOmitSystemSplitNameFieldInput_2026_06_12Field',
									},
									{ $ref: 'PartialOmitSystemEmailFieldInput_2026_06_12Field' },
									{
										$ref: 'PartialOmitSystemLocationFieldInput_2026_06_12Field',
									},
									{ $ref: 'PartialOmitSystemTitleFieldInput_2026_06_12Field' },
									{ $ref: 'PartialOmitSystemNotesFieldInput_2026_06_12Field' },
									{ $ref: 'PartialOmitSystemGuestsFieldInput_2026_06_12Field' },
									{
										$ref: 'PartialOmitSystemRescheduleReasonFieldInput_2026_06_12Field',
									},
									{
										$ref: 'PartialOmitSystemAttendeePhoneFieldInput_2026_06_12Field',
									},
									{ $ref: 'PartialOmitCustomEmailFieldInput_2026_06_12Field' },
									{ $ref: 'PartialOmitCustomPhoneFieldInput_2026_06_12Field' },
									{
										$ref: 'PartialOmitCustomAddressFieldInput_2026_06_12Field',
									},
									{
										$ref: 'PartialOmitCustomShortTextFieldInput_2026_06_12Field',
									},
									{ $ref: 'PartialOmitCustomNumberFieldInput_2026_06_12Field' },
									{
										$ref: 'PartialOmitCustomLongTextFieldInput_2026_06_12Field',
									},
									{ $ref: 'PartialOmitCustomSelectFieldInput_2026_06_12Field' },
									{
										$ref: 'PartialOmitCustomMultiSelectFieldInput_2026_06_12Field',
									},
									{
										$ref: 'PartialOmitCustomMultiEmailFieldInput_2026_06_12Field',
									},
									{
										$ref: 'PartialOmitCustomCheckboxGroupFieldInput_2026_06_12Field',
									},
									{
										$ref: 'PartialOmitCustomCheckboxFieldInput_2026_06_12Field',
									},
									{
										$ref: 'PartialOmitCustomRadioGroupFieldInput_2026_06_12Field',
									},
									{ $ref: 'PartialOmitCustomUrlFieldInput_2026_06_12Field' },
								],
							},
						],
					},
				},
			},
			required: ['bookingFields', 'eventTypeId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'eventTypes.updateCalendarInvites': () => ({
		id: 'eventTypes.updateCalendarInvites',
		method: 'PATCH',
		path: '/v2/event-types/{eventTypeId}/calendar-invites',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['host', 'body', 'host'],
			['guest', 'body', 'guest'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				host: {
					description: 'Host calendar-invite description settings.',
					allOf: [{ $ref: 'CalendarInviteTemplateInputDto' }],
				},
				guest: {
					description: 'Guest calendar-invite description settings.',
					allOf: [{ $ref: 'CalendarInviteTemplateInputDto' }],
				},
			},
			required: ['eventTypeId'],
		},
		output: { $ref: 'EventTypeCalendarInvitesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.approveAllRegistrations': () => ({
		id: 'events.approveAllRegistrations',
		method: 'POST',
		path: '/v2/events/{uuid}/registrations/approve-all',
		version: null,
		request: 'json',
		fields: [
			['uuid', 'path', 'uuid'],
			['search', 'body', 'search'],
			['locationId', 'body', 'locationId'],
			['retry', 'body', 'retry'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
				search: {
					type: 'string',
					description:
						'Only approve guests whose name or email contains this text, case-insensitive.',
					maxLength: 255,
				},
				locationId: {
					type: 'string',
					description: 'Only approve guests who registered for this location.',
					maxLength: 128,
				},
				retry: {
					type: 'boolean',
					description:
						'Paid Events only: when the previous approve-all failed, approve the guests it had not reached instead of reading the pending guests again.',
				},
			},
			required: ['uuid'],
		},
		output: { $ref: 'ApproveAllOutcomeOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.approveRegistration': () => ({
		id: 'events.approveRegistration',
		method: 'POST',
		path: '/v2/events/{uuid}/registrations/{registrationId}/approve',
		version: null,
		request: 'none',
		fields: [
			['registrationId', 'path', 'registrationId'],
			['uuid', 'path', 'uuid'],
		],
		input: {
			type: 'object',
			properties: {
				registrationId: { type: 'string' },
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
			},
			required: ['registrationId', 'uuid'],
		},
		output: { $ref: 'RegistrationDecisionOutcomeOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.cancel': () => ({
		id: 'events.cancel',
		method: 'POST',
		path: '/v2/events/{uuid}/cancel',
		version: null,
		request: 'json',
		fields: [
			['uuid', 'path', 'uuid'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
				reason: {
					type: 'string',
					description:
						'Why the Event is cancelled. Included in the cancellation email every registered guest receives.',
					maxLength: 500,
				},
			},
			required: ['uuid'],
		},
		output: { $ref: 'EventOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.cancelMessage': () => ({
		id: 'events.cancelMessage',
		method: 'POST',
		path: '/v2/events/{uuid}/messages/{messageId}/cancel',
		version: null,
		request: 'none',
		fields: [
			['messageId', 'path', 'messageId'],
			['uuid', 'path', 'uuid'],
		],
		input: {
			type: 'object',
			properties: {
				messageId: {
					type: 'string',
					format: 'uuid',
					description: 'Unique identifier of the message.',
				},
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
			},
			required: ['messageId', 'uuid'],
		},
		output: { $ref: 'CancelMessageOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.checkIn': () => ({
		id: 'events.checkIn',
		method: 'POST',
		path: '/v2/events/{uuid}/registrations/{registrationId}/check-in',
		version: null,
		request: 'none',
		fields: [
			['registrationId', 'path', 'registrationId'],
			['uuid', 'path', 'uuid'],
		],
		input: {
			type: 'object',
			properties: {
				registrationId: { type: 'string' },
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
			},
			required: ['registrationId', 'uuid'],
		},
		output: { $ref: 'CheckInOutcomeOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.checkInByToken': () => ({
		id: 'events.checkInByToken',
		method: 'POST',
		path: '/v2/events/{uuid}/check-ins',
		version: null,
		request: 'json',
		fields: [
			['uuid', 'path', 'uuid'],
			['checkInToken', 'body', 'checkInToken'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
				checkInToken: {
					type: 'string',
					description:
						"The signed check-in token scanned from the guest's QR code.",
					minLength: 1,
					maxLength: 256,
				},
			},
			required: ['checkInToken', 'uuid'],
		},
		output: { $ref: 'CheckInOutcomeOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.countRegistrations': () => ({
		id: 'events.countRegistrations',
		method: 'GET',
		path: '/v2/events/{uuid}/registrations/counts',
		version: null,
		request: 'none',
		fields: [['uuid', 'path', 'uuid']],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
			},
			required: ['uuid'],
		},
		output: { $ref: 'RegistrationCountsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.create': () => ({
		id: 'events.create',
		method: 'POST',
		path: '/v2/events',
		version: null,
		request: 'json',
		fields: [
			['title', 'body', 'title'],
			['kind', 'body', 'kind'],
			['repeat', 'body', 'repeat'],
			['additionalSessions', 'body', 'additionalSessions'],
			['askToConfirmHoursBefore', 'body', 'askToConfirmHoursBefore'],
			['startTime', 'body', 'startTime'],
			['endTime', 'body', 'endTime'],
			['timeZone', 'body', 'timeZone'],
			['slug', 'body', 'slug'],
			['description', 'body', 'description'],
			['visibility', 'body', 'visibility'],
			['capacity', 'body', 'capacity'],
			['waitlistEnabled', 'body', 'waitlistEnabled'],
			['paymentTimeoutMinutes', 'body', 'paymentTimeoutMinutes'],
			['registrationOpensAt', 'body', 'registrationOpensAt'],
			['registrationClosesAt', 'body', 'registrationClosesAt'],
			['requiresApproval', 'body', 'requiresApproval'],
			['showOrganizerEmail', 'body', 'showOrganizerEmail'],
			['guestList', 'body', 'guestList'],
			['showPresentedBy', 'body', 'showPresentedBy'],
			['theme', 'body', 'theme'],
			['background', 'body', 'background'],
			['lineup', 'body', 'lineup'],
			['schedule', 'body', 'schedule'],
			['registrationFields', 'body', 'registrationFields'],
			['hosts', 'body', 'hosts'],
			['liveStreams', 'body', 'liveStreams'],
			['category', 'body', 'category'],
			['price', 'body', 'price'],
			['currency', 'body', 'currency'],
			['locations', 'body', 'locations'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description: "The Event's title.",
					minLength: 1,
					maxLength: 255,
				},
				kind: {
					type: 'string',
					description:
						"`single` creates an Event that happens once. `series` creates a series of sessions that share the Event's page, guests and settings: `startTime` and `endTime` are its first session, and `repeat` or `additionalSessions` add the others. A series' `startTime` and `endTime` then read back as the span from its first session's start to its last session's end. Defaults to `single`.",
					enum: ['single', 'series'],
				},
				repeat: {
					description:
						'Series only. Repeats the first session daily, weekly or monthly until the series has `count` sessions. Send either `repeat` or `additionalSessions`, not both.',
					allOf: [{ $ref: 'EventRepeatInput' }],
				},
				additionalSessions: {
					type: 'array',
					description:
						"Series only. The sessions after the first one, each with its own start and end. Two sessions can't start at the same time. Send either `repeat` or `additionalSessions`, not both.",
					maxItems: 51,
					items: { $ref: 'EventSessionTimesInput' },
				},
				askToConfirmHoursBefore: {
					type: 'number',
					description:
						'Series only. How many hours before each session guests holding a reserved spot are emailed to confirm they are still going. Defaults to 48.',
					enum: [12, 24, 48, 72, 96],
				},
				startTime: {
					type: 'string',
					description:
						'When the Event starts, in ISO 8601 format in UTC timezone. It must not be in the past.',
				},
				endTime: {
					type: 'string',
					description:
						'When the Event ends, in ISO 8601 format in UTC timezone. It must be after `startTime`.',
				},
				timeZone: {
					type: 'string',
					description: "The IANA time zone the Event's times are shown in.",
				},
				slug: {
					type: 'string',
					description:
						'Public page slug (cal.com/{slug}): 10-100 lowercase letters, digits and hyphens. Generated from the title when omitted.',
				},
				description: {
					type: 'string',
					nullable: true,
					description: 'What the Event is about, shown on its page.',
					maxLength: 5000,
				},
				visibility: {
					type: 'string',
					description:
						"Once published: PUBLIC is listed on the owner's page, UNLISTED only opens from its link. Defaults to PUBLIC.",
					enum: ['PUBLIC', 'UNLISTED'],
				},
				capacity: {
					type: 'number',
					nullable: true,
					description:
						'The most guests the Event can take. Omit or pass null for unlimited. Ignored once any location has its own `capacity`: the Event then takes the sum of the location capacities, or is unlimited if any location has none. The waitlist only opens when the Event or the chosen location is full, so it only works when capacity is set on the Event or on a location.',
					minimum: 1,
					maximum: 100000,
				},
				waitlistEnabled: {
					type: 'boolean',
					description:
						'Let guests join a waitlist when the Event is full. The waitlist only opens when the Event or the chosen location is full, so it only works when capacity is set on the Event or on a location.',
				},
				paymentTimeoutMinutes: {
					type: 'number',
					nullable: true,
					description:
						"How many minutes a guest's seat is held while they pay. null uses the default of 10 minutes.",
					minimum: 10,
					maximum: 10080,
				},
				registrationOpensAt: {
					type: 'string',
					nullable: true,
					description:
						'When guests can start registering, in ISO 8601 format in UTC timezone. Must be before registration closes. null opens registration when the Event is published.',
				},
				registrationClosesAt: {
					type: 'string',
					nullable: true,
					description:
						'When registration closes, in ISO 8601 format in UTC timezone. Must not be after `startTime`. null closes registration when the Event starts. Guests already on the waitlist can still be promoted after it closes.',
				},
				requiresApproval: {
					type: 'boolean',
					description: "Registrations wait for a host's approval.",
				},
				showOrganizerEmail: {
					type: 'boolean',
					description: "Show the organizer's email to guests.",
				},
				guestList: {
					type: 'string',
					description:
						"Who guests can see on the Event's page. `names` lists them, `count` shows how many, `hidden` shows neither. Defaults to `names`.",
					enum: ['hidden', 'names', 'count'],
				},
				showPresentedBy: {
					type: 'boolean',
					description: 'Show who the Event is presented by.',
				},
				theme: {
					type: 'string',
					nullable: true,
					description:
						"Default theme of the event page. null follows the visitor's system setting.",
					enum: ['light', 'dark'],
				},
				background: {
					type: 'object',
					nullable: true,
					description: 'Animated background of the event page.',
					allOf: [{ $ref: 'EventBackgroundInput' }],
				},
				lineup: {
					type: 'object',
					nullable: true,
					description:
						'Speakers or performers on the event page. Avatars need the Event uuid, so create people without avatarUrl and upload avatars with the person avatar endpoint afterwards.',
					allOf: [{ $ref: 'EventLineupInput' }],
				},
				schedule: {
					type: 'array',
					description:
						'Agenda on the event page. Each item has either a startTime or a timeLabel. Avatars need the Event uuid, so create people without avatarUrl and upload avatars with the person avatar endpoint afterwards.',
					maxItems: 50,
					items: { $ref: 'EventScheduleItemInput' },
				},
				registrationFields: {
					type: 'array',
					description:
						'The questions guests answer when they register. Every guest sees every question, so `showWhen` is rejected.',
					items: {
						oneOf: [
							{ $ref: 'SystemFullNameFieldInput_2026_06_12' },
							{ $ref: 'SystemSplitNameFieldInput_2026_06_12' },
							{ $ref: 'SystemEmailFieldInput_2026_06_12' },
							{ $ref: 'SystemLocationFieldInput_2026_06_12' },
							{ $ref: 'SystemTitleFieldInput_2026_06_12' },
							{ $ref: 'SystemNotesFieldInput_2026_06_12' },
							{ $ref: 'SystemGuestsFieldInput_2026_06_12' },
							{ $ref: 'SystemRescheduleReasonFieldInput_2026_06_12' },
							{ $ref: 'SystemAttendeePhoneFieldInput_2026_06_12' },
							{ $ref: 'SystemSmsReminderFieldInput_2026_06_12' },
							{ $ref: 'SystemAiAgentPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomPhoneFieldInput_2026_06_12' },
							{ $ref: 'CustomAddressFieldInput_2026_06_12' },
							{ $ref: 'CustomShortTextFieldInput_2026_06_12' },
							{ $ref: 'CustomNumberFieldInput_2026_06_12' },
							{ $ref: 'CustomLongTextFieldInput_2026_06_12' },
							{ $ref: 'CustomSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiSelectFieldInput_2026_06_12' },
							{ $ref: 'CustomMultiEmailFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomCheckboxFieldInput_2026_06_12' },
							{ $ref: 'CustomRadioGroupFieldInput_2026_06_12' },
							{ $ref: 'CustomUrlFieldInput_2026_06_12' },
						],
					},
				},
				hosts: {
					type: 'array',
					description:
						"The Event's hosts. The creator is always a host and always listed first, even when not passed. Personal Events can only have the creator, so passing other ids returns a 400. On team Events every id must be an accepted team member, otherwise it returns a 400.",
					items: { $ref: 'EventHostInput' },
				},
				liveStreams: {
					type: 'array',
					description: 'Links where people can watch the event live.',
					maxItems: 5,
					items: { $ref: 'EventLiveStreamInput' },
				},
				category: {
					type: 'string',
					description:
						"What kind of event it is. If not passed, it's guessed from the title.",
					enum: ['meetup', 'conference', 'music', 'sports'],
				},
				price: {
					type: 'number',
					nullable: true,
					description:
						"Price of the Event, in the currency's smallest unit. Only for Events without locations, which need at least one live stream; Events with locations are priced per location. On update, null makes the Event free. Check `paymentsEnabled` on the Event before setting it.",
					minimum: 1,
				},
				currency: {
					type: 'string',
					nullable: true,
					description: 'Cal Pay currency code. Required when `price` is set.',
					enum: [
						'usd',
						'eur',
						'gbp',
						'cad',
						'aud',
						'chf',
						'nzd',
						'jpy',
						'brl',
						'mxn',
						'inr',
						'sgd',
						'hkd',
						'dkk',
						'nok',
						'sek',
						'pln',
						'czk',
						'huf',
						'ron',
						'bgn',
						'krw',
						'thb',
						'php',
						'myr',
						'idr',
						'try',
						'zar',
						'aed',
						'cop',
					],
				},
				locations: {
					type: 'array',
					description:
						"Where the Event happens. Links can repeat. An Event can have one address and one conferencing location, either an integration or the organizer's default app.",
					items: {
						oneOf: [
							{ $ref: 'EventAddressLocationInput' },
							{ $ref: 'EventLinkLocationInput' },
							{ $ref: 'EventIntegrationLocationInput' },
							{ $ref: 'EventOrganizersDefaultAppLocationInput' },
						],
					},
				},
			},
			required: ['endTime', 'startTime', 'timeZone', 'title'],
		},
		output: { $ref: 'EventOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.createLocation': () => ({
		id: 'events.createLocation',
		method: 'POST',
		path: '/v2/events/{uuid}/locations',
		version: null,
		request: 'json',
		fields: [
			['uuid', 'path', 'uuid'],
			['label', 'body', 'label'],
			['price', 'body', 'price'],
			['currency', 'body', 'currency'],
			['capacity', 'body', 'capacity'],
			['type', 'body', 'type'],
			['address', 'body', 'address'],
			['link', 'body', 'link'],
			['integration', 'body', 'integration'],
			['credentialId', 'body', 'credentialId'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
				label: {
					type: 'string',
					description: 'Name shown for this location.',
					maxLength: 100,
				},
				price: {
					type: 'number',
					description:
						"Price for this location, in the currency's smallest unit.",
					minimum: 1,
				},
				currency: {
					type: 'string',
					description: 'Cal Pay currency code. Required when `price` is set.',
					enum: [
						'usd',
						'eur',
						'gbp',
						'cad',
						'aud',
						'chf',
						'nzd',
						'jpy',
						'brl',
						'mxn',
						'inr',
						'sgd',
						'hkd',
						'dkk',
						'nok',
						'sek',
						'pln',
						'czk',
						'huf',
						'ron',
						'bgn',
						'krw',
						'thb',
						'php',
						'myr',
						'idr',
						'try',
						'zar',
						'aed',
						'cop',
					],
				},
				capacity: {
					type: 'number',
					description:
						'Seats at this location. Omit for unlimited. All locations together can have at most 100000 seats.',
					minimum: 1,
					maximum: 100000,
				},
				type: {
					anyOf: [
						{ type: 'string', enum: ['address'] },
						{ type: 'string', enum: ['link'] },
						{ type: 'string', enum: ['integration'] },
						{ type: 'string', enum: ['organizersDefaultApp'] },
					],
				},
				address: { type: 'string', minLength: 1 },
				link: { type: 'string', format: 'uri' },
				integration: {
					type: 'string',
					enum: [
						'cal-video',
						'google-meet',
						'zoom',
						'whereby-video',
						'whatsapp-video',
						'webex-video',
						'telegram-video',
						'tandem',
						'sylaps-video',
						'skype-video',
						'sirius-video',
						'signal-video',
						'shimmer-video',
						'salesroom-video',
						'roam-video',
						'riverside-video',
						'ping-video',
						'office365-video',
						'mirotalk-video',
						'jitsi',
						'jelly-video',
						'jelly-conferencing',
						'huddle',
						'facetime-video',
						'element-call-video',
						'eightxeight-video',
						'discord-video',
						'demodesk-video',
						'campfire-video',
					],
				},
				credentialId: {
					type: 'number',
					description:
						'Identifies which connected account will host the Event when a host has multiple connected accounts.',
				},
			},
			required: ['type', 'uuid'],
		},
		output: { $ref: 'EventLocationOutputResponseDto' },
		empty: false,
		bodyAlternatives: [
			{ $ref: 'EventAddressLocationInput' },
			{ $ref: 'EventLinkLocationInput' },
			{ $ref: 'EventIntegrationLocationInput' },
			{ $ref: 'EventOrganizersDefaultAppLocationInput' },
		],
	}),
	'events.declineRegistration': () => ({
		id: 'events.declineRegistration',
		method: 'POST',
		path: '/v2/events/{uuid}/registrations/{registrationId}/decline',
		version: null,
		request: 'none',
		fields: [
			['registrationId', 'path', 'registrationId'],
			['uuid', 'path', 'uuid'],
		],
		input: {
			type: 'object',
			properties: {
				registrationId: { type: 'string' },
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
			},
			required: ['registrationId', 'uuid'],
		},
		output: { $ref: 'RegistrationDecisionOutcomeOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.delete': () => ({
		id: 'events.delete',
		method: 'DELETE',
		path: '/v2/events/{uuid}',
		version: null,
		request: 'none',
		fields: [['uuid', 'path', 'uuid']],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
			},
			required: ['uuid'],
		},
		output: { $ref: 'DeleteEventOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.deleteCoverImage': () => ({
		id: 'events.deleteCoverImage',
		method: 'DELETE',
		path: '/v2/events/{uuid}/cover-image',
		version: null,
		request: 'none',
		fields: [['uuid', 'path', 'uuid']],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					format: 'uuid',
					description:
						'Event UUID. Accepts the canonical UUID (e.g. `018ff5cd-6dc4-7d57-bcbc-374702ca8b38`) or its short-uuid (Flickr Base58) form (e.g. `1cbZYoAFoJdwqN4tixezd5`).',
				},
			},
			required: ['uuid'],
		},
		output: { $ref: 'DeleteEventCoverImageOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
};
