import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint, safePathSegment } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const listServices: SkyfireEndpoints['directoryListServices'] =
	createSkyfireEndpoint({
		operation: 'skyfire.directory.listServices',
		method: 'GET',
		path: '/api/v1/directory/services',
		inputSchema: SkyfireEndpointInputSchemas.directoryListServices,
		outputSchema: SkyfireEndpointOutputSchemas.directoryListServices,
	});

export const listTags: SkyfireEndpoints['directoryListTags'] =
	createSkyfireEndpoint({
		operation: 'skyfire.directory.listTags',
		method: 'GET',
		path: '/api/v1/directory/tags',
		inputSchema: SkyfireEndpointInputSchemas.directoryListTags,
		outputSchema: SkyfireEndpointOutputSchemas.directoryListTags,
	});

export const getService: SkyfireEndpoints['directoryGetService'] =
	createSkyfireEndpoint({
		operation: 'skyfire.directory.getService',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/directory/services/${safePathSegment(parsed.serviceId)}`,
		inputSchema: SkyfireEndpointInputSchemas.directoryGetService,
		outputSchema: SkyfireEndpointOutputSchemas.directoryGetService,
	});

export const getServicesByAgent: SkyfireEndpoints['directoryGetServicesByAgent'] =
	createSkyfireEndpoint({
		operation: 'skyfire.directory.getServicesByAgent',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/directory/agents/${safePathSegment(parsed.agentId)}/services`,
		inputSchema: SkyfireEndpointInputSchemas.directoryGetServicesByAgent,
		outputSchema: SkyfireEndpointOutputSchemas.directoryGetServicesByAgent,
	});

export const searchServicesByTags: SkyfireEndpoints['directorySearchServicesByTags'] =
	createSkyfireEndpoint({
		operation: 'skyfire.directory.searchServicesByTags',
		method: 'GET',
		path: '/api/v1/directory/services/search',
		inputSchema: SkyfireEndpointInputSchemas.directorySearchServicesByTags,
		outputSchema: SkyfireEndpointOutputSchemas.directorySearchServicesByTags,
		query: ({ commaDelimitedTags }) => ({
			commaDelimitedTags: Array.isArray(commaDelimitedTags)
				? commaDelimitedTags.join(',')
				: commaDelimitedTags,
		}),
	});
