import type { LovableEndpoints } from '..';
import { call } from './call';
import {
	LovableEndpointInputSchemas as Inputs,
	LovableEndpointOutputSchemas as Outputs,
} from './types';

export const get: LovableEndpoints['identityGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'identity.get',
			input: Inputs.identityGet,
			output: Outputs.identityGet,
		},
		input,
		() => ({ method: 'GET', path: '/v1/token' }),
		{ log: (_, result) => ({ tokenType: result.type }) },
	);
