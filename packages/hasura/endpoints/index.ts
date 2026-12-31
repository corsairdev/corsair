import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HasuraContext } from '../index';
import type { Raw, Route } from '../transport';
import { routes } from './routes';
import {
	hasuraEndpointInputSchemas as inputs,
	hasuraEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: Raw) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HasuraContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Hasura ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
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
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Hasura ${id} answered in a shape this operation does not know, at ${place}.`
					: `Hasura accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	server: { getInfo: operation('server.getInfo') },
	metadata: {
		listProblems: operation('metadata.listProblems'),
		reload: operation('metadata.reload'),
		dropProblems: operation('metadata.dropProblems'),
	},
	sources: { list: operation('sources.list') },
	tables: {
		list: operation('tables.list'),
		get: operation('tables.get'),
		track: operation('tables.track'),
		untrack: operation('tables.untrack'),
	},
	relationships: {
		suggest: operation('relationships.suggest'),
		create: operation('relationships.create'),
		rename: operation('relationships.rename'),
		delete: operation('relationships.delete'),
	},
	permissions: {
		set: operation('permissions.set'),
		delete: operation('permissions.delete'),
	},
	functions: {
		list: operation('functions.list'),
		track: operation('functions.track'),
		untrack: operation('functions.untrack'),
	},
	remoteSchemas: {
		list: operation('remoteSchemas.list'),
		add: operation('remoteSchemas.add'),
		reload: operation('remoteSchemas.reload'),
		delete: operation('remoteSchemas.delete'),
	},
	eventTriggers: {
		list: operation('eventTriggers.list'),
		create: operation('eventTriggers.create'),
		delete: operation('eventTriggers.delete'),
		listEvents: operation('eventTriggers.listEvents'),
		getEvent: operation('eventTriggers.getEvent'),
		redeliver: operation('eventTriggers.redeliver'),
		run: operation('eventTriggers.run'),
	},
	cronTriggers: {
		list: operation('cronTriggers.list'),
		create: operation('cronTriggers.create'),
		delete: operation('cronTriggers.delete'),
	},
	scheduledEvents: {
		list: operation('scheduledEvents.list'),
		create: operation('scheduledEvents.create'),
		delete: operation('scheduledEvents.delete'),
		listAttempts: operation('scheduledEvents.listAttempts'),
	},
	actions: { list: operation('actions.list') },
	restEndpoints: { list: operation('restEndpoints.list') },
	rows: {
		list: operation('rows.list'),
		count: operation('rows.count'),
		insert: operation('rows.insert'),
		upsert: operation('rows.upsert'),
		update: operation('rows.update'),
		delete: operation('rows.delete'),
	},
	sql: { query: operation('sql.query'), run: operation('sql.run') },
	graphql: {
		query: operation('graphql.query'),
		mutate: operation('graphql.mutate'),
		listFields: operation('graphql.listFields'),
		getType: operation('graphql.getType'),
		explain: operation('graphql.explain'),
	},
};
