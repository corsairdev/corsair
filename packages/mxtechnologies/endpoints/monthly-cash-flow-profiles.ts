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

export const readMonthlyCashFlowProfile: MXTechnologiesEndpoints['monthlyCashFlowProfilesReadMonthlyCashFlowProfile'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'monthlyCashFlowProfilesReadMonthlyCashFlowProfile'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
				MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
				MXTechnologiesOperationDefinitions.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.monthlyCashFlowProfiles.readMonthlyCashFlowProfile',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateMonthlyCashFlowProfile: MXTechnologiesEndpoints['monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
				MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
				MXTechnologiesOperationDefinitions.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.monthlyCashFlowProfiles.updateMonthlyCashFlowProfile',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};
