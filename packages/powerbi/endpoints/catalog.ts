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
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		list: op('dashboards.list'),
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
		get: op('datasetRefreshes.get'),
		list: op('datasetRefreshes.list'),
		start: op('datasetRefreshes.start'),
	},
	datasetSources: {
		list: op('datasetSources.list'),
	},
	datasets: {
		delete: op('datasets.delete'),
		get: op('datasets.get'),
		list: op('datasets.list'),
		query: op('datasets.query'),
		update: op('datasets.update'),
	},
	imports: {
		get: op('imports.get'),
		list: op('imports.list'),
	},
	pages: {
		get: op('pages.get'),
		list: op('pages.list'),
	},
	refreshSchedules: {
		get: op('refreshSchedules.get'),
		update: op('refreshSchedules.update'),
	},
	reports: {
		clone: op('reports.clone'),
		delete: op('reports.delete'),
		get: op('reports.get'),
		list: op('reports.list'),
		rebind: op('reports.rebind'),
	},
	tiles: {
		get: op('tiles.get'),
		list: op('tiles.list'),
	},
	workspaceDashboards: {
		create: op('workspaceDashboards.create'),
		delete: op('workspaceDashboards.delete'),
		get: op('workspaceDashboards.get'),
		list: op('workspaceDashboards.list'),
	},
	workspaceDatasetRefreshes: {
		cancel: op('workspaceDatasetRefreshes.cancel'),
		get: op('workspaceDatasetRefreshes.get'),
		list: op('workspaceDatasetRefreshes.list'),
		start: op('workspaceDatasetRefreshes.start'),
	},
	workspaceDatasetSources: {
		list: op('workspaceDatasetSources.list'),
	},
	workspaceDatasets: {
		delete: op('workspaceDatasets.delete'),
		get: op('workspaceDatasets.get'),
		list: op('workspaceDatasets.list'),
		query: op('workspaceDatasets.query'),
		update: op('workspaceDatasets.update'),
	},
	workspaceImports: {
		get: op('workspaceImports.get'),
		list: op('workspaceImports.list'),
	},
	workspacePages: {
		get: op('workspacePages.get'),
		list: op('workspacePages.list'),
	},
	workspaceRefreshSchedules: {
		get: op('workspaceRefreshSchedules.get'),
		update: op('workspaceRefreshSchedules.update'),
	},
	workspaceReports: {
		clone: op('workspaceReports.clone'),
		delete: op('workspaceReports.delete'),
		get: op('workspaceReports.get'),
		list: op('workspaceReports.list'),
		rebind: op('workspaceReports.rebind'),
	},
	workspaceTiles: {
		get: op('workspaceTiles.get'),
		list: op('workspaceTiles.list'),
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
	'dashboards.delete': powerbiSchemaEntry('dashboards.delete'),
	'dashboards.get': powerbiSchemaEntry('dashboards.get'),
	'dashboards.list': powerbiSchemaEntry('dashboards.list'),
	'dataflowTransactions.list': powerbiSchemaEntry('dataflowTransactions.list'),
	'dataflows.delete': powerbiSchemaEntry('dataflows.delete'),
	'dataflows.list': powerbiSchemaEntry('dataflows.list'),
	'dataflows.refresh': powerbiSchemaEntry('dataflows.refresh'),
	'dataflows.update': powerbiSchemaEntry('dataflows.update'),
	'datasetRefreshes.cancel': powerbiSchemaEntry('datasetRefreshes.cancel'),
	'datasetRefreshes.get': powerbiSchemaEntry('datasetRefreshes.get'),
	'datasetRefreshes.list': powerbiSchemaEntry('datasetRefreshes.list'),
	'datasetRefreshes.start': powerbiSchemaEntry('datasetRefreshes.start'),
	'datasetSources.list': powerbiSchemaEntry('datasetSources.list'),
	'datasets.delete': powerbiSchemaEntry('datasets.delete'),
	'datasets.get': powerbiSchemaEntry('datasets.get'),
	'datasets.list': powerbiSchemaEntry('datasets.list'),
	'datasets.query': powerbiSchemaEntry('datasets.query'),
	'datasets.update': powerbiSchemaEntry('datasets.update'),
	'imports.get': powerbiSchemaEntry('imports.get'),
	'imports.list': powerbiSchemaEntry('imports.list'),
	'pages.get': powerbiSchemaEntry('pages.get'),
	'pages.list': powerbiSchemaEntry('pages.list'),
	'refreshSchedules.get': powerbiSchemaEntry('refreshSchedules.get'),
	'refreshSchedules.update': powerbiSchemaEntry('refreshSchedules.update'),
	'reports.clone': powerbiSchemaEntry('reports.clone'),
	'reports.delete': powerbiSchemaEntry('reports.delete'),
	'reports.get': powerbiSchemaEntry('reports.get'),
	'reports.list': powerbiSchemaEntry('reports.list'),
	'reports.rebind': powerbiSchemaEntry('reports.rebind'),
	'tiles.get': powerbiSchemaEntry('tiles.get'),
	'tiles.list': powerbiSchemaEntry('tiles.list'),
	'workspaceDashboards.create': powerbiSchemaEntry(
		'workspaceDashboards.create',
	),
	'workspaceDashboards.delete': powerbiSchemaEntry(
		'workspaceDashboards.delete',
	),
	'workspaceDashboards.get': powerbiSchemaEntry('workspaceDashboards.get'),
	'workspaceDashboards.list': powerbiSchemaEntry('workspaceDashboards.list'),
	'workspaceDatasetRefreshes.cancel': powerbiSchemaEntry(
		'workspaceDatasetRefreshes.cancel',
	),
	'workspaceDatasetRefreshes.get': powerbiSchemaEntry(
		'workspaceDatasetRefreshes.get',
	),
	'workspaceDatasetRefreshes.list': powerbiSchemaEntry(
		'workspaceDatasetRefreshes.list',
	),
	'workspaceDatasetRefreshes.start': powerbiSchemaEntry(
		'workspaceDatasetRefreshes.start',
	),
	'workspaceDatasetSources.list': powerbiSchemaEntry(
		'workspaceDatasetSources.list',
	),
	'workspaceDatasets.delete': powerbiSchemaEntry('workspaceDatasets.delete'),
	'workspaceDatasets.get': powerbiSchemaEntry('workspaceDatasets.get'),
	'workspaceDatasets.list': powerbiSchemaEntry('workspaceDatasets.list'),
	'workspaceDatasets.query': powerbiSchemaEntry('workspaceDatasets.query'),
	'workspaceDatasets.update': powerbiSchemaEntry('workspaceDatasets.update'),
	'workspaceImports.get': powerbiSchemaEntry('workspaceImports.get'),
	'workspaceImports.list': powerbiSchemaEntry('workspaceImports.list'),
	'workspacePages.get': powerbiSchemaEntry('workspacePages.get'),
	'workspacePages.list': powerbiSchemaEntry('workspacePages.list'),
	'workspaceRefreshSchedules.get': powerbiSchemaEntry(
		'workspaceRefreshSchedules.get',
	),
	'workspaceRefreshSchedules.update': powerbiSchemaEntry(
		'workspaceRefreshSchedules.update',
	),
	'workspaceReports.clone': powerbiSchemaEntry('workspaceReports.clone'),
	'workspaceReports.delete': powerbiSchemaEntry('workspaceReports.delete'),
	'workspaceReports.get': powerbiSchemaEntry('workspaceReports.get'),
	'workspaceReports.list': powerbiSchemaEntry('workspaceReports.list'),
	'workspaceReports.rebind': powerbiSchemaEntry('workspaceReports.rebind'),
	'workspaceTiles.get': powerbiSchemaEntry('workspaceTiles.get'),
	'workspaceTiles.list': powerbiSchemaEntry('workspaceTiles.list'),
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
	'dashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified dashboard from **My workspace**.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Returns the specified dashboard from **My workspace**.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description: 'Returns a list of dashboards from **My workspace**.',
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
	'datasetRefreshes.get': {
		riskLevel: 'read',
		description:
			'Returns execution details of a refresh operation for the specified dataset from **My workspace**.',
	},
	'datasetRefreshes.list': {
		riskLevel: 'read',
		description:
			'Returns the refresh history for the specified dataset from **My workspace**.',
	},
	'datasetRefreshes.start': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Triggers a refresh for the specified dataset from **My workspace**. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set.',
	},
	'datasetSources.list': {
		riskLevel: 'read',
		description:
			'Returns a list of data sources for the specified dataset from **My workspace**.',
	},
	'datasets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified dataset from **My workspace**.',
	},
	'datasets.get': {
		riskLevel: 'read',
		description: 'Returns the specified dataset from **My workspace**.',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'Returns a list of datasets from **My workspace**.',
	},
	'datasets.query': {
		riskLevel: 'read',
		description:
			'Executes Data Analysis Expressions (DAX) queries against the provided dataset. The dataset must reside in **My workspace** or another workspace.',
	},
	'datasets.update': {
		riskLevel: 'write',
		description:
			'Updates the properties for the specified dataset from **My workspace**.',
	},
	'imports.get': {
		riskLevel: 'read',
		description: 'Returns the specified import from **My workspace**.',
	},
	'imports.list': {
		riskLevel: 'read',
		description: 'Returns a list of imports from **My workspace**.',
	},
	'pages.get': {
		riskLevel: 'read',
		description:
			'Returns the specified page within the specified report from **My workspace**.',
	},
	'pages.list': {
		riskLevel: 'read',
		description:
			'Returns a list of pages within the specified report from **My workspace**.',
	},
	'refreshSchedules.get': {
		riskLevel: 'read',
		description:
			'Returns the refresh schedule for the specified dataset from **My workspace**.',
	},
	'refreshSchedules.update': {
		riskLevel: 'write',
		description:
			'Updates the refresh schedule for the specified dataset from **My workspace**.',
	},
	'reports.clone': {
		riskLevel: 'write',
		description: 'Clones the specified report from **My workspace**.',
	},
	'reports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified report from **My workspace**.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Returns the specified report from **My workspace**.',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'Returns a list of reports from **My workspace**.',
	},
	'reports.rebind': {
		riskLevel: 'write',
		description:
			'Rebinds the specified report from **My workspace** to the specified dataset.',
	},
	'tiles.get': {
		riskLevel: 'read',
		description:
			'Returns the specified tile within the specified dashboard from **My workspace**.',
	},
	'tiles.list': {
		riskLevel: 'read',
		description:
			'Returns a list of tiles within the specified dashboard from **My workspace**.',
	},
	'workspaceDashboards.create': {
		riskLevel: 'write',
		description: 'Creates a new empty dashboard in the specified workspace.',
	},
	'workspaceDashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified dashboard from the specified workspace.',
	},
	'workspaceDashboards.get': {
		riskLevel: 'read',
		description:
			'Returns the specified dashboard from the specified workspace.',
	},
	'workspaceDashboards.list': {
		riskLevel: 'read',
		description: 'Returns a list of dashboards from the specified workspace.',
	},
	'workspaceDatasetRefreshes.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels the specified refresh operation for the specified dataset from the specified workspace.',
	},
	'workspaceDatasetRefreshes.get': {
		riskLevel: 'read',
		description:
			'Returns execution details of a refresh operation for the specified dataset from the specified workspace.',
	},
	'workspaceDatasetRefreshes.list': {
		riskLevel: 'read',
		description:
			'Returns the refresh history for the specified dataset from the specified workspace.',
	},
	'workspaceDatasetRefreshes.start': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Triggers a refresh for the specified dataset from the specified workspace. An [enhanced refresh](https://learn.microsoft.com/power-bi/connect-data/asynchronous-refresh) is triggered only if a request payload other than `notifyOption` is set.',
	},
	'workspaceDatasetSources.list': {
		riskLevel: 'read',
		description:
			'Returns a list of data sources for the specified dataset from the specified workspace.',
	},
	'workspaceDatasets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified dataset from the specified workspace.',
	},
	'workspaceDatasets.get': {
		riskLevel: 'read',
		description: 'Returns the specified dataset from the specified workspace.',
	},
	'workspaceDatasets.list': {
		riskLevel: 'read',
		description: 'Returns a list of datasets from the specified workspace.',
	},
	'workspaceDatasets.query': {
		riskLevel: 'read',
		description:
			'Executes Data Analysis Expressions (DAX) queries against the provided dataset.',
	},
	'workspaceDatasets.update': {
		riskLevel: 'write',
		description:
			'Updates the properties for the specified dataset from the specified workspace.',
	},
	'workspaceImports.get': {
		riskLevel: 'read',
		description: 'Returns the specified import from the specified workspace.',
	},
	'workspaceImports.list': {
		riskLevel: 'read',
		description: 'Returns a list of imports from the specified workspace.',
	},
	'workspacePages.get': {
		riskLevel: 'read',
		description:
			'Returns the specified page within the specified report from the specified workspace.',
	},
	'workspacePages.list': {
		riskLevel: 'read',
		description:
			'Returns a list of pages within the specified report from the specified workspace.',
	},
	'workspaceRefreshSchedules.get': {
		riskLevel: 'read',
		description:
			'Returns the refresh schedule for the specified dataset from the specified workspace.',
	},
	'workspaceRefreshSchedules.update': {
		riskLevel: 'write',
		description:
			'Updates the refresh schedule for the specified dataset from the specified workspace.',
	},
	'workspaceReports.clone': {
		riskLevel: 'write',
		description: 'Clones the specified report from the specified workspace.',
	},
	'workspaceReports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified report from the specified workspace.',
	},
	'workspaceReports.get': {
		riskLevel: 'read',
		description: 'Returns the specified report from the specified workspace.',
	},
	'workspaceReports.list': {
		riskLevel: 'read',
		description: 'Returns a list of reports from the specified workspace.',
	},
	'workspaceReports.rebind': {
		riskLevel: 'write',
		description:
			'Rebinds the specified report from the specified workspace to the specified dataset.',
	},
	'workspaceTiles.get': {
		riskLevel: 'read',
		description:
			'Returns the specified tile within the specified dashboard from the specified workspace.',
	},
	'workspaceTiles.list': {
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
