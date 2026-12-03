import type { FraudLabsProEndpoints } from '..';
import { call } from './call';
import {
	FraudLabsProEndpointInputSchemas as Inputs,
	FraudLabsProEndpointOutputSchemas as Outputs,
} from './types';

export const screen: FraudLabsProEndpoints['ordersScreen'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'orders.screen',
			input: Inputs.ordersScreen,
			output: Outputs.ordersScreen,
		},
		input,
		(parsed) => ({
			method: 'POST',
			path: '/v2/order/screen',
			body: parsed,
			replayable: false,
		}),
		{
			log: (_, result) => ({
				fraudlabsproId: result.fraudlabspro_id,
				status: result.fraudlabspro_status ?? undefined,
				score: result.fraudlabspro_score ?? undefined,
			}),
		},
	);

export const getResult: FraudLabsProEndpoints['ordersGetResult'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'orders.getResult',
			input: Inputs.ordersGetResult,
			output: Outputs.ordersGetResult,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/v2/order/result',
			query: { id: parsed.id },
			replayable: true,
		}),
		{
			log: (_, result) => ({
				fraudlabsproId: result.fraudlabspro_id,
				status: result.fraudlabspro_status ?? undefined,
			}),
		},
	);

export const feedback: FraudLabsProEndpoints['ordersFeedback'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'orders.feedback',
			input: Inputs.ordersFeedback,
			output: Outputs.ordersFeedback,
		},
		input,
		(parsed) => ({
			method: 'POST',
			path: '/v2/order/feedback',
			body: parsed,
			replayable: false,
		}),
		{
			log: (parsed, result) => ({
				fraudlabsproId: result.fraudlabspro_id,
				action: parsed.action,
			}),
		},
	);
