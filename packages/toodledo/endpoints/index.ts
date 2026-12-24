import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { ToodledoContext } from '../index';
import { routes } from './routes';
import {
	toodledoEndpointInputSchemas as inputs,
	toodledoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const place = (issue?: { path: PropertyKey[] }) =>
	issue?.path.map(String).join('.') || 'request';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ToodledoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Toodledo ' +
					id +
					' input at ' +
					place(input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Toodledo ' + id + ' response at '
					: // Toodledo also refuses with status 200, so the change may or may not be made.
						'Toodledo answered ' + id + ', but its reply was unexpected at ') +
					place(output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	account: { get: operation('account.get') },
	tasks: {
		list: operation('tasks.list'),
		listDeleted: operation('tasks.listDeleted'),
		listSavedSearches: operation('tasks.listSavedSearches'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
	},
	folders: {
		list: operation('folders.list'),
		create: operation('folders.create'),
		update: operation('folders.update'),
		setPrivate: operation('folders.setPrivate'),
		delete: operation('folders.delete'),
	},
	contexts: {
		list: operation('contexts.list'),
		create: operation('contexts.create'),
		update: operation('contexts.update'),
		setPrivate: operation('contexts.setPrivate'),
		delete: operation('contexts.delete'),
	},
	goals: {
		list: operation('goals.list'),
		create: operation('goals.create'),
		update: operation('goals.update'),
		setPrivate: operation('goals.setPrivate'),
		delete: operation('goals.delete'),
	},
	locations: {
		list: operation('locations.list'),
		create: operation('locations.create'),
		update: operation('locations.update'),
		delete: operation('locations.delete'),
	},
	notes: {
		list: operation('notes.list'),
		listDeleted: operation('notes.listDeleted'),
		create: operation('notes.create'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	outlines: {
		list: operation('outlines.list'),
		listDeleted: operation('outlines.listDeleted'),
		create: operation('outlines.create'),
		update: operation('outlines.update'),
		replaceNodes: operation('outlines.replaceNodes'),
		delete: operation('outlines.delete'),
	},
	lists: {
		list: operation('lists.list'),
		listDeleted: operation('lists.listDeleted'),
		create: operation('lists.create'),
		update: operation('lists.update'),
		setColumns: operation('lists.setColumns'),
		delete: operation('lists.delete'),
	},
	rows: {
		list: operation('rows.list'),
		listDeleted: operation('rows.listDeleted'),
		create: operation('rows.create'),
		update: operation('rows.update'),
		delete: operation('rows.delete'),
	},
};
