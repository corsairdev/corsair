import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';

export const list: PagerdutyEndpoints['escalationPoliciesList'] = async (
	ctx,
	input,
) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['escalationPoliciesList']
	>('escalation_policies', ctx.key, {
		authType: ctx.options.authType,
		query: {
			query: input.query,
			limit: input.limit,
			offset: input.offset,
			total: input.total,
			sort_by: input.sort_by,
			...(input.user_ids && { 'user_ids[]': input.user_ids }),
			...(input.team_ids && { 'team_ids[]': input.team_ids }),
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.escalationPolicies.list',
		{ limit: input.limit, offset: input.offset },
		'completed',
	);
	return result;
};

export const get: PagerdutyEndpoints['escalationPoliciesGet'] = async (
	ctx,
	input,
) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['escalationPoliciesGet']
	>(`escalation_policies/${encodeURIComponent(input.id)}`, ctx.key, {
		authType: ctx.options.authType,
		query: {
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.escalationPolicies.get',
		{ id: input.id },
		'completed',
	);
	return result;
};
