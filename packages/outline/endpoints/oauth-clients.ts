import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const oauthClients = {
	info: createOutlineEndpoint({
		key: 'oauthClients.info',
		path: '/oauthClients.info',
		inputSchema: OutlineEndpointInputSchemas.oauthClientsInfo,
		outputSchema: OutlineEndpointOutputSchemas.oauthClientsInfo,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'oauthClients.list',
		path: '/oauthClients.list',
		inputSchema: OutlineEndpointInputSchemas.oauthClientsList,
		outputSchema: OutlineEndpointOutputSchemas.oauthClientsList,
		hasRequestBody: true,
	}),
	create: createOutlineEndpoint({
		key: 'oauthClients.create',
		path: '/oauthClients.create',
		inputSchema: OutlineEndpointInputSchemas.oauthClientsCreate,
		outputSchema: OutlineEndpointOutputSchemas.oauthClientsCreate,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'oauthClients.update',
		path: '/oauthClients.update',
		inputSchema: OutlineEndpointInputSchemas.oauthClientsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.oauthClientsUpdate,
		hasRequestBody: true,
	}),
	rotate_secret: createOutlineEndpoint({
		key: 'oauthClients.rotate_secret',
		path: '/oauthClients.rotate_secret',
		inputSchema: OutlineEndpointInputSchemas.oauthClientsRotateSecret,
		outputSchema: OutlineEndpointOutputSchemas.oauthClientsRotateSecret,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'oauthClients.delete',
		path: '/oauthClients.delete',
		inputSchema: OutlineEndpointInputSchemas.oauthClientsDelete,
		outputSchema: OutlineEndpointOutputSchemas.oauthClientsDelete,
		hasRequestBody: true,
	}),
} as const;
