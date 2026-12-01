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

export const autoGenerateBudgets: MXTechnologiesEndpoints['budgetsAutoGenerateBudgets'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'budgetsAutoGenerateBudgets'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.budgetsAutoGenerateBudgets,
			MXTechnologiesEndpointOutputSchemas.budgetsAutoGenerateBudgets,
			MXTechnologiesOperationDefinitions.budgetsAutoGenerateBudgets,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.budgets.autoGenerateBudgets',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listAllBudgets: MXTechnologiesEndpoints['budgetsListAllBudgets'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'budgetsListAllBudgets'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.budgetsListAllBudgets,
			MXTechnologiesEndpointOutputSchemas.budgetsListAllBudgets,
			MXTechnologiesOperationDefinitions.budgetsListAllBudgets,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.budgets.listAllBudgets',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createBudget: MXTechnologiesEndpoints['budgetsCreateBudget'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'budgetsCreateBudget'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.budgetsCreateBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsCreateBudget,
			MXTechnologiesOperationDefinitions.budgetsCreateBudget,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.budgets.createBudget',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readSpecificBudget: MXTechnologiesEndpoints['budgetsReadSpecificBudget'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'budgetsReadSpecificBudget'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.budgetsReadSpecificBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsReadSpecificBudget,
			MXTechnologiesOperationDefinitions.budgetsReadSpecificBudget,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.budgets.readSpecificBudget',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateSpecificBudget: MXTechnologiesEndpoints['budgetsUpdateSpecificBudget'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'budgetsUpdateSpecificBudget'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.budgetsUpdateSpecificBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsUpdateSpecificBudget,
			MXTechnologiesOperationDefinitions.budgetsUpdateSpecificBudget,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.budgets.updateSpecificBudget',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const deleteBudget: MXTechnologiesEndpoints['budgetsDeleteBudget'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'budgetsDeleteBudget'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.budgetsDeleteBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsDeleteBudget,
			MXTechnologiesOperationDefinitions.budgetsDeleteBudget,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.budgets.deleteBudget',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};
