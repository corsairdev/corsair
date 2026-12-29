import type { ScheduleonceEndpoints } from '..';
import { call } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

// The account email embedded in the message is personal data, so nothing
// from the response is logged.
export const validateKey: ScheduleonceEndpoints['testValidateKey'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'test.validateKey',
			input: Inputs.testValidateKey,
			output: Outputs.testValidateKey,
		},
		input,
		() => ({
			method: 'GET',
			path: '/test',
		}),
	);
