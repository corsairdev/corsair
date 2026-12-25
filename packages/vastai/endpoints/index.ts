import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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

/** Every field name in a schema. */
// A JSON schema can hold anything at any depth.
function names(node: unknown, found = new Set<string>()): Set<string> {
	if (typeof node !== 'object' || !node) return found;
	for (const [key, inner] of Object.entries(node)) {
		if (key === 'properties')
			for (const name of Object.keys(inner)) found.add(name);
		names(inner, found);
	}
	return found;
}

/** Where a value is wrong. A name the schema does not have came from a person and can be personal, so it stays out. */
function place(schema: z.ZodType, path: readonly PropertyKey[]) {
	const known = names(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return path
		.map((part) =>
			typeof part === 'number' || known.has(String(part)) ? String(part) : '…',
		)
		.join('.');
}

/** What is wrong with an argument, without its value. */
function reason(issue: z.core.$ZodIssue | undefined) {
	if (issue?.code !== 'unrecognized_keys')
		return issue?.message ?? 'not accepted';
	// Only what looks like a field name is repeated: a key can also be an address or a phone number.
	const typed = issue.keys.filter((name) => /^[A-Za-z_]\w{0,39}$/.test(name));
	return `there is no such field${typed.length ? `: ${typed.join(', ')}` : ''}`;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VastaiContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Vast.ai ${id} input at ${place(inputs[id], issue?.path ?? []) || 'request'}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		// An answer nobody documented is no proof that a change is done.
		if (!output.success) {
			const { riskLevel }: Route = routes[id];
			const at =
				place(outputs[id], output.error.issues[0]?.path ?? []) ||
				'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Vast.ai ${id} answered in a shape this operation does not know, at ${at}.`
					: `Vast.ai accepted ${id}, but its reply has a shape this operation does not know, at ${at}. Check the outcome before retrying.`,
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
		prepay: operation('instances.prepay'),
		reboot: operation('instances.reboot'),
		recycle: operation('instances.recycle'),
		getDeposit: operation('instances.getDeposit'),
		list: operation('instances.list'),
		getLogs: operation('instances.getLogs'),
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
		setDefaultJob: operation('machines.setDefaultJob'),
		setMinimumBid: operation('machines.setMinimumBid'),
		list: operation('machines.list'),
		unlist: operation('machines.unlist'),
		scheduleMaintenance: operation('machines.scheduleMaintenance'),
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
	teamMembers: {
		list: operation('teamMembers.list'),
		remove: operation('teamMembers.remove'),
	},
};
