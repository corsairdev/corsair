import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const apiKeys = {
	create: createOutlineEndpoint({
		key: 'apiKeys.create',
		path: '/apiKeys.create',
		inputSchema: OutlineEndpointInputSchemas.apiKeysCreate,
		outputSchema: OutlineEndpointOutputSchemas.apiKeysCreate,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'apiKeys.list',
		path: '/apiKeys.list',
		inputSchema: OutlineEndpointInputSchemas.apiKeysList,
		outputSchema: OutlineEndpointOutputSchemas.apiKeysList,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'apiKeys.delete',
		path: '/apiKeys.delete',
		inputSchema: OutlineEndpointInputSchemas.apiKeysDelete,
		outputSchema: OutlineEndpointOutputSchemas.apiKeysDelete,
		hasRequestBody: true,
	}),
} as const;
