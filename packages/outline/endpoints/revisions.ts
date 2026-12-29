import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const revisions = {
	info: createOutlineEndpoint({
		key: 'revisions.info',
		path: '/revisions.info',
		inputSchema: OutlineEndpointInputSchemas.revisionsInfo,
		outputSchema: OutlineEndpointOutputSchemas.revisionsInfo,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'revisions.list',
		path: '/revisions.list',
		inputSchema: OutlineEndpointInputSchemas.revisionsList,
		outputSchema: OutlineEndpointOutputSchemas.revisionsList,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'revisions.update',
		path: '/revisions.update',
		inputSchema: OutlineEndpointInputSchemas.revisionsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.revisionsUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'revisions.delete',
		path: '/revisions.delete',
		inputSchema: OutlineEndpointInputSchemas.revisionsDelete,
		outputSchema: OutlineEndpointOutputSchemas.revisionsDelete,
		hasRequestBody: true,
	}),
	export: createOutlineEndpoint({
		key: 'revisions.export',
		path: '/revisions.export',
		inputSchema: OutlineEndpointInputSchemas.revisionsExport,
		outputSchema: OutlineEndpointOutputSchemas.revisionsExport,
		hasRequestBody: true,
	}),
} as const;
