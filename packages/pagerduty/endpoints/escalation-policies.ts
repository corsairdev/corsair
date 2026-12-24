import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest, recordId } from '../client';
import type { PagerdutyEndpoints } from '../index';
import {
	PagerdutyEndpointInputSchemas,
	PagerdutyEndpointOutputSchemas,
} from './types';

export const list: PagerdutyEndpoints['escalationPoliciesList'] = async (
	ctx,
	args,
) => {
	const input =
		PagerdutyEndpointInputSchemas.escalationPoliciesList.parse(args);
	const result = PagerdutyEndpointOutputSchemas.escalationPoliciesList.parse(
		await makePagerdutyRequest('escalation_policies', ctx.key, {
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
		}),
	);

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
	args,
) => {
	const input = PagerdutyEndpointInputSchemas.escalationPoliciesGet.parse(args);
	const result = PagerdutyEndpointOutputSchemas.escalationPoliciesGet.parse(
		await makePagerdutyRequest(
			`escalation_policies/${recordId(input.id)}`,
			ctx.key,
			{
				authType: ctx.options.authType,
				query: {
					...(input.include && { 'include[]': input.include }),
				},
			},
		),
	);

	await logEventFromContext(
		ctx,
		'pagerduty.escalationPolicies.get',
		{ id: input.id },
		'completed',
	);
	return result;
};
