import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const fileOperations = {
	info: createOutlineEndpoint({
		key: 'fileOperations.info',
		path: '/fileOperations.info',
		inputSchema: OutlineEndpointInputSchemas.fileOperationsInfo,
		outputSchema: OutlineEndpointOutputSchemas.fileOperationsInfo,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'fileOperations.delete',
		path: '/fileOperations.delete',
		inputSchema: OutlineEndpointInputSchemas.fileOperationsDelete,
		outputSchema: OutlineEndpointOutputSchemas.fileOperationsDelete,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'fileOperations.list',
		path: '/fileOperations.list',
		inputSchema: OutlineEndpointInputSchemas.fileOperationsList,
		outputSchema: OutlineEndpointOutputSchemas.fileOperationsList,
		hasRequestBody: true,
	}),
} as const;
