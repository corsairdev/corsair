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
	'dialmycalls.callerIds.add',
	inputs.addCallerId,
	outputs.addCallerId,
	(input) => ({
		method: 'POST',
		path: '/callerid',
		body: { phone: input.phone, name: input.name },
	}),
);
export const addUnverified = createDialMyCallsEndpoint(
	'dialmycalls.callerIds.addUnverified',
	inputs.addUnverifiedCallerId,
	outputs.addUnverifiedCallerId,
	(input) => ({
		method: 'POST',
		path: '/verify/callerid',
		body: { phone: input.phone, name: input.name },
	}),
);
export const verify = createDialMyCallsEndpoint(
	'dialmycalls.callerIds.verify',
	inputs.verifyCallerId,
	outputs.verifyCallerId,
	(input) => ({
		method: 'PUT',
		path: `/verify/callerid/${encodePathId(input.callerIdId)}`,
		body: { pin: input.pin },
	}),
);
export const get = createDialMyCallsEndpoint(
	'dialmycalls.callerIds.get',
	inputs.getCallerId,
	outputs.getCallerId,
	(input) => ({
		method: 'GET',
		path: `/callerid/${encodePathId(input.callerIdId)}`,
	}),
);
export const update = createDialMyCallsEndpoint(
	'dialmycalls.callerIds.update',
	inputs.updateCallerId,
	outputs.updateCallerId,
	(input) => ({
		method: 'PUT',
		path: `/callerid/${encodePathId(input.callerIdId)}`,
		body: { name: input.name },
	}),
);
export const remove = createDialMyCallsEndpoint(
	'dialmycalls.callerIds.delete',
	inputs.deleteCallerId,
	outputs.deleteCallerId,
	(input) => ({
		method: 'DELETE',
		path: `/callerid/${encodePathId(input.callerIdId)}`,
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.callerIds.list',
	inputs.listCallerIds,
	outputs.listCallerIds,
	(input) => ({
		method: 'GET',
		path: '/callerids',
		headers: paginationHeader(input.range),
	}),
);

export const CallerIds = {
	add,
	addUnverified,
	verify,
	get,
	update,
	delete: remove,
	list,
};
