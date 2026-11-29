import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const oauthAuthentications = {
	list: createOutlineEndpoint({
		key: 'oauthAuthentications.list',
		path: '/oauthAuthentications.list',
		inputSchema: OutlineEndpointInputSchemas.oauthAuthenticationsList,
		outputSchema: OutlineEndpointOutputSchemas.oauthAuthenticationsList,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'oauthAuthentications.delete',
		path: '/oauthAuthentications.delete',
		inputSchema: OutlineEndpointInputSchemas.oauthAuthenticationsDelete,
		outputSchema: OutlineEndpointOutputSchemas.oauthAuthenticationsDelete,
		hasRequestBody: true,
	}),
} as const;
