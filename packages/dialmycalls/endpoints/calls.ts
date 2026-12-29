import {
	createDialMyCallsEndpoint,
	encodePathId,
	paginationHeader,
} from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const create = createDialMyCallsEndpoint(
	'dialmycalls.calls.create',
	inputs.createCall,
	outputs.createCall,
	(input) => ({
		method: 'POST',
		path: '/service/call',
		body: input,
	}),
);
export const get = createDialMyCallsEndpoint(
	'dialmycalls.calls.get',
	inputs.getCall,
	outputs.getCall,
	(input) => ({
		method: 'GET',
		path: `/service/call/${encodePathId(input.callId)}`,
	}),
);
export const cancel = createDialMyCallsEndpoint(
	'dialmycalls.calls.cancel',
	inputs.cancelCall,
	outputs.cancelCall,
	(input) => ({
		method: 'DELETE',
		path: `/service/call/${encodePathId(input.callId)}`,
	}),
);
export const listRecipients = createDialMyCallsEndpoint(
	'dialmycalls.calls.listRecipients',
	inputs.listCallRecipients,
	outputs.listCallRecipients,
	(input) => ({
		method: 'GET',
		path: `/service/call/${encodePathId(input.callId)}/recipients`,
		headers: paginationHeader(input.range),
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.calls.list',
	inputs.listCalls,
	outputs.listCalls,
	(input) => ({
		method: 'GET',
		path: '/service/calls',
		headers: paginationHeader(input.range),
	}),
);

export const Calls = { create, get, cancel, listRecipients, list };
