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

export const listTransactionRules: MXTechnologiesEndpoints['transactionRulesListTransactionRules'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionRulesListTransactionRules'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionRulesListTransactionRules,
				MXTechnologiesEndpointOutputSchemas.transactionRulesListTransactionRules,
				MXTechnologiesOperationDefinitions.transactionRulesListTransactionRules,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactionRules.listTransactionRules',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createTransactionRule: MXTechnologiesEndpoints['transactionRulesCreateTransactionRule'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionRulesCreateTransactionRule'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionRulesCreateTransactionRule,
				MXTechnologiesEndpointOutputSchemas.transactionRulesCreateTransactionRule,
				MXTechnologiesOperationDefinitions.transactionRulesCreateTransactionRule,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactionRules.createTransactionRule',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readTransactionRule: MXTechnologiesEndpoints['transactionRulesReadTransactionRule'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionRulesReadTransactionRule'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionRulesReadTransactionRule,
				MXTechnologiesEndpointOutputSchemas.transactionRulesReadTransactionRule,
				MXTechnologiesOperationDefinitions.transactionRulesReadTransactionRule,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactionRules.readTransactionRule',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateTransactionRule: MXTechnologiesEndpoints['transactionRulesUpdateTransactionRule'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionRulesUpdateTransactionRule'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionRulesUpdateTransactionRule,
				MXTechnologiesEndpointOutputSchemas.transactionRulesUpdateTransactionRule,
				MXTechnologiesOperationDefinitions.transactionRulesUpdateTransactionRule,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactionRules.updateTransactionRule',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const deleteTransactionRule: MXTechnologiesEndpoints['transactionRulesDeleteTransactionRule'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'transactionRulesDeleteTransactionRule'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.transactionRulesDeleteTransactionRule,
				MXTechnologiesEndpointOutputSchemas.transactionRulesDeleteTransactionRule,
				MXTechnologiesOperationDefinitions.transactionRulesDeleteTransactionRule,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.transactionRules.deleteTransactionRule',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};
