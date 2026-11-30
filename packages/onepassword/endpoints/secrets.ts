import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import {
	getServiceAccountClient,
	loadSdk,
	requireServiceAccount,
	toSdkError,
} from '../sdk-client';
import type { OnePasswordEndpointOutputs } from './types';

// Secret references (op://vault/item[/section]/field) are resolved by the SDK.
// The Connect REST API has no endpoint for them, so these need a service
// account token. Event logs carry the reference, never the value.

export const resolve: OnePasswordEndpoints['secretsResolve'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'secrets.resolve');
	const client = await getServiceAccountClient(ctx.key);
	const value = await client.secrets.resolve(input.reference);

	await logEventFromContext(
		ctx,
		'onepassword.secrets.resolve',
		{ reference: input.reference },
		'completed',
	);
	return { value };
};

export const resolveAll: OnePasswordEndpoints['secretsResolveAll'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'secrets.resolveAll');
	const client = await getServiceAccountClient(ctx.key);
	const { individualResponses } = await client.secrets.resolveAll(
		input.references,
	);
	const response: OnePasswordEndpointOutputs['secretsResolveAll'] =
		input.references.map((reference) => {
			const result = individualResponses[reference];
			if (result?.content) {
				return {
					reference,
					value: result.content.secret,
					itemId: result.content.itemId,
					vaultId: result.content.vaultId,
				};
			}
			return {
				reference,
				error: result?.error
					? {
							type: result.error.type,
							...(result.error.message
								? { message: result.error.message }
								: {}),
						}
					: { type: 'other', message: '1Password returned no result.' },
			};
		});

	await logEventFromContext(
		ctx,
		'onepassword.secrets.resolveAll',
		{ references: input.references },
		'completed',
	);
	return response;
};

// Local syntax check: no request to 1Password, so it works in both modes.
export const validateReference: OnePasswordEndpoints['secretsValidateReference'] =
	async (ctx, input) => {
		const sdk = await loadSdk();
		let response: OnePasswordEndpointOutputs['secretsValidateReference'];
		try {
			sdk.Secrets.validateSecretReference(input.reference);
			response = { valid: true };
		} catch (error) {
			response = { valid: false, error: toSdkError(error).message };
		}

		await logEventFromContext(
			ctx,
			'onepassword.secrets.validateReference',
			{ reference: input.reference, valid: response.valid },
			'completed',
		);
		return response;
	};
