import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const shares = {
	info: createOutlineEndpoint({
		key: 'shares.info',
		path: '/shares.info',
		inputSchema: OutlineEndpointInputSchemas.sharesInfo,
		outputSchema: OutlineEndpointOutputSchemas.sharesInfo,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'shares.list',
		path: '/shares.list',
		inputSchema: OutlineEndpointInputSchemas.sharesList,
		outputSchema: OutlineEndpointOutputSchemas.sharesList,
		hasRequestBody: true,
	}),
	create: createOutlineEndpoint({
		key: 'shares.create',
		path: '/shares.create',
		inputSchema: OutlineEndpointInputSchemas.sharesCreate,
		outputSchema: OutlineEndpointOutputSchemas.sharesCreate,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'shares.update',
		path: '/shares.update',
		inputSchema: OutlineEndpointInputSchemas.sharesUpdate,
		outputSchema: OutlineEndpointOutputSchemas.sharesUpdate,
		hasRequestBody: true,
	}),
	revoke: createOutlineEndpoint({
		key: 'shares.revoke',
		path: '/shares.revoke',
		inputSchema: OutlineEndpointInputSchemas.sharesRevoke,
		outputSchema: OutlineEndpointOutputSchemas.sharesRevoke,
		hasRequestBody: true,
	}),
} as const;
