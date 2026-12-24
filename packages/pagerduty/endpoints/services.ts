import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';

export const list: PagerdutyEndpoints['servicesList'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['servicesList']
	>('services', ctx.key, {
		authType: ctx.options.authType,
		query: {
			query: input.query,
			name: input.name,
			limit: input.limit,
			offset: input.offset,
			total: input.total,
			time_zone: input.time_zone,
			sort_by: input.sort_by,
			...(input.team_ids && { 'team_ids[]': input.team_ids }),
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.services.list',
		{ limit: input.limit, offset: input.offset },
		'completed',
	);
	return result;
};

export const get: PagerdutyEndpoints['servicesGet'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['servicesGet']
	>(`services/${encodeURIComponent(input.id)}`, ctx.key, {
		authType: ctx.options.authType,
		query: {
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.services.get',
		{ id: input.id },
		'completed',
	);
	return result;
};
