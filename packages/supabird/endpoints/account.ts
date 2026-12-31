import { logEventFromContext } from 'corsair/core';
import type { SupabirdEndpoints } from '..';
import { makeSupabirdRequest } from '../client';
import {
	SupabirdEndpointInputSchemas as inputs,
	SupabirdEndpointOutputSchemas as outputs,
} from './types';

export const get: SupabirdEndpoints['accountGet'] = async (ctx, input) => {
	inputs.accountGet.parse(input);
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: '/me',
	});
	await logEventFromContext(ctx, 'supabird.account.get', {}, 'completed');
	return outputs.accountGet.parse(response);
};
