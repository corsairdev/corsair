// Generated with endpoints/operation-types.ts from Statsig's OpenAPI spec:
// one entry per operation in statsig-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { statsigSchemaEntry } from './openapi-schema';
import { createStatsigOperation as op } from './operations';

export const statsigEndpointsNested = {
	alerts: {
		create: op('alerts.create'),
		delete: op('alerts.delete'),
		events: {
			get: op('alerts.events.get'),
			list: op('alerts.events.list'),
		},
		get: op('alerts.get'),
		list: op('alerts.list'),
		mute: {
			create: op('alerts.mute.create'),
		},
		unmute: {
			create: op('alerts.unmute.create'),
		},
		update: op('alerts.update'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	autotunes: {
		create: op('autotunes.create'),
		delete: op('autotunes.delete'),
		get: op('autotunes.get'),
		list: op('autotunes.list'),
		makeDecision: {
			replace: op('autotunes.makeDecision.replace'),
		},
		overrides: {
			create: op('autotunes.overrides.create'),
			delete: op('autotunes.overrides.delete'),
			get: op('autotunes.overrides.get'),
			update: op('autotunes.overrides.update'),
		},
		overridesConditional: {
			delete: op('autotunes.overridesConditional.delete'),
		},
		overridesUserID: {
			delete: op('autotunes.overridesUserID.delete'),
		},
		replace: op('autotunes.replace'),
		reset: op('autotunes.reset'),
		reviews: {
			create: op('autotunes.reviews.create'),
			delete: op('autotunes.reviews.delete'),
			get: op('autotunes.reviews.get'),
			list: op('autotunes.reviews.list'),
			replace: op('autotunes.reviews.replace'),
		},
		reviewsApprove: {
			replace: op('autotunes.reviewsApprove.replace'),
		},
		reviewsCommit: {
			replace: op('autotunes.reviewsCommit.replace'),
		},
		reviewsReject: {
			replace: op('autotunes.reviewsReject.replace'),
		},
		scheduleStart: {
			create: op('autotunes.scheduleStart.create'),
		},
		start: op('autotunes.start'),
		team: {
			replace: op('autotunes.team.replace'),
		},
		update: op('autotunes.update'),
	},
	changeValidation: {
		create: op('changeValidation.create'),
		message: {
			update: op('changeValidation.message.update'),
		},
	},
	company: {
		list: op('company.list'),
	},
	dashboards: {
		create: op('dashboards.create'),
		get: op('dashboards.get'),
		list: op('dashboards.list'),
		update: op('dashboards.update'),
		widgets: {
			create: op('dashboards.widgets.create'),
			delete: op('dashboards.widgets.delete'),
			replace: op('dashboards.widgets.replace'),
			update: op('dashboards.widgets.update'),
		},
		widgetsResults: {
			get: op('dashboards.widgetsResults.get'),
		},
	},
	dynamicConfigs: {
		archive: {
			replace: op('dynamicConfigs.archive.replace'),
		},
		create: op('dynamicConfigs.create'),
		delete: op('dynamicConfigs.delete'),
		disable: op('dynamicConfigs.disable'),
		eligibleReviewers: {
			get: op('dynamicConfigs.eligibleReviewers.get'),
		},
		enable: op('dynamicConfigs.enable'),
		get: op('dynamicConfigs.get'),
		list: op('dynamicConfigs.list'),
		replace: op('dynamicConfigs.replace'),
		reviews: {
			create: op('dynamicConfigs.reviews.create'),
			delete: op('dynamicConfigs.reviews.delete'),
			get: op('dynamicConfigs.reviews.get'),
			list: op('dynamicConfigs.reviews.list'),
			replace: op('dynamicConfigs.reviews.replace'),
		},
		reviewsApprove: {
			replace: op('dynamicConfigs.reviewsApprove.replace'),
		},
		reviewsCommit: {
			replace: op('dynamicConfigs.reviewsCommit.replace'),
		},
		reviewsReject: {
			replace: op('dynamicConfigs.reviewsReject.replace'),
		},
		rule: {
			delete: op('dynamicConfigs.rule.delete'),
			get: op('dynamicConfigs.rule.get'),
			update: op('dynamicConfigs.rule.update'),
		},
		rules: {
			get: op('dynamicConfigs.rules.get'),
		},
		unarchive: {
			replace: op('dynamicConfigs.unarchive.replace'),
		},
		update: op('dynamicConfigs.update'),
		versions: {
			list: op('dynamicConfigs.versions.list'),
		},
	},
	environments: {
		create: op('environments.create'),
		list: op('environments.list'),
	},
	evalDatasets: {
		create: op('evalDatasets.create'),
		delete: op('evalDatasets.delete'),
		get: op('evalDatasets.get'),
		list: op('evalDatasets.list'),
		rows: {
			list: op('evalDatasets.rows.list'),
		},
		update: op('evalDatasets.update'),
	},
	evalGraders: {
		create: op('evalGraders.create'),
		delete: op('evalGraders.delete'),
		get: op('evalGraders.get'),
		list: op('evalGraders.list'),
		update: op('evalGraders.update'),
	},
	evals: {
		create: op('evals.create'),
		delete: op('evals.delete'),
		get: op('evals.get'),
		list: op('evals.list'),
		replace: op('evals.replace'),
		runs: {
			get: op('evals.runs.get'),
			list: op('evals.runs.list'),
		},
		runsResults: {
			get: op('evals.runsResults.get'),
		},
		runsResultsRows: {
			list: op('evals.runsResultsRows.list'),
		},
		sendResults: {
			create: op('evals.sendResults.create'),
		},
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
		metrics: {
			list: op('events.metrics.list'),
		},
	},
	experiments: {
		abandon: {
			replace: op('experiments.abandon.replace'),
		},
		alerts: {
			get: op('experiments.alerts.get'),
		},
		alertsResolve: {
			create: op('experiments.alertsResolve.create'),
		},
		allVariantPulseResults: {
			list: op('experiments.allVariantPulseResults.list'),
		},
		archive: {
			replace: op('experiments.archive.replace'),
		},
		assignmentSource: {
			create: op('experiments.assignmentSource.create'),
			delete: op('experiments.assignmentSource.delete'),
			update: op('experiments.assignmentSource.update'),
		},
		assignmentSources: {
			create: op('experiments.assignmentSources.create'),
			list: op('experiments.assignmentSources.list'),
		},
		cancelScheduledStop: {
			create: op('experiments.cancelScheduledStop.create'),
		},
		codeCleanup: {
			create: op('experiments.codeCleanup.create'),
		},
		context: {
			get: op('experiments.context.get'),
		},
		create: op('experiments.create'),
		cumulativeExposures: {
			get: op('experiments.cumulativeExposures.get'),
		},
		deferDecision: {
			replace: op('experiments.deferDecision.replace'),
		},
		delete: op('experiments.delete'),
		diagnosticsChecks: {
			get: op('experiments.diagnosticsChecks.get'),
		},
		dimensionalExposures: {
			get: op('experiments.dimensionalExposures.get'),
		},
		disableGroups: {
			create: op('experiments.disableGroups.create'),
		},
		editScheduledStop: {
			create: op('experiments.editScheduledStop.create'),
		},
		eligibleReviewers: {
			get: op('experiments.eligibleReviewers.get'),
		},
		enableGroups: {
			create: op('experiments.enableGroups.create'),
		},
		entityProperties: {
			create: op('experiments.entityProperties.create'),
			list: op('experiments.entityProperties.list'),
		},
		entityProperty: {
			create: op('experiments.entityProperty.create'),
			delete: op('experiments.entityProperty.delete'),
			get: op('experiments.entityProperty.get'),
			update: op('experiments.entityProperty.update'),
		},
		get: op('experiments.get'),
		list: op('experiments.list'),
		loadPulse: {
			create: op('experiments.loadPulse.create'),
		},
		makeDecision: {
			replace: op('experiments.makeDecision.replace'),
		},
		metricBackfills: {
			get: op('experiments.metricBackfills.get'),
		},
		overrides: {
			create: op('experiments.overrides.create'),
			delete: op('experiments.overrides.delete'),
			get: op('experiments.overrides.get'),
			update: op('experiments.overrides.update'),
		},
		overridesConditional: {
			delete: op('experiments.overridesConditional.delete'),
		},
		overridesUserID: {
			delete: op('experiments.overridesUserID.delete'),
		},
		pulseLoadHistory: {
			get: op('experiments.pulseLoadHistory.get'),
			list: op('experiments.pulseLoadHistory.list'),
		},
		pulseLoadHistoryCancel: {
			create: op('experiments.pulseLoadHistoryCancel.create'),
		},
		pulseMetricResult: {
			get: op('experiments.pulseMetricResult.get'),
		},
		pulseResults: {
			get: op('experiments.pulseResults.get'),
		},
		qualifyingEvents: {
			create: op('experiments.qualifyingEvents.create'),
			delete: op('experiments.qualifyingEvents.delete'),
			get: op('experiments.qualifyingEvents.get'),
			list: op('experiments.qualifyingEvents.list'),
			replace: op('experiments.qualifyingEvents.replace'),
		},
		replace: op('experiments.replace'),
		reset: op('experiments.reset'),
		restartAsNew: {
			create: op('experiments.restartAsNew.create'),
		},
		reviews: {
			create: op('experiments.reviews.create'),
			delete: op('experiments.reviews.delete'),
			get: op('experiments.reviews.get'),
			list: op('experiments.reviews.list'),
			replace: op('experiments.reviews.replace'),
		},
		reviewsApprove: {
			replace: op('experiments.reviewsApprove.replace'),
		},
		reviewsCommit: {
			replace: op('experiments.reviewsCommit.replace'),
		},
		reviewsReject: {
			replace: op('experiments.reviewsReject.replace'),
		},
		scheduleStart: {
			create: op('experiments.scheduleStart.create'),
		},
		scheduleStop: {
			create: op('experiments.scheduleStop.create'),
		},
		start: op('experiments.start'),
		summaryCharts: {
			get: op('experiments.summaryCharts.get'),
		},
		unarchive: {
			replace: op('experiments.unarchive.replace'),
		},
		update: op('experiments.update'),
		versions: {
			list: op('experiments.versions.list'),
		},
	},
	exports: {
		getStatus: op('exports.getStatus'),
	},
	exposureCount: {
		list: op('exposureCount.list'),
	},
	gates: {
		alertsResolve: {
			create: op('gates.alertsResolve.create'),
		},
		archive: {
			replace: op('gates.archive.replace'),
		},
		checks: {
			get: op('gates.checks.get'),
		},
		codeCleanup: {
			create: op('gates.codeCleanup.create'),
		},
		create: op('gates.create'),
		delete: op('gates.delete'),
		disable: op('gates.disable'),
		dynamicConfigReferences: {
			list: op('gates.dynamicConfigReferences.list'),
		},
		eligibleReviewers: {
			get: op('gates.eligibleReviewers.get'),
		},
		enable: op('gates.enable'),
		experimentReferences: {
			list: op('gates.experimentReferences.list'),
		},
		gateReferences: {
			list: op('gates.gateReferences.list'),
		},
		get: op('gates.get'),
		launch: {
			replace: op('gates.launch.replace'),
		},
		list: op('gates.list'),
		loadPulse: {
			create: op('gates.loadPulse.create'),
		},
		overrides: {
			create: op('gates.overrides.create'),
			delete: op('gates.overrides.delete'),
			get: op('gates.overrides.get'),
			update: op('gates.overrides.update'),
		},
		overridesUserID: {
			delete: op('gates.overridesUserID.delete'),
		},
		replace: op('gates.replace'),
		reviews: {
			create: op('gates.reviews.create'),
			delete: op('gates.reviews.delete'),
			get: op('gates.reviews.get'),
			list: op('gates.reviews.list'),
			replace: op('gates.reviews.replace'),
		},
		reviewsApprove: {
			replace: op('gates.reviewsApprove.replace'),
		},
		reviewsCommit: {
			replace: op('gates.reviewsCommit.replace'),
		},
		reviewsReject: {
			replace: op('gates.reviewsReject.replace'),
		},
		rule: {
			create: op('gates.rule.create'),
		},
		rules: {
			delete: op('gates.rules.delete'),
			get: op('gates.rules.get'),
			update: op('gates.rules.update'),
		},
		rulesPulseLoadHistory: {
			list: op('gates.rulesPulseLoadHistory.list'),
		},
		rulesPulseResults: {
			get: op('gates.rulesPulseResults.get'),
		},
		unarchive: {
			replace: op('gates.unarchive.replace'),
		},
		update: op('gates.update'),
		versions: {
			list: op('gates.versions.list'),
		},
	},
	holdouts: {
		create: op('holdouts.create'),
		delete: op('holdouts.delete'),
		get: op('holdouts.get'),
		list: op('holdouts.list'),
		overrides: {
			create: op('holdouts.overrides.create'),
			delete: op('holdouts.overrides.delete'),
			get: op('holdouts.overrides.get'),
			update: op('holdouts.overrides.update'),
		},
		pulseResults: {
			get: op('holdouts.pulseResults.get'),
		},
		replace: op('holdouts.replace'),
		team: {
			replace: op('holdouts.team.replace'),
		},
		update: op('holdouts.update'),
	},
	ingestion: {
		backfill: {
			create: op('ingestion.backfill.create'),
		},
		connectionDatabricks: {
			create: op('ingestion.connectionDatabricks.create'),
		},
		create: op('ingestion.create'),
		delete: op('ingestion.delete'),
		eventsCount: {
			get: op('ingestion.eventsCount.get'),
		},
		eventsDelta: {
			get: op('ingestion.eventsDelta.get'),
		},
		getStatus: op('ingestion.getStatus'),
		list: op('ingestion.list'),
		runs: {
			get: op('ingestion.runs.get'),
			list: op('ingestion.runs.list'),
		},
		schedule: {
			create: op('ingestion.schedule.create'),
			get: op('ingestion.schedule.get'),
		},
		update: op('ingestion.update'),
	},
	keys: {
		create: op('keys.create'),
		deactivate: op('keys.deactivate'),
		delete: op('keys.delete'),
		get: op('keys.get'),
		list: op('keys.list'),
		rotate: op('keys.rotate'),
		update: op('keys.update'),
	},
	layers: {
		create: op('layers.create'),
		delete: op('layers.delete'),
		experiments: {
			list: op('layers.experiments.list'),
		},
		get: op('layers.get'),
		list: op('layers.list'),
		overrides: {
			create: op('layers.overrides.create'),
			delete: op('layers.overrides.delete'),
			get: op('layers.overrides.get'),
			update: op('layers.overrides.update'),
		},
		overridesConditional: {
			delete: op('layers.overridesConditional.delete'),
		},
		overridesUserID: {
			delete: op('layers.overridesUserID.delete'),
		},
		replace: op('layers.replace'),
		team: {
			replace: op('layers.team.replace'),
		},
		update: op('layers.update'),
	},
	logs: {
		list: op('logs.list'),
	},
	metrics: {
		cancelArchive: {
			replace: op('metrics.cancelArchive.replace'),
		},
		create: op('metrics.create'),
		delete: op('metrics.delete'),
		experiments: {
			list: op('metrics.experiments.list'),
		},
		get: op('metrics.get'),
		getByNameAndType: op('metrics.getByNameAndType'),
		list: {
			list: op('metrics.list.list'),
		},
		listIncluded: op('metrics.listIncluded'),
		metricSource: {
			create: op('metrics.metricSource.create'),
			delete: op('metrics.metricSource.delete'),
			get: op('metrics.metricSource.get'),
			replace: op('metrics.metricSource.replace'),
		},
		metricSourceList: {
			list: op('metrics.metricSourceList.list'),
		},
		metricSourceMetrics: {
			list: op('metrics.metricSourceMetrics.list'),
		},
		reload: {
			create: op('metrics.reload.create'),
		},
		replace: op('metrics.replace'),
		scheduleArchive: {
			replace: op('metrics.scheduleArchive.replace'),
		},
		sql: {
			get: op('metrics.sql.get'),
		},
		unarchive: {
			replace: op('metrics.unarchive.replace'),
		},
		values: {
			list: op('metrics.values.list'),
		},
	},
	overrides: {
		list: op('overrides.list'),
	},
	paramStores: {
		create: op('paramStores.create'),
		delete: op('paramStores.delete'),
		get: op('paramStores.get'),
		list: op('paramStores.list'),
		replace: op('paramStores.replace'),
		team: {
			replace: op('paramStores.team.replace'),
		},
	},
	project: {
		list: op('project.list'),
		usageBillingReport: {
			get: op('project.usageBillingReport.get'),
		},
	},
	prompts: {
		create: op('prompts.create'),
		delete: op('prompts.delete'),
		evalSettings: {
			get: op('prompts.evalSettings.get'),
			update: op('prompts.evalSettings.update'),
		},
		get: op('prompts.get'),
		list: op('prompts.list'),
		update: op('prompts.update'),
		versions: {
			create: op('prompts.versions.create'),
			delete: op('prompts.versions.delete'),
			get: op('prompts.versions.get'),
			list: op('prompts.versions.list'),
			update: op('prompts.versions.update'),
		},
		versionsEvalRuns: {
			get: op('prompts.versionsEvalRuns.get'),
			list: op('prompts.versionsEvalRuns.list'),
		},
		versionsEvalRunsResults: {
			list: op('prompts.versionsEvalRunsResults.list'),
		},
		versionsStartEvals: {
			create: op('prompts.versionsStartEvals.create'),
		},
		versionsStopEvals: {
			create: op('prompts.versionsStopEvals.create'),
		},
	},
	releasePipelineTriggers: {
		abort: {
			replace: op('releasePipelineTriggers.abort.replace'),
		},
		approve: {
			replace: op('releasePipelineTriggers.approve.replace'),
		},
		get: op('releasePipelineTriggers.get'),
		list: op('releasePipelineTriggers.list'),
		pause: {
			replace: op('releasePipelineTriggers.pause.replace'),
		},
		rollout: {
			replace: op('releasePipelineTriggers.rollout.replace'),
		},
		skip: {
			replace: op('releasePipelineTriggers.skip.replace'),
		},
		unpause: {
			replace: op('releasePipelineTriggers.unpause.replace'),
		},
	},
	releasePipelines: {
		create: op('releasePipelines.create'),
		delete: op('releasePipelines.delete'),
		get: op('releasePipelines.get'),
		list: op('releasePipelines.list'),
		replace: op('releasePipelines.replace'),
	},
	reloadSchedules: {
		list: op('reloadSchedules.list'),
	},
	reports: {
		list: op('reports.list'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	segments: {
		addIds: {
			update: op('segments.addIds.update'),
		},
		archive: {
			replace: op('segments.archive.replace'),
		},
		conditional: {
			create: op('segments.conditional.create'),
		},
		create: op('segments.create'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		idList: {
			deleteMany: op('segments.idList.deleteMany'),
			list: op('segments.idList.list'),
			reset: op('segments.idList.reset'),
			update: op('segments.idList.update'),
		},
		idListOperations: {
			get: op('segments.idListOperations.get'),
		},
		idlistMetadata: {
			get: op('segments.idlistMetadata.get'),
		},
		list: op('segments.list'),
		removeIds: {
			update: op('segments.removeIds.update'),
		},
		reviews: {
			delete: op('segments.reviews.delete'),
		},
		reviewsCommit: {
			replace: op('segments.reviewsCommit.replace'),
		},
		team: {
			replace: op('segments.team.replace'),
		},
	},
	settings: {
		project: {
			create: op('settings.project.create'),
			get: op('settings.project.get'),
		},
		reviews: {
			create: op('settings.reviews.create'),
			get: op('settings.reviews.get'),
		},
		roles: {
			create: op('settings.roles.create'),
			get: op('settings.roles.get'),
		},
		teams: {
			create: op('settings.teams.create'),
			get: op('settings.teams.get'),
		},
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	targetApp: {
		create: op('targetApp.create'),
		delete: op('targetApp.delete'),
		get: op('targetApp.get'),
		list: op('targetApp.list'),
		update: op('targetApp.update'),
		updateMany: op('targetApp.updateMany'),
	},
	unitIdTypes: {
		create: op('unitIdTypes.create'),
		delete: op('unitIdTypes.delete'),
		get: op('unitIdTypes.get'),
		list: op('unitIdTypes.list'),
		update: op('unitIdTypes.update'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		id: {
			get: op('users.id.get'),
		},
		invite: {
			create: op('users.invite.create'),
		},
		list: op('users.list'),
		teams: {
			create: op('users.teams.create'),
			delete: op('users.teams.delete'),
			get: op('users.teams.get'),
			list: op('users.teams.list'),
			update: op('users.teams.update'),
		},
	},
	whConnections: {
		update: op('whConnections.update'),
	},
} as const;

export const statsigEndpointSchemas = {
	'alerts.create': statsigSchemaEntry('alerts.create'),
	'alerts.delete': statsigSchemaEntry('alerts.delete'),
	'alerts.events.get': statsigSchemaEntry('alerts.events.get'),
	'alerts.events.list': statsigSchemaEntry('alerts.events.list'),
	'alerts.get': statsigSchemaEntry('alerts.get'),
	'alerts.list': statsigSchemaEntry('alerts.list'),
	'alerts.mute.create': statsigSchemaEntry('alerts.mute.create'),
	'alerts.unmute.create': statsigSchemaEntry('alerts.unmute.create'),
	'alerts.update': statsigSchemaEntry('alerts.update'),
	'auditLogs.list': statsigSchemaEntry('auditLogs.list'),
	'autotunes.create': statsigSchemaEntry('autotunes.create'),
	'autotunes.delete': statsigSchemaEntry('autotunes.delete'),
	'autotunes.get': statsigSchemaEntry('autotunes.get'),
	'autotunes.list': statsigSchemaEntry('autotunes.list'),
	'autotunes.makeDecision.replace': statsigSchemaEntry(
		'autotunes.makeDecision.replace',
	),
	'autotunes.overrides.create': statsigSchemaEntry(
		'autotunes.overrides.create',
	),
	'autotunes.overrides.delete': statsigSchemaEntry(
		'autotunes.overrides.delete',
	),
	'autotunes.overrides.get': statsigSchemaEntry('autotunes.overrides.get'),
	'autotunes.overrides.update': statsigSchemaEntry(
		'autotunes.overrides.update',
	),
	'autotunes.overridesConditional.delete': statsigSchemaEntry(
		'autotunes.overridesConditional.delete',
	),
	'autotunes.overridesUserID.delete': statsigSchemaEntry(
		'autotunes.overridesUserID.delete',
	),
	'autotunes.replace': statsigSchemaEntry('autotunes.replace'),
	'autotunes.reset': statsigSchemaEntry('autotunes.reset'),
	'autotunes.reviews.create': statsigSchemaEntry('autotunes.reviews.create'),
	'autotunes.reviews.delete': statsigSchemaEntry('autotunes.reviews.delete'),
	'autotunes.reviews.get': statsigSchemaEntry('autotunes.reviews.get'),
	'autotunes.reviews.list': statsigSchemaEntry('autotunes.reviews.list'),
	'autotunes.reviews.replace': statsigSchemaEntry('autotunes.reviews.replace'),
	'autotunes.reviewsApprove.replace': statsigSchemaEntry(
		'autotunes.reviewsApprove.replace',
	),
	'autotunes.reviewsCommit.replace': statsigSchemaEntry(
		'autotunes.reviewsCommit.replace',
	),
	'autotunes.reviewsReject.replace': statsigSchemaEntry(
		'autotunes.reviewsReject.replace',
	),
	'autotunes.scheduleStart.create': statsigSchemaEntry(
		'autotunes.scheduleStart.create',
	),
	'autotunes.start': statsigSchemaEntry('autotunes.start'),
	'autotunes.team.replace': statsigSchemaEntry('autotunes.team.replace'),
	'autotunes.update': statsigSchemaEntry('autotunes.update'),
	'changeValidation.create': statsigSchemaEntry('changeValidation.create'),
	'changeValidation.message.update': statsigSchemaEntry(
		'changeValidation.message.update',
	),
	'company.list': statsigSchemaEntry('company.list'),
	'dashboards.create': statsigSchemaEntry('dashboards.create'),
	'dashboards.get': statsigSchemaEntry('dashboards.get'),
	'dashboards.list': statsigSchemaEntry('dashboards.list'),
	'dashboards.update': statsigSchemaEntry('dashboards.update'),
	'dashboards.widgets.create': statsigSchemaEntry('dashboards.widgets.create'),
	'dashboards.widgets.delete': statsigSchemaEntry('dashboards.widgets.delete'),
	'dashboards.widgets.replace': statsigSchemaEntry(
		'dashboards.widgets.replace',
	),
	'dashboards.widgets.update': statsigSchemaEntry('dashboards.widgets.update'),
	'dashboards.widgetsResults.get': statsigSchemaEntry(
		'dashboards.widgetsResults.get',
	),
	'dynamicConfigs.archive.replace': statsigSchemaEntry(
		'dynamicConfigs.archive.replace',
	),
	'dynamicConfigs.create': statsigSchemaEntry('dynamicConfigs.create'),
	'dynamicConfigs.delete': statsigSchemaEntry('dynamicConfigs.delete'),
	'dynamicConfigs.disable': statsigSchemaEntry('dynamicConfigs.disable'),
	'dynamicConfigs.eligibleReviewers.get': statsigSchemaEntry(
		'dynamicConfigs.eligibleReviewers.get',
	),
	'dynamicConfigs.enable': statsigSchemaEntry('dynamicConfigs.enable'),
	'dynamicConfigs.get': statsigSchemaEntry('dynamicConfigs.get'),
	'dynamicConfigs.list': statsigSchemaEntry('dynamicConfigs.list'),
	'dynamicConfigs.replace': statsigSchemaEntry('dynamicConfigs.replace'),
	'dynamicConfigs.reviews.create': statsigSchemaEntry(
		'dynamicConfigs.reviews.create',
	),
	'dynamicConfigs.reviews.delete': statsigSchemaEntry(
		'dynamicConfigs.reviews.delete',
	),
	'dynamicConfigs.reviews.get': statsigSchemaEntry(
		'dynamicConfigs.reviews.get',
	),
	'dynamicConfigs.reviews.list': statsigSchemaEntry(
		'dynamicConfigs.reviews.list',
	),
	'dynamicConfigs.reviews.replace': statsigSchemaEntry(
		'dynamicConfigs.reviews.replace',
	),
	'dynamicConfigs.reviewsApprove.replace': statsigSchemaEntry(
		'dynamicConfigs.reviewsApprove.replace',
	),
	'dynamicConfigs.reviewsCommit.replace': statsigSchemaEntry(
		'dynamicConfigs.reviewsCommit.replace',
	),
	'dynamicConfigs.reviewsReject.replace': statsigSchemaEntry(
		'dynamicConfigs.reviewsReject.replace',
	),
	'dynamicConfigs.rule.delete': statsigSchemaEntry(
		'dynamicConfigs.rule.delete',
	),
	'dynamicConfigs.rule.get': statsigSchemaEntry('dynamicConfigs.rule.get'),
	'dynamicConfigs.rule.update': statsigSchemaEntry(
		'dynamicConfigs.rule.update',
	),
	'dynamicConfigs.rules.get': statsigSchemaEntry('dynamicConfigs.rules.get'),
	'dynamicConfigs.unarchive.replace': statsigSchemaEntry(
		'dynamicConfigs.unarchive.replace',
	),
	'dynamicConfigs.update': statsigSchemaEntry('dynamicConfigs.update'),
	'dynamicConfigs.versions.list': statsigSchemaEntry(
		'dynamicConfigs.versions.list',
	),
	'environments.create': statsigSchemaEntry('environments.create'),
	'environments.list': statsigSchemaEntry('environments.list'),
	'evalDatasets.create': statsigSchemaEntry('evalDatasets.create'),
	'evalDatasets.delete': statsigSchemaEntry('evalDatasets.delete'),
	'evalDatasets.get': statsigSchemaEntry('evalDatasets.get'),
	'evalDatasets.list': statsigSchemaEntry('evalDatasets.list'),
	'evalDatasets.rows.list': statsigSchemaEntry('evalDatasets.rows.list'),
	'evalDatasets.update': statsigSchemaEntry('evalDatasets.update'),
	'evalGraders.create': statsigSchemaEntry('evalGraders.create'),
	'evalGraders.delete': statsigSchemaEntry('evalGraders.delete'),
	'evalGraders.get': statsigSchemaEntry('evalGraders.get'),
	'evalGraders.list': statsigSchemaEntry('evalGraders.list'),
	'evalGraders.update': statsigSchemaEntry('evalGraders.update'),
	'evals.create': statsigSchemaEntry('evals.create'),
	'evals.delete': statsigSchemaEntry('evals.delete'),
	'evals.get': statsigSchemaEntry('evals.get'),
	'evals.list': statsigSchemaEntry('evals.list'),
	'evals.replace': statsigSchemaEntry('evals.replace'),
	'evals.runs.get': statsigSchemaEntry('evals.runs.get'),
	'evals.runs.list': statsigSchemaEntry('evals.runs.list'),
	'evals.runsResults.get': statsigSchemaEntry('evals.runsResults.get'),
	'evals.runsResultsRows.list': statsigSchemaEntry(
		'evals.runsResultsRows.list',
	),
	'evals.sendResults.create': statsigSchemaEntry('evals.sendResults.create'),
	'events.get': statsigSchemaEntry('events.get'),
	'events.list': statsigSchemaEntry('events.list'),
	'events.metrics.list': statsigSchemaEntry('events.metrics.list'),
	'experiments.abandon.replace': statsigSchemaEntry(
		'experiments.abandon.replace',
	),
	'experiments.alerts.get': statsigSchemaEntry('experiments.alerts.get'),
	'experiments.alertsResolve.create': statsigSchemaEntry(
		'experiments.alertsResolve.create',
	),
	'experiments.allVariantPulseResults.list': statsigSchemaEntry(
		'experiments.allVariantPulseResults.list',
	),
	'experiments.archive.replace': statsigSchemaEntry(
		'experiments.archive.replace',
	),
	'experiments.assignmentSource.create': statsigSchemaEntry(
		'experiments.assignmentSource.create',
	),
	'experiments.assignmentSource.delete': statsigSchemaEntry(
		'experiments.assignmentSource.delete',
	),
	'experiments.assignmentSource.update': statsigSchemaEntry(
		'experiments.assignmentSource.update',
	),
	'experiments.assignmentSources.create': statsigSchemaEntry(
		'experiments.assignmentSources.create',
	),
	'experiments.assignmentSources.list': statsigSchemaEntry(
		'experiments.assignmentSources.list',
	),
	'experiments.cancelScheduledStop.create': statsigSchemaEntry(
		'experiments.cancelScheduledStop.create',
	),
	'experiments.codeCleanup.create': statsigSchemaEntry(
		'experiments.codeCleanup.create',
	),
	'experiments.context.get': statsigSchemaEntry('experiments.context.get'),
	'experiments.create': statsigSchemaEntry('experiments.create'),
	'experiments.cumulativeExposures.get': statsigSchemaEntry(
		'experiments.cumulativeExposures.get',
	),
	'experiments.deferDecision.replace': statsigSchemaEntry(
		'experiments.deferDecision.replace',
	),
	'experiments.delete': statsigSchemaEntry('experiments.delete'),
	'experiments.diagnosticsChecks.get': statsigSchemaEntry(
		'experiments.diagnosticsChecks.get',
	),
	'experiments.dimensionalExposures.get': statsigSchemaEntry(
		'experiments.dimensionalExposures.get',
	),
	'experiments.disableGroups.create': statsigSchemaEntry(
		'experiments.disableGroups.create',
	),
	'experiments.editScheduledStop.create': statsigSchemaEntry(
		'experiments.editScheduledStop.create',
	),
	'experiments.eligibleReviewers.get': statsigSchemaEntry(
		'experiments.eligibleReviewers.get',
	),
	'experiments.enableGroups.create': statsigSchemaEntry(
		'experiments.enableGroups.create',
	),
	'experiments.entityProperties.create': statsigSchemaEntry(
		'experiments.entityProperties.create',
	),
	'experiments.entityProperties.list': statsigSchemaEntry(
		'experiments.entityProperties.list',
	),
	'experiments.entityProperty.create': statsigSchemaEntry(
		'experiments.entityProperty.create',
	),
	'experiments.entityProperty.delete': statsigSchemaEntry(
		'experiments.entityProperty.delete',
	),
	'experiments.entityProperty.get': statsigSchemaEntry(
		'experiments.entityProperty.get',
	),
	'experiments.entityProperty.update': statsigSchemaEntry(
		'experiments.entityProperty.update',
	),
	'experiments.get': statsigSchemaEntry('experiments.get'),
	'experiments.list': statsigSchemaEntry('experiments.list'),
	'experiments.loadPulse.create': statsigSchemaEntry(
		'experiments.loadPulse.create',
	),
	'experiments.makeDecision.replace': statsigSchemaEntry(
		'experiments.makeDecision.replace',
	),
	'experiments.metricBackfills.get': statsigSchemaEntry(
		'experiments.metricBackfills.get',
	),
	'experiments.overrides.create': statsigSchemaEntry(
		'experiments.overrides.create',
	),
	'experiments.overrides.delete': statsigSchemaEntry(
		'experiments.overrides.delete',
	),
	'experiments.overrides.get': statsigSchemaEntry('experiments.overrides.get'),
	'experiments.overrides.update': statsigSchemaEntry(
		'experiments.overrides.update',
	),
	'experiments.overridesConditional.delete': statsigSchemaEntry(
		'experiments.overridesConditional.delete',
	),
	'experiments.overridesUserID.delete': statsigSchemaEntry(
		'experiments.overridesUserID.delete',
	),
	'experiments.pulseLoadHistory.get': statsigSchemaEntry(
		'experiments.pulseLoadHistory.get',
	),
	'experiments.pulseLoadHistory.list': statsigSchemaEntry(
		'experiments.pulseLoadHistory.list',
	),
	'experiments.pulseLoadHistoryCancel.create': statsigSchemaEntry(
		'experiments.pulseLoadHistoryCancel.create',
	),
	'experiments.pulseMetricResult.get': statsigSchemaEntry(
		'experiments.pulseMetricResult.get',
	),
	'experiments.pulseResults.get': statsigSchemaEntry(
		'experiments.pulseResults.get',
	),
	'experiments.qualifyingEvents.create': statsigSchemaEntry(
		'experiments.qualifyingEvents.create',
	),
	'experiments.qualifyingEvents.delete': statsigSchemaEntry(
		'experiments.qualifyingEvents.delete',
	),
	'experiments.qualifyingEvents.get': statsigSchemaEntry(
		'experiments.qualifyingEvents.get',
	),
	'experiments.qualifyingEvents.list': statsigSchemaEntry(
		'experiments.qualifyingEvents.list',
	),
	'experiments.qualifyingEvents.replace': statsigSchemaEntry(
		'experiments.qualifyingEvents.replace',
	),
	'experiments.replace': statsigSchemaEntry('experiments.replace'),
	'experiments.reset': statsigSchemaEntry('experiments.reset'),
	'experiments.restartAsNew.create': statsigSchemaEntry(
		'experiments.restartAsNew.create',
	),
	'experiments.reviews.create': statsigSchemaEntry(
		'experiments.reviews.create',
	),
	'experiments.reviews.delete': statsigSchemaEntry(
		'experiments.reviews.delete',
	),
	'experiments.reviews.get': statsigSchemaEntry('experiments.reviews.get'),
	'experiments.reviews.list': statsigSchemaEntry('experiments.reviews.list'),
	'experiments.reviews.replace': statsigSchemaEntry(
		'experiments.reviews.replace',
	),
	'experiments.reviewsApprove.replace': statsigSchemaEntry(
		'experiments.reviewsApprove.replace',
	),
	'experiments.reviewsCommit.replace': statsigSchemaEntry(
		'experiments.reviewsCommit.replace',
	),
	'experiments.reviewsReject.replace': statsigSchemaEntry(
		'experiments.reviewsReject.replace',
	),
	'experiments.scheduleStart.create': statsigSchemaEntry(
		'experiments.scheduleStart.create',
	),
	'experiments.scheduleStop.create': statsigSchemaEntry(
		'experiments.scheduleStop.create',
	),
	'experiments.start': statsigSchemaEntry('experiments.start'),
	'experiments.summaryCharts.get': statsigSchemaEntry(
		'experiments.summaryCharts.get',
	),
	'experiments.unarchive.replace': statsigSchemaEntry(
		'experiments.unarchive.replace',
	),
	'experiments.update': statsigSchemaEntry('experiments.update'),
	'experiments.versions.list': statsigSchemaEntry('experiments.versions.list'),
	'exports.getStatus': statsigSchemaEntry('exports.getStatus'),
	'exposureCount.list': statsigSchemaEntry('exposureCount.list'),
	'gates.alertsResolve.create': statsigSchemaEntry(
		'gates.alertsResolve.create',
	),
	'gates.archive.replace': statsigSchemaEntry('gates.archive.replace'),
	'gates.checks.get': statsigSchemaEntry('gates.checks.get'),
	'gates.codeCleanup.create': statsigSchemaEntry('gates.codeCleanup.create'),
	'gates.create': statsigSchemaEntry('gates.create'),
	'gates.delete': statsigSchemaEntry('gates.delete'),
	'gates.disable': statsigSchemaEntry('gates.disable'),
	'gates.dynamicConfigReferences.list': statsigSchemaEntry(
		'gates.dynamicConfigReferences.list',
	),
	'gates.eligibleReviewers.get': statsigSchemaEntry(
		'gates.eligibleReviewers.get',
	),
	'gates.enable': statsigSchemaEntry('gates.enable'),
	'gates.experimentReferences.list': statsigSchemaEntry(
		'gates.experimentReferences.list',
	),
	'gates.gateReferences.list': statsigSchemaEntry('gates.gateReferences.list'),
	'gates.get': statsigSchemaEntry('gates.get'),
	'gates.launch.replace': statsigSchemaEntry('gates.launch.replace'),
	'gates.list': statsigSchemaEntry('gates.list'),
	'gates.loadPulse.create': statsigSchemaEntry('gates.loadPulse.create'),
	'gates.overrides.create': statsigSchemaEntry('gates.overrides.create'),
	'gates.overrides.delete': statsigSchemaEntry('gates.overrides.delete'),
	'gates.overrides.get': statsigSchemaEntry('gates.overrides.get'),
	'gates.overrides.update': statsigSchemaEntry('gates.overrides.update'),
	'gates.overridesUserID.delete': statsigSchemaEntry(
		'gates.overridesUserID.delete',
	),
	'gates.replace': statsigSchemaEntry('gates.replace'),
	'gates.reviews.create': statsigSchemaEntry('gates.reviews.create'),
	'gates.reviews.delete': statsigSchemaEntry('gates.reviews.delete'),
	'gates.reviews.get': statsigSchemaEntry('gates.reviews.get'),
	'gates.reviews.list': statsigSchemaEntry('gates.reviews.list'),
	'gates.reviews.replace': statsigSchemaEntry('gates.reviews.replace'),
	'gates.reviewsApprove.replace': statsigSchemaEntry(
		'gates.reviewsApprove.replace',
	),
	'gates.reviewsCommit.replace': statsigSchemaEntry(
		'gates.reviewsCommit.replace',
	),
	'gates.reviewsReject.replace': statsigSchemaEntry(
		'gates.reviewsReject.replace',
	),
	'gates.rule.create': statsigSchemaEntry('gates.rule.create'),
	'gates.rules.delete': statsigSchemaEntry('gates.rules.delete'),
	'gates.rules.get': statsigSchemaEntry('gates.rules.get'),
	'gates.rules.update': statsigSchemaEntry('gates.rules.update'),
	'gates.rulesPulseLoadHistory.list': statsigSchemaEntry(
		'gates.rulesPulseLoadHistory.list',
	),
	'gates.rulesPulseResults.get': statsigSchemaEntry(
		'gates.rulesPulseResults.get',
	),
	'gates.unarchive.replace': statsigSchemaEntry('gates.unarchive.replace'),
	'gates.update': statsigSchemaEntry('gates.update'),
	'gates.versions.list': statsigSchemaEntry('gates.versions.list'),
	'holdouts.create': statsigSchemaEntry('holdouts.create'),
	'holdouts.delete': statsigSchemaEntry('holdouts.delete'),
	'holdouts.get': statsigSchemaEntry('holdouts.get'),
	'holdouts.list': statsigSchemaEntry('holdouts.list'),
	'holdouts.overrides.create': statsigSchemaEntry('holdouts.overrides.create'),
	'holdouts.overrides.delete': statsigSchemaEntry('holdouts.overrides.delete'),
	'holdouts.overrides.get': statsigSchemaEntry('holdouts.overrides.get'),
	'holdouts.overrides.update': statsigSchemaEntry('holdouts.overrides.update'),
	'holdouts.pulseResults.get': statsigSchemaEntry('holdouts.pulseResults.get'),
	'holdouts.replace': statsigSchemaEntry('holdouts.replace'),
	'holdouts.team.replace': statsigSchemaEntry('holdouts.team.replace'),
	'holdouts.update': statsigSchemaEntry('holdouts.update'),
	'ingestion.backfill.create': statsigSchemaEntry('ingestion.backfill.create'),
	'ingestion.connectionDatabricks.create': statsigSchemaEntry(
		'ingestion.connectionDatabricks.create',
	),
	'ingestion.create': statsigSchemaEntry('ingestion.create'),
	'ingestion.delete': statsigSchemaEntry('ingestion.delete'),
	'ingestion.eventsCount.get': statsigSchemaEntry('ingestion.eventsCount.get'),
	'ingestion.eventsDelta.get': statsigSchemaEntry('ingestion.eventsDelta.get'),
	'ingestion.getStatus': statsigSchemaEntry('ingestion.getStatus'),
	'ingestion.list': statsigSchemaEntry('ingestion.list'),
	'ingestion.runs.get': statsigSchemaEntry('ingestion.runs.get'),
	'ingestion.runs.list': statsigSchemaEntry('ingestion.runs.list'),
	'ingestion.schedule.create': statsigSchemaEntry('ingestion.schedule.create'),
	'ingestion.schedule.get': statsigSchemaEntry('ingestion.schedule.get'),
	'ingestion.update': statsigSchemaEntry('ingestion.update'),
	'keys.create': statsigSchemaEntry('keys.create'),
	'keys.deactivate': statsigSchemaEntry('keys.deactivate'),
	'keys.delete': statsigSchemaEntry('keys.delete'),
	'keys.get': statsigSchemaEntry('keys.get'),
	'keys.list': statsigSchemaEntry('keys.list'),
	'keys.rotate': statsigSchemaEntry('keys.rotate'),
	'keys.update': statsigSchemaEntry('keys.update'),
	'layers.create': statsigSchemaEntry('layers.create'),
	'layers.delete': statsigSchemaEntry('layers.delete'),
	'layers.experiments.list': statsigSchemaEntry('layers.experiments.list'),
	'layers.get': statsigSchemaEntry('layers.get'),
	'layers.list': statsigSchemaEntry('layers.list'),
	'layers.overrides.create': statsigSchemaEntry('layers.overrides.create'),
	'layers.overrides.delete': statsigSchemaEntry('layers.overrides.delete'),
	'layers.overrides.get': statsigSchemaEntry('layers.overrides.get'),
	'layers.overrides.update': statsigSchemaEntry('layers.overrides.update'),
	'layers.overridesConditional.delete': statsigSchemaEntry(
		'layers.overridesConditional.delete',
	),
	'layers.overridesUserID.delete': statsigSchemaEntry(
		'layers.overridesUserID.delete',
	),
	'layers.replace': statsigSchemaEntry('layers.replace'),
	'layers.team.replace': statsigSchemaEntry('layers.team.replace'),
	'layers.update': statsigSchemaEntry('layers.update'),
	'logs.list': statsigSchemaEntry('logs.list'),
	'metrics.cancelArchive.replace': statsigSchemaEntry(
		'metrics.cancelArchive.replace',
	),
	'metrics.create': statsigSchemaEntry('metrics.create'),
	'metrics.delete': statsigSchemaEntry('metrics.delete'),
	'metrics.experiments.list': statsigSchemaEntry('metrics.experiments.list'),
	'metrics.get': statsigSchemaEntry('metrics.get'),
	'metrics.getByNameAndType': statsigSchemaEntry('metrics.getByNameAndType'),
	'metrics.list.list': statsigSchemaEntry('metrics.list.list'),
	'metrics.listIncluded': statsigSchemaEntry('metrics.listIncluded'),
	'metrics.metricSource.create': statsigSchemaEntry(
		'metrics.metricSource.create',
	),
	'metrics.metricSource.delete': statsigSchemaEntry(
		'metrics.metricSource.delete',
	),
	'metrics.metricSource.get': statsigSchemaEntry('metrics.metricSource.get'),
	'metrics.metricSource.replace': statsigSchemaEntry(
		'metrics.metricSource.replace',
	),
	'metrics.metricSourceList.list': statsigSchemaEntry(
		'metrics.metricSourceList.list',
	),
	'metrics.metricSourceMetrics.list': statsigSchemaEntry(
		'metrics.metricSourceMetrics.list',
	),
	'metrics.reload.create': statsigSchemaEntry('metrics.reload.create'),
	'metrics.replace': statsigSchemaEntry('metrics.replace'),
	'metrics.scheduleArchive.replace': statsigSchemaEntry(
		'metrics.scheduleArchive.replace',
	),
	'metrics.sql.get': statsigSchemaEntry('metrics.sql.get'),
	'metrics.unarchive.replace': statsigSchemaEntry('metrics.unarchive.replace'),
	'metrics.values.list': statsigSchemaEntry('metrics.values.list'),
	'overrides.list': statsigSchemaEntry('overrides.list'),
	'paramStores.create': statsigSchemaEntry('paramStores.create'),
	'paramStores.delete': statsigSchemaEntry('paramStores.delete'),
	'paramStores.get': statsigSchemaEntry('paramStores.get'),
	'paramStores.list': statsigSchemaEntry('paramStores.list'),
	'paramStores.replace': statsigSchemaEntry('paramStores.replace'),
	'paramStores.team.replace': statsigSchemaEntry('paramStores.team.replace'),
	'project.list': statsigSchemaEntry('project.list'),
	'project.usageBillingReport.get': statsigSchemaEntry(
		'project.usageBillingReport.get',
	),
	'prompts.create': statsigSchemaEntry('prompts.create'),
	'prompts.delete': statsigSchemaEntry('prompts.delete'),
	'prompts.evalSettings.get': statsigSchemaEntry('prompts.evalSettings.get'),
	'prompts.evalSettings.update': statsigSchemaEntry(
		'prompts.evalSettings.update',
	),
	'prompts.get': statsigSchemaEntry('prompts.get'),
	'prompts.list': statsigSchemaEntry('prompts.list'),
	'prompts.update': statsigSchemaEntry('prompts.update'),
	'prompts.versions.create': statsigSchemaEntry('prompts.versions.create'),
	'prompts.versions.delete': statsigSchemaEntry('prompts.versions.delete'),
	'prompts.versions.get': statsigSchemaEntry('prompts.versions.get'),
	'prompts.versions.list': statsigSchemaEntry('prompts.versions.list'),
	'prompts.versions.update': statsigSchemaEntry('prompts.versions.update'),
	'prompts.versionsEvalRuns.get': statsigSchemaEntry(
		'prompts.versionsEvalRuns.get',
	),
	'prompts.versionsEvalRuns.list': statsigSchemaEntry(
		'prompts.versionsEvalRuns.list',
	),
	'prompts.versionsEvalRunsResults.list': statsigSchemaEntry(
		'prompts.versionsEvalRunsResults.list',
	),
	'prompts.versionsStartEvals.create': statsigSchemaEntry(
		'prompts.versionsStartEvals.create',
	),
	'prompts.versionsStopEvals.create': statsigSchemaEntry(
		'prompts.versionsStopEvals.create',
	),
	'releasePipelineTriggers.abort.replace': statsigSchemaEntry(
		'releasePipelineTriggers.abort.replace',
	),
	'releasePipelineTriggers.approve.replace': statsigSchemaEntry(
		'releasePipelineTriggers.approve.replace',
	),
	'releasePipelineTriggers.get': statsigSchemaEntry(
		'releasePipelineTriggers.get',
	),
	'releasePipelineTriggers.list': statsigSchemaEntry(
		'releasePipelineTriggers.list',
	),
	'releasePipelineTriggers.pause.replace': statsigSchemaEntry(
		'releasePipelineTriggers.pause.replace',
	),
	'releasePipelineTriggers.rollout.replace': statsigSchemaEntry(
		'releasePipelineTriggers.rollout.replace',
	),
	'releasePipelineTriggers.skip.replace': statsigSchemaEntry(
		'releasePipelineTriggers.skip.replace',
	),
	'releasePipelineTriggers.unpause.replace': statsigSchemaEntry(
		'releasePipelineTriggers.unpause.replace',
	),
	'releasePipelines.create': statsigSchemaEntry('releasePipelines.create'),
	'releasePipelines.delete': statsigSchemaEntry('releasePipelines.delete'),
	'releasePipelines.get': statsigSchemaEntry('releasePipelines.get'),
	'releasePipelines.list': statsigSchemaEntry('releasePipelines.list'),
	'releasePipelines.replace': statsigSchemaEntry('releasePipelines.replace'),
	'reloadSchedules.list': statsigSchemaEntry('reloadSchedules.list'),
	'reports.list': statsigSchemaEntry('reports.list'),
	'roles.create': statsigSchemaEntry('roles.create'),
	'roles.delete': statsigSchemaEntry('roles.delete'),
	'roles.get': statsigSchemaEntry('roles.get'),
	'roles.list': statsigSchemaEntry('roles.list'),
	'roles.update': statsigSchemaEntry('roles.update'),
	'segments.addIds.update': statsigSchemaEntry('segments.addIds.update'),
	'segments.archive.replace': statsigSchemaEntry('segments.archive.replace'),
	'segments.conditional.create': statsigSchemaEntry(
		'segments.conditional.create',
	),
	'segments.create': statsigSchemaEntry('segments.create'),
	'segments.delete': statsigSchemaEntry('segments.delete'),
	'segments.get': statsigSchemaEntry('segments.get'),
	'segments.idList.deleteMany': statsigSchemaEntry(
		'segments.idList.deleteMany',
	),
	'segments.idList.list': statsigSchemaEntry('segments.idList.list'),
	'segments.idList.reset': statsigSchemaEntry('segments.idList.reset'),
	'segments.idList.update': statsigSchemaEntry('segments.idList.update'),
	'segments.idListOperations.get': statsigSchemaEntry(
		'segments.idListOperations.get',
	),
	'segments.idlistMetadata.get': statsigSchemaEntry(
		'segments.idlistMetadata.get',
	),
	'segments.list': statsigSchemaEntry('segments.list'),
	'segments.removeIds.update': statsigSchemaEntry('segments.removeIds.update'),
	'segments.reviews.delete': statsigSchemaEntry('segments.reviews.delete'),
	'segments.reviewsCommit.replace': statsigSchemaEntry(
		'segments.reviewsCommit.replace',
	),
	'segments.team.replace': statsigSchemaEntry('segments.team.replace'),
	'settings.project.create': statsigSchemaEntry('settings.project.create'),
	'settings.project.get': statsigSchemaEntry('settings.project.get'),
	'settings.reviews.create': statsigSchemaEntry('settings.reviews.create'),
	'settings.reviews.get': statsigSchemaEntry('settings.reviews.get'),
	'settings.roles.create': statsigSchemaEntry('settings.roles.create'),
	'settings.roles.get': statsigSchemaEntry('settings.roles.get'),
	'settings.teams.create': statsigSchemaEntry('settings.teams.create'),
	'settings.teams.get': statsigSchemaEntry('settings.teams.get'),
	'tags.create': statsigSchemaEntry('tags.create'),
	'tags.delete': statsigSchemaEntry('tags.delete'),
	'tags.get': statsigSchemaEntry('tags.get'),
	'tags.list': statsigSchemaEntry('tags.list'),
	'tags.update': statsigSchemaEntry('tags.update'),
	'targetApp.create': statsigSchemaEntry('targetApp.create'),
	'targetApp.delete': statsigSchemaEntry('targetApp.delete'),
	'targetApp.get': statsigSchemaEntry('targetApp.get'),
	'targetApp.list': statsigSchemaEntry('targetApp.list'),
	'targetApp.update': statsigSchemaEntry('targetApp.update'),
	'targetApp.updateMany': statsigSchemaEntry('targetApp.updateMany'),
	'unitIdTypes.create': statsigSchemaEntry('unitIdTypes.create'),
	'unitIdTypes.delete': statsigSchemaEntry('unitIdTypes.delete'),
	'unitIdTypes.get': statsigSchemaEntry('unitIdTypes.get'),
	'unitIdTypes.list': statsigSchemaEntry('unitIdTypes.list'),
	'unitIdTypes.update': statsigSchemaEntry('unitIdTypes.update'),
	'users.create': statsigSchemaEntry('users.create'),
	'users.get': statsigSchemaEntry('users.get'),
	'users.id.get': statsigSchemaEntry('users.id.get'),
	'users.invite.create': statsigSchemaEntry('users.invite.create'),
	'users.list': statsigSchemaEntry('users.list'),
	'users.teams.create': statsigSchemaEntry('users.teams.create'),
	'users.teams.delete': statsigSchemaEntry('users.teams.delete'),
	'users.teams.get': statsigSchemaEntry('users.teams.get'),
	'users.teams.list': statsigSchemaEntry('users.teams.list'),
	'users.teams.update': statsigSchemaEntry('users.teams.update'),
	'whConnections.update': statsigSchemaEntry('whConnections.update'),
} satisfies RequiredPluginEndpointSchemas<typeof statsigEndpointsNested>;

export const statsigEndpointMeta = {
	'alerts.create': {
		riskLevel: 'write',
		description: 'Create Topline Alert.',
	},
	'alerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Topline Alert.',
	},
	'alerts.events.get': {
		riskLevel: 'read',
		description: 'Read Topline Alert Event.',
	},
	'alerts.events.list': {
		riskLevel: 'read',
		description: 'List Topline Alert Events.',
	},
	'alerts.get': {
		riskLevel: 'read',
		description: 'Read Topline Alert (GET /console/v1/alerts/{id}).',
	},
	'alerts.list': {
		riskLevel: 'read',
		description: 'List Topline Alerts (GET /console/v1/alerts).',
	},
	'alerts.mute.create': {
		riskLevel: 'write',
		description: 'Mute Topline Alert (POST /console/v1/alerts/{id}/mute).',
	},
	'alerts.unmute.create': {
		riskLevel: 'write',
		description: 'Unmute Topline Alert.',
	},
	'alerts.update': {
		riskLevel: 'write',
		description: 'Update Topline Alert.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description: 'List Audit Logs (GET /console/v1/audit_logs).',
	},
	'autotunes.create': {
		riskLevel: 'write',
		description: 'Create Autotune (POST /console/v1/autotunes).',
	},
	'autotunes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Autotune (DELETE /console/v1/autotunes/{id}).',
	},
	'autotunes.get': {
		riskLevel: 'read',
		description: 'Read Autotune (GET /console/v1/autotunes/{id}).',
	},
	'autotunes.list': {
		riskLevel: 'read',
		description: 'List Autotune (GET /console/v1/autotunes).',
	},
	'autotunes.makeDecision.replace': {
		riskLevel: 'write',
		description: 'Finish Experiment Early.',
	},
	'autotunes.overrides.create': {
		riskLevel: 'write',
		description: 'Update Autotune Overrides.',
	},
	'autotunes.overrides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Autotune Overrides.',
	},
	'autotunes.overrides.get': {
		riskLevel: 'read',
		description: 'Get Autotune Overrides.',
	},
	'autotunes.overrides.update': {
		riskLevel: 'write',
		description: 'Partially Update Autotune Overrides.',
	},
	'autotunes.overridesConditional.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Single Autotune Override.',
	},
	'autotunes.overridesUserID.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Single Autotune User ID Override.',
	},
	'autotunes.replace': {
		riskLevel: 'write',
		description: 'Fully Update Autotune.',
	},
	'autotunes.reset': {
		riskLevel: 'destructive',
		description: 'Reset Experiment (PUT /console/v1/autotunes/{id}/reset).',
	},
	'autotunes.reviews.create': {
		riskLevel: 'write',
		description: 'Create Autotune Review.',
	},
	'autotunes.reviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel Autotune Review.',
	},
	'autotunes.reviews.get': {
		riskLevel: 'read',
		description:
			'Get Autotune Review (GET /console/v1/autotunes/{id}/reviews/{reviewID}).',
	},
	'autotunes.reviews.list': {
		riskLevel: 'read',
		description: 'List Autotune Reviews.',
	},
	'autotunes.reviews.replace': {
		riskLevel: 'write',
		description: 'Edit Autotune Review.',
	},
	'autotunes.reviewsApprove.replace': {
		riskLevel: 'write',
		description: 'Approve Autotune Review.',
	},
	'autotunes.reviewsCommit.replace': {
		riskLevel: 'destructive',
		description: 'Commit Autotune Review.',
	},
	'autotunes.reviewsReject.replace': {
		riskLevel: 'write',
		description: 'Reject Autotune Review.',
	},
	'autotunes.scheduleStart.create': {
		riskLevel: 'write',
		description: 'Schedule Autotune Start.',
	},
	'autotunes.start': {
		riskLevel: 'write',
		description: 'Start Autotune Experiment.',
	},
	'autotunes.team.replace': {
		riskLevel: 'write',
		description: 'Update Autotune Team.',
	},
	'autotunes.update': {
		riskLevel: 'write',
		description: 'Partially Update Autotune.',
	},
	'changeValidation.create': {
		riskLevel: 'destructive',
		description: 'Change Validation (POST /console/v1/change_validation).',
	},
	'changeValidation.message.update': {
		riskLevel: 'write',
		description: 'Update change validation message.',
	},
	'company.list': {
		riskLevel: 'read',
		description: 'Get Company Info (GET /console/v1/company).',
	},
	'dashboards.create': {
		riskLevel: 'write',
		description: 'Create Dashboard (POST /console/v1/dashboards).',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Read Dashboard (GET /console/v1/dashboards/{id}).',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description: 'List Dashboards (GET /console/v1/dashboards).',
	},
	'dashboards.update': {
		riskLevel: 'write',
		description: 'Update Dashboard (PATCH /console/v1/dashboards/{id}).',
	},
	'dashboards.widgets.create': {
		riskLevel: 'write',
		description: 'Add Widgets to Dashboard.',
	},
	'dashboards.widgets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Dashboard Widget.',
	},
	'dashboards.widgets.replace': {
		riskLevel: 'destructive',
		description: 'Replace Widgets on Dashboard.',
	},
	'dashboards.widgets.update': {
		riskLevel: 'write',
		description: 'Update Dashboard Widget.',
	},
	'dashboards.widgetsResults.get': {
		riskLevel: 'read',
		description: 'Read Dashboard Widget Results.',
	},
	'dynamicConfigs.archive.replace': {
		riskLevel: 'write',
		description: 'Archive Dynamic Config.',
	},
	'dynamicConfigs.create': {
		riskLevel: 'write',
		description: 'Create Dynamic Config.',
	},
	'dynamicConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Dynamic Config.',
	},
	'dynamicConfigs.disable': {
		riskLevel: 'write',
		description: 'Disable Dynamic Config.',
	},
	'dynamicConfigs.eligibleReviewers.get': {
		riskLevel: 'read',
		description: 'Get Eligible Reviewers.',
	},
	'dynamicConfigs.enable': {
		riskLevel: 'write',
		description: 'Enable Dynamic Config.',
	},
	'dynamicConfigs.get': {
		riskLevel: 'read',
		description: 'Get Dynamic Config (GET /console/v1/dynamic_configs/{id}).',
	},
	'dynamicConfigs.list': {
		riskLevel: 'read',
		description: 'List Dynamic Configs.',
	},
	'dynamicConfigs.replace': {
		riskLevel: 'write',
		description: 'Fully Update Dynamic Config.',
	},
	'dynamicConfigs.reviews.create': {
		riskLevel: 'write',
		description: 'Create Dynamic Config Review.',
	},
	'dynamicConfigs.reviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel Dynamic Config Review.',
	},
	'dynamicConfigs.reviews.get': {
		riskLevel: 'read',
		description: 'Get Dynamic Config Review.',
	},
	'dynamicConfigs.reviews.list': {
		riskLevel: 'read',
		description: 'List Dynamic Config Reviews.',
	},
	'dynamicConfigs.reviews.replace': {
		riskLevel: 'write',
		description: 'Edit Dynamic Config Review.',
	},
	'dynamicConfigs.reviewsApprove.replace': {
		riskLevel: 'write',
		description: 'Approve Dynamic Config Review.',
	},
	'dynamicConfigs.reviewsCommit.replace': {
		riskLevel: 'destructive',
		description: 'Commit Dynamic Config Review.',
	},
	'dynamicConfigs.reviewsReject.replace': {
		riskLevel: 'write',
		description: 'Reject Dynamic Config Review.',
	},
	'dynamicConfigs.rule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Dynamic Config Rule.',
	},
	'dynamicConfigs.rule.get': {
		riskLevel: 'read',
		description: 'Get Specific Dynamic Config Rule.',
	},
	'dynamicConfigs.rule.update': {
		riskLevel: 'write',
		description: 'Update Dynamic Config Rule By Id.',
	},
	'dynamicConfigs.rules.get': {
		riskLevel: 'read',
		description: 'Get Dynamic Config Rules.',
	},
	'dynamicConfigs.unarchive.replace': {
		riskLevel: 'write',
		description: 'Unarchive Dynamic Config.',
	},
	'dynamicConfigs.update': {
		riskLevel: 'write',
		description: 'Partially Update Dynamic Config.',
	},
	'dynamicConfigs.versions.list': {
		riskLevel: 'read',
		description: 'List Dynamic Config Versions.',
	},
	'environments.create': {
		riskLevel: 'write',
		description: 'Update Environments (POST /console/v1/environments).',
	},
	'environments.list': {
		riskLevel: 'read',
		description: 'Get Environments (GET /console/v1/environments).',
	},
	'evalDatasets.create': {
		riskLevel: 'write',
		description: 'Create Eval Dataset (POST /console/v1/eval_datasets).',
	},
	'evalDatasets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Eval Dataset (DELETE /console/v1/eval_datasets/{name}).',
	},
	'evalDatasets.get': {
		riskLevel: 'read',
		description: 'Get Eval Dataset (GET /console/v1/eval_datasets/{name}).',
	},
	'evalDatasets.list': {
		riskLevel: 'read',
		description: 'List Eval Datasets (GET /console/v1/eval_datasets).',
	},
	'evalDatasets.rows.list': {
		riskLevel: 'read',
		description: 'List Eval Dataset Rows.',
	},
	'evalDatasets.update': {
		riskLevel: 'write',
		description: 'Update Eval Dataset (partial).',
	},
	'evalGraders.create': {
		riskLevel: 'write',
		description: 'Create Eval Grader (POST /console/v1/eval_graders).',
	},
	'evalGraders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Eval Grader (DELETE /console/v1/eval_graders/{name}).',
	},
	'evalGraders.get': {
		riskLevel: 'read',
		description: 'Get Eval Grader (GET /console/v1/eval_graders/{name}).',
	},
	'evalGraders.list': {
		riskLevel: 'read',
		description: 'List Eval Graders (GET /console/v1/eval_graders).',
	},
	'evalGraders.update': {
		riskLevel: 'write',
		description: 'Update Eval Grader (partial).',
	},
	'evals.create': {
		riskLevel: 'write',
		description: 'Create Eval (POST /console/v1/evals).',
	},
	'evals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Eval (DELETE /console/v1/evals/{name}).',
	},
	'evals.get': {
		riskLevel: 'read',
		description: 'Get Eval (GET /console/v1/evals/{name}).',
	},
	'evals.list': {
		riskLevel: 'read',
		description: 'List Evals (GET /console/v1/evals).',
	},
	'evals.replace': {
		riskLevel: 'destructive',
		description: 'Create Eval Run (POST /console/v1/evals/{name}).',
	},
	'evals.runs.get': {
		riskLevel: 'read',
		description: 'Get Eval Run (GET /console/v1/evals/{name}/runs/{runId}).',
	},
	'evals.runs.list': {
		riskLevel: 'read',
		description: 'List Eval Runs (GET /console/v1/evals/{name}/runs).',
	},
	'evals.runsResults.get': {
		riskLevel: 'read',
		description: 'Get Eval Run Results.',
	},
	'evals.runsResultsRows.list': {
		riskLevel: 'read',
		description: 'List Eval Run Result Rows.',
	},
	'evals.sendResults.create': {
		riskLevel: 'destructive',
		description:
			'Send eval results (POST /console/v1/evals/send_results/{name}).',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get specific events (GET /console/v1/events/{eventName}).',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List Events (GET /console/v1/events).',
	},
	'events.metrics.list': {
		riskLevel: 'read',
		description: 'Get metrics using event name.',
	},
	'experiments.abandon.replace': {
		riskLevel: 'write',
		description:
			'Abandon Experiment (PUT /console/v1/experiments/{id}/abandon).',
	},
	'experiments.alerts.get': {
		riskLevel: 'read',
		description: 'Get Experiment Guardrail Alert Statuses.',
	},
	'experiments.alertsResolve.create': {
		riskLevel: 'write',
		description: 'Resolve Metric Rollout Alert.',
	},
	'experiments.allVariantPulseResults.list': {
		riskLevel: 'read',
		description: 'Retrieve All-Variant Pulse Results.',
	},
	'experiments.archive.replace': {
		riskLevel: 'write',
		description:
			'Archive Experiment (PUT /console/v1/experiments/{id}/archive).',
	},
	'experiments.assignmentSource.create': {
		riskLevel: 'write',
		description: 'Post Assignment Source.',
	},
	'experiments.assignmentSource.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Assignment Source.',
	},
	'experiments.assignmentSource.update': {
		riskLevel: 'write',
		description: 'Patch Assignment Source.',
	},
	'experiments.assignmentSources.create': {
		riskLevel: 'write',
		description: 'Create Assignment Source.',
	},
	'experiments.assignmentSources.list': {
		riskLevel: 'read',
		description: 'List Assignment Sources.',
	},
	'experiments.cancelScheduledStop.create': {
		riskLevel: 'write',
		description: 'Cancel Scheduled Experiment Stop.',
	},
	'experiments.codeCleanup.create': {
		riskLevel: 'write',
		description: 'Start Experiment Code Cleanup.',
	},
	'experiments.context.get': {
		riskLevel: 'read',
		description: 'Get Experiment Context.',
	},
	'experiments.create': {
		riskLevel: 'write',
		description: 'Create Experiment (POST /console/v1/experiments).',
	},
	'experiments.cumulativeExposures.get': {
		riskLevel: 'read',
		description: 'Retrieve cumulative exposures.',
	},
	'experiments.deferDecision.replace': {
		riskLevel: 'write',
		description: 'Conclude Experiment & Defer Decision.',
	},
	'experiments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Experiment (DELETE /console/v1/experiments/{id}).',
	},
	'experiments.diagnosticsChecks.get': {
		riskLevel: 'read',
		description: 'Retrieve Experiment Checks Diagnostics.',
	},
	'experiments.dimensionalExposures.get': {
		riskLevel: 'read',
		description: 'Retrieve Exposures By Dimension.',
	},
	'experiments.disableGroups.create': {
		riskLevel: 'write',
		description: 'Disable Experiment Groups.',
	},
	'experiments.editScheduledStop.create': {
		riskLevel: 'write',
		description: 'Edit Scheduled Experiment Stop.',
	},
	'experiments.eligibleReviewers.get': {
		riskLevel: 'read',
		description: 'Get Eligible Reviewers.',
	},
	'experiments.enableGroups.create': {
		riskLevel: 'write',
		description: 'Enable Experiment Groups.',
	},
	'experiments.entityProperties.create': {
		riskLevel: 'write',
		description: 'Create Entity Property Source.',
	},
	'experiments.entityProperties.list': {
		riskLevel: 'read',
		description: 'List Entity Property Sources.',
	},
	'experiments.entityProperty.create': {
		riskLevel: 'write',
		description: 'Post Entity Property Source.',
	},
	'experiments.entityProperty.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Entity Property Source.',
	},
	'experiments.entityProperty.get': {
		riskLevel: 'read',
		description: 'Get Entity Property Source.',
	},
	'experiments.entityProperty.update': {
		riskLevel: 'write',
		description: 'Patch Entity Property Source.',
	},
	'experiments.get': {
		riskLevel: 'read',
		description: 'Get Experiment (GET /console/v1/experiments/{id}).',
	},
	'experiments.list': {
		riskLevel: 'read',
		description: 'List Experiments (GET /console/v1/experiments).',
	},
	'experiments.loadPulse.create': {
		riskLevel: 'write',
		description: 'Load Pulse (Warehouse Native).',
	},
	'experiments.makeDecision.replace': {
		riskLevel: 'write',
		description: 'Finish Experiment Early.',
	},
	'experiments.metricBackfills.get': {
		riskLevel: 'read',
		description: 'Get Experiment Metric Backfills.',
	},
	'experiments.overrides.create': {
		riskLevel: 'write',
		description: 'Update Experiment Overrides.',
	},
	'experiments.overrides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Experiment Overrides.',
	},
	'experiments.overrides.get': {
		riskLevel: 'read',
		description: 'Get Experiment Overrides.',
	},
	'experiments.overrides.update': {
		riskLevel: 'write',
		description: 'Partially Update Experiment Overrides.',
	},
	'experiments.overridesConditional.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Single Experiment Override.',
	},
	'experiments.overridesUserID.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Single Experiment User ID Override.',
	},
	'experiments.pulseLoadHistory.get': {
		riskLevel: 'read',
		description: 'Get Pulse Load History Details (Warehouse Native).',
	},
	'experiments.pulseLoadHistory.list': {
		riskLevel: 'read',
		description: 'Pulse Load History (Warehouse Native).',
	},
	'experiments.pulseLoadHistoryCancel.create': {
		riskLevel: 'write',
		description: 'Cancel Pulse Load (Warehouse Native).',
	},
	'experiments.pulseMetricResult.get': {
		riskLevel: 'read',
		description: 'Retrieve Pulse Metric Result.',
	},
	'experiments.pulseResults.get': {
		riskLevel: 'read',
		description: 'Retrieve Pulse Results (Beta).',
	},
	'experiments.qualifyingEvents.create': {
		riskLevel: 'write',
		description: 'Create Qualifying Event.',
	},
	'experiments.qualifyingEvents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Qualifying Event.',
	},
	'experiments.qualifyingEvents.get': {
		riskLevel: 'read',
		description: 'Read Qualifying Event.',
	},
	'experiments.qualifyingEvents.list': {
		riskLevel: 'read',
		description: 'List qualifying event.',
	},
	'experiments.qualifyingEvents.replace': {
		riskLevel: 'write',
		description: 'Update Qualifying Event.',
	},
	'experiments.replace': {
		riskLevel: 'write',
		description: 'Fully Update Experiment.',
	},
	'experiments.reset': {
		riskLevel: 'destructive',
		description: 'Reset Experiment (PUT /console/v1/experiments/{id}/reset).',
	},
	'experiments.restartAsNew.create': {
		riskLevel: 'write',
		description: 'Restart As New Experiment.',
	},
	'experiments.reviews.create': {
		riskLevel: 'write',
		description: 'Create Experiment Review.',
	},
	'experiments.reviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel Experiment Review.',
	},
	'experiments.reviews.get': {
		riskLevel: 'read',
		description: 'Get Experiment Review.',
	},
	'experiments.reviews.list': {
		riskLevel: 'read',
		description: 'List Experiment Reviews.',
	},
	'experiments.reviews.replace': {
		riskLevel: 'write',
		description: 'Edit Experiment Review.',
	},
	'experiments.reviewsApprove.replace': {
		riskLevel: 'write',
		description: 'Approve Experiment Review.',
	},
	'experiments.reviewsCommit.replace': {
		riskLevel: 'destructive',
		description: 'Commit Experiment Review.',
	},
	'experiments.reviewsReject.replace': {
		riskLevel: 'write',
		description: 'Reject Experiment Review.',
	},
	'experiments.scheduleStart.create': {
		riskLevel: 'write',
		description: 'Schedule Experiment Start.',
	},
	'experiments.scheduleStop.create': {
		riskLevel: 'write',
		description: 'Schedule Experiment Stop.',
	},
	'experiments.start': {
		riskLevel: 'write',
		description: 'Start Experiment (PUT /console/v1/experiments/{id}/start).',
	},
	'experiments.summaryCharts.get': {
		riskLevel: 'read',
		description: 'Retrieve Experiment Summary Charts (Beta).',
	},
	'experiments.unarchive.replace': {
		riskLevel: 'write',
		description: 'Unarchive Experiment.',
	},
	'experiments.update': {
		riskLevel: 'write',
		description: 'Partially Update Experiment.',
	},
	'experiments.versions.list': {
		riskLevel: 'read',
		description: 'List Experiment Versions.',
	},
	'exports.getStatus': {
		riskLevel: 'read',
		description: 'List warehouse export status.',
	},
	'exposureCount.list': {
		riskLevel: 'read',
		description: 'Read Exposure Event Count.',
	},
	'gates.alertsResolve.create': {
		riskLevel: 'write',
		description: 'Resolve Metric Rollout Alert.',
	},
	'gates.archive.replace': {
		riskLevel: 'write',
		description: 'Archive Gate (PUT /console/v1/gates/{id}/archive).',
	},
	'gates.checks.get': {
		riskLevel: 'read',
		description: 'Read Gate Checks (GET /console/v1/gates/{id}/checks).',
	},
	'gates.codeCleanup.create': {
		riskLevel: 'write',
		description: 'Start Gate Code Cleanup.',
	},
	'gates.create': {
		riskLevel: 'write',
		description: 'Create Gate (POST /console/v1/gates).',
	},
	'gates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Gates (DELETE /console/v1/gates/{id}).',
	},
	'gates.disable': {
		riskLevel: 'write',
		description: 'Disable Gate (PUT /console/v1/gates/{id}/disable).',
	},
	'gates.dynamicConfigReferences.list': {
		riskLevel: 'read',
		description: 'List Dynamic Config References.',
	},
	'gates.eligibleReviewers.get': {
		riskLevel: 'read',
		description: 'Get Eligible Reviewers.',
	},
	'gates.enable': {
		riskLevel: 'write',
		description: 'Enable Gate (PUT /console/v1/gates/{id}/enable).',
	},
	'gates.experimentReferences.list': {
		riskLevel: 'read',
		description: 'List Experiment References.',
	},
	'gates.gateReferences.list': {
		riskLevel: 'read',
		description: 'List Gate References.',
	},
	'gates.get': {
		riskLevel: 'read',
		description: 'Read Gate (GET /console/v1/gates/{id}).',
	},
	'gates.launch.replace': {
		riskLevel: 'write',
		description: 'Launch Gate (PUT /console/v1/gates/{id}/launch).',
	},
	'gates.list': {
		riskLevel: 'read',
		description: 'List Gates (GET /console/v1/gates).',
	},
	'gates.loadPulse.create': {
		riskLevel: 'write',
		description: 'Load Pulse Gate (POST /console/v1/gates/{id}/load_pulse).',
	},
	'gates.overrides.create': {
		riskLevel: 'write',
		description: 'Update Gate Overrides.',
	},
	'gates.overrides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Gate Overrides.',
	},
	'gates.overrides.get': {
		riskLevel: 'read',
		description: 'Get Gate Override (GET /console/v1/gates/{id}/overrides).',
	},
	'gates.overrides.update': {
		riskLevel: 'write',
		description: 'Add Gate Overrides (PATCH /console/v1/gates/{id}/overrides).',
	},
	'gates.overridesUserID.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Single Gate User ID Override.',
	},
	'gates.replace': {
		riskLevel: 'write',
		description: 'Fully Update Gates (POST /console/v1/gates/{id}).',
	},
	'gates.reviews.create': {
		riskLevel: 'write',
		description: 'Create Gate Review (POST /console/v1/gates/{id}/reviews).',
	},
	'gates.reviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel Gate Review (DELETE /console/v1/gates/{id}/reviews/{reviewID}).',
	},
	'gates.reviews.get': {
		riskLevel: 'read',
		description:
			'Get Gate Review (GET /console/v1/gates/{id}/reviews/{reviewID}).',
	},
	'gates.reviews.list': {
		riskLevel: 'read',
		description: 'List Gate Reviews (GET /console/v1/gates/{id}/reviews).',
	},
	'gates.reviews.replace': {
		riskLevel: 'write',
		description:
			'Edit Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}).',
	},
	'gates.reviewsApprove.replace': {
		riskLevel: 'write',
		description:
			'Approve Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}/approve).',
	},
	'gates.reviewsCommit.replace': {
		riskLevel: 'destructive',
		description:
			'Commit Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}/commit).',
	},
	'gates.reviewsReject.replace': {
		riskLevel: 'write',
		description:
			'Reject Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}/reject).',
	},
	'gates.rule.create': {
		riskLevel: 'write',
		description: 'Add Gate Rule (POST /console/v1/gates/{id}/rule).',
	},
	'gates.rules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Gate Rule (DELETE /console/v1/gates/{id}/rules/{ruleID}).',
	},
	'gates.rules.get': {
		riskLevel: 'read',
		description: 'Read Gate Rules (GET /console/v1/gates/{id}/rules).',
	},
	'gates.rules.update': {
		riskLevel: 'write',
		description:
			'Update Gate Rules (PATCH /console/v1/gates/{id}/rules/{ruleID}).',
	},
	'gates.rulesPulseLoadHistory.list': {
		riskLevel: 'read',
		description: 'Pulse Load History (Warehouse Native).',
	},
	'gates.rulesPulseResults.get': {
		riskLevel: 'read',
		description: 'Retrieve Pulse Results.',
	},
	'gates.unarchive.replace': {
		riskLevel: 'write',
		description: 'Unarchive Gate (PUT /console/v1/gates/{id}/unarchive).',
	},
	'gates.update': {
		riskLevel: 'write',
		description: 'Partially Update Gates.',
	},
	'gates.versions.list': {
		riskLevel: 'read',
		description: 'List Gate Versions (GET /console/v1/gates/{id}/versions).',
	},
	'holdouts.create': {
		riskLevel: 'write',
		description: 'Create holdout (POST /console/v1/holdouts).',
	},
	'holdouts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete holdout by id.',
	},
	'holdouts.get': {
		riskLevel: 'read',
		description: 'Get holdout by id (GET /console/v1/holdouts/{id}).',
	},
	'holdouts.list': {
		riskLevel: 'read',
		description: 'List Holdouts (GET /console/v1/holdouts).',
	},
	'holdouts.overrides.create': {
		riskLevel: 'write',
		description: 'Update Holdout Overrides.',
	},
	'holdouts.overrides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Holdout Overrides.',
	},
	'holdouts.overrides.get': {
		riskLevel: 'read',
		description: 'Read Holdout Overrides.',
	},
	'holdouts.overrides.update': {
		riskLevel: 'write',
		description: 'Add Holdout Overrides.',
	},
	'holdouts.pulseResults.get': {
		riskLevel: 'read',
		description: 'Retrieve Pulse Results.',
	},
	'holdouts.replace': {
		riskLevel: 'write',
		description: 'Update holdout by id.',
	},
	'holdouts.team.replace': {
		riskLevel: 'write',
		description: 'Update Holdout Team (PUT /console/v1/holdouts/{id}/team).',
	},
	'holdouts.update': {
		riskLevel: 'write',
		description: 'Partially update holdout by id.',
	},
	'ingestion.backfill.create': {
		riskLevel: 'write',
		description: 'Backfill Ingestion (POST /console/v1/ingestion/backfill).',
	},
	'ingestion.connectionDatabricks.create': {
		riskLevel: 'write',
		description: 'Create Ingestion Databricks.',
	},
	'ingestion.create': {
		riskLevel: 'write',
		description: 'Create Ingestion Source.',
	},
	'ingestion.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Ingestion Source.',
	},
	'ingestion.eventsCount.get': {
		riskLevel: 'read',
		description: 'Get Ingestion Event Count.',
	},
	'ingestion.eventsDelta.get': {
		riskLevel: 'read',
		description: 'Get Ingestion Event Delta Ledger.',
	},
	'ingestion.getStatus': {
		riskLevel: 'read',
		description: 'List Ingestions Status.',
	},
	'ingestion.list': {
		riskLevel: 'read',
		description: 'Read Ingestion (GET /console/v1/ingestion).',
	},
	'ingestion.runs.get': {
		riskLevel: 'read',
		description: 'Read Ingestion Run (GET /console/v1/ingestion/runs/{id}).',
	},
	'ingestion.runs.list': {
		riskLevel: 'read',
		description: 'List Ingestion Runs (GET /console/v1/ingestion/runs).',
	},
	'ingestion.schedule.create': {
		riskLevel: 'write',
		description: 'Update Ingestion Schedule.',
	},
	'ingestion.schedule.get': {
		riskLevel: 'read',
		description: 'Read Ingestion Schedule.',
	},
	'ingestion.update': {
		riskLevel: 'write',
		description: 'Update Ingestion Source.',
	},
	'keys.create': {
		riskLevel: 'write',
		description: 'Create Key (POST /console/v1/keys).',
	},
	'keys.deactivate': {
		riskLevel: 'write',
		description: 'Deactivate Key (PATCH /console/v1/keys/{id}/deactivate).',
	},
	'keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Key (DELETE /console/v1/keys/{id}).',
	},
	'keys.get': {
		riskLevel: 'read',
		description: 'Read Key (GET /console/v1/keys/{id}).',
	},
	'keys.list': {
		riskLevel: 'read',
		description: 'List Keys (GET /console/v1/keys).',
	},
	'keys.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate Key (PATCH /console/v1/keys/{id}/rotate).',
	},
	'keys.update': {
		riskLevel: 'write',
		description: 'Update Key (PATCH /console/v1/keys/{id}).',
	},
	'layers.create': {
		riskLevel: 'write',
		description: 'Create a Layer (POST /console/v1/layers).',
	},
	'layers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a layer (DELETE /console/v1/layers/{id}).',
	},
	'layers.experiments.list': {
		riskLevel: 'read',
		description: 'Lineage: List Experiment related to Layer.',
	},
	'layers.get': {
		riskLevel: 'read',
		description: 'Get one layer (GET /console/v1/layers/{id}).',
	},
	'layers.list': {
		riskLevel: 'read',
		description: 'Get Layers (GET /console/v1/layers).',
	},
	'layers.overrides.create': {
		riskLevel: 'write',
		description: 'Update Layer Overrides.',
	},
	'layers.overrides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Layer Overrides.',
	},
	'layers.overrides.get': {
		riskLevel: 'read',
		description: 'Get Layer Overrides (GET /console/v1/layers/{id}/overrides).',
	},
	'layers.overrides.update': {
		riskLevel: 'write',
		description:
			'Add Layer Overrides (PATCH /console/v1/layers/{id}/overrides).',
	},
	'layers.overridesConditional.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Single Layer Override.',
	},
	'layers.overridesUserID.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Single Layer User ID Override.',
	},
	'layers.replace': {
		riskLevel: 'write',
		description: 'Update a layer (POST /console/v1/layers/{id}).',
	},
	'layers.team.replace': {
		riskLevel: 'write',
		description: 'Update Layer Team (PUT /console/v1/layers/{id}/team).',
	},
	'layers.update': {
		riskLevel: 'write',
		description: 'Partially update a layer.',
	},
	'logs.list': {
		riskLevel: 'read',
		description: 'List recent events for the Logs Explorer.',
	},
	'metrics.cancelArchive.replace': {
		riskLevel: 'write',
		description: 'Cancel archive a metric.',
	},
	'metrics.create': {
		riskLevel: 'write',
		description: 'Create Metric (POST /console/v1/metrics).',
	},
	'metrics.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a metric (DELETE /console/v1/metrics/{id}).',
	},
	'metrics.experiments.list': {
		riskLevel: 'read',
		description: 'Lineage: List experiments related to Metric.',
	},
	'metrics.get': {
		riskLevel: 'read',
		description: 'Read Metric Definition.',
	},
	'metrics.getByNameAndType': {
		riskLevel: 'read',
		description: 'Read Metric Definition by Name.',
	},
	'metrics.list.list': {
		riskLevel: 'read',
		description: 'List all Metrics (GET /console/v1/metrics/list).',
	},
	'metrics.listIncluded': {
		riskLevel: 'read',
		description: 'Read Single Metric Value.',
	},
	'metrics.metricSource.create': {
		riskLevel: 'write',
		description: 'Create Metric Source.',
	},
	'metrics.metricSource.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Metric Source.',
	},
	'metrics.metricSource.get': {
		riskLevel: 'read',
		description:
			'Read Metric Source (GET /console/v1/metrics/metric_source/{name}).',
	},
	'metrics.metricSource.replace': {
		riskLevel: 'write',
		description: 'Update Metric Source.',
	},
	'metrics.metricSourceList.list': {
		riskLevel: 'read',
		description:
			'List metric source (GET /console/v1/metrics/metric_source/list).',
	},
	'metrics.metricSourceMetrics.list': {
		riskLevel: 'read',
		description: 'Read Metric Source Metrics.',
	},
	'metrics.reload.create': {
		riskLevel: 'write',
		description: 'Reload metric data (POST /console/v1/metrics/{id}/reload).',
	},
	'metrics.replace': {
		riskLevel: 'write',
		description: 'Update a metric (POST /console/v1/metrics/{id}).',
	},
	'metrics.scheduleArchive.replace': {
		riskLevel: 'write',
		description: 'Schedule a metric archive.',
	},
	'metrics.sql.get': {
		riskLevel: 'read',
		description: 'Get SQL for a metric.',
	},
	'metrics.unarchive.replace': {
		riskLevel: 'write',
		description: 'Unarchive a metric (PUT /console/v1/metrics/{id}/unarchive).',
	},
	'metrics.values.list': {
		riskLevel: 'read',
		description: 'List All Metric Values.',
	},
	'overrides.list': {
		riskLevel: 'read',
		description: 'Audit Overrides (GET /console/v1/overrides).',
	},
	'paramStores.create': {
		riskLevel: 'write',
		description: 'Create Param Store (POST /console/v1/param_stores).',
	},
	'paramStores.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Param Store (DELETE /console/v1/param_stores/{name}).',
	},
	'paramStores.get': {
		riskLevel: 'read',
		description: 'Get Param Store (GET /console/v1/param_stores/{name}).',
	},
	'paramStores.list': {
		riskLevel: 'read',
		description: 'List Param Stores (GET /console/v1/param_stores).',
	},
	'paramStores.replace': {
		riskLevel: 'write',
		description: 'Update Param Store (POST /console/v1/param_stores/{name}).',
	},
	'paramStores.team.replace': {
		riskLevel: 'write',
		description: 'Update Parameter Store Team.',
	},
	'project.list': {
		riskLevel: 'read',
		description: 'Get Project Info (GET /console/v1/project).',
	},
	'project.usageBillingReport.get': {
		riskLevel: 'read',
		description: 'Get Report in CSV format.',
	},
	'prompts.create': {
		riskLevel: 'write',
		description: 'Create Prompt (POST /console/v1/prompts).',
	},
	'prompts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Prompt (DELETE /console/v1/prompts/{id}).',
	},
	'prompts.evalSettings.get': {
		riskLevel: 'read',
		description: 'Get Prompt Eval Settings.',
	},
	'prompts.evalSettings.update': {
		riskLevel: 'write',
		description: 'Update Prompt Eval Settings.',
	},
	'prompts.get': {
		riskLevel: 'read',
		description: 'Get Prompt (GET /console/v1/prompts/{id}).',
	},
	'prompts.list': {
		riskLevel: 'read',
		description: 'List Prompts (GET /console/v1/prompts).',
	},
	'prompts.update': {
		riskLevel: 'write',
		description: 'Update Prompt (partial).',
	},
	'prompts.versions.create': {
		riskLevel: 'write',
		description: 'Create Prompt Version.',
	},
	'prompts.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Prompt Version.',
	},
	'prompts.versions.get': {
		riskLevel: 'read',
		description:
			'Get Prompt Version (GET /console/v1/prompts/{id}/versions/{versionId}).',
	},
	'prompts.versions.list': {
		riskLevel: 'read',
		description: 'List Prompt Versions.',
	},
	'prompts.versions.update': {
		riskLevel: 'write',
		description: 'Update Prompt Version (partial).',
	},
	'prompts.versionsEvalRuns.get': {
		riskLevel: 'read',
		description: 'Get Prompt Version Eval Run.',
	},
	'prompts.versionsEvalRuns.list': {
		riskLevel: 'read',
		description: 'List Prompt Version Eval Runs.',
	},
	'prompts.versionsEvalRunsResults.list': {
		riskLevel: 'read',
		description: 'List Prompt Version Eval Run Results.',
	},
	'prompts.versionsStartEvals.create': {
		riskLevel: 'destructive',
		description: 'Start Prompt Version Evaluation Job.',
	},
	'prompts.versionsStopEvals.create': {
		riskLevel: 'write',
		description: 'Stop Prompt Version Evaluation Job.',
	},
	'releasePipelineTriggers.abort.replace': {
		riskLevel: 'write',
		description: 'Abort Pipeline Trigger.',
	},
	'releasePipelineTriggers.approve.replace': {
		riskLevel: 'write',
		description: 'Approve Pipeline Trigger Phase.',
	},
	'releasePipelineTriggers.get': {
		riskLevel: 'read',
		description: 'Get Pipeline Trigger.',
	},
	'releasePipelineTriggers.list': {
		riskLevel: 'read',
		description: 'List Pipeline Triggers.',
	},
	'releasePipelineTriggers.pause.replace': {
		riskLevel: 'write',
		description: 'Pause Pipeline Trigger.',
	},
	'releasePipelineTriggers.rollout.replace': {
		riskLevel: 'write',
		description: 'Fully Roll Out Pipeline Trigger.',
	},
	'releasePipelineTriggers.skip.replace': {
		riskLevel: 'write',
		description: 'Skip to Pipeline Trigger Phase.',
	},
	'releasePipelineTriggers.unpause.replace': {
		riskLevel: 'write',
		description: 'Unpause Pipeline Trigger.',
	},
	'releasePipelines.create': {
		riskLevel: 'write',
		description: 'Create Pipeline (POST /console/v1/release_pipelines).',
	},
	'releasePipelines.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Pipeline (DELETE /console/v1/release_pipelines/{id}).',
	},
	'releasePipelines.get': {
		riskLevel: 'read',
		description: 'Get Pipeline (GET /console/v1/release_pipelines/{id}).',
	},
	'releasePipelines.list': {
		riskLevel: 'read',
		description: 'List Pipelines (GET /console/v1/release_pipelines).',
	},
	'releasePipelines.replace': {
		riskLevel: 'write',
		description: 'Update Pipeline (POST /console/v1/release_pipelines/{id}).',
	},
	'reloadSchedules.list': {
		riskLevel: 'read',
		description: 'List Reload Schedules.',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'Get Reports (GET /console/v1/reports).',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create Role (POST /console/v1/roles).',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Role (DELETE /console/v1/roles/{id}).',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Get Role (GET /console/v1/roles/{id}).',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'List Roles (GET /console/v1/roles).',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Update Role (PATCH /console/v1/roles/{id}).',
	},
	'segments.addIds.update': {
		riskLevel: 'write',
		description: 'Add IDs to User Store ID List.',
	},
	'segments.archive.replace': {
		riskLevel: 'write',
		description: 'Archive Segment (PUT /console/v1/segments/{id}/archive).',
	},
	'segments.conditional.create': {
		riskLevel: 'write',
		description: 'Update Segment Rules.',
	},
	'segments.create': {
		riskLevel: 'write',
		description: 'Create Segment (POST /console/v1/segments).',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Segment (DELETE /console/v1/segments/{id}).',
	},
	'segments.get': {
		riskLevel: 'read',
		description: 'Get Segment (GET /console/v1/segments/{id}).',
	},
	'segments.idList.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove IDs from Segment.',
	},
	'segments.idList.list': {
		riskLevel: 'read',
		description: 'Get IDs in a Segment.',
	},
	'segments.idList.reset': {
		riskLevel: 'destructive',
		description: 'Reset ID List Segment.',
	},
	'segments.idList.update': {
		riskLevel: 'write',
		description:
			'Add IDs to Segment (PATCH /console/v1/segments/{id}/id_list).',
	},
	'segments.idListOperations.get': {
		riskLevel: 'read',
		description: 'Get ID-list mutation status.',
	},
	'segments.idlistMetadata.get': {
		riskLevel: 'read',
		description: 'Get ID List Metadata.',
	},
	'segments.list': {
		riskLevel: 'read',
		description: 'List Segments (GET /console/v1/segments).',
	},
	'segments.removeIds.update': {
		riskLevel: 'write',
		description: 'Remove IDs from User Store ID List.',
	},
	'segments.reviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel Segment Review.',
	},
	'segments.reviewsCommit.replace': {
		riskLevel: 'destructive',
		description: 'Commit Segment Review.',
	},
	'segments.team.replace': {
		riskLevel: 'write',
		description: 'Update Segment Team (PUT /console/v1/segments/{id}/team).',
	},
	'settings.project.create': {
		riskLevel: 'write',
		description: 'Update Project Settings.',
	},
	'settings.project.get': {
		riskLevel: 'read',
		description: 'Get Project Settings.',
	},
	'settings.reviews.create': {
		riskLevel: 'write',
		description: 'Update Reviews Settings.',
	},
	'settings.reviews.get': {
		riskLevel: 'read',
		description: 'Get Reviews Settings.',
	},
	'settings.roles.create': {
		riskLevel: 'write',
		description: 'Update Roles Settings.',
	},
	'settings.roles.get': {
		riskLevel: 'read',
		description: 'Get Roles Settings (GET /console/v1/settings/roles).',
	},
	'settings.teams.create': {
		riskLevel: 'write',
		description: 'Update Teams Settings.',
	},
	'settings.teams.get': {
		riskLevel: 'read',
		description: 'Get Teams Settings (GET /console/v1/settings/teams).',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create Tag (POST /console/v1/tags).',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tag (DELETE /console/v1/tags/{id}).',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Read Tag (GET /console/v1/tags/{id}).',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List Tags (GET /console/v1/tags).',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update Tag (PATCH /console/v1/tags/{id}).',
	},
	'targetApp.create': {
		riskLevel: 'write',
		description: 'Create Target App (POST /console/v1/target_app).',
	},
	'targetApp.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Target App (DELETE /console/v1/target_app/{id}).',
	},
	'targetApp.get': {
		riskLevel: 'read',
		description: 'Read Target App (GET /console/v1/target_app/{id}).',
	},
	'targetApp.list': {
		riskLevel: 'read',
		description: 'List Target Apps (GET /console/v1/target_app).',
	},
	'targetApp.update': {
		riskLevel: 'write',
		description: 'Update Target App (PATCH /console/v1/target_app/{id}).',
	},
	'targetApp.updateMany': {
		riskLevel: 'write',
		description: 'Bulk Assign Target Apps.',
	},
	'unitIdTypes.create': {
		riskLevel: 'write',
		description: 'Create Unit ID Type (POST /console/v1/unit_id_types).',
	},
	'unitIdTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Unit ID Type (DELETE /console/v1/unit_id_types/{id}).',
	},
	'unitIdTypes.get': {
		riskLevel: 'read',
		description: 'Get Unit ID Type (GET /console/v1/unit_id_types/{id}).',
	},
	'unitIdTypes.list': {
		riskLevel: 'read',
		description: 'List Unit ID Types (GET /console/v1/unit_id_types).',
	},
	'unitIdTypes.update': {
		riskLevel: 'write',
		description: 'Update Unit ID Type (PATCH /console/v1/unit_id_types/{id}).',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Update user (POST /console/v1/users/{email}).',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get user by email (GET /console/v1/users/{email}).',
	},
	'users.id.get': {
		riskLevel: 'read',
		description: 'Get user by ID (GET /console/v1/users/id/{id}).',
	},
	'users.invite.create': {
		riskLevel: 'destructive',
		description: 'Invite users (POST /console/v1/users/invite).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users (GET /console/v1/users).',
	},
	'users.teams.create': {
		riskLevel: 'write',
		description: 'Create Team (POST /console/v1/users/teams).',
	},
	'users.teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Team (DELETE /console/v1/users/teams/{id}).',
	},
	'users.teams.get': {
		riskLevel: 'read',
		description: 'Get Team (GET /console/v1/users/teams/{id}).',
	},
	'users.teams.list': {
		riskLevel: 'read',
		description: 'List Teams (GET /console/v1/users/teams).',
	},
	'users.teams.update': {
		riskLevel: 'write',
		description: 'Update team (PATCH /console/v1/users/teams/{id}).',
	},
	'whConnections.update': {
		riskLevel: 'write',
		description: 'Update Warehouse Connection Parameters.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof statsigEndpointsNested>;
