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

export const listUserAccounts: MXTechnologiesEndpoints['accountsListUserAccounts'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsListUserAccounts'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsListUserAccounts,
			MXTechnologiesEndpointOutputSchemas.accountsListUserAccounts,
			MXTechnologiesOperationDefinitions.accountsListUserAccounts,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.listUserAccounts',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createManualAccount: MXTechnologiesEndpoints['accountsCreateManualAccount'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsCreateManualAccount'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsCreateManualAccount,
			MXTechnologiesEndpointOutputSchemas.accountsCreateManualAccount,
			MXTechnologiesOperationDefinitions.accountsCreateManualAccount,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.createManualAccount',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readAccount: MXTechnologiesEndpoints['accountsReadAccount'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsReadAccount'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsReadAccount,
			MXTechnologiesEndpointOutputSchemas.accountsReadAccount,
			MXTechnologiesOperationDefinitions.accountsReadAccount,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.readAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const deleteManualAccount: MXTechnologiesEndpoints['accountsDeleteManualAccount'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsDeleteManualAccount'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsDeleteManualAccount,
			MXTechnologiesEndpointOutputSchemas.accountsDeleteManualAccount,
			MXTechnologiesOperationDefinitions.accountsDeleteManualAccount,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.deleteManualAccount',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const listAccountNumbersByAccount: MXTechnologiesEndpoints['accountsListAccountNumbersByAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'accountsListAccountNumbersByAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccount,
				MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccount,
				MXTechnologiesOperationDefinitions.accountsListAccountNumbersByAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.listAccountNumbersByAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listAccountNumbersByAccountPerMember: MXTechnologiesEndpoints['accountsListAccountNumbersByAccountPerMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'accountsListAccountNumbersByAccountPerMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccountPerMember,
				MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccountPerMember,
				MXTechnologiesOperationDefinitions.accountsListAccountNumbersByAccountPerMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.listAccountNumbersByAccountPerMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const blockAccount: MXTechnologiesEndpoints['accountsBlockAccount'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsBlockAccount'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsBlockAccount,
			MXTechnologiesEndpointOutputSchemas.accountsBlockAccount,
			MXTechnologiesOperationDefinitions.accountsBlockAccount,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.blockAccount',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const mergeAccounts: MXTechnologiesEndpoints['accountsMergeAccounts'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsMergeAccounts'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsMergeAccounts,
			MXTechnologiesEndpointOutputSchemas.accountsMergeAccounts,
			MXTechnologiesOperationDefinitions.accountsMergeAccounts,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.mergeAccounts',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listAccountBalancesByMonth: MXTechnologiesEndpoints['accountsListAccountBalancesByMonth'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'accountsListAccountBalancesByMonth'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.accountsListAccountBalancesByMonth,
				MXTechnologiesEndpointOutputSchemas.accountsListAccountBalancesByMonth,
				MXTechnologiesOperationDefinitions.accountsListAccountBalancesByMonth,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.listAccountBalancesByMonth',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listAccountNumbersByMember: MXTechnologiesEndpoints['accountsListAccountNumbersByMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'accountsListAccountNumbersByMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByMember,
				MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByMember,
				MXTechnologiesOperationDefinitions.accountsListAccountNumbersByMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.listAccountNumbersByMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listAccountOwnersByMember: MXTechnologiesEndpoints['accountsListAccountOwnersByMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'accountsListAccountOwnersByMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.accountsListAccountOwnersByMember,
				MXTechnologiesEndpointOutputSchemas.accountsListAccountOwnersByMember,
				MXTechnologiesOperationDefinitions.accountsListAccountOwnersByMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.listAccountOwnersByMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listMemberAccounts: MXTechnologiesEndpoints['accountsListMemberAccounts'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsListMemberAccounts'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsListMemberAccounts,
			MXTechnologiesEndpointOutputSchemas.accountsListMemberAccounts,
			MXTechnologiesOperationDefinitions.accountsListMemberAccounts,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.listMemberAccounts',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readAccountByMember: MXTechnologiesEndpoints['accountsReadAccountByMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsReadAccountByMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsReadAccountByMember,
			MXTechnologiesEndpointOutputSchemas.accountsReadAccountByMember,
			MXTechnologiesOperationDefinitions.accountsReadAccountByMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.readAccountByMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateAccountByMember: MXTechnologiesEndpoints['accountsUpdateAccountByMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'accountsUpdateAccountByMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.accountsUpdateAccountByMember,
			MXTechnologiesEndpointOutputSchemas.accountsUpdateAccountByMember,
			MXTechnologiesOperationDefinitions.accountsUpdateAccountByMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.accounts.updateAccountByMember',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};
