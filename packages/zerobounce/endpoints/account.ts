import type { ZeroBounceEndpoints } from '..';
import { mainBase, makeZeroBounceRequest } from '../client';
import { call } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

// Reference: https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-credit-balance
export const getCredits: ZeroBounceEndpoints['accountGetCredits'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'account.getCredits',
			input: Inputs.getCredits,
			output: Outputs.getCredits,
		},
		input,
		() =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/getcredits',
			}),
	);

// Reference: https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-get-api-usage
export const getUsage: ZeroBounceEndpoints['accountGetUsage'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'account.getUsage',
			input: Inputs.getUsage,
			output: Outputs.getUsage,
		},
		input,
		({ start_date, end_date }) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/getapiusage',
				params: { start_date, end_date },
			}),
		({ start_date, end_date }, result) => ({
			start_date,
			end_date,
			total: result.total ?? undefined,
		}),
	);
