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
	'dialmycalls.accessAccounts.add',
	inputs.addAccessAccount,
	outputs.addAccessAccount,
	(input) => ({
		method: 'POST',
		path: '/accessaccount',
		body: input,
	}),
);
export const get = createDialMyCallsEndpoint(
	'dialmycalls.accessAccounts.get',
	inputs.getAccessAccount,
	outputs.getAccessAccount,
	(input) => ({
		method: 'GET',
		path: `/accessaccount/${encodePathId(input.accessAccountId)}`,
	}),
);
export const update = createDialMyCallsEndpoint(
	'dialmycalls.accessAccounts.update',
	inputs.updateAccessAccount,
	outputs.updateAccessAccount,
	(input) => {
		const { accessAccountId, ...body } = input;
		return {
			method: 'PUT',
			path: `/accessaccount/${encodePathId(accessAccountId)}`,
			body,
		};
	},
);
export const remove = createDialMyCallsEndpoint(
	'dialmycalls.accessAccounts.delete',
	inputs.deleteAccessAccount,
	outputs.deleteAccessAccount,
	(input) => ({
		method: 'DELETE',
		path: `/accessaccount/${encodePathId(input.accessAccountId)}`,
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.accessAccounts.list',
	inputs.listAccessAccounts,
	outputs.listAccessAccounts,
	(input) => ({
		method: 'GET',
		path: '/accessaccounts',
		headers: paginationHeader(input.range),
	}),
);

export const AccessAccounts = { add, get, update, delete: remove, list };
