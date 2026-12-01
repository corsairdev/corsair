import { createDialMyCallsEndpoint } from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const get = createDialMyCallsEndpoint(
	'dialmycalls.account.get',
	inputs.getAccount,
	outputs.getAccount,
	() => ({
		method: 'GET',
		path: '/account',
	}),
);

export const Account = { get };
