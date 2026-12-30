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

export const listGoals: MXTechnologiesEndpoints['goalsListGoals'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'goalsListGoals'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.goalsListGoals,
		MXTechnologiesEndpointOutputSchemas.goalsListGoals,
		MXTechnologiesOperationDefinitions.goalsListGoals,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.goals.listGoals',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const createGoal: MXTechnologiesEndpoints['goalsCreateGoal'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'goalsCreateGoal'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.goalsCreateGoal,
		MXTechnologiesEndpointOutputSchemas.goalsCreateGoal,
		MXTechnologiesOperationDefinitions.goalsCreateGoal,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.goals.createGoal',
		{ method: 'POST' },
		'completed',
	);
	return result;
};

export const readGoal: MXTechnologiesEndpoints['goalsReadGoal'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'goalsReadGoal'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.goalsReadGoal,
		MXTechnologiesEndpointOutputSchemas.goalsReadGoal,
		MXTechnologiesOperationDefinitions.goalsReadGoal,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.goals.readGoal',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const updateGoal: MXTechnologiesEndpoints['goalsUpdateGoal'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'goalsUpdateGoal'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.goalsUpdateGoal,
		MXTechnologiesEndpointOutputSchemas.goalsUpdateGoal,
		MXTechnologiesOperationDefinitions.goalsUpdateGoal,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.goals.updateGoal',
		{ method: 'PUT' },
		'completed',
	);
	return result;
};

export const deleteGoal: MXTechnologiesEndpoints['goalsDeleteGoal'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'goalsDeleteGoal'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.goalsDeleteGoal,
		MXTechnologiesEndpointOutputSchemas.goalsDeleteGoal,
		MXTechnologiesOperationDefinitions.goalsDeleteGoal,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.goals.deleteGoal',
		{ method: 'DELETE' },
		'completed',
	);
	return result;
};

export const repositionGoals: MXTechnologiesEndpoints['goalsRepositionGoals'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'goalsRepositionGoals'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.goalsRepositionGoals,
			MXTechnologiesEndpointOutputSchemas.goalsRepositionGoals,
			MXTechnologiesOperationDefinitions.goalsRepositionGoals,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.goals.repositionGoals',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};
