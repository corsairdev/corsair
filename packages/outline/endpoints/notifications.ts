import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const notifications = {
	list: createOutlineEndpoint({
		key: 'notifications.list',
		path: '/notifications.list',
		inputSchema: OutlineEndpointInputSchemas.notificationsList,
		outputSchema: OutlineEndpointOutputSchemas.notificationsList,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'notifications.update',
		path: '/notifications.update',
		inputSchema: OutlineEndpointInputSchemas.notificationsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.notificationsUpdate,
		hasRequestBody: true,
	}),
	update_all: createOutlineEndpoint({
		key: 'notifications.update_all',
		path: '/notifications.update_all',
		inputSchema: OutlineEndpointInputSchemas.notificationsUpdateAll,
		outputSchema: OutlineEndpointOutputSchemas.notificationsUpdateAll,
		hasRequestBody: true,
	}),
} as const;
