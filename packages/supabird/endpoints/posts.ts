import { logEventFromContext } from 'corsair/core';
import type { SupabirdEndpoints } from '..';
import { makeSupabirdRequest, parseWriteResponse } from '../client';
import {
	SupabirdEndpointInputSchemas as inputs,
	SupabirdEndpointOutputSchemas as outputs,
} from './types';

export const listScheduled: SupabirdEndpoints['postsListScheduled'] = async (
	ctx,
	input,
) => {
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: '/posts/scheduled',
		query: inputs.postsListScheduled.parse(input),
	});
	await logEventFromContext(
		ctx,
		'supabird.posts.listScheduled',
		{},
		'completed',
	);
	return outputs.postsListScheduled.parse(response);
};

export const listPublished: SupabirdEndpoints['postsListPublished'] = async (
	ctx,
	input,
) => {
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: '/posts/published',
		query: inputs.postsListPublished.parse(input),
	});
	await logEventFromContext(
		ctx,
		'supabird.posts.listPublished',
		{},
		'completed',
	);
	return outputs.postsListPublished.parse(response);
};

export const get: SupabirdEndpoints['postsGet'] = async (ctx, input) => {
	const { id } = inputs.postsGet.parse(input);
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: `/posts/${id}`,
	});
	await logEventFromContext(ctx, 'supabird.posts.get', { id }, 'completed');
	return outputs.postsGet.parse(response);
};

export const schedule: SupabirdEndpoints['postsSchedule'] = async (
	ctx,
	input,
) => {
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'POST',
		path: '/posts',
		// Parsed again here: a call without a time must never reach the API.
		body: inputs.postsSchedule.parse(input),
		checkWith: 'posts.listScheduled',
	});
	await logEventFromContext(ctx, 'supabird.posts.schedule', {}, 'completed');
	return parseWriteResponse(
		outputs.postsSchedule,
		response,
		'posts.listScheduled',
	);
};

export const unschedule: SupabirdEndpoints['postsUnschedule'] = async (
	ctx,
	input,
) => {
	const { id } = inputs.postsUnschedule.parse(input);
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'DELETE',
		path: `/posts/${id}`,
	});
	await logEventFromContext(
		ctx,
		'supabird.posts.unschedule',
		{ id },
		'completed',
	);
	return outputs.postsUnschedule.parse(response);
};
