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

export const listRewards: MXTechnologiesEndpoints['rewardsListRewards'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'rewardsListRewards'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.rewardsListRewards,
			MXTechnologiesEndpointOutputSchemas.rewardsListRewards,
			MXTechnologiesOperationDefinitions.rewardsListRewards,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.rewards.listRewards',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const aggregateRewards: MXTechnologiesEndpoints['rewardsAggregateRewards'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'rewardsAggregateRewards'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.rewardsAggregateRewards,
			MXTechnologiesEndpointOutputSchemas.rewardsAggregateRewards,
			MXTechnologiesOperationDefinitions.rewardsAggregateRewards,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.rewards.aggregateRewards',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readRewards: MXTechnologiesEndpoints['rewardsReadRewards'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'rewardsReadRewards'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.rewardsReadRewards,
			MXTechnologiesEndpointOutputSchemas.rewardsReadRewards,
			MXTechnologiesOperationDefinitions.rewardsReadRewards,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.rewards.readRewards',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const creditCard: MXTechnologiesEndpoints['rewardsCreditCard'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'rewardsCreditCard'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.rewardsCreditCard,
		MXTechnologiesEndpointOutputSchemas.rewardsCreditCard,
		MXTechnologiesOperationDefinitions.rewardsCreditCard,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.rewards.creditCard',
		{ method: 'GET' },
		'completed',
	);
	return result;
};
