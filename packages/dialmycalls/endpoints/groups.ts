import {
	createDialMyCallsEndpoint,
	encodePathId,
	paginationHeader,
} from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const add = createDialMyCallsEndpoint(
	'dialmycalls.groups.add',
	inputs.addGroup,
	outputs.addGroup,
	(input) => ({
		method: 'POST',
		path: '/group',
		body: { name: input.name },
	}),
);
export const get = createDialMyCallsEndpoint(
	'dialmycalls.groups.get',
	inputs.getGroup,
	outputs.getGroup,
	(input) => ({
		method: 'GET',
		path: `/group/${encodePathId(input.groupId)}`,
	}),
);
export const update = createDialMyCallsEndpoint(
	'dialmycalls.groups.update',
	inputs.updateGroup,
	outputs.updateGroup,
	(input) => ({
		method: 'PUT',
		path: `/group/${encodePathId(input.groupId)}`,
		body: { name: input.name },
	}),
);
export const remove = createDialMyCallsEndpoint(
	'dialmycalls.groups.delete',
	inputs.deleteGroup,
	outputs.deleteGroup,
	(input) => ({
		method: 'DELETE',
		path: `/group/${encodePathId(input.groupId)}`,
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.groups.list',
	inputs.listGroups,
	outputs.listGroups,
	(input) => ({
		method: 'GET',
		path: '/groups',
		headers: paginationHeader(input.range),
	}),
);

export const Groups = { add, get, update, delete: remove, list };
