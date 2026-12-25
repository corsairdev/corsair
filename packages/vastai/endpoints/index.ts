import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VastaiContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	vastaiEndpointInputSchemas as inputs,
	vastaiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VastaiContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Vast.ai ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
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
					? `Vast.ai ${id} answered in a shape this operation does not know, at ${place}.`
					: `Vast.ai accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	instances: {
		listSshKeys: operation('instances.listSshKeys'),
		addSshKey: operation('instances.addSshKey'),
		changeBid: operation('instances.changeBid'),
		create: operation('instances.create'),
		get: operation('instances.get'),
		setState: operation('instances.setState'),
		setLabel: operation('instances.setLabel'),
		destroy: operation('instances.destroy'),
		removeSshKey: operation('instances.removeSshKey'),
		runCommand: operation('instances.runCommand'),
		getLogs: operation('instances.getLogs'),
		prepay: operation('instances.prepay'),
		reboot: operation('instances.reboot'),
		recycle: operation('instances.recycle'),
		getDeposit: operation('instances.getDeposit'),
		list: operation('instances.list'),
	},
	files: {
		copy: operation('files.copy'),
		cancelCopy: operation('files.cancelCopy'),
		copyCloud: operation('files.copyCloud'),
		cancelCloudCopy: operation('files.cancelCloudCopy'),
	},
	machines: {
		cancelMaintenance: operation('machines.cancelMaintenance'),
		cleanUp: operation('machines.cleanUp'),
		offer: operation('machines.offer'),
		removeDefaultJob: operation('machines.removeDefaultJob'),
		listReports: operation('machines.listReports'),
		scheduleMaintenance: operation('machines.scheduleMaintenance'),
		setDefaultJob: operation('machines.setDefaultJob'),
		setMinimumBid: operation('machines.setMinimumBid'),
		list: operation('machines.list'),
		unlist: operation('machines.unlist'),
	},
	apiKeys: {
		list: operation('apiKeys.list'),
		delete: operation('apiKeys.delete'),
	},
	workergroups: {
		list: operation('workergroups.list'),
		create: operation('workergroups.create'),
		update: operation('workergroups.update'),
		delete: operation('workergroups.delete'),
		getLogs: operation('workergroups.getLogs'),
		listWorkers: operation('workergroups.listWorkers'),
	},
	endpoints: {
		list: operation('endpoints.list'),
		create: operation('endpoints.create'),
		update: operation('endpoints.update'),
		delete: operation('endpoints.delete'),
		getLogs: operation('endpoints.getLogs'),
		listWorkers: operation('endpoints.listWorkers'),
	},
	envVars: {
		list: operation('envVars.list'),
		create: operation('envVars.create'),
		update: operation('envVars.update'),
		delete: operation('envVars.delete'),
	},
	sshKeys: {
		list: operation('sshKeys.list'),
		create: operation('sshKeys.create'),
		update: operation('sshKeys.update'),
		delete: operation('sshKeys.delete'),
	},
	account: {
		update: operation('account.update'),
		get: operation('account.get'),
		listIpAddresses: operation('account.listIpAddresses'),
	},
	team: {
		create: operation('team.create'),
		delete: operation('team.delete'),
		inviteMember: operation('team.inviteMember'),
	},
	teamRoles: {
		create: operation('teamRoles.create'),
		update: operation('teamRoles.update'),
		list: operation('teamRoles.list'),
		get: operation('teamRoles.get'),
		delete: operation('teamRoles.delete'),
	},
	templates: {
		search: operation('templates.search'),
		create: operation('templates.create'),
		delete: operation('templates.delete'),
		update: operation('templates.update'),
	},
	volumes: {
		list: operation('volumes.list'),
		create: operation('volumes.create'),
		delete: operation('volumes.delete'),
		searchOffers: operation('volumes.searchOffers'),
		unlist: operation('volumes.unlist'),
	},
	gpuMetrics: {
		getCurrent: operation('gpuMetrics.getCurrent'),
		listLocations: operation('gpuMetrics.listLocations'),
		getHistory: operation('gpuMetrics.getHistory'),
	},
	notifications: {
		listTypes: operation('notifications.listTypes'),
		getPreferences: operation('notifications.getPreferences'),
		updatePreferences: operation('notifications.updatePreferences'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		sendTest: operation('webhooks.sendTest'),
	},
	teamMembers: {
		remove: operation('teamMembers.remove'),
		list: operation('teamMembers.list'),
	},
	benchmarks: { search: operation('benchmarks.search') },
	offers: { search: operation('offers.search') },
	billing: {
		listCharges: operation('billing.listCharges'),
		listInvoices: operation('billing.listInvoices'),
		transferCredit: operation('billing.transferCredit'),
		getEarnings: operation('billing.getEarnings'),
	},
	cloudConnections: { list: operation('cloudConnections.list') },
	deployments: {
		get: operation('deployments.get'),
		list: operation('deployments.list'),
		start: operation('deployments.start'),
		stop: operation('deployments.stop'),
	},
	subaccounts: { list: operation('subaccounts.list') },
};
