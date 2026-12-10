// Generated with endpoints/operation-types.ts from DevCycle's OpenAPI spec:
// one entry per operation in devcycle-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { devcycleSchemaEntry } from './openapi-schema';
import { createDevCycleOperation as op } from './operations';

export const devcycleEndpointsNested = {
	audiences: {
		create: op('audiences.create'),
		delete: op('audiences.delete'),
		get: op('audiences.get'),
		getUsage: op('audiences.getUsage'),
		list: op('audiences.list'),
		patchFilters: op('audiences.patchFilters'),
		update: op('audiences.update'),
	},
	changeRequests: {
		apply: op('changeRequests.apply'),
		cancel: op('changeRequests.cancel'),
		create: op('changeRequests.create'),
		get: op('changeRequests.get'),
		getLatest: op('changeRequests.getLatest'),
		list: op('changeRequests.list'),
		listPending: op('changeRequests.listPending'),
		review: op('changeRequests.review'),
		submit: op('changeRequests.submit'),
	},
	customProperties: {
		create: op('customProperties.create'),
		delete: op('customProperties.delete'),
		get: op('customProperties.get'),
		list: op('customProperties.list'),
		update: op('customProperties.update'),
	},
	dynatrace: {
		deleteEnvironment: op('dynatrace.deleteEnvironment'),
		get: op('dynatrace.get'),
		upsert: op('dynatrace.upsert'),
	},
	environments: {
		create: op('environments.create'),
		delete: op('environments.delete'),
		get: op('environments.get'),
		list: op('environments.list'),
		sdkKeys: {
			generate: op('environments.sdkKeys.generate'),
			invalidate: op('environments.sdkKeys.invalidate'),
		},
		update: op('environments.update'),
	},
	evaluations: {
		featureTotals: op('evaluations.featureTotals'),
		projectTotals: op('evaluations.projectTotals'),
		projectUniqueUsers: op('evaluations.projectUniqueUsers'),
	},
	featureConfigurations: {
		list: op('featureConfigurations.list'),
		update: op('featureConfigurations.update'),
	},
	features: {
		auditLog: {
			list: op('features.auditLog.list'),
		},
		create: op('features.create'),
		createMultiple: op('features.createMultiple'),
		delete: op('features.delete'),
		get: op('features.get'),
		getStaleness: op('features.getStaleness'),
		getStaticConfiguration: op('features.getStaticConfiguration'),
		jiraIssues: {
			link: op('features.jiraIssues.link'),
			list: op('features.jiraIssues.list'),
			unlink: op('features.jiraIssues.unlink'),
		},
		list: op('features.list'),
		staleness: {
			list: op('features.staleness.list'),
		},
		update: op('features.update'),
		updateStaleness: op('features.updateStaleness'),
		updateStaticConfiguration: op('features.updateStaticConfiguration'),
		updateStatus: op('features.updateStatus'),
		updateSummary: op('features.updateSummary'),
	},
	jira: {
		organizationConnection: {
			delete: op('jira.organizationConnection.delete'),
		},
		projectConnection: {
			delete: op('jira.projectConnection.delete'),
		},
	},
	metricAssociations: {
		create: op('metricAssociations.create'),
		delete: op('metricAssociations.delete'),
		list: op('metricAssociations.list'),
	},
	metrics: {
		create: op('metrics.create'),
		delete: op('metrics.delete'),
		get: op('metrics.get'),
		getResults: op('metrics.getResults'),
		list: op('metrics.list'),
		testResults: op('metrics.testResults'),
		update: op('metrics.update'),
	},
	overrides: {
		listForFeature: op('overrides.listForFeature'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		protectedSettings: {
			update: op('projects.protectedSettings.update'),
		},
		settings: {
			update: op('projects.settings.update'),
		},
		update: op('projects.update'),
	},
	variables: {
		create: op('variables.create'),
		delete: op('variables.delete'),
		get: op('variables.get'),
		list: op('variables.list'),
		update: op('variables.update'),
		updateStatus: op('variables.updateStatus'),
	},
	variations: {
		create: op('variations.create'),
		get: op('variations.get'),
		list: op('variations.list'),
		update: op('variations.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const devcycleEndpointSchemas = {
	'audiences.create': devcycleSchemaEntry('audiences.create'),
	'audiences.delete': devcycleSchemaEntry('audiences.delete'),
	'audiences.get': devcycleSchemaEntry('audiences.get'),
	'audiences.getUsage': devcycleSchemaEntry('audiences.getUsage'),
	'audiences.list': devcycleSchemaEntry('audiences.list'),
	'audiences.patchFilters': devcycleSchemaEntry('audiences.patchFilters'),
	'audiences.update': devcycleSchemaEntry('audiences.update'),
	'changeRequests.apply': devcycleSchemaEntry('changeRequests.apply'),
	'changeRequests.cancel': devcycleSchemaEntry('changeRequests.cancel'),
	'changeRequests.create': devcycleSchemaEntry('changeRequests.create'),
	'changeRequests.get': devcycleSchemaEntry('changeRequests.get'),
	'changeRequests.getLatest': devcycleSchemaEntry('changeRequests.getLatest'),
	'changeRequests.list': devcycleSchemaEntry('changeRequests.list'),
	'changeRequests.listPending': devcycleSchemaEntry(
		'changeRequests.listPending',
	),
	'changeRequests.review': devcycleSchemaEntry('changeRequests.review'),
	'changeRequests.submit': devcycleSchemaEntry('changeRequests.submit'),
	'customProperties.create': devcycleSchemaEntry('customProperties.create'),
	'customProperties.delete': devcycleSchemaEntry('customProperties.delete'),
	'customProperties.get': devcycleSchemaEntry('customProperties.get'),
	'customProperties.list': devcycleSchemaEntry('customProperties.list'),
	'customProperties.update': devcycleSchemaEntry('customProperties.update'),
	'dynatrace.deleteEnvironment': devcycleSchemaEntry(
		'dynatrace.deleteEnvironment',
	),
	'dynatrace.get': devcycleSchemaEntry('dynatrace.get'),
	'dynatrace.upsert': devcycleSchemaEntry('dynatrace.upsert'),
	'environments.create': devcycleSchemaEntry('environments.create'),
	'environments.delete': devcycleSchemaEntry('environments.delete'),
	'environments.get': devcycleSchemaEntry('environments.get'),
	'environments.list': devcycleSchemaEntry('environments.list'),
	'environments.sdkKeys.generate': devcycleSchemaEntry(
		'environments.sdkKeys.generate',
	),
	'environments.sdkKeys.invalidate': devcycleSchemaEntry(
		'environments.sdkKeys.invalidate',
	),
	'environments.update': devcycleSchemaEntry('environments.update'),
	'evaluations.featureTotals': devcycleSchemaEntry('evaluations.featureTotals'),
	'evaluations.projectTotals': devcycleSchemaEntry('evaluations.projectTotals'),
	'evaluations.projectUniqueUsers': devcycleSchemaEntry(
		'evaluations.projectUniqueUsers',
	),
	'featureConfigurations.list': devcycleSchemaEntry(
		'featureConfigurations.list',
	),
	'featureConfigurations.update': devcycleSchemaEntry(
		'featureConfigurations.update',
	),
	'features.auditLog.list': devcycleSchemaEntry('features.auditLog.list'),
	'features.create': devcycleSchemaEntry('features.create'),
	'features.createMultiple': devcycleSchemaEntry('features.createMultiple'),
	'features.delete': devcycleSchemaEntry('features.delete'),
	'features.get': devcycleSchemaEntry('features.get'),
	'features.getStaleness': devcycleSchemaEntry('features.getStaleness'),
	'features.getStaticConfiguration': devcycleSchemaEntry(
		'features.getStaticConfiguration',
	),
	'features.jiraIssues.link': devcycleSchemaEntry('features.jiraIssues.link'),
	'features.jiraIssues.list': devcycleSchemaEntry('features.jiraIssues.list'),
	'features.jiraIssues.unlink': devcycleSchemaEntry(
		'features.jiraIssues.unlink',
	),
	'features.list': devcycleSchemaEntry('features.list'),
	'features.staleness.list': devcycleSchemaEntry('features.staleness.list'),
	'features.update': devcycleSchemaEntry('features.update'),
	'features.updateStaleness': devcycleSchemaEntry('features.updateStaleness'),
	'features.updateStaticConfiguration': devcycleSchemaEntry(
		'features.updateStaticConfiguration',
	),
	'features.updateStatus': devcycleSchemaEntry('features.updateStatus'),
	'features.updateSummary': devcycleSchemaEntry('features.updateSummary'),
	'jira.organizationConnection.delete': devcycleSchemaEntry(
		'jira.organizationConnection.delete',
	),
	'jira.projectConnection.delete': devcycleSchemaEntry(
		'jira.projectConnection.delete',
	),
	'metricAssociations.create': devcycleSchemaEntry('metricAssociations.create'),
	'metricAssociations.delete': devcycleSchemaEntry('metricAssociations.delete'),
	'metricAssociations.list': devcycleSchemaEntry('metricAssociations.list'),
	'metrics.create': devcycleSchemaEntry('metrics.create'),
	'metrics.delete': devcycleSchemaEntry('metrics.delete'),
	'metrics.get': devcycleSchemaEntry('metrics.get'),
	'metrics.getResults': devcycleSchemaEntry('metrics.getResults'),
	'metrics.list': devcycleSchemaEntry('metrics.list'),
	'metrics.testResults': devcycleSchemaEntry('metrics.testResults'),
	'metrics.update': devcycleSchemaEntry('metrics.update'),
	'overrides.listForFeature': devcycleSchemaEntry('overrides.listForFeature'),
	'projects.create': devcycleSchemaEntry('projects.create'),
	'projects.delete': devcycleSchemaEntry('projects.delete'),
	'projects.get': devcycleSchemaEntry('projects.get'),
	'projects.list': devcycleSchemaEntry('projects.list'),
	'projects.protectedSettings.update': devcycleSchemaEntry(
		'projects.protectedSettings.update',
	),
	'projects.settings.update': devcycleSchemaEntry('projects.settings.update'),
	'projects.update': devcycleSchemaEntry('projects.update'),
	'variables.create': devcycleSchemaEntry('variables.create'),
	'variables.delete': devcycleSchemaEntry('variables.delete'),
	'variables.get': devcycleSchemaEntry('variables.get'),
	'variables.list': devcycleSchemaEntry('variables.list'),
	'variables.update': devcycleSchemaEntry('variables.update'),
	'variables.updateStatus': devcycleSchemaEntry('variables.updateStatus'),
	'variations.create': devcycleSchemaEntry('variations.create'),
	'variations.get': devcycleSchemaEntry('variations.get'),
	'variations.list': devcycleSchemaEntry('variations.list'),
	'variations.update': devcycleSchemaEntry('variations.update'),
	'webhooks.create': devcycleSchemaEntry('webhooks.create'),
	'webhooks.delete': devcycleSchemaEntry('webhooks.delete'),
	'webhooks.get': devcycleSchemaEntry('webhooks.get'),
	'webhooks.list': devcycleSchemaEntry('webhooks.list'),
	'webhooks.update': devcycleSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof devcycleEndpointsNested>;

export const devcycleEndpointMeta = {
	'audiences.create': {
		riskLevel: 'write',
		description:
			'Creates a reusable audience in a project: a set of filters on user properties (user ID, email, country, platform, app version, custom properties, other audiences) that feature targeting rules can reference. Returns the audience.',
	},
	'audiences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a reusable audience by key or ID. An audience still used by a feature or another audience cannot be deleted (412).',
	},
	'audiences.get': {
		riskLevel: 'read',
		description:
			'Returns a reusable audience by key or ID, with its filters and tags.',
	},
	'audiences.getUsage': {
		riskLevel: 'read',
		description:
			'Lists the features (with the environments and targeting rules) and other audiences that directly use an audience.',
	},
	'audiences.list': {
		riskLevel: 'read',
		description:
			"Lists a project's reusable audiences with their filters. includeUsage adds the features and audiences that use each one. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'audiences.patchFilters': {
		riskLevel: 'destructive',
		description:
			'Beta. Adds or removes values in one filter of an audience (instructions: op addFilterValues or removeFilterValues; action.filterIndex is the filter\'s position as a string, "0" for the first, and action.values a list of values), without resending the whole filter tree. Features that target the audience serve by the new filters at once.',
	},
	'audiences.update': {
		riskLevel: 'destructive',
		description:
			"Updates an audience's name, description, filters or tags by key or ID (key), and renames it with newKey. To rename, pass the audience's ID as key: by key, DevCycle answers 404 to a rename and changes nothing (live 2026-12-08). Features that target the audience serve by the new filters at once.",
	},
	'changeRequests.apply': {
		riskLevel: 'destructive',
		description:
			'Applies an approved change request to the feature (action applied, with a description). SDKs serve the change at once. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.',
	},
	'changeRequests.cancel': {
		riskLevel: 'write',
		description:
			'Cancels a pending change request; nothing is applied. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.',
	},
	'changeRequests.create': {
		riskLevel: 'write',
		description:
			'Drafts a change request for a feature under the approval workflow: the PATCH (method) to a feature route (path) and its body, applied only once approved. Returns the draft; changeRequests.submit sends it for review. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.',
	},
	'changeRequests.get': {
		riskLevel: 'read',
		description:
			'Returns a feature change request by ID: its proposed change, status, reviewers, reviews and history. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.',
	},
	'changeRequests.getLatest': {
		riskLevel: 'read',
		description:
			"Returns a feature's latest pending change request. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.",
	},
	'changeRequests.list': {
		riskLevel: 'read',
		description:
			"Lists a project's feature change requests (the approval workflow), filtered by search, status (draft, pending, approved, applied, rejected or cancelled), creator or reviewer. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'changeRequests.listPending': {
		riskLevel: 'read',
		description:
			"Lists a feature's pending change requests. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.",
	},
	'changeRequests.review': {
		riskLevel: 'destructive',
		description:
			'Approves or rejects a pending change request with a comment (action approved or rejected). With apply set, an approval also applies the change, so SDKs serve it at once. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.',
	},
	'changeRequests.submit': {
		riskLevel: 'destructive',
		description:
			'Submits a draft change request for review with a description and the reviewers (user IDs). DevCycle notifies the reviewers. Needs Approval Workflows (a DevCycle Enterprise feature) turned on for the project; otherwise DevCycle answers 405 Method Not Allowed.',
	},
	'customProperties.create': {
		riskLevel: 'write',
		description:
			'Creates a custom property (a user attribute targeting rules can filter on): display name, key, the propertyKey SDKs send it under, type (String, Boolean or Number) and an optional schema of allowed values. Returns it.',
	},
	'customProperties.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a custom property by key or ID.',
	},
	'customProperties.get': {
		riskLevel: 'read',
		description:
			'Returns a custom property by key or ID: its propertyKey, type and schema of allowed values.',
	},
	'customProperties.list': {
		riskLevel: 'read',
		description:
			"Lists a project's custom properties, filtered by search or type. includeUsage adds whether each one is used. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'customProperties.update': {
		riskLevel: 'write',
		description:
			"Updates a custom property's name, propertyKey, type or schema by key or ID (key), and renames it with newKey.",
	},
	'dynatrace.deleteEnvironment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disconnects one Dynatrace environment from the organization.',
	},
	'dynatrace.get': {
		riskLevel: 'destructive',
		description:
			"Returns the organization's Dynatrace integration: each connected Dynatrace environment with its URL, access token (a secret) and projects.",
	},
	'dynatrace.upsert': {
		riskLevel: 'destructive',
		description:
			'Connects a Dynatrace environment to the organization, or updates it: the Dynatrace environment ID, its URL and an access token (a secret). DevCycle then sends feature change events to Dynatrace.',
	},
	'environments.create': {
		riskLevel: 'destructive',
		description:
			'Creates an environment in a project (type development, staging, production or disaster_recovery; the key must be unique in the project) and returns it with its new SDK keys. DevCycle generates client, mobile and server SDK keys at once; server keys are secrets. With permissions enabled, protected environment types need Publisher permission.',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an environment by key or ID. Its SDK keys stop working and SDKs using them stop getting flags. A project's last environment cannot be deleted (405).",
	},
	'environments.get': {
		riskLevel: 'destructive',
		description:
			'Returns an environment by key or ID with its client, mobile and server SDK keys. Server SDK keys are secrets; credentials without access to protected environments get the keys filtered out.',
	},
	'environments.list': {
		riskLevel: 'destructive',
		description:
			"Lists a project's environments with their client, mobile and server SDK keys. Server SDK keys are secrets. Credentials without access to protected environments get those environments' keys filtered out. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'environments.sdkKeys.generate': {
		riskLevel: 'destructive',
		description:
			"Generates new SDK keys for an environment, for the SDK types set to true (client, server, mobile), and returns the environment with all its keys (server keys are secrets). Existing keys keep working: this is DevCycle's way to rotate keys before invalidating the old ones. Protected environments need Publisher permission.",
	},
	'environments.sdkKeys.invalidate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Invalidates one SDK key of an environment. Every SDK using it stops getting flags at once. The environment's last key of a type cannot be removed (405).",
	},
	'environments.update': {
		riskLevel: 'destructive',
		description:
			"Updates an environment's name, description, color, type or settings by key or ID (key), renames it with newKey, and returns it with its SDK keys (server keys are secrets). Changing a protected environment's type needs Publisher permission.",
	},
	'evaluations.featureTotals': {
		riskLevel: 'read',
		description:
			"Returns how many times a feature's variables were evaluated, per period (hour, day or month), between startDate and endDate, filterable by environment, variable, platform and SDK type (client, server, mobile, api).",
	},
	'evaluations.projectTotals': {
		riskLevel: 'read',
		description:
			"Returns how many times the project's variables were evaluated, per period (hour, day or month), between startDate and endDate, filterable by environment and SDK type.",
	},
	'evaluations.projectUniqueUsers': {
		riskLevel: 'read',
		description:
			"Returns how many unique users evaluated the project's variables, per period (hour, day or month), between startDate and endDate, filterable by environment and SDK type.",
	},
	'featureConfigurations.list': {
		riskLevel: 'read',
		description:
			"Lists a feature's configuration in each environment (or one, with environment): its status (active or inactive) and its targeting rules (audience, rollout, variation distribution).",
	},
	'featureConfigurations.update': {
		riskLevel: 'destructive',
		description:
			"Updates a feature's configuration in one environment (environment is required): its status (active or inactive) and targeting rules (audience filters, rollout, variation distribution). SDKs serve the change at once.",
	},
	'features.auditLog.list': {
		riskLevel: 'read',
		description:
			"Lists a feature's audit log: who changed what and when, filterable by environment, user (a0_user) and date range. Audit logging is a Business plan feature. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'features.create': {
		riskLevel: 'destructive',
		description:
			'Creates a feature in a project with its variables, variations and a configuration (status and targeting rules) per environment key, and returns it. type is release, experiment, permission or ops. An environment configured as active with targets serves the feature to SDKs at once.',
	},
	'features.createMultiple': {
		riskLevel: 'destructive',
		description:
			'Creates several features in one call: features is a list of feature definitions (name and key required, as in features.create). DevCycle answers 201 even when some fail: each item of the answer is the created feature or, for a refused one, its error: name and message (ConflictException for a key already in use; ValidationError, with errors by field, for a missing or bad field). DevCycle has no v2 route for this.',
	},
	'features.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a feature by key or ID; SDKs then serve their defaults for its variables. deleteVariables also deletes the feature's variables. DevCycle has no v2 route for this.",
	},
	'features.get': {
		riskLevel: 'read',
		description:
			'Returns a feature by key or ID with its variables, variations, per-environment configurations (status and targeting rules), settings, tags and summary.',
	},
	'features.getStaleness': {
		riskLevel: 'read',
		description:
			'Returns whether a feature is stale and why (released, unused, unmodifiedShort or unmodifiedLong), with any snooze date. Stale flag detection is a Business plan feature.',
	},
	'features.getStaticConfiguration': {
		riskLevel: 'read',
		description:
			"Returns the static configuration of a completed feature: the one variation every user gets, per environment, and the feature's variables. Features that are not complete answer 412.",
	},
	'features.jiraIssues.link': {
		riskLevel: 'write',
		description:
			'Links a feature to a Jira issue by issue ID. Needs the DevCycle Jira integration connected to the project; without it DevCycle answers 500 (live 2026-12-08).',
	},
	'features.jiraIssues.list': {
		riskLevel: 'read',
		description: 'Lists the Jira issue IDs linked to a feature.',
	},
	'features.jiraIssues.unlink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlinks a Jira issue from a feature.',
	},
	'features.list': {
		riskLevel: 'read',
		description:
			"Lists a project's features, filtered by search, type, status, custom status, keys, staleness or createdBy. includeLatestUpdate adds each feature's latest change. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'features.staleness.list': {
		riskLevel: 'read',
		description:
			'Lists the stale features of a project, each with the reason DevCycle flags it (released, unused, unmodifiedShort or unmodifiedLong), whether staleness is disabled for it and any snooze date. includeSilenced also returns silenced ones. Stale flag detection is a Business plan feature. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.',
	},
	'features.update': {
		riskLevel: 'destructive',
		description:
			'Updates a feature by key or ID: name, key, description, type, tags, variables, variations, control variation, settings, SDK visibility and per-environment configurations (status and targeting rules). Changes to configurations or variations change what SDKs serve at once. With the approval workflow on, use changeRequests.create instead.',
	},
	'features.updateStaleness': {
		riskLevel: 'write',
		description:
			'Snoozes staleness for a feature until a date (snoozedUntil) or turns staleness detection off for it (disabled).',
	},
	'features.updateStaticConfiguration': {
		riskLevel: 'destructive',
		description:
			'Updates the static configuration of a completed feature (which variation each environment serves, variables, name, tags, settings). SDKs serve the change at once. Features that are not complete answer 412.',
	},
	'features.updateStatus': {
		riskLevel: 'destructive',
		description:
			"Sets a feature's status: active, complete (pass staticVariation, the variation every user then gets in every environment) or archived; _customStatus sets a custom status. Completing a feature changes what SDKs serve at once.",
	},
	'features.updateSummary': {
		riskLevel: 'write',
		description:
			"Updates a feature's summary: its maintainers (user IDs), links (URL and title) and markdown notes.",
	},
	'jira.organizationConnection.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the organization-wide Jira connection identified by the Jira integration token. Project-level Jira connections stay.',
	},
	'jira.projectConnection.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes one project-level Jira connection, identified by its Jira integration token.',
	},
	'metricAssociations.create': {
		riskLevel: 'write',
		description:
			'Attaches a metric to a feature so experiment results for the feature include it.',
	},
	'metricAssociations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Detaches a metric from a feature (both required as query values).',
	},
	'metricAssociations.list': {
		riskLevel: 'read',
		description:
			'Lists which metrics are attached to which features, filtered by metric or feature.',
	},
	'metrics.create': {
		riskLevel: 'write',
		description:
			'Creates a metric for experiments: the tracked event it counts, how (dimension: COUNT_PER_UNIQUE_USER, COUNT_PER_VARIABLE_EVALUATION, SUM_PER_UNIQUE_USER, AVERAGE_PER_UNIQUE_USER, TOTAL_AVERAGE or TOTAL_SUM) and which direction is better (optimize: increase or decrease). Returns it.',
	},
	'metrics.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a metric by key or ID.',
	},
	'metrics.get': {
		riskLevel: 'read',
		description:
			'Returns a metric by key or ID: its event, dimension and optimize direction.',
	},
	'metrics.getResults': {
		riskLevel: 'read',
		description:
			"Returns a metric's results for one feature's variations between startDate and endDate (both required), optionally for one environment. startDate must be after the feature was created (DevCycle answers 400 otherwise).",
	},
	'metrics.list': {
		riskLevel: 'read',
		description:
			"Lists a project's metrics, filtered by search or dimension. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'metrics.testResults': {
		riskLevel: 'read',
		description:
			"Computes results for an unsaved metric definition (event, dimension, optimize) against a feature's variations, with control as the baseline variation, between startDate and endDate. startDate must be after the feature was created (400 otherwise). Use it to check a metric before metrics.create.",
	},
	'metrics.update': {
		riskLevel: 'write',
		description:
			"Updates a metric's name, description, event, dimension or optimize direction by key or ID (key), and renames it with newKey.",
	},
	'overrides.listForFeature': {
		riskLevel: 'read',
		description:
			"Lists every team member's overrides for a feature, grouped by environment, with the number of distinct members. addMetadata adds names.",
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Creates a project in the organization the API credentials belong to and returns it. The key must be unique in the organization (lower-case letters, digits, "-", "_" and "."). In an organization whose roles come from an external identity provider (Enterprise), nobody can open the new project until roles are granted there.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a project by key or ID, with its features, variables, environments and audiences. SDKs using the project's keys stop getting flags. The organization's last project cannot be deleted (405).",
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Returns a project by key or ID: name, description, color and its settings (EdgeDB, opt-in, SDK type visibility, lifecycle, obfuscation, approval workflow, staleness, Dynatrace).',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Lists the projects the API credentials can view, with an optional search on name or key and a createdBy filter. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.',
	},
	'projects.protectedSettings.update': {
		riskLevel: 'destructive',
		description:
			'Updates a project\'s protected settings by key or ID: the feature approval workflow (whether changes need an approved change request, and who may bypass it) and the staleness rules. Needs Owner or admin permission. Send both objects in full (projects.get returns them). Turning staleness on needs a Business or Enterprise plan (403 "Stale Feature Notifications are available on Business and Enterprise plans only.") and approval workflows need Enterprise.',
	},
	'projects.settings.update': {
		riskLevel: 'write',
		description:
			'Updates the two project settings a Publisher may change, by project key or ID, and returns the project: the stale-feature email (settings.staleness.email: enabled, frequency, users) and the Dynatrace link (settings.dynatrace). DevCycle refuses any other setting with 400 "should not exist" (live 2026-12-08); projects.update and projects.protectedSettings.update change the rest.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			"Updates a project's name, description, color or settings by key or ID (key), renames it with newKey, and returns the project. Some settings need more than Publisher permission; protected ones go through projects.protectedSettings.update.",
	},
	'variables.create': {
		riskLevel: 'write',
		description:
			'Creates a variable (the value an SDK reads) in a project: key, type (String, Boolean, Number or JSON), optional name, description, tags, JSON validation schema and the feature it belongs to. Returns the variable.',
	},
	'variables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a variable by key or ID. A variable still attached to a feature cannot be deleted (412): remove it from the feature or archive it.',
	},
	'variables.get': {
		riskLevel: 'read',
		description:
			'Returns a variable by key or ID: type, status, feature, validation schema, tags and where it came from (API, dashboard, code usages, CLI and others).',
	},
	'variables.list': {
		riskLevel: 'read',
		description:
			"Lists a project's variables, filtered by search, feature, type or status (active or archived). Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'variables.update': {
		riskLevel: 'write',
		description:
			"Updates a variable's name, description, type, validation schema, persistence or tags by key or ID (key), and renames it with newKey.",
	},
	'variables.updateStatus': {
		riskLevel: 'write',
		description:
			"Sets a variable's status to archived or active. Only variables not attached to an active feature can be archived (412).",
	},
	'variations.create': {
		riskLevel: 'write',
		description:
			"Adds a variation to a feature: a key, a name and the value of each of the feature's variables. Returns the feature.",
	},
	'variations.get': {
		riskLevel: 'read',
		description:
			'Returns a variation of a feature by key or ID, with the variable values it serves.',
	},
	'variations.list': {
		riskLevel: 'read',
		description:
			"Lists a feature's variations with the variable values each one serves.",
	},
	'variations.update': {
		riskLevel: 'destructive',
		description:
			"Updates a variation's name or variable values by key or ID (key), renames it with newKey, and returns the feature. Users bucketed into the variation get the new values at once. A completed feature refuses variation changes (400); features.updateStaticConfiguration changes what it serves.",
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Creates an outbound webhook in a project: DevCycle POSTs a JSON payload (events, feature key, project, changes, date, user) to the URL when the chosen events happen (such as createdFeature or modifiedFeature), for every feature or one (_feature) and optionally some environments. DevCycle does not sign these requests. Returns the webhook with its URL in full.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an outbound webhook by ID and returns it; DevCycle stops calling its URL.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description:
			'Returns an outbound webhook by ID with its URL in full, events, feature and environments. A Slack incoming-webhook URL there is a secret.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description:
			"Lists a project's outbound webhooks with their URLs in full, events, feature and environments. A Slack incoming-webhook URL there is a secret. Paged with page (from 1) and perPage, sorted with sortBy and sortOrder.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Updates an outbound webhook's name, description, URL, events, output format, feature (_feature) and environments (_environments; the spec marks _feature and _environments required). Returns the webhook with its URL in full.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof devcycleEndpointsNested>;
