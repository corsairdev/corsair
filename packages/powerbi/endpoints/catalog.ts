// Generated with endpoints/operation-types.ts from PowerBi's OpenAPI spec:
// one entry per operation in powerbi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { powerbiSchemaEntry } from './openapi-schema';
import { createPowerBiOperation as op } from './operations';

export const powerbiEndpointsNested = {
	dashboards: {
		create: op('dashboards.create'),
		createForWorkspace: op('dashboards.createForWorkspace'),
		delete: op('dashboards.delete'),
		deleteForWorkspace: op('dashboards.deleteForWorkspace'),
		get: op('dashboards.get'),
		getForWorkspace: op('dashboards.getForWorkspace'),
		list: op('dashboards.list'),
		listForWorkspace: op('dashboards.listForWorkspace'),
	},
	dataflowTransactions: {
		list: op('dataflowTransactions.list'),
	},
	dataflows: {
		delete: op('dataflows.delete'),
		list: op('dataflows.list'),
		refresh: op('dataflows.refresh'),
		update: op('dataflows.update'),
	},
	datasetRefreshes: {
		cancel: op('datasetRefreshes.cancel'),
		cancelForWorkspace: op('datasetRefreshes.cancelForWorkspace'),
		get: op('datasetRefreshes.get'),
		getForWorkspace: op('datasetRefreshes.getForWorkspace'),
		list: op('datasetRefreshes.list'),
		listForWorkspace: op('datasetRefreshes.listForWorkspace'),
		start: op('datasetRefreshes.start'),
		startForWorkspace: op('datasetRefreshes.startForWorkspace'),
	},
	datasetSources: {
		list: op('datasetSources.list'),
		listForWorkspace: op('datasetSources.listForWorkspace'),
	},
	datasets: {
		delete: op('datasets.delete'),
		deleteForWorkspace: op('datasets.deleteForWorkspace'),
		get: op('datasets.get'),
		getForWorkspace: op('datasets.getForWorkspace'),
		list: op('datasets.list'),
		listForWorkspace: op('datasets.listForWorkspace'),
		query: op('datasets.query'),
		queryForWorkspace: op('datasets.queryForWorkspace'),
		update: op('datasets.update'),
		updateForWorkspace: op('datasets.updateForWorkspace'),
	},
	imports: {
		get: op('imports.get'),
		getForWorkspace: op('imports.getForWorkspace'),
		list: op('imports.list'),
		listForWorkspace: op('imports.listForWorkspace'),
	},
	pages: {
		get: op('pages.get'),
		getForWorkspace: op('pages.getForWorkspace'),
		list: op('pages.list'),
		listForWorkspace: op('pages.listForWorkspace'),
	},
	refreshSchedules: {
		get: op('refreshSchedules.get'),
		getForWorkspace: op('refreshSchedules.getForWorkspace'),
		update: op('refreshSchedules.update'),
		updateForWorkspace: op('refreshSchedules.updateForWorkspace'),
	},
	reports: {
		clone: op('reports.clone'),
		cloneForWorkspace: op('reports.cloneForWorkspace'),
		delete: op('reports.delete'),
		deleteForWorkspace: op('reports.deleteForWorkspace'),
		get: op('reports.get'),
		getForWorkspace: op('reports.getForWorkspace'),
		list: op('reports.list'),
		listForWorkspace: op('reports.listForWorkspace'),
		rebind: op('reports.rebind'),
		rebindForWorkspace: op('reports.rebindForWorkspace'),
	},
	tiles: {
		get: op('tiles.get'),
		getForWorkspace: op('tiles.getForWorkspace'),
		list: op('tiles.list'),
		listForWorkspace: op('tiles.listForWorkspace'),
	},
	workspaceUsers: {
		add: op('workspaceUsers.add'),
		list: op('workspaceUsers.list'),
		remove: op('workspaceUsers.remove'),
		update: op('workspaceUsers.update'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const powerbiEndpointSchemas = {
	'dashboards.create': powerbiSchemaEntry('dashboards.create'),
	'dashboards.createForWorkspace': powerbiSchemaEntry(
		'dashboards.createForWorkspace',
	),
	'dashboards.delete': powerbiSchemaEntry('dashboards.delete'),
	'dashboards.deleteForWorkspace': powerbiSchemaEntry(
		'dashboards.deleteForWorkspace',
	),
	'dashboards.get': powerbiSchemaEntry('dashboards.get'),
	'dashboards.getForWorkspace': powerbiSchemaEntry(
		'dashboards.getForWorkspace',
	),
	'dashboards.list': powerbiSchemaEntry('dashboards.list'),
	'dashboards.listForWorkspace': powerbiSchemaEntry(
		'dashboards.listForWorkspace',
	),
	'dataflowTransactions.list': powerbiSchemaEntry('dataflowTransactions.list'),
	'dataflows.delete': powerbiSchemaEntry('dataflows.delete'),
	'dataflows.list': powerbiSchemaEntry('dataflows.list'),
	'dataflows.refresh': powerbiSchemaEntry('dataflows.refresh'),
	'dataflows.update': powerbiSchemaEntry('dataflows.update'),
	'datasetRefreshes.cancel': powerbiSchemaEntry('datasetRefreshes.cancel'),
	'datasetRefreshes.cancelForWorkspace': powerbiSchemaEntry(
		'datasetRefreshes.cancelForWorkspace',
	),
	'datasetRefreshes.get': powerbiSchemaEntry('datasetRefreshes.get'),
	'datasetRefreshes.getForWorkspace': powerbiSchemaEntry(
		'datasetRefreshes.getForWorkspace',
	),
	'datasetRefreshes.list': powerbiSchemaEntry('datasetRefreshes.list'),
	'datasetRefreshes.listForWorkspace': powerbiSchemaEntry(
		'datasetRefreshes.listForWorkspace',
	),
	'datasetRefreshes.start': powerbiSchemaEntry('datasetRefreshes.start'),
	'datasetRefreshes.startForWorkspace': powerbiSchemaEntry(
		'datasetRefreshes.startForWorkspace',
	),
	'datasetSources.list': powerbiSchemaEntry('datasetSources.list'),
	'datasetSources.listForWorkspace': powerbiSchemaEntry(
		'datasetSources.listForWorkspace',
	),
	'datasets.delete': powerbiSchemaEntry('datasets.delete'),
	'datasets.deleteForWorkspace': powerbiSchemaEntry(
		'datasets.deleteForWorkspace',
	),
	'datasets.get': powerbiSchemaEntry('datasets.get'),
	'datasets.getForWorkspace': powerbiSchemaEntry('datasets.getForWorkspace'),
	'datasets.list': powerbiSchemaEntry('datasets.list'),
	'datasets.listForWorkspace': powerbiSchemaEntry('datasets.listForWorkspace'),
	'datasets.query': powerbiSchemaEntry('datasets.query'),
	'datasets.queryForWorkspace': powerbiSchemaEntry(
		'datasets.queryForWorkspace',
	),
	'datasets.update': powerbiSchemaEntry('datasets.update'),
	'datasets.updateForWorkspace': powerbiSchemaEntry(
		'datasets.updateForWorkspace',
	),
	'imports.get': powerbiSchemaEntry('imports.get'),
	'imports.getForWorkspace': powerbiSchemaEntry('imports.getForWorkspace'),
	'imports.list': powerbiSchemaEntry('imports.list'),
	'imports.listForWorkspace': powerbiSchemaEntry('imports.listForWorkspace'),
	'pages.get': powerbiSchemaEntry('pages.get'),
	'pages.getForWorkspace': powerbiSchemaEntry('pages.getForWorkspace'),
	'pages.list': powerbiSchemaEntry('pages.list'),
	'pages.listForWorkspace': powerbiSchemaEntry('pages.listForWorkspace'),
	'refreshSchedules.get': powerbiSchemaEntry('refreshSchedules.get'),
	'refreshSchedules.getForWorkspace': powerbiSchemaEntry(
		'refreshSchedules.getForWorkspace',
	),
	'refreshSchedules.update': powerbiSchemaEntry('refreshSchedules.update'),
	'refreshSchedules.updateForWorkspace': powerbiSchemaEntry(
		'refreshSchedules.updateForWorkspace',
	),
	'reports.clone': powerbiSchemaEntry('reports.clone'),
	'reports.cloneForWorkspace': powerbiSchemaEntry('reports.cloneForWorkspace'),
	'reports.delete': powerbiSchemaEntry('reports.delete'),
	'reports.deleteForWorkspace': powerbiSchemaEntry(
		'reports.deleteForWorkspace',
	),
	'reports.get': powerbiSchemaEntry('reports.get'),
	'reports.getForWorkspace': powerbiSchemaEntry('reports.getForWorkspace'),
	'reports.list': powerbiSchemaEntry('reports.list'),
	'reports.listForWorkspace': powerbiSchemaEntry('reports.listForWorkspace'),
	'reports.rebind': powerbiSchemaEntry('reports.rebind'),
	'reports.rebindForWorkspace': powerbiSchemaEntry(
		'reports.rebindForWorkspace',
	),
	'tiles.get': powerbiSchemaEntry('tiles.get'),
	'tiles.getForWorkspace': powerbiSchemaEntry('tiles.getForWorkspace'),
	'tiles.list': powerbiSchemaEntry('tiles.list'),
	'tiles.listForWorkspace': powerbiSchemaEntry('tiles.listForWorkspace'),
	'workspaceUsers.add': powerbiSchemaEntry('workspaceUsers.add'),
	'workspaceUsers.list': powerbiSchemaEntry('workspaceUsers.list'),
	'workspaceUsers.remove': powerbiSchemaEntry('workspaceUsers.remove'),
	'workspaceUsers.update': powerbiSchemaEntry('workspaceUsers.update'),
	'workspaces.create': powerbiSchemaEntry('workspaces.create'),
	'workspaces.delete': powerbiSchemaEntry('workspaces.delete'),
	'workspaces.get': powerbiSchemaEntry('workspaces.get'),
	'workspaces.list': powerbiSchemaEntry('workspaces.list'),
	'workspaces.update': powerbiSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof powerbiEndpointsNested>;

export const powerbiEndpointMeta = {
	'dashboards.create': {
		riskLevel: 'write',
		description: 'Creates a new empty dashboard in **My workspace**.',
	},
	'dashboards.createForWorkspace': {
		riskLevel: 'write',
		description: 'Creates a new empty dashboard in the specified workspace.',
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified dashboard from **My workspace**.',
	},
	'dashboards.deleteForWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified dashboard from the specified workspace.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Returns the specified dashboard from **My workspace**.',
	},
	'dashboards.getForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns the specified dashboard from the specified workspace.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description: 'Returns a list of dashboards from **My workspace**.',
	},
	'dashboards.listForWorkspace': {
		riskLevel: 'read',
		description: 'Returns a list of dashboards from the specified workspace.',
	},
	'dataflowTransactions.list': {
		riskLevel: 'read',
		description: 'Returns a list of transactions for the specified dataflow.',
	},
	'dataflows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a dataflow from Power BI data prep storage, including its definition file and model.',
	},
	'dataflows.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all dataflows from the specified workspace.',
	},
	'dataflows.refresh': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Triggers a refresh for the specified dataflow.',
	},
	'dataflows.update': {
		riskLevel: 'write',
		description: 'Updates dataflow properties, capabilities and settings.',
	},
	'datasetRefreshes.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels the specified refresh operation for the specified dataset from **My workspace**.',
	},
	'datasetRefreshes.cancelForWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels the specified refresh operation for the specified dataset from the specified workspace.',
	},
	'datasetRefreshes.get': {
		riskLevel: 'read',
		description:
			'Returns execution details of a refresh operation for the specified dataset from **My workspace**.',
	},
	'datasetRefreshes.getForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns execution details of a refresh operation for the specified dataset from the specified workspace.',
	},
	'datasetRefreshes.list': {
		riskLevel: 'read',
		description:
			'Returns the refresh history for the specified dataset from **My workspace**.',
	},
	'datasetRefreshes.listForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns the refresh history for the specified dataset from the specified workspace.',
	},
	'datasetRefreshes.start': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Triggers a refresh for the specified dataset from **My workspace**. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set.',
	},
	'datasetRefreshes.startForWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Triggers a refresh for the specified dataset from the specified workspace. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set.',
	},
	'datasetSources.list': {
		riskLevel: 'read',
		description:
			'Returns a list of data sources for the specified dataset from **My workspace**.',
	},
	'datasetSources.listForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns a list of data sources for the specified dataset from the specified workspace.',
	},
	'datasets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified dataset from **My workspace**.',
	},
	'datasets.deleteForWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified dataset from the specified workspace.',
	},
	'datasets.get': {
		riskLevel: 'read',
		description: 'Returns the specified dataset from **My workspace**.',
	},
	'datasets.getForWorkspace': {
		riskLevel: 'read',
		description: 'Returns the specified dataset from the specified workspace.',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'Returns a list of datasets from **My workspace**.',
	},
	'datasets.listForWorkspace': {
		riskLevel: 'read',
		description: 'Returns a list of datasets from the specified workspace.',
	},
	'datasets.query': {
		riskLevel: 'read',
		description:
			'Executes Data Analysis Expressions (DAX) queries against the provided dataset. The dataset must reside in **My workspace** or another workspace.',
	},
	'datasets.queryForWorkspace': {
		riskLevel: 'write',
		description:
			'Executes Data Analysis Expressions (DAX) queries against the provided dataset.',
	},
	'datasets.update': {
		riskLevel: 'write',
		description:
			'Updates the properties for the specified dataset from **My workspace**.',
	},
	'datasets.updateForWorkspace': {
		riskLevel: 'write',
		description:
			'Updates the properties for the specified dataset from the specified workspace.',
	},
	'imports.get': {
		riskLevel: 'read',
		description: 'Returns the specified import from **My workspace**.',
	},
	'imports.getForWorkspace': {
		riskLevel: 'read',
		description: 'Returns the specified import from the specified workspace.',
	},
	'imports.list': {
		riskLevel: 'read',
		description: 'Returns a list of imports from **My workspace**.',
	},
	'imports.listForWorkspace': {
		riskLevel: 'read',
		description: 'Returns a list of imports from the specified workspace.',
	},
	'pages.get': {
		riskLevel: 'read',
		description:
			'Returns the specified page within the specified report from **My workspace**.',
	},
	'pages.getForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns the specified page within the specified report from the specified workspace.',
	},
	'pages.list': {
		riskLevel: 'read',
		description:
			'Returns a list of pages within the specified report from **My workspace**.',
	},
	'pages.listForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns a list of pages within the specified report from the specified workspace.',
	},
	'refreshSchedules.get': {
		riskLevel: 'read',
		description:
			'Returns the refresh schedule for the specified dataset from **My workspace**.',
	},
	'refreshSchedules.getForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns the refresh schedule for the specified dataset from the specified workspace.',
	},
	'refreshSchedules.update': {
		riskLevel: 'write',
		description:
			'Updates the refresh schedule for the specified dataset from **My workspace**.',
	},
	'refreshSchedules.updateForWorkspace': {
		riskLevel: 'write',
		description:
			'Updates the refresh schedule for the specified dataset from the specified workspace.',
	},
	'reports.clone': {
		riskLevel: 'write',
		description: 'Clones the specified report from **My workspace**.',
	},
	'reports.cloneForWorkspace': {
		riskLevel: 'write',
		description: 'Clones the specified report from the specified workspace.',
	},
	'reports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified report from **My workspace**.',
	},
	'reports.deleteForWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified report from the specified workspace.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Returns the specified report from **My workspace**.',
	},
	'reports.getForWorkspace': {
		riskLevel: 'read',
		description: 'Returns the specified report from the specified workspace.',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'Returns a list of reports from **My workspace**.',
	},
	'reports.listForWorkspace': {
		riskLevel: 'read',
		description: 'Returns a list of reports from the specified workspace.',
	},
	'reports.rebind': {
		riskLevel: 'write',
		description:
			'Rebinds the specified report from **My workspace** to the specified dataset.',
	},
	'reports.rebindForWorkspace': {
		riskLevel: 'write',
		description:
			'Rebinds the specified report from the specified workspace to the specified dataset.',
	},
	'tiles.get': {
		riskLevel: 'read',
		description:
			'Returns the specified tile within the specified dashboard from **My workspace**.',
	},
	'tiles.getForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns the specified tile within the specified dashboard from the specified workspace.',
	},
	'tiles.list': {
		riskLevel: 'read',
		description:
			'Returns a list of tiles within the specified dashboard from **My workspace**.',
	},
	'tiles.listForWorkspace': {
		riskLevel: 'read',
		description:
			'Returns a list of tiles within the specified dashboard from the specified workspace.',
	},
	'workspaceUsers.add': {
		riskLevel: 'write',
		description:
			'Grants the specified user the specified permissions to the specified workspace.',
	},
	'workspaceUsers.list': {
		riskLevel: 'read',
		description:
			'Returns a list of users that have access to the specified workspace.',
	},
	'workspaceUsers.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified user permissions from the specified workspace.',
	},
	'workspaceUsers.update': {
		riskLevel: 'write',
		description:
			'Updates the specified user permissions to the specified workspace.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'Creates a workspace. The response may contain the workspace object or a value array containing it.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified workspace.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Returns a specified workspace.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'Returns a list of workspaces the user has access to.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'Updates a specified workspace.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof powerbiEndpointsNested>;
