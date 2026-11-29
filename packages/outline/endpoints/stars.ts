import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const stars = {
	create: createOutlineEndpoint({
		key: 'stars.create',
		path: '/stars.create',
		inputSchema: OutlineEndpointInputSchemas.starsCreate,
		outputSchema: OutlineEndpointOutputSchemas.starsCreate,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'stars.list',
		path: '/stars.list',
		inputSchema: OutlineEndpointInputSchemas.starsList,
		outputSchema: OutlineEndpointOutputSchemas.starsList,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'stars.update',
		path: '/stars.update',
		inputSchema: OutlineEndpointInputSchemas.starsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.starsUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'stars.delete',
		path: '/stars.delete',
		inputSchema: OutlineEndpointInputSchemas.starsDelete,
		outputSchema: OutlineEndpointOutputSchemas.starsDelete,
		hasRequestBody: true,
	}),
} as const;
