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

export const listInsightsByAccount: MXTechnologiesEndpoints['insightsListInsightsByAccount'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsListInsightsByAccount'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsListInsightsByAccount,
			MXTechnologiesEndpointOutputSchemas.insightsListInsightsByAccount,
			MXTechnologiesOperationDefinitions.insightsListInsightsByAccount,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listInsightsByAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listInsightsUser: MXTechnologiesEndpoints['insightsListInsightsUser'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsListInsightsUser'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsListInsightsUser,
			MXTechnologiesEndpointOutputSchemas.insightsListInsightsUser,
			MXTechnologiesOperationDefinitions.insightsListInsightsUser,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listInsightsUser',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listCategoriesInsight: MXTechnologiesEndpoints['insightsListCategoriesInsight'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsListCategoriesInsight'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsListCategoriesInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListCategoriesInsight,
			MXTechnologiesOperationDefinitions.insightsListCategoriesInsight,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listCategoriesInsight',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listAccountsInsight: MXTechnologiesEndpoints['insightsListAccountsInsight'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsListAccountsInsight'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsListAccountsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListAccountsInsight,
			MXTechnologiesOperationDefinitions.insightsListAccountsInsight,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listAccountsInsight',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listMerchantsInsight: MXTechnologiesEndpoints['insightsListMerchantsInsight'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsListMerchantsInsight'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsListMerchantsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListMerchantsInsight,
			MXTechnologiesOperationDefinitions.insightsListMerchantsInsight,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listMerchantsInsight',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listRepeatingTransactionsInsight: MXTechnologiesEndpoints['insightsListRepeatingTransactionsInsight'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'insightsListRepeatingTransactionsInsight'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.insightsListRepeatingTransactionsInsight,
				MXTechnologiesEndpointOutputSchemas.insightsListRepeatingTransactionsInsight,
				MXTechnologiesOperationDefinitions.insightsListRepeatingTransactionsInsight,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listRepeatingTransactionsInsight',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listTransactionsInsight: MXTechnologiesEndpoints['insightsListTransactionsInsight'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsListTransactionsInsight'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsListTransactionsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListTransactionsInsight,
			MXTechnologiesOperationDefinitions.insightsListTransactionsInsight,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listTransactionsInsight',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readInsightUser: MXTechnologiesEndpoints['insightsReadInsightUser'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsReadInsightUser'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsReadInsightUser,
			MXTechnologiesEndpointOutputSchemas.insightsReadInsightUser,
			MXTechnologiesOperationDefinitions.insightsReadInsightUser,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.readInsightUser',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateInsight: MXTechnologiesEndpoints['insightsUpdateInsight'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'insightsUpdateInsight'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.insightsUpdateInsight,
			MXTechnologiesEndpointOutputSchemas.insightsUpdateInsight,
			MXTechnologiesOperationDefinitions.insightsUpdateInsight,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.updateInsight',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const listInsightsByTransaction: MXTechnologiesEndpoints['insightsListInsightsByTransaction'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'insightsListInsightsByTransaction'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.insightsListInsightsByTransaction,
				MXTechnologiesEndpointOutputSchemas.insightsListInsightsByTransaction,
				MXTechnologiesOperationDefinitions.insightsListInsightsByTransaction,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.insights.listInsightsByTransaction',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
