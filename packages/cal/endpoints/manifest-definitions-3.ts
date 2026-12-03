// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type { OpenApiSchema } from './manifest';
export const definitionData3: Record<string, () => OpenApiSchema> = {
	TeamEventTypeOutput_2026_06_12: () => ({
		type: 'object',
		required: [
			'id',
			'lengthInMinutes',
			'title',
			'slug',
			'description',
			'locations',
			'disableGuests',
			'recurrence',
			'metadata',
			'price',
			'currency',
			'lockTimeZoneToggleOnBookingPage',
			'forwardParamsSuccessRedirect',
			'successRedirectUrl',
			'isInstantEvent',
			'scheduleId',
			'hidden',
			'bookingRequiresAuthentication',
			'teamId',
			'bookingUrl',
			'hosts',
			'schedulingType',
			'team',
			'bookingFields',
			'crm',
		],
		properties: {
			id: { type: 'number' },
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
			locations: {
				type: 'array',
				items: {
					oneOf: [
						{ $ref: 'OutputAddressLocation_2024_06_14' },
						{ $ref: 'OutputLinkLocation_2024_06_14' },
						{ $ref: 'OutputIntegrationLocation_2024_06_14' },
						{ $ref: 'OutputPhoneLocation_2024_06_14' },
						{ $ref: 'OutputOrganizersDefaultAppLocation_2024_06_14' },
						{ $ref: 'OutputUnknownLocation_2024_06_14' },
					],
				},
			},
			disableGuests: { type: 'boolean' },
			slotInterval: { type: 'number', nullable: true },
			minimumBookingNotice: { type: 'number' },
			beforeEventBuffer: { type: 'number' },
			afterEventBuffer: { type: 'number' },
			recurrence: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'Recurrence_2024_06_14' }],
			},
			metadata: { type: 'object', readOnly: true },
			price: { type: 'number' },
			currency: { type: 'string' },
			lockTimeZoneToggleOnBookingPage: { type: 'boolean' },
			seatsPerTimeSlot: { type: 'number', nullable: true },
			forwardParamsSuccessRedirect: { type: 'boolean', nullable: true },
			successRedirectUrl: { type: 'string', nullable: true },
			isInstantEvent: { type: 'boolean' },
			seatsShowAvailabilityCount: { type: 'boolean', nullable: true },
			scheduleId: { type: 'number', nullable: true },
			bookingLimitsCount: {
				oneOf: [
					{ $ref: 'BaseBookingLimitsCount_2024_06_14' },
					{ $ref: 'Disabled_2024_06_14' },
				],
			},
			bookerActiveBookingsLimit: {
				$ref: 'BookerActiveBookingsLimitOutput_2024_06_14',
			},
			onlyShowFirstAvailableSlot: { type: 'boolean' },
			bookingLimitsDuration: {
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
				],
			},
			bookerLayouts: { $ref: 'BookerLayouts_2024_06_14' },
			confirmationPolicy: {
				oneOf: [
					{ $ref: 'BaseConfirmationPolicy_2024_06_14' },
					{ $ref: 'Disabled_2024_06_14' },
				],
			},
			bookingProposalCount: {
				type: 'number',
				nullable: true,
				description:
					'Maximum number of timeslots a proposal may include. The client chooses from 1 through this maximum. Null uses the default single-slot booking flow.',
			},
			requiresBookerEmailVerification: { type: 'boolean' },
			skipAttendeeEmailDeliverabilityCheck: {
				type: 'boolean',
				description:
					'When true, the MX deliverability check for attendee emails is skipped on booking. Format validation and watchlist still apply. Org-only (including platform orgs).',
			},
			emailSettings: {
				description:
					'Email settings for this event type. Personal event types require an accepted organization membership; team event types require an organization team. This does not include emails sent by custom email workflows.',
				allOf: [{ $ref: 'EmailSettings_2024_06_14' }],
			},
			hideCalendarNotes: { type: 'boolean' },
			color: { $ref: 'EventTypeColor_2024_06_14' },
			seats: { $ref: 'Seats_2024_06_14' },
			offsetStart: { type: 'number' },
			customName: { type: 'string' },
			destinationCalendar: { $ref: 'DestinationCalendar_2024_06_14' },
			useDestinationCalendarEmail: { type: 'boolean' },
			hideCalendarEventDetails: { type: 'boolean' },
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
				allOf: [{ $ref: 'DisableCancellingOutput_2024_06_14' }],
			},
			disableRescheduling: {
				description:
					'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
				allOf: [{ $ref: 'DisableReschedulingOutput_2024_06_14' }],
			},
			interfaceLanguage: {
				type: 'string',
				nullable: true,
				description: 'Set preferred language for the booking interface.',
			},
			weekStart: {
				type: 'string',
				nullable: true,
				description:
					"Day the booking page calendar starts the week on. Overrides the host's account setting for this event type only.",
			},
			allowReschedulingPastBookings: {
				type: 'boolean',
				description:
					'Enabling this option allows for past events to be rescheduled.',
			},
			allowReschedulingCancelledBookings: {
				type: 'boolean',
				nullable: true,
				description:
					'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
			},
			showOptimizedSlots: {
				type: 'boolean',
				nullable: true,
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
				nullable: true,
				description:
					'How private notes are delivered: as an additional host event or by sending separate host and guest invites.',
				allOf: [{ $ref: 'PrivateNoteMode' }],
			},
			privateNoteTemplate: {
				type: 'string',
				nullable: true,
				description:
					'Template for the private note content. Supports variables like {Attendee name}, {Link title}, {Event type title} (legacy), {Location}, {Host name}, {Event duration}, and custom booking field names.',
			},
			teamId: { type: 'number' },
			bookingUrl: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'Full URL to the booking page for this team event type. Null for managed team event types or when the team does not have a slug.',
			},
			ownerId: { type: 'number', nullable: true },
			parentEventTypeId: {
				type: 'number',
				nullable: true,
				description:
					'For managed event types, parent event type is the event type that this event type is based on',
			},
			hosts: { type: 'array', items: { $ref: 'TeamEventTypeResponseHost' } },
			assignAllTeamMembers: { type: 'boolean' },
			schedulingType: {
				type: 'string',
				nullable: true,
				enum: ['roundRobin', 'collective', 'managed'],
			},
			team: { $ref: 'EventTypeTeam' },
			rescheduleWithSameRoundRobinHost: {
				type: 'boolean',
				description:
					'Rescheduled events will be assigned to the same host as initially scheduled.',
			},
			allowRRHostChoiceOnReschedule: {
				type: 'boolean',
				description:
					'Let the person rescheduling choose between keeping the original host and letting round robin pick from the whole team.',
			},
			isRRWeightsEnabled: {
				type: 'boolean',
				description:
					"Only relevant for round robin event types. If true, bookings are distributed according to each host's `weight` instead of evenly.",
			},
			bookingFields: {
				type: 'array',
				description:
					"The event type's default, custom, and workflow-added booking fields.",
				items: {
					oneOf: [
						{
							oneOf: [
								{ $ref: 'SystemFullNameFieldOutput_2026_06_12' },
								{ $ref: 'SystemSplitNameFieldOutput_2026_06_12' },
							],
						},
						{ $ref: 'SystemEmailFieldOutput_2026_06_12' },
						{ $ref: 'SystemLocationFieldOutput_2026_06_12' },
						{ $ref: 'SystemTitleFieldOutput_2026_06_12' },
						{ $ref: 'SystemNotesFieldOutput_2026_06_12' },
						{ $ref: 'SystemGuestsFieldOutput_2026_06_12' },
						{ $ref: 'SystemRescheduleReasonFieldOutput_2026_06_12' },
						{ $ref: 'SystemAttendeePhoneFieldOutput_2026_06_12' },
						{ $ref: 'SystemSmsReminderFieldOutput_2026_06_12' },
						{ $ref: 'SystemAiAgentPhoneFieldOutput_2026_06_12' },
						{
							oneOf: [
								{ $ref: 'CustomEmailFieldOutput_2026_06_12' },
								{ $ref: 'CustomPhoneFieldOutput_2026_06_12' },
								{ $ref: 'CustomAddressFieldOutput_2026_06_12' },
								{ $ref: 'CustomShortTextFieldOutput_2026_06_12' },
								{ $ref: 'CustomNumberFieldOutput_2026_06_12' },
								{ $ref: 'CustomLongTextFieldOutput_2026_06_12' },
								{ $ref: 'CustomSelectFieldOutput_2026_06_12' },
								{ $ref: 'CustomMultiSelectFieldOutput_2026_06_12' },
								{ $ref: 'CustomMultiEmailFieldOutput_2026_06_12' },
								{ $ref: 'CustomCheckboxGroupFieldOutput_2026_06_12' },
								{ $ref: 'CustomRadioGroupFieldOutput_2026_06_12' },
								{ $ref: 'CustomCheckboxFieldOutput_2026_06_12' },
								{ $ref: 'CustomUrlFieldOutput_2026_06_12' },
							],
						},
						{ $ref: 'UnknownBookingFieldOutput_2026_06_12' },
					],
				},
			},
			crm: {
				description:
					'CRM app settings configured for this event type, mirroring the event type Apps tab toggles.',
				allOf: [{ $ref: 'CrmSettingsOutput_2026_06_12' }],
			},
		},
	}),
	TeamEventTypeResponseHost: () => ({
		type: 'object',
		required: ['userId', 'name', 'username'],
		properties: {
			userId: {
				type: 'number',
				description: 'Which user is the host of this event',
			},
			mandatory: {
				type: 'boolean',
				description:
					'Only relevant for round robin event types. If true then the user must attend the round robin event always (fixed host). This may be combined with `assignAllTeamMembers: true` on round robin event types — entries marked `mandatory: true` become fixed hosts while every other team member fills the round robin pool.',
			},
			priority: {
				type: 'string',
				enum: ['lowest', 'low', 'medium', 'high', 'highest'],
			},
			weight: {
				type: 'number',
				description:
					'Only relevant for round robin event types with `isRRWeightsEnabled: true`. Relative share of bookings this host receives - a host with weight 200 gets twice as many bookings as a host with weight 100. Defaults to 100.',
				minimum: 0,
			},
			scheduleId: {
				type: 'number',
				nullable: true,
				description:
					"ID of the host's schedule used for this event type, or `null` when the host uses their default schedule. Returned for round robin and collective event types. While the event type has its own `scheduleId`, that schedule applies to every host instead.",
			},
			userUuid: {
				type: 'string',
				format: 'uuid',
				description: 'The UUID of the host user',
			},
			name: { type: 'string' },
			username: { type: 'string' },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	TeamLinkOutput: () => ({
		type: 'object',
		required: [
			'lengthInMinutes',
			'title',
			'slug',
			'description',
			'locations',
			'disableGuests',
			'recurrence',
			'metadata',
			'price',
			'currency',
			'lockTimeZoneToggleOnBookingPage',
			'forwardParamsSuccessRedirect',
			'successRedirectUrl',
			'isInstantEvent',
			'scheduleId',
			'hidden',
			'bookingRequiresAuthentication',
			'teamId',
			'bookingUrl',
			'hosts',
			'schedulingType',
			'team',
			'bookingFields',
			'crm',
			'uuid',
			'parentLinkUid',
		],
		properties: {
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
			locations: {
				type: 'array',
				items: {
					oneOf: [
						{ $ref: 'OutputAddressLocation_2024_06_14' },
						{ $ref: 'OutputLinkLocation_2024_06_14' },
						{ $ref: 'OutputIntegrationLocation_2024_06_14' },
						{ $ref: 'OutputPhoneLocation_2024_06_14' },
						{ $ref: 'OutputOrganizersDefaultAppLocation_2024_06_14' },
						{ $ref: 'OutputUnknownLocation_2024_06_14' },
					],
				},
			},
			disableGuests: { type: 'boolean' },
			slotInterval: { type: 'number', nullable: true },
			minimumBookingNotice: { type: 'number' },
			beforeEventBuffer: { type: 'number' },
			afterEventBuffer: { type: 'number' },
			recurrence: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'Recurrence_2024_06_14' }],
			},
			metadata: { type: 'object', readOnly: true },
			price: { type: 'number' },
			currency: { type: 'string' },
			lockTimeZoneToggleOnBookingPage: { type: 'boolean' },
			seatsPerTimeSlot: { type: 'number', nullable: true },
			forwardParamsSuccessRedirect: { type: 'boolean', nullable: true },
			successRedirectUrl: { type: 'string', nullable: true },
			isInstantEvent: { type: 'boolean' },
			seatsShowAvailabilityCount: { type: 'boolean', nullable: true },
			scheduleId: { type: 'number', nullable: true },
			bookingLimitsCount: {
				oneOf: [
					{ $ref: 'BaseBookingLimitsCount_2024_06_14' },
					{ $ref: 'Disabled_2024_06_14' },
				],
			},
			bookerActiveBookingsLimit: {
				$ref: 'BookerActiveBookingsLimitOutput_2024_06_14',
			},
			onlyShowFirstAvailableSlot: { type: 'boolean' },
			bookingLimitsDuration: {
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
				],
			},
			bookerLayouts: { $ref: 'BookerLayouts_2024_06_14' },
			confirmationPolicy: {
				oneOf: [
					{ $ref: 'BaseConfirmationPolicy_2024_06_14' },
					{ $ref: 'Disabled_2024_06_14' },
				],
			},
			bookingProposalCount: {
				type: 'number',
				nullable: true,
				description:
					'Maximum number of timeslots a proposal may include. The client chooses from 1 through this maximum. Null uses the default single-slot booking flow.',
			},
			requiresBookerEmailVerification: { type: 'boolean' },
			skipAttendeeEmailDeliverabilityCheck: {
				type: 'boolean',
				description:
					'When true, the MX deliverability check for attendee emails is skipped on booking. Format validation and watchlist still apply. Org-only (including platform orgs).',
			},
			emailSettings: {
				description:
					'Email settings for this event type. Personal event types require an accepted organization membership; team event types require an organization team. This does not include emails sent by custom email workflows.',
				allOf: [{ $ref: 'EmailSettings_2024_06_14' }],
			},
			hideCalendarNotes: { type: 'boolean' },
			color: { $ref: 'EventTypeColor_2024_06_14' },
			seats: { $ref: 'Seats_2024_06_14' },
			offsetStart: { type: 'number' },
			customName: { type: 'string' },
			destinationCalendar: { $ref: 'DestinationCalendar_2024_06_14' },
			useDestinationCalendarEmail: { type: 'boolean' },
			hideCalendarEventDetails: { type: 'boolean' },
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
				allOf: [{ $ref: 'DisableCancellingOutput_2024_06_14' }],
			},
			disableRescheduling: {
				description:
					'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
				allOf: [{ $ref: 'DisableReschedulingOutput_2024_06_14' }],
			},
			interfaceLanguage: {
				type: 'string',
				nullable: true,
				description: 'Set preferred language for the booking interface.',
			},
			weekStart: {
				type: 'string',
				nullable: true,
				description:
					"Day the booking page calendar starts the week on. Overrides the host's account setting for this event type only.",
			},
			allowReschedulingPastBookings: {
				type: 'boolean',
				description:
					'Enabling this option allows for past events to be rescheduled.',
			},
			allowReschedulingCancelledBookings: {
				type: 'boolean',
				nullable: true,
				description:
					'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
			},
			showOptimizedSlots: {
				type: 'boolean',
				nullable: true,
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
				nullable: true,
				description:
					'How private notes are delivered: as an additional host event or by sending separate host and guest invites.',
				allOf: [{ $ref: 'PrivateNoteMode' }],
			},
			privateNoteTemplate: {
				type: 'string',
				nullable: true,
				description:
					'Template for the private note content. Supports variables like {Attendee name}, {Link title}, {Event type title} (legacy), {Location}, {Host name}, {Event duration}, and custom booking field names.',
			},
			teamId: { type: 'number' },
			bookingUrl: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'Full URL to the booking page for this team event type. Null for managed team event types or when the team does not have a slug.',
			},
			ownerId: { type: 'number', nullable: true },
			hosts: { type: 'array', items: { $ref: 'TeamEventTypeResponseHost' } },
			assignAllTeamMembers: { type: 'boolean' },
			schedulingType: {
				type: 'string',
				nullable: true,
				enum: ['roundRobin', 'collective', 'managed'],
			},
			team: { $ref: 'EventTypeTeam' },
			rescheduleWithSameRoundRobinHost: {
				type: 'boolean',
				description:
					'Rescheduled events will be assigned to the same host as initially scheduled.',
			},
			allowRRHostChoiceOnReschedule: {
				type: 'boolean',
				description:
					'Let the person rescheduling choose between keeping the original host and letting round robin pick from the whole team.',
			},
			isRRWeightsEnabled: {
				type: 'boolean',
				description:
					"Only relevant for round robin event types. If true, bookings are distributed according to each host's `weight` instead of evenly.",
			},
			bookingFields: {
				type: 'array',
				description:
					"The event type's default, custom, and workflow-added booking fields.",
				items: {
					oneOf: [
						{
							oneOf: [
								{ $ref: 'SystemFullNameFieldOutput_2026_06_12' },
								{ $ref: 'SystemSplitNameFieldOutput_2026_06_12' },
							],
						},
						{ $ref: 'SystemEmailFieldOutput_2026_06_12' },
						{ $ref: 'SystemLocationFieldOutput_2026_06_12' },
						{ $ref: 'SystemTitleFieldOutput_2026_06_12' },
						{ $ref: 'SystemNotesFieldOutput_2026_06_12' },
						{ $ref: 'SystemGuestsFieldOutput_2026_06_12' },
						{ $ref: 'SystemRescheduleReasonFieldOutput_2026_06_12' },
						{ $ref: 'SystemAttendeePhoneFieldOutput_2026_06_12' },
						{ $ref: 'SystemSmsReminderFieldOutput_2026_06_12' },
						{ $ref: 'SystemAiAgentPhoneFieldOutput_2026_06_12' },
						{
							oneOf: [
								{ $ref: 'CustomEmailFieldOutput_2026_06_12' },
								{ $ref: 'CustomPhoneFieldOutput_2026_06_12' },
								{ $ref: 'CustomAddressFieldOutput_2026_06_12' },
								{ $ref: 'CustomShortTextFieldOutput_2026_06_12' },
								{ $ref: 'CustomNumberFieldOutput_2026_06_12' },
								{ $ref: 'CustomLongTextFieldOutput_2026_06_12' },
								{ $ref: 'CustomSelectFieldOutput_2026_06_12' },
								{ $ref: 'CustomMultiSelectFieldOutput_2026_06_12' },
								{ $ref: 'CustomMultiEmailFieldOutput_2026_06_12' },
								{ $ref: 'CustomCheckboxGroupFieldOutput_2026_06_12' },
								{ $ref: 'CustomRadioGroupFieldOutput_2026_06_12' },
								{ $ref: 'CustomCheckboxFieldOutput_2026_06_12' },
								{ $ref: 'CustomUrlFieldOutput_2026_06_12' },
							],
						},
						{ $ref: 'UnknownBookingFieldOutput_2026_06_12' },
					],
				},
			},
			crm: {
				description:
					'CRM app settings configured for this event type, mirroring the event type Apps tab toggles.',
				allOf: [{ $ref: 'CrmSettingsOutput_2026_06_12' }],
			},
			uuid: { type: 'string', format: 'uuid' },
			parentLinkUid: {
				type: 'string',
				format: 'uuid',
				nullable: true,
				description:
					'The uuid of the managed parent link this link was created from.',
			},
		},
	}),
	TeamMembershipChangeOutput: () => ({
		type: 'object',
		required: ['id', 'runId', 'teamName', 'outcome', 'createdAt'],
		properties: {
			id: {
				type: 'string',
				description: 'Unique identifier of the membership change',
			},
			runId: { type: 'string', description: 'ID of the parent sync run' },
			teamId: {
				type: 'number',
				nullable: true,
				description: 'Cal.com team ID affected by this change',
			},
			teamName: { type: 'string', description: 'Name of the team' },
			teamSlug: {
				type: 'string',
				nullable: true,
				description: 'Slug of the team',
			},
			outcome: {
				type: 'string',
				description: 'Outcome of the change (e.g. ADDED, REMOVED, NO_CHANGE)',
			},
			createdAt: {
				type: 'string',
				description: 'When this membership change was recorded',
			},
		},
	}),
	TeamMembershipOutput: () => ({
		type: 'object',
		required: ['id', 'userId', 'teamId', 'accepted', 'role', 'user'],
		properties: {
			id: { type: 'number' },
			userId: { type: 'number' },
			teamId: { type: 'number' },
			accepted: { type: 'boolean' },
			role: { type: 'string', enum: ['MEMBER', 'OWNER', 'ADMIN'] },
			disableImpersonation: { type: 'boolean' },
			user: { $ref: 'MembershipUserOutputDto' },
		},
	}),
	TeamOutputDto: () => ({
		type: 'object',
		required: ['id', 'name', 'isOrganization'],
		properties: {
			id: { type: 'number' },
			parentId: { type: 'number' },
			name: { type: 'string', minLength: 1 },
			slug: { type: 'string' },
			logoUrl: { type: 'string', format: 'uri' },
			calVideoLogo: { type: 'string', format: 'uri' },
			appLogo: { type: 'string', format: 'uri' },
			appIconLogo: { type: 'string', format: 'uri' },
			bio: { type: 'string' },
			hideBranding: { type: 'boolean' },
			isOrganization: { type: 'boolean' },
			isPrivate: { type: 'boolean' },
			hideBookATeamMember: { type: 'boolean' },
			metadata: { type: 'object', additionalProperties: true },
			theme: { type: 'string' },
			brandColor: { type: 'string' },
			darkBrandColor: { type: 'string' },
			bannerUrl: { type: 'string', format: 'uri' },
			timeFormat: { type: 'number' },
			timeZone: { type: 'string' },
			weekStart: { type: 'string' },
		},
	}),
	TeamRoleOutput: () => ({
		type: 'object',
		required: ['id', 'name', 'type', 'permissions', 'createdAt', 'updatedAt'],
		properties: {
			id: { type: 'string', description: 'Unique identifier for the role' },
			name: { type: 'string', description: 'Name of the role' },
			color: {
				type: 'string',
				nullable: true,
				description: 'Color for the role (hex code)',
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Description of the role',
			},
			teamId: {
				type: 'number',
				nullable: true,
				description: 'Team ID this role belongs to',
			},
			type: {
				type: 'string',
				description: 'Type of role',
				enum: ['SYSTEM', 'CUSTOM'],
			},
			permissions: {
				type: 'array',
				description:
					"Permissions assigned to this role in 'resource.action' format.",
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
			createdAt: { type: 'string', description: 'When the role was created' },
			updatedAt: {
				type: 'string',
				description: 'When the role was last updated',
			},
		},
	}),
	TeamRoutingFormHistoryActorOutput: () => ({
		type: 'object',
		required: ['name'],
		properties: {
			name: {
				type: 'string',
				nullable: true,
				description:
					'Display name of who made the change; null when they have no name',
			},
		},
	}),
	TeamRoutingFormHistoryEntryOutput: () => ({
		type: 'object',
		required: ['id', 'timestamp', 'actor', 'changes'],
		properties: {
			id: { type: 'string' },
			timestamp: { type: 'string', format: 'date-time' },
			actor: { $ref: 'TeamRoutingFormHistoryActorOutput' },
			changes: {
				type: 'array',
				description:
					"What changed. Every change has `field`, `label` and `type`: `scalar` adds `previousValue` and `newValue` (user ids for `sendUpdatesTo`); `list` (questions, routes) adds `added`, `removed` and `updated`; `object` nests more `changes`; `raqbTree` (route conditions) adds a `tree`; `created` and `deleted` mark the form's creation and deletion.",
				items: { type: 'object', additionalProperties: true },
			},
		},
	}),
	TeamRoutingFormHistoryPaginationOutput: () => ({
		type: 'object',
		required: ['nextCursor', 'hasMore'],
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Pass as `cursor` to fetch older entries; null when there are none',
			},
			hasMore: { type: 'boolean' },
		},
	}),
	TeamRoutingFormOutput: () => ({
		type: 'object',
		required: [
			'id',
			'name',
			'description',
			'disabled',
			'teamId',
			'updatedAt',
			'questions',
			'routes',
			'summary',
		],
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
			disabled: { type: 'boolean' },
			teamId: { type: 'number' },
			updatedAt: {
				type: 'string',
				format: 'date-time',
				description:
					'Last modification time; required to apply route and question edits so concurrent changes are detected',
			},
			questions: {
				type: 'array',
				items: { $ref: 'TeamRoutingFormQuestionOutput' },
			},
			routes: {
				type: 'array',
				description: 'Routes in evaluation order',
				items: { $ref: 'TeamRoutingFormRouteOutput' },
			},
			summary: {
				type: 'array',
				description:
					"Human-readable overview of the form's questions and routing",
				items: { type: 'string' },
			},
		},
	}),
	TeamRoutingFormQuestionOptionOutput: () => ({
		type: 'object',
		required: ['id', 'label'],
		properties: {
			id: { type: 'string', nullable: true },
			label: { type: 'string' },
		},
	}),
	TeamRoutingFormQuestionOutput: () => ({
		type: 'object',
		required: [
			'id',
			'label',
			'identifier',
			'type',
			'required',
			'hidden',
			'options',
		],
		properties: {
			id: { type: 'string' },
			label: { type: 'string' },
			identifier: {
				type: 'string',
				description:
					'The key used to answer this question in a routing form response',
			},
			type: { type: 'string' },
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					'Not shown to the booker; the answer comes from a URL parameter named after the identifier',
			},
			options: {
				type: 'array',
				items: { $ref: 'TeamRoutingFormQuestionOptionOutput' },
			},
		},
	}),
	TeamRoutingFormRouteActionOutput: () => ({
		type: 'object',
		required: ['type', 'value', 'eventTypeId'],
		properties: {
			type: {
				type: 'string',
				description:
					'For eventTypeRedirectUrl, value is the `team-slug/event-slug` path of the routed-to event type',
				enum: [
					'customPageMessage',
					'externalRedirectUrl',
					'eventTypeRedirectUrl',
				],
			},
			value: { type: 'string' },
			eventTypeId: { type: 'number', nullable: true },
		},
	}),
	TeamRoutingFormRouteOutput: () => ({
		type: 'object',
		required: ['id', 'name', 'kind', 'action', 'conditions'],
		properties: {
			id: { type: 'string' },
			name: { type: 'string', nullable: true },
			kind: { type: 'string', enum: ['route', 'router', 'fallback'] },
			action: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'TeamRoutingFormRouteActionOutput' }],
			},
			conditions: {
				type: 'string',
				nullable: true,
				description:
					'Human-readable description of the conditions a submission must match',
			},
		},
	}),
	TeamVerifiedEmailOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamVerifiedEmailOutputData' },
		},
	}),
	TeamVerifiedEmailOutputData: () => ({
		type: 'object',
		required: ['id', 'email', 'teamId'],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier for the verified email.',
			},
			email: {
				type: 'string',
				format: 'email',
				description: 'The verified email address.',
			},
			teamId: {
				type: 'number',
				description: 'The ID of the associated team, if applicable.',
			},
			userId: {
				type: 'number',
				nullable: true,
				description: 'The ID of the associated user, if applicable.',
			},
		},
	}),
	TeamVerifiedEmailsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'TeamVerifiedEmailOutputData' } },
		},
	}),
	TeamVerifiedPhoneOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamVerifiedPhoneOutputData' },
		},
	}),
	TeamVerifiedPhoneOutputData: () => ({
		type: 'object',
		required: ['id', 'phoneNumber', 'teamId'],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier for the verified email.',
			},
			phoneNumber: {
				type: 'string',
				format: 'phone',
				description: 'The verified phone number.',
			},
			userId: {
				type: 'number',
				nullable: true,
				description: 'The ID of the associated user, if applicable.',
			},
			teamId: {
				type: 'number',
				description: 'The ID of the associated team, if applicable.',
			},
		},
	}),
	TeamVerifiedPhonesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'TeamVerifiedPhoneOutputData' } },
		},
	}),
	TeamWebhookOutputDto: () => ({
		type: 'object',
		required: [
			'payloadTemplate',
			'triggers',
			'version',
			'teamId',
			'id',
			'subscriberUrl',
			'active',
		],
		properties: {
			payloadTemplate: {
				type: 'string',
				description:
					'The template of the payload that will be sent to the subscriberUrl, check cal.com/help/webhooks for more information',
			},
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
			customHeaders: {
				type: 'array',
				description:
					'Static headers sent on every delivery. Values are always redacted as `"***"`.',
				items: { $ref: 'WebhookCustomHeaderOutputDto' },
			},
			time: {
				type: 'number',
				description:
					'How long after the booking start time the no-show triggers are evaluated',
			},
			timeUnit: {
				type: 'string',
				description: 'The unit of the no-show time value',
				enum: ['DAY', 'HOUR', 'MINUTE'],
			},
			version: {
				type: 'string',
				description:
					"The payload format version of the webhook. Version 2026-07-27 adds generated ICS calendar content (`attendeeIcsContent`, `organizerIcsContent`) to BOOKING_CREATED, BOOKING_RESCHEDULED, BOOKING_CANCELLED, BOOKING_SEAT_ACCEPTED, and BOOKING_PAID (when the payment accepted the booking) payloads. Every version's builder-produced payload carries a `payload.platformOAuthClientId` field naming the owning platform OAuth client (`null` for non-platform events; for the flat-delivered MEETING_STARTED/MEETING_ENDED bodies the field appears at the top level of the body). Zapier deliveries, custom payload templates that do not reference the field, the `AFTER_HOSTS_CAL_VIDEO_NO_SHOW` / `AFTER_GUESTS_CAL_VIDEO_NO_SHOW` bodies (delivered verbatim from the fire-time blob, never built) and the legacy `FORM_SUBMITTED_NO_EVENT` fallback delivery omit it.",
				enum: ['2021-10-20', '2026-07-27'],
			},
			teamId: { type: 'number' },
			id: {
				description: 'Webhook id.',
				anyOf: [{ type: 'string' }, { type: 'number' }],
			},
			subscriberUrl: { type: 'string' },
			active: { type: 'boolean' },
			secret: { type: 'string' },
		},
	}),
	TeamWebhookOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamWebhookOutputDto' },
		},
	}),
	TeamWebhooksOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'TeamWebhookOutputDto' } },
		},
	}),
	TextAttribute: () => ({
		type: 'object',
		required: ['id', 'name', 'type', 'option', 'optionId'],
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			type: { type: 'string' },
			option: { type: 'string' },
			optionId: { type: 'string' },
		},
	}),
	TextWorkflowMessageDto: () => ({
		type: 'object',
		required: ['subject', 'text'],
		properties: {
			subject: { type: 'string', description: 'Subject of the message' },
			text: {
				type: 'string',
				description: 'Text content of the message (used for SMS)',
			},
		},
	}),
	TextWorkflowMessageDto_2026_09_22: () => ({
		type: 'object',
		required: ['subject', 'text'],
		properties: {
			subject: { type: 'string', description: 'Subject of the message' },
			text: {
				type: 'string',
				description: 'Text content of the message (used for SMS)',
			},
		},
	}),
	TimeBasedPrivateLinkOutput: () => ({
		type: 'object',
		required: ['linkId', 'eventTypeId', 'isExpired', 'bookingUrl', 'expiresAt'],
		properties: {
			linkId: { type: 'string', description: 'The private link ID' },
			eventTypeId: {
				type: 'number',
				description: 'Event type ID this link belongs to',
			},
			isExpired: {
				type: 'boolean',
				description: 'Whether the link is currently expired',
			},
			bookingUrl: {
				type: 'string',
				format: 'uri',
				description:
					'Full booking URL for this private link (deprecated endpoints return hash-only URL without event slug)',
			},
			expiresAt: {
				type: 'string',
				format: 'date-time',
				description: 'Expiration date for this time-based link',
			},
		},
	}),
	TimezoneOutput: () => ({
		type: 'object',
		required: ['city', 'timezone'],
		properties: {
			city: {
				type: 'string',
				description:
					'Name to show the user: a city, or the name of a timezone when the search matched a timezone rather than a city.',
			},
			timezone: {
				type: 'string',
				nullable: true,
				description:
					'IANA timezone identifier — the value to store and to send back to Cal.com. `null` for the handful of cities the upstream dataset has no timezone for; those cannot be selected, and a `search` never returns one.',
			},
			country: {
				type: 'string',
				description:
					'Country of a city search result. Absent for timezone names and the unfiltered list.',
			},
			region: {
				type: 'string',
				description:
					'State or province of a city search result, when known. Absent for timezone names and the unfiltered list.',
			},
			pop: {
				type: 'number',
				description:
					'Population of the city. Absent when the entry is a timezone rather than a city.',
			},
		},
	}),
	UnassignOptionUserOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'AssignOptionUserOutputData' },
		},
	}),
	UndoCheckInOutcomeOutputDto: () => ({
		type: 'object',
		required: ['kind'],
		properties: {
			kind: { type: 'string', enum: ['undone', 'not_checked_in'] },
			registration: { $ref: 'RegistrationOutputDto' },
		},
	}),
	UndoCheckInOutcomeOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'UndoCheckInOutcomeOutputDto' },
		},
	}),
	UnifiedCalendarEventOutput: () => ({
		type: 'object',
		required: ['start', 'end', 'id', 'title', 'source'],
		properties: {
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
			id: {
				type: 'string',
				description: 'Unique identifier of the calendar event',
			},
			title: { type: 'string', description: 'Title of the calendar event' },
			description: {
				type: 'string',
				nullable: true,
				description: 'Detailed description of the calendar event',
			},
			locations: {
				type: 'array',
				nullable: true,
				description:
					'Conference locations with entry points (video, phone, sip, more)',
				items: {
					oneOf: [
						{ $ref: 'CalendarEventVideoLocation' },
						{ $ref: 'CalendarEventPhoneLocation' },
						{ $ref: 'CalendarEventSipLocation' },
						{ $ref: 'CalendarEventMoreLocation' },
					],
				},
			},
			attendees: {
				type: 'array',
				nullable: true,
				description: 'List of attendees with their response status',
				items: { $ref: 'CalendarEventAttendee' },
			},
			status: {
				nullable: true,
				description:
					'Status of the event (accepted, pending, declined, cancelled)',
				allOf: [{ $ref: 'CalendarEventStatus' }],
			},
			hosts: {
				type: 'array',
				nullable: true,
				description: 'Information about the event hosts (organizers)',
				items: { $ref: 'CalendarEventHost' },
			},
			calendarEventOwner: {
				type: 'object',
				nullable: true,
				description:
					'The calendar account that owns this event. This is the primary calendar where the event is stored and cannot be modified without appropriate permissions. Changing this would require moving the event to a different calendar',
				allOf: [{ $ref: 'calendarEventOwner' }],
			},
			source: {
				description:
					'Calendar integration source (e.g., Google Calendar, Office 365, Apple Calendar). Currently only Google Calendar is supported.',
				allOf: [{ $ref: 'CalendarSource' }],
			},
		},
	}),
	UnknownBookingFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['field', 'slug', 'bookingField'],
		properties: {
			field: { type: 'string', enum: ['unknown'] },
			slug: { type: 'string', enum: ['unknown'] },
			bookingField: {
				type: 'string',
				description:
					'Raw booking-field data that this API version does not recognize.',
			},
		},
	}),
	UpdateAttributeOptionOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OptionOutput' },
		},
	}),
	UpdateBookingInputAttendeeAddressLocation_2024_08_13: () => ({
		type: 'object',
		required: ['type', 'address'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `attendeeAddress`',
				enum: ['attendeeAddress'],
			},
			address: { type: 'string', minLength: 1 },
		},
	}),
	UpdateBookingInputAttendeeDefinedLocation_2024_08_13: () => ({
		type: 'object',
		required: ['type', 'location'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `attendeeDefined`',
				enum: ['attendeeDefined'],
			},
			location: { type: 'string', minLength: 1 },
		},
	}),
	UpdateBookingInputAttendeePhoneLocation_2024_08_13: () => ({
		type: 'object',
		required: ['type', 'phone'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `attendeePhone`',
				enum: ['attendeePhone'],
			},
			phone: { type: 'string' },
		},
	}),
	UpdateBookingInputIntegrationLocation_2024_08_13: () => ({
		type: 'object',
		required: ['type', 'integration'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `integration`',
				enum: ['integration'],
			},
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
		},
	}),
	UpdateBookingInputLinkLocation_2024_08_13: () => ({
		type: 'object',
		required: ['type', 'link'],
		properties: {
			type: {
				type: 'string',
				description:
					'only allowed value for type is `link` - it refers to link defined by the organizer.',
				enum: ['link'],
			},
			link: { type: 'string', format: 'uri' },
		},
	}),
	UpdateBookingInputPhoneLocation_2024_08_13: () => ({
		type: 'object',
		required: ['type', 'phone'],
		properties: {
			type: {
				type: 'string',
				description:
					'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
				enum: ['phone'],
			},
			phone: { type: 'string' },
		},
	}),
	UpdateBookingLimitsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'BookingLimitsOutput' },
		},
	}),
	UpdateBookingLocationOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				description:
					'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
				oneOf: [
					{ $ref: 'BookingOutput_2024_08_13' },
					{ $ref: 'RecurringBookingOutput_2024_08_13' },
					{
						type: 'array',
						items: { $ref: 'RecurringBookingOutput_2024_08_13' },
					},
					{ $ref: 'GetSeatedBookingOutput_2024_08_13' },
					{ $ref: 'GetRecurringSeatedBookingOutput_2024_08_13' },
					{
						type: 'array',
						items: { $ref: 'GetRecurringSeatedBookingOutput_2024_08_13' },
					},
				],
			},
		},
	}),
	UpdateCalendarEventAttendee: () => ({
		type: 'object',
		properties: {
			email: { type: 'string', description: 'Email address of the attendee' },
			name: { type: 'string', description: 'Display name of the attendee' },
			responseStatus: {
				nullable: true,
				description: 'Response status of the attendee',
				allOf: [{ $ref: 'CalendarEventResponseStatus' }],
			},
			self: {
				type: 'boolean',
				nullable: true,
				description: 'Indicates if this attendee is the current user',
			},
			optional: {
				type: 'boolean',
				nullable: true,
				description: "Indicates if this attendee's attendance is optional",
			},
			host: {
				type: 'boolean',
				nullable: true,
				description: 'Indicates if this attendee is the host',
			},
		},
	}),
	UpdateContactOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'UpdatedContactOutput' },
		},
	}),
	UpdateDelayWorkflowStepDto: () => ({
		type: 'object',
		required: ['action', 'id'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks an existing delay step. Delays can only be created or edited in the Cal.com app. When updating steps, include this step as { action: "delay", id } using the id returned by GET so the wait is preserved. Its position is fixed, so it takes no stepNumber: an update that moves another step to the other side of it, or reuses the stepNumber GET returned for it, is rejected.',
				enum: ['delay'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the existing delay step. A delay step cannot be created through the API, so the id is required.',
			},
		},
	}),
	UpdateDelayWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: ['action', 'id'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks an existing delay step. Delays can only be created or edited in the Cal.com app. When updating steps, include this step as { action: "delay", id } using the id returned by GET so the wait is preserved. Its position is fixed, so it takes no stepNumber: an update that moves another step to the other side of it, or reuses the stepNumber GET returned for it, is rejected.',
				enum: ['delay'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the existing delay step. A delay step cannot be created through the API, so the id is required.',
			},
		},
	}),
	UpdateDelegationCredentialOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				oneOf: [
					{ $ref: 'GoogleDelegationCredentialOutput' },
					{ $ref: 'MicrosoftDelegationCredentialOutput' },
				],
			},
		},
	}),
	UpdateEmailAddressWorkflowStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedEmailId',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to a specific email address',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			verifiedEmailId: {
				type: 'number',
				description:
					'Email address if recipient is EMAIL, required for action EMAIL_ADDRESS',
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdateEmailAddressWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedEmailId',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to a specific email address',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			verifiedEmailId: {
				type: 'number',
				description:
					'Email address if recipient is EMAIL, required for action EMAIL_ADDRESS',
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto_2026_09_22' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdateEmailAttendeeWorkflowStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to the attendees of the event',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			skipNoShowAttendees: {
				type: 'boolean',
				description:
					'Whether an after-event rating email should skip attendees currently marked as no-show. It has no effect for other workflow triggers or templates.',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdateEmailAttendeeWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to the attendees of the event',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			skipNoShowAttendees: {
				type: 'boolean',
				description:
					'Whether an after-event rating email should skip attendees currently marked as no-show. It has no effect for other workflow triggers or templates.',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto_2026_09_22' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdateEmailHostWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to the host of the event',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto_2026_09_22' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdateEventAddressLocationInput: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			label: {
				type: 'string',
				nullable: true,
				description: 'Name shown for this location. Pass null to remove it.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price for this location, in the currency's smallest unit. Pass null to make it free.",
				minimum: 1,
			},
			currency: {
				type: 'string',
				description:
					'Cal Pay currency code. Required with `price` when the location has no currency yet.',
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
				nullable: true,
				description:
					'Seats at this location. Pass null for unlimited. All locations together can have at most 100000 seats.',
				minimum: 1,
				maximum: 100000,
			},
			type: {
				type: 'string',
				description: "The location's type. It can't change.",
				enum: ['address'],
			},
			address: { type: 'string', minLength: 1 },
		},
	}),
	UpdateEventCoordinatesOutputResponseDto: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	UpdateEventIntegrationLocationInput: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			label: {
				type: 'string',
				nullable: true,
				description: 'Name shown for this location. Pass null to remove it.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price for this location, in the currency's smallest unit. Pass null to make it free.",
				minimum: 1,
			},
			currency: {
				type: 'string',
				description:
					'Cal Pay currency code. Required with `price` when the location has no currency yet.',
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
				nullable: true,
				description:
					'Seats at this location. Pass null for unlimited. All locations together can have at most 100000 seats.',
				minimum: 1,
				maximum: 100000,
			},
			type: {
				type: 'string',
				description: "The location's type. It can't change.",
				enum: ['integration'],
			},
			integration: {
				type: 'string',
				description:
					'Switching the integration drops the stored `credentialId` unless a new one is sent.',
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
	}),
	UpdateEventLinkLocationInput: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			label: {
				type: 'string',
				nullable: true,
				description: 'Name shown for this location. Pass null to remove it.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price for this location, in the currency's smallest unit. Pass null to make it free.",
				minimum: 1,
			},
			currency: {
				type: 'string',
				description:
					'Cal Pay currency code. Required with `price` when the location has no currency yet.',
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
				nullable: true,
				description:
					'Seats at this location. Pass null for unlimited. All locations together can have at most 100000 seats.',
				minimum: 1,
				maximum: 100000,
			},
			type: {
				type: 'string',
				description: "The location's type. It can't change.",
				enum: ['link'],
			},
			link: { type: 'string', format: 'uri' },
		},
	}),
	UpdateEventOrganizersDefaultAppLocationInput: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			label: {
				type: 'string',
				nullable: true,
				description: 'Name shown for this location. Pass null to remove it.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price for this location, in the currency's smallest unit. Pass null to make it free.",
				minimum: 1,
			},
			currency: {
				type: 'string',
				description:
					'Cal Pay currency code. Required with `price` when the location has no currency yet.',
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
				nullable: true,
				description:
					'Seats at this location. Pass null for unlimited. All locations together can have at most 100000 seats.',
				minimum: 1,
				maximum: 100000,
			},
			type: {
				type: 'string',
				description: "The location's type. It can't change.",
				enum: ['organizersDefaultApp'],
			},
		},
	}),
	UpdateEventTypeOutput_2026_06_12: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EventTypeOutput_2026_06_12' },
		},
	}),
	UpdateFieldOperationInput: () => ({
		type: 'object',
		required: ['type', 'fieldId', 'field'],
		properties: {
			type: { type: 'string', enum: ['update'] },
			fieldId: {
				type: 'string',
				description: 'The question id from get_routing_form',
			},
			field: {
				description: 'Only the properties to change',
				allOf: [{ $ref: 'RoutingFormFieldUpdateInput' }],
			},
		},
	}),
	UpdateFilterWorkflowStepDto: () => ({
		type: 'object',
		required: ['action', 'id'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks the step that gates everything after it on a set of conditions. Those conditions can only be edited in the Cal.com app. When updating steps, include this step as { action: "filter", id } using the id returned by GET so the gate is preserved. Its position relative to the steps it gates is fixed, so it takes no stepNumber.',
				enum: ['filter'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the existing filter step. A filter step cannot be created through the API, so the id is required.',
			},
		},
	}),
	UpdateFilterWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: ['action'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks the step that gates everything after it on a set of conditions. Its position relative to the steps it gates is fixed, so it takes no stepNumber. Send `conditions` to author the gate and omit this step to delete it.',
				enum: ['filter'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of an existing filter step, from GET. Omit it to create the gate.',
			},
			gatedPathId: {
				type: 'string',
				format: 'uuid',
				description:
					'Id of the path this filter gates, so steps can name it as their pathId. Generated when omitted; send the gatedPathId from GET to keep the steps already behind this gate.',
			},
			matches: {
				type: 'string',
				description:
					'all: every condition matches; any: at least one matches; none: no conditions match; not_all: at least one condition does not match.',
				enum: ['all', 'any', 'none', 'not_all'],
			},
			conditions: {
				type: 'array',
				description:
					'The conditions every following step is gated on. Omit to leave the persisted conditions untouched; send an empty list for a gate that passes everything.',
				items: { $ref: 'WorkflowPathConditionInputDto_2026_09_22' },
			},
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					'Id of the conditional path this filter itself sits inside. Omit it for a filter at the top level.',
			},
		},
	}),
	UpdateInputAddressLocation_2024_08_13: () => ({
		type: 'object',
		required: ['type', 'address'],
		properties: {
			type: {
				type: 'string',
				description:
					'only allowed value for type is `address` - it refers to address defined by the organizer.',
				enum: ['address'],
			},
			address: { type: 'string', minLength: 1 },
		},
	}),
	UpdateLeadEnrichmentWorkflowStepDto: () => ({
		type: 'object',
		required: ['action', 'id'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks the step that looks the attendee or form submitter up with the lead enrichment provider before the steps after it run. It can only be added or configured in the Cal.com app. When updating steps, include this step as { action: "lead_enrichment", id } using the id returned by GET so the lookup is preserved. Its position is fixed, so it takes no stepNumber: an update that moves another step to the other side of it, or reuses the stepNumber GET returned for it, is rejected.',
				enum: ['lead_enrichment'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the existing lead enrichment step. A lead enrichment step cannot be created through the API, so the id is required.',
			},
		},
	}),
	UpdateLeadEnrichmentWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: ['action', 'id'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks the step that looks the attendee up with the lead enrichment provider before the steps after it run. It can only be added or configured in the Cal.com app. When updating steps, include this step as { action: "lead_enrichment", id } using the id returned by GET so the lookup is preserved. Its position is fixed, so it takes no stepNumber: an update that moves another step to the other side of it, or reuses the stepNumber GET returned for it, is rejected.',
				enum: ['lead_enrichment'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the existing lead enrichment step. A lead enrichment step cannot be created through the API, so the id is required.',
			},
		},
	}),
	UpdateMeOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'MeOutput' },
		},
	}),
	UpdateOptionUserOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'AssignOptionUserOutputData' },
		},
	}),
	UpdateOrgMembership: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrganizationMembershipOutput' },
		},
	}),
	UpdateOrgRoleOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrgRoleOutput' },
		},
	}),
	UpdateOrganizationAttributesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'Attribute' },
		},
	}),
	UpdatePathsWorkflowStepDto: () => ({
		type: 'object',
		required: ['action', 'id'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks the step that splits the workflow into conditional paths. Paths and their conditions can only be edited in the Cal.com app. When updating steps, include this step as { action: "paths", id } using the id returned by GET so the split is preserved. It is always placed after every step outside a path, followed by the steps inside its paths, so it takes no stepNumber.',
				enum: ['paths'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the existing paths step. A paths step cannot be created through the API, so the id is required.',
			},
		},
	}),
	UpdatePathsWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: ['action'],
		properties: {
			action: {
				type: 'string',
				description:
					'Marks the step that splits the workflow into conditional paths. It is always placed after every step outside a path, followed by the steps inside its paths, so it takes no stepNumber. Send `paths` to author the split and omit this step to delete it.',
				enum: ['paths'],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of an existing paths step, from GET. Omit it to create the split.',
			},
			paths: {
				type: 'array',
				description:
					'The branches this step splits into, in the order they should appear on the canvas. A split needs at least two. Omit to leave the persisted branches untouched.',
				minItems: 2,
				items: { $ref: 'WorkflowPathInputDto_2026_09_22' },
			},
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					'Id of the filter path this split itself sits inside. Omit it for a split at the top level.',
			},
		},
	}),
	UpdatePhoneAttendeeWorkflowStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to the phone numbers of the attendees',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto' }],
			},
			phoneRequired: {
				type: 'boolean',
				description:
					'whether or not the attendees are required to provide their phone numbers when booking',
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdatePhoneAttendeeWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to the phone numbers of the attendees',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
			phoneRequired: {
				type: 'boolean',
				description:
					'whether or not the attendees are required to provide their phone numbers when booking',
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdatePhoneNumberWorkflowStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedPhoneId',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to a specific phone number',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			verifiedPhoneId: {
				type: 'number',
				description:
					'Phone number if recipient is PHONE_NUMBER, required for actions SMS_NUMBER and WHATSAPP_NUMBER',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdatePhoneNumberWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedPhoneId',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to a specific phone number',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			verifiedPhoneId: {
				type: 'number',
				description:
					'Phone number if recipient is PHONE_NUMBER, required for actions SMS_NUMBER and WHATSAPP_NUMBER',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdatePhoneWhatsAppNumberWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedPhoneId',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message via whatsapp to a specific phone number',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			verifiedPhoneId: {
				type: 'number',
				description:
					'Phone number if recipient is PHONE_NUMBER, required for actions SMS_NUMBER and WHATSAPP_NUMBER',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdatePrivateLinkOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', description: 'Response status' },
			data: {
				description:
					'Updated private link data (either time-based or usage-based)',
				oneOf: [
					{ $ref: 'TimeBasedPrivateLinkOutput' },
					{ $ref: 'UsageBasedPrivateLinkOutput' },
				],
			},
		},
	}),
	UpdateRoutingFormResponseOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'RoutingFormResponseOutput' },
		},
	}),
	UpdateScheduleOutput_2024_06_11: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ScheduleOutput_2024_06_11' },
		},
	}),
	UpdateTeamEventTypeOutput_2026_06_12: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				oneOf: [
					{ $ref: 'TeamEventTypeOutput_2026_06_12' },
					{ type: 'array', items: { $ref: 'TeamEventTypeOutput_2026_06_12' } },
				],
			},
		},
	}),
	UpdateTeamMembershipOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamMembershipOutput' },
		},
	}),
	UpdateTeamOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamOutputDto' },
		},
	}),
	UpdateTeamRoleOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamRoleOutput' },
		},
	}),
	UpdateWebhookWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: ['action', 'stepNumber'],
		properties: {
			action: {
				type: 'string',
				description: 'Action to perform',
				enum: ['webhook'],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			id: {
				type: 'number',
				description:
					'Workflow step id. Omit it when creating a new webhook step.',
			},
			url: {
				type: 'string',
				format: 'uri',
				description:
					'The HTTP or HTTPS URL that receives signed booking payloads. Omission keeps the saved URL.',
				maxLength: 2048,
			},
			secret: {
				type: 'string',
				nullable: true,
				description:
					'HMAC key for X-Cal-Signature-256. Omission keeps the saved secret, null removes it, and a string replaces it. This secret is write-only and is never returned.',
				minLength: 1,
				maxLength: 255,
			},
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
		},
	}),
	UpdateWhatsAppAttendeePhoneWorkflowStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description: 'Action to perform',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			message: {
				description:
					'Message content for this step, send a text message via whatsapp to the phone numbers of the attendees',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
			phoneRequired: {
				type: 'boolean',
				description:
					'whether or not the attendees are required to provide their phone numbers when booking',
			},
			id: {
				type: 'number',
				description:
					'Unique identifier of the step you want to update, if adding a new step do not provide this id',
			},
		},
	}),
	UpdatedContactOutput: () => ({
		type: 'object',
		required: ['id', 'name'],
		properties: {
			id: { type: 'string' },
			name: {
				type: 'string',
				nullable: true,
				description:
					"The contact's name after the update, as the list shows it.",
			},
		},
	}),
	UsageBasedPrivateLinkOutput: () => ({
		type: 'object',
		required: [
			'linkId',
			'eventTypeId',
			'isExpired',
			'bookingUrl',
			'maxUsageCount',
			'usageCount',
		],
		properties: {
			linkId: { type: 'string', description: 'The private link ID' },
			eventTypeId: {
				type: 'number',
				description: 'Event type ID this link belongs to',
			},
			isExpired: {
				type: 'boolean',
				description: 'Whether the link is currently expired',
			},
			bookingUrl: {
				type: 'string',
				format: 'uri',
				description:
					'Full booking URL for this private link (deprecated endpoints return hash-only URL without event slug)',
			},
			maxUsageCount: {
				type: 'number',
				description: 'Maximum number of times this link can be used',
			},
			usageCount: {
				type: 'number',
				description: 'Current usage count for this link',
			},
		},
	}),
	UserBookingLimitsUsageOutput: () => ({
		type: 'object',
		required: ['userUuid', 'timeZone', 'user', 'binding'],
		properties: {
			userUuid: { type: 'string', format: 'uuid' },
			timeZone: {
				type: 'string',
				description: "Time zone the user's own periods are counted in.",
			},
			user: {
				description: "The user's global booking limit.",
				allOf: [{ $ref: 'BookingLimitPeriodsUsageOutput' }],
			},
			binding: {
				type: 'object',
				nullable: true,
				description:
					"The limit with the least room left across the event type's limit and the user's global limit; null when neither applies. Team booking limits are not included yet.",
				allOf: [{ $ref: 'BindingBookingLimitOutput' }],
			},
		},
	}),
	UserOooOutputDto: () => ({
		type: 'object',
		required: ['userId', 'id', 'uuid', 'start', 'end'],
		properties: {
			userId: { type: 'number', description: 'The ID of the user.' },
			toUserId: {
				type: 'number',
				description:
					'The ID of the user covering for the out of office period, if applicable.',
			},
			id: { type: 'number', description: 'The ID of the ooo entry.' },
			uuid: { type: 'string', description: 'The UUID of the ooo entry.' },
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
			reason: {
				type: 'string',
				description: 'the reason for the out of office entry, if applicable',
				enum: ['unspecified', 'vacation', 'travel', 'sick', 'public_holiday'],
			},
		},
	}),
	UserOooOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'UserOooOutputDto' },
		},
	}),
	UserOoosOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'UserOooOutputDto' } },
		},
	}),
	UserVerifiedEmailOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'UserVerifiedEmailOutputData' },
		},
	}),
	UserVerifiedEmailOutputData: () => ({
		type: 'object',
		required: ['id', 'email', 'userId'],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier for the verified email.',
			},
			email: {
				type: 'string',
				format: 'email',
				description: 'The verified email address.',
			},
			userId: {
				type: 'number',
				description: 'The ID of the associated user, if applicable.',
			},
		},
	}),
	UserVerifiedEmailsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'UserVerifiedEmailOutputData' } },
		},
	}),
	UserVerifiedPhoneOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'UserVerifiedPhoneOutputData' },
		},
	}),
	UserVerifiedPhoneOutputData: () => ({
		type: 'object',
		required: ['id', 'phoneNumber', 'userId'],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier for the verified email.',
			},
			phoneNumber: {
				type: 'string',
				format: 'phone',
				description: 'The verified phone number.',
			},
			userId: {
				type: 'number',
				description: 'The ID of the associated user, if applicable.',
			},
		},
	}),
	UserVerifiedPhonesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'UserVerifiedPhoneOutputData' } },
		},
	}),
	UserWebhookOutputDto: () => ({
		type: 'object',
		required: [
			'payloadTemplate',
			'triggers',
			'version',
			'userId',
			'id',
			'subscriberUrl',
			'active',
		],
		properties: {
			payloadTemplate: {
				type: 'string',
				description:
					'The template of the payload that will be sent to the subscriberUrl, check cal.com/help/webhooks for more information',
			},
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
			customHeaders: {
				type: 'array',
				description:
					'Static headers sent on every delivery. Values are always redacted as `"***"`.',
				items: { $ref: 'WebhookCustomHeaderOutputDto' },
			},
			time: {
				type: 'number',
				description:
					'How long after the booking start time the no-show triggers are evaluated',
			},
			timeUnit: {
				type: 'string',
				description: 'The unit of the no-show time value',
				enum: ['DAY', 'HOUR', 'MINUTE'],
			},
			version: {
				type: 'string',
				description:
					"The payload format version of the webhook. Version 2026-07-27 adds generated ICS calendar content (`attendeeIcsContent`, `organizerIcsContent`) to BOOKING_CREATED, BOOKING_RESCHEDULED, BOOKING_CANCELLED, BOOKING_SEAT_ACCEPTED, and BOOKING_PAID (when the payment accepted the booking) payloads. Every version's builder-produced payload carries a `payload.platformOAuthClientId` field naming the owning platform OAuth client (`null` for non-platform events; for the flat-delivered MEETING_STARTED/MEETING_ENDED bodies the field appears at the top level of the body). Zapier deliveries, custom payload templates that do not reference the field, the `AFTER_HOSTS_CAL_VIDEO_NO_SHOW` / `AFTER_GUESTS_CAL_VIDEO_NO_SHOW` bodies (delivered verbatim from the fire-time blob, never built) and the legacy `FORM_SUBMITTED_NO_EVENT` fallback delivery omit it.",
				enum: ['2021-10-20', '2026-07-27'],
			},
			userId: { type: 'number' },
			id: {
				description: 'Webhook id.',
				anyOf: [{ type: 'string' }, { type: 'number' }],
			},
			subscriberUrl: { type: 'string' },
			active: { type: 'boolean' },
			secret: { type: 'string' },
		},
	}),
	UserWebhookOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'UserWebhookOutputDto' },
		},
	}),
	UserWebhooksOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'UserWebhookOutputDto' } },
		},
	}),
	User_2024_06_14: () => ({
		type: 'object',
		required: [
			'id',
			'uuid',
			'name',
			'username',
			'avatarUrl',
			'weekStart',
			'brandColor',
			'darkBrandColor',
			'metadata',
		],
		properties: {
			id: { type: 'number' },
			uuid: { type: 'string', format: 'uuid' },
			name: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			weekStart: { type: 'string' },
			brandColor: { type: 'string', nullable: true },
			darkBrandColor: { type: 'string', nullable: true },
			metadata: { type: 'object' },
		},
	}),
	ValueChangeFieldValue_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'previous', 'next'],
		properties: {
			type: {
				type: 'string',
				description:
					'Discriminator indicating a primitive value changed from one value to another.',
				enum: ['valueChange'],
			},
			previous: { type: 'string', description: 'The value before the change.' },
			next: { type: 'string', description: 'The value after the change.' },
		},
	}),
	VerifyDelegationCredentialOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DelegationCredentialVerificationOutput' },
		},
	}),
	VerifyEmailCodeData: () => ({
		type: 'object',
		required: ['verified'],
		properties: { verified: { type: 'boolean' } },
	}),
	VerifyEmailCodeOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'VerifyEmailCodeData' },
		},
	}),
	WebhookCustomHeaderInput: () => ({
		type: 'object',
		required: ['name'],
		properties: {
			name: {
				type: 'string',
				description:
					"HTTP header name, at most 256 characters. Names starting with `X-Cal-` are reserved for Cal.com's own headers. Blocked names: host, content-length, transfer-encoding, connection, keep-alive, upgrade, trailer, te, proxy-authorization.",
			},
			value: {
				type: 'string',
				description:
					'HTTP header value. Omit (or send the redacted `"***"`) on update to keep the stored value, as long as `subscriberUrl` stays the same: stored values are never sent to a new URL. Values are stored encrypted and are always redacted as `"***"` on read.',
			},
		},
	}),
	WebhookCustomHeaderOutputDto: () => ({
		type: 'object',
		required: ['name', 'value'],
		properties: {
			name: { type: 'string' },
			value: {
				type: 'string',
				description:
					'Always redacted; stored header values are never returned.',
			},
		},
	}),
	WebhookWorkflowStepOutputDto_2026_09_22: () => ({
		type: 'object',
		required: ['id', 'stepNumber', 'action', 'url', 'hasSecret'],
		properties: {
			id: { type: 'number', description: 'Workflow step id' },
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			action: {
				type: 'string',
				description: 'Action to perform',
				enum: ['webhook'],
			},
			url: {
				type: 'string',
				description:
					'The HTTP or HTTPS URL that receives signed booking payloads.',
			},
			hasSecret: {
				type: 'boolean',
				description:
					'Whether a signing secret is saved. The secret itself is never returned.',
			},
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match.",
			},
		},
	}),
	WorkflowActivationDto_2026_09_22: () => ({
		type: 'object',
		required: ['isActiveOnAllEventTypes'],
		properties: {
			isActiveOnAllEventTypes: {
				type: 'boolean',
				description: 'Whether the workflow is active for all the event-types',
			},
			activeOnEventTypeIds: {
				type: 'array',
				description:
					'List of event-types IDs the workflow applies to, required if isActiveOnAllEventTypes is false',
				items: { type: 'number' },
			},
		},
	}),
	WorkflowConditionFieldOptionOutputDto: () => ({
		type: 'object',
		required: ['value', 'label'],
		properties: {
			value: {
				type: 'string',
				description: 'The value a condition compares against',
			},
			label: {
				type: 'string',
				description: 'How the option reads in the editor',
			},
		},
	}),
	WorkflowConditionFieldOutputDto: () => ({
		type: 'object',
		required: [
			'id',
			'label',
			'type',
			'operators',
			'options',
			'missingFrom',
			'hasTypeConflict',
		],
		properties: {
			id: {
				type: 'string',
				description: "The value to send as a condition's `field`",
			},
			label: {
				type: 'string',
				description: 'How the field reads in the editor',
			},
			type: {
				type: 'string',
				description:
					'What kind of answer the field holds, which decides the operators it accepts',
			},
			operators: {
				type: 'array',
				description: 'The comparisons this field accepts',
				items: { $ref: 'WorkflowConditionOperatorOutputDto' },
			},
			options: {
				type: 'array',
				description:
					'The values this field can hold, for select and multiselect fields. Empty for the rest.',
				items: { $ref: 'WorkflowConditionFieldOptionOutputDto' },
			},
			missingFrom: {
				type: 'array',
				description:
					'Names of the event types this workflow is active on that do not ask for this field. A condition on it is scored false for them, so the branch never runs for those triggers.',
				items: { type: 'string' },
			},
			hasTypeConflict: {
				type: 'boolean',
				description:
					"Whether the entities this workflow is active on disagree about the field's type. The operators listed are those of the first definition, and a condition may behave differently per trigger.",
			},
		},
	}),
	WorkflowConditionFieldsDataOutputDto: () => ({
		type: 'object',
		required: ['truncated', 'fields', 'activeOn'],
		properties: {
			truncated: {
				type: 'boolean',
				description:
					'True when the catalog samples the first 100 active entities. Warnings cover only that sample.',
			},
			fields: {
				type: 'array',
				description: 'The fields a condition on this workflow can read',
				items: { $ref: 'WorkflowConditionFieldOutputDto' },
			},
			activeOn: {
				type: 'array',
				description:
					'The event types the catalog was built from — what the workflow is active on, capped at 100.',
				items: { type: 'string' },
			},
			isActiveOnAll: {
				type: 'boolean',
				description:
					'Present when the workflow is active on everything its owner has, in which case `activeOn` lists what the cap allowed.',
			},
		},
	}),
	WorkflowConditionFieldsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'WorkflowConditionFieldsDataOutputDto' },
		},
	}),
	WorkflowConditionOperatorOutputDto: () => ({
		type: 'object',
		required: ['id', 'label'],
		properties: {
			id: {
				type: 'string',
				description: "The value to send as a condition's `operator`",
			},
			label: {
				type: 'string',
				description:
					'How the comparison reads in the editor. Ids differ by field type where the label does not — `equal` on a text field and `select_equals` on a select both read "Equals" — so render this rather than the id.',
			},
		},
	}),
	WorkflowDelayDurationOutputDto: () => ({
		type: 'object',
		required: ['value', 'unit'],
		properties: {
			value: {
				type: 'number',
				description: 'How long to wait before the next sending step',
			},
			unit: {
				type: 'string',
				description: 'Unit for the delay duration',
				enum: ['hour', 'minute', 'day'],
			},
		},
	}),
	WorkflowEmailAddressStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedEmailId',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to a specific email address',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			verifiedEmailId: {
				type: 'number',
				description:
					'Email address if recipient is EMAIL, required for action EMAIL_ADDRESS',
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto' }],
			},
		},
	}),
	WorkflowEmailAddressStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedEmailId',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to a specific email address',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			verifiedEmailId: {
				type: 'number',
				description:
					'Email address if recipient is EMAIL, required for action EMAIL_ADDRESS',
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto_2026_09_22' }],
			},
		},
	}),
	WorkflowEmailAttendeeStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to the attendees of the event',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			skipNoShowAttendees: {
				type: 'boolean',
				description:
					'Whether an after-event rating email should skip attendees currently marked as no-show. It has no effect for other workflow triggers or templates.',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto' }],
			},
		},
	}),
	WorkflowEmailAttendeeStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to the attendees of the event',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			skipNoShowAttendees: {
				type: 'boolean',
				description:
					'Whether an after-event rating email should skip attendees currently marked as no-show. It has no effect for other workflow triggers or templates.',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto_2026_09_22' }],
			},
		},
	}),
	WorkflowEmailHostStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'includeCalendarEvent',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send an email to the host of the event',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether to include a calendar event in the notification, can be included with actions email_host, email_attendee, email_address',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'HtmlWorkflowMessageDto_2026_09_22' }],
			},
		},
	}),
	WorkflowFormActivationDto: () => ({
		type: 'object',
		required: ['isActiveOnAllRoutingForms'],
		properties: {
			isActiveOnAllRoutingForms: {
				type: 'boolean',
				description: 'Whether the workflow is active for all the routing forms',
			},
			activeOnRoutingFormIds: {
				type: 'array',
				description: 'List of routing form IDs the workflow applies to',
				items: { type: 'string' },
			},
		},
	}),
	WorkflowMessageOutputDto: () => ({
		type: 'object',
		required: ['subject'],
		properties: {
			subject: { type: 'string', description: 'Subject of the message' },
			html: { type: 'string', description: 'HTML content of the message' },
			text: {
				type: 'string',
				description: 'Text content of the message (used for SMS/WhatsApp)',
			},
		},
	}),
	WorkflowPathConditionInputDto_2026_09_22: () => ({
		type: 'object',
		required: ['field', 'operator'],
		properties: {
			id: {
				type: 'string',
				description:
					'Identifier of the condition. Generated when omitted; send the id from GET to edit one.',
				pattern: '^[\\w-]{1,64}$',
			},
			field: {
				type: 'string',
				description:
					'The booking question or event field this condition reads. Use a field identifier returned by the workflow condition-fields endpoint.',
				maxLength: 255,
			},
			operator: {
				type: 'string',
				description:
					"How the field is compared. The operator has to be one the field's type accepts — `equal` for a text or number field, `select_equals` for a select, `multiselect_equals` for a multiselect — because a condition whose operator its field rejects is scored false and silences the branch.",
				enum: [
					'between',
					'equal',
					'greater',
					'greater_or_equal',
					'is_empty',
					'is_not_empty',
					'less',
					'less_or_equal',
					'like',
					'multiselect_equals',
					'multiselect_not_equals',
					'not_between',
					'not_equal',
					'not_like',
					'select_any_in',
					'select_equals',
					'select_not_any_in',
					'select_not_equals',
					'starts_with',
				],
				maxLength: 64,
			},
			values: {
				type: 'array',
				description:
					'The values the field is compared against. Omit or send an empty list for operators that take none, such as is_empty.',
				maxItems: 100,
				items: { type: 'string', maxLength: 1000 },
			},
		},
	}),
	WorkflowPathConditionOutputDto: () => ({
		type: 'object',
		required: ['id', 'field', 'operator', 'values'],
		properties: {
			id: { type: 'string', description: 'Unique identifier of the condition' },
			field: {
				type: 'string',
				description:
					'What the condition reads: a booking question identifier, a routing form field id, or an event field id.',
			},
			operator: {
				type: 'string',
				description:
					"How the field is compared, as the conditions editor stores it. The operator belongs to the field's type: text, email, phone and number fields use `equal`, `not_equal`, `like`, `greater`, `between` and the like; a select uses `select_equals` or `select_any_in`; a multiselect uses `multiselect_equals`. To render an operator with the label the editor shows, resolve the field's type from the booking questions of the event types this workflow is active on, or from the routing form's fields for a form workflow.",
				enum: [
					'between',
					'equal',
					'greater',
					'greater_or_equal',
					'is_empty',
					'is_not_empty',
					'less',
					'less_or_equal',
					'like',
					'multiselect_equals',
					'multiselect_not_equals',
					'not_between',
					'not_equal',
					'not_like',
					'select_any_in',
					'select_equals',
					'select_not_any_in',
					'select_not_equals',
					'starts_with',
				],
			},
			values: {
				type: 'array',
				description:
					'The values the field is compared against. Empty for operators that take none, such as is_empty.',
				items: { type: 'string' },
			},
		},
	}),
	WorkflowPathInputDto_2026_09_22: () => ({
		type: 'object',
		required: ['name'],
		properties: {
			id: {
				type: 'string',
				format: 'uuid',
				description:
					'Identifier of the path. Generated when omitted; send the id from GET to edit an existing branch rather than replace it. An existing path id must belong to this workflow and this gate.',
			},
			name: {
				type: 'string',
				description: 'Name of the branch, shown on the canvas',
				maxLength: 255,
			},
			matches: {
				type: 'string',
				description:
					'How conditions must match: all (every condition), any (at least one), none (no conditions), or not_all (at least one condition does not match). Omit to preserve an existing branch’s mode; new branches default to all.',
				enum: ['all', 'any', 'none', 'not_all'],
			},
			conditions: {
				type: 'array',
				description:
					'The conditions deciding whether this branch matches. Omit or send an empty list for a branch that always matches.',
				items: { $ref: 'WorkflowPathConditionInputDto_2026_09_22' },
			},
		},
	}),
	WorkflowPhoneAttendeeStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to the phone numbers of the attendees',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto' }],
			},
			phoneRequired: {
				type: 'boolean',
				description:
					'whether or not the attendees are required to provide their phone numbers when booking',
			},
		},
	}),
	WorkflowPhoneAttendeeStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to the phone numbers of the attendees',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
			phoneRequired: {
				type: 'boolean',
				description:
					'whether or not the attendees are required to provide their phone numbers when booking',
			},
		},
	}),
	WorkflowPhoneNumberStepDto: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedPhoneId',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to a specific phone number',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			verifiedPhoneId: {
				type: 'number',
				description:
					'Phone number if recipient is PHONE_NUMBER, required for actions SMS_NUMBER and WHATSAPP_NUMBER',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto' }],
			},
		},
	}),
	WorkflowPhoneNumberStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedPhoneId',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message to a specific phone number',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			verifiedPhoneId: {
				type: 'number',
				description:
					'Phone number if recipient is PHONE_NUMBER, required for actions SMS_NUMBER and WHATSAPP_NUMBER',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
		},
	}),
	WorkflowPhoneWhatsAppAttendeeStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description: 'Action to perform',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			message: {
				description:
					'Message content for this step, send a text message via whatsapp to the phone numbers of the attendees',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
			phoneRequired: {
				type: 'boolean',
				description:
					'whether or not the attendees are required to provide their phone numbers when booking',
			},
		},
	}),
	WorkflowPhoneWhatsAppNumberStepDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'action',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'verifiedPhoneId',
			'message',
		],
		properties: {
			action: {
				type: 'string',
				description:
					'Action to perform, send a text message via whatsapp to a specific phone number',
				enum: [
					'email_host',
					'email_attendee',
					'email_address',
					'sms_attendee',
					'sms_number',
					'whatsapp_attendee',
					'whatsapp_number',
					'cal_ai_phone_call',
				],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			template: {
				type: 'string',
				description:
					'Template type for the step. Case-insensitive: uppercase values (e.g. `REMINDER`) are normalized to lowercase server-side for backwards compat.',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
					'REMINDER',
					'CUSTOM',
					'RESCHEDULED',
					'COMPLETED',
					'RATING',
					'CANCELLED',
				],
			},
			sender: { type: 'string', description: 'Displayed sender name.' },
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether to enable auto-translation of the workflow step content for attendees. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en'). Defaults to the user's locale.",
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
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
			verifiedPhoneId: {
				type: 'number',
				description:
					'Phone number if recipient is PHONE_NUMBER, required for actions SMS_NUMBER and WHATSAPP_NUMBER',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'TextWorkflowMessageDto_2026_09_22' }],
			},
		},
	}),
	WorkflowStepPathOutputDto: () => ({
		type: 'object',
		required: ['id', 'name', 'position', 'matches', 'conditions'],
		properties: {
			id: { type: 'string', description: 'Unique identifier of the path' },
			name: { type: 'string', description: 'Name of the path' },
			position: {
				type: 'number',
				description:
					'Position of the path among the branches of its step, starting at 0',
			},
			matches: {
				type: 'string',
				description:
					"How many of the conditions have to hold for this branch to match — the editor's All, Any and None.",
				enum: ['all', 'any', 'none'],
			},
			conditions: {
				type: 'array',
				description:
					'The conditions deciding whether this path matches. A path with no conditions always matches.',
				items: { $ref: 'WorkflowPathConditionOutputDto' },
			},
		},
	}),
	WorkflowStepPathOutputDto_2026_09_22: () => ({
		type: 'object',
		required: ['id', 'name', 'position', 'conditions', 'matches'],
		properties: {
			id: { type: 'string', description: 'Unique identifier of the path' },
			name: { type: 'string', description: 'Name of the path' },
			position: {
				type: 'number',
				description:
					'Position of the path among the branches of its step, starting at 0',
			},
			conditions: {
				type: 'array',
				description:
					'The conditions deciding whether this path matches. A path with no conditions always matches.',
				items: { $ref: 'WorkflowPathConditionOutputDto' },
			},
			matches: {
				type: 'string',
				description:
					'all: every condition matches; any: at least one matches; none: no conditions match; not_all: at least one condition does not match.',
				enum: ['all', 'any', 'none', 'not_all'],
			},
		},
	}),
	WorkflowTriggerOffsetDto: () => ({
		type: 'object',
		required: ['value', 'unit'],
		properties: {
			value: {
				type: 'number',
				description: 'Time value for offset before/after event trigger',
				minimum: 1,
			},
			unit: {
				type: 'string',
				description: 'Unit for the offset time',
				enum: ['hour', 'minute', 'day'],
			},
		},
	}),
	WorkflowTriggerOffsetOutputDto: () => ({
		type: 'object',
		required: ['value', 'unit'],
		properties: {
			value: { type: 'number', description: 'Time value for offset' },
			unit: {
				type: 'string',
				description: 'Unit for the offset time',
				enum: ['hour', 'minute', 'day'],
			},
		},
	}),
	WorkflowWebhookStepDto_2026_09_22: () => ({
		type: 'object',
		required: ['action', 'stepNumber', 'url'],
		properties: {
			action: {
				type: 'string',
				description: 'Action to perform',
				enum: ['webhook'],
			},
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			url: {
				type: 'string',
				format: 'uri',
				description:
					'The HTTP or HTTPS URL that receives signed booking payloads.',
				maxLength: 2048,
			},
			secret: {
				type: 'string',
				description:
					'HMAC key for X-Cal-Signature-256. This secret is write-only and is never returned.',
				minLength: 1,
				maxLength: 255,
			},
			pathId: {
				type: 'string',
				format: 'uuid',
				description:
					"Id of the conditional path this step belongs to, so it only runs when that path's conditions match. It must name a path defined in this request or already persisted on an echoed gate. Omit it for a step that always runs.",
			},
		},
	}),
	WorkspacePlatformDto: () => ({
		type: 'object',
		required: ['name', 'slug'],
		properties: {
			name: {
				type: 'string',
				description:
					'The name of the workspace platform the delegation credential is configured for',
			},
			slug: {
				type: 'string',
				description:
					'The slug of the workspace platform the delegation credential is configured for',
			},
		},
	}),
	calendarEventOwner: () => ({
		type: 'object',
		required: ['email'],
		properties: {
			email: { type: 'string', description: 'Email address of the event host' },
			name: {
				type: 'string',
				nullable: true,
				description: 'Display name of the event host',
			},
		},
	}),
};
