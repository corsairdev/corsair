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

export const listMembers: MXTechnologiesEndpoints['membersListMembers'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersListMembers'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersListMembers,
			MXTechnologiesEndpointOutputSchemas.membersListMembers,
			MXTechnologiesOperationDefinitions.membersListMembers,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.listMembers',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createMember: MXTechnologiesEndpoints['membersCreateMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersCreateMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersCreateMember,
			MXTechnologiesEndpointOutputSchemas.membersCreateMember,
			MXTechnologiesOperationDefinitions.membersCreateMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.createMember',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readMember: MXTechnologiesEndpoints['membersReadMember'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'membersReadMember'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.membersReadMember,
		MXTechnologiesEndpointOutputSchemas.membersReadMember,
		MXTechnologiesOperationDefinitions.membersReadMember,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.members.readMember',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const updateMember: MXTechnologiesEndpoints['membersUpdateMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersUpdateMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersUpdateMember,
			MXTechnologiesEndpointOutputSchemas.membersUpdateMember,
			MXTechnologiesOperationDefinitions.membersUpdateMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.updateMember',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const deleteMember: MXTechnologiesEndpoints['membersDeleteMember'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersDeleteMember'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersDeleteMember,
			MXTechnologiesEndpointOutputSchemas.membersDeleteMember,
			MXTechnologiesOperationDefinitions.membersDeleteMember,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.deleteMember',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};

export const accountVerification: MXTechnologiesEndpoints['membersAccountVerification'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersAccountVerification'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersAccountVerification,
			MXTechnologiesEndpointOutputSchemas.membersAccountVerification,
			MXTechnologiesOperationDefinitions.membersAccountVerification,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.accountVerification',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const aggregateAccountBalances: MXTechnologiesEndpoints['membersAggregateAccountBalances'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersAggregateAccountBalances'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersAggregateAccountBalances,
			MXTechnologiesEndpointOutputSchemas.membersAggregateAccountBalances,
			MXTechnologiesOperationDefinitions.membersAggregateAccountBalances,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.aggregateAccountBalances',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const listMemberChallenges: MXTechnologiesEndpoints['membersListMemberChallenges'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersListMemberChallenges'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersListMemberChallenges,
			MXTechnologiesEndpointOutputSchemas.membersListMemberChallenges,
			MXTechnologiesOperationDefinitions.membersListMemberChallenges,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.listMemberChallenges',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listMemberCredentials: MXTechnologiesEndpoints['membersListMemberCredentials'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersListMemberCredentials'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersListMemberCredentials,
			MXTechnologiesEndpointOutputSchemas.membersListMemberCredentials,
			MXTechnologiesOperationDefinitions.membersListMemberCredentials,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.listMemberCredentials',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const identityVerification: MXTechnologiesEndpoints['membersIdentityVerification'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersIdentityVerification'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersIdentityVerification,
			MXTechnologiesEndpointOutputSchemas.membersIdentityVerification,
			MXTechnologiesOperationDefinitions.membersIdentityVerification,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.identityVerification',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const resumeAggregation: MXTechnologiesEndpoints['membersResumeAggregation'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersResumeAggregation'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersResumeAggregation,
			MXTechnologiesEndpointOutputSchemas.membersResumeAggregation,
			MXTechnologiesOperationDefinitions.membersResumeAggregation,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.resumeAggregation',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const readMemberStatus: MXTechnologiesEndpoints['membersReadMemberStatus'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersReadMemberStatus'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersReadMemberStatus,
			MXTechnologiesEndpointOutputSchemas.membersReadMemberStatus,
			MXTechnologiesOperationDefinitions.membersReadMemberStatus,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.readMemberStatus',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const aggregateTransactions: MXTechnologiesEndpoints['membersAggregateTransactions'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'membersAggregateTransactions'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.membersAggregateTransactions,
			MXTechnologiesEndpointOutputSchemas.membersAggregateTransactions,
			MXTechnologiesOperationDefinitions.membersAggregateTransactions,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.aggregateTransactions',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const aggregateTransactionHistory: MXTechnologiesEndpoints['membersAggregateTransactionHistory'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'membersAggregateTransactionHistory'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.membersAggregateTransactionHistory,
				MXTechnologiesEndpointOutputSchemas.membersAggregateTransactionHistory,
				MXTechnologiesOperationDefinitions.membersAggregateTransactionHistory,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.members.aggregateTransactionHistory',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};
