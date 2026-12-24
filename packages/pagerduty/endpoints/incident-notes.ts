import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest, recordId } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';

export const create: PagerdutyEndpoints['incidentNotesCreate'] = async (
	ctx,
	input,
) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['incidentNotesCreate']
	>(`incidents/${recordId(input.incident_id)}/notes`, ctx.key, {
		authType: ctx.options.authType,
		method: 'POST',
		from: input.from,
		body: {
			note: {
				content: input.content,
			},
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.incidentNotes.create',
		{ incident_id: input.incident_id },
		'completed',
	);
	return result;
};

export const list: PagerdutyEndpoints['incidentNotesList'] = async (
	ctx,
	input,
) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['incidentNotesList']
	>(`incidents/${recordId(input.incident_id)}/notes`, ctx.key, {
		authType: ctx.options.authType,
		query: {
			limit: input.limit,
			offset: input.offset,
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.incidentNotes.list',
		{ incident_id: input.incident_id },
		'completed',
	);
	return result;
};
