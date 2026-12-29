import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint, safePathSegment } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const list: SkyfireEndpoints['organizationUsersList'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.list',
		method: 'GET',
		path: '/api/v1/organizations/users',
		inputSchema: SkyfireEndpointInputSchemas.organizationUsersList,
		outputSchema: SkyfireEndpointOutputSchemas.organizationUsersList,
		query: ({ pageSize, pageCursor, filter }) => ({
			pageSize,
			pageCursor,
			filter:
				filter === undefined
					? undefined
					: typeof filter === 'string'
						? filter
						: JSON.stringify(filter),
		}),
	});

export const get: SkyfireEndpoints['organizationUsersGet'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.get',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}`,
		inputSchema: SkyfireEndpointInputSchemas.organizationUsersGet,
		outputSchema: SkyfireEndpointOutputSchemas.organizationUsersGet,
	});

export const getByEmail: SkyfireEndpoints['organizationUsersGetByEmail'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.getByEmail',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/organizations/users/email/${safePathSegment(parsed.email)}`,
		inputSchema: SkyfireEndpointInputSchemas.organizationUsersGetByEmail,
		outputSchema: SkyfireEndpointOutputSchemas.organizationUsersGetByEmail,
	});

export const create: SkyfireEndpoints['organizationUsersCreate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.create',
		method: 'POST',
		path: '/api/v1/organizations/users',
		inputSchema: SkyfireEndpointInputSchemas.organizationUsersCreate,
		outputSchema: SkyfireEndpointOutputSchemas.organizationUsersCreate,
		body: (parsed) => parsed,
	});

export const activate: SkyfireEndpoints['organizationUsersActivate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.activate',
		method: 'PATCH',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/activate`,
		inputSchema: SkyfireEndpointInputSchemas.organizationUsersActivate,
		outputSchema: SkyfireEndpointOutputSchemas.organizationUsersActivate,
	});

export const deactivate: SkyfireEndpoints['organizationUsersDeactivate'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.deactivate',
		method: 'PATCH',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/deactivate`,
		inputSchema: SkyfireEndpointInputSchemas.organizationUsersDeactivate,
		outputSchema: SkyfireEndpointOutputSchemas.organizationUsersDeactivate,
	});

export const setPersonalData: SkyfireEndpoints['organizationUsersSetPersonalData'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.setPersonalData',
		method: 'POST',
		path: (parsed) =>
			`/api/v1/organizations/users/${safePathSegment(parsed.userId)}/personal-data`,
		inputSchema: SkyfireEndpointInputSchemas.organizationUsersSetPersonalData,
		outputSchema: SkyfireEndpointOutputSchemas.organizationUsersSetPersonalData,
		body: (parsed) => ({ data: parsed.data }),
	});

export const createSessionToken: SkyfireEndpoints['organizationUsersCreateSessionToken'] =
	createSkyfireEndpoint({
		operation: 'skyfire.organizationUsers.createSessionToken',
		method: 'POST',
		path: '/api/v1/auth/skyfire-session-token',
		inputSchema:
			SkyfireEndpointInputSchemas.organizationUsersCreateSessionToken,
		outputSchema:
			SkyfireEndpointOutputSchemas.organizationUsersCreateSessionToken,
		body: (parsed) => ({ userId: parsed.userId }),
	});
