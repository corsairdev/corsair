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

export const readACHReturn: MXTechnologiesEndpoints['achReturnsReadACHReturn'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'achReturnsReadACHReturn'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.achReturnsReadACHReturn,
			MXTechnologiesEndpointOutputSchemas.achReturnsReadACHReturn,
			MXTechnologiesOperationDefinitions.achReturnsReadACHReturn,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.achReturns.readACHReturn',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listACHReturns: MXTechnologiesEndpoints['achReturnsListACHReturns'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'achReturnsListACHReturns'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.achReturnsListACHReturns,
			MXTechnologiesEndpointOutputSchemas.achReturnsListACHReturns,
			MXTechnologiesOperationDefinitions.achReturnsListACHReturns,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.achReturns.listACHReturns',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createACHReturn: MXTechnologiesEndpoints['achReturnsCreateACHReturn'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'achReturnsCreateACHReturn'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.achReturnsCreateACHReturn,
			MXTechnologiesEndpointOutputSchemas.achReturnsCreateACHReturn,
			MXTechnologiesOperationDefinitions.achReturnsCreateACHReturn,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.achReturns.createACHReturn',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};
