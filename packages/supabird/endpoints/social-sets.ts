import { logEventFromContext } from 'corsair/core';
import type { SupabirdEndpoints } from '..';
import { makeSupabirdRequest } from '../client';
import {
	SupabirdEndpointInputSchemas as inputs,
	SupabirdEndpointOutputSchemas as outputs,
} from './types';

export const list: SupabirdEndpoints['socialSetsList'] = async (ctx, input) => {
	inputs.socialSetsList.parse(input);
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: '/social-sets',
	});
	await logEventFromContext(ctx, 'supabird.socialSets.list', {}, 'completed');
	return outputs.socialSetsList.parse(response);
};
