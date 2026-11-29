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

export const listTaggings: MXTechnologiesEndpoints['taggingsListTaggings'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'taggingsListTaggings'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.taggingsListTaggings,
			MXTechnologiesEndpointOutputSchemas.taggingsListTaggings,
			MXTechnologiesOperationDefinitions.taggingsListTaggings,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.taggings.listTaggings',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const createTagging: MXTechnologiesEndpoints['taggingsCreateTagging'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'taggingsCreateTagging'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.taggingsCreateTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsCreateTagging,
			MXTechnologiesOperationDefinitions.taggingsCreateTagging,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.taggings.createTagging',
			{ method: 'POST' },
			'completed',
		);
		return result;
	};

export const readTagging: MXTechnologiesEndpoints['taggingsReadTagging'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'taggingsReadTagging'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.taggingsReadTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsReadTagging,
			MXTechnologiesOperationDefinitions.taggingsReadTagging,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.taggings.readTagging',
			{ method: 'GET' },
			'completed',
		);
		return result;
	};

export const updateTagging: MXTechnologiesEndpoints['taggingsUpdateTagging'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'taggingsUpdateTagging'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.taggingsUpdateTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsUpdateTagging,
			MXTechnologiesOperationDefinitions.taggingsUpdateTagging,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.taggings.updateTagging',
			{ method: 'PUT' },
			'completed',
		);
		return result;
	};

export const deleteTagging: MXTechnologiesEndpoints['taggingsDeleteTagging'] =
	async (ctx, input) => {
		const result = await executeMXOperation<'taggingsDeleteTagging'>(
			{ key: ctx.key, environment: ctx.options.environment },
			input,
			MXTechnologiesEndpointInputSchemas.taggingsDeleteTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsDeleteTagging,
			MXTechnologiesOperationDefinitions.taggingsDeleteTagging,
		);
		await logEventFromContext(
			ctx,
			'mxtechnologies.taggings.deleteTagging',
			{ method: 'DELETE' },
			'completed',
		);
		return result;
	};
