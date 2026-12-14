import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const dataAttributes = {
	info: createOutlineEndpoint({
		key: 'dataAttributes.info',
		path: '/dataAttributes.info',
		inputSchema: OutlineEndpointInputSchemas.dataAttributesInfo,
		outputSchema: OutlineEndpointOutputSchemas.dataAttributesInfo,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'dataAttributes.list',
		path: '/dataAttributes.list',
		inputSchema: OutlineEndpointInputSchemas.dataAttributesList,
		outputSchema: OutlineEndpointOutputSchemas.dataAttributesList,
		hasRequestBody: true,
	}),
	create: createOutlineEndpoint({
		key: 'dataAttributes.create',
		path: '/dataAttributes.create',
		inputSchema: OutlineEndpointInputSchemas.dataAttributesCreate,
		outputSchema: OutlineEndpointOutputSchemas.dataAttributesCreate,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'dataAttributes.update',
		path: '/dataAttributes.update',
		inputSchema: OutlineEndpointInputSchemas.dataAttributesUpdate,
		outputSchema: OutlineEndpointOutputSchemas.dataAttributesUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'dataAttributes.delete',
		path: '/dataAttributes.delete',
		inputSchema: OutlineEndpointInputSchemas.dataAttributesDelete,
		outputSchema: OutlineEndpointOutputSchemas.dataAttributesDelete,
		hasRequestBody: true,
	}),
} as const;
