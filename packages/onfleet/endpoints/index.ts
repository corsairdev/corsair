import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { OnfleetContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	onfleetEndpointInputSchemas as inputs,
	onfleetEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OnfleetContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Onfleet ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so a record without an error means
		// that it is done. A list or a bare value is no answer of this operation.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			typeof raw === 'object' &&
			!Array.isArray(raw)
		)
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Onfleet ${id} answered in a shape this operation does not know, at ${place}.`
					: `Onfleet accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	auth: { test: operation('auth.test') },
	organization: {
		get: operation('organization.get'),
		getConnected: operation('organization.getConnected'),
	},
	admins: {
		list: operation('admins.list'),
		create: operation('admins.create'),
		update: operation('admins.update'),
		delete: operation('admins.delete'),
		searchMetadata: operation('admins.searchMetadata'),
	},
	recipients: {
		create: operation('recipients.create'),
		get: operation('recipients.get'),
		allowMessages: operation('recipients.allowMessages'),
		update: operation('recipients.update'),
		findByName: operation('recipients.findByName'),
		findByPhone: operation('recipients.findByPhone'),
		searchMetadata: operation('recipients.searchMetadata'),
	},
	hubs: {
		list: operation('hubs.list'),
		create: operation('hubs.create'),
		update: operation('hubs.update'),
	},
	workers: {
		list: operation('workers.list'),
		create: operation('workers.create'),
		get: operation('workers.get'),
		update: operation('workers.update'),
		delete: operation('workers.delete'),
		findNearby: operation('workers.findNearby'),
		getSchedule: operation('workers.getSchedule'),
		setSchedule: operation('workers.setSchedule'),
		listTasks: operation('workers.listTasks'),
		searchMetadata: operation('workers.searchMetadata'),
		getManifest: operation('workers.getManifest'),
	},
	teams: {
		list: operation('teams.list'),
		create: operation('teams.create'),
		get: operation('teams.get'),
		update: operation('teams.update'),
		delete: operation('teams.delete'),
		listTasks: operation('teams.listTasks'),
		estimate: operation('teams.estimate'),
		dispatch: operation('teams.dispatch'),
		searchMetadata: operation('teams.searchMetadata'),
	},
	destinations: {
		create: operation('destinations.create'),
		get: operation('destinations.get'),
		searchMetadata: operation('destinations.searchMetadata'),
	},
	tasks: {
		create: operation('tasks.create'),
		deleteMany: operation('tasks.deleteMany'),
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		getByShortId: operation('tasks.getByShortId'),
		clone: operation('tasks.clone'),
		complete: operation('tasks.complete'),
		createBatch: operation('tasks.createBatch'),
		getBatch: operation('tasks.getBatch'),
		autoAssign: operation('tasks.autoAssign'),
		searchMetadata: operation('tasks.searchMetadata'),
		searchCustomFields: operation('tasks.searchCustomFields'),
	},
	containers: {
		get: operation('containers.get'),
		insertTasks: operation('containers.insertTasks'),
		replaceTasks: operation('containers.replaceTasks'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
	orders: {
		create: operation('orders.create'),
		get: operation('orders.get'),
		update: operation('orders.update'),
		cancel: operation('orders.cancel'),
		clone: operation('orders.clone'),
		reject: operation('orders.reject'),
		setLineItems: operation('orders.setLineItems'),
		quote: operation('orders.quote'),
	},
	routePlans: {
		list: operation('routePlans.list'),
		create: operation('routePlans.create'),
		get: operation('routePlans.get'),
		update: operation('routePlans.update'),
		delete: operation('routePlans.delete'),
		setTasks: operation('routePlans.setTasks'),
	},
	optimizations: {
		schedule: operation('optimizations.schedule'),
		start: operation('optimizations.start'),
		getStatus: operation('optimizations.getStatus'),
		abort: operation('optimizations.abort'),
		apply: operation('optimizations.apply'),
	},
	taskTemplates: {
		list: operation('taskTemplates.list'),
		create: operation('taskTemplates.create'),
		update: operation('taskTemplates.update'),
		delete: operation('taskTemplates.delete'),
		listFields: operation('taskTemplates.listFields'),
	},
};
