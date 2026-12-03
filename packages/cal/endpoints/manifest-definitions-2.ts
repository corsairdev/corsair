// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type { OpenApiSchema } from './manifest';
export const definitionData2: Record<string, () => OpenApiSchema> = {
	InviteOutcomeOutputDto: () => ({
		type: 'object',
		required: ['email', 'reason'],
		properties: {
			email: { type: 'string' },
			reason: {
				type: 'string',
				description:
					'What happened to this address: `invited`; skipped as `already-invited`, `already-registered` or `cooldown` (re-invited too recently); rejected as `invalid-format`, `undeliverable` or `duplicate` (repeated in this request); or `failed`, which can be retried.',
				enum: [
					'invited',
					'already-invited',
					'already-registered',
					'cooldown',
					'invalid-format',
					'undeliverable',
					'duplicate',
					'failed',
				],
			},
		},
	}),
	InvitedCoHostOutputDto: () => ({
		type: 'object',
		required: ['id', 'email', 'status'],
		properties: {
			id: {
				type: 'string',
				format: 'uuid',
				description: 'Id of the co-host on this Event. Not a user id.',
			},
			email: {
				type: 'string',
				description: 'The invited email address, lowercased.',
			},
			status: { type: 'string', enum: ['PENDING', 'ACCEPTED', 'DECLINED'] },
		},
	}),
	LeadEnrichmentWorkflowStepOutputDto: () => ({
		type: 'object',
		required: ['id', 'stepNumber', 'action'],
		properties: {
			id: { type: 'number', description: 'Unique identifier of the step' },
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			action: {
				type: 'string',
				description:
					"The step that looks the attendee or form submitter up with the lead enrichment provider when the workflow runs; the steps after it can use the result in their conditions and messages. It can only be added or configured in the Cal.com app; include this step by id when updating the workflow's steps.",
				enum: ['lead_enrichment'],
			},
			pathId: {
				type: 'string',
				description:
					'Id of the conditional path this step belongs to, when it sits inside a split branch or a filter. Absent at the top level.',
			},
		},
	}),
	LinkOutput: () => ({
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
			'ownerId',
			'users',
			'bookingUrl',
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
			ownerId: { type: 'number' },
			users: { type: 'array', items: { $ref: 'User_2024_06_14' } },
			bookingUrl: {
				type: 'string',
				format: 'uri',
				description: 'Full URL to the booking page for this event type',
			},
			bookingFields: {
				type: 'array',
				description:
					"The event type's booking fields — the default ones, any custom ones, and any added automatically by an attached workflow.",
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
	ListContactSuggestionsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'ContactSuggestionOutput' } },
			pagination: { $ref: 'ContactsCursorPaginationMetaDto' },
		},
	}),
	ListContactTagsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'ContactTagWithCountOutput' } },
			pagination: { $ref: 'ContactsCursorPaginationMetaDto' },
		},
	}),
	ListContactsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				description:
					'The contacts on this page, discriminated by `type`. Only a contact on Cal has a username, booking URL and group booking eligibility.',
				items: {
					oneOf: [
						{ $ref: 'CalUserContactOutput' },
						{ $ref: 'NonCalUserContactOutput' },
					],
				},
			},
			pagination: { $ref: 'ContactsCursorPaginationMetaDto' },
		},
	}),
	ListDiscoverFavoritesData: () => ({
		type: 'object',
		required: ['favorites'],
		properties: {
			favorites: { type: 'array', items: { $ref: 'DiscoverFavoriteOutput' } },
		},
	}),
	ListDiscoverFavoritesOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ListDiscoverFavoritesData' },
		},
	}),
	LocationOption: () => ({
		type: 'object',
		required: ['label', 'value'],
		properties: {
			label: {
				type: 'string',
				description: 'Display label for this location option',
			},
			value: { type: 'string', description: 'Location type identifier' },
			icon: {
				type: 'string',
				description: 'Icon identifier for this location option',
			},
			disabled: {
				type: 'boolean',
				description: 'Whether this location option is disabled',
			},
		},
	}),
	MarkAbsentAttendee: () => ({
		type: 'object',
		required: ['email', 'absent'],
		properties: { email: { type: 'string' }, absent: { type: 'boolean' } },
	}),
	MarkAbsentBookingOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				description:
					'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
				oneOf: [
					{ $ref: 'BookingOutput_2024_08_13' },
					{ $ref: 'RecurringBookingOutput_2024_08_13' },
				],
			},
		},
	}),
	MeOrgOutput: () => ({
		type: 'object',
		required: ['isPlatform', 'id'],
		properties: { isPlatform: { type: 'boolean' }, id: { type: 'number' } },
	}),
	MeOutput: () => ({
		type: 'object',
		required: [
			'id',
			'uuid',
			'username',
			'email',
			'name',
			'avatarUrl',
			'bio',
			'timeFormat',
			'defaultScheduleId',
			'weekStart',
			'timeZone',
			'locale',
			'organizationId',
		],
		properties: {
			id: { type: 'number' },
			uuid: { type: 'string', format: 'uuid' },
			username: { type: 'string', nullable: true },
			email: { type: 'string', format: 'email' },
			name: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			timeFormat: { type: 'number' },
			defaultScheduleId: { type: 'number', nullable: true },
			weekStart: { type: 'string' },
			timeZone: { type: 'string' },
			locale: {
				type: 'string',
				nullable: true,
				description: "The user's locale setting",
			},
			organizationId: { type: 'number', nullable: true },
			organization: { $ref: 'MeOrgOutput' },
		},
	}),
	MembershipUserOutputDto: () => ({
		type: 'object',
		required: ['uuid', 'email'],
		properties: {
			uuid: { type: 'string', format: 'uuid' },
			avatarUrl: { type: 'string' },
			username: { type: 'string' },
			name: { type: 'string' },
			email: { type: 'string' },
			bio: { type: 'string' },
			metadata: { type: 'object' },
		},
	}),
	MessageCountsOutputDto: () => ({
		type: 'object',
		required: [
			'sentCount',
			'failedCount',
			'textedCount',
			'textFailedCount',
			'skippedPhoneCount',
			'skippedUnsubscribedCount',
		],
		properties: {
			sentCount: { type: 'number', description: 'Emails sent.' },
			failedCount: {
				type: 'number',
				description: 'Emails that failed to send.',
			},
			textedCount: {
				type: 'number',
				description: 'Texts sent to guests who have only a phone number.',
			},
			textFailedCount: {
				type: 'number',
				description: 'Texts that failed to send.',
			},
			skippedPhoneCount: {
				type: 'number',
				description:
					'Guests skipped because they have only a phone number and were not texted.',
			},
			skippedUnsubscribedCount: {
				type: 'number',
				description:
					"Guests skipped because they unsubscribed from the Event's emails.",
			},
		},
	}),
	MessageOutputDto: () => ({
		type: 'object',
		required: ['id', 'segment', 'createdAt', 'status'],
		properties: {
			id: { type: 'string' },
			segment: { type: 'string', enum: ['GOING', 'MAYBE', 'PENDING'] },
			createdAt: { type: 'string', format: 'date-time' },
			sender: {
				type: 'object',
				nullable: true,
				description: "`null` once the sender's account is deleted.",
				allOf: [{ $ref: 'MessageSenderOutputDto' }],
			},
			status: {
				type: 'string',
				description:
					'`SCHEDULED` while it waits for its time, `SENDING` while it goes out, `SENT`, `PARTIALLY_SENT`, `NOT_SENT`, `NOT_SENT_EVENT_UNSENDABLE` when the Event stopped accepting messages before it went out, or `CANCELLED` when it was cancelled before its time.',
				enum: [
					'SCHEDULED',
					'SENDING',
					'SENT',
					'PARTIALLY_SENT',
					'NOT_SENT',
					'NOT_SENT_EVENT_UNSENDABLE',
					'CANCELLED',
				],
			},
			scheduledAt: {
				type: 'string',
				format: 'date-time',
				description:
					'When a scheduled message goes out, or was meant to. Absent for a message sent at once.',
			},
			counts: {
				type: 'object',
				nullable: true,
				description: '`null` while sending and whenever nothing was delivered.',
				allOf: [{ $ref: 'MessageCountsOutputDto' }],
			},
		},
	}),
	MessageSenderOutputDto: () => ({
		type: 'object',
		required: ['id'],
		properties: {
			id: { type: 'number' },
			name: { type: 'string', nullable: true },
		},
	}),
	MessagesOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'MessageOutputDto' } },
			pagination: { $ref: 'EventsCursorPaginationMetaDto' },
		},
	}),
	MicrosoftDelegationCredentialOutput: () => ({
		type: 'object',
		required: [
			'id',
			'enabled',
			'domain',
			'organizationId',
			'workspacePlatform',
			'createdAt',
			'updatedAt',
			'optOutAutoSecretRotation',
			'secretRotationBlocked',
			'secret',
			'pendingSecret',
			'secretRotationErrorCode',
		],
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier of the delegation credential',
			},
			enabled: {
				type: 'boolean',
				description: 'Whether the delegation credential is currently enabled',
			},
			domain: {
				type: 'string',
				description: 'The email domain the delegation credential applies to',
			},
			organizationId: {
				type: 'number',
				description:
					'The unique identifier of the organization the delegation credential belongs to',
			},
			workspacePlatform: { $ref: 'WorkspacePlatformDto' },
			createdAt: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time when the delegation credential was created',
			},
			updatedAt: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time when the delegation credential was last updated',
			},
			optOutAutoSecretRotation: {
				type: 'boolean',
				description:
					'Whether Cal.com-managed Microsoft 365 client secret rotation is disabled for this delegation credential.',
			},
			secretRotationBlocked: {
				type: 'boolean',
				description:
					'Whether managed secret rotation is blocked after repeated failures and requires the reset-rotation endpoint before it will resume.',
			},
			secret: {
				description:
					'State of the current active managed secret. `expiresAt` is null if not yet known.',
				allOf: [{ $ref: 'SecretDto' }],
			},
			pendingSecret: {
				description:
					'State of a replacement secret minted and pending validation/promotion. `createdAt` and `expiresAt` are null when there is no pending secret in flight.',
				allOf: [{ $ref: 'PendingSecretDto' }],
			},
			secretRotationErrorCode: {
				type: 'string',
				nullable: true,
				description:
					"Why the most recent secret rotation attempt failed, or which stage terminally failed, or null if rotation has not failed. This enum is open — new values may be added over time, so treat any value you don't recognize as `unknown`. See the Cal.com docs' 'Microsoft 365 (Azure) Secret Auto-Rotation' section for per-code remediation guidance. Known values: missing_permission, tenant_lifetime_policy, transient, unknown, pending_secret_mint_failed, pending_secret_promotion_failed.",
			},
		},
	}),
	MicrosoftDelegationCredentialWithClientIdOutput: () => ({
		type: 'object',
		required: [
			'id',
			'enabled',
			'domain',
			'organizationId',
			'workspacePlatform',
			'createdAt',
			'updatedAt',
			'optOutAutoSecretRotation',
			'secretRotationBlocked',
			'secret',
			'pendingSecret',
			'secretRotationErrorCode',
			'serviceAccountClientId',
		],
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier of the delegation credential',
			},
			enabled: {
				type: 'boolean',
				description: 'Whether the delegation credential is currently enabled',
			},
			domain: {
				type: 'string',
				description: 'The email domain the delegation credential applies to',
			},
			organizationId: {
				type: 'number',
				description:
					'The unique identifier of the organization the delegation credential belongs to',
			},
			workspacePlatform: { $ref: 'WorkspacePlatformDto' },
			createdAt: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time when the delegation credential was created',
			},
			updatedAt: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time when the delegation credential was last updated',
			},
			optOutAutoSecretRotation: {
				type: 'boolean',
				description:
					'Whether Cal.com-managed Microsoft 365 client secret rotation is disabled for this delegation credential.',
			},
			secretRotationBlocked: {
				type: 'boolean',
				description:
					'Whether managed secret rotation is blocked after repeated failures and requires the reset-rotation endpoint before it will resume.',
			},
			secret: {
				description:
					'State of the current active managed secret. `expiresAt` is null if not yet known.',
				allOf: [{ $ref: 'SecretDto' }],
			},
			pendingSecret: {
				description:
					'State of a replacement secret minted and pending validation/promotion. `createdAt` and `expiresAt` are null when there is no pending secret in flight.',
				allOf: [{ $ref: 'PendingSecretDto' }],
			},
			secretRotationErrorCode: {
				type: 'string',
				nullable: true,
				description:
					"Why the most recent secret rotation attempt failed, or which stage terminally failed, or null if rotation has not failed. This enum is open — new values may be added over time, so treat any value you don't recognize as `unknown`. See the Cal.com docs' 'Microsoft 365 (Azure) Secret Auto-Rotation' section for per-code remediation guidance. Known values: missing_permission, tenant_lifetime_policy, transient, unknown, pending_secret_mint_failed, pending_secret_promotion_failed.",
			},
			serviceAccountClientId: {
				type: 'string',
				nullable: true,
				description:
					"The client id of the service account associated with the delegation credential. The service account's private key is never returned.",
			},
		},
	}),
	MicrosoftServiceAccountKeyInput: () => ({
		type: 'object',
		required: ['private_key', 'tenant_id', 'client_id'],
		properties: {
			private_key: { type: 'string' },
			tenant_id: { type: 'string' },
			client_id: { type: 'string' },
		},
	}),
	MoveRouteOperationInput: () => ({
		type: 'object',
		required: ['type', 'routeId', 'position'],
		properties: {
			type: { type: 'string', enum: ['move'] },
			routeId: { type: 'string' },
			position: { type: 'number', minimum: 0 },
		},
	}),
	MultiSelectAttribute: () => ({
		type: 'object',
		required: ['id', 'name', 'type', 'options'],
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			type: { type: 'string' },
			options: { type: 'array', items: { $ref: 'MultiSelectAttributeOption' } },
		},
	}),
	MultiSelectAttributeOption: () => ({
		type: 'object',
		required: ['optionId', 'option'],
		properties: { optionId: { type: 'string' }, option: { type: 'string' } },
	}),
	NamedAllowlistServiceOutput: () => ({
		type: 'object',
		required: ['direction', 'ipv4', 'name'],
		properties: {
			direction: {
				type: 'string',
				description:
					'`ingress-to-cal` are the addresses your systems connect to when they call Cal.com. `egress-from-cal` are the addresses Cal.com connects to your systems from, for example when delivering a webhook.',
				enum: ['ingress-to-cal', 'egress-from-cal'],
			},
			ipv4: { type: 'array', items: { type: 'string' } },
			name: { type: 'string' },
		},
	}),
	NewRoutingFormFieldInput: () => ({
		type: 'object',
		required: ['label', 'type'],
		properties: {
			label: { type: 'string' },
			type: {
				type: 'string',
				enum: [
					'text',
					'number',
					'textarea',
					'select',
					'multiselect',
					'phone',
					'email',
				],
			},
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Not shown to the booker; the answer comes from a URL parameter named after the identifier. A hidden question can't be required.",
			},
			identifier: {
				type: 'string',
				description:
					'The key that prefills and stores the answer. Defaults to the label.',
			},
			options: {
				type: 'array',
				description:
					'Option labels in display order. Required for select and multiselect, forbidden otherwise.',
				items: { type: 'string' },
			},
		},
	}),
	NonCalUserContactOutput: () => ({
		type: 'object',
		required: ['type', 'id', 'name', 'email', 'tags'],
		properties: {
			type: {
				type: 'string',
				description:
					"The email doesn't belong to a verified, discoverable Cal account.",
				enum: ['nonCalUser'],
			},
			id: { type: 'string' },
			name: {
				type: 'string',
				nullable: true,
				description: 'The name the user stored for this contact.',
			},
			email: { type: 'string' },
			tags: {
				type: 'array',
				description: "The user's own tags on this contact.",
				items: { $ref: 'ContactTagOutput' },
			},
		},
	}),
	NoticeThreshold_2024_06_14: () => ({
		type: 'object',
		required: ['unit', 'count'],
		properties: {
			unit: {
				type: 'string',
				description:
					'The unit of time for the notice threshold (e.g., minutes, hours)',
				enum: ['minutes', 'hours'],
			},
			count: {
				type: 'number',
				description: 'The time value for the notice threshold',
			},
		},
	}),
	NumberAttribute: () => ({
		type: 'object',
		required: ['id', 'name', 'type', 'option', 'optionId'],
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			type: { type: 'string' },
			option: { type: 'number' },
			optionId: { type: 'string' },
		},
	}),
	OnAfterCalVideoGuestsNoShowTriggerDto: () => ({
		type: 'object',
		required: ['offset', 'type'],
		properties: {
			offset: {
				description:
					'Offset before/after the trigger time; required for BEFORE_EVENT, AFTER_EVENT, and FORM_SUBMITTED_NO_EVENT',
				allOf: [{ $ref: 'WorkflowTriggerOffsetDto' }],
			},
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['afterGuestsCalVideoNoShow'],
			},
		},
	}),
	OnAfterCalVideoHostsNoShowTriggerDto: () => ({
		type: 'object',
		required: ['offset', 'type'],
		properties: {
			offset: {
				description:
					'Offset before/after the trigger time; required for BEFORE_EVENT, AFTER_EVENT, and FORM_SUBMITTED_NO_EVENT',
				allOf: [{ $ref: 'WorkflowTriggerOffsetDto' }],
			},
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['afterHostsCalVideoNoShow'],
			},
		},
	}),
	OnAfterEventTriggerDto: () => ({
		type: 'object',
		required: ['offset', 'type'],
		properties: {
			offset: {
				description:
					'Offset before/after the trigger time; required for BEFORE_EVENT, AFTER_EVENT, and FORM_SUBMITTED_NO_EVENT',
				allOf: [{ $ref: 'WorkflowTriggerOffsetDto' }],
			},
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['afterEvent'],
			},
		},
	}),
	OnBeforeEventTriggerDto: () => ({
		type: 'object',
		required: ['offset', 'type'],
		properties: {
			offset: {
				description:
					'Offset before/after the trigger time; required for BEFORE_EVENT, AFTER_EVENT, and FORM_SUBMITTED_NO_EVENT',
				allOf: [{ $ref: 'WorkflowTriggerOffsetDto' }],
			},
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['beforeEvent'],
			},
		},
	}),
	OnCancelTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['eventCancelled'],
			},
		},
	}),
	OnCreationTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['newEvent'],
			},
		},
	}),
	OnFormSubmittedNoEventTriggerDto: () => ({
		type: 'object',
		required: ['offset', 'type'],
		properties: {
			offset: {
				description:
					'Offset before/after the trigger time; required for BEFORE_EVENT, AFTER_EVENT, and FORM_SUBMITTED_NO_EVENT',
				allOf: [{ $ref: 'WorkflowTriggerOffsetDto' }],
			},
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['formSubmittedNoEvent'],
			},
		},
	}),
	OnFormSubmittedTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['formSubmitted'],
			},
		},
	}),
	OnNoShowUpdateTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['bookingNoShowUpdated'],
			},
		},
	}),
	OnPaidTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['bookingPaid'],
			},
		},
	}),
	OnPaymentInitiatedTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['bookingPaymentInitiated'],
			},
		},
	}),
	OnRejectedTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['bookingRejected'],
			},
		},
	}),
	OnRequestedTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['bookingRequested'],
			},
		},
	}),
	OnRescheduleTriggerDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['rescheduleEvent'],
			},
		},
	}),
	OnboardingData: () => ({
		type: 'object',
		required: ['username', 'completedOnboarding'],
		properties: {
			username: { type: 'string', nullable: true },
			completedOnboarding: { type: 'boolean' },
		},
	}),
	OnboardingOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'OnboardingData' },
		},
	}),
	OptionOutput: () => ({
		type: 'object',
		required: ['id', 'attributeId', 'value', 'slug'],
		properties: {
			id: { type: 'string', description: 'The ID of the option' },
			attributeId: { type: 'string', description: 'The ID of the attribute' },
			value: { type: 'string', description: 'The value of the option' },
			slug: { type: 'string', description: 'The slug of the option' },
		},
	}),
	OrgMeTeamsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'OrgTeamOutputDto' } },
		},
	}),
	OrgRoleOutput: () => ({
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
			organizationId: {
				type: 'number',
				nullable: true,
				description: 'Organization ID this role belongs to',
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
						'*.*',
						'role.create',
						'role.read',
						'role.readTeamRoles',
						'role.readOrgRoles',
						'role.update',
						'role.delete',
						'eventType.create',
						'eventType.read',
						'eventType.readTeamEventTypes',
						'eventType.readOrgEventTypes',
						'eventType.update',
						'eventType.delete',
						'calEvent.create',
						'calEvent.read',
						'calEvent.update',
						'calEvent.delete',
						'team.create',
						'team.read',
						'team.readOrgTeams',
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
						'organization.create',
						'organization.read',
						'organization.readMemberships',
						'organization.readManagedOrganizations',
						'organization.readDelegationCredentials',
						'organization.listMembers',
						'organization.listMembersPrivate',
						'organization.readMemberAuditLogs',
						'organization.invite',
						'organization.remove',
						'organization.manageBilling',
						'organization.changeMemberRole',
						'organization.impersonate',
						'organization.passwordReset',
						'organization.editUsers',
						'organization.update',
						'organization.delete',
						'booking.read',
						'booking.readOrgBookings',
						'booking.readRecordings',
						'booking.update',
						'booking.updateOrgBookings',
						'booking.reassignOrgPastBookings',
						'booking.readOrgAuditLogs',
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
						'organization.attributes.read',
						'organization.attributes.update',
						'organization.attributes.delete',
						'organization.attributes.create',
						'organization.attributes.readSyncHistory',
						'organization.attributes.editUsers',
						'organization.attributes.readAuditLogs',
						'routingForm.create',
						'routingForm.read',
						'routingForm.readTeamRoutingForms',
						'routingForm.readOrgRoutingForms',
						'routingForm.update',
						'routingForm.delete',
						'routingForm.readOrgAuditLogs',
						'routingForm.readResponsePii',
						'webhook.create',
						'webhook.read',
						'webhook.readOrgWebhooks',
						'webhook.update',
						'webhook.delete',
						'availability.readTeamAvailability',
						'availability.readOrgAvailability',
						'availability.updateTeamAvailability',
						'availability.updateOrgAvailability',
						'availability.readOrgAuditLogs',
						'ooo.readOrgOoo',
						'watchlist.create',
						'watchlist.read',
						'watchlist.update',
						'watchlist.delete',
						'featureOptIn.read',
						'featureOptIn.update',
						'organization.customDomain.create',
						'organization.customDomain.read',
						'organization.customDomain.update',
						'organization.customDomain.delete',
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
	OrgTeamMembershipOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamMembershipOutput' },
		},
	}),
	OrgTeamMembershipsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'TeamMembershipOutput' } },
		},
	}),
	OrgTeamOutputDto: () => ({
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
	OrgTeamOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrgTeamOutputDto' },
		},
	}),
	OrgTeamsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'OrgTeamOutputDto' } },
		},
	}),
	OrganizationCalendarInviteTemplateInputDto: () => ({
		type: 'object',
		required: ['mode'],
		properties: {
			mode: {
				type: 'string',
				description:
					'Use the Cal.com standard description with `inherit`, or set an organization default with `custom`.',
				enum: ['inherit', 'custom'],
			},
			template: {
				type: 'string',
				description:
					'Custom Markdown description. Required only when mode is custom; maximum length is 5000 characters.',
			},
		},
	}),
	OrganizationCalendarInviteTemplateOutput: () => ({
		type: 'object',
		required: ['mode', 'template'],
		properties: {
			mode: {
				type: 'string',
				description:
					'Whether the organization uses the standard description or its custom default.',
				enum: ['inherit', 'custom'],
			},
			template: {
				type: 'string',
				nullable: true,
				description:
					'The organization default template, or null when the standard description is used.',
			},
		},
	}),
	OrganizationCalendarInvitesDataOutput: () => ({
		type: 'object',
		required: ['host', 'guest'],
		properties: {
			host: { $ref: 'OrganizationCalendarInviteTemplateOutput' },
			guest: { $ref: 'OrganizationCalendarInviteTemplateOutput' },
		},
	}),
	OrganizationCalendarInvitesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'OrganizationCalendarInvitesDataOutput' },
		},
	}),
	OrganizationMembershipOutput: () => ({
		type: 'object',
		required: [
			'id',
			'userId',
			'teamId',
			'accepted',
			'role',
			'user',
			'attributes',
		],
		properties: {
			id: { type: 'number' },
			userId: { type: 'number' },
			teamId: { type: 'number' },
			accepted: { type: 'boolean' },
			role: { type: 'string', enum: ['MEMBER', 'OWNER', 'ADMIN'] },
			disableImpersonation: { type: 'boolean' },
			user: { $ref: 'MembershipUserOutputDto' },
			attributes: {
				type: 'array',
				items: {
					oneOf: [
						{ $ref: 'TextAttribute' },
						{ $ref: 'DateAttribute' },
						{ $ref: 'NumberAttribute' },
						{ $ref: 'SingleSelectAttribute' },
						{ $ref: 'MultiSelectAttribute' },
					],
				},
			},
		},
	}),
	OrganizationSecondaryDomainOutput: () => ({
		type: 'object',
		required: [
			'id',
			'domain',
			'usernameSuffix',
			'verified',
			'verifiedAt',
			'createdAt',
			'verificationRecord',
		],
		properties: {
			id: { type: 'number' },
			domain: { type: 'string' },
			usernameSuffix: {
				type: 'string',
				description:
					'Usernames of members with this email domain end with -<usernameSuffix>',
			},
			verified: { type: 'boolean' },
			verifiedAt: { type: 'string', format: 'date-time', nullable: true },
			createdAt: { type: 'string', format: 'date-time' },
			verificationRecord: {
				description:
					'DNS record that must be published to verify ownership of the domain',
				allOf: [{ $ref: 'SecondaryDomainVerificationRecordOutput' }],
			},
		},
	}),
	OrganizationSecondaryDomainResponseOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrganizationSecondaryDomainOutput' },
		},
	}),
	OrganizationSecondaryDomainsResponseOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				items: { $ref: 'OrganizationSecondaryDomainOutput' },
			},
		},
	}),
	OrganizationUserMembershipOutput: () => ({
		type: 'object',
		required: ['id', 'accepted'],
		properties: { id: { type: 'number' }, accepted: { type: 'boolean' } },
	}),
	OutputAddressLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'address', 'public'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `address`',
			},
			address: { type: 'string', minLength: 1 },
			public: { type: 'boolean' },
		},
	}),
	OutputIntegrationLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'integration'],
		properties: {
			type: {
				type: 'string',
				description: 'Only allowed value for type is `integration`',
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
			link: { type: 'string', format: 'uri' },
			credentialId: {
				type: 'number',
				description: 'Credential ID associated with the integration',
			},
		},
	}),
	OutputLinkLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'link', 'public'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `link`',
			},
			link: { type: 'string', format: 'uri' },
			public: { type: 'boolean' },
		},
	}),
	OutputOrganizersDefaultAppLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `organizersDefaultApp`',
			},
		},
	}),
	OutputPhoneLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'phone', 'public'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `phone`',
			},
			phone: { type: 'string' },
			public: { type: 'boolean' },
		},
	}),
	OutputUnknownLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'location'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `unknown`',
			},
			location: { type: 'string' },
		},
	}),
	PaginationMeta: () => ({
		type: 'object',
		required: ['hasMore'],
		properties: {
			hasMore: {
				type: 'boolean',
				description: 'Whether more pages are available',
			},
			nextCursor: {
				type: 'string',
				description: 'Cursor for the next page, if available',
			},
		},
	}),
	PaginationMetaDto: () => ({
		type: 'object',
		required: [
			'totalItems',
			'remainingItems',
			'returnedItems',
			'itemsPerPage',
			'currentPage',
			'totalPages',
			'hasNextPage',
			'hasPreviousPage',
		],
		properties: {
			totalItems: {
				type: 'number',
				description:
					'The total number of items available across all pages, matching the query criteria.',
				minimum: 0,
			},
			remainingItems: {
				type: 'number',
				description:
					'The number of items remaining to be fetched *after* the current page. Calculated as: `totalItems - (skip + itemsPerPage)`.',
				minimum: 0,
			},
			returnedItems: {
				type: 'number',
				description: 'The number of items returned in the current page.',
				minimum: 0,
			},
			itemsPerPage: {
				type: 'number',
				description: 'The maximum number of items requested per page.',
				minimum: 1,
			},
			currentPage: {
				type: 'number',
				description: 'The current page number being returned.',
				minimum: 1,
			},
			totalPages: {
				type: 'number',
				description: 'The total number of pages available.',
				minimum: 0,
			},
			hasNextPage: {
				type: 'boolean',
				description:
					'Indicates if there is a subsequent page available after the current one.',
			},
			hasPreviousPage: {
				type: 'boolean',
				description:
					'Indicates if there is a preceding page available before the current one.',
			},
		},
	}),
	PathsWorkflowStepOutputDto: () => ({
		type: 'object',
		required: ['id', 'stepNumber', 'action', 'paths'],
		properties: {
			id: { type: 'number', description: 'Unique identifier of the step' },
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			action: {
				type: 'string',
				description:
					"The step that splits the workflow into conditional paths; include this step by id when updating the workflow's steps.",
				enum: ['paths'],
			},
			paths: {
				type: 'array',
				description:
					'The conditional paths this step splits into, in the order the canvas lays them out',
				items: { $ref: 'WorkflowStepPathOutputDto' },
			},
			pathId: {
				type: 'string',
				description:
					"Id of the conditional path this split itself belongs to, when it sits inside a filter's path. Absent at the top level.",
			},
		},
	}),
	PathsWorkflowStepOutputDto_2026_09_22: () => ({
		type: 'object',
		required: ['id', 'stepNumber', 'action', 'paths'],
		properties: {
			id: { type: 'number', description: 'Unique identifier of the step' },
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			action: {
				type: 'string',
				description:
					"The step that splits the workflow into conditional paths; include this step by id when updating the workflow's steps.",
				enum: ['paths'],
			},
			pathId: {
				type: 'string',
				description:
					"Id of the conditional path this split itself belongs to, when it sits inside a filter's path. Absent at the top level.",
			},
			paths: {
				type: 'array',
				items: { $ref: 'WorkflowStepPathOutputDto_2026_09_22' },
			},
		},
	}),
	PendingSecretDto: () => ({
		type: 'object',
		required: ['createdAt', 'expiresAt'],
		properties: {
			createdAt: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time a replacement secret was minted and is pending validation/promotion. Null when there is no pending secret in flight.',
			},
			expiresAt: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time the pending (not-yet-active) managed secret expires. Null when there is no pending secret in flight.',
			},
		},
	}),
	Primary: () => ({
		type: 'object',
		required: [
			'externalId',
			'primary',
			'readOnly',
			'isSelected',
			'credentialId',
		],
		properties: {
			externalId: { type: 'string' },
			integration: { type: 'string' },
			name: { type: 'string' },
			primary: { type: 'boolean', nullable: true },
			readOnly: { type: 'boolean' },
			email: { type: 'string' },
			isSelected: { type: 'boolean' },
			credentialId: { type: 'number' },
			delegationCredentialId: { type: 'string', nullable: true },
		},
	}),
	PrivateNoteMode: () => ({
		type: 'string',
		description:
			'How private notes are delivered: as an additional host event or by sending separate host and guest invites.',
		enum: ['duplicate_event', 'separate_events'],
	}),
	ProfileOutput: () => ({
		type: 'object',
		required: ['id', 'organizationId', 'userId'],
		properties: {
			id: { type: 'number', description: 'The ID of the profile of user' },
			organizationId: {
				type: 'number',
				description: 'The ID of the organization of user',
			},
			userId: { type: 'number', description: 'The IDof the user' },
			username: {
				type: 'string',
				nullable: true,
				description: 'The username of the user within the organization context',
			},
		},
	}),
	PublicEventTypeSequenceOutput: () => ({
		type: 'object',
		required: [
			'uid',
			'title',
			'description',
			'totalLengthMinutes',
			'segments',
			'bookingFields',
		],
		properties: {
			uid: { type: 'string', format: 'uuid' },
			title: { type: 'string' },
			description: { type: 'string', nullable: true },
			totalLengthMinutes: {
				type: 'number',
				description: 'The segments run back to back.',
			},
			segments: {
				type: 'array',
				items: { $ref: 'PublicEventTypeSequenceSegmentOutput' },
			},
			bookingFields: {
				type: 'array',
				description:
					"The questions the booker answers once for the whole sequence: each segment's booking fields merged by slug, without the location.",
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
		},
	}),
	PublicEventTypeSequenceResponseOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'PublicEventTypeSequenceOutput' },
		},
	}),
	PublicEventTypeSequenceSegmentOutput: () => ({
		type: 'object',
		required: [
			'position',
			'title',
			'lengthMinutes',
			'schedulingType',
			'fixedHosts',
		],
		properties: {
			position: {
				type: 'number',
				description: '0-based place in booking order.',
			},
			title: { type: 'string' },
			lengthMinutes: { type: 'number' },
			schedulingType: { type: 'string', enum: ['collective', 'roundRobin'] },
			fixedHosts: {
				type: 'array',
				description:
					'Who the segment is with: every host of a collective segment. Empty for a round-robin segment, whose host is picked from its pool when booking, and for a private team.',
				items: { $ref: 'EventTypeSequenceHostOutput' },
			},
		},
	}),
	RangeSlotsOutput_2024_09_04: () => ({ type: 'object', properties: {} }),
	RangeWindow_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'value'],
		properties: {
			type: {
				type: 'string',
				description:
					'Whether the window should be business days, calendar days or a range of dates',
				enum: ['range'],
			},
			value: {
				type: 'array',
				description: 'Date range for when this event can be booked.',
				minItems: 1,
				items: { type: 'string' },
			},
			disabled: { type: 'boolean' },
		},
	}),
	RawValueFieldValue_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'value'],
		properties: {
			type: {
				type: 'string',
				description:
					'Discriminator indicating this field holds a single plain-text value.',
				enum: ['rawValue'],
			},
			value: {
				type: 'string',
				description: 'The plain-text value of the field.',
			},
		},
	}),
	RawValuesFieldValue_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'values'],
		properties: {
			type: {
				type: 'string',
				description:
					'Discriminator indicating this field holds a list of plain-text values.',
				enum: ['rawValues'],
			},
			values: {
				type: 'array',
				description: 'List of plain-text values.',
				items: { type: 'string' },
			},
		},
	}),
	ReassignBookingOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ReassignedBookingOutput_2026_02_25' },
		},
	}),
	ReassignBookingOutput_2026_02_25: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ReassignedBookingOutput_2026_02_25' },
		},
	}),
	ReassignedBookingOutput_2026_02_25: () => ({
		type: 'object',
		required: ['bookingUid', 'reassignedTo'],
		properties: {
			bookingUid: {
				type: 'string',
				description:
					"The reassigned booking's uid. For a managed event booking this is a new uid, because the booking is recreated on the new host's event type.",
			},
			reassignedTo: { $ref: 'ReassignedToOutput_2026_02_25' },
		},
	}),
	ReassignedToOutput_2026_02_25: () => ({
		type: 'object',
		required: ['id', 'uuid', 'name', 'email', 'displayEmail'],
		properties: {
			id: { type: 'number' },
			uuid: { type: 'string', format: 'uuid' },
			name: { type: 'string' },
			email: { type: 'string' },
			displayEmail: {
				type: 'string',
				description: 'Clean email for display purposes',
			},
		},
	}),
	RecordDiscoverServiceRequestData: () => ({
		type: 'object',
		required: ['recorded', 'service', 'notify', 'matchedProviders'],
		properties: {
			recorded: {
				type: 'boolean',
				description:
					'Always true: the request is recorded, or the open request for the same need in the same region is returned.',
			},
			service: { type: 'string', description: 'The service as sent.' },
			notify: {
				type: 'string',
				description:
					'How the user hears back: an email to their account address when a matching provider joins.',
				enum: ['account_email'],
			},
			matchedProviders: {
				type: 'string',
				description:
					"Which new providers can trigger the email. `nearby_and_online`: providers in the user's launch region, and online providers in this online-friendly category (coaching, consulting, online services, software). `nearby`: providers in the user's launch region. `online_only`: only online providers, because the request is outside every launch region. `none`: no provider can, because the request is outside every launch region in a category booked in person; search the user's area with `GET /v2/discover/listings/search` and record it again with its `searchedArea`.",
				enum: ['nearby_and_online', 'nearby', 'online_only', 'none'],
			},
		},
	}),
	RecordDiscoverServiceRequestOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'RecordDiscoverServiceRequestData' },
		},
	}),
	RecordingItem: () => ({
		type: 'object',
		required: ['id', 'roomName', 'startTs', 'status', 'duration', 'shareToken'],
		properties: {
			id: { type: 'string' },
			roomName: { type: 'string' },
			startTs: { type: 'number' },
			status: { type: 'string' },
			maxParticipants: { type: 'number' },
			duration: { type: 'number' },
			shareToken: { type: 'string' },
			downloadLink: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'Temporary recording download URL. Valid for 1 hour; request fresh recordings after expiration.',
			},
			error: { type: 'string', nullable: true },
		},
	}),
	Recurrence_2024_06_14: () => ({
		type: 'object',
		required: ['interval', 'occurrences', 'frequency'],
		properties: {
			interval: {
				type: 'number',
				description: 'Repeats every {count} week | month | year',
				minimum: 1,
				maximum: 20,
			},
			occurrences: {
				type: 'number',
				description: 'Repeats for a maximum of {count} events',
				minimum: 1,
				maximum: 32,
			},
			frequency: { type: 'string', enum: ['yearly', 'monthly', 'weekly'] },
			disabled: { type: 'boolean' },
		},
	}),
	RecurringBookingOutput_2024_08_13: () => ({
		type: 'object',
		required: [
			'id',
			'uid',
			'title',
			'description',
			'hosts',
			'status',
			'start',
			'end',
			'duration',
			'eventTypeId',
			'eventType',
			'location',
			'absentHost',
			'createdAt',
			'updatedAt',
			'attendees',
			'bookingFieldsResponses',
			'recurringBookingUid',
		],
		properties: {
			id: { type: 'number' },
			uid: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string' },
			hosts: { type: 'array', items: { $ref: 'BookingHost' } },
			status: {
				type: 'string',
				description:
					'`awaiting_host` is an instant meeting that is live and waiting for a host to join.',
				enum: ['cancelled', 'accepted', 'rejected', 'pending', 'awaiting_host'],
			},
			cancellationReason: { type: 'string' },
			cancelledByEmail: { type: 'string', format: 'email' },
			reschedulingReason: { type: 'string' },
			rescheduledByEmail: { type: 'string', format: 'email' },
			rescheduledFromUid: {
				type: 'string',
				description:
					'UID of the previous booking from which this booking was rescheduled.',
			},
			rescheduledToUid: {
				type: 'string',
				description:
					'UID of the new booking to which this booking was rescheduled.',
			},
			start: { type: 'string', format: 'date-time' },
			end: { type: 'string', format: 'date-time' },
			duration: { type: 'number' },
			eventTypeId: {
				type: 'number',
				description:
					"Deprecated - rely on 'eventType' object containing the id instead.",
			},
			eventType: { $ref: 'EventType' },
			eventUuid: {
				type: 'string',
				nullable: true,
				description:
					'UUID of the Event this booking belongs to. Pass it to `GET /v2/events/{uuid}` to fetch the Event. `null` when the booking is not for an Event.',
			},
			meetingUrl: {
				type: 'string',
				format: 'uri',
				description: "Deprecated - rely on 'location' field instead.",
			},
			location: { type: 'string' },
			absentHost: { type: 'boolean' },
			createdAt: { type: 'string', format: 'date-time' },
			updatedAt: { type: 'string', format: 'date-time', nullable: true },
			metadata: { type: 'object', additionalProperties: { type: 'string' } },
			rating: { type: 'number' },
			icsUid: { type: 'string', description: 'UID of ICS event.' },
			attendees: { type: 'array', items: { $ref: 'BookingAttendee' } },
			guests: { type: 'array', items: { type: 'string' } },
			bookingFieldsResponses: {
				type: 'object',
				description:
					'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
				additionalProperties: true,
			},
			recurringBookingUid: { type: 'string' },
		},
	}),
	RegistrationCountsOutputDto: () => ({
		type: 'object',
		required: [
			'pendingApproval',
			'waitlisted',
			'pendingPayment',
			'offerExpired',
			'declined',
			'cancelled',
			'confirmed',
			'going',
			'checkedIn',
			'rsvpResponses',
			'byLocation',
		],
		properties: {
			pendingApproval: {
				type: 'number',
				description: 'Guests waiting for approval.',
			},
			waitlisted: { type: 'number', description: 'Guests on the waitlist.' },
			pendingPayment: {
				type: 'number',
				description: 'Guests sent a payment request who have not paid yet.',
			},
			offerExpired: {
				type: 'number',
				description: 'Guests whose payment request expired.',
			},
			declined: { type: 'number', description: 'Declined guests.' },
			cancelled: { type: 'number', description: 'Guests who cancelled.' },
			confirmed: {
				type: 'number',
				description: 'Confirmed guests, whatever their RSVP.',
			},
			going: {
				type: 'number',
				description: 'Confirmed guests who answered Yes.',
			},
			checkedIn: {
				type: 'number',
				description: 'Confirmed guests with a recorded door check-in.',
			},
			rsvpResponses: { $ref: 'RegistrationRsvpCountsOutputDto' },
			byLocation: {
				type: 'array',
				description: 'Seats held per location.',
				items: { $ref: 'RegistrationLocationCountOutputDto' },
			},
		},
	}),
	RegistrationCountsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'RegistrationCountsOutputDto' },
		},
	}),
	RegistrationDecisionOutcomeOutputDto: () => ({
		type: 'object',
		required: ['kind', 'registration'],
		properties: {
			kind: {
				type: 'string',
				description:
					'`confirmed` when the guest got a seat. `payment_pending` when a paid Event sent the guest a payment request; the guest is confirmed once they pay. `event_full_offer_waitlist` when the Event is full; the guest stays pending. `declined` when the guest was declined.',
				enum: [
					'confirmed',
					'payment_pending',
					'declined',
					'waitlisted',
					'event_full_offer_waitlist',
				],
			},
			registration: { $ref: 'RegistrationOutputDto' },
		},
	}),
	RegistrationDecisionOutcomeOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'RegistrationDecisionOutcomeOutputDto' },
		},
	}),
	RegistrationLocationCountOutputDto: () => ({
		type: 'object',
		required: ['locationId', 'count'],
		properties: {
			locationId: {
				type: 'string',
				nullable: true,
				description:
					'Event location id, or null for guests not registered for a location.',
			},
			count: {
				type: 'number',
				description:
					'Seats held at this location by confirmed guests and guests holding a seat while they pay or confirm.',
			},
		},
	}),
	RegistrationOutputDto: () => ({
		type: 'object',
		required: ['id', 'name', 'email', 'status', 'rsvpResponse', 'createdAt'],
		properties: {
			id: {
				type: 'string',
				description: 'Unique identifier of the registration.',
			},
			name: { type: 'string' },
			email: { type: 'string' },
			phoneNumber: { type: 'string', nullable: true },
			status: {
				type: 'string',
				enum: [
					'PENDING_APPROVAL',
					'WAITLISTED',
					'PENDING_PAYMENT',
					'PENDING_CONFIRMATION',
					'OFFER_EXPIRED',
					'CONFIRMED',
					'DECLINED',
					'CANCELLED',
					'RESERVED',
				],
			},
			rsvpResponse: { type: 'string', enum: ['YES', 'NO', 'MAYBE'] },
			responses: {
				type: 'object',
				nullable: true,
				description: 'Registration-form answers.',
			},
			locationId: { type: 'string', nullable: true },
			createdAt: { type: 'string', format: 'date-time' },
			checkedInAt: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'When a door check-in was recorded.',
			},
			checkedInByUserId: {
				type: 'number',
				nullable: true,
				description: 'Host who recorded the door check-in.',
			},
		},
	}),
	RegistrationRsvpCountsOutputDto: () => ({
		type: 'object',
		required: ['yes', 'no', 'maybe'],
		properties: {
			yes: {
				type: 'number',
				description: 'Guests who answered Yes, in any status.',
			},
			no: {
				type: 'number',
				description: 'Guests who answered No, in any status.',
			},
			maybe: {
				type: 'number',
				description: 'Guests who answered Maybe, in any status.',
			},
		},
	}),
	RemoveAppPushSubscriptionResponseDto: () => ({
		type: 'object',
		required: ['status', 'message'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			message: { type: 'string' },
		},
	}),
	RemoveContactOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'RemovedContactOutput' },
		},
	}),
	RemoveFieldOperationInput: () => ({
		type: 'object',
		required: ['type', 'fieldId'],
		properties: {
			type: { type: 'string', enum: ['remove'] },
			fieldId: {
				type: 'string',
				description: 'The question id from get_routing_form',
			},
		},
	}),
	RemoveImessageSubscriptionResponseDto: () => ({
		type: 'object',
		required: ['status', 'message'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			message: { type: 'string' },
		},
	}),
	RemoveRouteOperationInput: () => ({
		type: 'object',
		required: ['type', 'routeId'],
		properties: {
			type: { type: 'string', enum: ['remove'] },
			routeId: { type: 'string' },
		},
	}),
	RemoveSlackSubscriptionResponseDto: () => ({
		type: 'object',
		required: ['status', 'message'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			message: { type: 'string' },
		},
	}),
	RemoveTelegramSubscriptionResponseDto: () => ({
		type: 'object',
		required: ['status', 'message'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			message: { type: 'string' },
		},
	}),
	RemovedContactOutput: () => ({
		type: 'object',
		required: ['id'],
		properties: { id: { type: 'string' } },
	}),
	ReplaceRouteOperationInput: () => ({
		type: 'object',
		required: ['type', 'routeId', 'route'],
		properties: {
			type: { type: 'string', enum: ['replace'] },
			routeId: { type: 'string' },
			route: { $ref: 'DraftRouteInput' },
		},
	}),
	ReportFeedbackOutput: () => ({
		type: 'object',
		required: ['saved'],
		properties: { saved: { type: 'boolean' } },
	}),
	ReportOrgBookingData: () => ({
		type: 'object',
		required: [
			'success',
			'message',
			'bookingUid',
			'reportedCount',
			'cancelledCount',
		],
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful',
			},
			message: {
				type: 'string',
				description: 'A human-readable message describing the result',
			},
			bookingUid: {
				type: 'string',
				description: 'The UID of the reported booking',
			},
			reportedCount: {
				type: 'number',
				description: 'The number of booking reports created',
			},
			cancelledCount: {
				type: 'number',
				description: 'The number of bookings cancelled',
			},
		},
	}),
	ReportOrgBookingOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ReportOrgBookingData' },
		},
	}),
	RequestEmailVerificationOutput: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	RequestPhoneVerificationOutput: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	RequestRescheduleOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	RescheduleBookingInput_2024_08_13: () => ({
		type: 'object',
		required: ['start'],
		properties: {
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
		},
	}),
	RescheduleBookingOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				description:
					'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
				oneOf: [
					{ $ref: 'BookingOutput_2024_08_13' },
					{ $ref: 'RecurringBookingOutput_2024_08_13' },
					{ $ref: 'CreateSeatedBookingOutput_2024_08_13' },
					{ $ref: 'CreateRecurringSeatedBookingOutput_2024_08_13' },
				],
			},
		},
	}),
	RescheduleSeatedBookingInput_2024_08_13: () => ({
		type: 'object',
		required: ['start', 'seatUid'],
		properties: {
			start: {
				type: 'string',
				format: 'date-time',
				description: 'Start time in ISO 8601 format for the new booking',
			},
			rescheduledBy: {
				type: 'string',
				description:
					'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation. If event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type owner will have to confirm the rescheduled booking.',
			},
			seatUid: {
				type: 'string',
				description: 'Uid of the specific seat within booking.',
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
		},
	}),
	ReserveSlotOutputResponse_2024_09_04: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ReserveSlotOutput_2024_09_04' },
		},
	}),
	ReserveSlotOutput_2024_09_04: () => ({
		type: 'object',
		required: [
			'eventTypeId',
			'slotStart',
			'slotEnd',
			'slotDuration',
			'reservationUid',
			'reservationDuration',
			'reservationUntil',
		],
		properties: {
			eventTypeId: {
				type: 'number',
				description: 'The ID of the event type for which slot was reserved.',
			},
			slotStart: {
				type: 'string',
				format: 'date-time',
				description:
					'ISO 8601 datestring in UTC timezone representing available slot.',
			},
			slotEnd: {
				type: 'string',
				format: 'date-time',
				description:
					'ISO 8601 datestring in UTC timezone representing slot end.',
			},
			slotDuration: {
				type: 'number',
				description:
					"By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
			},
			reservationUid: {
				type: 'string',
				description:
					'The unique identifier of the reservation. Use it to update, get or delete the reservation.',
			},
			reservationDuration: {
				type: 'number',
				description:
					'For how many minutes the slot is reserved - for this long time noone else can book this event type at `start` time.',
			},
			reservationUntil: {
				type: 'string',
				format: 'date-time',
				description:
					'ISO 8601 datestring in UTC timezone representing time until which the slot is reserved.',
			},
		},
	}),
	ResetDelegationCredentialRotationOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				allOf: [{ $ref: 'MicrosoftDelegationCredentialOutput' }],
				oneOf: [{ $ref: 'MicrosoftDelegationCredentialOutput' }],
			},
		},
	}),
	ResponseSlotsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ResponseSlotsOutputData' },
		},
	}),
	ResponseSlotsOutputData: () => ({
		type: 'object',
		required: ['eventTypeId', 'slots'],
		properties: {
			eventTypeId: { type: 'number' },
			slots: {
				additionalProperties: true,
				oneOf: [
					{ $ref: 'SlotsOutput_2024_09_04' },
					{ $ref: 'RangeSlotsOutput_2024_09_04' },
				],
			},
		},
	}),
	RouteExampleInput: () => ({
		type: 'object',
		required: ['answers', 'expectedRoute'],
		properties: {
			answers: {
				type: 'object',
				additionalProperties: {
					oneOf: [
						{ type: 'string' },
						{ type: 'number' },
						{
							type: 'array',
							items: { oneOf: [{ type: 'string' }, { type: 'number' }] },
						},
					],
				},
			},
			expectedRoute: {
				type: 'string',
				nullable: true,
				description:
					"The route's exact name, or the event-type slug it redirects to. Null when the answers should fall through to the fallback; a route id is also accepted.",
			},
		},
	}),
	Routing: () => ({
		type: 'object',
		required: ['teamMemberIds'],
		properties: {
			queuedResponseId: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the queued form response. Only present if the form response was queued.',
			},
			responseId: {
				type: 'number',
				nullable: true,
				description: 'The ID of the routing form response.',
			},
			teamMemberIds: {
				type: 'array',
				description:
					'Array of team member IDs that were routed to handle this booking.',
				items: { type: 'number' },
			},
			teamMemberEmail: {
				type: 'string',
				description:
					'The email of the team member assigned to handle this booking.',
			},
			skipContactOwner: {
				type: 'boolean',
				description:
					'Whether to skip contact owner assignment from CRM integration.',
			},
			crmAppSlug: {
				type: 'string',
				description: 'The CRM application slug for integration.',
			},
			crmOwnerRecordType: {
				type: 'string',
				description: 'The CRM owner record type for contact assignment.',
			},
			crmRecordOwnerFallbackTeamMemberIds: {
				type: 'array',
				description:
					'Eligible CRM owner fallback team member IDs to pass to the booking API.',
				items: { type: 'number' },
			},
			crmRecordOwnerFallbackMode: {
				type: 'string',
				description:
					'The CRM owner fallback strategy used for this routing result.',
				enum: ['relationship', 'attributeRules'],
			},
		},
	}),
	RoutingFormFieldOptionInput: () => ({
		type: 'object',
		required: ['label'],
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'The option id from get_routing_form. Omit it for a new option.',
			},
			label: { type: 'string' },
		},
	}),
	RoutingFormFieldUpdateInput: () => ({
		type: 'object',
		properties: {
			label: { type: 'string' },
			identifier: { type: 'string' },
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description: "A hidden question can't be required.",
			},
			options: {
				type: 'array',
				description:
					'The complete option list in display order. A listed id keeps that option, renamed to its label; an existing option left out is removed.',
				minItems: 1,
				items: { $ref: 'RoutingFormFieldOptionInput' },
			},
		},
	}),
	RoutingFormOutput: () => ({
		type: 'object',
		required: [
			'name',
			'description',
			'position',
			'createdAt',
			'updatedAt',
			'userId',
			'teamId',
			'disabled',
			'id',
		],
		properties: {
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
			position: { type: 'number' },
			routes: {
				type: 'object',
				nullable: true,
				description: 'Routing form routes configuration',
				additionalProperties: true,
			},
			createdAt: { type: 'string', format: 'date-time' },
			updatedAt: { type: 'string', format: 'date-time' },
			fields: {
				type: 'object',
				nullable: true,
				description: 'Routing form fields configuration',
				additionalProperties: true,
			},
			userId: { type: 'number' },
			teamId: { type: 'number', nullable: true },
			disabled: { type: 'boolean' },
			settings: {
				type: 'object',
				nullable: true,
				description: 'Routing form settings',
				additionalProperties: true,
			},
			id: { type: 'string' },
		},
	}),
	RoutingFormResponseOutput: () => ({
		type: 'object',
		required: [
			'id',
			'formId',
			'formFillerId',
			'routedToBookingUid',
			'response',
			'createdAt',
		],
		properties: {
			id: { type: 'number' },
			formId: { type: 'string' },
			formFillerId: { type: 'string' },
			routedToBookingUid: { type: 'string' },
			response: { type: 'object', additionalProperties: true },
			createdAt: { type: 'string', format: 'date-time' },
		},
	}),
	RoutingFormWorkflowActivationOutputDto: () => ({
		type: 'object',
		properties: {
			isActiveOnAllRoutingForms: {
				type: 'boolean',
				description:
					'Whether the workflow is active for all routing forms associated with the team/user',
			},
			activeOnRoutingFormIds: {
				type: 'array',
				description:
					'List of Event Type IDs the workflow is specifically active on (if not active on all)',
				items: { type: 'string' },
			},
		},
	}),
	RoutingFormWorkflowOutput: () => ({
		type: 'object',
		required: ['id', 'name', 'type', 'activation', 'trigger', 'steps'],
		properties: {
			id: { type: 'number', description: 'Unique identifier of the workflow' },
			name: { type: 'string', description: 'Name of the workflow' },
			userId: {
				type: 'number',
				description: 'ID of the user who owns the workflow (if not team-owned)',
			},
			teamId: {
				type: 'number',
				description: 'ID of the team owning the workflow',
			},
			createdAt: {
				type: 'string',
				format: 'date-time',
				description: 'Timestamp of creation',
			},
			updatedAt: {
				type: 'string',
				format: 'date-time',
				description: 'Timestamp of last update',
			},
			type: {
				type: 'string',
				description: 'type of the workflow',
				enum: ['routing-form'],
			},
			activation: {
				description: 'Activation settings for the workflow',
				allOf: [{ $ref: 'RoutingFormWorkflowActivationOutputDto' }],
			},
			trigger: {
				description: 'Trigger configuration',
				allOf: [{ $ref: 'RoutingFormWorkflowTriggerOutputDto' }],
			},
			steps: {
				type: 'array',
				description:
					"Steps comprising the workflow. A workflow with conditional paths contains one paths step listing its branches, and a filter step for each gate; a workflow with lead enrichment contains one lead enrichment step; steps carrying a pathId only run when that path's conditions match.",
				items: {
					oneOf: [
						{ $ref: 'RoutingFormWorkflowStepOutputDto' },
						{ $ref: 'PathsWorkflowStepOutputDto' },
						{ $ref: 'FilterWorkflowStepOutputDto' },
						{ $ref: 'DelayWorkflowStepOutputDto' },
						{ $ref: 'LeadEnrichmentWorkflowStepOutputDto' },
					],
				},
			},
		},
	}),
	RoutingFormWorkflowStepOutputDto: () => ({
		type: 'object',
		required: [
			'id',
			'stepNumber',
			'recipient',
			'template',
			'sender',
			'message',
			'action',
		],
		properties: {
			id: { type: 'number', description: 'Unique identifier of the step' },
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			recipient: {
				type: 'string',
				description: 'Intended recipient type',
				enum: ['const', 'attendee', 'email', 'phone_number'],
			},
			email: {
				type: 'string',
				description: 'Verified email address if action is EMAIL_ADDRESS',
			},
			phone: {
				type: 'string',
				description:
					'Verified Phone if action is SMS_NUMBER or WHATSAPP_NUMBER',
			},
			phoneRequired: {
				type: 'boolean',
				description:
					'whether or not the attendees are required to provide their phone numbers when booking',
			},
			template: {
				type: 'string',
				description: 'Template type used',
				enum: [
					'reminder',
					'custom',
					'rescheduled',
					'completed',
					'rating',
					'cancelled',
				],
			},
			includeCalendarEvent: {
				type: 'boolean',
				description:
					'Whether a calendar event (.ics) was included (for email actions)',
			},
			skipNoShowAttendees: {
				type: 'boolean',
				description:
					'Whether an after-event attendee rating email skips attendees currently marked as no-show.',
			},
			sender: {
				type: 'string',
				description: 'Displayed sender name used for this step',
			},
			message: {
				description: 'Message content for this step',
				allOf: [{ $ref: 'WorkflowMessageOutputDto' }],
			},
			autoTranslateEnabled: {
				type: 'boolean',
				description:
					'Whether auto-translation of the workflow step content for attendees is enabled. Only available for organizations.',
			},
			sourceLocale: {
				type: 'string',
				nullable: true,
				description:
					"The source locale of the workflow step content used for auto-translation (e.g. 'en').",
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
				description:
					"Id of the conditional path this step belongs to; the step only runs when that path's conditions match. Absent for unconditional steps.",
			},
			action: {
				type: 'string',
				description: 'Action to perform',
				enum: ['email_attendee', 'email_address', 'sms_attendee', 'sms_number'],
			},
		},
	}),
	RoutingFormWorkflowTriggerOutputDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: ['formSubmitted', 'formSubmittedNoEvent'],
			},
			offset: {
				description:
					'Offset details (present for BEFORE_EVENT/AFTER_EVENT/FORM_SUBMITTED_NO_EVENT)',
				allOf: [{ $ref: 'WorkflowTriggerOffsetOutputDto' }],
			},
		},
	}),
	RoutingTraceDataOutput_2024_08_13: () => ({
		type: 'object',
		required: ['steps', 'groups'],
		properties: {
			steps: {
				type: 'array',
				items: { $ref: 'RoutingTraceStepOutput_2024_08_13' },
			},
			groups: {
				type: 'array',
				items: { $ref: 'RoutingTraceGroupOutput_2024_08_13' },
			},
			formSubmission: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'RoutingTraceFormSubmissionOutput_2024_08_13' }],
			},
		},
	}),
	RoutingTraceFormOutput_2024_08_13: () => ({
		type: 'object',
		required: ['name'],
		properties: {
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
		},
	}),
	RoutingTraceFormResponseOutput_2024_08_13: () => ({
		type: 'object',
		required: ['fieldId', 'label', 'displayValue'],
		properties: {
			fieldId: { type: 'string' },
			label: { type: 'string' },
			displayValue: { type: 'string' },
		},
	}),
	RoutingTraceFormSubmissionOutput_2024_08_13: () => ({
		type: 'object',
		required: ['form', 'responses'],
		properties: {
			form: { $ref: 'RoutingTraceFormOutput_2024_08_13' },
			responses: {
				type: 'array',
				items: { $ref: 'RoutingTraceFormResponseOutput_2024_08_13' },
			},
		},
	}),
	RoutingTraceGroupOutput_2024_08_13: () => ({
		type: 'object',
		required: ['round', 'domain', 'steps'],
		properties: {
			round: { type: 'string' },
			domain: { type: 'string' },
			steps: {
				type: 'array',
				items: { $ref: 'RoutingTraceStepOutput_2024_08_13' },
			},
		},
	}),
	RoutingTraceStepOutput_2024_08_13: () => ({
		type: 'object',
		required: ['message', 'round', 'domain', 'step', 'timestamp', 'data'],
		properties: {
			message: { type: 'string' },
			round: { type: 'string' },
			domain: { type: 'string' },
			step: { type: 'string' },
			timestamp: { type: 'number' },
			data: {
				type: 'object',
				description: 'Step-specific data payload',
				additionalProperties: true,
			},
		},
	}),
	RuleEvaluationOutput: () => ({
		type: 'object',
		required: [
			'id',
			'runId',
			'evaluationOrder',
			'attributeKey',
			'operator',
			'expectedValueType',
			'actualValueType',
			'passed',
			'createdAt',
		],
		properties: {
			id: {
				type: 'string',
				description: 'Unique identifier of the rule evaluation',
			},
			runId: { type: 'string', description: 'ID of the parent sync run' },
			ruleId: {
				type: 'string',
				nullable: true,
				description: 'ID of the matching rule, if any',
			},
			evaluationOrder: {
				type: 'number',
				description: 'Order in which this rule was evaluated',
			},
			attributeKey: {
				type: 'string',
				description: 'Attribute key that was evaluated',
			},
			operator: {
				type: 'string',
				description: 'Comparison operator used (e.g. EQUALS, CONTAINS)',
			},
			expectedValue: {
				type: 'string',
				nullable: true,
				description: 'Value the rule expected to match',
			},
			expectedValueType: {
				type: 'string',
				description: 'Data type of the expected value',
			},
			actualValue: {
				type: 'string',
				nullable: true,
				description: 'Actual value from the external provider',
			},
			actualValueType: {
				type: 'string',
				description: 'Data type of the actual value',
			},
			passed: {
				type: 'boolean',
				description: 'Whether the rule condition was satisfied',
			},
			createdAt: {
				type: 'string',
				description: 'When this evaluation was recorded',
			},
		},
	}),
	ScheduleAvailabilityInput_2024_06_11: () => ({
		type: 'object',
		required: ['days', 'startTime', 'endTime'],
		properties: {
			days: {
				type: 'array',
				description: 'Array of days when schedule is active.',
				items: {
					type: 'string',
					enum: [
						'Monday',
						'Tuesday',
						'Wednesday',
						'Thursday',
						'Friday',
						'Saturday',
						'Sunday',
					],
				},
			},
			startTime: {
				type: 'string',
				description:
					'startTime must be a valid time in format HH:MM e.g. 08:00',
			},
			endTime: {
				type: 'string',
				description: 'endTime must be a valid time in format HH:MM e.g. 15:00',
			},
		},
	}),
	ScheduleOutput_2024_06_11: () => ({
		type: 'object',
		required: [
			'id',
			'ownerId',
			'name',
			'timeZone',
			'availability',
			'isDefault',
			'overrides',
		],
		properties: {
			id: { type: 'number' },
			ownerId: { type: 'number' },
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
	}),
	ScheduleOverrideInput_2024_06_11: () => ({
		type: 'object',
		required: ['date', 'startTime', 'endTime'],
		properties: {
			date: { type: 'string' },
			startTime: {
				type: 'string',
				description:
					'startTime must be a valid time in format HH:MM e.g. 12:00',
			},
			endTime: {
				type: 'string',
				description: 'endTime must be a valid time in format HH:MM e.g. 13:00',
			},
		},
	}),
	SchedulingConfigData: () => ({
		type: 'object',
		required: [
			'eventTypeId',
			'schedulingType',
			'hosts',
			'assignAllTeamMembers',
		],
		properties: {
			eventTypeId: { type: 'number', description: 'Event type ID' },
			schedulingType: {
				type: 'string',
				description:
					'The scheduling type of this event type. Determines which fields are populated.',
				enum: ['roundRobin', 'collective', 'managed'],
			},
			hosts: {
				type: 'array',
				description: 'Array of hosts assigned to this event type',
				items: { $ref: 'SchedulingHost' },
			},
			assignAllTeamMembers: {
				type: 'boolean',
				description:
					'Whether all team members are automatically assigned as hosts',
			},
			hostGroups: {
				type: 'array',
				description:
					'Host groups for organizing round-robin hosts. Only present for roundRobin scheduling type.',
				items: { $ref: 'SchedulingHostGroup' },
			},
			rescheduleWithSameRoundRobinHost: {
				type: 'boolean',
				description:
					'Whether rescheduled events keep the same round-robin host. Only present for roundRobin scheduling type.',
			},
			allowRRHostChoiceOnReschedule: {
				type: 'boolean',
				description:
					'Whether the person rescheduling may choose between the original host and the whole team. Only present for roundRobin scheduling type.',
			},
			isRRWeightsEnabled: {
				type: 'boolean',
				description:
					'Whether round-robin weights are enabled for host distribution. Only present for roundRobin scheduling type.',
			},
			maxLeadThreshold: {
				type: 'number',
				nullable: true,
				description:
					"Max lead threshold for load-balanced distribution. null = 'maximize availability', number = 'load balancing'. Only present for roundRobin scheduling type.",
			},
			includeNoShowInRRCalculation: {
				type: 'boolean',
				description:
					'Whether no-show bookings are included in round-robin calculations. Only present for roundRobin scheduling type.',
			},
			crmRecordOwnerFallbackWindowHours: {
				type: 'number',
				nullable: true,
				description:
					'CRM record owner fallback window in hours. Only present for roundRobin scheduling type.',
			},
			crmRecordOwnerFallbackWindowSkipWeekends: {
				type: 'boolean',
				description:
					'Whether to exclude weekends from the CRM record owner fallback window calculation. Only present for roundRobin scheduling type.',
			},
		},
	}),
	SchedulingHost: () => ({
		type: 'object',
		required: ['userId', 'name', 'username', 'mandatory'],
		properties: {
			userId: { type: 'number', description: 'User ID of the host' },
			name: { type: 'string', description: 'Display name of the host' },
			username: { type: 'string', description: 'Username of the host' },
			mandatory: {
				type: 'boolean',
				description:
					'If true, this host is a fixed host who always attends (not in the round-robin rotation pool)',
			},
			priority: {
				type: 'string',
				nullable: true,
				description:
					'Priority level for round-robin distribution. Only present for roundRobin scheduling type.',
				enum: ['lowest', 'low', 'medium', 'high', 'highest'],
			},
			weight: {
				type: 'number',
				nullable: true,
				description:
					'Weight for round-robin distribution. Higher weight means more bookings assigned. Only present for roundRobin scheduling type.',
			},
			avatarUrl: { type: 'string', nullable: true },
			groupId: {
				type: 'string',
				nullable: true,
				description:
					'ID of the host group this host belongs to. Only present for roundRobin scheduling type.',
			},
		},
	}),
	SchedulingHostGroup: () => ({
		type: 'object',
		required: ['id', 'name'],
		properties: {
			id: { type: 'string', description: 'Unique ID of the host group' },
			name: { type: 'string', description: 'Name of the host group' },
		},
	}),
	SearchDiscoverListingsData: () => ({
		type: 'object',
		properties: {
			areaNeeded: {
				type: 'boolean',
				description:
					'Present, and true, only when nothing was searched. Without `areaNotFound`, no `area` was given and there is no saved ZIP code: search again with `area` set. With `areaNotFound`, see that field. No search fields are present then.',
			},
			areaNotFound: {
				type: 'boolean',
				description:
					'Present, and true, only with `areaNeeded`: the named `area`, or your saved ZIP code when no `area` was given, could not be found. Search again with a nearby city or a ZIP code, not the same place.',
			},
			totalMatches: {
				type: 'number',
				description: 'How many published listings matched.',
			},
			results: {
				type: 'array',
				description: 'Up to 8 matching listings, at most 2 per provider.',
				items: { $ref: 'DiscoverListingSearchResultOutput' },
			},
			searchedArea: {
				type: 'string',
				description:
					'The area in-person results were kept within; absent for an online or `anywhere` search.',
			},
			areaSource: {
				type: 'string',
				description:
					'Where `searchedArea` came from: `named` when you passed `area` or `neighborhood`, `saved` for your saved ZIP code. Absent with `searchedArea`.',
				enum: ['named', 'saved'],
			},
			ignoredFilters: {
				type: 'array',
				description:
					'Query parameters the search could not use and ignored, such as an unknown `neighborhood`, a `subcategory` outside its `category`, an `area` that could not be found, or `availableWithin`.',
				items: { type: 'string' },
			},
			widenedFrom: {
				type: 'string',
				description:
					'The neighborhood that had nothing, when the search widened to its whole region.',
			},
			broadenedFrom: {
				description:
					'When the search found nothing, it searched again with the category alone; these are the filters it dropped.',
				allOf: [{ $ref: 'DiscoverSearchBroadenedFromOutput' }],
			},
			webBusinesses: {
				type: 'array',
				description:
					'When no listing in the area matched, businesses found on the public web there that are not on Discover, each with an appointment email or phone. Absent when the web search is not configured or the search is online-only.',
				items: { $ref: 'DiscoverWebBusinessOutput' },
			},
		},
	}),
	SearchDiscoverListingsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'SearchDiscoverListingsData' },
		},
	}),
	SeatedAttendee: () => ({
		type: 'object',
		required: [
			'name',
			'email',
			'displayEmail',
			'timeZone',
			'absent',
			'seatUid',
			'bookingFieldsResponses',
		],
		properties: {
			name: { type: 'string' },
			email: { type: 'string' },
			displayEmail: {
				type: 'string',
				description: 'Clean email for display purposes',
			},
			timeZone: { type: 'string' },
			language: {
				type: 'string',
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
			absent: { type: 'boolean' },
			phoneNumber: { type: 'string' },
			seatUid: { type: 'string' },
			createdAt: {
				type: 'string',
				description:
					'The date and time when the attendee joined the seated booking.',
			},
			bookingFieldsResponses: {
				type: 'object',
				description:
					'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
				additionalProperties: true,
			},
			metadata: { type: 'object', additionalProperties: { type: 'string' } },
			status: {
				type: 'string',
				description:
					'Present on API version 2026-02-25 and later when this attendee was loaded from a cancelled seat. Omitted for occupied seats.',
				enum: ['cancelled'],
			},
			confirmationStatus: {
				type: 'string',
				description:
					'Confirmation verdict of this live seat. Omitted when the attendee has no live seat. An attendee loaded from a cancelled seat has status cancelled and does not include confirmationStatus.',
				enum: ['pending', 'accepted', 'rejected'],
			},
		},
	}),
	Seats_2024_06_14: () => ({
		type: 'object',
		required: ['seatsPerTimeSlot', 'showAttendeeInfo', 'showAvailabilityCount'],
		properties: {
			seatsPerTimeSlot: {
				type: 'number',
				description: 'Number of seats available per time slot',
				minimum: 1,
			},
			showAttendeeInfo: {
				type: 'boolean',
				description: 'Show attendee information to other guests',
			},
			showAvailabilityCount: {
				type: 'boolean',
				description: 'Display the count of available seats',
			},
			disabled: { type: 'boolean' },
		},
	}),
	SecondaryDomainVerificationRecordOutput: () => ({
		type: 'object',
		required: ['type', 'name', 'value'],
		properties: {
			type: { type: 'string', enum: ['TXT'] },
			name: { type: 'string' },
			value: { type: 'string' },
		},
	}),
	SecretDto: () => ({
		type: 'object',
		required: ['expiresAt'],
		properties: {
			expiresAt: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time the current active managed secret expires. Null if not yet known.',
			},
		},
	}),
	SelectedCalendarOutputDto: () => ({
		type: 'object',
		required: ['userId', 'integration', 'externalId', 'credentialId'],
		properties: {
			userId: { type: 'number' },
			integration: { type: 'string' },
			externalId: { type: 'string' },
			credentialId: { type: 'number', nullable: true },
		},
	}),
	SelectedCalendarOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'SelectedCalendarOutputDto' },
		},
	}),
	SendMessageOutputDto: () => ({
		type: 'object',
		required: [
			'id',
			'status',
			'recipientCount',
			'textRecipientCount',
			'skippedPhoneCount',
		],
		properties: {
			id: { type: 'string', description: 'Unique identifier of the message.' },
			status: {
				type: 'string',
				description:
					'`QUEUED` when the message is on its way, or waiting for its `scheduledAt`; `FAILED_TO_QUEUE` when it could not be queued and nothing was sent.',
				enum: ['QUEUED', 'FAILED_TO_QUEUE'],
			},
			scheduledAt: {
				type: 'string',
				format: 'date-time',
				description:
					'When the message will be sent. Present only for a scheduled message.',
			},
			recipientCount: {
				type: 'number',
				description: 'How many guests will be emailed.',
			},
			textRecipientCount: {
				type: 'number',
				description:
					'How many guests will be texted instead, because they have only a phone number.',
			},
			skippedPhoneCount: {
				type: 'number',
				description:
					'Guests in the segment who have only a phone number and will not be texted.',
			},
		},
	}),
	SendMessageOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'SendMessageOutputDto' },
		},
	}),
	SendVerificationEmailData: () => ({
		type: 'object',
		required: ['sent'],
		properties: { sent: { type: 'boolean' } },
	}),
	SendVerificationEmailOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'SendVerificationEmailData' },
		},
	}),
	SequenceBookingHostOutput: () => ({
		type: 'object',
		required: ['name'],
		properties: { name: { type: 'string', nullable: true } },
	}),
	SequenceBookingOutput: () => ({
		type: 'object',
		required: ['uid', 'start', 'end', 'segments'],
		properties: {
			uid: { type: 'string', description: "The booked loop's `uid`." },
			start: {
				type: 'string',
				format: 'date-time',
				description: 'When the first segment starts.',
			},
			end: {
				type: 'string',
				format: 'date-time',
				description: 'When the last segment ends.',
			},
			segments: {
				type: 'array',
				items: { $ref: 'SequenceBookingSegmentOutput' },
			},
		},
	}),
	SequenceBookingResponseOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'SequenceBookingOutput' },
		},
	}),
	SequenceBookingSegmentOutput: () => ({
		type: 'object',
		required: [
			'position',
			'bookingUid',
			'title',
			'status',
			'start',
			'end',
			'hosts',
		],
		properties: {
			position: {
				type: 'number',
				description: '0-based place in booking order.',
			},
			bookingUid: {
				type: 'string',
				description: "The segment's booking `uid`.",
			},
			title: { type: 'string' },
			status: {
				type: 'string',
				description:
					'`accepted`, or `pending` for a segment whose event type requires confirmation. A replay reads each booking as it is now, so it can also be `cancelled`, `rejected` or `awaiting_host`.',
				enum: ['accepted', 'pending', 'cancelled', 'rejected', 'awaiting_host'],
			},
			start: { type: 'string', format: 'date-time' },
			end: { type: 'string', format: 'date-time' },
			hosts: {
				type: 'array',
				description: 'Who the segment is with, its organizer first.',
				items: { $ref: 'SequenceBookingHostOutput' },
			},
		},
	}),
	SetDefaultConferencingAppOutputResponseDto: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	SetFallbackOperationInput: () => ({
		type: 'object',
		required: ['type', 'action'],
		properties: {
			type: { type: 'string', enum: ['setFallback'] },
			action: {
				oneOf: [
					{ $ref: 'EventTypeRedirectActionInput' },
					{ $ref: 'CustomPageMessageActionInput' },
					{ $ref: 'ExternalRedirectUrlActionInput' },
				],
			},
		},
	}),
	SingleSelectAttribute: () => ({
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
	Slot_2024_09_04: () => ({
		type: 'object',
		required: ['start'],
		properties: {
			start: { type: 'string', description: 'Start time of slot.' },
		},
	}),
	SlotsOutput_2024_09_04: () => ({ type: 'object', properties: {} }),
	StripConnectOutputDto: () => ({
		type: 'object',
		required: ['authUrl'],
		properties: { authUrl: { type: 'string' } },
	}),
	StripConnectOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'StripConnectOutputDto' },
		},
	}),
	StripCredentialsCheckOutputResponseDto: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	SystemAiAgentPhoneFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: {
				type: 'string',
				description:
					"Only allowed value is 'aiAgentCallPhoneNumber'. This field is added automatically by an AI-agent workflow. It may be echoed from a GET response in create, update, or replace bodies, but the API ignores it; targeted PATCH and DELETE operations reject it.",
			},
			slug: {
				type: 'string',
				description: "Only allowed value is 'aiAgentCallPhoneNumber'.",
			},
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.',
			},
		},
	}),
	SystemAiAgentPhoneFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description:
					'Phone-number field added automatically by an AI-agent workflow.',
			},
			slug: {
				type: 'string',
				description:
					'This workflow-added field always uses `aiAgentCallPhoneNumber` as its slug.',
			},
		},
	}),
	SystemAttendeePhoneFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: {
				type: 'string',
				description: "Only allowed value is 'attendeePhoneNumber'.",
			},
			slug: {
				type: 'string',
				description: "Only allowed value is 'attendeePhoneNumber'.",
			},
			required: {
				type: 'boolean',
				description:
					'To enable email-only bookings, set this to false and hidden to true, then pass an email default booking field with required: true and hidden: false.',
			},
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `&attendeePhoneNumber=+37122222222`, the phone field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemAttendeePhoneFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description:
					'Identifies this as the attendee phone number default booking field.',
			},
			slug: {
				type: 'string',
				description:
					'The default attendee phone field always uses `attendeePhoneNumber` as its slug.',
			},
		},
	}),
	SystemEmailFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: { type: 'string', description: "Only allowed value is 'email'." },
			slug: { type: 'string', description: "Only allowed value is 'email'." },
			label: { type: 'string' },
			required: {
				type: 'boolean',
				description:
					'To enable phone-only bookings, set this to false and hidden to true, then pass an attendeePhoneNumber default booking field with required: true and hidden: false.',
			},
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `&email=bob@gmail.com`, the email field will be prefilled with this value and disabled.',
			},
			excludeEmails: {
				type: 'array',
				description:
					'Bookers whose email matches an entry cannot book. Entries may be a bare domain (`example.com`), a domain with `@` (`@example.com`), or an exact address (`person@example.com`). Matching is case-insensitive.',
				items: { type: 'string' },
			},
			requireEmails: {
				type: 'array',
				description:
					'Only bookers whose email matches an entry can book. Entries may be a bare domain (`example.com`), a domain with `@` (`@example.com`), or an exact address (`person@example.com`). Matching is case-insensitive.',
				items: { type: 'string' },
			},
		},
	}),
	SystemEmailFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description: 'Identifies this as the email default booking field.',
			},
			slug: {
				type: 'string',
				description: 'The default email field always uses `email` as its slug.',
			},
			excludeEmails: {
				type: 'array',
				description:
					'Bookers whose email matches an entry cannot book. Entries may be a bare domain (`example.com`), a domain with `@` (`@example.com`), or an exact address (`person@example.com`). Matching is case-insensitive.',
				items: { type: 'string' },
			},
			requireEmails: {
				type: 'array',
				description:
					'Only bookers whose email matches an entry can book. Entries may be a bare domain (`example.com`), a domain with `@` (`@example.com`), or an exact address (`person@example.com`). Matching is case-insensitive.',
				items: { type: 'string' },
			},
		},
	}),
	SystemFullNameFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field', 'variant'],
		properties: {
			field: { type: 'string', description: "Only allowed value is 'name'." },
			slug: { type: 'string', description: "Only allowed value is 'name'." },
			variant: {
				type: 'string',
				description:
					"Only allowed value is 'fullName'. Used for having a single booking field for the attendee's full name.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `&name=bob`, the name field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemFullNameFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['field', 'slug', 'variant', 'disableOnPrefill'],
		properties: {
			field: {
				type: 'string',
				description: 'Identifies this as the name default booking field.',
			},
			slug: {
				type: 'string',
				description: 'The default name field always uses `name` as its slug.',
			},
			variant: {
				type: 'string',
				description: 'Single full-name input variant.',
				enum: ['fullName'],
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemGuestsFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: { type: 'string', description: "Only allowed value is 'guests'." },
			slug: { type: 'string', description: "Only allowed value is 'guests'." },
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `&guests=bob@cal.com`, the guests field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemGuestsFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description: 'Identifies this as the guests default booking field.',
			},
			slug: {
				type: 'string',
				description:
					'The default additional-guests field always uses `guests` as its slug.',
			},
		},
	}),
	SystemLocationFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: {
				type: 'string',
				description:
					"Only allowed value is 'location'. The Booker renders the location picker only when the event type has at least 2 location options.",
			},
			slug: {
				type: 'string',
				description: "Only allowed value is 'location'.",
			},
			label: { type: 'string' },
		},
	}),
	SystemLocationFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['field', 'slug'],
		properties: {
			field: {
				type: 'string',
				description:
					'Identifies this as the location default booking field. The Booker renders the location picker only when the event type has at least 2 location options.',
			},
			slug: {
				type: 'string',
				description:
					'The default location field always uses `location` as its slug.',
			},
			label: { type: 'string' },
		},
	}),
	SystemNotesFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: { type: 'string', description: "Only allowed value is 'notes'." },
			slug: { type: 'string', description: "Only allowed value is 'notes'." },
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `&notes=bring notebook`, the notes field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemNotesFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description: 'Identifies this as the notes default booking field.',
			},
			slug: {
				type: 'string',
				description:
					'The default additional-notes field always uses `notes` as its slug.',
			},
		},
	}),
	SystemRescheduleReasonFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: {
				type: 'string',
				description: "Only allowed value is 'rescheduleReason'.",
			},
			slug: {
				type: 'string',
				description: "Only allowed value is 'rescheduleReason'.",
			},
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `&rescheduleReason=travel`, the rescheduleReason field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemRescheduleReasonFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description:
					'Identifies this as the reschedule reason default booking field.',
			},
			slug: {
				type: 'string',
				description:
					'The default reschedule-reason field always uses `rescheduleReason` as its slug.',
			},
		},
	}),
	SystemSmsReminderFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: {
				type: 'string',
				description:
					"Only allowed value is 'smsReminderNumber'. This field is added automatically by an SMS workflow. It may be echoed from a GET response in create, update, or replace bodies, but the API ignores it; targeted PATCH and DELETE operations reject it.",
			},
			slug: {
				type: 'string',
				description: "Only allowed value is 'smsReminderNumber'.",
			},
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.',
			},
		},
	}),
	SystemSmsReminderFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description:
					'Phone-number field added automatically by an SMS workflow.',
			},
			slug: {
				type: 'string',
				description:
					'This workflow-added field always uses `smsReminderNumber` as its slug.',
			},
		},
	}),
	SystemSplitNameFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field', 'variant'],
		properties: {
			field: { type: 'string', description: "Only allowed value is 'name'." },
			slug: { type: 'string', description: "Only allowed value is 'name'." },
			variant: {
				type: 'string',
				description:
					"Only allowed value is 'splitName'. Used to have 2 booking fields — one for first name and one for last name.",
			},
			firstNameLabel: { type: 'string' },
			firstNamePlaceholder: { type: 'string' },
			lastNameLabel: { type: 'string' },
			lastNamePlaceholder: { type: 'string' },
			lastNameRequired: {
				type: 'boolean',
				description:
					'Whether the last name sub-field is required. The first name sub-field is always required and cannot be configured.',
			},
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `?name=John%20Doe`, the first name and last name fields will be prefilled with these values and disabled. The value may also be a JSON object such as `{"firstName":"John","lastName":"Doe"}`.',
			},
		},
	}),
	SystemSplitNameFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: [
			'field',
			'slug',
			'variant',
			'lastNameRequired',
			'disableOnPrefill',
		],
		properties: {
			field: {
				type: 'string',
				description: 'Identifies this as the name default booking field.',
			},
			slug: {
				type: 'string',
				description: 'The default name field always uses `name` as its slug.',
			},
			variant: {
				type: 'string',
				description:
					"The booking page displays separate fields for the attendee's first and last names.",
				enum: ['splitName'],
			},
			firstNameLabel: { type: 'string' },
			firstNamePlaceholder: { type: 'string' },
			lastNameLabel: { type: 'string' },
			lastNamePlaceholder: { type: 'string' },
			lastNameRequired: {
				type: 'boolean',
				description: 'Whether the last name sub-field is required.',
			},
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemTitleFieldInput_2026_06_12: () => ({
		type: 'object',
		required: ['field'],
		properties: {
			field: { type: 'string', description: "Only allowed value is 'title'." },
			slug: { type: 'string', description: "Only allowed value is 'title'." },
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if URL contains query parameter `&title=journey`, the title field will be prefilled with this value and disabled.',
			},
		},
	}),
	SystemTitleFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: ['required', 'hidden', 'disableOnPrefill', 'field', 'slug'],
		properties: {
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			label: { type: 'string' },
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			field: {
				type: 'string',
				description: 'Identifies this as the title default booking field.',
			},
			slug: {
				type: 'string',
				description:
					'The default booking title field always uses `title` as its slug.',
			},
		},
	}),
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
};
