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

export const createIdentityMatch: MXTechnologiesEndpoints['identityMatchCreateIdentityMatch'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'identityMatchCreateIdentityMatch'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.identityMatchCreateIdentityMatch,
			MXTechnologiesEndpointOutputSchemas.identityMatchCreateIdentityMatch,
			MXTechnologiesOperationDefinitions.identityMatchCreateIdentityMatch,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.identityMatch.createIdentityMatch',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};
