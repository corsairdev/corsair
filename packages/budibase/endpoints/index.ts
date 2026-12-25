import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BudibaseContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	budibaseEndpointInputSchemas as inputs,
	budibaseEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BudibaseContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Budibase ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Budibase ${id} answered in a shape this operation does not know, at ${place}.`
					: `Budibase accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	server: { getMetrics: operation('server.getMetrics') },
	queries: {
		read: operation('queries.read'),
		execute: operation('queries.execute'),
		search: operation('queries.search'),
	},
	roles: {
		assign: operation('roles.assign'),
		unassign: operation('roles.unassign'),
	},
	rows: {
		create: operation('rows.create'),
		get: operation('rows.get'),
		update: operation('rows.update'),
		delete: operation('rows.delete'),
		search: operation('rows.search'),
		searchView: operation('rows.searchView'),
	},
	tables: {
		create: operation('tables.create'),
		get: operation('tables.get'),
		update: operation('tables.update'),
		updateColumn: operation('tables.updateColumn'),
		renameColumn: operation('tables.renameColumn'),
		deleteColumns: operation('tables.deleteColumns'),
		delete: operation('tables.delete'),
		search: operation('tables.search'),
	},
	users: {
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		setPassword: operation('users.setPassword'),
		delete: operation('users.delete'),
		search: operation('users.search'),
	},
	views: {
		create: operation('views.create'),
		get: operation('views.get'),
		update: operation('views.update'),
		delete: operation('views.delete'),
		search: operation('views.search'),
	},
	workspaces: {
		create: operation('workspaces.create'),
		get: operation('workspaces.get'),
		update: operation('workspaces.update'),
		delete: operation('workspaces.delete'),
		publish: operation('workspaces.publish'),
		unpublish: operation('workspaces.unpublish'),
		listGroups: operation('workspaces.listGroups'),
		search: operation('workspaces.search'),
	},
};
