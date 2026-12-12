import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint, safePathSegment } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const list: SkyfireEndpoints['organizationAgentsList'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationAgents.list',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents`,
		inputSchema: SkyfireEndpointInputSchemas.organizationAgentsList,
		outputSchema: SkyfireEndpointOutputSchemas.organizationAgentsList,
		query: ({ agentGroupId }) => ({ agentGroupId }),
	});

export const createBuyer: SkyfireEndpoints['organizationAgentsCreateBuyer'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationAgents.createBuyer',
		method: 'POST',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents/buyer`,
		inputSchema: SkyfireEndpointInputSchemas.organizationAgentsCreateBuyer,
		outputSchema: SkyfireEndpointOutputSchemas.organizationAgentsCreateBuyer,
		body: (parsed) => ({ displayName: parsed.displayName }),
	});

export const createSeller: SkyfireEndpoints['organizationAgentsCreateSeller'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationAgents.createSeller',
		method: 'POST',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents/seller`,
		inputSchema: SkyfireEndpointInputSchemas.organizationAgentsCreateSeller,
		outputSchema: SkyfireEndpointOutputSchemas.organizationAgentsCreateSeller,
		body: (parsed) => ({ displayName: parsed.displayName }),
	});

export const update: SkyfireEndpoints['organizationAgentsUpdate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationAgents.update',
		method: 'PATCH',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/agents/${safePathSegment(parsed.agentId)}`,
		inputSchema: SkyfireEndpointInputSchemas.organizationAgentsUpdate,
		outputSchema: SkyfireEndpointOutputSchemas.organizationAgentsUpdate,
		body: ({ userId: _userId, agentId: _agentId, ...fields }) => fields,
	});
