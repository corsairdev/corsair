import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
// JavaScript rounds whole numbers above 2^53, and a rounded ID is the ID of something else. Those have to come as text.
const identifier = z.union([z.string().min(1), z.number().int()]);
// An ID is one part of the address. It is checked here and encoded once, so nothing in it can lead to another address.
const safePart = (value: string | number) =>
	!/^\.{1,2}$|[/\\%?#]|[^\S ]|^ | $|[\x00-\x1f\x7f]/.test(String(value));
const segment = identifier.refine(
	(value) => safePart(value) && !String(value).includes(' '),
);
// A name the customer chose can hold a space.
const ownKey = identifier.refine(safePart);
// Vendors send an empty ID where there is none.
const anyId = z.union([z.string(), z.number()]);
const dateTime = z.iso.datetime({ offset: true });
// Novu drops a data filter whose list or object is empty, without an error. A delete would then take the whole inbox.
function real(text: string): boolean {
	// The filter is JSON text the caller wrote, so its shape is checked here.
	const filled = (value: unknown): boolean =>
		value !== null && typeof value === 'object'
			? Object.keys(value).length > 0 && Object.values(value).every(filled)
			: value !== undefined;
	try {
		const data = JSON.parse(text) as object;
		return (
			data !== null &&
			typeof data === 'object' &&
			!Array.isArray(data) &&
			filled(data)
		);
	} catch {
		return false;
	}
}
// Open JSON: the API leaves the shape to the customer or does not document it.
const stepsOverridesInput = z.strictObject({
	providers: z
		.record(z.string(), z.record(z.string(), z.json()))
		.optional()
		.describe(
			'Passing the provider id and the provider specific configurations',
		),
	layoutId: identifier
		.nullable()
		.optional()
		.describe('Override the or remove the layout for this specific step'),
});
const subscriberChannelDtoInput = z.strictObject({
	providerId: z
		.enum([
			'slack',
			'discord',
			'google-chat',
			'msteams',
			'webex-messaging',
			'mattermost',
			'ryver',
			'zulip',
			'grafana-on-call',
			'getstream',
			'rocket-chat',
			'whatsapp-business',
			'line',
			'chat-webhook',
			'novu-slack',
			'telegram',
			'sendblue',
			'photon-imessage',
			'novu-web-chat',
			'fcm',
			'apns',
			'expo',
			'one-signal',
			'pushpad',
			'push-webhook',
			'pusher-beams',
			'appio',
		])
		.describe('The ID of the chat or push provider.'),
	integrationIdentifier: z
		.string()
		.optional()
		.describe('An optional identifier for the integration.'),
	credentials: z
		.strictObject({
			webhookUrl: z
				.string()
				.optional()
				.describe('The URL for the webhook associated with the channel.'),
			deviceTokens: z
				.array(z.string())
				.optional()
				.describe('An array of device tokens for push notifications.'),
		})
		.describe('Credentials for the channel.'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const subscriberPayloadDtoInput = z.strictObject({
	firstName: z
		.string()
		.nullable()
		.optional()
		.describe('First name of the subscriber'),
	lastName: z
		.string()
		.nullable()
		.optional()
		.describe('Last name of the subscriber'),
	email: z
		.string()
		.nullable()
		.optional()
		.describe('Email address of the subscriber'),
	phone: z
		.string()
		.nullable()
		.optional()
		.describe('Phone number of the subscriber'),
	avatar: z.string().nullable().optional().describe('Avatar URL or identifier'),
	locale: z.string().nullable().optional().describe('Locale of the subscriber'),
	timezone: z
		.string()
		.nullable()
		.optional()
		.describe('Timezone of the subscriber'),
	data: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('Additional custom data associated with the subscriber'),
	subscriberId: identifier.describe(
		'The internal identifier you used to create this subscriber, usually correlates to the id the user in your systems',
	),
	channels: z
		.array(subscriberChannelDtoInput)
		.optional()
		.describe('An optional array of subscriber channels.'),
});
const topicPayloadDtoInput = z.strictObject({
	topicKey: z.string().min(1),
	type: z.enum(['Subscriber', 'Topic']),
	exclude: z
		.array(z.string())
		.max(100)
		.optional()
		.describe(
			'Optional array of subscriber IDs to exclude from the topic trigger',
		),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const tenantPayloadDtoInput = z.strictObject({
	identifier: z.string().optional(),
	name: z.string().optional(),
	data: z.record(z.string(), z.json()).optional(),
});
// Open JSON in jobData: the API leaves the shape to the customer or does not document it.
const triggerEventResponseDtoRecord = z.looseObject({
	acknowledged: z.boolean().nullish(),
	status: z.string().nullish(),
	error: z.array(z.string().nullable()).nullish(),
	transactionId: anyId.nullish(),
	activityFeedLink: z.string().nullish(),
	jobData: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in payload, email, push, sms, chat, data: the API leaves the shape to the customer or does not document it.
const triggerEventRequestDtoInput = z.strictObject({
	name: z
		.string()
		.describe(
			'The trigger identifier of the workflow you wish to send. This identifier can be found on the workflow page.',
		),
	payload: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'The payload object is used to pass additional custom information that could be used to render the workflow, or perform routing rules based on it. This data will also be available when fetching the notifications feed from the API to display certain parts of the UI.',
		),
	overrides: z
		.looseObject({
			steps: z
				.record(z.string(), stepsOverridesInput)
				.optional()
				.describe(
					'This could be used to override provider specific configurations or layout at the step level',
				),
			channels: z
				.strictObject({
					email: z
						.strictObject({
							layoutId: identifier
								.nullable()
								.optional()
								.describe(
									'Override or remove the layout for all email steps in the workflow',
								),
						})
						.optional()
						.describe('Email channel specific overrides'),
				})
				.optional()
				.describe(
					'Channel-specific overrides that apply to all steps of a particular channel type. Step-level overrides take precedence over channel-level overrides.',
				),
			providers: z
				.record(z.string(), z.record(z.string(), z.json()))
				.optional()
				.describe(
					'Overrides the provider configuration for the entire workflow and all steps',
				),
			email: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Override the email provider specific configurations for the entire workflow',
				),
			push: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Override the push provider specific configurations for the entire workflow',
				),
			sms: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Override the sms provider specific configurations for the entire workflow',
				),
			chat: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Override the chat provider specific configurations for the entire workflow',
				),
			layoutIdentifier: z
				.string()
				.optional()
				.describe('Override the layout identifier for the entire workflow'),
			severity: z
				.enum(['high', 'medium', 'low', 'none'])
				.optional()
				.describe('Override the severity of the workflow'),
		})
		.optional()
		.describe(
			'This could be used to override provider specific configurations',
		),
	agentId: identifier
		.nullable()
		.optional()
		.describe(
			'Override the workflow-assigned agent for this trigger using the public agent identifier. Omit to use the workflow default; pass null to disable agent routing for this execution.',
		),
	to: z
		.union([
			z.array(
				z.union([
					subscriberPayloadDtoInput,
					topicPayloadDtoInput,
					z.string().min(1),
				]),
			),
			z.string().min(1),
			subscriberPayloadDtoInput,
			topicPayloadDtoInput,
		])
		.describe(
			'The recipients list of people who will receive the notification. Maximum number of recipients can be 100.',
		),
	transactionId: identifier
		.optional()
		.describe(
			'A unique identifier for deduplication. If the same **transactionId** is sent again, the trigger is ignored. Useful to prevent duplicate notifications. The retention period depends on your billing tier.',
		),
	actor: z
		.union([z.string(), subscriberPayloadDtoInput])
		.optional()
		.describe(
			"It is used to display the Avatar of the provided actor's subscriber id or actor object. If a new actor object is provided, we will create a new subscriber in our system",
		),
	tenant: z
		.union([z.string(), tenantPayloadDtoInput])
		.optional()
		.describe(
			'It is used to specify a tenant context during trigger event. Existing tenants will be updated with the provided details.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
});
const notificationTriggerVariableRecord = z.looseObject({
	name: z.string().nullish(),
});
const notificationTriggerDtoRecord = z.looseObject({
	type: z.string().nullish(),
	identifier: z.string().nullish(),
	variables: z.array(notificationTriggerVariableRecord).nullish(),
	subscriberVariables: z.array(notificationTriggerVariableRecord).nullish(),
});
const activityNotificationExecutionDetailResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	createdAt: z.string().nullish(),
	status: z.string().nullish(),
	detail: z.string().nullish(),
	isRetry: z.boolean().nullish(),
	isTest: z.boolean().nullish(),
	providerId: anyId.nullish(),
	raw: z.string().nullish(),
	source: z.string().nullish(),
});
const fieldFilterPartDtoRecord = z.looseObject({
	field: z.string().nullish(),
	value: z.string().nullish(),
	operator: z.string().nullish(),
	on: z.string().nullish(),
});
const stepFilterDtoRecord = z.looseObject({
	isNegated: z.boolean().nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
	children: z.array(fieldFilterPartDtoRecord).nullish(),
});
// Open JSON in replyCallback, controlVariables, metadata, issues, template, variants: the API leaves the shape to the customer or does not document it.
const activityNotificationStepResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	active: z.boolean().nullish(),
	replyCallback: z.record(z.string(), z.json()).nullish(),
	controlVariables: z.record(z.string(), z.json()).nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	issues: z.record(z.string(), z.json()).nullish(),
	filters: z.array(stepFilterDtoRecord).nullish(),
	template: z.record(z.string(), z.json()).nullish(),
	variants: z.array(z.json()).nullish(),
	_templateId: anyId.nullish(),
	name: z.string().nullish(),
	stepId: anyId.nullish(),
	_parentId: anyId.nullish(),
});
// Open JSON in events, replyCallback, controlVariables, metadata, issues, template and others: the API leaves the shape to the customer or does not document it.
const activityNotificationJobResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	type: z.string().nullish(),
	digest: z
		.looseObject({
			digestKey: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			unit: z.string().nullish(),
			type: z.string().nullish(),
			events: z.array(z.record(z.string(), z.json())).nullish(),
			backoff: z.boolean().nullish(),
			backoffAmount: z.union([z.number(), z.string()]).nullish(),
			backoffUnit: z.string().nullish(),
			updateMode: z.boolean().nullish(),
			timed: z
				.looseObject({
					atTime: z.string().nullish(),
					weekDays: z.array(z.string().nullable()).nullish(),
					monthDays: z
						.array(z.union([z.number(), z.string()]).nullable())
						.nullish(),
					ordinal: z.string().nullish(),
					ordinalValue: z.string().nullish(),
					monthlyType: z.string().nullish(),
					cronExpression: z.string().nullish(),
					untilDate: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	executionDetails: z
		.array(activityNotificationExecutionDetailResponseDtoRecord)
		.nullish(),
	step: z
		.looseObject({
			_id: anyId.nullish(),
			active: z.boolean().nullish(),
			replyCallback: z.record(z.string(), z.json()).nullish(),
			controlVariables: z.record(z.string(), z.json()).nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			issues: z.record(z.string(), z.json()).nullish(),
			filters: z.array(stepFilterDtoRecord).nullish(),
			template: z.record(z.string(), z.json()).nullish(),
			variants: z.array(activityNotificationStepResponseDtoRecord).nullish(),
			_templateId: anyId.nullish(),
			name: z.string().nullish(),
			stepId: anyId.nullish(),
			_parentId: anyId.nullish(),
		})
		.nullish(),
	overrides: z.record(z.string(), z.json()).nullish(),
	payload: z.record(z.string(), z.json()).nullish(),
	providerId: anyId.nullish(),
	status: z.string().nullish(),
	updatedAt: z.string().nullish(),
	scheduleExtensionsCount: z.union([z.number(), z.string()]).nullish(),
});
const activityTopicDtoRecord = z.looseObject({
	_topicId: anyId.nullish(),
	topicKey: z.string().nullish(),
});
const redactionFilteredFieldDtoRecord = z.looseObject({
	path: z.string().nullish(),
	word: z.string().nullish(),
});
// Open JSON in payload, overrides, controls, to: the API leaves the shape to the customer or does not document it.
const activityNotificationResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	_environmentId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	_subscriberId: anyId.nullish(),
	transactionId: anyId.nullish(),
	_templateId: anyId.nullish(),
	_digestedNotificationId: anyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	channels: z.array(z.string().nullable()).nullish(),
	subscriber: z
		.looseObject({
			firstName: z.string().nullish(),
			subscriberId: anyId.nullish(),
			_id: anyId.nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
		})
		.nullish(),
	template: z
		.looseObject({
			_id: anyId.nullish(),
			name: z.string().nullish(),
			origin: z.string().nullish(),
			triggers: z.array(notificationTriggerDtoRecord).nullish(),
		})
		.nullish(),
	jobs: z.array(activityNotificationJobResponseDtoRecord).nullish(),
	payload: z.record(z.string(), z.json()).nullish(),
	overrides: z.record(z.string(), z.json()).nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	controls: z.record(z.string(), z.json()).nullish(),
	to: z.record(z.string(), z.json()).nullish(),
	topics: z.array(activityTopicDtoRecord).nullish(),
	severity: z.string().nullish(),
	critical: z.boolean().nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
const requestLogResponseDtoRecord = z.looseObject({
	id: anyId.nullish(),
	createdAt: z.string().nullish(),
	url: z.string().nullish(),
	urlPattern: z.string().nullish(),
	method: z.string().nullish(),
	statusCode: z.union([z.number(), z.string()]).nullish(),
	path: z.string().nullish(),
	hostname: z.string().nullish(),
	transactionId: anyId.nullish(),
	apiKeyLast4: z.string().nullish(),
	ip: z.string().nullish(),
	userAgent: z.string().nullish(),
	requestBody: z.string().nullish(),
	responseBody: z.string().nullish(),
	userId: anyId.nullish(),
	organizationId: anyId.nullish(),
	environmentId: anyId.nullish(),
	authType: z.string().nullish(),
	durationMs: z.union([z.number(), z.string()]).nullish(),
	source: z.string().nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
const traceResponseDtoRecord = z.looseObject({
	id: anyId.nullish(),
	createdAt: z.string().nullish(),
	eventType: z.string().nullish(),
	title: z.string().nullish(),
	message: z.string().nullish(),
	rawData: z.string().nullish(),
	status: z.string().nullish(),
	entityType: z.string().nullish(),
	entityId: anyId.nullish(),
	organizationId: anyId.nullish(),
	environmentId: anyId.nullish(),
	userId: anyId.nullish(),
	externalSubscriberId: anyId.nullish(),
	subscriberId: anyId.nullish(),
});
const getRequestResponseDtoRecord = z.looseObject({
	request: z
		.looseObject({
			id: anyId.nullish(),
			createdAt: z.string().nullish(),
			url: z.string().nullish(),
			urlPattern: z.string().nullish(),
			method: z.string().nullish(),
			statusCode: z.union([z.number(), z.string()]).nullish(),
			path: z.string().nullish(),
			hostname: z.string().nullish(),
			transactionId: anyId.nullish(),
			apiKeyLast4: z.string().nullish(),
			ip: z.string().nullish(),
			userAgent: z.string().nullish(),
			requestBody: z.string().nullish(),
			responseBody: z.string().nullish(),
			userId: anyId.nullish(),
			organizationId: anyId.nullish(),
			environmentId: anyId.nullish(),
			authType: z.string().nullish(),
			durationMs: z.union([z.number(), z.string()]).nullish(),
			source: z.string().nullish(),
			redaction: z
				.looseObject({
					hidden: z.array(z.string().nullable()).nullish(),
					wholeBlocks: z.array(z.string().nullable()).nullish(),
					filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	traces: z.array(traceResponseDtoRecord).nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
const channelSettingsDtoRecord = z.looseObject({
	providerId: anyId.nullish(),
	integrationIdentifier: z.string().nullish(),
	credentials: z
		.looseObject({
			webhookUrl: z.string().nullish(),
			channel: z.string().nullish(),
			deviceTokens: z.array(z.string().nullable()).nullish(),
			alertUid: anyId.nullish(),
			title: z.string().nullish(),
			imageUrl: z.string().nullish(),
			state: z.string().nullish(),
			externalUrl: z.string().nullish(),
		})
		.nullish(),
	_integrationId: anyId.nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const subscriberResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	avatar: z.string().nullish(),
	locale: z.string().nullish(),
	channels: z.array(channelSettingsDtoRecord).nullish(),
	topics: z.array(z.string().nullable()).nullish(),
	isOnline: z.boolean().nullish(),
	lastOnlineAt: z.string().nullish(),
	__v: z.union([z.number(), z.string()]).nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	timezone: z.string().nullish(),
	subscriberId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	_environmentId: anyId.nullish(),
	deleted: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createSubscriberRequestDtoInput = z.strictObject({
	firstName: z
		.string()
		.nullable()
		.optional()
		.describe('First name of the subscriber'),
	lastName: z
		.string()
		.nullable()
		.optional()
		.describe('Last name of the subscriber'),
	email: z
		.string()
		.nullable()
		.optional()
		.describe('Email address of the subscriber'),
	phone: z
		.string()
		.nullable()
		.optional()
		.describe('Phone number of the subscriber'),
	avatar: z.string().nullable().optional().describe('Avatar URL or identifier'),
	locale: z.string().nullable().optional().describe('Locale of the subscriber'),
	timezone: z
		.string()
		.nullable()
		.optional()
		.describe('Timezone of the subscriber'),
	data: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('Additional custom data associated with the subscriber'),
	subscriberId: identifier.describe('Unique identifier of the subscriber'),
});
const updatedSubscriberDtoRecord = z.looseObject({
	subscriberId: anyId.nullish(),
});
const createdSubscriberDtoRecord = z.looseObject({
	subscriberId: anyId.nullish(),
});
const failedOperationDtoRecord = z.looseObject({
	message: z.string().nullish(),
	subscriberId: anyId.nullish(),
});
const bulkCreateSubscriberResponseDtoRecord = z.looseObject({
	updated: z.array(updatedSubscriberDtoRecord).nullish(),
	created: z.array(createdSubscriberDtoRecord).nullish(),
	failed: z.array(failedOperationDtoRecord).nullish(),
});
const removeSubscriberResponseDtoRecord = z.looseObject({
	acknowledged: z.boolean().nullish(),
	status: z.string().nullish(),
});
const createSubscriberTokenResponseDtoRecord = z.looseObject({
	token: z.string().nullish(),
	expiresAt: z.string().nullish(),
});
const timeRangeDtoRecord = z.looseObject({
	start: z.string().nullish(),
	end: z.string().nullish(),
});
const subscriberPreferenceOverrideDtoRecord = z.looseObject({
	channel: z.string().nullish(),
	source: z.string().nullish(),
});
const subscriberWorkflowPreferenceDtoRecord = z.looseObject({
	enabled: z.boolean().nullish(),
	channels: z
		.looseObject({
			email: z.boolean().nullish(),
			sms: z.boolean().nullish(),
			in_app: z.boolean().nullish(),
			chat: z.boolean().nullish(),
			push: z.boolean().nullish(),
			tool: z.boolean().nullish(),
		})
		.nullish(),
	overrides: z.array(subscriberPreferenceOverrideDtoRecord).nullish(),
	workflow: z
		.looseObject({
			slug: z.string().nullish(),
			identifier: z.string().nullish(),
			name: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	updatedAt: z.string().nullish(),
});
const getSubscriberPreferencesDtoRecord = z.looseObject({
	global: z
		.looseObject({
			enabled: z.boolean().nullish(),
			channels: z
				.looseObject({
					email: z.boolean().nullish(),
					sms: z.boolean().nullish(),
					in_app: z.boolean().nullish(),
					chat: z.boolean().nullish(),
					push: z.boolean().nullish(),
					tool: z.boolean().nullish(),
				})
				.nullish(),
			schedule: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					weeklySchedule: z
						.looseObject({
							monday: z
								.looseObject({
									isEnabled: z.boolean().nullish(),
									hours: z.array(timeRangeDtoRecord).nullish(),
								})
								.nullish(),
							tuesday: z
								.looseObject({
									isEnabled: z.boolean().nullish(),
									hours: z.array(timeRangeDtoRecord).nullish(),
								})
								.nullish(),
							wednesday: z
								.looseObject({
									isEnabled: z.boolean().nullish(),
									hours: z.array(timeRangeDtoRecord).nullish(),
								})
								.nullish(),
							thursday: z
								.looseObject({
									isEnabled: z.boolean().nullish(),
									hours: z.array(timeRangeDtoRecord).nullish(),
								})
								.nullish(),
							friday: z
								.looseObject({
									isEnabled: z.boolean().nullish(),
									hours: z.array(timeRangeDtoRecord).nullish(),
								})
								.nullish(),
							saturday: z
								.looseObject({
									isEnabled: z.boolean().nullish(),
									hours: z.array(timeRangeDtoRecord).nullish(),
								})
								.nullish(),
							sunday: z
								.looseObject({
									isEnabled: z.boolean().nullish(),
									hours: z.array(timeRangeDtoRecord).nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	workflows: z.array(subscriberWorkflowPreferenceDtoRecord).nullish(),
});
const timeRangeDtoInput = z.strictObject({
	start: z.string().describe('Start time'),
	end: z.string().describe('End time'),
});
const bulkUpdateSubscriberPreferenceItemDtoInput = z.strictObject({
	channels: z
		.strictObject({
			email: z.boolean().optional().describe('Email channel preference'),
			sms: z.boolean().optional().describe('SMS channel preference'),
			in_app: z.boolean().optional().describe('In-app channel preference'),
			push: z.boolean().optional().describe('Push channel preference'),
			chat: z.boolean().optional().describe('Chat channel preference'),
			tool: z.boolean().optional().describe('Tool channel preference'),
		})
		.describe('Channel-specific preference settings'),
	workflowId: identifier.describe('Workflow internal _id, identifier or slug'),
});
// Open JSON in data, condition: the API leaves the shape to the customer or does not document it.
const getPreferencesResponseDtoRecord = z.looseObject({
	level: z.string().nullish(),
	workflow: z
		.looseObject({
			id: anyId.nullish(),
			identifier: z.string().nullish(),
			name: z.string().nullish(),
			critical: z.boolean().nullish(),
			tags: z.array(z.string().nullable()).nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			severity: z.string().nullish(),
		})
		.nullish(),
	enabled: z.boolean().nullish(),
	channels: z
		.looseObject({
			email: z.boolean().nullish(),
			sms: z.boolean().nullish(),
			in_app: z.boolean().nullish(),
			chat: z.boolean().nullish(),
			push: z.boolean().nullish(),
			tool: z.boolean().nullish(),
		})
		.nullish(),
	condition: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in data, condition: the API leaves the shape to the customer or does not document it.
const subscriptionPreferenceDtoRecord = z.looseObject({
	subscriptionId: anyId.nullish(),
	workflow: z
		.looseObject({
			id: anyId.nullish(),
			identifier: z.string().nullish(),
			name: z.string().nullish(),
			critical: z.boolean().nullish(),
			tags: z.array(z.string().nullable()).nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			severity: z.string().nullish(),
		})
		.nullish(),
	enabled: z.boolean().nullish(),
	condition: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const topicSubscriptionResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	identifier: z.string().nullish(),
	createdAt: z.string().nullish(),
	topic: z
		.looseObject({
			_id: anyId.nullish(),
			key: z.string().nullish(),
			name: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	subscriber: z
		.looseObject({
			_id: anyId.nullish(),
			subscriberId: anyId.nullish(),
			avatar: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
	preferences: z.array(subscriptionPreferenceDtoRecord).nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const inboxNotificationDtoRecord = z.looseObject({
	id: anyId.nullish(),
	transactionId: anyId.nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
	to: z
		.looseObject({
			id: anyId.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			avatar: z.string().nullish(),
			subscriberId: anyId.nullish(),
		})
		.nullish(),
	isRead: z.boolean().nullish(),
	isSeen: z.boolean().nullish(),
	isArchived: z.boolean().nullish(),
	isSnoozed: z.boolean().nullish(),
	snoozedUntil: z.string().nullish(),
	deliveredAt: z.array(z.string().nullable()).nullish(),
	createdAt: z.string().nullish(),
	readAt: z.string().nullish(),
	firstSeenAt: z.string().nullish(),
	archivedAt: z.string().nullish(),
	avatar: z.string().nullish(),
	primaryAction: z
		.looseObject({
			label: z.string().nullish(),
			isCompleted: z.boolean().nullish(),
			redirect: z
				.looseObject({
					url: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	secondaryAction: z
		.looseObject({
			label: z.string().nullish(),
			isCompleted: z.boolean().nullish(),
			redirect: z
				.looseObject({
					url: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	channelType: z.string().nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	redirect: z
		.looseObject({ url: z.string().nullish(), target: z.string().nullish() })
		.nullish(),
	workflow: z
		.looseObject({
			id: anyId.nullish(),
			identifier: z.string().nullish(),
			name: z.string().nullish(),
			critical: z.boolean().nullish(),
			tags: z.array(z.string().nullable()).nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			severity: z.string().nullish(),
		})
		.nullish(),
	severity: z.string().nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
// Open JSON in filter: the API leaves the shape to the customer or does not document it.
const getSubscriberNotificationsCountResponseDtoRecord = z.looseObject({
	count: z.union([z.number(), z.string()]).nullish(),
	filter: z.record(z.string(), z.json()).nullish(),
});
const subscriberPreferenceChannelsRecord = z.looseObject({
	email: z.boolean().nullish(),
	sms: z.boolean().nullish(),
	in_app: z.boolean().nullish(),
	chat: z.boolean().nullish(),
	push: z.boolean().nullish(),
	tool: z.boolean().nullish(),
});
const digestRegularMetadataRecord = z.looseObject({
	amount: z.union([z.number(), z.string()]).nullish(),
	unit: z.string().nullish(),
	digestKey: z.string().nullish(),
	type: z.string().nullish(),
	backoff: z.boolean().nullish(),
	backoffAmount: z.union([z.number(), z.string()]).nullish(),
	backoffUnit: z.string().nullish(),
	updateMode: z.boolean().nullish(),
});
const timedConfigRecord = z.looseObject({
	atTime: z.string().nullish(),
	weekDays: z.array(z.string().nullable()).nullish(),
	monthDays: z.array(z.string().nullable()).nullish(),
	ordinal: z.string().nullish(),
	ordinalValue: z.string().nullish(),
	monthlyType: z.string().nullish(),
});
const digestTimedMetadataRecord = z.looseObject({
	amount: z.union([z.number(), z.string()]).nullish(),
	unit: z.string().nullish(),
	digestKey: z.string().nullish(),
	type: z.string().nullish(),
	timed: timedConfigRecord.nullish(),
});
const delayRegularMetadataRecord = z.looseObject({
	amount: z.union([z.number(), z.string()]).nullish(),
	unit: z.string().nullish(),
	type: z.string().nullish(),
});
const delayScheduledMetadataRecord = z.looseObject({
	type: z.string().nullish(),
	delayPath: z.string().nullish(),
});
// Open JSON in template: the API leaves the shape to the customer or does not document it.
const notificationStepDataRecord = z.looseObject({
	_id: anyId.nullish(),
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	_templateId: anyId.nullish(),
	active: z.boolean().nullish(),
	shouldStopOnFail: z.boolean().nullish(),
	template: z.record(z.string(), z.json()).nullish(),
	filters: z.array(stepFilterDtoRecord).nullish(),
	_parentId: anyId.nullish(),
	metadata: z
		.union([
			digestRegularMetadataRecord,
			digestTimedMetadataRecord,
			delayRegularMetadataRecord,
			delayScheduledMetadataRecord,
		])
		.nullish(),
	replyCallback: z
		.looseObject({ active: z.boolean().nullish(), url: z.string().nullish() })
		.nullish(),
});
// Open JSON in template: the API leaves the shape to the customer or does not document it.
const notificationStepDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	_templateId: anyId.nullish(),
	active: z.boolean().nullish(),
	shouldStopOnFail: z.boolean().nullish(),
	template: z.record(z.string(), z.json()).nullish(),
	filters: z.array(stepFilterDtoRecord).nullish(),
	_parentId: anyId.nullish(),
	metadata: z
		.union([
			digestRegularMetadataRecord,
			digestTimedMetadataRecord,
			delayRegularMetadataRecord,
			delayScheduledMetadataRecord,
		])
		.nullish(),
	replyCallback: z
		.looseObject({ active: z.boolean().nullish(), url: z.string().nullish() })
		.nullish(),
	variants: z.array(notificationStepDataRecord).nullish(),
});
const notificationTriggerRecord = z.looseObject({
	type: z.string().nullish(),
	identifier: z.string().nullish(),
	variables: z.array(notificationTriggerVariableRecord).nullish(),
	subscriberVariables: z.array(notificationTriggerVariableRecord).nullish(),
});
const notificationGroupRecord = z.looseObject({
	_id: anyId.nullish(),
	name: z.string().nullish(),
	_environmentId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	_parentId: anyId.nullish(),
});
const emailBlockRecord = z.looseObject({
	type: z.string().nullish(),
	content: z.string().nullish(),
	url: z.string().nullish(),
	styles: z.looseObject({ textAlign: z.string().nullish() }).nullish(),
});
const messageButtonRecord = z.looseObject({
	type: z.string().nullish(),
	content: z.string().nullish(),
	resultContent: z.string().nullish(),
});
// Open JSON in data, workflowIntegrationStatus, payload, overrides: the API leaves the shape to the customer or does not document it.
const messageResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	_templateId: anyId.nullish(),
	_environmentId: anyId.nullish(),
	_messageTemplateId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	_notificationId: anyId.nullish(),
	_subscriberId: anyId.nullish(),
	subscriber: z
		.looseObject({
			_id: anyId.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			avatar: z.string().nullish(),
			locale: z.string().nullish(),
			channels: z.array(channelSettingsDtoRecord).nullish(),
			topics: z.array(z.string().nullable()).nullish(),
			isOnline: z.boolean().nullish(),
			lastOnlineAt: z.string().nullish(),
			__v: z.union([z.number(), z.string()]).nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			timezone: z.string().nullish(),
			subscriberId: anyId.nullish(),
			_organizationId: anyId.nullish(),
			_environmentId: anyId.nullish(),
			deleted: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			redaction: z
				.looseObject({
					hidden: z.array(z.string().nullable()).nullish(),
					wholeBlocks: z.array(z.string().nullable()).nullish(),
					filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	template: z
		.looseObject({
			_id: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			active: z.boolean().nullish(),
			draft: z.boolean().nullish(),
			preferenceSettings: subscriberPreferenceChannelsRecord.nullish(),
			critical: z.boolean().nullish(),
			tags: z.array(z.string().nullable()).nullish(),
			steps: z.array(notificationStepDtoRecord).nullish(),
			_organizationId: anyId.nullish(),
			_creatorId: anyId.nullish(),
			_environmentId: anyId.nullish(),
			triggers: z.array(notificationTriggerRecord).nullish(),
			_notificationGroupId: anyId.nullish(),
			_parentId: anyId.nullish(),
			deleted: z.boolean().nullish(),
			deletedAt: z.string().nullish(),
			deletedBy: z.string().nullish(),
			notificationGroup: notificationGroupRecord.nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			workflowIntegrationStatus: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	templateIdentifier: z.string().nullish(),
	createdAt: z.string().nullish(),
	deliveredAt: z.array(z.string().nullable()).nullish(),
	lastSeenDate: z.string().nullish(),
	lastReadDate: z.string().nullish(),
	content: z.union([z.array(emailBlockRecord), z.string()]).nullish(),
	transactionId: anyId.nullish(),
	subject: z.string().nullish(),
	channel: z.string().nullish(),
	read: z.boolean().nullish(),
	seen: z.boolean().nullish(),
	snoozedUntil: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	directWebhookUrl: z.string().nullish(),
	providerId: anyId.nullish(),
	deviceTokens: z.array(z.string().nullable()).nullish(),
	title: z.string().nullish(),
	cta: z
		.looseObject({
			type: z.string().nullish(),
			data: z.looseObject({ url: z.string().nullish() }).nullish(),
			action: z
				.looseObject({
					status: z.string().nullish(),
					buttons: z.array(messageButtonRecord).nullish(),
					result: z
						.looseObject({
							payload: z.record(z.string(), z.json()).nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	_feedId: anyId.nullish(),
	status: z.string().nullish(),
	errorId: anyId.nullish(),
	errorText: z.string().nullish(),
	payload: z.record(z.string(), z.json()).nullish(),
	overrides: z.record(z.string(), z.json()).nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
const deleteMessageResponseDtoRecord = z.looseObject({
	acknowledged: z.boolean().nullish(),
	status: z.string().nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const topicResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	key: z.string().nullish(),
	name: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const deleteTopicResponseDtoRecord = z.looseObject({
	acknowledged: z.boolean().nullish(),
});
const subscriptionDetailsResponseDtoRecord = z.looseObject({
	id: anyId.nullish(),
	identifier: z.string().nullish(),
	name: z.string().nullish(),
	preferences: z.array(subscriptionPreferenceDtoRecord).nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
});
const topicSubscriberDtoRecord = z.looseObject({
	_organizationId: anyId.nullish(),
	_environmentId: anyId.nullish(),
	_subscriberId: anyId.nullish(),
	_topicId: anyId.nullish(),
	topicKey: z.string().nullish(),
	externalSubscriberId: anyId.nullish(),
});
const topicSubscriberIdentifierDtoInput = z.strictObject({
	identifier: z.string().describe('Unique identifier for this subscription'),
	subscriberId: identifier.describe('The subscriber ID'),
	name: z.string().optional().describe('The name of the subscription'),
});
// Open JSON in condition: the API leaves the shape to the customer or does not document it.
const workflowPreferenceRequestDtoInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe(
			'Whether the preference is enabled. Used when condition is not provided.',
		),
	condition: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Optional JSON Logic condition evaluated at fan-out time against trigger payload, subscriber profile, actor, and context (for example, `{ "var": "payload.tier" }`, `{ "var": "subscriber.data.plan" }`, or `{ "var": "actor.data.role" }`)',
		),
	workflowId: identifier.describe('The workflow identifier'),
});
// Open JSON in condition: the API leaves the shape to the customer or does not document it.
const groupPreferenceFilterDtoInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe(
			'Whether the preference is enabled. Used when condition is not provided.',
		),
	condition: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Optional JSON Logic condition evaluated at fan-out time against trigger payload, subscriber profile, actor, and context (for example, `{ "var": "payload.tier" }`, `{ "var": "subscriber.data.plan" }`, or `{ "var": "actor.data.role" }`)',
		),
	filter: z
		.strictObject({
			workflowIds: z
				.array(z.string())
				.optional()
				.describe('List of workflow identifiers'),
			tags: z.array(z.string()).optional().describe('List of tags'),
		})
		.describe('Filter criteria for workflow IDs and tags'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const subscriptionResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	identifier: z.string().nullish(),
	name: z.string().nullish(),
	topic: z
		.looseObject({
			_id: anyId.nullish(),
			key: z.string().nullish(),
			name: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	subscriber: z
		.looseObject({
			_id: anyId.nullish(),
			subscriberId: anyId.nullish(),
			avatar: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
	preferences: z.array(subscriptionPreferenceDtoRecord).nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
const subscriptionErrorDtoRecord = z.looseObject({
	subscriberId: anyId.nullish(),
	code: z.string().nullish(),
	message: z.string().nullish(),
});
const deleteTopicSubscriberIdentifierDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'Unique identifier for this subscription. If provided, deletes only this specific subscription.',
		),
	subscriberId: identifier
		.optional()
		.describe(
			'The subscriber ID. If provided without identifier, deletes all subscriptions for this subscriber within the topic.',
		),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const subscriptionDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	identifier: z.string().nullish(),
	topic: z
		.looseObject({
			_id: anyId.nullish(),
			key: z.string().nullish(),
			name: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	subscriber: z
		.looseObject({
			_id: anyId.nullish(),
			subscriberId: anyId.nullish(),
			avatar: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
const subscriptionsDeleteErrorDtoRecord = z.looseObject({
	subscriberId: anyId.nullish(),
	code: z.string().nullish(),
	message: z.string().nullish(),
});
const stepContentIssueDtoRecord = z.looseObject({
	issueType: z.string().nullish(),
	variableName: z.string().nullish(),
	message: z.string().nullish(),
	severity: z.string().nullish(),
});
const stepIntegrationIssueRecord = z.looseObject({
	issueType: z.string().nullish(),
	variableName: z.string().nullish(),
	message: z.string().nullish(),
	severity: z.string().nullish(),
});
const stepListResponseDtoRecord = z.looseObject({
	slug: z.string().nullish(),
	type: z.string().nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
});
const workflowListResponseDtoRecord = z.looseObject({
	name: z.string().nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedBy: z
		.looseObject({
			_id: anyId.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			externalId: anyId.nullish(),
		})
		.nullish(),
	lastPublishedAt: z.string().nullish(),
	lastPublishedBy: z
		.looseObject({
			_id: anyId.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			externalId: anyId.nullish(),
		})
		.nullish(),
	_id: anyId.nullish(),
	workflowId: anyId.nullish(),
	slug: z.string().nullish(),
	status: z.string().nullish(),
	origin: z.string().nullish(),
	lastTriggeredAt: z.string().nullish(),
	stepTypeOverviews: z.array(z.string().nullable()).nullish(),
	isTranslationEnabled: z.boolean().nullish(),
	steps: z.array(stepListResponseDtoRecord).nullish(),
});
const listWorkflowResponseRecord = z.looseObject({
	workflows: z.array(workflowListResponseDtoRecord).nullish(),
	totalCount: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in properties: the API leaves the shape to the customer or does not document it.
const uiSchemaPropertyRecord = z.looseObject({
	placeholder: z
		.union([
			z.string(),
			z.union([z.number(), z.string()]),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(
				z.union([
					z.string(),
					z.union([z.number(), z.string()]),
					z.boolean(),
					z.record(z.string(), z.json()),
				]),
			),
		])
		.nullish(),
	component: z.string().nullish(),
	properties: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in dataSchema, skip, data, variables: the API leaves the shape to the customer or does not document it.
const inAppStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					body: z.string().nullish(),
					subject: z.string().nullish(),
					avatar: z.string().nullish(),
					primaryAction: z
						.looseObject({
							label: z.string().nullish(),
							redirect: z
								.looseObject({
									url: z.string().nullish(),
									target: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					secondaryAction: z
						.looseObject({
							label: z.string().nullish(),
							redirect: z
								.looseObject({
									url: z.string().nullish(),
									target: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					redirect: z
						.looseObject({
							url: z.string().nullish(),
							target: z.string().nullish(),
						})
						.nullish(),
					disableOutputSanitization: z.boolean().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			body: z.string().nullish(),
			subject: z.string().nullish(),
			avatar: z.string().nullish(),
			primaryAction: z
				.looseObject({
					label: z.string().nullish(),
					redirect: z
						.looseObject({
							url: z.string().nullish(),
							target: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			secondaryAction: z
				.looseObject({
					label: z.string().nullish(),
					redirect: z
						.looseObject({
							url: z.string().nullish(),
							target: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			redirect: z
				.looseObject({
					url: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
			disableOutputSanitization: z.boolean().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const emailStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					subject: z.string().nullish(),
					body: z.string().nullish(),
					editorType: z.string().nullish(),
					disableOutputSanitization: z.boolean().nullish(),
					layoutId: anyId.nullish(),
					from: z
						.looseObject({
							email: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					useProviderDefaults: z.boolean().nullish(),
					replyTo: z.string().nullish(),
					preheader: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			subject: z.string().nullish(),
			body: z.string().nullish(),
			editorType: z.string().nullish(),
			disableOutputSanitization: z.boolean().nullish(),
			layoutId: anyId.nullish(),
			from: z
				.looseObject({
					email: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			useProviderDefaults: z.boolean().nullish(),
			replyTo: z.string().nullish(),
			preheader: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const smsStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					body: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			body: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const pushStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					subject: z.string().nullish(),
					body: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			subject: z.string().nullish(),
			body: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const chatStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					body: z.string().nullish(),
					editorType: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			body: z.string().nullish(),
			editorType: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const delayStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					type: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					cron: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			unit: z.string().nullish(),
			cron: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const digestStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					type: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					lookBackWindow: z
						.looseObject({
							amount: z.union([z.number(), z.string()]).nullish(),
							unit: z.string().nullish(),
						})
						.nullish(),
					cron: z.string().nullish(),
					digestKey: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			unit: z.string().nullish(),
			lookBackWindow: z
				.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
				})
				.nullish(),
			cron: z.string().nullish(),
			digestKey: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, custom, variables: the API leaves the shape to the customer or does not document it.
const customStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({ custom: z.record(z.string(), z.json()).nullish() })
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({ custom: z.record(z.string(), z.json()).nullish() })
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const throttleStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					type: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					dynamicKey: z.string().nullish(),
					threshold: z.union([z.number(), z.string()]).nullish(),
					throttleKey: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			unit: z.string().nullish(),
			dynamicKey: z.string().nullish(),
			threshold: z.union([z.number(), z.string()]).nullish(),
			throttleKey: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
const httpRequestKeyValuePairDtoRecord = z.looseObject({
	key: z.string().nullish(),
	value: z.string().nullish(),
});
// Open JSON in dataSchema, responseBodySchema, variables: the API leaves the shape to the customer or does not document it.
const httpRequestStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					method: z.string().nullish(),
					url: z.string().nullish(),
					headers: z.array(httpRequestKeyValuePairDtoRecord).nullish(),
					body: z
						.union([z.string(), z.array(httpRequestKeyValuePairDtoRecord)])
						.nullish(),
					responseBodySchema: z.record(z.string(), z.json()).nullish(),
					enforceSchemaValidation: z.boolean().nullish(),
					continueOnFailure: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			method: z.string().nullish(),
			url: z.string().nullish(),
			headers: z.array(httpRequestKeyValuePairDtoRecord).nullish(),
			body: z
				.union([z.string(), z.array(httpRequestKeyValuePairDtoRecord)])
				.nullish(),
			responseBodySchema: z.record(z.string(), z.json()).nullish(),
			enforceSchemaValidation: z.boolean().nullish(),
			continueOnFailure: z.boolean().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
// Open JSON in dataSchema, skip, variables: the API leaves the shape to the customer or does not document it.
const toolStepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z
				.looseObject({
					skip: z.record(z.string(), z.json()).nullish(),
					body: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	controlValues: z
		.looseObject({
			skip: z.record(z.string(), z.json()).nullish(),
			body: z.string().nullish(),
		})
		.nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
const channelPreferenceDtoRecord = z.looseObject({
	enabled: z.boolean().nullish(),
});
const runtimeIssueDtoRecord = z.looseObject({
	issueType: z.string().nullish(),
	variableName: z.string().nullish(),
	message: z.string().nullish(),
});
// Open JSON in payloadSchema, condition, payloadExample: the API leaves the shape to the customer or does not document it.
const workflowResponseDtoRecord = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	active: z.boolean().nullish(),
	validatePayload: z.boolean().nullish(),
	payloadSchema: z.record(z.string(), z.json()).nullish(),
	isTranslationEnabled: z.boolean().nullish(),
	agent: z
		.looseObject({
			identifier: z.string().nullish(),
			providers: z
				.record(z.string(), z.looseObject({ replyTo: z.string().nullish() }))
				.nullish(),
		})
		.nullish(),
	_id: anyId.nullish(),
	workflowId: anyId.nullish(),
	slug: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedBy: z
		.looseObject({
			_id: anyId.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			externalId: anyId.nullish(),
		})
		.nullish(),
	lastPublishedAt: z.string().nullish(),
	lastPublishedBy: z
		.looseObject({
			_id: anyId.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			externalId: anyId.nullish(),
		})
		.nullish(),
	steps: z
		.array(
			z.union([
				inAppStepResponseDtoRecord,
				emailStepResponseDtoRecord,
				smsStepResponseDtoRecord,
				pushStepResponseDtoRecord,
				chatStepResponseDtoRecord,
				delayStepResponseDtoRecord,
				digestStepResponseDtoRecord,
				customStepResponseDtoRecord,
				throttleStepResponseDtoRecord,
				httpRequestStepResponseDtoRecord,
				toolStepResponseDtoRecord,
			]),
		)
		.nullish(),
	origin: z.string().nullish(),
	preferences: z
		.looseObject({
			user: z
				.looseObject({
					all: z
						.looseObject({
							enabled: z.boolean().nullish(),
							readOnly: z.boolean().nullish(),
							condition: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					channels: z.record(z.string(), channelPreferenceDtoRecord).nullish(),
				})
				.nullish(),
			default: z
				.looseObject({
					all: z
						.looseObject({
							enabled: z.boolean().nullish(),
							readOnly: z.boolean().nullish(),
							condition: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					channels: z.record(z.string(), channelPreferenceDtoRecord).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: z.string().nullish(),
	issues: z.record(z.string(), z.array(runtimeIssueDtoRecord)).nullish(),
	lastTriggeredAt: z.string().nullish(),
	payloadExample: z.record(z.string(), z.json()).nullish(),
	severity: z.string().nullish(),
});
// Open JSON in dataSchema, values, controlValues, variables: the API leaves the shape to the customer or does not document it.
const stepResponseDtoRecord = z.looseObject({
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	controlValues: z.record(z.string(), z.json()).nullish(),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	stepId: anyId.nullish(),
	_id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	type: z.string().nullish(),
	origin: z.string().nullish(),
	workflowId: anyId.nullish(),
	workflowDatabaseId: anyId.nullish(),
	issues: z
		.looseObject({
			controls: z
				.record(z.string(), z.array(stepContentIssueDtoRecord))
				.nullish(),
			integration: z
				.record(z.string(), z.array(stepIntegrationIssueRecord))
				.nullish(),
		})
		.nullish(),
	stepResolverHash: z.string().nullish(),
});
const channelSettingsDtoInput = z.strictObject({
	providerId: z
		.enum([
			'slack',
			'discord',
			'google-chat',
			'msteams',
			'webex-messaging',
			'mattermost',
			'ryver',
			'zulip',
			'grafana-on-call',
			'getstream',
			'rocket-chat',
			'whatsapp-business',
			'line',
			'chat-webhook',
			'novu-slack',
			'telegram',
			'sendblue',
			'photon-imessage',
			'novu-web-chat',
			'fcm',
			'apns',
			'expo',
			'one-signal',
			'pushpad',
			'push-webhook',
			'pusher-beams',
			'appio',
		])
		.describe('The provider identifier for the credentials'),
	integrationIdentifier: z
		.string()
		.optional()
		.describe('The integration identifier'),
	credentials: z
		.strictObject({
			webhookUrl: z
				.string()
				.optional()
				.describe(
					'Webhook URL used by chat app integrations. The webhook should be obtained from the chat app provider.',
				),
			channel: z
				.string()
				.optional()
				.describe('Channel specification for Mattermost chat notifications.'),
			deviceTokens: z
				.array(z.string())
				.optional()
				.describe(
					'Contains an array of the subscriber device tokens for a given provider. Used on Push integrations.',
				),
			alertUid: identifier
				.optional()
				.describe('Alert UID for Grafana on-call webhook payload.'),
			title: z
				.string()
				.optional()
				.describe('Title to be used with Grafana on-call webhook.'),
			imageUrl: z
				.string()
				.optional()
				.describe('Image URL property for Grafana on-call webhook.'),
			state: z
				.string()
				.optional()
				.describe('State property for Grafana on-call webhook.'),
			externalUrl: z
				.string()
				.optional()
				.describe(
					'Link to upstream details property for Grafana on-call webhook.',
				),
		})
		.describe('Credentials payload for the specified provider'),
	_integrationId: identifier.describe(
		'The unique identifier of the integration associated with this channel.',
	),
});
const emailRenderOutputRecord = z.looseObject({
	subject: z.string().nullish(),
	body: z.string().nullish(),
});
const previewErrorDtoRecord = z.looseObject({
	title: z.string().nullish(),
	message: z.string().nullish(),
	hint: z.string().nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const inAppRenderOutputRecord = z.looseObject({
	subject: z.string().nullish(),
	body: z.string().nullish(),
	avatar: z.string().nullish(),
	primaryAction: z
		.looseObject({
			label: z.string().nullish(),
			redirect: z
				.looseObject({
					url: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	secondaryAction: z
		.looseObject({
			label: z.string().nullish(),
			redirect: z
				.looseObject({
					url: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	redirect: z
		.looseObject({ url: z.string().nullish(), target: z.string().nullish() })
		.nullish(),
});
const smsRenderOutputRecord = z.looseObject({ body: z.string().nullish() });
const pushRenderOutputRecord = z.looseObject({
	subject: z.string().nullish(),
	body: z.string().nullish(),
});
// Open JSON in card: the API leaves the shape to the customer or does not document it.
const chatRenderOutputRecord = z.looseObject({
	body: z.string().nullish(),
	card: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in lookBackWindow: the API leaves the shape to the customer or does not document it.
const digestRegularOutputRecord = z.looseObject({
	amount: z.union([z.number(), z.string()]).nullish(),
	unit: z.string().nullish(),
	digestKey: z.string().nullish(),
	lookBackWindow: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in data, payload, steps, env, schema, result and others: the API leaves the shape to the customer or does not document it.
const generatePreviewResponseDtoRecord = z.looseObject({
	previewPayloadExample: z
		.looseObject({
			subscriber: z
				.looseObject({
					_id: anyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					avatar: z.string().nullish(),
					locale: z.string().nullish(),
					channels: z.array(channelSettingsDtoRecord).nullish(),
					topics: z.array(z.string().nullable()).nullish(),
					isOnline: z.boolean().nullish(),
					lastOnlineAt: z.string().nullish(),
					__v: z.union([z.number(), z.string()]).nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			actor: z
				.looseObject({
					_id: anyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					avatar: z.string().nullish(),
					locale: z.string().nullish(),
					channels: z.array(channelSettingsDtoRecord).nullish(),
					topics: z.array(z.string().nullable()).nullish(),
					isOnline: z.boolean().nullish(),
					lastOnlineAt: z.string().nullish(),
					__v: z.union([z.number(), z.string()]).nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			payload: z.record(z.string(), z.json()).nullish(),
			steps: z.record(z.string(), z.json()).nullish(),
			context: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.looseObject({
							id: anyId.nullish(),
							data: z.record(z.string(), z.json()).nullish(),
						}),
					]),
				)
				.nullish(),
			env: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	schema: z.record(z.string(), z.json()).nullish(),
	novuSignature: z.string().nullish(),
	result: z
		.union([
			z.record(z.string(), z.json()),
			z.looseObject({
				type: z.json().nullish(),
				preview: emailRenderOutputRecord.nullish(),
				error: previewErrorDtoRecord.nullish(),
			}),
			z.looseObject({
				type: z.json().nullish(),
				preview: inAppRenderOutputRecord.nullish(),
				error: previewErrorDtoRecord.nullish(),
			}),
			z.looseObject({
				type: z.json().nullish(),
				preview: smsRenderOutputRecord.nullish(),
				error: previewErrorDtoRecord.nullish(),
			}),
			z.looseObject({
				type: z.json().nullish(),
				preview: pushRenderOutputRecord.nullish(),
				error: previewErrorDtoRecord.nullish(),
			}),
			z.looseObject({
				type: z.json().nullish(),
				preview: chatRenderOutputRecord.nullish(),
				error: previewErrorDtoRecord.nullish(),
			}),
			z.looseObject({
				type: z.json().nullish(),
				preview: z.record(z.string(), z.json()).nullish(),
				error: previewErrorDtoRecord.nullish(),
			}),
			z.looseObject({
				type: z.json().nullish(),
				preview: digestRegularOutputRecord.nullish(),
			}),
		])
		.nullish(),
});
// Open JSON in skip, data: the API leaves the shape to the customer or does not document it.
const inAppControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	body: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Content/body of the in-app message. Required if subject is empty.',
		),
	subject: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Subject/title of the in-app message. Required if body is empty.',
		),
	avatar: z
		.string()
		.optional()
		.describe(
			'URL for an avatar image. Must be a valid URL or start with / or {{ variable }}.',
		),
	primaryAction: z
		.strictObject({
			label: z.string().optional().describe('Label for the action button.'),
			redirect: z
				.strictObject({
					url: z.string().describe('URL to redirect to'),
					target: z
						.enum(['_self', '_blank', '_parent', '_top', '_unfencedTop'])
						.optional()
						.describe('Target attribute for the redirect link'),
				})
				.optional()
				.describe('Redirect configuration for the action.'),
		})
		.optional()
		.describe('Primary action button details.'),
	secondaryAction: z
		.strictObject({
			label: z.string().optional().describe('Label for the action button.'),
			redirect: z
				.strictObject({
					url: z.string().describe('URL to redirect to'),
					target: z
						.enum(['_self', '_blank', '_parent', '_top', '_unfencedTop'])
						.optional()
						.describe('Target attribute for the redirect link'),
				})
				.optional()
				.describe('Redirect configuration for the action.'),
		})
		.optional()
		.describe('Secondary action button details.'),
	redirect: z
		.strictObject({
			url: z.string().describe('URL to redirect to'),
			target: z
				.enum(['_self', '_blank', '_parent', '_top', '_unfencedTop'])
				.optional()
				.describe('Target attribute for the redirect link'),
		})
		.optional()
		.describe(
			'Redirection URL configuration for the main content click (if no actions defined/clicked)..',
		),
	disableOutputSanitization: z
		.boolean()
		.optional()
		.describe('Disable sanitization of the output.'),
	data: z
		.record(z.string(), z.json())
		.optional()
		.describe('Additional data payload for the step.'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const inAppStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([inAppControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the In-App step.'),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const emailControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	subject: z.string().min(1).describe('Subject of the email.'),
	body: z
		.string()
		.describe(
			'Body content of the email, either a valid Maily JSON object, or html string.',
		),
	editorType: z
		.enum(['block', 'html'])
		.optional()
		.describe('Type of editor to use for the body.'),
	disableOutputSanitization: z
		.boolean()
		.optional()
		.describe('Disable sanitization of the output.'),
	layoutId: identifier
		.nullable()
		.optional()
		.describe(
			'Layout ID to use for the email. Null means no layout, undefined means default layout.',
		),
	from: z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe('Sender email address override for this step.'),
			name: z
				.string()
				.optional()
				.describe('Sender display name override for this step.'),
		})
		.optional()
		.describe('Sender name and email overrides for this step.'),
	useProviderDefaults: z
		.boolean()
		.optional()
		.describe(
			'When true, sender name/email use the primary email integration defaults and skip workflow agent defaults.',
		),
	replyTo: z
		.string()
		.optional()
		.describe(
			'Step-level Reply-To override. When unset, inherits the workflow agent reply-to.',
		),
	preheader: z
		.string()
		.optional()
		.describe('One-line inbox preview text shown next to the subject.'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const emailStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([emailControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Email step.'),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const smsControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	body: z.string().optional().describe('Content of the SMS message.'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const smsStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([smsControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the SMS step.'),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const pushControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	subject: z
		.string()
		.optional()
		.describe('Subject/title of the push notification.'),
	body: z
		.string()
		.optional()
		.describe('Body content of the push notification.'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const pushStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([pushControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Push step.'),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const chatControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	body: z.string().optional().describe('Content of the chat message.'),
	editorType: z
		.enum(['block', 'text'])
		.optional()
		.describe(
			'Type of editor to use for the body. When omitted, inferred from the body: Maily JSON is "block", otherwise "text".',
		),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const chatStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([chatControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Chat step.'),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullable()
		.optional()
		.describe(
			'Per-provider content overrides keyed by providerId. Stored separately from controlValues and merged over the default body at send time. Keys are ChatProviderIdEnum / ToolProviderIdEnum values (e.g. `slack`, `whatsapp-business`, `pagerduty`). Omit to leave unchanged; pass null to delete all provider overrides; pass an object to replace the full set.',
		),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullable()
		.optional()
		.describe(
			'Per-integration content overrides keyed by providerId, then by integration identifier. Each entry is merged over the matching providerOverrides entry, only for sends through that integration. Trigger-time overrides still take precedence. Entries whose integration does not exist in the environment are kept but not applied. Omit to leave unchanged; pass null to delete all integration overrides; pass an object to replace the full set.',
		),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const delayControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	type: z
		.enum(['regular', 'timed'])
		.describe(
			"Type of the delay. Currently only 'regular' is supported by the schema.",
		),
	amount: z.number().min(1).optional().describe('Amount of time to delay.'),
	unit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', 'months'])
		.optional()
		.describe('Unit of time for the delay amount.'),
	cron: z
		.string()
		.optional()
		.describe('Cron expression for the delay. Min length 1.'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const delayStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([delayControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Delay step.'),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const digestControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	type: z
		.enum(['regular', 'timed'])
		.optional()
		.describe(
			'The type of digest strategy. Determines which fields are applicable.',
		),
	amount: z
		.number()
		.min(1)
		.optional()
		.describe(
			'The amount of time for the digest interval (for REGULAR type). Min 1.',
		),
	unit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', 'months'])
		.optional()
		.describe('The unit of time for the digest interval (for REGULAR type).'),
	lookBackWindow: z
		.strictObject({
			amount: z
				.number()
				.min(1)
				.describe('Amount of time for the look-back window.'),
			unit: z
				.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', 'months'])
				.describe('Unit of time for the look-back window.'),
		})
		.optional()
		.describe('Configuration for look-back window (for REGULAR type).'),
	cron: z
		.string()
		.optional()
		.describe('Cron expression for TIMED digest. Min length 1.'),
	digestKey: z
		.string()
		.optional()
		.describe(
			'Specify a custom key for digesting events instead of the default event key.',
		),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const digestStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([digestControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Digest step.'),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const throttleControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	type: z.enum(['fixed', 'dynamic']).describe('The type of throttle window.'),
	amount: z
		.number()
		.min(1)
		.optional()
		.describe(
			'The amount of time for the throttle window (required for fixed type).',
		),
	unit: z
		.enum(['minutes', 'hours', 'days'])
		.optional()
		.describe(
			'The unit of time for the throttle window (required for fixed type).',
		),
	dynamicKey: z
		.string()
		.optional()
		.describe(
			'Key path to retrieve dynamic window value (required for dynamic type).',
		),
	threshold: z
		.number()
		.min(1)
		.optional()
		.describe(
			'The maximum number of executions allowed within the window. Defaults to 1.',
		),
	throttleKey: z
		.string()
		.optional()
		.describe(
			'Optional key for grouping throttle rules. If not provided, defaults to workflow and subscriber combination.',
		),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const throttleStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([throttleControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Throttle step.'),
});
// Open JSON in skip: the API leaves the shape to the customer or does not document it.
const toolControlDtoInput = z.strictObject({
	skip: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSONLogic filter conditions for conditionally skipping the step execution. Supports complex logical operations with AND, OR, and comparison operators. See https://jsonlogic.com/ for full typing reference.',
		),
	body: z.string().optional().describe('Content of the tool payload.'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const toolStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([toolControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Tool step.'),
	providerOverrides: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullable()
		.optional()
		.describe(
			'Per-provider content overrides keyed by providerId. Stored separately from controlValues and merged over the default body at send time. Keys are ChatProviderIdEnum / ToolProviderIdEnum values (e.g. `slack`, `whatsapp-business`, `pagerduty`). Omit to leave unchanged; pass null to delete all provider overrides; pass an object to replace the full set.',
		),
	integrationOverrides: z
		.record(z.string(), z.record(z.string(), z.record(z.string(), z.json())))
		.nullable()
		.optional()
		.describe(
			'Per-integration content overrides keyed by providerId, then by integration identifier. Each entry is merged over the matching providerOverrides entry, only for sends through that integration. Trigger-time overrides still take precedence. Entries whose integration does not exist in the environment are kept but not applied. Omit to leave unchanged; pass null to delete all integration overrides; pass an object to replace the full set.',
		),
});
// Open JSON in custom: the API leaves the shape to the customer or does not document it.
const customControlDtoInput = z.strictObject({
	custom: z
		.record(z.string(), z.json())
		.optional()
		.describe('Custom control values for the step.'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const customStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([customControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the Custom step.'),
});
const httpRequestKeyValuePairDtoInput = z.strictObject({
	key: z.string().describe('Key of the key-value pair'),
	value: z.string().describe('Value of the key-value pair'),
});
// Open JSON in responseBodySchema: the API leaves the shape to the customer or does not document it.
const httpRequestControlDtoInput = z.strictObject({
	method: z
		.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
		.describe('HTTP method'),
	url: z.string().describe('Target URL for the HTTP request'),
	headers: z
		.array(httpRequestKeyValuePairDtoInput)
		.optional()
		.describe('Request headers as key-value pairs'),
	body: z
		.union([z.string(), z.array(httpRequestKeyValuePairDtoInput)])
		.optional()
		.describe(
			'Request body as a raw JSON string. Key-value arrays are supported for legacy workflows.',
		),
	responseBodySchema: z
		.record(z.string(), z.json())
		.optional()
		.describe('JSON schema to validate response body against'),
	enforceSchemaValidation: z
		.boolean()
		.optional()
		.describe('Whether to enforce response body schema validation'),
	continueOnFailure: z
		.boolean()
		.optional()
		.describe('Whether to continue workflow execution on failure'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const httpRequestStepUpsertDtoInput = z.strictObject({
	_id: identifier
		.optional()
		.describe('Database identifier of the step. Used for updating the step.'),
	stepId: identifier.optional().describe('Unique identifier for the step'),
	name: z.string().describe('Name of the step'),
	type: z
		.enum([
			'in_app',
			'email',
			'sms',
			'chat',
			'push',
			'tool',
			'digest',
			'trigger',
			'delay',
			'throttle',
			'custom',
			'http_request',
		])
		.describe('Type of the step'),
	controlValues: z
		.union([httpRequestControlDtoInput, z.record(z.string(), z.json())])
		.optional()
		.describe('Control values for the HTTP Request step.'),
});
const channelPreferenceDtoInput = z.strictObject({
	enabled: z
		.boolean()
		.describe(
			'A flag specifying if notification delivery is enabled for the channel. If true, notification delivery is enabled.',
		),
});
// Open JSON in condition: the API leaves the shape to the customer or does not document it.
const workflowPreferencesDtoInput = z.strictObject({
	all: z
		.strictObject({
			enabled: z
				.boolean()
				.describe(
					'A flag specifying if notification delivery is enabled for the workflow. If true, notification delivery is enabled by default for all channels. This setting can be overridden by the channel preferences.',
				),
			readOnly: z
				.boolean()
				.describe(
					'A flag specifying if the preference is read-only. If true, the preference cannot be changed by the Subscriber.',
				),
			condition: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'JsonLogic condition controlling whether this preference applies',
				),
		})
		.describe(
			'A preference for the workflow. The values specified here will be used if no preference is specified for a channel.',
		),
	channels: z
		.record(z.string(), channelPreferenceDtoInput)
		.describe('Preferences for different communication channels'),
});
// Open JSON in variables, dataSchema, values: the API leaves the shape to the customer or does not document it.
const layoutResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	layoutId: anyId.nullish(),
	slug: z.string().nullish(),
	name: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	isTranslationEnabled: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
	updatedBy: z
		.looseObject({
			_id: anyId.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			externalId: anyId.nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
	origin: z.string().nullish(),
	type: z.string().nullish(),
	variables: z.record(z.string(), z.json()).nullish(),
	controls: z
		.looseObject({
			dataSchema: z.record(z.string(), z.json()).nullish(),
			uiSchema: z
				.looseObject({
					group: z.string().nullish(),
					properties: z.record(z.string(), uiSchemaPropertyRecord).nullish(),
				})
				.nullish(),
			values: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
});
const listLayoutResponseDtoRecord = z.looseObject({
	layouts: z.array(layoutResponseDtoRecord).nullish(),
	totalCount: z.union([z.number(), z.string()]).nullish(),
});
const workflowInfoDtoRecord = z.looseObject({
	name: z.string().nullish(),
	workflowId: anyId.nullish(),
});
const getLayoutUsageResponseDtoRecord = z.looseObject({
	workflows: z.array(workflowInfoDtoRecord).nullish(),
});
const emailLayoutRenderOutputRecord = z.looseObject({
	body: z.string().nullish(),
});
// Open JSON in data, schema, type: the API leaves the shape to the customer or does not document it.
const generateLayoutPreviewResponseDtoRecord = z.looseObject({
	previewPayloadExample: z
		.looseObject({
			subscriber: z
				.looseObject({
					_id: anyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					avatar: z.string().nullish(),
					locale: z.string().nullish(),
					channels: z.array(channelSettingsDtoRecord).nullish(),
					topics: z.array(z.string().nullable()).nullish(),
					isOnline: z.boolean().nullish(),
					lastOnlineAt: z.string().nullish(),
					__v: z.union([z.number(), z.string()]).nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	schema: z.record(z.string(), z.json()).nullish(),
	result: z
		.looseObject({
			type: z.json().nullish(),
			preview: emailLayoutRenderOutputRecord.nullish(),
		})
		.nullish(),
});
const translationGroupDtoRecord = z.looseObject({
	resourceId: anyId.nullish(),
	resourceType: z.string().nullish(),
	resourceName: z.string().nullish(),
	locales: z.array(z.string().nullable()).nullish(),
	outdatedLocales: z.array(z.string().nullable()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
// Open JSON in content: the API leaves the shape to the customer or does not document it.
const translationResponseDtoRecord = z.looseObject({
	resourceId: anyId.nullish(),
	resourceType: z.string().nullish(),
	locale: z.string().nullish(),
	content: z.record(z.string(), z.json()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
// Open JSON in workflows, layouts: the API leaves the shape to the customer or does not document it.
const getMasterJsonResponseDtoRecord = z.looseObject({
	workflows: z.record(z.string(), z.json()).nullish(),
	layouts: z.record(z.string(), z.json()).nullish(),
});
const importMasterJsonResponseDtoRecord = z.looseObject({
	success: z.boolean().nullish(),
	message: z.string().nullish(),
	successful: z.array(z.string().nullable()).nullish(),
	failed: z.array(z.string().nullable()).nullish(),
});
// Open JSON in tlsOptions, rules: the API leaves the shape to the customer or does not document it.
const integrationResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	_environmentId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	name: z.string().nullish(),
	identifier: z.string().nullish(),
	providerId: anyId.nullish(),
	channel: z.string().nullish(),
	kind: z.string().nullish(),
	credentials: z
		.looseObject({
			apiKey: z.string().nullish(),
			user: z.string().nullish(),
			secretKey: z.string().nullish(),
			hmacSecretKeyEncoding: z.string().nullish(),
			authMethod: z.string().nullish(),
			domain: z.string().nullish(),
			password: z.string().nullish(),
			host: z.string().nullish(),
			port: z.string().nullish(),
			secure: z.boolean().nullish(),
			region: z.string().nullish(),
			accountSid: z.string().nullish(),
			messageProfileId: anyId.nullish(),
			token: z.string().nullish(),
			from: z.string().nullish(),
			senderName: z.string().nullish(),
			projectName: z.string().nullish(),
			applicationId: anyId.nullish(),
			clientId: anyId.nullish(),
			requireTls: z.boolean().nullish(),
			ignoreTls: z.boolean().nullish(),
			tlsOptions: z.record(z.string(), z.json()).nullish(),
			baseUrl: z.string().nullish(),
			webhookUrl: z.string().nullish(),
			redirectUrl: z.string().nullish(),
			hmac: z.boolean().nullish(),
			serviceAccount: z.string().nullish(),
			ipPoolName: z.string().nullish(),
			configurationSetName: z.string().nullish(),
			apiKeyRequestHeader: z.string().nullish(),
			secretKeyRequestHeader: z.string().nullish(),
			idPath: z.string().nullish(),
			datePath: z.string().nullish(),
			apiToken: z.string().nullish(),
			authenticateByToken: z.boolean().nullish(),
			authenticationTokenKey: z.string().nullish(),
			instanceId: anyId.nullish(),
			alertUid: anyId.nullish(),
			title: z.string().nullish(),
			imageUrl: z.string().nullish(),
			state: z.string().nullish(),
			externalLink: z.string().nullish(),
			channelId: anyId.nullish(),
			phoneNumberIdentification: z.string().nullish(),
			accessKey: z.string().nullish(),
			appSid: z.string().nullish(),
			senderId: anyId.nullish(),
			tenantId: anyId.nullish(),
			AppIOBaseUrl: z.string().nullish(),
			signingSecret: z.string().nullish(),
			outboundIntegrationId: anyId.nullish(),
			outboundConnectedAt: z.string().nullish(),
			whatsNextCompletedAt: z.string().nullish(),
			useFromAddressOverride: z.boolean().nullish(),
			fromAddressOverride: z.string().nullish(),
			emailSlugPrefix: z.string().nullish(),
			externalEnvironmentId: anyId.nullish(),
			externalVaultId: anyId.nullish(),
			externalWorkspaceId: anyId.nullish(),
		})
		.nullish(),
	configurations: z
		.looseObject({
			inboundWebhookEnabled: z.boolean().nullish(),
			inboundWebhookSigningKey: z.string().nullish(),
			payloadSchema: z.string().nullish(),
		})
		.nullish(),
	active: z.boolean().nullish(),
	deleted: z.boolean().nullish(),
	deletedAt: z.string().nullish(),
	deletedBy: z.string().nullish(),
	primary: z.boolean().nullish(),
	conditions: z.array(stepFilterDtoRecord).nullish(),
	rules: z.record(z.string(), z.json()).nullish(),
	verificationError: z
		.looseObject({
			message: z.string().nullish(),
			checkedAt: z.string().nullish(),
		})
		.nullish(),
});
const fieldFilterPartDtoInput = z.strictObject({
	field: z.string(),
	value: z.string(),
	operator: z.enum([
		'LARGER',
		'SMALLER',
		'LARGER_EQUAL',
		'SMALLER_EQUAL',
		'EQUAL',
		'NOT_EQUAL',
		'ALL_IN',
		'ANY_IN',
		'NOT_IN',
		'BETWEEN',
		'NOT_BETWEEN',
		'LIKE',
		'NOT_LIKE',
		'IN',
	]),
	on: z.enum(['subscriber', 'payload']),
});
const stepFilterDtoInput = z.strictObject({
	isNegated: z.boolean(),
	type: z.enum([
		'BOOLEAN',
		'TEXT',
		'DATE',
		'NUMBER',
		'STATEMENT',
		'LIST',
		'MULTI_LIST',
		'GROUP',
	]),
	value: z.enum(['AND', 'OR']),
	children: z.array(fieldFilterPartDtoInput),
});
// Open JSON in tlsOptions: the API leaves the shape to the customer or does not document it.
const credentialsDtoInput = z.strictObject({
	apiKey: z.string().optional(),
	user: z.string().optional(),
	secretKey: z.string().optional(),
	hmacSecretKeyEncoding: z
		.enum(['text', 'base64', 'hex'])
		.optional()
		.describe(
			'Email webhook: how `secretKey` is interpreted when signing webhook calls. `text` signs with the raw UTF-8 bytes; `base64`/`hex` decode it to binary first (e.g. for AWS KMS).',
		),
	authMethod: z
		.enum(['apiKey', 'smtp'])
		.optional()
		.describe(
			"Twilio: `apiKey` authenticates with `apiKey` (API Key SID) and `secretKey` (API Key Secret) on behalf of `accountSid`. When omitted, `token` (Auth Token) is used. Amazon SES: `smtp` sends through SES SMTP with `user` and `password` (SMTP credentials) at `host`, or at the region's SES SMTP endpoint. When omitted, `apiKey` and `secretKey` (IAM access key) are used.",
		),
	domain: z.string().optional(),
	password: z.string().optional(),
	host: z.string().optional(),
	port: z.string().optional(),
	secure: z.boolean().optional(),
	region: z.string().optional(),
	accountSid: z.string().optional(),
	messageProfileId: identifier.optional(),
	token: z.string().optional(),
	from: z.string().optional(),
	senderName: z.string().optional(),
	projectName: z.string().optional(),
	applicationId: identifier.optional(),
	clientId: identifier.optional(),
	requireTls: z.boolean().optional(),
	ignoreTls: z.boolean().optional(),
	tlsOptions: z.record(z.string(), z.json()).optional(),
	baseUrl: z.string().optional(),
	webhookUrl: z.string().optional(),
	redirectUrl: z.string().optional(),
	hmac: z.boolean().optional(),
	serviceAccount: z.string().optional(),
	ipPoolName: z.string().optional(),
	configurationSetName: z.string().optional(),
	apiKeyRequestHeader: z.string().optional(),
	secretKeyRequestHeader: z.string().optional(),
	idPath: z.string().optional(),
	datePath: z.string().optional(),
	apiToken: z.string().optional(),
	authenticateByToken: z.boolean().optional(),
	authenticationTokenKey: z.string().optional(),
	instanceId: identifier.optional(),
	alertUid: identifier.optional(),
	title: z.string().optional(),
	imageUrl: z.string().optional(),
	state: z.string().optional(),
	externalLink: z.string().optional(),
	channelId: identifier.optional(),
	phoneNumberIdentification: z.string().optional(),
	accessKey: z.string().optional(),
	appSid: z.string().optional(),
	senderId: identifier.optional(),
	tenantId: identifier.optional(),
	AppIOBaseUrl: z.string().optional(),
	signingSecret: z.string().optional(),
	outboundIntegrationId: identifier.optional(),
	outboundConnectedAt: z.string().optional(),
	whatsNextCompletedAt: z
		.string()
		.optional()
		.describe(
			"ISO timestamp marking Layer-2 What's next completion (Connected badge + guide hide). WhatsApp Business: stamped on post-connect Access Token rotation or manual confirm.",
		),
	useFromAddressOverride: z.boolean().optional(),
	fromAddressOverride: z.string().optional(),
	emailSlugPrefix: z
		.string()
		.optional()
		.describe(
			'Agent default shared inbox slug prefix used in `{emailSlugPrefix}-{agentId}@<shared-domain>`. Only meaningful on the NovuAgent email integration.',
		),
	externalEnvironmentId: identifier
		.optional()
		.describe(
			'Claude Managed Agents: ID of the Anthropic environment tied to this integration. Hydrated by the API at integration provisioning time.',
		),
	externalVaultId: identifier
		.optional()
		.describe(
			'Claude Managed Agents: ID of the Anthropic vault (`vlt_…`) tied to this integration. Hydrated by the API at integration provisioning time and used to push OAuth-completed MCP credentials to the per-vault credentials API.',
		),
	externalWorkspaceId: identifier
		.optional()
		.describe(
			"Claude Managed Agents: id of the Anthropic workspace used in console deep links. Defaults to `'default'` (the Default Workspace). Set this when the API key is scoped to a custom workspace (e.g. `wrkspc_…`).",
		),
});
// Open JSON in integration: the API leaves the shape to the customer or does not document it.
const autoConfigureIntegrationResponseDtoRecord = z.looseObject({
	success: z.boolean().nullish(),
	message: z.string().nullish(),
	integration: z.record(z.string(), z.json()).nullish(),
	webhookUrl: z.string().nullish(),
});
const apiKeyDtoRecord = z.looseObject({
	key: z.string().nullish(),
	_userId: anyId.nullish(),
	hash: z.string().nullish(),
});
const environmentResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	name: z.string().nullish(),
	_organizationId: anyId.nullish(),
	identifier: z.string().nullish(),
	type: z.string().nullish(),
	apiKeys: z.array(apiKeyDtoRecord).nullish(),
	_parentId: anyId.nullish(),
	slug: z.string().nullish(),
	subscriberTokens: z
		.looseObject({
			requiredAt: z.string().nullish(),
			lockedAt: z.string().nullish(),
		})
		.nullish(),
});
const getEnvironmentTagsDtoRecord = z.looseObject({
	name: z.string().nullish(),
});
const inBoundParseDomainDtoInput = z.strictObject({
	inboundParseDomain: z.string().optional(),
});
const bridgeConfigurationDtoInput = z.strictObject({
	url: z.string().optional(),
});
// Open JSON in previous, new: the API leaves the shape to the customer or does not document it.
const resourceDiffDtoRecord = z.looseObject({
	sourceResource: z
		.looseObject({
			id: anyId.nullish(),
			name: z.string().nullish(),
			updatedBy: z
				.looseObject({
					_id: anyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					externalId: anyId.nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	targetResource: z
		.looseObject({
			id: anyId.nullish(),
			name: z.string().nullish(),
			updatedBy: z
				.looseObject({
					_id: anyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					externalId: anyId.nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	resourceType: z.string().nullish(),
	action: z.string().nullish(),
	diffs: z
		.looseObject({
			previous: z.record(z.string(), z.json()).nullish(),
			new: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	stepType: z.string().nullish(),
	previousIndex: z.union([z.number(), z.string()]).nullish(),
	newIndex: z.union([z.number(), z.string()]).nullish(),
});
const resourceDependencyDtoRecord = z.looseObject({
	resourceType: z.string().nullish(),
	resourceId: anyId.nullish(),
	resourceName: z.string().nullish(),
	isBlocking: z.boolean().nullish(),
	reason: z.string().nullish(),
});
const resourceDiffResultDtoRecord = z.looseObject({
	resourceType: z.string().nullish(),
	sourceResource: z
		.looseObject({
			id: anyId.nullish(),
			name: z.string().nullish(),
			updatedBy: z
				.looseObject({
					_id: anyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					externalId: anyId.nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	targetResource: z
		.looseObject({
			id: anyId.nullish(),
			name: z.string().nullish(),
			updatedBy: z
				.looseObject({
					_id: anyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					externalId: anyId.nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	changes: z.array(resourceDiffDtoRecord).nullish(),
	summary: z
		.looseObject({
			added: z.union([z.number(), z.string()]).nullish(),
			modified: z.union([z.number(), z.string()]).nullish(),
			deleted: z.union([z.number(), z.string()]).nullish(),
			unchanged: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	dependencies: z.array(resourceDependencyDtoRecord).nullish(),
});
const diffEnvironmentResponseDtoRecord = z.looseObject({
	sourceEnvironmentId: anyId.nullish(),
	targetEnvironmentId: anyId.nullish(),
	resources: z.array(resourceDiffResultDtoRecord).nullish(),
	summary: z
		.looseObject({
			totalEntities: z.union([z.number(), z.string()]).nullish(),
			totalChanges: z.union([z.number(), z.string()]).nullish(),
			hasChanges: z.boolean().nullish(),
		})
		.nullish(),
});
const resourceToPublishDtoInput = z.strictObject({
	resourceType: z
		.enum(['workflow', 'layout', 'agent'])
		.describe('What to publish.'),
	resourceId: identifier.describe(
		'Its identifier, such as the workflowId from workflows.list.',
	),
});
const syncedWorkflowDtoRecord = z.looseObject({
	resourceType: z.string().nullish(),
	resourceId: anyId.nullish(),
	resourceName: z.string().nullish(),
	action: z.string().nullish(),
});
const failedWorkflowDtoRecord = z.looseObject({
	resourceType: z.string().nullish(),
	resourceId: anyId.nullish(),
	resourceName: z.string().nullish(),
	error: z.string().nullish(),
	stack: z.string().nullish(),
});
const skippedWorkflowDtoRecord = z.looseObject({
	resourceType: z.string().nullish(),
	resourceId: anyId.nullish(),
	resourceName: z.string().nullish(),
	reason: z.string().nullish(),
});
const syncResultDtoRecord = z.looseObject({
	resourceType: z.string().nullish(),
	successful: z.array(syncedWorkflowDtoRecord).nullish(),
	failed: z.array(failedWorkflowDtoRecord).nullish(),
	skipped: z.array(skippedWorkflowDtoRecord).nullish(),
	totalProcessed: z.union([z.number(), z.string()]).nullish(),
});
const publishEnvironmentResponseDtoRecord = z.looseObject({
	results: z.array(syncResultDtoRecord).nullish(),
	summary: z
		.looseObject({
			resources: z.union([z.number(), z.string()]).nullish(),
			successful: z.union([z.number(), z.string()]).nullish(),
			failed: z.union([z.number(), z.string()]).nullish(),
			skipped: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
});
const environmentVariableValueResponseDtoRecord = z.looseObject({
	_environmentId: anyId.nullish(),
	value: z.string().nullish(),
});
const environmentVariableResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	_organizationId: anyId.nullish(),
	key: z.string().nullish(),
	type: z.string().nullish(),
	isSecret: z.boolean().nullish(),
	values: z.array(environmentVariableValueResponseDtoRecord).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const environmentVariableWorkflowInfoDtoRecord = z.looseObject({
	name: z.string().nullish(),
	workflowId: anyId.nullish(),
});
const getEnvironmentVariableUsageResponseDtoRecord = z.looseObject({
	workflows: z.array(environmentVariableWorkflowInfoDtoRecord).nullish(),
});
const environmentVariableValueDtoInput = z.strictObject({
	_environmentId: identifier,
	value: z.string(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const getContextResponseDtoRecord = z.looseObject({
	type: z.string().nullish(),
	id: anyId.nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	bridgeUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const workspaceDtoRecord = z.looseObject({
	id: anyId.nullish(),
	name: z.string().nullish(),
	botUserId: anyId.nullish(),
});
const authDtoRecord = z.looseObject({
	accessToken: z.string().nullish(),
	refreshToken: z.string().nullish(),
	expiresAt: z.string().nullish(),
	refreshTokenExpiresAt: z.string().nullish(),
});
const getChannelConnectionResponseDtoRecord = z.looseObject({
	identifier: z.string().nullish(),
	channel: z.string().nullish(),
	providerId: anyId.nullish(),
	integrationIdentifier: z.string().nullish(),
	subscriberId: anyId.nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
	workspace: workspaceDtoRecord.nullish(),
	auth: authDtoRecord.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
const workspaceDtoInput = z.strictObject({
	id: identifier,
	name: z.string().optional(),
	botUserId: identifier.optional(),
});
const authDtoInput = z.strictObject({
	accessToken: z.string(),
	refreshToken: z.string().optional(),
	expiresAt: z.string().optional(),
	refreshTokenExpiresAt: z.string().optional(),
});
const slackChannelEndpointDtoRecord = z.looseObject({
	channelId: anyId.nullish(),
});
const slackUserEndpointDtoRecord = z.looseObject({ userId: anyId.nullish() });
const webhookEndpointDtoRecord = z.looseObject({
	url: z.string().nullish(),
	channel: z.string().nullish(),
});
const phoneEndpointDtoRecord = z.looseObject({
	phoneNumber: z.string().nullish(),
});
const msTeamsChannelEndpointDtoRecord = z.looseObject({
	teamId: anyId.nullish(),
	channelId: anyId.nullish(),
});
const msTeamsUserEndpointDtoRecord = z.looseObject({ userId: anyId.nullish() });
const telegramChatEndpointDtoRecord = z.looseObject({
	chatId: anyId.nullish(),
});
const webexRoomEndpointDtoRecord = z.looseObject({
	roomId: anyId.nullish(),
	parentId: anyId.nullish(),
});
const webexPersonEndpointDtoRecord = z.looseObject({
	personId: anyId.nullish(),
	personEmail: z.string().nullish(),
});
const lineUserEndpointDtoRecord = z.looseObject({ userId: anyId.nullish() });
const pagerDutyServiceEndpointDtoRecord = z.looseObject({
	routingKey: z.string().nullish(),
	region: z.string().nullish(),
});
const opsgenieIntegrationEndpointDtoRecord = z.looseObject({
	apiKey: z.string().nullish(),
	region: z.string().nullish(),
});
const grafanaOnCallIntegrationEndpointDtoRecord = z.looseObject({
	url: z.string().nullish(),
	authToken: z.string().nullish(),
});
const toolWebhookEndpointDtoRecord = z.looseObject({
	url: z.string().nullish(),
	headers: z.record(z.string(), z.string()).nullish(),
	method: z.string().nullish(),
});
const getChannelEndpointResponseDtoRecord = z.looseObject({
	identifier: z.string().nullish(),
	channel: z.string().nullish(),
	providerId: anyId.nullish(),
	integrationIdentifier: z.string().nullish(),
	connectionIdentifier: z.string().nullish(),
	subscriberId: anyId.nullish(),
	contextKeys: z.array(z.string().nullable()).nullish(),
	type: z.string().nullish(),
	endpoint: z
		.union([
			slackChannelEndpointDtoRecord,
			slackUserEndpointDtoRecord,
			webhookEndpointDtoRecord,
			phoneEndpointDtoRecord,
			msTeamsChannelEndpointDtoRecord,
			msTeamsUserEndpointDtoRecord,
			telegramChatEndpointDtoRecord,
			webexRoomEndpointDtoRecord,
			webexPersonEndpointDtoRecord,
			lineUserEndpointDtoRecord,
			pagerDutyServiceEndpointDtoRecord,
			opsgenieIntegrationEndpointDtoRecord,
			grafanaOnCallIntegrationEndpointDtoRecord,
			toolWebhookEndpointDtoRecord,
		])
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	redaction: z
		.looseObject({
			hidden: z.array(z.string().nullable()).nullish(),
			wholeBlocks: z.array(z.string().nullable()).nullish(),
			filtered: z.array(redactionFilteredFieldDtoRecord).nullish(),
		})
		.nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createSlackChannelEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['slack_channel']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({ channelId: identifier.describe('Slack channel ID') })
		.describe('Slack channel endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createSlackUserEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['slack_user']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({ userId: identifier.describe('Slack user ID') })
		.describe('Slack user endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createWebhookEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['webhook']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			url: z.string().describe('Webhook URL'),
			channel: z.string().optional().describe('Optional channel identifier'),
		})
		.describe('Webhook endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createPhoneEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['phone']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			phoneNumber: z.string().describe('Phone number in E.164 format'),
		})
		.describe('Phone endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createMsTeamsChannelEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['ms_teams_channel']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			teamId: identifier.describe('MS Teams team ID'),
			channelId: identifier.describe('MS Teams channel ID'),
		})
		.describe('MS Teams channel endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createMsTeamsUserEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['ms_teams_user']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({ userId: identifier.describe('MS Teams user ID') })
		.describe('MS Teams user endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createTelegramChatEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['telegram_chat']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({ chatId: identifier.describe('Telegram chat ID') })
		.describe('Telegram chat endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createWebexRoomEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this Webex endpoint.',
		),
	type: z.enum(['webex_room']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			roomId: identifier.describe('Webex room ID'),
			parentId: identifier
				.optional()
				.describe('Optional Webex parent message ID for threaded replies'),
		})
		.describe('Webex room endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createWebexPersonEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this Webex endpoint.',
		),
	type: z.enum(['webex_person']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			personId: identifier
				.optional()
				.describe(
					'Webex person ID. Provide exactly one of personId or personEmail.',
				),
			personEmail: z
				.string()
				.optional()
				.describe(
					'Webex person email. Provide exactly one of personId or personEmail.',
				),
		})
		.describe(
			'Webex person endpoint data. Provide exactly one of personId or personEmail.',
		),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createLineUserEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['line_user']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({ userId: identifier.describe('LINE user ID') })
		.describe('LINE user endpoint data'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createPagerDutyServiceEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['pagerduty_service']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			routingKey: z
				.string()
				.min(1)
				.describe(
					'PagerDuty Events API v2 integration key (32-character alphanumeric string). Encrypted at rest on the channel endpoint (`endpoint` field).',
				),
			region: z
				.enum(['us', 'eu'])
				.describe(
					'PagerDuty account region — determines the events API data-center endpoint.',
				),
		})
		.describe(
			'PagerDuty service endpoint data. `routingKey` is encrypted at rest on the channel endpoint (`endpoint` field); `region` remains plaintext. No linked channel connection.',
		),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createOpsgenieIntegrationEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['opsgenie_integration']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			apiKey: z
				.string()
				.describe(
					'Opsgenie API integration key (GenieKey) in UUID format. Encrypted at rest on the channel endpoint (`endpoint` field).',
				),
			region: z
				.enum(['us', 'eu'])
				.describe(
					'Opsgenie account region that determines the alert API data-center endpoint.',
				),
		})
		.describe(
			'Opsgenie integration endpoint data. `apiKey` is encrypted at rest on the channel endpoint (`endpoint` field); `region` remains plaintext. No linked channel connection.',
		),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createGrafanaOnCallIntegrationEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z
		.enum(['grafana_oncall_integration'])
		.describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			url: z
				.string()
				.describe(
					'Grafana IRM/OnCall incoming-webhook (Formatted Webhook) integration URL. The routing secret is embedded in the URL path. Encrypted at rest on the channel endpoint (`endpoint` field).',
				),
			authToken: z
				.string()
				.optional()
				.describe(
					'Optional Grafana service account bearer token, required when the integration enforces authenticated ingestion. Encrypted at rest on the channel endpoint (`endpoint` field).',
				),
		})
		.describe(
			'Grafana OnCall integration endpoint data. `url` and `authToken` are encrypted at rest on the channel endpoint (`endpoint` field). No linked channel connection.',
		),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const createToolWebhookEndpointDtoInput = z.strictObject({
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier for the channel endpoint. If not provided, one will be generated automatically.',
		),
	subscriberId: identifier.describe(
		'The subscriber ID to which the channel endpoint is linked',
	),
	createSubscriberIfMissing: z
		.boolean()
		.optional()
		.describe(
			'When true, the subscriber is created if it does not exist yet (existing subscribers are never modified). When false or omitted, an unknown subscriberId returns 404.',
		),
	context: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.strictObject({
					id: identifier,
					data: z
						.record(z.string(), z.json())
						.optional()
						.describe('Optional additional context data'),
				}),
			]),
		)
		.optional(),
	integrationIdentifier: z
		.string()
		.describe(
			'The identifier of the integration to use for this channel endpoint.',
		),
	connectionIdentifier: z
		.string()
		.optional()
		.describe(
			'The identifier of the channel connection to use for this channel endpoint.',
		),
	type: z.enum(['tool_webhook']).describe('Type of channel endpoint'),
	endpoint: z
		.strictObject({
			url: z
				.string()
				.describe(
					'Destination webhook URL (often a per-subscriber capability URL). Encrypted at rest on the channel endpoint (`endpoint` field).',
				),
			headers: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Optional headers (e.g. auth tokens) sent with every request to this webhook. Header values are encrypted at rest on the channel endpoint (`endpoint` field).',
				),
			method: z
				.enum(['POST', 'PUT', 'PATCH'])
				.optional()
				.describe(
					'Optional HTTP method override for this webhook. Defaults to the integration-level method.',
				),
		})
		.describe(
			'Tool webhook endpoint data. `url` and header values are encrypted at rest on the channel endpoint (`endpoint` field); `method` remains plaintext. No linked channel connection.',
		),
});
const slackChannelEndpointDtoInput = z.strictObject({
	channelId: identifier.describe('Slack channel ID'),
});
const slackUserEndpointDtoInput = z.strictObject({
	userId: identifier.describe('Slack user ID'),
});
const webhookEndpointDtoInput = z.strictObject({
	url: z.string().describe('Webhook URL'),
	channel: z.string().optional().describe('Optional channel identifier'),
});
const phoneEndpointDtoInput = z.strictObject({
	phoneNumber: z.string().describe('Phone number in E.164 format'),
});
const msTeamsChannelEndpointDtoInput = z.strictObject({
	teamId: identifier.describe('MS Teams team ID'),
	channelId: identifier.describe('MS Teams channel ID'),
});
const msTeamsUserEndpointDtoInput = z.strictObject({
	userId: identifier.describe('MS Teams user ID'),
});
const telegramChatEndpointDtoInput = z.strictObject({
	chatId: identifier.describe('Telegram chat ID'),
});
const webexPersonEndpointDtoInput = z.strictObject({
	personId: identifier
		.optional()
		.describe(
			'Webex person ID. Provide exactly one of personId or personEmail.',
		),
	personEmail: z
		.string()
		.optional()
		.describe(
			'Webex person email. Provide exactly one of personId or personEmail.',
		),
});
const webexRoomEndpointDtoInput = z.strictObject({
	roomId: identifier.describe('Webex room ID'),
	parentId: identifier
		.optional()
		.describe('Optional Webex parent message ID for threaded replies'),
});
const lineUserEndpointDtoInput = z.strictObject({
	userId: identifier.describe('LINE user ID'),
});
const pagerDutyServiceEndpointDtoInput = z.strictObject({
	routingKey: z
		.string()
		.min(1)
		.describe(
			'PagerDuty Events API v2 integration key (32-character alphanumeric string). Encrypted at rest on the channel endpoint (`endpoint` field).',
		),
	region: z
		.enum(['us', 'eu'])
		.describe(
			'PagerDuty account region — determines the events API data-center endpoint.',
		),
});
const opsgenieIntegrationEndpointDtoInput = z.strictObject({
	apiKey: z
		.string()
		.describe(
			'Opsgenie API integration key (GenieKey) in UUID format. Encrypted at rest on the channel endpoint (`endpoint` field).',
		),
	region: z
		.enum(['us', 'eu'])
		.describe(
			'Opsgenie account region that determines the alert API data-center endpoint.',
		),
});
const grafanaOnCallIntegrationEndpointDtoInput = z.strictObject({
	url: z
		.string()
		.describe(
			'Grafana IRM/OnCall incoming-webhook (Formatted Webhook) integration URL. The routing secret is embedded in the URL path. Encrypted at rest on the channel endpoint (`endpoint` field).',
		),
	authToken: z
		.string()
		.optional()
		.describe(
			'Optional Grafana service account bearer token, required when the integration enforces authenticated ingestion. Encrypted at rest on the channel endpoint (`endpoint` field).',
		),
});
const toolWebhookEndpointDtoInput = z.strictObject({
	url: z
		.string()
		.describe(
			'Destination webhook URL (often a per-subscriber capability URL). Encrypted at rest on the channel endpoint (`endpoint` field).',
		),
	headers: z
		.record(z.string(), z.string())
		.optional()
		.describe(
			'Optional headers (e.g. auth tokens) sent with every request to this webhook. Header values are encrypted at rest on the channel endpoint (`endpoint` field).',
		),
	method: z
		.enum(['POST', 'PUT', 'PATCH'])
		.optional()
		.describe(
			'Optional HTTP method override for this webhook. Defaults to the integration-level method.',
		),
});
const expectedDnsRecordDtoRecord = z.looseObject({
	type: z.string().nullish(),
	name: z.string().nullish(),
	content: z.string().nullish(),
	ttl: z.string().nullish(),
	priority: z.union([z.number(), z.string()]).nullish(),
});
const domainResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	mxRecordConfigured: z.boolean().nullish(),
	dnsProvider: z.string().nullish(),
	_environmentId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	expectedDnsRecords: z.array(expectedDnsRecordDtoRecord).nullish(),
	data: z.record(z.string(), z.string()).nullish(),
});
const domainConnectStatusResponseDtoRecord = z.looseObject({
	available: z.boolean().nullish(),
	providerName: z.string().nullish(),
	providerId: anyId.nullish(),
	reason: z.string().nullish(),
	reasonCode: z.string().nullish(),
	manualRecords: z.array(expectedDnsRecordDtoRecord).nullish(),
});
const domainDiagnosticCheckDtoRecord = z.looseObject({
	code: z.string().nullish(),
	status: z.string().nullish(),
	latencyMs: z.union([z.number(), z.string()]).nullish(),
});
const domainDiagnosticIssueDtoRecord = z.looseObject({
	code: z.string().nullish(),
	severity: z.string().nullish(),
	message: z.string().nullish(),
	fix: z.string().nullish(),
});
const diagnoseDomainResponseDtoRecord = z.looseObject({
	ok: z.boolean().nullish(),
	runAt: z.string().nullish(),
	checks: z.array(domainDiagnosticCheckDtoRecord).nullish(),
	issues: z.array(domainDiagnosticIssueDtoRecord).nullish(),
});
const domainRouteResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	_domainId: anyId.nullish(),
	address: z.string().nullish(),
	agentId: anyId.nullish(),
	type: z.string().nullish(),
	_environmentId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	data: z.record(z.string(), z.string()).nullish(),
});
const testDomainRouteFromDtoInput = z.strictObject({
	address: z.string(),
	name: z.string().optional(),
});
const testDomainRouteWebhookResultDtoRecord = z.looseObject({
	skipped: z.boolean().nullish(),
	latencyMs: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in agentReply: the API leaves the shape to the customer or does not document it.
const testDomainRouteAgentResultDtoRecord = z.looseObject({
	agentId: anyId.nullish(),
	httpStatus: z.union([z.number(), z.string()]).nullish(),
	agentReply: z.json().nullish(),
	latencyMs: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in payload: the API leaves the shape to the customer or does not document it.
const testDomainRouteResponseDtoRecord = z.looseObject({
	matched: z.boolean().nullish(),
	dryRun: z.boolean().nullish(),
	domainStatus: z.string().nullish(),
	mxRecordConfigured: z.boolean().nullish(),
	type: z.string().nullish(),
	wouldDeliverTo: z.string().nullish(),
	payload: z.record(z.string(), z.json()).nullish(),
	webhook: testDomainRouteWebhookResultDtoRecord.nullish(),
	agent: testDomainRouteAgentResultDtoRecord.nullish(),
});
// Open JSON in accessRule: the API leaves the shape to the customer or does not document it.
const agentBehaviorDtoRecord = z.looseObject({
	acknowledgeOnReceived: z.boolean().nullish(),
	reactionOnResolved: z.string().nullish(),
	subscriberAccess: z.string().nullish(),
	accessRule: z.record(z.string(), z.json()).nullish(),
	replyPolicy: z.string().nullish(),
	welcomeMessage: z.string().nullish(),
});
const agentToolDtoRecord = z.looseObject({
	externalId: anyId.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
});
const agentMcpServerDtoRecord = z.looseObject({
	externalId: anyId.nullish(),
	name: z.string().nullish(),
	url: z.string().nullish(),
});
const agentIntegrationSummaryDtoRecord = z.looseObject({
	integrationId: anyId.nullish(),
	providerId: anyId.nullish(),
	name: z.string().nullish(),
	identifier: z.string().nullish(),
	channel: z.string().nullish(),
	active: z.boolean().nullish(),
});
const agentResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	name: z.string().nullish(),
	identifier: z.string().nullish(),
	description: z.string().nullish(),
	behavior: agentBehaviorDtoRecord.nullish(),
	active: z.boolean().nullish(),
	bridgeUrl: z.string().nullish(),
	devBridgeUrl: z.string().nullish(),
	devBridgeActive: z.boolean().nullish(),
	runtime: z.string().nullish(),
	visibility: z.string().nullish(),
	managedRuntime: z
		.looseObject({
			providerId: anyId.nullish(),
			integrationId: anyId.nullish(),
			externalAgentId: anyId.nullish(),
			externalEnvironmentId: anyId.nullish(),
			externalWorkspaceId: anyId.nullish(),
			consoleUrl: z.string().nullish(),
			tools: z.array(agentToolDtoRecord).nullish(),
			mcpServers: z.array(agentMcpServerDtoRecord).nullish(),
			systemPrompt: z.string().nullish(),
		})
		.nullish(),
	_environmentId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	createdBy: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	integrations: z.array(agentIntegrationSummaryDtoRecord).nullish(),
	exceedsPlanLimit: z.boolean().nullish(),
});
const agentSkillInputDtoInput = z.strictObject({
	type: z.enum(['anthropic', 'custom']),
	skillId: identifier.describe(
		'Skill identifier, e.g. "xlsx" or "skill_01XJ5..."',
	),
	version: z
		.string()
		.nullable()
		.optional()
		.describe('Version to pin. Omit for latest.'),
});
const managedRuntimeDtoInput = z.strictObject({
	providerId: z.enum(['anthropic', 'novu-anthropic', 'anthropic-aws']),
	integrationId: identifier.describe(
		'ID of an existing Novu integration (kind: "agent") that holds the provider API key and provisioned environment. Create the integration first via POST /integrations.',
	),
	externalAgentId: identifier
		.optional()
		.describe(
			'ID of an existing agent on the provider platform. When set, Novu adopts the agent instead of creating a new one.',
		),
	externalEnvironmentId: identifier
		.optional()
		.describe(
			'ID of an existing environment on the provider platform. When set, Novu adopts the environment.',
		),
	model: z.string().optional(),
	systemPrompt: z.string().optional(),
	tools: z.array(z.string()).optional(),
	mcpServers: z.array(z.string()).optional(),
	skills: z.array(agentSkillInputDtoInput).optional(),
});
// Open JSON in accessRule: the API leaves the shape to the customer or does not document it.
const agentBehaviorDtoInput = z.strictObject({
	acknowledgeOnReceived: z
		.boolean()
		.optional()
		.describe(
			'Acknowledge incoming messages. On platforms that support a native typing indicator (e.g. Slack, WhatsApp, Microsoft Teams, Telegram), shows a "Typing…" indicator while the agent processes the message. On platforms that do not (e.g. Email), reacts with an "eyes" emoji to the first inbound message in a thread. Default: true',
		),
	reactionOnResolved: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Cross-platform emoji name for resolved conversations (e.g. "check", "star"). Set to null to disable. Default: "check"',
		),
	subscriberAccess: z
		.enum(['open', 'restricted', 'rule'])
		.optional()
		.describe(
			'Controls whether the agent accepts inbound messages from senders not yet linked to a subscriber, across all channels. "open" on managed agents auto-creates a lightweight subscriber so the agent can reply; on custom-code / self-hosted agents, the turn is forwarded to the bridge with a null subscriber. "restricted" rejects unknown senders with a managed denial reply (any runtime). "rule" requires a known subscriber and accessRule must evaluate truthy for every message, edit, delete, click and reaction; unknown senders, an invalid rule and an evaluation error are refused; a missing field evaluates as JSON Logic says.',
		),
	accessRule: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'JSON Logic rule evaluated over subscriber.*, context.* and channel.platform when subscriberAccess is "rule". channel.platform is the platform the message arrives on: slack, whatsapp, teams, email, telegram, sendblue, photon_imessage, web_chat. Present only when subscriberAccess is "rule". A missing field evaluates as JSON Logic says, so `null` is less than any positive number.',
		),
	replyPolicy: z
		.enum(['mention_only', 'auto_reply', 'smart'])
		.optional()
		.describe(
			'How the agent replies in shared rooms. "mention_only" requires an @mention in every shared room. "auto_reply" replies to unmentioned follow-ups in a nested Slack or Teams thread after the agent has joined.',
		),
	welcomeMessage: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Message sent the first time someone opens the agent on a channel that reports it (today: the Slack Messages tab). Sent as Slack mrkdwn. Omit to keep the current value. Unset (or set to an empty string to go back to it) sends a default built from the agent name. Set to null to turn it off.',
		),
});
const agentIntegrationResponseIntegrationDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	identifier: z.string().nullish(),
	name: z.string().nullish(),
	providerId: anyId.nullish(),
	channel: z.string().nullish(),
	active: z.boolean().nullish(),
	sharedInboundAddress: z.string().nullish(),
	defaultSenderName: z.string().nullish(),
	sharedInboxDisabled: z.boolean().nullish(),
});
const agentIntegrationResponseDtoRecord = z.looseObject({
	_id: anyId.nullish(),
	_agentId: anyId.nullish(),
	integration: agentIntegrationResponseIntegrationDtoRecord.nullish(),
	_environmentId: anyId.nullish(),
	_organizationId: anyId.nullish(),
	connectedAt: z.string().nullish(),
	platformEvents: z
		.looseObject({ forward: z.array(z.string().nullable()).nullish() })
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	exceedsPlanLimit: z.boolean().nullish(),
	hasChannelEndpoints: z.boolean().nullish(),
});
// Open JSON in headers, body: the API leaves the shape to the customer or does not document it.
const platformApiProxyResponseDtoRecord = z.looseObject({
	status: z.union([z.number(), z.string()]).nullish(),
	headers: z.record(z.string(), z.json()).nullish(),
	body: z.json().nullish(),
});
export const novuEndpointInputSchemas = {
	// Open JSON in payload, email, push, sms, chat, data: the API leaves the shape to the customer or does not document it.
	'events.trigger': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.describe(
					'The trigger identifier of the workflow you wish to send. This identifier can be found on the workflow page.',
				),
			payload: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'The payload object is used to pass additional custom information that could be used to render the workflow, or perform routing rules based on it. This data will also be available when fetching the notifications feed from the API to display certain parts of the UI.',
				),
			overrides: z
				.looseObject({
					steps: z
						.record(z.string(), stepsOverridesInput)
						.optional()
						.describe(
							'This could be used to override provider specific configurations or layout at the step level',
						),
					channels: z
						.strictObject({
							email: z
								.strictObject({
									layoutId: identifier
										.nullable()
										.optional()
										.describe(
											'Override or remove the layout for all email steps in the workflow',
										),
								})
								.optional()
								.describe('Email channel specific overrides'),
						})
						.optional()
						.describe(
							'Channel-specific overrides that apply to all steps of a particular channel type. Step-level overrides take precedence over channel-level overrides.',
						),
					providers: z
						.record(z.string(), z.record(z.string(), z.json()))
						.optional()
						.describe(
							'Overrides the provider configuration for the entire workflow and all steps',
						),
					email: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the email provider specific configurations for the entire workflow',
						),
					push: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the push provider specific configurations for the entire workflow',
						),
					sms: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the sms provider specific configurations for the entire workflow',
						),
					chat: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the chat provider specific configurations for the entire workflow',
						),
					layoutIdentifier: z
						.string()
						.optional()
						.describe('Override the layout identifier for the entire workflow'),
					severity: z
						.enum(['high', 'medium', 'low', 'none'])
						.optional()
						.describe('Override the severity of the workflow'),
				})
				.optional()
				.describe(
					'This could be used to override provider specific configurations',
				),
			agentId: identifier
				.nullable()
				.optional()
				.describe(
					'Override the workflow-assigned agent for this trigger using the public agent identifier. Omit to use the workflow default; pass null to disable agent routing for this execution.',
				),
			to: z
				.union([
					z.array(
						z.union([
							subscriberPayloadDtoInput,
							topicPayloadDtoInput,
							z.string().min(1),
						]),
					),
					z.string().min(1),
					subscriberPayloadDtoInput,
					topicPayloadDtoInput,
				])
				.describe(
					'The recipients list of people who will receive the notification. Maximum number of recipients can be 100.',
				),
			transactionId: identifier
				.optional()
				.describe(
					'A unique identifier for deduplication. If the same **transactionId** is sent again, the trigger is ignored. Useful to prevent duplicate notifications. The retention period depends on your billing tier.',
				),
			actor: z
				.union([z.string(), subscriberPayloadDtoInput])
				.optional()
				.describe(
					"It is used to display the Avatar of the provided actor's subscriber id or actor object. If a new actor object is provided, we will create a new subscriber in our system",
				),
			tenant: z
				.union([z.string(), tenantPayloadDtoInput])
				.optional()
				.describe(
					'It is used to specify a tenant context during trigger event. Existing tenants will be updated with the provided details.',
				),
			context: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.strictObject({
							id: identifier,
							data: z
								.record(z.string(), z.json())
								.optional()
								.describe('Optional additional context data'),
						}),
					]),
				)
				.optional(),
		}),
	}),
	'events.triggerMany': z.strictObject({
		body: z.strictObject({
			events: z.array(triggerEventRequestDtoInput).min(1),
		}),
	}),
	// Open JSON in payload, email, push, sms, chat, data: the API leaves the shape to the customer or does not document it.
	'events.broadcast': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.describe(
					'The trigger identifier associated for the template you wish to send. This identifier can be found on the template page.',
				),
			payload: z
				.record(z.string(), z.json())
				.describe(
					'The payload object is used to pass additional information that could be used to render the template, or perform routing rules based on it. For In-App channel, payload data are also available in <Inbox />',
				),
			overrides: z
				.looseObject({
					steps: z
						.record(z.string(), stepsOverridesInput)
						.optional()
						.describe(
							'This could be used to override provider specific configurations or layout at the step level',
						),
					channels: z
						.strictObject({
							email: z
								.strictObject({
									layoutId: identifier
										.nullable()
										.optional()
										.describe(
											'Override or remove the layout for all email steps in the workflow',
										),
								})
								.optional()
								.describe('Email channel specific overrides'),
						})
						.optional()
						.describe(
							'Channel-specific overrides that apply to all steps of a particular channel type. Step-level overrides take precedence over channel-level overrides.',
						),
					providers: z
						.record(z.string(), z.record(z.string(), z.json()))
						.optional()
						.describe(
							'Overrides the provider configuration for the entire workflow and all steps',
						),
					email: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the email provider specific configurations for the entire workflow',
						),
					push: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the push provider specific configurations for the entire workflow',
						),
					sms: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the sms provider specific configurations for the entire workflow',
						),
					chat: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Override the chat provider specific configurations for the entire workflow',
						),
					layoutIdentifier: z
						.string()
						.optional()
						.describe('Override the layout identifier for the entire workflow'),
					severity: z
						.enum(['high', 'medium', 'low', 'none'])
						.optional()
						.describe('Override the severity of the workflow'),
				})
				.optional()
				.describe(
					'This could be used to override provider specific configurations',
				),
			agentId: identifier
				.nullable()
				.optional()
				.describe(
					'Override the workflow-assigned agent for this trigger using the public agent identifier. Omit to use the workflow default; pass null to disable agent routing for this execution.',
				),
			transactionId: identifier
				.optional()
				.describe(
					'A unique identifier for this transaction, we will generated a UUID if not provided.',
				),
			actor: z
				.union([z.string(), subscriberPayloadDtoInput])
				.optional()
				.describe(
					"It is used to display the Avatar of the provided actor's subscriber id or actor object. If a new actor object is provided, we will create a new subscriber in our system",
				),
			tenant: z
				.union([z.string(), tenantPayloadDtoInput])
				.optional()
				.describe(
					'It is used to specify a tenant context during trigger event. If a new tenant object is provided, we will create a new tenant.',
				),
			context: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.strictObject({
							id: identifier,
							data: z
								.record(z.string(), z.json())
								.optional()
								.describe('Optional additional context data'),
						}),
					]),
				)
				.optional(),
		}),
	}),
	'events.cancel': z.strictObject({ transactionId: ownKey }),
	'activity.list': z.strictObject({
		channels: z
			.array(z.enum(['in_app', 'email', 'sms', 'chat', 'push', 'tool']))
			.optional()
			.describe('Array of channel types'),
		templates: z
			.array(z.string())
			.optional()
			.describe('Array of template IDs or a single template ID'),
		emails: z
			.array(z.string())
			.optional()
			.describe('Array of email addresses or a single email address'),
		search: z.string().optional().describe('Search term (deprecated)'),
		subscriberIds: z
			.array(z.string())
			.optional()
			.describe('Array of subscriber IDs or a single subscriber ID'),
		severity: z
			.array(z.enum(['high', 'medium', 'low', 'none']))
			.optional()
			.describe('Array of severity levels or a single severity level'),
		page: z.number().min(0).optional().describe('Page number for pagination'),
		limit: z
			.number()
			.min(1)
			.max(50)
			.optional()
			.describe('Limit for pagination. Default 10.'),
		transactionId: identifier
			.optional()
			.describe('The transaction ID to filter by'),
		topicKey: z
			.string()
			.optional()
			.describe('Topic Key for filtering notifications by topic'),
		subscriptionId: identifier
			.optional()
			.describe('Subscription ID for filtering notifications by subscription'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Filter by exact context keys, order insensitive (format: "type:id")',
			),
		after: z
			.string()
			.optional()
			.describe(
				'Date filter for records after this timestamp. Defaults to earliest date allowed by subscription plan',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Date filter for records before this timestamp. Defaults to current time of request (now)',
			),
	}),
	'activity.get': z.strictObject({ notificationId: segment }),
	'requestLogs.list': z.strictObject({
		page: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('Page number for pagination'),
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page. Default 10.'),
		statusCodes: z
			.array(z.number().min(100).max(599))
			.optional()
			.describe('Filter by HTTP status codes'),
		urlPattern: z.string().optional().describe('Filter by URL pattern'),
		endpoint: z
			.string()
			.optional()
			.describe(
				'Filter by endpoint: requests whose URL pattern contains this text, e.g. `/v1/events`',
			),
		method: z
			.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
			.optional()
			.describe('Filter by HTTP method'),
		apiKeyLast4: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filter by the last 4 characters of the secret key that made the request',
			),
		transactionId: identifier
			.optional()
			.describe('Filter by transaction identifier'),
		createdGte: z
			.number()
			.min(0)
			.optional()
			.describe(
				"Filter requests created after this timestamp (Unix timestamp in milliseconds). Defaults to the start of your plan's activity retention window; an earlier timestamp returns 402.",
			),
		source: z
			.enum(['http', 'inbound_email'])
			.optional()
			.describe(
				"Filter by request origin: 'http' for API requests or 'inbound_email' for inbound mail",
			),
	}),
	'requestLogs.get': z.strictObject({ requestId: segment }),
	'subscribers.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.optional()
			.describe('Limit the number of items to return. Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		email: z
			.string()
			.optional()
			.describe(
				'Exact email address of the subscriber. The value must match the stored email field.',
			),
		name: z
			.string()
			.optional()
			.describe('Name of the subscriber to filter results.'),
		phone: z
			.string()
			.optional()
			.describe(
				'Exact phone number of the subscriber. The value must match the stored phone field.',
			),
		subscriberId: identifier
			.optional()
			.describe('Unique identifier of the subscriber to filter results.'),
	}),
	'subscribers.get': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'subscribers.create': z.strictObject({
		body: z.strictObject({
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe('First name of the subscriber'),
			lastName: z
				.string()
				.nullable()
				.optional()
				.describe('Last name of the subscriber'),
			email: z
				.string()
				.nullable()
				.optional()
				.describe('Email address of the subscriber'),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number of the subscriber'),
			avatar: z
				.string()
				.nullable()
				.optional()
				.describe('Avatar URL or identifier'),
			locale: z
				.string()
				.nullable()
				.optional()
				.describe('Locale of the subscriber'),
			timezone: z
				.string()
				.nullable()
				.optional()
				.describe('Timezone of the subscriber'),
			data: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe('Additional custom data associated with the subscriber'),
			subscriberId: identifier.describe('Unique identifier of the subscriber'),
		}),
	}),
	'subscribers.createMany': z.strictObject({
		body: z.strictObject({
			subscribers: z
				.array(createSubscriberRequestDtoInput)
				.min(1)
				.describe('An array of subscribers to be created in bulk.'),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'subscribers.update': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z
			.strictObject({
				firstName: z
					.string()
					.nullable()
					.optional()
					.describe('First name of the subscriber'),
				lastName: z
					.string()
					.nullable()
					.optional()
					.describe('Last name of the subscriber'),
				email: z
					.string()
					.nullable()
					.optional()
					.describe('Email address of the subscriber'),
				phone: z
					.string()
					.nullable()
					.optional()
					.describe('Phone number of the subscriber'),
				avatar: z
					.string()
					.nullable()
					.optional()
					.describe('Avatar URL or identifier'),
				locale: z
					.string()
					.nullable()
					.optional()
					.describe('Locale of the subscriber'),
				timezone: z
					.string()
					.nullable()
					.optional()
					.describe('Timezone of the subscriber'),
				data: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe('Additional custom data associated with the subscriber'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'subscribers.remove': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
	}),
	'subscribers.replaceCredentials': z.strictObject({
		subscriberId: ownKey,
		body: z.strictObject({
			providerId: z
				.enum([
					'slack',
					'discord',
					'google-chat',
					'msteams',
					'webex-messaging',
					'mattermost',
					'ryver',
					'zulip',
					'grafana-on-call',
					'getstream',
					'rocket-chat',
					'whatsapp-business',
					'line',
					'chat-webhook',
					'novu-slack',
					'telegram',
					'sendblue',
					'photon-imessage',
					'novu-web-chat',
					'fcm',
					'apns',
					'expo',
					'one-signal',
					'pushpad',
					'push-webhook',
					'pusher-beams',
					'appio',
				])
				.describe('The provider identifier for the credentials'),
			integrationIdentifier: z
				.string()
				.optional()
				.describe('The integration identifier'),
			credentials: z
				.strictObject({
					webhookUrl: z
						.string()
						.optional()
						.describe(
							'Webhook URL used by chat app integrations. The webhook should be obtained from the chat app provider.',
						),
					channel: z
						.string()
						.optional()
						.describe(
							'Channel specification for Mattermost chat notifications.',
						),
					deviceTokens: z
						.array(z.string())
						.optional()
						.describe(
							'Contains an array of the subscriber device tokens for a given provider. Used on Push integrations.',
						),
					alertUid: identifier
						.optional()
						.describe('Alert UID for Grafana on-call webhook payload.'),
					title: z
						.string()
						.optional()
						.describe('Title to be used with Grafana on-call webhook.'),
					imageUrl: z
						.string()
						.optional()
						.describe('Image URL property for Grafana on-call webhook.'),
					state: z
						.string()
						.optional()
						.describe('State property for Grafana on-call webhook.'),
					externalUrl: z
						.string()
						.optional()
						.describe(
							'Link to upstream details property for Grafana on-call webhook.',
						),
				})
				.describe('Credentials payload for the specified provider'),
		}),
	}),
	'subscribers.addCredentials': z.strictObject({
		subscriberId: ownKey,
		body: z.strictObject({
			providerId: z
				.enum([
					'slack',
					'discord',
					'google-chat',
					'msteams',
					'webex-messaging',
					'mattermost',
					'ryver',
					'zulip',
					'grafana-on-call',
					'getstream',
					'rocket-chat',
					'whatsapp-business',
					'line',
					'chat-webhook',
					'novu-slack',
					'telegram',
					'sendblue',
					'photon-imessage',
					'novu-web-chat',
					'fcm',
					'apns',
					'expo',
					'one-signal',
					'pushpad',
					'push-webhook',
					'pusher-beams',
					'appio',
				])
				.describe('The provider identifier for the credentials'),
			integrationIdentifier: z
				.string()
				.optional()
				.describe('The integration identifier'),
			credentials: z
				.strictObject({
					webhookUrl: z
						.string()
						.optional()
						.describe(
							'Webhook URL used by chat app integrations. The webhook should be obtained from the chat app provider.',
						),
					channel: z
						.string()
						.optional()
						.describe(
							'Channel specification for Mattermost chat notifications.',
						),
					deviceTokens: z
						.array(z.string())
						.optional()
						.describe(
							'Contains an array of the subscriber device tokens for a given provider. Used on Push integrations.',
						),
					alertUid: identifier
						.optional()
						.describe('Alert UID for Grafana on-call webhook payload.'),
					title: z
						.string()
						.optional()
						.describe('Title to be used with Grafana on-call webhook.'),
					imageUrl: z
						.string()
						.optional()
						.describe('Image URL property for Grafana on-call webhook.'),
					state: z
						.string()
						.optional()
						.describe('State property for Grafana on-call webhook.'),
					externalUrl: z
						.string()
						.optional()
						.describe(
							'Link to upstream details property for Grafana on-call webhook.',
						),
				})
				.describe('Credentials payload for the specified provider'),
		}),
	}),
	'subscribers.removeCredentials': z.strictObject({
		subscriberId: ownKey,
		providerId: segment,
	}),
	'subscribers.setOnline': z.strictObject({
		subscriberId: ownKey,
		body: z.strictObject({ isOnline: z.boolean() }),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'subscribers.createToken': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z.strictObject({
			context: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.strictObject({
							id: identifier,
							data: z
								.record(z.string(), z.json())
								.optional()
								.describe('Optional additional context data'),
						}),
					]),
				)
				.optional(),
			subscriber: z
				.strictObject({
					firstName: z
						.string()
						.nullable()
						.optional()
						.describe('First name of the subscriber'),
					lastName: z
						.string()
						.nullable()
						.optional()
						.describe('Last name of the subscriber'),
					email: z
						.string()
						.nullable()
						.optional()
						.describe('Email address of the subscriber'),
					phone: z
						.string()
						.nullable()
						.optional()
						.describe('Phone number of the subscriber'),
					avatar: z
						.string()
						.nullable()
						.optional()
						.describe('Avatar URL or identifier'),
					locale: z
						.string()
						.nullable()
						.optional()
						.describe('Locale of the subscriber'),
					timezone: z
						.string()
						.nullable()
						.optional()
						.describe('Timezone of the subscriber'),
					data: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe('Additional custom data associated with the subscriber'),
				})
				.optional()
				.describe(
					'Profile fields saved on the subscriber when the token is exchanged for an Inbox session. The subscriberId comes from the path.',
				),
			scope: z
				.array(z.enum(['channels:shared']))
				.optional()
				.describe(
					'Extra permissions granted to the session the token is exchanged for. Defaults to none.',
				),
			topic: z
				.string()
				.optional()
				.describe(
					'Topic key the subscriber may subscribe to. When set, the token is a topic grant instead of a login token: the browser sends it with its subscribe request for this topic, and it lasts at most 60 seconds. Cannot be combined with scope, subscriber, context.',
				),
			expiresIn: z
				.number()
				.int()
				.min(1)
				.max(3600)
				.optional()
				.describe(
					'Token lifetime in seconds, from 1 to 3600 for a login token (default 3600), or from 1 to 60 for a topic grant (default 60).',
				),
		}),
	}),
	'preferences.get': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		criticality: z.enum(['critical', 'nonCritical', 'all']).optional(),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Context keys for filtering preferences (e.g., ["tenant:acme"])',
			),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'preferences.update': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z
			.strictObject({
				channels: z
					.strictObject({
						email: z.boolean().optional().describe('Email channel preference'),
						sms: z.boolean().optional().describe('SMS channel preference'),
						in_app: z
							.boolean()
							.optional()
							.describe('In-app channel preference'),
						push: z.boolean().optional().describe('Push channel preference'),
						chat: z.boolean().optional().describe('Chat channel preference'),
						tool: z.boolean().optional().describe('Tool channel preference'),
					})
					.optional()
					.describe('Channel-specific preference settings'),
				workflowId: identifier
					.optional()
					.describe(
						'Workflow internal _id, identifier or slug. If provided, update workflow specific preferences, otherwise update global preferences',
					),
				schedule: z
					.strictObject({
						isEnabled: z.boolean().describe('Schedule enabled'),
						weeklySchedule: z
							.strictObject({
								monday: z
									.strictObject({
										isEnabled: z.boolean().describe('Day schedule enabled'),
										hours: z
											.array(timeRangeDtoInput)
											.optional()
											.describe('Hours'),
									})
									.optional()
									.describe('Monday schedule'),
								tuesday: z
									.strictObject({
										isEnabled: z.boolean().describe('Day schedule enabled'),
										hours: z
											.array(timeRangeDtoInput)
											.optional()
											.describe('Hours'),
									})
									.optional()
									.describe('Tuesday schedule'),
								wednesday: z
									.strictObject({
										isEnabled: z.boolean().describe('Day schedule enabled'),
										hours: z
											.array(timeRangeDtoInput)
											.optional()
											.describe('Hours'),
									})
									.optional()
									.describe('Wednesday schedule'),
								thursday: z
									.strictObject({
										isEnabled: z.boolean().describe('Day schedule enabled'),
										hours: z
											.array(timeRangeDtoInput)
											.optional()
											.describe('Hours'),
									})
									.optional()
									.describe('Thursday schedule'),
								friday: z
									.strictObject({
										isEnabled: z.boolean().describe('Day schedule enabled'),
										hours: z
											.array(timeRangeDtoInput)
											.optional()
											.describe('Hours'),
									})
									.optional()
									.describe('Friday schedule'),
								saturday: z
									.strictObject({
										isEnabled: z.boolean().describe('Day schedule enabled'),
										hours: z
											.array(timeRangeDtoInput)
											.optional()
											.describe('Hours'),
									})
									.optional()
									.describe('Saturday schedule'),
								sunday: z
									.strictObject({
										isEnabled: z.boolean().describe('Day schedule enabled'),
										hours: z
											.array(timeRangeDtoInput)
											.optional()
											.describe('Hours'),
									})
									.optional()
									.describe('Sunday schedule'),
							})
							.optional()
							.describe('Weekly schedule'),
					})
					.optional()
					.describe('Subscriber schedule'),
				context: z
					.record(
						z.string(),
						z.union([
							z.string(),
							z.strictObject({
								id: identifier,
								data: z
									.record(z.string(), z.json())
									.optional()
									.describe('Optional additional context data'),
							}),
						]),
					)
					.optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'preferences.updateMany': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z.strictObject({
			preferences: z
				.array(bulkUpdateSubscriberPreferenceItemDtoInput)
				.max(100)
				.describe(
					'Array of workflow preferences to update (maximum 100 items)',
				),
			context: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.strictObject({
							id: identifier,
							data: z
								.record(z.string(), z.json())
								.optional()
								.describe('Optional additional context data'),
						}),
					]),
				)
				.optional(),
		}),
	}),
	'subscribers.listTopics': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.max(100)
			.optional()
			.describe('Limit the number of items to return (max 100). Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		key: z.string().optional().describe('Filter by topic key'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Filter by exact context keys, order insensitive (format: "type:id")',
			),
	}),
	'inbox.list': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		limit: z.number().max(100).optional().describe('Default 10.'),
		after: z.string().optional(),
		offset: z.number().optional(),
		tags: z
			.array(z.string())
			.optional()
			.describe(
				'Filter by workflow tags. Returns notifications that have any of the given tags.',
			),
		read: z.boolean().optional().describe('Filter by read/unread state'),
		archived: z.boolean().optional().describe('Filter by archived state'),
		snoozed: z.boolean().optional().describe('Filter by snoozed state'),
		seen: z.boolean().optional().describe('Filter by seen state'),
		data: z
			.string()
			.optional()
			.describe('Filter by data attributes (JSON string)'),
		severity: z
			.array(z.enum(['high', 'medium', 'low', 'none']))
			.optional()
			.describe('Filter by severity levels'),
		createdGte: z
			.number()
			.optional()
			.describe(
				'Filter notifications created on or after this timestamp (Unix timestamp in milliseconds)',
			),
		createdLte: z
			.number()
			.optional()
			.describe(
				'Filter notifications created on or before this timestamp (Unix timestamp in milliseconds)',
			),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Context keys for filtering notifications in multi-context scenarios',
			),
	}),
	'inbox.count': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		filters: z
			.string()
			.describe(
				'Array of filter objects (max 30) to count notifications by different criteria',
			),
	}),
	'inbox.markRead': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.markUnread': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.archive': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.unarchive': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.snooze': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
		body: z.strictObject({
			snoozeUntil: dateTime.describe(
				'The date and time until which the notification should be snoozed',
			),
		}),
	}),
	'inbox.unsnooze': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.completeAction': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		actionType: z
			.enum(['primary', 'secondary'])
			.describe('The type of action (primary or secondary)'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.revertAction': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		actionType: z
			.enum(['primary', 'secondary'])
			.describe('The type of action (primary or secondary)'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.markSeen': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z
			.strictObject({
				notificationIds: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Specific notification IDs to mark as seen'),
				tags: z
					.union([
						z.array(z.string()).min(1),
						z.strictObject({
							and: z
								.array(z.strictObject({ or: z.array(z.string()).min(1) }))
								.min(1),
						}),
					])
					.optional()
					.describe(
						'Workflow tags. A list matches any of them. {and:[{or:[...]},{or:[...]}]} asks for one from each group.',
					),
				data: z
					.string()
					.min(1)
					.optional()
					.describe('Filter notifications by data attributes (JSON string)'),
				contextKeys: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Context keys for filtering notifications'),
			})
			.refine(
				(body) => body.data === undefined || real(body.data),
				'data is a JSON object with a value for each key, such as {"orderId":"1001"}. Novu ignores empty ones, and the call would reach every notification.',
			),
	}),
	'inbox.markAllRead': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z
			.strictObject({
				tags: z
					.union([
						z.array(z.string()).min(1),
						z.strictObject({
							and: z
								.array(z.strictObject({ or: z.array(z.string()).min(1) }))
								.min(1),
						}),
					])
					.optional()
					.describe(
						'Workflow tags. A list matches any of them. {and:[{or:[...]},{or:[...]}]} asks for one from each group.',
					),
				data: z
					.string()
					.min(1)
					.optional()
					.describe('Filter notifications by data attributes (JSON string)'),
				contextKeys: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Context keys for filtering notifications'),
			})
			.refine(
				(body) => body.data === undefined || real(body.data),
				'data is a JSON object with a value for each key, such as {"orderId":"1001"}. Novu ignores empty ones, and the call would reach every notification.',
			),
	}),
	'inbox.archiveAll': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z
			.strictObject({
				tags: z
					.union([
						z.array(z.string()).min(1),
						z.strictObject({
							and: z
								.array(z.strictObject({ or: z.array(z.string()).min(1) }))
								.min(1),
						}),
					])
					.optional()
					.describe(
						'Workflow tags. A list matches any of them. {and:[{or:[...]},{or:[...]}]} asks for one from each group.',
					),
				data: z
					.string()
					.min(1)
					.optional()
					.describe('Filter notifications by data attributes (JSON string)'),
				contextKeys: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Context keys for filtering notifications'),
			})
			.refine(
				(body) => body.data === undefined || real(body.data),
				'data is a JSON object with a value for each key, such as {"orderId":"1001"}. Novu ignores empty ones, and the call would reach every notification.',
			),
	}),
	'inbox.archiveRead': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z
			.strictObject({
				tags: z
					.union([
						z.array(z.string()).min(1),
						z.strictObject({
							and: z
								.array(z.strictObject({ or: z.array(z.string()).min(1) }))
								.min(1),
						}),
					])
					.optional()
					.describe(
						'Workflow tags. A list matches any of them. {and:[{or:[...]},{or:[...]}]} asks for one from each group.',
					),
				data: z
					.string()
					.min(1)
					.optional()
					.describe('Filter notifications by data attributes (JSON string)'),
				contextKeys: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Context keys for filtering notifications'),
			})
			.refine(
				(body) => body.data === undefined || real(body.data),
				'data is a JSON object with a value for each key, such as {"orderId":"1001"}. Novu ignores empty ones, and the call would reach every notification.',
			),
	}),
	'inbox.remove': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		notificationId: segment.describe('The identifier of the notification'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe('Context keys for filtering'),
	}),
	'inbox.removeAll': z.strictObject({
		subscriberId: ownKey.describe('The identifier of the subscriber'),
		body: z
			.strictObject({
				tags: z
					.union([
						z.array(z.string()).min(1),
						z.strictObject({
							and: z
								.array(z.strictObject({ or: z.array(z.string()).min(1) }))
								.min(1),
						}),
					])
					.optional()
					.describe(
						'Workflow tags. A list matches any of them. {and:[{or:[...]},{or:[...]}]} asks for one from each group.',
					),
				data: z
					.string()
					.min(1)
					.optional()
					.describe('Filter notifications by data attributes (JSON string)'),
				contextKeys: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Context keys for filtering notifications'),
			})
			.refine(
				(body) => body.data === undefined || real(body.data),
				'data is a JSON object with a value for each key, such as {"orderId":"1001"}. Novu ignores empty ones, and the call would reach every notification.',
			),
	}),
	'messages.list': z.strictObject({
		channel: z
			.enum(['in_app', 'email', 'sms', 'chat', 'push', 'tool'])
			.optional(),
		subscriberId: identifier.optional(),
		transactionId: z.array(identifier).optional(),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Filter by exact context keys, order insensitive (format: "type:id")',
			),
		page: z.number().optional(),
		limit: z.number().optional().describe('Default 10.'),
	}),
	'messages.remove': z.strictObject({ messageId: segment }),
	'messages.removeByTransaction': z.strictObject({
		channel: z
			.enum(['in_app', 'email', 'sms', 'chat', 'push', 'tool'])
			.optional()
			.describe('The channel of the message to be deleted'),
		transactionId: ownKey,
	}),
	'topics.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.max(100)
			.optional()
			.describe('Limit the number of items to return (max 100). Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		key: z.string().optional().describe('Key of the topic to filter results.'),
		name: z
			.string()
			.optional()
			.describe('Name of the topic to filter results.'),
	}),
	'topics.get': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'topics.create': z.strictObject({
		body: z.strictObject({
			key: z
				.string()
				.min(1)
				.describe(
					'The unique key identifier for the topic. The key must contain only alphanumeric characters (a-z, A-Z, 0-9), hyphens (-), underscores (_), colons (:), or be a valid email address.',
				),
			name: z.string().optional().describe('The display name for the topic'),
			data: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					'Additional custom data associated with the topic. Flat key-value pairs of scalars (string, number, boolean, string[]). Maximum size: 64KB.',
				),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'topics.update': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
		body: z
			.strictObject({
				name: z.string().optional().describe('The display name for the topic'),
				data: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe(
						'Additional custom data associated with the topic. Flat key-value pairs of scalars (string, number, boolean, string[]). Maximum size: 64KB. Pass null to clear.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'topics.remove': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
	}),
	'topics.listSubscriptions': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.max(100)
			.optional()
			.describe('Limit the number of items to return (max 100). Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		subscriberId: identifier.optional().describe('Filter by subscriber ID'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Filter by exact context keys, order insensitive (format: "type:id")',
			),
	}),
	'topics.getSubscription': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
		identifier: segment.describe('The unique identifier of the subscription'),
	}),
	'topics.hasSubscriber': z.strictObject({
		externalSubscriberId: ownKey.describe('The external subscriber id'),
		topicKey: ownKey.describe('The topic key'),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'topics.subscribe': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
		body: z
			.strictObject({
				subscriberIds: z
					.array(z.string())
					.min(1)
					.max(100)
					.optional()
					.describe(
						'List of subscriber IDs to subscribe to the topic (max: 100). @deprecated Use the "subscriptions" property instead.',
					),
				subscriptions: z
					.array(z.union([z.string(), topicSubscriberIdentifierDtoInput]))
					.min(1)
					.max(100)
					.optional()
					.describe(
						'List of subscriptions to subscribe to the topic (max: 100). Can be either a string array of subscriber IDs or an array of objects with identifier and subscriberId',
					),
				name: z.string().optional().describe('The name of the topic'),
				context: z
					.record(
						z.string(),
						z.union([
							z.string(),
							z.strictObject({
								id: identifier,
								data: z
									.record(z.string(), z.json())
									.optional()
									.describe('Optional additional context data'),
							}),
						]),
					)
					.optional(),
				preferences: z
					.array(
						z.union([
							z.string(),
							workflowPreferenceRequestDtoInput,
							groupPreferenceFilterDtoInput,
						]),
					)
					.optional()
					.describe(
						'The preferences of the topic. Can be a simple workflow ID string, workflow preference object, or group filter object',
					),
			})
			.refine(
				(body) => Boolean(body.subscriptions || body.subscriberIds),
				'Give subscriptions: who to add.',
			),
	}),
	'topics.updateSubscription': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
		identifier: segment.describe('The unique identifier of the subscription'),
		body: z
			.strictObject({
				name: z.string().optional().describe('The name of the subscription'),
				preferences: z
					.array(
						z.union([
							z.string(),
							workflowPreferenceRequestDtoInput,
							groupPreferenceFilterDtoInput,
						]),
					)
					.optional()
					.describe(
						'The preferences of the topic. Can be a simple workflow ID string, workflow preference object, or group filter object',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'topics.unsubscribe': z.strictObject({
		topicKey: ownKey.describe('The key identifier of the topic'),
		body: z
			.strictObject({
				subscriberIds: z
					.array(z.string())
					.min(1)
					.max(100)
					.optional()
					.describe(
						'List of subscriber identifiers to unsubscribe from the topic (max: 100). @deprecated Use the "subscriptions" property instead.',
					),
				subscriptions: z
					.array(z.union([z.string(), deleteTopicSubscriberIdentifierDtoInput]))
					.min(1)
					.max(100)
					.optional()
					.describe(
						'List of subscriptions to unsubscribe from the topic (max: 100). Can be either a string array of subscriber IDs or an array of objects with identifier and/or subscriberId. If only subscriberId is provided, all subscriptions for that subscriber within the topic will be deleted.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workflows.list': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items to return per page. Default 50.'),
		offset: z
			.number()
			.min(0)
			.optional()
			.describe('Number of items to skip before starting to return results'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z
			.enum(['createdAt', 'updatedAt', 'name', 'lastTriggeredAt'])
			.optional()
			.describe('Field to sort the results by'),
		query: z.string().optional().describe('Search query to filter workflows'),
		tags: z.array(z.string()).optional().describe('Filter workflows by tags'),
		status: z
			.array(z.enum(['ACTIVE', 'INACTIVE', 'ERROR']))
			.optional()
			.describe('Filter workflows by status'),
	}),
	'workflows.get': z.strictObject({
		workflowId: segment,
		environmentId: identifier.optional(),
	}),
	'workflows.getStep': z.strictObject({ workflowId: segment, stepId: segment }),
	// Open JSON in controlValues, data, payload, steps, env: the API leaves the shape to the customer or does not document it.
	'workflows.previewStep': z.strictObject({
		workflowId: segment,
		stepId: segment,
		body: z.strictObject({
			controlValues: z
				.record(z.string(), z.json())
				.optional()
				.describe('Optional control values'),
			previewPayload: z
				.strictObject({
					subscriber: z
						.strictObject({
							_id: identifier
								.optional()
								.describe(
									'The internal ID generated by Novu for your subscriber. This ID does not match the `subscriberId` used in your queries. Refer to `subscriberId` for that identifier.',
								),
							firstName: z
								.string()
								.nullable()
								.optional()
								.describe('The first name of the subscriber.'),
							lastName: z
								.string()
								.nullable()
								.optional()
								.describe('The last name of the subscriber.'),
							email: z
								.string()
								.nullable()
								.optional()
								.describe('The email address of the subscriber.'),
							phone: z
								.string()
								.nullable()
								.optional()
								.describe('The phone number of the subscriber.'),
							avatar: z
								.string()
								.nullable()
								.optional()
								.describe("The URL of the subscriber's avatar image."),
							locale: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The locale setting of the subscriber, indicating their preferred language or region.',
								),
							channels: z
								.array(channelSettingsDtoInput)
								.optional()
								.describe(
									'An array of channel settings associated with the subscriber.',
								),
							topics: z
								.array(z.string())
								.optional()
								.describe(
									'An array of topics that the subscriber is subscribed to.',
								),
							isOnline: z
								.boolean()
								.nullable()
								.optional()
								.describe(
									'Indicates whether the subscriber is currently online.',
								),
							lastOnlineAt: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The timestamp indicating when the subscriber was last online, in ISO 8601 format.',
								),
							__v: z
								.number()
								.optional()
								.describe('The version of the subscriber document.'),
							data: z
								.record(z.string(), z.json())
								.nullable()
								.optional()
								.describe('Additional custom data for the subscriber'),
							timezone: z
								.string()
								.nullable()
								.optional()
								.describe('Timezone of the subscriber'),
						})
						.optional()
						.describe('Partial subscriber information'),
					actor: z
						.strictObject({
							_id: identifier
								.optional()
								.describe(
									'The internal ID generated by Novu for your subscriber. This ID does not match the `subscriberId` used in your queries. Refer to `subscriberId` for that identifier.',
								),
							firstName: z
								.string()
								.nullable()
								.optional()
								.describe('The first name of the subscriber.'),
							lastName: z
								.string()
								.nullable()
								.optional()
								.describe('The last name of the subscriber.'),
							email: z
								.string()
								.nullable()
								.optional()
								.describe('The email address of the subscriber.'),
							phone: z
								.string()
								.nullable()
								.optional()
								.describe('The phone number of the subscriber.'),
							avatar: z
								.string()
								.nullable()
								.optional()
								.describe("The URL of the subscriber's avatar image."),
							locale: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The locale setting of the subscriber, indicating their preferred language or region.',
								),
							channels: z
								.array(channelSettingsDtoInput)
								.optional()
								.describe(
									'An array of channel settings associated with the subscriber.',
								),
							topics: z
								.array(z.string())
								.optional()
								.describe(
									'An array of topics that the subscriber is subscribed to.',
								),
							isOnline: z
								.boolean()
								.nullable()
								.optional()
								.describe(
									'Indicates whether the subscriber is currently online.',
								),
							lastOnlineAt: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The timestamp indicating when the subscriber was last online, in ISO 8601 format.',
								),
							__v: z
								.number()
								.optional()
								.describe('The version of the subscriber document.'),
							data: z
								.record(z.string(), z.json())
								.nullable()
								.optional()
								.describe('Additional custom data for the subscriber'),
							timezone: z
								.string()
								.nullable()
								.optional()
								.describe('Timezone of the subscriber'),
						})
						.optional()
						.describe('Partial actor information'),
					payload: z
						.record(z.string(), z.json())
						.optional()
						.describe('Payload data'),
					steps: z
						.record(z.string(), z.json())
						.optional()
						.describe('Steps data'),
					context: z
						.record(
							z.string(),
							z.union([
								z.string(),
								z.strictObject({
									id: identifier,
									data: z
										.record(z.string(), z.json())
										.optional()
										.describe('Optional additional context data'),
								}),
							]),
						)
						.optional(),
					env: z
						.record(z.string(), z.json())
						.optional()
						.describe('Environment variables data'),
				})
				.optional()
				.describe('Optional payload for preview generation'),
		}),
	}),
	// Open JSON in payloadSchema, condition: the API leaves the shape to the customer or does not document it.
	'workflows.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('Name of the workflow'),
			description: z
				.string()
				.optional()
				.describe('Description of the workflow'),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tags associated with the workflow'),
			active: z.boolean().describe('Whether the workflow is active'),
			validatePayload: z
				.boolean()
				.optional()
				.describe('Enable or disable payload schema validation'),
			payloadSchema: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe('The payload JSON Schema for the workflow'),
			isTranslationEnabled: z
				.boolean()
				.optional()
				.describe('Enable or disable translations for this workflow'),
			agent: z
				.strictObject({
					identifier: z
						.string()
						.describe(
							"Public agent identifier used to route this workflow through an agent's connected channels.",
						),
					providers: z
						.record(
							z.string(),
							z.strictObject({ replyTo: z.string().optional() }),
						)
						.optional()
						.describe(
							'Optional per-provider overrides keyed by providerId (e.g. novu-email-agent). Today only Novu Email replyTo is supported.',
						),
				})
				.nullable()
				.optional()
				.describe(
					"Optional agent assignment used to route this workflow through an agent's connected channels. Pass null to clear.",
				),
			workflowId: identifier.describe('Unique identifier for the workflow'),
			steps: z
				.array(
					z.union([
						inAppStepUpsertDtoInput,
						emailStepUpsertDtoInput,
						smsStepUpsertDtoInput,
						pushStepUpsertDtoInput,
						chatStepUpsertDtoInput,
						delayStepUpsertDtoInput,
						digestStepUpsertDtoInput,
						throttleStepUpsertDtoInput,
						toolStepUpsertDtoInput,
						customStepUpsertDtoInput,
						httpRequestStepUpsertDtoInput,
					]),
				)
				.describe('Steps of the workflow'),
			__source: z
				.enum([
					'template_store',
					'editor',
					'notification_directory',
					'onboarding_digest_demo',
					'onboarding_in_app',
					'empty_state',
					'dropdown',
					'onboarding_get_started',
					'bridge',
					'dashboard',
					'ai',
				])
				.optional()
				.describe('Source of workflow creation'),
			preferences: z
				.strictObject({
					user: workflowPreferencesDtoInput
						.nullable()
						.optional()
						.describe('User workflow preferences'),
					workflow: z
						.strictObject({
							all: z
								.strictObject({
									enabled: z
										.boolean()
										.describe(
											'A flag specifying if notification delivery is enabled for the workflow. If true, notification delivery is enabled by default for all channels. This setting can be overridden by the channel preferences.',
										),
									readOnly: z
										.boolean()
										.describe(
											'A flag specifying if the preference is read-only. If true, the preference cannot be changed by the Subscriber.',
										),
									condition: z
										.record(z.string(), z.json())
										.optional()
										.describe(
											'JsonLogic condition controlling whether this preference applies',
										),
								})
								.describe(
									'A preference for the workflow. The values specified here will be used if no preference is specified for a channel.',
								),
							channels: z
								.record(z.string(), channelPreferenceDtoInput)
								.describe('Preferences for different communication channels'),
						})
						.nullable()
						.optional()
						.describe('Workflow-specific preferences'),
				})
				.optional()
				.describe('Workflow preferences'),
			severity: z
				.enum(['high', 'medium', 'low', 'none'])
				.optional()
				.describe('Severity of the workflow'),
		}),
	}),
	// Open JSON in payloadSchema: the API leaves the shape to the customer or does not document it.
	'workflows.update': z.strictObject({
		workflowId: segment,
		body: z
			.strictObject({
				active: z
					.boolean()
					.optional()
					.describe('Activate or deactivate the workflow'),
				payloadSchema: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe('The payload JSON Schema for the workflow'),
				validatePayload: z
					.boolean()
					.optional()
					.describe('Enable or disable payload schema validation'),
				isTranslationEnabled: z
					.boolean()
					.optional()
					.describe('Enable or disable translations for this workflow'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workflows.updateDetails': z.strictObject({
		workflowId: segment,
		body: z
			.strictObject({
				name: z.string().optional().describe('New name for the workflow'),
				description: z
					.string()
					.optional()
					.describe('Updated description of the workflow'),
				tags: z
					.array(z.string())
					.optional()
					.describe('Tags associated with the workflow'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workflows.replace': z.strictObject({
		workflowId: segment,
		body: z
			.looseObject({
				name: z.string(),
				steps: z.array(z.looseObject({ name: z.string(), type: z.string() })),
				active: z
					.boolean()
					.describe(
						'The value from workflows.get, unless you want to switch it.',
					),
				description: z.string().nullable().optional(),
				tags: z.array(z.string()).optional(),
				severity: z.string().optional(),
				validatePayload: z.boolean().optional(),
			})
			.describe(
				'The whole record from workflows.get, with your changes. Keep _id and stepId on the steps that stay.',
			),
	}),
	'workflows.sync': z.strictObject({
		workflowId: segment,
		body: z.strictObject({
			targetEnvironmentId: identifier.describe(
				'Target environment identifier to sync the workflow to',
			),
		}),
	}),
	'workflows.remove': z.strictObject({ workflowId: segment }),
	'layouts.list': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items to return per page. Default 50.'),
		offset: z
			.number()
			.min(0)
			.optional()
			.describe('Number of items to skip before starting to return results'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z
			.enum(['createdAt', 'updatedAt', 'name'])
			.optional()
			.describe('Field to sort the results by'),
		query: z.string().optional().describe('Search query to filter layouts'),
	}),
	'layouts.get': z.strictObject({ layoutId: segment }),
	'layouts.getUsage': z.strictObject({ layoutId: segment }),
	// Open JSON in controlValues, data: the API leaves the shape to the customer or does not document it.
	'layouts.preview': z.strictObject({
		layoutId: segment,
		body: z.strictObject({
			controlValues: z
				.record(z.string(), z.json())
				.optional()
				.describe('Optional control values for layout preview'),
			previewPayload: z
				.strictObject({
					subscriber: z
						.strictObject({
							_id: identifier
								.optional()
								.describe(
									'The internal ID generated by Novu for your subscriber. This ID does not match the `subscriberId` used in your queries. Refer to `subscriberId` for that identifier.',
								),
							firstName: z
								.string()
								.nullable()
								.optional()
								.describe('The first name of the subscriber.'),
							lastName: z
								.string()
								.nullable()
								.optional()
								.describe('The last name of the subscriber.'),
							email: z
								.string()
								.nullable()
								.optional()
								.describe('The email address of the subscriber.'),
							phone: z
								.string()
								.nullable()
								.optional()
								.describe('The phone number of the subscriber.'),
							avatar: z
								.string()
								.nullable()
								.optional()
								.describe("The URL of the subscriber's avatar image."),
							locale: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The locale setting of the subscriber, indicating their preferred language or region.',
								),
							channels: z
								.array(channelSettingsDtoInput)
								.optional()
								.describe(
									'An array of channel settings associated with the subscriber.',
								),
							topics: z
								.array(z.string())
								.optional()
								.describe(
									'An array of topics that the subscriber is subscribed to.',
								),
							isOnline: z
								.boolean()
								.nullable()
								.optional()
								.describe(
									'Indicates whether the subscriber is currently online.',
								),
							lastOnlineAt: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The timestamp indicating when the subscriber was last online, in ISO 8601 format.',
								),
							__v: z
								.number()
								.optional()
								.describe('The version of the subscriber document.'),
							data: z
								.record(z.string(), z.json())
								.nullable()
								.optional()
								.describe('Additional custom data for the subscriber'),
							timezone: z
								.string()
								.nullable()
								.optional()
								.describe('Timezone of the subscriber'),
						})
						.optional()
						.describe('Partial subscriber information'),
				})
				.optional()
				.describe('Optional payload for layout preview'),
		}),
	}),
	'layouts.create': z.strictObject({
		body: z.strictObject({
			layoutId: identifier.describe('Unique identifier for the layout'),
			name: z.string().describe('Name of the layout'),
			isTranslationEnabled: z
				.boolean()
				.optional()
				.describe('Enable or disable translations for this layout'),
			__source: z
				.enum(['dashboard'])
				.optional()
				.describe('Source of layout creation'),
		}),
	}),
	'layouts.duplicate': z.strictObject({
		layoutId: segment,
		body: z.strictObject({
			name: z.string().describe('Name of the layout'),
			layoutId: identifier
				.optional()
				.describe(
					'Identifier for the duplicated layout. When omitted, it is derived from the name.',
				),
			isTranslationEnabled: z
				.boolean()
				.optional()
				.describe('Enable or disable translations for this layout'),
		}),
	}),
	'layouts.replace': z.strictObject({
		layoutId: segment,
		body: z.strictObject({
			name: z.string().describe('Name of the layout'),
			isTranslationEnabled: z
				.boolean()
				.optional()
				.describe('Enable or disable translations for this layout'),
			controlValues: z
				.strictObject({
					email: z
						.strictObject({
							body: z.string().describe('Body of the layout.'),
							editorType: z
								.enum(['html', 'block'])
								.describe('Editor type of the layout.'),
						})
						.optional()
						.describe('Email layout controls'),
				})
				.nullable()
				.optional()
				.describe(
					'Control values for the layout. Omit to leave unchanged, or set to null to clear stored control values.',
				),
		}),
	}),
	'layouts.remove': z.strictObject({
		layoutId: segment.describe('The unique identifier of the layout'),
	}),
	'translations.getGroup': z.strictObject({
		resourceType: z.enum(['workflow', 'layout']).describe('Resource type'),
		resourceId: segment.describe('Resource ID'),
	}),
	'translations.get': z.strictObject({
		resourceType: z.enum(['workflow', 'layout']).describe('Resource type'),
		resourceId: segment.describe('Resource ID'),
		locale: segment.describe('Locale code'),
	}),
	'translations.export': z.strictObject({
		locale: z
			.string()
			.optional()
			.describe(
				'Locale to export. If not provided, exports organization default locale',
			),
	}),
	// Open JSON in content: the API leaves the shape to the customer or does not document it.
	'translations.save': z.strictObject({
		body: z.strictObject({
			resourceId: identifier.describe(
				'The resource ID to associate translation with. Accepts identifier or slug format',
			),
			resourceType: z
				.enum(['workflow', 'layout'])
				.describe('The resource type to associate translation with'),
			locale: z.string().describe('Locale code (e.g., en_US, es_ES)'),
			content: z
				.record(z.string(), z.json())
				.describe('Translation content as JSON object'),
		}),
	}),
	// Open JSON in masterJson: the API leaves the shape to the customer or does not document it.
	'translations.import': z.strictObject({
		body: z.strictObject({
			locale: z
				.string()
				.describe('The locale for which translations are being imported'),
			masterJson: z
				.record(z.string(), z.json())
				.describe(
					'Master JSON object containing all translations organized by workflow identifier',
				),
		}),
	}),
	'translations.remove': z.strictObject({
		resourceType: z.enum(['workflow', 'layout']).describe('Resource type'),
		resourceId: segment.describe('Resource ID'),
		locale: segment.describe('Locale code'),
	}),
	'translations.removeGroup': z.strictObject({
		resourceType: z.enum(['workflow', 'layout']).describe('Resource type'),
		resourceId: segment.describe('Resource ID'),
	}),
	'integrations.list': z.strictObject({}),
	'integrations.listActive': z.strictObject({}),
	// Open JSON in tlsOptions, rules: the API leaves the shape to the customer or does not document it.
	'integrations.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('The name of the integration'),
			identifier: z
				.string()
				.optional()
				.describe('The unique identifier for the integration'),
			_environmentId: identifier
				.optional()
				.describe('The ID of the associated environment'),
			providerId: identifier
				.optional()
				.describe('The provider ID for the integration'),
			channel: z
				.enum(['in_app', 'email', 'sms', 'chat', 'push', 'tool'])
				.optional()
				.describe(
					'The channel type for the integration. Not required for agent-kind integrations.',
				),
			kind: z
				.enum(['delivery', 'agent'])
				.optional()
				.describe(
					'Distinguishes delivery integrations from agent-runtime integrations. Defaults to "delivery". Agent integrations do not require a channel.',
				),
			credentials: z
				.strictObject({
					apiKey: z.string().optional(),
					user: z.string().optional(),
					secretKey: z.string().optional(),
					hmacSecretKeyEncoding: z
						.enum(['text', 'base64', 'hex'])
						.optional()
						.describe(
							'Email webhook: how `secretKey` is interpreted when signing webhook calls. `text` signs with the raw UTF-8 bytes; `base64`/`hex` decode it to binary first (e.g. for AWS KMS).',
						),
					authMethod: z
						.enum(['apiKey', 'smtp'])
						.optional()
						.describe(
							"Twilio: `apiKey` authenticates with `apiKey` (API Key SID) and `secretKey` (API Key Secret) on behalf of `accountSid`. When omitted, `token` (Auth Token) is used. Amazon SES: `smtp` sends through SES SMTP with `user` and `password` (SMTP credentials) at `host`, or at the region's SES SMTP endpoint. When omitted, `apiKey` and `secretKey` (IAM access key) are used.",
						),
					domain: z.string().optional(),
					password: z.string().optional(),
					host: z.string().optional(),
					port: z.string().optional(),
					secure: z.boolean().optional(),
					region: z.string().optional(),
					accountSid: z.string().optional(),
					messageProfileId: identifier.optional(),
					token: z.string().optional(),
					from: z.string().optional(),
					senderName: z.string().optional(),
					projectName: z.string().optional(),
					applicationId: identifier.optional(),
					clientId: identifier.optional(),
					requireTls: z.boolean().optional(),
					ignoreTls: z.boolean().optional(),
					tlsOptions: z.record(z.string(), z.json()).optional(),
					baseUrl: z.string().optional(),
					webhookUrl: z.string().optional(),
					redirectUrl: z.string().optional(),
					hmac: z.boolean().optional(),
					serviceAccount: z.string().optional(),
					ipPoolName: z.string().optional(),
					configurationSetName: z.string().optional(),
					apiKeyRequestHeader: z.string().optional(),
					secretKeyRequestHeader: z.string().optional(),
					idPath: z.string().optional(),
					datePath: z.string().optional(),
					apiToken: z.string().optional(),
					authenticateByToken: z.boolean().optional(),
					authenticationTokenKey: z.string().optional(),
					instanceId: identifier.optional(),
					alertUid: identifier.optional(),
					title: z.string().optional(),
					imageUrl: z.string().optional(),
					state: z.string().optional(),
					externalLink: z.string().optional(),
					channelId: identifier.optional(),
					phoneNumberIdentification: z.string().optional(),
					accessKey: z.string().optional(),
					appSid: z.string().optional(),
					senderId: identifier.optional(),
					tenantId: identifier.optional(),
					AppIOBaseUrl: z.string().optional(),
					signingSecret: z.string().optional(),
					outboundIntegrationId: identifier.optional(),
					outboundConnectedAt: z.string().optional(),
					whatsNextCompletedAt: z
						.string()
						.optional()
						.describe(
							"ISO timestamp marking Layer-2 What's next completion (Connected badge + guide hide). WhatsApp Business: stamped on post-connect Access Token rotation or manual confirm.",
						),
					useFromAddressOverride: z.boolean().optional(),
					fromAddressOverride: z.string().optional(),
					emailSlugPrefix: z
						.string()
						.optional()
						.describe(
							'Agent default shared inbox slug prefix used in `{emailSlugPrefix}-{agentId}@<shared-domain>`. Only meaningful on the NovuAgent email integration.',
						),
					externalEnvironmentId: identifier
						.optional()
						.describe(
							'Claude Managed Agents: ID of the Anthropic environment tied to this integration. Hydrated by the API at integration provisioning time.',
						),
					externalVaultId: identifier
						.optional()
						.describe(
							'Claude Managed Agents: ID of the Anthropic vault (`vlt_…`) tied to this integration. Hydrated by the API at integration provisioning time and used to push OAuth-completed MCP credentials to the per-vault credentials API.',
						),
					externalWorkspaceId: identifier
						.optional()
						.describe(
							"Claude Managed Agents: id of the Anthropic workspace used in console deep links. Defaults to `'default'` (the Default Workspace). Set this when the API key is scoped to a custom workspace (e.g. `wrkspc_…`).",
						),
				})
				.optional()
				.describe('The credentials for the integration'),
			active: z
				.boolean()
				.optional()
				.describe(
					'If the integration is active, the validation on the credentials field will run',
				),
			check: z
				.boolean()
				.optional()
				.describe('Flag to check the integration status'),
			conditions: z
				.array(stepFilterDtoInput)
				.optional()
				.describe(
					'Legacy StepFilter conditions. Ignored when `rules` is also set.',
				),
			rules: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					'JSONLogic used at send time to select this integration. Takes precedence over `conditions`.',
				),
			configurations: z
				.record(z.string(), z.string())
				.optional()
				.describe('Configurations for the integration'),
		}),
	}),
	// Open JSON in rules: the API leaves the shape to the customer or does not document it.
	'integrations.update': z.strictObject({
		integrationId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				identifier: z.string().optional(),
				_environmentId: identifier.optional(),
				active: z
					.boolean()
					.optional()
					.describe(
						'If the integration is active the validation on the credentials field will run',
					),
				credentials: credentialsDtoInput.optional(),
				check: z.boolean().optional(),
				conditions: z
					.array(stepFilterDtoInput)
					.optional()
					.describe(
						'Legacy StepFilter conditions. Ignored when `rules` is also set.',
					),
				rules: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe(
						'JSONLogic used at send time to select this integration. Takes precedence over `conditions`.',
					),
				configurations: z
					.record(z.string(), z.string())
					.optional()
					.describe('Configurations for the integration'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'integrations.setPrimary': z.strictObject({ integrationId: segment }),
	'integrations.autoConfigure': z.strictObject({ integrationId: segment }),
	'integrations.remove': z.strictObject({ integrationId: segment }),
	'environments.list': z.strictObject({}),
	'environments.listTags': z.strictObject({
		environmentId: segment.describe(
			'Environment internal ID (MongoDB ObjectId) or identifier',
		),
	}),
	'environments.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('Name of the environment to be created'),
			parentId: identifier
				.optional()
				.describe('MongoDB ObjectId of the parent environment (optional)'),
			color: z.string().describe('Hex color code for the environment'),
		}),
	}),
	'environments.update': z.strictObject({
		environmentId: segment.describe('The unique identifier of the environment'),
		body: z
			.strictObject({
				name: z.string().optional(),
				identifier: z.string().optional(),
				parentId: identifier.optional(),
				color: z.string().optional(),
				dns: inBoundParseDomainDtoInput.optional(),
				bridge: bridgeConfigurationDtoInput.optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'environments.remove': z.strictObject({
		environmentId: segment.describe('The unique identifier of the environment'),
	}),
	'environments.compare': z.strictObject({
		targetEnvironmentId: segment.describe(
			'Target environment ID (MongoDB ObjectId) to compare against',
		),
		body: z.strictObject({
			sourceEnvironmentId: identifier
				.optional()
				.describe(
					'Source environment ID. Only the Development environment is currently supported; defaults to Development if omitted.',
				),
		}),
	}),
	'environments.publish': z.strictObject({
		targetEnvironmentId: segment.describe(
			'Target environment ID (MongoDB ObjectId) to publish resources to',
		),
		body: z.strictObject({
			sourceEnvironmentId: identifier
				.optional()
				.describe(
					'Source environment ID. Only the Development environment is currently supported; defaults to Development if omitted.',
				),
			dryRun: z
				.boolean()
				.describe('Perform a dry run without making actual changes'),
			resources: z
				.array(resourceToPublishDtoInput)
				.min(1)
				.optional()
				.describe('Only these. Without it, everything is published.'),
		}),
	}),
	'variables.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe('Filter variables by key (case-insensitive partial match)'),
	}),
	'variables.get': z.strictObject({
		variableKey: segment.describe(
			'The unique key of the environment variable (e.g. BASE_URL)',
		),
	}),
	'variables.getUsage': z.strictObject({
		variableKey: segment.describe(
			'The unique key of the environment variable (e.g. BASE_URL)',
		),
	}),
	'variables.create': z.strictObject({
		body: z.strictObject({
			key: z
				.string()
				.describe(
					'Unique key for the variable. Must start with a letter and contain only letters, digits, and underscores.',
				),
			type: z.enum(['string']).optional().describe('The type of the variable'),
			isSecret: z
				.boolean()
				.optional()
				.describe(
					'Whether this variable is a secret (encrypted at rest, masked in responses)',
				),
			values: z.array(environmentVariableValueDtoInput).optional(),
		}),
	}),
	'variables.update': z.strictObject({
		variableKey: segment.describe(
			'The unique key of the environment variable (e.g. BASE_URL)',
		),
		body: z
			.strictObject({
				key: z
					.string()
					.optional()
					.describe(
						'Unique key for the variable. Must start with a letter and contain only letters, digits, and underscores.',
					),
				type: z
					.enum(['string'])
					.optional()
					.describe('The type of the variable'),
				isSecret: z.boolean().optional(),
				values: z.array(environmentVariableValueDtoInput).optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'variables.remove': z.strictObject({
		variableKey: segment.describe(
			'The unique key of the environment variable (e.g. BASE_URL)',
		),
	}),
	'contexts.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.optional()
			.describe('Limit the number of items to return. Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		type: z.string().optional().describe('Filter contexts by type'),
		id: identifier.optional().describe('Filter contexts by id'),
		search: z
			.string()
			.optional()
			.describe(
				'Search contexts by type or id (supports partial matching across both fields)',
			),
	}),
	'contexts.get': z.strictObject({
		id: ownKey.describe('Context ID'),
		type: segment.describe('Context type'),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'contexts.create': z.strictObject({
		body: z.strictObject({
			type: z
				.string()
				.min(1)
				.describe(
					'Context type (e.g., tenant, app, workspace). Must be lowercase alphanumeric with optional separators.',
				),
			id: identifier.describe(
				'Unique identifier for this context. Must be lowercase alphanumeric with optional separators.',
			),
			data: z
				.record(z.string(), z.json())
				.optional()
				.describe('Optional custom data to associate with this context.'),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'contexts.update': z.strictObject({
		id: ownKey.describe('Context ID'),
		type: segment.describe('Context type'),
		body: z.strictObject({
			data: z
				.record(z.string(), z.json())
				.describe(
					'Custom data to associate with this context. Replaces existing data.',
				),
		}),
	}),
	'contexts.remove': z.strictObject({
		id: ownKey.describe('Context ID'),
		type: segment.describe('Context type'),
	}),
	'connections.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.max(100)
			.optional()
			.describe('Limit the number of items to return (max 100). Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		subscriberId: identifier
			.optional()
			.describe('The subscriber ID to filter results by'),
		connectionMode: z
			.enum(['subscriber', 'shared'])
			.optional()
			.describe(
				"Filter by connection owner. `subscriber` returns only subscriber-owned connections (only that subscriber's when `subscriberId` is set). `shared` returns only shared (workspace-level) connections. When omitted, returns all connections, or only the subscriber's own when `subscriberId` is set.",
			),
		channel: z
			.enum(['in_app', 'email', 'sms', 'chat', 'push', 'tool'])
			.optional()
			.describe('Filter by channel type (email, sms, push, chat, etc.).'),
		providerId: z
			.enum([
				'anypost',
				'emailjs',
				'mailgun',
				'mailjet',
				'mandrill',
				'nodemailer',
				'postmark',
				'sendgrid',
				'sendinblue',
				'ses',
				'netcore',
				'infobip-email',
				'resend',
				'plunk',
				'mailersend',
				'mailtrap',
				'clickatell',
				'outlook365',
				'novu-email',
				'sparkpost',
				'email-webhook',
				'braze',
				'novu-email-agent',
				'agent-email-inbox',
				'nexmo',
				'plivo',
				'sms77',
				'sms-central',
				'sns',
				'telnyx',
				'twilio',
				'gupshup',
				'firetext',
				'infobip-sms',
				'burst-sms',
				'bulk-sms',
				'isend-sms',
				'forty-six-elks',
				'kannel',
				'maqsam',
				'termii',
				'africas-talking',
				'novu-sms',
				'sendchamp',
				'generic-sms',
				'clicksend',
				'bandwidth',
				'messagebird',
				'simpletexting',
				'azure-sms',
				'ring-central',
				'brevo-sms',
				'eazy-sms',
				'mobishastra',
				'afro-message',
				'unifonic',
				'smsmode',
				'imedia',
				'sinch',
				'isendpro-sms',
				'cm-telecom',
				'ruach-sms',
				'fcm',
				'apns',
				'expo',
				'one-signal',
				'pushpad',
				'push-webhook',
				'pusher-beams',
				'appio',
				'novu',
				'slack',
				'discord',
				'google-chat',
				'msteams',
				'webex-messaging',
				'mattermost',
				'ryver',
				'zulip',
				'grafana-on-call',
				'getstream',
				'rocket-chat',
				'whatsapp-business',
				'line',
				'chat-webhook',
				'novu-slack',
				'telegram',
				'sendblue',
				'photon-imessage',
				'novu-web-chat',
				'anthropic',
				'novu-anthropic',
				'anthropic-aws',
				'pagerduty',
				'opsgenie',
				'grafana',
				'tool-webhook',
			])
			.optional()
			.describe(
				'Filter by provider identifier (e.g., sendgrid, twilio, slack, etc.).',
			),
		integrationIdentifier: z
			.string()
			.optional()
			.describe('Filter by integration identifier.'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Filter by exact context keys, order insensitive (format: "type:id")',
			),
	}),
	'connections.get': z.strictObject({
		identifier: segment.describe(
			'The unique identifier of the channel connection',
		),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'connections.create': z.strictObject({
		body: z.strictObject({
			identifier: z
				.string()
				.optional()
				.describe(
					'The unique identifier for the channel connection. If not provided, one will be generated automatically.',
				),
			subscriberId: identifier
				.optional()
				.describe('The subscriber ID to link the channel connection to'),
			context: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.strictObject({
							id: identifier,
							data: z
								.record(z.string(), z.json())
								.optional()
								.describe('Optional additional context data'),
						}),
					]),
				)
				.optional(),
			connectionMode: z
				.enum(['subscriber', 'shared'])
				.optional()
				.describe(
					'Connection mode that determines how the channel connection is scoped. Use "subscriber" (default) to associate the connection with a specific subscriber. Use "shared" to associate the connection with a context instead of a subscriber — subscriberId will not be stored on the connection.',
				),
			integrationIdentifier: z
				.string()
				.describe(
					'The identifier of the integration to use for this channel connection.',
				),
			workspace: workspaceDtoInput,
			auth: authDtoInput,
		}),
	}),
	'connections.update': z.strictObject({
		identifier: segment.describe(
			'The unique identifier of the channel connection',
		),
		body: z.strictObject({ workspace: workspaceDtoInput, auth: authDtoInput }),
	}),
	'connections.remove': z.strictObject({
		identifier: segment.describe(
			'The unique identifier of the channel connection',
		),
	}),
	'channelEndpoints.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.max(100)
			.optional()
			.describe('Limit the number of items to return (max 100). Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		subscriberId: identifier
			.optional()
			.describe('The subscriber ID to filter results by'),
		contextKeys: z
			.array(z.string())
			.optional()
			.describe(
				'Filter by exact context keys, order insensitive (format: "type:id")',
			),
		channel: z
			.enum(['in_app', 'email', 'sms', 'chat', 'push', 'tool'])
			.optional()
			.describe('Channel type to filter results.'),
		providerId: z
			.enum([
				'anypost',
				'emailjs',
				'mailgun',
				'mailjet',
				'mandrill',
				'nodemailer',
				'postmark',
				'sendgrid',
				'sendinblue',
				'ses',
				'netcore',
				'infobip-email',
				'resend',
				'plunk',
				'mailersend',
				'mailtrap',
				'clickatell',
				'outlook365',
				'novu-email',
				'sparkpost',
				'email-webhook',
				'braze',
				'novu-email-agent',
				'agent-email-inbox',
				'nexmo',
				'plivo',
				'sms77',
				'sms-central',
				'sns',
				'telnyx',
				'twilio',
				'gupshup',
				'firetext',
				'infobip-sms',
				'burst-sms',
				'bulk-sms',
				'isend-sms',
				'forty-six-elks',
				'kannel',
				'maqsam',
				'termii',
				'africas-talking',
				'novu-sms',
				'sendchamp',
				'generic-sms',
				'clicksend',
				'bandwidth',
				'messagebird',
				'simpletexting',
				'azure-sms',
				'ring-central',
				'brevo-sms',
				'eazy-sms',
				'mobishastra',
				'afro-message',
				'unifonic',
				'smsmode',
				'imedia',
				'sinch',
				'isendpro-sms',
				'cm-telecom',
				'ruach-sms',
				'fcm',
				'apns',
				'expo',
				'one-signal',
				'pushpad',
				'push-webhook',
				'pusher-beams',
				'appio',
				'novu',
				'slack',
				'discord',
				'google-chat',
				'msteams',
				'webex-messaging',
				'mattermost',
				'ryver',
				'zulip',
				'grafana-on-call',
				'getstream',
				'rocket-chat',
				'whatsapp-business',
				'line',
				'chat-webhook',
				'novu-slack',
				'telegram',
				'sendblue',
				'photon-imessage',
				'novu-web-chat',
				'anthropic',
				'novu-anthropic',
				'anthropic-aws',
				'pagerduty',
				'opsgenie',
				'grafana',
				'tool-webhook',
			])
			.optional()
			.describe(
				'Filter by provider identifier (e.g., sendgrid, twilio, slack, etc.).',
			),
		integrationIdentifier: z
			.string()
			.optional()
			.describe('Integration identifier to filter results.'),
		connectionIdentifier: z
			.string()
			.optional()
			.describe('Connection identifier to filter results.'),
	}),
	'channelEndpoints.get': z.strictObject({
		identifier: segment.describe(
			'The unique identifier of the channel endpoint',
		),
	}),
	'channelEndpoints.create': z.strictObject({
		body: z.union([
			createSlackChannelEndpointDtoInput,
			createSlackUserEndpointDtoInput,
			createWebhookEndpointDtoInput,
			createPhoneEndpointDtoInput,
			createMsTeamsChannelEndpointDtoInput,
			createMsTeamsUserEndpointDtoInput,
			createTelegramChatEndpointDtoInput,
			createWebexRoomEndpointDtoInput,
			createWebexPersonEndpointDtoInput,
			createLineUserEndpointDtoInput,
			createPagerDutyServiceEndpointDtoInput,
			createOpsgenieIntegrationEndpointDtoInput,
			createGrafanaOnCallIntegrationEndpointDtoInput,
			createToolWebhookEndpointDtoInput,
		]),
	}),
	'channelEndpoints.update': z.strictObject({
		identifier: segment.describe(
			'The unique identifier of the channel endpoint',
		),
		body: z.strictObject({
			endpoint: z
				.union([
					slackChannelEndpointDtoInput,
					slackUserEndpointDtoInput,
					webhookEndpointDtoInput,
					phoneEndpointDtoInput,
					msTeamsChannelEndpointDtoInput,
					msTeamsUserEndpointDtoInput,
					telegramChatEndpointDtoInput,
					webexPersonEndpointDtoInput,
					webexRoomEndpointDtoInput,
					lineUserEndpointDtoInput,
					pagerDutyServiceEndpointDtoInput,
					opsgenieIntegrationEndpointDtoInput,
					grafanaOnCallIntegrationEndpointDtoInput,
					toolWebhookEndpointDtoInput,
				])
				.describe(
					'Updated endpoint data. The structure must match the existing channel endpoint type.',
				),
		}),
	}),
	'channelEndpoints.remove': z.strictObject({
		identifier: segment.describe(
			'The unique identifier of the channel endpoint',
		),
	}),
	'domains.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.optional()
			.describe('Limit the number of items to return. Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		name: z.string().optional().describe('Domain name to filter results by.'),
	}),
	'domains.get': z.strictObject({ domain: segment }),
	'domains.checkAutoConfigure': z.strictObject({ domain: segment }),
	'domains.diagnose': z.strictObject({ domain: segment }),
	'domains.verify': z.strictObject({ domain: segment }),
	'domains.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The domain name (e.g. "recent.dev")'),
			data: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Optional string key-value metadata (max 10 keys, 500 characters total for keys+values).',
				),
		}),
	}),
	'domains.update': z.strictObject({
		domain: segment,
		body: z
			.strictObject({
				data: z
					.record(z.string(), z.string())
					.optional()
					.describe(
						'Replaces domain metadata when provided (max 10 keys, 500 characters total for keys+values).',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'domains.remove': z.strictObject({ domain: segment }),
	'domainRoutes.list': z.strictObject({
		domain: segment,
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.optional()
			.describe('Limit the number of items to return. Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		agentId: identifier
			.optional()
			.describe('Agent identifier to filter routes by.'),
	}),
	'domainRoutes.get': z.strictObject({ domain: segment, address: segment }),
	'domainRoutes.create': z.strictObject({
		domain: segment,
		body: z.strictObject({
			address: z
				.string()
				.describe('Inbox address local part (e.g. "support", "*")'),
			agentId: identifier
				.optional()
				.describe(
					'Agent identifier; required when type is agent, unused for webhook',
				),
			type: z.enum(['agent', 'webhook']),
			data: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Optional string key-value metadata (max 10 keys, 500 characters total for keys+values).',
				),
		}),
	}),
	'domainRoutes.update': z.strictObject({
		domain: segment,
		address: segment,
		body: z
			.strictObject({
				agentId: identifier
					.optional()
					.describe(
						'Agent identifier; required when type is agent, ignored when type is webhook.',
					),
				type: z.enum(['agent', 'webhook']).optional(),
				data: z
					.record(z.string(), z.string())
					.optional()
					.describe(
						'Replaces route metadata when provided (max 10 keys, 500 characters total for keys+values).',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'domainRoutes.remove': z.strictObject({ domain: segment, address: segment }),
	'domainRoutes.test': z.strictObject({
		domain: segment,
		address: segment,
		body: z.strictObject({
			from: testDomainRouteFromDtoInput,
			subject: z.string(),
			text: z.string().optional(),
			html: z.string().optional(),
			dryRun: z
				.boolean()
				.describe(
					'When true, returns the payload that would be delivered without invoking outbound webhooks or the agent HTTP endpoint.',
				),
		}),
	}),
	'agents.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.optional()
			.describe('Limit the number of items to return. Default 10.'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		identifier: z
			.string()
			.optional()
			.describe(
				'Filter agents by partial, case-insensitive match on identifier.',
			),
	}),
	'agents.get': z.strictObject({ identifier: segment }),
	'agents.create': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.describe(
					'Required when not adopting an existing managed agent (i.e. when managedRuntime.externalAgentId is absent). Optional in adopt mode where the name is resolved from the provider.',
				),
			identifier: z
				.string()
				.describe(
					'Required when not adopting an existing managed agent. Auto-generated from the provider agent name when omitted in adopt mode.',
				),
			description: z.string().optional(),
			active: z.boolean().optional(),
			runtime: z.enum(['self-hosted', 'managed']).optional(),
			managedRuntime: managedRuntimeDtoInput.optional(),
		}),
	}),
	'agents.update': z.strictObject({
		identifier: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				active: z.boolean().optional(),
				behavior: agentBehaviorDtoInput.optional(),
				bridgeUrl: z
					.string()
					.optional()
					.describe('Production bridge URL for this agent'),
				devBridgeUrl: z
					.string()
					.optional()
					.describe('Development bridge URL (set by npx novu dev)'),
				devBridgeActive: z
					.boolean()
					.optional()
					.describe('Whether the dev bridge override is active'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'agents.remove': z.strictObject({
		identifier: segment,
		deleteFromProvider: z
			.boolean()
			.describe('true also archives the agent at the AI provider.'),
	}),
	'agents.listIntegrations': z.strictObject({
		identifier: segment,
		after: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the starting point after which to fetch results.',
			),
		before: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination indicating the ending point before which to fetch results.',
			),
		limit: z
			.number()
			.optional()
			.describe('Limit the number of items to return'),
		orderDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Direction of sorting'),
		orderBy: z.string().optional().describe('Field to order by'),
		includeCursor: z
			.boolean()
			.optional()
			.describe('Include cursor item in response'),
		integrationIdentifier: z
			.string()
			.optional()
			.describe(
				'Return only links for this integration identifier (not the internal document _id).',
			),
	}),
	'agents.addIntegration': z.strictObject({
		identifier: segment,
		body: z.strictObject({
			integrationIdentifier: z
				.string()
				.optional()
				.describe(
					'The integration identifier (same as in the integration store), not the internal document _id.',
				),
			providerId: identifier
				.optional()
				.describe(
					'Provider ID to auto-create a dedicated integration (e.g. novu-agent-email). When set, the server creates the integration if one does not already exist for this agent.',
				),
		}),
	}),
	'agents.updateIntegration': z.strictObject({
		identifier: segment,
		agentIntegrationId: segment,
		body: z
			.strictObject({
				integrationIdentifier: z
					.string()
					.optional()
					.describe(
						'The integration identifier this link should point to (not the internal document _id).',
					),
				platformEvents: z
					.strictObject({
						forward: z
							.array(z.string())
							.describe(
								'Platform-native event types forwarded to the agent bridge as `onPlatformEvent` (e.g. Slack `link_shared`), or `["*"]` for every event Novu does not handle. An empty list forwards nothing.',
							),
					})
					.optional()
					.describe(
						'Platform events Novu does not handle that are forwarded to the agent bridge. Available for agents connected through your own app.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'agents.removeIntegration': z.strictObject({
		identifier: segment,
		agentIntegrationId: segment,
	}),
	// Open JSON in query, body: the API leaves the shape to the customer or does not document it.
	'agents.callPlatform': z.strictObject({
		identifier: segment.describe('Agent identifier.'),
		integrationIdentifier: segment.describe('Integration identifier.'),
		body: z.strictObject({
			method: z
				.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
				.describe('HTTP method sent to the platform.'),
			path: z
				.string()
				.describe(
					"Path relative to the platform's API root, e.g. `/chat.unfurl` on Slack. Novu sets the host.",
				),
			query: z
				.record(z.string(), z.json())
				.optional()
				.describe('Query parameters (string values).'),
			body: z
				.record(z.string(), z.json())
				.optional()
				.describe('Request body, sent to the platform as JSON.'),
			workspaceId: identifier
				.optional()
				.describe(
					'The workspace to act in (Slack `team_id`). Needed when the app is installed in several workspaces; otherwise the first installed workspace is used.',
				),
		}),
	}),
};
export const novuEndpointOutputSchemas = {
	'events.trigger': z.looseObject({
		data: triggerEventResponseDtoRecord.nullish(),
	}),
	'events.triggerMany': z.looseObject({
		data: z.array(triggerEventResponseDtoRecord),
	}),
	'events.broadcast': z.looseObject({
		data: triggerEventResponseDtoRecord.nullish(),
	}),
	'events.cancel': z.looseObject({ data: z.boolean().nullish() }),
	'activity.list': z.looseObject({
		hasMore: z.boolean().nullish(),
		data: z.array(activityNotificationResponseDtoRecord),
		pageSize: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
	}),
	'activity.get': z.looseObject({
		data: activityNotificationResponseDtoRecord.nullish(),
	}),
	'requestLogs.list': z.looseObject({
		data: z.array(requestLogResponseDtoRecord),
		total: z.union([z.number(), z.string()]).nullish(),
		pageSize: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
	}),
	'requestLogs.get': z.looseObject({
		data: getRequestResponseDtoRecord.nullish(),
	}),
	'subscribers.list': z.looseObject({
		data: z.array(subscriberResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'subscribers.get': z.looseObject({
		data: subscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.create': z.looseObject({
		data: subscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.createMany': z.looseObject({
		data: bulkCreateSubscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.update': z.looseObject({
		data: subscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.remove': z.looseObject({
		data: removeSubscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.replaceCredentials': z.looseObject({
		data: subscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.addCredentials': z.looseObject({
		data: subscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.removeCredentials': z.null(),
	'subscribers.setOnline': z.looseObject({
		data: subscriberResponseDtoRecord.nullish(),
	}),
	'subscribers.createToken': z.looseObject({
		data: createSubscriberTokenResponseDtoRecord.nullish(),
	}),
	'preferences.get': z.looseObject({
		data: getSubscriberPreferencesDtoRecord.nullish(),
	}),
	'preferences.update': z.looseObject({
		data: getSubscriberPreferencesDtoRecord.nullish(),
	}),
	'preferences.updateMany': z.looseObject({
		data: z.array(getPreferencesResponseDtoRecord),
	}),
	'subscribers.listTopics': z.looseObject({
		data: z.array(topicSubscriptionResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	// Open JSON in filter: the API leaves the shape to the customer or does not document it.
	'inbox.list': z.looseObject({
		data: z.array(inboxNotificationDtoRecord),
		hasMore: z.boolean().nullish(),
		filter: z.record(z.string(), z.json()).nullish(),
	}),
	'inbox.count': z.looseObject({
		data: z.array(getSubscriberNotificationsCountResponseDtoRecord),
	}),
	'inbox.markRead': z.looseObject({
		data: inboxNotificationDtoRecord.nullish(),
	}),
	'inbox.markUnread': z.looseObject({
		data: inboxNotificationDtoRecord.nullish(),
	}),
	'inbox.archive': z.looseObject({
		data: inboxNotificationDtoRecord.nullish(),
	}),
	'inbox.unarchive': z.looseObject({
		data: inboxNotificationDtoRecord.nullish(),
	}),
	'inbox.snooze': z.looseObject({ data: inboxNotificationDtoRecord.nullish() }),
	'inbox.unsnooze': z.looseObject({
		data: inboxNotificationDtoRecord.nullish(),
	}),
	'inbox.completeAction': z.looseObject({
		data: inboxNotificationDtoRecord.nullish(),
	}),
	'inbox.revertAction': z.looseObject({
		data: inboxNotificationDtoRecord.nullish(),
	}),
	'inbox.markSeen': z.null(),
	'inbox.markAllRead': z.null(),
	'inbox.archiveAll': z.null(),
	'inbox.archiveRead': z.null(),
	'inbox.remove': z.null(),
	'inbox.removeAll': z.null(),
	'messages.list': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		hasMore: z.boolean().nullish(),
		data: z.array(messageResponseDtoRecord),
		pageSize: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
	}),
	'messages.remove': z.looseObject({
		data: deleteMessageResponseDtoRecord.nullish(),
	}),
	'messages.removeByTransaction': z.null(),
	'topics.list': z.looseObject({
		data: z.array(topicResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'topics.get': z.looseObject({ data: topicResponseDtoRecord.nullish() }),
	'topics.create': z.looseObject({ data: topicResponseDtoRecord.nullish() }),
	'topics.update': z.looseObject({ data: topicResponseDtoRecord.nullish() }),
	'topics.remove': z.looseObject({
		data: deleteTopicResponseDtoRecord.nullish(),
	}),
	'topics.listSubscriptions': z.looseObject({
		data: z.array(topicSubscriptionResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'topics.getSubscription': z
		.looseObject({ data: subscriptionDetailsResponseDtoRecord.nullish() })
		.nullable(),
	'topics.hasSubscriber': z.looseObject({
		data: topicSubscriberDtoRecord.nullish(),
	}),
	'topics.subscribe': z.looseObject({
		data: z.array(subscriptionResponseDtoRecord),
		meta: z
			.looseObject({
				totalCount: z.union([z.number(), z.string()]).nullish(),
				successful: z.union([z.number(), z.string()]).nullish(),
				failed: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		errors: z.array(subscriptionErrorDtoRecord).nullish(),
	}),
	'topics.updateSubscription': z.looseObject({
		data: subscriptionResponseDtoRecord.nullish(),
	}),
	'topics.unsubscribe': z.looseObject({
		data: z.array(subscriptionDtoRecord),
		meta: z
			.looseObject({
				totalCount: z.union([z.number(), z.string()]).nullish(),
				successful: z.union([z.number(), z.string()]).nullish(),
				failed: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		errors: z.array(subscriptionsDeleteErrorDtoRecord).nullish(),
	}),
	'workflows.list': z.looseObject({
		data: listWorkflowResponseRecord.nullish(),
	}),
	'workflows.get': z.looseObject({ data: workflowResponseDtoRecord.nullish() }),
	'workflows.getStep': z.looseObject({ data: stepResponseDtoRecord.nullish() }),
	'workflows.previewStep': z.looseObject({
		data: generatePreviewResponseDtoRecord.nullish(),
	}),
	'workflows.create': z.looseObject({
		data: workflowResponseDtoRecord.nullish(),
	}),
	'workflows.update': z.looseObject({
		data: workflowResponseDtoRecord.nullish(),
	}),
	'workflows.updateDetails': z.looseObject({
		data: workflowResponseDtoRecord.nullish(),
	}),
	'workflows.replace': z.looseObject({
		data: workflowResponseDtoRecord.nullish(),
	}),
	'workflows.sync': z.looseObject({
		data: workflowResponseDtoRecord.nullish(),
	}),
	'workflows.remove': z.null(),
	'layouts.list': z.looseObject({
		data: listLayoutResponseDtoRecord.nullish(),
	}),
	'layouts.get': z.looseObject({ data: layoutResponseDtoRecord.nullish() }),
	'layouts.getUsage': z.looseObject({
		data: getLayoutUsageResponseDtoRecord.nullish(),
	}),
	'layouts.preview': z.looseObject({
		data: generateLayoutPreviewResponseDtoRecord.nullish(),
	}),
	'layouts.create': z.looseObject({ data: layoutResponseDtoRecord.nullish() }),
	'layouts.duplicate': z.looseObject({
		data: layoutResponseDtoRecord.nullish(),
	}),
	'layouts.replace': z.looseObject({ data: layoutResponseDtoRecord.nullish() }),
	'layouts.remove': z.null(),
	'translations.getGroup': z.looseObject({
		data: translationGroupDtoRecord.nullish(),
	}),
	'translations.get': z.looseObject({
		data: translationResponseDtoRecord.nullish(),
	}),
	'translations.export': z.looseObject({
		data: getMasterJsonResponseDtoRecord.nullish(),
	}),
	'translations.save': z.looseObject({
		data: translationResponseDtoRecord.nullish(),
	}),
	'translations.import': z.looseObject({
		data: importMasterJsonResponseDtoRecord.nullish(),
	}),
	'translations.remove': z.null(),
	'translations.removeGroup': z.null(),
	'integrations.list': z.looseObject({
		data: z.array(integrationResponseDtoRecord),
	}),
	'integrations.listActive': z.looseObject({
		data: z.array(integrationResponseDtoRecord),
	}),
	'integrations.create': z.looseObject({
		data: integrationResponseDtoRecord.nullish(),
	}),
	'integrations.update': z.looseObject({
		data: integrationResponseDtoRecord.nullish(),
	}),
	'integrations.setPrimary': z.looseObject({
		data: integrationResponseDtoRecord.nullish(),
	}),
	'integrations.autoConfigure': z.looseObject({
		data: autoConfigureIntegrationResponseDtoRecord.nullish(),
	}),
	'integrations.remove': z.looseObject({
		data: z.array(integrationResponseDtoRecord),
	}),
	'environments.list': z.looseObject({
		data: z.array(environmentResponseDtoRecord),
	}),
	'environments.listTags': z.looseObject({
		data: z.array(getEnvironmentTagsDtoRecord),
	}),
	'environments.create': z.looseObject({
		data: environmentResponseDtoRecord.nullish(),
	}),
	'environments.update': z.looseObject({
		data: environmentResponseDtoRecord.nullish(),
	}),
	'environments.remove': z.null(),
	'environments.compare': z.looseObject({
		data: diffEnvironmentResponseDtoRecord.nullish(),
	}),
	'environments.publish': z.looseObject({
		data: publishEnvironmentResponseDtoRecord.nullish(),
	}),
	'variables.list': z.looseObject({
		data: z.array(environmentVariableResponseDtoRecord),
	}),
	'variables.get': z.looseObject({
		data: environmentVariableResponseDtoRecord.nullish(),
	}),
	'variables.getUsage': z.looseObject({
		data: getEnvironmentVariableUsageResponseDtoRecord.nullish(),
	}),
	'variables.create': z.looseObject({
		data: environmentVariableResponseDtoRecord.nullish(),
	}),
	'variables.update': z.looseObject({
		data: environmentVariableResponseDtoRecord.nullish(),
	}),
	'variables.remove': z.null(),
	'contexts.list': z.looseObject({
		data: z.array(getContextResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'contexts.get': z.looseObject({
		data: getContextResponseDtoRecord.nullish(),
	}),
	'contexts.create': z.looseObject({
		data: getContextResponseDtoRecord.nullish(),
	}),
	'contexts.update': z.looseObject({
		data: getContextResponseDtoRecord.nullish(),
	}),
	'contexts.remove': z.null(),
	'connections.list': z.looseObject({
		data: z.array(getChannelConnectionResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'connections.get': z.looseObject({
		data: getChannelConnectionResponseDtoRecord.nullish(),
	}),
	'connections.create': z.looseObject({
		data: getChannelConnectionResponseDtoRecord.nullish(),
	}),
	'connections.update': z.looseObject({
		data: getChannelConnectionResponseDtoRecord.nullish(),
	}),
	'connections.remove': z.null(),
	'channelEndpoints.list': z.looseObject({
		data: z.array(getChannelEndpointResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'channelEndpoints.get': z.looseObject({
		data: getChannelEndpointResponseDtoRecord.nullish(),
	}),
	'channelEndpoints.create': z.looseObject({
		data: getChannelEndpointResponseDtoRecord.nullish(),
	}),
	'channelEndpoints.update': z.looseObject({
		data: getChannelEndpointResponseDtoRecord.nullish(),
	}),
	'channelEndpoints.remove': z.null(),
	'domains.list': z.looseObject({
		data: z.array(domainResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'domains.get': z.looseObject({ data: domainResponseDtoRecord.nullish() }),
	'domains.checkAutoConfigure': z.looseObject({
		data: domainConnectStatusResponseDtoRecord.nullish(),
	}),
	'domains.diagnose': z.looseObject({
		data: diagnoseDomainResponseDtoRecord.nullish(),
	}),
	'domains.verify': z.looseObject({ data: domainResponseDtoRecord.nullish() }),
	'domains.create': z.looseObject({ data: domainResponseDtoRecord.nullish() }),
	'domains.update': z.looseObject({ data: domainResponseDtoRecord.nullish() }),
	'domains.remove': z.null(),
	'domainRoutes.list': z.looseObject({
		data: z.array(domainRouteResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
	}),
	'domainRoutes.get': z.looseObject({
		data: domainRouteResponseDtoRecord.nullish(),
	}),
	'domainRoutes.create': z.looseObject({
		data: domainRouteResponseDtoRecord.nullish(),
	}),
	'domainRoutes.update': z.looseObject({
		data: domainRouteResponseDtoRecord.nullish(),
	}),
	'domainRoutes.remove': z.null(),
	'domainRoutes.test': z.looseObject({
		data: testDomainRouteResponseDtoRecord.nullish(),
	}),
	'agents.list': z.looseObject({
		data: z.array(agentResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
		planUsage: z
			.looseObject({
				used: z.union([z.number(), z.string()]).nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
				totalCreated: z.union([z.number(), z.string()]).nullish(),
				creationLimit: z.union([z.number(), z.string()]).nullish(),
				limitSource: z.string().nullish(),
			})
			.nullish(),
	}),
	'agents.get': z.looseObject({ data: agentResponseDtoRecord.nullish() }),
	'agents.create': z.looseObject({ data: agentResponseDtoRecord.nullish() }),
	'agents.update': z.looseObject({ data: agentResponseDtoRecord.nullish() }),
	'agents.remove': z.null(),
	'agents.listIntegrations': z.looseObject({
		data: z.array(agentIntegrationResponseDtoRecord),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		totalCountCapped: z.boolean().nullish(),
		planUsage: z
			.looseObject({
				used: z.union([z.number(), z.string()]).nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'agents.addIntegration': z.looseObject({
		data: agentIntegrationResponseDtoRecord.nullish(),
	}),
	'agents.updateIntegration': z.looseObject({
		data: agentIntegrationResponseDtoRecord.nullish(),
	}),
	'agents.removeIntegration': z.null(),
	'agents.callPlatform': z.looseObject({
		data: platformApiProxyResponseDtoRecord.nullish(),
	}),
};
