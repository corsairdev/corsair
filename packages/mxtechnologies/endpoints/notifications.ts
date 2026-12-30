import { logEventFromContext } from 'corsair/core';
import type { MXTechnologiesEndpoints } from '..';
import {
	executeMXOperation,
	MXTechnologiesOperationDefinitions,
} from './runtime';
import {
	MXTechnologiesEndpointInputSchemas,
	MXTechnologiesEndpointOutputSchemas,
} from './types';

export const listNotifications: MXTechnologiesEndpoints['notificationsListNotifications'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'notificationsListNotifications'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.notificationsListNotifications,
			MXTechnologiesEndpointOutputSchemas.notificationsListNotifications,
			MXTechnologiesOperationDefinitions.notificationsListNotifications,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.notifications.listNotifications',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createNotification: MXTechnologiesEndpoints['notificationsCreateNotification'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'notificationsCreateNotification'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.notificationsCreateNotification,
			MXTechnologiesEndpointOutputSchemas.notificationsCreateNotification,
			MXTechnologiesOperationDefinitions.notificationsCreateNotification,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.notifications.createNotification',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readNotifications: MXTechnologiesEndpoints['notificationsReadNotifications'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'notificationsReadNotifications'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.notificationsReadNotifications,
			MXTechnologiesEndpointOutputSchemas.notificationsReadNotifications,
			MXTechnologiesOperationDefinitions.notificationsReadNotifications,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.notifications.readNotifications',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
