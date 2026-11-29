import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const templates = {
	create: createOutlineEndpoint({
		key: 'templates.create',
		path: '/templates.create',
		inputSchema: OutlineEndpointInputSchemas.templatesCreate,
		outputSchema: OutlineEndpointOutputSchemas.templatesCreate,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'templates.list',
		path: '/templates.list',
		inputSchema: OutlineEndpointInputSchemas.templatesList,
		outputSchema: OutlineEndpointOutputSchemas.templatesList,
		hasRequestBody: true,
	}),
	info: createOutlineEndpoint({
		key: 'templates.info',
		path: '/templates.info',
		inputSchema: OutlineEndpointInputSchemas.templatesInfo,
		outputSchema: OutlineEndpointOutputSchemas.templatesInfo,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'templates.update',
		path: '/templates.update',
		inputSchema: OutlineEndpointInputSchemas.templatesUpdate,
		outputSchema: OutlineEndpointOutputSchemas.templatesUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'templates.delete',
		path: '/templates.delete',
		inputSchema: OutlineEndpointInputSchemas.templatesDelete,
		outputSchema: OutlineEndpointOutputSchemas.templatesDelete,
		hasRequestBody: true,
	}),
	restore: createOutlineEndpoint({
		key: 'templates.restore',
		path: '/templates.restore',
		inputSchema: OutlineEndpointInputSchemas.templatesRestore,
		outputSchema: OutlineEndpointOutputSchemas.templatesRestore,
		hasRequestBody: true,
	}),
	duplicate: createOutlineEndpoint({
		key: 'templates.duplicate',
		path: '/templates.duplicate',
		inputSchema: OutlineEndpointInputSchemas.templatesDuplicate,
		outputSchema: OutlineEndpointOutputSchemas.templatesDuplicate,
		hasRequestBody: true,
	}),
} as const;
