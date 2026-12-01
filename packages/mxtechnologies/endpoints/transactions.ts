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

export const enhanceTransactions: MXTechnologiesEndpoints['transactionsEnhanceTransactions'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'transactionsEnhanceTransactions'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsEnhanceTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsEnhanceTransactions,
			MXTechnologiesOperationDefinitions.transactionsEnhanceTransactions,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.enhanceTransactions',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listTransactions: MXTechnologiesEndpoints['transactionsListTransactions'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'transactionsListTransactions'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsListTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactions,
			MXTechnologiesOperationDefinitions.transactionsListTransactions,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.listTransactions',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listTransactionsByAccount: MXTechnologiesEndpoints['transactionsListTransactionsByAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsListTransactionsByAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccount,
				MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccount,
				MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.listTransactionsByAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createManualTransaction: MXTechnologiesEndpoints['transactionsCreateManualTransaction'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsCreateManualTransaction'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsCreateManualTransaction,
				MXTechnologiesEndpointOutputSchemas.transactionsCreateManualTransaction,
				MXTechnologiesOperationDefinitions.transactionsCreateManualTransaction,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.createManualTransaction',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listTransactionsByAccountPerMember: MXTechnologiesEndpoints['transactionsListTransactionsByAccountPerMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsListTransactionsByAccountPerMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccountPerMember,
				MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccountPerMember,
				MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccountPerMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.listTransactionsByAccountPerMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listTransactionsByMember: MXTechnologiesEndpoints['transactionsListTransactionsByMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsListTransactionsByMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByMember,
				MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByMember,
				MXTechnologiesOperationDefinitions.transactionsListTransactionsByMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.listTransactionsByMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listTransactionsByTag: MXTechnologiesEndpoints['transactionsListTransactionsByTag'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsListTransactionsByTag'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByTag,
				MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByTag,
				MXTechnologiesOperationDefinitions.transactionsListTransactionsByTag,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.listTransactionsByTag',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readTransaction: MXTechnologiesEndpoints['transactionsReadTransaction'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'transactionsReadTransaction'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsReadTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsReadTransaction,
			MXTechnologiesOperationDefinitions.transactionsReadTransaction,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.readTransaction',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateTransaction: MXTechnologiesEndpoints['transactionsUpdateTransaction'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'transactionsUpdateTransaction'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsUpdateTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransaction,
			MXTechnologiesOperationDefinitions.transactionsUpdateTransaction,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.updateTransaction',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const deleteManualTransactions: MXTechnologiesEndpoints['transactionsDeleteManualTransactions'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsDeleteManualTransactions'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsDeleteManualTransactions,
				MXTechnologiesEndpointOutputSchemas.transactionsDeleteManualTransactions,
				MXTechnologiesOperationDefinitions.transactionsDeleteManualTransactions,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.deleteManualTransactions',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const readTransactionByAccount: MXTechnologiesEndpoints['transactionsReadTransactionByAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsReadTransactionByAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsReadTransactionByAccount,
				MXTechnologiesEndpointOutputSchemas.transactionsReadTransactionByAccount,
				MXTechnologiesOperationDefinitions.transactionsReadTransactionByAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.readTransactionByAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateTransactionByAccount: MXTechnologiesEndpoints['transactionsUpdateTransactionByAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsUpdateTransactionByAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsUpdateTransactionByAccount,
				MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransactionByAccount,
				MXTechnologiesOperationDefinitions.transactionsUpdateTransactionByAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.updateTransactionByAccount',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const repeatingTransactions: MXTechnologiesEndpoints['transactionsRepeatingTransactions'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsRepeatingTransactions'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsRepeatingTransactions,
				MXTechnologiesEndpointOutputSchemas.transactionsRepeatingTransactions,
				MXTechnologiesOperationDefinitions.transactionsRepeatingTransactions,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.repeatingTransactions',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readRepeatingTransaction: MXTechnologiesEndpoints['transactionsReadRepeatingTransaction'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsReadRepeatingTransaction'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsReadRepeatingTransaction,
				MXTechnologiesEndpointOutputSchemas.transactionsReadRepeatingTransaction,
				MXTechnologiesOperationDefinitions.transactionsReadRepeatingTransaction,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.readRepeatingTransaction',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createSplitTransactions: MXTechnologiesEndpoints['transactionsCreateSplitTransactions'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsCreateSplitTransactions'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactions,
				MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactions,
				MXTechnologiesOperationDefinitions.transactionsCreateSplitTransactions,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.createSplitTransactions',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const deleteSplitTransactions: MXTechnologiesEndpoints['transactionsDeleteSplitTransactions'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsDeleteSplitTransactions'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactions,
				MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactions,
				MXTechnologiesOperationDefinitions.transactionsDeleteSplitTransactions,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.deleteSplitTransactions',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const createSplitTransactionsbyAccount: MXTechnologiesEndpoints['transactionsCreateSplitTransactionsbyAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsCreateSplitTransactionsbyAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactionsbyAccount,
				MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactionsbyAccount,
				MXTechnologiesOperationDefinitions.transactionsCreateSplitTransactionsbyAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.createSplitTransactionsbyAccount',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const deleteSplitTransactionsbyAccount: MXTechnologiesEndpoints['transactionsDeleteSplitTransactionsbyAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionsDeleteSplitTransactionsbyAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactionsbyAccount,
				MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactionsbyAccount,
				MXTechnologiesOperationDefinitions.transactionsDeleteSplitTransactionsbyAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactions.deleteSplitTransactionsbyAccount',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};
