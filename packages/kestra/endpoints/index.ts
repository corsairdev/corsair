import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KestraContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	kestraEndpointInputSchemas as inputs,
	kestraEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<KestraContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Kestra ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Kestra ${id} answered in a shape this operation does not know, at ${place}.`
					: `Kestra accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
		getInfo: operation('server.getInfo'),
		getUsage: operation('server.getUsage'),
	},
	expressions: {
		listFilters: operation('expressions.listFilters'),
		listFunctions: operation('expressions.listFunctions'),
	},
	plugins: { list: operation('plugins.list'), get: operation('plugins.get') },
	concurrencyLimits: {
		list: operation('concurrencyLimits.list'),
		get: operation('concurrencyLimits.get'),
	},
	executions: {
		listLatest: operation('executions.listLatest'),
		getAverageDuration: operation('executions.getAverageDuration'),
		search: operation('executions.search'),
		get: operation('executions.get'),
		delete: operation('executions.delete'),
		cancelApproval: operation('executions.cancelApproval'),
		changeStatus: operation('executions.changeStatus'),
		forceRun: operation('executions.forceRun'),
		interruptTask: operation('executions.interruptTask'),
		kill: operation('executions.kill'),
		updateLabels: operation('executions.updateLabels'),
		pause: operation('executions.pause'),
		replay: operation('executions.replay'),
		reschedule: operation('executions.reschedule'),
		restart: operation('executions.restart'),
		resume: operation('executions.resume'),
		review: operation('executions.review'),
		changeTaskStatus: operation('executions.changeTaskStatus'),
		unqueue: operation('executions.unqueue'),
		start: operation('executions.start'),
		checkInputs: operation('executions.checkInputs'),
	},
	outputs: {
		downloadFile: operation('outputs.downloadFile'),
		previewFile: operation('outputs.previewFile'),
		get: operation('outputs.get'),
		listTasks: operation('outputs.listTasks'),
		getTask: operation('outputs.getTask'),
	},
	flows: {
		create: operation('flows.create'),
		listDeprecated: operation('flows.listDeprecated'),
		setEnabled: operation('flows.setEnabled'),
		search: operation('flows.search'),
		searchSource: operation('flows.searchSource'),
		validate: operation('flows.validate'),
		get: operation('flows.get'),
		update: operation('flows.update'),
		restoreRevision: operation('flows.restoreRevision'),
		delete: operation('flows.delete'),
		listDependencies: operation('flows.listDependencies'),
		listRevisions: operation('flows.listRevisions'),
		deleteRevisions: operation('flows.deleteRevisions'),
		listNamespaceDependencies: operation('flows.listNamespaceDependencies'),
	},
	keyValues: {
		list: operation('keyValues.list'),
		listInherited: operation('keyValues.listInherited'),
		get: operation('keyValues.get'),
		set: operation('keyValues.set'),
		delete: operation('keyValues.delete'),
	},
	logs: {
		search: operation('logs.search'),
		listForExecution: operation('logs.listForExecution'),
		deleteForExecution: operation('logs.deleteForExecution'),
		deleteForFlow: operation('logs.deleteForFlow'),
	},
	metrics: {
		aggregate: operation('metrics.aggregate'),
		listNames: operation('metrics.listNames'),
		listForExecution: operation('metrics.listForExecution'),
	},
	namespaces: { search: operation('namespaces.search') },
	files: {
		read: operation('files.read'),
		write: operation('files.write'),
		move: operation('files.move'),
		delete: operation('files.delete'),
		deleteFolder: operation('files.deleteFolder'),
		listFolder: operation('files.listFolder'),
		createFolder: operation('files.createFolder'),
		listRevisions: operation('files.listRevisions'),
		search: operation('files.search'),
		getInfo: operation('files.getInfo'),
	},
	secrets: {
		listInherited: operation('secrets.listInherited'),
		list: operation('secrets.list'),
	},
	triggers: {
		createBackfill: operation('triggers.createBackfill'),
		deleteBackfill: operation('triggers.deleteBackfill'),
		pauseBackfill: operation('triggers.pauseBackfill'),
		resumeBackfill: operation('triggers.resumeBackfill'),
		search: operation('triggers.search'),
		setEnabled: operation('triggers.setEnabled'),
		listForFlow: operation('triggers.listForFlow'),
		restart: operation('triggers.restart'),
		unlock: operation('triggers.unlock'),
	},
};
