// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type { OpenApiSchema } from './manifest';
export const definitionData1: Record<string, () => OpenApiSchema> = {
	CustomUrlFieldOutput_2026_06_12: () => ({
		type: 'object',
		required: [
			'field',
			'slug',
			'label',
			'required',
			'hidden',
			'disableOnPrefill',
			'type',
		],
		properties: {
			field: {
				type: 'string',
				description: 'Identifies this as a custom booking field.',
			},
			slug: {
				type: 'string',
				description: 'Unique slug identifier for this custom field.',
			},
			label: { type: 'string' },
			required: { type: 'boolean' },
			hidden: {
				type: 'boolean',
				description:
					"Hide this booking field from the booking page while keeping it in the event type's settings. Hidden fields are only returned to callers authorized on the event type.",
			},
			placeholder: { type: 'string' },
			disableOnPrefill: {
				type: 'boolean',
				description:
					'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value. For example, if the slug is `my-field` and the URL contains `&my-field=value`, the field will be prefilled with this value and disabled.',
			},
			showWhen: { $ref: 'BookingFieldShowWhenOutput_2026_06_12' },
			type: {
				type: 'string',
				description: 'A URL input on the booking page.',
				enum: ['url'],
			},
		},
	}),
	Data: () => ({
		type: 'object',
		required: ['callId'],
		properties: { callId: { type: 'string' }, agentId: { type: 'string' } },
	}),
	DateAttribute: () => ({
		type: 'object',
		required: ['id', 'name', 'type', 'option', 'optionId'],
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			type: {
				type: 'string',
				description: 'Identifies a calendar-date attribute assignment.',
				enum: ['date'],
			},
			option: {
				type: 'string',
				format: 'date',
				description:
					'Calendar date in YYYY-MM-DD format, with no time or time zone.',
			},
			optionId: {
				type: 'string',
				description:
					'ID of the stored attribute option containing this calendar date.',
			},
		},
	}),
	DeclineBookingSeatsData_2024_08_13: () => ({
		type: 'object',
		required: ['declinedSeatUids'],
		properties: {
			declinedSeatUids: {
				type: 'array',
				description:
					'Seat UIDs that were waiting or confirmed and are now declined. Seats that were already declined are omitted.',
				items: { type: 'string' },
			},
		},
	}),
	DeclineBookingSeatsOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DeclineBookingSeatsData_2024_08_13' },
		},
	}),
	DefaultConferencingAppsOutputDto: () => ({
		type: 'object',
		properties: { appSlug: { type: 'string' }, appLink: { type: 'string' } },
	}),
	DelayWorkflowStepOutputDto: () => ({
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
					"A wait before the next sending step. Its duration is read-only through the API and can only be edited in the Cal.com app; include this step by id when updating the workflow's steps.",
				enum: ['delay'],
			},
			delay: {
				description:
					'How long this step waits. Absent when the step has no stored duration.',
				allOf: [{ $ref: 'WorkflowDelayDurationOutputDto' }],
			},
			pathId: {
				type: 'string',
				description:
					'Id of the conditional path this delay belongs to, when it sits inside a split branch or a filter. Absent at the top level.',
			},
		},
	}),
	DelegationCredentialVerificationOutput: () => ({
		type: 'object',
		required: [
			'verified',
			'errorCode',
			'errorMessage',
			'impersonatedEmailMatchesDomain',
		],
		properties: {
			verified: {
				type: 'boolean',
				description: 'Whether the workspace accepted the delegation credential',
			},
			errorCode: {
				type: 'string',
				nullable: true,
				description: 'Classified reason the check failed; null when verified',
			},
			errorMessage: {
				type: 'string',
				nullable: true,
				description:
					'Human-readable reason the check failed; null when verified',
			},
			impersonatedEmailMatchesDomain: {
				type: 'boolean',
				description:
					"Whether the authenticated user's email is on the delegation credential's domain. The check impersonates that user, so false usually explains a failure.",
			},
		},
	}),
	DelegationCredentialWithClientIdOutput: () => ({
		type: 'object',
		required: [
			'id',
			'enabled',
			'domain',
			'organizationId',
			'workspacePlatform',
			'createdAt',
			'updatedAt',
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
			serviceAccountClientId: {
				type: 'string',
				nullable: true,
				description:
					"The client id of the service account associated with the delegation credential. The service account's private key is never returned.",
			},
		},
	}),
	DeleteAttributeOptionOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OptionOutput' },
		},
	}),
	DeleteData_2024_06_14: () => ({
		type: 'object',
		required: ['id', 'lengthInMinutes', 'title', 'slug'],
		properties: {
			id: { type: 'number' },
			lengthInMinutes: { type: 'number' },
			title: { type: 'string' },
			slug: { type: 'string' },
		},
	}),
	DeleteDelegationCredentialOutput: () => ({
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
	DeleteEventCoverImageOutputDto: () => ({
		type: 'object',
		required: ['coverImageUrl'],
		properties: {
			coverImageUrl: {
				type: 'string',
				nullable: true,
				description: 'Always `null` once removed.',
			},
		},
	}),
	DeleteEventCoverImageOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DeleteEventCoverImageOutputDto' },
		},
	}),
	DeleteEventOutputDto: () => ({
		type: 'object',
		required: ['uuid'],
		properties: {
			uuid: {
				type: 'string',
				description: 'Unique identifier of the deleted Event.',
			},
		},
	}),
	DeleteEventOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DeleteEventOutputDto' },
		},
	}),
	DeleteEventTypeOutput_2024_06_14: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DeleteData_2024_06_14' },
		},
	}),
	DeleteLinkData: () => ({
		type: 'object',
		required: ['lengthInMinutes', 'title', 'uuid', 'slug'],
		properties: {
			lengthInMinutes: { type: 'number' },
			title: { type: 'string' },
			uuid: { type: 'string', format: 'uuid' },
			slug: { type: 'string' },
		},
	}),
	DeleteLinkOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DeleteLinkData' },
		},
	}),
	DeleteManyWebhooksOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'string' },
		},
	}),
	DeleteOrgMembership: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrganizationMembershipOutput' },
		},
	}),
	DeleteOrgRoleOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrgRoleOutput' },
		},
	}),
	DeleteOrganizationAttributesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'Attribute' },
		},
	}),
	DeletePrivateLinkOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', description: 'Response status' },
			data: {
				type: 'object',
				description: 'Deleted link information',
				properties: { linkId: { type: 'string' }, message: { type: 'string' } },
			},
		},
	}),
	DeleteScheduleOutput_2024_06_11: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	DeleteTeamEventTypeOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DeletedTeamEventTypeData' },
		},
	}),
	DeleteTeamMembershipOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamMembershipOutput' },
		},
	}),
	DeleteTeamRoleOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamRoleOutput' },
		},
	}),
	DeletedCalendarCredentialsOutputDto: () => ({
		type: 'object',
		required: ['id', 'type', 'userId', 'teamId', 'appId', 'invalid'],
		properties: {
			id: { type: 'number' },
			type: { type: 'string' },
			userId: { type: 'number', nullable: true },
			teamId: { type: 'number', nullable: true },
			appId: { type: 'string', nullable: true },
			invalid: { type: 'boolean', nullable: true },
		},
	}),
	DeletedCalendarCredentialsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DeletedCalendarCredentialsOutputDto' },
		},
	}),
	DeletedTeamEventTypeData: () => ({
		type: 'object',
		required: ['id', 'title'],
		properties: { id: { type: 'number' }, title: { type: 'string' } },
	}),
	DestinationCalendar: () => ({
		type: 'object',
		required: [
			'id',
			'integration',
			'externalId',
			'primaryEmail',
			'userId',
			'eventTypeId',
			'credentialId',
		],
		properties: {
			id: { type: 'number' },
			integration: { type: 'string' },
			externalId: { type: 'string' },
			primaryEmail: { type: 'string', nullable: true },
			userId: { type: 'number', nullable: true },
			eventTypeId: { type: 'number', nullable: true },
			credentialId: { type: 'number', nullable: true },
			delegationCredentialId: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			primary: { type: 'boolean' },
			readOnly: { type: 'boolean' },
			email: { type: 'string' },
			integrationTitle: { type: 'string' },
		},
	}),
	DestinationCalendar_2024_06_14: () => ({
		type: 'object',
		required: ['integration', 'externalId'],
		properties: {
			integration: {
				type: 'string',
				description:
					'The integration type of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the integration type of your connected calendars.',
			},
			externalId: {
				type: 'string',
				description:
					'The external ID of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the external IDs of your connected calendars.',
			},
		},
	}),
	DestinationCalendarsOutputDto: () => ({
		type: 'object',
		required: ['userId', 'integration', 'externalId', 'credentialId'],
		properties: {
			userId: { type: 'number' },
			integration: { type: 'string' },
			externalId: { type: 'string' },
			credentialId: { type: 'number', nullable: true },
		},
	}),
	DestinationCalendarsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DestinationCalendarsOutputDto' },
		},
	}),
	DiffFieldValue_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'previous', 'next'],
		properties: {
			type: {
				type: 'string',
				description:
					'Discriminator indicating this field contains a JSON diff of complex (object/array) values.',
				enum: ['diff'],
			},
			previous: {
				type: 'string',
				description: 'JSON-stringified previous value.',
			},
			next: { type: 'string', description: 'JSON-stringified new value.' },
		},
	}),
	DisableCancellingOutput_2024_06_14: () => ({
		type: 'object',
		properties: {
			disabled: {
				type: 'boolean',
				description:
					'If true, cancelling is always disabled for this event type.',
			},
		},
	}),
	DisableCancelling_2024_06_14: () => ({
		type: 'object',
		properties: {
			disabled: {
				type: 'boolean',
				description:
					'If true, cancelling is always disabled for this event type.',
			},
		},
	}),
	DisableReschedulingOutput_2024_06_14: () => ({
		type: 'object',
		properties: {
			disabled: {
				type: 'boolean',
				description:
					'If true, rescheduling is always disabled for this event type.',
			},
			minutesBefore: {
				type: 'number',
				description:
					'Rescheduling is disabled when less than the specified number of minutes before the meeting.',
				minimum: 1,
			},
		},
	}),
	DisableRescheduling_2024_06_14: () => ({
		type: 'object',
		properties: {
			disabled: {
				type: 'boolean',
				description:
					'If true, rescheduling is always disabled for this event type.',
			},
			minutesBefore: {
				type: 'number',
				description:
					'Disable rescheduling when less than the specified number of minutes before the meeting. If set, `disabled` should be false or undefined.',
				minimum: 1,
			},
		},
	}),
	Disabled_2024_06_14: () => ({
		type: 'object',
		required: ['disabled'],
		properties: {
			disabled: {
				type: 'boolean',
				description:
					'Only acceptable value for the `disabled` property is `true`. It is used to reset the value of the property for which previously an object containing specific settings was passed.',
			},
		},
	}),
	DisconnectConferencingAppOutputResponseDto: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	DiscoverFavoriteOutput: () => ({
		type: 'object',
		required: [
			'listingId',
			'service',
			'provider',
			'priceInCents',
			'currency',
			'price',
			'newClientDiscountPercent',
			'rating',
			'reviewCount',
			'verified',
			'durationMinutes',
			'online',
			'city',
			'neighborhood',
			'timeZone',
			'category',
			'subcategory',
			'headline',
			'bookingUrl',
		],
		properties: {
			listingId: { type: 'number', description: 'The Discover listing id.' },
			service: {
				type: 'string',
				description: "The service's name, as its card shows it.",
			},
			provider: {
				type: 'string',
				nullable: true,
				description: "The provider's name; null when the listing shows none.",
			},
			priceInCents: {
				type: 'number',
				nullable: true,
				description:
					"The price in the currency's minor unit; null when no price is listed, which is not free.",
			},
			currency: {
				type: 'string',
				description: "The price's ISO 4217 currency code.",
			},
			price: {
				type: 'string',
				description:
					'The price as the card shows it: a formatted amount, `free`, or `not listed`.',
			},
			newClientDiscountPercent: {
				type: 'number',
				nullable: true,
				description:
					'The discount, in percent, a new client gets when booking through Discover; null when none.',
			},
			rating: {
				type: 'number',
				nullable: true,
				description:
					"The provider's aggregate rating out of 5; null when unrated.",
			},
			reviewCount: {
				type: 'number',
				nullable: true,
				description:
					'How many reviews the rating is based on; null when unrated.',
			},
			verified: {
				type: 'boolean',
				description: 'Whether the provider is verified.',
			},
			durationMinutes: {
				type: 'number',
				description: "The service's length in minutes.",
			},
			online: {
				type: 'boolean',
				description: 'Whether the service is online rather than at a place.',
			},
			city: {
				type: 'string',
				nullable: true,
				description:
					'The city the card shows; null for an online listing or one whose city is not shown.',
			},
			neighborhood: {
				type: 'string',
				nullable: true,
				description:
					'The neighborhood the card shows; null when none, or when city is null.',
			},
			timeZone: {
				type: 'string',
				nullable: true,
				description: "The business's IANA time zone; null when unknown.",
			},
			category: {
				type: 'string',
				description: "The saved service's Discover category.",
			},
			subcategory: { type: 'string', nullable: true },
			headline: {
				type: 'string',
				nullable: true,
				description: "The provider's public listing headline.",
			},
			bookingUrl: {
				type: 'string',
				nullable: true,
				description: "The service's attributed booking URL.",
			},
		},
	}),
	DiscoverListingOutput: () => ({
		type: 'object',
		required: [
			'listingId',
			'service',
			'provider',
			'priceInCents',
			'currency',
			'price',
			'newClientDiscountPercent',
			'rating',
			'reviewCount',
			'verified',
			'durationMinutes',
			'online',
			'city',
			'neighborhood',
			'timeZone',
		],
		properties: {
			listingId: { type: 'number', description: 'The Discover listing id.' },
			service: {
				type: 'string',
				description: "The service's name, as its card shows it.",
			},
			provider: {
				type: 'string',
				nullable: true,
				description: "The provider's name; null when the listing shows none.",
			},
			priceInCents: {
				type: 'number',
				nullable: true,
				description:
					"The price in the currency's minor unit; null when no price is listed, which is not free.",
			},
			currency: {
				type: 'string',
				description: "The price's ISO 4217 currency code.",
			},
			price: {
				type: 'string',
				description:
					'The price as the card shows it: a formatted amount, `free`, or `not listed`.',
			},
			newClientDiscountPercent: {
				type: 'number',
				nullable: true,
				description:
					'The discount, in percent, a new client gets when booking through Discover; null when none.',
			},
			rating: {
				type: 'number',
				nullable: true,
				description:
					"The provider's aggregate rating out of 5; null when unrated.",
			},
			reviewCount: {
				type: 'number',
				nullable: true,
				description:
					'How many reviews the rating is based on; null when unrated.',
			},
			verified: {
				type: 'boolean',
				description: 'Whether the provider is verified.',
			},
			durationMinutes: {
				type: 'number',
				description: "The service's length in minutes.",
			},
			online: {
				type: 'boolean',
				description: 'Whether the service is online rather than at a place.',
			},
			city: {
				type: 'string',
				nullable: true,
				description:
					'The city the card shows; null for an online listing or one whose city is not shown.',
			},
			neighborhood: {
				type: 'string',
				nullable: true,
				description:
					'The neighborhood the card shows; null when none, or when city is null.',
			},
			timeZone: {
				type: 'string',
				nullable: true,
				description: "The business's IANA time zone; null when unknown.",
			},
			nextAvailableChecked: {
				type: 'boolean',
				description:
					'Only with `includeNextAvailable`: whether the earliest open slot was looked up. False past the first 10 listings.',
			},
			nextAvailableSlot: {
				type: 'string',
				nullable: true,
				description:
					'Only with `includeNextAvailable`: the ISO 8601 start of the earliest open slot in the next 7 days; null when none or not checked.',
			},
		},
	}),
	DiscoverListingSearchResultOutput: () => ({
		type: 'object',
		required: [
			'listingId',
			'title',
			'description',
			'provider',
			'avatarUrl',
			'category',
			'subcategory',
			'city',
			'neighborhood',
			'timeZone',
			'latitude',
			'longitude',
			'distanceMiles',
			'durationMinutes',
			'priceInCents',
			'currency',
			'price',
			'rating',
			'reviewCount',
			'openNow',
			'verified',
			'newClientDiscountPercent',
			'path',
			'pageUrl',
			'bookingUrl',
			'nextAvailableSlot',
			'nextAvailableSlotLocal',
			'nextAvailableSlotTimeZone',
		],
		properties: {
			listingId: {
				type: 'number',
				description:
					'The Discover listing id, which `GET /v2/discover/listings` reads.',
			},
			title: { type: 'string', description: "The service's name." },
			description: {
				type: 'string',
				nullable: true,
				description: "The listing's description; null when it has none.",
			},
			provider: {
				type: 'string',
				nullable: true,
				description: "The provider's name; null when the listing shows none.",
			},
			avatarUrl: {
				type: 'string',
				nullable: true,
				description: "The provider's avatar or team logo URL; null when none.",
			},
			category: {
				type: 'string',
				description: "The listing's category.",
				enum: [
					'MEDICAL',
					'BARBERS',
					'COACHING',
					'CONSULTING',
					'LESSONS',
					'PETS',
					'SPORTS',
					'DANCE',
					'SOCIAL',
					'ONLINE_SERVICES',
					'SAAS',
					'HOME_SERVICES',
					'OTHER',
				],
			},
			subcategory: {
				type: 'string',
				nullable: true,
				description: "The listing's subcategory slug; null when none.",
			},
			city: {
				type: 'string',
				nullable: true,
				description:
					"The city the listing's card shows; null for an online listing.",
			},
			neighborhood: {
				type: 'string',
				nullable: true,
				description:
					"The listing's neighborhood; null for an online listing or when none is known.",
			},
			timeZone: {
				type: 'string',
				nullable: true,
				description:
					"The business's IANA time zone, which an in-person slot is shown in; null for an online listing.",
			},
			latitude: {
				type: 'number',
				nullable: true,
				description:
					"The listing's public, rounded latitude; null when the business is not geocoded.",
			},
			longitude: {
				type: 'number',
				nullable: true,
				description:
					"The listing's public, rounded longitude; null when the business is not geocoded.",
			},
			distanceMiles: {
				type: 'number',
				nullable: true,
				description:
					"Miles from the searched area's centre to the listing, to one decimal; null without an area or a location.",
			},
			durationMinutes: {
				type: 'number',
				description: "The session's length in minutes.",
			},
			priceInCents: {
				type: 'number',
				nullable: true,
				description:
					"The price in the currency's minor unit; null when no price is listed, which is not free.",
			},
			currency: {
				type: 'string',
				description: "The price's ISO 4217 currency code.",
			},
			price: {
				type: 'string',
				description:
					'The price in words: an amount with its currency, `free`, or `not listed`.',
			},
			rating: {
				type: 'number',
				nullable: true,
				description:
					"The provider's aggregate rating out of 5; null when unrated.",
			},
			reviewCount: {
				type: 'number',
				nullable: true,
				description:
					'How many reviews the rating is based on; null when unrated.',
			},
			openNow: {
				type: 'boolean',
				description: 'Whether the business is open now.',
			},
			verified: {
				type: 'boolean',
				description: 'Whether the provider is verified.',
			},
			newClientDiscountPercent: {
				type: 'number',
				nullable: true,
				description:
					'The discount, in percent, a new client gets on a first visit booked through Discover; null when none.',
			},
			path: {
				type: 'string',
				nullable: true,
				description:
					"The listing's Discover page path on the web app; null when the provider has no Discover page.",
			},
			pageUrl: {
				type: 'string',
				nullable: true,
				description:
					"The absolute URL of `path`, whose link preview shows the listing's first photo; null when the provider has no Discover page.",
			},
			bookingUrl: {
				type: 'string',
				nullable: true,
				description:
					"The listing's booking page, attributed to Discover so its new-client discount applies; null when the listing has no booking page.",
			},
			nextAvailableSlot: {
				type: 'string',
				nullable: true,
				description:
					'The ISO 8601 start of the earliest open slot in the searched window; null when none was found.',
			},
			nextAvailableSlotLocal: {
				type: 'string',
				nullable: true,
				description:
					"That slot as the listing's card shows it, in `timeZone`, else your saved time zone; null when none.",
			},
			nextAvailableSlotTimeZone: {
				type: 'string',
				nullable: true,
				description:
					'The time zone abbreviation `nextAvailableSlotLocal` is in; null when none.',
			},
		},
	}),
	DiscoverSearchBroadenedFromOutput: () => ({
		type: 'object',
		properties: {
			subcategory: {
				type: 'string',
				description: 'The subcategory the search dropped.',
			},
			query: {
				type: 'string',
				description: 'The free text the search dropped.',
			},
		},
	}),
	DiscoverWebBusinessOutput: () => ({
		type: 'object',
		required: [
			'name',
			'url',
			'description',
			'appointmentEmails',
			'appointmentPhones',
		],
		properties: {
			name: {
				type: 'string',
				description: "The business's name, from its website.",
			},
			url: {
				type: 'string',
				description: 'The page the business was found on.',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'What the page says the business offers; null when it says nothing usable.',
			},
			appointmentEmails: {
				type: 'array',
				description:
					"Email addresses the business's page offers for making an appointment.",
				items: { type: 'string' },
			},
			appointmentPhones: {
				type: 'array',
				description:
					"Phone numbers the business's page offers for making an appointment.",
				items: { type: 'string' },
			},
		},
	}),
	DismissContactSuggestionOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DismissedContactSuggestionOutput' },
		},
	}),
	DismissedContactSuggestionOutput: () => ({
		type: 'object',
		required: ['email'],
		properties: {
			email: {
				type: 'string',
				description: 'The email address that was dismissed.',
			},
		},
	}),
	DraftConditionInput: () => ({
		type: 'object',
		required: ['field', 'operator'],
		properties: {
			field: { type: 'string' },
			operator: {
				type: 'string',
				enum: [
					'equals',
					'not_equals',
					'contains',
					'not_contains',
					'starts_with',
					'ends_with',
					'is_empty',
					'is_not_empty',
					'greater_than',
					'less_than',
					'greater_or_equal',
					'less_or_equal',
					'between',
					'all_in',
					'not_all_in',
				],
			},
			value: {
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
	}),
	DraftMemberFilterConditionInput: () => ({
		type: 'object',
		required: ['attribute', 'operator'],
		properties: {
			attribute: { type: 'string' },
			operator: {
				type: 'string',
				enum: [
					'equals',
					'not_equals',
					'contains',
					'not_contains',
					'starts_with',
					'ends_with',
					'is_empty',
					'is_not_empty',
					'greater_than',
					'less_than',
					'greater_or_equal',
					'less_or_equal',
					'between',
					'all_in',
					'not_all_in',
				],
			},
			value: {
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
	}),
	DraftMemberFilterInput: () => ({
		type: 'object',
		required: ['conditions'],
		properties: {
			match: { type: 'string', enum: ['all', 'any'] },
			conditions: {
				type: 'array',
				minItems: 1,
				items: { $ref: 'DraftMemberFilterConditionInput' },
			},
		},
	}),
	DraftRouteInput: () => ({
		type: 'object',
		required: ['conditions', 'action'],
		properties: {
			name: { type: 'string' },
			match: { type: 'string', enum: ['all', 'any'] },
			conditions: {
				type: 'array',
				minItems: 1,
				items: { $ref: 'DraftConditionInput' },
			},
			action: {
				oneOf: [
					{ $ref: 'EventTypeRedirectActionInput' },
					{ $ref: 'CustomPageMessageActionInput' },
					{ $ref: 'ExternalRedirectUrlActionInput' },
				],
			},
			memberFilter: { $ref: 'DraftMemberFilterInput' },
			fallbackMemberFilter: {
				description:
					'The hosts to use when memberFilter matches nobody. The route needs attribute rules: send memberFilter too, or replace a route that already has them. On replace, omit it to keep the stored fallback rules.',
				allOf: [{ $ref: 'DraftMemberFilterInput' }],
			},
		},
	}),
	DuplicateTeamEventTypeDataOutput: () => ({
		type: 'object',
		required: [
			'eventType',
			'droppedHostUserIds',
			'droppedWorkflowIds',
			'destinationCalendarDropped',
		],
		properties: {
			eventType: {
				description: 'The new event type.',
				allOf: [{ $ref: 'TeamEventTypeOutput_2026_06_12' }],
			},
			droppedHostUserIds: {
				type: 'array',
				description:
					"Ids of the source's hosts and assigned users that are not accepted members of the target team, so the copy does not include them. Empty when the copy stays in the source's team.",
				items: { type: 'number' },
			},
			droppedWorkflowIds: {
				type: 'array',
				description:
					"Ids of the workflows active on the source that were not activated on the copy, because workflows are not carried across teams. Empty when the copy stays in the source's team.",
				items: { type: 'number' },
			},
			destinationCalendarDropped: {
				type: 'boolean',
				description:
					"True when the source's destination calendar was left off the copy because the caller cannot set it, for example because the caller is not a host of the copy or the calendar is another member's connection.",
			},
		},
	}),
	DuplicateTeamEventTypeOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DuplicateTeamEventTypeDataOutput' },
		},
	}),
	EditTeamRoutingFormFieldChangeOutput: () => ({
		type: 'object',
		required: ['type', 'fieldId', 'description'],
		properties: {
			type: { type: 'string', enum: ['add', 'update', 'remove'] },
			fieldId: { type: 'string' },
			description: { type: 'string' },
		},
	}),
	EditTeamRoutingFormFieldsDataOutput: () => ({
		type: 'object',
		required: [
			'formId',
			'dryRun',
			'changes',
			'warnings',
			'before',
			'after',
			'updatedAt',
		],
		properties: {
			formId: { type: 'string' },
			dryRun: { type: 'boolean' },
			changes: {
				type: 'array',
				items: { $ref: 'EditTeamRoutingFormFieldChangeOutput' },
			},
			warnings: { type: 'array', items: { type: 'string' } },
			before: {
				type: 'array',
				items: { $ref: 'TeamRoutingFormQuestionOutput' },
			},
			after: {
				type: 'array',
				items: { $ref: 'TeamRoutingFormQuestionOutput' },
			},
			updatedAt: {
				type: 'string',
				format: 'date-time',
				description:
					"Dry run: the form's current updatedAt, to send back as expectedUpdatedAt. Apply: the saved form's.",
			},
		},
	}),
	EditTeamRoutingFormFieldsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EditTeamRoutingFormFieldsDataOutput' },
		},
	}),
	EditTeamRoutingFormRouteChangeOutput: () => ({
		type: 'object',
		required: ['type', 'routeId', 'description'],
		properties: {
			type: {
				type: 'string',
				enum: [
					'add',
					'replace',
					'remove',
					'move',
					'setFallback',
					'addMissingFallback',
				],
			},
			routeId: { type: 'string' },
			description: { type: 'string' },
		},
	}),
	EditTeamRoutingFormRoutesDataOutput: () => ({
		type: 'object',
		required: [
			'formId',
			'dryRun',
			'changes',
			'warnings',
			'before',
			'after',
			'updatedAt',
		],
		properties: {
			formId: { type: 'string' },
			dryRun: { type: 'boolean' },
			changes: {
				type: 'array',
				items: { $ref: 'EditTeamRoutingFormRouteChangeOutput' },
			},
			warnings: { type: 'array', items: { type: 'string' } },
			before: {
				type: 'array',
				items: { $ref: 'EditTeamRoutingFormRoutesRouteOutput' },
			},
			after: {
				type: 'array',
				items: { $ref: 'EditTeamRoutingFormRoutesRouteOutput' },
			},
			updatedAt: { type: 'string', format: 'date-time' },
		},
	}),
	EditTeamRoutingFormRoutesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EditTeamRoutingFormRoutesDataOutput' },
		},
	}),
	EditTeamRoutingFormRoutesRouteOutput: () => ({
		type: 'object',
		required: ['id', 'name', 'kind', 'action', 'conditions', 'advancedRouting'],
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
			advancedRouting: {
				type: 'array',
				description:
					'Advanced routing settings on the route, e.g. attribute-based team member routing; empty for routers',
				items: { type: 'string' },
			},
		},
	}),
	EmailSettings_2024_06_14: () => ({
		type: 'object',
		properties: {
			disableEmailsToAttendees: {
				type: 'boolean',
				description:
					'Disables all email communication to attendees for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
			},
			disableEmailsToHosts: {
				type: 'boolean',
				description:
					'Disables all email communication to hosts for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
			},
			disableProposalEmailsToHosts: {
				type: 'boolean',
				description:
					"Disables only the booking proposal 'choose a time' email sent to hosts for this event type (no one-click confirm links are issued to hosts either). Every other host email - confirmation requests, confirmations, reminders and cancellations - is unaffected. Use this when hosts confirm proposals through an external system.",
			},
		},
	}),
	EventAddressLocationInput: () => ({
		type: 'object',
		required: ['type', 'address'],
		properties: {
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
			type: { type: 'string', enum: ['address'] },
			address: { type: 'string', minLength: 1 },
		},
	}),
	EventAddressLocationOutput: () => ({
		type: 'object',
		required: ['id', 'price', 'currency', 'type', 'address'],
		properties: {
			id: {
				type: 'string',
				description:
					'Identifier of this location. Pass it to `PATCH` or `DELETE /v2/events/{uuid}/locations/{locationId}` to edit or remove this location.',
			},
			label: {
				type: 'string',
				description: 'Name shown for this location.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price a guest who picks this location pays, in the currency's smallest unit. null when the location is free.",
			},
			currency: {
				type: 'string',
				nullable: true,
				description: 'Currency of price. null when the location is free.',
			},
			capacity: {
				type: 'number',
				description: 'Seats at this location. Absent when unlimited.',
				minimum: 1,
				maximum: 100000,
			},
			type: { type: 'string', enum: ['address'] },
			address: { type: 'string' },
		},
	}),
	EventBackgroundInput: () => ({
		type: 'object',
		required: ['effect', 'colors'],
		properties: {
			effect: {
				type: 'string',
				description: 'Which animated effect renders.',
				enum: [
					'aurora',
					'tide',
					'satin',
					'resonance',
					'veil',
					'facet',
					'lumen',
					'contour',
					'recess',
					'halftone',
					'strata',
				],
			},
			colors: {
				type: 'array',
				description: 'Exactly three hex colors the effect is drawn with.',
				minItems: 3,
				maxItems: 3,
				items: { type: 'string', pattern: '^#[0-9a-f]{6}$' },
			},
		},
	}),
	EventBackgroundOutput: () => ({
		type: 'object',
		required: ['effect', 'colors'],
		properties: {
			effect: {
				type: 'string',
				enum: [
					'aurora',
					'tide',
					'satin',
					'resonance',
					'veil',
					'facet',
					'lumen',
					'contour',
					'recess',
					'halftone',
					'strata',
				],
			},
			colors: { type: 'array', items: { type: 'string' } },
		},
	}),
	EventBookingOutputDto: () => ({
		type: 'object',
		required: [
			'type',
			'registrationId',
			'name',
			'email',
			'status',
			'rsvpResponse',
			'createdAt',
			'noShow',
		],
		properties: {
			type: {
				type: 'string',
				description:
					'Discriminates this booking as a Cal Event attendee, as opposed to a regular booking.',
				enum: ['event'],
			},
			registrationId: {
				type: 'string',
				format: 'uuid',
				description:
					'The registration id. Pass this as `registrationId` to the check-in, approve and decline endpoints.',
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
			avatarUrl: {
				type: 'string',
				nullable: true,
				description:
					"The guest's Cal.com profile photo when their email belongs to an account, otherwise an external avatar when one is found. `null` when neither exists.",
			},
			payment: {
				type: 'object',
				nullable: true,
				description:
					"The guest's payment. `null` when the guest has no payment, for example on a free Event.",
				allOf: [{ $ref: 'EventBookingPaymentOutputDto' }],
			},
			noShow: {
				type: 'boolean',
				description: 'Whether a host marked the guest as a no-show.',
			},
			decidedAt: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'When a host approved or declined the guest. `null` until a host decides.',
			},
		},
	}),
	EventBookingPaymentOutputDto: () => ({
		type: 'object',
		required: ['success', 'refunded', 'amount', 'currency'],
		properties: {
			success: {
				type: 'boolean',
				description: "Whether the guest's payment went through.",
			},
			refunded: {
				type: 'boolean',
				description: 'Whether the payment was refunded.',
			},
			amount: {
				type: 'number',
				description:
					"Amount in the currency's smallest unit, for example cents.",
			},
			currency: { type: 'string', description: 'ISO 4217 currency code.' },
		},
	}),
	EventBookingsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'EventBookingOutputDto' } },
			pagination: { $ref: 'EventsCursorPaginationMetaDto' },
		},
	}),
	EventCoordinatesOutput: () => ({
		type: 'object',
		required: ['latitude', 'longitude'],
		properties: {
			latitude: {
				type: 'number',
				description: "Latitude shown on the public Event page's map.",
			},
			longitude: {
				type: 'number',
				description: "Longitude shown on the public Event page's map.",
			},
		},
	}),
	EventCoordinatesOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EventCoordinatesOutput' },
		},
	}),
	EventCoverImageOutputDto: () => ({
		type: 'object',
		required: ['coverImageUrl', 'coverImageWidth', 'coverImageHeight'],
		properties: {
			coverImageUrl: {
				type: 'string',
				description: 'Public URL of the uploaded cover image.',
			},
			coverImageWidth: {
				type: 'number',
				description: 'Width of the cover image in pixels, as displayed.',
			},
			coverImageHeight: {
				type: 'number',
				description: 'Height of the cover image in pixels, as displayed.',
			},
		},
	}),
	EventCoverImageOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EventCoverImageOutputDto' },
		},
	}),
	EventHostInput: () => ({
		type: 'object',
		required: ['userId'],
		properties: { userId: { type: 'number', minimum: 1 } },
	}),
	EventHostOutput: () => ({
		type: 'object',
		required: ['userId', 'name', 'username', 'avatarUrl'],
		properties: {
			userId: { type: 'number' },
			name: {
				type: 'string',
				description: 'Empty string when the host has no name.',
			},
			username: {
				type: 'string',
				description: 'Empty string when the host has no username.',
			},
			avatarUrl: {
				type: 'string',
				description: 'Empty string when the host has no avatar.',
			},
		},
	}),
	EventIntegrationLocationInput: () => ({
		type: 'object',
		required: ['type', 'integration'],
		properties: {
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
			type: { type: 'string', enum: ['integration'] },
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
	}),
	EventIntegrationLocationOutput: () => ({
		type: 'object',
		required: ['id', 'price', 'currency', 'type', 'integration'],
		properties: {
			id: {
				type: 'string',
				description:
					'Identifier of this location. Pass it to `PATCH` or `DELETE /v2/events/{uuid}/locations/{locationId}` to edit or remove this location.',
			},
			label: {
				type: 'string',
				description: 'Name shown for this location.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price a guest who picks this location pays, in the currency's smallest unit. null when the location is free.",
			},
			currency: {
				type: 'string',
				nullable: true,
				description: 'Currency of price. null when the location is free.',
			},
			capacity: {
				type: 'number',
				description: 'Seats at this location. Absent when unlimited.',
				minimum: 1,
				maximum: 100000,
			},
			type: { type: 'string', enum: ['integration'] },
			integration: {
				type: 'string',
				description:
					"The integration's API name, e.g. `zoom` or `google-meet`. An app without an API name is returned with its stored type, e.g. `integrations:dialpad_video`.",
			},
			credentialId: {
				type: 'number',
				description:
					'Identifies which connected account will host the Event when a host has multiple connected accounts.',
			},
		},
	}),
	EventLineupInput: () => ({
		type: 'object',
		required: ['people'],
		properties: {
			title: {
				type: 'string',
				nullable: true,
				description: 'Heading above the people on the event page.',
			},
			people: {
				type: 'array',
				maxItems: 30,
				items: { $ref: 'EventLineupPersonInput' },
			},
		},
	}),
	EventLineupOutput: () => ({
		type: 'object',
		required: ['title', 'people'],
		properties: {
			title: { type: 'string', nullable: true },
			people: { type: 'array', items: { $ref: 'EventLineupPersonOutput' } },
		},
	}),
	EventLineupPersonInput: () => ({
		type: 'object',
		required: ['name'],
		properties: {
			name: { type: 'string', pattern: '\\S' },
			role: {
				type: 'string',
				nullable: true,
				description:
					"Shown under the person's name, e.g. their job title or act.",
			},
			avatarUrl: {
				type: 'string',
				nullable: true,
				description:
					'Avatar for this person. Must be a Cal Event media URL returned by the person avatar endpoint.',
			},
			links: {
				type: 'array',
				maxItems: 5,
				items: { $ref: 'EventLineupPersonLinkInput' },
			},
			media: {
				type: 'array',
				description:
					'Spotify, YouTube or SoundCloud links, shown as players with the person.',
				maxItems: 6,
				items: { $ref: 'EventLineupPersonMediaInput' },
			},
		},
	}),
	EventLineupPersonLinkInput: () => ({
		type: 'object',
		required: ['url'],
		properties: { url: { type: 'string' } },
	}),
	EventLineupPersonLinkOutput: () => ({
		type: 'object',
		required: ['url'],
		properties: { url: { type: 'string' } },
	}),
	EventLineupPersonMediaInput: () => ({
		type: 'object',
		required: ['url'],
		properties: {
			url: { type: 'string' },
			label: { type: 'string', nullable: true },
		},
	}),
	EventLineupPersonMediaOutput: () => ({
		type: 'object',
		required: ['url', 'label'],
		properties: {
			url: { type: 'string' },
			label: { type: 'string', nullable: true },
		},
	}),
	EventLineupPersonOutput: () => ({
		type: 'object',
		required: ['name', 'role', 'avatarUrl', 'links', 'media'],
		properties: {
			name: { type: 'string' },
			role: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			links: { type: 'array', items: { $ref: 'EventLineupPersonLinkOutput' } },
			media: { type: 'array', items: { $ref: 'EventLineupPersonMediaOutput' } },
		},
	}),
	EventLinkLocationInput: () => ({
		type: 'object',
		required: ['type', 'link'],
		properties: {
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
			type: { type: 'string', enum: ['link'] },
			link: { type: 'string', format: 'uri' },
		},
	}),
	EventLinkLocationOutput: () => ({
		type: 'object',
		required: ['id', 'price', 'currency', 'type', 'link'],
		properties: {
			id: {
				type: 'string',
				description:
					'Identifier of this location. Pass it to `PATCH` or `DELETE /v2/events/{uuid}/locations/{locationId}` to edit or remove this location.',
			},
			label: {
				type: 'string',
				description: 'Name shown for this location.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price a guest who picks this location pays, in the currency's smallest unit. null when the location is free.",
			},
			currency: {
				type: 'string',
				nullable: true,
				description: 'Currency of price. null when the location is free.',
			},
			capacity: {
				type: 'number',
				description: 'Seats at this location. Absent when unlimited.',
				minimum: 1,
				maximum: 100000,
			},
			type: { type: 'string', enum: ['link'] },
			link: { type: 'string' },
		},
	}),
	EventLiveStreamInput: () => ({
		type: 'object',
		required: ['url'],
		properties: {
			url: {
				type: 'string',
				description: 'Where people can watch the event live.',
				maxLength: 2048,
			},
		},
	}),
	EventLiveStreamOutput: () => ({
		type: 'object',
		required: ['url'],
		properties: {
			url: {
				type: 'string',
				description: 'Where people can watch the event live.',
			},
		},
	}),
	EventLocationOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				oneOf: [
					{ $ref: 'EventAddressLocationOutput' },
					{ $ref: 'EventLinkLocationOutput' },
					{ $ref: 'EventIntegrationLocationOutput' },
					{ $ref: 'EventOrganizersDefaultAppLocationOutput' },
				],
			},
		},
	}),
	EventLocationsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				items: {
					oneOf: [
						{ $ref: 'EventAddressLocationOutput' },
						{ $ref: 'EventLinkLocationOutput' },
						{ $ref: 'EventIntegrationLocationOutput' },
						{ $ref: 'EventOrganizersDefaultAppLocationOutput' },
						{ $ref: 'EventUnknownLocationOutput' },
					],
				},
			},
		},
	}),
	EventOrganizersDefaultAppLocationInput: () => ({
		type: 'object',
		required: ['type'],
		properties: {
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
			type: { type: 'string', enum: ['organizersDefaultApp'] },
		},
	}),
	EventOrganizersDefaultAppLocationOutput: () => ({
		type: 'object',
		required: ['id', 'price', 'currency', 'type'],
		properties: {
			id: {
				type: 'string',
				description:
					'Identifier of this location. Pass it to `PATCH` or `DELETE /v2/events/{uuid}/locations/{locationId}` to edit or remove this location.',
			},
			label: {
				type: 'string',
				description: 'Name shown for this location.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price a guest who picks this location pays, in the currency's smallest unit. null when the location is free.",
			},
			currency: {
				type: 'string',
				nullable: true,
				description: 'Currency of price. null when the location is free.',
			},
			capacity: {
				type: 'number',
				description: 'Seats at this location. Absent when unlimited.',
				minimum: 1,
				maximum: 100000,
			},
			type: { type: 'string', enum: ['organizersDefaultApp'] },
		},
	}),
	EventOutputDto: () => ({
		type: 'object',
		required: [
			'uuid',
			'slug',
			'title',
			'startTime',
			'endTime',
			'checkInOpensAt',
			'checkInClosesAt',
			'timeZone',
			'visibility',
			'category',
			'hidden',
			'status',
			'kind',
			'locations',
			'requiresApproval',
			'registrationOpensAt',
			'registrationClosesAt',
			'waitlistEnabled',
			'showOrganizerEmail',
			'guestList',
			'showPresentedBy',
			'liveStreams',
			'registrationFields',
			'hosts',
			'paymentsEnabled',
		],
		properties: {
			uuid: { type: 'string', description: 'Unique identifier of the Event.' },
			slug: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string', nullable: true },
			startTime: { type: 'string', format: 'date-time' },
			endTime: { type: 'string', format: 'date-time' },
			checkInOpensAt: {
				type: 'string',
				format: 'date-time',
				description:
					'When hosts can start checking guests in: 12 hours before `startTime`.',
			},
			checkInClosesAt: {
				type: 'string',
				format: 'date-time',
				description: 'When check-in closes: 12 hours after `endTime`.',
			},
			timeZone: { type: 'string' },
			visibility: { type: 'string', enum: ['PUBLIC', 'UNLISTED'] },
			category: {
				type: 'string',
				description: 'What kind of event it is.',
				enum: ['meetup', 'conference', 'music', 'sports'],
			},
			hidden: { type: 'boolean' },
			publishedAt: { type: 'string', format: 'date-time', nullable: true },
			cancelledAt: { type: 'string', format: 'date-time', nullable: true },
			status: {
				type: 'string',
				description:
					'Lifecycle status that summarises hidden, publishedAt and cancelledAt: cancelled when the Event was cancelled, published once published, draft otherwise.',
				enum: ['draft', 'published', 'cancelled'],
			},
			kind: {
				type: 'string',
				description:
					"`single` for an Event that happens once, `series` for an Event with several sessions. A series' `startTime` and `endTime` are the span from its first session's start to its last session's end.",
				enum: ['single', 'series'],
			},
			sessionSummary: {
				description:
					"A series' sessions at a glance. Omitted for a single Event.",
				allOf: [{ $ref: 'EventSessionSummaryOutput' }],
			},
			askToConfirmHoursBefore: {
				type: 'number',
				description:
					'How many hours before each session of a series guests holding a reserved spot are emailed to confirm they are still going: the value set, or 48 when none was. Omitted for a single Event.',
				enum: [12, 24, 48, 72, 96],
			},
			locations: {
				type: 'array',
				items: {
					oneOf: [
						{ $ref: 'EventAddressLocationOutput' },
						{ $ref: 'EventLinkLocationOutput' },
						{ $ref: 'EventIntegrationLocationOutput' },
						{ $ref: 'EventOrganizersDefaultAppLocationOutput' },
						{ $ref: 'EventUnknownLocationOutput' },
					],
				},
			},
			coverImageUrl: { type: 'string', nullable: true },
			requiresApproval: { type: 'boolean' },
			paymentTimeoutMinutes: {
				type: 'number',
				nullable: true,
				description:
					"How many minutes a guest's seat is held while they pay. null uses the default of 10 minutes.",
			},
			registrationOpensAt: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'When guests can start registering. null means registration opens when the Event is published.',
			},
			registrationClosesAt: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'When registration closes. null means registration closes when the Event starts.',
			},
			waitlistEnabled: {
				type: 'boolean',
				description:
					'Whether guests can join a waitlist when the Event is full. The waitlist only opens when the Event or the chosen location is full, so it only works when capacity is set on the Event or on a location.',
			},
			showOrganizerEmail: {
				type: 'boolean',
				description: "Whether guests can see the organizer's email.",
			},
			guestList: {
				type: 'string',
				description:
					"Who guests can see on the Event's page: their names, only the count, or neither.",
				enum: ['hidden', 'names', 'count'],
			},
			showPresentedBy: {
				type: 'boolean',
				description: 'Whether the Event shows who it is presented by.',
			},
			confirmedCount: {
				type: 'number',
				description:
					'Confirmed guest count. Returned when listing Events and omitted when fetching a single Event by uuid.',
			},
			liveStreams: {
				type: 'array',
				description:
					'Links where people can watch the event live, in display order.',
				items: { $ref: 'EventLiveStreamOutput' },
			},
			theme: {
				type: 'string',
				nullable: true,
				description:
					"Default theme of the event page; null follows the visitor's system setting.",
				enum: ['light', 'dark'],
			},
			poster: {
				type: 'object',
				nullable: true,
				description:
					'Poster cover design. The web app draws `coverImageUrl` from it. null when the cover is an uploaded image.',
				allOf: [{ $ref: 'EventPosterOutput' }],
			},
			lineup: {
				type: 'object',
				nullable: true,
				description:
					'Speakers or performers on the event page. Returned on single-Event responses, not on Event lists.',
				allOf: [{ $ref: 'EventLineupOutput' }],
			},
			schedule: {
				type: 'array',
				nullable: true,
				description:
					'Agenda on the event page. Returned on single-Event responses, not on Event lists.',
				items: { $ref: 'EventScheduleItemOutput' },
			},
			background: {
				type: 'object',
				nullable: true,
				description: 'Animated background of the event page.',
				allOf: [{ $ref: 'EventBackgroundOutput' }],
			},
			registrationFields: {
				type: 'array',
				description:
					'Questions guests answer when registering. Always includes name and email.',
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
			hosts: {
				type: 'array',
				description:
					'Ordered host roster, creator first. External co-hosts are not included.',
				items: { $ref: 'EventHostOutput' },
			},
			capacity: {
				type: 'number',
				nullable: true,
				description:
					'The most guests the Event can take; null when unlimited. Once any location has its own `capacity`, this is the sum of the location capacities, or null if any location has none. The waitlist only opens when the Event or the chosen location is full, so it only works when capacity is set on the Event or on a location.',
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price of an Event without locations, in the currency's smallest unit; null when free. Events with locations are priced per location.",
			},
			currency: {
				type: 'string',
				nullable: true,
				description: 'Cal Pay currency code of `price`.',
			},
			paymentsEnabled: {
				type: 'boolean',
				description:
					'Whether paid Events are available. When false, setting `price` on the Event or a location returns a 400.',
			},
			cancellationReason: { type: 'string', nullable: true },
			userId: {
				type: 'number',
				nullable: true,
				description:
					'Owner user id for a personal Event; null for a team-owned one.',
			},
			teamId: {
				type: 'number',
				nullable: true,
				description:
					'Owning team id for a team-owned Event; null for a personal one.',
			},
		},
	}),
	EventOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EventOutputDto' },
		},
	}),
	EventPersonAvatarOutputDto: () => ({
		type: 'object',
		required: ['avatarUrl'],
		properties: {
			avatarUrl: {
				type: 'string',
				description:
					"Public URL of the uploaded image. Set it as a lineup or schedule person's `avatarUrl` when updating the Event.",
			},
		},
	}),
	EventPersonAvatarOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EventPersonAvatarOutputDto' },
		},
	}),
	EventPosterOutput: () => ({
		type: 'object',
		required: ['layout', 'palette', 'headline', 'seed'],
		properties: {
			layout: {
				type: 'string',
				enum: ['date', 'bauhaus', 'rings', 'waves', 'halftone', 'split'],
			},
			palette: { $ref: 'EventPosterPaletteOutput' },
			headline: { type: 'string', nullable: true },
			seed: { type: 'number' },
		},
	}),
	EventPosterPaletteOutput: () => ({
		type: 'object',
		required: ['background', 'foreground', 'accent'],
		properties: {
			background: { type: 'string', description: 'Background hex color.' },
			foreground: { type: 'string', description: 'Foreground hex color.' },
			accent: { type: 'string', description: 'Accent hex color.' },
		},
	}),
	EventRepeatInput: () => ({
		type: 'object',
		required: ['frequency', 'count'],
		properties: {
			frequency: {
				type: 'string',
				description:
					"How often the series repeats. Each session keeps the first session's local time in the Event's `timeZone`, also across daylight saving changes.",
				enum: ['daily', 'weekly', 'monthly'],
			},
			count: {
				type: 'number',
				description:
					'How many sessions the series has, the first one included.',
				minimum: 2,
				maximum: 52,
			},
		},
	}),
	EventScheduleItemInput: () => ({
		type: 'object',
		required: ['content'],
		properties: {
			startTime: {
				type: 'string',
				nullable: true,
				description:
					'When the item starts, in ISO 8601 format in UTC timezone. Send either startTime or timeLabel. Required when endTime is set.',
			},
			endTime: {
				type: 'string',
				nullable: true,
				description:
					'When the item ends, in ISO 8601 format in UTC timezone. Must be after startTime.',
			},
			timeLabel: {
				type: 'string',
				nullable: true,
				description:
					'Free text such as "Doors open" for an item without a startTime. Send either startTime or timeLabel.',
				pattern: '\\S',
			},
			content: {
				type: 'string',
				description: 'What happens during this item.',
				pattern: '\\S',
			},
			people: {
				type: 'array',
				maxItems: 10,
				items: { $ref: 'EventSchedulePersonInput' },
			},
		},
	}),
	EventScheduleItemOutput: () => ({
		type: 'object',
		required: ['startTime', 'endTime', 'timeLabel', 'content', 'people'],
		properties: {
			startTime: { type: 'string', format: 'date-time', nullable: true },
			endTime: { type: 'string', format: 'date-time', nullable: true },
			timeLabel: { type: 'string', nullable: true },
			content: { type: 'string' },
			people: { type: 'array', items: { $ref: 'EventSchedulePersonOutput' } },
		},
	}),
	EventSchedulePersonInput: () => ({
		type: 'object',
		required: ['name'],
		properties: {
			name: { type: 'string', pattern: '\\S' },
			role: { type: 'string', nullable: true },
			avatarUrl: {
				type: 'string',
				nullable: true,
				description:
					'Avatar for this person. Must be a Cal Event media URL returned by the person avatar endpoint.',
			},
			links: {
				type: 'array',
				maxItems: 5,
				items: { $ref: 'EventSchedulePersonLinkInput' },
			},
		},
	}),
	EventSchedulePersonLinkInput: () => ({
		type: 'object',
		required: ['url'],
		properties: { url: { type: 'string' } },
	}),
	EventSchedulePersonLinkOutput: () => ({
		type: 'object',
		required: ['url'],
		properties: { url: { type: 'string' } },
	}),
	EventSchedulePersonOutput: () => ({
		type: 'object',
		required: ['name', 'role', 'avatarUrl', 'links'],
		properties: {
			name: { type: 'string' },
			role: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			links: {
				type: 'array',
				items: { $ref: 'EventSchedulePersonLinkOutput' },
			},
		},
	}),
	EventSessionSummaryOutput: () => ({
		type: 'object',
		required: ['sessionCount', 'nextSession', 'lastSessionEndTime'],
		properties: {
			sessionCount: {
				type: 'number',
				description:
					'How many sessions of the series are not cancelled, past ones included.',
			},
			nextSession: {
				type: 'object',
				nullable: true,
				description:
					'The next session that has not started and is not cancelled. null when there is none.',
				allOf: [{ $ref: 'EventSessionTimesOutput' }],
			},
			lastSessionEndTime: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'When the last session that is not cancelled ends. null when every session is cancelled.',
			},
		},
	}),
	EventSessionTimesInput: () => ({
		type: 'object',
		required: ['startTime', 'endTime'],
		properties: {
			startTime: {
				type: 'string',
				description:
					'When the session starts, in ISO 8601 format in UTC timezone. It must not be in the past.',
			},
			endTime: {
				type: 'string',
				description:
					'When the session ends, in ISO 8601 format in UTC timezone. It must be after `startTime`.',
			},
		},
	}),
	EventSessionTimesOutput: () => ({
		type: 'object',
		required: ['startTime', 'endTime'],
		properties: {
			startTime: { type: 'string', format: 'date-time' },
			endTime: { type: 'string', format: 'date-time' },
		},
	}),
	EventType: () => ({
		type: 'object',
		required: ['id', 'slug'],
		properties: { id: { type: 'number' }, slug: { type: 'string' } },
	}),
	EventTypeBookingLimitsUsageOutput: () => ({
		type: 'object',
		required: [
			'perDay',
			'perWeek',
			'perMonth',
			'perYear',
			'eventTypeId',
			'timeZone',
		],
		properties: {
			perDay: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'BookingLimitPeriodUsageOutput' }],
			},
			perWeek: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'BookingLimitPeriodUsageOutput' }],
			},
			perMonth: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'BookingLimitPeriodUsageOutput' }],
			},
			perYear: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'BookingLimitPeriodUsageOutput' }],
			},
			eventTypeId: { type: 'number' },
			timeZone: {
				type: 'string',
				description: "Time zone the event type's periods are counted in.",
			},
		},
	}),
	EventTypeCalendarInviteTemplateOutput: () => ({
		type: 'object',
		required: ['mode', 'template', 'organizationTemplate'],
		properties: {
			mode: {
				type: 'string',
				description: 'The effective source selected for this event type.',
				enum: ['inherit', 'standard', 'custom'],
			},
			template: {
				type: 'string',
				nullable: true,
				description:
					"The event type's custom template, or null when it inherits or uses the standard description.",
			},
			organizationTemplate: {
				type: 'string',
				nullable: true,
				description:
					'The organization default template, or null when no organization default is configured.',
			},
		},
	}),
	EventTypeCalendarInvitesDataOutput: () => ({
		type: 'object',
		required: ['host', 'guest', 'readOnly', 'hasOrganization'],
		properties: {
			host: { $ref: 'EventTypeCalendarInviteTemplateOutput' },
			guest: { $ref: 'EventTypeCalendarInviteTemplateOutput' },
			readOnly: {
				type: 'boolean',
				description:
					'Whether this event type is a managed child and its templates are read-only.',
			},
			hasOrganization: {
				type: 'boolean',
				description:
					'Whether this event type resolves through an organization.',
			},
		},
	}),
	EventTypeCalendarInvitesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'EventTypeCalendarInvitesDataOutput' },
		},
	}),
	EventTypeColor_2024_06_14: () => ({
		type: 'object',
		required: ['lightThemeHex', 'darkThemeHex'],
		properties: {
			lightThemeHex: {
				type: 'string',
				description: 'Color used for event types in light theme',
				pattern: '^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$',
			},
			darkThemeHex: {
				type: 'string',
				description: 'Color used for event types in dark theme',
				pattern: '^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$',
			},
		},
	}),
	EventTypeHistoryActor_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'displayName', 'displayEmail', 'displayAvatar'],
		properties: {
			type: {
				type: 'string',
				description: 'The type of actor who performed the action.',
				enum: ['USER', 'GUEST', 'ATTENDEE', 'SYSTEM', 'APP'],
			},
			displayName: {
				type: 'string',
				nullable: true,
				description: 'Display name of the actor, or null if unavailable.',
			},
			displayEmail: {
				type: 'string',
				nullable: true,
				description: 'Email address of the actor, or null if unavailable.',
			},
			displayAvatar: {
				type: 'string',
				nullable: true,
				description: 'Avatar URL of the actor, or null if unavailable.',
			},
		},
	}),
	EventTypeHistoryAuditLog_2024_06_14: () => ({
		type: 'object',
		required: [
			'id',
			'action',
			'type',
			'timestamp',
			'source',
			'actor',
			'actionDisplayTitle',
			'displayFields',
			'displayJson',
		],
		properties: {
			id: {
				type: 'string',
				description: 'Unique identifier of the audit log entry.',
			},
			action: {
				type: 'string',
				description: 'The type of change that was made to the event type.',
				enum: [
					'EVENT_TYPE_MODIFIED',
					'EVENT_TYPE_CREATED',
					'EVENT_TYPE_DELETED',
				],
			},
			type: { type: 'string', description: 'The category of audit record.' },
			timestamp: {
				type: 'string',
				description: 'ISO 8601 timestamp of when the change occurred.',
			},
			source: {
				type: 'string',
				description:
					'The source application or context where the change was made.',
			},
			actor: {
				description: 'The user or system that performed the change.',
				allOf: [{ $ref: 'EventTypeHistoryActor_2024_06_14' }],
			},
			impersonatedBy: {
				type: 'object',
				nullable: true,
				description:
					'Present when the action was performed via user impersonation. Contains details of the impersonated user.',
				allOf: [{ $ref: 'EventTypeHistoryImpersonatedBy_2024_06_14' }],
			},
			actionDisplayTitle: {
				type: 'string',
				description:
					'Human-readable English summary of who performed the action.',
			},
			displayFields: {
				type: 'array',
				description:
					'List of fields that were changed, with their old and new values.',
				items: { $ref: 'EventTypeHistoryDisplayField_2024_06_14' },
			},
			displayJson: {
				type: 'object',
				nullable: true,
				description:
					'Raw JSON representation of the full change payload, or null if unavailable.',
				additionalProperties: true,
			},
			hasError: {
				type: 'boolean',
				description:
					'Whether an error occurred while parsing the audit log entry.',
			},
		},
	}),
	EventTypeHistoryData_2024_06_14: () => ({
		type: 'object',
		required: ['eventTypeId', 'auditLogs'],
		properties: {
			eventTypeId: {
				type: 'number',
				description:
					'The ID of the event type whose history is being returned.',
			},
			auditLogs: {
				type: 'array',
				description:
					'List of audit log entries for the event type, ordered by most recent first.',
				items: { $ref: 'EventTypeHistoryAuditLog_2024_06_14' },
			},
		},
	}),
	EventTypeHistoryDisplayField_2024_06_14: () => ({
		type: 'object',
		required: ['label', 'fieldValue'],
		properties: {
			label: {
				type: 'string',
				description: 'Human-readable English label for the changed field.',
			},
			fieldValue: {
				description:
					'The field value, discriminated by `type`. Each variant includes only its relevant required fields.',
				oneOf: [
					{ $ref: 'RawValueFieldValue_2024_06_14' },
					{ $ref: 'RawValuesFieldValue_2024_06_14' },
					{ $ref: 'ValueChangeFieldValue_2024_06_14' },
					{ $ref: 'DiffFieldValue_2024_06_14' },
				],
			},
		},
	}),
	EventTypeHistoryImpersonatedBy_2024_06_14: () => ({
		type: 'object',
		required: ['displayName', 'displayEmail', 'displayAvatar'],
		properties: {
			displayName: {
				type: 'string',
				description: 'Display name of the user who was being impersonated.',
			},
			displayEmail: {
				type: 'string',
				nullable: true,
				description:
					'Email address of the impersonated user, or null if unavailable.',
			},
			displayAvatar: {
				type: 'string',
				nullable: true,
				description:
					'Avatar URL of the impersonated user, or null if unavailable.',
			},
		},
	}),
	EventTypeHistoryPagination_2024_06_14: () => ({
		type: 'object',
		required: ['nextCursor', 'hasMore'],
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Opaque cursor to fetch the next page. Pass this value as the `cursor` query parameter on the next request. `null` when `hasMore` is `false`.',
			},
			hasMore: {
				type: 'boolean',
				description: 'Whether more pages are available after this one.',
			},
		},
	}),
	EventTypeOutput_2026_06_12: () => ({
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
			'ownerId',
			'users',
			'bookingUrl',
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
				type: 'array',
				description: 'Limit how far in the future this event can be booked',
				items: {
					oneOf: [
						{ $ref: 'BusinessDaysWindow_2024_06_14' },
						{ $ref: 'CalendarDaysWindow_2024_06_14' },
						{ $ref: 'RangeWindow_2024_06_14' },
					],
				},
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
		},
	}),
	EventTypeRedirectActionInput: () => ({
		type: 'object',
		required: ['type', 'eventTypeSlug'],
		properties: {
			type: { type: 'string', enum: ['eventTypeRedirectUrl'] },
			eventTypeSlug: { type: 'string' },
		},
	}),
	EventTypeSequenceHostOutput: () => ({
		type: 'object',
		required: ['name', 'avatarUrl'],
		properties: {
			name: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	EventTypeSequenceOutput: () => ({
		type: 'object',
		required: [
			'uid',
			'teamId',
			'title',
			'slug',
			'bookingUrl',
			'description',
			'status',
			'totalLengthMinutes',
			'segments',
			'bookingFields',
			'createdAt',
			'updatedAt',
		],
		properties: {
			uid: { type: 'string', format: 'uuid' },
			teamId: { type: 'number' },
			title: { type: 'string' },
			slug: { type: 'string' },
			bookingUrl: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					"Full URL to the sequence's booking page, which it shares with the team's event types. Null when the team does not have a slug.",
			},
			description: { type: 'string', nullable: true },
			status: {
				type: 'string',
				description:
					"Checked against the segments' event types on every read. An invalid sequence can't be booked, and its public page is not found.",
				enum: ['valid', 'invalid'],
			},
			totalLengthMinutes: { type: 'number' },
			segments: {
				type: 'array',
				items: { $ref: 'EventTypeSequenceSegmentOutput' },
			},
			bookingFields: {
				type: 'array',
				description:
					"Each segment's booking fields merged by slug, without the location.",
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
			createdAt: { type: 'string', format: 'date-time' },
			updatedAt: { type: 'string', format: 'date-time' },
		},
	}),
	EventTypeSequenceResponseOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'EventTypeSequenceOutput' },
		},
	}),
	EventTypeSequenceSegmentInput: () => ({
		type: 'object',
		required: ['eventTypeId'],
		properties: {
			eventTypeId: {
				type: 'number',
				description:
					"A collective or round-robin event type of the team. It can't be seated, recurring, paid or a managed event type.",
				minimum: 1,
			},
		},
	}),
	EventTypeSequenceSegmentOutput: () => ({
		type: 'object',
		required: [
			'position',
			'eventTypeId',
			'title',
			'lengthMinutes',
			'schedulingType',
			'fixedHosts',
			'invalidReason',
		],
		properties: {
			position: {
				type: 'number',
				description: '0-based place in booking order.',
			},
			eventTypeId: { type: 'number' },
			title: {
				type: 'string',
				nullable: true,
				description: 'Null when the event type was deleted.',
			},
			lengthMinutes: { type: 'number', nullable: true },
			schedulingType: {
				type: 'string',
				nullable: true,
				enum: ['collective', 'roundRobin', 'managed'],
			},
			fixedHosts: {
				type: 'array',
				description:
					'Every host of a collective segment, or the fixed hosts of a round-robin segment.',
				items: { $ref: 'EventTypeSequenceHostOutput' },
			},
			invalidReason: {
				type: 'string',
				nullable: true,
				description:
					"Why this segment can't be booked as part of the sequence right now, from its event type as it is now; null when it can.",
				enum: [
					'not_found',
					'managed_parent',
					'unsupported_scheduling_type',
					'seated',
					'recurring',
					'paid',
					'multiple_host_groups',
					'no_hosts',
					'location_needs_booker_input',
					'fixed_host_in_several_segments',
					'question_conflict',
					'block_too_long',
				],
			},
		},
	}),
	EventTypeSequencesData: () => ({
		type: 'object',
		required: ['sequences', 'nextCursor'],
		properties: {
			sequences: {
				type: 'array',
				description: 'In creation order.',
				items: { $ref: 'EventTypeSequenceOutput' },
			},
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Pass as `cursor` to fetch the next page; null on the last page.',
			},
		},
	}),
	EventTypeSequencesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { $ref: 'EventTypeSequencesData' },
		},
	}),
	EventTypeTeam: () => ({
		type: 'object',
		required: [
			'id',
			'slug',
			'bannerUrl',
			'name',
			'logoUrl',
			'weekStart',
			'brandColor',
			'darkBrandColor',
			'theme',
		],
		properties: {
			id: { type: 'number' },
			slug: { type: 'string' },
			bannerUrl: { type: 'string' },
			name: { type: 'string' },
			logoUrl: { type: 'string' },
			weekStart: { type: 'string' },
			brandColor: { type: 'string' },
			darkBrandColor: { type: 'string' },
			theme: { type: 'string' },
		},
	}),
	EventTypeWebhookOutputDto: () => ({
		type: 'object',
		required: [
			'payloadTemplate',
			'triggers',
			'version',
			'eventTypeId',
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
			eventTypeId: { type: 'number' },
			id: { type: 'number' },
			subscriberUrl: { type: 'string' },
			active: { type: 'boolean' },
			secret: { type: 'string' },
		},
	}),
	EventTypeWebhookOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'EventTypeWebhookOutputDto' },
		},
	}),
	EventTypeWebhooksOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'EventTypeWebhookOutputDto' } },
		},
	}),
	EventTypeWorkflowActivationOutputDto: () => ({
		type: 'object',
		properties: {
			isActiveOnAllEventTypes: {
				type: 'boolean',
				description:
					'Whether the workflow is active for all event types associated with the team/user',
			},
			activeOnEventTypeIds: {
				type: 'array',
				description:
					'List of Event Type IDs the workflow is specifically active on (if not active on all)',
				items: { type: 'number' },
			},
		},
	}),
	EventTypeWorkflowOutput_2026_09_22: () => ({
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
				enum: ['event-type'],
			},
			activation: {
				description: 'Activation settings for the workflow',
				allOf: [{ $ref: 'EventTypeWorkflowActivationOutputDto' }],
			},
			trigger: {
				description: 'Trigger configuration',
				allOf: [{ $ref: 'EventTypeWorkflowTriggerOutputDto' }],
			},
			steps: {
				type: 'array',
				items: {
					oneOf: [
						{ $ref: 'EventTypeWorkflowStepOutputDto' },
						{ $ref: 'PathsWorkflowStepOutputDto_2026_09_22' },
						{ $ref: 'FilterWorkflowStepOutputDto_2026_09_22' },
						{ $ref: 'DelayWorkflowStepOutputDto' },
						{ $ref: 'LeadEnrichmentWorkflowStepOutputDto' },
						{ $ref: 'WebhookWorkflowStepOutputDto_2026_09_22' },
					],
				},
			},
		},
	}),
	EventTypeWorkflowStepOutputDto: () => ({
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
		},
	}),
	EventTypeWorkflowTriggerOutputDto: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Trigger type for the workflow',
				enum: [
					'beforeEvent',
					'eventCancelled',
					'newEvent',
					'afterEvent',
					'rescheduleEvent',
					'afterHostsCalVideoNoShow',
					'afterGuestsCalVideoNoShow',
					'bookingRejected',
					'bookingRequested',
					'bookingPaymentInitiated',
					'bookingPaid',
					'bookingNoShowUpdated',
				],
			},
			offset: {
				description: 'Offset details (present for BEFORE_EVENT/AFTER_EVENT)',
				allOf: [{ $ref: 'WorkflowTriggerOffsetOutputDto' }],
			},
		},
	}),
	EventUnknownLocationOutput: () => ({
		type: 'object',
		required: ['id', 'price', 'currency', 'type', 'location'],
		properties: {
			id: {
				type: 'string',
				description:
					'Identifier of this location. Pass it to `PATCH` or `DELETE /v2/events/{uuid}/locations/{locationId}` to edit or remove this location.',
			},
			label: {
				type: 'string',
				description: 'Name shown for this location.',
				maxLength: 100,
			},
			price: {
				type: 'number',
				nullable: true,
				description:
					"Price a guest who picks this location pays, in the currency's smallest unit. null when the location is free.",
			},
			currency: {
				type: 'string',
				nullable: true,
				description: 'Currency of price. null when the location is free.',
			},
			capacity: {
				type: 'number',
				description: 'Seats at this location. Absent when unlimited.',
				minimum: 1,
				maximum: 100000,
			},
			type: { type: 'string', enum: ['unknown'] },
			location: {
				type: 'string',
				description:
					"The stored location as JSON, for a location this API version can't represent. Remove it with `DELETE /v2/events/{uuid}/locations/{locationId}`.",
			},
		},
	}),
	EventsCursorOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'EventOutputDto' } },
			pagination: { $ref: 'EventsCursorPaginationMetaDto' },
		},
	}),
	EventsCursorPaginationMetaDto: () => ({
		type: 'object',
		required: ['nextCursor', 'hasMore'],
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Opaque cursor to fetch the next page. Pass this value as the `cursor` query parameter on the next request. `null` when `hasMore` is `false`.',
			},
			hasMore: {
				type: 'boolean',
				description: 'Whether more pages are available after this one.',
			},
		},
	}),
	ExternalRedirectUrlActionInput: () => ({
		type: 'object',
		required: ['type', 'url'],
		properties: {
			type: { type: 'string', enum: ['externalRedirectUrl'] },
			url: { type: 'string', format: 'uri' },
		},
	}),
	FieldMappingAppliedOutput: () => ({
		type: 'object',
		required: [
			'id',
			'runId',
			'attributeSlug',
			'attributeName',
			'sourceField',
			'outcome',
			'createdAt',
		],
		properties: {
			id: {
				type: 'string',
				description: 'Unique identifier of the field mapping application',
			},
			runId: { type: 'string', description: 'ID of the parent sync run' },
			fieldMappingId: {
				type: 'string',
				nullable: true,
				description: 'ID of the field mapping configuration',
			},
			attributeId: {
				type: 'string',
				nullable: true,
				description: 'ID of the Cal.com attribute that was updated',
			},
			attributeSlug: {
				type: 'string',
				description: 'Slug of the Cal.com attribute',
			},
			attributeName: {
				type: 'string',
				description: 'Display name of the Cal.com attribute',
			},
			sourceField: {
				type: 'string',
				description: 'Source field name from the external provider',
			},
			previousValue: {
				type: 'string',
				nullable: true,
				description: 'Attribute value before the sync',
			},
			newValue: {
				type: 'string',
				nullable: true,
				description: 'Attribute value after the sync',
			},
			outcome: {
				type: 'string',
				description:
					'Outcome of the mapping (e.g. CREATED, UPDATED, UNCHANGED)',
			},
			createdAt: {
				type: 'string',
				description: 'When this mapping was applied',
			},
		},
	}),
	FilterWorkflowStepOutputDto: () => ({
		type: 'object',
		required: [
			'id',
			'stepNumber',
			'action',
			'gatedPathId',
			'matches',
			'conditions',
		],
		properties: {
			id: { type: 'number', description: 'Unique identifier of the step' },
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			action: {
				type: 'string',
				description:
					"The step that gates every step after it on a set of conditions; include this step by id when updating the workflow's steps.",
				enum: ['filter'],
			},
			gatedPathId: {
				type: 'string',
				description:
					"Id of the path this filter gates. Every step carrying this as its pathId runs only when the filter's conditions match.",
			},
			matches: {
				type: 'string',
				description:
					"How many of the conditions have to hold for this gate to pass — the editor's All, Any and None.",
				enum: ['all', 'any', 'none'],
			},
			conditions: {
				type: 'array',
				description:
					'The conditions every following step is gated on. A filter with no conditions passes everything.',
				items: { $ref: 'WorkflowPathConditionOutputDto' },
			},
			pathId: {
				type: 'string',
				description:
					'Id of the conditional path this filter itself belongs to, when it sits inside a split branch or another filter. Absent at the top level.',
			},
		},
	}),
	FilterWorkflowStepOutputDto_2026_09_22: () => ({
		type: 'object',
		required: [
			'id',
			'stepNumber',
			'action',
			'gatedPathId',
			'conditions',
			'matches',
		],
		properties: {
			id: { type: 'number', description: 'Unique identifier of the step' },
			stepNumber: {
				type: 'number',
				description: 'Step number in the workflow sequence',
			},
			action: {
				type: 'string',
				description:
					"The step that gates every step after it on a set of conditions; include this step by id when updating the workflow's steps.",
				enum: ['filter'],
			},
			gatedPathId: {
				type: 'string',
				description:
					"Id of the path this filter gates. Every step carrying this as its pathId runs only when the filter's conditions match.",
			},
			conditions: {
				type: 'array',
				description:
					'The conditions every following step is gated on. A filter with no conditions passes everything.',
				items: { $ref: 'WorkflowPathConditionOutputDto' },
			},
			pathId: {
				type: 'string',
				description:
					'Id of the conditional path this filter itself belongs to, when it sits inside a split branch or another filter. Absent at the top level.',
			},
			matches: {
				type: 'string',
				description:
					'all: every condition matches; any: at least one matches; none: no conditions match; not_all: at least one condition does not match.',
				enum: ['all', 'any', 'none', 'not_all'],
			},
		},
	}),
	GetAllAttributeAssignedOptionOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'AssignedOptionOutput' } },
		},
	}),
	GetAllAttributeOptionOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'OptionOutput' } },
		},
	}),
	GetAllOrgMemberships: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrganizationMembershipOutput' },
		},
	}),
	GetAllOrgRolesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'OrgRoleOutput' } },
		},
	}),
	GetAllTeamRolesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'TeamRoleOutput' } },
		},
	}),
	GetAllowlistOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'AllowlistServiceData' },
		},
	}),
	GetAllowlistsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'AllowlistServicesData' },
		},
	}),
	GetAttributeAssignmentHistoryOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				description: 'The attribute assignment history response payload.',
				allOf: [{ $ref: 'AttributeAssignmentHistoryDataOutput' }],
			},
		},
	}),
	GetAttributeSyncHistoryOutput: () => ({
		type: 'object',
		required: ['status', 'data', 'meta'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				items: { $ref: 'IntegrationSyncRunWithChildrenOutput' },
			},
			meta: { $ref: 'PaginationMeta' },
		},
	}),
	GetBookingAttendeeOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'BookingAttendeeWithId_2024_08_13' },
		},
	}),
	GetBookingAttendeesOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				items: { $ref: 'BookingAttendeeWithId_2024_08_13' },
			},
		},
	}),
	GetBookingAverageDurationOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Response status',
				enum: ['success', 'error'],
			},
			data: {
				type: 'array',
				description: 'Array of daily average duration data points',
				items: { $ref: 'BookingInsightsAverageDurationDto' },
			},
		},
	}),
	GetBookingEventTrendsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Response status',
				enum: ['success', 'error'],
			},
			data: {
				type: 'array',
				description: 'Array of daily event trend data points',
				items: { $ref: 'BookingInsightsEventTrendDto' },
			},
		},
	}),
	GetBookingKpiStatsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Response status',
				enum: ['success', 'error'],
			},
			data: {
				description: 'KPI statistics data',
				allOf: [{ $ref: 'BookingInsightsKpiStatsDataOutput' }],
			},
		},
	}),
	GetBookingLimitsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'BookingLimitsOutput' },
		},
	}),
	GetBookingLimitsUsageOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'BookingLimitsUsageDataOutput' },
		},
	}),
	GetBookingMemberStatsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Response status',
				enum: ['success', 'error'],
			},
			data: {
				description: 'Member statistics grouped by ranking category',
				allOf: [{ $ref: 'BookingInsightsMemberStatsDataOutput' }],
			},
		},
	}),
	GetBookingOutput_2024_08_13: () => ({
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
	GetBookingRecordingsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'RecordingItem' } },
		},
	}),
	GetBookingRoutingTraceOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'RoutingTraceDataOutput_2024_08_13' },
		},
	}),
	GetBookingTranscriptsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { type: 'string' } },
		},
	}),
	GetBookingVideoSessionsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'CalMeetingSession' } },
		},
	}),
	GetBookingsOutput_2024_08_13: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				description:
					'Array of booking data, which can contain either BookingOutput objects or RecurringBookingOutput objects',
				items: {
					oneOf: [
						{ $ref: 'BookingOutput_2024_08_13' },
						{ $ref: 'RecurringBookingOutput_2024_08_13' },
						{ $ref: 'GetSeatedBookingOutput_2024_08_13' },
						{ $ref: 'GetRecurringSeatedBookingOutput_2024_08_13' },
					],
				},
			},
			pagination: { $ref: 'PaginationMetaDto' },
		},
	}),
	GetBookingsOutput_2026_05_01: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				description:
					'Array of booking data, which can contain either BookingOutput objects or RecurringBookingOutput objects',
				items: {
					oneOf: [
						{ $ref: 'BookingOutput_2024_08_13' },
						{ $ref: 'RecurringBookingOutput_2024_08_13' },
						{ $ref: 'GetSeatedBookingOutput_2024_08_13' },
						{ $ref: 'GetRecurringSeatedBookingOutput_2024_08_13' },
					],
				},
			},
			pagination: { $ref: 'CursorPaginationMeta_2026_05_01' },
		},
	}),
	GetBusyTimesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'BusyTimesOutput' } },
		},
	}),
	GetConferencingAppsOauthUrlResponseDto: () => ({
		type: 'object',
		required: ['status'],
		properties: { status: { type: 'string', enum: ['success', 'error'] } },
	}),
	GetContactHistoryOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ContactHistoryOutput' },
			pagination: { $ref: 'ContactsCursorPaginationMetaDto' },
		},
	}),
	GetContactNoteOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'ContactNoteOutput' },
		},
	}),
	GetCrmSyncErrorsOutput_2024_06_14: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				description:
					'CRM sync errors scoped to the requested event type and connected CRM app.',
				items: { $ref: 'CrmSyncErrorOutput_2024_06_14' },
			},
			pagination: { $ref: 'CrmSyncErrorsPaginationOutput_2024_06_14' },
		},
	}),
	GetDefaultConferencingAppOutputResponseDto: () => ({
		type: 'object',
		required: ['status'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'DefaultConferencingAppsOutputDto' },
		},
	}),
	GetDefaultScheduleOutput_2024_06_11: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'ScheduleOutput_2024_06_11' }],
			},
		},
	}),
	GetDelegationCredentialOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'The status of the request, either `success` or `error`',
				enum: ['success', 'error'],
			},
			data: {
				description: 'The delegation credential matching the requested id',
				oneOf: [
					{ $ref: 'GoogleDelegationCredentialWithClientIdOutput' },
					{ $ref: 'MicrosoftDelegationCredentialWithClientIdOutput' },
					{ $ref: 'DelegationCredentialWithClientIdOutput' },
				],
			},
		},
	}),
	GetDelegationCredentialsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'The status of the request, either `success` or `error`',
				enum: ['success', 'error'],
			},
			data: {
				type: 'array',
				description:
					'The list of delegation credentials belonging to the organization',
				items: {
					oneOf: [
						{ $ref: 'GoogleDelegationCredentialWithClientIdOutput' },
						{ $ref: 'MicrosoftDelegationCredentialWithClientIdOutput' },
						{ $ref: 'DelegationCredentialWithClientIdOutput' },
					],
				},
			},
		},
	}),
	GetDiscoverListingsData: () => ({
		type: 'object',
		required: ['listings', 'notFoundListingIds'],
		properties: {
			listings: {
				type: 'array',
				description:
					'The published listings among the requested ids, in the order asked. Review text, addresses, coordinates, descriptions, bios, photos and contact details are never returned.',
				items: { $ref: 'DiscoverListingOutput' },
			},
			notFoundListingIds: {
				type: 'array',
				description:
					'Requested ids that are not a published listing: unknown, unpublished or hidden.',
				items: { type: 'number' },
			},
		},
	}),
	GetDiscoverListingsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'GetDiscoverListingsData' },
		},
	}),
	GetEventTypeHistoryOutput_2024_06_14: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: {
				type: 'string',
				description: 'Indicates whether the request was successful.',
				enum: ['success', 'error'],
			},
			data: {
				description: 'The event type history data including audit log entries.',
				allOf: [{ $ref: 'EventTypeHistoryData_2024_06_14' }],
			},
			pagination: {
				description: 'Pagination metadata for fetching additional pages.',
				allOf: [{ $ref: 'EventTypeHistoryPagination_2024_06_14' }],
			},
		},
	}),
	GetEventTypeOutput_2026_06_12: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				oneOf: [
					{ $ref: 'EventTypeOutput_2026_06_12' },
					{ $ref: 'TeamEventTypeOutput_2026_06_12' },
				],
			},
		},
	}),
	GetEventTypeWorkflowOutput_2026_09_22: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Indicates the status of the response',
				enum: ['success', 'error'],
			},
			data: { $ref: 'EventTypeWorkflowOutput_2026_09_22' },
		},
	}),
	GetEventTypeWorkflowsOutput_2026_09_22: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Indicates the status of the response',
				enum: ['success', 'error'],
			},
			data: {
				type: 'array',
				items: { $ref: 'EventTypeWorkflowOutput_2026_09_22' },
			},
		},
	}),
	GetEventTypesOutput_2026_06_12: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'EventTypeOutput_2026_06_12' } },
		},
	}),
	GetInsightsRoutingFailedBookingsByFieldOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'object' },
		},
	}),
	GetInsightsRoutingFormFieldOptionsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				items: { $ref: 'InsightsRoutingFormFieldOutput' },
			},
		},
	}),
	GetInsightsRoutingFormHeadersOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				items: { $ref: 'InsightsRoutingFormFieldOutput' },
			},
		},
	}),
	GetInsightsRoutingFormResponsesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'InsightsRoutingFormResponsesDataOutput' },
		},
	}),
	GetInsightsRoutingFormsByStatusOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'InsightsRoutingFormsByStatusDataOutput' }],
			},
		},
	}),
	GetInsightsRoutingRoutedToPerPeriodOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'InsightsRoutingRoutedToPerPeriodDataOutput' },
		},
	}),
	GetLinkOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { oneOf: [{ $ref: 'LinkOutput' }, { $ref: 'TeamLinkOutput' }] },
		},
	}),
	GetMeOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'MeOutput' },
		},
	}),
	GetOptionUserOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'GetOptionUserOutputData' } },
		},
	}),
	GetOptionUserOutputData: () => ({
		type: 'object',
		required: ['id', 'attributeId', 'value', 'slug'],
		properties: {
			id: {
				type: 'string',
				description: 'The ID of the option assigned to the user',
			},
			attributeId: { type: 'string', description: 'The ID of the attribute' },
			value: { type: 'string', description: 'The value of the option' },
			slug: { type: 'string', description: 'The slug of the option' },
		},
	}),
	GetOrgMembership: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrganizationMembershipOutput' },
		},
	}),
	GetOrgRoleOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'OrgRoleOutput' },
		},
	}),
	GetOrgRolePermissionsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { type: 'array', items: { type: 'string' } },
		},
	}),
	GetOrgUsersWithProfileOutput: () => ({
		type: 'object',
		required: [
			'id',
			'uuid',
			'email',
			'timeZone',
			'weekStart',
			'hideBranding',
			'createdDate',
			'profile',
		],
		properties: {
			id: { type: 'number', description: 'The ID of the user' },
			uuid: {
				type: 'string',
				format: 'uuid',
				description: 'The UUID of the user',
			},
			username: {
				type: 'string',
				nullable: true,
				description: 'The username of the user',
			},
			name: {
				type: 'string',
				nullable: true,
				description: 'The name of the user',
			},
			email: { type: 'string', description: 'The email of the user' },
			emailVerified: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The date when the email was verified',
			},
			bio: {
				type: 'string',
				nullable: true,
				description: 'The bio of the user',
			},
			avatarUrl: {
				type: 'string',
				nullable: true,
				description: "The URL of the user's avatar",
			},
			timeZone: { type: 'string', description: 'The time zone of the user' },
			weekStart: {
				type: 'string',
				description: 'The week start day of the user',
			},
			appTheme: {
				type: 'string',
				nullable: true,
				description: 'The app theme of the user',
			},
			theme: {
				type: 'string',
				nullable: true,
				description: 'The theme of the user',
			},
			defaultScheduleId: {
				type: 'number',
				nullable: true,
				description: 'The ID of the default schedule for the user',
			},
			locale: {
				type: 'string',
				nullable: true,
				description: 'The locale of the user',
			},
			timeFormat: {
				type: 'number',
				nullable: true,
				description: 'The time format of the user',
			},
			hideBranding: {
				type: 'boolean',
				description: 'Whether to hide branding for the user',
			},
			brandColor: {
				type: 'string',
				nullable: true,
				description: 'The brand color of the user',
			},
			darkBrandColor: {
				type: 'string',
				nullable: true,
				description: 'The dark brand color of the user',
			},
			allowDynamicBooking: {
				type: 'boolean',
				nullable: true,
				description: 'Whether dynamic booking is allowed for the user',
			},
			createdDate: {
				type: 'string',
				format: 'date-time',
				description: 'The date when the user was created',
			},
			verified: {
				type: 'boolean',
				nullable: true,
				description: 'Whether the user is verified',
			},
			invitedTo: {
				type: 'number',
				nullable: true,
				description: 'The ID of the user who invited this user',
			},
			metadata: { type: 'object', additionalProperties: true },
			profile: {
				description:
					'organization user profile, contains user data within the organizaton context',
				allOf: [{ $ref: 'ProfileOutput' }],
			},
		},
	}),
	GetOrganizationAttributesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'Attribute' } },
		},
	}),
	GetOrganizationUserOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'GetOrgUsersWithProfileOutput' },
		},
	}),
	GetOrganizationUsersResponseDTO: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'GetOrgUsersWithProfileOutput' } },
		},
	}),
	GetPrivateLinksOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', description: 'Response status' },
			data: {
				type: 'array',
				description:
					'Array of private links for the event type (mix of time-based and usage-based)',
				items: {
					oneOf: [
						{ $ref: 'TimeBasedPrivateLinkOutput' },
						{ $ref: 'UsageBasedPrivateLinkOutput' },
					],
				},
			},
		},
	}),
	GetRecurringSeatedBookingOutput_2024_08_13: () => ({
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
			attendees: { type: 'array', items: { $ref: 'SeatedAttendee' } },
			recurringBookingUid: { type: 'string' },
		},
	}),
	GetReservedSlotOutput_2024_09_04: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { nullable: true, $ref: 'ReserveSlotOutput_2024_09_04' },
		},
	}),
	GetRoutingFormResponsesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'RoutingFormResponseOutput' } },
		},
	}),
	GetRoutingFormWorkflowOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Indicates the status of the response',
				enum: ['success', 'error'],
			},
			data: {
				type: 'array',
				description: 'workflow',
				items: { $ref: 'RoutingFormWorkflowOutput' },
			},
		},
	}),
	GetRoutingFormWorkflowsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: {
				type: 'string',
				description: 'Indicates the status of the response',
				enum: ['success', 'error'],
			},
			data: {
				type: 'array',
				description: 'List of workflows',
				items: { $ref: 'RoutingFormWorkflowOutput' },
			},
		},
	}),
	GetRoutingFormsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'RoutingFormOutput' } },
		},
	}),
	GetScheduleOutput_2024_06_11: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'object',
				nullable: true,
				allOf: [{ $ref: 'ScheduleOutput_2024_06_11' }],
			},
		},
	}),
	GetSchedulesOutput_2024_06_11: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'ScheduleOutput_2024_06_11' } },
		},
	}),
	GetSchedulingConfigOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'SchedulingConfigData' },
		},
	}),
	GetSeatedBookingOutput_2024_08_13: () => ({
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
			attendees: { type: 'array', items: { $ref: 'SeatedAttendee' } },
		},
	}),
	GetSequenceSlotsResponseOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: {
				type: 'object',
				description:
					"Start times at which every segment fits back to back, grouped by day (`YYYY-MM-DD`) in the requested time zone. Each start is when the first segment begins. Empty for a sequence that can't be booked right now.",
				additionalProperties: {
					type: 'array',
					items: { $ref: 'Slot_2024_09_04' },
				},
			},
		},
	}),
	GetSingleAttributeOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'object', nullable: true, allOf: [{ $ref: 'Attribute' }] },
		},
	}),
	GetTeamEventTypeOutput_2026_06_12: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamEventTypeOutput_2026_06_12' },
		},
	}),
	GetTeamEventTypesOutput_2026_06_12: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				items: { $ref: 'TeamEventTypeOutput_2026_06_12' },
			},
		},
	}),
	GetTeamMembershipOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamMembershipOutput' },
		},
	}),
	GetTeamMembershipsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamMembershipOutput' },
		},
	}),
	GetTeamOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamOutputDto' },
		},
	}),
	GetTeamRoleOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamRoleOutput' },
		},
	}),
	GetTeamRolePermissionsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success'] },
			data: { type: 'array', items: { type: 'string' } },
		},
	}),
	GetTeamRoutingFormHistoryOutput: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: {
				type: 'array',
				description: 'Newest first',
				items: { $ref: 'TeamRoutingFormHistoryEntryOutput' },
			},
			pagination: { $ref: 'TeamRoutingFormHistoryPaginationOutput' },
		},
	}),
	GetTeamRoutingFormOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'TeamRoutingFormOutput' },
		},
	}),
	GetTeamsOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'TeamOutputDto' } },
		},
	}),
	GetTimezonesOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'TimezoneOutput' } },
		},
	}),
	GetUnifiedCalendarEventOutput: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'UnifiedCalendarEventOutput' },
		},
	}),
	GoogleDelegationCredentialOutput: () => ({
		type: 'object',
		required: [
			'id',
			'enabled',
			'domain',
			'organizationId',
			'workspacePlatform',
			'createdAt',
			'updatedAt',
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
		},
	}),
	GoogleDelegationCredentialWithClientIdOutput: () => ({
		type: 'object',
		required: [
			'id',
			'enabled',
			'domain',
			'organizationId',
			'workspacePlatform',
			'createdAt',
			'updatedAt',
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
			serviceAccountClientId: {
				type: 'string',
				nullable: true,
				description:
					"The client id of the service account associated with the delegation credential. The service account's private key is never returned.",
			},
		},
	}),
	GoogleServiceAccountKeyInput: () => ({
		type: 'object',
		required: ['private_key', 'client_email', 'client_id'],
		properties: {
			private_key: { type: 'string' },
			client_email: { type: 'string' },
			client_id: { type: 'string' },
		},
	}),
	Guest: () => ({
		type: 'object',
		required: ['email'],
		properties: {
			email: { type: 'string', description: 'The email of the guest.' },
			name: { type: 'string', description: 'The name of the guest.' },
			timeZone: { type: 'string', description: 'The time zone of the guest.' },
			phoneNumber: {
				type: 'string',
				description: 'The phone number of the guest in international format.',
			},
			language: {
				type: 'string',
				description:
					'The preferred language of the guest. Used for booking confirmation.',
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
		},
	}),
	Host: () => ({
		type: 'object',
		required: ['userId'],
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
					"Only relevant for round robin and collective event types. ID of one of this host's own schedules to use for this event type instead of their default schedule. Pass `null` to use the host's default schedule. When updating, omitting it keeps the host's current schedule. Ignored for managed event types and, like the rest of the entry, for non-mandatory entries combined with `assignAllTeamMembers: true`. While the event type has its own `scheduleId`, that schedule applies to every host instead.",
			},
		},
	}),
	HostCandidateOutputDto: () => ({
		type: 'object',
		required: ['userId', 'name', 'username', 'email', 'avatarUrl'],
		properties: {
			userId: {
				type: 'number',
				description: 'User id. Send it in `hosts` when updating the Event.',
			},
			name: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			email: { type: 'string' },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	HostCandidatesOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data', 'pagination'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { type: 'array', items: { $ref: 'HostCandidateOutputDto' } },
			pagination: { $ref: 'EventsCursorPaginationMetaDto' },
		},
	}),
	HtmlWorkflowMessageDto: () => ({
		type: 'object',
		required: ['subject', 'html'],
		properties: {
			subject: { type: 'string', description: 'Subject of the message' },
			html: {
				type: 'string',
				description: 'HTML content of the message (used for Emails)',
			},
		},
	}),
	HtmlWorkflowMessageDto_2026_09_22: () => ({
		type: 'object',
		required: ['subject', 'html'],
		properties: {
			subject: { type: 'string', description: 'Subject of the message' },
			html: {
				type: 'string',
				description: 'HTML content of the message (used for Emails)',
			},
		},
	}),
	InputAddressLocation_2024_06_14: () => ({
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
	InputAttendeeAddressLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `attendeeAddress`',
			},
		},
	}),
	InputAttendeeDefinedLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `attendeeDefined`',
			},
		},
	}),
	InputAttendeePhoneLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `attendeePhone`',
			},
		},
	}),
	InputIntegrationLocation_2024_06_14: () => ({
		type: 'object',
		required: ['type', 'integration'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `integration`',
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
	InputLinkLocation_2024_06_14: () => ({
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
	InputOrganizersDefaultApp_2024_06_14: () => ({
		type: 'object',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'only allowed value for type is `organizersDefaultApp`',
			},
		},
	}),
	InputPhoneLocation_2024_06_14: () => ({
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
	InsightsRoutingBookingAttendeeOutput: () => ({
		type: 'object',
		required: ['name', 'timeZone', 'email', 'phoneNumber'],
		properties: {
			name: { type: 'string' },
			timeZone: { type: 'string' },
			email: { type: 'string' },
			phoneNumber: { type: 'string', nullable: true },
		},
	}),
	InsightsRoutingFormFieldOptionOutput: () => ({
		type: 'object',
		required: ['id', 'label'],
		properties: {
			id: { type: 'string', nullable: true },
			label: { type: 'string' },
		},
	}),
	InsightsRoutingFormFieldOutput: () => ({
		type: 'object',
		required: ['id', 'label'],
		properties: {
			id: { type: 'string' },
			label: { type: 'string' },
			type: { type: 'string' },
			options: {
				type: 'array',
				items: { $ref: 'InsightsRoutingFormFieldOptionOutput' },
			},
		},
	}),
	InsightsRoutingFormResponseOutput: () => ({
		type: 'object',
		required: [
			'id',
			'uuid',
			'formId',
			'formName',
			'formTeamId',
			'formUserId',
			'bookingUid',
			'bookingId',
			'bookingStatus',
			'bookingStatusOrder',
			'bookingCreatedAt',
			'bookingUserId',
			'bookingUserName',
			'bookingUserEmail',
			'bookingUserAvatarUrl',
			'bookingAssignmentReason',
			'bookingStartTime',
			'bookingEndTime',
			'eventTypeId',
			'eventTypeParentId',
			'eventTypeSchedulingType',
			'createdAt',
			'utm_source',
			'utm_medium',
			'utm_campaign',
			'utm_term',
			'utm_content',
			'bookingAttendees',
			'fields',
		],
		properties: {
			id: { type: 'number' },
			uuid: { type: 'string', nullable: true },
			formId: { type: 'string' },
			formName: { type: 'string' },
			formTeamId: { type: 'number', nullable: true },
			formUserId: { type: 'number', nullable: true },
			bookingUid: { type: 'string', nullable: true },
			bookingId: { type: 'number', nullable: true },
			bookingStatus: { type: 'string', nullable: true },
			bookingStatusOrder: { type: 'number', nullable: true },
			bookingCreatedAt: { type: 'string', format: 'date-time', nullable: true },
			bookingUserId: { type: 'number', nullable: true },
			bookingUserName: { type: 'string', nullable: true },
			bookingUserEmail: { type: 'string', nullable: true },
			bookingUserAvatarUrl: { type: 'string', nullable: true },
			bookingAssignmentReason: { type: 'string', nullable: true },
			bookingStartTime: { type: 'string', format: 'date-time', nullable: true },
			bookingEndTime: { type: 'string', format: 'date-time', nullable: true },
			eventTypeId: { type: 'number', nullable: true },
			eventTypeParentId: { type: 'number', nullable: true },
			eventTypeSchedulingType: { type: 'string', nullable: true },
			createdAt: { type: 'string', format: 'date-time' },
			utm_source: { type: 'string', nullable: true },
			utm_medium: { type: 'string', nullable: true },
			utm_campaign: { type: 'string', nullable: true },
			utm_term: { type: 'string', nullable: true },
			utm_content: { type: 'string', nullable: true },
			bookingAttendees: {
				type: 'array',
				items: { $ref: 'InsightsRoutingBookingAttendeeOutput' },
			},
			fields: {
				type: 'array',
				items: { $ref: 'InsightsRoutingResponseFieldOutput' },
			},
		},
	}),
	InsightsRoutingFormResponsesDataOutput: () => ({
		type: 'object',
		required: ['total', 'data'],
		properties: {
			total: { type: 'number' },
			data: {
				type: 'array',
				items: { $ref: 'InsightsRoutingFormResponseOutput' },
			},
		},
	}),
	InsightsRoutingFormsByStatusDataOutput: () => ({
		type: 'object',
		required: ['total', 'totalWithoutBooking', 'totalWithBooking'],
		properties: {
			total: { type: 'number' },
			totalWithoutBooking: { type: 'number' },
			totalWithBooking: { type: 'number' },
		},
	}),
	InsightsRoutingResponseFieldOutput: () => ({
		type: 'object',
		required: ['fieldId', 'valueString', 'valueNumber', 'valueStringArray'],
		properties: {
			fieldId: { type: 'string', nullable: true },
			valueString: { type: 'string', nullable: true },
			valueNumber: { type: 'number', nullable: true },
			valueStringArray: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
		},
	}),
	InsightsRoutingRoutedToPerPeriodDataOutput: () => ({
		type: 'object',
		required: ['users', 'periodStats'],
		properties: {
			users: { $ref: 'InsightsRoutingRoutedToUsersOutput' },
			periodStats: { $ref: 'InsightsRoutingRoutedToPeriodStatsOutput' },
		},
	}),
	InsightsRoutingRoutedToPeriodStatOutput: () => ({
		type: 'object',
		required: ['userId', 'period_start', 'total'],
		properties: {
			userId: { type: 'number' },
			period_start: { type: 'string', format: 'date-time' },
			total: { type: 'number' },
		},
	}),
	InsightsRoutingRoutedToPeriodStatsOutput: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				items: { $ref: 'InsightsRoutingRoutedToPeriodStatOutput' },
			},
		},
	}),
	InsightsRoutingRoutedToUserOutput: () => ({
		type: 'object',
		required: [
			'id',
			'name',
			'email',
			'avatarUrl',
			'performance',
			'totalBookings',
		],
		properties: {
			id: { type: 'number' },
			name: { type: 'string', nullable: true },
			email: { type: 'object', nullable: true },
			avatarUrl: { type: 'object', nullable: true },
			performance: { type: 'string' },
			totalBookings: { type: 'number' },
		},
	}),
	InsightsRoutingRoutedToUsersOutput: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				items: { $ref: 'InsightsRoutingRoutedToUserOutput' },
			},
		},
	}),
	InstantBookingOutput_2024_08_13: () => ({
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
			'instantMeetingExpiresAt',
			'instantMeetingExpiresInSeconds',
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
			instantMeetingExpiresAt: {
				type: 'string',
				description:
					'When the instant meeting request expires if no host has accepted it.',
			},
			instantMeetingExpiresInSeconds: {
				type: 'number',
				description:
					"The seconds hosts have to accept the instant meeting: the requested instantMeetingExpiresInSeconds capped to the event type's instant meeting expiry setting, or that setting when none was requested.",
			},
		},
	}),
	Integration: () => ({
		type: 'object',
		required: [
			'name',
			'description',
			'type',
			'variant',
			'categories',
			'logo',
			'publisher',
			'slug',
			'url',
			'email',
			'locationOption',
		],
		properties: {
			appData: { type: 'object', nullable: true },
			dirName: { type: 'string' },
			__template: { type: 'string' },
			name: { type: 'string' },
			description: { type: 'string' },
			installed: { type: 'boolean' },
			type: { type: 'string' },
			title: { type: 'string' },
			variant: { type: 'string' },
			category: { type: 'string' },
			categories: { type: 'array', items: { type: 'string' } },
			logo: { type: 'string' },
			publisher: { type: 'string' },
			slug: { type: 'string' },
			url: { type: 'string' },
			email: { type: 'string' },
			locationOption: {
				type: 'object',
				nullable: true,
				description: 'Location option for this integration',
				allOf: [{ $ref: 'LocationOption' }],
			},
		},
	}),
	IntegrationSyncRunWithChildrenOutput: () => ({
		type: 'object',
		required: [
			'id',
			'provider',
			'status',
			'signatureVerified',
			'createdAt',
			'ruleEvaluations',
			'appliedFieldMappings',
			'teamMembershipChanges',
		],
		properties: {
			id: { type: 'string', description: 'Unique identifier of the sync run' },
			provider: {
				type: 'string',
				description: 'Integration provider (e.g. SALESFORCE)',
			},
			credentialId: {
				type: 'number',
				nullable: true,
				description: 'Credential ID that triggered the sync',
			},
			organizationId: {
				type: 'number',
				nullable: true,
				description: 'Organization ID',
			},
			userId: {
				type: 'number',
				nullable: true,
				description: 'Cal.com user ID affected by this sync',
			},
			userName: {
				type: 'string',
				nullable: true,
				description: 'Display name of the affected user',
			},
			externalUserId: {
				type: 'string',
				nullable: true,
				description: 'External provider user identifier',
			},
			status: {
				type: 'string',
				description: 'Status of the sync run',
				enum: [
					'APPLIED',
					'SKIPPED_BY_RULE',
					'NO_RULES_MATCHED',
					'FAILED',
					'INVALID_SIGNATURE',
					'RATE_LIMITED',
				],
			},
			signatureVerified: {
				type: 'boolean',
				description: 'Whether the inbound webhook signature was verified',
			},
			errorMessage: {
				type: 'string',
				nullable: true,
				description: 'Error message if the sync failed',
			},
			createdAt: {
				type: 'string',
				description: 'When this sync run was recorded',
			},
			ruleEvaluations: {
				type: 'array',
				description: 'Rules evaluated during this sync run',
				items: { $ref: 'RuleEvaluationOutput' },
			},
			appliedFieldMappings: {
				type: 'array',
				description: 'Field mappings applied during this sync run',
				items: { $ref: 'FieldMappingAppliedOutput' },
			},
			teamMembershipChanges: {
				type: 'array',
				description: 'Team membership changes resulting from this sync run',
				items: { $ref: 'TeamMembershipChangeOutput' },
			},
		},
	}),
	InviteCoHostOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'InvitedCoHostOutputDto' },
		},
	}),
	InviteDataDto: () => ({
		type: 'object',
		required: ['token', 'inviteLink'],
		properties: {
			token: {
				type: 'string',
				description:
					'Unique invitation token for this team. Share this token with prospective members to allow them to join the team/organization.',
			},
			inviteLink: {
				type: 'string',
				description:
					'Complete invitation URL that can be shared with prospective members. Opens the signup page with the token and redirects to getting started after signup.',
			},
		},
	}),
	InviteGuestsOutputDto: () => ({
		type: 'object',
		required: [
			'invitedCount',
			'skippedAlreadyInvited',
			'skippedAlreadyRegistered',
			'skippedOnCooldown',
			'skippedInvalid',
			'failedCount',
			'outcomes',
		],
		properties: {
			invitedCount: { type: 'number' },
			skippedAlreadyInvited: { type: 'number' },
			skippedAlreadyRegistered: { type: 'number' },
			skippedOnCooldown: { type: 'number' },
			skippedInvalid: { type: 'number' },
			failedCount: {
				type: 'number',
				description:
					'Addresses whose invitation could not be saved. They can be retried.',
			},
			outcomes: {
				type: 'array',
				description: 'One entry per submitted address.',
				items: { $ref: 'InviteOutcomeOutputDto' },
			},
		},
	}),
	InviteGuestsOutputResponseDto: () => ({
		type: 'object',
		required: ['status', 'data'],
		properties: {
			status: { type: 'string', enum: ['success', 'error'] },
			data: { $ref: 'InviteGuestsOutputDto' },
		},
	}),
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
};
