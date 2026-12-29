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

export const listUsers: MXTechnologiesEndpoints['dataExchangeListUsers'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeListUsers'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeListUsers,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListUsers,
			MXTechnologiesOperationDefinitions.dataExchangeListUsers,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.listUsers',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readUser: MXTechnologiesEndpoints['dataExchangeReadUser'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'dataExchangeReadUser'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeReadUser,
		MXTechnologiesEndpointOutputSchemas.dataExchangeReadUser,
		MXTechnologiesOperationDefinitions.dataExchangeReadUser,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.dataExchange.readUser',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const listAccounts: MXTechnologiesEndpoints['dataExchangeListAccounts'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeListAccounts'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeListAccounts,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListAccounts,
			MXTechnologiesOperationDefinitions.dataExchangeListAccounts,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.listAccounts',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readAccount: MXTechnologiesEndpoints['dataExchangeReadAccount'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeReadAccount'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeReadAccount,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccount,
			MXTechnologiesOperationDefinitions.dataExchangeReadAccount,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.readAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readAccountPerMember: MXTechnologiesEndpoints['dataExchangeReadAccountPerMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeReadAccountPerMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeReadAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccountPerMember,
			MXTechnologiesOperationDefinitions.dataExchangeReadAccountPerMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.readAccountPerMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listGrantsByIssuer: MXTechnologiesEndpoints['dataExchangeListGrantsByIssuer'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeListGrantsByIssuer'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByIssuer,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByIssuer,
			MXTechnologiesOperationDefinitions.dataExchangeListGrantsByIssuer,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.listGrantsByIssuer',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readGrant: MXTechnologiesEndpoints['dataExchangeReadGrant'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeReadGrant'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeReadGrant,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadGrant,
			MXTechnologiesOperationDefinitions.dataExchangeReadGrant,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.readGrant',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listGrantsByGrantee: MXTechnologiesEndpoints['dataExchangeListGrantsByGrantee'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeListGrantsByGrantee'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByGrantee,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByGrantee,
			MXTechnologiesOperationDefinitions.dataExchangeListGrantsByGrantee,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.listGrantsByGrantee',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createToken: MXTechnologiesEndpoints['dataExchangeCreateToken'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeCreateToken'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeCreateToken,
			MXTechnologiesEndpointOutputSchemas.dataExchangeCreateToken,
			MXTechnologiesOperationDefinitions.dataExchangeCreateToken,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.createToken',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listTransactionsByUser: MXTechnologiesEndpoints['dataExchangeListTransactionsByUser'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'dataExchangeListTransactionsByUser'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByUser,
				MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByUser,
				MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByUser,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.listTransactionsByUser',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listTransactionsByAccount: MXTechnologiesEndpoints['dataExchangeListTransactionsByAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'dataExchangeListTransactionsByAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccount,
				MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccount,
				MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.listTransactionsByAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listTransactionsByAccountPerMember: MXTechnologiesEndpoints['dataExchangeListTransactionsByAccountPerMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'dataExchangeListTransactionsByAccountPerMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccountPerMember,
				MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccountPerMember,
				MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByAccountPerMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.listTransactionsByAccountPerMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readTransaction: MXTechnologiesEndpoints['dataExchangeReadTransaction'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'dataExchangeReadTransaction'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeReadTransaction,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransaction,
			MXTechnologiesOperationDefinitions.dataExchangeReadTransaction,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.readTransaction',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readTransactionByAccountPerMember: MXTechnologiesEndpoints['dataExchangeReadTransactionByAccountPerMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'dataExchangeReadTransactionByAccountPerMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.dataExchangeReadTransactionByAccountPerMember,
				MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransactionByAccountPerMember,
				MXTechnologiesOperationDefinitions.dataExchangeReadTransactionByAccountPerMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.dataExchange.readTransactionByAccountPerMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
