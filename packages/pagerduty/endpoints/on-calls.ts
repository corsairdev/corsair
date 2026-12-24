import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';

export const list: PagerdutyEndpoints['onCallsList'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['onCallsList']
	>('oncalls', ctx.key, {
		authType: ctx.options.authType,
		query: {
			limit: input.limit,
			offset: input.offset,
			total: input.total,
			time_zone: input.time_zone,
			since: input.since,
			until: input.until,
			earliest: input.earliest,
			...(input.user_ids && { 'user_ids[]': input.user_ids }),
			...(input.escalation_policy_ids && {
				'escalation_policy_ids[]': input.escalation_policy_ids,
			}),
			...(input.schedule_ids && { 'schedule_ids[]': input.schedule_ids }),
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.onCalls.list',
		{ limit: input.limit, offset: input.offset },
		'completed',
	);
	return result;
};
