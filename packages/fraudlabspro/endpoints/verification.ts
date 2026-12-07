import type { FraudLabsProEndpoints } from '..';
import { call } from './call';
import {
	FraudLabsProEndpointInputSchemas as Inputs,
	FraudLabsProEndpointOutputSchemas as Outputs,
} from './types';

export const send: FraudLabsProEndpoints['verificationSend'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'verification.send',
			input: Inputs.verificationSend,
			output: Outputs.verificationSend,
		},
		input,
		(parsed) => ({
			method: 'POST',
			path: '/v2/verification/send',
			body: parsed,
			replayable: false,
		}),
		{
			log: (_, result) => ({
				tranId: result.tran_id,
			}),
		},
	);

export const getResult: FraudLabsProEndpoints['verificationGetResult'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'verification.getResult',
			input: Inputs.verificationGetResult,
			output: Outputs.verificationGetResult,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/v2/verification/result',
			query: { tran_id: parsed.tran_id, otp: parsed.otp },
			replayable: true,
		}),
		{
			log: (parsed, result) => ({
				tranId: parsed.tran_id,
				result: result.result,
			}),
		},
	);
