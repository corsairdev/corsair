import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PiHoleContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	piholeEndpointInputSchemas as inputs,
	piholeEndpointOutputSchemas as outputs,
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
const done = (raw: unknown) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PiHoleContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Pi-hole ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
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
					? `Pi-hole ${id} answered in a shape this operation does not know, at ${place}.`
					: `Pi-hole accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	blocking: {
		get: operation('blocking.get'),
		enable: operation('blocking.enable'),
		disable: operation('blocking.disable'),
	},
	domains: {
		list: operation('domains.list'),
		add: operation('domains.add'),
		update: operation('domains.update'),
		move: operation('domains.move'),
		delete: operation('domains.delete'),
	},
	lists: {
		list: operation('lists.list'),
		add: operation('lists.add'),
		update: operation('lists.update'),
		delete: operation('lists.delete'),
	},
	groups: {
		list: operation('groups.list'),
		add: operation('groups.add'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
	},
	clients: {
		list: operation('clients.list'),
		add: operation('clients.add'),
		listUnconfigured: operation('clients.listUnconfigured'),
		update: operation('clients.update'),
		delete: operation('clients.delete'),
	},
	search: { domain: operation('search.domain') },
	queries: {
		list: operation('queries.list'),
		listSuggestions: operation('queries.listSuggestions'),
	},
	stats: {
		summary: operation('stats.summary'),
		topDomains: operation('stats.topDomains'),
		topClients: operation('stats.topClients'),
		upstreams: operation('stats.upstreams'),
		queryTypes: operation('stats.queryTypes'),
		recentlyBlocked: operation('stats.recentlyBlocked'),
	},
	history: {
		get: operation('history.get'),
		byClient: operation('history.byClient'),
	},
	dhcp: {
		listLeases: operation('dhcp.listLeases'),
		deleteLease: operation('dhcp.deleteLease'),
		updateSettings: operation('dhcp.updateSettings'),
		addStaticLease: operation('dhcp.addStaticLease'),
		removeStaticLease: operation('dhcp.removeStaticLease'),
	},
	dns: {
		updateSettings: operation('dns.updateSettings'),
		addRecord: operation('dns.addRecord'),
		removeRecord: operation('dns.removeRecord'),
		addCname: operation('dns.addCname'),
		removeCname: operation('dns.removeCname'),
		addUpstream: operation('dns.addUpstream'),
		removeUpstream: operation('dns.removeUpstream'),
		restart: operation('dns.restart'),
	},
	settings: {
		setPrivacyLevel: operation('settings.setPrivacyLevel'),
		get: operation('settings.get'),
	},
	gravity: { update: operation('gravity.update') },
	network: {
		listDevices: operation('network.listDevices'),
		deleteDevice: operation('network.deleteDevice'),
		forgetAll: operation('network.forgetAll'),
		getGateway: operation('network.getGateway'),
		listInterfaces: operation('network.listInterfaces'),
		listRoutes: operation('network.listRoutes'),
	},
	logs: { read: operation('logs.read'), flush: operation('logs.flush') },
	messages: {
		list: operation('messages.list'),
		count: operation('messages.count'),
		delete: operation('messages.delete'),
	},
	system: {
		getVersion: operation('system.getVersion'),
		getLoad: operation('system.getLoad'),
		getHost: operation('system.getHost'),
		getTemperature: operation('system.getTemperature'),
		getStatus: operation('system.getStatus'),
		getDatabase: operation('system.getDatabase'),
		getMetrics: operation('system.getMetrics'),
	},
};
