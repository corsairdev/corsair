import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ProxmoxContext } from '../index';
import type { Raw, Route } from '../transport';
import { fault, ProxmoxAPIError } from '../transport';
import { routes } from './routes';
import {
	proxmoxEndpointInputSchemas as inputs,
	proxmoxEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ProxmoxContext, Input<K>, Output<K>> {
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
				message: `Invalid Proxmox VE ${id} ${words}`,
			});
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new ProxmoxAPIError(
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
	users: { list: operation('users.list') },
	backupJobs: {
		list: operation('backupJobs.list'),
		create: operation('backupJobs.create'),
		update: operation('backupJobs.update'),
		delete: operation('backupJobs.delete'),
		listUncoveredGuests: operation('backupJobs.listUncoveredGuests'),
	},
	ha: { getStatus: operation('ha.getStatus') },
	guests: {
		list: operation('guests.list'),
		delete: operation('guests.delete'),
		getFirewall: operation('guests.getFirewall'),
		addFirewallRule: operation('guests.addFirewallRule'),
		updateFirewallRule: operation('guests.updateFirewallRule'),
		deleteFirewallRule: operation('guests.deleteFirewallRule'),
		setFirewall: operation('guests.setFirewall'),
		getAddresses: operation('guests.getAddresses'),
		getMetrics: operation('guests.getMetrics'),
		getConfig: operation('guests.getConfig'),
		updateSettings: operation('guests.updateSettings'),
		addDisk: operation('guests.addDisk'),
		detachDisk: operation('guests.detachDisk'),
		setNetwork: operation('guests.setNetwork'),
		get: operation('guests.get'),
		start: operation('guests.start'),
		stop: operation('guests.stop'),
		shutdown: operation('guests.shutdown'),
		reboot: operation('guests.reboot'),
		clone: operation('guests.clone'),
		moveDisk: operation('guests.moveDisk'),
		migrate: operation('guests.migrate'),
		resizeDisk: operation('guests.resizeDisk'),
		listSnapshots: operation('guests.listSnapshots'),
		createSnapshot: operation('guests.createSnapshot'),
		deleteSnapshot: operation('guests.deleteSnapshot'),
		rollbackSnapshot: operation('guests.rollbackSnapshot'),
		convertToTemplate: operation('guests.convertToTemplate'),
		removeNetwork: operation('guests.removeNetwork'),
		attachDisk: operation('guests.attachDisk'),
		deleteUnusedDisk: operation('guests.deleteUnusedDisk'),
	},
	storages: {
		list: operation('storages.list'),
		listContent: operation('storages.listContent'),
		deleteFile: operation('storages.deleteFile'),
		downloadFromUrl: operation('storages.downloadFromUrl'),
		listTemplates: operation('storages.listTemplates'),
		downloadTemplate: operation('storages.downloadTemplate'),
	},
	cluster: { getStatus: operation('cluster.getStatus') },
	nodes: {
		list: operation('nodes.list'),
		listServices: operation('nodes.listServices'),
		listNetworks: operation('nodes.listNetworks'),
		listDisks: operation('nodes.listDisks'),
		getDiskHealth: operation('nodes.getDiskHealth'),
		listUpdates: operation('nodes.listUpdates'),
		refreshUpdates: operation('nodes.refreshUpdates'),
		listCertificates: operation('nodes.listCertificates'),
		getStatus: operation('nodes.getStatus'),
		getMetrics: operation('nodes.getMetrics'),
		readLog: operation('nodes.readLog'),
	},
	vms: {
		create: operation('vms.create'),
		getGuestInfo: operation('vms.getGuestInfo'),
		runCommand: operation('vms.runCommand'),
		getCommandResult: operation('vms.getCommandResult'),
		setCdrom: operation('vms.setCdrom'),
		setCloudInit: operation('vms.setCloudInit'),
		reset: operation('vms.reset'),
		suspend: operation('vms.suspend'),
		resume: operation('vms.resume'),
	},
	backups: {
		restore: operation('backups.restore'),
		create: operation('backups.create'),
		getConfig: operation('backups.getConfig'),
		list: operation('backups.list'),
		update: operation('backups.update'),
		delete: operation('backups.delete'),
	},
	containers: { create: operation('containers.create') },
	tasks: {
		list: operation('tasks.list'),
		stop: operation('tasks.stop'),
		readLog: operation('tasks.readLog'),
		get: operation('tasks.get'),
	},
	pools: { list: operation('pools.list'), get: operation('pools.get') },
	account: { get: operation('account.get') },
};
