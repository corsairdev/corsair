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

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TeamupcalendarContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Teamup Calendar ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. An argument given as undefined counts as left out.
		// A record that was read comes back whole: what only the read has, and its empty values, stay here.
		const route: Route = routes[id];
		const given = Object.fromEntries(
			Object.entries(input.data as Record<string, unknown>).filter(
				([name, value]) =>
					value !== undefined &&
					!route.readOnly?.includes(name) &&
					!(value === null && route.noNull?.includes(name)),
			),
		);
		const raw = await send(ctx.key, id, given);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel } = route;
		// Nothing has to come back from this change, so any readable answer that reports no error means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Teamup Calendar ${id} answered in a shape this operation does not know, at ${where}.`
					: `Teamup Calendar accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
