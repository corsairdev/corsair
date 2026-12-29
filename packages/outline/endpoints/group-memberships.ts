import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const groupMemberships = {
	list: createOutlineEndpoint({
		key: 'groupMemberships.list',
		path: '/groupMemberships.list',
		inputSchema: OutlineEndpointInputSchemas.groupMembershipsList,
		outputSchema: OutlineEndpointOutputSchemas.groupMembershipsList,
		hasRequestBody: true,
	}),
} as const;
