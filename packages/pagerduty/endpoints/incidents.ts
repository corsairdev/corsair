import { logEventFromContext } from 'corsair/core';
import { makePagerdutyRequest, recordId } from '../client';
import type { PagerdutyEndpoints } from '../index';
import type { PagerdutyEndpointOutputs } from './types';

export const create: PagerdutyEndpoints['incidentsCreate'] = async (
	ctx,
	input,
) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['incidentsCreate']
	>('incidents', ctx.key, {
		authType: ctx.options.authType,
		method: 'POST',
		from: input.from,
		body: {
			incident: {
				type: 'incident',
				...input,
			},
		},
	});

	if (result.incident && ctx.db.incidents) {
		try {
			await ctx.db.incidents.upsertByEntityId(result.incident.id, {
				...result.incident,
				created_at: result.incident.created_at
					? new Date(result.incident.created_at)
					: new Date(),
				updated_at: result.incident.updated_at
					? new Date(result.incident.updated_at)
					: new Date(),
				resolved_at: result.incident.resolved_at
					? new Date(result.incident.resolved_at)
					: null,
			});
		} catch (error) {
			console.warn('Failed to save incident to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'pagerduty.incidents.create',
		{ title: input.title },
		'completed',
	);
	return result;
};

export const get: PagerdutyEndpoints['incidentsGet'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['incidentsGet']
	>(`incidents/${recordId(input.id)}`, ctx.key, {
		authType: ctx.options.authType,
	});

	await logEventFromContext(
		ctx,
		'pagerduty.incidents.get',
		{ id: input.id },
		'completed',
	);
	return result;
};

export const list: PagerdutyEndpoints['incidentsList'] = async (ctx, input) => {
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['incidentsList']
	>('incidents', ctx.key, {
		authType: ctx.options.authType,
		query: {
			limit: input.limit,
			offset: input.offset,
			since: input.since,
			until: input.until,
			sort_by: input.sort_by,
			...(input.statuses && { 'statuses[]': input.statuses }),
			...(input.urgencies && { 'urgencies[]': input.urgencies }),
			...(input.service_ids && {
				'service_ids[]': input.service_ids,
			}),
			...(input.team_ids && { 'team_ids[]': input.team_ids }),
		},
	});

	await logEventFromContext(
		ctx,
		'pagerduty.incidents.list',
		{ limit: input.limit, offset: input.offset },
		'completed',
	);
	return result;
};

export const update: PagerdutyEndpoints['incidentsUpdate'] = async (
	ctx,
	input,
) => {
	const { id, from, ...fields } = input;
	const result = await makePagerdutyRequest<
		PagerdutyEndpointOutputs['incidentsUpdate']
	>(`incidents/${recordId(id)}`, ctx.key, {
		authType: ctx.options.authType,
		method: 'PUT',
		from,
		body: {
			incident: {
				type: 'incident',
				...fields,
			},
		},
	});

	if (result.incident && ctx.db.incidents) {
		try {
			await ctx.db.incidents.upsertByEntityId(result.incident.id, {
				...result.incident,
				created_at: result.incident.created_at
					? new Date(result.incident.created_at)
					: new Date(),
				updated_at: result.incident.updated_at
					? new Date(result.incident.updated_at)
					: new Date(),
				resolved_at: result.incident.resolved_at
					? new Date(result.incident.resolved_at)
					: null,
			});
		} catch (error) {
			console.warn('Failed to update incident in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'pagerduty.incidents.update',
		{ id, ...fields },
		'completed',
	);
	return result;
};
