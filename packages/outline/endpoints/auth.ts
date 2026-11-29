import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const auth = {
	info: createOutlineEndpoint({
		key: 'auth.info',
		path: '/auth.info',
		inputSchema: OutlineEndpointInputSchemas.authInfo,
		outputSchema: OutlineEndpointOutputSchemas.authInfo,
		hasRequestBody: false,
	}),
	config: createOutlineEndpoint({
		key: 'auth.config',
		path: '/auth.config',
		inputSchema: OutlineEndpointInputSchemas.authConfig,
		outputSchema: OutlineEndpointOutputSchemas.authConfig,
		hasRequestBody: false,
		public: true,
	}),
	delete: createOutlineEndpoint({
		key: 'auth.delete',
		path: '/auth.delete',
		inputSchema: OutlineEndpointInputSchemas.authDelete,
		outputSchema: OutlineEndpointOutputSchemas.authDelete,
		hasRequestBody: true,
	}),
} as const;
