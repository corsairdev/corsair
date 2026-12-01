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

export const listInstitutions: MXTechnologiesEndpoints['institutionsListInstitutions'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'institutionsListInstitutions'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.institutionsListInstitutions,
			MXTechnologiesEndpointOutputSchemas.institutionsListInstitutions,
			MXTechnologiesOperationDefinitions.institutionsListInstitutions,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.institutions.listInstitutions',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listFavoriteInstitutions: MXTechnologiesEndpoints['institutionsListFavoriteInstitutions'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'institutionsListFavoriteInstitutions'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.institutionsListFavoriteInstitutions,
				MXTechnologiesEndpointOutputSchemas.institutionsListFavoriteInstitutions,
				MXTechnologiesOperationDefinitions.institutionsListFavoriteInstitutions,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.institutions.listFavoriteInstitutions',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readInstitution: MXTechnologiesEndpoints['institutionsReadInstitution'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'institutionsReadInstitution'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.institutionsReadInstitution,
			MXTechnologiesEndpointOutputSchemas.institutionsReadInstitution,
			MXTechnologiesOperationDefinitions.institutionsReadInstitution,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.institutions.readInstitution',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listInstitutionCredentials: MXTechnologiesEndpoints['institutionsListInstitutionCredentials'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'institutionsListInstitutionCredentials'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.institutionsListInstitutionCredentials,
				MXTechnologiesEndpointOutputSchemas.institutionsListInstitutionCredentials,
				MXTechnologiesOperationDefinitions.institutionsListInstitutionCredentials,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.institutions.listInstitutionCredentials',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
