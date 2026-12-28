import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { RedashContext } from '../index';
import type { Raw, Route } from '../transport';
import { routes } from './routes';
import {
	redashEndpointInputSchemas as inputs,
	redashEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<RedashContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Redash ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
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
					? `Redash ${id} answered in a shape this operation does not know, at ${place}.`
					: `Redash accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	account: { get: operation('account.get') },
	server: { getStatus: operation('server.getStatus') },
	activity: { list: operation('activity.list') },
	queries: {
		list: operation('queries.list'),
		create: operation('queries.create'),
		get: operation('queries.get'),
		update: operation('queries.update'),
		setSchedule: operation('queries.setSchedule'),
		stopSchedule: operation('queries.stopSchedule'),
		restore: operation('queries.restore'),
		archive: operation('queries.archive'),
		fork: operation('queries.fork'),
		run: operation('queries.run'),
		getResult: operation('queries.getResult'),
		listTags: operation('queries.listTags'),
		favorite: operation('queries.favorite'),
		unfavorite: operation('queries.unfavorite'),
	},
	sql: { run: operation('sql.run') },
	jobs: { get: operation('jobs.get'), cancel: operation('jobs.cancel') },
	results: { get: operation('results.get') },
	visualizations: {
		create: operation('visualizations.create'),
		update: operation('visualizations.update'),
		delete: operation('visualizations.delete'),
	},
	dashboards: {
		list: operation('dashboards.list'),
		create: operation('dashboards.create'),
		get: operation('dashboards.get'),
		update: operation('dashboards.update'),
		restore: operation('dashboards.restore'),
		archive: operation('dashboards.archive'),
		fork: operation('dashboards.fork'),
		share: operation('dashboards.share'),
		unshare: operation('dashboards.unshare'),
		listTags: operation('dashboards.listTags'),
		favorite: operation('dashboards.favorite'),
		unfavorite: operation('dashboards.unfavorite'),
	},
	widgets: {
		add: operation('widgets.add'),
		update: operation('widgets.update'),
		remove: operation('widgets.remove'),
	},
	alerts: {
		list: operation('alerts.list'),
		create: operation('alerts.create'),
		get: operation('alerts.get'),
		update: operation('alerts.update'),
		delete: operation('alerts.delete'),
		mute: operation('alerts.mute'),
		unmute: operation('alerts.unmute'),
		listSubscribers: operation('alerts.listSubscribers'),
		subscribe: operation('alerts.subscribe'),
		unsubscribe: operation('alerts.unsubscribe'),
	},
	destinations: { list: operation('destinations.list') },
	dataSources: {
		list: operation('dataSources.list'),
		get: operation('dataSources.get'),
		getSchema: operation('dataSources.getSchema'),
		test: operation('dataSources.test'),
		pause: operation('dataSources.pause'),
		resume: operation('dataSources.resume'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		rename: operation('groups.rename'),
		delete: operation('groups.delete'),
		listMembers: operation('groups.listMembers'),
		addMember: operation('groups.addMember'),
		removeMember: operation('groups.removeMember'),
		listDataSources: operation('groups.listDataSources'),
		setAccess: operation('groups.setAccess'),
		removeAccess: operation('groups.removeAccess'),
	},
	users: {
		list: operation('users.list'),
		invite: operation('users.invite'),
		get: operation('users.get'),
		deletePending: operation('users.deletePending'),
		resendInvite: operation('users.resendInvite'),
		sendPasswordReset: operation('users.sendPasswordReset'),
		disable: operation('users.disable'),
		enable: operation('users.enable'),
	},
	snippets: {
		list: operation('snippets.list'),
		create: operation('snippets.create'),
		update: operation('snippets.update'),
		delete: operation('snippets.delete'),
	},
};
