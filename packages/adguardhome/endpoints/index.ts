import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AdGuardHomeContext } from '../index';
import type { Raw, Route } from '../transport';
import { AdGuardHomeAPIError, fault } from '../transport';
import { routes } from './routes';
import {
	adguardhomeEndpointInputSchemas as inputs,
	adguardhomeEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<AdGuardHomeContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			const words = `input at ${named(issue?.path ?? []) || 'request'}: ${why}`;
			throw fault(id, routes[id].method, 400, words, {
				message: `Invalid AdGuard Home ${id} ${words}`,
			});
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
			throw new AdGuardHomeAPIError(
				id,
				riskLevel === 'read'
					? `the answer has a shape this operation does not know, at ${place}.`
					: `this was accepted, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	server: {
		getStatus: operation('server.getStatus'),
		checkForUpdate: operation('server.checkForUpdate'),
	},
	dns: {
		getSettings: operation('dns.getSettings'),
		updateSettings: operation('dns.updateSettings'),
		clearCache: operation('dns.clearCache'),
		testUpstreams: operation('dns.testUpstreams'),
	},
	protection: {
		enable: operation('protection.enable'),
		disable: operation('protection.disable'),
	},
	queries: {
		list: operation('queries.list'),
		deleteAll: operation('queries.deleteAll'),
		getSettings: operation('queries.getSettings'),
		updateSettings: operation('queries.updateSettings'),
	},
	stats: {
		get: operation('stats.get'),
		deleteAll: operation('stats.deleteAll'),
		getSettings: operation('stats.getSettings'),
		updateSettings: operation('stats.updateSettings'),
	},
	encryption: {
		getStatus: operation('encryption.getStatus'),
		getAppleProfile: operation('encryption.getAppleProfile'),
	},
	dhcp: {
		getStatus: operation('dhcp.getStatus'),
		listInterfaces: operation('dhcp.listInterfaces'),
		updateSettings: operation('dhcp.updateSettings'),
		findServers: operation('dhcp.findServers'),
		addStaticLease: operation('dhcp.addStaticLease'),
		removeStaticLease: operation('dhcp.removeStaticLease'),
		updateStaticLease: operation('dhcp.updateStaticLease'),
		deleteAllLeases: operation('dhcp.deleteAllLeases'),
	},
	filtering: {
		getSettings: operation('filtering.getSettings'),
		updateSettings: operation('filtering.updateSettings'),
		checkDomain: operation('filtering.checkDomain'),
	},
	lists: {
		list: operation('lists.list'),
		add: operation('lists.add'),
		delete: operation('lists.delete'),
		update: operation('lists.update'),
		refresh: operation('lists.refresh'),
	},
	rules: {
		list: operation('rules.list'),
		add: operation('rules.add'),
		remove: operation('rules.remove'),
	},
	safeBrowsing: {
		setEnabled: operation('safeBrowsing.setEnabled'),
		getStatus: operation('safeBrowsing.getStatus'),
	},
	parental: {
		setEnabled: operation('parental.setEnabled'),
		getStatus: operation('parental.getStatus'),
	},
	safeSearch: {
		updateSettings: operation('safeSearch.updateSettings'),
		getSettings: operation('safeSearch.getSettings'),
	},
	clients: {
		list: operation('clients.list'),
		listSeen: operation('clients.listSeen'),
		add: operation('clients.add'),
		delete: operation('clients.delete'),
		update: operation('clients.update'),
		find: operation('clients.find'),
	},
	access: {
		getSettings: operation('access.getSettings'),
		updateSettings: operation('access.updateSettings'),
	},
	services: {
		list: operation('services.list'),
		getBlocked: operation('services.getBlocked'),
		block: operation('services.block'),
		unblock: operation('services.unblock'),
		setSchedule: operation('services.setSchedule'),
	},
	rewrites: {
		list: operation('rewrites.list'),
		add: operation('rewrites.add'),
		delete: operation('rewrites.delete'),
		setEnabled: operation('rewrites.setEnabled'),
		update: operation('rewrites.update'),
	},
};
