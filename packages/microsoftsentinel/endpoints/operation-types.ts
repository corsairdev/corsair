// Generated from Sentinel's published API description (https://github.com/Azure/azure-rest-api-specs/tree/33a6a4ce82b40952c925ab88524e5d48235ebb7d/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights),
// fetched 2026-12-10; microsoftsentinel-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type MicrosoftSentinelJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftSentinelJsonValue[]
	| { [key: string]: MicrosoftSentinelJsonValue | undefined };

/** What a long-running call returns when Sentinel answers 202 Accepted. */
export type MicrosoftSentinelAccepted = {
	status: 'Running';
	operationId?: string;
	location?: string;
	retryAfterSeconds?: number;
};

/**
 * What a write returns when Sentinel answered 2xx with a body the route does not
 * document (none, HTML, another shape): the write landed, so it is reported
 * as done with the status and the raw answer, never as an error (Y90).
 */
export type MicrosoftSentinelLanded = {
	success: true;
	status: number;
	note: string;
	body?: unknown;
};

export const MICROSOFTSENTINEL_OPERATION_IDS = [
	'alertRuleActions.createOrUpdate',
	'alertRuleActions.delete',
	'alertRuleActions.get',
	'alertRuleActions.list',
	'alertRuleRuns.get',
	'alertRuleRuns.list',
	'alertRuleTemplates.get',
	'alertRuleTemplates.list',
	'alertRules.createOrUpdate',
	'alertRules.delete',
	'alertRules.get',
	'alertRules.list',
	'alertRules.triggerRun',
	'automationRules.createOrUpdate',
	'automationRules.delete',
	'automationRules.get',
	'automationRules.list',
	'billingStatistics.get',
	'billingStatistics.list',
	'bookmarkRelations.createOrUpdate',
	'bookmarkRelations.delete',
	'bookmarkRelations.get',
	'bookmarkRelations.list',
	'bookmarks.createOrUpdate',
	'bookmarks.delete',
	'bookmarks.expand',
	'bookmarks.get',
	'bookmarks.list',
	'contentPackages.get',
	'contentPackages.install',
	'contentPackages.list',
	'contentPackages.uninstall',
	'contentTemplates.delete',
	'contentTemplates.get',
	'contentTemplates.install',
	'contentTemplates.list',
	'dataConnectorDefinitions.createOrUpdate',
	'dataConnectorDefinitions.delete',
	'dataConnectorDefinitions.get',
	'dataConnectorDefinitions.list',
	'dataConnectors.checkRequirements',
	'dataConnectors.connect',
	'dataConnectors.createOrUpdate',
	'dataConnectors.delete',
	'dataConnectors.disconnect',
	'dataConnectors.get',
	'dataConnectors.list',
	'enrichment.getDomainWhois',
	'enrichment.getIpGeodata',
	'entities.expand',
	'entities.get',
	'entities.getInsights',
	'entities.getTimeline',
	'entities.list',
	'entities.listQueries',
	'entities.runPlaybook',
	'entityQueries.createOrUpdate',
	'entityQueries.delete',
	'entityQueries.get',
	'entityQueries.list',
	'entityQueryTemplates.get',
	'entityQueryTemplates.list',
	'entityRelations.get',
	'entityRelations.list',
	'fileImports.create',
	'fileImports.delete',
	'fileImports.downloadErrorFile',
	'fileImports.get',
	'fileImports.list',
	'huntComments.createOrUpdate',
	'huntComments.delete',
	'huntComments.get',
	'huntComments.list',
	'huntRelations.createOrUpdate',
	'huntRelations.delete',
	'huntRelations.get',
	'huntRelations.list',
	'hunts.createOrUpdate',
	'hunts.delete',
	'hunts.get',
	'hunts.list',
	'incidentComments.createOrUpdate',
	'incidentComments.delete',
	'incidentComments.get',
	'incidentComments.list',
	'incidentRelations.createOrUpdate',
	'incidentRelations.delete',
	'incidentRelations.get',
	'incidentRelations.list',
	'incidentTasks.createOrUpdate',
	'incidentTasks.delete',
	'incidentTasks.get',
	'incidentTasks.list',
	'incidents.createOrUpdate',
	'incidents.delete',
	'incidents.get',
	'incidents.list',
	'incidents.listAlerts',
	'incidents.listBookmarks',
	'incidents.listEntities',
	'incidents.runPlaybook',
	'metadata.create',
	'metadata.delete',
	'metadata.get',
	'metadata.list',
	'metadata.update',
	'mlAnalyticsSettings.createOrUpdate',
	'mlAnalyticsSettings.delete',
	'mlAnalyticsSettings.get',
	'mlAnalyticsSettings.list',
	'officeConsents.delete',
	'officeConsents.get',
	'officeConsents.list',
	'onboardingStates.create',
	'onboardingStates.delete',
	'onboardingStates.get',
	'onboardingStates.list',
	'operations.list',
	'productPackages.get',
	'productPackages.list',
	'productTemplates.get',
	'productTemplates.list',
	'recommendations.get',
	'recommendations.list',
	'recommendations.reevaluate',
	'recommendations.update',
	'settings.delete',
	'settings.get',
	'settings.list',
	'settings.update',
	'sourceControls.create',
	'sourceControls.delete',
	'sourceControls.get',
	'sourceControls.list',
	'sourceControls.listRepositories',
	'threatIndicators.appendTags',
	'threatIndicators.createNew',
	'threatIndicators.createOrUpdate',
	'threatIndicators.delete',
	'threatIndicators.get',
	'threatIndicators.list',
	'threatIndicators.listMetrics',
	'threatIndicators.query',
	'threatIndicators.replaceTags',
	'threatIntelligence.count',
	'threatIntelligence.query',
	'watchlistItems.createOrUpdate',
	'watchlistItems.delete',
	'watchlistItems.get',
	'watchlistItems.list',
	'watchlists.createOrUpdate',
	'watchlists.delete',
	'watchlists.get',
	'watchlists.list',
	'workspaceManagerAssignments.createOrUpdate',
	'workspaceManagerAssignments.delete',
	'workspaceManagerAssignments.get',
	'workspaceManagerAssignments.list',
	'workspaceManagerConfigurations.createOrUpdate',
	'workspaceManagerConfigurations.delete',
	'workspaceManagerConfigurations.get',
	'workspaceManagerConfigurations.list',
	'workspaceManagerGroups.createOrUpdate',
	'workspaceManagerGroups.delete',
	'workspaceManagerGroups.get',
	'workspaceManagerGroups.list',
	'workspaceManagerJobs.create',
	'workspaceManagerJobs.delete',
	'workspaceManagerJobs.get',
	'workspaceManagerJobs.list',
	'workspaceManagerMembers.createOrUpdate',
	'workspaceManagerMembers.delete',
	'workspaceManagerMembers.get',
	'workspaceManagerMembers.list',
] as const;

export type MicrosoftSentinelOperationId =
	(typeof MICROSOFTSENTINEL_OPERATION_IDS)[number];

/** The kind of the entity */
export type MicrosoftSentinel20251001previewEntityKindEnum = string;

/** AADIP (Azure Active Directory Identity Protection) requirements check properties. */
export type MicrosoftSentinelAADCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents AADIP (Azure Active Directory Identity Protection) data connector. */
export type MicrosoftSentinelAADDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** AADIP (Azure Active Directory Identity Protection) data connector properties. */
		properties?: MicrosoftSentinelAADDataConnectorProperties | null;
	};

/** AADIP (Azure Active Directory Identity Protection) data connector properties. */
export type MicrosoftSentinelAADDataConnectorProperties = {
	/** The tenant id to connect to, and get the data from. */
	tenantId?: string | null;
	/** The available data types for the connector. */
	dataTypes?: MicrosoftSentinelAlertsDataTypeOfDataConnector | null;
};

/** AATP (Azure Advanced Threat Protection) requirements check properties. */
export type MicrosoftSentinelAATPCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents AATP (Azure Advanced Threat Protection) data connector. */
export type MicrosoftSentinelAATPDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** AATP (Azure Advanced Threat Protection) data connector properties. */
		properties?: MicrosoftSentinelAATPDataConnectorProperties | null;
	};

/** AATP (Azure Advanced Threat Protection) data connector properties. */
export type MicrosoftSentinelAATPDataConnectorProperties = {
	/** The tenant id to connect to, and get the data from. */
	tenantId?: string | null;
	/** The available data types for the connector. */
	dataTypes?: MicrosoftSentinelAlertsDataTypeOfDataConnector | null;
};

/** ASC (Azure Security Center) requirements check properties. */
export type MicrosoftSentinelASCCheckRequirementsProperties = {
	/** The subscription id to connect to, and get the data from. */
	subscriptionId?: string | null;
};

/** Represents ASC (Azure Security Center) data connector. */
export type MicrosoftSentinelASCDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** ASC (Azure Security Center) data connector properties. */
		properties?: MicrosoftSentinelASCDataConnectorProperties | null;
	};

/** ASC (Azure Security Center) data connector properties. */
export type MicrosoftSentinelASCDataConnectorProperties =
	MicrosoftSentinelDataConnectorWithAlertsProperties & {
		/** The subscription id to connect to, and get the data from. */
		subscriptionId?: string | null;
	};

/** Model for API authentication with AWS. */
export type MicrosoftSentinelAWSAuthModel = MicrosoftSentinelCcpAuthConfig & {
	type?: string | null;
} & {
	/** AWS STS assume role ARN */
	roleArn?: string | null;
	/** AWS STS assume role external ID. This is used to prevent the confused deputy problem: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html' */
	externalId?: string | null;
};

/** Represents an account entity. */
export type MicrosoftSentinelAccountEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Account entity properties */
	properties?: MicrosoftSentinelAccountEntityProperties | null;
};

/** Account entity property bag. */
export type MicrosoftSentinelAccountEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The Azure Active Directory tenant id. */
		aadTenantId?: string | null;
		/** The Azure Active Directory user id. */
		aadUserId?: string | null;
		/** The name of the account. This field should hold only the name without any domain added to it, i.e. administrator. */
		accountName?: string | null;
		/** The display name of the account. */
		displayName?: string | null;
		/** The Host entity id that contains the account in case it is a local account (not domain joined) */
		hostEntityId?: string | null;
		/** Determines whether this is a domain account. */
		isDomainJoined?: boolean | null;
		/** The NetBIOS domain name as it appears in the alert format domain/username. Examples: NT AUTHORITY. */
		ntDomain?: string | null;
		/** The objectGUID attribute is a single-value attribute that is the unique identifier for the object, assigned by active directory. */
		objectGuid?: MicrosoftSentinelAzureCoreuuid | null;
		/** The Azure Active Directory Passport User ID. */
		puid?: string | null;
		/** The account security identifier, e.g. S-1-5-18. */
		sid?: string | null;
		/** The user principal name suffix for the account, in some cases it is also the domain name. Examples: contoso.com. */
		upnSuffix?: string | null;
		/** The fully qualified domain DNS name. */
		dnsDomain?: string | null;
	};

/** Action property bag base. */
export type MicrosoftSentinelActionPropertiesBase = {
	/** Logic App Resource Id, /subscriptions/{my-subscription}/resourceGroups/{my-resource-group}/providers/Microsoft.Logic/workflows/{my-workflow-id}. */
	logicAppResourceId?: string | null;
};

/** Action property bag. */
export type MicrosoftSentinelActionRequestProperties =
	MicrosoftSentinelActionPropertiesBase & {
		/** Logic App Callback URL for this specific workflow. */
		triggerUri?: string | null;
	};

/** Action for alert rule. */
export type MicrosoftSentinelActionResponse = MicrosoftSentinelProxyResource & {
	/** Action properties for get request */
	properties?: MicrosoftSentinelActionResponseProperties | null;
	/** Etag of the action. */
	etag?: string | null;
};

/** Action property bag. */
export type MicrosoftSentinelActionResponseProperties =
	MicrosoftSentinelActionPropertiesBase & {
		/** The name of the logic app's workflow. */
		workflowId?: string | null;
	};

/** The type of the automation rule action. ModifyProperties: Modify an object's properties; RunPlaybook: Run a playbook on an object; AddIncidentTask: Add a task to an incident object. */
export type MicrosoftSentinelActionType = string;

/** List all the actions. */
export type MicrosoftSentinelActionsList = {
	/** The ActionResponse items on this page */
	value?: Array<MicrosoftSentinelActionResponse> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes activity entity query properties */
export type MicrosoftSentinelActivityEntityQueriesProperties = {
	/** The entity query title */
	title?: string | null;
	/** The entity query content to display in timeline */
	content?: string | null;
	/** The entity query description */
	description?: string | null;
	/** The Activity query definitions */
	queryDefinitions?: MicrosoftSentinelActivityEntityQueriesPropertiesQueryDefinitions | null;
	/** The type of the query's source entity */
	inputEntityType?: MicrosoftSentinelEntityType | null;
	/** List of the fields of the source entity that are required to run the query */
	requiredInputFieldsSets?: Array<Array<string>> | null;
	/** The query applied only to entities matching to all filters */
	entitiesFilter?: { [key: string]: Array<string> } | null;
	/** The template id this activity was created from */
	templateName?: string | null;
	/** Determines whether this activity is enabled or disabled. */
	enabled?: boolean | null;
	/** The time the activity was created */
	createdTimeUtc?: string | null;
	/** The last time the activity was updated */
	lastModifiedTimeUtc?: string | null;
};

/** The Activity query definitions */
export type MicrosoftSentinelActivityEntityQueriesPropertiesQueryDefinitions = {
	/** The Activity query to run on a given entity */
	query?: string | null;
};

/** Represents Activity entity query. */
export type MicrosoftSentinelActivityEntityQuery =
	MicrosoftSentinelEntityQuery & {
		kind?: string | null;
	} & {
		/** Activity entity query properties */
		properties?: MicrosoftSentinelActivityEntityQueriesProperties | null;
	};

/** Represents Activity entity query. */
export type MicrosoftSentinelActivityEntityQueryTemplate =
	MicrosoftSentinelEntityQueryTemplate & {
		kind?: string | null;
	} & {
		/** Activity entity query properties */
		properties?: MicrosoftSentinelActivityEntityQueryTemplateProperties | null;
	};

/** Describes activity entity query properties */
export type MicrosoftSentinelActivityEntityQueryTemplateProperties = {
	/** The entity query title */
	title?: string | null;
	/** The entity query content to display in timeline */
	content?: string | null;
	/** The entity query description */
	description?: string | null;
	/** The Activity query definitions */
	queryDefinitions?: MicrosoftSentinelActivityEntityQueryTemplatePropertiesQueryDefinitions | null;
	/** List of required data types for the given entity query template */
	dataTypes?: Array<MicrosoftSentinelDataTypeDefinitions> | null;
	/** The type of the query's source entity */
	inputEntityType?: MicrosoftSentinelEntityType | null;
	/** List of the fields of the source entity that are required to run the query */
	requiredInputFieldsSets?: Array<Array<string>> | null;
	/** The query applied only to entities matching to all filters */
	entitiesFilter?: { [key: string]: Array<string> } | null;
};

/** The Activity query definitions */
export type MicrosoftSentinelActivityEntityQueryTemplatePropertiesQueryDefinitions =
	{
		/** The Activity query to run on a given entity */
		query?: string | null;
		/** The dimensions we want to summarize the timeline results on, this is comma separated list */
		summarizeBy?: string | null;
	};

/** Represents Activity timeline item. */
export type MicrosoftSentinelActivityTimelineItem =
	MicrosoftSentinelEntityTimelineItem & {
		kind?: string | null;
	} & {
		/** The activity query id. */
		queryId?: string | null;
		/** The grouping bucket start time. */
		bucketStartTimeUTC?: string | null;
		/** The grouping bucket end time. */
		bucketEndTimeUTC?: string | null;
		/** The time of the first activity in the grouping bucket. */
		firstActivityTimeUTC?: string | null;
		/** The time of the last activity in the grouping bucket. */
		lastActivityTimeUTC?: string | null;
		/** The activity timeline content. */
		content?: string | null;
		/** The activity timeline title. */
		title?: string | null;
	};

export type MicrosoftSentinelAddIncidentTaskActionProperties = {
	/** The title of the task. */
	title?: string | null;
	/** The description of the task. */
	description?: string | null;
};

/** Alert detail DisplayName: Alert display name; Severity: Alert severity. */
export type MicrosoftSentinelAlertDetail = string;

/** Settings for how to dynamically override alert static details */
export type MicrosoftSentinelAlertDetailsOverride = {
	/** the format containing columns name(s) to override the alert name */
	alertDisplayNameFormat?: string | null;
	/** the format containing columns name(s) to override the alert description */
	alertDescriptionFormat?: string | null;
	/** the column name to take the alert tactics from */
	alertTacticsColumnName?: string | null;
	/** the column name to take the alert severity from */
	alertSeverityColumnName?: string | null;
	/** List of additional dynamic properties to override */
	alertDynamicProperties?: Array<MicrosoftSentinelAlertPropertyMapping> | null;
};

/** The V3 alert property AlertLink: Alert's link; ConfidenceLevel: Confidence level property; ConfidenceScore: Confidence score; ExtendedLinks: Extended links to the alert; ProductName: Product name alert property; ProviderName: Provider name alert property; ProductComponentName: Product component name alert property; RemediationSteps: Remediation steps alert property; Techniques: Techniques alert... */
export type MicrosoftSentinelAlertProperty = string;

/** A single alert property mapping to override */
export type MicrosoftSentinelAlertPropertyMapping = {
	/** The V3 alert property */
	alertProperty?: MicrosoftSentinelAlertProperty | null;
	/** the column name to use to override this property */
	value?: string | null;
};

/** Alert rule. */
export type MicrosoftSentinelAlertRule = MicrosoftSentinelProxyResource & {
	/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
	kind?: MicrosoftSentinelAlertRuleKind | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** The kind of the alert rule Scheduled: Scheduled; MicrosoftSecurityIncidentCreation: MicrosoftSecurityIncidentCreation; Fusion: Fusion. */
export type MicrosoftSentinelAlertRuleKind = string;

/** Alert rule template. */
export type MicrosoftSentinelAlertRuleTemplate =
	MicrosoftSentinelProxyResource & {
		/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
		kind?: MicrosoftSentinelAlertRuleKind | null;
	};

/** alert rule template data sources */
export type MicrosoftSentinelAlertRuleTemplateDataSource = {
	/** The connector id that provides the following data types */
	connectorId?: string | null;
	/** The data types used by the alert rule template */
	dataTypes?: Array<string> | null;
};

/** Base alert rule template property bag. */
export type MicrosoftSentinelAlertRuleTemplatePropertiesBase = {
	/** The number of alert rules that were created by this template */
	alertRulesCreatedByTemplateCount?: number | null;
	/** The last time that this alert rule template has been updated. */
	lastUpdatedDateUTC?: string | null;
	/** The time that this alert rule template has been added. */
	createdDateUTC?: string | null;
	/** The description of the alert rule template. */
	description?: string | null;
	/** The display name for alert rule template. */
	displayName?: string | null;
	/** The required data sources for this template */
	requiredDataConnectors?: Array<MicrosoftSentinelAlertRuleTemplateDataSource> | null;
	/** The alert rule template status. */
	status?: MicrosoftSentinelTemplateStatus | null;
};

/** Alert rule template. */
export type MicrosoftSentinelAlertRuleTemplateVariants =
	| MicrosoftSentinelFusionAlertRuleTemplate
	| MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleTemplate
	| MicrosoftSentinelScheduledAlertRuleTemplate;

/** List all the alert rule templates. */
export type MicrosoftSentinelAlertRuleTemplatesList = {
	/** The AlertRuleTemplate items on this page */
	value?: Array<MicrosoftSentinelAlertRuleTemplateVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Alert rule. */
export type MicrosoftSentinelAlertRuleVariants =
	| MicrosoftSentinelFusionAlertRule
	| MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRule
	| MicrosoftSentinelScheduledAlertRule;

/** List all the alert rules. */
export type MicrosoftSentinelAlertRulesList = {
	/** The AlertRule items on this page */
	value?: Array<MicrosoftSentinelAlertRuleVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The severity of the alert High: High severity; Medium: Medium severity; Low: Low severity; Informational: Informational severity. */
export type MicrosoftSentinelAlertSeverity = string;

/** The lifecycle status of the alert. Unknown: Unknown value; New: New alert; Resolved: Alert closed after handling; Dismissed: Alert dismissed as false positive; InProgress: Alert is being handled. */
export type MicrosoftSentinelAlertStatus = string;

/** Alerts data type for data connectors. */
export type MicrosoftSentinelAlertsDataTypeOfDataConnector = {
	/** Alerts data type connection. */
	alerts?: MicrosoftSentinelDataConnectorDataTypeCommon | null;
};

/** The Analytics Rule Run Trigger properties */
export type MicrosoftSentinelAnalyticsRuleRunTriggerProperties = {
	executionTimeUtc?: string | null;
};

/** Settings with single toggle. */
export type MicrosoftSentinelAnomalies = MicrosoftSentinelSettings & {
	kind?: string | null;
} & {
	/** Anomalies properties */
	properties?: MicrosoftSentinelAnomaliesSettingsProperties | null;
};

/** Anomalies property bag. */
export type MicrosoftSentinelAnomaliesSettingsProperties = {
	/** Determines whether the setting is enable or disabled. */
	isEnabled?: boolean | null;
};

/** Represents Anomaly Security ML Analytics Settings */
export type MicrosoftSentinelAnomalySecurityMLAnalyticsSettings =
	MicrosoftSentinelSecurityMLAnalyticsSetting & {
		kind?: string | null;
	} & {
		/** Anomaly Security ML Analytics Settings properties */
		properties?: MicrosoftSentinelAnomalySecurityMLAnalyticsSettingsProperties | null;
	};

/** AnomalySecurityMLAnalytics settings base property bag. */
export type MicrosoftSentinelAnomalySecurityMLAnalyticsSettingsProperties = {
	/** The description of the SecurityMLAnalyticsSettings. */
	description?: string | null;
	/** The display name for settings created by this SecurityMLAnalyticsSettings. */
	displayName?: string | null;
	/** Determines whether this settings is enabled or disabled. */
	enabled?: boolean | null;
	/** The last time that this SecurityMLAnalyticsSettings has been modified. */
	lastModifiedUtc?: string | null;
	/** The required data sources for this SecurityMLAnalyticsSettings */
	requiredDataConnectors?: Array<MicrosoftSentinelSecurityMLAnalyticsSettingsDataSource> | null;
	/** The tactics of the SecurityMLAnalyticsSettings */
	tactics?: Array<MicrosoftSentinelAttackTactic> | null;
	/** The techniques of the SecurityMLAnalyticsSettings */
	techniques?: Array<string> | null;
	/** The anomaly version of the AnomalySecurityMLAnalyticsSettings. */
	anomalyVersion?: string | null;
	/** The customizable observations of the AnomalySecurityMLAnalyticsSettings. */
	customizableObservations?: MicrosoftSentinelJsonValue | null;
	/** The frequency that this SecurityMLAnalyticsSettings will be run. */
	frequency?: string | null;
	/** The anomaly SecurityMLAnalyticsSettings status */
	settingsStatus?: MicrosoftSentinelSettingsStatus | null;
	/** Determines whether this anomaly security ml analytics settings is a default settings */
	isDefaultSettings?: boolean | null;
	/** The anomaly settings version of the Anomaly security ml analytics settings that dictates whether job version gets updated or not. */
	anomalySettingsVersion?: number | null;
	/** The anomaly settings definition Id */
	settingsDefinitionId?: MicrosoftSentinelAzureCoreuuid | null;
};

/** Represents anomaly timeline item. */
export type MicrosoftSentinelAnomalyTimelineItem =
	MicrosoftSentinelEntityTimelineItem & {
		kind?: string | null;
	} & {
		/** The anomaly azure resource id. */
		azureResourceId?: string | null;
		/** The anomaly product name. */
		productName?: string | null;
		/** The anomaly description. */
		description?: string | null;
		/** The anomaly name. */
		displayName?: string | null;
		/** The anomaly end time. */
		endTimeUtc?: string | null;
		/** The anomaly start time. */
		startTimeUtc?: string | null;
		/** The anomaly generated time. */
		timeGenerated?: string | null;
		/** The name of the anomaly vendor. */
		vendor?: string | null;
		/** The intent of the anomaly. */
		intent?: string | null;
		/** The techniques of the anomaly. */
		techniques?: Array<string> | null;
		/** The reasons that cause the anomaly. */
		reasons?: Array<string> | null;
	};

/** The directionality of this mail message Unknown: Unknown; Inbound: Inbound; Outbound: Outbound; Intraorg: Intraorg. */
export type MicrosoftSentinelAntispamMailDirection = string;

/** Model for authentication with the API Key. Will result in additional header on the request (default behavior) to the remote server: 'ApiKeyName: ApiKeyIdentifier ApiKey'. If 'IsApiKeyInPostPayload' is true it will send it in the body of the request and not the header. */
export type MicrosoftSentinelApiKeyAuthModel =
	MicrosoftSentinelCcpAuthConfig & {
		type?: string | null;
	} & {
		/** API Key for the user secret key credential */
		apiKey?: string | null;
		/** API Key name */
		apiKeyName?: string | null;
		/** API Key Identifier */
		apiKeyIdentifier?: string | null;
		/** Flag to indicate if API key is set in HTTP POST payload */
		isApiKeyInPostPayload?: boolean | null;
	};

/** Represents an attack pattern in Azure Security Insights. */
export type MicrosoftSentinelAttackPattern = MicrosoftSentinelTIObject & {
	kind?: string | null;
};

/** The severity for alerts created by this alert rule. */
export type MicrosoftSentinelAttackTactic = string;

/** Concrete proxy resource types can be created by aliasing this type using a specific property type. */
export type MicrosoftSentinelAutomationRule = MicrosoftSentinelProxyResource & {
	/** Automation rule properties */
	properties?: MicrosoftSentinelAutomationRuleProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** Describes an automation rule action. */
export type MicrosoftSentinelAutomationRuleAction = {
	order?: number | null;
	/** The type of the automation rule action. */
	actionType?: MicrosoftSentinelActionType | null;
};

/** Describes an automation rule action. */
export type MicrosoftSentinelAutomationRuleActionVariants =
	| MicrosoftSentinelAutomationRuleAddIncidentTaskAction
	| MicrosoftSentinelAutomationRuleModifyPropertiesAction
	| MicrosoftSentinelAutomationRuleRunPlaybookAction;

/** Describes an automation rule action to add a task to an incident */
export type MicrosoftSentinelAutomationRuleAddIncidentTaskAction =
	MicrosoftSentinelAutomationRuleAction & {
		actionType?: string | null;
	} & {
		actionConfiguration?: MicrosoftSentinelAddIncidentTaskActionProperties | null;
	};

export type MicrosoftSentinelAutomationRuleBooleanCondition = {
	operator?: MicrosoftSentinelAutomationRuleBooleanConditionSupportedOperator | null;
	innerConditions?: Array<MicrosoftSentinelAutomationRuleConditionVariants> | null;
};

/** And: Evaluates as true if all the item conditions are evaluated as true; Or: Evaluates as true if at least one of the item conditions are evaluated as true. */
export type MicrosoftSentinelAutomationRuleBooleanConditionSupportedOperator =
	string;

/** Describes an automation rule condition. */
export type MicrosoftSentinelAutomationRuleCondition = {
	conditionType?: MicrosoftSentinelConditionType | null;
};

/** Describes an automation rule condition. */
export type MicrosoftSentinelAutomationRuleConditionVariants =
	| MicrosoftSentinelBooleanConditionProperties
	| MicrosoftSentinelPropertyArrayChangedConditionProperties
	| MicrosoftSentinelPropertyArrayConditionProperties
	| MicrosoftSentinelPropertyChangedConditionProperties
	| MicrosoftSentinelPropertyConditionProperties;

/** Describes an automation rule action to modify an object's properties */
export type MicrosoftSentinelAutomationRuleModifyPropertiesAction =
	MicrosoftSentinelAutomationRuleAction & {
		actionType?: string | null;
	} & {
		actionConfiguration?: MicrosoftSentinelIncidentPropertiesAction | null;
	};

/** Automation rule properties */
export type MicrosoftSentinelAutomationRuleProperties = {
	/** The display name of the automation rule. */
	displayName?: string | null;
	/** The order of execution of the automation rule. */
	order?: number | null;
	/** Describes automation rule triggering logic. */
	triggeringLogic?: MicrosoftSentinelAutomationRuleTriggeringLogic | null;
	/** The actions to execute when the automation rule is triggered. */
	actions?: Array<MicrosoftSentinelAutomationRuleActionVariants> | null;
	/** The last time the automation rule was updated. */
	lastModifiedTimeUtc?: string | null;
	/** The time the automation rule was created. */
	createdTimeUtc?: string | null;
	/** Information on the client (user or application) that made some action */
	lastModifiedBy?: MicrosoftSentinelClientInfo | null;
	/** Information on the client (user or application) that made some action */
	createdBy?: MicrosoftSentinelClientInfo | null;
};

/** Alerts: Evaluate the condition on the alerts; Labels: Evaluate the condition on the labels; Tactics: Evaluate the condition on the tactics; Comments: Evaluate the condition on the comments. */
export type MicrosoftSentinelAutomationRulePropertyArrayChangedConditionSupportedArrayType =
	string;

/** Added: Evaluate the condition on items added to the array. */
export type MicrosoftSentinelAutomationRulePropertyArrayChangedConditionSupportedChangeType =
	string;

export type MicrosoftSentinelAutomationRulePropertyArrayChangedValuesCondition =
	{
		arrayType?: MicrosoftSentinelAutomationRulePropertyArrayChangedConditionSupportedArrayType | null;
		changeType?: MicrosoftSentinelAutomationRulePropertyArrayChangedConditionSupportedChangeType | null;
	};

/** AnyItem: Evaluate the condition as true if any item fulfills it; AllItems: Evaluate the condition as true if all the items fulfill it. */
export type MicrosoftSentinelAutomationRulePropertyArrayConditionSupportedArrayConditionType =
	string;

/** CustomDetails: Evaluate the condition on the custom detail keys; CustomDetailValues: Evaluate the condition on a custom detail's values. */
export type MicrosoftSentinelAutomationRulePropertyArrayConditionSupportedArrayType =
	string;

export type MicrosoftSentinelAutomationRulePropertyArrayValuesCondition = {
	arrayType?: MicrosoftSentinelAutomationRulePropertyArrayConditionSupportedArrayType | null;
	arrayConditionType?: MicrosoftSentinelAutomationRulePropertyArrayConditionSupportedArrayConditionType | null;
	itemConditions?: Array<MicrosoftSentinelAutomationRuleConditionVariants> | null;
};

/** ChangedFrom: Evaluate the condition on the previous value of the property; ChangedTo: Evaluate the condition on the updated value of the property. */
export type MicrosoftSentinelAutomationRulePropertyChangedConditionSupportedChangedType =
	string;

/** IncidentSeverity: Evaluate the condition on the incident severity; IncidentStatus: Evaluate the condition on the incident status; IncidentOwner: Evaluate the condition on the incident owner. */
export type MicrosoftSentinelAutomationRulePropertyChangedConditionSupportedPropertyType =
	string;

/** Equals: Evaluates if the property equals at least one of the condition values; NotEquals: Evaluates if the property does not equal any of the condition values; Contains: Evaluates if the property contains at least one of the condition values; NotContains: Evaluates if the property does not contain any of the condition values; StartsWith: Evaluates if the property starts with any of the conditio... */
export type MicrosoftSentinelAutomationRulePropertyConditionSupportedOperator =
	string;

/** The property to evaluate in an automation rule property condition. */
export type MicrosoftSentinelAutomationRulePropertyConditionSupportedProperty =
	string;

export type MicrosoftSentinelAutomationRulePropertyValuesChangedCondition = {
	propertyName?: MicrosoftSentinelAutomationRulePropertyChangedConditionSupportedPropertyType | null;
	changeType?: MicrosoftSentinelAutomationRulePropertyChangedConditionSupportedChangedType | null;
	operator?: MicrosoftSentinelAutomationRulePropertyConditionSupportedOperator | null;
	propertyValues?: Array<string> | null;
};

export type MicrosoftSentinelAutomationRulePropertyValuesCondition = {
	/** The property to evaluate in an automation rule property condition. */
	propertyName?: MicrosoftSentinelAutomationRulePropertyConditionSupportedProperty | null;
	operator?: MicrosoftSentinelAutomationRulePropertyConditionSupportedOperator | null;
	propertyValues?: Array<string> | null;
};

/** Describes an automation rule action to run a playbook */
export type MicrosoftSentinelAutomationRuleRunPlaybookAction =
	MicrosoftSentinelAutomationRuleAction & {
		actionType?: string | null;
	} & {
		actionConfiguration?: MicrosoftSentinelPlaybookActionProperties | null;
	};

/** Describes automation rule triggering logic. */
export type MicrosoftSentinelAutomationRuleTriggeringLogic = {
	/** Determines whether the automation rule is enabled or disabled. */
	isEnabled?: boolean | null;
	/** Determines when the automation rule should automatically expire and be disabled. */
	expirationTimeUtc?: string | null;
	triggersOn?: MicrosoftSentinelTriggersOn | null;
	triggersWhen?: MicrosoftSentinelTriggersWhen | null;
	/** The conditions to evaluate to determine if the automation rule should be triggered on a given object. */
	conditions?: Array<MicrosoftSentinelAutomationRuleConditionVariants> | null;
};

export type MicrosoftSentinelAutomationRulesList = {
	/** List of automation rules. */
	value?: Array<MicrosoftSentinelAutomationRule> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Represents Amazon Web Services CloudTrail data connector. */
export type MicrosoftSentinelAwsCloudTrailDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** Amazon Web Services CloudTrail data connector properties. */
		properties?: MicrosoftSentinelAwsCloudTrailDataConnectorProperties | null;
	};

/** The available data types for Amazon Web Services CloudTrail data connector. */
export type MicrosoftSentinelAwsCloudTrailDataConnectorDataTypes = {
	/** Logs data type. */
	logs?: MicrosoftSentinelAwsCloudTrailDataConnectorDataTypesLogs | null;
};

/** Logs data type. */
export type MicrosoftSentinelAwsCloudTrailDataConnectorDataTypesLogs =
	MicrosoftSentinelDataConnectorDataTypeCommon;

/** Amazon Web Services CloudTrail data connector properties. */
export type MicrosoftSentinelAwsCloudTrailDataConnectorProperties = {
	/** The Aws Role Arn (with CloudTrailReadOnly policy) that is used to access the Aws account. */
	awsRoleArn?: string | null;
	/** The available data types for the connector. */
	dataTypes?: MicrosoftSentinelAwsCloudTrailDataConnectorDataTypes | null;
};

/** Universally Unique Identifier */
export type MicrosoftSentinelAzureCoreuuid = string;

/** Resources created in Azure DevOps repository. */
export type MicrosoftSentinelAzureDevOpsResourceInfo = {
	/** Id of the pipeline created for the source-control. */
	pipelineId?: string | null;
	/** Id of the service-connection created for the source-control. */
	serviceConnectionId?: string | null;
};

/** Represents an azure resource entity. */
export type MicrosoftSentinelAzureResourceEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** AzureResource entity properties */
	properties?: MicrosoftSentinelAzureResourceEntityProperties | null;
};

/** AzureResource entity property bag. */
export type MicrosoftSentinelAzureResourceEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The azure resource id of the resource */
		resourceId?: string | null;
		/** The subscription id of the resource */
		subscriptionId?: string | null;
	};

/** Model for API authentication with basic flow - user name + password. */
export type MicrosoftSentinelBasicAuthModel = MicrosoftSentinelCcpAuthConfig & {
	type?: string | null;
} & {
	/** The user name. */
	userName?: string | null;
	/** The password */
	password?: string | null;
};

/** Billing statistic */
export type MicrosoftSentinelBillingStatistic =
	MicrosoftSentinelProxyResource & {
		/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
		kind?: MicrosoftSentinelBillingStatisticKind | null;
		/** Resource Etag. */
		etag?: string | null;
	};

/** The kind of the billing statistic SapSolutionUsage: SapSolutionUsage. */
export type MicrosoftSentinelBillingStatisticKind = string;

/** List of all Microsoft Sentinel billing statistics. */
export type MicrosoftSentinelBillingStatisticList = {
	/** The BillingStatistic items on this page */
	value?: Array<MicrosoftSentinelBillingStatisticVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Billing statistic */
export type MicrosoftSentinelBillingStatisticVariants =
	MicrosoftSentinelSapSolutionUsageStatistic;

/** Represents a bookmark in Azure Security Insights. */
export type MicrosoftSentinelBookmark = MicrosoftSentinelProxyResource & {
	/** Bookmark properties */
	properties?: MicrosoftSentinelBookmarkProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** The entity expansion result operation response. */
export type MicrosoftSentinelBookmarkExpandResponse = {
	/** The metadata from the expansion operation results. */
	metaData?: MicrosoftSentinelExpansionResultsMetadata | null;
	/** The expansion result values. */
	value?: MicrosoftSentinelBookmarkExpandResponseValue | null;
};

/** The expansion result values. */
export type MicrosoftSentinelBookmarkExpandResponseValue = {
	/** Array of the expansion result entities. */
	entities?: Array<MicrosoftSentinelEntityVariants> | null;
	/** Array of expansion result connected entities */
	edges?: Array<MicrosoftSentinelConnectedEntity> | null;
};

/** List all the bookmarks. */
export type MicrosoftSentinelBookmarkList = {
	/** The Bookmark items on this page */
	value?: Array<MicrosoftSentinelBookmark> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes bookmark properties */
export type MicrosoftSentinelBookmarkProperties = {
	/** The time the bookmark was created */
	created?: string | null;
	/** Describes a user that created the bookmark */
	createdBy?: MicrosoftSentinelUserInfo | null;
	/** The display name of the bookmark */
	displayName?: string | null;
	/** List of labels relevant to this bookmark */
	labels?: Array<string> | null;
	/** The notes of the bookmark */
	notes?: string | null;
	/** The query of the bookmark. */
	query?: string | null;
	/** The query result of the bookmark. */
	queryResult?: string | null;
	/** The last time the bookmark was updated */
	updated?: string | null;
	/** Describes a user that updated the bookmark */
	updatedBy?: MicrosoftSentinelUserInfo | null;
	/** The bookmark event time */
	eventTime?: string | null;
	/** The start time for the query */
	queryStartTime?: string | null;
	/** The end time for the query */
	queryEndTime?: string | null;
	/** Describes an incident that relates to bookmark */
	incidentInfo?: MicrosoftSentinelIncidentInfo | null;
};

/** Represents bookmark timeline item. */
export type MicrosoftSentinelBookmarkTimelineItem =
	MicrosoftSentinelEntityTimelineItem & {
		kind?: string | null;
	} & {
		/** The bookmark azure resource id. */
		azureResourceId?: string | null;
		/** The bookmark display name. */
		displayName?: string | null;
		/** The notes of the bookmark */
		notes?: string | null;
		/** The bookmark end time. */
		endTimeUtc?: string | null;
		/** The bookmark start time. */
		startTimeUtc?: string | null;
		/** The bookmark event time. */
		eventTime?: string | null;
		/** Describes a user that created the bookmark */
		createdBy?: MicrosoftSentinelUserInfo | null;
		/** List of labels relevant to this bookmark */
		labels?: Array<string> | null;
	};

/** Describes an automation rule condition that applies a boolean operator (e.g AND, OR) to conditions */
export type MicrosoftSentinelBooleanConditionProperties =
	MicrosoftSentinelAutomationRuleCondition & {
		conditionType?: string | null;
	} & {
		conditionProperties?: MicrosoftSentinelAutomationRuleBooleanCondition | null;
	};

/** Base Model for API authentication. */
export type MicrosoftSentinelCcpAuthConfig = {
	/** The auth type */
	type?: MicrosoftSentinelCcpAuthType | null;
};

/** Base Model for API authentication. */
export type MicrosoftSentinelCcpAuthConfigVariants =
	| MicrosoftSentinelAWSAuthModel
	| MicrosoftSentinelApiKeyAuthModel
	| MicrosoftSentinelBasicAuthModel
	| MicrosoftSentinelGCPAuthModel
	| MicrosoftSentinelGenericBlobSbsAuthModel
	| MicrosoftSentinelGitHubAuthModel
	| MicrosoftSentinelJwtAuthModel
	| MicrosoftSentinelNoneAuthModel
	| MicrosoftSentinelOAuthModel
	| MicrosoftSentinelOracleAuthModel
	| MicrosoftSentinelSessionAuthModel;

/** Type of paging Basic: Basic; APIKey: APIKey; OAuth2: OAuth2; AWS: AWS; GCP: GCP; Session: Session; JwtToken: JwtToken; GitHub: GitHub; ServiceBus: ServiceBus; Oracle: Oracle; None: None. */
export type MicrosoftSentinelCcpAuthType = string;

/** A custom response configuration for a rule. */
export type MicrosoftSentinelCcpResponseConfig = {
	/** The json paths, '$' char is the json root. */
	eventsJsonPaths?: Array<string> | null;
	/** The value where the status message/code should appear in the response. */
	successStatusJsonPath?: string | null;
	/** The status value. */
	successStatusValue?: string | null;
	/** The value indicating whether the remote server support Gzip and we should expect Gzip response. */
	isGzipCompressed?: boolean | null;
	/** The compression algorithm. For Example: 'gzip', 'multi-gzip', 'deflate'. */
	compressionAlgo?: string | null;
	/** The response format. possible values are json,csv,xml */
	format?: string | null;
	/** The csv delimiter, in case the response format is CSV. */
	csvDelimiter?: string | null;
	/** The value indicating whether the response has CSV boundary in case the response in CSV format. */
	hasCsvBoundary?: boolean | null;
	/** The value indicating whether the response has headers in case the response in CSV format. */
	hasCsvHeader?: boolean | null;
	/** The value indicating whether the response isn't an array of events / logs. By setting this flag to true it means the remote server will response with an object which each property has as a value an array of events / logs. */
	convertChildPropertiesToArray?: boolean | null;
	/** The character used to escape characters in CSV. */
	csvEscape?: string | null;
};

/** Information on the client (user or application) that made some action */
export type MicrosoftSentinelClientInfo = {
	/** The email of the client. */
	email?: string | null;
	/** The name of the client. */
	name?: string | null;
	/** The object id of the client. */
	objectId?: MicrosoftSentinelAzureCoreuuid | null;
	/** The user principal name of the client. */
	userPrincipalName?: string | null;
};

/** Represents a cloud application entity. */
export type MicrosoftSentinelCloudApplicationEntity =
	MicrosoftSentinelEntity & {
		kind?: string | null;
	} & {
		/** CloudApplication entity properties */
		properties?: MicrosoftSentinelCloudApplicationEntityProperties | null;
	};

/** CloudApplication entity property bag. */
export type MicrosoftSentinelCloudApplicationEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The technical identifier of the application. */
		appId?: number | null;
		/** The name of the related cloud application. */
		appName?: string | null;
		/** The user defined instance name of the cloud application. It is often used to distinguish between several applications of the same type that a customer has. */
		instanceName?: string | null;
	};

/** Represents a single clause to be evaluated by a NormalizedCondition. */
export type MicrosoftSentinelConditionClause = {
	/** The connective used to join all values in this ConditionClause */
	clauseConnective?: MicrosoftSentinelConnective | null;
	/** The name of the field that is evaluated. */
	field?: string | null;
	/** Represents an operator in a ConditionClause. */
	operator?: MicrosoftSentinelOperator | null;
	/** The top level connective operator for this condition. */
	values?: Array<string> | null;
};

/** Represents a condition used to query for TI objects. */
export type MicrosoftSentinelConditionProperties = {
	/** The STIX type for the objects returned by this query. */
	stixObjectType?: string | null;
	/** The list of clauses to be evaluated in disjunction or conjunction base on the specified top level connective operator. */
	clauses?: Array<MicrosoftSentinelConditionClause> | null;
	/** The top level connective operator for this condition. */
	conditionConnective?: MicrosoftSentinelConnective | null;
};

/** Property: Evaluate an object property value; PropertyArray: Evaluate an object array property value; PropertyChanged: Evaluate an object property changed value; PropertyArrayChanged: Evaluate an object array property changed value; Boolean: Apply a boolean operator (e.g AND, OR) to conditions. */
export type MicrosoftSentinelConditionType = string;

/** The confidence level of this alert. Unknown: Unknown confidence, the is the default value; Low: Low confidence, meaning we have some doubts this is indeed malicious or part of an attack; High: High confidence that the alert is true positive malicious. */
export type MicrosoftSentinelConfidenceLevel = string;

/** The confidence score calculation status, i.e. indicating if score calculation is pending for this alert, not applicable or final. NotApplicable: Score will not be calculated for this alert as it is not supported by virtual analyst; InProcess: No score was set yet and calculation is in progress; NotFinal: Score is calculated and shown as part of the alert, but may be updated again at a later tim... */
export type MicrosoftSentinelConfidenceScoreStatus = string;

/** The authentication kind used to poll the data Basic: Basic; OAuth2: OAuth2; APIKey: APIKey. */
export type MicrosoftSentinelConnectAuthKind = string;

/** Expansion result connected entities */
export type MicrosoftSentinelConnectedEntity = {
	/** Entity Id of the connected entity */
	targetEntityId?: string | null;
	/** key-value pairs for a connected entity mapping */
	additionalData?: MicrosoftSentinelJsonValue | null;
};

/** Represents boolean connectives used to join clauses in conditions. And: 'And' connective; Or: 'Or' connective. */
export type MicrosoftSentinelConnective = string;

/** The criteria by which we determine whether the connector is connected or not. For Example, use a KQL query to check if the expected data type is flowing). */
export type MicrosoftSentinelConnectivityCriterion = {
	/** Gets or sets the type of connectivity. */
	type?: string | null;
	/** Gets or sets the queries for checking connectivity. */
	value?: Array<string> | null;
};

/** The data type which is created by the connector, including a query indicated when was the last time that data type was received in the workspace. */
export type MicrosoftSentinelConnectorDataType = {
	/** Gets or sets the name of the data type to show in the graph. */
	name?: string | null;
	/** Gets or sets the query to indicate when relevant data was last received in the workspace. */
	lastDataReceivedQuery?: string | null;
};

/** The exposure status of the connector to the customers. */
export type MicrosoftSentinelConnectorDefinitionsAvailability = {
	/** The exposure status of the connector to the customers. Available values are 0-4 (0=None, 1=Available, 2=FeatureFlag, 3=Internal). */
	status?: number | null;
	/** Gets or sets a value indicating whether the connector is preview. */
	isPreview?: boolean | null;
};

/** The required Permissions for the connector. */
export type MicrosoftSentinelConnectorDefinitionsPermissions = {
	/** Gets or sets the required tenant permissions for the connector. */
	tenant?: Array<string> | null;
	/** Gets or sets the required licenses for the user to create connections. */
	licenses?: Array<string> | null;
	/** Gets or sets the resource provider permissions required for the user to create connections. */
	resourceProvider?: Array<MicrosoftSentinelConnectorDefinitionsResourceProvider> | null;
	/** Gets or sets the customs permissions required for the user to create connections. */
	customs?: Array<MicrosoftSentinelCustomPermissionDetails> | null;
};

/** The resource provider details include the required permissions for the user to create connections. The user should have the required permissions(Read\Write, ..) in the specified scope ProviderPermissionsScope against the specified resource provider. */
export type MicrosoftSentinelConnectorDefinitionsResourceProvider = {
	/** Gets or sets the provider name. */
	provider?: string | null;
	/** Gets or sets the permissions description text. */
	permissionsDisplayText?: string | null;
	/** Gets or sets the permissions provider display name. */
	providerDisplayName?: string | null;
	/** The scope on which the user should have permissions, in order to be able to create connections. */
	scope?: MicrosoftSentinelProviderPermissionsScope | null;
	/** Required permissions for the connector resource provider that define in ResourceProviders. For more information about the permissions see <see href="https://docs.microsoft.com/en-us/azure/role-based-access-control/role-definitions#actions-format">here</see>. */
	requiredPermissions?: MicrosoftSentinelResourceProviderRequiredPermissions | null;
};

/** The content type of a source control path. AnalyticsRule: AnalyticsRule; AutomationRule: AutomationRule; HuntingQuery: HuntingQuery; Parser: Parser; Playbook: Playbook; Workbook: Workbook. */
export type MicrosoftSentinelContentType = string;

/** The Custom permissions required for the connector. */
export type MicrosoftSentinelCustomPermissionDetails = {
	/** Gets or sets the custom permissions name. */
	name?: string | null;
	/** Gets or sets the custom permissions description. */
	description?: string | null;
};

/** The UiConfig for 'Customizable' connector definition kind. */
export type MicrosoftSentinelCustomizableConnectionsConfig = {
	/** Gets or sets the template name. The template includes ARM templates that can be created by the connector, usually it will be the dataConnectors ARM templates. */
	templateSpecName?: string | null;
	/** Gets or sets the template version. */
	templateSpecVersion?: string | null;
};

/** Connector definition for kind 'Customizable'. */
export type MicrosoftSentinelCustomizableConnectorDefinition =
	MicrosoftSentinelDataConnectorDefinition & {
		kind?: string | null;
	} & {
		/** Customizable properties. */
		properties?: MicrosoftSentinelCustomizableConnectorDefinitionProperties | null;
	};

/** The UiConfig for 'Customizable' connector definition kind. */
export type MicrosoftSentinelCustomizableConnectorDefinitionProperties = {
	/** Gets or sets the connector definition created date in UTC format. */
	createdTimeUtc?: string | null;
	/** Gets or sets the connector definition last modified date in UTC format. */
	lastModifiedUtc?: string | null;
	/** The UiConfig for 'Customizable' connector definition kind. */
	connectorUiConfig?: MicrosoftSentinelCustomizableConnectorUiConfig | null;
	/** The UiConfig for 'Customizable' connector definition kind. */
	connectionsConfig?: MicrosoftSentinelCustomizableConnectionsConfig | null;
};

/** The UiConfig for 'Customizable' connector definition kind. */
export type MicrosoftSentinelCustomizableConnectorUiConfig = {
	/** Gets or sets custom connector id. optional field. */
	id?: string | null;
	/** Gets or sets the connector blade title. */
	title?: string | null;
	/** Gets or sets the connector publisher name. */
	publisher?: string | null;
	/** Gets or sets the connector description in markdown format. */
	descriptionMarkdown?: string | null;
	/** Gets or sets the graph queries to show the current data volume over time. */
	graphQueries?: Array<MicrosoftSentinelGraphQuery> | null;
	/** Gets or sets the data types to check for last data received. */
	dataTypes?: Array<MicrosoftSentinelConnectorDataType> | null;
	/** Gets or sets the way the connector checks whether the connector is connected. */
	connectivityCriteria?: Array<MicrosoftSentinelConnectivityCriterion> | null;
	/** The exposure status of the connector to the customers. */
	availability?: MicrosoftSentinelConnectorDefinitionsAvailability | null;
	/** The required Permissions for the connector. */
	permissions?: MicrosoftSentinelConnectorDefinitionsPermissions | null;
	/** Gets or sets the instruction steps to enable the connector. */
	instructionSteps?: Array<MicrosoftSentinelInstructionStep> | null;
	/** Gets or sets the connector logo to be used when displaying the connector within Azure Sentinel's connector's gallery. The logo value should be in SVG format. */
	logo?: string | null;
	/** Gets or sets a value indicating whether to use 'OR'(SOME) or 'AND' between ConnectivityCriteria items. */
	isConnectivityCriteriasMatchSome?: boolean | null;
};

/** The configuration of the destination of the data. */
export type MicrosoftSentinelDCRConfiguration = {
	/** Represents the data collection ingestion endpoint in log analytics. */
	dataCollectionEndpoint?: string | null;
	/** The data collection rule immutable id, the rule defines the transformation and data destination. */
	dataCollectionRuleImmutableId?: string | null;
	/** The stream we are sending the data to. */
	streamName?: string | null;
};

/** Data connector */
export type MicrosoftSentinelDataConnector = MicrosoftSentinelProxyResource & {
	/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
	kind?: MicrosoftSentinelDataConnectorKind | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** Describes the state of user's authorization for a connector kind. Valid: Valid; Invalid: Invalid. */
export type MicrosoftSentinelDataConnectorAuthorizationState = string;

/** Common field for data type in data connectors. */
export type MicrosoftSentinelDataConnectorDataTypeCommon = {
	/** Describe whether this data type connection is enabled or not. */
	state?: MicrosoftSentinelDataTypeState | null;
};

/** An Azure resource, which encapsulate the entire info requires to display a data connector page in Azure portal, and the info required to define data connections. */
export type MicrosoftSentinelDataConnectorDefinition =
	MicrosoftSentinelProxyResource & {
		/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
		kind?: MicrosoftSentinelDataConnectorDefinitionKind | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** Encapsulate the data connector definition object */
export type MicrosoftSentinelDataConnectorDefinitionArmCollectionWrapper = {
	/** List of data connector definitions. */
	value?: Array<MicrosoftSentinelDataConnectorDefinitionVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The kind of the data connector definitions Customizable: Customizable. */
export type MicrosoftSentinelDataConnectorDefinitionKind = string;

/** An Azure resource, which encapsulate the entire info requires to display a data connector page in Azure portal, and the info required to define data connections. */
export type MicrosoftSentinelDataConnectorDefinitionVariants =
	MicrosoftSentinelCustomizableConnectorDefinition;

/** The kind of the data connector AzureActiveDirectory: AzureActiveDirectory; AzureSecurityCenter: AzureSecurityCenter; MicrosoftCloudAppSecurity: MicrosoftCloudAppSecurity; ThreatIntelligence: ThreatIntelligence; Office365: Office365; AmazonWebServicesCloudTrail: AmazonWebServicesCloudTrail; AzureAdvancedThreatProtection: AzureAdvancedThreatProtection; MicrosoftDefenderAdvancedThreatProtection: M... */
export type MicrosoftSentinelDataConnectorKind = string;

/** Describes the state of user's license for a connector kind. Valid: Valid; Invalid: Invalid; Unknown: Unknown. */
export type MicrosoftSentinelDataConnectorLicenseState = string;

/** List all the data connectors. */
export type MicrosoftSentinelDataConnectorList = {
	/** The DataConnector items on this page */
	value?: Array<MicrosoftSentinelDataConnectorVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Data connector requirements status. */
export type MicrosoftSentinelDataConnectorRequirementsState = {
	/** Authorization state for this connector */
	authorizationState?: MicrosoftSentinelDataConnectorAuthorizationState | null;
	/** License state for this connector */
	licenseState?: MicrosoftSentinelDataConnectorLicenseState | null;
};

/** Properties data connector on tenant level. */
export type MicrosoftSentinelDataConnectorTenantId = {
	/** The tenant id to connect to, and get the data from. */
	tenantId?: string | null;
};

/** Data connector */
export type MicrosoftSentinelDataConnectorVariants =
	| MicrosoftSentinelAADDataConnector
	| MicrosoftSentinelAATPDataConnector
	| MicrosoftSentinelASCDataConnector
	| MicrosoftSentinelAwsCloudTrailDataConnector
	| MicrosoftSentinelMCASDataConnector
	| MicrosoftSentinelMDATPDataConnector
	| MicrosoftSentinelMSTIDataConnector
	| MicrosoftSentinelOfficeDataConnector
	| MicrosoftSentinelPremiumMicrosoftDefenderForThreatIntelligence
	| MicrosoftSentinelRestApiPollerDataConnector
	| MicrosoftSentinelTIDataConnector;

/** Data connector properties. */
export type MicrosoftSentinelDataConnectorWithAlertsProperties = {
	/** The available data types for the connector. */
	dataTypes?: MicrosoftSentinelAlertsDataTypeOfDataConnector | null;
};

/** The data type definition */
export type MicrosoftSentinelDataTypeDefinitions = {
	/** The data type name */
	dataType?: string | null;
};

/** Describe whether this data type connection is enabled or not. Enabled: Enabled; Disabled: Disabled. */
export type MicrosoftSentinelDataTypeState = string;

/** Indicates whether the file was deleted from the storage account. Deleted: The file was deleted; NotDeleted: The file was not deleted; Unspecified: Unspecified. */
export type MicrosoftSentinelDeleteStatus = string;

/** The delivery action of this mail message like Delivered, Blocked, Replaced etc Unknown: Unknown; DeliveredAsSpam: DeliveredAsSpam; Delivered: Delivered; Blocked: Blocked; Replaced: Replaced. */
export type MicrosoftSentinelDeliveryAction = string;

/** The delivery location of this mail message like Inbox, JunkFolder etc Unknown: Unknown; Inbox: Inbox; JunkFolder: JunkFolder; DeletedFolder: DeletedFolder; Quarantine: Quarantine; External: External; Failed: Failed; Dropped: Dropped; Forwarded: Forwarded. */
export type MicrosoftSentinelDeliveryLocation = string;

/** Description about a deployment. */
export type MicrosoftSentinelDeployment = {
	/** Deployment identifier. */
	deploymentId?: string | null;
	/** Current status of the deployment. */
	deploymentState?: MicrosoftSentinelDeploymentState | null;
	/** The outcome of the deployment. */
	deploymentResult?: MicrosoftSentinelDeploymentResult | null;
	/** The time when the deployment finished. */
	deploymentTime?: string | null;
	/** Url to access repository action logs. */
	deploymentLogsUrl?: string | null;
};

/** Status while trying to fetch the deployment information. Success: Success; Unauthorized: Unauthorized; NotFound: NotFound. */
export type MicrosoftSentinelDeploymentFetchStatus = string;

/** Information regarding a deployment. */
export type MicrosoftSentinelDeploymentInfo = {
	/** Status while fetching the last deployment. */
	deploymentFetchStatus?: MicrosoftSentinelDeploymentFetchStatus | null;
	/** Deployment information. */
	deployment?: MicrosoftSentinelDeployment | null;
	/** Additional details about the deployment that can be shown to the user. */
	message?: string | null;
};

/** Status while trying to fetch the deployment information. Success: Success; Canceled: Canceled; Failed: Failed. */
export type MicrosoftSentinelDeploymentResult = string;

/** The current state of the deployment. In_Progress: In_Progress; Completed: Completed; Queued: Queued; Canceling: Canceling. */
export type MicrosoftSentinelDeploymentState = string;

/** Represents a dns entity. */
export type MicrosoftSentinelDnsEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Dns entity properties */
	properties?: MicrosoftSentinelDnsEntityProperties | null;
};

/** Dns entity property bag. */
export type MicrosoftSentinelDnsEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** An ip entity id for the dns server resolving the request */
		dnsServerIpEntityId?: string | null;
		/** The name of the dns record associated with the alert */
		domainName?: string | null;
		/** An ip entity id for the dns request client */
		hostIpAddressEntityId?: string | null;
		/** Ip entity identifiers for the resolved ip address. */
		ipAddressEntityIds?: Array<string> | null;
	};

/** Dynamics365 requirements check properties. */
export type MicrosoftSentinelDynamics365CheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** The elevation token associated with the process. Default: Default elevation token; Full: Full elevation token; Limited: Limited elevation token. */
export type MicrosoftSentinelElevationToken = string;

/** Whois information for a given domain and associated metadata */
export type MicrosoftSentinelEnrichmentDomainWhois = {
	/** The domain for this whois record */
	domain?: string | null;
	/** The hostname of this registrar's whois server */
	server?: string | null;
	/** The timestamp at which this record was created */
	created?: string | null;
	/** The timestamp at which this record was last updated */
	updated?: string | null;
	/** The timestamp at which this record will expire */
	expires?: string | null;
	/** The whois record for a given domain */
	parsedWhois?: MicrosoftSentinelEnrichmentDomainWhoisDetails | null;
};

/** An individual contact associated with this domain */
export type MicrosoftSentinelEnrichmentDomainWhoisContact = {
	/** The name of this contact */
	name?: string | null;
	/** The organization for this contact */
	org?: string | null;
	/** A list describing the street address for this contact */
	street?: Array<string> | null;
	/** The city for this contact */
	city?: string | null;
	/** The state for this contact */
	state?: string | null;
	/** The postal code for this contact */
	postal?: string | null;
	/** The country for this contact */
	country?: string | null;
	/** The phone number for this contact */
	phone?: string | null;
	/** The fax number for this contact */
	fax?: string | null;
	/** The email address for this contact */
	email?: string | null;
};

/** The set of contacts associated with this domain */
export type MicrosoftSentinelEnrichmentDomainWhoisContacts = {
	/** The admin contact for this whois record */
	admin?: MicrosoftSentinelEnrichmentDomainWhoisContact | null;
	/** The billing contact for this whois record */
	billing?: MicrosoftSentinelEnrichmentDomainWhoisContact | null;
	/** The registrant contact for this whois record */
	registrant?: MicrosoftSentinelEnrichmentDomainWhoisContact | null;
	/** The technical contact for this whois record */
	tech?: MicrosoftSentinelEnrichmentDomainWhoisContact | null;
};

/** The whois record for a given domain */
export type MicrosoftSentinelEnrichmentDomainWhoisDetails = {
	/** The registrar associated with this domain */
	registrar?: MicrosoftSentinelEnrichmentDomainWhoisRegistrarDetails | null;
	/** The set of contacts associated with this domain */
	contacts?: MicrosoftSentinelEnrichmentDomainWhoisContacts | null;
	/** A list of name servers associated with this domain */
	nameServers?: Array<string> | null;
	/** The set of status flags for this whois record */
	statuses?: Array<string> | null;
};

/** The registrar associated with this domain */
export type MicrosoftSentinelEnrichmentDomainWhoisRegistrarDetails = {
	/** The name of this registrar */
	name?: string | null;
	/** This registrar's abuse contact email */
	abuseContactEmail?: string | null;
	/** This registrar's abuse contact phone number */
	abuseContactPhone?: string | null;
	/** This registrar's Internet Assigned Numbers Authority id */
	ianaId?: string | null;
	/** This registrar's URL */
	url?: string | null;
	/** The hostname of this registrar's whois server */
	whoisServer?: string | null;
};

/** Geodata information for a given IP address */
export type MicrosoftSentinelEnrichmentIpGeodata = {
	/** The autonomous system number associated with this IP address */
	asn?: string | null;
	/** The name of the carrier for this IP address */
	carrier?: string | null;
	/** The city this IP address is located in */
	city?: string | null;
	/** A numeric rating of confidence that the value in the 'city' field is correct, on a scale of 0-100 */
	cityConfidenceFactor?: number | null;
	/** The continent this IP address is located on */
	continent?: string | null;
	/** The county this IP address is located in */
	country?: string | null;
	/** A numeric rating of confidence that the value in the 'country' field is correct on a scale of 0-100 */
	countryConfidenceFactor?: number | null;
	/** The dotted-decimal or colon-separated string representation of the IP address */
	ipAddr?: string | null;
	/** A description of the connection type of this IP address */
	ipRoutingType?: string | null;
	/** The latitude of this IP address */
	latitude?: string | null;
	/** The longitude of this IP address */
	longitude?: string | null;
	/** The name of the organization for this IP address */
	organization?: string | null;
	/** The type of the organization for this IP address */
	organizationType?: string | null;
	/** The geographic region this IP address is located in */
	region?: string | null;
	/** The state this IP address is located in */
	state?: string | null;
	/** A numeric rating of confidence that the value in the 'state' field is correct on a scale of 0-100 */
	stateConfidenceFactor?: number | null;
	/** The abbreviated name for the state this IP address is located in */
	stateCode?: string | null;
};

/** Specific entity. */
export type MicrosoftSentinelEntity = MicrosoftSentinelProxyResource & {
	/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
	kind?: MicrosoftSentinelEntityKindEnum | null;
};

/** Settings with single toggle. */
export type MicrosoftSentinelEntityAnalytics = MicrosoftSentinelSettings & {
	kind?: string | null;
} & {
	/** EntityAnalytics properties */
	properties?: MicrosoftSentinelEntityAnalyticsProperties | null;
};

/** EntityAnalytics property bag. */
export type MicrosoftSentinelEntityAnalyticsProperties = {
	/** The relevant entity providers that are synced */
	entityProviders?: Array<MicrosoftSentinelEntityProviders> | null;
};

/** Entity common property bag. */
export type MicrosoftSentinelEntityCommonProperties = {
	/** A bag of custom fields that should be part of the entity and will be presented to the user. */
	additionalData?: { [key: string]: MicrosoftSentinelJsonValue } | null;
	/** The graph item display name which is a short humanly readable description of the graph item instance. This property is optional and might be system generated. */
	friendlyName?: string | null;
};

/** The edge that connects the entity to the other entity. */
export type MicrosoftSentinelEntityEdges = {
	/** The target entity Id. */
	targetEntityId?: string | null;
	/** A bag of custom fields that should be part of the entity and will be presented to the user. */
	additionalData?: { [key: string]: MicrosoftSentinelJsonValue } | null;
};

/** The entity expansion result operation response. */
export type MicrosoftSentinelEntityExpandResponse = {
	/** The metadata from the expansion operation results. */
	metaData?: MicrosoftSentinelExpansionResultsMetadata | null;
	/** The expansion result values. */
	value?: MicrosoftSentinelEntityExpandResponseValue | null;
};

/** The expansion result values. */
export type MicrosoftSentinelEntityExpandResponseValue = {
	/** Array of the expansion result entities. */
	entities?: Array<MicrosoftSentinelEntityVariants> | null;
	/** Array of edges that connects the entity to the list of entities. */
	edges?: Array<MicrosoftSentinelEntityEdges> | null;
};

/** The Get Insights result operation response. */
export type MicrosoftSentinelEntityGetInsightsResponse = {
	/** The metadata from the get insights operation results. */
	metaData?: MicrosoftSentinelGetInsightsResultsMetadata | null;
	/** The insights result values. */
	value?: Array<MicrosoftSentinelEntityInsightItem> | null;
};

/** Entity insight Item. */
export type MicrosoftSentinelEntityInsightItem = {
	/** The query id of the insight */
	queryId?: string | null;
	/** The Time interval that the query actually executed on. */
	queryTimeInterval?: MicrosoftSentinelEntityInsightItemQueryTimeInterval | null;
	/** Query results for table insights query. */
	tableQueryResults?: MicrosoftSentinelInsightsTableResult | null;
	/** Query results for table insights query. */
	chartQueryResults?: Array<MicrosoftSentinelInsightsTableResult> | null;
};

/** The Time interval that the query actually executed on. */
export type MicrosoftSentinelEntityInsightItemQueryTimeInterval = {
	/** Insight query start time */
	startTime?: string | null;
	/** Insight query end time */
	endTime?: string | null;
};

/** The kind of the entity */
export type MicrosoftSentinelEntityKindEnum = string;

/** List of all the entities. */
export type MicrosoftSentinelEntityList = {
	/** The Entity items on this page */
	value?: Array<MicrosoftSentinelEntityVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Single entity mapping for the alert rule */
export type MicrosoftSentinelEntityMapping = {
	/** The V3 type of the mapped entity */
	entityType?: MicrosoftSentinelEntityMappingType | null;
	/** array of field mappings for the given entity mapping */
	fieldMappings?: Array<MicrosoftSentinelFieldMapping> | null;
};

/** The V3 type of the mapped entity */
export type MicrosoftSentinelEntityMappingType = string;

/** The entity provider that is synced. ActiveDirectory: ActiveDirectory; AzureActiveDirectory: AzureActiveDirectory. */
export type MicrosoftSentinelEntityProviders = string;

/** Specific entity query. */
export type MicrosoftSentinelEntityQuery = MicrosoftSentinelProxyResource & {
	/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
	kind?: MicrosoftSentinelEntityQueryKind | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** An abstract Query item for entity */
export type MicrosoftSentinelEntityQueryItem = {
	/** Query Template ARM ID */
	id?: string | null;
	/** Query Template ARM Name */
	name?: string | null;
	/** ARM Type */
	type?: string | null;
	/** The kind of the entity query */
	kind?: MicrosoftSentinelEntityQueryKind | null;
};

/** An properties abstract Query item for entity */
export type MicrosoftSentinelEntityQueryItemProperties = {
	/** Data types for template */
	dataTypes?: Array<MicrosoftSentinelEntityQueryItemPropertiesDataTypesItem> | null;
	/** The type of the entity */
	inputEntityType?: MicrosoftSentinelEntityType | null;
	/** Data types for template */
	requiredInputFieldsSets?: Array<Array<string>> | null;
	/** The query applied only to entities matching to all filters */
	entitiesFilter?: MicrosoftSentinelJsonValue | null;
};

export type MicrosoftSentinelEntityQueryItemPropertiesDataTypesItem = {
	/** Data type name */
	dataType?: string | null;
};

/** An abstract Query item for entity */
export type MicrosoftSentinelEntityQueryItemVariants =
	MicrosoftSentinelInsightQueryItem;

/** The kind of the entity query Expansion: Expansion; Insight: Insight; Activity: Activity. */
export type MicrosoftSentinelEntityQueryKind = string;

/** List of all the entity queries. */
export type MicrosoftSentinelEntityQueryList = {
	/** The EntityQuery items on this page */
	value?: Array<MicrosoftSentinelEntityQueryVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Specific entity query template. */
export type MicrosoftSentinelEntityQueryTemplate =
	MicrosoftSentinelProxyResource & {
		/** The kind of the entity query template. */
		kind?: MicrosoftSentinelEntityQueryTemplateKind | null;
	};

/** Activity: Activity; Insight: Insight; SecurityAlert: SecurityAlert; Bookmark: Bookmark; Expansion: Expansion; GuidedInsight: GuidedInsight; Anomaly: Anomaly. */
export type MicrosoftSentinelEntityQueryTemplateKind = string;

/** List of all the entity query templates. */
export type MicrosoftSentinelEntityQueryTemplateList = {
	/** The EntityQueryTemplate items on this page */
	value?: Array<MicrosoftSentinelEntityQueryTemplateVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Specific entity query template. */
export type MicrosoftSentinelEntityQueryTemplateVariants =
	MicrosoftSentinelActivityEntityQueryTemplate;

/** Specific entity query. */
export type MicrosoftSentinelEntityQueryVariants =
	| MicrosoftSentinelActivityEntityQuery
	| MicrosoftSentinelExpansionEntityQuery;

/** Entity timeline Item. */
export type MicrosoftSentinelEntityTimelineItem = {
	/** The entity query kind type. */
	kind?: MicrosoftSentinelEntityTimelineKind | null;
};

/** Entity timeline Item. */
export type MicrosoftSentinelEntityTimelineItemVariants =
	| MicrosoftSentinelActivityTimelineItem
	| MicrosoftSentinelAnomalyTimelineItem
	| MicrosoftSentinelBookmarkTimelineItem
	| MicrosoftSentinelSecurityAlertTimelineItem;

/** The entity query kind Activity: activity; Bookmark: bookmarks; SecurityAlert: security alerts; Anomaly: anomaly. */
export type MicrosoftSentinelEntityTimelineKind = string;

/** The entity timeline result operation response. */
export type MicrosoftSentinelEntityTimelineResponse = {
	/** The metadata from the timeline operation results. */
	metaData?: MicrosoftSentinelTimelineResultsMetadata | null;
	/** The timeline result values. */
	value?: Array<MicrosoftSentinelEntityTimelineItemVariants> | null;
};

/** The type of the entity */
export type MicrosoftSentinelEntityType = string;

/** Specific entity. */
export type MicrosoftSentinelEntityVariants =
	| MicrosoftSentinelAccountEntity
	| MicrosoftSentinelAzureResourceEntity
	| MicrosoftSentinelCloudApplicationEntity
	| MicrosoftSentinelDnsEntity
	| MicrosoftSentinelFileEntity
	| MicrosoftSentinelFileHashEntity
	| MicrosoftSentinelHostEntity
	| MicrosoftSentinelHuntingBookmark
	| MicrosoftSentinelIoTDeviceEntity
	| MicrosoftSentinelIpEntity
	| MicrosoftSentinelMailClusterEntity
	| MicrosoftSentinelMailMessageEntity
	| MicrosoftSentinelMailboxEntity
	| MicrosoftSentinelMalwareEntity
	| MicrosoftSentinelProcessEntity
	| MicrosoftSentinelRegistryKeyEntity
	| MicrosoftSentinelRegistryValueEntity
	| MicrosoftSentinelSecurityAlert
	| MicrosoftSentinelSecurityGroupEntity
	| MicrosoftSentinelSubmissionMailEntity
	| MicrosoftSentinelUrlEntity;

/** The event grouping aggregation kinds SingleAlert: SingleAlert; AlertPerResult: AlertPerResult. */
export type MicrosoftSentinelEventGroupingAggregationKind = string;

/** Event grouping settings property bag. */
export type MicrosoftSentinelEventGroupingSettings = {
	/** The event grouping aggregation kinds */
	aggregationKind?: MicrosoftSentinelEventGroupingAggregationKind | null;
};

/** Describes expansion entity query properties */
export type MicrosoftSentinelExpansionEntityQueriesProperties = {
	/** List of the data sources that are required to run the query */
	dataSources?: Array<string> | null;
	/** The query display name */
	displayName?: string | null;
	/** The type of the query's source entity */
	inputEntityType?: MicrosoftSentinelEntityType | null;
	/** List of the fields of the source entity that are required to run the query */
	inputFields?: Array<string> | null;
	/** List of the desired output types to be constructed from the result */
	outputEntityTypes?: Array<MicrosoftSentinelEntityType> | null;
	/** The template query string to be parsed and formatted */
	queryTemplate?: string | null;
};

/** Represents Expansion entity query. */
export type MicrosoftSentinelExpansionEntityQuery =
	MicrosoftSentinelEntityQuery & {
		kind?: string | null;
	} & {
		/** Expansion entity query properties */
		properties?: MicrosoftSentinelExpansionEntityQueriesProperties | null;
	};

/** Information of a specific aggregation in the expansion result. */
export type MicrosoftSentinelExpansionResultAggregation = {
	/** The common type of the aggregation. (for e.g. entity field name) */
	aggregationType?: string | null;
	/** Total number of aggregations of the given kind (and aggregationType if given) in the expansion result. */
	count?: number | null;
	/** The display name of the aggregation by type. */
	displayName?: string | null;
	/** The kind of the aggregated entity. */
	entityKind?: MicrosoftSentinel20251001previewEntityKindEnum | null;
};

/** Expansion result metadata. */
export type MicrosoftSentinelExpansionResultsMetadata = {
	/** Information of the aggregated nodes in the expansion result. */
	aggregations?: Array<MicrosoftSentinelExpansionResultAggregation> | null;
};

/** Settings with single toggle. */
export type MicrosoftSentinelEyesOn = MicrosoftSentinelSettings & {
	kind?: string | null;
} & {
	/** EyesOn properties */
	properties?: MicrosoftSentinelEyesOnSettingsProperties | null;
};

/** EyesOn property bag. */
export type MicrosoftSentinelEyesOnSettingsProperties = {
	/** Determines whether the setting is enable or disabled. */
	isEnabled?: boolean | null;
};

/** A single field mapping of the mapped entity */
export type MicrosoftSentinelFieldMapping = {
	/** the V3 identifier of the entity */
	identifier?: string | null;
	/** the column name to be mapped to the identifier */
	columnName?: string | null;
};

/** Represents a file entity. */
export type MicrosoftSentinelFileEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** File entity properties */
	properties?: MicrosoftSentinelFileEntityProperties | null;
};

/** File entity property bag. */
export type MicrosoftSentinelFileEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The full path to the file. */
		directory?: string | null;
		/** The file hash entity identifiers associated with this file */
		fileHashEntityIds?: Array<string> | null;
		/** The file name without path (some alerts might not include path). */
		fileName?: string | null;
		/** The Host entity id which the file belongs to */
		hostEntityId?: string | null;
	};

/** The format of the file CSV: A CSV file; JSON: A JSON file; Unspecified: A file of other format. */
export type MicrosoftSentinelFileFormat = string;

/** The hash algorithm type. Unknown: Unknown hash algorithm; MD5: MD5 hash type; SHA1: SHA1 hash type; SHA256: SHA256 hash type; SHA256AC: SHA256 Authenticode hash type. */
export type MicrosoftSentinelFileHashAlgorithm = string;

/** Represents a file hash entity. */
export type MicrosoftSentinelFileHashEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** FileHash entity properties */
	properties?: MicrosoftSentinelFileHashEntityProperties | null;
};

/** FileHash entity property bag. */
export type MicrosoftSentinelFileHashEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The hash algorithm type. */
		algorithm?: MicrosoftSentinelFileHashAlgorithm | null;
		/** The file hash value. */
		hashValue?: string | null;
	};

/** Represents a file import in Azure Security Insights. */
export type MicrosoftSentinelFileImport = MicrosoftSentinelProxyResource & {
	/** File import properties */
	properties?: MicrosoftSentinelFileImportProperties | null;
};

/** The content type of this file. BasicIndicator: File containing records with the core fields of an indicator, plus the observables to construct the STIX pattern; StixIndicator: File containing STIX indicators; Unspecified: File containing other records. */
export type MicrosoftSentinelFileImportContentType = string;

/** List all the file imports. */
export type MicrosoftSentinelFileImportList = {
	/** The FileImport items on this page */
	value?: Array<MicrosoftSentinelFileImport> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes the FileImport's properties */
export type MicrosoftSentinelFileImportProperties = {
	/** Describes how to ingest the records in the file. */
	ingestionMode?: MicrosoftSentinelIngestionMode | null;
	/** The content type of this file. */
	contentType?: MicrosoftSentinelFileImportContentType | null;
	/** The time the file was imported. */
	createdTimeUTC?: string | null;
	/** Represents the error file (if the import was ingested with errors or failed the validation). */
	errorFile?: MicrosoftSentinelFileMetadata | null;
	/** An ordered list of some of the errors that were encountered during validation. */
	errorsPreview?: Array<MicrosoftSentinelValidationError> | null;
	/** Represents the imported file. */
	importFile?: MicrosoftSentinelFileMetadata | null;
	/** The number of records that have been successfully ingested. */
	ingestedRecordCount?: number | null;
	/** The source for the data in the file. */
	source?: string | null;
	/** The state of the file import. */
	state?: MicrosoftSentinelFileImportState | null;
	/** The number of records in the file. */
	totalRecordCount?: number | null;
	/** The number of records that have passed validation. */
	validRecordCount?: number | null;
	/** The time the files associated with this import are deleted from the storage account. */
	filesValidUntilTimeUTC?: string | null;
	/** The time the file import record is soft deleted from the database and history. */
	importValidUntilTimeUTC?: string | null;
};

/** The state of the file import. FatalError: A fatal error has occurred while ingesting the file; Ingested: The file has been ingested; IngestedWithErrors: The file has been ingested with errors; InProgress: The file ingestion is in progress; Invalid: The file is invalid; WaitingForUpload: Waiting for the file to be uploaded; Unspecified: Unspecified state. */
export type MicrosoftSentinelFileImportState = string;

/** Represents a file. */
export type MicrosoftSentinelFileMetadata = {
	/** The format of the file */
	fileFormat?: MicrosoftSentinelFileFormat | null;
	/** The name of the file. */
	fileName?: string | null;
	/** The size of the file. */
	fileSize?: number | null;
	/** A URI with a valid SAS token to allow uploading / downloading the file. */
	fileContentUri?: string | null;
	/** Indicates whether the file was deleted from the storage account. */
	deleteStatus?: MicrosoftSentinelDeleteStatus | null;
};

/** The boolean value the metadata is for. true: true; false: false. */
export type MicrosoftSentinelFlag = string;

/** Represents Fusion alert rule. */
export type MicrosoftSentinelFusionAlertRule = MicrosoftSentinelAlertRule & {
	kind?: string | null;
} & {
	/** Fusion alert rule properties */
	properties?: MicrosoftSentinelFusionAlertRuleProperties | null;
};

/** Fusion alert rule base property bag. */
export type MicrosoftSentinelFusionAlertRuleProperties = {
	/** The Name of the alert rule template used to create this rule. */
	alertRuleTemplateName?: string | null;
	/** The description of the alert rule. */
	description?: string | null;
	/** The display name for alerts created by this alert rule. */
	displayName?: string | null;
	/** Determines whether this alert rule is enabled or disabled. */
	enabled?: boolean | null;
	/** The last time that this alert has been modified. */
	lastModifiedUtc?: string | null;
	/** The severity for alerts created by this alert rule. */
	severity?: MicrosoftSentinelAlertSeverity | null;
	/** The tactics of the alert rule */
	tactics?: Array<MicrosoftSentinelAttackTactic> | null;
	/** The techniques of the alert rule */
	techniques?: Array<string> | null;
};

/** Represents Fusion alert rule template. */
export type MicrosoftSentinelFusionAlertRuleTemplate =
	MicrosoftSentinelAlertRuleTemplate & {
		kind?: string | null;
	} & {
		/** Fusion alert rule template properties */
		properties?: MicrosoftSentinelFusionAlertRuleTemplateProperties | null;
	};

/** Fusion alert rule template properties */
export type MicrosoftSentinelFusionAlertRuleTemplateProperties = {
	/** The number of alert rules that were created by this template */
	alertRulesCreatedByTemplateCount?: number | null;
	/** The time that this alert rule template has been added. */
	createdDateUTC?: string | null;
	/** The time that this alert rule template was last updated. */
	lastUpdatedDateUTC?: string | null;
	/** The description of the alert rule template. */
	description?: string | null;
	/** The display name for alert rule template. */
	displayName?: string | null;
	/** The required data connectors for this template */
	requiredDataConnectors?: Array<MicrosoftSentinelAlertRuleTemplateDataSource> | null;
	/** The alert rule template status. */
	status?: MicrosoftSentinelTemplateStatus | null;
	/** The severity for alerts created by this alert rule. */
	severity?: MicrosoftSentinelAlertSeverity | null;
	/** The tactics of the alert rule template */
	tactics?: Array<MicrosoftSentinelAttackTactic> | null;
	/** The techniques of the alert rule */
	techniques?: Array<string> | null;
};

/** Model for API authentication for all GCP kind connectors. */
export type MicrosoftSentinelGCPAuthModel = MicrosoftSentinelCcpAuthConfig & {
	type?: string | null;
} & {
	/** GCP Service Account Email */
	serviceAccountEmail?: string | null;
	/** GCP Project Number */
	projectNumber?: string | null;
	/** GCP Workload Identity Provider ID */
	workloadIdentityProviderId?: string | null;
};

/** Model for API authentication for working with service bus or storage account. */
export type MicrosoftSentinelGenericBlobSbsAuthModel =
	MicrosoftSentinelCcpAuthConfig & {
		type?: string | null;
	} & {
		/** Credentials for service bus namespace, keyvault uri for access key */
		credentialsConfig?: { [key: string]: string } | null;
		/** Credentials for storage account, keyvault uri for access key */
		storageAccountCredentialsConfig?: { [key: string]: string } | null;
	};

/** The geo-location context attached to the ip entity */
export type MicrosoftSentinelGeoLocation = {
	/** Autonomous System Number */
	asn?: number | null;
	/** City name */
	city?: string | null;
	/** The country code according to ISO 3166 format */
	countryCode?: string | null;
	/** Country name according to ISO 3166 Alpha 2: the lowercase of the English Short Name */
	countryName?: string | null;
	/** The latitude of the identified location, expressed as a floating point number with range of - 90 to 90. Latitude and longitude are derived from the city or postal code. */
	latitude?: number | null;
	/** The longitude of the identified location, expressed as a floating point number with range of -180 to 180. Latitude and longitude are derived from the city or postal code. */
	longitude?: number | null;
	/** State name */
	state?: string | null;
};

/** the query kind Insight: Insight. */
export type MicrosoftSentinelGetInsightsError = string;

/** GetInsights Query Errors. */
export type MicrosoftSentinelGetInsightsErrorKind = {
	/** the query kind */
	kind?: MicrosoftSentinelGetInsightsError | null;
	/** the query id */
	queryId?: string | null;
	/** the error message */
	errorMessage?: string | null;
};

/** Get Insights result metadata. */
export type MicrosoftSentinelGetInsightsResultsMetadata = {
	/** the total items found for the insights request */
	totalCount?: number | null;
	/** information about the failed queries */
	errors?: Array<MicrosoftSentinelGetInsightsErrorKind> | null;
};

/** Retrieve queries for entity result operation response. */
export type MicrosoftSentinelGetQueriesResponse = {
	/** The query result values. */
	value?: Array<MicrosoftSentinelEntityQueryItemVariants> | null;
	nextLink?: string | null;
};

/** Model for API authentication for GitHub. For this authentication first we need to approve the Router app (Microsoft Security DevOps) to access the GitHub account, Then we only need the InstallationId to get the access token from https://api.github.com/app/installations/{installId}/access_tokens. */
export type MicrosoftSentinelGitHubAuthModel =
	MicrosoftSentinelCcpAuthConfig & {
		type?: string | null;
	} & {
		/** The GitHubApp auth installation id. */
		installationId?: string | null;
	};

/** Resources created in GitHub repository. */
export type MicrosoftSentinelGitHubResourceInfo = {
	/** GitHub application installation id. */
	appInstallationId?: string | null;
};

/** The graph query to show the volume of data arriving into the workspace over time. */
export type MicrosoftSentinelGraphQuery = {
	/** Gets or sets the metric name that the query is checking. For example: 'Total data receive'. */
	metricName?: string | null;
	/** Gets or sets the legend for the graph. */
	legend?: string | null;
	/** Gets or sets the base query for the graph. The base query is wrapped by Sentinel UI infra with a KQL query, that measures the volume over time. */
	baseQuery?: string | null;
};

/** Grouping configuration property bag. */
export type MicrosoftSentinelGroupingConfiguration = {
	/** Grouping enabled */
	enabled?: boolean | null;
	/** Re-open closed matching incidents */
	reopenClosedIncident?: boolean | null;
	/** Limit the group to alerts created within the lookback duration (in ISO 8601 duration format) */
	lookbackDuration?: string | null;
	/** Grouping matching method. When method is Selected at least one of groupByEntities, groupByAlertDetails, groupByCustomDetails must be provided and not empty. */
	matchingMethod?: MicrosoftSentinelMatchingMethod | null;
	/** A list of entity types to group by (when matchingMethod is Selected). Only entities defined in the current alert rule may be used. */
	groupByEntities?: Array<MicrosoftSentinelEntityMappingType> | null;
	/** A list of alert details to group by (when matchingMethod is Selected) */
	groupByAlertDetails?: Array<MicrosoftSentinelAlertDetail> | null;
	/** A list of custom details keys to group by (when matchingMethod is Selected). Only keys defined in the current alert rule may be used. */
	groupByCustomDetails?: Array<string> | null;
};

/** Represents a host entity. */
export type MicrosoftSentinelHostEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Host entity properties */
	properties?: MicrosoftSentinelHostEntityProperties | null;
};

/** Host entity property bag. */
export type MicrosoftSentinelHostEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The azure resource id of the VM. */
		azureID?: string | null;
		/** The DNS domain that this host belongs to. Should contain the compete DNS suffix for the domain */
		dnsDomain?: string | null;
		/** The hostname without the domain suffix. */
		hostName?: string | null;
		/** Determines whether this host belongs to a domain. */
		isDomainJoined?: boolean | null;
		/** The host name (pre-windows2000). */
		netBiosName?: string | null;
		/** The NT domain that this host belongs to. */
		ntDomain?: string | null;
		/** The OMS agent id, if the host has OMS agent installed. */
		omsAgentID?: string | null;
		/** The operating system type. */
		osFamily?: MicrosoftSentinelOSFamily | null;
		/** A free text representation of the operating system. This field is meant to hold specific versions the are more fine grained than OSFamily or future values not supported by OSFamily enumeration */
		osVersion?: string | null;
	};

/** The HTTP method, default value GET. GET: GET; POST: POST; PUT: PUT; DELETE: DELETE. */
export type MicrosoftSentinelHttpMethodVerb = string;

/** Represents a Hunt in Azure Security Insights. */
export type MicrosoftSentinelHunt = MicrosoftSentinelProxyResource & {
	/** Hunt properties */
	properties?: MicrosoftSentinelHuntProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** Represents a Hunt Comment in Azure Security Insights */
export type MicrosoftSentinelHuntComment = MicrosoftSentinelProxyResource & {
	/** Hunt Comment properties */
	properties?: MicrosoftSentinelHuntCommentProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** List of all hunt comments */
export type MicrosoftSentinelHuntCommentList = {
	/** The HuntComment items on this page */
	value?: Array<MicrosoftSentinelHuntComment> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes a hunt comment properties */
export type MicrosoftSentinelHuntCommentProperties = {
	/** The message for the comment */
	message?: string | null;
};

/** List all the hunts. */
export type MicrosoftSentinelHuntList = {
	/** The Hunt items on this page */
	value?: Array<MicrosoftSentinelHunt> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes a user that the hunt is assigned to */
export type MicrosoftSentinelHuntOwner = {
	/** The email of the user the hunt is assigned to. */
	email?: string | null;
	/** The name of the user the hunt is assigned to. */
	assignedTo?: string | null;
	/** The object id of the user the hunt is assigned to. */
	objectId?: MicrosoftSentinelAzureCoreuuid | null;
	/** The user principal name of the user the hunt is assigned to. */
	userPrincipalName?: string | null;
	/** The type of the owner the hunt is assigned to. */
	ownerType?: MicrosoftSentinelOwnerType | null;
};

/** Describes hunt properties */
export type MicrosoftSentinelHuntProperties = {
	/** The display name of the hunt */
	displayName?: string | null;
	/** The description of the hunt */
	description?: string | null;
	/** The status of the hunt. New: New; Active: Active; Closed: Closed; Backlog: Backlog; Approved: Approved; Succeeded: Succeeded; Failed: Failed; InProgress: InProgress. */
	status?: string | null;
	/** The hypothesis status of the hunt. Unknown: Unknown; Invalidated: Invalidated; Validated: Validated. */
	hypothesisStatus?: string | null;
	/** A list of mitre attack tactics the hunt is associated with */
	attackTactics?: Array<MicrosoftSentinelAttackTactic> | null;
	/** A list of a mitre attack techniques the hunt is associated with */
	attackTechniques?: Array<string> | null;
	/** List of labels relevant to this hunt */
	labels?: Array<string> | null;
	/** Describes a user that the hunt is assigned to */
	owner?: MicrosoftSentinelHuntOwner | null;
};

/** Represents a Hunt Relation in Azure Security Insights. */
export type MicrosoftSentinelHuntRelation = MicrosoftSentinelProxyResource & {
	/** Hunt Relation properties */
	properties?: MicrosoftSentinelHuntRelationProperties | null;
};

/** List of all the hunt relations */
export type MicrosoftSentinelHuntRelationList = {
	/** The HuntRelation items on this page */
	value?: Array<MicrosoftSentinelHuntRelation> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes hunt relation properties */
export type MicrosoftSentinelHuntRelationProperties = {
	/** The id of the related resource */
	relatedResourceId?: string | null;
	/** The name of the related resource */
	relatedResourceName?: string | null;
	/** The type of the hunt relation */
	relationType?: string | null;
	/** The resource that the relation is related to */
	relatedResourceKind?: string | null;
	/** List of labels relevant to this hunt */
	labels?: Array<string> | null;
};

/** Represents a Hunting bookmark entity. */
export type MicrosoftSentinelHuntingBookmark = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** HuntingBookmark entity properties */
	properties?: MicrosoftSentinelHuntingBookmarkProperties | null;
};

/** Describes bookmark properties */
export type MicrosoftSentinelHuntingBookmarkProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The time the bookmark was created */
		created?: string | null;
		/** Describes a user that created the bookmark */
		createdBy?: MicrosoftSentinelUserInfo | null;
		/** The display name of the bookmark */
		displayName?: string | null;
		/** The time of the event */
		eventTime?: string | null;
		/** List of labels relevant to this bookmark */
		labels?: Array<string> | null;
		/** The notes of the bookmark */
		notes?: string | null;
		/** The query of the bookmark. */
		query?: string | null;
		/** The query result of the bookmark. */
		queryResult?: string | null;
		/** The last time the bookmark was updated */
		updated?: string | null;
		/** Describes a user that updated the bookmark */
		updatedBy?: MicrosoftSentinelUserInfo | null;
		/** Describes an incident that relates to bookmark */
		incidentInfo?: MicrosoftSentinelIncidentInfo | null;
	};

/** Represents an identity in Azure Security Insights. */
export type MicrosoftSentinelIdentity = MicrosoftSentinelTIObject & {
	kind?: string | null;
};

/** Represents an incident in Azure Security Insights. */
export type MicrosoftSentinelIncident = MicrosoftSentinelProxyResource & {
	/** Incident properties */
	properties?: MicrosoftSentinelIncidentProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** Incident additional data property bag. */
export type MicrosoftSentinelIncidentAdditionalData = {
	/** The number of alerts in the incident */
	alertsCount?: number | null;
	/** The number of bookmarks in the incident */
	bookmarksCount?: number | null;
	/** The number of comments in the incident */
	commentsCount?: number | null;
	/** List of product names of alerts in the incident */
	alertProductNames?: Array<string> | null;
	/** The tactics associated with incident */
	tactics?: Array<MicrosoftSentinelAttackTactic> | null;
	/** The provider incident url to the incident in Microsoft 365 Defender portal */
	providerIncidentUrl?: string | null;
};

/** List of incident alerts. */
export type MicrosoftSentinelIncidentAlertList = {
	/** Array of incident alerts. */
	value?: Array<MicrosoftSentinelSecurityAlert> | null;
};

/** List of incident bookmarks. */
export type MicrosoftSentinelIncidentBookmarkList = {
	/** Array of incident bookmarks. */
	value?: Array<MicrosoftSentinelHuntingBookmark> | null;
};

/** The reason the incident was closed Undetermined: Incident classification was undetermined; TruePositive: Incident was true positive; BenignPositive: Incident was benign positive; FalsePositive: Incident was false positive. */
export type MicrosoftSentinelIncidentClassification = string;

/** The classification reason the incident was closed with SuspiciousActivity: Classification reason was suspicious activity; SuspiciousButExpected: Classification reason was suspicious but expected; IncorrectAlertLogic: Classification reason was incorrect alert logic; InaccurateData: Classification reason was inaccurate data. */
export type MicrosoftSentinelIncidentClassificationReason = string;

/** Represents an incident comment */
export type MicrosoftSentinelIncidentComment =
	MicrosoftSentinelProxyResource & {
		/** Incident comment properties */
		properties?: MicrosoftSentinelIncidentCommentProperties | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** List of incident comments. */
export type MicrosoftSentinelIncidentCommentList = {
	/** The IncidentComment items on this page */
	value?: Array<MicrosoftSentinelIncidentComment> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Incident comment property bag. */
export type MicrosoftSentinelIncidentCommentProperties = {
	/** The comment message */
	message?: string | null;
	/** The time the comment was created */
	createdTimeUtc?: string | null;
	/** The time the comment was updated */
	lastModifiedTimeUtc?: string | null;
	/** Describes the client that created the comment */
	author?: MicrosoftSentinelClientInfo | null;
};

/** Incident Configuration property bag. */
export type MicrosoftSentinelIncidentConfiguration = {
	/** Create incidents from alerts triggered by this analytics rule */
	createIncident?: boolean | null;
	/** Set how the alerts that are triggered by this analytics rule, are grouped into incidents */
	groupingConfiguration?: MicrosoftSentinelGroupingConfiguration | null;
};

/** The incident related entities response. */
export type MicrosoftSentinelIncidentEntitiesResponse = {
	/** Array of the incident related entities. */
	entities?: Array<MicrosoftSentinelEntityVariants> | null;
	/** The metadata from the incident related entities results. */
	metaData?: Array<MicrosoftSentinelIncidentEntitiesResultsMetadata> | null;
};

/** Information of a specific aggregation in the incident related entities result. */
export type MicrosoftSentinelIncidentEntitiesResultsMetadata = {
	/** The kind of the aggregated entity. */
	entityKind?: MicrosoftSentinelEntityKindEnum | null;
	/** Total number of aggregations of the given kind in the incident related entities result. */
	count?: number | null;
};

/** Describes related incident information for the bookmark */
export type MicrosoftSentinelIncidentInfo = {
	/** Incident Id */
	incidentId?: string | null;
	/** The severity of the incident */
	severity?: MicrosoftSentinelIncidentSeverity | null;
	/** The title of the incident */
	title?: string | null;
	/** Relation Name */
	relationName?: string | null;
};

/** Represents an incident label */
export type MicrosoftSentinelIncidentLabel = {
	/** The name of the label */
	labelName?: string | null;
	/** The type of the label */
	labelType?: MicrosoftSentinelIncidentLabelType | null;
};

/** The type of the label User: Label manually created by a user; AutoAssigned: Label automatically created by the system. */
export type MicrosoftSentinelIncidentLabelType = string;

/** List all the incidents. */
export type MicrosoftSentinelIncidentList = {
	/** The Incident items on this page */
	value?: Array<MicrosoftSentinelIncident> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Information on the user an incident is assigned to */
export type MicrosoftSentinelIncidentOwnerInfo = {
	/** The email of the user the incident is assigned to. */
	email?: string | null;
	/** The name of the user the incident is assigned to. */
	assignedTo?: string | null;
	/** The object id of the user the incident is assigned to. */
	objectId?: MicrosoftSentinelAzureCoreuuid | null;
	/** The user principal name of the user the incident is assigned to. */
	userPrincipalName?: string | null;
	/** The type of the owner the incident is assigned to. */
	ownerType?: MicrosoftSentinelOwnerType | null;
};

/** Describes incident properties */
export type MicrosoftSentinelIncidentProperties = {
	/** The title of the incident */
	title?: string | null;
	/** The description of the incident */
	description?: string | null;
	/** The severity of the incident */
	severity?: MicrosoftSentinelIncidentSeverity | null;
	/** The status of the incident */
	status?: MicrosoftSentinelIncidentStatus | null;
	/** The reason the incident was closed */
	classification?: MicrosoftSentinelIncidentClassification | null;
	/** The classification reason the incident was closed with */
	classificationReason?: MicrosoftSentinelIncidentClassificationReason | null;
	/** Describes the reason the incident was closed */
	classificationComment?: string | null;
	/** Describes a user that the incident is assigned to */
	owner?: MicrosoftSentinelIncidentOwnerInfo | null;
	/** List of labels relevant to this incident */
	labels?: Array<MicrosoftSentinelIncidentLabel> | null;
	/** The time of the first activity in the incident */
	firstActivityTimeUtc?: string | null;
	/** The time of the last activity in the incident */
	lastActivityTimeUtc?: string | null;
	/** The last time the incident was updated */
	lastModifiedTimeUtc?: string | null;
	/** The time the incident was created */
	createdTimeUtc?: string | null;
	/** A sequential number */
	incidentNumber?: number | null;
	/** Additional data on the incident */
	additionalData?: MicrosoftSentinelIncidentAdditionalData | null;
	/** List of resource ids of Analytic rules related to the incident */
	relatedAnalyticRuleIds?: Array<string> | null;
	/** The deep-link url to the incident in Azure portal */
	incidentUrl?: string | null;
	/** The name of the source provider that generated the incident */
	providerName?: string | null;
	/** The incident ID assigned by the incident provider */
	providerIncidentId?: string | null;
};

export type MicrosoftSentinelIncidentPropertiesAction = {
	/** The severity of the incident */
	severity?: MicrosoftSentinelIncidentSeverity | null;
	/** The status of the incident */
	status?: MicrosoftSentinelIncidentStatus | null;
	/** The reason the incident was closed */
	classification?: MicrosoftSentinelIncidentClassification | null;
	/** The classification reason the incident was closed with */
	classificationReason?: MicrosoftSentinelIncidentClassificationReason | null;
	/** Describes the reason the incident was closed. */
	classificationComment?: string | null;
	/** Information on the user an incident is assigned to */
	owner?: MicrosoftSentinelIncidentOwnerInfo | null;
	/** List of labels to add to the incident. */
	labels?: Array<MicrosoftSentinelIncidentLabel> | null;
};

/** The severity of the incident High: High severity; Medium: Medium severity; Low: Low severity; Informational: Informational severity. */
export type MicrosoftSentinelIncidentSeverity = string;

/** The status of the incident New: An active incident which isn't being handled currently; Active: An active incident which is being handled; Closed: A non-active incident. */
export type MicrosoftSentinelIncidentStatus = string;

/** Describes incident task properties */
export type MicrosoftSentinelIncidentTask = MicrosoftSentinelProxyResource & {
	/** Describes the properties of an incident task */
	properties?: MicrosoftSentinelIncidentTaskProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** List of incident tasks */
export type MicrosoftSentinelIncidentTaskList = {
	/** List of incident tasks. */
	value?: Array<MicrosoftSentinelIncidentTask> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes the properties of an incident task */
export type MicrosoftSentinelIncidentTaskProperties = {
	/** The title of the task */
	title?: string | null;
	/** The description of the task */
	description?: string | null;
	/** The status of the task */
	status?: MicrosoftSentinelIncidentTaskStatus | null;
	/** The time the task was created */
	createdTimeUtc?: string | null;
	/** The last time the task was updated */
	lastModifiedTimeUtc?: string | null;
	/** Information on the client (user or application) that made some action */
	createdBy?: MicrosoftSentinelClientInfo | null;
	/** Information on the client (user or application) that made some action */
	lastModifiedBy?: MicrosoftSentinelClientInfo | null;
};

/** The status of the task New: A new task; Completed: A completed task. */
export type MicrosoftSentinelIncidentTaskStatus = string;

/** Represents an indicator in Azure Security Insights. */
export type MicrosoftSentinelIndicator = MicrosoftSentinelTIObject & {
	kind?: string | null;
} & {
	/** The observables of this indicator */
	observables?: Array<MicrosoftSentinelIndicatorObservablesItem> | null;
};

/** An observable of this indicator */
export type MicrosoftSentinelIndicatorObservablesItem = {
	/** The type of the observable of this indicator */
	type?: string | null;
	/** The value of the observable of this indicator */
	value?: string | null;
};

/** Describes how to ingest the records in the file. IngestOnlyIfAllAreValid: No records should be ingested when invalid records are detected; IngestAnyValidRecords: Valid records should still be ingested when invalid records are detected; Unspecified: Unspecified. */
export type MicrosoftSentinelIngestionMode = string;

/** Represents Insight Query. */
export type MicrosoftSentinelInsightQueryItem =
	MicrosoftSentinelEntityQueryItem & {
		kind?: string | null;
	} & {
		/** Properties bag for InsightQueryItem */
		properties?: MicrosoftSentinelInsightQueryItemProperties | null;
	};

/** Represents Insight Query. */
export type MicrosoftSentinelInsightQueryItemProperties =
	MicrosoftSentinelEntityQueryItemProperties & {
		/** The insight display name. */
		displayName?: string | null;
		/** The insight description. */
		description?: string | null;
		/** The base query of the insight. */
		baseQuery?: string | null;
		/** The insight table query. */
		tableQuery?: MicrosoftSentinelInsightQueryItemPropertiesTableQuery | null;
		/** The insight chart query. */
		chartQuery?: MicrosoftSentinelJsonValue | null;
		/** The activity query definitions. */
		additionalQuery?: MicrosoftSentinelInsightQueryItemPropertiesAdditionalQuery | null;
		/** The insight chart query. */
		defaultTimeRange?: MicrosoftSentinelInsightQueryItemPropertiesDefaultTimeRange | null;
		/** The insight chart query. */
		referenceTimeRange?: MicrosoftSentinelInsightQueryItemPropertiesReferenceTimeRange | null;
	};

/** The activity query definitions. */
export type MicrosoftSentinelInsightQueryItemPropertiesAdditionalQuery = {
	/** The insight query. */
	query?: string | null;
	/** The insight text. */
	text?: string | null;
};

/** The insight chart query. */
export type MicrosoftSentinelInsightQueryItemPropertiesDefaultTimeRange = {
	/** The padding for the start time of the query. */
	beforeRange?: string | null;
	/** The padding for the end time of the query. */
	afterRange?: string | null;
};

/** The insight chart query. */
export type MicrosoftSentinelInsightQueryItemPropertiesReferenceTimeRange = {
	/** Additional query time for looking back. */
	beforeRange?: string | null;
};

/** The insight table query. */
export type MicrosoftSentinelInsightQueryItemPropertiesTableQuery = {
	/** List of insight column definitions. */
	columnsDefinitions?: Array<MicrosoftSentinelInsightQueryItemPropertiesTableQueryColumnsDefinitionsItem> | null;
	/** List of insight queries definitions. */
	queriesDefinitions?: Array<MicrosoftSentinelInsightQueryItemPropertiesTableQueryQueriesDefinitionsItem> | null;
};

export type MicrosoftSentinelInsightQueryItemPropertiesTableQueryColumnsDefinitionsItem =
	{
		/** Insight column header. */
		header?: string | null;
		/** Insights Column type. */
		outputType?: MicrosoftSentinelOutputType | null;
		/** Is query supports deep-link. */
		supportDeepLink?: boolean | null;
	};

export type MicrosoftSentinelInsightQueryItemPropertiesTableQueryQueriesDefinitionsItem =
	{
		/** Insight column header. */
		filter?: string | null;
		/** Insight column header. */
		summarize?: string | null;
		/** Insight column header. */
		project?: string | null;
		/** Insight column header. */
		linkColumnsDefinitions?: Array<MicrosoftSentinelInsightQueryItemPropertiesTableQueryQueriesDefinitionsPropertiesItemsItem> | null;
	};

export type MicrosoftSentinelInsightQueryItemPropertiesTableQueryQueriesDefinitionsPropertiesItemsItem =
	{
		/** Insight Link Definition Projected Name. */
		projectedName?: string | null;
		/** Insight Link Definition Query. */
		Query?: string | null;
	};

/** Query results for table insights query. */
export type MicrosoftSentinelInsightsTableResult = {
	/** Columns Metadata of the table */
	columns?: Array<MicrosoftSentinelInsightsTableResultColumnsItem> | null;
	/** Rows data of the table */
	rows?: Array<Array<string>> | null;
};

export type MicrosoftSentinelInsightsTableResultColumnsItem = {
	/** the type of the column */
	type?: string | null;
	/** the name of the column */
	name?: string | null;
};

/** Instruction steps to enable the connector. */
export type MicrosoftSentinelInstructionStep = {
	/** Gets or sets the instruction step title. */
	title?: string | null;
	/** Gets or sets the instruction step description. */
	description?: string | null;
	/** Gets or sets the instruction step details. */
	instructions?: Array<MicrosoftSentinelInstructionStepDetails> | null;
	/** Gets or sets the inner instruction steps details. For Example: instruction step 1 might contain inner instruction steps: [instruction step 1.1, instruction step 1.2]. */
	innerSteps?: Array<MicrosoftSentinelInstructionStep> | null;
};

/** Instruction step details, to be displayed in the Instructions steps section in the connector's page in Sentinel Portal. */
export type MicrosoftSentinelInstructionStepDetails = {
	/** Gets or sets the instruction type parameters settings. */
	parameters?: MicrosoftSentinelJsonValue | null;
	/** Gets or sets the instruction type name. */
	type?: string | null;
};

/** IoT requirements check properties. */
export type MicrosoftSentinelIoTCheckRequirementsProperties = {
	/** The subscription id to connect to, and get the data from. */
	subscriptionId?: string | null;
};

/** Represents an IoT device entity. */
export type MicrosoftSentinelIoTDeviceEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** IoTDevice entity properties */
	properties?: MicrosoftSentinelIoTDeviceEntityProperties | null;
};

/** IoTDevice entity property bag. */
export type MicrosoftSentinelIoTDeviceEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The ID of the IoT Device in the IoT Hub */
		deviceId?: string | null;
		/** The friendly name of the device */
		deviceName?: string | null;
		/** The source of the device */
		source?: string | null;
		/** The ID of the security agent running on the device */
		iotSecurityAgentId?: MicrosoftSentinelAzureCoreuuid | null;
		/** The type of the device */
		deviceType?: string | null;
		/** The vendor of the device */
		vendor?: string | null;
		/** The ID of the edge device */
		edgeId?: string | null;
		/** The MAC address of the device */
		macAddress?: string | null;
		/** The model of the device */
		model?: string | null;
		/** The serial number of the device */
		serialNumber?: string | null;
		/** The firmware version of the device */
		firmwareVersion?: string | null;
		/** The operating system of the device */
		operatingSystem?: string | null;
		/** The AzureResource entity id of the IoT Hub */
		iotHubEntityId?: string | null;
		/** The Host entity id of this device */
		hostEntityId?: string | null;
		/** The IP entity if of this device */
		ipAddressEntityId?: string | null;
		/** A list of TI contexts attached to the IoTDevice entity. */
		threatIntelligence?: Array<MicrosoftSentinelThreatIntelligence> | null;
		/** A list of protocols of the IoTDevice entity. */
		protocols?: Array<string> | null;
	};

/** Represents an ip entity. */
export type MicrosoftSentinelIpEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Ip entity properties */
	properties?: MicrosoftSentinelIpEntityProperties | null;
};

/** Ip entity property bag. */
export type MicrosoftSentinelIpEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The IP address as string, e.g. 127.0.0.1 (either in Ipv4 or Ipv6) */
		address?: string | null;
		/** The geo-location context attached to the ip entity */
		location?: MicrosoftSentinelGeoLocation | null;
		/** A list of TI contexts attached to the ip entity. */
		threatIntelligence?: Array<MicrosoftSentinelThreatIntelligence> | null;
	};

/** The assignment job */
export type MicrosoftSentinelJob = MicrosoftSentinelProxyResource & {
	/** The job object */
	properties?: MicrosoftSentinelJobProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** List of all the jobs */
export type MicrosoftSentinelJobList = {
	/** The Job items on this page */
	value?: Array<MicrosoftSentinelJob> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The job properties */
export type MicrosoftSentinelJobProperties = {
	/** The time the job completed */
	endTime?: string | null;
	/** List of items published by the job */
	items?: Array<MicrosoftSentinelJobItem> | null;
	/** State of the job */
	provisioningState?: MicrosoftSentinelJobProvisioningState | null;
	/** The time the job started */
	startTime?: string | null;
	/** Message to describe error, if an error exists */
	errorMessage?: string | null;
};

/** The provisioning state of the workspace manager job Succeeded: Succeeded; InProgress: InProgress; Canceled: Canceled; Failed: Failed. */
export type MicrosoftSentinelJobProvisioningState = string;

/** Model for API authentication with JWT. Simple exchange between user name + password to access token. */
export type MicrosoftSentinelJwtAuthModel = MicrosoftSentinelCcpAuthConfig & {
	type?: string | null;
} & {
	/** Token endpoint to request JWT */
	tokenEndpoint?: string | null;
	/** The user name. If user name and password sent in header request we only need to populate the `value` property with the user name (Same as basic auth). If user name and password sent in body request we need to specify the `Key` and `Value`. */
	userName?: { [key: string]: string } | null;
	/** The password */
	password?: { [key: string]: string } | null;
	/** The custom query parameter we want to add once we send request to token endpoint. */
	queryParameters?: { [key: string]: string } | null;
	/** The custom headers we want to add once we send request to token endpoint. */
	headers?: { [key: string]: string } | null;
	/** Flag indicating whether we want to send the user name and password to token endpoint in the headers. */
	isCredentialsInHeaders?: boolean | null;
	/** Flag indicating whether the body request is JSON (header Content-Type = application/json), meaning its a Form URL encoded request (header Content-Type = application/x-www-form-urlencoded). */
	isJsonRequest?: boolean | null;
	/** Request timeout in seconds. */
	requestTimeoutInSeconds?: number | null;
};

/** The intent of the alert. */
export type MicrosoftSentinelKillChainIntent = string;

/** The kind of content the metadata is for. */
export type MicrosoftSentinelKind = string;

/** MCAS (Microsoft Cloud App Security) requirements check properties. */
export type MicrosoftSentinelMCASCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents MCAS (Microsoft Cloud App Security) data connector. */
export type MicrosoftSentinelMCASDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** MCAS (Microsoft Cloud App Security) data connector properties. */
		properties?: MicrosoftSentinelMCASDataConnectorProperties | null;
	};

/** The available data types for MCAS (Microsoft Cloud App Security) data connector. */
export type MicrosoftSentinelMCASDataConnectorDataTypes =
	MicrosoftSentinelAlertsDataTypeOfDataConnector & {
		/** Discovery log data type connection. */
		discoveryLogs?: MicrosoftSentinelDataConnectorDataTypeCommon | null;
	};

/** MCAS (Microsoft Cloud App Security) data connector properties. */
export type MicrosoftSentinelMCASDataConnectorProperties =
	MicrosoftSentinelDataConnectorTenantId & {
		/** The available data types for the connector. */
		dataTypes?: MicrosoftSentinelMCASDataConnectorDataTypes | null;
	};

/** MDATP (Microsoft Defender Advanced Threat Protection) requirements check properties. */
export type MicrosoftSentinelMDATPCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents MDATP (Microsoft Defender Advanced Threat Protection) data connector. */
export type MicrosoftSentinelMDATPDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** MDATP (Microsoft Defender Advanced Threat Protection) data connector properties. */
		properties?: MicrosoftSentinelMDATPDataConnectorProperties | null;
	};

/** MDATP (Microsoft Defender Advanced Threat Protection) data connector properties. */
export type MicrosoftSentinelMDATPDataConnectorProperties = {
	/** The tenant id to connect to, and get the data from. */
	tenantId?: string | null;
	/** The available data types for the connector. */
	dataTypes?: MicrosoftSentinelAlertsDataTypeOfDataConnector | null;
};

/** Microsoft Threat Intelligence requirements check properties. */
export type MicrosoftSentinelMSTICheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents Microsoft Threat Intelligence data connector. */
export type MicrosoftSentinelMSTIDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** Microsoft Threat Intelligence data connector properties. */
		properties?: MicrosoftSentinelMSTIDataConnectorProperties | null;
	};

/** The available data types for Microsoft Threat Intelligence Platforms data connector. */
export type MicrosoftSentinelMSTIDataConnectorDataTypes = {
	/** Data type for Microsoft Threat Intelligence Platforms data connector. */
	microsoftEmergingThreatFeed?: MicrosoftSentinelMstiDataConnectorDataTypesMicrosoftEmergingThreatFeed | null;
};

/** Microsoft Threat Intelligence data connector properties. */
export type MicrosoftSentinelMSTIDataConnectorProperties =
	MicrosoftSentinelDataConnectorTenantId & {
		/** The available data types for the connector. */
		dataTypes?: MicrosoftSentinelMSTIDataConnectorDataTypes | null;
	};

/** MTP (Microsoft Threat Protection) requirements check properties. */
export type MicrosoftSentinelMTPCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents a mail cluster entity. */
export type MicrosoftSentinelMailClusterEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Mail cluster entity properties */
	properties?: MicrosoftSentinelMailClusterEntityProperties | null;
};

/** Mail cluster entity property bag. */
export type MicrosoftSentinelMailClusterEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The mail message IDs that are part of the mail cluster */
		networkMessageIds?: Array<string> | null;
		/** Count of mail messages by DeliveryStatus string representation */
		countByDeliveryStatus?: MicrosoftSentinelJsonValue | null;
		/** Count of mail messages by ThreatType string representation */
		countByThreatType?: MicrosoftSentinelJsonValue | null;
		/** Count of mail messages by ProtectionStatus string representation */
		countByProtectionStatus?: MicrosoftSentinelJsonValue | null;
		/** The threats of mail messages that are part of the mail cluster */
		threats?: Array<string> | null;
		/** The query that was used to identify the messages of the mail cluster */
		query?: string | null;
		/** The query time */
		queryTime?: string | null;
		/** The number of mail messages that are part of the mail cluster */
		mailCount?: number | null;
		/** Is this a volume anomaly mail cluster */
		isVolumeAnomaly?: boolean | null;
		/** The source of the mail cluster (default is 'O365 ATP') */
		source?: string | null;
		/** The id of the cluster source */
		clusterSourceIdentifier?: string | null;
		/** The type of the cluster source */
		clusterSourceType?: string | null;
		/** The cluster query start time */
		clusterQueryStartTime?: string | null;
		/** The cluster query end time */
		clusterQueryEndTime?: string | null;
		/** The cluster group */
		clusterGroup?: string | null;
	};

/** Represents a mail message entity. */
export type MicrosoftSentinelMailMessageEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Mail message entity properties */
	properties?: MicrosoftSentinelMailMessageEntityProperties | null;
};

/** Mail message entity property bag. */
export type MicrosoftSentinelMailMessageEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The File entity ids of this mail message's attachments */
		fileEntityIds?: Array<string> | null;
		/** The recipient of this mail message. Note that in case of multiple recipients the mail message is forked and each copy has one recipient */
		recipient?: string | null;
		/** The Urls contained in this mail message */
		urls?: Array<string> | null;
		/** The threats of this mail message */
		threats?: Array<string> | null;
		/** The p1 sender's email address */
		p1Sender?: string | null;
		/** The p1 sender's display name */
		p1SenderDisplayName?: string | null;
		/** The p1 sender's domain */
		p1SenderDomain?: string | null;
		/** The sender's IP address */
		senderIP?: string | null;
		/** The p2 sender's email address */
		p2Sender?: string | null;
		/** The p2 sender's display name */
		p2SenderDisplayName?: string | null;
		/** The p2 sender's domain */
		p2SenderDomain?: string | null;
		/** The receive date of this message */
		receiveDate?: string | null;
		/** The network message id of this mail message */
		networkMessageId?: MicrosoftSentinelAzureCoreuuid | null;
		/** The internet message id of this mail message */
		internetMessageId?: string | null;
		/** The subject of this mail message */
		subject?: string | null;
		/** The language of this mail message */
		language?: string | null;
		/** The threat detection methods */
		threatDetectionMethods?: Array<string> | null;
		/** The bodyFingerprintBin1 */
		bodyFingerprintBin1?: number | null;
		/** The bodyFingerprintBin2 */
		bodyFingerprintBin2?: number | null;
		/** The bodyFingerprintBin3 */
		bodyFingerprintBin3?: number | null;
		/** The bodyFingerprintBin4 */
		bodyFingerprintBin4?: number | null;
		/** The bodyFingerprintBin5 */
		bodyFingerprintBin5?: number | null;
		/** The directionality of this mail message */
		antispamDirection?: MicrosoftSentinelAntispamMailDirection | null;
		/** The delivery action of this mail message like Delivered, Blocked, Replaced etc */
		deliveryAction?: MicrosoftSentinelDeliveryAction | null;
		/** The delivery location of this mail message like Inbox, JunkFolder etc */
		deliveryLocation?: MicrosoftSentinelDeliveryLocation | null;
	};

/** Represents a mailbox entity. */
export type MicrosoftSentinelMailboxEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Mailbox entity properties */
	properties?: MicrosoftSentinelMailboxEntityProperties | null;
};

/** Mailbox entity property bag. */
export type MicrosoftSentinelMailboxEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The mailbox's primary address */
		mailboxPrimaryAddress?: string | null;
		/** The mailbox's display name */
		displayName?: string | null;
		/** The mailbox's UPN */
		upn?: string | null;
		/** The AzureAD identifier of mailbox. Similar to AadUserId in account entity but this property is specific to mailbox object on office side */
		externalDirectoryObjectId?: MicrosoftSentinelAzureCoreuuid | null;
	};

/** Represents a malware entity. */
export type MicrosoftSentinelMalwareEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** File entity properties */
	properties?: MicrosoftSentinelMalwareEntityProperties | null;
};

/** Malware entity property bag. */
export type MicrosoftSentinelMalwareEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The malware category by the vendor, e.g. Trojan */
		category?: string | null;
		/** List of linked file entity identifiers on which the malware was found */
		fileEntityIds?: Array<string> | null;
		/** The malware name by the vendor, e.g. Win32/Toga!rfn */
		malwareName?: string | null;
		/** List of linked process entity identifiers on which the malware was found. */
		processEntityIds?: Array<string> | null;
	};

/** Grouping matching method. When method is Selected at least one of groupByEntities, groupByAlertDetails, groupByCustomDetails must be provided and not empty. AllEntities: Grouping alerts into a single incident if all the entities match; AnyAlert: Grouping any alerts triggered by this rule into a single incident; Selected: Grouping alerts into a single incident if the selected entities, custom de... */
export type MicrosoftSentinelMatchingMethod = string;

/** Operator used for list of dependencies in criteria array. AND: AND; OR: OR. */
export type MicrosoftSentinelMetadataDependencyOperator = string;

/** List of all the metadata. */
export type MicrosoftSentinelMetadataList = {
	/** The MetadataModel items on this page */
	value?: Array<MicrosoftSentinelMetadataModel> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Metadata resource definition. */
export type MicrosoftSentinelMetadataModel = MicrosoftSentinelProxyResource & {
	/** Metadata properties */
	properties?: MicrosoftSentinelMetadataProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** MicrosoftPurviewInformationProtection requirements check properties. */
export type MicrosoftSentinelMicrosoftPurviewInformationProtectionCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents MicrosoftSecurityIncidentCreation rule. */
export type MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRule =
	MicrosoftSentinelAlertRule & {
		kind?: string | null;
	} & {
		/** MicrosoftSecurityIncidentCreation rule properties */
		properties?: MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleProperties | null;
	};

/** MicrosoftSecurityIncidentCreation rule common property bag. */
export type MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleCommonProperties =
	{
		/** the alerts' displayNames on which the cases will be generated */
		displayNamesFilter?: Array<string> | null;
		/** the alerts' displayNames on which the cases will not be generated */
		displayNamesExcludeFilter?: Array<string> | null;
		/** The alerts' productName on which the cases will be generated */
		productFilter?: MicrosoftSentinelMicrosoftSecurityProductName | null;
		/** the alerts' severities on which the cases will be generated */
		severitiesFilter?: Array<MicrosoftSentinelAlertSeverity> | null;
	};

/** MicrosoftSecurityIncidentCreation rule property bag. */
export type MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleProperties =
	MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleCommonProperties & {
		/** The Name of the alert rule template used to create this rule. */
		alertRuleTemplateName?: string | null;
		/** The description of the alert rule. */
		description?: string | null;
		/** The display name for alerts created by this alert rule. */
		displayName?: string | null;
		/** Determines whether this alert rule is enabled or disabled. */
		enabled?: boolean | null;
		/** The last time that this alert has been modified. */
		lastModifiedUtc?: string | null;
	};

/** Represents MicrosoftSecurityIncidentCreation rule template. */
export type MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleTemplate =
	MicrosoftSentinelAlertRuleTemplate & {
		kind?: string | null;
	} & {
		/** MicrosoftSecurityIncidentCreation rule template properties */
		properties?: MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleTemplateProperties | null;
	};

/** MicrosoftSecurityIncidentCreation rule template properties */
export type MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleTemplateProperties =
	MicrosoftSentinelAlertRuleTemplatePropertiesBase & {
		/** the alerts' displayNames on which the cases will be generated */
		displayNamesFilter?: Array<string> | null;
		/** the alerts' displayNames on which the cases will not be generated */
		displayNamesExcludeFilter?: Array<string> | null;
		/** The alerts' productName on which the cases will be generated */
		productFilter?: MicrosoftSentinelMicrosoftSecurityProductName | null;
		/** the alerts' severities on which the cases will be generated */
		severitiesFilter?: Array<MicrosoftSentinelAlertSeverity> | null;
	};

/** The alerts' productName on which the cases will be generated Microsoft Cloud App Security: Microsoft Cloud App Security; Azure Security Center: Azure Security Center; Azure Advanced Threat Protection: Azure Advanced Threat Protection; Azure Active Directory Identity Protection: Azure Active Directory Identity Protection; Azure Security Center for IoT: Azure Security Center for IoT. */
export type MicrosoftSentinelMicrosoftSecurityProductName = string;

/** The current mode of the workspace manager configuration Enabled: The workspace manager configuration is enabled; Disabled: The workspace manager configuration is disabled. */
export type MicrosoftSentinelMode = string;

/** Data type for Microsoft Threat Intelligence Platforms data connector. */
export type MicrosoftSentinelMstiDataConnectorDataTypesMicrosoftEmergingThreatFeed =
	MicrosoftSentinelDataConnectorDataTypeCommon & {
		/** The lookback period for the feed to be imported. */
		lookbackPeriod?: string | null;
	};

/** Model for API authentication with no authentication method - public API. */
export type MicrosoftSentinelNoneAuthModel = MicrosoftSentinelCcpAuthConfig & {
	type?: string | null;
};

/** Model for API authentication with OAuth2. */
export type MicrosoftSentinelOAuthModel = MicrosoftSentinelCcpAuthConfig & {
	type?: string | null;
} & {
	/** The user's authorization code. */
	authorizationCode?: string | null;
	/** The Application (client) secret that the OAuth provider assigned to your app. */
	clientSecret?: string | null;
	/** The Application (client) ID that the OAuth provider assigned to your app. */
	clientId?: string | null;
	/** Indicating whether we want to send the clientId and clientSecret to token endpoint in the headers. */
	isCredentialsInHeaders?: boolean | null;
	/** The Application (client) Scope that the OAuth provider assigned to your app. */
	scope?: string | null;
	/** The Application redirect url that the user config in the OAuth provider. */
	redirectUri?: string | null;
	/** The grant type, usually will be 'authorization code'. */
	grantType?: string | null;
	/** The token endpoint. Defines the OAuth2 refresh token. */
	tokenEndpoint?: string | null;
	/** The token endpoint headers. */
	tokenEndpointHeaders?: { [key: string]: string } | null;
	/** The token endpoint query parameters. */
	tokenEndpointQueryParameters?: { [key: string]: string } | null;
	/** The authorization endpoint. */
	authorizationEndpoint?: string | null;
	/** The authorization endpoint headers. */
	authorizationEndpointHeaders?: { [key: string]: string } | null;
	/** The authorization endpoint query parameters. */
	authorizationEndpointQueryParameters?: { [key: string]: string } | null;
	/** A value indicating whether it's a JWT flow. */
	isJwtBearerFlow?: boolean | null;
	/** Access token prepend. Default is 'Bearer'. */
	accessTokenPrepend?: string | null;
};

/** The operating system type. Linux: Host with Linux operating system; Windows: Host with Windows operating system; Android: Host with Android operating system; IOS: Host with IOS operating system; Unknown: Host with Unknown operating system. */
export type MicrosoftSentinelOSFamily = string;

/** Office365 Project requirements check properties. */
export type MicrosoftSentinelOffice365ProjectCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** OfficeATP (Office 365 Advanced Threat Protection) requirements check properties. */
export type MicrosoftSentinelOfficeATPCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Consent for Office365 tenant that already made. */
export type MicrosoftSentinelOfficeConsent = MicrosoftSentinelProxyResource & {
	/** Office consent properties */
	properties?: MicrosoftSentinelOfficeConsentProperties | null;
};

/** List of all the office365 consents. */
export type MicrosoftSentinelOfficeConsentList = {
	/** The OfficeConsent items on this page */
	value?: Array<MicrosoftSentinelOfficeConsent> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Consent property bag. */
export type MicrosoftSentinelOfficeConsentProperties = {
	/** The tenantId of the Office365 with the consent. */
	tenantId?: string | null;
	/** Help to easily cascade among the data layers. */
	consentId?: string | null;
};

/** Represents office data connector. */
export type MicrosoftSentinelOfficeDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** Office data connector properties. */
		properties?: MicrosoftSentinelOfficeDataConnectorProperties | null;
	};

/** The available data types for office data connector. */
export type MicrosoftSentinelOfficeDataConnectorDataTypes = {
	/** Exchange data type connection. */
	exchange?: MicrosoftSentinelOfficeDataConnectorDataTypesExchange | null;
	/** SharePoint data type connection. */
	sharePoint?: MicrosoftSentinelOfficeDataConnectorDataTypesSharePoint | null;
	/** Teams data type connection. */
	teams?: MicrosoftSentinelOfficeDataConnectorDataTypesTeams | null;
};

/** Exchange data type connection. */
export type MicrosoftSentinelOfficeDataConnectorDataTypesExchange =
	MicrosoftSentinelDataConnectorDataTypeCommon;

/** SharePoint data type connection. */
export type MicrosoftSentinelOfficeDataConnectorDataTypesSharePoint =
	MicrosoftSentinelDataConnectorDataTypeCommon;

/** Teams data type connection. */
export type MicrosoftSentinelOfficeDataConnectorDataTypesTeams =
	MicrosoftSentinelDataConnectorDataTypeCommon;

/** Office data connector properties. */
export type MicrosoftSentinelOfficeDataConnectorProperties =
	MicrosoftSentinelDataConnectorTenantId & {
		/** The available data types for the connector. */
		dataTypes?: MicrosoftSentinelOfficeDataConnectorDataTypes | null;
	};

/** OfficeIRM (Microsoft Insider Risk Management) requirements check properties. */
export type MicrosoftSentinelOfficeIRMCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Office PowerBI requirements check properties. */
export type MicrosoftSentinelOfficePowerBICheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Operation provided by provider */
export type MicrosoftSentinelOperation = {
	/** Properties of the operation */
	display?: MicrosoftSentinelOperationDisplay | null;
	/** Name of the operation */
	name?: string | null;
	/** The origin of the operation */
	origin?: string | null;
	/** Indicates whether the operation is a data action */
	isDataAction?: boolean | null;
};

/** Properties of the operation */
export type MicrosoftSentinelOperationDisplay = {
	/** Description of the operation */
	description?: string | null;
	/** Operation name */
	operation?: string | null;
	/** Provider name */
	provider?: string | null;
	/** Resource name */
	resource?: string | null;
};

/** Lists the operations available in the SecurityInsights RP. */
export type MicrosoftSentinelOperationsList = {
	/** URL to fetch the next set of operations. */
	nextLink?: string | null;
	/** Array of operations */
	value?: Array<MicrosoftSentinelOperation> | null;
};

/** Represents an operator in a ConditionClause. */
export type MicrosoftSentinelOperator = string;

/** Model for API authentication for Oracle. */
export type MicrosoftSentinelOracleAuthModel =
	MicrosoftSentinelCcpAuthConfig & {
		type?: string | null;
	} & {
		/** Oracle tenant ID */
		tenantId?: string | null;
		/** Oracle user ID */
		userId?: string | null;
		/** Public Fingerprint */
		publicFingerprint?: string | null;
		/** Content of the PRM file */
		pemFile?: string | null;
	};

/** The type of the owner the hunt is assigned to. Unknown: The hunt owner type is unknown; User: The hunt owner type is an AAD user; Group: The hunt owner type is an AAD group. */
export type MicrosoftSentinelOwnerType = string;

/** The package kind Solution: Solution; Standalone: Standalone. */
export type MicrosoftSentinelPackageKind = string;

export type MicrosoftSentinelPlaybookActionProperties = {
	/** The resource id of the playbook resource. */
	logicAppResourceId?: string | null;
	/** The tenant id of the playbook resource. */
	tenantId?: MicrosoftSentinelAzureCoreuuid | null;
};

/** The available data types for Microsoft Defender for Threat Intelligence Premium data connector. */
export type MicrosoftSentinelPremiumMdtiDataConnectorDataTypes = {
	/** Data type for Microsoft Defender for Threat Intelligence Premium data connector. */
	connector?: MicrosoftSentinelPremiumMdtiDataConnectorDataTypesConnector | null;
};

/** Data type for Microsoft Defender for Threat Intelligence Premium data connector. */
export type MicrosoftSentinelPremiumMdtiDataConnectorDataTypesConnector =
	MicrosoftSentinelDataConnectorDataTypeCommon;

/** Microsoft Defender for Threat Intelligence Premium data connector properties. */
export type MicrosoftSentinelPremiumMdtiDataConnectorProperties =
	MicrosoftSentinelDataConnectorTenantId & {
		/** The lookback period for the feed to be imported. The date-time to begin importing the feed from, for example: 2024-01-01T00:00:00.000Z. */
		lookbackPeriod?: string | null;
		/** The flag to indicate whether the tenant has the premium SKU required to access this connector. */
		requiredSKUsPresent?: boolean | null;
		/** The available data types for the connector. */
		dataTypes?: MicrosoftSentinelPremiumMdtiDataConnectorDataTypes | null;
	};

/** Represents Microsoft Defender for Threat Intelligence Premium data connector. */
export type MicrosoftSentinelPremiumMicrosoftDefenderForThreatIntelligence =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** Microsoft Defender for Threat Intelligence Premium data connector properties. */
		properties?: MicrosoftSentinelPremiumMdtiDataConnectorProperties | null;
	};

/** Represents a process entity. */
export type MicrosoftSentinelProcessEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Process entity properties */
	properties?: MicrosoftSentinelProcessEntityProperties | null;
};

/** Process entity property bag. */
export type MicrosoftSentinelProcessEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The account entity id running the processes. */
		accountEntityId?: string | null;
		/** The command line used to create the process */
		commandLine?: string | null;
		/** The time when the process started to run */
		creationTimeUtc?: string | null;
		/** The elevation token associated with the process. */
		elevationToken?: MicrosoftSentinelElevationToken | null;
		/** The host entity id on which the process was running */
		hostEntityId?: string | null;
		/** The session entity id in which the process was running */
		hostLogonSessionEntityId?: string | null;
		/** Image file entity id */
		imageFileEntityId?: string | null;
		/** The parent process entity id. */
		parentProcessEntityId?: string | null;
		/** The process ID */
		processId?: string | null;
	};

/** Describes an automation rule condition that evaluates an array property's value change */
export type MicrosoftSentinelPropertyArrayChangedConditionProperties =
	MicrosoftSentinelAutomationRuleCondition & {
		conditionType?: string | null;
	} & {
		conditionProperties?: MicrosoftSentinelAutomationRulePropertyArrayChangedValuesCondition | null;
	};

/** Describes an automation rule condition that evaluates an array property's value */
export type MicrosoftSentinelPropertyArrayConditionProperties =
	MicrosoftSentinelAutomationRuleCondition & {
		conditionType?: string | null;
	} & {
		conditionProperties?: MicrosoftSentinelAutomationRulePropertyArrayValuesCondition | null;
	};

/** Describes an automation rule condition that evaluates a property's value change */
export type MicrosoftSentinelPropertyChangedConditionProperties =
	MicrosoftSentinelAutomationRuleCondition & {
		conditionType?: string | null;
	} & {
		conditionProperties?: MicrosoftSentinelAutomationRulePropertyValuesChangedCondition | null;
	};

/** Describes an automation rule condition that evaluates a property's value */
export type MicrosoftSentinelPropertyConditionProperties =
	MicrosoftSentinelAutomationRuleCondition & {
		conditionType?: string | null;
	} & {
		conditionProperties?: MicrosoftSentinelAutomationRulePropertyValuesCondition | null;
	};

/** The scope on which the user should have permissions, in order to be able to create connections. Subscription: Subscription; ResourceGroup: ResourceGroup; Workspace: Workspace. */
export type MicrosoftSentinelProviderPermissionsScope = string;

/** The triggered analytics rule run provisioning state Accepted: Accepted; InProgress: InProgress; Succeeded: Succeeded; Failed: Failed; Canceled: Canceled. */
export type MicrosoftSentinelProvisioningState = string;

/** The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location */
export type MicrosoftSentinelProxyResource = MicrosoftSentinelResource;

/** Information regarding pull request for protected branches. */
export type MicrosoftSentinelPullRequest = {
	/** URL of pull request */
	url?: string | null;
	/** State of the pull request */
	state?: MicrosoftSentinelPullRequestState | null;
};

/** Status of the pull request. Open: Open; Closed: Closed. */
export type MicrosoftSentinelPullRequestState = string;

/** PurviewAudit requirements check properties. */
export type MicrosoftSentinelPurviewAuditCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents a condition used to query for TI objects. */
export type MicrosoftSentinelQueryCondition = {
	/** The STIX type for the objects returned by this query. */
	stixObjectType?: string | null;
	/** The list of clauses to be evaluated in disjunction or conjunction base on the specified top level connective operator. */
	clauses?: Array<MicrosoftSentinelConditionClause> | null;
	/** The top level connective operator for this condition. */
	conditionConnective?: MicrosoftSentinelConnective | null;
};

/** Describes the query properties */
export type MicrosoftSentinelQueryProperties = {
	/** Represents a condition used to query for TI objects. */
	condition?: MicrosoftSentinelConditionProperties | null;
};

/** Specifies how to sort the query results. */
export type MicrosoftSentinelQuerySortBy = {
	/** The direction to sort the results by. */
	direction?: MicrosoftSentinelSortingDirection | null;
	/** Represents the field to sort the results by. */
	field?: string | null;
};

/** Recommendation object. */
export type MicrosoftSentinelRecommendation = MicrosoftSentinelProxyResource & {
	/** Recommendation properties object. */
	properties?: MicrosoftSentinelRecommendationProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** A list of recommendations */
export type MicrosoftSentinelRecommendationList = {
	/** The Recommendation items on this page */
	value?: Array<MicrosoftSentinelRecommendation> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Recommendation Fields Properties to update. */
export type MicrosoftSentinelRecommendationPatchProperties = {
	/** State of the recommendation. */
	state?: MicrosoftSentinelState | null;
};

/** Recommendation properties object. */
export type MicrosoftSentinelRecommendationProperties = {
	/** Id of the recommendation type. */
	recommendationTypeId?: string | null;
	/** State of the recommendation. */
	state?: MicrosoftSentinelState | null;
	/** Title of the recommendation. */
	title?: string | null;
	/** Description of the recommendation. */
	description?: string | null;
	/** The time stamp (UTC) when the recommendation was created. */
	creationTimeUtc?: string | null;
	/** The time stamp (UTC) when the recommendation was last evaluated. */
	lastEvaluatedTimeUtc?: string | null;
	/** The time stamp (UTC) when the recommendation was last modified. */
	lastModifiedTimeUtc?: string | null;
	/** List of suggestions to take for this recommendation. */
	suggestions?: Array<MicrosoftSentinelRecommendedSuggestion> | null;
	/** Id of the resource this recommendation refers to. */
	resourceId?: string | null;
	/** Collection of additional properties for the recommendation. */
	additionalProperties?: { [key: string]: string } | null;
};

/** What suggestions should be taken to complete the recommendation. */
export type MicrosoftSentinelRecommendedSuggestion = {
	/** Id of the suggestion type. */
	suggestionTypeId?: string | null;
	/** Title of the suggestion. */
	title?: string | null;
	/** Description of the suggestion. */
	description?: string | null;
	/** Action of the suggestion. */
	action?: string | null;
	/** Collection of additional properties for the suggestion. */
	additionalProperties?: { [key: string]: string } | null;
};

/** Reevaluate response object. */
export type MicrosoftSentinelReevaluateResponse = {
	/** The time stamp (UTC) when the recommendation was last evaluated. */
	lastEvaluatedTimeUtc?: string | null;
};

/** the hive that holds the registry key. HKEY_LOCAL_MACHINE: HKEY_LOCAL_MACHINE; HKEY_CLASSES_ROOT: HKEY_CLASSES_ROOT; HKEY_CURRENT_CONFIG: HKEY_CURRENT_CONFIG; HKEY_USERS: HKEY_USERS; HKEY_CURRENT_USER_LOCAL_SETTINGS: HKEY_CURRENT_USER_LOCAL_SETTINGS; HKEY_PERFORMANCE_DATA: HKEY_PERFORMANCE_DATA; HKEY_PERFORMANCE_NLSTEXT: HKEY_PERFORMANCE_NLSTEXT; HKEY_PERFORMANCE_TEXT: HKEY_PERFORMANCE_TEXT; HKE... */
export type MicrosoftSentinelRegistryHive = string;

/** Represents a registry key entity. */
export type MicrosoftSentinelRegistryKeyEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** RegistryKey entity properties */
	properties?: MicrosoftSentinelRegistryKeyEntityProperties | null;
};

/** RegistryKey entity property bag. */
export type MicrosoftSentinelRegistryKeyEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** the hive that holds the registry key. */
		hive?: MicrosoftSentinelRegistryHive | null;
		/** The registry key path. */
		key?: string | null;
	};

/** Represents a registry value entity. */
export type MicrosoftSentinelRegistryValueEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** RegistryKey entity properties */
	properties?: MicrosoftSentinelRegistryValueEntityProperties | null;
};

/** RegistryValue entity property bag. */
export type MicrosoftSentinelRegistryValueEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The registry key entity id. */
		keyEntityId?: string | null;
		/** String formatted representation of the value data. */
		valueData?: string | null;
		/** The registry value name. */
		valueName?: string | null;
		/** Specifies the data types to use when storing values in the registry, or identifies the data type of a value in the registry. */
		valueType?: MicrosoftSentinelRegistryValueKind | null;
	};

/** Specifies the data types to use when storing values in the registry, or identifies the data type of a value in the registry. None: None; Unknown: Unknown value type; String: String value type; ExpandString: ExpandString value type; Binary: Binary value type; DWord: DWord value type; MultiString: MultiString value type; QWord: QWord value type. */
export type MicrosoftSentinelRegistryValueKind = string;

/** Represents a relation between two resources */
export type MicrosoftSentinelRelation = MicrosoftSentinelProxyResource & {
	/** Relation properties */
	properties?: MicrosoftSentinelRelationProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** List of relations. */
export type MicrosoftSentinelRelationList = {
	/** The Relation items on this page */
	value?: Array<MicrosoftSentinelRelation> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Relation property bag. */
export type MicrosoftSentinelRelationProperties = {
	/** The resource ID of the related resource */
	relatedResourceId?: string | null;
	/** The name of the related resource */
	relatedResourceName?: string | null;
	/** The resource type of the related resource */
	relatedResourceType?: string | null;
	/** The resource kind of the related resource */
	relatedResourceKind?: string | null;
};

/** Represents a relationship in Azure Security Insights. */
export type MicrosoftSentinelRelationship = MicrosoftSentinelTIObject & {
	kind?: string | null;
};

/** An object used to help follow relationships from this object to other STIX objects. */
export type MicrosoftSentinelRelationshipHint = {
	fieldName?: string | null;
	source?: string | null;
};

/** Represents a repository. */
export type MicrosoftSentinelRepo = {
	/** The url to access the repository. */
	url?: string | null;
	/** The name of the repository. */
	fullName?: string | null;
	/** The installation id of the repository. */
	installationId?: number | null;
	/** Array of branches. */
	branches?: Array<string> | null;
};

/** List all the source controls. */
export type MicrosoftSentinelRepoList = {
	/** The Repo items on this page */
	value?: Array<MicrosoftSentinelRepo> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The type of repository. Github: Github; AzureDevOps: AzureDevOps. */
export type MicrosoftSentinelRepoType = string;

/** metadata of a repository. */
export type MicrosoftSentinelRepository = {
	/** Url of repository. */
	url?: string | null;
	/** Branch name of repository. */
	branch?: string | null;
	/** Display url of repository. */
	displayUrl?: string | null;
	/** Url to access repository action logs. */
	deploymentLogsUrl?: string | null;
};

/** Credentials to access repository. */
export type MicrosoftSentinelRepositoryAccess = {
	/** The kind of repository access credentials */
	kind?: MicrosoftSentinelRepositoryAccessKind | null;
	/** OAuth Code. Required when `kind` is `OAuth` */
	code?: string | null;
	/** OAuth State. Required when `kind` is `OAuth` */
	state?: string | null;
	/** OAuth ClientId. Required when `kind` is `OAuth` */
	clientId?: string | null;
	/** Personal Access Token. Required when `kind` is `PAT` */
	token?: string | null;
	/** Application installation ID. Required when `kind` is `App`. Supported by `GitHub` only. */
	installationId?: string | null;
};

/** The kind of repository access credentials OAuth: OAuth; PAT: PAT; App: App. */
export type MicrosoftSentinelRepositoryAccessKind = string;

/** Credentials to access repository. */
export type MicrosoftSentinelRepositoryAccessObject = {
	/** RepositoryAccess properties */
	repositoryAccess?: MicrosoftSentinelRepositoryAccess | null;
};

/** Resources created in user's repository for the source-control. */
export type MicrosoftSentinelRepositoryResourceInfo = {
	/** The webhook object created for the source-control. */
	webhook?: MicrosoftSentinelWebhook | null;
	/** Resources created in GitHub for this source-control. */
	gitHubResourceInfo?: MicrosoftSentinelGitHubResourceInfo | null;
	/** Resources created in Azure DevOps for this source-control. */
	azureDevOpsResourceInfo?: MicrosoftSentinelAzureDevOpsResourceInfo | null;
};

/** Common fields that are returned in the response for all Azure Resource Manager resources */
export type MicrosoftSentinelResource = {
	/** Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}" */
	id?: string | null;
	/** The name of the resource */
	name?: string | null;
	/** The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts" */
	type?: string | null;
	/** Azure Resource Manager metadata containing createdBy and modifiedBy information. */
	systemData?: MicrosoftSentinelSystemData | null;
};

/** Required permissions for the connector resource provider that define in ResourceProviders. For more information about the permissions see <see href="https://docs.microsoft.com/en-us/azure/role-based-access-control/role-definitions#actions-format">here</see>. */
export type MicrosoftSentinelResourceProviderRequiredPermissions = {
	/** Gets or sets a value indicating whether the permission is read action (GET). */
	read?: boolean | null;
	/** Gets or sets a value indicating whether the permission is write action (PUT or PATCH). */
	write?: boolean | null;
	/** Gets or sets a value indicating whether the permission is delete action (DELETE). */
	delete?: boolean | null;
	/** Gets or sets a value indicating whether the permission is custom actions (POST). */
	action?: boolean | null;
};

/** Represents Rest Api Poller data connector. */
export type MicrosoftSentinelRestApiPollerDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** Rest Api Poller data connector properties. */
		properties?: MicrosoftSentinelRestApiPollerDataConnectorProperties | null;
	};

/** Rest Api Poller data connector properties. */
export type MicrosoftSentinelRestApiPollerDataConnectorProperties = {
	/** The connector definition name (the dataConnectorDefinition resource id). */
	connectorDefinitionName?: string | null;
	/** The a authentication model. */
	auth?: MicrosoftSentinelCcpAuthConfigVariants | null;
	/** The request configuration. */
	request?: MicrosoftSentinelRestApiPollerRequestConfig | null;
	/** The DCR related properties. */
	dcrConfig?: MicrosoftSentinelDCRConfiguration | null;
	/** Indicates whether the connector is active or not. */
	isActive?: boolean | null;
	/** The Log Analytics table destination. */
	dataType?: string | null;
	/** The response configuration. */
	response?: MicrosoftSentinelCcpResponseConfig | null;
	/** The paging configuration. */
	paging?: MicrosoftSentinelRestApiPollerRequestPagingConfig | null;
	/** The add on attributes. The key name will become attribute name (a column) and the value will become the attribute value in the payload. */
	addOnAttributes?: { [key: string]: string } | null;
};

/** The request configuration. */
export type MicrosoftSentinelRestApiPollerRequestConfig = {
	/** The API endpoint. */
	apiEndpoint?: string | null;
	/** The Rate limit queries per second for the request.. */
	rateLimitQPS?: number | null;
	/** The query window in minutes for the request. */
	queryWindowInMin?: number | null;
	/** The HTTP method, default value GET. */
	httpMethod?: MicrosoftSentinelHttpMethodVerb | null;
	/** The query time format. A remote server can have a query to pull data from range 'start' to 'end'. This property indicate what is the expected time format the remote server know to parse. */
	queryTimeFormat?: string | null;
	/** The retry count. */
	retryCount?: number | null;
	/** The timeout in seconds. */
	timeoutInSeconds?: number | null;
	/** Flag to indicate if HTTP POST payload is in JSON format (vs form-urlencoded). */
	isPostPayloadJson?: boolean | null;
	/** The header for the request for the remote server. */
	headers?: { [key: string]: string } | null;
	/** The HTTP query parameters to RESTful API. */
	queryParameters?: { [key: string]: MicrosoftSentinelJsonValue } | null;
	/** the query parameters template. Defines the query parameters template to use when passing query parameters in advanced scenarios. */
	queryParametersTemplate?: string | null;
	/** The query parameter name which the remote server expect to start query. This property goes hand to hand with `endTimeAttributeName`. */
	startTimeAttributeName?: string | null;
	/** The query parameter name which the remote server expect to end query. This property goes hand to hand with `startTimeAttributeName` */
	endTimeAttributeName?: string | null;
	/** The query parameter name which we need to send the server for query logs in time interval. Should be defined with `queryTimeIntervalPrepend` and `queryTimeIntervalDelimiter` */
	queryTimeIntervalAttributeName?: string | null;
	/** The string prepend to the value of the query parameter in `queryTimeIntervalAttributeName`. */
	queryTimeIntervalPrepend?: string | null;
	/** The delimiter string between 2 QueryTimeFormat in the query parameter `queryTimeIntervalAttributeName`. */
	queryTimeIntervalDelimiter?: string | null;
};

/** The request paging configuration. */
export type MicrosoftSentinelRestApiPollerRequestPagingConfig = {
	/** Type of paging */
	pagingType?: MicrosoftSentinelRestApiPollerRequestPagingKind | null;
	/** Page size */
	pageSize?: number | null;
	/** Page size parameter name */
	pageSizeParameterName?: string | null;
};

/** Type of paging LinkHeader: LinkHeader; NextPageToken: NextPageToken; NextPageUrl: NextPageUrl; PersistentToken: PersistentToken; PersistentLinkHeader: PersistentLinkHeader; Offset: Offset; CountBasedPaging: CountBasedPaging. */
export type MicrosoftSentinelRestApiPollerRequestPagingKind = string;

/** Billing statistic about the Microsoft Sentinel solution for SAP Usage */
export type MicrosoftSentinelSapSolutionUsageStatistic =
	MicrosoftSentinelBillingStatistic & {
		kind?: string | null;
	} & {
		/** The SAP solution usage object */
		properties?: MicrosoftSentinelSapSolutionUsageStatisticProperties | null;
	};

/** Properties of the billing statistic about the Microsoft Sentinel solution for SAP usage */
export type MicrosoftSentinelSapSolutionUsageStatisticProperties = {
	/** The latest count of active SAP system IDs under the Microsoft Sentinel solution for SAP Usage */
	activeSystemIdCount?: number | null;
};

/** Represents scheduled alert rule. */
export type MicrosoftSentinelScheduledAlertRule = MicrosoftSentinelAlertRule & {
	kind?: string | null;
} & {
	/** Scheduled alert rule properties */
	properties?: MicrosoftSentinelScheduledAlertRuleProperties | null;
};

/** Scheduled alert rule template property bag. */
export type MicrosoftSentinelScheduledAlertRuleCommonProperties = {
	/** The query that creates alerts for this rule. */
	query?: string | null;
	/** The frequency (in ISO 8601 duration format) for this alert rule to run. */
	queryFrequency?: string | null;
	/** The period (in ISO 8601 duration format) that this alert rule looks at. */
	queryPeriod?: string | null;
	/** The severity for alerts created by this alert rule. */
	severity?: MicrosoftSentinelAlertSeverity | null;
	/** The operation against the threshold that triggers alert rule. */
	triggerOperator?: MicrosoftSentinelTriggerOperator | null;
	/** The threshold triggers this alert rule. */
	triggerThreshold?: number | null;
	/** The event grouping settings. */
	eventGroupingSettings?: MicrosoftSentinelEventGroupingSettings | null;
	/** Dictionary of string key-value pairs of columns to be attached to the alert */
	customDetails?: { [key: string]: string } | null;
	/** Array of the entity mappings of the alert rule */
	entityMappings?: Array<MicrosoftSentinelEntityMapping> | null;
	/** The alert details override settings */
	alertDetailsOverride?: MicrosoftSentinelAlertDetailsOverride | null;
};

/** Scheduled alert rule base property bag. */
export type MicrosoftSentinelScheduledAlertRuleProperties =
	MicrosoftSentinelScheduledAlertRuleCommonProperties & {
		/** The Name of the alert rule template used to create this rule. */
		alertRuleTemplateName?: string | null;
		/** The version of the alert rule template used to create this rule - in format <a.b.c>, where all are numbers, for example 0 <1.0.2> */
		templateVersion?: string | null;
		/** The description of the alert rule. */
		description?: string | null;
		/** The display name for alerts created by this alert rule. */
		displayName?: string | null;
		/** Determines whether this alert rule is enabled or disabled. */
		enabled?: boolean | null;
		/** The last time that this alert rule has been modified. */
		lastModifiedUtc?: string | null;
		/** The suppression (in ISO 8601 duration format) to wait since last time this alert rule been triggered. */
		suppressionDuration?: string | null;
		/** Determines whether the suppression for this alert rule is enabled or disabled. */
		suppressionEnabled?: boolean | null;
		/** The tactics of the alert rule */
		tactics?: Array<MicrosoftSentinelAttackTactic> | null;
		/** The techniques of the alert rule */
		techniques?: Array<string> | null;
		/** The settings of the incidents that created from alerts triggered by this analytics rule */
		incidentConfiguration?: MicrosoftSentinelIncidentConfiguration | null;
	};

/** Represents scheduled alert rule template. */
export type MicrosoftSentinelScheduledAlertRuleTemplate =
	MicrosoftSentinelAlertRuleTemplate & {
		kind?: string | null;
	} & {
		/** Scheduled alert rule template properties */
		properties?: MicrosoftSentinelScheduledAlertRuleTemplateProperties | null;
	};

/** Scheduled alert rule template properties */
export type MicrosoftSentinelScheduledAlertRuleTemplateProperties = {
	/** The number of alert rules that were created by this template */
	alertRulesCreatedByTemplateCount?: number | null;
	/** The time that this alert rule template has been added. */
	createdDateUTC?: string | null;
	/** The time that this alert rule template was last updated. */
	lastUpdatedDateUTC?: string | null;
	/** The description of the alert rule template. */
	description?: string | null;
	/** The display name for alert rule template. */
	displayName?: string | null;
	/** The required data connectors for this template */
	requiredDataConnectors?: Array<MicrosoftSentinelAlertRuleTemplateDataSource> | null;
	/** The alert rule template status. */
	status?: MicrosoftSentinelTemplateStatus | null;
	/** The query that creates alerts for this rule. */
	query?: string | null;
	/** The frequency (in ISO 8601 duration format) for this alert rule to run. */
	queryFrequency?: string | null;
	/** The period (in ISO 8601 duration format) that this alert rule looks at. */
	queryPeriod?: string | null;
	/** The severity for alerts created by this alert rule. */
	severity?: MicrosoftSentinelAlertSeverity | null;
	/** The operation against the threshold that triggers alert rule. */
	triggerOperator?: MicrosoftSentinelTriggerOperator | null;
	/** The threshold triggers this alert rule. */
	triggerThreshold?: number | null;
	/** The tactics of the alert rule template */
	tactics?: Array<MicrosoftSentinelAttackTactic> | null;
	/** The techniques of the alert rule */
	techniques?: Array<string> | null;
	/** The version of this template - in format <a.b.c>, where all are numbers. For example <1.0.2>. */
	version?: string | null;
	/** The event grouping settings. */
	eventGroupingSettings?: MicrosoftSentinelEventGroupingSettings | null;
	/** Dictionary of string key-value pairs of columns to be attached to the alert */
	customDetails?: { [key: string]: string } | null;
	/** Array of the entity mappings of the alert rule */
	entityMappings?: Array<MicrosoftSentinelEntityMapping> | null;
	/** The alert details override settings */
	alertDetailsOverride?: MicrosoftSentinelAlertDetailsOverride | null;
};

/** Represents a security alert entity. */
export type MicrosoftSentinelSecurityAlert = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** SecurityAlert entity properties */
	properties?: MicrosoftSentinelSecurityAlertProperties | null;
};

/** SecurityAlert entity property bag. */
export type MicrosoftSentinelSecurityAlertProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The display name of the alert. */
		alertDisplayName?: string | null;
		/** The type name of the alert. */
		alertType?: string | null;
		/** Display name of the main entity being reported on. */
		compromisedEntity?: string | null;
		/** The confidence level of this alert. */
		confidenceLevel?: MicrosoftSentinelConfidenceLevel | null;
		/** The confidence reasons */
		confidenceReasons?: Array<MicrosoftSentinelSecurityAlertPropertiesConfidenceReasonsItem> | null;
		/** The confidence score of the alert. */
		confidenceScore?: number | null;
		/** The confidence score calculation status, i.e. indicating if score calculation is pending for this alert, not applicable or final. */
		confidenceScoreStatus?: MicrosoftSentinelConfidenceScoreStatus | null;
		/** Alert description. */
		description?: string | null;
		/** The impact end time of the alert (the time of the last event contributing to the alert). */
		endTimeUtc?: string | null;
		/** Holds the alert intent stage(s) mapping for this alert. */
		intent?: MicrosoftSentinelKillChainIntent | null;
		/** The identifier of the alert inside the product which generated the alert. */
		providerAlertId?: string | null;
		/** The time the alert was made available for consumption. */
		processingEndTime?: string | null;
		/** The name of a component inside the product which generated the alert. */
		productComponentName?: string | null;
		/** The name of the product which published this alert. */
		productName?: string | null;
		/** The version of the product generating the alert. */
		productVersion?: string | null;
		/** Manual action items to take to remediate the alert. */
		remediationSteps?: Array<string> | null;
		/** The severity of the alert */
		severity?: MicrosoftSentinelAlertSeverity | null;
		/** The impact start time of the alert (the time of the first event contributing to the alert). */
		startTimeUtc?: string | null;
		/** The lifecycle status of the alert. */
		status?: MicrosoftSentinelAlertStatus | null;
		/** Holds the product identifier of the alert for the product. */
		systemAlertId?: string | null;
		/** The tactics of the alert */
		tactics?: Array<MicrosoftSentinelAttackTactic> | null;
		/** The time the alert was generated. */
		timeGenerated?: string | null;
		/** The name of the vendor that raise the alert. */
		vendorName?: string | null;
		/** The uri link of the alert. */
		alertLink?: string | null;
		/** The list of resource identifiers of the alert. */
		resourceIdentifiers?: Array<MicrosoftSentinelJsonValue> | null;
	};

/** confidence reason item */
export type MicrosoftSentinelSecurityAlertPropertiesConfidenceReasonsItem = {
	/** The reason's description */
	reason?: string | null;
	/** The type (category) of the reason */
	reasonType?: string | null;
};

/** Represents security alert timeline item. */
export type MicrosoftSentinelSecurityAlertTimelineItem =
	MicrosoftSentinelEntityTimelineItem & {
		kind?: string | null;
	} & {
		/** The alert azure resource id. */
		azureResourceId?: string | null;
		/** The alert product name. */
		productName?: string | null;
		/** The alert description. */
		description?: string | null;
		/** The alert name. */
		displayName?: string | null;
		/** The alert severity. */
		severity?: MicrosoftSentinelAlertSeverity | null;
		/** The alert end time. */
		endTimeUtc?: string | null;
		/** The alert start time. */
		startTimeUtc?: string | null;
		/** The alert generated time. */
		timeGenerated?: string | null;
		/** The name of the alert type. */
		alertType?: string | null;
		/** The intent of the alert. */
		intent?: MicrosoftSentinelKillChainIntent | null;
		/** The techniques of the alert. */
		techniques?: Array<string> | null;
	};

/** Represents a security group entity. */
export type MicrosoftSentinelSecurityGroupEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** SecurityGroup entity properties */
	properties?: MicrosoftSentinelSecurityGroupEntityProperties | null;
};

/** SecurityGroup entity property bag. */
export type MicrosoftSentinelSecurityGroupEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The group distinguished name */
		distinguishedName?: string | null;
		/** A single-value attribute that is the unique identifier for the object, assigned by active directory. */
		objectGuid?: MicrosoftSentinelAzureCoreuuid | null;
		/** The SID attribute is a single-value attribute that specifies the security identifier (SID) of the group */
		sid?: string | null;
	};

/** Security ML Analytics Setting */
export type MicrosoftSentinelSecurityMLAnalyticsSetting =
	MicrosoftSentinelProxyResource & {
		/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
		kind?: MicrosoftSentinelSecurityMLAnalyticsSettingsKind | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** Security ML Analytics Setting */
export type MicrosoftSentinelSecurityMLAnalyticsSettingVariants =
	MicrosoftSentinelAnomalySecurityMLAnalyticsSettings;

/** security ml analytics settings data sources */
export type MicrosoftSentinelSecurityMLAnalyticsSettingsDataSource = {
	/** The connector id that provides the following data types */
	connectorId?: string | null;
	/** The data types used by the security ml analytics settings */
	dataTypes?: Array<string> | null;
};

/** The kind of security ML analytics settings Anomaly: Anomaly. */
export type MicrosoftSentinelSecurityMLAnalyticsSettingsKind = string;

/** List all the SecurityMLAnalyticsSettings */
export type MicrosoftSentinelSecurityMLAnalyticsSettingsList = {
	/** The SecurityMLAnalyticsSetting items on this page */
	value?: Array<MicrosoftSentinelSecurityMLAnalyticsSettingVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Sentinel onboarding state */
export type MicrosoftSentinelSentinelOnboardingState =
	MicrosoftSentinelProxyResource & {
		/** The Sentinel onboarding state object */
		properties?: MicrosoftSentinelSentinelOnboardingStateProperties | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** The Sentinel onboarding state properties */
export type MicrosoftSentinelSentinelOnboardingStateProperties = {
	/** Flag that indicates the status of the CMK setting */
	customerManagedKey?: boolean | null;
};

/** List of the Sentinel onboarding states */
export type MicrosoftSentinelSentinelOnboardingStatesList = {
	/** Array of Sentinel onboarding states */
	value?: Array<MicrosoftSentinelSentinelOnboardingState> | null;
};

/** Service principal metadata. */
export type MicrosoftSentinelServicePrincipal = {
	/** Id of service principal. */
	id?: string | null;
	/** Tenant id of service principal. */
	tenantId?: string | null;
	/** App id of service principal. */
	appId?: string | null;
	/** Expiration time of service principal credentials. */
	credentialsExpireOn?: string | null;
};

/** Model for API authentication with session cookie. */
export type MicrosoftSentinelSessionAuthModel =
	MicrosoftSentinelCcpAuthConfig & {
		type?: string | null;
	} & {
		/** The user name attribute key value. */
		userName?: { [key: string]: string } | null;
		/** The password attribute name. */
		password?: { [key: string]: string } | null;
		/** Query parameters to session service endpoint. */
		queryParameters?: { [key: string]: MicrosoftSentinelJsonValue } | null;
		/** Indicating whether API key is set in HTTP POST payload. */
		isPostPayloadJson?: boolean | null;
		/** HTTP request headers to session service endpoint. */
		headers?: { [key: string]: string } | null;
		/** Session timeout in minutes. */
		sessionTimeoutInMinutes?: number | null;
		/** Session id attribute name from HTTP response header. */
		sessionIdName?: string | null;
		/** HTTP request URL to session service endpoint. */
		sessionLoginRequestUri?: string | null;
	};

/** The kind of the setting Anomalies: Anomalies; EyesOn: EyesOn; EntityAnalytics: EntityAnalytics; Ueba: Ueba. */
export type MicrosoftSentinelSettingKind = string;

/** List of all the settings. */
export type MicrosoftSentinelSettingList = {
	/** The Settings items on this page */
	value?: Array<MicrosoftSentinelSettingsVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The Setting. */
export type MicrosoftSentinelSettings = MicrosoftSentinelProxyResource & {
	/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
	kind?: MicrosoftSentinelSettingKind | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** The anomaly SecurityMLAnalyticsSettings status Production: Anomaly settings status in Production mode; Flighting: Anomaly settings status in Flighting mode. */
export type MicrosoftSentinelSettingsStatus = string;

/** The Setting. */
export type MicrosoftSentinelSettingsVariants =
	| MicrosoftSentinelAnomalies
	| MicrosoftSentinelEntityAnalytics
	| MicrosoftSentinelEyesOn
	| MicrosoftSentinelUeba;

/** The direction to sort the results by. ASC: Indicates that the query should be sorted from lowest-to-highest value; DESC: Indicates that the query should be sorted from lowest-to-highest value. */
export type MicrosoftSentinelSortingDirection = string;

/** Represents a SourceControl in Azure Security Insights. */
export type MicrosoftSentinelSourceControl = MicrosoftSentinelProxyResource & {
	/** source control properties */
	properties?: MicrosoftSentinelSourceControlProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** List all the source controls. */
export type MicrosoftSentinelSourceControlList = {
	/** The SourceControl items on this page */
	value?: Array<MicrosoftSentinelSourceControl> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes source control properties */
export type MicrosoftSentinelSourceControlProperties = {
	/** The id (a Guid) of the source control */
	id?: string | null;
	/** The version number associated with the source control */
	version?: MicrosoftSentinelVersion | null;
	/** The display name of the source control */
	displayName?: string | null;
	/** A description of the source control */
	description?: string | null;
	/** The repository type of the source control */
	repoType?: MicrosoftSentinelRepoType | null;
	/** Array of source control content types. */
	contentTypes?: Array<MicrosoftSentinelContentType> | null;
	/** Repository metadata. */
	repository?: MicrosoftSentinelRepository | null;
	/** Service principal metadata. */
	servicePrincipal?: MicrosoftSentinelServicePrincipal | null;
	/** Workload Identity metadata. */
	workloadIdentityFederation?: MicrosoftSentinelWorkloadIdentityFederation | null;
	/** Repository access credentials. This is write-only object and it never returns back to a user. */
	repositoryAccess?: MicrosoftSentinelRepositoryAccess | null;
	/** Information regarding the resources created in user's repository. */
	repositoryResourceInfo?: MicrosoftSentinelRepositoryResourceInfo | null;
	/** Information regarding the latest deployment for the source control. */
	lastDeploymentInfo?: MicrosoftSentinelDeploymentInfo | null;
	/** Information regarding the pull request of the source control. */
	pullRequest?: MicrosoftSentinelPullRequest | null;
};

/** Source type of the content LocalWorkspace: LocalWorkspace; Community: Community; Solution: Solution; SourceRepository: SourceRepository. */
export type MicrosoftSentinelSourceKind = string;

/** The sourceType of the watchlist Local: The source from local file; AzureStorage: The source from Azure storage. */
export type MicrosoftSentinelSourceType = string;

/** State of recommendation. Active: Recommendation is active; InProgress: Recommendation is in progress; Dismissed: Recommendation has been dismissed; CompletedByUser: Recommendation has been completed by user; CompletedBySystem: Recommendation has been completed by the system. */
export type MicrosoftSentinelState = string;

/** The status of the hunt. New: New; Active: Active; Closed: Closed; Backlog: Backlog; Approved: Approved; Succeeded: Succeeded; Failed: Failed; InProgress: InProgress. */
export type MicrosoftSentinelStatus = string;

/** Represents a submission mail entity. */
export type MicrosoftSentinelSubmissionMailEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Submission mail entity properties */
	properties?: MicrosoftSentinelSubmissionMailEntityProperties | null;
};

/** Submission mail entity property bag. */
export type MicrosoftSentinelSubmissionMailEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** The network message id of email to which submission belongs */
		networkMessageId?: MicrosoftSentinelAzureCoreuuid | null;
		/** The submission id */
		submissionId?: MicrosoftSentinelAzureCoreuuid | null;
		/** The submitter */
		submitter?: string | null;
		/** The submission date */
		submissionDate?: string | null;
		/** The Time stamp when the message is received (Mail) */
		timestamp?: string | null;
		/** The recipient of the mail */
		recipient?: string | null;
		/** The sender of the mail */
		sender?: string | null;
		/** The sender's IP */
		senderIp?: string | null;
		/** The subject of submission mail */
		subject?: string | null;
		/** The submission type for the given instance. This maps to Junk, Phish, Malware or NotJunk. */
		reportType?: string | null;
	};

/** Type of support for content item Microsoft: Microsoft; Partner: Partner; Community: Community. */
export type MicrosoftSentinelSupportTier = string;

/** Threat Intelligence Platforms data connector required properties. */
export type MicrosoftSentinelTICheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** Represents threat intelligence data connector. */
export type MicrosoftSentinelTIDataConnector =
	MicrosoftSentinelDataConnector & {
		kind?: string | null;
	} & {
		/** TI (Threat Intelligence) data connector properties. */
		properties?: MicrosoftSentinelTIDataConnectorProperties | null;
	};

/** The available data types for TI (Threat Intelligence) data connector. */
export type MicrosoftSentinelTIDataConnectorDataTypes = {
	/** Data type for indicators connection. */
	indicators?: MicrosoftSentinelTIDataConnectorDataTypesIndicators | null;
};

/** Data type for indicators connection. */
export type MicrosoftSentinelTIDataConnectorDataTypesIndicators =
	MicrosoftSentinelDataConnectorDataTypeCommon;

/** TI (Threat Intelligence) data connector properties. */
export type MicrosoftSentinelTIDataConnectorProperties =
	MicrosoftSentinelDataConnectorTenantId & {
		/** The lookback period for the feed to be imported. */
		tipLookbackPeriod?: string | null;
		/** The available data types for the connector. */
		dataTypes?: MicrosoftSentinelTIDataConnectorDataTypes | null;
	};

/** Represents a threat intelligence object in Azure Security Insights. */
export type MicrosoftSentinelTIObject = MicrosoftSentinelResource & {
	/** The properties of the TI object */
	properties?: MicrosoftSentinelTIObjectCommonProperties | null;
	/** The kind of the TI object */
	kind?: MicrosoftSentinelTIObjectKind | null;
};

/** Describes properties common to all threat intelligence objects */
export type MicrosoftSentinelTIObjectCommonProperties = {
	/** The core STIX object that this TI object represents. */
	data?: { [key: string]: MicrosoftSentinelJsonValue } | null;
	/** The UserInfo of the user/entity which originally created this TI object. */
	createdBy?: MicrosoftSentinelUserInfo | null;
	/** The source name for this TI object. */
	source?: string | null;
	/** The timestamp for the first time this object was ingested. */
	firstIngestedTimeUtc?: string | null;
	/** The timestamp for the last time this object was ingested. */
	lastIngestedTimeUtc?: string | null;
	/** The ID of the rules version that was active when this TI object was last ingested. */
	ingestionRulesVersion?: MicrosoftSentinelAzureCoreuuid | null;
	/** The name of the method/application that initiated the last write to this TI object. */
	lastUpdateMethod?: string | null;
	/** The UserInfo of the user/entity which last modified this TI object. */
	lastModifiedBy?: MicrosoftSentinelUserInfo | null;
	/** The timestamp for the last time this TI object was updated. */
	lastUpdatedDateTimeUtc?: string | null;
	/** A dictionary used to help follow relationships from this object to other STIX objects. The keys are field names from the STIX object (in the 'data' field), and the values are lists of sources that can be prepended to the object ID in order to efficiently locate the target TI object. */
	relationshipHints?: Array<MicrosoftSentinelRelationshipHint> | null;
};

/** The kind of the TI object AttackPattern: A TI object that represents an attack pattern; Identity: A TI object that represents an identity; Indicator: A TI object that represents an indicator; Relationship: A TI object that represents a relationship between two TI objects; ThreatActor: A TI object that represents a threat actor. */
export type MicrosoftSentinelTIObjectKind = string;

/** Represents a threat intelligence object in Azure Security Insights. */
export type MicrosoftSentinelTIObjectVariants =
	| MicrosoftSentinelAttackPattern
	| MicrosoftSentinelIdentity
	| MicrosoftSentinelIndicator
	| MicrosoftSentinelRelationship
	| MicrosoftSentinelThreatActor;

/** The alert rule template status. Installed: Alert rule template installed. and can not use more then once; Available: Alert rule template is available; NotAvailable: Alert rule template is not available. */
export type MicrosoftSentinelTemplateStatus = string;

/** Represents a threat actor in Azure Security Insights. */
export type MicrosoftSentinelThreatActor = MicrosoftSentinelTIObject & {
	kind?: string | null;
};

/** Count of all the threat intelligence objects on the workspace that match the provided query. */
export type MicrosoftSentinelThreatIntelligenceCount = {
	/** Count of all the threat intelligence objects on the workspace that match the provided query. */
	count?: number | null;
};

/** Describes external reference */
export type MicrosoftSentinelThreatIntelligenceExternalReference = {
	/** External reference description */
	description?: string | null;
	/** External reference ID */
	externalId?: string | null;
	/** External reference source name */
	sourceName?: string | null;
	/** External reference URL */
	url?: string | null;
	/** External reference hashes */
	hashes?: { [key: string]: string } | null;
};

/** Describes threat granular marking model entity */
export type MicrosoftSentinelThreatIntelligenceGranularMarkingModel = {
	/** Language granular marking model */
	language?: string | null;
	/** marking reference granular marking model */
	markingRef?: number | null;
	/** granular marking model selectors */
	selectors?: Array<string> | null;
};

/** Threat intelligence indicator entity. */
export type MicrosoftSentinelThreatIntelligenceIndicatorModel =
	MicrosoftSentinelThreatIntelligenceInformation & {
		kind?: string | null;
	} & {
		/** Threat Intelligence Entity properties */
		properties?: MicrosoftSentinelThreatIntelligenceIndicatorProperties | null;
		/** Etag of the indicator. */
		etag?: string | null;
	};

/** Describes threat intelligence entity properties */
export type MicrosoftSentinelThreatIntelligenceIndicatorProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** List of tags */
		threatIntelligenceTags?: Array<string> | null;
		/** Last updated time in UTC */
		lastUpdatedTimeUtc?: string | null;
		/** Source of a threat intelligence entity */
		source?: string | null;
		/** Display name of a threat intelligence entity */
		displayName?: string | null;
		/** Description of a threat intelligence entity */
		description?: string | null;
		/** Indicator types of threat intelligence entities */
		indicatorTypes?: Array<string> | null;
		/** Pattern of a threat intelligence entity */
		pattern?: string | null;
		/** Pattern type of a threat intelligence entity */
		patternType?: string | null;
		/** Pattern version of a threat intelligence entity */
		patternVersion?: string | null;
		/** Kill chain phases */
		killChainPhases?: Array<MicrosoftSentinelThreatIntelligenceKillChainPhase> | null;
		/** Parsed patterns */
		parsedPattern?: Array<MicrosoftSentinelThreatIntelligenceParsedPattern> | null;
		/** External ID of threat intelligence entity */
		externalId?: string | null;
		/** Created by reference of threat intelligence entity */
		createdByRef?: string | null;
		/** Is threat intelligence entity defanged */
		defanged?: boolean | null;
		/** External last updated time in UTC */
		externalLastUpdatedTimeUtc?: string | null;
		/** External References */
		externalReferences?: Array<MicrosoftSentinelThreatIntelligenceExternalReference> | null;
		/** Granular Markings */
		granularMarkings?: Array<MicrosoftSentinelThreatIntelligenceGranularMarkingModel> | null;
		/** Labels of threat intelligence entity */
		labels?: Array<string> | null;
		/** Is threat intelligence entity revoked */
		revoked?: boolean | null;
		/** Confidence of threat intelligence entity */
		confidence?: number | null;
		/** Threat intelligence entity object marking references */
		objectMarkingRefs?: Array<string> | null;
		/** Language of threat intelligence entity */
		language?: string | null;
		/** Threat types */
		threatTypes?: Array<string> | null;
		/** Valid from */
		validFrom?: string | null;
		/** Valid until */
		validUntil?: string | null;
		/** Created by */
		created?: string | null;
		/** Modified by */
		modified?: string | null;
		/** Extensions map */
		extensions?: { [key: string]: MicrosoftSentinelJsonValue } | null;
	};

/** Threat intelligence information object. */
export type MicrosoftSentinelThreatIntelligenceInformation =
	MicrosoftSentinelProxyResource & {
		/** Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type. If supported, the resource provider must validate and persist this value. */
		kind?: MicrosoftSentinelThreatIntelligenceResourceInnerKind | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** List of all the threat intelligence information objects. */
export type MicrosoftSentinelThreatIntelligenceInformationList = {
	/** The ThreatIntelligenceInformation items on this page */
	value?: Array<MicrosoftSentinelThreatIntelligenceInformationVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Threat intelligence information object. */
export type MicrosoftSentinelThreatIntelligenceInformationVariants =
	MicrosoftSentinelThreatIntelligenceIndicatorModel;

/** Describes threat kill chain phase entity */
export type MicrosoftSentinelThreatIntelligenceKillChainPhase = {
	/** Kill chainName name */
	killChainName?: string | null;
	/** Phase name */
	phaseName?: string | null;
};

/** List all the threat intelligence objects on the workspace that match the provided query. */
export type MicrosoftSentinelThreatIntelligenceList = {
	/** The TIObject items on this page */
	value?: Array<MicrosoftSentinelTIObjectVariants> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes threat intelligence metric */
export type MicrosoftSentinelThreatIntelligenceMetric = {
	/** Last updated indicator metric */
	lastUpdatedTimeUtc?: string | null;
	/** Threat type metrics */
	threatTypeMetrics?: Array<MicrosoftSentinelThreatIntelligenceMetricEntity> | null;
	/** Pattern type metrics */
	patternTypeMetrics?: Array<MicrosoftSentinelThreatIntelligenceMetricEntity> | null;
	/** Source metrics */
	sourceMetrics?: Array<MicrosoftSentinelThreatIntelligenceMetricEntity> | null;
};

/** Describes threat intelligence metric entity */
export type MicrosoftSentinelThreatIntelligenceMetricEntity = {
	/** Metric name */
	metricName?: string | null;
	/** Metric value */
	metricValue?: number | null;
};

/** Threat intelligence metrics. */
export type MicrosoftSentinelThreatIntelligenceMetrics = {
	/** Threat intelligence metrics. */
	properties?: MicrosoftSentinelThreatIntelligenceMetric | null;
};

/** List of all the threat intelligence metric fields (type/threat type/source). */
export type MicrosoftSentinelThreatIntelligenceMetricsList = {
	/** Array of threat intelligence metric fields (type/threat type/source). */
	value?: Array<MicrosoftSentinelThreatIntelligenceMetrics> | null;
};

/** Describes parsed pattern entity */
export type MicrosoftSentinelThreatIntelligenceParsedPattern = {
	/** Pattern type key */
	patternTypeKey?: string | null;
	/** Pattern type keys */
	patternTypeValues?: Array<MicrosoftSentinelThreatIntelligenceParsedPatternTypeValue> | null;
};

/** Describes threat kill chain phase entity */
export type MicrosoftSentinelThreatIntelligenceParsedPatternTypeValue = {
	/** Type of the value */
	valueType?: string | null;
	/** Value of parsed pattern */
	value?: string | null;
};

/** The kind of the threat intelligence entity indicator: Entity represents threat intelligence indicator in the system. */
export type MicrosoftSentinelThreatIntelligenceResourceInnerKind = string;

/** List of available columns for sorting */
export type MicrosoftSentinelThreatIntelligenceSortingCriteria = {
	/** Column name */
	itemKey?: string | null;
	/** Sorting order (ascending/descending/unsorted). */
	sortOrder?: MicrosoftSentinelThreatIntelligenceSortingOrder | null;
};

/** Sorting order (ascending/descending/unsorted). unsorted: unsorted; ascending: ascending; descending: descending. */
export type MicrosoftSentinelThreatIntelligenceSortingOrder = string;

/** Threat Intelligence TAXII data connector required properties. */
export type MicrosoftSentinelTiTaxiiCheckRequirementsProperties =
	MicrosoftSentinelDataConnectorTenantId;

/** timeline aggregation information per kind */
export type MicrosoftSentinelTimelineAggregation = {
	/** the total items found for a kind */
	count?: number | null;
	/** the query kind */
	kind?: MicrosoftSentinelEntityTimelineKind | null;
};

/** Timeline Query Errors. */
export type MicrosoftSentinelTimelineError = {
	/** the query kind */
	kind?: MicrosoftSentinelEntityTimelineKind | null;
	/** the query id */
	queryId?: string | null;
	/** the error message */
	errorMessage?: string | null;
};

/** Expansion result metadata. */
export type MicrosoftSentinelTimelineResultsMetadata = {
	/** the total items found for the timeline request */
	totalCount?: number | null;
	/** timeline aggregation per kind */
	aggregations?: Array<MicrosoftSentinelTimelineAggregation> | null;
	/** information about the failure queries */
	errors?: Array<MicrosoftSentinelTimelineError> | null;
};

/** The operation against the threshold that triggers alert rule. GreaterThan: GreaterThan; LessThan: LessThan; Equal: Equal; NotEqual: NotEqual. */
export type MicrosoftSentinelTriggerOperator = string;

/** The triggered analytics rule run */
export type MicrosoftSentinelTriggeredAnalyticsRuleRun =
	MicrosoftSentinelProxyResource & {
		/** The triggered analytics rule run Properties */
		properties?: MicrosoftSentinelTriggeredAnalyticsRuleRunProperties | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** The triggered analytics rule run Properties */
export type MicrosoftSentinelTriggeredAnalyticsRuleRunProperties = {
	executionTimeUtc?: string | null;
	ruleId?: string | null;
	triggeredAnalyticsRuleRunId?: string | null;
	/** The triggered analytics rule run provisioning state */
	provisioningState?: MicrosoftSentinelProvisioningState | null;
	/** Dictionary of <any> */
	ruleRunAdditionalData?: { [key: string]: MicrosoftSentinelJsonValue } | null;
};

/** The triggered analytics rule run array */
export type MicrosoftSentinelTriggeredAnalyticsRuleRuns = {
	/** The TriggeredAnalyticsRuleRun items on this page */
	value?: Array<MicrosoftSentinelTriggeredAnalyticsRuleRun> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Incidents: Trigger on Incidents; Alerts: Trigger on Alerts. */
export type MicrosoftSentinelTriggersOn = string;

/** Created: Trigger on created objects; Updated: Trigger on updated objects. */
export type MicrosoftSentinelTriggersWhen = string;

/** Settings with single toggle. */
export type MicrosoftSentinelUeba = MicrosoftSentinelSettings & {
	kind?: string | null;
} & {
	/** Ueba properties */
	properties?: MicrosoftSentinelUebaProperties | null;
};

/** The data source that enriched by ueba. AuditLogs: AuditLogs; AzureActivity: AzureActivity; SecurityEvent: SecurityEvent; SigninLogs: SigninLogs. */
export type MicrosoftSentinelUebaDataSources = string;

/** Ueba property bag. */
export type MicrosoftSentinelUebaProperties = {
	/** The relevant data sources that enriched by ueba */
	dataSources?: Array<MicrosoftSentinelUebaDataSources> | null;
};

/** Represents a url entity. */
export type MicrosoftSentinelUrlEntity = MicrosoftSentinelEntity & {
	kind?: string | null;
} & {
	/** Url entity properties */
	properties?: MicrosoftSentinelUrlEntityProperties | null;
};

/** Url entity property bag. */
export type MicrosoftSentinelUrlEntityProperties =
	MicrosoftSentinelEntityCommonProperties & {
		/** A full URL the entity points to */
		url?: string | null;
	};

/** User information that made some action */
export type MicrosoftSentinelUserInfo = {
	/** The email of the user. */
	email?: string | null;
	/** The name of the user. */
	name?: string | null;
	/** The object id of the user. */
	objectId?: MicrosoftSentinelAzureCoreuuid | null;
};

/** Describes an error encountered in the file during validation. */
export type MicrosoftSentinelValidationError = {
	/** The number of the record that has the error. */
	recordIndex?: number | null;
	/** A list of descriptions of the error. */
	errorMessages?: Array<string> | null;
};

/** The version of the source control. V1: V1; V2: V2. */
export type MicrosoftSentinelVersion = string;

/** Warning response structure. */
export type MicrosoftSentinelWarning = {
	/** Warning data. */
	warning?: MicrosoftSentinelWarningBody | null;
};

/** Warning details. */
export type MicrosoftSentinelWarningBody = {
	/** An identifier for the warning. Codes are invariant and are intended to be consumed programmatically. */
	code?: MicrosoftSentinelWarningCode | null;
	/** A message describing the warning, intended to be suitable for display in a user interface. */
	message?: string | null;
	details?: Array<MicrosoftSentinelWarningBody> | null;
};

/** The type of repository. SourceControlWarning_DeleteServicePrincipal: SourceControlWarning_DeleteServicePrincipal; SourceControlWarning_DeletePipelineFromAzureDevOps: SourceControlWarning_DeletePipelineFromAzureDevOps; SourceControlWarning_DeleteWorkflowAndSecretFromGitHub: SourceControlWarning_DeleteWorkflowAndSecretFromGitHub; SourceControlWarning_DeleteRoleAssignment: SourceControlWarning_Del... */
export type MicrosoftSentinelWarningCode = string;

/** Represents a Watchlist in Azure Security Insights. */
export type MicrosoftSentinelWatchlist = MicrosoftSentinelProxyResource & {
	/** Watchlist properties */
	properties?: MicrosoftSentinelWatchlistProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** Represents a Watchlist Item in Azure Security Insights. */
export type MicrosoftSentinelWatchlistItem = MicrosoftSentinelProxyResource & {
	/** Watchlist Item properties */
	properties?: MicrosoftSentinelWatchlistItemProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** List all the watchlist items. */
export type MicrosoftSentinelWatchlistItemList = {
	/** The WatchlistItem items on this page */
	value?: Array<MicrosoftSentinelWatchlistItem> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes watchlist item properties */
export type MicrosoftSentinelWatchlistItemProperties = {
	/** The type of the watchlist item */
	watchlistItemType?: string | null;
	/** The id (a Guid) of the watchlist item */
	watchlistItemId?: string | null;
	/** The tenantId to which the watchlist item belongs to */
	tenantId?: string | null;
	/** A flag that indicates if the watchlist item is deleted or not */
	isDeleted?: boolean | null;
	/** The time the watchlist item was created */
	created?: string | null;
	/** The last time the watchlist item was updated */
	updated?: string | null;
	/** Describes a user that created the watchlist item */
	createdBy?: MicrosoftSentinelUserInfo | null;
	/** Describes a user that updated the watchlist item */
	updatedBy?: MicrosoftSentinelUserInfo | null;
	/** key-value pairs for a watchlist item */
	itemsKeyValue?: MicrosoftSentinelJsonValue | null;
	/** key-value pairs for a watchlist item entity mapping */
	entityMapping?: MicrosoftSentinelJsonValue | null;
};

/** List all the watchlists. */
export type MicrosoftSentinelWatchlistList = {
	/** The Watchlist items on this page */
	value?: Array<MicrosoftSentinelWatchlist> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Describes watchlist properties */
export type MicrosoftSentinelWatchlistProperties = {
	/** The id (a Guid) of the watchlist */
	watchlistId?: string | null;
	/** The display name of the watchlist */
	displayName?: string | null;
	/** The provider of the watchlist */
	provider?: string | null;
	/** The filename of the watchlist, called 'source' */
	source?: string | null;
	/** The sourceType of the watchlist */
	sourceType?: MicrosoftSentinelSourceType | null;
	/** The time the watchlist was created */
	created?: string | null;
	/** The last time the watchlist was updated */
	updated?: string | null;
	/** Describes a user that created the watchlist */
	createdBy?: MicrosoftSentinelUserInfo | null;
	/** Describes a user that updated the watchlist */
	updatedBy?: MicrosoftSentinelUserInfo | null;
	/** A description of the watchlist */
	description?: string | null;
	/** The type of the watchlist */
	watchlistType?: string | null;
	/** The alias of the watchlist */
	watchlistAlias?: string | null;
	/** A flag that indicates if the watchlist is deleted or not */
	isDeleted?: boolean | null;
	/** List of labels relevant to this watchlist */
	labels?: Array<string> | null;
	/** The default duration of a watchlist (in ISO 8601 duration format) */
	defaultDuration?: string | null;
	/** The tenantId where the watchlist belongs to */
	tenantId?: string | null;
	/** The number of lines in a csv/tsv content to skip before the header */
	numberOfLinesToSkip?: number | null;
	/** The raw content that represents to watchlist items to create. In case of csv/tsv content type, it's the content of the file that will parsed by the endpoint */
	rawContent?: string | null;
	/** The search key is used to optimize query performance when using watchlists for joins with other data. For example, enable a column with IP addresses to be the designated SearchKey field, then use this field as the key field when joining to other event data by IP address. */
	itemsSearchKey?: string | null;
	/** The content type of the raw content. Example : text/csv or text/tsv */
	contentType?: string | null;
	/** The status of the Watchlist upload : New, InProgress or Complete. **Note** : When a Watchlist upload status is InProgress, the Watchlist cannot be deleted */
	uploadStatus?: string | null;
	/** Describes provisioning state */
	provisioningState?: MicrosoftSentinelWatchlistProvisioningState | null;
};

/** The provisioning state of the watchlist New: New; InProgress: InProgress; Uploading: Uploading; Deleting: Deleting; Succeeded: Succeeded; Failed: Failed; Canceled: Canceled. */
export type MicrosoftSentinelWatchlistProvisioningState = string;

/** Detail about the webhook object. */
export type MicrosoftSentinelWebhook = {
	/** Unique identifier for the webhook. */
	webhookId?: string | null;
	/** URL that gets invoked by the webhook. */
	webhookUrl?: string | null;
	/** Time when the webhook secret was updated. */
	webhookSecretUpdateTime?: string | null;
	/** A flag to instruct the backend service to rotate webhook secret. */
	rotateWebhookSecret?: boolean | null;
};

/** Workload Identity Federation metadata. */
export type MicrosoftSentinelWorkloadIdentityFederation = {
	/** Id of Workload Identity Federation. */
	id?: string | null;
	/** Tenant id of Workload Identity Federation. */
	tenantId?: string | null;
	/** App id of Workload Identity Federation. */
	appId?: string | null;
	/** Subject of Workload Identity Federation. */
	subject?: string | null;
	/** Issuer of Workload Identity Federation. */
	issuer?: string | null;
};

/** The workspace manager assignment */
export type MicrosoftSentinelWorkspaceManagerAssignment =
	MicrosoftSentinelProxyResource & {
		/** The workspace manager assignment object */
		properties?: MicrosoftSentinelWorkspaceManagerAssignmentProperties | null;
		/** Resource Etag. */
		etag?: string | null;
	};

/** List of all the workspace manager assignments. */
export type MicrosoftSentinelWorkspaceManagerAssignmentList = {
	/** The WorkspaceManagerAssignment items on this page */
	value?: Array<MicrosoftSentinelWorkspaceManagerAssignment> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The workspace manager assignment properties */
export type MicrosoftSentinelWorkspaceManagerAssignmentProperties = {
	/** The resource name of the workspace manager group targeted by the workspace manager assignment */
	targetResourceName?: string | null;
	/** The time the last job associated to this assignment ended at */
	lastJobEndTime?: string | null;
	/** State of the last job associated to this assignment */
	lastJobProvisioningState?: MicrosoftSentinelJobProvisioningState | null;
	/** List of resources included in this workspace manager assignment */
	items?: Array<MicrosoftSentinelAssignmentItem> | null;
};

/** The workspace manager configuration */
export type MicrosoftSentinelWorkspaceManagerConfiguration =
	MicrosoftSentinelProxyResource & {
		/** The workspace manager configuration object */
		properties?: MicrosoftSentinelWorkspaceManagerConfigurationProperties | null;
		/** Resource Etag. */
		etag?: string | null;
	};

/** List all the workspace manager configurations for the workspace. */
export type MicrosoftSentinelWorkspaceManagerConfigurationList = {
	/** The WorkspaceManagerConfiguration items on this page */
	value?: Array<MicrosoftSentinelWorkspaceManagerConfiguration> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The workspace manager configuration properties */
export type MicrosoftSentinelWorkspaceManagerConfigurationProperties = {
	/** The current mode of the workspace manager configuration */
	mode?: MicrosoftSentinelMode | null;
};

/** The workspace manager group */
export type MicrosoftSentinelWorkspaceManagerGroup =
	MicrosoftSentinelProxyResource & {
		/** The workspace manager group object */
		properties?: MicrosoftSentinelWorkspaceManagerGroupProperties | null;
		/** Resource Etag. */
		etag?: string | null;
	};

/** List of all the workspace manager groups. */
export type MicrosoftSentinelWorkspaceManagerGroupList = {
	/** The WorkspaceManagerGroup items on this page */
	value?: Array<MicrosoftSentinelWorkspaceManagerGroup> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** The workspace manager group properties */
export type MicrosoftSentinelWorkspaceManagerGroupProperties = {
	/** The description of the workspace manager group */
	description?: string | null;
	/** The display name of the workspace manager group */
	displayName?: string | null;
	/** The names of the workspace manager members participating in this group. */
	memberResourceNames?: Array<string> | null;
};

/** The workspace manager member */
export type MicrosoftSentinelWorkspaceManagerMember =
	MicrosoftSentinelProxyResource & {
		/** The workspace manager member object */
		properties?: MicrosoftSentinelWorkspaceManagerMemberProperties | null;
		/** Resource Etag. */
		etag?: string | null;
	};

/** The workspace manager member properties */
export type MicrosoftSentinelWorkspaceManagerMemberProperties = {
	/** Fully qualified resource ID of the target Sentinel workspace joining the given Sentinel workspace manager */
	targetWorkspaceResourceId?: string | null;
	/** Tenant id of the target Sentinel workspace joining the given Sentinel workspace manager */
	targetWorkspaceTenantId?: string | null;
};

/** List of workspace manager members */
export type MicrosoftSentinelWorkspaceManagerMembersList = {
	/** The WorkspaceManagerMember items on this page */
	value?: Array<MicrosoftSentinelWorkspaceManagerMember> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** An entity describing a content item. */
export type MicrosoftSentinelAssignmentItem = {
	/** The resource id of the content item */
	resourceId?: string | null;
};

/** The error description for why a publication failed */
export type MicrosoftSentinelError = {
	/** The member resource name for which the publication error occured */
	memberResourceName?: string | null;
	/** The error message */
	errorMessage?: string | null;
};

/** An entity describing the publish status of a content item. */
export type MicrosoftSentinelJobItem = {
	/** The resource id of the content item */
	resourceId?: string | null;
	/** Status of the item publication */
	status?: MicrosoftSentinelStatus | null;
	/** The time the item publishing was completed */
	executionTime?: string | null;
	/** The list of error descriptions if the item publication fails. */
	errors?: Array<MicrosoftSentinelError> | null;
};

/** Publisher or creator of the content item. */
export type MicrosoftSentinelMetadataAuthor = {
	/** Name of the author. Company or person. */
	name?: string | null;
	/** Email of author contact */
	email?: string | null;
	/** Link for author/vendor page */
	link?: string | null;
};

/** ies for the solution content item */
export type MicrosoftSentinelMetadataCategories = {
	/** domain for the solution content item */
	domains?: Array<string> | null;
	/** Industry verticals for the solution content item */
	verticals?: Array<string> | null;
};

/** Dependencies for the content item, what other content items it requires to work. Can describe more complex dependencies using a recursive/nested structure. For a single dependency an id/kind/version can be supplied or operator/criteria for complex dependencies. */
export type MicrosoftSentinelMetadataDependencies = {
	/** Id of the content item we depend on */
	contentId?: string | null;
	/** Type of the content item we depend on */
	kind?: MicrosoftSentinelKind | null;
	/** Version of the the content item we depend on. Can be blank, * or missing to indicate any version fulfills the dependency. If version does not match our defined numeric format then an exact match is required. */
	version?: string | null;
	/** Name of the content item */
	name?: string | null;
	/** Operator used for list of dependencies in criteria array. */
	operator?: MicrosoftSentinelMetadataDependencyOperator | null;
	/** This is the list of dependencies we must fulfill, according to the AND/OR operator */
	criteria?: Array<MicrosoftSentinelMetadataDependencies> | null;
};

/** Metadata property bag. */
export type MicrosoftSentinelMetadataProperties = {
	/** Static ID for the content. Used to identify dependencies and content from solutions or community. Hard-coded/static for out of the box content and solutions. Can be optionally set for user created content to define dependencies. If an active content item is made from a template, both will have the same contentId. */
	contentId?: string | null;
	/** Full parent resource ID of the content item the metadata is for. This is the full resource ID including the scope (subscription and resource group) */
	parentId?: string | null;
	/** Version of the content. Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM template best practices. Can also be any string, but then we cannot guarantee any version checks */
	version?: string | null;
	/** The kind of content the metadata is for. */
	kind?: string | null;
	/** Source of the content. This is where/how it was created. */
	source?: MicrosoftSentinelMetadataSource | null;
	/** The creator of the content item. */
	author?: MicrosoftSentinelMetadataAuthor | null;
	/** Support information for the metadata - type, name, contact information */
	support?: MicrosoftSentinelMetadataSupport | null;
	/** Dependencies for the content item, what other content items it requires to work. Can describe more complex dependencies using a recursive/nested structure. For a single dependency an id/kind/version can be supplied or operator/criteria for complex formats. */
	dependencies?: MicrosoftSentinelMetadataDependencies | null;
	/** Categories for the solution content item */
	categories?: MicrosoftSentinelMetadataCategories | null;
	/** Providers for the solution content item */
	providers?: Array<string> | null;
	/** first publish date of solution content item */
	firstPublishDate?: string | null;
	/** last publish date of solution content item */
	lastPublishDate?: string | null;
	/** The custom version of the content. A optional free text */
	customVersion?: string | null;
	/** Schema version of the content. Can be used to distinguish between different flow based on the schema version */
	contentSchemaVersion?: string | null;
	/** the icon identifier. this id can later be fetched from the solution template */
	icon?: string | null;
	/** the tactics the resource covers */
	threatAnalysisTactics?: Array<string> | null;
	/** the techniques the resource covers, these have to be aligned with the tactics being used */
	threatAnalysisTechniques?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts */
	previewImages?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts. used for dark theme support */
	previewImagesDark?: Array<string> | null;
};

/** Metadata property bag for patch requests. This is the same as the MetadataProperties, but with nothing required */
export type MicrosoftSentinelMetadataPropertiesPatch = {
	/** Static ID for the content. Used to identify dependencies and content from solutions or community. Hard-coded/static for out of the box content and solutions. Can be optionally set for user created content to define dependencies. If an active content item is made from a template, both will have the same contentId. */
	contentId?: string | null;
	/** Full parent resource ID of the content item the metadata is for. This is the full resource ID including the scope (subscription and resource group) */
	parentId?: string | null;
	/** Version of the content. Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM template best practices. Can also be any string, but then we cannot guarantee any version checks */
	version?: string | null;
	/** The kind of content the metadata is for. */
	kind?: string | null;
	/** Source of the content. This is where/how it was created. */
	source?: MicrosoftSentinelMetadataSource | null;
	/** The creator of the content item. */
	author?: MicrosoftSentinelMetadataAuthor | null;
	/** Support information for the metadata - type, name, contact information */
	support?: MicrosoftSentinelMetadataSupport | null;
	/** Dependencies for the content item, what other content items it requires to work. Can describe more complex dependencies using a recursive/nested structure. For a single dependency an id/kind/version can be supplied or operator/criteria for complex formats. */
	dependencies?: MicrosoftSentinelMetadataDependencies | null;
	/** Categories for the solution content item */
	categories?: MicrosoftSentinelMetadataCategories | null;
	/** Providers for the solution content item */
	providers?: Array<string> | null;
	/** first publish date of solution content item */
	firstPublishDate?: string | null;
	/** last publish date of solution content item */
	lastPublishDate?: string | null;
	/** The custom version of the content. A optional free text */
	customVersion?: string | null;
	/** Schema version of the content. Can be used to distinguish between different flow based on the schema version */
	contentSchemaVersion?: string | null;
	/** the icon identifier. this id can later be fetched from the solution template */
	icon?: string | null;
	/** the tactics the resource covers */
	threatAnalysisTactics?: Array<string> | null;
	/** the techniques the resource covers, these have to be aligned with the tactics being used */
	threatAnalysisTechniques?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts */
	previewImages?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts. used for dark theme support */
	previewImagesDark?: Array<string> | null;
};

/** The original source of the content item, where it comes from. */
export type MicrosoftSentinelMetadataSource = {
	/** Source type of the content */
	kind?: MicrosoftSentinelSourceKind | null;
	/** Name of the content source. The repo name, solution name, LA workspace name etc. */
	name?: string | null;
	/** ID of the content source. The solution ID, workspace ID, etc */
	sourceId?: string | null;
};

/** Support information for the content item. */
export type MicrosoftSentinelMetadataSupport = {
	/** Type of support for content item */
	tier?: MicrosoftSentinelSupportTier | null;
	/** Name of the support contact. Company or person. */
	name?: string | null;
	/** Email of support contact */
	email?: string | null;
	/** Link for support help, like to support page to open a ticket etc. */
	link?: string | null;
};

/** Insights Column type. Number: Number; String: String; Date: Date; Entity: Entity. */
export type MicrosoftSentinelOutputType = string;

/** Describes package properties */
export type MicrosoftSentinelPackageBaseProperties = {
	/** The content id of the package */
	contentId?: string | null;
	/** Unique ID for the content. It should be generated based on the contentId, contentKind and the contentVersion of the package */
	contentProductId?: string | null;
	/** The package kind */
	contentKind?: MicrosoftSentinelPackageKind | null;
	/** The version of the content schema. */
	contentSchemaVersion?: string | null;
	/** Flag indicates if this is a newly published package. */
	isNew?: MicrosoftSentinelFlag | null;
	/** Flag indicates if this package is in preview. */
	isPreview?: MicrosoftSentinelFlag | null;
	/** Flag indicates if this package is among the featured list. */
	isFeatured?: MicrosoftSentinelFlag | null;
	/** Flag indicates if this template is deprecated */
	isDeprecated?: MicrosoftSentinelFlag | null;
	/** the latest version number of the package */
	version?: string | null;
	/** The display name of the package */
	displayName?: string | null;
	/** The description of the package */
	description?: string | null;
	/** The publisher display name of the package */
	publisherDisplayName?: string | null;
	/** The source of the package */
	source?: MicrosoftSentinelMetadataSource | null;
	/** The author of the package */
	author?: MicrosoftSentinelMetadataAuthor | null;
	/** The support tier of the package */
	support?: MicrosoftSentinelMetadataSupport | null;
	/** The support tier of the package */
	dependencies?: MicrosoftSentinelMetadataDependencies | null;
	/** Providers for the package item */
	providers?: Array<string> | null;
	/** first publish date package item */
	firstPublishDate?: string | null;
	/** last publish date for the package item */
	lastPublishDate?: string | null;
	/** The categories of the package */
	categories?: MicrosoftSentinelMetadataCategories | null;
	/** the tactics the resource covers */
	threatAnalysisTactics?: Array<string> | null;
	/** the techniques the resource covers, these have to be aligned with the tactics being used */
	threatAnalysisTechniques?: Array<string> | null;
	/** the icon identifier. this id can later be fetched from the content metadata */
	icon?: string | null;
};

/** List available packages. */
export type MicrosoftSentinelPackageList = {
	/** The PackageModel items on this page */
	value?: Array<MicrosoftSentinelPackageModel> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Represents a Package in Azure Security Insights. */
export type MicrosoftSentinelPackageModel = MicrosoftSentinelProxyResource & {
	/** package properties */
	properties?: MicrosoftSentinelPackageProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** Describes package properties */
export type MicrosoftSentinelPackageProperties =
	MicrosoftSentinelPackageBaseProperties;

/** List available packages. */
export type MicrosoftSentinelProductPackageList = {
	/** The ProductPackageModel items on this page */
	value?: Array<MicrosoftSentinelProductPackageModel> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Represents a Package in Azure Security Insights. */
export type MicrosoftSentinelProductPackageModel =
	MicrosoftSentinelProxyResource & {
		/** package properties */
		properties?: MicrosoftSentinelProductPackageProperties | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** Describes package properties */
export type MicrosoftSentinelProductPackageProperties = {
	/** The content id of the package */
	contentId?: string | null;
	/** Unique ID for the content. It should be generated based on the contentId, contentKind and the contentVersion of the package */
	contentProductId?: string | null;
	/** The package kind */
	contentKind?: MicrosoftSentinelPackageKind | null;
	/** The version of the content schema. */
	contentSchemaVersion?: string | null;
	/** Flag indicates if this is a newly published package. */
	isNew?: MicrosoftSentinelFlag | null;
	/** Flag indicates if this package is in preview. */
	isPreview?: MicrosoftSentinelFlag | null;
	/** Flag indicates if this package is among the featured list. */
	isFeatured?: MicrosoftSentinelFlag | null;
	/** Flag indicates if this template is deprecated */
	isDeprecated?: MicrosoftSentinelFlag | null;
	/** the latest version number of the package */
	version?: string | null;
	/** The display name of the package */
	displayName?: string | null;
	/** The description of the package */
	description?: string | null;
	/** The publisher display name of the package */
	publisherDisplayName?: string | null;
	/** The source of the package */
	source?: MicrosoftSentinelMetadataSource | null;
	/** The author of the package */
	author?: MicrosoftSentinelMetadataAuthor | null;
	/** The support tier of the package */
	support?: MicrosoftSentinelMetadataSupport | null;
	/** The support tier of the package */
	dependencies?: MicrosoftSentinelMetadataDependencies | null;
	/** Providers for the package item */
	providers?: Array<string> | null;
	/** first publish date package item */
	firstPublishDate?: string | null;
	/** last publish date for the package item */
	lastPublishDate?: string | null;
	/** The categories of the package */
	categories?: MicrosoftSentinelMetadataCategories | null;
	/** the tactics the resource covers */
	threatAnalysisTactics?: Array<string> | null;
	/** the techniques the resource covers, these have to be aligned with the tactics being used */
	threatAnalysisTechniques?: Array<string> | null;
	/** the icon identifier. this id can later be fetched from the content metadata */
	icon?: string | null;
	/** The version of the installed package, null or absent means not installed. */
	installedVersion?: string | null;
	/** The metadata resource id. */
	metadataResourceId?: string | null;
	/** The json of the ARM template to deploy. Expandable. */
	packagedContent?: MicrosoftSentinelJsonValue | null;
};

/** List of all the template. */
export type MicrosoftSentinelProductTemplateList = {
	/** The ProductTemplateModel items on this page */
	value?: Array<MicrosoftSentinelProductTemplateModel> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Template resource definition. */
export type MicrosoftSentinelProductTemplateModel =
	MicrosoftSentinelProxyResource & {
		/** template properties */
		properties?: MicrosoftSentinelProductTemplateProperties | null;
		/** Etag of the azure resource */
		etag?: string | null;
	};

/** Template property bag. */
export type MicrosoftSentinelProductTemplateProperties = {
	/** Static ID for the content. Used to identify dependencies and content from solutions or community. Hard-coded/static for out of the box content and solutions. Dynamic for user-created. This is the resource name */
	contentId?: string | null;
	/** Unique ID for the content. It should be generated based on the contentId of the package, contentId of the template, contentKind of the template and the contentVersion of the template */
	contentProductId?: string | null;
	/** Version of the package. Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices. Can also be any string, but then we cannot guarantee any version checks */
	packageVersion?: string | null;
	/** Version of the content. Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices. Can also be any string, but then we cannot guarantee any version checks */
	version?: string | null;
	/** The display name of the template */
	displayName?: string | null;
	/** The kind of content the template is for. */
	contentKind?: MicrosoftSentinelKind | null;
	/** Source of the content. This is where/how it was created. */
	source?: MicrosoftSentinelMetadataSource | null;
	/** The creator of the content item. */
	author?: MicrosoftSentinelMetadataAuthor | null;
	/** Support information for the template - type, name, contact information */
	support?: MicrosoftSentinelMetadataSupport | null;
	/** Dependencies for the content item, what other content items it requires to work. Can describe more complex dependencies using a recursive/nested structure. For a single dependency an id/kind/version can be supplied or operator/criteria for complex formats. */
	dependencies?: MicrosoftSentinelMetadataDependencies | null;
	/** Categories for the item */
	categories?: MicrosoftSentinelMetadataCategories | null;
	/** Providers for the content item */
	providers?: Array<string> | null;
	/** first publish date content item */
	firstPublishDate?: string | null;
	/** last publish date for the content item */
	lastPublishDate?: string | null;
	/** The custom version of the content. A optional free text */
	customVersion?: string | null;
	/** Schema version of the content. Can be used to distinguish between different flow based on the schema version */
	contentSchemaVersion?: string | null;
	/** the icon identifier. this id can later be fetched from the content metadata */
	icon?: string | null;
	/** the tactics the resource covers */
	threatAnalysisTactics?: Array<string> | null;
	/** the techniques the resource covers, these have to be aligned with the tactics being used */
	threatAnalysisTechniques?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts */
	previewImages?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts. used for dark theme support */
	previewImagesDark?: Array<string> | null;
	/** the package Id contains this template */
	packageId?: string | null;
	/** the packageKind of the package contains this template */
	packageKind?: MicrosoftSentinelPackageKind | null;
	/** the name of the package contains this template */
	packageName?: string | null;
	/** Flag indicates if this template is deprecated */
	isDeprecated?: MicrosoftSentinelFlag | null;
	/** The json of the ARM template to deploy */
	packagedContent?: MicrosoftSentinelJsonValue | null;
};

/** Metadata pertaining to creation and last modification of the resource. */
export type MicrosoftSentinelSystemData = {
	/** The identity that created the resource. */
	createdBy?: string | null;
	/** The type of identity that created the resource. */
	createdByType?: string | null;
	/** The timestamp of resource creation (UTC). */
	createdAt?: string | null;
	/** The identity that last modified the resource. */
	lastModifiedBy?: string | null;
	/** The type of identity that last modified the resource. */
	lastModifiedByType?: string | null;
	/** The timestamp of resource last modification (UTC) */
	lastModifiedAt?: string | null;
};

/** List of all the template. */
export type MicrosoftSentinelTemplateList = {
	/** The TemplateModel items on this page */
	value?: Array<MicrosoftSentinelTemplateModel> | null;
	/** The link to the next page of items */
	nextLink?: string | null;
};

/** Template resource definition. */
export type MicrosoftSentinelTemplateModel = MicrosoftSentinelProxyResource & {
	/** template properties */
	properties?: MicrosoftSentinelTemplateProperties | null;
	/** Etag of the azure resource */
	etag?: string | null;
};

/** Template property bag. */
export type MicrosoftSentinelTemplateProperties = {
	/** Static ID for the content. Used to identify dependencies and content from solutions or community. Hard-coded/static for out of the box content and solutions. Dynamic for user-created. This is the resource name */
	contentId?: string | null;
	/** Unique ID for the content. It should be generated based on the contentId of the package, contentId of the template, contentKind of the template and the contentVersion of the template */
	contentProductId?: string | null;
	/** Version of the package. Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices. Can also be any string, but then we cannot guarantee any version checks */
	packageVersion?: string | null;
	/** Version of the content. Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices. Can also be any string, but then we cannot guarantee any version checks */
	version?: string | null;
	/** The display name of the template */
	displayName?: string | null;
	/** The kind of content the template is for. */
	contentKind?: MicrosoftSentinelKind | null;
	/** Source of the content. This is where/how it was created. */
	source?: MicrosoftSentinelMetadataSource | null;
	/** The creator of the content item. */
	author?: MicrosoftSentinelMetadataAuthor | null;
	/** Support information for the template - type, name, contact information */
	support?: MicrosoftSentinelMetadataSupport | null;
	/** Dependencies for the content item, what other content items it requires to work. Can describe more complex dependencies using a recursive/nested structure. For a single dependency an id/kind/version can be supplied or operator/criteria for complex formats. */
	dependencies?: MicrosoftSentinelMetadataDependencies | null;
	/** Categories for the item */
	categories?: MicrosoftSentinelMetadataCategories | null;
	/** Providers for the content item */
	providers?: Array<string> | null;
	/** first publish date content item */
	firstPublishDate?: string | null;
	/** last publish date for the content item */
	lastPublishDate?: string | null;
	/** The custom version of the content. A optional free text */
	customVersion?: string | null;
	/** Schema version of the content. Can be used to distinguish between different flow based on the schema version */
	contentSchemaVersion?: string | null;
	/** the icon identifier. this id can later be fetched from the content metadata */
	icon?: string | null;
	/** the tactics the resource covers */
	threatAnalysisTactics?: Array<string> | null;
	/** the techniques the resource covers, these have to be aligned with the tactics being used */
	threatAnalysisTechniques?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts */
	previewImages?: Array<string> | null;
	/** preview image file names. These will be taken from the solution artifacts. used for dark theme support */
	previewImagesDark?: Array<string> | null;
	/** the package Id contains this template */
	packageId?: string | null;
	/** the packageKind of the package contains this template */
	packageKind?: MicrosoftSentinelPackageKind | null;
	/** the name of the package contains this template */
	packageName?: string | null;
	/** Flag indicates if this template is deprecated */
	isDeprecated?: MicrosoftSentinelFlag | null;
	/** The JSON of the ARM template to deploy active content. Expandable. */
	mainTemplate?: MicrosoftSentinelJsonValue | null;
	/** Dependant templates. Expandable. */
	dependantTemplates?: Array<MicrosoftSentinelTemplateProperties> | null;
};

/** ThreatIntelligence property bag. */
export type MicrosoftSentinelThreatIntelligence = {
	/** Confidence (must be between 0 and 1) */
	confidence?: number | null;
	/** Name of the provider from whom this Threat Intelligence information was received */
	providerName?: string | null;
	/** Report link */
	reportLink?: string | null;
	/** Threat description (free text) */
	threatDescription?: string | null;
	/** Threat name (e.g. "Jedobot malware") */
	threatName?: string | null;
	/** Threat type (e.g. "Botnet") */
	threatType?: string | null;
};

export type MicrosoftSentinelOperationInputs = {
	'alertRuleActions.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
		/** Action ID */
		actionId: string;
		/** Etag of the azure resource */
		etag?: string;
		/** Action properties for put request */
		properties?: MicrosoftSentinelActionRequestProperties;
	};
	'alertRuleActions.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
		/** Action ID */
		actionId: string;
	};
	'alertRuleActions.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
		/** Action ID */
		actionId: string;
	};
	'alertRuleActions.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'alertRuleRuns.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** the triggered rule id */
		ruleRunId: string;
	};
	'alertRuleRuns.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'alertRuleTemplates.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule template ID */
		alertRuleTemplateId: string;
	};
	'alertRuleTemplates.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'alertRules.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
		/** Which kind: Fusion, MicrosoftSecurityIncidentCreation, Scheduled. */
		kind: 'Fusion' | 'MicrosoftSecurityIncidentCreation' | 'Scheduled';
		/** Etag of the azure resource */
		etag?: string;
		properties?:
			| MicrosoftSentinelFusionAlertRuleProperties
			| MicrosoftSentinelMicrosoftSecurityIncidentCreationAlertRuleProperties
			| MicrosoftSentinelScheduledAlertRuleProperties;
	};
	'alertRules.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
	};
	'alertRules.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
	};
	'alertRules.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'alertRules.triggerRun': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Alert rule ID */
		ruleId: string;
		/** The analytics Rule Run Trigger request */
		properties: MicrosoftSentinelAnalyticsRuleRunTriggerProperties;
	};
	'automationRules.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Automation rule ID */
		automationRuleId: string;
		/** Automation rule properties */
		properties: MicrosoftSentinelAutomationRuleProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'automationRules.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Automation rule ID */
		automationRuleId: string;
	};
	'automationRules.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Automation rule ID */
		automationRuleId: string;
	};
	'automationRules.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'billingStatistics.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the billing statistic */
		billingStatisticName: string;
	};
	'billingStatistics.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'bookmarkRelations.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
		/** Relation Name */
		relationName: string;
		/** Relation properties */
		properties?: MicrosoftSentinelRelationProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'bookmarkRelations.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
		/** Relation Name */
		relationName: string;
	};
	'bookmarkRelations.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
		/** Relation Name */
		relationName: string;
	};
	'bookmarkRelations.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'bookmarks.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
		/** Bookmark properties */
		properties?: MicrosoftSentinelBookmarkProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'bookmarks.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
	};
	'bookmarks.expand': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
		/** The end date filter, so the only expansion results returned are before this date. */
		endTime?: string;
		/** The Id of the expansion to perform. */
		expansionId?: MicrosoftSentinelAzureCoreuuid;
		/** The start date filter, so the only expansion results returned are after this date. */
		startTime?: string;
	};
	'bookmarks.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Bookmark ID */
		bookmarkId: string;
	};
	'bookmarks.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'contentPackages.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** package Id */
		packageId: string;
	};
	'contentPackages.install': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** package Id */
		packageId: string;
		/** package properties */
		properties?: MicrosoftSentinelPackageProperties;
		/** Etag of the azure resource */
		etag?: string;
		/** Azure resource tags (Microsoft's sample sends them; the spec does not list them). */
		tags?: { [key: string]: string };
	};
	'contentPackages.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Searches for a substring in the response. Optional. */
		search?: string;
		/** Instructs the server to return only object count without actual body. Optional. */
		count?: boolean;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Used to skip n elements in the OData query (offset). Returns a nextLink to the next page of results if there are any left. */
		skip?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'contentPackages.uninstall': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** package Id */
		packageId: string;
	};
	'contentTemplates.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** template Id */
		templateId: string;
	};
	'contentTemplates.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** template Id */
		templateId: string;
	};
	'contentTemplates.install': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** template Id */
		templateId: string;
		/** template properties */
		properties?: MicrosoftSentinelTemplateProperties;
		/** Etag of the azure resource */
		etag?: string;
		/** Azure resource tags (Microsoft's sample sends them; the spec does not list them). */
		tags?: { [key: string]: string };
	};
	'contentTemplates.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Expands the object with optional fiends that are not included by default. Optional. */
		expand?: string;
		/** Searches for a substring in the response. Optional. */
		search?: string;
		/** Instructs the server to return only object count without actual body. Optional. */
		count?: boolean;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Used to skip n elements in the OData query (offset). Returns a nextLink to the next page of results if there are any left. */
		skip?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'dataConnectorDefinitions.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The data connector definition name. */
		dataConnectorDefinitionName: string;
		/** Which kind: Customizable. */
		kind: 'Customizable';
		/** Etag of the azure resource */
		etag?: string;
		/** Customizable properties. */
		properties?: MicrosoftSentinelCustomizableConnectorDefinitionProperties;
	};
	'dataConnectorDefinitions.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The data connector definition name. */
		dataConnectorDefinitionName: string;
	};
	'dataConnectorDefinitions.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The data connector definition name. */
		dataConnectorDefinitionName: string;
	};
	'dataConnectorDefinitions.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'dataConnectors.checkRequirements': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Which kind: AmazonWebServicesCloudTrail, AmazonWebServicesS3, AzureActiveDirectory, AzureAdvancedThreatProtection, AzureSecurityCenter, Dynamics365, IOT, MicrosoftCloudAppSecurity, MicrosoftDefenderAdvancedThreatProtection, MicrosoftPurviewInformationProtection, MicrosoftThreatIntelligence, MicrosoftThreatProtection, Office365Project, OfficeATP, OfficeIRM, OfficePowerBI, PurviewAudit, ThreatInt... */
		kind:
			| 'AmazonWebServicesCloudTrail'
			| 'AmazonWebServicesS3'
			| 'AzureActiveDirectory'
			| 'AzureAdvancedThreatProtection'
			| 'AzureSecurityCenter'
			| 'Dynamics365'
			| 'IOT'
			| 'MicrosoftCloudAppSecurity'
			| 'MicrosoftDefenderAdvancedThreatProtection'
			| 'MicrosoftPurviewInformationProtection'
			| 'MicrosoftThreatIntelligence'
			| 'MicrosoftThreatProtection'
			| 'Office365Project'
			| 'OfficeATP'
			| 'OfficeIRM'
			| 'OfficePowerBI'
			| 'PurviewAudit'
			| 'ThreatIntelligence'
			| 'ThreatIntelligenceTaxii';
		properties?:
			| MicrosoftSentinelAADCheckRequirementsProperties
			| MicrosoftSentinelAATPCheckRequirementsProperties
			| MicrosoftSentinelASCCheckRequirementsProperties
			| MicrosoftSentinelDynamics365CheckRequirementsProperties
			| MicrosoftSentinelIoTCheckRequirementsProperties
			| MicrosoftSentinelMCASCheckRequirementsProperties
			| MicrosoftSentinelMDATPCheckRequirementsProperties
			| MicrosoftSentinelMSTICheckRequirementsProperties
			| MicrosoftSentinelMicrosoftPurviewInformationProtectionCheckRequirementsProperties
			| MicrosoftSentinelMTPCheckRequirementsProperties
			| MicrosoftSentinelOffice365ProjectCheckRequirementsProperties
			| MicrosoftSentinelOfficeATPCheckRequirementsProperties
			| MicrosoftSentinelOfficeIRMCheckRequirementsProperties
			| MicrosoftSentinelOfficePowerBICheckRequirementsProperties
			| MicrosoftSentinelPurviewAuditCheckRequirementsProperties
			| MicrosoftSentinelTICheckRequirementsProperties
			| MicrosoftSentinelTiTaxiiCheckRequirementsProperties;
	};
	'dataConnectors.connect': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Connector ID */
		dataConnectorId: string;
		/** The authentication kind used to poll the data */
		kind?: MicrosoftSentinelConnectAuthKind;
		/** The API key of the audit server. */
		apiKey?: string;
		/** Used in v2 logs connector. Represents the data collection ingestion endpoint in log analytics. */
		dataCollectionEndpoint?: string;
		/** Used in v2 logs connector. The data collection rule immutable id, the rule defines the transformation and data destination. */
		dataCollectionRuleImmutableId?: string;
		/** Used in v2 logs connector. The stream we are sending the data to, this is the name of the streamDeclarations defined in the DCR. */
		outputStream?: string;
		/** The client secret of the OAuth 2.0 application. */
		clientSecret?: string;
		/** The client id of the OAuth 2.0 application. */
		clientId?: string;
		/** The authorization code used in OAuth 2.0 code flow to issue a token. */
		authorizationCode?: string;
		/** The user name in the audit log server. */
		userName?: string;
		/** The user password in the audit log server. */
		password?: string;
		requestConfigUserInputValues?: Array<MicrosoftSentinelJsonValue>;
	};
	'dataConnectors.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Connector ID */
		dataConnectorId: string;
		/** Which kind: AmazonWebServicesCloudTrail, AzureActiveDirectory, AzureAdvancedThreatProtection, AzureSecurityCenter, MicrosoftCloudAppSecurity, MicrosoftDefenderAdvancedThreatProtection, MicrosoftThreatIntelligence, Office365, PremiumMicrosoftDefenderForThreatIntelligence, RestApiPoller, ThreatIntelligence. */
		kind:
			| 'AmazonWebServicesCloudTrail'
			| 'AzureActiveDirectory'
			| 'AzureAdvancedThreatProtection'
			| 'AzureSecurityCenter'
			| 'MicrosoftCloudAppSecurity'
			| 'MicrosoftDefenderAdvancedThreatProtection'
			| 'MicrosoftThreatIntelligence'
			| 'Office365'
			| 'PremiumMicrosoftDefenderForThreatIntelligence'
			| 'RestApiPoller'
			| 'ThreatIntelligence';
		/** Etag of the azure resource */
		etag?: string;
		properties?:
			| MicrosoftSentinelAADDataConnectorProperties
			| MicrosoftSentinelAATPDataConnectorProperties
			| MicrosoftSentinelASCDataConnectorProperties
			| MicrosoftSentinelAwsCloudTrailDataConnectorProperties
			| MicrosoftSentinelMCASDataConnectorProperties
			| MicrosoftSentinelMDATPDataConnectorProperties
			| MicrosoftSentinelMSTIDataConnectorProperties
			| MicrosoftSentinelOfficeDataConnectorProperties
			| MicrosoftSentinelPremiumMdtiDataConnectorProperties
			| MicrosoftSentinelRestApiPollerDataConnectorProperties
			| MicrosoftSentinelTIDataConnectorProperties;
	};
	'dataConnectors.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Connector ID */
		dataConnectorId: string;
	};
	'dataConnectors.disconnect': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Connector ID */
		dataConnectorId: string;
	};
	'dataConnectors.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Connector ID */
		dataConnectorId: string;
	};
	'dataConnectors.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'enrichment.getDomainWhois': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Enrichment type main: main. */
		enrichmentType: 'main';
		/** The domain name */
		domain?: string;
	};
	'enrichment.getIpGeodata': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Enrichment type main: main. */
		enrichmentType: 'main';
		/** The dotted-decimal or colon-separated string representation of the IP address */
		ipAddress?: string;
	};
	'entities.expand': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityId: string;
		/** The end date filter, so the only expansion results returned are before this date. */
		endTime?: string;
		/** The Id of the expansion to perform. */
		expansionId?: MicrosoftSentinelAzureCoreuuid;
		/** The start date filter, so the only expansion results returned are after this date. */
		startTime?: string;
	};
	'entities.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityId: string;
	};
	'entities.getInsights': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityId: string;
		/** The start timeline date, so the results returned are after this date. */
		startTime: string;
		/** The end timeline date, so the results returned are before this date. */
		endTime: string;
		/** Indicates if query time range should be extended with default time range of the query. Default value is false */
		addDefaultExtendedTimeRange?: boolean;
		/** List of Insights Query Id. If empty, default value is all insights of this entity */
		insightQueryIds?: Array<MicrosoftSentinelAzureCoreuuid>;
	};
	'entities.getTimeline': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityId: string;
		/** Array of timeline Item kinds. */
		kinds?: Array<MicrosoftSentinelEntityTimelineKind>;
		/** The start timeline date, so the results returned are after this date. */
		startTime: string;
		/** The end timeline date, so the results returned are before this date. */
		endTime: string;
		/** The number of bucket for timeline queries aggregation. */
		numberOfBucket?: number;
	};
	'entities.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'entities.listQueries': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityId: string;
		/** The Kind parameter for queries Insight: insight. */
		kind: 'Insight';
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'entities.runPlaybook': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityIdentifier: string;
		/** Incident ARM id. */
		incidentArmId?: string;
		/** The tenant id of the playbook resource. */
		tenantId?: MicrosoftSentinelAzureCoreuuid;
		/** The resource id of the playbook resource. */
		logicAppsResourceId: string;
	};
	'entityQueries.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity query ID */
		entityQueryId: string;
		/** Etag of the azure resource */
		etag?: string;
		/** Which kind: Activity. */
		kind: 'Activity';
		/** Activity entity query properties */
		properties?: MicrosoftSentinelActivityEntityQueriesProperties;
	};
	'entityQueries.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity query ID */
		entityQueryId: string;
	};
	'entityQueries.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity query ID */
		entityQueryId: string;
	};
	'entityQueries.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The entity query kind we want to fetch Activity: Activity; Insight: Insight; SecurityAlert: SecurityAlert; Bookmark: Bookmark; Expansion: Expansion; GuidedInsight: GuidedInsight; Anomaly: Anomaly. */
		kind?:
			| 'Activity'
			| 'Insight'
			| 'SecurityAlert'
			| 'Bookmark'
			| 'Expansion'
			| 'GuidedInsight'
			| 'Anomaly';
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'entityQueryTemplates.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity query template ID */
		entityQueryTemplateId: string;
	};
	'entityQueryTemplates.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The entity template query kind we want to fetch Activity: Activity; Insight: Insight; SecurityAlert: SecurityAlert; Bookmark: Bookmark; Expansion: Expansion; GuidedInsight: GuidedInsight; Anomaly: Anomaly. */
		kind?:
			| 'Activity'
			| 'Insight'
			| 'SecurityAlert'
			| 'Bookmark'
			| 'Expansion'
			| 'GuidedInsight'
			| 'Anomaly';
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'entityRelations.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityId: string;
		/** Relation Name */
		relationName: string;
	};
	'entityRelations.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** entity ID */
		entityId: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'fileImports.create': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** File import ID */
		fileImportId: string;
		/** File import properties */
		properties: MicrosoftSentinelFileImportProperties;
		/** The file to import, in the format `properties.importFile.fileFormat` names. The plugin fills `importFile.fileSize` from it. */
		file: FileInput;
	};
	'fileImports.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** File import ID */
		fileImportId: string;
	};
	'fileImports.downloadErrorFile': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** File import ID */
		fileImportId: string;
	};
	'fileImports.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** File import ID */
		fileImportId: string;
	};
	'fileImports.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'huntComments.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** The hunt comment id (GUID) */
		huntCommentId: string;
		/** Hunt Comment properties */
		properties?: MicrosoftSentinelHuntCommentProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'huntComments.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** The hunt comment id (GUID) */
		huntCommentId: string;
	};
	'huntComments.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** The hunt comment id (GUID) */
		huntCommentId: string;
	};
	'huntComments.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'huntRelations.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** The hunt relation id (GUID) */
		huntRelationId: string;
		/** Hunt Relation properties */
		properties?: MicrosoftSentinelHuntRelationProperties;
	};
	'huntRelations.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** The hunt relation id (GUID) */
		huntRelationId: string;
	};
	'huntRelations.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** The hunt relation id (GUID) */
		huntRelationId: string;
	};
	'huntRelations.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'hunts.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
		/** Hunt properties */
		properties?: MicrosoftSentinelHuntProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'hunts.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
	};
	'hunts.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The hunt id (GUID) */
		huntId: string;
	};
	'hunts.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'incidentComments.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Incident comment ID */
		incidentCommentId: string;
		/** Incident comment properties */
		properties?: MicrosoftSentinelIncidentCommentProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'incidentComments.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Incident comment ID */
		incidentCommentId: string;
	};
	'incidentComments.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Incident comment ID */
		incidentCommentId: string;
	};
	'incidentComments.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'incidentRelations.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Relation Name */
		relationName: string;
		/** Relation properties */
		properties?: MicrosoftSentinelRelationProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'incidentRelations.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Relation Name */
		relationName: string;
	};
	'incidentRelations.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Relation Name */
		relationName: string;
	};
	'incidentRelations.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'incidentTasks.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Incident task ID */
		incidentTaskId: string;
		/** Describes the properties of an incident task */
		properties: MicrosoftSentinelIncidentTaskProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'incidentTasks.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Incident task ID */
		incidentTaskId: string;
	};
	'incidentTasks.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Incident task ID */
		incidentTaskId: string;
	};
	'incidentTasks.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'incidents.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
		/** Incident properties */
		properties?: MicrosoftSentinelIncidentProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'incidents.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
	};
	'incidents.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
	};
	'incidents.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'incidents.listAlerts': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
	};
	'incidents.listBookmarks': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
	};
	'incidents.listEntities': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Incident ID */
		incidentId: string;
	};
	'incidents.runPlaybook': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The incident identifier. */
		incidentIdentifier: string;
		tenantId?: MicrosoftSentinelAzureCoreuuid;
		/** Related Analytic rule resource id */
		logicAppsResourceId: string;
	};
	'metadata.create': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The Metadata name. */
		metadataName: string;
		/** Metadata properties */
		properties?: MicrosoftSentinelMetadataProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'metadata.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The Metadata name. */
		metadataName: string;
	};
	'metadata.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The Metadata name. */
		metadataName: string;
	};
	'metadata.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Used to skip n elements in the OData query (offset). Returns a nextLink to the next page of results if there are any left. */
		skip?: number;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'metadata.update': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The Metadata name. */
		metadataName: string;
		/** Etag of the azure resource */
		etag?: string;
		/** Metadata patch request body */
		properties?: MicrosoftSentinelMetadataPropertiesPatch;
	};
	'mlAnalyticsSettings.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Security ML Analytics Settings resource name */
		settingsResourceName: string;
		/** Which kind: Anomaly. */
		kind: 'Anomaly';
		/** Etag of the azure resource */
		etag?: string;
		/** Anomaly Security ML Analytics Settings properties */
		properties?: MicrosoftSentinelAnomalySecurityMLAnalyticsSettingsProperties;
	};
	'mlAnalyticsSettings.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Security ML Analytics Settings resource name */
		settingsResourceName: string;
	};
	'mlAnalyticsSettings.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Security ML Analytics Settings resource name */
		settingsResourceName: string;
	};
	'mlAnalyticsSettings.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'officeConsents.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** consent ID */
		consentId: string;
	};
	'officeConsents.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** consent ID */
		consentId: string;
	};
	'officeConsents.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'onboardingStates.create': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The Sentinel onboarding state name. Supports - default */
		sentinelOnboardingStateName: string;
		/** The Sentinel onboarding state object */
		properties?: MicrosoftSentinelSentinelOnboardingStateProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'onboardingStates.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The Sentinel onboarding state name. Supports - default */
		sentinelOnboardingStateName: string;
	};
	'onboardingStates.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The Sentinel onboarding state name. Supports - default */
		sentinelOnboardingStateName: string;
	};
	'onboardingStates.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
	};
	'operations.list': {
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'productPackages.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** package Id */
		packageId: string;
	};
	'productPackages.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** Searches for a substring in the response. Optional. */
		search?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'productTemplates.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** template Id */
		templateId: string;
	};
	'productTemplates.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Searches for a substring in the response. Optional. */
		search?: string;
		/** Instructs the server to return only object count without actual body. Optional. */
		count?: boolean;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Used to skip n elements in the OData query (offset). Returns a nextLink to the next page of results if there are any left. */
		skip?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'recommendations.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Recommendation Id. */
		recommendationId: string;
	};
	'recommendations.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'recommendations.reevaluate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Recommendation Id. */
		recommendationId: string;
	};
	'recommendations.update': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Recommendation Id. */
		recommendationId: string;
		/** Recommendation Fields Properties to update. */
		properties?: MicrosoftSentinelRecommendationPatchProperties;
	};
	'settings.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The setting name. Supports - Anomalies, EyesOn, EntityAnalytics, Ueba */
		settingsName: string;
	};
	'settings.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The setting name. Supports - Anomalies, EyesOn, EntityAnalytics, Ueba */
		settingsName: string;
	};
	'settings.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'settings.update': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The setting name. Supports - Anomalies, EyesOn, EntityAnalytics, Ueba */
		settingsName: string;
		/** Which kind: Anomalies, EntityAnalytics, EyesOn, Ueba. */
		kind: 'Anomalies' | 'EntityAnalytics' | 'EyesOn' | 'Ueba';
		/** Etag of the azure resource */
		etag?: string;
		properties?:
			| MicrosoftSentinelAnomaliesSettingsProperties
			| MicrosoftSentinelEntityAnalyticsProperties
			| MicrosoftSentinelEyesOnSettingsProperties
			| MicrosoftSentinelUebaProperties;
	};
	'sourceControls.create': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Source control Id */
		sourceControlId: string;
		/** source control properties */
		properties: MicrosoftSentinelSourceControlProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'sourceControls.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Source control Id */
		sourceControlId: string;
		/** RepositoryAccess properties */
		properties: MicrosoftSentinelRepositoryAccessObject;
	};
	'sourceControls.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Source control Id */
		sourceControlId: string;
	};
	'sourceControls.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'sourceControls.listRepositories': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** RepositoryAccess properties */
		properties: MicrosoftSentinelRepositoryAccessObject;
		/** Etag of the source control (Microsoft's sample sends it; the spec does not list it). */
		etag?: string;
		/** The `nextLink` of the previous page, to read the next one: the plugin GETs the link, which carries the previous call's query, so the body is not sent again. It must be this route on management.azure.com. */
		nextLink?: string;
	};
	'threatIndicators.appendTags': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Threat intelligence indicator name field. */
		name: string;
		/** List of tags to be appended. */
		threatIntelligenceTags?: Array<string>;
	};
	'threatIndicators.createNew': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		body: MicrosoftSentinelThreatIntelligenceIndicatorModel;
	};
	'threatIndicators.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Threat intelligence indicator name field. */
		name: string;
		body: MicrosoftSentinelThreatIntelligenceIndicatorModel;
	};
	'threatIndicators.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Threat intelligence indicator name field. */
		name: string;
	};
	'threatIndicators.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Threat intelligence indicator name field. */
		name: string;
	};
	'threatIndicators.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Filters the results, based on a Boolean condition. Optional. */
		filter?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'threatIndicators.listMetrics': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
	};
	'threatIndicators.query': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Page size */
		pageSize?: number;
		/** Minimum confidence. */
		minConfidence?: number;
		/** Maximum confidence. */
		maxConfidence?: number;
		/** Start time for ValidUntil filter. */
		minValidUntil?: string;
		/** End time for ValidUntil filter. */
		maxValidUntil?: string;
		/** Parameter to include/exclude disabled indicators. */
		includeDisabled?: boolean;
		/** Columns to sort by and sorting order */
		sortBy?: Array<MicrosoftSentinelThreatIntelligenceSortingCriteria>;
		/** Sources of threat intelligence indicators */
		sources?: Array<string>;
		/** Pattern types */
		patternTypes?: Array<string>;
		/** Threat types of threat intelligence indicators */
		threatTypes?: Array<string>;
		/** Ids of threat intelligence indicators */
		ids?: Array<string>;
		/** Keywords for searching threat intelligence indicators */
		keywords?: Array<string>;
		/** Skip token. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one: the plugin GETs the link, which carries the previous call's query, so the body is not sent again. It must be this route on management.azure.com. */
		nextLink?: string;
	};
	'threatIndicators.replaceTags': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Threat intelligence indicator name field. */
		name: string;
		body: MicrosoftSentinelThreatIntelligenceIndicatorModel;
	};
	'threatIntelligence.count': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** TI type main: main. */
		tiType: 'main';
		/** Query properties */
		properties?: MicrosoftSentinelQueryProperties;
		/** The condition, at the top level as Microsoft's sample sends it. Pass this or `properties.condition`, not both. */
		condition?: MicrosoftSentinelConditionProperties;
	};
	'threatIntelligence.query': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** TI type main: main. */
		tiType: 'main';
		/** Represents a condition used to query for TI objects. */
		condition?: MicrosoftSentinelQueryCondition;
		/** Specifies how to sort the query results. */
		sortBy?: MicrosoftSentinelQuerySortBy;
		/** Represents the maximum size of the page that will be returned from the query API. */
		maxPageSize?: number;
		/** Represents the minimum size of the page that will be returned from the query API. */
		minPageSize?: number;
		/** The `nextLink` of the previous page, to read the next one: the plugin GETs the link, which carries the previous call's query, so the body is not sent again. It must be this route on management.azure.com. */
		nextLink?: string;
	};
	'watchlistItems.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The watchlist alias */
		watchlistAlias: string;
		/** The watchlist item id (GUID) */
		watchlistItemId: string;
		/** Watchlist Item properties */
		properties?: MicrosoftSentinelWatchlistItemProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'watchlistItems.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The watchlist alias */
		watchlistAlias: string;
		/** The watchlist item id (GUID) */
		watchlistItemId: string;
	};
	'watchlistItems.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The watchlist alias */
		watchlistAlias: string;
		/** The watchlist item id (GUID) */
		watchlistItemId: string;
	};
	'watchlistItems.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The watchlist alias */
		watchlistAlias: string;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'watchlists.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The watchlist alias */
		watchlistAlias: string;
		/** Watchlist properties */
		properties?: MicrosoftSentinelWatchlistProperties;
		/** Etag of the azure resource */
		etag?: string;
	};
	'watchlists.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The watchlist alias */
		watchlistAlias: string;
	};
	'watchlists.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** The watchlist alias */
		watchlistAlias: string;
	};
	'watchlists.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the monitor workspace. */
		workspaceName?: string;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'workspaceManagerAssignments.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager assignment */
		workspaceManagerAssignmentName: string;
		/** The workspace manager assignment object */
		properties?: MicrosoftSentinelWorkspaceManagerAssignmentProperties;
	};
	'workspaceManagerAssignments.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager assignment */
		workspaceManagerAssignmentName: string;
	};
	'workspaceManagerAssignments.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager assignment */
		workspaceManagerAssignmentName: string;
	};
	'workspaceManagerAssignments.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'workspaceManagerConfigurations.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager configuration */
		workspaceManagerConfigurationName: string;
		/** The workspace manager configuration object */
		properties?: MicrosoftSentinelWorkspaceManagerConfigurationProperties;
	};
	'workspaceManagerConfigurations.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager configuration */
		workspaceManagerConfigurationName: string;
	};
	'workspaceManagerConfigurations.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager configuration */
		workspaceManagerConfigurationName: string;
	};
	'workspaceManagerConfigurations.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'workspaceManagerGroups.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager group */
		workspaceManagerGroupName: string;
		/** The workspace manager group object */
		properties?: MicrosoftSentinelWorkspaceManagerGroupProperties;
	};
	'workspaceManagerGroups.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager group */
		workspaceManagerGroupName: string;
	};
	'workspaceManagerGroups.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager group */
		workspaceManagerGroupName: string;
	};
	'workspaceManagerGroups.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'workspaceManagerJobs.create': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager assignment */
		workspaceManagerAssignmentName: string;
	};
	'workspaceManagerJobs.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager assignment */
		workspaceManagerAssignmentName: string;
		/** The job name */
		jobName: string;
	};
	'workspaceManagerJobs.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager assignment */
		workspaceManagerAssignmentName: string;
		/** The job name */
		jobName: string;
	};
	'workspaceManagerJobs.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager assignment */
		workspaceManagerAssignmentName: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
	'workspaceManagerMembers.createOrUpdate': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager member */
		workspaceManagerMemberName: string;
		/** The workspace manager member object */
		properties?: MicrosoftSentinelWorkspaceManagerMemberProperties;
	};
	'workspaceManagerMembers.delete': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager member */
		workspaceManagerMemberName: string;
	};
	'workspaceManagerMembers.get': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** The name of the workspace manager member */
		workspaceManagerMemberName: string;
	};
	'workspaceManagerMembers.list': {
		/** The ID of the target subscription. The value must be an UUID. */
		subscriptionId?: string;
		/** The name of the resource group. The name is case insensitive. */
		resourceGroupName?: string;
		/** The name of the workspace. */
		workspaceName?: string;
		/** Sorts the results. Optional. */
		orderBy?: string;
		/** Returns only the first n results. Optional. */
		top?: number;
		/** Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. */
		skipToken?: string;
		/** The `nextLink` of the previous page, to read the next one. The link carries the previous call's filters; it must be this route on management.azure.com. */
		nextLink?: string;
	};
};

export type MicrosoftSentinelOperationOutputs = {
	'alertRuleActions.createOrUpdate':
		| MicrosoftSentinelActionResponse
		| MicrosoftSentinelLanded;
	'alertRuleActions.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'alertRuleActions.get': MicrosoftSentinelActionResponse;
	'alertRuleActions.list': MicrosoftSentinelActionsList;
	'alertRuleRuns.get': MicrosoftSentinelTriggeredAnalyticsRuleRun;
	'alertRuleRuns.list': MicrosoftSentinelTriggeredAnalyticsRuleRuns;
	'alertRuleTemplates.get': MicrosoftSentinelAlertRuleTemplateVariants;
	'alertRuleTemplates.list': MicrosoftSentinelAlertRuleTemplatesList;
	'alertRules.createOrUpdate':
		| MicrosoftSentinelAlertRuleVariants
		| MicrosoftSentinelLanded;
	'alertRules.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'alertRules.get': MicrosoftSentinelAlertRuleVariants;
	'alertRules.list': MicrosoftSentinelAlertRulesList;
	'alertRules.triggerRun':
		| MicrosoftSentinelAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'automationRules.createOrUpdate':
		| MicrosoftSentinelAutomationRule
		| MicrosoftSentinelLanded;
	'automationRules.delete':
		| MicrosoftSentinelJsonValue
		| MicrosoftSentinelLanded;
	'automationRules.get': MicrosoftSentinelAutomationRule;
	'automationRules.list': MicrosoftSentinelAutomationRulesList;
	'billingStatistics.get': MicrosoftSentinelBillingStatisticVariants;
	'billingStatistics.list': MicrosoftSentinelBillingStatisticList;
	'bookmarkRelations.createOrUpdate':
		| MicrosoftSentinelRelation
		| MicrosoftSentinelLanded;
	'bookmarkRelations.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'bookmarkRelations.get': MicrosoftSentinelRelation;
	'bookmarkRelations.list': MicrosoftSentinelRelationList;
	'bookmarks.createOrUpdate':
		| MicrosoftSentinelBookmark
		| MicrosoftSentinelLanded;
	'bookmarks.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'bookmarks.expand':
		| MicrosoftSentinelBookmarkExpandResponse
		| MicrosoftSentinelLanded;
	'bookmarks.get': MicrosoftSentinelBookmark;
	'bookmarks.list': MicrosoftSentinelBookmarkList;
	'contentPackages.get': MicrosoftSentinelPackageModel;
	'contentPackages.install':
		| MicrosoftSentinelPackageModel
		| MicrosoftSentinelLanded;
	'contentPackages.list': MicrosoftSentinelPackageList;
	'contentPackages.uninstall':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'contentTemplates.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'contentTemplates.get': MicrosoftSentinelTemplateModel;
	'contentTemplates.install':
		| MicrosoftSentinelTemplateModel
		| MicrosoftSentinelLanded;
	'contentTemplates.list': MicrosoftSentinelTemplateList;
	'dataConnectorDefinitions.createOrUpdate':
		| MicrosoftSentinelDataConnectorDefinitionVariants
		| MicrosoftSentinelLanded;
	'dataConnectorDefinitions.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'dataConnectorDefinitions.get': MicrosoftSentinelDataConnectorDefinitionVariants;
	'dataConnectorDefinitions.list': MicrosoftSentinelDataConnectorDefinitionArmCollectionWrapper;
	'dataConnectors.checkRequirements':
		| MicrosoftSentinelDataConnectorRequirementsState
		| MicrosoftSentinelLanded;
	'dataConnectors.connect':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'dataConnectors.createOrUpdate':
		| MicrosoftSentinelDataConnectorVariants
		| MicrosoftSentinelLanded;
	'dataConnectors.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'dataConnectors.disconnect':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'dataConnectors.get': MicrosoftSentinelDataConnectorVariants;
	'dataConnectors.list': MicrosoftSentinelDataConnectorList;
	'enrichment.getDomainWhois':
		| MicrosoftSentinelEnrichmentDomainWhois
		| MicrosoftSentinelLanded;
	'enrichment.getIpGeodata':
		| MicrosoftSentinelEnrichmentIpGeodata
		| MicrosoftSentinelLanded;
	'entities.expand':
		| MicrosoftSentinelEntityExpandResponse
		| MicrosoftSentinelLanded;
	'entities.get': MicrosoftSentinelEntityVariants;
	'entities.getInsights':
		| MicrosoftSentinelEntityGetInsightsResponse
		| MicrosoftSentinelLanded;
	'entities.getTimeline':
		| MicrosoftSentinelEntityTimelineResponse
		| MicrosoftSentinelLanded;
	'entities.list': MicrosoftSentinelEntityList;
	'entities.listQueries': MicrosoftSentinelGetQueriesResponse;
	'entities.runPlaybook':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'entityQueries.createOrUpdate':
		| MicrosoftSentinelEntityQueryVariants
		| MicrosoftSentinelLanded;
	'entityQueries.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'entityQueries.get': MicrosoftSentinelEntityQueryVariants;
	'entityQueries.list': MicrosoftSentinelEntityQueryList;
	'entityQueryTemplates.get': MicrosoftSentinelEntityQueryTemplateVariants;
	'entityQueryTemplates.list': MicrosoftSentinelEntityQueryTemplateList;
	'entityRelations.get': MicrosoftSentinelRelation;
	'entityRelations.list': MicrosoftSentinelRelationList;
	'fileImports.create': MicrosoftSentinelFileImport | MicrosoftSentinelLanded;
	'fileImports.delete':
		| MicrosoftSentinelAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'fileImports.downloadErrorFile': FileOutput;
	'fileImports.get': MicrosoftSentinelFileImport;
	'fileImports.list': MicrosoftSentinelFileImportList;
	'huntComments.createOrUpdate':
		| MicrosoftSentinelHuntComment
		| MicrosoftSentinelLanded;
	'huntComments.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'huntComments.get': MicrosoftSentinelHuntComment;
	'huntComments.list': MicrosoftSentinelHuntCommentList;
	'huntRelations.createOrUpdate':
		| MicrosoftSentinelHuntRelation
		| MicrosoftSentinelLanded;
	'huntRelations.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'huntRelations.get': MicrosoftSentinelHuntRelation;
	'huntRelations.list': MicrosoftSentinelHuntRelationList;
	'hunts.createOrUpdate': MicrosoftSentinelHunt | MicrosoftSentinelLanded;
	'hunts.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'hunts.get': MicrosoftSentinelHunt;
	'hunts.list': MicrosoftSentinelHuntList;
	'incidentComments.createOrUpdate':
		| MicrosoftSentinelIncidentComment
		| MicrosoftSentinelLanded;
	'incidentComments.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'incidentComments.get': MicrosoftSentinelIncidentComment;
	'incidentComments.list': MicrosoftSentinelIncidentCommentList;
	'incidentRelations.createOrUpdate':
		| MicrosoftSentinelRelation
		| MicrosoftSentinelLanded;
	'incidentRelations.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'incidentRelations.get': MicrosoftSentinelRelation;
	'incidentRelations.list': MicrosoftSentinelRelationList;
	'incidentTasks.createOrUpdate':
		| MicrosoftSentinelIncidentTask
		| MicrosoftSentinelLanded;
	'incidentTasks.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'incidentTasks.get': MicrosoftSentinelIncidentTask;
	'incidentTasks.list': MicrosoftSentinelIncidentTaskList;
	'incidents.createOrUpdate':
		| MicrosoftSentinelIncident
		| MicrosoftSentinelLanded;
	'incidents.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'incidents.get': MicrosoftSentinelIncident;
	'incidents.list': MicrosoftSentinelIncidentList;
	'incidents.listAlerts':
		| MicrosoftSentinelIncidentAlertList
		| MicrosoftSentinelLanded;
	'incidents.listBookmarks':
		| MicrosoftSentinelIncidentBookmarkList
		| MicrosoftSentinelLanded;
	'incidents.listEntities':
		| MicrosoftSentinelIncidentEntitiesResponse
		| MicrosoftSentinelLanded;
	'incidents.runPlaybook':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'metadata.create': MicrosoftSentinelMetadataModel | MicrosoftSentinelLanded;
	'metadata.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'metadata.get': MicrosoftSentinelMetadataModel;
	'metadata.list': MicrosoftSentinelMetadataList;
	'metadata.update': MicrosoftSentinelMetadataModel | MicrosoftSentinelLanded;
	'mlAnalyticsSettings.createOrUpdate':
		| MicrosoftSentinelSecurityMLAnalyticsSettingVariants
		| MicrosoftSentinelLanded;
	'mlAnalyticsSettings.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'mlAnalyticsSettings.get': MicrosoftSentinelSecurityMLAnalyticsSettingVariants;
	'mlAnalyticsSettings.list': MicrosoftSentinelSecurityMLAnalyticsSettingsList;
	'officeConsents.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'officeConsents.get': MicrosoftSentinelOfficeConsent;
	'officeConsents.list': MicrosoftSentinelOfficeConsentList;
	'onboardingStates.create':
		| MicrosoftSentinelSentinelOnboardingState
		| MicrosoftSentinelLanded;
	'onboardingStates.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'onboardingStates.get': MicrosoftSentinelSentinelOnboardingState;
	'onboardingStates.list': MicrosoftSentinelSentinelOnboardingStatesList;
	'operations.list': MicrosoftSentinelOperationsList;
	'productPackages.get': MicrosoftSentinelProductPackageModel;
	'productPackages.list': MicrosoftSentinelProductPackageList;
	'productTemplates.get': MicrosoftSentinelProductTemplateModel;
	'productTemplates.list': MicrosoftSentinelProductTemplateList;
	'recommendations.get': MicrosoftSentinelRecommendation;
	'recommendations.list': MicrosoftSentinelRecommendationList;
	'recommendations.reevaluate':
		| MicrosoftSentinelReevaluateResponse
		| MicrosoftSentinelLanded;
	'recommendations.update':
		| MicrosoftSentinelRecommendation
		| MicrosoftSentinelLanded;
	'settings.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'settings.get': MicrosoftSentinelSettingsVariants;
	'settings.list': MicrosoftSentinelSettingList;
	'settings.update':
		| MicrosoftSentinelSettingsVariants
		| MicrosoftSentinelLanded;
	'sourceControls.create':
		| MicrosoftSentinelSourceControl
		| MicrosoftSentinelLanded;
	'sourceControls.delete': MicrosoftSentinelWarning | MicrosoftSentinelLanded;
	'sourceControls.get': MicrosoftSentinelSourceControl;
	'sourceControls.list': MicrosoftSentinelSourceControlList;
	'sourceControls.listRepositories':
		| MicrosoftSentinelRepoList
		| MicrosoftSentinelLanded;
	'threatIndicators.appendTags':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'threatIndicators.createNew':
		| MicrosoftSentinelThreatIntelligenceInformationVariants
		| MicrosoftSentinelLanded;
	'threatIndicators.createOrUpdate':
		| MicrosoftSentinelThreatIntelligenceInformationVariants
		| MicrosoftSentinelLanded;
	'threatIndicators.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'threatIndicators.get': MicrosoftSentinelThreatIntelligenceInformationVariants;
	'threatIndicators.list': MicrosoftSentinelThreatIntelligenceInformationList;
	'threatIndicators.listMetrics': MicrosoftSentinelThreatIntelligenceMetricsList;
	'threatIndicators.query':
		| MicrosoftSentinelThreatIntelligenceInformationList
		| MicrosoftSentinelLanded;
	'threatIndicators.replaceTags':
		| MicrosoftSentinelThreatIntelligenceInformationVariants
		| MicrosoftSentinelLanded;
	'threatIntelligence.count':
		| MicrosoftSentinelThreatIntelligenceCount
		| MicrosoftSentinelLanded;
	'threatIntelligence.query':
		| MicrosoftSentinelThreatIntelligenceList
		| MicrosoftSentinelLanded;
	'watchlistItems.createOrUpdate':
		| MicrosoftSentinelWatchlistItem
		| MicrosoftSentinelLanded;
	'watchlistItems.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'watchlistItems.get': MicrosoftSentinelWatchlistItem;
	'watchlistItems.list': MicrosoftSentinelWatchlistItemList;
	'watchlists.createOrUpdate':
		| MicrosoftSentinelWatchlist
		| MicrosoftSentinelLanded;
	'watchlists.delete':
		| MicrosoftSentinelAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'watchlists.get': MicrosoftSentinelWatchlist;
	'watchlists.list': MicrosoftSentinelWatchlistList;
	'workspaceManagerAssignments.createOrUpdate':
		| MicrosoftSentinelWorkspaceManagerAssignment
		| MicrosoftSentinelLanded;
	'workspaceManagerAssignments.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'workspaceManagerAssignments.get': MicrosoftSentinelWorkspaceManagerAssignment;
	'workspaceManagerAssignments.list': MicrosoftSentinelWorkspaceManagerAssignmentList;
	'workspaceManagerConfigurations.createOrUpdate':
		| MicrosoftSentinelWorkspaceManagerConfiguration
		| MicrosoftSentinelLanded;
	'workspaceManagerConfigurations.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'workspaceManagerConfigurations.get': MicrosoftSentinelWorkspaceManagerConfiguration;
	'workspaceManagerConfigurations.list': MicrosoftSentinelWorkspaceManagerConfigurationList;
	'workspaceManagerGroups.createOrUpdate':
		| MicrosoftSentinelWorkspaceManagerGroup
		| MicrosoftSentinelLanded;
	'workspaceManagerGroups.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'workspaceManagerGroups.get': MicrosoftSentinelWorkspaceManagerGroup;
	'workspaceManagerGroups.list': MicrosoftSentinelWorkspaceManagerGroupList;
	'workspaceManagerJobs.create': MicrosoftSentinelJob | MicrosoftSentinelLanded;
	'workspaceManagerJobs.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'workspaceManagerJobs.get': MicrosoftSentinelJob;
	'workspaceManagerJobs.list': MicrosoftSentinelJobList;
	'workspaceManagerMembers.createOrUpdate':
		| MicrosoftSentinelWorkspaceManagerMember
		| MicrosoftSentinelLanded;
	'workspaceManagerMembers.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftSentinelLanded;
	'workspaceManagerMembers.get': MicrosoftSentinelWorkspaceManagerMember;
	'workspaceManagerMembers.list': MicrosoftSentinelWorkspaceManagerMembersList;
};
