import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const groups = {
	info: createOutlineEndpoint({
		key: 'groups.info',
		path: '/groups.info',
		inputSchema: OutlineEndpointInputSchemas.groupsInfo,
		outputSchema: OutlineEndpointOutputSchemas.groupsInfo,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'groups.list',
		path: '/groups.list',
		inputSchema: OutlineEndpointInputSchemas.groupsList,
		outputSchema: OutlineEndpointOutputSchemas.groupsList,
		hasRequestBody: true,
	}),
	create: createOutlineEndpoint({
		key: 'groups.create',
		path: '/groups.create',
		inputSchema: OutlineEndpointInputSchemas.groupsCreate,
		outputSchema: OutlineEndpointOutputSchemas.groupsCreate,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'groups.update',
		path: '/groups.update',
		inputSchema: OutlineEndpointInputSchemas.groupsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.groupsUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'groups.delete',
		path: '/groups.delete',
		inputSchema: OutlineEndpointInputSchemas.groupsDelete,
		outputSchema: OutlineEndpointOutputSchemas.groupsDelete,
		hasRequestBody: true,
	}),
	memberships: createOutlineEndpoint({
		key: 'groups.memberships',
		path: '/groups.memberships',
		inputSchema: OutlineEndpointInputSchemas.groupsMemberships,
		outputSchema: OutlineEndpointOutputSchemas.groupsMemberships,
		hasRequestBody: true,
	}),
	add_user: createOutlineEndpoint({
		key: 'groups.add_user',
		path: '/groups.add_user',
		inputSchema: OutlineEndpointInputSchemas.groupsAddUser,
		outputSchema: OutlineEndpointOutputSchemas.groupsAddUser,
		hasRequestBody: true,
	}),
	remove_user: createOutlineEndpoint({
		key: 'groups.remove_user',
		path: '/groups.remove_user',
		inputSchema: OutlineEndpointInputSchemas.groupsRemoveUser,
		outputSchema: OutlineEndpointOutputSchemas.groupsRemoveUser,
		hasRequestBody: true,
	}),
	update_user: createOutlineEndpoint({
		key: 'groups.update_user',
		path: '/groups.update_user',
		inputSchema: OutlineEndpointInputSchemas.groupsUpdateUser,
		outputSchema: OutlineEndpointOutputSchemas.groupsUpdateUser,
		hasRequestBody: true,
	}),
} as const;
