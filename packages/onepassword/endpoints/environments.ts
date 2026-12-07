import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import { getServiceAccountClient, requireServiceAccount } from '../sdk-client';

// 1Password Environments (beta in the SDK). Values are returned, never logged.
export const getVariables: OnePasswordEndpoints['environmentsGetVariables'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'environments.getVariables');
		const client = await getServiceAccountClient(ctx.key);
		const { variables } = await client.environments.getVariables(
			input.environmentId,
		);

		await logEventFromContext(
			ctx,
			'onepassword.environments.getVariables',
			{ environmentId: input.environmentId, count: variables.length },
			'completed',
		);
		return {
			variables: variables.map((variable) => ({
				name: variable.name,
				value: variable.value,
				masked: variable.masked,
			})),
		};
	};
