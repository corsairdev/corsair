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

export const listTags: MXTechnologiesEndpoints['tagsListTags'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'tagsListTags'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.tagsListTags,
		MXTechnologiesEndpointOutputSchemas.tagsListTags,
		MXTechnologiesOperationDefinitions.tagsListTags,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.tags.listTags',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const createTag: MXTechnologiesEndpoints['tagsCreateTag'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'tagsCreateTag'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.tagsCreateTag,
		MXTechnologiesEndpointOutputSchemas.tagsCreateTag,
		MXTechnologiesOperationDefinitions.tagsCreateTag,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.tags.createTag',
		{ method: 'POST' },
		'completed',
	);
	return result;
};

export const readTag: MXTechnologiesEndpoints['tagsReadTag'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'tagsReadTag'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.tagsReadTag,
		MXTechnologiesEndpointOutputSchemas.tagsReadTag,
		MXTechnologiesOperationDefinitions.tagsReadTag,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.tags.readTag',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const updateTag: MXTechnologiesEndpoints['tagsUpdateTag'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'tagsUpdateTag'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.tagsUpdateTag,
		MXTechnologiesEndpointOutputSchemas.tagsUpdateTag,
		MXTechnologiesOperationDefinitions.tagsUpdateTag,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.tags.updateTag',
		{ method: 'PUT' },
		'completed',
	);
	return result;
};

export const deleteTag: MXTechnologiesEndpoints['tagsDeleteTag'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'tagsDeleteTag'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.tagsDeleteTag,
		MXTechnologiesEndpointOutputSchemas.tagsDeleteTag,
		MXTechnologiesOperationDefinitions.tagsDeleteTag,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.tags.deleteTag',
		{ method: 'DELETE' },
		'completed',
	);
	return result;
};
