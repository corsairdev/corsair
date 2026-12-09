import { createDialMyCallsEndpoint, paginationHeader } from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const list = createDialMyCallsEndpoint(
	'dialmycalls.doNotContacts.list',
	inputs.listDoNotContacts,
	outputs.listDoNotContacts,
	(input) => ({
		method: 'GET',
		path: '/donotcontacts',
		headers: paginationHeader(input.range),
	}),
);

export const DoNotContacts = { list };
