import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { Raw } from '../hide';
import type { WindmillContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	windmillEndpointInputSchemas as inputs,
	windmillEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<WindmillContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Windmill ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Windmill ${id} answered in a shape this operation does not know, at ${place}.`
					: `Windmill accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
		get: operation('auditLog.get'),
		list: operation('auditLog.list'),
	},
	trash: {
		list: operation('trash.list'),
		get: operation('trash.get'),
		restore: operation('trash.restore'),
		delete: operation('trash.delete'),
		empty: operation('trash.empty'),
	},
	users: {
		get: operation('users.get'),
		update: operation('users.update'),
		remove: operation('users.remove'),
		previewRemoval: operation('users.previewRemoval'),
		whoami: operation('users.whoami'),
		invite: operation('users.invite'),
		add: operation('users.add'),
		revokeInvite: operation('users.revokeInvite'),
		listInvites: operation('users.listInvites'),
		list: operation('users.list'),
	},
	workspaces: { list: operation('workspaces.list') },
	tokens: {
		delete: operation('tokens.delete'),
		list: operation('tokens.list'),
	},
	variables: {
		create: operation('variables.create'),
		delete: operation('variables.delete'),
		update: operation('variables.update'),
		get: operation('variables.get'),
		getSecret: operation('variables.getSecret'),
		exists: operation('variables.exists'),
		list: operation('variables.list'),
	},
	resources: {
		create: operation('resources.create'),
		delete: operation('resources.delete'),
		update: operation('resources.update'),
		listVersions: operation('resources.listVersions'),
		restoreVersion: operation('resources.restoreVersion'),
		get: operation('resources.get'),
		getWithSecrets: operation('resources.getWithSecrets'),
		exists: operation('resources.exists'),
		list: operation('resources.list'),
		createType: operation('resources.createType'),
		deleteType: operation('resources.deleteType'),
		updateType: operation('resources.updateType'),
		getType: operation('resources.getType'),
		listTypes: operation('resources.listTypes'),
	},
	scripts: {
		list: operation('scripts.list'),
		create: operation('scripts.create'),
		update: operation('scripts.update'),
		archive: operation('scripts.archive'),
		archiveVersion: operation('scripts.archiveVersion'),
		delete: operation('scripts.delete'),
		get: operation('scripts.get'),
		countTriggers: operation('scripts.countTriggers'),
		listVersions: operation('scripts.listVersions'),
		setVersionNote: operation('scripts.setVersionNote'),
		exists: operation('scripts.exists'),
		getVersion: operation('scripts.getVersion'),
		getDeploymentStatus: operation('scripts.getDeploymentStatus'),
	},
	workers: {
		listTags: operation('workers.listTags'),
		list: operation('workers.list'),
		getQueue: operation('workers.getQueue'),
	},
	jobs: {
		runScript: operation('jobs.runScript'),
		runFlow: operation('jobs.runFlow'),
		rerun: operation('jobs.rerun'),
		runScriptVersion: operation('jobs.runScriptVersion'),
		runCode: operation('jobs.runCode'),
		runFlowSteps: operation('jobs.runFlowSteps'),
		listQueue: operation('jobs.listQueue'),
		countQueue: operation('jobs.countQueue'),
		countCompleted: operation('jobs.countCompleted'),
		startNow: operation('jobs.startNow'),
		cancelMany: operation('jobs.cancelMany'),
		listRecent: operation('jobs.listRecent'),
		list: operation('jobs.list'),
		get: operation('jobs.get'),
		getLogs: operation('jobs.getLogs'),
		getFlowLogs: operation('jobs.getFlowLogs'),
		getFlowResults: operation('jobs.getFlowResults'),
		getArguments: operation('jobs.getArguments'),
		getResult: operation('jobs.getResult'),
		waitForResult: operation('jobs.waitForResult'),
		deleteContent: operation('jobs.deleteContent'),
		resolve: operation('jobs.resolve'),
		unresolve: operation('jobs.unresolve'),
		cancel: operation('jobs.cancel'),
		forceCancel: operation('jobs.forceCancel'),
	},
	approvals: {
		list: operation('approvals.list'),
		answer: operation('approvals.answer'),
		get: operation('approvals.get'),
	},
	runnables: { search: operation('runnables.search') },
	flows: {
		list: operation('flows.list'),
		listVersions: operation('flows.listVersions'),
		getVersion: operation('flows.getVersion'),
		setVersionNote: operation('flows.setVersionNote'),
		get: operation('flows.get'),
		getDeploymentStatus: operation('flows.getDeploymentStatus'),
		countTriggers: operation('flows.countTriggers'),
		exists: operation('flows.exists'),
		create: operation('flows.create'),
		update: operation('flows.update'),
		setArchived: operation('flows.setArchived'),
		delete: operation('flows.delete'),
	},
	apps: {
		list: operation('apps.list'),
		exists: operation('apps.exists'),
		get: operation('apps.get'),
		listVersions: operation('apps.listVersions'),
		delete: operation('apps.delete'),
	},
	schedules: {
		preview: operation('schedules.preview'),
		create: operation('schedules.create'),
		update: operation('schedules.update'),
		setEnabled: operation('schedules.setEnabled'),
		delete: operation('schedules.delete'),
		get: operation('schedules.get'),
		exists: operation('schedules.exists'),
		list: operation('schedules.list'),
		listWithRuns: operation('schedules.listWithRuns'),
	},
	httpRoutes: {
		create: operation('httpRoutes.create'),
		update: operation('httpRoutes.update'),
		delete: operation('httpRoutes.delete'),
		get: operation('httpRoutes.get'),
		list: operation('httpRoutes.list'),
		exists: operation('httpRoutes.exists'),
		checkAddress: operation('httpRoutes.checkAddress'),
		setMode: operation('httpRoutes.setMode'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
		get: operation('groups.get'),
		addUser: operation('groups.addUser'),
		removeUser: operation('groups.removeUser'),
	},
	folders: {
		list: operation('folders.list'),
		create: operation('folders.create'),
		update: operation('folders.update'),
		delete: operation('folders.delete'),
		get: operation('folders.get'),
		getUsage: operation('folders.getUsage'),
		addOwner: operation('folders.addOwner'),
		removeOwner: operation('folders.removeOwner'),
	},
	sharing: {
		get: operation('sharing.get'),
		add: operation('sharing.add'),
		remove: operation('sharing.remove'),
	},
	inputs: {
		listUsed: operation('inputs.listUsed'),
		getArguments: operation('inputs.getArguments'),
		list: operation('inputs.list'),
		create: operation('inputs.create'),
		update: operation('inputs.update'),
		delete: operation('inputs.delete'),
	},
};
