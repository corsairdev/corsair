import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint, safePathSegment } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const list: SkyfireEndpoints['agentApiKeysList'] = createSkyfireEndpoint(
	{
		operation: 'skyfire.agentApiKeys.list',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents/${safePathSegment(parsed.agentId)}/api-keys`,
		inputSchema: SkyfireEndpointInputSchemas.agentApiKeysList,
		outputSchema: SkyfireEndpointOutputSchemas.agentApiKeysList,
		query: ({ pageSize, pageCursor }) => ({ pageSize, pageCursor }),
	},
);

export const create: SkyfireEndpoints['agentApiKeysCreate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentApiKeys.create',
		method: 'POST',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents/${safePathSegment(parsed.agentId)}/api-keys`,
		inputSchema: SkyfireEndpointInputSchemas.agentApiKeysCreate,
		outputSchema: SkyfireEndpointOutputSchemas.agentApiKeysCreate,
		body: (parsed) =>
			parsed.notes !== undefined ? { notes: parsed.notes } : undefined,
	});

export const activate: SkyfireEndpoints['agentApiKeysActivate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentApiKeys.activate',
		method: 'PATCH',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents/${safePathSegment(parsed.agentId)}/api-keys/${safePathSegment(parsed.apiKeyId)}/activate`,
		inputSchema: SkyfireEndpointInputSchemas.agentApiKeysActivate,
		outputSchema: SkyfireEndpointOutputSchemas.agentApiKeysActivate,
	});

export const deactivate: SkyfireEndpoints['agentApiKeysDeactivate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentApiKeys.deactivate',
		method: 'PATCH',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents/${safePathSegment(parsed.agentId)}/api-keys/${safePathSegment(parsed.apiKeyId)}/deactivate`,
		inputSchema: SkyfireEndpointInputSchemas.agentApiKeysDeactivate,
		outputSchema: SkyfireEndpointOutputSchemas.agentApiKeysDeactivate,
	});
