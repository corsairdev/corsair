import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const pins = {
	create: createOutlineEndpoint({
		key: 'pins.create',
		path: '/pins.create',
		inputSchema: OutlineEndpointInputSchemas.pinsCreate,
		outputSchema: OutlineEndpointOutputSchemas.pinsCreate,
		hasRequestBody: true,
	}),
	info: createOutlineEndpoint({
		key: 'pins.info',
		path: '/pins.info',
		inputSchema: OutlineEndpointInputSchemas.pinsInfo,
		outputSchema: OutlineEndpointOutputSchemas.pinsInfo,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'pins.list',
		path: '/pins.list',
		inputSchema: OutlineEndpointInputSchemas.pinsList,
		outputSchema: OutlineEndpointOutputSchemas.pinsList,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'pins.update',
		path: '/pins.update',
		inputSchema: OutlineEndpointInputSchemas.pinsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.pinsUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'pins.delete',
		path: '/pins.delete',
		inputSchema: OutlineEndpointInputSchemas.pinsDelete,
		outputSchema: OutlineEndpointOutputSchemas.pinsDelete,
		hasRequestBody: true,
	}),
} as const;
