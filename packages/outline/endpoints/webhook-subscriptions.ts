import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const webhookSubscriptions = {
	list: createOutlineEndpoint({
		key: 'webhookSubscriptions.list',
		path: '/webhookSubscriptions.list',
		inputSchema: OutlineEndpointInputSchemas.webhookSubscriptionsList,
		outputSchema: OutlineEndpointOutputSchemas.webhookSubscriptionsList,
		hasRequestBody: true,
	}),
	create: createOutlineEndpoint({
		key: 'webhookSubscriptions.create',
		path: '/webhookSubscriptions.create',
		inputSchema: OutlineEndpointInputSchemas.webhookSubscriptionsCreate,
		outputSchema: OutlineEndpointOutputSchemas.webhookSubscriptionsCreate,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'webhookSubscriptions.update',
		path: '/webhookSubscriptions.update',
		inputSchema: OutlineEndpointInputSchemas.webhookSubscriptionsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.webhookSubscriptionsUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'webhookSubscriptions.delete',
		path: '/webhookSubscriptions.delete',
		inputSchema: OutlineEndpointInputSchemas.webhookSubscriptionsDelete,
		outputSchema: OutlineEndpointOutputSchemas.webhookSubscriptionsDelete,
		hasRequestBody: true,
	}),
} as const;
