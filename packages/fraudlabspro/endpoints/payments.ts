import type { FraudLabsProEndpoints } from '..';
import { call } from './call';
import {
	FraudLabsProEndpointInputSchemas as Inputs,
	FraudLabsProEndpointOutputSchemas as Outputs,
} from './types';

export const feedback: FraudLabsProEndpoints['paymentsFeedback'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'payments.feedback',
			input: Inputs.paymentsFeedback,
			output: Outputs.paymentsFeedback,
		},
		input,
		(parsed) => ({
			method: 'POST',
			path: '/v2/payment/feedback',
			includeFormat: false,
			body: parsed,
			replayable: false,
		}),
		{
			log: (parsed, result) => ({
				fraudlabsproId: parsed.fraudlabspro_id,
				status: parsed.status,
				result: result.result,
			}),
		},
	);
