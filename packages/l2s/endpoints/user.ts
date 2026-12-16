import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { makeL2sRequest } from '../client';
import type { L2sEndpoints } from '../index';
import { L2sEndpointInputSchemas, L2sEndpointOutputSchemas } from './types';

/** GET /user/setting. The payload can include an email address, so it is not logged. */
export const settings: L2sEndpoints['settings'] = async (ctx, rawInput) => {
	if (!ctx.key) {
		throw new AuthMissingError('l2s', 'api_key');
	}

	L2sEndpointInputSchemas.settings.parse(rawInput ?? {});
	const response = L2sEndpointOutputSchemas.settings.parse(
		await makeL2sRequest('/user/setting', ctx.key),
	);

	await logEventFromContext(ctx, 'l2s.user.settings', {}, 'completed');
	return response;
};
