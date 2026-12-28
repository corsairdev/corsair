import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PushPressContext } from '../index';
import type { Raw, Route } from '../transport';
import { fieldsOf, notSent } from '../transport';
import { routes } from './routes';
import {
	pushpressEndpointInputSchemas as inputs,
	pushpressEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Where in a value something is wrong. A name that is not in the schema can be personal, so it is not repeated. */
const place = (path: readonly PropertyKey[] | undefined, schema: unknown) => {
	const known = fieldsOf(schema);
	return path
		?.map((key) =>
			typeof key === 'number' || known.has(String(key)) ? key : '[name]',
		)
		.join('.');
};

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: Raw) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PushPressContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const fields = Object.keys(Object(inputs[id].def).shape ?? {});
			const why =
				issue?.code !== 'unrecognized_keys'
					? (issue?.message ?? 'not accepted')
					: issue.path.length || !fields.length
						? 'it has a field this operation does not know'
						: `it has a field this operation does not know. The fields are ${fields.join(', ')}`;
			throw notSent(
				`Invalid PushPress ${id} input at ${place(issue?.path, inputs[id]) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const at =
				place(output.error.issues[0]?.path, outputs[id]) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `PushPress ${id} answered in a shape this operation does not know, at ${at}.`
					: `PushPress accepted ${id}, but its reply has a shape this operation does not know, at ${at}. Check the outcome before retrying.`,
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
	company: { get: operation('company.get') },
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		get: operation('customers.get'),
		listAttributions: operation('customers.listAttributions'),
		addAttribution: operation('customers.addAttribution'),
		getAttribution: operation('customers.getAttribution'),
	},
	classes: {
		list: operation('classes.list'),
		get: operation('classes.get'),
		listTypes: operation('classes.listTypes'),
		getType: operation('classes.getType'),
	},
	events: { list: operation('events.list'), get: operation('events.get') },
	invitations: {
		list: operation('invitations.list'),
		create: operation('invitations.create'),
		get: operation('invitations.get'),
		delete: operation('invitations.delete'),
	},
	appointments: { get: operation('appointments.get') },
	checkins: {
		count: operation('checkins.count'),
		listClasses: operation('checkins.listClasses'),
		getClass: operation('checkins.getClass'),
		listEvents: operation('checkins.listEvents'),
		getEvent: operation('checkins.getEvent'),
		listAppointments: operation('checkins.listAppointments'),
		getAppointment: operation('checkins.getAppointment'),
		listOpen: operation('checkins.listOpen'),
		getOpen: operation('checkins.getOpen'),
	},
	enrollments: {
		list: operation('enrollments.list'),
		get: operation('enrollments.get'),
	},
	plans: { get: operation('plans.get') },
	reservations: {
		list: operation('reservations.list'),
		get: operation('reservations.get'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		activate: operation('webhooks.activate'),
		deactivate: operation('webhooks.deactivate'),
		rotateSecret: operation('webhooks.rotateSecret'),
	},
};
