import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';

export const list: PagerdutyEndpoints['schedulesList'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['schedulesList']
	>('schedules', ctx.key, {
		authType: ctx.options.authType,
		query: {
			query: input.query,
			limit: input.limit,
			offset: input.offset,
			total: input.total,
			time_zone: input.time_zone,
			since: input.since,
			until: input.until,
			include_next_oncall_for_user: input.include_next_oncall_for_user,
			...(input.team_ids && { 'team_ids[]': input.team_ids }),
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.schedules.list',
		{ limit: input.limit, offset: input.offset },
		'completed',
	);
	return result;
};

export const get: PagerdutyEndpoints['schedulesGet'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['schedulesGet']
	>(`schedules/${encodeURIComponent(input.id)}`, ctx.key, {
		authType: ctx.options.authType,
		query: {
			time_zone: input.time_zone,
			since: input.since,
			until: input.until,
			overflow: input.overflow,
			include_next_oncall_for_user: input.include_next_oncall_for_user,
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.schedules.get',
		{ id: input.id },
		'completed',
	);
	return result;
};

export const listUsers: PagerdutyEndpoints['schedulesListUsers'] = async (
	ctx,
	input,
) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['schedulesListUsers']
	>(`schedules/${encodeURIComponent(input.id)}/users`, ctx.key, {
		authType: ctx.options.authType,
		query: {
			since: input.since,
			until: input.until,
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.schedules.listUsers',
		{ id: input.id },
		'completed',
	);
	return result;
};
