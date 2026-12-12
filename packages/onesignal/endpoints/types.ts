import { z } from 'zod';

const appId = z.string().min(1).describe('OneSignal app id');
const textMap = z.record(z.string(), z.string());
const englishTextMap = z.object({ en: z.string().min(1) }).catchall(z.string());

export const CreateNotificationInput = z.object({
	app_id: appId,
	contents: textMap.optional(),
	headings: textMap.optional(),
	included_segments: z.array(z.string().min(1)).optional(),
	include_aliases: z.record(z.string(), z.array(z.string())).optional(),
	target_channel: z.string().min(1).optional(),
	template_id: z.string().min(1).optional(),
	name: z.string().min(1).optional(),
});

export const NotificationOutput = z.object({
	id: z.string().optional(),
	recipients: z.number().optional(),
});

export const ListNotificationsInput = z.object({
	app_id: appId,
	limit: z.number().int().positive().max(50).optional(),
	offset: z.number().int().nonnegative().optional(),
	kind: z.number().int().optional(),
});

export const NotificationListOutput = z.object({
	total_count: z.number().optional(),
	notifications: z.array(
		z.object({
			id: z.string().optional(),
			successful: z.number().optional(),
			failed: z.number().optional(),
			queued_at: z.number().optional(),
		}),
	),
});

export const CreateTemplateInput = z.object({
	app_id: appId,
	name: z.string().min(1),
	contents: textMap.optional(),
});

export const TemplateOutput = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});

export const CreateUserInput = z.object({
	app_id: appId,
	identity: textMap.optional(),
	properties: z
		.object({
			language: z.string().optional(),
			country: z.string().optional(),
			timezone_id: z.string().optional(),
			tags: textMap.optional(),
		})
		.optional(),
	subscriptions: z
		.array(
			z.object({
				type: z.string().min(1),
				token: z.string().min(1).optional(),
				enabled: z.boolean().optional(),
			}),
		)
		.optional(),
});

export const UserOutput = z.object({
	identity: textMap,
});

export const DeleteAliasInput = z.object({
	app_id: appId,
	alias_label: z.string().min(1),
	alias_id: z.string().min(1),
	alias_label_to_delete: z.string().min(1),
});

export const SuccessOutput = z.object({
	success: z.boolean().optional(),
});

export const IdentityInput = z.object({
	app_id: appId,
	alias_label: z.string().min(1),
	alias_id: z.string().min(1),
});

export const IdentityOutput = z.object({
	identity: textMap,
});

export const EligibleMessagesInput = z.object({
	app_id: appId,
	subscription_id: z.string().min(1),
});

export const EligibleMessagesOutput = z.object({
	count: z.number(),
});

export const DeviceInput = z.object({
	app_id: appId,
	player_id: z.string().min(1),
});

export const DeviceOutput = z.object({
	id: z.string().optional(),
	device_type: z.number().optional(),
	invalid_identifier: z.boolean().optional(),
});

export const ListDevicesInput = z.object({
	app_id: appId,
	limit: z.number().int().positive().max(300).optional(),
	offset: z.number().int().nonnegative().optional(),
});

export const DeviceListOutput = z.object({
	total_count: z.number().optional(),
	players: z.array(DeviceOutput),
});

export const UpdateDeviceInput = z.object({
	app_id: appId,
	player_id: z.string().min(1),
	language: z.string().optional(),
	timezone: z.number().int().optional(),
	tags: textMap.optional(),
	external_user_id: z.string().optional(),
	notification_types: z.number().int().optional(),
});

export const UpdateSubscriptionInput = z.object({
	app_id: appId,
	subscription_id: z.string().min(1),
	type: z
		.string()
		.min(1)
		.optional()
		.describe('Subscription type, e.g. Email, SMS or iOSPush'),
	token: z
		.string()
		.min(1)
		.optional()
		.describe('Push token, email address or phone number of the subscription'),
	enabled: z.boolean().optional().describe('false marks it unsubscribed'),
});

export const SubscriptionOutput = z.object({
	id: z.string().optional(),
});

export const AppInput = z.object({
	app_id: appId,
});

export const AppOutput = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	players: z.number().optional(),
});

export const ListSegmentsInput = z.object({
	app_id: appId,
	limit: z.number().int().positive().optional(),
	offset: z.number().int().nonnegative().optional(),
});

export const SegmentListOutput = z.object({
	total_count: z.number().optional(),
	segments: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});

export const StartActivityInput = z.object({
	app_id: appId,
	activity_type: z.string().min(1),
	activity_id: z.string().min(1),
	name: z.string().min(1).max(128),
	contents: englishTextMap.describe('Push body; `en` is required'),
	headings: englishTextMap.describe('Push title; `en` is required'),
	event_attributes: z
		.record(z.string(), z.unknown())
		.describe('Static data that initializes the activity'),
	event_updates: z
		.record(z.string(), z.unknown())
		.describe('Dynamic data the activity displays'),
	include_subscription_ids: z.array(z.string().min(1)).optional(),
});

export const ActivityOutput = z.object({
	id: z.string().optional(),
});

export const EndpointInputSchemas = {
	'notifications.create': CreateNotificationInput,
	'notifications.list': ListNotificationsInput,
	'templates.create': CreateTemplateInput,
	'users.create': CreateUserInput,
	'aliases.delete': DeleteAliasInput,
	'identity.get': IdentityInput,
	'messages.eligible': EligibleMessagesInput,
	'devices.get': DeviceInput,
	'devices.list': ListDevicesInput,
	'devices.update': UpdateDeviceInput,
	'devices.delete': DeviceInput,
	'subscriptions.update': UpdateSubscriptionInput,
	'apps.get': AppInput,
	'segments.list': ListSegmentsInput,
	'activities.start': StartActivityInput,
};

export const EndpointOutputSchemas = {
	'notifications.create': NotificationOutput,
	'notifications.list': NotificationListOutput,
	'templates.create': TemplateOutput,
	'users.create': UserOutput,
	'aliases.delete': SuccessOutput,
	'identity.get': IdentityOutput,
	'messages.eligible': EligibleMessagesOutput,
	'devices.get': DeviceOutput,
	'devices.list': DeviceListOutput,
	'devices.update': SuccessOutput,
	'devices.delete': SuccessOutput,
	'subscriptions.update': SubscriptionOutput,
	'apps.get': AppOutput,
	'segments.list': SegmentListOutput,
	'activities.start': ActivityOutput,
};
