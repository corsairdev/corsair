import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const subscriptions = {
	list: createOutlineEndpoint({
		key: 'subscriptions.list',
		path: '/subscriptions.list',
		inputSchema: OutlineEndpointInputSchemas.subscriptionsList,
		outputSchema: OutlineEndpointOutputSchemas.subscriptionsList,
		hasRequestBody: true,
	}),
	info: createOutlineEndpoint({
		key: 'subscriptions.info',
		path: '/subscriptions.info',
		inputSchema: OutlineEndpointInputSchemas.subscriptionsInfo,
		outputSchema: OutlineEndpointOutputSchemas.subscriptionsInfo,
		hasRequestBody: true,
	}),
	create: createOutlineEndpoint({
		key: 'subscriptions.create',
		path: '/subscriptions.create',
		inputSchema: OutlineEndpointInputSchemas.subscriptionsCreate,
		outputSchema: OutlineEndpointOutputSchemas.subscriptionsCreate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'subscriptions.delete',
		path: '/subscriptions.delete',
		inputSchema: OutlineEndpointInputSchemas.subscriptionsDelete,
		outputSchema: OutlineEndpointOutputSchemas.subscriptionsDelete,
		hasRequestBody: true,
	}),
} as const;
