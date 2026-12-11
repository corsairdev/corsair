import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { OnesignalContext } from '..';
import {
	aliasPathValue,
	defined,
	onesignalRequest,
	pathId,
	projectActivity,
	projectApp,
	projectDevice,
	projectDeviceList,
	projectIdentity,
	projectMessages,
	projectNotification,
	projectNotificationList,
	projectSegments,
	projectSubscription,
	projectSuccess,
	projectTemplate,
	projectUser,
} from '../client';
import {
	ActivityOutput,
	AppInput,
	AppOutput,
	CreateNotificationInput,
	CreateTemplateInput,
	CreateUserInput,
	DeleteAliasInput,
	DeviceInput,
	DeviceListOutput,
	DeviceOutput,
	EligibleMessagesInput,
	EligibleMessagesOutput,
	IdentityInput,
	IdentityOutput,
	ListDevicesInput,
	ListNotificationsInput,
	ListSegmentsInput,
	NotificationListOutput,
	NotificationOutput,
	SegmentListOutput,
	StartActivityInput,
	SubscriptionOutput,
	SuccessOutput,
	TemplateOutput,
	UpdateDeviceInput,
	UpdateSubscriptionInput,
	UserOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	OnesignalContext,
	z.input<I>,
	z.output<O>
>;

const createNotification: Endpoint<
	typeof CreateNotificationInput,
	typeof NotificationOutput
> = async (ctx, raw) => {
	const parsed = CreateNotificationInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'POST',
		path: '/notifications',
		key: ctx.key,
		body: defined(parsed),
	});
	return NotificationOutput.parse(projectNotification(body));
};

const listNotifications: Endpoint<
	typeof ListNotificationsInput,
	typeof NotificationListOutput
> = async (ctx, raw) => {
	const parsed = ListNotificationsInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'GET',
		path: '/notifications',
		key: ctx.key,
		query: {
			app_id: parsed.app_id,
			limit: parsed.limit,
			offset: parsed.offset,
			kind: parsed.kind,
		},
	});
	return NotificationListOutput.parse(projectNotificationList(body));
};

const createTemplate: Endpoint<
	typeof CreateTemplateInput,
	typeof TemplateOutput
> = async (ctx, raw) => {
	const parsed = CreateTemplateInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'POST',
		path: '/templates',
		key: ctx.key,
		body: defined(parsed),
	});
	return TemplateOutput.parse(projectTemplate(body));
};

const createUser: Endpoint<typeof CreateUserInput, typeof UserOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CreateUserInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'POST',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}/users`,
		key: ctx.key,
		body: defined({
			identity: parsed.identity,
			properties: parsed.properties,
			subscriptions: parsed.subscriptions,
		}),
	});
	return UserOutput.parse(projectUser(body));
};

const deleteAlias: Endpoint<
	typeof DeleteAliasInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = DeleteAliasInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'DELETE',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}/users/by/${pathId(parsed.alias_label, 'alias_label')}/${aliasPathValue(parsed.alias_id, 'alias_id')}/identity/${pathId(parsed.alias_label_to_delete, 'alias_label_to_delete')}`,
		key: ctx.key,
	});
	return SuccessOutput.parse(projectSuccess(body));
};

const getIdentity: Endpoint<
	typeof IdentityInput,
	typeof IdentityOutput
> = async (ctx, raw) => {
	const parsed = IdentityInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'GET',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}/users/by/${pathId(parsed.alias_label, 'alias_label')}/${aliasPathValue(parsed.alias_id, 'alias_id')}/identity`,
		key: ctx.key,
	});
	return IdentityOutput.parse(projectIdentity(body));
};

const eligibleMessages: Endpoint<
	typeof EligibleMessagesInput,
	typeof EligibleMessagesOutput
> = async (ctx, raw) => {
	const parsed = EligibleMessagesInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'GET',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}/subscriptions/${pathId(parsed.subscription_id, 'subscription_id')}/iams`,
		key: ctx.key,
	});
	return EligibleMessagesOutput.parse(projectMessages(body));
};

const getDevice: Endpoint<typeof DeviceInput, typeof DeviceOutput> = async (
	ctx,
	raw,
) => {
	const parsed = DeviceInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'GET',
		path: `/players/${pathId(parsed.player_id, 'player_id')}`,
		key: ctx.key,
		query: { app_id: parsed.app_id },
	});
	return DeviceOutput.parse(projectDevice(body));
};

const listDevices: Endpoint<
	typeof ListDevicesInput,
	typeof DeviceListOutput
> = async (ctx, raw) => {
	const parsed = ListDevicesInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'GET',
		path: '/players',
		key: ctx.key,
		query: {
			app_id: parsed.app_id,
			limit: parsed.limit,
			offset: parsed.offset,
		},
	});
	return DeviceListOutput.parse(projectDeviceList(body));
};

const updateDevice: Endpoint<
	typeof UpdateDeviceInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = UpdateDeviceInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'PUT',
		path: `/players/${pathId(parsed.player_id, 'player_id')}`,
		key: ctx.key,
		body: defined({
			app_id: parsed.app_id,
			language: parsed.language,
			timezone: parsed.timezone,
			tags: parsed.tags,
			external_user_id: parsed.external_user_id,
			notification_types: parsed.notification_types,
		}),
	});
	return SuccessOutput.parse(projectSuccess(body));
};

const deleteDevice: Endpoint<typeof DeviceInput, typeof SuccessOutput> = async (
	ctx,
	raw,
) => {
	const parsed = DeviceInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'DELETE',
		path: `/players/${pathId(parsed.player_id, 'player_id')}`,
		key: ctx.key,
		query: { app_id: parsed.app_id },
	});
	return SuccessOutput.parse(projectSuccess(body));
};

const updateSubscription: Endpoint<
	typeof UpdateSubscriptionInput,
	typeof SubscriptionOutput
> = async (ctx, raw) => {
	const parsed = UpdateSubscriptionInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'PATCH',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}/subscriptions/${pathId(parsed.subscription_id, 'subscription_id')}`,
		key: ctx.key,
		body: {
			subscription: defined({
				type: parsed.type,
				token: parsed.token,
				enabled: parsed.enabled,
			}),
		},
	});
	return SubscriptionOutput.parse(projectSubscription(body));
};

const getApp: Endpoint<typeof AppInput, typeof AppOutput> = async (
	ctx,
	raw,
) => {
	const parsed = AppInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'GET',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}`,
		key: ctx.key,
	});
	return AppOutput.parse(projectApp(body));
};

const listSegments: Endpoint<
	typeof ListSegmentsInput,
	typeof SegmentListOutput
> = async (ctx, raw) => {
	const parsed = ListSegmentsInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'GET',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}/segments`,
		key: ctx.key,
		query: { limit: parsed.limit, offset: parsed.offset },
	});
	return SegmentListOutput.parse(projectSegments(body));
};

const startActivity: Endpoint<
	typeof StartActivityInput,
	typeof ActivityOutput
> = async (ctx, raw) => {
	const parsed = StartActivityInput.parse(raw);
	const body = await onesignalRequest<unknown>({
		method: 'POST',
		path: `/apps/${pathId(parsed.app_id, 'app_id')}/activities/activity/${pathId(parsed.activity_type, 'activity_type')}`,
		key: ctx.key,
		body: defined({
			event: 'start',
			activity_id: parsed.activity_id,
			name: parsed.name,
			contents: parsed.contents,
			headings: parsed.headings,
			event_attributes: parsed.event_attributes,
			event_updates: parsed.event_updates,
			include_subscription_ids: parsed.include_subscription_ids,
		}),
	});
	return ActivityOutput.parse(projectActivity(body));
};

export const onesignalEndpointsNested = {
	notifications: { create: createNotification, list: listNotifications },
	templates: { create: createTemplate },
	users: { create: createUser },
	aliases: { delete: deleteAlias },
	identity: { get: getIdentity },
	messages: { eligible: eligibleMessages },
	devices: {
		get: getDevice,
		list: listDevices,
		update: updateDevice,
		delete: deleteDevice,
	},
	subscriptions: { update: updateSubscription },
	apps: { get: getApp },
	segments: { list: listSegments },
	activities: { start: startActivity },
} as const;
