import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const userMemberships = {
	list: createOutlineEndpoint({
		key: 'userMemberships.list',
		path: '/userMemberships.list',
		inputSchema: OutlineEndpointInputSchemas.userMembershipsList,
		outputSchema: OutlineEndpointOutputSchemas.userMembershipsList,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'userMemberships.update',
		path: '/userMemberships.update',
		inputSchema: OutlineEndpointInputSchemas.userMembershipsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.userMembershipsUpdate,
		hasRequestBody: true,
	}),
} as const;
