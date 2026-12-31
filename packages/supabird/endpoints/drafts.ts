import { logEventFromContext } from 'corsair/core';
import type { SupabirdEndpoints } from '..';
import { makeSupabirdRequest, parseWriteResponse } from '../client';
import {
	SupabirdEndpointInputSchemas as inputs,
	SupabirdEndpointOutputSchemas as outputs,
} from './types';

export const list: SupabirdEndpoints['draftsList'] = async (ctx, input) => {
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: '/drafts',
		query: inputs.draftsList.parse(input),
	});
	await logEventFromContext(ctx, 'supabird.drafts.list', {}, 'completed');
	return outputs.draftsList.parse(response);
};

export const create: SupabirdEndpoints['draftsCreate'] = async (ctx, input) => {
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'POST',
		path: '/drafts',
		body: inputs.draftsCreate.parse(input),
		checkWith: 'drafts.list',
	});
	await logEventFromContext(ctx, 'supabird.drafts.create', {}, 'completed');
	return parseWriteResponse(outputs.draftsCreate, response, 'drafts.list');
};

export const schedule: SupabirdEndpoints['draftsSchedule'] = async (
	ctx,
	input,
) => {
	const { id, ...body } = inputs.draftsSchedule.parse(input);
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'POST',
		path: `/posts/${id}/schedule`,
		body,
		checkWith: 'posts.listScheduled',
	});
	await logEventFromContext(
		ctx,
		'supabird.drafts.schedule',
		{ id },
		'completed',
	);
	return parseWriteResponse(
		outputs.draftsSchedule,
		response,
		'posts.listScheduled',
	);
};
