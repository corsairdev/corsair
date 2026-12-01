import { logEventFromContext } from 'corsair/core';
import type { IpinfoIoEndpoints } from '..';
import type { IpinfoIoEndpointOutputs } from './types';
import { makeIpinfoIoRequest } from '../client';

export const get: IpinfoIoEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeIpinfoIoRequest<IpinfoIoEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'ipinfoio.example.get', { ...input }, 'completed');
	return response;
};
