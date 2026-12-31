import { logEventFromContext } from 'corsair/core';
import { checkInput, makeOtiLabsRequest } from '../client';
import type { OtiLabsEndpoints } from '../index';
import {
	OtiLabsEndpointInputSchemas as Inputs,
	OtiLabsEndpointOutputSchemas as Outputs,
} from './types';

/** `GET /key/status`: what is left on the key. Uses no lookup. */
export const usage: OtiLabsEndpoints['accountUsage'] = async (ctx, input) => {
	checkInput('account.usage', Inputs.accountUsage, input);
	const response = await makeOtiLabsRequest(
		'key/status',
		ctx.key,
		Outputs.accountUsage,
	);
	await logEventFromContext(ctx, 'otilabs.account.usage', {}, 'completed');
	return response;
};
