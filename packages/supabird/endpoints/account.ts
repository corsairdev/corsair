import { logEventFromContext } from 'corsair/core';
import type { SupabirdEndpoints } from '..';
import { makeSupabirdRequest } from '../client';
import { SupabirdEndpointOutputSchemas as outputs } from './types';

export const get: SupabirdEndpoints['accountGet'] = async (ctx) => {
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: '/me',
	});
	await logEventFromContext(ctx, 'supabird.account.get', {}, 'completed');
	return outputs.accountGet.parse(response);
};
