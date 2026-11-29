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

export const listHoldingsByMember: MXTechnologiesEndpoints['investmentHoldingsListHoldingsByMember'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'investmentHoldingsListHoldingsByMember'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByMember,
				MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByMember,
				MXTechnologiesOperationDefinitions.investmentHoldingsListHoldingsByMember,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.investmentHoldings.listHoldingsByMember',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listHoldings: MXTechnologiesEndpoints['investmentHoldingsListHoldings'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'investmentHoldingsListHoldings'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldings,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldings,
			MXTechnologiesOperationDefinitions.investmentHoldingsListHoldings,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.investmentHoldings.listHoldings',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readHolding: MXTechnologiesEndpoints['investmentHoldingsReadHolding'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'investmentHoldingsReadHolding'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.investmentHoldingsReadHolding,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsReadHolding,
			MXTechnologiesOperationDefinitions.investmentHoldingsReadHolding,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.investmentHoldings.readHolding',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listHoldingsByAccount: MXTechnologiesEndpoints['investmentHoldingsListHoldingsByAccount'] =
	async (ctx, input) => {
		const result =
			await executeMXOperation<'investmentHoldingsListHoldingsByAccount'>(
				{ key: ctx.key, environment: ctx.options.environment },
				input,
				MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByAccount,
				MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByAccount,
				MXTechnologiesOperationDefinitions.investmentHoldingsListHoldingsByAccount,
			);
		await logEventFromContext(
			ctx,
			'mxtechnologies.investmentHoldings.listHoldingsByAccount',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const deactivateUser: MXTechnologiesEndpoints['investmentHoldingsDeactivateUser'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'investmentHoldingsDeactivateUser'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.investmentHoldingsDeactivateUser,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsDeactivateUser,
			MXTechnologiesOperationDefinitions.investmentHoldingsDeactivateUser,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.investmentHoldings.deactivateUser',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
