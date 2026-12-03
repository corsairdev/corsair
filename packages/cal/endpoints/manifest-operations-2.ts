// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type { CalOperation } from './manifest';
export const operationData2: Record<string, () => CalOperation> = {
	'orgTeamEventTypes.create': () => ({
		id: 'orgTeamEventTypes.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['teamId', 'path', 'teamId'],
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
			['schedulingType', 'body', 'schedulingType'],
			['hosts', 'body', 'hosts'],
			['assignAllTeamMembers', 'body', 'assignAllTeamMembers'],
			['locations', 'body', 'locations'],
			[
				'rescheduleWithSameRoundRobinHost',
				'body',
				'rescheduleWithSameRoundRobinHost',
			],
			[
				'allowRRHostChoiceOnReschedule',
				'body',
				'allowRRHostChoiceOnReschedule',
			],
			['isRRWeightsEnabled', 'body', 'isRRWeightsEnabled'],
			['bookingFields', 'body', 'bookingFields'],
			['crm', 'body', 'crm'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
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
				schedulingType: {
					type: 'string',
					description:
						'The scheduling type for the team event - collective, roundRobin or managed.',
					enum: ['collective', 'roundRobin', 'managed'],
				},
				hosts: {
					type: 'array',
					description:
						'Hosts contain specific team members you want to assign to this event type. To assign every current and future team member use `assignAllTeamMembers: true` and omit this field. As an exception, round robin event types accept `hosts` together with `assignAllTeamMembers: true` to mark specific team members as fixed hosts (entries with `mandatory: true`); non-mandatory entries are silently ignored in that combination because they would be added to the round robin pool by `assignAllTeamMembers` anyway. For platform customers the hosts can include userIds only of managed users.',
					items: { $ref: 'Host' },
				},
				assignAllTeamMembers: {
					type: 'boolean',
					description:
						'If true, all current and future team members will be assigned to this event type. Mutually exclusive with `hosts` for collective and managed event types. For round robin event types, `hosts` may be provided alongside `assignAllTeamMembers: true` solely to designate fixed hosts via `mandatory: true` entries.',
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
							{ $ref: 'InputOrganizersDefaultApp_2024_06_14' },
						],
					},
				},
				rescheduleWithSameRoundRobinHost: {
					type: 'boolean',
					description:
						'Rescheduled events will be assigned to the same host as initially scheduled.',
				},
				allowRRHostChoiceOnReschedule: {
					type: 'boolean',
					description:
						'Let the person rescheduling choose between keeping the original host and letting round robin pick from the whole team. Requires rescheduleWithSameRoundRobinHost to be enabled.',
				},
				isRRWeightsEnabled: {
					type: 'boolean',
					description:
						"Only relevant for round robin event types. If true, bookings are distributed according to each host's `weight` instead of evenly.",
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
			required: [
				'lengthInMinutes',
				'orgId',
				'schedulingType',
				'slug',
				'teamId',
				'title',
			],
		},
		output: { $ref: 'CreateTeamEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.createBookingField': () => ({
		id: 'orgTeamEventTypes.createBookingField',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['bookingFields', 'body', 'bookingFields'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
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
			required: ['bookingFields', 'eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.createPhoneCall': () => ({
		id: 'orgTeamEventTypes.createPhoneCall',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/create-phone-call',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['yourPhoneNumber', 'body', 'yourPhoneNumber'],
			['numberToCall', 'body', 'numberToCall'],
			['calApiKey', 'body', 'calApiKey'],
			['enabled', 'body', 'enabled'],
			['templateType', 'body', 'templateType'],
			['schedulerName', 'body', 'schedulerName'],
			['guestName', 'body', 'guestName'],
			['guestEmail', 'body', 'guestEmail'],
			['guestCompany', 'body', 'guestCompany'],
			['beginMessage', 'body', 'beginMessage'],
			['generalPrompt', 'body', 'generalPrompt'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				yourPhoneNumber: {
					type: 'string',
					description: 'Your phone number',
					pattern: '^\\+[1-9]\\d{1,14}$',
				},
				numberToCall: {
					type: 'string',
					description: 'Number to call',
					pattern: '^\\+[1-9]\\d{1,14}$',
				},
				calApiKey: { type: 'string', description: 'CAL API Key' },
				enabled: { type: 'boolean', description: 'Enabled status' },
				templateType: {
					type: 'string',
					description: 'Template type',
					enum: ['CHECK_IN_APPOINTMENT', 'CUSTOM_TEMPLATE'],
				},
				schedulerName: { type: 'string', description: 'Scheduler name' },
				guestName: { type: 'string', description: 'Guest name' },
				guestEmail: { type: 'string', description: 'Guest email' },
				guestCompany: { type: 'string', description: 'Guest company' },
				beginMessage: { type: 'string', description: 'Begin message' },
				generalPrompt: { type: 'string', description: 'General prompt' },
			},
			required: [
				'calApiKey',
				'enabled',
				'eventTypeId',
				'numberToCall',
				'orgId',
				'teamId',
				'templateType',
				'yourPhoneNumber',
			],
		},
		output: { $ref: 'CreatePhoneCallOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.delete': () => ({
		id: 'orgTeamEventTypes.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'DeleteTeamEventTypeOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.deleteBookingField': () => ({
		id: 'orgTeamEventTypes.deleteBookingField',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/booking-fields/{slug}',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['slug', 'path', 'slug'],
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				slug: { type: 'string' },
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['eventTypeId', 'orgId', 'slug', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.duplicate': () => ({
		id: 'orgTeamEventTypes.duplicate',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/duplicate',
		version: null,
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['targetTeamId', 'body', 'targetTeamId'],
			['title', 'body', 'title'],
			['slug', 'body', 'slug'],
			['description', 'body', 'description'],
			['lengthInMinutes', 'body', 'lengthInMinutes'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				targetTeamId: {
					type: 'number',
					description:
						"The team the copy is created in: the source event type's team, or another team of the same organization.",
				},
				title: { type: 'string', maxLength: 255 },
				slug: {
					type: 'string',
					description:
						'Must not be used by another event type in the target team.',
				},
				description: {
					type: 'string',
					description: "Defaults to the source event type's description.",
					maxLength: 3000,
				},
				lengthInMinutes: {
					type: 'number',
					description: "Defaults to the source event type's length.",
					minimum: 1,
				},
			},
			required: [
				'eventTypeId',
				'orgId',
				'slug',
				'targetTeamId',
				'teamId',
				'title',
			],
		},
		output: { $ref: 'DuplicateTeamEventTypeOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.get': () => ({
		id: 'orgTeamEventTypes.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'GetTeamEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.getCalendarInvites': () => ({
		id: 'orgTeamEventTypes.getCalendarInvites',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/calendar-invites',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'EventTypeCalendarInvitesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.list': () => ({
		id: 'orgTeamEventTypes.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventSlug', 'query', 'eventSlug'],
			['hostsLimit', 'query', 'hostsLimit'],
			['sortCreatedAt', 'query', 'sortCreatedAt'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				eventSlug: {
					type: 'string',
					description: 'Slug of team event type to return.',
				},
				hostsLimit: {
					type: 'number',
					description:
						'Specifies the maximum number of hosts to include in the response. This limit helps optimize performance. If not provided, all Hosts will be fetched.',
				},
				sortCreatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort event types by creation date. When not provided, no explicit ordering is applied.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'GetTeamEventTypesOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.listAll': () => ({
		id: 'orgTeamEventTypes.listAll',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/event-types',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['sortCreatedAt', 'query', 'sortCreatedAt'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
				sortCreatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Sort event types by creation date. When not provided, no explicit ordering is applied.',
				},
			},
			required: ['orgId'],
		},
		output: { $ref: 'GetTeamEventTypesOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.listBookingFields': () => ({
		id: 'orgTeamEventTypes.listBookingFields',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.replaceBookingFields': () => ({
		id: 'orgTeamEventTypes.replaceBookingFields',
		method: 'PUT',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['bookingFields', 'body', 'bookingFields'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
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
			required: ['bookingFields', 'eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.update': () => ({
		id: 'orgTeamEventTypes.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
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
			['schedulingType', 'body', 'schedulingType'],
			['hosts', 'body', 'hosts'],
			['assignAllTeamMembers', 'body', 'assignAllTeamMembers'],
			['locations', 'body', 'locations'],
			[
				'rescheduleWithSameRoundRobinHost',
				'body',
				'rescheduleWithSameRoundRobinHost',
			],
			[
				'allowRRHostChoiceOnReschedule',
				'body',
				'allowRRHostChoiceOnReschedule',
			],
			['isRRWeightsEnabled', 'body', 'isRRWeightsEnabled'],
			['bookingFields', 'body', 'bookingFields'],
			['crm', 'body', 'crm'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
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
				allowAffectingUpcomingBookings: {
					type: 'boolean',
					description:
						'Allows this update to affect upcoming bookings when a live confirmation session exists. Not stored and not returned. `true` confirms the edit: - Turning seats off cancels every attendee and booking attempt, and new bookings are taken one at a time. - Turning confirmation off rejects pending requests, leaves accepted attendees, and confirms new booking attempts until the seats are full. - Setting the seat cap below the seats already accepted keeps existing bookings and their seats, and applies the lower cap to new bookings and later confirmations. `false` and omitting the field leave the update refused when it would affect upcoming bookings.',
				},
				schedulingType: {
					type: 'string',
					description:
						"The scheduling type for the team event - collective or roundRobin. ❗If you change scheduling type you must also provide `hosts` or `assignAllTeamMembers` in the request body, otherwise the event type will have no hosts - this is required because in case of collective event type all hosts are mandatory but in case of round robin some or non can be mandatory so we can't predict how you want the hosts to be setup which is why you must provide that information. If you want to convert round robin or collective into managed or managed into round robin or collective then you will have to create a new team event type and delete old one.",
					enum: ['collective', 'roundRobin'],
				},
				hosts: {
					type: 'array',
					description:
						'Hosts contain specific team members you want to assign to this event type. To assign every current and future team member use `assignAllTeamMembers: true` and omit this field. As an exception, round robin event types accept `hosts` together with `assignAllTeamMembers: true` to mark specific team members as fixed hosts (entries with `mandatory: true`); non-mandatory entries are silently ignored in that combination because they would be added to the round robin pool by `assignAllTeamMembers` anyway. For platform customers the hosts can include userIds only of managed users.',
					items: { $ref: 'Host' },
				},
				assignAllTeamMembers: {
					type: 'boolean',
					description:
						'If true, all current and future team members will be assigned to this event type. Mutually exclusive with `hosts` for collective and managed event types. For round robin event types, `hosts` may be provided alongside `assignAllTeamMembers: true` solely to designate fixed hosts via `mandatory: true` entries.',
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
							{ $ref: 'InputOrganizersDefaultApp_2024_06_14' },
						],
					},
				},
				rescheduleWithSameRoundRobinHost: {
					type: 'boolean',
					description:
						'Rescheduled events will be assigned to the same host as initially scheduled.',
				},
				allowRRHostChoiceOnReschedule: {
					type: 'boolean',
					description:
						'Let the person rescheduling choose between keeping the original host and letting round robin pick from the whole team. Requires rescheduleWithSameRoundRobinHost to be enabled.',
				},
				isRRWeightsEnabled: {
					type: 'boolean',
					description:
						"Only relevant for round robin event types. If true, bookings are distributed according to each host's `weight` instead of evenly.",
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
			required: ['eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'UpdateTeamEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.updateBookingFields': () => ({
		id: 'orgTeamEventTypes.updateBookingFields',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['bookingFields', 'body', 'bookingFields'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				bookingFields: {
					type: 'array',
					description:
						"Booking fields to update. Identify each field by `slug` and include at least one property to change. `field` and a custom field's `type` cannot be changed. Null values and repeated slugs are not allowed, except `showWhen: null`, which removes a follow-up condition. Workflow-added fields are read-only.",
					minItems: 1,
					items: {
						allOf: [
							{
								type: 'object',
								required: ['slug'],
								properties: { slug: { type: 'string' } },
							},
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
			required: ['bookingFields', 'eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamEventTypes.updateCalendarInvites': () => ({
		id: 'orgTeamEventTypes.updateCalendarInvites',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/event-types/{eventTypeId}/calendar-invites',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['host', 'body', 'host'],
			['guest', 'body', 'guest'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					oneOf: [{ type: 'number' }, { type: 'string' }],
					description:
						'Numeric event type ID or its UUID. Accepts the canonical UUID or its short-uuid (Flickr Base58) form, e.g. the one in an app.cal.com/links/{uuid} URL.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				host: {
					description: 'Host calendar-invite description settings.',
					allOf: [{ $ref: 'CalendarInviteTemplateInputDto' }],
				},
				guest: {
					description: 'Guest calendar-invite description settings.',
					allOf: [{ $ref: 'CalendarInviteTemplateInputDto' }],
				},
			},
			required: ['eventTypeId', 'orgId', 'teamId'],
		},
		output: { $ref: 'EventTypeCalendarInvitesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamMemberships.create': () => ({
		id: 'orgTeamMemberships.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/memberships',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['teamId', 'path', 'teamId'],
			['userId', 'body', 'userId'],
			['accepted', 'body', 'accepted'],
			['role', 'body', 'role'],
			['disableImpersonation', 'body', 'disableImpersonation'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				userId: { type: 'number' },
				accepted: { type: 'boolean' },
				role: { type: 'string', enum: ['MEMBER', 'OWNER', 'ADMIN'] },
				disableImpersonation: { type: 'boolean' },
			},
			required: ['orgId', 'role', 'teamId', 'userId'],
		},
		output: { $ref: 'OrgTeamMembershipOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamMemberships.delete': () => ({
		id: 'orgTeamMemberships.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/memberships/{membershipId}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['membershipId', 'path', 'membershipId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				membershipId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['membershipId', 'orgId', 'teamId'],
		},
		output: { $ref: 'OrgTeamMembershipOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamMemberships.get': () => ({
		id: 'orgTeamMemberships.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/memberships/{membershipId}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['membershipId', 'path', 'membershipId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				membershipId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['membershipId', 'orgId', 'teamId'],
		},
		output: { $ref: 'OrgTeamMembershipOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamMemberships.list': () => ({
		id: 'orgTeamMemberships.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/memberships',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'OrgTeamMembershipsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamMemberships.update': () => ({
		id: 'orgTeamMemberships.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/memberships/{membershipId}',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['membershipId', 'path', 'membershipId'],
			['teamId', 'path', 'teamId'],
			['accepted', 'body', 'accepted'],
			['role', 'body', 'role'],
			['disableImpersonation', 'body', 'disableImpersonation'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				membershipId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				accepted: { type: 'boolean' },
				role: { type: 'string', enum: ['MEMBER', 'OWNER', 'ADMIN'] },
				disableImpersonation: { type: 'boolean' },
			},
			required: ['membershipId', 'orgId', 'teamId'],
		},
		output: { $ref: 'OrgTeamMembershipOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRolePermissions.add': () => ({
		id: 'orgTeamRolePermissions.add',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}/permissions',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['teamId', 'path', 'teamId'],
			['permissions', 'body', 'permissions'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				permissions: {
					type: 'array',
					description: 'Permissions to add (format: resource.action)',
					items: {
						type: 'string',
						enum: [
							'role.create',
							'role.read',
							'role.readTeamRoles',
							'role.update',
							'role.delete',
							'eventType.create',
							'eventType.read',
							'eventType.readTeamEventTypes',
							'eventType.update',
							'eventType.delete',
							'calEvent.create',
							'calEvent.read',
							'calEvent.update',
							'calEvent.delete',
							'team.read',
							'team.readTeamSettings',
							'team.readConferencing',
							'team.readVerifiedResources',
							'team.readMemberships',
							'team.update',
							'team.delete',
							'team.invite',
							'team.remove',
							'team.listMembers',
							'team.listMembersPrivate',
							'team.changeMemberRole',
							'team.impersonate',
							'booking.read',
							'booking.readTeamBookings',
							'booking.readTeamMemberBookings',
							'booking.readRecordings',
							'booking.update',
							'booking.updateTeamBookings',
							'booking.reassignTeamPastBookings',
							'booking.readTeamAuditLogs',
							'insights.read',
							'insights.readBookings',
							'insights.readRouting',
							'insights.readOutOfOffice',
							'insights.readRouterPosition',
							'insights.readRoutingAvailability',
							'insights.readCallHistory',
							'insights.readWrongRouting',
							'insights.receiveMonthlyDigest',
							'workflow.create',
							'workflow.read',
							'workflow.readTeamWorkflows',
							'workflow.update',
							'workflow.delete',
							'routingForm.create',
							'routingForm.read',
							'routingForm.readTeamRoutingForms',
							'routingForm.update',
							'routingForm.delete',
							'routingForm.readTeamAuditLogs',
							'routingForm.readResponsePii',
							'webhook.create',
							'webhook.read',
							'webhook.update',
							'webhook.delete',
							'availability.readTeamAvailability',
							'availability.updateTeamAvailability',
							'featureOptIn.read',
							'featureOptIn.update',
							'app.read',
							'discover.read',
							'tag.create',
							'tag.update',
							'tag.delete',
							'savedView.create',
							'savedView.update',
							'savedView.delete',
						],
					},
				},
			},
			required: ['orgId', 'permissions', 'roleId', 'teamId'],
		},
		output: { $ref: 'GetTeamRolePermissionsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRolePermissions.list': () => ({
		id: 'orgTeamRolePermissions.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}/permissions',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'roleId', 'teamId'],
		},
		output: { $ref: 'GetTeamRolePermissionsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRolePermissions.remove': () => ({
		id: 'orgTeamRolePermissions.remove',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}/permissions/{permission}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['teamId', 'path', 'teamId'],
			['permission', 'path', 'permission'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				permission: { type: 'string' },
			},
			required: ['orgId', 'permission', 'roleId', 'teamId'],
		},
		output: null,
		empty: true,
		bodyAlternatives: [],
	}),
	'orgTeamRolePermissions.removeMany': () => ({
		id: 'orgTeamRolePermissions.removeMany',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}/permissions',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['permissions', 'query', 'permissions'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				permissions: {
					type: 'array',
					items: {
						type: 'string',
						enum: [
							'role.create',
							'role.read',
							'role.readTeamRoles',
							'role.update',
							'role.delete',
							'eventType.create',
							'eventType.read',
							'eventType.readTeamEventTypes',
							'eventType.update',
							'eventType.delete',
							'calEvent.create',
							'calEvent.read',
							'calEvent.update',
							'calEvent.delete',
							'team.read',
							'team.readTeamSettings',
							'team.readConferencing',
							'team.readVerifiedResources',
							'team.readMemberships',
							'team.update',
							'team.delete',
							'team.invite',
							'team.remove',
							'team.listMembers',
							'team.listMembersPrivate',
							'team.changeMemberRole',
							'team.impersonate',
							'booking.read',
							'booking.readTeamBookings',
							'booking.readTeamMemberBookings',
							'booking.readRecordings',
							'booking.update',
							'booking.updateTeamBookings',
							'booking.reassignTeamPastBookings',
							'booking.readTeamAuditLogs',
							'insights.read',
							'insights.readBookings',
							'insights.readRouting',
							'insights.readOutOfOffice',
							'insights.readRouterPosition',
							'insights.readRoutingAvailability',
							'insights.readCallHistory',
							'insights.readWrongRouting',
							'insights.receiveMonthlyDigest',
							'workflow.create',
							'workflow.read',
							'workflow.readTeamWorkflows',
							'workflow.update',
							'workflow.delete',
							'routingForm.create',
							'routingForm.read',
							'routingForm.readTeamRoutingForms',
							'routingForm.update',
							'routingForm.delete',
							'routingForm.readTeamAuditLogs',
							'routingForm.readResponsePii',
							'webhook.create',
							'webhook.read',
							'webhook.update',
							'webhook.delete',
							'availability.readTeamAvailability',
							'availability.updateTeamAvailability',
							'featureOptIn.read',
							'featureOptIn.update',
							'app.read',
							'discover.read',
							'tag.create',
							'tag.update',
							'tag.delete',
							'savedView.create',
							'savedView.update',
							'savedView.delete',
						],
					},
					description:
						'Permissions to remove (format: resource.action). Supports comma-separated values as well as repeated query params.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'roleId', 'teamId'],
		},
		output: null,
		empty: true,
		bodyAlternatives: [],
	}),
	'orgTeamRolePermissions.replace': () => ({
		id: 'orgTeamRolePermissions.replace',
		method: 'PUT',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}/permissions',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['teamId', 'path', 'teamId'],
			['permissions', 'body', 'permissions'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				permissions: {
					type: 'array',
					description: 'Permissions to add (format: resource.action)',
					items: {
						type: 'string',
						enum: [
							'role.create',
							'role.read',
							'role.readTeamRoles',
							'role.update',
							'role.delete',
							'eventType.create',
							'eventType.read',
							'eventType.readTeamEventTypes',
							'eventType.update',
							'eventType.delete',
							'calEvent.create',
							'calEvent.read',
							'calEvent.update',
							'calEvent.delete',
							'team.read',
							'team.readTeamSettings',
							'team.readConferencing',
							'team.readVerifiedResources',
							'team.readMemberships',
							'team.update',
							'team.delete',
							'team.invite',
							'team.remove',
							'team.listMembers',
							'team.listMembersPrivate',
							'team.changeMemberRole',
							'team.impersonate',
							'booking.read',
							'booking.readTeamBookings',
							'booking.readTeamMemberBookings',
							'booking.readRecordings',
							'booking.update',
							'booking.updateTeamBookings',
							'booking.reassignTeamPastBookings',
							'booking.readTeamAuditLogs',
							'insights.read',
							'insights.readBookings',
							'insights.readRouting',
							'insights.readOutOfOffice',
							'insights.readRouterPosition',
							'insights.readRoutingAvailability',
							'insights.readCallHistory',
							'insights.readWrongRouting',
							'insights.receiveMonthlyDigest',
							'workflow.create',
							'workflow.read',
							'workflow.readTeamWorkflows',
							'workflow.update',
							'workflow.delete',
							'routingForm.create',
							'routingForm.read',
							'routingForm.readTeamRoutingForms',
							'routingForm.update',
							'routingForm.delete',
							'routingForm.readTeamAuditLogs',
							'routingForm.readResponsePii',
							'webhook.create',
							'webhook.read',
							'webhook.update',
							'webhook.delete',
							'availability.readTeamAvailability',
							'availability.updateTeamAvailability',
							'featureOptIn.read',
							'featureOptIn.update',
							'app.read',
							'discover.read',
							'tag.create',
							'tag.update',
							'tag.delete',
							'savedView.create',
							'savedView.update',
							'savedView.delete',
						],
					},
				},
			},
			required: ['orgId', 'permissions', 'roleId', 'teamId'],
		},
		output: { $ref: 'GetTeamRolePermissionsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoles.create': () => ({
		id: 'orgTeamRoles.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['teamId', 'path', 'teamId'],
			['color', 'body', 'color'],
			['description', 'body', 'description'],
			['permissions', 'body', 'permissions'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				color: { type: 'string', description: 'Color for the role (hex code)' },
				description: { type: 'string', description: 'Description of the role' },
				permissions: {
					type: 'array',
					description:
						'Permissions for this role (format: resource.action). On update, this field replaces the entire permission set for the role (full replace). Use granular permission endpoints for one-by-one changes.',
					items: {
						type: 'string',
						enum: [
							'role.create',
							'role.read',
							'role.readTeamRoles',
							'role.update',
							'role.delete',
							'eventType.create',
							'eventType.read',
							'eventType.readTeamEventTypes',
							'eventType.update',
							'eventType.delete',
							'calEvent.create',
							'calEvent.read',
							'calEvent.update',
							'calEvent.delete',
							'team.read',
							'team.readTeamSettings',
							'team.readConferencing',
							'team.readVerifiedResources',
							'team.readMemberships',
							'team.update',
							'team.delete',
							'team.invite',
							'team.remove',
							'team.listMembers',
							'team.listMembersPrivate',
							'team.changeMemberRole',
							'team.impersonate',
							'booking.read',
							'booking.readTeamBookings',
							'booking.readTeamMemberBookings',
							'booking.readRecordings',
							'booking.update',
							'booking.updateTeamBookings',
							'booking.reassignTeamPastBookings',
							'booking.readTeamAuditLogs',
							'insights.read',
							'insights.readBookings',
							'insights.readRouting',
							'insights.readOutOfOffice',
							'insights.readRouterPosition',
							'insights.readRoutingAvailability',
							'insights.readCallHistory',
							'insights.readWrongRouting',
							'insights.receiveMonthlyDigest',
							'workflow.create',
							'workflow.read',
							'workflow.readTeamWorkflows',
							'workflow.update',
							'workflow.delete',
							'routingForm.create',
							'routingForm.read',
							'routingForm.readTeamRoutingForms',
							'routingForm.update',
							'routingForm.delete',
							'routingForm.readTeamAuditLogs',
							'routingForm.readResponsePii',
							'webhook.create',
							'webhook.read',
							'webhook.update',
							'webhook.delete',
							'availability.readTeamAvailability',
							'availability.updateTeamAvailability',
							'featureOptIn.read',
							'featureOptIn.update',
							'app.read',
							'discover.read',
							'tag.create',
							'tag.update',
							'tag.delete',
							'savedView.create',
							'savedView.update',
							'savedView.delete',
						],
					},
				},
				name: { type: 'string', description: 'Name of the role', minLength: 1 },
			},
			required: ['name', 'orgId', 'teamId'],
		},
		output: { $ref: 'CreateTeamRoleOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoles.delete': () => ({
		id: 'orgTeamRoles.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'roleId', 'teamId'],
		},
		output: { $ref: 'DeleteTeamRoleOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoles.get': () => ({
		id: 'orgTeamRoles.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'roleId', 'teamId'],
		},
		output: { $ref: 'GetTeamRoleOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoles.list': () => ({
		id: 'orgTeamRoles.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'GetAllTeamRolesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoles.update': () => ({
		id: 'orgTeamRoles.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/roles/{roleId}',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['roleId', 'path', 'roleId'],
			['teamId', 'path', 'teamId'],
			['color', 'body', 'color'],
			['description', 'body', 'description'],
			['permissions', 'body', 'permissions'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				roleId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				color: { type: 'string', description: 'Color for the role (hex code)' },
				description: { type: 'string', description: 'Description of the role' },
				permissions: {
					type: 'array',
					description:
						'Permissions for this role (format: resource.action). On update, this field replaces the entire permission set for the role (full replace). Use granular permission endpoints for one-by-one changes.',
					items: {
						type: 'string',
						enum: [
							'role.create',
							'role.read',
							'role.readTeamRoles',
							'role.update',
							'role.delete',
							'eventType.create',
							'eventType.read',
							'eventType.readTeamEventTypes',
							'eventType.update',
							'eventType.delete',
							'calEvent.create',
							'calEvent.read',
							'calEvent.update',
							'calEvent.delete',
							'team.read',
							'team.readTeamSettings',
							'team.readConferencing',
							'team.readVerifiedResources',
							'team.readMemberships',
							'team.update',
							'team.delete',
							'team.invite',
							'team.remove',
							'team.listMembers',
							'team.listMembersPrivate',
							'team.changeMemberRole',
							'team.impersonate',
							'booking.read',
							'booking.readTeamBookings',
							'booking.readTeamMemberBookings',
							'booking.readRecordings',
							'booking.update',
							'booking.updateTeamBookings',
							'booking.reassignTeamPastBookings',
							'booking.readTeamAuditLogs',
							'insights.read',
							'insights.readBookings',
							'insights.readRouting',
							'insights.readOutOfOffice',
							'insights.readRouterPosition',
							'insights.readRoutingAvailability',
							'insights.readCallHistory',
							'insights.readWrongRouting',
							'insights.receiveMonthlyDigest',
							'workflow.create',
							'workflow.read',
							'workflow.readTeamWorkflows',
							'workflow.update',
							'workflow.delete',
							'routingForm.create',
							'routingForm.read',
							'routingForm.readTeamRoutingForms',
							'routingForm.update',
							'routingForm.delete',
							'routingForm.readTeamAuditLogs',
							'routingForm.readResponsePii',
							'webhook.create',
							'webhook.read',
							'webhook.update',
							'webhook.delete',
							'availability.readTeamAvailability',
							'availability.updateTeamAvailability',
							'featureOptIn.read',
							'featureOptIn.update',
							'app.read',
							'discover.read',
							'tag.create',
							'tag.update',
							'tag.delete',
							'savedView.create',
							'savedView.update',
							'savedView.delete',
						],
					},
				},
				name: { type: 'string', description: 'Name of the role', minLength: 1 },
			},
			required: ['orgId', 'roleId', 'teamId'],
		},
		output: { $ref: 'UpdateTeamRoleOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingFormResponses.createAndListSlots': () => ({
		id: 'orgTeamRoutingFormResponses.createAndListSlots',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms/{routingFormId}/responses',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['routingFormId', 'path', 'routingFormId'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['timeZone', 'query', 'timeZone'],
			['duration', 'query', 'duration'],
			['format', 'query', 'format'],
			['bookingUidToReschedule', 'query', 'bookingUidToReschedule'],
			['rescheduleWithSameHost', 'query', 'rescheduleWithSameHost'],
			['queueResponse', 'query', 'queueResponse'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				routingFormId: { type: 'string' },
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
				duration: {
					type: 'number',
					description:
						'If event type has multiple possible durations then you can specify the desired duration here. Also, if you are fetching slots for a dynamic event then you can specify the duration her which defaults to 30, meaning that returned slots will be each 30 minutes long.',
				},
				format: {
					type: 'string',
					enum: ['range', 'time'],
					description:
						"Format of slot times in response. Use 'range' to get start and end times.",
				},
				bookingUidToReschedule: {
					type: 'string',
					description:
						'The unique identifier of the booking being rescheduled. When provided will ensure that the original booking time appears within the returned available slots when rescheduling.',
				},
				rescheduleWithSameHost: {
					type: 'boolean',
					description:
						'Only for round robin event types that allow the person rescheduling to choose the host. True returns slots of the original host, false returns slots of any available host. Ignored for other event types.',
				},
				queueResponse: {
					type: 'boolean',
					description: 'Whether to queue the form response.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['end', 'orgId', 'routingFormId', 'start', 'teamId'],
		},
		output: { $ref: 'CreateRoutingFormResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingFormResponses.list': () => ({
		id: 'orgTeamRoutingFormResponses.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms/{routingFormId}/responses',
		version: null,
		request: 'none',
		fields: [
			['routingFormId', 'path', 'routingFormId'],
			['orgId', 'path', 'orgId'],
			['skip', 'query', 'skip'],
			['take', 'query', 'take'],
			['sortCreatedAt', 'query', 'sortCreatedAt'],
			['sortUpdatedAt', 'query', 'sortUpdatedAt'],
			['afterCreatedAt', 'query', 'afterCreatedAt'],
			['beforeCreatedAt', 'query', 'beforeCreatedAt'],
			['afterUpdatedAt', 'query', 'afterUpdatedAt'],
			['beforeUpdatedAt', 'query', 'beforeUpdatedAt'],
			['routedToBookingUid', 'query', 'routedToBookingUid'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				routingFormId: { type: 'string' },
				orgId: { type: 'number' },
				skip: { type: 'number', description: 'Number of responses to skip' },
				take: { type: 'number', description: 'Number of responses to take' },
				sortCreatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'Sort by creation time',
				},
				sortUpdatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'Sort by update time',
				},
				afterCreatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses created after this date',
				},
				beforeCreatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses created before this date',
				},
				afterUpdatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses created after this date',
				},
				beforeUpdatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses updated before this date',
				},
				routedToBookingUid: {
					type: 'string',
					description: 'Filter by responses routed to a specific booking',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'routingFormId', 'teamId'],
		},
		output: { $ref: 'GetRoutingFormResponsesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingFormResponses.update': () => ({
		id: 'orgTeamRoutingFormResponses.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms/{routingFormId}/responses/{responseId}',
		version: null,
		request: 'json',
		fields: [
			['routingFormId', 'path', 'routingFormId'],
			['responseId', 'path', 'responseId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['response', 'body', 'response'],
		],
		input: {
			type: 'object',
			properties: {
				routingFormId: { type: 'string' },
				responseId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				response: {
					type: 'object',
					description: 'The updated response data',
					additionalProperties: true,
				},
			},
			required: ['orgId', 'responseId', 'routingFormId', 'teamId'],
		},
		output: { $ref: 'UpdateRoutingFormResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingForms.create': () => ({
		id: 'orgTeamRoutingForms.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['teamId', 'path', 'teamId'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				name: { type: 'string', maxLength: 255 },
				description: { type: 'string', maxLength: 3000 },
			},
			required: ['name', 'orgId', 'teamId'],
		},
		output: { $ref: 'GetTeamRoutingFormOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingForms.get': () => ({
		id: 'orgTeamRoutingForms.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms/{routingFormId}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['routingFormId', 'path', 'routingFormId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				routingFormId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'routingFormId', 'teamId'],
		},
		output: { $ref: 'GetTeamRoutingFormOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingForms.getHistory': () => ({
		id: 'orgTeamRoutingForms.getHistory',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms/{routingFormId}/history',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['routingFormId', 'path', 'routingFormId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				routingFormId: { type: 'string' },
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 50,
					description: 'Number of history entries to return.',
				},
				cursor: {
					type: 'string',
					format: 'uuid',
					description:
						'Pass `pagination.nextCursor` from the previous response to fetch older entries.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'routingFormId', 'teamId'],
		},
		output: { $ref: 'GetTeamRoutingFormHistoryOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingForms.list': () => ({
		id: 'orgTeamRoutingForms.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['skip', 'query', 'skip'],
			['take', 'query', 'take'],
			['sortCreatedAt', 'query', 'sortCreatedAt'],
			['sortUpdatedAt', 'query', 'sortUpdatedAt'],
			['afterCreatedAt', 'query', 'afterCreatedAt'],
			['beforeCreatedAt', 'query', 'beforeCreatedAt'],
			['afterUpdatedAt', 'query', 'afterUpdatedAt'],
			['beforeUpdatedAt', 'query', 'beforeUpdatedAt'],
			['routedToBookingUid', 'query', 'routedToBookingUid'],
			['disabled', 'query', 'disabled'],
			['name', 'query', 'name'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				skip: { type: 'number', description: 'Number of responses to skip' },
				take: { type: 'number', description: 'Number of responses to take' },
				sortCreatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'Sort by creation time',
				},
				sortUpdatedAt: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'Sort by update time',
				},
				afterCreatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses created after this date',
				},
				beforeCreatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses created before this date',
				},
				afterUpdatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses created after this date',
				},
				beforeUpdatedAt: {
					type: 'string',
					format: 'date-time',
					description: 'Filter by responses updated before this date',
				},
				routedToBookingUid: {
					type: 'string',
					description: 'Filter by responses routed to a specific booking',
				},
				disabled: { type: 'boolean', description: 'Filter by disabled status' },
				name: { type: 'string', description: 'Filter by name' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'GetRoutingFormsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingForms.updateFields': () => ({
		id: 'orgTeamRoutingForms.updateFields',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms/{routingFormId}/fields',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['routingFormId', 'path', 'routingFormId'],
			['teamId', 'path', 'teamId'],
			['operations', 'body', 'operations'],
			['dryRun', 'body', 'dryRun'],
			['expectedUpdatedAt', 'body', 'expectedUpdatedAt'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				routingFormId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				operations: {
					type: 'array',
					minItems: 1,
					maxItems: 50,
					items: {
						oneOf: [
							{ $ref: 'AddFieldOperationInput' },
							{ $ref: 'UpdateFieldOperationInput' },
							{ $ref: 'RemoveFieldOperationInput' },
						],
					},
				},
				dryRun: {
					type: 'boolean',
					description: 'Preview changes without saving. Defaults to true.',
				},
				expectedUpdatedAt: {
					type: 'string',
					format: 'date-time',
					description:
						'Required when dryRun is false: the updatedAt from the preview or from get_routing_form.',
				},
			},
			required: ['operations', 'orgId', 'routingFormId', 'teamId'],
		},
		output: { $ref: 'EditTeamRoutingFormFieldsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamRoutingForms.updateRoutes': () => ({
		id: 'orgTeamRoutingForms.updateRoutes',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/routing-forms/{routingFormId}/routes',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['routingFormId', 'path', 'routingFormId'],
			['teamId', 'path', 'teamId'],
			['operations', 'body', 'operations'],
			['examples', 'body', 'examples'],
			['dryRun', 'body', 'dryRun'],
			['expectedUpdatedAt', 'body', 'expectedUpdatedAt'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				routingFormId: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				operations: {
					type: 'array',
					minItems: 1,
					maxItems: 50,
					items: {
						oneOf: [
							{ $ref: 'AddRouteOperationInput' },
							{ $ref: 'ReplaceRouteOperationInput' },
							{ $ref: 'RemoveRouteOperationInput' },
							{ $ref: 'MoveRouteOperationInput' },
							{ $ref: 'SetFallbackOperationInput' },
						],
					},
				},
				examples: {
					type: 'array',
					maxItems: 20,
					items: { $ref: 'RouteExampleInput' },
				},
				dryRun: {
					type: 'boolean',
					description: 'Preview changes without saving. Defaults to true.',
				},
				expectedUpdatedAt: {
					type: 'string',
					format: 'date-time',
					description:
						'Required when dryRun is false: the updatedAt from the preview or from get_routing_form.',
				},
			},
			required: ['operations', 'orgId', 'routingFormId', 'teamId'],
		},
		output: { $ref: 'EditTeamRoutingFormRoutesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamSchedules.list': () => ({
		id: 'orgTeamSchedules.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/schedules',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['eventTypeId', 'query', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
				eventTypeId: {
					type: 'number',
					description: 'Filter schedules by event type ID',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'GetSchedulesOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamStripe.checkConnection': () => ({
		id: 'orgTeamStripe.checkConnection',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/stripe/check',
		version: null,
		request: 'none',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'StripCredentialsCheckOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamStripe.getConnectUrl': () => ({
		id: 'orgTeamStripe.getConnectUrl',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/stripe/connect',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['returnTo', 'query', 'returnTo'],
			['onErrorReturnTo', 'query', 'onErrorReturnTo'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				returnTo: { type: 'string' },
				onErrorReturnTo: { type: 'string' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['onErrorReturnTo', 'orgId', 'returnTo', 'teamId'],
		},
		output: { $ref: 'StripConnectOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamUserSchedules.list': () => ({
		id: 'orgTeamUserSchedules.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/users/{userId}/schedules',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['userId', 'path', 'userId'],
			['eventTypeId', 'query', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				userId: { type: 'number' },
				eventTypeId: {
					type: 'number',
					description: 'Filter schedules by event type ID',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId', 'userId'],
		},
		output: { $ref: 'GetSchedulesOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.getEmail': () => ({
		id: 'orgTeamVerifiedResources.getEmail',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/emails/{id}',
		version: null,
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['id', 'orgId', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedEmailOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.getPhone': () => ({
		id: 'orgTeamVerifiedResources.getPhone',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/phones/{id}',
		version: null,
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['id', 'orgId', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedPhoneOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.listEmails': () => ({
		id: 'orgTeamVerifiedResources.listEmails',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/emails',
		version: null,
		request: 'none',
		fields: [
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedEmailsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.listPhones': () => ({
		id: 'orgTeamVerifiedResources.listPhones',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/phones',
		version: null,
		request: 'none',
		fields: [
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedPhonesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.requestEmailCode': () => ({
		id: 'orgTeamVerifiedResources.requestEmailCode',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/emails/verification-code/request',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['email', 'body', 'email'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				email: {
					type: 'string',
					format: 'email',
					description: 'Email to verify.',
				},
			},
			required: ['email', 'orgId', 'teamId'],
		},
		output: { $ref: 'RequestEmailVerificationOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.requestPhoneCode': () => ({
		id: 'orgTeamVerifiedResources.requestPhoneCode',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/phones/verification-code/request',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['phone', 'body', 'phone'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				phone: { type: 'string', description: 'Phone number to verify.' },
			},
			required: ['orgId', 'phone', 'teamId'],
		},
		output: { $ref: 'RequestPhoneVerificationOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.verifyEmail': () => ({
		id: 'orgTeamVerifiedResources.verifyEmail',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/emails/verification-code/verify',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['email', 'body', 'email'],
			['code', 'body', 'code'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				email: {
					type: 'string',
					format: 'email',
					description: 'Email to verify.',
				},
				code: {
					type: 'string',
					description: 'verification code sent to the email to verify',
				},
			},
			required: ['code', 'email', 'orgId', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedEmailOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamVerifiedResources.verifyPhone': () => ({
		id: 'orgTeamVerifiedResources.verifyPhone',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/verified-resources/phones/verification-code/verify',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['phone', 'body', 'phone'],
			['code', 'body', 'code'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				phone: { type: 'string', description: 'phone number to verify.' },
				code: {
					type: 'string',
					description: 'verification code sent to the phone number to verify',
				},
			},
			required: ['code', 'orgId', 'phone', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedPhoneOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.create': () => ({
		id: 'orgTeamWorkflows.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows',
		version: '2026-09-22',
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['name', 'body', 'name'],
			['activation', 'body', 'activation'],
			['trigger', 'body', 'trigger'],
			['steps', 'body', 'steps'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				name: { type: 'string', description: 'Name of the workflow' },
				activation: {
					description: 'Activation settings for the workflow',
					allOf: [{ $ref: 'WorkflowActivationDto_2026_09_22' }],
				},
				trigger: {
					description:
						'Trigger configuration for the event-type workflow, allowed triggers are beforeEvent,eventCancelled,newEvent,afterEvent,rescheduleEvent,afterHostsCalVideoNoShow,afterGuestsCalVideoNoShow,bookingRejected,bookingRequested,bookingPaymentInitiated,bookingPaid,bookingNoShowUpdated',
					oneOf: [
						{ $ref: 'OnBeforeEventTriggerDto' },
						{ $ref: 'OnAfterEventTriggerDto' },
						{ $ref: 'OnCancelTriggerDto' },
						{ $ref: 'OnCreationTriggerDto' },
						{ $ref: 'OnRescheduleTriggerDto' },
						{ $ref: 'OnAfterCalVideoGuestsNoShowTriggerDto' },
						{ $ref: 'OnAfterCalVideoHostsNoShowTriggerDto' },
						{ $ref: 'OnRejectedTriggerDto' },
						{ $ref: 'OnRequestedTriggerDto' },
						{ $ref: 'OnPaidTriggerDto' },
						{ $ref: 'OnPaymentInitiatedTriggerDto' },
						{ $ref: 'OnNoShowUpdateTriggerDto' },
					],
				},
				steps: {
					type: 'array',
					description:
						'Steps to execute as part of the event-type workflow, allowed steps are email_host,email_attendee,email_address,sms_attendee,sms_number,whatsapp_attendee,whatsapp_number,cal_ai_phone_call,paths,filter',
					minItems: 1,
					items: {
						oneOf: [
							{ $ref: 'CreatePathsWorkflowStepDto_2026_09_22' },
							{ $ref: 'CreateFilterWorkflowStepDto_2026_09_22' },
							{ $ref: 'WorkflowEmailAddressStepDto_2026_09_22' },
							{ $ref: 'WorkflowEmailAttendeeStepDto_2026_09_22' },
							{ $ref: 'WorkflowEmailHostStepDto_2026_09_22' },
							{ $ref: 'WorkflowPhoneWhatsAppAttendeeStepDto_2026_09_22' },
							{ $ref: 'WorkflowPhoneWhatsAppNumberStepDto_2026_09_22' },
							{ $ref: 'WorkflowPhoneNumberStepDto_2026_09_22' },
							{ $ref: 'WorkflowPhoneAttendeeStepDto_2026_09_22' },
							{ $ref: 'WorkflowWebhookStepDto_2026_09_22' },
						],
					},
				},
			},
			required: ['activation', 'name', 'orgId', 'steps', 'teamId', 'trigger'],
		},
		output: { $ref: 'GetEventTypeWorkflowOutput_2026_09_22' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.createForRoutingForms': () => ({
		id: 'orgTeamWorkflows.createForRoutingForms',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/routing-form',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['name', 'body', 'name'],
			['activation', 'body', 'activation'],
			['trigger', 'body', 'trigger'],
			['steps', 'body', 'steps'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				name: { type: 'string', description: 'Name of the workflow' },
				activation: {
					description: 'Activation settings for the workflow',
					allOf: [{ $ref: 'WorkflowFormActivationDto' }],
				},
				trigger: {
					description:
						'Trigger configuration for the routing-form workflow, allowed triggers are formSubmitted,formSubmittedNoEvent',
					oneOf: [
						{ $ref: 'OnFormSubmittedTriggerDto' },
						{ $ref: 'OnFormSubmittedNoEventTriggerDto' },
					],
				},
				steps: {
					type: 'array',
					description:
						'Steps to execute as part of the routing-form workflow, allowed steps are email_attendee,email_address,sms_attendee,sms_number',
					items: {
						oneOf: [
							{ $ref: 'WorkflowEmailAddressStepDto' },
							{ $ref: 'WorkflowEmailAttendeeStepDto' },
							{ $ref: 'WorkflowPhoneAttendeeStepDto' },
							{ $ref: 'WorkflowPhoneNumberStepDto' },
						],
					},
				},
			},
			required: ['activation', 'name', 'orgId', 'steps', 'teamId', 'trigger'],
		},
		output: { $ref: 'GetRoutingFormWorkflowOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.delete': () => ({
		id: 'orgTeamWorkflows.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/{workflowId}',
		version: '2026-09-22',
		request: 'none',
		fields: [
			['workflowId', 'path', 'workflowId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				workflowId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId', 'workflowId'],
		},
		output: null,
		empty: true,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.deleteForRoutingForms': () => ({
		id: 'orgTeamWorkflows.deleteForRoutingForms',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/{workflowId}/routing-form',
		version: null,
		request: 'none',
		fields: [
			['workflowId', 'path', 'workflowId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				workflowId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId', 'workflowId'],
		},
		output: null,
		empty: true,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.get': () => ({
		id: 'orgTeamWorkflows.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/{workflowId}',
		version: '2026-09-22',
		request: 'none',
		fields: [
			['workflowId', 'path', 'workflowId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				workflowId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId', 'workflowId'],
		},
		output: { $ref: 'GetEventTypeWorkflowOutput_2026_09_22' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.getConditionFields': () => ({
		id: 'orgTeamWorkflows.getConditionFields',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/{workflowId}/condition-fields',
		version: '2026-09-22',
		request: 'none',
		fields: [
			['workflowId', 'path', 'workflowId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				workflowId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId', 'workflowId'],
		},
		output: { $ref: 'WorkflowConditionFieldsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.getForRoutingForms': () => ({
		id: 'orgTeamWorkflows.getForRoutingForms',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/{workflowId}/routing-form',
		version: null,
		request: 'none',
		fields: [
			['workflowId', 'path', 'workflowId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				workflowId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId', 'workflowId'],
		},
		output: { $ref: 'GetRoutingFormWorkflowOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.list': () => ({
		id: 'orgTeamWorkflows.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows',
		version: '2026-09-22',
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'GetEventTypeWorkflowsOutput_2026_09_22' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.listForRoutingForms': () => ({
		id: 'orgTeamWorkflows.listForRoutingForms',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/routing-form',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'GetRoutingFormWorkflowsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.update': () => ({
		id: 'orgTeamWorkflows.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/{workflowId}',
		version: '2026-09-22',
		request: 'json',
		fields: [
			['workflowId', 'path', 'workflowId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['name', 'body', 'name'],
			['activation', 'body', 'activation'],
			['trigger', 'body', 'trigger'],
			['steps', 'body', 'steps'],
		],
		input: {
			type: 'object',
			properties: {
				workflowId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				name: { type: 'string', description: 'Name of the workflow' },
				activation: {
					description: 'Activation settings for the workflow',
					allOf: [{ $ref: 'WorkflowActivationDto_2026_09_22' }],
				},
				trigger: {
					description:
						'Trigger configuration for the event-type workflow, allowed triggers are beforeEvent,eventCancelled,newEvent,afterEvent,rescheduleEvent,afterHostsCalVideoNoShow,afterGuestsCalVideoNoShow,bookingRejected,bookingRequested,bookingPaymentInitiated,bookingPaid,bookingNoShowUpdated',
					oneOf: [
						{ $ref: 'OnBeforeEventTriggerDto' },
						{ $ref: 'OnAfterEventTriggerDto' },
						{ $ref: 'OnCancelTriggerDto' },
						{ $ref: 'OnCreationTriggerDto' },
						{ $ref: 'OnRescheduleTriggerDto' },
						{ $ref: 'OnAfterCalVideoGuestsNoShowTriggerDto' },
						{ $ref: 'OnAfterCalVideoHostsNoShowTriggerDto' },
						{ $ref: 'OnRejectedTriggerDto' },
						{ $ref: 'OnRequestedTriggerDto' },
						{ $ref: 'OnPaidTriggerDto' },
						{ $ref: 'OnPaymentInitiatedTriggerDto' },
						{ $ref: 'OnNoShowUpdateTriggerDto' },
					],
				},
				steps: {
					type: 'array',
					description:
						'Steps to execute. This is the complete desired step list: omitted steps are deleted and omitted pathId makes a sending step unconditional. Omit steps entirely to preserve the graph. Existing delays and lead enrichment must still be echoed by id and keep their relative order.',
					minItems: 1,
					items: {
						oneOf: [
							{ $ref: 'UpdateEmailAddressWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdateEmailAttendeeWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdateEmailHostWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdatePhoneAttendeeWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdatePhoneWhatsAppNumberWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdateWhatsAppAttendeePhoneWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdatePhoneNumberWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdatePathsWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdateFilterWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdateDelayWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdateLeadEnrichmentWorkflowStepDto_2026_09_22' },
							{ $ref: 'UpdateWebhookWorkflowStepDto_2026_09_22' },
						],
					},
				},
			},
			required: ['orgId', 'teamId', 'workflowId'],
		},
		output: { $ref: 'GetEventTypeWorkflowOutput_2026_09_22' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeamWorkflows.updateForRoutingForms': () => ({
		id: 'orgTeamWorkflows.updateForRoutingForms',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}/workflows/{workflowId}/routing-form',
		version: null,
		request: 'json',
		fields: [
			['workflowId', 'path', 'workflowId'],
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
			['name', 'body', 'name'],
			['trigger', 'body', 'trigger'],
			['steps', 'body', 'steps'],
			['activation', 'body', 'activation'],
		],
		input: {
			type: 'object',
			properties: {
				workflowId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
				name: { type: 'string', description: 'Name of the workflow' },
				trigger: {
					description:
						'Trigger configuration for the routing-form workflow, allowed triggers are formSubmitted,formSubmittedNoEvent',
					oneOf: [
						{ $ref: 'OnFormSubmittedTriggerDto' },
						{ $ref: 'OnFormSubmittedNoEventTriggerDto' },
					],
				},
				steps: {
					type: 'array',
					description:
						'Steps to execute as part of the routing-form workflow, allowed steps are email_attendee,email_address,sms_attendee,sms_number. If the workflow has conditional paths, delays or lead enrichment, the array must also include its existing "paths", "filter", "delay" and "lead_enrichment" steps and every step that belongs to a path, using the ids returned by GET — paths, filters, delays and lead enrichment can only be edited in the Cal.com app.',
					minItems: 1,
					items: {
						oneOf: [
							{ $ref: 'UpdateEmailAddressWorkflowStepDto' },
							{ $ref: 'UpdateEmailAttendeeWorkflowStepDto' },
							{ $ref: 'UpdatePhoneAttendeeWorkflowStepDto' },
							{ $ref: 'UpdatePhoneNumberWorkflowStepDto' },
							{ $ref: 'UpdatePathsWorkflowStepDto' },
							{ $ref: 'UpdateFilterWorkflowStepDto' },
							{ $ref: 'UpdateDelayWorkflowStepDto' },
							{ $ref: 'UpdateLeadEnrichmentWorkflowStepDto' },
						],
					},
				},
				activation: { $ref: 'WorkflowFormActivationDto' },
			},
			required: ['orgId', 'teamId', 'workflowId'],
		},
		output: { $ref: 'GetRoutingFormWorkflowOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeams.create': () => ({
		id: 'orgTeams.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['name', 'body', 'name'],
			['slug', 'body', 'slug'],
			['logoUrl', 'body', 'logoUrl'],
			['calVideoLogo', 'body', 'calVideoLogo'],
			['appLogo', 'body', 'appLogo'],
			['appIconLogo', 'body', 'appIconLogo'],
			['bio', 'body', 'bio'],
			['hideBranding', 'body', 'hideBranding'],
			['isPrivate', 'body', 'isPrivate'],
			['hideBookATeamMember', 'body', 'hideBookATeamMember'],
			['metadata', 'body', 'metadata'],
			['theme', 'body', 'theme'],
			['brandColor', 'body', 'brandColor'],
			['darkBrandColor', 'body', 'darkBrandColor'],
			['bannerUrl', 'body', 'bannerUrl'],
			['timeFormat', 'body', 'timeFormat'],
			['timeZone', 'body', 'timeZone'],
			['weekStart', 'body', 'weekStart'],
			['autoAcceptCreator', 'body', 'autoAcceptCreator'],
			['addCreatorAsOwner', 'body', 'addCreatorAsOwner'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				name: {
					type: 'string',
					description:
						'Name of the team. Maximum 155 characters. Cannot contain links or URLs.',
					minLength: 1,
					maxLength: 155,
				},
				slug: {
					type: 'string',
					description:
						'Team slug in kebab-case - if not provided will be generated automatically based on name.',
				},
				logoUrl: { type: 'string', description: 'URL of the teams logo image' },
				calVideoLogo: { type: 'string' },
				appLogo: { type: 'string' },
				appIconLogo: { type: 'string' },
				bio: { type: 'string' },
				hideBranding: { type: 'boolean' },
				isPrivate: { type: 'boolean' },
				hideBookATeamMember: { type: 'boolean' },
				metadata: {
					type: 'object',
					description:
						'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters. Values can be strings (up to 500 characters), numbers, or booleans. Reserved team system metadata keys are rejected.',
					additionalProperties: true,
				},
				theme: { type: 'string' },
				brandColor: { type: 'string' },
				darkBrandColor: { type: 'string' },
				bannerUrl: {
					type: 'string',
					description: 'URL of the teams banner image which is shown on booker',
				},
				timeFormat: { type: 'number' },
				timeZone: {
					type: 'string',
					description:
						"Timezone is used to create teams's default schedule from Monday to Friday from 9AM to 5PM. It will default to Europe/London if not passed.",
				},
				weekStart: { type: 'string' },
				autoAcceptCreator: {
					type: 'boolean',
					description:
						"If you are a platform customer, don't pass 'false', because then team creator won't be able to create team event types.",
				},
				addCreatorAsOwner: {
					type: 'boolean',
					description:
						"Whether to create an OWNER membership on the team for the user associated with authentication credentials for this request. For example, if you authenticate with API key belonging to Bob, then Bob will have OWNER membership for the newly created team. Pass false to create the team without an OWNER membership for that user - e.g. so it isn't included when assignAllTeamMembers is used on round-robin events. Org admins/owners can still manage the team and its event types without being a team member.",
				},
			},
			required: ['name', 'orgId'],
		},
		output: { $ref: 'OrgTeamOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeams.createInviteLink': () => ({
		id: 'orgTeams.createInviteLink',
		method: 'POST',
		path: '/v2/organizations/{orgId}/teams/{teamId}/invite',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'CreateInviteOutputDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeams.delete': () => ({
		id: 'orgTeams.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/teams/{teamId}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'OrgTeamOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeams.get': () => ({
		id: 'orgTeams.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/{teamId}',
		version: null,
		request: 'none',
		fields: [
			['teamId', 'path', 'teamId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'OrgTeamOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeams.list': () => ({
		id: 'orgTeams.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
			required: ['orgId'],
		},
		output: { $ref: 'OrgTeamsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeams.listMine': () => ({
		id: 'orgTeams.listMine',
		method: 'GET',
		path: '/v2/organizations/{orgId}/teams/me',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
			required: ['orgId'],
		},
		output: { $ref: 'OrgMeTeamsOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgTeams.update': () => ({
		id: 'orgTeams.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/teams/{teamId}',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['teamId', 'path', 'teamId'],
			['name', 'body', 'name'],
			['slug', 'body', 'slug'],
			['logoUrl', 'body', 'logoUrl'],
			['calVideoLogo', 'body', 'calVideoLogo'],
			['appLogo', 'body', 'appLogo'],
			['appIconLogo', 'body', 'appIconLogo'],
			['bio', 'body', 'bio'],
			['hideBranding', 'body', 'hideBranding'],
			['isPrivate', 'body', 'isPrivate'],
			['hideBookATeamMember', 'body', 'hideBookATeamMember'],
			['metadata', 'body', 'metadata'],
			['theme', 'body', 'theme'],
			['brandColor', 'body', 'brandColor'],
			['darkBrandColor', 'body', 'darkBrandColor'],
			['bannerUrl', 'body', 'bannerUrl'],
			['timeFormat', 'body', 'timeFormat'],
			['timeZone', 'body', 'timeZone'],
			['weekStart', 'body', 'weekStart'],
			['bookingLimits', 'body', 'bookingLimits'],
			['includeManagedEventsInLimits', 'body', 'includeManagedEventsInLimits'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				name: {
					type: 'string',
					description:
						'Name of the team. Maximum 155 characters. Cannot contain links or URLs.',
					minLength: 1,
					maxLength: 155,
				},
				slug: { type: 'string', description: 'Team slug' },
				logoUrl: { type: 'string', description: 'URL of the teams logo image' },
				calVideoLogo: { type: 'string' },
				appLogo: { type: 'string' },
				appIconLogo: { type: 'string' },
				bio: { type: 'string' },
				hideBranding: { type: 'boolean' },
				isPrivate: { type: 'boolean' },
				hideBookATeamMember: { type: 'boolean' },
				metadata: {
					type: 'object',
					nullable: true,
					description:
						'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters. Values can be strings (up to 500 characters), numbers, or booleans. Reserved team system metadata keys may only be resent with their stored values. Send {} or null to remove custom keys.',
					additionalProperties: true,
				},
				theme: { type: 'string' },
				brandColor: { type: 'string' },
				darkBrandColor: { type: 'string' },
				bannerUrl: {
					type: 'string',
					description: 'URL of the teams banner image which is shown on booker',
				},
				timeFormat: { type: 'number' },
				timeZone: {
					type: 'string',
					description:
						"Timezone is used to create teams's default schedule from Monday to Friday from 9AM to 5PM. It will default to Europe/London if not passed.",
				},
				weekStart: { type: 'string' },
				bookingLimits: { type: 'string' },
				includeManagedEventsInLimits: { type: 'boolean' },
			},
			required: ['orgId', 'teamId'],
		},
		output: { $ref: 'OrgTeamOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserBookings.list': () => ({
		id: 'orgUserBookings.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/users/{userId}/bookings',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['userId', 'path', 'userId'],
			['status', 'query', 'status', ','],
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
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				userId: { type: 'number' },
				status: {
					type: 'array',
					minItems: 1,
					items: {
						type: 'string',
						enum: ['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'],
					},
					description:
						'Filter bookings by status. If you want to filter by multiple statuses, separate them with a comma.',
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
				take: {
					type: 'number',
					minimum: 1,
					maximum: 250,
					description: 'The number of items to return',
				},
				skip: {
					type: 'number',
					minimum: 0,
					description: 'The number of items to skip',
				},
			},
			required: ['orgId', 'userId'],
		},
		output: {
			type: 'object',
			properties: {
				status: { type: 'string', enum: ['success', 'error'] },
				data: { type: 'array', items: { $ref: 'BookingOutput_2024_08_13' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserConferencing.list': () => ({
		id: 'orgUserConferencing.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/users/{userId}/conferencing',
		version: null,
		request: 'none',
		fields: [
			['userId', 'path', 'userId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: { userId: { type: 'number' }, orgId: { type: 'number' } },
			required: ['orgId', 'userId'],
		},
		output: { $ref: 'ConferencingAppsWithDefaultOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserConferencing.setDefault': () => ({
		id: 'orgUserConferencing.setDefault',
		method: 'POST',
		path: '/v2/organizations/{orgId}/users/{userId}/conferencing/default',
		version: null,
		request: 'json',
		fields: [
			['userId', 'path', 'userId'],
			['orgId', 'path', 'orgId'],
			['appSlug', 'body', 'appSlug'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
				orgId: { type: 'number' },
				appSlug: {
					type: 'string',
					description: 'The slug of the conferencing app to set as default',
					enum: ['google-meet', 'zoom', 'msteams', 'daily-video'],
				},
			},
			required: ['appSlug', 'orgId', 'userId'],
		},
		output: { $ref: 'SetDefaultConferencingAppOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserOutOfOffice.create': () => ({
		id: 'orgUserOutOfOffice.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/users/{userId}/ooo',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['userId', 'path', 'userId'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['notes', 'body', 'notes'],
			['toUserId', 'body', 'toUserId'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				userId: { type: 'number' },
				start: {
					type: 'string',
					format: 'date-time',
					description:
						'The start date and time of the out of office period in ISO 8601 format in UTC timezone.',
				},
				end: {
					type: 'string',
					format: 'date-time',
					description:
						'The end date and time of the out of office period in ISO 8601 format in UTC timezone.',
				},
				notes: {
					type: 'string',
					description: 'Optional notes for the out of office entry.',
				},
				toUserId: {
					type: 'number',
					description:
						'The ID of the user covering for the out of office period, if applicable.',
				},
				reason: {
					type: 'string',
					description: 'the reason for the out of office entry, if applicable',
					enum: ['unspecified', 'vacation', 'travel', 'sick', 'public_holiday'],
				},
			},
			required: ['end', 'orgId', 'start', 'userId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserOutOfOffice.delete': () => ({
		id: 'orgUserOutOfOffice.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/users/{userId}/ooo/{oooId}',
		version: null,
		request: 'none',
		fields: [
			['oooId', 'path', 'oooId'],
			['userId', 'path', 'userId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				oooId: { type: 'number' },
				userId: { type: 'number' },
				orgId: { type: 'number' },
			},
			required: ['oooId', 'orgId', 'userId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserOutOfOffice.list': () => ({
		id: 'orgUserOutOfOffice.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/users/{userId}/ooo',
		version: null,
		request: 'none',
		fields: [
			['userId', 'path', 'userId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['sortStart', 'query', 'sortStart'],
			['sortEnd', 'query', 'sortEnd'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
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
				orgId: { type: 'number' },
			},
			required: ['orgId', 'userId'],
		},
		output: { $ref: 'UserOoosOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserOutOfOffice.listAll': () => ({
		id: 'orgUserOutOfOffice.listAll',
		method: 'GET',
		path: '/v2/organizations/{orgId}/ooo',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['sortStart', 'query', 'sortStart'],
			['sortEnd', 'query', 'sortEnd'],
			['email', 'query', 'email'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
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
				email: {
					type: 'string',
					description:
						'Filter ooo entries by the user email address. user must be within your organization.',
				},
			},
			required: ['orgId'],
		},
		output: { $ref: 'UserOoosOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserOutOfOffice.update': () => ({
		id: 'orgUserOutOfOffice.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/users/{userId}/ooo/{oooId}',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['userId', 'path', 'userId'],
			['oooId', 'path', 'oooId'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['notes', 'body', 'notes'],
			['toUserId', 'body', 'toUserId'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				userId: { type: 'number' },
				oooId: { type: 'number' },
				start: {
					type: 'string',
					format: 'date-time',
					description:
						'The start date and time of the out of office period in ISO 8601 format in UTC timezone.',
				},
				end: {
					type: 'string',
					format: 'date-time',
					description:
						'The end date and time of the out of office period in ISO 8601 format in UTC timezone.',
				},
				notes: {
					type: 'string',
					description: 'Optional notes for the out of office entry.',
				},
				toUserId: {
					type: 'number',
					description:
						'The ID of the user covering for the out of office period, if applicable.',
				},
				reason: {
					type: 'string',
					description: 'the reason for the out of office entry, if applicable',
					enum: ['unspecified', 'vacation', 'travel', 'sick', 'public_holiday'],
				},
			},
			required: ['oooId', 'orgId', 'userId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserSchedules.create': () => ({
		id: 'orgUserSchedules.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/users/{userId}/schedules',
		version: null,
		request: 'json',
		fields: [
			['userId', 'path', 'userId'],
			['orgId', 'path', 'orgId'],
			['name', 'body', 'name'],
			['timeZone', 'body', 'timeZone'],
			['availability', 'body', 'availability'],
			['isDefault', 'body', 'isDefault'],
			['overrides', 'body', 'overrides'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
				orgId: { type: 'number' },
				name: { type: 'string' },
				timeZone: {
					type: 'string',
					description:
						'Timezone is used to calculate available times when an event using the schedule is booked.',
				},
				availability: {
					type: 'array',
					description:
						'Each object contains days and times when the user is available. If not passed, the default availability is Monday to Friday from 09:00 to 17:00.',
					items: { $ref: 'ScheduleAvailabilityInput_2024_06_11' },
				},
				isDefault: {
					type: 'boolean',
					description:
						'Each user should have 1 default schedule. If you specified `timeZone` when creating managed user, then the default schedule will be created with that timezone. Default schedule means that if an event type is not tied to a specific schedule then the default schedule is used.',
				},
				overrides: {
					type: 'array',
					description:
						'Need to change availability for a specific date? Add an override.',
					items: { $ref: 'ScheduleOverrideInput_2024_06_11' },
				},
			},
			required: ['isDefault', 'name', 'orgId', 'timeZone', 'userId'],
		},
		output: { $ref: 'CreateScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserSchedules.delete': () => ({
		id: 'orgUserSchedules.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/users/{userId}/schedules/{scheduleId}',
		version: null,
		request: 'none',
		fields: [
			['userId', 'path', 'userId'],
			['scheduleId', 'path', 'scheduleId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
				scheduleId: { type: 'number' },
				orgId: { type: 'number' },
			},
			required: ['orgId', 'scheduleId', 'userId'],
		},
		output: { $ref: 'DeleteScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserSchedules.get': () => ({
		id: 'orgUserSchedules.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/users/{userId}/schedules/{scheduleId}',
		version: null,
		request: 'none',
		fields: [
			['userId', 'path', 'userId'],
			['scheduleId', 'path', 'scheduleId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
				scheduleId: { type: 'number' },
				orgId: { type: 'number' },
			},
			required: ['orgId', 'scheduleId', 'userId'],
		},
		output: { $ref: 'GetScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserSchedules.list': () => ({
		id: 'orgUserSchedules.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/users/{userId}/schedules',
		version: null,
		request: 'none',
		fields: [
			['userId', 'path', 'userId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: { userId: { type: 'number' }, orgId: { type: 'number' } },
			required: ['orgId', 'userId'],
		},
		output: { $ref: 'GetSchedulesOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUserSchedules.update': () => ({
		id: 'orgUserSchedules.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/users/{userId}/schedules/{scheduleId}',
		version: null,
		request: 'json',
		fields: [
			['userId', 'path', 'userId'],
			['scheduleId', 'path', 'scheduleId'],
			['orgId', 'path', 'orgId'],
			['name', 'body', 'name'],
			['timeZone', 'body', 'timeZone'],
			['availability', 'body', 'availability'],
			['isDefault', 'body', 'isDefault'],
			['overrides', 'body', 'overrides'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
				scheduleId: { type: 'number' },
				orgId: { type: 'number' },
				name: { type: 'string' },
				timeZone: { type: 'string' },
				availability: {
					type: 'array',
					items: { $ref: 'ScheduleAvailabilityInput_2024_06_11' },
				},
				isDefault: { type: 'boolean' },
				overrides: {
					type: 'array',
					items: { $ref: 'ScheduleOverrideInput_2024_06_11' },
				},
			},
			required: ['orgId', 'scheduleId', 'userId'],
		},
		output: { $ref: 'UpdateScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUsers.create': () => ({
		id: 'orgUsers.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/users',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['email', 'body', 'email'],
			['username', 'body', 'username'],
			['name', 'body', 'name'],
			['weekday', 'body', 'weekday'],
			['brandColor', 'body', 'brandColor'],
			['bio', 'body', 'bio'],
			['metadata', 'body', 'metadata'],
			['darkBrandColor', 'body', 'darkBrandColor'],
			['hideBranding', 'body', 'hideBranding'],
			['timeZone', 'body', 'timeZone'],
			['theme', 'body', 'theme'],
			['appTheme', 'body', 'appTheme'],
			['timeFormat', 'body', 'timeFormat'],
			['defaultScheduleId', 'body', 'defaultScheduleId'],
			['locale', 'body', 'locale'],
			['avatarUrl', 'body', 'avatarUrl'],
			['organizationRole', 'body', 'organizationRole'],
			['autoAccept', 'body', 'autoAccept'],
			['skipNotificationEmail', 'body', 'skipNotificationEmail'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				email: {
					type: 'string',
					format: 'email',
					description: 'User email address',
				},
				username: { type: 'string', description: 'Username' },
				name: {
					type: 'string',
					description: 'Full name of the user',
					minLength: 0,
					maxLength: 50,
				},
				weekday: { type: 'string', description: 'Preferred weekday' },
				brandColor: {
					type: 'string',
					description: 'Brand color in HEX format',
					pattern: '^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$',
				},
				bio: { type: 'string', description: 'Bio' },
				metadata: {
					type: 'object',
					description:
						'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
					additionalProperties: true,
				},
				darkBrandColor: {
					type: 'string',
					description: 'Dark brand color in HEX format',
					pattern: '^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$',
				},
				hideBranding: { type: 'boolean', description: 'Hide branding' },
				timeZone: { type: 'string', description: 'Time zone' },
				theme: { type: 'string', nullable: true, description: 'Theme' },
				appTheme: {
					type: 'string',
					nullable: true,
					description: 'Application theme',
				},
				timeFormat: { type: 'number', description: 'Time format' },
				defaultScheduleId: {
					type: 'number',
					description: 'Default schedule ID',
					minimum: 0,
				},
				locale: { type: 'string', nullable: true, description: 'Locale' },
				avatarUrl: { type: 'string', description: 'Avatar URL' },
				organizationRole: {
					type: 'string',
					enum: ['MEMBER', 'ADMIN', 'OWNER'],
				},
				autoAccept: {
					type: 'boolean',
					description:
						"If true, the organization membership is accepted only when the email's domain is the organization's auto-accept domain or one of its verified secondary domains, in a verified organization; any other email gets a pending membership and an invite email. If false, the membership is always pending and the user cannot access the organization until they accept.",
				},
				skipNotificationEmail: {
					type: 'boolean',
					description:
						'If true, the signup notification email will not be sent to the new user.',
				},
			},
			required: ['email', 'orgId'],
		},
		output: { $ref: 'CreateOrganizationUserOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUsers.delete': () => ({
		id: 'orgUsers.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/users/{userId}',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['userId', 'path', 'userId'],
		],
		input: {
			type: 'object',
			properties: { orgId: { type: 'number' }, userId: { type: 'number' } },
			required: ['orgId', 'userId'],
		},
		output: { $ref: 'GetOrganizationUserOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUsers.list': () => ({
		id: 'orgUsers.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/users',
		version: null,
		request: 'none',
		fields: [
			['orgId', 'path', 'orgId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['emails', 'query', 'emails'],
			['assignedOptionIds', 'query', 'assignedOptionIds', ','],
			['attributeQueryOperator', 'query', 'attributeQueryOperator'],
			['teamIds', 'query', 'teamIds', ','],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				take: {
					type: 'number',
					minimum: 1,
					maximum: 1000,
					description: 'The number of items to return',
				},
				skip: {
					type: 'number',
					minimum: 0,
					description: 'The number of items to skip',
				},
				emails: {
					type: 'array',
					items: { type: 'string' },
					description:
						'The email address or an array of email addresses to filter by',
				},
				assignedOptionIds: {
					type: 'array',
					minItems: 1,
					items: { type: 'string' },
					description:
						'Filter by assigned attribute option ids. ids must be separated by a comma.',
				},
				attributeQueryOperator: {
					type: 'string',
					enum: ['OR', 'AND', 'NONE'],
					description:
						'Query operator used to filter assigned options, AND by default.',
				},
				teamIds: {
					type: 'array',
					minItems: 1,
					items: { type: 'number' },
					description:
						'Filter by teamIds. Team ids must be separated by a comma.',
				},
			},
			required: ['orgId'],
		},
		output: { $ref: 'GetOrganizationUsersResponseDTO' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgUsers.update': () => ({
		id: 'orgUsers.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/users/{userId}',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
			['userId', 'path', 'userId'],
			['email', 'body', 'email'],
			['username', 'body', 'username'],
			['name', 'body', 'name'],
			['weekday', 'body', 'weekday'],
			['brandColor', 'body', 'brandColor'],
			['bio', 'body', 'bio'],
			['metadata', 'body', 'metadata'],
			['darkBrandColor', 'body', 'darkBrandColor'],
			['hideBranding', 'body', 'hideBranding'],
			['timeZone', 'body', 'timeZone'],
			['theme', 'body', 'theme'],
			['appTheme', 'body', 'appTheme'],
			['timeFormat', 'body', 'timeFormat'],
			['defaultScheduleId', 'body', 'defaultScheduleId'],
			['locale', 'body', 'locale'],
			['avatarUrl', 'body', 'avatarUrl'],
		],
		input: {
			type: 'object',
			properties: {
				orgId: { type: 'number' },
				userId: { type: 'number' },
				email: {
					type: 'string',
					format: 'email',
					description: 'User email address',
				},
				username: { type: 'string', description: 'Username' },
				name: {
					type: 'string',
					description: 'Full name of the user',
					minLength: 0,
					maxLength: 50,
				},
				weekday: { type: 'string', description: 'Preferred weekday' },
				brandColor: {
					type: 'string',
					description: 'Brand color in HEX format',
					pattern: '^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$',
				},
				bio: { type: 'string', description: 'Bio' },
				metadata: {
					type: 'object',
					description:
						'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
					additionalProperties: true,
				},
				darkBrandColor: {
					type: 'string',
					description: 'Dark brand color in HEX format',
					pattern: '^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$',
				},
				hideBranding: { type: 'boolean', description: 'Hide branding' },
				timeZone: { type: 'string', description: 'Time zone' },
				theme: { type: 'string', nullable: true, description: 'Theme' },
				appTheme: {
					type: 'string',
					nullable: true,
					description: 'Application theme',
				},
				timeFormat: { type: 'number', description: 'Time format' },
				defaultScheduleId: {
					type: 'number',
					description: 'Default schedule ID',
					minimum: 0,
				},
				locale: { type: 'string', nullable: true, description: 'Locale' },
				avatarUrl: { type: 'string', description: 'Avatar URL' },
			},
			required: ['orgId', 'userId'],
		},
		output: { $ref: 'GetOrganizationUserOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
};
