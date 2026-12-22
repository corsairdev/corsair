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

export const listDefaultCategories: MXTechnologiesEndpoints['categoriesListDefaultCategories'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'categoriesListDefaultCategories'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategories,
			MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategories,
			MXTechnologiesOperationDefinitions.categoriesListDefaultCategories,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.listDefaultCategories',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readDefaultCategory: MXTechnologiesEndpoints['categoriesReadDefaultCategory'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'categoriesReadDefaultCategory'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesReadDefaultCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesReadDefaultCategory,
			MXTechnologiesOperationDefinitions.categoriesReadDefaultCategory,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.readDefaultCategory',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listDateRangeCategoryTotalsByAccount: MXTechnologiesEndpoints['categoriesListDateRangeCategoryTotalsByAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'categoriesListDateRangeCategoryTotalsByAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
				MXTechnologiesEndpointOutputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
				MXTechnologiesOperationDefinitions.categoriesListDateRangeCategoryTotalsByAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.listDateRangeCategoryTotalsByAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listCategoryTotalsByUser: MXTechnologiesEndpoints['categoriesListCategoryTotalsByUser'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'categoriesListCategoryTotalsByUser'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.categoriesListCategoryTotalsByUser,
				MXTechnologiesEndpointOutputSchemas.categoriesListCategoryTotalsByUser,
				MXTechnologiesOperationDefinitions.categoriesListCategoryTotalsByUser,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.listCategoryTotalsByUser',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listCategories: MXTechnologiesEndpoints['categoriesListCategories'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'categoriesListCategories'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesListCategories,
			MXTechnologiesEndpointOutputSchemas.categoriesListCategories,
			MXTechnologiesOperationDefinitions.categoriesListCategories,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.listCategories',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createCategory: MXTechnologiesEndpoints['categoriesCreateCategory'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'categoriesCreateCategory'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesCreateCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesCreateCategory,
			MXTechnologiesOperationDefinitions.categoriesCreateCategory,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.createCategory',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listDefaultCategoriesByUser: MXTechnologiesEndpoints['categoriesListDefaultCategoriesByUser'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'categoriesListDefaultCategoriesByUser'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategoriesByUser,
				MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategoriesByUser,
				MXTechnologiesOperationDefinitions.categoriesListDefaultCategoriesByUser,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.listDefaultCategoriesByUser',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readCategory: MXTechnologiesEndpoints['categoriesReadCategory'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'categoriesReadCategory'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesReadCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesReadCategory,
			MXTechnologiesOperationDefinitions.categoriesReadCategory,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.readCategory',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateCategory: MXTechnologiesEndpoints['categoriesUpdateCategory'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'categoriesUpdateCategory'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesUpdateCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesUpdateCategory,
			MXTechnologiesOperationDefinitions.categoriesUpdateCategory,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.updateCategory',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const deleteCategory: MXTechnologiesEndpoints['categoriesDeleteCategory'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'categoriesDeleteCategory'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesDeleteCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesDeleteCategory,
			MXTechnologiesOperationDefinitions.categoriesDeleteCategory,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.categories.deleteCategory',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};
