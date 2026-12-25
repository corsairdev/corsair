import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest, recordId } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';
import {
	PagerdutyEndpointInputSchemas,
	PagerdutyEndpointOutputSchemas,
} from './types';

export const get: PagerdutyEndpoints['usersGet'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['usersGet']
	>(`users/${recordId(input.id)}`, ctx.key, {
		authType: ctx.options.authType,
		query: {
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.users.get',
		{ id: input.id },
		'completed',
	);
	return result;
};

export const getCurrent: PagerdutyEndpoints['usersGetCurrent'] = async (
	ctx,
	args,
) => {
	const input = PagerdutyEndpointInputSchemas.usersGetCurrent.parse(args);
	const result = PagerdutyEndpointOutputSchemas.usersGetCurrent.parse(
		await makePagerdutyRequest('users/me', ctx.key, {
			authType: ctx.options.authType,
			query: {
				...(input.include && { 'include[]': input.include }),
			},
		}),
	);

	await logEventFromContext(ctx, 'pagerduty.users.getCurrent', {}, 'completed');
	return result;
};

export const list: PagerdutyEndpoints['usersList'] = async (ctx, args) => {
	const input = PagerdutyEndpointInputSchemas.usersList.parse(args);
	const result = PagerdutyEndpointOutputSchemas.usersList.parse(
		await makePagerdutyRequest('users', ctx.key, {
			authType: ctx.options.authType,
			query: {
				query: input.query,
				limit: input.limit,
				offset: input.offset,
				total: input.total,
				...(input.team_ids && { 'team_ids[]': input.team_ids }),
				...(input.include && { 'include[]': input.include }),
			},
		}),
	);

	await logEventFromContext(
		ctx,
		'pagerduty.users.list',
		{ limit: input.limit, offset: input.offset },
		'completed',
	);
	return result;
};
