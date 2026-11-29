import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const accessRequests = {
	create: createOutlineEndpoint({
		key: 'accessRequests.create',
		path: '/accessRequests.create',
		inputSchema: OutlineEndpointInputSchemas.accessRequestsCreate,
		outputSchema: OutlineEndpointOutputSchemas.accessRequestsCreate,
		hasRequestBody: true,
	}),
	info: createOutlineEndpoint({
		key: 'accessRequests.info',
		path: '/accessRequests.info',
		inputSchema: OutlineEndpointInputSchemas.accessRequestsInfo,
		outputSchema: OutlineEndpointOutputSchemas.accessRequestsInfo,
		hasRequestBody: true,
	}),
	approve: createOutlineEndpoint({
		key: 'accessRequests.approve',
		path: '/accessRequests.approve',
		inputSchema: OutlineEndpointInputSchemas.accessRequestsApprove,
		outputSchema: OutlineEndpointOutputSchemas.accessRequestsApprove,
		hasRequestBody: true,
	}),
	dismiss: createOutlineEndpoint({
		key: 'accessRequests.dismiss',
		path: '/accessRequests.dismiss',
		inputSchema: OutlineEndpointInputSchemas.accessRequestsDismiss,
		outputSchema: OutlineEndpointOutputSchemas.accessRequestsDismiss,
		hasRequestBody: true,
	}),
} as const;
