import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint, safePathSegment } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const list: SkyfireEndpoints['sellerServicesList'] =
	createSkyfireEndpoint({
		operation: 'skyfire.sellerServices.list',
		method: 'GET',
		path: '/api/v1/agents/seller-services',
		inputSchema: SkyfireEndpointInputSchemas.sellerServicesList,
		outputSchema: SkyfireEndpointOutputSchemas.sellerServicesList,
	});

export const get: SkyfireEndpoints['sellerServicesGet'] = createSkyfireEndpoint(
	{
		operation: 'skyfire.sellerServices.get',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/agents/seller-services/${safePathSegment(parsed.sellerServiceId)}`,
		inputSchema: SkyfireEndpointInputSchemas.sellerServicesGet,
		outputSchema: SkyfireEndpointOutputSchemas.sellerServicesGet,
	},
);

export const create: SkyfireEndpoints['sellerServicesCreate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.sellerServices.create',
		method: 'POST',
		path: '/api/v1/agents/seller-services',
		inputSchema: SkyfireEndpointInputSchemas.sellerServicesCreate,
		outputSchema: SkyfireEndpointOutputSchemas.sellerServicesCreate,
		body: (parsed) => parsed,
	});

export const update: SkyfireEndpoints['sellerServicesUpdate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.sellerServices.update',
		method: 'PATCH',
		path: (parsed) =>
			`/api/v1/agents/seller-services/${safePathSegment(parsed.sellerServiceId)}`,
		inputSchema: SkyfireEndpointInputSchemas.sellerServicesUpdate,
		outputSchema: SkyfireEndpointOutputSchemas.sellerServicesUpdate,
		body: ({ sellerServiceId: _id, ...fields }) => fields,
	});

export const activate: SkyfireEndpoints['sellerServicesActivate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.sellerServices.activate',
		method: 'POST',
		path: (parsed) =>
			`/api/v1/agents/seller-services/${safePathSegment(parsed.sellerServiceId)}/activate`,
		inputSchema: SkyfireEndpointInputSchemas.sellerServicesActivate,
		outputSchema: SkyfireEndpointOutputSchemas.sellerServicesActivate,
	});

export const deactivate: SkyfireEndpoints['sellerServicesDeactivate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.sellerServices.deactivate',
		method: 'POST',
		path: (parsed) =>
			`/api/v1/agents/seller-services/${safePathSegment(parsed.sellerServiceId)}/deactivate`,
		inputSchema: SkyfireEndpointInputSchemas.sellerServicesDeactivate,
		outputSchema: SkyfireEndpointOutputSchemas.sellerServicesDeactivate,
	});
