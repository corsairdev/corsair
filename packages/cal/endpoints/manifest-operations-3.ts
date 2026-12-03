// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type { CalOperation } from './manifest';
export const operationData3: Record<string, () => CalOperation> = {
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
	'orgWebhooks.create': () => ({
		id: 'orgWebhooks.create',
		method: 'POST',
		path: '/v2/organizations/{orgId}/webhooks',
		version: null,
		request: 'json',
		fields: [
			['orgId', 'path', 'orgId'],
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
				orgId: { type: 'number' },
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
			required: ['active', 'orgId', 'subscriberUrl', 'triggers'],
		},
		output: { $ref: 'TeamWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgWebhooks.delete': () => ({
		id: 'orgWebhooks.delete',
		method: 'DELETE',
		path: '/v2/organizations/{orgId}/webhooks/{webhookId}',
		version: null,
		request: 'none',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'webhookId'],
		},
		output: { $ref: 'TeamWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgWebhooks.get': () => ({
		id: 'orgWebhooks.get',
		method: 'GET',
		path: '/v2/organizations/{orgId}/webhooks/{webhookId}',
		version: null,
		request: 'none',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['orgId', 'path', 'orgId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
				orgId: { type: 'number' },
			},
			required: ['orgId', 'webhookId'],
		},
		output: { $ref: 'TeamWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgWebhooks.list': () => ({
		id: 'orgWebhooks.list',
		method: 'GET',
		path: '/v2/organizations/{orgId}/webhooks',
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
		output: { $ref: 'TeamWebhooksOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgWebhooks.update': () => ({
		id: 'orgWebhooks.update',
		method: 'PATCH',
		path: '/v2/organizations/{orgId}/webhooks/{webhookId}',
		version: null,
		request: 'json',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['orgId', 'path', 'orgId'],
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
				webhookId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
				orgId: { type: 'number' },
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
			required: ['orgId', 'webhookId'],
		},
		output: { $ref: 'TeamWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'outOfOffice.create': () => ({
		id: 'outOfOffice.create',
		method: 'POST',
		path: '/v2/me/ooo',
		version: null,
		request: 'json',
		fields: [
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['notes', 'body', 'notes'],
			['toUserId', 'body', 'toUserId'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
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
			required: ['end', 'start'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'outOfOffice.delete': () => ({
		id: 'outOfOffice.delete',
		method: 'DELETE',
		path: '/v2/me/ooo/{oooId}',
		version: null,
		request: 'none',
		fields: [['oooId', 'path', 'oooId']],
		input: {
			type: 'object',
			properties: { oooId: { type: 'number' } },
			required: ['oooId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'outOfOffice.list': () => ({
		id: 'outOfOffice.list',
		method: 'GET',
		path: '/v2/me/ooo',
		version: null,
		request: 'none',
		fields: [
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['sortStart', 'query', 'sortStart'],
			['sortEnd', 'query', 'sortEnd'],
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
			},
			required: [],
		},
		output: { $ref: 'UserOoosOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'outOfOffice.update': () => ({
		id: 'outOfOffice.update',
		method: 'PATCH',
		path: '/v2/me/ooo/{oooId}',
		version: null,
		request: 'json',
		fields: [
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
			required: ['oooId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'routingForms.calculateSlots': () => ({
		id: 'routingForms.calculateSlots',
		method: 'POST',
		path: '/v2/routing-forms/{routingFormId}/calculate-slots',
		version: null,
		request: 'json',
		fields: [
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['timeZone', 'query', 'timeZone'],
			['duration', 'query', 'duration'],
			['format', 'query', 'format'],
			['bookingUidToReschedule', 'query', 'bookingUidToReschedule'],
			['rescheduleWithSameHost', 'query', 'rescheduleWithSameHost'],
			['routingFormId', 'path', 'routingFormId'],
			['body', 'raw', ''],
		],
		input: {
			type: 'object',
			properties: {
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
				routingFormId: { type: 'string' },
				body: { type: 'object', additionalProperties: { type: 'string' } },
			},
			required: ['body', 'end', 'routingFormId', 'start'],
		},
		output: { $ref: 'ResponseSlotsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'schedules.create': () => ({
		id: 'schedules.create',
		method: 'POST',
		path: '/v2/schedules',
		version: '2024-06-11',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['timeZone', 'body', 'timeZone'],
			['availability', 'body', 'availability'],
			['isDefault', 'body', 'isDefault'],
			['overrides', 'body', 'overrides'],
		],
		input: {
			type: 'object',
			properties: {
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
			required: ['isDefault', 'name', 'timeZone'],
		},
		output: { $ref: 'CreateScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'schedules.delete': () => ({
		id: 'schedules.delete',
		method: 'DELETE',
		path: '/v2/schedules/{scheduleId}',
		version: '2024-06-11',
		request: 'none',
		fields: [['scheduleId', 'path', 'scheduleId']],
		input: {
			type: 'object',
			properties: { scheduleId: { type: 'number' } },
			required: ['scheduleId'],
		},
		output: { $ref: 'DeleteScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'schedules.get': () => ({
		id: 'schedules.get',
		method: 'GET',
		path: '/v2/schedules/{scheduleId}',
		version: '2024-06-11',
		request: 'none',
		fields: [['scheduleId', 'path', 'scheduleId']],
		input: {
			type: 'object',
			properties: { scheduleId: { type: 'number' } },
			required: ['scheduleId'],
		},
		output: { $ref: 'GetScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'schedules.getDefault': () => ({
		id: 'schedules.getDefault',
		method: 'GET',
		path: '/v2/schedules/default',
		version: '2024-06-11',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'GetDefaultScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'schedules.list': () => ({
		id: 'schedules.list',
		method: 'GET',
		path: '/v2/schedules',
		version: '2024-06-11',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'GetSchedulesOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'schedules.update': () => ({
		id: 'schedules.update',
		method: 'PATCH',
		path: '/v2/schedules/{scheduleId}',
		version: '2024-06-11',
		request: 'json',
		fields: [
			['scheduleId', 'path', 'scheduleId'],
			['name', 'body', 'name'],
			['timeZone', 'body', 'timeZone'],
			['availability', 'body', 'availability'],
			['isDefault', 'body', 'isDefault'],
			['overrides', 'body', 'overrides'],
		],
		input: {
			type: 'object',
			properties: {
				scheduleId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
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
			required: ['scheduleId'],
		},
		output: { $ref: 'UpdateScheduleOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'selectedCalendars.create': () => ({
		id: 'selectedCalendars.create',
		method: 'POST',
		path: '/v2/selected-calendars',
		version: null,
		request: 'json',
		fields: [
			['integration', 'body', 'integration'],
			['externalId', 'body', 'externalId'],
			['credentialId', 'body', 'credentialId'],
			['delegationCredentialId', 'body', 'delegationCredentialId'],
		],
		input: {
			type: 'object',
			properties: {
				integration: { type: 'string' },
				externalId: { type: 'string' },
				credentialId: { type: 'number' },
				delegationCredentialId: { type: 'string' },
			},
			required: ['credentialId', 'externalId', 'integration'],
		},
		output: { $ref: 'SelectedCalendarOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'selectedCalendars.delete': () => ({
		id: 'selectedCalendars.delete',
		method: 'DELETE',
		path: '/v2/selected-calendars',
		version: null,
		request: 'none',
		fields: [
			['integration', 'query', 'integration'],
			['externalId', 'query', 'externalId'],
			['credentialId', 'query', 'credentialId'],
			['delegationCredentialId', 'query', 'delegationCredentialId'],
		],
		input: {
			type: 'object',
			properties: {
				integration: { type: 'string' },
				externalId: { type: 'string' },
				credentialId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
				delegationCredentialId: { type: 'string' },
			},
			required: ['credentialId', 'externalId', 'integration'],
		},
		output: { $ref: 'SelectedCalendarOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'slots.deleteReservation': () => ({
		id: 'slots.deleteReservation',
		method: 'DELETE',
		path: '/v2/slots/reservations/{uid}',
		version: '2024-09-04',
		request: 'none',
		fields: [['uid', 'path', 'uid']],
		input: {
			type: 'object',
			properties: { uid: { type: 'string' } },
			required: ['uid'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'slots.getReservation': () => ({
		id: 'slots.getReservation',
		method: 'GET',
		path: '/v2/slots/reservations/{uid}',
		version: '2024-09-04',
		request: 'none',
		fields: [['uid', 'path', 'uid']],
		input: {
			type: 'object',
			properties: { uid: { type: 'string' } },
			required: ['uid'],
		},
		output: { $ref: 'GetReservedSlotOutput_2024_09_04' },
		empty: false,
		bodyAlternatives: [],
	}),
	'slots.list': () => ({
		id: 'slots.list',
		method: 'GET',
		path: '/v2/slots',
		version: '2024-09-04',
		request: 'none',
		fields: [
			['hostUsernames', 'query', 'hostUsernames'],
			['bookingUidToReschedule', 'query', 'bookingUidToReschedule'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['organizationSlug', 'query', 'organizationSlug'],
			['teamSlug', 'query', 'teamSlug'],
			['username', 'query', 'username'],
			['eventTypeSlug', 'query', 'eventTypeSlug'],
			['eventTypeId', 'query', 'eventTypeId'],
			['usernames', 'query', 'usernames'],
			['format', 'query', 'format'],
			['duration', 'query', 'duration'],
			['timeZone', 'query', 'timeZone'],
		],
		input: {
			type: 'object',
			properties: {
				hostUsernames: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', items: { type: 'string', maxLength: 255 } },
					],
					description:
						'Only for collective event types: returns the slots when just these hosts are all available, instead of every host. Pass usernames separated by commas e.g. ?hostUsernames=alice,bob, or repeat the key e.g. ?hostUsernames=alice&hostUsernames=bob. For a team in an organization, use the hosts\' organization usernames. Every username must be a host of the event type, otherwise the request fails with 400 and the message "invalid_hosts". At most 50 distinct usernames of at most 255 characters each. Leaving it out, or passing it empty, returns the slots of every host. A seated event type refuses it with 400. Ignored for other event types, for dynamic events (usernames) and when bookingUidToReschedule is passed: a reschedule keeps the hosts of the original booking. To book the slot with the same hosts, pass the same hostUsernames when creating the booking.',
				},
				bookingUidToReschedule: {
					type: 'string',
					description:
						'The unique identifier of the booking being rescheduled. When provided will ensure that the original booking time appears within the returned available slots when rescheduling.',
				},
				start: {
					type: 'string',
					description:
						'Time starting from which available slots should be checked. Must be in UTC timezone as ISO 8601 datestring. You can pass date without hours which defaults to start of day or specify hours: 2024-08-13 (will have hours 00:00:00 aka at very beginning of the date) or you can specify hours manually like 2024-08-13T09:00:00Z.',
				},
				end: {
					type: 'string',
					description:
						'Time until which available slots should be checked. Must be in UTC timezone as ISO 8601 datestring. You can pass date without hours which defaults to end of day or specify hours: 2024-08-20 (will have hours 23:59:59 aka at the very end of the date) or you can specify hours manually like 2024-08-20T18:00:00Z.',
				},
				organizationSlug: {
					type: 'string',
					description:
						'The slug of the organization to which user with username belongs or team with teamSlug belongs.',
				},
				teamSlug: {
					type: 'string',
					description:
						'The slug of the team who owns event type with eventTypeSlug - used when slots are checked for team event type.',
				},
				username: {
					type: 'string',
					description:
						'The username of the user who owns event type with eventTypeSlug - used when slots are checked for individual user event type.',
				},
				eventTypeSlug: {
					type: 'string',
					description:
						'The slug of the event type for which available slots should be checked. If slug is provided then username or teamSlug must be provided too and if relevant organizationSlug too.',
				},
				eventTypeId: {
					type: 'number',
					description:
						'The ID of the event type for which available slots should be checked.',
				},
				usernames: {
					type: 'string',
					description:
						'The usernames for which available slots should be checked separated by a comma. Checking slots by usernames is used mainly for dynamic events where there is no specific event but we just want to know when 2 or more people are available. Must contain at least 2 usernames.',
				},
				format: {
					type: 'string',
					description:
						"Format of slot times in response. Use 'range' to get start and end times. Use 'time' or omit this query parameter to get only start time.",
				},
				duration: {
					type: 'number',
					description:
						'If event type has multiple possible durations then you can specify the desired duration here. Also, if you are fetching slots for a dynamic event then you can specify the duration her which defaults to 30, meaning that returned slots will be each 30 minutes long.',
				},
				timeZone: {
					type: 'string',
					description:
						'Time zone in which the available slots should be returned. Defaults to UTC.',
				},
			},
			required: ['end', 'start'],
		},
		output: {
			type: 'object',
			properties: {
				status: { type: 'string', enum: ['success', 'error'] },
				data: {
					type: 'object',
					description:
						'Slots by date, as objects with start and, in range format, end. Seated slots add attendeesCount and bookingUid.',
					additionalProperties: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								start: { type: 'string' },
								end: { type: 'string' },
								attendeesCount: { type: 'number' },
								bookingUid: { type: 'string' },
							},
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'slots.reserve': () => ({
		id: 'slots.reserve',
		method: 'POST',
		path: '/v2/slots/reservations',
		version: '2024-09-04',
		request: 'json',
		fields: [
			['eventTypeId', 'body', 'eventTypeId'],
			['slotStart', 'body', 'slotStart'],
			['slotDuration', 'body', 'slotDuration'],
			['reservationDuration', 'body', 'reservationDuration'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: {
					type: 'number',
					description:
						'The ID of the event type for which slot should be reserved.',
				},
				slotStart: {
					type: 'string',
					format: 'date-time',
					description:
						'ISO 8601 datestring in UTC timezone representing available slot.',
				},
				slotDuration: {
					type: 'number',
					description:
						"By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
				},
				reservationDuration: {
					type: 'number',
					description:
						'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret). For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
				},
			},
			required: ['eventTypeId', 'slotStart'],
		},
		output: { $ref: 'ReserveSlotOutputResponse_2024_09_04' },
		empty: false,
		bodyAlternatives: [],
	}),
	'slots.updateReservation': () => ({
		id: 'slots.updateReservation',
		method: 'PATCH',
		path: '/v2/slots/reservations/{uid}',
		version: '2024-09-04',
		request: 'json',
		fields: [
			['uid', 'path', 'uid'],
			['eventTypeId', 'body', 'eventTypeId'],
			['slotStart', 'body', 'slotStart'],
			['slotDuration', 'body', 'slotDuration'],
			['reservationDuration', 'body', 'reservationDuration'],
		],
		input: {
			type: 'object',
			properties: {
				uid: { type: 'string' },
				eventTypeId: {
					type: 'number',
					description:
						'The ID of the event type for which slot should be reserved.',
				},
				slotStart: {
					type: 'string',
					format: 'date-time',
					description:
						'ISO 8601 datestring in UTC timezone representing available slot.',
				},
				slotDuration: {
					type: 'number',
					description:
						"By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
				},
				reservationDuration: {
					type: 'number',
					description:
						'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret). For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
				},
			},
			required: ['eventTypeId', 'slotStart', 'uid'],
		},
		output: { $ref: 'ReserveSlotOutputResponse_2024_09_04' },
		empty: false,
		bodyAlternatives: [],
	}),
	'stripe.checkConnection': () => ({
		id: 'stripe.checkConnection',
		method: 'GET',
		path: '/v2/stripe/check',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'StripCredentialsCheckOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'stripe.getConnectUrl': () => ({
		id: 'stripe.getConnectUrl',
		method: 'GET',
		path: '/v2/stripe/connect',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'StripConnectOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.create': () => ({
		id: 'teamBookingLimitPools.create',
		method: 'POST',
		path: '/v2/teams/{teamId}/booking-limit-pools',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['perDay', 'body', 'perDay'],
			['perWeek', 'body', 'perWeek'],
			['perMonth', 'body', 'perMonth'],
			['perYear', 'body', 'perYear'],
			['name', 'body', 'name'],
			['mode', 'body', 'mode'],
			['eventTypeIds', 'body', 'eventTypeIds'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				perDay: { type: 'number', nullable: true, minimum: 1 },
				perWeek: { type: 'number', nullable: true, minimum: 1 },
				perMonth: { type: 'number', nullable: true, minimum: 1 },
				perYear: { type: 'number', nullable: true, minimum: 1 },
				name: { type: 'string', minLength: 1 },
				mode: {
					type: 'string',
					description:
						'SHARED: each host has one allowance across every event in the pool. PER_EVENT: the same allowance applies to each event separately.',
					enum: ['SHARED', 'PER_EVENT'],
				},
				eventTypeIds: {
					type: 'array',
					description:
						'Round-robin event type UUIDs of the team (short UUIDs accepted). Each event type can be in one pool. Legacy numeric IDs require organization access.',
					minItems: 1,
					maxItems: 10000,
					uniqueItems: true,
					items: {
						anyOf: [{ type: 'string', format: 'uuid' }, { type: 'number' }],
					},
				},
			},
			required: ['eventTypeIds', 'mode', 'name', 'teamId'],
		},
		output: { $ref: 'BookingLimitPoolResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.delete': () => ({
		id: 'teamBookingLimitPools.delete',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/booking-limit-pools/{poolId}',
		version: null,
		request: 'none',
		fields: [
			['teamId', 'path', 'teamId'],
			['poolId', 'path', 'poolId'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				poolId: {
					type: 'string',
					format: 'uuid',
					description: 'Pool UUID; short UUID form is accepted too.',
				},
			},
			required: ['poolId', 'teamId'],
		},
		output: null,
		empty: true,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.list': () => ({
		id: 'teamBookingLimitPools.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/booking-limit-pools',
		version: null,
		request: 'none',
		fields: [['teamId', 'path', 'teamId']],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId'],
		},
		output: { $ref: 'BookingLimitPoolsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.listHosts': () => ({
		id: 'teamBookingLimitPools.listHosts',
		method: 'GET',
		path: '/v2/teams/{teamId}/booking-limit-pools/{poolId}/hosts',
		version: null,
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['take', 'query', 'take'],
			['teamId', 'path', 'teamId'],
			['poolId', 'path', 'poolId'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					format: 'uuid',
					description: 'The `nextCursor` of the previous page.',
				},
				take: { type: 'number', minimum: 1, maximum: 100 },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				poolId: {
					type: 'string',
					format: 'uuid',
					description: 'Pool UUID; short UUID form is accepted too.',
				},
			},
			required: ['poolId', 'teamId'],
		},
		output: { $ref: 'BookingLimitPoolHostsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.removeHost': () => ({
		id: 'teamBookingLimitPools.removeHost',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/booking-limit-pools/{poolId}/hosts/{userId}',
		version: null,
		request: 'none',
		fields: [
			['teamId', 'path', 'teamId'],
			['userId', 'path', 'userId'],
			['poolId', 'path', 'poolId'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				userId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: 'User UUID; short UUID form is accepted too.',
				},
				poolId: {
					type: 'string',
					format: 'uuid',
					description: 'Pool UUID; short UUID form is accepted too.',
				},
			},
			required: ['poolId', 'teamId', 'userId'],
		},
		output: null,
		empty: true,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.replaceHost': () => ({
		id: 'teamBookingLimitPools.replaceHost',
		method: 'PUT',
		path: '/v2/teams/{teamId}/booking-limit-pools/{poolId}/hosts/{userId}',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['userId', 'path', 'userId'],
			['poolId', 'path', 'poolId'],
			['hostLimit', 'body', 'hostLimit'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				userId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: 'User UUID; short UUID form is accepted too.',
				},
				poolId: {
					type: 'string',
					format: 'uuid',
					description: 'Pool UUID; short UUID form is accepted too.',
				},
				hostLimit: {
					description:
						"The host's complete limit; an omitted or null interval uses the pool's limit, and an empty object clears the host's own limit.",
					allOf: [{ $ref: 'BookingLimitsPatchInput' }],
				},
			},
			required: ['hostLimit', 'poolId', 'teamId', 'userId'],
		},
		output: { $ref: 'BookingLimitPoolHostResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.update': () => ({
		id: 'teamBookingLimitPools.update',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/booking-limit-pools/{poolId}',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['poolId', 'path', 'poolId'],
			['perDay', 'body', 'perDay'],
			['perWeek', 'body', 'perWeek'],
			['perMonth', 'body', 'perMonth'],
			['perYear', 'body', 'perYear'],
			['name', 'body', 'name'],
			['mode', 'body', 'mode'],
			['eventTypeIds', 'body', 'eventTypeIds'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				poolId: {
					type: 'string',
					format: 'uuid',
					description: 'Pool UUID; short UUID form is accepted too.',
				},
				perDay: { type: 'number', nullable: true, minimum: 1 },
				perWeek: { type: 'number', nullable: true, minimum: 1 },
				perMonth: { type: 'number', nullable: true, minimum: 1 },
				perYear: { type: 'number', nullable: true, minimum: 1 },
				name: { type: 'string', minLength: 1 },
				mode: {
					type: 'string',
					description: "Changing the mode keeps every host's own limit.",
					enum: ['SHARED', 'PER_EVENT'],
				},
				eventTypeIds: {
					type: 'array',
					description:
						"Replaces the pool's event type UUIDs (short UUIDs accepted). Legacy numeric IDs require organization access.",
					minItems: 1,
					maxItems: 10000,
					uniqueItems: true,
					items: {
						anyOf: [{ type: 'string', format: 'uuid' }, { type: 'number' }],
					},
				},
			},
			required: ['poolId', 'teamId'],
		},
		output: { $ref: 'BookingLimitPoolResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamBookingLimitPools.updateHost': () => ({
		id: 'teamBookingLimitPools.updateHost',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/booking-limit-pools/{poolId}/hosts/{userId}',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['userId', 'path', 'userId'],
			['poolId', 'path', 'poolId'],
			['hostLimit', 'body', 'hostLimit'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				userId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: 'User UUID; short UUID form is accepted too.',
				},
				poolId: {
					type: 'string',
					format: 'uuid',
					description: 'Pool UUID; short UUID form is accepted too.',
				},
				hostLimit: {
					description:
						"The intervals to change; an omitted interval is left alone and null returns it to the pool's limit.",
					allOf: [{ $ref: 'BookingLimitsPatchInput' }],
				},
			},
			required: ['hostLimit', 'poolId', 'teamId', 'userId'],
		},
		output: { $ref: 'BookingLimitPoolHostResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamBookings.list': () => ({
		id: 'teamBookings.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/bookings',
		version: null,
		request: 'none',
		fields: [
			['status', 'query', 'status', ','],
			['attendeeEmail', 'query', 'attendeeEmail'],
			['attendeeName', 'query', 'attendeeName'],
			['bookingUid', 'query', 'bookingUid'],
			['eventTypeIds', 'query', 'eventTypeIds'],
			['eventTypeId', 'query', 'eventTypeId'],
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
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId'],
		},
		output: { $ref: 'GetBookingsOutput_2024_08_13' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypeWebhooks.create': () => ({
		id: 'teamEventTypeWebhooks.create',
		method: 'POST',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/webhooks',
		version: null,
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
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
			required: [
				'active',
				'eventTypeId',
				'subscriberUrl',
				'teamId',
				'triggers',
			],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypeWebhooks.delete': () => ({
		id: 'teamEventTypeWebhooks.delete',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/webhooks/{webhookId}',
		version: null,
		request: 'none',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
				eventTypeId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['eventTypeId', 'teamId', 'webhookId'],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypeWebhooks.deleteAll': () => ({
		id: 'teamEventTypeWebhooks.deleteAll',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/webhooks',
		version: null,
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				eventTypeId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'DeleteManyWebhooksOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypeWebhooks.get': () => ({
		id: 'teamEventTypeWebhooks.get',
		method: 'GET',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/webhooks/{webhookId}',
		version: null,
		request: 'none',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
				eventTypeId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['eventTypeId', 'teamId', 'webhookId'],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypeWebhooks.list': () => ({
		id: 'teamEventTypeWebhooks.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/webhooks',
		version: null,
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'EventTypeWebhooksOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypeWebhooks.update': () => ({
		id: 'teamEventTypeWebhooks.update',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/webhooks/{webhookId}',
		version: null,
		request: 'json',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
				webhookId: {
					anyOf: [{ type: 'number' }, { type: 'string' }],
					description: '',
				},
				eventTypeId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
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
			required: ['eventTypeId', 'teamId', 'webhookId'],
		},
		output: { $ref: 'EventTypeWebhookOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.create': () => ({
		id: 'teamEventTypes.create',
		method: 'POST',
		path: '/v2/teams/{teamId}/event-types',
		version: '2026-06-12',
		request: 'json',
		fields: [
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
	'teamEventTypes.createBookingField': () => ({
		id: 'teamEventTypes.createBookingField',
		method: 'POST',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
			required: ['bookingFields', 'eventTypeId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.createPhoneCall': () => ({
		id: 'teamEventTypes.createPhoneCall',
		method: 'POST',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/create-phone-call',
		version: '2026-06-12',
		request: 'json',
		fields: [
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
				'teamId',
				'templateType',
				'yourPhoneNumber',
			],
		},
		output: { $ref: 'CreatePhoneCallOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.delete': () => ({
		id: 'teamEventTypes.delete',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'DeleteTeamEventTypeOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.deleteBookingField': () => ({
		id: 'teamEventTypes.deleteBookingField',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/booking-fields/{slug}',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['slug', 'path', 'slug'],
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['eventTypeId', 'slug', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.get': () => ({
		id: 'teamEventTypes.get',
		method: 'GET',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'GetTeamEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.getCalendarInvites': () => ({
		id: 'teamEventTypes.getCalendarInvites',
		method: 'GET',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/calendar-invites',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'EventTypeCalendarInvitesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.list': () => ({
		id: 'teamEventTypes.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/event-types',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventSlug', 'query', 'eventSlug'],
			['hostsLimit', 'query', 'hostsLimit'],
			['sortCreatedAt', 'query', 'sortCreatedAt'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['teamId'],
		},
		output: { $ref: 'GetTeamEventTypesOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.listBookingFields': () => ({
		id: 'teamEventTypes.listBookingFields',
		method: 'GET',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'none',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.replaceBookingFields': () => ({
		id: 'teamEventTypes.replaceBookingFields',
		method: 'PUT',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
			required: ['bookingFields', 'eventTypeId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.update': () => ({
		id: 'teamEventTypes.update',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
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
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'UpdateTeamEventTypeOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.updateBookingFields': () => ({
		id: 'teamEventTypes.updateBookingFields',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/booking-fields',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
				bookingFields: {
					type: 'array',
					description:
						"Booking fields to update. Identify each field by `slug` and include at least one property to change. `field` and a custom field's `type` cannot be changed. Null values and repeated slugs are not allowed, except `showWhen: null`, which removes a follow-up condition. Workflow-added fields are read-only.",
					minItems: 1,
					items: {
						type: 'object',
						minProperties: 2,
						required: ['slug'],
						properties: {
							slug: {
								type: 'string',
								description: "Only allowed value is 'name'.",
							},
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
							firstNameLabel: { type: 'string' },
							firstNamePlaceholder: { type: 'string' },
							lastNameLabel: { type: 'string' },
							lastNamePlaceholder: { type: 'string' },
							lastNameRequired: {
								type: 'boolean',
								description:
									'Whether the last name sub-field is required. The first name sub-field is always required and cannot be configured.',
							},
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
							showWhen: {
								type: 'object',
								nullable: true,
								description:
									'Show this question only when an earlier question has one of the listed answers. The earlier question must be a select, radio, checkbox group, multi-select, or checkbox. Send null to show it to every booker.',
								allOf: [{ $ref: 'BookingFieldShowWhenInput_2026_06_12' }],
							},
							minLength: {
								type: 'number',
								description:
									'Minimum character length for the long text field. Defaults to 0 if not provided.',
								minimum: 0,
								maximum: 1000,
							},
							maxLength: {
								type: 'number',
								description:
									'Maximum character length for the long text field. Defaults to 1000 if not provided.',
								minimum: 0,
								maximum: 1000,
							},
							options: { type: 'array', items: { type: 'string' } },
						},
					},
				},
			},
			required: ['bookingFields', 'eventTypeId', 'teamId'],
		},
		output: { $ref: 'BookingFieldsOutput_2026_06_12' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEventTypes.updateCalendarInvites': () => ({
		id: 'teamEventTypes.updateCalendarInvites',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/event-types/{eventTypeId}/calendar-invites',
		version: '2026-06-12',
		request: 'json',
		fields: [
			['eventTypeId', 'path', 'eventTypeId'],
			['teamId', 'path', 'teamId'],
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
				host: {
					description: 'Host calendar-invite description settings.',
					allOf: [{ $ref: 'CalendarInviteTemplateInputDto' }],
				},
				guest: {
					description: 'Guest calendar-invite description settings.',
					allOf: [{ $ref: 'CalendarInviteTemplateInputDto' }],
				},
			},
			required: ['eventTypeId', 'teamId'],
		},
		output: { $ref: 'EventTypeCalendarInvitesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEvents.create': () => ({
		id: 'teamEvents.create',
		method: 'POST',
		path: '/v2/teams/{teamId}/events',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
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
			required: ['endTime', 'startTime', 'teamId', 'timeZone', 'title'],
		},
		output: { $ref: 'EventOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamEvents.list': () => ({
		id: 'teamEvents.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/events',
		version: '2026-05-01',
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['slug', 'query', 'slug'],
			['status', 'query', 'status'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Opaque cursor for cursor-based pagination. Pass the `pagination.nextCursor` value from a previous response to fetch the next page. Omit to fetch the first page.',
				},
				limit: {
					type: 'number',
					minimum: 1,
					maximum: 250,
					description: 'Maximum number of Events to return.',
				},
				slug: {
					type: 'string',
					description:
						"Filter by the event's public page slug (cal.com/{slug}).",
				},
				status: {
					type: 'string',
					enum: ['draft', 'upcoming', 'past'],
					description:
						'Filter events by lifecycle status. `draft`: not published and not cancelled, ordered soonest first. `upcoming`: published and not yet ended, or cancelled but not yet started, ordered soonest first. `past`: everything else, ordered latest first. Omit to return all statuses, newest first. When provided, `pagination.nextCursor` encodes the status — cursors from one status value cannot be used with another and return 400.',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId'],
		},
		output: { $ref: 'EventsCursorOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamMemberships.create': () => ({
		id: 'teamMemberships.create',
		method: 'POST',
		path: '/v2/teams/{teamId}/memberships',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
			['userId', 'body', 'userId'],
			['accepted', 'body', 'accepted'],
			['role', 'body', 'role'],
			['disableImpersonation', 'body', 'disableImpersonation'],
		],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				userId: { type: 'number' },
				accepted: {
					type: 'boolean',
					description:
						"Only applied when the team is an organization sub-team and the user is already an accepted member of the organization, or when the user is a managed user of the team's OAuth client. Otherwise a sub-team membership is created as a pending invite (`accepted: false`) that the user has to accept. A team outside an organization can add only managed users of its OAuth client; any other user returns 403 and has to be invited with an invite link or by email.",
				},
				role: { type: 'string', enum: ['MEMBER', 'OWNER', 'ADMIN'] },
				disableImpersonation: { type: 'boolean' },
			},
			required: ['teamId', 'userId'],
		},
		output: { $ref: 'CreateTeamMembershipOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamMemberships.delete': () => ({
		id: 'teamMemberships.delete',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/memberships/{membershipId}',
		version: null,
		request: 'none',
		fields: [
			['membershipId', 'path', 'membershipId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				membershipId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['membershipId', 'teamId'],
		},
		output: { $ref: 'DeleteTeamMembershipOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamMemberships.get': () => ({
		id: 'teamMemberships.get',
		method: 'GET',
		path: '/v2/teams/{teamId}/memberships/{membershipId}',
		version: null,
		request: 'none',
		fields: [
			['membershipId', 'path', 'membershipId'],
			['teamId', 'path', 'teamId'],
		],
		input: {
			type: 'object',
			properties: {
				membershipId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['membershipId', 'teamId'],
		},
		output: { $ref: 'GetTeamMembershipOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamMemberships.list': () => ({
		id: 'teamMemberships.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/memberships',
		version: null,
		request: 'none',
		fields: [
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['emails', 'query', 'emails', ','],
			['teamId', 'path', 'teamId'],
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
				emails: {
					type: 'array',
					minItems: 1,
					maxItems: 20,
					items: { type: 'string', format: 'email' },
					description:
						'Filter team memberships by email addresses. If you want to filter by multiple emails, separate them with a comma (max 20 emails for performance).',
				},
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId'],
		},
		output: { $ref: 'GetTeamMembershipsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamMemberships.update': () => ({
		id: 'teamMemberships.update',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/memberships/{membershipId}',
		version: null,
		request: 'json',
		fields: [
			['membershipId', 'path', 'membershipId'],
			['teamId', 'path', 'teamId'],
			['accepted', 'body', 'accepted'],
			['role', 'body', 'role'],
			['disableImpersonation', 'body', 'disableImpersonation'],
		],
		input: {
			type: 'object',
			properties: {
				membershipId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				accepted: {
					type: 'boolean',
					description:
						"Setting `true` on a pending membership is only allowed when the team is an organization sub-team and the user is already an accepted member of the organization, or when the user is a managed user of the team's OAuth client; otherwise the request returns 403.",
				},
				role: { type: 'string', enum: ['MEMBER', 'OWNER', 'ADMIN'] },
				disableImpersonation: { type: 'boolean' },
			},
			required: ['membershipId', 'teamId'],
		},
		output: { $ref: 'UpdateTeamMembershipOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamRoutingFormResponses.createAndListSlots': () => ({
		id: 'teamRoutingFormResponses.createAndListSlots',
		method: 'POST',
		path: '/v2/teams/{teamId}/routing-forms/{routingFormId}/responses',
		version: null,
		request: 'none',
		fields: [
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
			required: ['end', 'routingFormId', 'start', 'teamId'],
		},
		output: { $ref: 'CreateRoutingFormResponseOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamSchedules.list': () => ({
		id: 'teamSchedules.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/schedules',
		version: null,
		request: 'none',
		fields: [
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['teamId'],
		},
		output: { $ref: 'GetSchedulesOutput_2024_06_11' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamUserOutOfOffice.create': () => ({
		id: 'teamUserOutOfOffice.create',
		method: 'POST',
		path: '/v2/teams/{teamId}/users/{userId}/ooo',
		version: null,
		request: 'json',
		fields: [
			['userId', 'path', 'userId'],
			['teamId', 'path', 'teamId'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['notes', 'body', 'notes'],
			['toUserId', 'body', 'toUserId'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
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
			required: ['end', 'start', 'teamId', 'userId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamUserOutOfOffice.delete': () => ({
		id: 'teamUserOutOfOffice.delete',
		method: 'DELETE',
		path: '/v2/teams/{teamId}/users/{userId}/ooo/{oooId}',
		version: null,
		request: 'none',
		fields: [
			['oooId', 'path', 'oooId'],
			['teamId', 'path', 'teamId'],
			['userId', 'path', 'userId'],
		],
		input: {
			type: 'object',
			properties: {
				oooId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
				userId: { type: 'number' },
			},
			required: ['oooId', 'teamId', 'userId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamUserOutOfOffice.list': () => ({
		id: 'teamUserOutOfOffice.list',
		method: 'GET',
		path: '/v2/teams/{teamId}/users/{userId}/ooo',
		version: null,
		request: 'none',
		fields: [
			['userId', 'path', 'userId'],
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['sortStart', 'query', 'sortStart'],
			['sortEnd', 'query', 'sortEnd'],
			['teamId', 'path', 'teamId'],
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
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId', 'userId'],
		},
		output: { $ref: 'UserOoosOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamUserOutOfOffice.update': () => ({
		id: 'teamUserOutOfOffice.update',
		method: 'PATCH',
		path: '/v2/teams/{teamId}/users/{userId}/ooo/{oooId}',
		version: null,
		request: 'json',
		fields: [
			['userId', 'path', 'userId'],
			['oooId', 'path', 'oooId'],
			['teamId', 'path', 'teamId'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['notes', 'body', 'notes'],
			['toUserId', 'body', 'toUserId'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				userId: { type: 'number' },
				oooId: { type: 'number' },
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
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
			required: ['oooId', 'teamId', 'userId'],
		},
		output: { $ref: 'UserOooOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.getEmail': () => ({
		id: 'teamVerifiedResources.getEmail',
		method: 'GET',
		path: '/v2/teams/{teamId}/verified-resources/emails/{id}',
		version: null,
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['id', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedEmailOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.getPhone': () => ({
		id: 'teamVerifiedResources.getPhone',
		method: 'GET',
		path: '/v2/teams/{teamId}/verified-resources/phones/{id}',
		version: null,
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['id', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedPhoneOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.listEmails': () => ({
		id: 'teamVerifiedResources.listEmails',
		method: 'GET',
		path: '/v2/teams/{teamId}/verified-resources/emails',
		version: null,
		request: 'none',
		fields: [
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['teamId'],
		},
		output: { $ref: 'TeamVerifiedEmailsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.listPhones': () => ({
		id: 'teamVerifiedResources.listPhones',
		method: 'GET',
		path: '/v2/teams/{teamId}/verified-resources/phones',
		version: null,
		request: 'none',
		fields: [
			['take', 'query', 'take'],
			['skip', 'query', 'skip'],
			['teamId', 'path', 'teamId'],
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
			},
			required: ['teamId'],
		},
		output: { $ref: 'TeamVerifiedPhonesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.requestEmailCode': () => ({
		id: 'teamVerifiedResources.requestEmailCode',
		method: 'POST',
		path: '/v2/teams/{teamId}/verified-resources/emails/verification-code/request',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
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
				email: {
					type: 'string',
					format: 'email',
					description: 'Email to verify.',
				},
			},
			required: ['email', 'teamId'],
		},
		output: { $ref: 'RequestEmailVerificationOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.requestPhoneCode': () => ({
		id: 'teamVerifiedResources.requestPhoneCode',
		method: 'POST',
		path: '/v2/teams/{teamId}/verified-resources/phones/verification-code/request',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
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
				phone: { type: 'string', description: 'Phone number to verify.' },
			},
			required: ['phone', 'teamId'],
		},
		output: { $ref: 'RequestPhoneVerificationOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.verifyEmail': () => ({
		id: 'teamVerifiedResources.verifyEmail',
		method: 'POST',
		path: '/v2/teams/{teamId}/verified-resources/emails/verification-code/verify',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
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
			required: ['code', 'email', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedEmailOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teamVerifiedResources.verifyPhone': () => ({
		id: 'teamVerifiedResources.verifyPhone',
		method: 'POST',
		path: '/v2/teams/{teamId}/verified-resources/phones/verification-code/verify',
		version: null,
		request: 'json',
		fields: [
			['teamId', 'path', 'teamId'],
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
				phone: { type: 'string', description: 'phone number to verify.' },
				code: {
					type: 'string',
					description: 'verification code sent to the phone number to verify',
				},
			},
			required: ['code', 'phone', 'teamId'],
		},
		output: { $ref: 'TeamVerifiedPhoneOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.createInviteLink': () => ({
		id: 'teams.createInviteLink',
		method: 'POST',
		path: '/v2/teams/{teamId}/invite',
		version: null,
		request: 'none',
		fields: [['teamId', 'path', 'teamId']],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId'],
		},
		output: { $ref: 'CreateInviteOutputDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.delete': () => ({
		id: 'teams.delete',
		method: 'DELETE',
		path: '/v2/teams/{teamId}',
		version: null,
		request: 'none',
		fields: [['teamId', 'path', 'teamId']],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId'],
		},
		output: { $ref: 'OrgTeamOutputResponseDto' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.get': () => ({
		id: 'teams.get',
		method: 'GET',
		path: '/v2/teams/{teamId}',
		version: null,
		request: 'none',
		fields: [['teamId', 'path', 'teamId']],
		input: {
			type: 'object',
			properties: {
				teamId: {
					anyOf: [{ type: 'string' }, { type: 'number' }],
					description:
						"The team's uuid (preferred), its short-uuid (Flickr Base58) form, or its numeric id.",
				},
			},
			required: ['teamId'],
		},
		output: { $ref: 'GetTeamOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.list': () => ({
		id: 'teams.list',
		method: 'GET',
		path: '/v2/teams',
		version: null,
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'GetTeamsOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.update': () => ({
		id: 'teams.update',
		method: 'PATCH',
		path: '/v2/teams/{teamId}',
		version: null,
		request: 'json',
		fields: [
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
			required: ['teamId'],
		},
		output: { $ref: 'UpdateTeamOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'timezones.list': () => ({
		id: 'timezones.list',
		method: 'GET',
		path: '/v2/timezones',
		version: null,
		request: 'none',
		fields: [
			['search', 'query', 'search'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				search: {
					type: 'string',
					maxLength: 100,
					description:
						'Match city or timezone names by case-insensitive substring, or a complete IANA timezone identifier by case-insensitive equality. Omit it to get every city.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description:
						'Return at most this many entries (a whole number from 1 to 250). Results are ordered by relevance, so a limit keeps the entries a user is most likely to want. Omit it to get every match.',
				},
			},
			required: [],
		},
		output: { $ref: 'GetTimezonesOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'verifiedResources.getEmail': () => ({
		id: 'verifiedResources.getEmail',
		method: 'GET',
		path: '/v2/verified-resources/emails/{id}',
		version: null,
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'number' } },
			required: ['id'],
		},
		output: { $ref: 'UserVerifiedEmailOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
	'verifiedResources.getPhone': () => ({
		id: 'verifiedResources.getPhone',
		method: 'GET',
		path: '/v2/verified-resources/phones/{id}',
		version: null,
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'number' } },
			required: ['id'],
		},
		output: { $ref: 'UserVerifiedPhoneOutput' },
		empty: false,
		bodyAlternatives: [],
	}),
};
