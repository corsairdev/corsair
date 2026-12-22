// One entry per operation in microsoftsentinel-manifest.json, generated from Sentinel's published
// API description (https://github.com/Azure/azure-rest-api-specs/tree/33a6a4ce82b40952c925ab88524e5d48235ebb7d/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights). Risk levels follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { createFileImport, downloadFileImportErrorFile } from './hand';
import { microsoftsentinelSchemaEntry } from './openapi-schema';
import { createMicrosoftSentinelOperation as op } from './operations';

export const microsoftsentinelEndpointsNested = {
	alertRuleActions: {
		createOrUpdate: op('alertRuleActions.createOrUpdate'),
		delete: op('alertRuleActions.delete'),
		get: op('alertRuleActions.get'),
		list: op('alertRuleActions.list'),
	},
	alertRuleRuns: {
		get: op('alertRuleRuns.get'),
		list: op('alertRuleRuns.list'),
	},
	alertRuleTemplates: {
		get: op('alertRuleTemplates.get'),
		list: op('alertRuleTemplates.list'),
	},
	alertRules: {
		createOrUpdate: op('alertRules.createOrUpdate'),
		delete: op('alertRules.delete'),
		get: op('alertRules.get'),
		list: op('alertRules.list'),
		triggerRun: op('alertRules.triggerRun'),
	},
	automationRules: {
		createOrUpdate: op('automationRules.createOrUpdate'),
		delete: op('automationRules.delete'),
		get: op('automationRules.get'),
		list: op('automationRules.list'),
	},
	billingStatistics: {
		get: op('billingStatistics.get'),
		list: op('billingStatistics.list'),
	},
	bookmarkRelations: {
		createOrUpdate: op('bookmarkRelations.createOrUpdate'),
		delete: op('bookmarkRelations.delete'),
		get: op('bookmarkRelations.get'),
		list: op('bookmarkRelations.list'),
	},
	bookmarks: {
		createOrUpdate: op('bookmarks.createOrUpdate'),
		delete: op('bookmarks.delete'),
		expand: op('bookmarks.expand'),
		get: op('bookmarks.get'),
		list: op('bookmarks.list'),
	},
	contentPackages: {
		get: op('contentPackages.get'),
		install: op('contentPackages.install'),
		list: op('contentPackages.list'),
		uninstall: op('contentPackages.uninstall'),
	},
	contentTemplates: {
		delete: op('contentTemplates.delete'),
		get: op('contentTemplates.get'),
		install: op('contentTemplates.install'),
		list: op('contentTemplates.list'),
	},
	dataConnectorDefinitions: {
		createOrUpdate: op('dataConnectorDefinitions.createOrUpdate'),
		delete: op('dataConnectorDefinitions.delete'),
		get: op('dataConnectorDefinitions.get'),
		list: op('dataConnectorDefinitions.list'),
	},
	dataConnectors: {
		checkRequirements: op('dataConnectors.checkRequirements'),
		connect: op('dataConnectors.connect'),
		createOrUpdate: op('dataConnectors.createOrUpdate'),
		delete: op('dataConnectors.delete'),
		disconnect: op('dataConnectors.disconnect'),
		get: op('dataConnectors.get'),
		list: op('dataConnectors.list'),
	},
	enrichment: {
		getDomainWhois: op('enrichment.getDomainWhois'),
		getIpGeodata: op('enrichment.getIpGeodata'),
	},
	entities: {
		expand: op('entities.expand'),
		get: op('entities.get'),
		getInsights: op('entities.getInsights'),
		getTimeline: op('entities.getTimeline'),
		list: op('entities.list'),
		listQueries: op('entities.listQueries'),
		runPlaybook: op('entities.runPlaybook'),
	},
	entityQueries: {
		createOrUpdate: op('entityQueries.createOrUpdate'),
		delete: op('entityQueries.delete'),
		get: op('entityQueries.get'),
		list: op('entityQueries.list'),
	},
	entityQueryTemplates: {
		get: op('entityQueryTemplates.get'),
		list: op('entityQueryTemplates.list'),
	},
	entityRelations: {
		get: op('entityRelations.get'),
		list: op('entityRelations.list'),
	},
	fileImports: {
		create: createFileImport,
		delete: op('fileImports.delete'),
		downloadErrorFile: downloadFileImportErrorFile,
		get: op('fileImports.get'),
		list: op('fileImports.list'),
	},
	huntComments: {
		createOrUpdate: op('huntComments.createOrUpdate'),
		delete: op('huntComments.delete'),
		get: op('huntComments.get'),
		list: op('huntComments.list'),
	},
	huntRelations: {
		createOrUpdate: op('huntRelations.createOrUpdate'),
		delete: op('huntRelations.delete'),
		get: op('huntRelations.get'),
		list: op('huntRelations.list'),
	},
	hunts: {
		createOrUpdate: op('hunts.createOrUpdate'),
		delete: op('hunts.delete'),
		get: op('hunts.get'),
		list: op('hunts.list'),
	},
	incidentComments: {
		createOrUpdate: op('incidentComments.createOrUpdate'),
		delete: op('incidentComments.delete'),
		get: op('incidentComments.get'),
		list: op('incidentComments.list'),
	},
	incidentRelations: {
		createOrUpdate: op('incidentRelations.createOrUpdate'),
		delete: op('incidentRelations.delete'),
		get: op('incidentRelations.get'),
		list: op('incidentRelations.list'),
	},
	incidentTasks: {
		createOrUpdate: op('incidentTasks.createOrUpdate'),
		delete: op('incidentTasks.delete'),
		get: op('incidentTasks.get'),
		list: op('incidentTasks.list'),
	},
	incidents: {
		createOrUpdate: op('incidents.createOrUpdate'),
		delete: op('incidents.delete'),
		get: op('incidents.get'),
		list: op('incidents.list'),
		listAlerts: op('incidents.listAlerts'),
		listBookmarks: op('incidents.listBookmarks'),
		listEntities: op('incidents.listEntities'),
		runPlaybook: op('incidents.runPlaybook'),
	},
	metadata: {
		create: op('metadata.create'),
		delete: op('metadata.delete'),
		get: op('metadata.get'),
		list: op('metadata.list'),
		update: op('metadata.update'),
	},
	mlAnalyticsSettings: {
		createOrUpdate: op('mlAnalyticsSettings.createOrUpdate'),
		delete: op('mlAnalyticsSettings.delete'),
		get: op('mlAnalyticsSettings.get'),
		list: op('mlAnalyticsSettings.list'),
	},
	officeConsents: {
		delete: op('officeConsents.delete'),
		get: op('officeConsents.get'),
		list: op('officeConsents.list'),
	},
	onboardingStates: {
		create: op('onboardingStates.create'),
		delete: op('onboardingStates.delete'),
		get: op('onboardingStates.get'),
		list: op('onboardingStates.list'),
	},
	operations: {
		list: op('operations.list'),
	},
	productPackages: {
		get: op('productPackages.get'),
		list: op('productPackages.list'),
	},
	productTemplates: {
		get: op('productTemplates.get'),
		list: op('productTemplates.list'),
	},
	recommendations: {
		get: op('recommendations.get'),
		list: op('recommendations.list'),
		reevaluate: op('recommendations.reevaluate'),
		update: op('recommendations.update'),
	},
	settings: {
		delete: op('settings.delete'),
		get: op('settings.get'),
		list: op('settings.list'),
		update: op('settings.update'),
	},
	sourceControls: {
		create: op('sourceControls.create'),
		delete: op('sourceControls.delete'),
		get: op('sourceControls.get'),
		list: op('sourceControls.list'),
		listRepositories: op('sourceControls.listRepositories'),
	},
	threatIndicators: {
		appendTags: op('threatIndicators.appendTags'),
		createNew: op('threatIndicators.createNew'),
		createOrUpdate: op('threatIndicators.createOrUpdate'),
		delete: op('threatIndicators.delete'),
		get: op('threatIndicators.get'),
		list: op('threatIndicators.list'),
		listMetrics: op('threatIndicators.listMetrics'),
		query: op('threatIndicators.query'),
		replaceTags: op('threatIndicators.replaceTags'),
	},
	threatIntelligence: {
		count: op('threatIntelligence.count'),
		query: op('threatIntelligence.query'),
	},
	watchlistItems: {
		createOrUpdate: op('watchlistItems.createOrUpdate'),
		delete: op('watchlistItems.delete'),
		get: op('watchlistItems.get'),
		list: op('watchlistItems.list'),
	},
	watchlists: {
		createOrUpdate: op('watchlists.createOrUpdate'),
		delete: op('watchlists.delete'),
		get: op('watchlists.get'),
		list: op('watchlists.list'),
	},
	workspaceManagerAssignments: {
		createOrUpdate: op('workspaceManagerAssignments.createOrUpdate'),
		delete: op('workspaceManagerAssignments.delete'),
		get: op('workspaceManagerAssignments.get'),
		list: op('workspaceManagerAssignments.list'),
	},
	workspaceManagerConfigurations: {
		createOrUpdate: op('workspaceManagerConfigurations.createOrUpdate'),
		delete: op('workspaceManagerConfigurations.delete'),
		get: op('workspaceManagerConfigurations.get'),
		list: op('workspaceManagerConfigurations.list'),
	},
	workspaceManagerGroups: {
		createOrUpdate: op('workspaceManagerGroups.createOrUpdate'),
		delete: op('workspaceManagerGroups.delete'),
		get: op('workspaceManagerGroups.get'),
		list: op('workspaceManagerGroups.list'),
	},
	workspaceManagerJobs: {
		create: op('workspaceManagerJobs.create'),
		delete: op('workspaceManagerJobs.delete'),
		get: op('workspaceManagerJobs.get'),
		list: op('workspaceManagerJobs.list'),
	},
	workspaceManagerMembers: {
		createOrUpdate: op('workspaceManagerMembers.createOrUpdate'),
		delete: op('workspaceManagerMembers.delete'),
		get: op('workspaceManagerMembers.get'),
		list: op('workspaceManagerMembers.list'),
	},
} as const;

export const microsoftsentinelEndpointMeta = {
	'alertRuleActions.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates the action of alert rule. Attaches a Logic Apps playbook that runs on every alert of the rule.',
	},
	'alertRuleActions.delete': {
		riskLevel: 'destructive',
		description: 'Delete the action of alert rule.',
	},
	'alertRuleActions.get': {
		riskLevel: 'read',
		description: 'Gets the action of alert rule.',
	},
	'alertRuleActions.list': {
		riskLevel: 'read',
		description: 'Gets all actions of alert rule.',
	},
	'alertRuleRuns.get': {
		riskLevel: 'read',
		description: 'Gets the triggered analytics rule run (preview).',
	},
	'alertRuleRuns.list': {
		riskLevel: 'read',
		description: 'Gets the triggered analytics rule runs (preview).',
	},
	'alertRuleTemplates.get': {
		riskLevel: 'read',
		description: 'Gets the alert rule template.',
	},
	'alertRuleTemplates.list': {
		riskLevel: 'read',
		description: 'Gets all alert rule templates.',
	},
	'alertRules.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Creates or updates the alert rule. Changing a rule can turn off or narrow a detection. Takes the stable rule kinds: `Scheduled`, `MicrosoftSecurityIncidentCreation` and `Fusion`. The preview-only kinds (`NRT`, `MLBehaviorAnalytics`, `ThreatIntelligence`) can't be created or updated through this plugin yet; alertRules.get and alertRules.list read them.",
	},
	'alertRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the alert rule.',
	},
	'alertRules.get': {
		riskLevel: 'read',
		description: 'Gets the alert rule.',
	},
	'alertRules.list': {
		riskLevel: 'read',
		description: 'Gets all alert rules.',
	},
	'alertRules.triggerRun': {
		riskLevel: 'destructive',
		description:
			'Triggers an analytics rule run (preview). Runs the rule now; incidents it creates trigger automation. The run starts in the background: the answer is `{status: \"Running\", location}`, and alertRuleRuns.list shows the run and its result.',
	},
	'automationRules.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates the automation rule. An automation rule can close, reassign or relabel incidents and run playbooks automatically.',
	},
	'automationRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the automation rule.',
	},
	'automationRules.get': {
		riskLevel: 'read',
		description: 'Gets the automation rule.',
	},
	'automationRules.list': {
		riskLevel: 'read',
		description: 'Gets all automation rules.',
	},
	'billingStatistics.get': {
		riskLevel: 'read',
		description: 'Gets a billing statistic (preview).',
	},
	'billingStatistics.list': {
		riskLevel: 'read',
		description: 'Gets all Microsoft Sentinel billing statistics (preview).',
	},
	'bookmarkRelations.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates the bookmark relation (preview).',
	},
	'bookmarkRelations.delete': {
		riskLevel: 'destructive',
		description: 'Delete the bookmark relation (preview).',
	},
	'bookmarkRelations.get': {
		riskLevel: 'read',
		description: 'Gets a bookmark relation (preview).',
	},
	'bookmarkRelations.list': {
		riskLevel: 'read',
		description: 'Gets all bookmark relations (preview).',
	},
	'bookmarks.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates or updates the bookmark.',
	},
	'bookmarks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the bookmark.',
	},
	'bookmarks.expand': {
		riskLevel: 'read',
		description: 'Expand an bookmark (preview).',
	},
	'bookmarks.get': {
		riskLevel: 'read',
		description: 'Gets a bookmark.',
	},
	'bookmarks.list': {
		riskLevel: 'read',
		description: 'Gets all bookmarks.',
	},
	'contentPackages.get': {
		riskLevel: 'read',
		description: 'Gets an installed packages by its id.',
	},
	'contentPackages.install': {
		riskLevel: 'destructive',
		description:
			'Install a package to the workspace. Installs a solution package with its rules, workbooks and playbooks.',
	},
	'contentPackages.list': {
		riskLevel: 'read',
		description: 'Gets all installed packages.',
	},
	'contentPackages.uninstall': {
		riskLevel: 'destructive',
		description:
			'Uninstall a package from the workspace. Removes a solution package.',
	},
	'contentTemplates.delete': {
		riskLevel: 'destructive',
		description: 'Delete an installed template.',
	},
	'contentTemplates.get': {
		riskLevel: 'read',
		description:
			'Gets a template by its identifier. Gets a template by its identifier.',
	},
	'contentTemplates.install': {
		riskLevel: 'destructive',
		description:
			'Install a template. Installs a content template (rule, workbook or playbook).',
	},
	'contentTemplates.list': {
		riskLevel: 'read',
		description:
			'Gets all installed templates. Expandable properties: - properties/mainTemplate - properties/dependantTemplates.',
	},
	'dataConnectorDefinitions.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Creates or updates the data connector definition. Changes a connector definition the workspace's connectors are built from.",
	},
	'dataConnectorDefinitions.delete': {
		riskLevel: 'destructive',
		description: 'Delete the data connector definition.',
	},
	'dataConnectorDefinitions.get': {
		riskLevel: 'read',
		description: 'Gets a data connector definition.',
	},
	'dataConnectorDefinitions.list': {
		riskLevel: 'read',
		description: 'Gets all data connector definitions.',
	},
	'dataConnectors.checkRequirements': {
		riskLevel: 'read',
		description: 'Get requirements state for a data connector type (preview).',
	},
	'dataConnectors.connect': {
		riskLevel: 'destructive',
		description:
			"Connects a data connector (preview). Stores the connector's credentials and starts ingesting data.",
	},
	'dataConnectors.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Creates or updates the data connector. Changes what data the workspace ingests and can carry connector credentials. Takes the stable connector kinds (`AzureActiveDirectory`, `AzureSecurityCenter`, `MicrosoftCloudAppSecurity`, `ThreatIntelligence`, `Office365`, `AmazonWebServicesCloudTrail`, `AzureAdvancedThreatProtection`, `MicrosoftDefenderAdvancedThreatProtection`, `MicrosoftThreatIntelligence`, `PremiumMicrosoftDefenderForThreatIntelligence`, `RestApiPoller`). The preview-only kinds (`ThreatIntelligenceTaxii`, `APIPolling`, `GCP`, `AmazonWebServicesS3`, `Dynamics365`, `OfficeATP` and others) can't be created through this plugin yet; dataConnectors.get and dataConnectors.list read them.",
	},
	'dataConnectors.delete': {
		riskLevel: 'destructive',
		description: 'Delete the data connector.',
	},
	'dataConnectors.disconnect': {
		riskLevel: 'destructive',
		description:
			'Disconnect a data connector (preview). Stops the connector ingesting data.',
	},
	'dataConnectors.get': {
		riskLevel: 'read',
		description: 'Gets a data connector.',
	},
	'dataConnectors.list': {
		riskLevel: 'read',
		description: 'Gets all data connectors.',
	},
	'enrichment.getDomainWhois': {
		riskLevel: 'read',
		description: 'Get whois information for a single domain name (preview).',
	},
	'enrichment.getIpGeodata': {
		riskLevel: 'read',
		description: 'Get geodata for a single IP address (preview).',
	},
	'entities.expand': {
		riskLevel: 'read',
		description: 'Expands an entity (preview).',
	},
	'entities.get': {
		riskLevel: 'read',
		description: 'Gets an entity (preview).',
	},
	'entities.getInsights': {
		riskLevel: 'read',
		description: 'Execute Insights for an entity (preview).',
	},
	'entities.getTimeline': {
		riskLevel: 'read',
		description: 'Timeline for an entity (preview).',
	},
	'entities.list': {
		riskLevel: 'read',
		description: 'Gets all entities (preview).',
	},
	'entities.listQueries': {
		riskLevel: 'read',
		description: 'Get Insights and Activities for an entity (preview).',
	},
	'entities.runPlaybook': {
		riskLevel: 'destructive',
		description:
			'Triggers playbook on a specific entity. Runs a Logic Apps playbook, which can act on other systems.',
	},
	'entityQueries.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates or updates the entity query (preview).',
	},
	'entityQueries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the entity query (preview).',
	},
	'entityQueries.get': {
		riskLevel: 'read',
		description: 'Gets an entity query (preview).',
	},
	'entityQueries.list': {
		riskLevel: 'read',
		description: 'Gets all entity queries (preview).',
	},
	'entityQueryTemplates.get': {
		riskLevel: 'read',
		description: 'Gets an entity query template (preview).',
	},
	'entityQueryTemplates.list': {
		riskLevel: 'read',
		description: 'Gets all entity query templates (preview).',
	},
	'entityRelations.get': {
		riskLevel: 'read',
		description: 'Gets an entity relation (preview).',
	},
	'entityRelations.list': {
		riskLevel: 'read',
		description: 'Gets all relations of an entity (preview).',
	},
	'fileImports.create': {
		riskLevel: 'write',
		description:
			"Creates the file import (preview). The plugin uploads `file` to the signed storage link Sentinel answers with (up to 25 MiB through the plugin), and the link is not returned; fileImports.get then shows the import's state.",
	},
	'fileImports.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the file import (preview). The file import is deleted in the background: the answer is then `{status: \"Running\", location}`; fileImports.get shows its state until it is gone.',
	},
	'fileImports.downloadErrorFile': {
		riskLevel: 'read',
		description:
			'Downloads the error file of a file import (preview): the records that failed validation, with the reason for each. The plugin reads the signed link from fileImports.get and fetches the file; it fails when the import has no error file.',
	},
	'fileImports.get': {
		riskLevel: 'read',
		description: 'Gets a file import (preview).',
	},
	'fileImports.list': {
		riskLevel: 'read',
		description: 'Gets all file imports (preview).',
	},
	'huntComments.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates or updates a hunt comment (preview).',
	},
	'huntComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a hunt comment (preview).',
	},
	'huntComments.get': {
		riskLevel: 'read',
		description: 'Gets a hunt comment (preview).',
	},
	'huntComments.list': {
		riskLevel: 'read',
		description: 'Gets all hunt comments (preview).',
	},
	'huntRelations.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates or updates a hunt relation (preview).',
	},
	'huntRelations.delete': {
		riskLevel: 'destructive',
		description: 'Delete a hunt relation (preview).',
	},
	'huntRelations.get': {
		riskLevel: 'read',
		description: 'Gets a hunt relation (preview).',
	},
	'huntRelations.list': {
		riskLevel: 'read',
		description: 'Gets all hunt relations (preview).',
	},
	'hunts.createOrUpdate': {
		riskLevel: 'write',
		description: 'Create or update a hunt (preview).',
	},
	'hunts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a hunt (preview).',
	},
	'hunts.get': {
		riskLevel: 'read',
		description: 'Gets a hunt, without relations and comments (preview).',
	},
	'hunts.list': {
		riskLevel: 'read',
		description: 'Gets all hunts, without relations and comments (preview).',
	},
	'incidentComments.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates or updates a comment for a given incident.',
	},
	'incidentComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a comment for a given incident.',
	},
	'incidentComments.get': {
		riskLevel: 'read',
		description: 'Gets an incident comment.',
	},
	'incidentComments.list': {
		riskLevel: 'read',
		description: 'Gets all comments for a given incident.',
	},
	'incidentRelations.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates or updates the incident relation.',
	},
	'incidentRelations.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a relation for a given incident.',
	},
	'incidentRelations.get': {
		riskLevel: 'read',
		description: 'Gets a relation for a given incident.',
	},
	'incidentRelations.list': {
		riskLevel: 'read',
		description: 'Gets all relations for a given incident.',
	},
	'incidentTasks.createOrUpdate': {
		riskLevel: 'write',
		description: 'Creates or updates the incident task.',
	},
	'incidentTasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the incident task.',
	},
	'incidentTasks.get': {
		riskLevel: 'read',
		description: 'Gets an incident task.',
	},
	'incidentTasks.list': {
		riskLevel: 'read',
		description: 'Gets all incident tasks.',
	},
	'incidents.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates an incident. Replaces the incident: closing one (status Closed, a classification) dismisses the finding. Get it first and send back every field to keep, with its etag.',
	},
	'incidents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a given incident.',
	},
	'incidents.get': {
		riskLevel: 'read',
		description: 'Gets a given incident.',
	},
	'incidents.list': {
		riskLevel: 'read',
		description: 'Gets all incidents.',
	},
	'incidents.listAlerts': {
		riskLevel: 'read',
		description: 'Gets all alerts for an incident.',
	},
	'incidents.listBookmarks': {
		riskLevel: 'read',
		description: 'Gets all bookmarks for an incident.',
	},
	'incidents.listEntities': {
		riskLevel: 'read',
		description: 'Gets all entities for an incident.',
	},
	'incidents.runPlaybook': {
		riskLevel: 'destructive',
		description:
			'Triggers playbook on a specific incident. Runs a Logic Apps playbook, which can act on other systems.',
	},
	'metadata.create': {
		riskLevel: 'write',
		description: 'Create a Metadata.',
	},
	'metadata.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Metadata.',
	},
	'metadata.get': {
		riskLevel: 'read',
		description: 'Get a Metadata.',
	},
	'metadata.list': {
		riskLevel: 'read',
		description: 'List of all metadata.',
	},
	'metadata.update': {
		riskLevel: 'write',
		description: 'Update an existing Metadata.',
	},
	'mlAnalyticsSettings.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates the Security ML Analytics Settings. Can turn off or change a machine learning anomaly detection.',
	},
	'mlAnalyticsSettings.delete': {
		riskLevel: 'destructive',
		description: 'Delete the Security ML Analytics Settings.',
	},
	'mlAnalyticsSettings.get': {
		riskLevel: 'read',
		description: 'Gets the Security ML Analytics Settings.',
	},
	'mlAnalyticsSettings.list': {
		riskLevel: 'read',
		description: 'Gets all Security ML Analytics Settings.',
	},
	'officeConsents.delete': {
		riskLevel: 'destructive',
		description: 'Delete the office365 consent (preview).',
	},
	'officeConsents.get': {
		riskLevel: 'read',
		description: 'Gets an office365 consent (preview).',
	},
	'officeConsents.list': {
		riskLevel: 'read',
		description: 'Gets all office365 consents (preview).',
	},
	'onboardingStates.create': {
		riskLevel: 'destructive',
		description:
			'Create Sentinel onboarding state. Turns on Microsoft Sentinel for the workspace (billed per GB ingested).',
	},
	'onboardingStates.delete': {
		riskLevel: 'destructive',
		description: 'Delete Sentinel onboarding state.',
	},
	'onboardingStates.get': {
		riskLevel: 'read',
		description: 'Get Sentinel onboarding state.',
	},
	'onboardingStates.list': {
		riskLevel: 'read',
		description: 'Gets all Sentinel onboarding states.',
	},
	'operations.list': {
		riskLevel: 'read',
		description:
			'Lists all operations available Azure Security Insights Resource Provider.',
	},
	'productPackages.get': {
		riskLevel: 'read',
		description: 'Gets a package by its identifier from the catalog.',
	},
	'productPackages.list': {
		riskLevel: 'read',
		description:
			'Gets all packages from the catalog. Gets all packages from the catalog.',
	},
	'productTemplates.get': {
		riskLevel: 'read',
		description: 'Gets a template by its identifier.',
	},
	'productTemplates.list': {
		riskLevel: 'read',
		description: 'Gets all templates in the catalog.',
	},
	'recommendations.get': {
		riskLevel: 'read',
		description: 'Gets a recommendation by its id (preview).',
	},
	'recommendations.list': {
		riskLevel: 'read',
		description: 'Gets a list of all recommendations (preview).',
	},
	'recommendations.reevaluate': {
		riskLevel: 'write',
		description: 'Reevaluate a recommendation (preview).',
	},
	'recommendations.update': {
		riskLevel: 'destructive',
		description:
			'Patch a recommendation (preview). Dismissing or completing a recommendation hides it.',
	},
	'settings.delete': {
		riskLevel: 'destructive',
		description: 'Delete setting of the product (preview).',
	},
	'settings.get': {
		riskLevel: 'read',
		description: 'Gets a setting (preview).',
	},
	'settings.list': {
		riskLevel: 'read',
		description: 'List of all the settings (preview).',
	},
	'settings.update': {
		riskLevel: 'destructive',
		description:
			'Updates setting (preview). Workspace settings turn features such as Anomalies, UEBA and EyesOn on or off.',
	},
	'sourceControls.create': {
		riskLevel: 'destructive',
		description:
			'Creates a source control. Connects a repository with its access token and deploys its content to the workspace.',
	},
	'sourceControls.delete': {
		riskLevel: 'destructive',
		description: 'Delete a source control.',
	},
	'sourceControls.get': {
		riskLevel: 'read',
		description: 'Gets a source control by its identifier.',
	},
	'sourceControls.list': {
		riskLevel: 'read',
		description: 'Gets all source controls, without source control items.',
	},
	'sourceControls.listRepositories': {
		riskLevel: 'read',
		description: 'Gets a list of repositories metadata.',
	},
	'threatIndicators.appendTags': {
		riskLevel: 'write',
		description: 'Append tags to a threat intelligence indicator.',
	},
	'threatIndicators.createNew': {
		riskLevel: 'write',
		description: 'Create a new threat intelligence indicator.',
	},
	'threatIndicators.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Update a threat Intelligence indicator. Replaces the indicator; setting `revoked` stops it matching.',
	},
	'threatIndicators.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a threat intelligence indicator.',
	},
	'threatIndicators.get': {
		riskLevel: 'read',
		description: 'View a threat intelligence indicator by name.',
	},
	'threatIndicators.list': {
		riskLevel: 'read',
		description: 'Get all threat intelligence indicators.',
	},
	'threatIndicators.listMetrics': {
		riskLevel: 'read',
		description:
			'Get threat intelligence indicators metrics (Indicators counts by Type, Threat Type, Source).',
	},
	'threatIndicators.query': {
		riskLevel: 'read',
		description:
			'Query threat intelligence indicators as per filtering criteria.',
	},
	'threatIndicators.replaceTags': {
		riskLevel: 'destructive',
		description:
			"Replace tags added to a threat intelligence indicator. Replaces all of the indicator's tags.",
	},
	'threatIntelligence.count': {
		riskLevel: 'read',
		description:
			'Gets the count of all TI objects for the workspace (preview).',
	},
	'threatIntelligence.query': {
		riskLevel: 'read',
		description: 'Gets all TI objects for the workspace (preview).',
	},
	'watchlistItems.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create or update a watchlist item. Analytics rules often read watchlists as allow lists, so an added or changed item can silence a detection.',
	},
	'watchlistItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a watchlist item.',
	},
	'watchlistItems.get': {
		riskLevel: 'read',
		description: 'Get a watchlist item.',
	},
	'watchlistItems.list': {
		riskLevel: 'read',
		description: 'Get all watchlist Items.',
	},
	'watchlists.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create or update a Watchlist and its Watchlist Items (bulk creation, e.g. through text/csv content type). To create a watchlist with its items, send `rawContent` and `contentType`. Replaces the watchlist; analytics rules often read watchlists as allow lists, so a change can silence a detection. A create with `rawContent` loads its items in the background: the answer carries `asyncOperation` (the `Azure-AsyncOperation` status URL) and `properties.provisioningState`; poll watchlists.get until `provisioningState` is `Succeeded` before reading the items.',
	},
	'watchlists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a watchlist. A large watchlist is deleted in the background: the answer is then `{status: \"Running\", location}` (the `Location` or `Azure-AsyncOperation` URL), and watchlists.get answers 404 once it is gone.',
	},
	'watchlists.get': {
		riskLevel: 'read',
		description: 'Get a watchlist, without its watchlist items.',
	},
	'watchlists.list': {
		riskLevel: 'read',
		description: 'Get all watchlists, without watchlist items.',
	},
	'workspaceManagerAssignments.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates a workspace manager assignment (preview). Changes which content is deployed to member workspaces.',
	},
	'workspaceManagerAssignments.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a workspace manager assignment (preview).',
	},
	'workspaceManagerAssignments.get': {
		riskLevel: 'read',
		description: 'Gets a workspace manager assignment (preview).',
	},
	'workspaceManagerAssignments.list': {
		riskLevel: 'read',
		description:
			'Get all workspace manager assignments for the Sentinel workspace manager (preview).',
	},
	'workspaceManagerConfigurations.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates a workspace manager configuration (preview). Turns workspace manager on or off for the workspace.',
	},
	'workspaceManagerConfigurations.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a workspace manager configuration (preview).',
	},
	'workspaceManagerConfigurations.get': {
		riskLevel: 'read',
		description: 'Gets a workspace manager configuration (preview).',
	},
	'workspaceManagerConfigurations.list': {
		riskLevel: 'read',
		description:
			'Gets all workspace manager configurations for a Sentinel workspace (preview).',
	},
	'workspaceManagerGroups.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates a workspace manager group (preview). Changes which workspaces receive content from this one.',
	},
	'workspaceManagerGroups.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a workspace manager group (preview).',
	},
	'workspaceManagerGroups.get': {
		riskLevel: 'read',
		description: 'Gets a workspace manager group (preview).',
	},
	'workspaceManagerGroups.list': {
		riskLevel: 'read',
		description:
			'Gets all workspace manager groups in the Sentinel workspace manager (preview).',
	},
	'workspaceManagerJobs.create': {
		riskLevel: 'destructive',
		description:
			"Create a job for the specified workspace manager assignment (preview). Deploys the assignment's content to every member workspace now.",
	},
	'workspaceManagerJobs.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified job from the specified workspace manager assignment (preview).',
	},
	'workspaceManagerJobs.get': {
		riskLevel: 'read',
		description: 'Gets a job (preview).',
	},
	'workspaceManagerJobs.list': {
		riskLevel: 'read',
		description:
			'Get all jobs for the specified workspace manager assignment (preview).',
	},
	'workspaceManagerMembers.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Creates or updates a workspace manager member (preview). Adds a workspace that receives content from this one.',
	},
	'workspaceManagerMembers.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a workspace manager member (preview).',
	},
	'workspaceManagerMembers.get': {
		riskLevel: 'read',
		description: 'Gets a workspace manager member (preview).',
	},
	'workspaceManagerMembers.list': {
		riskLevel: 'read',
		description:
			'Gets all workspace manager members that exist for the given Sentinel workspace manager (preview).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftsentinelEndpointsNested
>;

/** `input` and `output` are getters: a schema is built the first time something reads it. */
export const microsoftsentinelEndpointSchemas = {
	'alertRuleActions.createOrUpdate': microsoftsentinelSchemaEntry(
		'alertRuleActions.createOrUpdate',
	),
	'alertRuleActions.delete': microsoftsentinelSchemaEntry(
		'alertRuleActions.delete',
	),
	'alertRuleActions.get': microsoftsentinelSchemaEntry('alertRuleActions.get'),
	'alertRuleActions.list': microsoftsentinelSchemaEntry(
		'alertRuleActions.list',
	),
	'alertRuleRuns.get': microsoftsentinelSchemaEntry('alertRuleRuns.get'),
	'alertRuleRuns.list': microsoftsentinelSchemaEntry('alertRuleRuns.list'),
	'alertRuleTemplates.get': microsoftsentinelSchemaEntry(
		'alertRuleTemplates.get',
	),
	'alertRuleTemplates.list': microsoftsentinelSchemaEntry(
		'alertRuleTemplates.list',
	),
	'alertRules.createOrUpdate': microsoftsentinelSchemaEntry(
		'alertRules.createOrUpdate',
	),
	'alertRules.delete': microsoftsentinelSchemaEntry('alertRules.delete'),
	'alertRules.get': microsoftsentinelSchemaEntry('alertRules.get'),
	'alertRules.list': microsoftsentinelSchemaEntry('alertRules.list'),
	'alertRules.triggerRun': microsoftsentinelSchemaEntry(
		'alertRules.triggerRun',
	),
	'automationRules.createOrUpdate': microsoftsentinelSchemaEntry(
		'automationRules.createOrUpdate',
	),
	'automationRules.delete': microsoftsentinelSchemaEntry(
		'automationRules.delete',
	),
	'automationRules.get': microsoftsentinelSchemaEntry('automationRules.get'),
	'automationRules.list': microsoftsentinelSchemaEntry('automationRules.list'),
	'billingStatistics.get': microsoftsentinelSchemaEntry(
		'billingStatistics.get',
	),
	'billingStatistics.list': microsoftsentinelSchemaEntry(
		'billingStatistics.list',
	),
	'bookmarkRelations.createOrUpdate': microsoftsentinelSchemaEntry(
		'bookmarkRelations.createOrUpdate',
	),
	'bookmarkRelations.delete': microsoftsentinelSchemaEntry(
		'bookmarkRelations.delete',
	),
	'bookmarkRelations.get': microsoftsentinelSchemaEntry(
		'bookmarkRelations.get',
	),
	'bookmarkRelations.list': microsoftsentinelSchemaEntry(
		'bookmarkRelations.list',
	),
	'bookmarks.createOrUpdate': microsoftsentinelSchemaEntry(
		'bookmarks.createOrUpdate',
	),
	'bookmarks.delete': microsoftsentinelSchemaEntry('bookmarks.delete'),
	'bookmarks.expand': microsoftsentinelSchemaEntry('bookmarks.expand'),
	'bookmarks.get': microsoftsentinelSchemaEntry('bookmarks.get'),
	'bookmarks.list': microsoftsentinelSchemaEntry('bookmarks.list'),
	'contentPackages.get': microsoftsentinelSchemaEntry('contentPackages.get'),
	'contentPackages.install': microsoftsentinelSchemaEntry(
		'contentPackages.install',
	),
	'contentPackages.list': microsoftsentinelSchemaEntry('contentPackages.list'),
	'contentPackages.uninstall': microsoftsentinelSchemaEntry(
		'contentPackages.uninstall',
	),
	'contentTemplates.delete': microsoftsentinelSchemaEntry(
		'contentTemplates.delete',
	),
	'contentTemplates.get': microsoftsentinelSchemaEntry('contentTemplates.get'),
	'contentTemplates.install': microsoftsentinelSchemaEntry(
		'contentTemplates.install',
	),
	'contentTemplates.list': microsoftsentinelSchemaEntry(
		'contentTemplates.list',
	),
	'dataConnectorDefinitions.createOrUpdate': microsoftsentinelSchemaEntry(
		'dataConnectorDefinitions.createOrUpdate',
	),
	'dataConnectorDefinitions.delete': microsoftsentinelSchemaEntry(
		'dataConnectorDefinitions.delete',
	),
	'dataConnectorDefinitions.get': microsoftsentinelSchemaEntry(
		'dataConnectorDefinitions.get',
	),
	'dataConnectorDefinitions.list': microsoftsentinelSchemaEntry(
		'dataConnectorDefinitions.list',
	),
	'dataConnectors.checkRequirements': microsoftsentinelSchemaEntry(
		'dataConnectors.checkRequirements',
	),
	'dataConnectors.connect': microsoftsentinelSchemaEntry(
		'dataConnectors.connect',
	),
	'dataConnectors.createOrUpdate': microsoftsentinelSchemaEntry(
		'dataConnectors.createOrUpdate',
	),
	'dataConnectors.delete': microsoftsentinelSchemaEntry(
		'dataConnectors.delete',
	),
	'dataConnectors.disconnect': microsoftsentinelSchemaEntry(
		'dataConnectors.disconnect',
	),
	'dataConnectors.get': microsoftsentinelSchemaEntry('dataConnectors.get'),
	'dataConnectors.list': microsoftsentinelSchemaEntry('dataConnectors.list'),
	'enrichment.getDomainWhois': microsoftsentinelSchemaEntry(
		'enrichment.getDomainWhois',
	),
	'enrichment.getIpGeodata': microsoftsentinelSchemaEntry(
		'enrichment.getIpGeodata',
	),
	'entities.expand': microsoftsentinelSchemaEntry('entities.expand'),
	'entities.get': microsoftsentinelSchemaEntry('entities.get'),
	'entities.getInsights': microsoftsentinelSchemaEntry('entities.getInsights'),
	'entities.getTimeline': microsoftsentinelSchemaEntry('entities.getTimeline'),
	'entities.list': microsoftsentinelSchemaEntry('entities.list'),
	'entities.listQueries': microsoftsentinelSchemaEntry('entities.listQueries'),
	'entities.runPlaybook': microsoftsentinelSchemaEntry('entities.runPlaybook'),
	'entityQueries.createOrUpdate': microsoftsentinelSchemaEntry(
		'entityQueries.createOrUpdate',
	),
	'entityQueries.delete': microsoftsentinelSchemaEntry('entityQueries.delete'),
	'entityQueries.get': microsoftsentinelSchemaEntry('entityQueries.get'),
	'entityQueries.list': microsoftsentinelSchemaEntry('entityQueries.list'),
	'entityQueryTemplates.get': microsoftsentinelSchemaEntry(
		'entityQueryTemplates.get',
	),
	'entityQueryTemplates.list': microsoftsentinelSchemaEntry(
		'entityQueryTemplates.list',
	),
	'entityRelations.get': microsoftsentinelSchemaEntry('entityRelations.get'),
	'entityRelations.list': microsoftsentinelSchemaEntry('entityRelations.list'),
	'fileImports.create': microsoftsentinelSchemaEntry('fileImports.create'),
	'fileImports.delete': microsoftsentinelSchemaEntry('fileImports.delete'),
	'fileImports.downloadErrorFile': microsoftsentinelSchemaEntry(
		'fileImports.downloadErrorFile',
	),
	'fileImports.get': microsoftsentinelSchemaEntry('fileImports.get'),
	'fileImports.list': microsoftsentinelSchemaEntry('fileImports.list'),
	'huntComments.createOrUpdate': microsoftsentinelSchemaEntry(
		'huntComments.createOrUpdate',
	),
	'huntComments.delete': microsoftsentinelSchemaEntry('huntComments.delete'),
	'huntComments.get': microsoftsentinelSchemaEntry('huntComments.get'),
	'huntComments.list': microsoftsentinelSchemaEntry('huntComments.list'),
	'huntRelations.createOrUpdate': microsoftsentinelSchemaEntry(
		'huntRelations.createOrUpdate',
	),
	'huntRelations.delete': microsoftsentinelSchemaEntry('huntRelations.delete'),
	'huntRelations.get': microsoftsentinelSchemaEntry('huntRelations.get'),
	'huntRelations.list': microsoftsentinelSchemaEntry('huntRelations.list'),
	'hunts.createOrUpdate': microsoftsentinelSchemaEntry('hunts.createOrUpdate'),
	'hunts.delete': microsoftsentinelSchemaEntry('hunts.delete'),
	'hunts.get': microsoftsentinelSchemaEntry('hunts.get'),
	'hunts.list': microsoftsentinelSchemaEntry('hunts.list'),
	'incidentComments.createOrUpdate': microsoftsentinelSchemaEntry(
		'incidentComments.createOrUpdate',
	),
	'incidentComments.delete': microsoftsentinelSchemaEntry(
		'incidentComments.delete',
	),
	'incidentComments.get': microsoftsentinelSchemaEntry('incidentComments.get'),
	'incidentComments.list': microsoftsentinelSchemaEntry(
		'incidentComments.list',
	),
	'incidentRelations.createOrUpdate': microsoftsentinelSchemaEntry(
		'incidentRelations.createOrUpdate',
	),
	'incidentRelations.delete': microsoftsentinelSchemaEntry(
		'incidentRelations.delete',
	),
	'incidentRelations.get': microsoftsentinelSchemaEntry(
		'incidentRelations.get',
	),
	'incidentRelations.list': microsoftsentinelSchemaEntry(
		'incidentRelations.list',
	),
	'incidentTasks.createOrUpdate': microsoftsentinelSchemaEntry(
		'incidentTasks.createOrUpdate',
	),
	'incidentTasks.delete': microsoftsentinelSchemaEntry('incidentTasks.delete'),
	'incidentTasks.get': microsoftsentinelSchemaEntry('incidentTasks.get'),
	'incidentTasks.list': microsoftsentinelSchemaEntry('incidentTasks.list'),
	'incidents.createOrUpdate': microsoftsentinelSchemaEntry(
		'incidents.createOrUpdate',
	),
	'incidents.delete': microsoftsentinelSchemaEntry('incidents.delete'),
	'incidents.get': microsoftsentinelSchemaEntry('incidents.get'),
	'incidents.list': microsoftsentinelSchemaEntry('incidents.list'),
	'incidents.listAlerts': microsoftsentinelSchemaEntry('incidents.listAlerts'),
	'incidents.listBookmarks': microsoftsentinelSchemaEntry(
		'incidents.listBookmarks',
	),
	'incidents.listEntities': microsoftsentinelSchemaEntry(
		'incidents.listEntities',
	),
	'incidents.runPlaybook': microsoftsentinelSchemaEntry(
		'incidents.runPlaybook',
	),
	'metadata.create': microsoftsentinelSchemaEntry('metadata.create'),
	'metadata.delete': microsoftsentinelSchemaEntry('metadata.delete'),
	'metadata.get': microsoftsentinelSchemaEntry('metadata.get'),
	'metadata.list': microsoftsentinelSchemaEntry('metadata.list'),
	'metadata.update': microsoftsentinelSchemaEntry('metadata.update'),
	'mlAnalyticsSettings.createOrUpdate': microsoftsentinelSchemaEntry(
		'mlAnalyticsSettings.createOrUpdate',
	),
	'mlAnalyticsSettings.delete': microsoftsentinelSchemaEntry(
		'mlAnalyticsSettings.delete',
	),
	'mlAnalyticsSettings.get': microsoftsentinelSchemaEntry(
		'mlAnalyticsSettings.get',
	),
	'mlAnalyticsSettings.list': microsoftsentinelSchemaEntry(
		'mlAnalyticsSettings.list',
	),
	'officeConsents.delete': microsoftsentinelSchemaEntry(
		'officeConsents.delete',
	),
	'officeConsents.get': microsoftsentinelSchemaEntry('officeConsents.get'),
	'officeConsents.list': microsoftsentinelSchemaEntry('officeConsents.list'),
	'onboardingStates.create': microsoftsentinelSchemaEntry(
		'onboardingStates.create',
	),
	'onboardingStates.delete': microsoftsentinelSchemaEntry(
		'onboardingStates.delete',
	),
	'onboardingStates.get': microsoftsentinelSchemaEntry('onboardingStates.get'),
	'onboardingStates.list': microsoftsentinelSchemaEntry(
		'onboardingStates.list',
	),
	'operations.list': microsoftsentinelSchemaEntry('operations.list'),
	'productPackages.get': microsoftsentinelSchemaEntry('productPackages.get'),
	'productPackages.list': microsoftsentinelSchemaEntry('productPackages.list'),
	'productTemplates.get': microsoftsentinelSchemaEntry('productTemplates.get'),
	'productTemplates.list': microsoftsentinelSchemaEntry(
		'productTemplates.list',
	),
	'recommendations.get': microsoftsentinelSchemaEntry('recommendations.get'),
	'recommendations.list': microsoftsentinelSchemaEntry('recommendations.list'),
	'recommendations.reevaluate': microsoftsentinelSchemaEntry(
		'recommendations.reevaluate',
	),
	'recommendations.update': microsoftsentinelSchemaEntry(
		'recommendations.update',
	),
	'settings.delete': microsoftsentinelSchemaEntry('settings.delete'),
	'settings.get': microsoftsentinelSchemaEntry('settings.get'),
	'settings.list': microsoftsentinelSchemaEntry('settings.list'),
	'settings.update': microsoftsentinelSchemaEntry('settings.update'),
	'sourceControls.create': microsoftsentinelSchemaEntry(
		'sourceControls.create',
	),
	'sourceControls.delete': microsoftsentinelSchemaEntry(
		'sourceControls.delete',
	),
	'sourceControls.get': microsoftsentinelSchemaEntry('sourceControls.get'),
	'sourceControls.list': microsoftsentinelSchemaEntry('sourceControls.list'),
	'sourceControls.listRepositories': microsoftsentinelSchemaEntry(
		'sourceControls.listRepositories',
	),
	'threatIndicators.appendTags': microsoftsentinelSchemaEntry(
		'threatIndicators.appendTags',
	),
	'threatIndicators.createNew': microsoftsentinelSchemaEntry(
		'threatIndicators.createNew',
	),
	'threatIndicators.createOrUpdate': microsoftsentinelSchemaEntry(
		'threatIndicators.createOrUpdate',
	),
	'threatIndicators.delete': microsoftsentinelSchemaEntry(
		'threatIndicators.delete',
	),
	'threatIndicators.get': microsoftsentinelSchemaEntry('threatIndicators.get'),
	'threatIndicators.list': microsoftsentinelSchemaEntry(
		'threatIndicators.list',
	),
	'threatIndicators.listMetrics': microsoftsentinelSchemaEntry(
		'threatIndicators.listMetrics',
	),
	'threatIndicators.query': microsoftsentinelSchemaEntry(
		'threatIndicators.query',
	),
	'threatIndicators.replaceTags': microsoftsentinelSchemaEntry(
		'threatIndicators.replaceTags',
	),
	'threatIntelligence.count': microsoftsentinelSchemaEntry(
		'threatIntelligence.count',
	),
	'threatIntelligence.query': microsoftsentinelSchemaEntry(
		'threatIntelligence.query',
	),
	'watchlistItems.createOrUpdate': microsoftsentinelSchemaEntry(
		'watchlistItems.createOrUpdate',
	),
	'watchlistItems.delete': microsoftsentinelSchemaEntry(
		'watchlistItems.delete',
	),
	'watchlistItems.get': microsoftsentinelSchemaEntry('watchlistItems.get'),
	'watchlistItems.list': microsoftsentinelSchemaEntry('watchlistItems.list'),
	'watchlists.createOrUpdate': microsoftsentinelSchemaEntry(
		'watchlists.createOrUpdate',
	),
	'watchlists.delete': microsoftsentinelSchemaEntry('watchlists.delete'),
	'watchlists.get': microsoftsentinelSchemaEntry('watchlists.get'),
	'watchlists.list': microsoftsentinelSchemaEntry('watchlists.list'),
	'workspaceManagerAssignments.createOrUpdate': microsoftsentinelSchemaEntry(
		'workspaceManagerAssignments.createOrUpdate',
	),
	'workspaceManagerAssignments.delete': microsoftsentinelSchemaEntry(
		'workspaceManagerAssignments.delete',
	),
	'workspaceManagerAssignments.get': microsoftsentinelSchemaEntry(
		'workspaceManagerAssignments.get',
	),
	'workspaceManagerAssignments.list': microsoftsentinelSchemaEntry(
		'workspaceManagerAssignments.list',
	),
	'workspaceManagerConfigurations.createOrUpdate': microsoftsentinelSchemaEntry(
		'workspaceManagerConfigurations.createOrUpdate',
	),
	'workspaceManagerConfigurations.delete': microsoftsentinelSchemaEntry(
		'workspaceManagerConfigurations.delete',
	),
	'workspaceManagerConfigurations.get': microsoftsentinelSchemaEntry(
		'workspaceManagerConfigurations.get',
	),
	'workspaceManagerConfigurations.list': microsoftsentinelSchemaEntry(
		'workspaceManagerConfigurations.list',
	),
	'workspaceManagerGroups.createOrUpdate': microsoftsentinelSchemaEntry(
		'workspaceManagerGroups.createOrUpdate',
	),
	'workspaceManagerGroups.delete': microsoftsentinelSchemaEntry(
		'workspaceManagerGroups.delete',
	),
	'workspaceManagerGroups.get': microsoftsentinelSchemaEntry(
		'workspaceManagerGroups.get',
	),
	'workspaceManagerGroups.list': microsoftsentinelSchemaEntry(
		'workspaceManagerGroups.list',
	),
	'workspaceManagerJobs.create': microsoftsentinelSchemaEntry(
		'workspaceManagerJobs.create',
	),
	'workspaceManagerJobs.delete': microsoftsentinelSchemaEntry(
		'workspaceManagerJobs.delete',
	),
	'workspaceManagerJobs.get': microsoftsentinelSchemaEntry(
		'workspaceManagerJobs.get',
	),
	'workspaceManagerJobs.list': microsoftsentinelSchemaEntry(
		'workspaceManagerJobs.list',
	),
	'workspaceManagerMembers.createOrUpdate': microsoftsentinelSchemaEntry(
		'workspaceManagerMembers.createOrUpdate',
	),
	'workspaceManagerMembers.delete': microsoftsentinelSchemaEntry(
		'workspaceManagerMembers.delete',
	),
	'workspaceManagerMembers.get': microsoftsentinelSchemaEntry(
		'workspaceManagerMembers.get',
	),
	'workspaceManagerMembers.list': microsoftsentinelSchemaEntry(
		'workspaceManagerMembers.list',
	),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof microsoftsentinelEndpointsNested
>;
