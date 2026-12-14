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

export const readMerchantLocation: MXTechnologiesEndpoints['merchantsReadMerchantLocation'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'merchantsReadMerchantLocation'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.merchantsReadMerchantLocation,
			MXTechnologiesEndpointOutputSchemas.merchantsReadMerchantLocation,
			MXTechnologiesOperationDefinitions.merchantsReadMerchantLocation,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.merchants.readMerchantLocation',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const listMerchants: MXTechnologiesEndpoints['merchantsListMerchants'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'merchantsListMerchants'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.merchantsListMerchants,
			MXTechnologiesEndpointOutputSchemas.merchantsListMerchants,
			MXTechnologiesOperationDefinitions.merchantsListMerchants,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.merchants.listMerchants',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const readMerchant: MXTechnologiesEndpoints['merchantsReadMerchant'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'merchantsReadMerchant'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.merchantsReadMerchant,
			MXTechnologiesEndpointOutputSchemas.merchantsReadMerchant,
			MXTechnologiesOperationDefinitions.merchantsReadMerchant,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.merchants.readMerchant',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};
