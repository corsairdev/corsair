import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import { makeOnePasswordRequest } from '../client';
import { getServiceAccountClient, toConnectVault } from '../sdk-client';
import type { OnePasswordEndpointOutputs } from './types';

export const list: OnePasswordEndpoints['vaultsList'] = async (ctx, _input) => {
	let response: OnePasswordEndpointOutputs['vaultsList'];
	if (ctx.options.connectUrl) {
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['vaultsList']
		>(ctx.options.connectUrl, 'v1/vaults', ctx.key, { method: 'GET' });
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = (await client.vaults.list()).map(toConnectVault);
	}

	await logEventFromContext(ctx, 'onepassword.vaults.list', {}, 'completed');
	return response;
};

export const get: OnePasswordEndpoints['vaultsGet'] = async (ctx, input) => {
	let response: OnePasswordEndpointOutputs['vaultsGet'];
	if (ctx.options.connectUrl) {
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['vaultsGet']
		>(ctx.options.connectUrl, `v1/vaults/${input.id}`, ctx.key, {
			method: 'GET',
		});
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = toConnectVault(await client.vaults.getOverview(input.id));
	}

	await logEventFromContext(ctx, 'onepassword.vaults.get', input, 'completed');
	return response;
};
