import { logEventFromContext } from 'corsair/core';
import type { MXTechnologiesEndpoints } from '..';
import {
	executeMXOperation,
	MXTechnologiesOperationDefinitions,
} from './runtime';
import {
	MXTechnologiesEndpointInputSchemas,
	MXTechnologiesEndpointOutputSchemas,
} from './types';

export const getIdentityData: MXTechnologiesEndpoints['verifiableCredentialsGetIdentityData'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'verifiableCredentialsGetIdentityData'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetIdentityData,
				MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetIdentityData,
				MXTechnologiesOperationDefinitions.verifiableCredentialsGetIdentityData,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.verifiableCredentials.getIdentityData',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const getAccountsData: MXTechnologiesEndpoints['verifiableCredentialsGetAccountsData'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'verifiableCredentialsGetAccountsData'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetAccountsData,
				MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetAccountsData,
				MXTechnologiesOperationDefinitions.verifiableCredentialsGetAccountsData,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.verifiableCredentials.getAccountsData',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const getTransactionsData: MXTechnologiesEndpoints['verifiableCredentialsGetTransactionsData'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'verifiableCredentialsGetTransactionsData'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetTransactionsData,
				MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetTransactionsData,
				MXTechnologiesOperationDefinitions.verifiableCredentialsGetTransactionsData,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.verifiableCredentials.getTransactionsData',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
