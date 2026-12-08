// Generated from PowerBi's OpenAPI spec (https://github.com/microsoft/PowerBI-CSharp/blob/feb3439a39a0a96fddf389c5a80aac53082fec34/sdk/swaggers/swagger.json,
// fetched 2026-12-08); powerbi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type PowerBiJsonValue =
	| null
	| boolean
	| number
	| string
	| PowerBiJsonValue[]
	| { [key: string]: PowerBiJsonValue | undefined };

export const POWERBI_OPERATION_IDS = [
	'dashboards.create',
	'dashboards.createForWorkspace',
	'dashboards.delete',
	'dashboards.deleteForWorkspace',
	'dashboards.get',
	'dashboards.getForWorkspace',
	'dashboards.list',
	'dashboards.listForWorkspace',
	'dataflowTransactions.list',
	'dataflows.delete',
	'dataflows.list',
	'dataflows.refresh',
	'dataflows.update',
	'datasetRefreshes.cancel',
	'datasetRefreshes.cancelForWorkspace',
	'datasetRefreshes.get',
	'datasetRefreshes.getForWorkspace',
	'datasetRefreshes.list',
	'datasetRefreshes.listForWorkspace',
	'datasetRefreshes.start',
	'datasetRefreshes.startForWorkspace',
	'datasetSources.list',
	'datasetSources.listForWorkspace',
	'datasets.delete',
	'datasets.deleteForWorkspace',
	'datasets.get',
	'datasets.getForWorkspace',
	'datasets.list',
	'datasets.listForWorkspace',
	'datasets.query',
	'datasets.queryForWorkspace',
	'datasets.update',
	'datasets.updateForWorkspace',
	'imports.get',
	'imports.getForWorkspace',
	'imports.list',
	'imports.listForWorkspace',
	'pages.get',
	'pages.getForWorkspace',
	'pages.list',
	'pages.listForWorkspace',
	'refreshSchedules.get',
	'refreshSchedules.getForWorkspace',
	'refreshSchedules.update',
	'refreshSchedules.updateForWorkspace',
	'reports.clone',
	'reports.cloneForWorkspace',
	'reports.delete',
	'reports.deleteForWorkspace',
	'reports.get',
	'reports.getForWorkspace',
	'reports.list',
	'reports.listForWorkspace',
	'reports.rebind',
	'reports.rebindForWorkspace',
	'tiles.get',
	'tiles.getForWorkspace',
	'tiles.list',
	'tiles.listForWorkspace',
	'workspaceUsers.add',
	'workspaceUsers.list',
	'workspaceUsers.remove',
	'workspaceUsers.update',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.list',
	'workspaces.update',
] as const;

export type PowerBiOperationId = (typeof POWERBI_OPERATION_IDS)[number];

/** A dataset query */
export type PowerBiDatasetExecuteQueriesQueryInput = {
	/** The DAX query to be executed */
	query: string;
};

/** The serialization settings for the results of a dataset query */
export type PowerBiDatasetExecuteQueriesSerializationSettingsInput = {
	/** Whether null (blank) values should be included in the result set. If unspecified, the default value is `false`. */
	includeNulls?: boolean;
};

/** Query scale-out settings of a dataset */
export type PowerBiDatasetQueryScaleOutSettingsInput = {
	/** Whether the dataset automatically syncs read-only replicas */
	autoSyncReadOnlyReplicas?: boolean;
	/** Maximum number of read-only replicas for the dataset (0-64, -1 for automatic number of replicas) */
	maxReadOnlyReplicas?: number;
};

/** Power BI dataset refresh target */
export type PowerBiDatasetRefreshObjectsInput = {
	/** Table to refresh */
	table?: string;
	/** Partition to refresh */
	partition?: string;
};

/** The default dataset storage format in the group */
export type PowerBiDefaultDatasetStorageFormatInput = 'Small' | 'Large';

/** The principal type */
export type PowerBiPrincipalTypeInput = 'None' | 'User' | 'Group' | 'App';

/** A Power BI refresh schedule for [imported model](https://learn.microsoft.com/power-bi/connect-data/refresh-data#datasets-in-import-mode) */
export type PowerBiRefreshScheduleInput = {
	/** The days on which to execute the refresh */
	days?: Array<
		| 'Monday'
		| 'Tuesday'
		| 'Wednesday'
		| 'Thursday'
		| 'Friday'
		| 'Saturday'
		| 'Sunday'
	>;
	/** The times of day to execute the refresh */
	times?: Array<string>;
	/** Whether the refresh is enabled */
	enabled?: boolean;
	/** The ID of the time zone to use. For more information, see [Time zone info](https://learn.microsoft.com/dotnet/api/system.timezoneinfo.id). */
	localTimeZoneId?: string;
	/** The notification option on termination of a scheduled refresh. Service principals only support the `NoNotification` value. */
	notifyOption?: 'NoNotification' | 'MailOnFailure';
};

/** A Power BI service principal profile. Only relevant for [Power BI Embedded multi-tenancy solution](https://learn.microsoft.com/power-bi/developer/embedded/embed-multi-tenancy). */
export type PowerBiServicePrincipalProfileInput = {
	/** The service principal profile ID */
	id: string;
	/** The service principal profile name */
	displayName?: string;
};

/** A response detailing a user-owned Azure resource such as a Log Analytics workspace. */
export type PowerBiAzureResource = {
	/** An identifier for the resource within Power BI. */
	id?: string | null;
	/** The Azure subscription where the resource resides. */
	subscriptionId?: string | null;
	/** The resource group within the subscription where the resource resides. */
	resourceGroup?: string | null;
	/** The name of the resource. */
	resourceName?: string | null;
};

/** A Power BI dashboard. The API returns a subset of the following list of dashboard properties. The subset depends on the API called, caller permissions, and the availability of data in the Power BI database. */
export type PowerBiDashboard = PowerBiDashboardBaseProperties &
	PowerBiDashboardNavigationProperties &
	PowerBiDashboardUserProperties &
	PowerBiSubscriptionProperties;

/** Power BI dashboard common properties. The API returns a subset of the following list of report properties. The subset depends on the API called, caller permissions, and the availability of data in the Power BI database. */
export type PowerBiDashboardBaseProperties = {
	/** The dashboard ID */
	id?: string | null;
	/** The display name of the dashboard */
	displayName?: string | null;
	/** Whether the dashboard is read-only */
	isReadOnly?: boolean | null;
	/** The app ID, returned only if the dashboard belongs to an app */
	appId?: string | null;
};

/** A list of navigation related properties of a Dashboard. */
export type PowerBiDashboardNavigationProperties = {
	/** The web URL of the dashboard */
	webUrl?: string | null;
	/** The embed URL of the dashboard */
	embedUrl?: string | null;
};

/** A Power BI user access right entry for a dashboard */
export type PowerBiDashboardUser = PowerBiUser & {
	/** The access right that the user has for the dashboard (permission level) */
	dashboardUserAccessRight?: string | null;
};

export type PowerBiDashboardUserProperties = {
	/** (Empty value) The dashboard user access details. This property will be removed from the payload response in an upcoming release. You can retrieve user information on a Power BI dashboard by using the [Get Dashboard Users as… */
	users?: Array<PowerBiDashboardUser> | null;
};

/** The OData response wrapper for a Power BI dashboard collection */
export type PowerBiDashboards = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The dashboard collection */
	value?: Array<PowerBiDashboard> | null;
};

/** The metadata of a dataflow. Below is a list of properties that may be returned for a dataflow. Only a subset of the properties will be returned depending on the API called, the caller permissions and the availability of the data in the Power BI database. */
export type PowerBiDataflow = PowerBiDataflowBaseProperties;

/** The metadata of a dataflow. The API returns a subset of the following list of dataflow properties. The subset depends on the API called, caller permissions, and the availability of data in the Power BI database. */
export type PowerBiDataflowBaseProperties = {
	/** The dataflow ID */
	objectId?: string | null;
	/** The dataflow name */
	name?: string | null;
	/** The dataflow description */
	description?: string | null;
	/** A URL to the dataflow definition file (model.json) */
	modelUrl?: string | null;
	/** The dataflow owner */
	configuredBy?: string | null;
	/** (Empty value) The dataflow user access details. This property will be removed from the payload response in an upcoming release. You can retrieve user information on a Power BI dataflow by using the [Get Dataflow Users as… */
	users?: Array<PowerBiDataflowUser> | null;
};

/** A Power BI dataflow transaction */
export type PowerBiDataflowTransaction = {
	/** The transaction ID */
	id?: string | null;
	/** The type of refresh transaction */
	refreshType?: string | null;
	/** The start time of the transaction */
	startTime?: string | null;
	/** The end time of the transaction */
	endTime?: string | null;
	/** The status of the transaction */
	status?: string | null;
};

/** Odata response wrapper for dataflow transactions */
export type PowerBiDataflowTransactions = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The dataflow transactions */
	value?: Array<PowerBiDataflowTransaction> | null;
};

/** A Power BI user access right entry for a dataflow */
export type PowerBiDataflowUser = PowerBiUser & {
	/** The access right that a user has for the dataflow (permission level) */
	DataflowUserAccessRight?: string | null;
};

/** OData response wrapper for a dataflow metadata list */
export type PowerBiDataflows = {
	'@odata.context'?: string | null;
	/** The dataflow metadata list */
	value?: Array<PowerBiDataflow> | null;
};

/** A Power BI dataset. The API returns a subset of the following list of dataset properties. The subset depends on the API called, caller permissions, and the availability of the data in the Power BI database. */
export type PowerBiDataset = PowerBiDatasetBaseProperties &
	PowerBiDatasetNavigationProperties &
	PowerBiDatasetSecurityProperties &
	PowerBiDatasetUserProperties &
	PowerBiDatasetMiscProperties &
	PowerBiDatasetStorageMode & {
		queryScaleOutSettings?: PowerBiDatasetQueryScaleOutSettings | null;
	};

/** A Power BI dataset. The API returns a subset of the following list of dataset properties. The subset depends on the API called, caller permissions, and the availability of the data in the Power BI database. */
export type PowerBiDatasetBaseProperties = {
	/** The dataset ID */
	id?: string | null;
	/** The dataset name */
	name?: string | null;
	/** The dataset owner */
	configuredBy?: string | null;
	/** The dataset creation date and time */
	createdDate?: string | null;
	/** The content provider type for the semantic model. The following ContentProviderTypes are stored in the tenant home region: | ContentProviderType | |-| | Excel | | CSV | | UsageMetricsUserReport | | UsageMetricsUserDashboard | | RealTimeInPushMode | | RealTimeInPubNubMode | |… */
	ContentProviderType?: string | null;
	/** The dataset description */
	description?: string | null;
	/** The list of all the dataflows this item depends on */
	upstreamDataflows?: Array<PowerBiDependentDataflow> | null;
};

/** The details of an error, if present. */
export type PowerBiDatasetExecuteQueriesError = {
	/** The code associated with the error */
	code?: string | null;
	/** The message of the error. If not present here, this information my also be found in details object nested under the error object. */
	message?: string | null;
};

/** The details of the information protection label, if any, associated with the dataset. */
export type PowerBiDatasetExecuteQueriesInformationProtectionLabel = {
	/** The identifier (guid) of the information protection label */
	id?: string | null;
	/** The display name of the information protection label */
	name?: string | null;
};

/** The results from a single dataset query */
export type PowerBiDatasetExecuteQueriesQueryResult = {
	/** A list of tables data for a query */
	tables?: Array<PowerBiDatasetExecuteQueriesTableResult> | null;
	/** The details of an error, if present. */
	error?: PowerBiDatasetExecuteQueriesError | null;
};

/** The response to a dataset execute queries request */
export type PowerBiDatasetExecuteQueriesResponse = {
	/** The details of the information protection label, if any, associated with the dataset. */
	informationProtectionLabel?: PowerBiDatasetExecuteQueriesInformationProtectionLabel | null;
	/** The list of results, one per input query. */
	results?: Array<PowerBiDatasetExecuteQueriesQueryResult> | null;
	/** The details of an error, if present. */
	error?: PowerBiDatasetExecuteQueriesError | null;
};

/** A set of key-value pairs representing the column name and a row value. The column name is the key of the pair. */
export type PowerBiDatasetExecuteQueriesRowResult = Record<
	string,
	PowerBiJsonValue
>;

/** A table of data */
export type PowerBiDatasetExecuteQueriesTableResult = {
	/** A list of rows */
	rows?: Array<PowerBiDatasetExecuteQueriesRowResult> | null;
	/** The details of an error, if present. */
	error?: PowerBiDatasetExecuteQueriesError | null;
};

/** A list of miscellaneous properties returned for a dataset. Returned by User and Admin APIs. */
export type PowerBiDatasetMiscProperties = {
	/** Whether the dataset allows adding new rows */
	addRowsAPIEnabled?: boolean | null;
	/** This field returns `true` when the dataset is either recently refreshed or is configured for automatic refresh, with the connection mode specifically set to 'Import'. The value will return `false` for other connection modes, such as 'DirectQuery' and 'LiveConnection', regardless of whether the… */
	isRefreshable?: boolean | null;
	/** Whether the dataset can be shared with external users to be consumed in their own tenant */
	isInPlaceSharingEnabled?: boolean | null;
};

/** A list of navigation related properties of a dataset. */
export type PowerBiDatasetNavigationProperties = {
	/** The dataset create report embed URL */
	createReportEmbedURL?: string | null;
	/** The dataset Q&A embed URL */
	qnaEmbedURL?: string | null;
	/** The web URL of the dataset */
	webUrl?: string | null;
};

/** Query scale-out settings of a dataset */
export type PowerBiDatasetQueryScaleOutSettings = {
	/** Whether the dataset automatically syncs read-only replicas */
	autoSyncReadOnlyReplicas?: boolean | null;
	/** Maximum number of read-only replicas for the dataset (0-64, -1 for automatic number of replicas) */
	maxReadOnlyReplicas?: number | null;
};

/** A Power BI refresh detail entry */
export type PowerBiDatasetRefreshDetail = {
	/** The start date and time of the refresh */
	startTime?: string | null;
	/** The end date and time of the refresh (may be empty if a refresh is in progress) */
	endTime?: string | null;
	/** The type of processing to perform */
	type?: PowerBiDatasetRefreshDetailType | null;
	/** Determines if objects will be committed in batches or only when complete */
	commitMode?: string | null;
	/** Dataset operation general status */
	status?: string | null;
	/** Dataset operation detailed status */
	extendedStatus?: string | null;
	/** The type of processing for the current iteration. This is useful when `commitMode` is set to `PartialBatch` */
	currentRefreshType?: PowerBiDatasetRefreshDetailType | null;
	/** The number of attempts for the refresh request */
	numberOfAttempts?: number | null;
	/** An array of objects included in the refresh request */
	objects?: Array<PowerBiDatasetRefreshObjectResult> | null;
	/** An array of engine error or warning messages for the refresh request */
	messages?: Array<PowerBiEngineMessage> | null;
	/** The refresh attempt list. */
	refreshAttempts?: Array<PowerBiRefreshAttempt> | null;
	/** The type of refresh request that initiated this refresh operation */
	initiatedBy?: string | null;
	/** The service exception details in JSON format, if any */
	serviceExceptionJson?: string | null;
};

/** The type of processing to perform */
export type PowerBiDatasetRefreshDetailType = string;

/** An object processed during the dataset refresh. */
export type PowerBiDatasetRefreshObjectResult = PowerBiDatasetRefreshObjects & {
	status?: string | null;
};

/** Power BI dataset refresh target */
export type PowerBiDatasetRefreshObjects = {
	/** Table to refresh */
	table?: string | null;
	/** Partition to refresh */
	partition?: string | null;
};

/** A list of security related properties of a Power BI dataset. */
export type PowerBiDatasetSecurityProperties = {
	/** Whether the dataset requires an effective identity, which you must send in a [GenerateToken](https://learn.microsoft.com/rest/api/power-bi/embed-token/generate-token) API call. */
	isEffectiveIdentityRequired?: boolean | null;
	/** Whether row-level security is defined inside the Power BI .pbix file. If so, you must specify a role. */
	isEffectiveIdentityRolesRequired?: boolean | null;
	/** Whether the dataset requires an on-premises data gateway */
	isOnPremGatewayRequired?: boolean | null;
	/** Dataset encryption information. Only applicable when `$expand` is specified. */
	Encryption?: PowerBiEncryption | null;
};

export type PowerBiDatasetStorageMode = {
	/** The dataset storage mode */
	targetStorageMode?: string | null;
};

/** A Power BI user access right entry for a dataset */
export type PowerBiDatasetUser = PowerBiUser & {
	/** The access right that the user has for the dataset (permission level) */
	datasetUserAccessRight?: string | null;
};

export type PowerBiDatasetUserProperties = {
	/** (Empty value) The dataset user access details. This property will be removed from the payload response in an upcoming release. You can retrieve user information on a Power BI item (such as a report or a dashboard) by using the [Get Dataset Users as… */
	users?: Array<PowerBiDatasetUser> | null;
};

/** A dataset OData list wrapper */
export type PowerBiDatasets = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The datasets */
	value?: Array<PowerBiDataset> | null;
};

/** A Power BI data source */
export type PowerBiDatasource = {
	/** (Deprecated) The data source name. Available only for DirectQuery. */
	name?: string | null;
	/** (Deprecated) The data source connection string. Available only for DirectQuery. */
	connectionString?: string | null;
	/** The data source type */
	datasourceType?: string | null;
	/** The data source connection details */
	connectionDetails?: PowerBiDatasourceConnectionDetails | null;
	/** The bound gateway ID, which is empty when not bound to a gateway. When using a gateway cluster, the gateway ID refers to the primary (first) gateway in the cluster and is similar to the gateway cluster ID. */
	gatewayId?: string | null;
	/** The bound data source ID, which is empty when not bound to a gateway */
	datasourceId?: string | null;
};

/** The Power BI data source connection details. See examples in [Get Datasources](https://learn.microsoft.com/rest/api/power-bi/datasets/get-datasources#examples) or [Get Datasources In Group](https://learn.microsoft.com/rest/api/power-bi/datasets/get-datasources-in-group#examples). */
export type PowerBiDatasourceConnectionDetails = {
	/** The connection server */
	server?: string | null;
	/** The connection database */
	database?: string | null;
	/** The connection URL */
	url?: string | null;
	/** The connection path */
	path?: string | null;
	/** The connection kind */
	kind?: string | null;
	/** The connection account */
	account?: string | null;
	/** The connection domain */
	domain?: string | null;
	/** The connection email address */
	emailAddress?: string | null;
	/** The connection login server */
	loginServer?: string | null;
	/** The connection class information */
	classInfo?: string | null;
};

/** The OData response wrapper for a Power BI data source collection */
export type PowerBiDatasources = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The data source collection */
	value?: Array<PowerBiDatasource> | null;
};

/** The default dataset storage format in the group */
export type PowerBiDefaultDatasetStorageFormat = string;

/** A Power BI dependent dataflow */
export type PowerBiDependentDataflow = {
	/** The target dataflow ID */
	targetDataflowId?: string | null;
	/** The target group ID */
	groupId?: string | null;
};

/** Encryption information for a dataset */
export type PowerBiEncryption = {
	/** Dataset encryption status */
	EncryptionStatus?: string | null;
};

/** The error or warning message from engine for enhanced refresh */
export type PowerBiEngineMessage = {
	/** The error code in hex format */
	code?: string | null;
	/** The text of error or warning message */
	message?: string | null;
	/** The type of the error */
	type?: string | null;
};

/** A Power BI group */
export type PowerBiGroup = PowerBiGroupBaseProperties &
	PowerBiGroupExtendedProperties;

export type PowerBiGroupBaseProperties = {
	/** The workspace ID */
	id?: string | null;
	/** The group name */
	name?: string | null;
};

export type PowerBiGroupExtendedProperties = {
	/** Whether the group is read-only */
	isReadOnly?: boolean | null;
	/** Whether the group is assigned to a dedicated capacity */
	isOnDedicatedCapacity?: boolean | null;
	/** The capacity ID */
	capacityId?: string | null;
	/** The Power BI dataflow storage account ID */
	dataflowStorageId?: string | null;
	/** The default dataset storage format in the workspace. Returned only when `isOnDedicatedCapacity` is `true` */
	defaultDatasetStorageFormat?: PowerBiDefaultDatasetStorageFormat | null;
	/** The Log Analytics workspace assigned to the group. This is returned only when retrieving a single group. */
	logAnalyticsWorkspace?: PowerBiAzureResource | null;
};

/** A Power BI user with access to the workspace */
export type PowerBiGroupUser = PowerBiUser & {
	/** The access right (permission level) that a user has on the workspace */
	groupUserAccessRight?: string | null;
};

/** The OData response wrapper for a list of Power BI users with access to a workspace */
export type PowerBiGroupUsers = {
	'@odata.context'?: string | null;
	/** The list of users with access to a workspace */
	value?: Array<PowerBiGroupUser> | null;
};

/** The OData response wrapper for a list of Power BI groups */
export type PowerBiGroups = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The list of groups */
	value?: Array<PowerBiGroup> | null;
};

/** The import object */
export type PowerBiImport = {
	/** The import ID */
	id?: string | null;
	/** The import name */
	name?: string | null;
	/** The import upload state */
	importState?: string | null;
	/** The reports associated with this import */
	reports?: Array<PowerBiReport> | null;
	/** The datasets associated with this import */
	datasets?: Array<PowerBiDataset> | null;
	/** Import creation date and time */
	createdDateTime?: string | null;
	/** Import last update date and time */
	updatedDateTime?: string | null;
	/** The error details when the import has failed */
	error?: PowerBiImportError | null;
};

/** The error details for a failed import */
export type PowerBiImportError = {
	/** The error code */
	code?: string | null;
	/** An array of error details */
	details?: Array<PowerBiPowerBIApiErrorResponseDetail> | null;
};

/** The OData response wrapper for a Power BI import collection */
export type PowerBiImports = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The import collection */
	value?: Array<PowerBiImport> | null;
};

/** A Power BI report page */
export type PowerBiPage = {
	/** The name of the report page */
	name?: string | null;
	/** The display name of the report page */
	displayName?: string | null;
	/** The order of the report page */
	order?: number | null;
};

/** The OData response wrapper for a Power BI page collection */
export type PowerBiPages = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The page collection */
	value?: Array<PowerBiPage> | null;
};

/** Detailed information about a Power BI error response */
export type PowerBiPowerBIApiErrorResponseDetail = {
	/** The error code */
	code?: string | null;
	/** The error message */
	message?: string | null;
	/** The error target */
	target?: string | null;
};

/** The principal type */
export type PowerBiPrincipalType = string;

/** A Power BI refresh history entry */
export type PowerBiRefresh = {
	/** The type of refresh request */
	refreshType?: string | null;
	/** The start date and time of the refresh in UTC format. */
	startTime?: string | null;
	/** The end date and time of the refresh (may be empty if a refresh is in progress) in UTC format. */
	endTime?: string | null;
	/** Failure error code in JSON format (empty if no error) */
	serviceExceptionJson?: string | null;
	/** - `Unknown` if the completion state is unknown or a refresh is in progress. - `Completed` for a successfully completed refresh. - `Failed` for an unsuccessful refresh (`serviceExceptionJson` will contain the error code). - `Disabled` if the refresh is disabled by a selective refresh. */
	status?: string | null;
	/** The identifier of the refresh request. Provide this identifier in all service requests. */
	requestId?: string | null;
	/** The refresh attempt list. */
	refreshAttempts?: Array<PowerBiRefreshAttempt> | null;
};

/** Power BI automatically makes multiple attempts to refresh a dataset if it experiences a refresh failure. This object contains information about each refresh attempt. */
export type PowerBiRefreshAttempt = {
	/** The index of the refresh attempt. */
	attemptId?: number | null;
	/** The start date and time of the refresh attempt. */
	startTime?: string | null;
	/** The end date and time of the refresh attempt. The value is void if the refresh attempt is in progress. */
	endTime?: string | null;
	/** Failure error code in JSON format. Void if there's no error. */
	serviceExceptionJson?: string | null;
	/** The type of refresh attempt. */
	type?: string | null;
	/** The Analysis Services engine execution metrics captured during the refresh attempt. */
	executionMetrics?: Array<Record<string, PowerBiJsonValue>> | null;
};

/** A Power BI refresh schedule for [imported model](https://learn.microsoft.com/power-bi/connect-data/refresh-data#datasets-in-import-mode) */
export type PowerBiRefreshSchedule = {
	/** The days on which to execute the refresh */
	days?: Array<string> | null;
	/** The times of day to execute the refresh */
	times?: Array<string> | null;
	/** Whether the refresh is enabled */
	enabled?: boolean | null;
	/** The ID of the time zone to use. For more information, see [Time zone info](https://learn.microsoft.com/dotnet/api/system.timezoneinfo.id). */
	localTimeZoneId?: string | null;
	/** The notification option on termination of a scheduled refresh. Service principals only support the `NoNotification` value. */
	notifyOption?: string | null;
};

/** The OData response wrapper for a Power BI refresh history list */
export type PowerBiRefreshes = {
	'@odata.context'?: string | null;
	/** The refresh history list */
	value?: Array<PowerBiRefresh> | null;
};

/** A Power BI report. The API returns a subset of the following list of report properties. The subset depends on the API called, caller permissions, and the availability of data in the Power BI database. */
export type PowerBiReport = PowerBiReportBaseProperties &
	PowerBiReportNavigationProperties &
	PowerBiReportUserProperties &
	PowerBiSubscriptionProperties;

/** Power BI report common properties. The API returns a subset of the following list of report properties. The subset depends on the API called, caller permissions, and the availability of data in the Power BI database. */
export type PowerBiReportBaseProperties = {
	/** The report ID */
	id?: string | null;
	/** The name of the report. App reports start with the prefix [App]. */
	name?: string | null;
	/** The dataset ID of the report */
	datasetId?: string | null;
	/** The app ID, returned only if the report belongs to an app */
	appId?: string | null;
	/** The report description */
	description?: string | null;
	/** The report type */
	reportType?: string | null;
	/** The actual report ID when the workspace is published as an app. */
	originalReportId?: string | null;
	/** Indicates whether the current user has the ability to either modify or create a copy of the report. */
	isOwnedByMe?: boolean | null;
	/** The report definition format type. For **PowerBIReport**: - [PBIR](https://learn.microsoft.com/power-bi/developer/projects/projects-report?tabs=v2%2Cdesktop#pbir-format) - [PBIRLegacy](https://learn.microsoft.com/power-bi/developer/projects/projects-report?tabs=v2%2Cdesktop#reportjson) For… */
	format?: string | null;
};

/** A list of navigation related properties of a report. */
export type PowerBiReportNavigationProperties = {
	/** The web URL of the report */
	webUrl?: string | null;
	/** The embed URL of the report */
	embedUrl?: string | null;
};

/** A Power BI user access right entry for a report */
export type PowerBiReportUser = PowerBiUser & {
	/** The access right that the user has for the report (permission level) */
	reportUserAccessRight?: string | null;
};

export type PowerBiReportUserProperties = {
	/** (Empty value) The user access details for a Power BI report. This property will be removed from the payload response in an upcoming release. You can retrieve user information on a Power BI report by using the [Get Report Users as… */
	users?: Array<PowerBiReportUser> | null;
};

/** The OData response wrapper for a Power BI report collection */
export type PowerBiReports = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The report collection */
	value?: Array<PowerBiReport> | null;
};

/** A Power BI service principal profile. Only relevant for [Power BI Embedded multi-tenancy solution](https://learn.microsoft.com/power-bi/developer/embedded/embed-multi-tenancy). */
export type PowerBiServicePrincipalProfile = {
	/** The service principal profile ID */
	id?: string | null;
	/** The service principal profile name */
	displayName?: string | null;
};

/** An email subscription for a Power BI item (such as a report or a dashboard) */
export type PowerBiSubscription = {
	/** The subscription ID */
	id?: string | null;
	/** The app name */
	title?: string | null;
	/** The ID of the subscribed Power BI item (such as a report or a dashboard) */
	artifactId?: string | null;
	/** The name of the subscribed Power BI item (such as a report or a dashboard) */
	artifactDisplayName?: string | null;
	/** The page name of the subscribed Power BI item, if it's a report. */
	subArtifactDisplayName?: string | null;
	/** The type of Power BI item (for example a `Report`, `Dashboard`, or `Dataset`) */
	artifactType?: string | null;
	/** Whether the email subscription is enabled */
	isEnabled?: boolean | null;
	/** The frequency of the email subscription */
	frequency?: string | null;
	/** The start date and time of the email subscription */
	startDate?: string | null;
	/** The end date and time of the email subscription */
	endDate?: string | null;
	/** Whether a subscription link exists in the email subscription */
	linkToContent?: boolean | null;
	/** Whether a screenshot of the report exists in the email subscription */
	previewImage?: boolean | null;
	/** Format of the report attached in the email subscription */
	attachmentFormat?: string | null;
	/** The details of each email subscriber. When using the [Get User Subscriptions As Admin](https://learn.microsoft.com/rest/api/power-bi/admin/users-get-user-subscriptions-as-admin) API call, the returned value is an empty array (null). This property will be removed from the payload response in an… */
	users?: Array<PowerBiSubscriptionUser> | null;
};

export type PowerBiSubscriptionProperties = {
	/** (Empty Value) The subscription details for a Power BI item (such as a report or a dashboard). This property will be removed from the payload response in an upcoming release. You can retrieve subscription information for a Power BI report by using the [Get Report Subscriptions as… */
	subscriptions?: Array<PowerBiSubscription> | null;
};

/** A Power BI email subscription user */
export type PowerBiSubscriptionUser = PowerBiUser;

/** A Power BI tile */
export type PowerBiTile = PowerBiTileBaseProperties &
	PowerBiTileLayoutProperties &
	PowerBiTileEmbedProperties;

export type PowerBiTileBaseProperties = {
	/** The tile ID */
	id?: string | null;
	/** The display name of the tile */
	title?: string | null;
	/** The report ID. Available only for tiles created from a report. */
	reportId?: string | null;
	/** The dataset ID. Available only for tiles created from a report or by using a dataset, such as Q&A tiles. */
	datasetId?: string | null;
};

export type PowerBiTileEmbedProperties = {
	/** The embed URL of the tile */
	embedUrl?: string | null;
	/** The embed data for the tile */
	embedData?: string | null;
};

export type PowerBiTileLayoutProperties = {
	/** The number of tile span rows */
	rowSpan?: number | null;
	/** The number of tile span columns */
	colSpan?: number | null;
};

/** The OData response wrapper for a Power BI tile collection */
export type PowerBiTiles = {
	/** OData context */
	'@odata.context'?: string | null;
	/** The tile collection */
	value?: Array<PowerBiTile> | null;
};

/** A Power BI user */
export type PowerBiUser = {
	/** Email address of the user */
	emailAddress?: string | null;
	/** Display name of the principal */
	displayName?: string | null;
	/** Identifier of the principal */
	identifier?: string | null;
	/** Identifier of the principal in Microsoft Graph. Only available for admin APIs. */
	graphId?: string | null;
	/** Type of the user. */
	userType?: string | null;
	principalType?: PowerBiPrincipalType | null;
	profile?: PowerBiServicePrincipalProfile | null;
};

export type PowerBiOperationInputs = {
	'dashboards.create': {
		/** The name of the new dashboard */
		name: string;
	};
	'dashboards.createForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The name of the new dashboard */
		name: string;
	};
	'dashboards.delete': {
		/** The dashboard ID */
		dashboardId: string;
	};
	'dashboards.deleteForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dashboard ID */
		dashboardId: string;
	};
	'dashboards.get': {
		/** The dashboard ID */
		dashboardId: string;
	};
	'dashboards.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dashboard ID */
		dashboardId: string;
	};
	'dashboards.list': Record<string, never>;
	'dashboards.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
	};
	'dataflowTransactions.list': {
		/** The workspace ID */
		groupId: string;
		/** The dataflow ID */
		dataflowId: string;
	};
	'dataflows.delete': {
		/** The workspace ID */
		groupId: string;
		/** The dataflow ID */
		dataflowId: string;
	};
	'dataflows.list': {
		/** The workspace ID */
		groupId: string;
	};
	'dataflows.refresh': {
		/** The workspace ID */
		groupId: string;
		/** The dataflow ID */
		dataflowId: string;
		/** Type of refresh process to use. */
		processType?: 'default' | 'processFull';
		/** Mail notification options */
		notifyOption: 'NoNotification' | 'MailOnFailure';
	};
	'dataflows.update': {
		/** The workspace ID */
		groupId: string;
		/** The dataflow ID */
		dataflowId: string;
		/** The new name for the dataflow */
		name?: string;
		/** The new description for the dataflow */
		description?: string;
		/** Whether to allow native queries */
		allowNativeQueries?: boolean;
		/** The behavior of the compute engine */
		computeEngineBehavior?:
			| 'computeOptimized'
			| 'computeOn'
			| 'computeDisabled';
	};
	'datasetRefreshes.cancel': {
		/** The dataset ID */
		datasetId: string;
		/** The refresh ID */
		refreshId: string;
	};
	'datasetRefreshes.cancelForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
		/** The refresh ID */
		refreshId: string;
	};
	'datasetRefreshes.get': {
		/** The dataset ID */
		datasetId: string;
		/** The refresh ID */
		refreshId: string;
	};
	'datasetRefreshes.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
		/** The refresh ID */
		refreshId: string;
	};
	'datasetRefreshes.list': {
		/** The dataset ID */
		datasetId: string;
		/** The requested number of entries in the refresh history. If not provided, the default is the last available 60 entries. */
		top?: number;
	};
	'datasetRefreshes.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
		/** The requested number of entries in the refresh history. If not provided, the default is the last available 60 entries. */
		top?: number;
	};
	'datasetRefreshes.start': {
		/** The dataset ID */
		datasetId: string;
		/** Controls email notifications for a standard delegated refresh. Omit for enhanced refresh requests and service principal calls. */
		notifyOption?: 'NoNotification' | 'MailOnFailure' | 'MailOnCompletion';
		/** The type of processing to perform */
		type?:
			| 'Full'
			| 'ClearValues'
			| 'Calculate'
			| 'DataOnly'
			| 'Automatic'
			| 'Defragment'
			| 'full'
			| 'clearValues'
			| 'calculate'
			| 'dataOnly'
			| 'automatic'
			| 'defragment';
		/** Determines if objects will be committed in batches or only when complete */
		commitMode?:
			| 'Transactional'
			| 'PartialBatch'
			| 'transactional'
			| 'partialBatch';
		/** The maximum number of threads on which to run parallel processing commands */
		maxParallelism?: number;
		/** Number of times the operation will retry before failing. Temporary internal errors may trigger a retry of the refresh, even when this parameter is set to 0. */
		retryCount?: number;
		/** An array of objects to be processed */
		objects?: Array<PowerBiDatasetRefreshObjectsInput>;
		/** Determine if the policy is applied or not */
		applyRefreshPolicy?: boolean;
		/** If an incremental refresh policy is applied, the `effectiveDate` parameter overrides the current date. */
		effectiveDate?: string;
		/** If a `timeout` is specified, each data refresh attempt on the semantic model will adhere to that timeout. Note that a single refresh request can include multiple attempts if `retryCount` is specified, which may cause the total refresh duration to exceed the specified timeout. For instance,… */
		timeout?: string;
	};
	'datasetRefreshes.startForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
		/** Controls email notifications for a standard delegated refresh. Omit for enhanced refresh requests and service principal calls. */
		notifyOption?: 'NoNotification' | 'MailOnFailure' | 'MailOnCompletion';
		/** The type of processing to perform */
		type?:
			| 'Full'
			| 'ClearValues'
			| 'Calculate'
			| 'DataOnly'
			| 'Automatic'
			| 'Defragment'
			| 'full'
			| 'clearValues'
			| 'calculate'
			| 'dataOnly'
			| 'automatic'
			| 'defragment';
		/** Determines if objects will be committed in batches or only when complete */
		commitMode?:
			| 'Transactional'
			| 'PartialBatch'
			| 'transactional'
			| 'partialBatch';
		/** The maximum number of threads on which to run parallel processing commands */
		maxParallelism?: number;
		/** Number of times the operation will retry before failing. Temporary internal errors may trigger a retry of the refresh, even when this parameter is set to 0. */
		retryCount?: number;
		/** An array of objects to be processed */
		objects?: Array<PowerBiDatasetRefreshObjectsInput>;
		/** Determine if the policy is applied or not */
		applyRefreshPolicy?: boolean;
		/** If an incremental refresh policy is applied, the `effectiveDate` parameter overrides the current date. */
		effectiveDate?: string;
		/** If a `timeout` is specified, each data refresh attempt on the semantic model will adhere to that timeout. Note that a single refresh request can include multiple attempts if `retryCount` is specified, which may cause the total refresh duration to exceed the specified timeout. For instance,… */
		timeout?: string;
	};
	'datasetSources.list': {
		/** The dataset ID */
		datasetId: string;
	};
	'datasetSources.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
		datasetId: string;
	};
	'datasets.delete': {
		/** The dataset ID */
		datasetId: string;
	};
	'datasets.deleteForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
	};
	'datasets.get': {
		/** The dataset ID */
		datasetId: string;
	};
	'datasets.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
	};
	'datasets.list': Record<string, never>;
	'datasets.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
	};
	'datasets.query': {
		/** The dataset ID */
		datasetId: string;
		/** The list of dataset queries to execute */
		queries: Array<PowerBiDatasetExecuteQueriesQueryInput>;
		/** The serialization settings for the result set */
		serializerSettings?: PowerBiDatasetExecuteQueriesSerializationSettingsInput;
		/** The UPN of a user to be impersonated. If the model is not RLS enabled, this will be ignored. */
		impersonatedUserName?: string;
	};
	'datasets.queryForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
		/** The list of dataset queries to execute */
		queries: Array<PowerBiDatasetExecuteQueriesQueryInput>;
		/** The serialization settings for the result set */
		serializerSettings?: PowerBiDatasetExecuteQueriesSerializationSettingsInput;
		/** The UPN of a user to be impersonated. If the model is not RLS enabled, this will be ignored. */
		impersonatedUserName?: string;
	};
	'datasets.update': {
		/** The dataset ID */
		datasetId: string;
		/** The dataset storage mode */
		targetStorageMode?: string;
		queryScaleOutSettings?: PowerBiDatasetQueryScaleOutSettingsInput;
	};
	'datasets.updateForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
		/** The dataset storage mode */
		targetStorageMode?: string;
		queryScaleOutSettings?: PowerBiDatasetQueryScaleOutSettingsInput;
	};
	'imports.get': {
		/** The import ID */
		importId: string;
	};
	'imports.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The import ID */
		importId: string;
	};
	'imports.list': Record<string, never>;
	'imports.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
	};
	'pages.get': {
		/** The report ID */
		reportId: string;
		/** The page name */
		pageName: string;
	};
	'pages.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The report ID */
		reportId: string;
		/** The page name */
		pageName: string;
	};
	'pages.list': {
		/** The report ID */
		reportId: string;
	};
	'pages.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The report ID */
		reportId: string;
	};
	'refreshSchedules.get': {
		/** The dataset ID */
		datasetId: string;
	};
	'refreshSchedules.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
	};
	'refreshSchedules.update': {
		/** The dataset ID */
		datasetId: string;
		/** An object that contains the details of a refresh schedule */
		value: PowerBiRefreshScheduleInput;
	};
	'refreshSchedules.updateForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dataset ID */
		datasetId: string;
		/** An object that contains the details of a refresh schedule */
		value: PowerBiRefreshScheduleInput;
	};
	'reports.clone': {
		/** The report ID */
		reportId: string;
		/** The new report name */
		name: string;
		/** Optional. Parameter for specifying the target workspace ID. An empty GUID (`00000000-0000-0000-0000-000000000000`) indicates **My workspace**. If this parameter isn't provided, the new report will be cloned within the same workspace as the source report. */
		targetWorkspaceId?: string;
		/** Optional. Parameter for specifying the target associated dataset ID. If not provided, the new report will be associated with the same dataset as the source report. */
		targetModelId?: string;
	};
	'reports.cloneForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The report ID */
		reportId: string;
		/** The new report name */
		name: string;
		/** Optional. Parameter for specifying the target workspace ID. An empty GUID (`00000000-0000-0000-0000-000000000000`) indicates **My workspace**. If this parameter isn't provided, the new report will be cloned within the same workspace as the source report. */
		targetWorkspaceId?: string;
		/** Optional. Parameter for specifying the target associated dataset ID. If not provided, the new report will be associated with the same dataset as the source report. */
		targetModelId?: string;
	};
	'reports.delete': {
		/** The report ID */
		reportId: string;
	};
	'reports.deleteForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The report ID */
		reportId: string;
	};
	'reports.get': {
		/** The report ID */
		reportId: string;
	};
	'reports.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The report ID */
		reportId: string;
	};
	'reports.list': Record<string, never>;
	'reports.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
	};
	'reports.rebind': {
		/** The report ID */
		reportId: string;
		/** The new dataset for the rebound report. If the dataset resides in a different workspace than the report, a shared dataset will be created in the report's workspace. */
		datasetId: string;
	};
	'reports.rebindForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The report ID */
		reportId: string;
		/** The new dataset for the rebound report. If the dataset resides in a different workspace than the report, a shared dataset will be created in the report's workspace. */
		datasetId: string;
	};
	'tiles.get': {
		/** The dashboard ID */
		dashboardId: string;
		/** The tile ID */
		tileId: string;
	};
	'tiles.getForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dashboard ID */
		dashboardId: string;
		/** The tile ID */
		tileId: string;
	};
	'tiles.list': {
		/** The dashboard ID */
		dashboardId: string;
	};
	'tiles.listForWorkspace': {
		/** The workspace ID */
		groupId: string;
		/** The dashboard ID */
		dashboardId: string;
	};
	'workspaceUsers.add': {
		/** The workspace ID */
		groupId: string;
		/** Email address of the user */
		emailAddress?: string;
		/** Display name of the principal */
		displayName?: string;
		/** Identifier of the principal */
		identifier: string;
		/** Identifier of the principal in Microsoft Graph. Only available for admin APIs. */
		graphId?: string;
		/** Type of the user. */
		userType?: string;
		principalType: PowerBiPrincipalTypeInput;
		profile?: PowerBiServicePrincipalProfileInput;
		/** The access right (permission level) that a user has on the workspace */
		groupUserAccessRight:
			| 'None'
			| 'Member'
			| 'Admin'
			| 'Contributor'
			| 'Viewer';
	};
	'workspaceUsers.list': {
		/** The workspace ID */
		groupId: string;
		/** Returns only the first n results */
		top?: number;
		/** Skips the first n results */
		skip?: number;
	};
	'workspaceUsers.remove': {
		/** The workspace ID */
		groupId: string;
		/** The email address of the user or object ID of the service principal to delete */
		user: string;
		/** The service principal profile ID to delete */
		profileId?: string;
	};
	'workspaceUsers.update': {
		/** The workspace ID */
		groupId: string;
		/** Email address of the user */
		emailAddress?: string;
		/** Display name of the principal */
		displayName?: string;
		/** Identifier of the principal */
		identifier: string;
		/** Identifier of the principal in Microsoft Graph. Only available for admin APIs. */
		graphId?: string;
		/** Type of the user. */
		userType?: string;
		principalType: PowerBiPrincipalTypeInput;
		profile?: PowerBiServicePrincipalProfileInput;
		/** The access right (permission level) that a user has on the workspace */
		groupUserAccessRight:
			| 'None'
			| 'Member'
			| 'Admin'
			| 'Contributor'
			| 'Viewer';
	};
	'workspaces.create': {
		/** (Preview feature) Whether to create a workspace. The only supported value is `true`. */
		workspaceV2?: true;
		/** The name of the newly created group */
		name: string;
	};
	'workspaces.delete': {
		/** The workspace ID */
		groupId: string;
	};
	'workspaces.get': {
		/** The workspace ID */
		groupId: string;
	};
	'workspaces.list': {
		/** Returns a subset of a results based on [Odata](https://docs.oasis-open.org/odata/odata/v4.01/odata-v4.01-part2-url-conventions.html#sec_SystemQueryOptions) filter query parameter condition. */
		filter?: string;
		/** Returns only the first n results */
		top?: number;
		/** Skips the first n results */
		skip?: number;
	};
	'workspaces.update': {
		/** The workspace ID */
		groupId: string;
		/** The group name */
		name?: string;
		/** The default dataset storage format in the group */
		defaultDatasetStorageFormat?: PowerBiDefaultDatasetStorageFormatInput;
	};
};

export type PowerBiOperationOutputs = {
	'dashboards.create': PowerBiDashboard;
	'dashboards.createForWorkspace': PowerBiDashboard;
	'dashboards.delete': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.deleteForWorkspace': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.get': PowerBiDashboard;
	'dashboards.getForWorkspace': PowerBiDashboard;
	'dashboards.list': PowerBiDashboards;
	'dashboards.listForWorkspace': PowerBiDashboards;
	'dataflowTransactions.list': PowerBiDataflowTransactions;
	'dataflows.delete': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'dataflows.list': PowerBiDataflows;
	'dataflows.refresh': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'dataflows.update': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'datasetRefreshes.cancel': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'datasetRefreshes.cancelForWorkspace': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'datasetRefreshes.get': PowerBiDatasetRefreshDetail;
	'datasetRefreshes.getForWorkspace': PowerBiDatasetRefreshDetail;
	'datasetRefreshes.list': PowerBiRefreshes;
	'datasetRefreshes.listForWorkspace': PowerBiRefreshes;
	'datasetRefreshes.start':
		| string
		| {
				/** PowerBi accepted the call; it answered with no body. */ success: true;
		  };
	'datasetRefreshes.startForWorkspace':
		| string
		| {
				/** PowerBi accepted the call; it answered with no body. */ success: true;
		  };
	'datasetSources.list': PowerBiDatasources;
	'datasetSources.listForWorkspace': PowerBiDatasources;
	'datasets.delete': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'datasets.deleteForWorkspace': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'datasets.get': PowerBiDataset;
	'datasets.getForWorkspace': PowerBiDataset;
	'datasets.list': PowerBiDatasets;
	'datasets.listForWorkspace': PowerBiDatasets;
	'datasets.query': PowerBiDatasetExecuteQueriesResponse;
	'datasets.queryForWorkspace': PowerBiDatasetExecuteQueriesResponse;
	'datasets.update': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'datasets.updateForWorkspace': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'imports.get': PowerBiImport;
	'imports.getForWorkspace': PowerBiImport;
	'imports.list': PowerBiImports;
	'imports.listForWorkspace': PowerBiImports;
	'pages.get': PowerBiPage;
	'pages.getForWorkspace': PowerBiPage;
	'pages.list': PowerBiPages;
	'pages.listForWorkspace': PowerBiPages;
	'refreshSchedules.get': PowerBiRefreshSchedule;
	'refreshSchedules.getForWorkspace': PowerBiRefreshSchedule;
	'refreshSchedules.update': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'refreshSchedules.updateForWorkspace': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'reports.clone': PowerBiReport;
	'reports.cloneForWorkspace': PowerBiReport;
	'reports.delete': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'reports.deleteForWorkspace': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'reports.get': PowerBiReport;
	'reports.getForWorkspace': PowerBiReport;
	'reports.list': PowerBiReports;
	'reports.listForWorkspace': PowerBiReports;
	'reports.rebind': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'reports.rebindForWorkspace': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'tiles.get': PowerBiTile;
	'tiles.getForWorkspace': PowerBiTile;
	'tiles.list': PowerBiTiles;
	'tiles.listForWorkspace': PowerBiTiles;
	'workspaceUsers.add': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.list': PowerBiGroupUsers;
	'workspaceUsers.remove': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.update': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.create': PowerBiGroups & PowerBiGroup;
	'workspaces.delete': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.get': PowerBiGroup;
	'workspaces.list': PowerBiGroups;
	'workspaces.update': {
		/** PowerBi accepted the call; it answered with no body. */
		success: true;
	};
};
