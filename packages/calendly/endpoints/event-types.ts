import { logEventFromContext } from 'corsair/core';
import { makeCalendlyRequest } from '../client';
import type { CalendlyEndpoints } from '../index';
import type { CalendlyEndpointOutputs } from './types';

export const get: CalendlyEndpoints['eventTypesGet'] = async (ctx, input) => {
	const { uuid, ...query } = input;
	const result = await makeCalendlyRequest<
		CalendlyEndpointOutputs['eventTypesGet']
	>(`event_types/${uuid}`, ctx.key, {
		query,
		method: 'GET',
	});

	if (result.resource && ctx.db.eventTypes) {
		try {
			const uriParts = result.resource.uri.split('/');
			// URI always has at least one segment; last segment is the UUID
			const id = uriParts[uriParts.length - 1]!;
			await ctx.db.eventTypes.upsertByEntityId(id, {
				id,
				...result.resource,
				description_plain: result.resource.description_plain ?? '',
				created_at: result.resource.created_at
					? new Date(result.resource.created_at)
					: null,
				updated_at: result.resource.updated_at
					? new Date(result.resource.updated_at)
					: null,
			});
		} catch (error) {
			console.warn('Failed to save event type to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'calendly.eventTypes.get',
		{ ...input },
		'completed',
	);
	return result;
};

export const list: CalendlyEndpoints['eventTypesList'] = async (ctx, input) => {
	const result = await makeCalendlyRequest<
		CalendlyEndpointOutputs['eventTypesList']
	>('event_types', ctx.key, {
		method: 'GET',
		query: input,
	});

	if (result.collection && ctx.db.eventTypes) {
		try {
			for (const eventType of result.collection) {
				const uriParts = eventType.uri.split('/');
				// URI always has at least one segment; last segment is the UUID
				const id = uriParts[uriParts.length - 1]!;
				await ctx.db.eventTypes.upsertByEntityId(id, {
					id,
					...eventType,
					description_plain: eventType.description_plain ?? '',
					created_at: eventType.created_at
						? new Date(eventType.created_at)
						: null,
					updated_at: eventType.updated_at
						? new Date(eventType.updated_at)
						: null,
				});
			}
		} catch (error) {
			console.warn('Failed to save event types to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'calendly.eventTypes.list',
		{ ...input },
		'completed',
	);
	return result;
};

export const create: CalendlyEndpoints['eventTypesCreate'] = async (
	ctx,
	input,
) => {
	const result = await makeCalendlyRequest<
		CalendlyEndpointOutputs['eventTypesCreate']
	>('event_types', ctx.key, {
		method: 'POST',
		body: input,
	});

	if (result.resource && ctx.db.eventTypes) {
		try {
			const uriParts = result.resource.uri.split('/');
			// URI always has at least one segment; last segment is the UUID
			const id = uriParts[uriParts.length - 1]!;
			await ctx.db.eventTypes.upsertByEntityId(id, {
				id,
				...result.resource,
				description_plain: result.resource.description_plain ?? '',
				created_at: result.resource.created_at
					? new Date(result.resource.created_at)
					: null,
				updated_at: result.resource.updated_at
					? new Date(result.resource.updated_at)
					: null,
			});
		} catch (error) {
			console.warn('Failed to save event type to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'calendly.eventTypes.create',
		{ ...input },
		'completed',
	);
	return result;
};

export const createOneOff: CalendlyEndpoints['eventTypesCreateOneOff'] = async (
	ctx,
	input,
) => {
	const result = await makeCalendlyRequest<
		CalendlyEndpointOutputs['eventTypesCreateOneOff']
	>('one_off_event_types', ctx.key, {
		method: 'POST',
		body: input,
	});

	if (result.resource?.uri && ctx.db.eventTypes) {
		try {
			const uriParts = result.resource.uri.split('/');
			// URI always has at least one segment; last segment is the UUID
			const id = uriParts[uriParts.length - 1]!;
			await ctx.db.eventTypes.upsertByEntityId(id, {
				id,
				uri: result.resource.uri,
				scheduling_url: result.resource.scheduling_url,
			});
		} catch (error) {
			console.warn('Failed to save one-off event type to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'calendly.eventTypes.createOneOff',
		{ ...input },
		'completed',
	);
	return result;
};

export const update: CalendlyEndpoints['eventTypesUpdate'] = async (
	ctx,
	input,
) => {
	const { uuid, ...body } = input;
	const result = await makeCalendlyRequest<
		CalendlyEndpointOutputs['eventTypesUpdate']
	>(`event_types/${uuid}`, ctx.key, {
		method: 'PATCH',
		body,
	});

	if (result.resource && ctx.db.eventTypes) {
		try {
			await ctx.db.eventTypes.upsertByEntityId(uuid, {
				id: uuid,
				...result.resource,
				description_plain: result.resource.description_plain ?? '',
				created_at: result.resource.created_at
					? new Date(result.resource.created_at)
					: null,
				updated_at: result.resource.updated_at
					? new Date(result.resource.updated_at)
					: null,
			});
		} catch (error) {
			console.warn('Failed to update event type in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'calendly.eventTypes.update',
		{ ...input },
		'completed',
	);
	return result;
};

export const updateAvailability: CalendlyEndpoints['eventTypesUpdateAvailability'] =
	async (ctx, input) => {
		const {
			uuid,
			rules,
			timezone,
			user_availability_schedule,
			user,
			availability_setting,
		} = input;
		// Calendly takes one mode per request: a named schedule, or custom hours
		// (rules and/or timezone). Both or neither is a 400 there; say so here.
		const customHours = rules !== undefined || timezone !== undefined;
		if (user_availability_schedule && customHours) {
			throw new Error(
				'Pass either user_availability_schedule or rules/timezone, not both',
			);
		}
		if (!user_availability_schedule && !customHours) {
			throw new Error(
				'Pass user_availability_schedule, or rules and/or timezone',
			);
		}
		const eventType = uuid.startsWith('https://')
			? uuid
			: `https://api.calendly.com/event_types/${uuid}`;
		// The client sends query params only on GET and DELETE, so the
		// event_type filter this PATCH needs goes in the path.
		const result = await makeCalendlyRequest<
			CalendlyEndpointOutputs['eventTypesUpdateAvailability']
		>(
			`event_type_availability_schedules?event_type=${encodeURIComponent(eventType)}`,
			ctx.key,
			{
				method: 'PATCH',
				body: {
					availability_rule: {
						...(rules ? { rules } : {}),
						...(timezone ? { timezone } : {}),
						...(user_availability_schedule
							? { user_availability_schedule }
							: {}),
						...(user ? { user } : {}),
					},
					...(availability_setting ? { availability_setting } : {}),
				},
			},
		);

		await logEventFromContext(
			ctx,
			'calendly.eventTypes.updateAvailability',
			{ ...input },
			'completed',
		);
		return result;
	};

export const listAvailableTimes: CalendlyEndpoints['eventTypesListAvailableTimes'] =
	async (ctx, input) => {
		const result = await makeCalendlyRequest<
			CalendlyEndpointOutputs['eventTypesListAvailableTimes']
		>('event_type_available_times', ctx.key, {
			method: 'GET',
			query: input,
		});

		await logEventFromContext(
			ctx,
			'calendly.eventTypes.listAvailableTimes',
			{ ...input },
			'completed',
		);
		return result;
	};

export const listHosts: CalendlyEndpoints['eventTypesListHosts'] = async (
	ctx,
	input,
) => {
	const result = await makeCalendlyRequest<
		CalendlyEndpointOutputs['eventTypesListHosts']
	>('event_type_memberships', ctx.key, {
		method: 'GET',
		query: input,
	});

	await logEventFromContext(
		ctx,
		'calendly.eventTypes.listHosts',
		{ ...input },
		'completed',
	);
	return result;
};
