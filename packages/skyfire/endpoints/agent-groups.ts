import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint, safePathSegment } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const list: SkyfireEndpoints['agentGroupsList'] = createSkyfireEndpoint({
	operation: 'skyfire.agentGroups.list',
	method: 'GET',
	path: '/api/v1/agent-groups',
	inputSchema: SkyfireEndpointInputSchemas.agentGroupsList,
	outputSchema: SkyfireEndpointOutputSchemas.agentGroupsList,
	query: ({ includeInactive, pageSize, pageCursor }) => ({
		includeInactive,
		pageSize,
		pageCursor,
	}),
});

export const get: SkyfireEndpoints['agentGroupsGet'] = createSkyfireEndpoint({
	operation: 'skyfire.agentGroups.get',
	method: 'GET',
	path: (parsed) =>
		`/api/v1/agent-groups/${safePathSegment(parsed.agentGroupId)}`,
	inputSchema: SkyfireEndpointInputSchemas.agentGroupsGet,
	outputSchema: SkyfireEndpointOutputSchemas.agentGroupsGet,
});

export const listAgents: SkyfireEndpoints['agentGroupsListAgents'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentGroups.listAgents',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/agent-groups/${safePathSegment(parsed.agentGroupId)}/agents`,
		inputSchema: SkyfireEndpointInputSchemas.agentGroupsListAgents,
		outputSchema: SkyfireEndpointOutputSchemas.agentGroupsListAgents,
		query: ({ includeUnenrolled, pageSize, pageCursor }) => ({
			includeUnenrolled,
			pageSize,
			pageCursor,
		}),
	});

export const create: SkyfireEndpoints['agentGroupsCreate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentGroups.create',
		method: 'POST',
		path: '/api/v1/agent-groups',
		inputSchema: SkyfireEndpointInputSchemas.agentGroupsCreate,
		outputSchema: SkyfireEndpointOutputSchemas.agentGroupsCreate,
		body: (parsed) => parsed,
	});

export const update: SkyfireEndpoints['agentGroupsUpdate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentGroups.update',
		method: 'PATCH',
		path: (parsed) =>
			`/api/v1/agent-groups/${safePathSegment(parsed.agentGroupId)}`,
		inputSchema: SkyfireEndpointInputSchemas.agentGroupsUpdate,
		outputSchema: SkyfireEndpointOutputSchemas.agentGroupsUpdate,
		body: ({ agentGroupId: _id, ...fields }) => fields,
	});

export const enrollUser: SkyfireEndpoints['agentGroupsEnrollUser'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentGroups.enrollUser',
		method: 'PUT',
		path: (parsed) =>
			`/api/v1/agent-groups/${safePathSegment(parsed.agentGroupId)}/enrollments/${safePathSegment(parsed.userId)}`,
		inputSchema: SkyfireEndpointInputSchemas.agentGroupsEnrollUser,
		outputSchema: SkyfireEndpointOutputSchemas.agentGroupsEnrollUser,
	});

export const unenrollUser: SkyfireEndpoints['agentGroupsUnenrollUser'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agentGroups.unenrollUser',
		method: 'DELETE',
		path: (parsed) =>
			`/api/v1/agent-groups/${safePathSegment(parsed.agentGroupId)}/enrollments/${safePathSegment(parsed.userId)}`,
		inputSchema: SkyfireEndpointInputSchemas.agentGroupsUnenrollUser,
		outputSchema: SkyfireEndpointOutputSchemas.agentGroupsUnenrollUser,
	});
