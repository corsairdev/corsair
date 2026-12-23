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

export const listSpendingPlanIterationItems: MXTechnologiesEndpoints['spendingPlansListSpendingPlanIterationItems'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansListSpendingPlanIterationItems'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterationItems,
				MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterationItems,
				MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanIterationItems,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.listSpendingPlanIterationItems',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createSpendingPlanIterationItem: MXTechnologiesEndpoints['spendingPlansCreateSpendingPlanIterationItem'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansCreateSpendingPlanIterationItem'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlanIterationItem,
				MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlanIterationItem,
				MXTechnologiesOperationDefinitions.spendingPlansCreateSpendingPlanIterationItem,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.createSpendingPlanIterationItem',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listSpendingPlans: MXTechnologiesEndpoints['spendingPlansListSpendingPlans'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'spendingPlansListSpendingPlans'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlans,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlans,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlans,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.listSpendingPlans',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createSpendingPlan: MXTechnologiesEndpoints['spendingPlansCreateSpendingPlan'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'spendingPlansCreateSpendingPlan'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlan,
			MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlan,
			MXTechnologiesOperationDefinitions.spendingPlansCreateSpendingPlan,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.createSpendingPlan',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readSpendingPlanAccount: MXTechnologiesEndpoints['spendingPlansReadSpendingPlanAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansReadSpendingPlanAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanAccount,
				MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanAccount,
				MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.readSpendingPlanAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const deleteSpendingPlanAccount: MXTechnologiesEndpoints['spendingPlansDeleteSpendingPlanAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansDeleteSpendingPlanAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanAccount,
				MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanAccount,
				MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlanAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.deleteSpendingPlanAccount',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const readSpendingPlanIterationItem: MXTechnologiesEndpoints['spendingPlansReadSpendingPlanIterationItem'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansReadSpendingPlanIterationItem'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIterationItem,
				MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIterationItem,
				MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanIterationItem,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.readSpendingPlanIterationItem',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateSpendingPlanIterationItem: MXTechnologiesEndpoints['spendingPlansUpdateSpendingPlanIterationItem'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansUpdateSpendingPlanIterationItem'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
				MXTechnologiesEndpointOutputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
				MXTechnologiesOperationDefinitions.spendingPlansUpdateSpendingPlanIterationItem,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.updateSpendingPlanIterationItem',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const deleteSpendingPlanIterationItem: MXTechnologiesEndpoints['spendingPlansDeleteSpendingPlanIterationItem'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansDeleteSpendingPlanIterationItem'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
				MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
				MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlanIterationItem,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.deleteSpendingPlanIterationItem',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const readSpendingPlanUser: MXTechnologiesEndpoints['spendingPlansReadSpendingPlanUser'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansReadSpendingPlanUser'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanUser,
				MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanUser,
				MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanUser,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.readSpendingPlanUser',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const deleteSpendingPlan: MXTechnologiesEndpoints['spendingPlansDeleteSpendingPlan'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'spendingPlansDeleteSpendingPlan'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlan,
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlan,
			MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlan,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.deleteSpendingPlan',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const listSpendingPlanAccounts: MXTechnologiesEndpoints['spendingPlansListSpendingPlanAccounts'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansListSpendingPlanAccounts'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanAccounts,
				MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanAccounts,
				MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanAccounts,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.listSpendingPlanAccounts',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listSpendingPlanIterations: MXTechnologiesEndpoints['spendingPlansListSpendingPlanIterations'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansListSpendingPlanIterations'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterations,
				MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterations,
				MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanIterations,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.listSpendingPlanIterations',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readCurrentSpendingPlanIteration: MXTechnologiesEndpoints['spendingPlansReadCurrentSpendingPlanIteration'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansReadCurrentSpendingPlanIteration'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
				MXTechnologiesEndpointOutputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
				MXTechnologiesOperationDefinitions.spendingPlansReadCurrentSpendingPlanIteration,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.readCurrentSpendingPlanIteration',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readSpendingPlanIteration: MXTechnologiesEndpoints['spendingPlansReadSpendingPlanIteration'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'spendingPlansReadSpendingPlanIteration'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIteration,
				MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIteration,
				MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanIteration,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.spendingPlans.readSpendingPlanIteration',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
