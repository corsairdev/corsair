import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest, recordId } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';

export const get: PagerdutyEndpoints['logEntriesGet'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['logEntriesGet']
	>(`log_entries/${recordId(input.id)}`, ctx.key, {
		authType: ctx.options.authType,
		query: {
			...(input.include && { 'include[]': input.include }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.logEntries.get',
		{ id: input.id },
		'completed',
	);
	return result;
};

export const list: PagerdutyEndpoints['logEntriesList'] = async (
	ctx,
	input,
) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['logEntriesList']
	>('log_entries', ctx.key, {
		authType: ctx.options.authType,
		query: {
			limit: input.limit,
			offset: input.offset,
			since: input.since,
			until: input.until,
			is_overview: input.is_overview,
			...(input.include && { 'include[]': input.include }),
			...(input.team_ids && { 'team_ids[]': input.team_ids }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.logEntries.list',
		{ limit: input.limit, offset: input.offset },
		'completed',
	);
	return result;
};
