import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { Raw } from '../hide';
import type { OpenobserveContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	openobserveEndpointInputSchemas as inputs,
	openobserveEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OpenobserveContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid OpenObserve ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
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
					? `OpenObserve ${id} answered in a shape this operation does not know, at ${place}.`
					: `OpenObserve accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	organizations: {
		list: operation('organizations.list'),
		getServerConfig: operation('organizations.getServerConfig'),
		getOverview: operation('organizations.getOverview'),
		rename: operation('organizations.rename'),
		getSettings: operation('organizations.getSettings'),
		updateSettings: operation('organizations.updateSettings'),
		getSummary: operation('organizations.getSummary'),
	},
	alerts: {
		list: operation('alerts.list'),
		create: operation('alerts.create'),
		previewSql: operation('alerts.previewSql'),
		listHistory: operation('alerts.listHistory'),
		move: operation('alerts.move'),
		listTags: operation('alerts.listTags'),
		get: operation('alerts.get'),
		update: operation('alerts.update'),
		delete: operation('alerts.delete'),
		acknowledge: operation('alerts.acknowledge'),
		listAcknowledgements: operation('alerts.listAcknowledgements'),
		copy: operation('alerts.copy'),
		setEnabled: operation('alerts.setEnabled'),
		sendNow: operation('alerts.sendNow'),
		unacknowledge: operation('alerts.unacknowledge'),
	},
	folders: {
		list: operation('folders.list'),
		create: operation('folders.create'),
		get: operation('folders.get'),
		update: operation('folders.update'),
		delete: operation('folders.delete'),
	},
	reports: {
		list: operation('reports.list'),
		create: operation('reports.create'),
		listHistory: operation('reports.listHistory'),
		move: operation('reports.move'),
		get: operation('reports.get'),
		update: operation('reports.update'),
		delete: operation('reports.delete'),
		setEnabled: operation('reports.setEnabled'),
		sendNow: operation('reports.sendNow'),
	},
	search: {
		run: operation('search.run'),
		listFunctions: operation('search.listFunctions'),
		listHistory: operation('search.listHistory'),
		describe: operation('search.describe'),
		around: operation('search.around'),
		listValues: operation('search.listValues'),
	},
	alertDestinations: {
		list: operation('alertDestinations.list'),
		create: operation('alertDestinations.create'),
		get: operation('alertDestinations.get'),
		update: operation('alertDestinations.update'),
		delete: operation('alertDestinations.delete'),
		sendTest: operation('alertDestinations.sendTest'),
	},
	alertTemplates: {
		list: operation('alertTemplates.list'),
		create: operation('alertTemplates.create'),
		get: operation('alertTemplates.get'),
		update: operation('alertTemplates.update'),
		delete: operation('alertTemplates.delete'),
	},
	dashboards: {
		list: operation('dashboards.list'),
		create: operation('dashboards.create'),
		move: operation('dashboards.move'),
		get: operation('dashboards.get'),
		update: operation('dashboards.update'),
		delete: operation('dashboards.delete'),
		listAnnotations: operation('dashboards.listAnnotations'),
		addAnnotations: operation('dashboards.addAnnotations'),
		deleteAnnotations: operation('dashboards.deleteAnnotations'),
		addPanel: operation('dashboards.addPanel'),
		updatePanel: operation('dashboards.updatePanel'),
		deletePanel: operation('dashboards.deletePanel'),
	},
	enrichmentTables: {
		listImports: operation('enrichmentTables.listImports'),
		importFromUrl: operation('enrichmentTables.importFromUrl'),
	},
	functions: {
		list: operation('functions.list'),
		create: operation('functions.create'),
		test: operation('functions.test'),
		listPipelines: operation('functions.listPipelines'),
		update: operation('functions.update'),
		delete: operation('functions.delete'),
	},
	metrics: {
		add: operation('metrics.add'),
		getUsage: operation('metrics.getUsage'),
		listLabelValues: operation('metrics.listLabelValues'),
		listLabels: operation('metrics.listLabels'),
		list: operation('metrics.list'),
		query: operation('metrics.query'),
		queryRange: operation('metrics.queryRange'),
		listSeries: operation('metrics.listSeries'),
	},
	keyValues: {
		list: operation('keyValues.list'),
		get: operation('keyValues.get'),
		set: operation('keyValues.set'),
		delete: operation('keyValues.delete'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		create: operation('pipelines.create'),
		update: operation('pipelines.update'),
		listHistory: operation('pipelines.listHistory'),
		listStreams: operation('pipelines.listStreams'),
		get: operation('pipelines.get'),
		delete: operation('pipelines.delete'),
		setEnabled: operation('pipelines.setEnabled'),
	},
	serviceAccounts: {
		list: operation('serviceAccounts.list'),
		delete: operation('serviceAccounts.delete'),
	},
	streams: {
		list: operation('streams.list'),
		create: operation('streams.create'),
		delete: operation('streams.delete'),
		deleteData: operation('streams.deleteData'),
		getDeletion: operation('streams.getDeletion'),
		deleteFields: operation('streams.deleteFields'),
		get: operation('streams.get'),
		updateSettings: operation('streams.updateSettings'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		listRoles: operation('users.listRoles'),
		addExisting: operation('users.addExisting'),
		update: operation('users.update'),
		remove: operation('users.remove'),
	},
	logs: { add: operation('logs.add') },
	traces: { list: operation('traces.list'), get: operation('traces.get') },
};
