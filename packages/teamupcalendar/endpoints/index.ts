import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TeamupcalendarContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	teamupcalendarEndpointInputSchemas as inputs,
	teamupcalendarEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TeamupcalendarContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Teamup Calendar ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so any readable answer that reports no error means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Teamup Calendar ${id} answered in a shape this operation does not know, at ${place}.`
					: `Teamup Calendar accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	calendar: { get: operation('calendar.get') },
	attachments: { upload: operation('attachments.upload') },
	comments: {
		create: operation('comments.create'),
		update: operation('comments.update'),
		delete: operation('comments.delete'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		update: operation('events.update'),
		delete: operation('events.delete'),
		getPageUrl: operation('events.getPageUrl'),
		undo: operation('events.undo'),
		exportIcs: operation('events.exportIcs'),
		listChanged: operation('events.listChanged'),
		search: operation('events.search'),
	},
	reminders: {
		listDefaults: operation('reminders.listDefaults'),
		getDefaults: operation('reminders.getDefaults'),
		setDefaults: operation('reminders.setDefaults'),
		setForEvent: operation('reminders.setForEvent'),
	},
	signups: {
		list: operation('signups.list'),
		create: operation('signups.create'),
		update: operation('signups.update'),
		delete: operation('signups.delete'),
	},
	keys: {
		list: operation('keys.list'),
		create: operation('keys.create'),
		get: operation('keys.get'),
		update: operation('keys.update'),
		delete: operation('keys.delete'),
	},
	subcalendars: {
		list: operation('subcalendars.list'),
		create: operation('subcalendars.create'),
		get: operation('subcalendars.get'),
		update: operation('subcalendars.update'),
		delete: operation('subcalendars.delete'),
	},
};
