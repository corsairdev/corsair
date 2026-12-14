import type { FraudLabsProEndpoints } from '..';
import { call } from './call';
import {
	FraudLabsProEndpointInputSchemas as Inputs,
	FraudLabsProEndpointOutputSchemas as Outputs,
} from './types';

export const screen: FraudLabsProEndpoints['usersScreen'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'users.screen',
			input: Inputs.usersScreen,
			output: Outputs.usersScreen,
		},
		input,
		(parsed) => ({
			method: 'POST',
			path: '/v2/user/screen',
			body: parsed,
			replayable: false,
		}),
		{
			log: (_, result) => ({
				userTransactionId: result.user_transaction_id,
				status: result.user_transaction_status ?? undefined,
				score: result.user_score ?? undefined,
			}),
		},
	);

export const getResult: FraudLabsProEndpoints['usersGetResult'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'users.getResult',
			input: Inputs.usersGetResult,
			output: Outputs.usersGetResult,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/v2/user/result',
			query: { id: parsed.id },
			replayable: true,
		}),
		{
			log: (_, result) => ({
				userTransactionId: result.user_transaction_id,
				status: result.user_transaction_status ?? undefined,
			}),
		},
	);

export const feedback: FraudLabsProEndpoints['usersFeedback'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'users.feedback',
			input: Inputs.usersFeedback,
			output: Outputs.usersFeedback,
		},
		input,
		(parsed) => ({
			method: 'POST',
			path: '/v2/user/feedback',
			body: parsed,
			replayable: false,
		}),
		{
			log: (parsed, result) => ({
				userTransactionId: result.user_transaction_id,
				action: parsed.action,
			}),
		},
	);
