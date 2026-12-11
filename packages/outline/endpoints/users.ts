import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const users = {
	invite: createOutlineEndpoint({
		key: 'users.invite',
		path: '/users.invite',
		inputSchema: OutlineEndpointInputSchemas.usersInvite,
		outputSchema: OutlineEndpointOutputSchemas.usersInvite,
		hasRequestBody: true,
	}),
	info: createOutlineEndpoint({
		key: 'users.info',
		path: '/users.info',
		inputSchema: OutlineEndpointInputSchemas.usersInfo,
		outputSchema: OutlineEndpointOutputSchemas.usersInfo,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'users.list',
		path: '/users.list',
		inputSchema: OutlineEndpointInputSchemas.usersList,
		outputSchema: OutlineEndpointOutputSchemas.usersList,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'users.update',
		path: '/users.update',
		inputSchema: OutlineEndpointInputSchemas.usersUpdate,
		outputSchema: OutlineEndpointOutputSchemas.usersUpdate,
		hasRequestBody: true,
	}),
	update_role: createOutlineEndpoint({
		key: 'users.update_role',
		path: '/users.update_role',
		inputSchema: OutlineEndpointInputSchemas.usersUpdateRole,
		outputSchema: OutlineEndpointOutputSchemas.usersUpdateRole,
		hasRequestBody: true,
	}),
	suspend: createOutlineEndpoint({
		key: 'users.suspend',
		path: '/users.suspend',
		inputSchema: OutlineEndpointInputSchemas.usersSuspend,
		outputSchema: OutlineEndpointOutputSchemas.usersSuspend,
		hasRequestBody: true,
	}),
	activate: createOutlineEndpoint({
		key: 'users.activate',
		path: '/users.activate',
		inputSchema: OutlineEndpointInputSchemas.usersActivate,
		outputSchema: OutlineEndpointOutputSchemas.usersActivate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'users.delete',
		path: '/users.delete',
		inputSchema: OutlineEndpointInputSchemas.usersDelete,
		outputSchema: OutlineEndpointOutputSchemas.usersDelete,
		hasRequestBody: true,
	}),
	resendInvite: createOutlineEndpoint({
		key: 'users.resendInvite',
		path: '/users.resendInvite',
		inputSchema: OutlineEndpointInputSchemas.usersResendInvite,
		outputSchema: OutlineEndpointOutputSchemas.usersResendInvite,
		hasRequestBody: true,
	}),
	notificationsSubscribe: createOutlineEndpoint({
		key: 'users.notificationsSubscribe',
		path: '/users.notificationsSubscribe',
		inputSchema: OutlineEndpointInputSchemas.usersNotificationsSubscribe,
		outputSchema: OutlineEndpointOutputSchemas.usersNotificationsSubscribe,
		hasRequestBody: true,
	}),
	notificationsUnsubscribe: createOutlineEndpoint({
		key: 'users.notificationsUnsubscribe',
		path: '/users.notificationsUnsubscribe',
		inputSchema: OutlineEndpointInputSchemas.usersNotificationsUnsubscribe,
		outputSchema: OutlineEndpointOutputSchemas.usersNotificationsUnsubscribe,
		hasRequestBody: true,
	}),
} as const;
