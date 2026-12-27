import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AddEventContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	addeventEndpointInputSchemas as inputs,
	addeventEndpointOutputSchemas as outputs,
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

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

/** A message on its own can be "Not saved", so it is no yes. A status beside it can make it one. */
// The reply has passed no schema yet.
const onlyWords = (raw: unknown) => {
	const names = Object.keys(Object(raw));
	return (
		names.some((name) =>
			/^(message|msg|details?|description|reason)$/i.test(name),
		) &&
		names.every((name) =>
			/^(message|msg|details?|description|reason|title|type|code|status|timestamp|(request|trace|correlation)_?id)$/i.test(
				name,
			),
		) &&
		!/^(ok|success)$/i.test(String(Object(raw).status))
	);
};

/** Why a change that was accepted cannot be called done. */
// The reply has passed no schema yet.
function doubt(route: Route, raw: unknown) {
	if (route.riskLevel === 'read') return undefined;
	if (onlyWords(raw))
		return 'its reply is only a message, which does not say that it worked';
	return undefined;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AddEventContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid AddEvent ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const values = input.data as Record<string, unknown>;
		const raw = await send(ctx.key, id, values);
		const unclear = doubt(routes[id], raw);
		if (unclear)
			throw new Error(
				`AddEvent accepted ${id}, but ${unclear}. Check the outcome before retrying.`,
			);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `AddEvent ${id} answered in a shape this operation does not know, at ${where}.`
					: `AddEvent accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	calendars: {
		list: operation('calendars.list'),
		create: operation('calendars.create'),
		get: operation('calendars.get'),
		update: operation('calendars.update'),
		delete: operation('calendars.delete'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		update: operation('events.update'),
		disableRsvp: operation('events.disableRsvp'),
		delete: operation('events.delete'),
	},
	rsvps: {
		create: operation('rsvps.create'),
		createAndNotify: operation('rsvps.createAndNotify'),
		get: operation('rsvps.get'),
		update: operation('rsvps.update'),
		delete: operation('rsvps.delete'),
		list: operation('rsvps.list'),
	},
	subscribers: {
		get: operation('subscribers.get'),
		delete: operation('subscribers.delete'),
		list: operation('subscribers.list'),
	},
	templates: {
		listForCalendars: operation('templates.listForCalendars'),
		listForEvents: operation('templates.listForEvents'),
	},
	rsvpForms: { list: operation('rsvpForms.list') },
	timezones: { list: operation('timezones.list') },
};
