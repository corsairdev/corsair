import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { NginxProxyManagerContext } from '../index';
import type { Raw, Route } from '../transport';
import { fault } from '../transport';
import { routes } from './routes';
import {
	nginxproxymanagerEndpointInputSchemas as inputs,
	nginxproxymanagerEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<NginxProxyManagerContext, Input<K>, Output<K>> {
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
				message: `Invalid Nginx Proxy Manager ${id} ${words}`,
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
			if (riskLevel === 'read')
				throw new Error(
					`Nginx Proxy Manager ${id} answered in a shape this operation does not know, at ${place}.`,
				);
			throw fault(
				id,
				routes[id].method,
				409,
				`this was accepted, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	auditLog: {
		list: operation('auditLog.list'),
		get: operation('auditLog.get'),
	},
	logs: {
		listSources: operation('logs.listSources'),
		read: operation('logs.read'),
	},
	accessLists: {
		list: operation('accessLists.list'),
		create: operation('accessLists.create'),
		get: operation('accessLists.get'),
		update: operation('accessLists.update'),
		setRules: operation('accessLists.setRules'),
		saveUser: operation('accessLists.saveUser'),
		removeUser: operation('accessLists.removeUser'),
		delete: operation('accessLists.delete'),
	},
	certificates: {
		list: operation('certificates.list'),
		request: operation('certificates.request'),
		addCustom: operation('certificates.addCustom'),
		listDnsProviders: operation('certificates.listDnsProviders'),
		get: operation('certificates.get'),
		delete: operation('certificates.delete'),
		renew: operation('certificates.renew'),
		replaceCustom: operation('certificates.replaceCustom'),
	},
	proxyHosts: {
		list: operation('proxyHosts.list'),
		create: operation('proxyHosts.create'),
		get: operation('proxyHosts.get'),
		update: operation('proxyHosts.update'),
		saveLocation: operation('proxyHosts.saveLocation'),
		deleteLocation: operation('proxyHosts.deleteLocation'),
		delete: operation('proxyHosts.delete'),
		enable: operation('proxyHosts.enable'),
		disable: operation('proxyHosts.disable'),
	},
	redirectionHosts: {
		list: operation('redirectionHosts.list'),
		create: operation('redirectionHosts.create'),
		get: operation('redirectionHosts.get'),
		update: operation('redirectionHosts.update'),
		delete: operation('redirectionHosts.delete'),
		enable: operation('redirectionHosts.enable'),
		disable: operation('redirectionHosts.disable'),
	},
	notFoundHosts: {
		list: operation('notFoundHosts.list'),
		create: operation('notFoundHosts.create'),
		get: operation('notFoundHosts.get'),
		update: operation('notFoundHosts.update'),
		delete: operation('notFoundHosts.delete'),
		enable: operation('notFoundHosts.enable'),
		disable: operation('notFoundHosts.disable'),
	},
	streams: {
		list: operation('streams.list'),
		create: operation('streams.create'),
		get: operation('streams.get'),
		update: operation('streams.update'),
		delete: operation('streams.delete'),
		enable: operation('streams.enable'),
		disable: operation('streams.disable'),
	},
	server: {
		getCounts: operation('server.getCounts'),
		getVersion: operation('server.getVersion'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		update: operation('users.update'),
		delete: operation('users.delete'),
		setPermissions: operation('users.setPermissions'),
	},
	defaultSite: {
		get: operation('defaultSite.get'),
		set: operation('defaultSite.set'),
	},
	account: { get: operation('account.get') },
};
