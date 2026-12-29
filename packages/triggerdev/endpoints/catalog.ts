// Generated with endpoints/operation-types.ts from Trigger.dev's OpenAPI spec:
// one entry per operation in triggerdev-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { triggerdevSchemaEntry } from './openapi-schema';
import { createTriggerDevOperation as op } from './operations';

export const triggerdevEndpointsNested = {
	batches: {
		getBatch: op('batches.getBatch'),
		getBatchResults: op('batches.getBatchResults'),
	},
	bulkActions: {
		abortBulkAction: op('bulkActions.abortBulkAction'),
		createBulkAction: op('bulkActions.createBulkAction'),
		getBulkAction: op('bulkActions.getBulkAction'),
		listBulkActions: op('bulkActions.listBulkActions'),
	},
	concurrencyLimits: {
		getConcurrencyLimit: op('concurrencyLimits.getConcurrencyLimit'),
		listConcurrencyLimits: op('concurrencyLimits.listConcurrencyLimits'),
		overrideConcurrencyLimit: op('concurrencyLimits.overrideConcurrencyLimit'),
		pauseConcurrencyLimit: op('concurrencyLimits.pauseConcurrencyLimit'),
		resetConcurrencyLimit: op('concurrencyLimits.resetConcurrencyLimit'),
	},
	dashboardWidgets: {
		add: op('dashboardWidgets.add'),
		delete: op('dashboardWidgets.delete'),
		update: op('dashboardWidgets.update'),
	},
	dashboards: {
		create: op('dashboards.create'),
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		list: op('dashboards.list'),
		replace: op('dashboards.replace'),
		update: op('dashboards.update'),
	},
	deployments: {
		clearSkewThreshold: op('deployments.clearSkewThreshold'),
		get: op('deployments.get'),
		getLatest: op('deployments.getLatest'),
		getSkewThreshold: op('deployments.getSkewThreshold'),
		list: op('deployments.list'),
		promote: op('deployments.promote'),
		setSkewThreshold: op('deployments.setSkewThreshold'),
	},
	envVars: {
		create: op('envVars.create'),
		delete: op('envVars.delete'),
		get: op('envVars.get'),
		import: op('envVars.import'),
		list: op('envVars.list'),
		update: op('envVars.update'),
	},
	errors: {
		get: op('errors.get'),
		ignore: op('errors.ignore'),
		list: op('errors.list'),
		resolve: op('errors.resolve'),
		unresolve: op('errors.unresolve'),
	},
	queries: {
		execute: op('queries.execute'),
		getSchema: op('queries.getSchema'),
	},
	queues: {
		get: op('queues.get'),
		list: op('queues.list'),
		overrideConcurrency: op('queues.overrideConcurrency'),
		pause: op('queues.pause'),
		resetConcurrency: op('queues.resetConcurrency'),
	},
	runs: {
		addTags: op('runs.addTags'),
		cancel: op('runs.cancel'),
		get: op('runs.get'),
		getEvents: op('runs.getEvents'),
		getResult: op('runs.getResult'),
		getTrace: op('runs.getTrace'),
		list: op('runs.list'),
		listByProject: op('runs.listByProject'),
		replay: op('runs.replay'),
		reschedule: op('runs.reschedule'),
		updateMetadata: op('runs.updateMetadata'),
	},
	schedules: {
		activate: op('schedules.activate'),
		create: op('schedules.create'),
		deactivate: op('schedules.deactivate'),
		delete: op('schedules.delete'),
		get: op('schedules.get'),
		list: op('schedules.list'),
		listTimezones: op('schedules.listTimezones'),
		update: op('schedules.update'),
	},
	sessions: {
		close: op('sessions.close'),
		create: op('sessions.create'),
		get: op('sessions.get'),
		list: op('sessions.list'),
		update: op('sessions.update'),
	},
	tasks: {
		trigger: op('tasks.trigger'),
		triggerBatch: op('tasks.triggerBatch'),
		triggerBatchForTask: op('tasks.triggerBatchForTask'),
	},
	waitpoints: {
		complete: op('waitpoints.complete'),
		create: op('waitpoints.create'),
		get: op('waitpoints.get'),
		list: op('waitpoints.list'),
	},
	webhookDeliveries: {
		get: op('webhookDeliveries.get'),
		list: op('webhookDeliveries.list'),
		replay: op('webhookDeliveries.replay'),
	},
	webhookEndpoints: {
		disable: op('webhookEndpoints.disable'),
		enable: op('webhookEndpoints.enable'),
		get: op('webhookEndpoints.get'),
		list: op('webhookEndpoints.list'),
		rotateSecret: op('webhookEndpoints.rotateSecret'),
		setSecret: op('webhookEndpoints.setSecret'),
	},
	webhookWaiters: {
		cancel: op('webhookWaiters.cancel'),
		create: op('webhookWaiters.create'),
	},
} as const;

export const triggerdevEndpointSchemas = {
	'batches.getBatch': triggerdevSchemaEntry('batches.getBatch'),
	'batches.getBatchResults': triggerdevSchemaEntry('batches.getBatchResults'),
	'bulkActions.abortBulkAction': triggerdevSchemaEntry(
		'bulkActions.abortBulkAction',
	),
	'bulkActions.createBulkAction': triggerdevSchemaEntry(
		'bulkActions.createBulkAction',
	),
	'bulkActions.getBulkAction': triggerdevSchemaEntry(
		'bulkActions.getBulkAction',
	),
	'bulkActions.listBulkActions': triggerdevSchemaEntry(
		'bulkActions.listBulkActions',
	),
	'concurrencyLimits.getConcurrencyLimit': triggerdevSchemaEntry(
		'concurrencyLimits.getConcurrencyLimit',
	),
	'concurrencyLimits.listConcurrencyLimits': triggerdevSchemaEntry(
		'concurrencyLimits.listConcurrencyLimits',
	),
	'concurrencyLimits.overrideConcurrencyLimit': triggerdevSchemaEntry(
		'concurrencyLimits.overrideConcurrencyLimit',
	),
	'concurrencyLimits.pauseConcurrencyLimit': triggerdevSchemaEntry(
		'concurrencyLimits.pauseConcurrencyLimit',
	),
	'concurrencyLimits.resetConcurrencyLimit': triggerdevSchemaEntry(
		'concurrencyLimits.resetConcurrencyLimit',
	),
	'dashboardWidgets.add': triggerdevSchemaEntry('dashboardWidgets.add'),
	'dashboardWidgets.delete': triggerdevSchemaEntry('dashboardWidgets.delete'),
	'dashboardWidgets.update': triggerdevSchemaEntry('dashboardWidgets.update'),
	'dashboards.create': triggerdevSchemaEntry('dashboards.create'),
	'dashboards.delete': triggerdevSchemaEntry('dashboards.delete'),
	'dashboards.get': triggerdevSchemaEntry('dashboards.get'),
	'dashboards.list': triggerdevSchemaEntry('dashboards.list'),
	'dashboards.replace': triggerdevSchemaEntry('dashboards.replace'),
	'dashboards.update': triggerdevSchemaEntry('dashboards.update'),
	'deployments.clearSkewThreshold': triggerdevSchemaEntry(
		'deployments.clearSkewThreshold',
	),
	'deployments.get': triggerdevSchemaEntry('deployments.get'),
	'deployments.getLatest': triggerdevSchemaEntry('deployments.getLatest'),
	'deployments.getSkewThreshold': triggerdevSchemaEntry(
		'deployments.getSkewThreshold',
	),
	'deployments.list': triggerdevSchemaEntry('deployments.list'),
	'deployments.promote': triggerdevSchemaEntry('deployments.promote'),
	'deployments.setSkewThreshold': triggerdevSchemaEntry(
		'deployments.setSkewThreshold',
	),
	'envVars.create': triggerdevSchemaEntry('envVars.create'),
	'envVars.delete': triggerdevSchemaEntry('envVars.delete'),
	'envVars.get': triggerdevSchemaEntry('envVars.get'),
	'envVars.import': triggerdevSchemaEntry('envVars.import'),
	'envVars.list': triggerdevSchemaEntry('envVars.list'),
	'envVars.update': triggerdevSchemaEntry('envVars.update'),
	'errors.get': triggerdevSchemaEntry('errors.get'),
	'errors.ignore': triggerdevSchemaEntry('errors.ignore'),
	'errors.list': triggerdevSchemaEntry('errors.list'),
	'errors.resolve': triggerdevSchemaEntry('errors.resolve'),
	'errors.unresolve': triggerdevSchemaEntry('errors.unresolve'),
	'queries.execute': triggerdevSchemaEntry('queries.execute'),
	'queries.getSchema': triggerdevSchemaEntry('queries.getSchema'),
	'queues.get': triggerdevSchemaEntry('queues.get'),
	'queues.list': triggerdevSchemaEntry('queues.list'),
	'queues.overrideConcurrency': triggerdevSchemaEntry(
		'queues.overrideConcurrency',
	),
	'queues.pause': triggerdevSchemaEntry('queues.pause'),
	'queues.resetConcurrency': triggerdevSchemaEntry('queues.resetConcurrency'),
	'runs.addTags': triggerdevSchemaEntry('runs.addTags'),
	'runs.cancel': triggerdevSchemaEntry('runs.cancel'),
	'runs.get': triggerdevSchemaEntry('runs.get'),
	'runs.getEvents': triggerdevSchemaEntry('runs.getEvents'),
	'runs.getResult': triggerdevSchemaEntry('runs.getResult'),
	'runs.getTrace': triggerdevSchemaEntry('runs.getTrace'),
	'runs.list': triggerdevSchemaEntry('runs.list'),
	'runs.listByProject': triggerdevSchemaEntry('runs.listByProject'),
	'runs.replay': triggerdevSchemaEntry('runs.replay'),
	'runs.reschedule': triggerdevSchemaEntry('runs.reschedule'),
	'runs.updateMetadata': triggerdevSchemaEntry('runs.updateMetadata'),
	'schedules.activate': triggerdevSchemaEntry('schedules.activate'),
	'schedules.create': triggerdevSchemaEntry('schedules.create'),
	'schedules.deactivate': triggerdevSchemaEntry('schedules.deactivate'),
	'schedules.delete': triggerdevSchemaEntry('schedules.delete'),
	'schedules.get': triggerdevSchemaEntry('schedules.get'),
	'schedules.list': triggerdevSchemaEntry('schedules.list'),
	'schedules.listTimezones': triggerdevSchemaEntry('schedules.listTimezones'),
	'schedules.update': triggerdevSchemaEntry('schedules.update'),
	'sessions.close': triggerdevSchemaEntry('sessions.close'),
	'sessions.create': triggerdevSchemaEntry('sessions.create'),
	'sessions.get': triggerdevSchemaEntry('sessions.get'),
	'sessions.list': triggerdevSchemaEntry('sessions.list'),
	'sessions.update': triggerdevSchemaEntry('sessions.update'),
	'tasks.trigger': triggerdevSchemaEntry('tasks.trigger'),
	'tasks.triggerBatch': triggerdevSchemaEntry('tasks.triggerBatch'),
	'tasks.triggerBatchForTask': triggerdevSchemaEntry(
		'tasks.triggerBatchForTask',
	),
	'waitpoints.complete': triggerdevSchemaEntry('waitpoints.complete'),
	'waitpoints.create': triggerdevSchemaEntry('waitpoints.create'),
	'waitpoints.get': triggerdevSchemaEntry('waitpoints.get'),
	'waitpoints.list': triggerdevSchemaEntry('waitpoints.list'),
	'webhookDeliveries.get': triggerdevSchemaEntry('webhookDeliveries.get'),
	'webhookDeliveries.list': triggerdevSchemaEntry('webhookDeliveries.list'),
	'webhookDeliveries.replay': triggerdevSchemaEntry('webhookDeliveries.replay'),
	'webhookEndpoints.disable': triggerdevSchemaEntry('webhookEndpoints.disable'),
	'webhookEndpoints.enable': triggerdevSchemaEntry('webhookEndpoints.enable'),
	'webhookEndpoints.get': triggerdevSchemaEntry('webhookEndpoints.get'),
	'webhookEndpoints.list': triggerdevSchemaEntry('webhookEndpoints.list'),
	'webhookEndpoints.rotateSecret': triggerdevSchemaEntry(
		'webhookEndpoints.rotateSecret',
	),
	'webhookEndpoints.setSecret': triggerdevSchemaEntry(
		'webhookEndpoints.setSecret',
	),
	'webhookWaiters.cancel': triggerdevSchemaEntry('webhookWaiters.cancel'),
	'webhookWaiters.create': triggerdevSchemaEntry('webhookWaiters.create'),
} satisfies RequiredPluginEndpointSchemas<typeof triggerdevEndpointsNested>;

export const triggerdevEndpointMeta = {
	'batches.getBatch': {
		riskLevel: 'read',
		description: 'Retrieve a batch in Trigger.dev.',
	},
	'batches.getBatchResults': {
		riskLevel: 'read',
		description: 'Retrieve batch results.',
	},
	'bulkActions.abortBulkAction': {
		riskLevel: 'write',
		description: 'Abort bulk action in Trigger.dev.',
	},
	'bulkActions.createBulkAction': {
		riskLevel: 'write',
		description: 'Create bulk action in Trigger.dev.',
	},
	'bulkActions.getBulkAction': {
		riskLevel: 'read',
		description: 'Retrieve bulk action.',
	},
	'bulkActions.listBulkActions': {
		riskLevel: 'read',
		description: 'List bulk actions in Trigger.dev.',
	},
	'concurrencyLimits.getConcurrencyLimit': {
		riskLevel: 'read',
		description: 'Retrieve concurrency limit.',
	},
	'concurrencyLimits.listConcurrencyLimits': {
		riskLevel: 'read',
		description: 'List concurrency limits.',
	},
	'concurrencyLimits.overrideConcurrencyLimit': {
		riskLevel: 'write',
		description: 'Override concurrency limit.',
	},
	'concurrencyLimits.pauseConcurrencyLimit': {
		riskLevel: 'write',
		description: 'Pause or resume a concurrency limit.',
	},
	'concurrencyLimits.resetConcurrencyLimit': {
		riskLevel: 'write',
		description: 'Reset concurrency limit.',
	},
	'dashboardWidgets.add': {
		riskLevel: 'write',
		description: 'Add a dashboard widget.',
	},
	'dashboardWidgets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a dashboard widget.',
	},
	'dashboardWidgets.update': {
		riskLevel: 'write',
		description: 'Update a dashboard widget.',
	},
	'dashboards.create': {
		riskLevel: 'write',
		description: 'Create a dashboard in Trigger.dev.',
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a dashboard in Trigger.dev.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Retrieve a dashboard.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description: 'List dashboards in Trigger.dev.',
	},
	'dashboards.replace': {
		riskLevel: 'write',
		description: "Replace a dashboard's widgets.",
	},
	'dashboards.update': {
		riskLevel: 'write',
		description: 'Update a dashboard in Trigger.dev.',
	},
	'deployments.clearSkewThreshold': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear skew protection threshold.',
	},
	'deployments.get': {
		riskLevel: 'read',
		description: 'Get deployment in Trigger.dev.',
	},
	'deployments.getLatest': {
		riskLevel: 'read',
		description: 'Get latest deployment.',
	},
	'deployments.getSkewThreshold': {
		riskLevel: 'read',
		description: 'Get skew protection threshold.',
	},
	'deployments.list': {
		riskLevel: 'read',
		description: 'List deployments in Trigger.dev.',
	},
	'deployments.promote': {
		riskLevel: 'destructive',
		description: 'Promote deployment in Trigger.dev.',
	},
	'deployments.setSkewThreshold': {
		riskLevel: 'write',
		description: 'Set skew protection threshold.',
	},
	'envVars.create': {
		riskLevel: 'destructive',
		description: 'Create environment variable.',
	},
	'envVars.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete environment variable.',
	},
	'envVars.get': {
		riskLevel: 'destructive',
		description: 'Retrieve environment variable.',
	},
	'envVars.import': {
		riskLevel: 'destructive',
		description: 'Upload environment variables.',
	},
	'envVars.list': {
		riskLevel: 'destructive',
		description: 'List environment variables.',
	},
	'envVars.update': {
		riskLevel: 'destructive',
		description: 'Update environment variable.',
	},
	'errors.get': {
		riskLevel: 'read',
		description: 'Retrieve an error in Trigger.dev.',
	},
	'errors.ignore': {
		riskLevel: 'write',
		description: 'Ignore an error in Trigger.dev.',
	},
	'errors.list': {
		riskLevel: 'read',
		description: 'List errors in Trigger.dev.',
	},
	'errors.resolve': {
		riskLevel: 'write',
		description: 'Resolve an error in Trigger.dev.',
	},
	'errors.unresolve': {
		riskLevel: 'write',
		description: 'Unresolve an error in Trigger.dev.',
	},
	'queries.execute': {
		riskLevel: 'read',
		description: 'Execute a TRQL query.',
	},
	'queries.getSchema': {
		riskLevel: 'read',
		description: 'Get query schema in Trigger.dev.',
	},
	'queues.get': {
		riskLevel: 'read',
		description: 'Retrieve a queue in Trigger.dev.',
	},
	'queues.list': {
		riskLevel: 'read',
		description: 'List all queues in Trigger.dev.',
	},
	'queues.overrideConcurrency': {
		riskLevel: 'write',
		description: 'Override queue concurrency limit.',
	},
	'queues.pause': {
		riskLevel: 'write',
		description: 'Pause or resume a queue.',
	},
	'queues.resetConcurrency': {
		riskLevel: 'write',
		description: 'Reset queue concurrency limit.',
	},
	'runs.addTags': {
		riskLevel: 'write',
		description: 'Add tags to a run in Trigger.dev.',
	},
	'runs.cancel': {
		riskLevel: 'write',
		description: 'Cancel a run in Trigger.dev.',
	},
	'runs.get': {
		riskLevel: 'read',
		description: 'Retrieve a run in Trigger.dev.',
	},
	'runs.getEvents': {
		riskLevel: 'read',
		description: 'Retrieve run events in Trigger.dev.',
	},
	'runs.getResult': {
		riskLevel: 'read',
		description: 'Retrieve run result in Trigger.dev.',
	},
	'runs.getTrace': {
		riskLevel: 'read',
		description: 'Retrieve run trace in Trigger.dev.',
	},
	'runs.list': {
		riskLevel: 'read',
		description: 'List runs in Trigger.dev.',
	},
	'runs.listByProject': {
		riskLevel: 'read',
		description: 'List project runs in Trigger.dev.',
	},
	'runs.replay': {
		riskLevel: 'destructive',
		description: 'Replay a run in Trigger.dev.',
	},
	'runs.reschedule': {
		riskLevel: 'destructive',
		description: 'Rescheduled a delayed run.',
	},
	'runs.updateMetadata': {
		riskLevel: 'write',
		description: 'Update run metadata in Trigger.dev.',
	},
	'schedules.activate': {
		riskLevel: 'destructive',
		description: 'Activate Schedule in Trigger.dev.',
	},
	'schedules.create': {
		riskLevel: 'destructive',
		description: 'Create a schedule in Trigger.dev.',
	},
	'schedules.deactivate': {
		riskLevel: 'write',
		description: 'Deactivate Schedule.',
	},
	'schedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Schedule in Trigger.dev.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description: 'Retrieve Schedule in Trigger.dev.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'List all schedules in Trigger.dev.',
	},
	'schedules.listTimezones': {
		riskLevel: 'read',
		description: 'Get all supported timezones.',
	},
	'schedules.update': {
		riskLevel: 'destructive',
		description: 'Update Schedule in Trigger.dev.',
	},
	'sessions.close': {
		riskLevel: 'write',
		description: 'Close a session in Trigger.dev.',
	},
	'sessions.create': {
		riskLevel: 'destructive',
		description: 'Create a session in Trigger.dev.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Retrieve a session in Trigger.dev.',
	},
	'sessions.list': {
		riskLevel: 'read',
		description: 'List sessions in Trigger.dev.',
	},
	'sessions.update': {
		riskLevel: 'write',
		description: 'Update a session in Trigger.dev.',
	},
	'tasks.trigger': {
		riskLevel: 'destructive',
		description: 'Trigger a task in Trigger.dev.',
	},
	'tasks.triggerBatch': {
		riskLevel: 'destructive',
		description: 'Batch trigger tasks in Trigger.dev.',
	},
	'tasks.triggerBatchForTask': {
		riskLevel: 'destructive',
		description: 'Batch trigger a specific task.',
	},
	'waitpoints.complete': {
		riskLevel: 'destructive',
		description: 'Complete a waitpoint token.',
	},
	'waitpoints.create': {
		riskLevel: 'write',
		description: 'Create a waitpoint token.',
	},
	'waitpoints.get': {
		riskLevel: 'destructive',
		description: 'Retrieve a waitpoint token.',
	},
	'waitpoints.list': {
		riskLevel: 'destructive',
		description: 'List waitpoint tokens.',
	},
	'webhookDeliveries.get': {
		riskLevel: 'read',
		description: 'Retrieve a webhook delivery.',
	},
	'webhookDeliveries.list': {
		riskLevel: 'read',
		description: 'List webhook deliveries.',
	},
	'webhookDeliveries.replay': {
		riskLevel: 'destructive',
		description: 'Replay a webhook delivery.',
	},
	'webhookEndpoints.disable': {
		riskLevel: 'write',
		description: 'Disable a webhook endpoint.',
	},
	'webhookEndpoints.enable': {
		riskLevel: 'destructive',
		description: 'Enable a webhook endpoint.',
	},
	'webhookEndpoints.get': {
		riskLevel: 'read',
		description: 'Retrieve a webhook endpoint.',
	},
	'webhookEndpoints.list': {
		riskLevel: 'read',
		description: 'List webhook endpoints.',
	},
	'webhookEndpoints.rotateSecret': {
		riskLevel: 'destructive',
		description: 'Generate a webhook signing secret.',
	},
	'webhookEndpoints.setSecret': {
		riskLevel: 'destructive',
		description: 'Set a webhook signing secret.',
	},
	'webhookWaiters.cancel': {
		riskLevel: 'write',
		description: 'Cancel a webhook waiter.',
	},
	'webhookWaiters.create': {
		riskLevel: 'write',
		description: 'Create a webhook waiter.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof triggerdevEndpointsNested
>;
