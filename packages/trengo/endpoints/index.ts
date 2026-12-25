import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TrengoContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	trengoEndpointInputSchemas as inputs,
	trengoEndpointOutputSchemas as outputs,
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TrengoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Trengo ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Trengo ${id} answered in a shape this operation does not know, at ${where}.`
					: `Trengo accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	reports: {
		listAgents: operation('reports.listAgents'),
		getHistogram: operation('reports.getHistogram'),
		getMetrics: operation('reports.getMetrics'),
		listTickets: operation('reports.listTickets'),
	},
	tickets: {
		assign: operation('tickets.assign'),
		close: operation('tickets.close'),
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		get: operation('tickets.get'),
	},
	journeys: {
		abortRun: operation('journeys.abortRun'),
		run: operation('journeys.run'),
		setRunVariables: operation('journeys.setRunVariables'),
	},
	boards: {
		createCard: operation('boards.createCard'),
		updateCard: operation('boards.updateCard'),
		setCardPeople: operation('boards.setCardPeople'),
		deleteCard: operation('boards.deleteCard'),
	},
	profiles: { create: operation('profiles.create') },
	whatsapp: {
		listTemplates: operation('whatsapp.listTemplates'),
		createTemplate: operation('whatsapp.createTemplate'),
		sendTemplate: operation('whatsapp.sendTemplate'),
	},
	contacts: {
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
		list: operation('contacts.list'),
	},
	messages: {
		getEmail: operation('messages.getEmail'),
		list: operation('messages.list'),
		send: operation('messages.send'),
		addNote: operation('messages.addNote'),
	},
	channels: { listVoice: operation('channels.listVoice') },
	files: { upload: operation('files.upload') },
	users: { list: operation('users.list') },
};
