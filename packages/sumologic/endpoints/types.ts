import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelAccountStatusResponse = z.object({
	pricingModel: z.string().nullish(),
	canUpdatePlan: z.boolean().nullish(),
	planType: z.string().nullish(),
	planExpirationDays: numeric.nullish(),
	applicationUse: z.string().nullish(),
	accountActivated: z.boolean().nullish(),
	totalCredits: numeric.nullish(),
	logModel: z.string().nullish(),
	isSubscriptionV2: z.boolean().nullish(),
});
const modelAppDefinition2 = z.object({
	contentId: z.string().nullish(),
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	appVersion: z.string().nullish(),
	preview: z.boolean().nullish(),
	manifestVersion: z.string().nullish(),
});
const modelAppManifest2 = z.object({
	family: z.string().nullish(),
	categories: z.array(z.string()).nullish(),
	hoverText: z.string().nullish(),
	iconURL: z.string().nullish(),
	screenshotURLs: z.array(z.string()).nullish(),
	helpURL: z.string().nullish(),
	communityURL: z.string().nullish(),
	requirements: z.array(z.string()).nullish(),
	accountTypes: z.array(z.string()).nullish(),
	requiresInstallationInstructions: z.boolean().nullish(),
	installationInstructions: z.string().nullish(),
	author: z.string().nullish(),
	authorWebsite: z.string().nullish(),
});
const modelApp1 = z.object({
	appDefinition: modelAppDefinition2.nullish(),
	appManifest: modelAppManifest2.nullish(),
});
const modelListAppsResult = z.object({ apps: z.array(modelApp1).nullish() });
const modelAppDefinition1 = z.object({
	contentId: z.string().nullish(),
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	appVersion: z.string().nullish(),
	preview: z.boolean().nullish(),
	manifestVersion: z.string().nullish(),
});
const modelServiceManifestDataSourceParameter2 = z.object({
	parameterType: z.string().nullish(),
	parameterId: z.string().nullish(),
	dataSourceType: z.string().nullish(),
	label: z.string().nullish(),
	example: z.string().nullish(),
	hidden: z.boolean().nullish(),
});
const modelAppManifest1 = z.object({
	family: z.string().nullish(),
	categories: z.array(z.string()).nullish(),
	hoverText: z.string().nullish(),
	iconURL: z.string().nullish(),
	screenshotURLs: z.array(z.string()).nullish(),
	helpURL: z.string().nullish(),
	communityURL: z.string().nullish(),
	requirements: z.array(z.string()).nullish(),
	accountTypes: z.array(z.string()).nullish(),
	requiresInstallationInstructions: z.boolean().nullish(),
	installationInstructions: z.string().nullish(),
	parameters: z.array(modelServiceManifestDataSourceParameter2).nullish(),
	author: z.string().nullish(),
	authorWebsite: z.string().nullish(),
});
const modelApp = z.object({
	appDefinition: modelAppDefinition1.nullish(),
	appManifest: modelAppManifest1.nullish(),
});
const modelErrorDescription1 = z.object({ detail: z.string().nullish() });
const modelAsyncJobStatus = z.object({
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	error: modelErrorDescription1.nullish(),
});
const modelAsyncInstallAppJobStatus = z.object({
	status: z.string().nullish(),
	instanceId: z.string().nullish(),
	path: z.string().nullish(),
	folderId: z.string().nullish(),
	error: modelErrorDescription1.nullish(),
});
const modelAsyncUninstallAppJobStatus = z.object({
	status: z.string().nullish(),
	errors: z.array(modelErrorDescription1).nullish(),
});
const modelAsyncUpgradeAppJobStatus = z.object({
	status: z.string().nullish(),
	instanceId: z.string().nullish(),
	path: z.string().nullish(),
	folderId: z.string().nullish(),
	error: modelErrorDescription1.nullish(),
});
const modelAppV21 = z.object({
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	latestVersion: z.string().nullish(),
	icon: z.string().nullish(),
	author: z.string().nullish(),
	accountTypes: z.array(z.string()).nullish(),
	beta: z.boolean().nullish(),
	installs: numeric.nullish(),
	installable: z.boolean().nullish(),
	showOnMarketplace: z.boolean().nullish(),
	modifiedAt: z.string().nullish(),
});
const modelListAppsV2Response = z.object({
	apps: z.array(modelAppV21).nullish(),
});
const modelGetAppDetailsResponse = z.object({
	uuid: z.string().nullish(),
	version: z.string().nullish(),
	baseUrl: z.string().nullish(),
	manifest: z.string().nullish(),
	readme: z.string().nullish(),
});
const modelSubscriptionStatusResponse = z.object({
	status: z.boolean().nullish(),
});
const modelFilledRange2 = z.object({
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
});
const modelScheduledView1 = z.object({
	indexName: z.string().nullish(),
	startTime: z.string().nullish(),
	retentionPeriod: numeric.nullish(),
	dataForwardingId: z.string().nullish(),
	parsingMode: z.string().nullish(),
	timeZone: z.string().nullish(),
	newRetentionPeriod: numeric.nullish(),
	retentionEffectiveAt: z.string().nullish(),
	id: z.string().nullish(),
	indexId: z.string().nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	createdByOptimizeIt: z.boolean().nullish(),
	error: z.string().nullish(),
	status: z.string().nullish(),
	totalBytes: numeric.nullish(),
	totalMessageCount: numeric.nullish(),
	createdBy: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	filledRanges: z.array(modelFilledRange2).nullish(),
	lastAccessedAt: z.string().nullish(),
});
const modelListScheduledViewsResponse = z.object({
	data: z.array(modelScheduledView1).nullish(),
	next: z.string().nullish(),
});
const modelFilledRange1 = z.object({
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
});
const modelScheduledView = z.object({
	indexName: z.string().nullish(),
	startTime: z.string().nullish(),
	retentionPeriod: numeric.nullish(),
	dataForwardingId: z.string().nullish(),
	parsingMode: z.string().nullish(),
	timeZone: z.string().nullish(),
	newRetentionPeriod: numeric.nullish(),
	retentionEffectiveAt: z.string().nullish(),
	id: z.string().nullish(),
	indexId: z.string().nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	createdByOptimizeIt: z.boolean().nullish(),
	error: z.string().nullish(),
	status: z.string().nullish(),
	totalBytes: numeric.nullish(),
	totalMessageCount: numeric.nullish(),
	createdBy: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	filledRanges: z.array(modelFilledRange1).nullish(),
	lastAccessedAt: z.string().nullish(),
});
const modelScheduledViewsQuotaUsage = z.object({
	quota: numeric.nullish(),
	remaining: numeric.nullish(),
});
const modelLookupTable = z.object({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	primaryKeys: z.array(z.string()).nullish(),
	ttl: numeric.nullish(),
	sizeLimitAction: z.string().nullish(),
	name: z.string().nullish(),
	parentFolderId: z.string().nullish(),
	id: z.string().nullish(),
	contentPath: z.string().nullish(),
	size: numeric.nullish(),
	columns: z.array(z.array(z.string())).nullish(),
	tableType: z.string().nullish(),
});
const modelwarningDescription1 = z.object({ cause: z.string().nullish() });
const modelLookupAsyncJobStatus = z.object({
	jobId: z.string().nullish(),
	status: z.string().nullish(),
	statusMessages: z.array(z.string()).nullish(),
	errors: z.array(modelErrorDescription1).nullish(),
	warnings: z.array(modelwarningDescription1).nullish(),
	lookupContentId: z.string().nullish(),
	lookupName: z.string().nullish(),
	lookupContentPath: z.string().nullish(),
	requestType: z.string().nullish(),
	userId: z.string().nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
});
const modelPartition1 = z.object({
	name: z.string().nullish(),
	routingExpression: z.string().nullish(),
	analyticsTier: z.string().nullish(),
	retentionPeriod: numeric.nullish(),
	isCompliant: z.boolean().nullish(),
	isIncludedInDefaultSearch: z.boolean().nullish(),
	newRetentionPeriod: numeric.nullish(),
	retentionEffectiveAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	totalBytes: numeric.nullish(),
	isActive: z.boolean().nullish(),
	indexType: z.string().nullish(),
	dataForwardingId: z.string().nullish(),
});
const modelListPartitionsResponse = z.object({
	data: z.array(modelPartition1).nullish(),
	next: z.string().nullish(),
});
const modelPartition = z.object({
	name: z.string().nullish(),
	routingExpression: z.string().nullish(),
	analyticsTier: z.string().nullish(),
	retentionPeriod: numeric.nullish(),
	isCompliant: z.boolean().nullish(),
	isIncludedInDefaultSearch: z.boolean().nullish(),
	newRetentionPeriod: numeric.nullish(),
	retentionEffectiveAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	totalBytes: numeric.nullish(),
	isActive: z.boolean().nullish(),
	indexType: z.string().nullish(),
	dataForwardingId: z.string().nullish(),
});
const modelPartitionsQuotaUsage = z.object({
	quota: numeric.nullish(),
	remaining: numeric.nullish(),
});
const modelRuleAndBucketDetail1 = z.object({
	indexId: z.string().nullish(),
	destinationId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	fileFormat: z.string().nullish(),
	payloadSchema: z.string().nullish(),
	format: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
});
const modelGetRulesAndBucketsResult = z.object({
	data: z.array(modelRuleAndBucketDetail1).nullish(),
	nextToken: z.string().nullish(),
});
const modelRuleAndBucketDetail = z.object({
	indexId: z.string().nullish(),
	destinationId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	fileFormat: z.string().nullish(),
	payloadSchema: z.string().nullish(),
	format: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
});
const modelResolvableTimeRange2 = z.object({ type: z.string().nullish() });
const modelLogSearchScheduleSyncDefinition2 = z.object({
	cronExpression: z.string().nullish(),
	displayableTimeRange: z.string().nullish(),
	timeZone: z.string().nullish(),
	scheduleType: z.string().nullish(),
	muteErrorEmails: z.boolean().nullish(),
});
const modelLogSearch1 = z.object({
	queryString: z.string().nullish(),
	timeRange: modelResolvableTimeRange2.nullish(),
	runByReceiptTime: z.boolean().nullish(),
	intervalTimeType: z.string().nullish(),
	parsingMode: z.string().nullish(),
	name: z.string().nullish(),
	schedule: modelLogSearchScheduleSyncDefinition2.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	parentId: z.string().nullish(),
});
const modelPaginatedLogSearches = z.object({
	logSearches: z.array(modelLogSearch1).nullish(),
	warnings: z.array(z.string()).nullish(),
});
const modelResolvableTimeRange1 = z.object({ type: z.string().nullish() });
const modelLogSearchNotificationThresholdSyncDefinition2 = z.object({
	thresholdType: z.string().nullish(),
	operator: z.string().nullish(),
	count: numeric.nullish(),
});
const modelScheduleNotificationSyncDefinition2 = z.object({
	taskType: z.string().nullish(),
});
const modelScheduleSearchParameterSyncDefinition2 = z.object({
	name: z.string().nullish(),
});
const modelLogSearchScheduleSyncDefinition1 = z.object({
	cronExpression: z.string().nullish(),
	displayableTimeRange: z.string().nullish(),
	parseableTimeRange: modelResolvableTimeRange2.nullish(),
	timeZone: z.string().nullish(),
	threshold: modelLogSearchNotificationThresholdSyncDefinition2.nullish(),
	notification: modelScheduleNotificationSyncDefinition2.nullish(),
	scheduleType: z.string().nullish(),
	muteErrorEmails: z.boolean().nullish(),
	parameters: z.array(modelScheduleSearchParameterSyncDefinition2).nullish(),
});
const modelLogSearch = z.object({
	queryString: z.string().nullish(),
	timeRange: modelResolvableTimeRange1.nullish(),
	runByReceiptTime: z.boolean().nullish(),
	intervalTimeType: z.string().nullish(),
	parsingMode: z.string().nullish(),
	name: z.string().nullish(),
	schedule: modelLogSearchScheduleSyncDefinition1.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	parentId: z.string().nullish(),
});
const modelExtractionRule1 = z.object({
	name: z.string().nullish(),
	scope: z.string().nullish(),
	parseExpression: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	fieldNames: z.array(z.string()).nullish(),
});
const modelListExtractionRulesResponse = z.object({
	data: z.array(modelExtractionRule1).nullish(),
	next: z.string().nullish(),
});
const modelExtractionRule = z.object({
	name: z.string().nullish(),
	scope: z.string().nullish(),
	parseExpression: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	fieldNames: z.array(z.string()).nullish(),
});
const modelDynamicRule1 = z.object({
	name: z.string().nullish(),
	scope: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	isSystemRule: z.boolean().nullish(),
});
const modelListDynamicRulesResponse = z.object({
	data: z.array(modelDynamicRule1).nullish(),
	next: z.string().nullish(),
});
const modelDynamicRule = z.object({
	name: z.string().nullish(),
	scope: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	isSystemRule: z.boolean().nullish(),
});
const modelCustomField1 = z.object({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelListCustomFieldsResponse = z.object({
	data: z.array(modelCustomField1).nullish(),
});
const modelCustomField = z.object({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelDroppedField1 = z.object({ fieldName: z.string().nullish() });
const modelListDroppedFieldsResponse = z.object({
	data: z.array(modelDroppedField1).nullish(),
});
const modelBuiltinField1 = z.object({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelListBuiltinFieldsResponse = z.object({
	data: z.array(modelBuiltinField1).nullish(),
});
const modelBuiltinField = z.object({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelFieldQuotaUsage = z.object({
	quota: numeric.nullish(),
	remaining: numeric.nullish(),
});
const modelIngestBudgetV21 = z.object({
	name: z.string().nullish(),
	scope: z.string().nullish(),
	capacityBytes: numeric.nullish(),
	timezone: z.string().nullish(),
	resetTime: z.string().nullish(),
	action: z.string().nullish(),
	auditThreshold: numeric.nullish(),
	id: z.string().nullish(),
	usageBytes: numeric.nullish(),
	usageStatus: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	budgetVersion: numeric.nullish(),
});
const modelListIngestBudgetsResponseV2 = z.object({
	data: z.array(modelIngestBudgetV21).nullish(),
	next: z.string().nullish(),
});
const modelIngestBudgetV2 = z.object({
	name: z.string().nullish(),
	scope: z.string().nullish(),
	capacityBytes: numeric.nullish(),
	timezone: z.string().nullish(),
	resetTime: z.string().nullish(),
	action: z.string().nullish(),
	auditThreshold: numeric.nullish(),
	id: z.string().nullish(),
	usageBytes: numeric.nullish(),
	usageStatus: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	budgetVersion: numeric.nullish(),
});
const modelUserModel1 = z.object({
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	roleIds: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isLocked: z.boolean().nullish(),
	isMfaEnabled: z.boolean().nullish(),
	lastLoginTimestamp: z.string().nullish(),
});
const modelListUserModelsResponse = z.object({
	data: z.array(modelUserModel1).nullish(),
	next: z.string().nullish(),
});
const modelUserModel = z.object({
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	roleIds: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isLocked: z.boolean().nullish(),
	isMfaEnabled: z.boolean().nullish(),
	lastLoginTimestamp: z.string().nullish(),
});
const modelRoleModel1 = z.object({
	name: z.string().nullish(),
	filterPredicate: z.string().nullish(),
	users: z.array(z.string()).nullish(),
	capabilities: z.array(z.string()).nullish(),
	autofillDependencies: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	systemDefined: z.boolean().nullish(),
});
const modelListRoleModelsResponse = z.object({
	data: z.array(modelRoleModel1).nullish(),
	next: z.string().nullish(),
});
const modelRoleModel = z.object({
	name: z.string().nullish(),
	filterPredicate: z.string().nullish(),
	users: z.array(z.string()).nullish(),
	capabilities: z.array(z.string()).nullish(),
	autofillDependencies: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	systemDefined: z.boolean().nullish(),
});
const modelGetViewFilterDefinition2 = z.object({
	viewName: z.string().nullish(),
});
const modelGetRoleDefinitionV21 = z.object({
	name: z.string().nullish(),
	logAnalyticsFilter: z.string().nullish(),
	auditDataFilter: z.string().nullish(),
	securityDataFilter: z.string().nullish(),
	selectionType: z.string().nullish(),
	selectedViews: z.array(modelGetViewFilterDefinition2).nullish(),
	users: z.array(z.string()).nullish(),
	capabilities: z.array(z.string()).nullish(),
	autofillDependencies: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	systemDefined: z.boolean().nullish(),
});
const modelListRoleModelsResponseV2 = z.object({
	data: z.array(modelGetRoleDefinitionV21).nullish(),
	next: z.string().nullish(),
});
const modelGetViewFilterDefinition1 = z.object({
	viewName: z.string().nullish(),
});
const modelGetRoleDefinitionV2 = z.object({
	name: z.string().nullish(),
	logAnalyticsFilter: z.string().nullish(),
	auditDataFilter: z.string().nullish(),
	securityDataFilter: z.string().nullish(),
	selectionType: z.string().nullish(),
	selectedViews: z.array(modelGetViewFilterDefinition1).nullish(),
	users: z.array(z.string()).nullish(),
	capabilities: z.array(z.string()).nullish(),
	autofillDependencies: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	systemDefined: z.boolean().nullish(),
});
const modelSubdomainDefinitionResponse = z.object({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	subdomain: z.string().nullish(),
});
const modelUsageReportStatusResponse = z.object({
	detail: z.string().nullish(),
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	reportDownloadURL: z.string().nullish(),
});
const modelUsageForecastResponse = z.object({
	averageUsage: numeric.nullish(),
	usagePercentage: numeric.nullish(),
	forecastedUsage: numeric.nullish(),
	forecastedUsagePercentage: numeric.nullish(),
	remainingDays: numeric.nullish(),
});
const modelGuvTag1 = z.object({
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
});
const modelGranularUsageConfig = z.object({
	enabled: z.boolean().nullish(),
	dashboardId: z.string().nullish(),
	templateVersion: numeric.nullish(),
	standardTags: z.array(modelGuvTag1).nullish(),
	customTags: z.array(modelGuvTag1).nullish(),
	lookupTableId: z.string().nullish(),
	lookupKeyField: z.string().nullish(),
	lookupColumns: z.array(z.string()).nullish(),
	breakdownByOptions: z.array(z.string()).nullish(),
	enabledAt: z.string().nullish(),
	tierFilter: z.string().nullish(),
	breakdownBy: z.string().nullish(),
});
const modelShareDashboardsOutsideOrganizationPolicy = z.object({
	enabled: z.boolean().nullish(),
});
const modelDataAccessLevelPolicy = z.object({ enabled: z.boolean().nullish() });
const modelUserConcurrentSessionsLimitPolicy = z.object({
	enabled: z.boolean().nullish(),
	maxConcurrentSessions: numeric.nullish(),
});
const modelMaxUserSessionTimeoutPolicy = z.object({
	maxUserSessionTimeout: z.string().nullish(),
});
const modelDataDeletionPolicy = z.object({ enabled: z.boolean().nullish() });
const modelTimestampFormatPolicy = z.object({
	timestampFormat: z.string().nullish(),
});
const modelOAuthCimdPolicy = z.object({
	oAuthCimdPolicy: z.string().nullish(),
});
const modelResourceIdentity2 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const modelHealthEvent1 = z.object({
	eventId: z.string().nullish(),
	eventName: z.string().nullish(),
	resourceIdentity: modelResourceIdentity2.nullish(),
	eventTime: z.string().nullish(),
	subsystem: z.string().nullish(),
	severityLevel: z.string().nullish(),
});
const modelListHealthEventResponse = z.object({
	data: z.array(modelHealthEvent1).nullish(),
	next: z.string().nullish(),
});
const modelArchiveJobsCount1 = z.object({
	sourceId: z.string().nullish(),
	pending: numeric.nullish(),
	scanning: numeric.nullish(),
	ingesting: numeric.nullish(),
	failed: numeric.nullish(),
	succeeded: numeric.nullish(),
});
const modelListArchiveJobsCount = z.object({
	data: z.array(modelArchiveJobsCount1).nullish(),
});
const modelLayout2 = z.object({ layoutType: z.string().nullish() });
const modelOrganizations2 = z.object({
	defaultOrgIds: z.array(z.string()).nullish(),
});
const modelDashboard1 = z.object({
	title: z.string().nullish(),
	folderId: z.string().nullish(),
	domain: z.string().nullish(),
	hierarchies: z.array(z.string()).nullish(),
	refreshInterval: numeric.nullish(),
	timeRange: modelResolvableTimeRange2.nullish(),
	layout: modelLayout2.nullish(),
	theme: z.string().nullish(),
	isPublic: z.boolean().nullish(),
	highlightViolations: z.boolean().nullish(),
	organizations: modelOrganizations2.nullish(),
	id: z.string().nullish(),
	contentId: z.string().nullish(),
	scheduleId: z.string().nullish(),
	scheduleCount: numeric.nullish(),
});
const modelPaginatedDashboards = z.object({
	dashboards: z.array(modelDashboard1).nullish(),
	next: z.string().nullish(),
});
const modelLayoutStructure2 = z.object({ structure: z.string().nullish() });
const modelLayout1 = z.object({
	layoutType: z.string().nullish(),
	layoutStructures: z.array(modelLayoutStructure2).nullish(),
});
const modelOrganizations1 = z.object({
	defaultOrgIds: z.array(z.string()).nullish(),
});
const modelDashboard = z.object({
	title: z.string().nullish(),
	folderId: z.string().nullish(),
	domain: z.string().nullish(),
	hierarchies: z.array(z.string()).nullish(),
	refreshInterval: numeric.nullish(),
	timeRange: modelResolvableTimeRange1.nullish(),
	layout: modelLayout1.nullish(),
	theme: z.string().nullish(),
	isPublic: z.boolean().nullish(),
	highlightViolations: z.boolean().nullish(),
	organizations: modelOrganizations1.nullish(),
	id: z.string().nullish(),
	contentId: z.string().nullish(),
	scheduleId: z.string().nullish(),
	scheduleCount: numeric.nullish(),
});
const modelDashboardMigrationStatus1 = z.object({
	successCount: numeric.nullish(),
	failedCount: numeric.nullish(),
	totalCount: numeric.nullish(),
});
const modelDashboardMigrationResult = z.object({
	status: modelDashboardMigrationStatus1.nullish(),
});
const modelEmail2 = z.object({
	connectionType: z.string().nullish(),
	recipients: z.array(z.string()).nullish(),
	subject: z.string().nullish(),
	messageBody: z.string().nullish(),
	timeZone: z.string().nullish(),
	includeQuery: z.boolean().nullish(),
	includeResultSet: z.boolean().nullish(),
});
const modelReportSchedule1 = z.object({
	dashboardId: z.string().nullish(),
	timeRange: modelResolvableTimeRange2.nullish(),
	reportFormat: z.string().nullish(),
	scheduleType: z.string().nullish(),
	cronExpression: z.string().nullish(),
	timeZone: z.string().nullish(),
	emailNotification: modelEmail2.nullish(),
	isActive: z.boolean().nullish(),
	theme: z.string().nullish(),
	exportWidth: numeric.nullish(),
	scheduleId: z.string().nullish(),
});
const modelPaginatedReportSchedules = z.object({
	reportSchedules: z.array(modelReportSchedule1).nullish(),
	next: z.string().nullish(),
});
const modelEmail1 = z.object({
	connectionType: z.string().nullish(),
	recipients: z.array(z.string()).nullish(),
	subject: z.string().nullish(),
	messageBody: z.string().nullish(),
	timeZone: z.string().nullish(),
	includeQuery: z.boolean().nullish(),
	includeResultSet: z.boolean().nullish(),
});
const modelReportSchedule = z.object({
	dashboardId: z.string().nullish(),
	timeRange: modelResolvableTimeRange1.nullish(),
	reportFormat: z.string().nullish(),
	scheduleType: z.string().nullish(),
	cronExpression: z.string().nullish(),
	timeZone: z.string().nullish(),
	emailNotification: modelEmail1.nullish(),
	isActive: z.boolean().nullish(),
	theme: z.string().nullish(),
	exportWidth: numeric.nullish(),
	scheduleId: z.string().nullish(),
});
const modelMonitorUsage = z.object({
	monitorType: z.string().nullish(),
	usage: numeric.nullish(),
	limit: numeric.nullish(),
	total: numeric.nullish(),
});
const modelMonitorPlaybook = z.object({
	playbookId: z.string().nullish(),
	name: z.string().nullish(),
	versionId: z.string().nullish(),
	type: z.string().nullish(),
});
const modelSloUsage = z.object({
	sliType: z.string().nullish(),
	usage: numeric.nullish(),
	limit: numeric.nullish(),
});
const modelTraceQueryRowStatus1 = z.object({
	rowId: z.string().nullish(),
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	count: numeric.nullish(),
});
const modelTraceQueryStatusResponse = z.object({
	queryRows: z.array(modelTraceQueryRowStatus1).nullish(),
	status: z.string().nullish(),
});
const modelCriticalPathServiceBreakdownSummary2 = z.object({
	otherServicesDuration: numeric.nullish(),
	idleTime: numeric.nullish(),
});
const modelTraceDetail1 = z.object({
	id: z.string().nullish(),
	rootService: z.string().nullish(),
	rootResource: z.string().nullish(),
	rootOperationName: z.string().nullish(),
	startedAt: z.string().nullish(),
	criticalPathServiceBreakdownSummary:
		modelCriticalPathServiceBreakdownSummary2.nullish(),
});
const modelTraceQueryResultResponse = z.object({
	results: z.array(modelTraceDetail1).nullish(),
	next: z.string().nullish(),
});
const modelTraceMetricDetail1 = z.object({
	metric: z.string().nullish(),
	type: z.string().nullish(),
});
const modelTraceMetricsResponse = z.object({
	metrics: z.array(modelTraceMetricDetail1).nullish(),
});
const modelTraceFieldValuesResponse = z.object({
	totalCount: numeric.nullish(),
	next: z.string().nullish(),
});
const modelCriticalPathServiceBreakdownElementBase2 = z.object({
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	duration: numeric.nullish(),
});
const modelCriticalPathServiceBreakdownSummary1 = z.object({
	elements: z.array(modelCriticalPathServiceBreakdownElementBase2).nullish(),
	otherServicesDuration: numeric.nullish(),
	idleTime: numeric.nullish(),
});
const modelTraceDetail = z.object({
	id: z.string().nullish(),
	rootService: z.string().nullish(),
	rootResource: z.string().nullish(),
	rootOperationName: z.string().nullish(),
	startedAt: z.string().nullish(),
	criticalPathServiceBreakdownSummary:
		modelCriticalPathServiceBreakdownSummary1.nullish(),
});
const modelTraceExistsResponse = z.object({ exists: z.boolean().nullish() });
const modelTraceSpanInfo2 = z.object({ type: z.string().nullish() });
const modelTraceSpan1 = z.object({
	id: z.string().nullish(),
	parentId: z.string().nullish(),
	operationName: z.string().nullish(),
	resource: z.string().nullish(),
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	serviceType: z.string().nullish(),
	duration: numeric.nullish(),
	startedAt: z.string().nullish(),
	kind: z.string().nullish(),
	remoteService: z.string().nullish(),
	remoteServiceColor: z.string().nullish(),
	remoteServiceType: z.string().nullish(),
	info: modelTraceSpanInfo2.nullish(),
	numberOfLinks: numeric.nullish(),
});
const modelTraceSpansResponse = z.object({
	spanPage: z.array(modelTraceSpan1).nullish(),
	totalCount: numeric.nullish(),
	next: z.string().nullish(),
});
const modelTraceLightEventsResponse = z.object({ next: z.string().nullish() });
const modelSpanPathSegment1 = z.object({
	spanId: z.string().nullish(),
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	startOffset: numeric.nullish(),
	duration: numeric.nullish(),
	fraction: numeric.nullish(),
});
const modelCriticalPathResponse = z.object({
	segments: z.array(modelSpanPathSegment1).nullish(),
	next: z.string().nullish(),
});
const modelCriticalPathServiceBreakdownElementDetail1 = z.object({
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	duration: numeric.nullish(),
	numSpans: numeric.nullish(),
	longestSegmentDuration: numeric.nullish(),
});
const modelCriticalPathServiceBreakdownResponse = z.object({
	elements: z.array(modelCriticalPathServiceBreakdownElementDetail1).nullish(),
	idleTime: numeric.nullish(),
});
const modelTraceSpanInfo1 = z.object({ type: z.string().nullish() });
const modelTraceSpanCriticalPathContribution1 = z.object({
	duration: numeric.nullish(),
	fraction: numeric.nullish(),
});
const modelSpanEvent1 = z.object({
	timestamp: z.string().nullish(),
	name: z.string().nullish(),
});
const modelTraceSpanDetail = z.object({
	id: z.string().nullish(),
	parentId: z.string().nullish(),
	operationName: z.string().nullish(),
	resource: z.string().nullish(),
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	serviceType: z.string().nullish(),
	duration: numeric.nullish(),
	startedAt: z.string().nullish(),
	kind: z.string().nullish(),
	remoteService: z.string().nullish(),
	remoteServiceColor: z.string().nullish(),
	remoteServiceType: z.string().nullish(),
	info: modelTraceSpanInfo1.nullish(),
	numberOfLinks: numeric.nullish(),
	errorMessage: z.string().nullish(),
	criticalPathContribution: modelTraceSpanCriticalPathContribution1.nullish(),
	logs: z.array(z.string()).nullish(),
	events: z.array(modelSpanEvent1).nullish(),
});
const modelTraceSpanBillingInfo = z.object({
	billedBytes: numeric.nullish(),
	billedFormat: z.string().nullish(),
});
const modelSpanQueryRowStatus1 = z.object({
	rowId: z.string().nullish(),
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	count: numeric.nullish(),
	approximatedFieldCounts: z.boolean().nullish(),
	facetsCompleted: z.boolean().nullish(),
});
const modelSpanQueryStatusResponse = z.object({
	queryRows: z.array(modelSpanQueryRowStatus1).nullish(),
	status: z.string().nullish(),
});
const modelSpanQuerySpanData1 = z.object({
	spanId: z.string().nullish(),
	traceId: z.string().nullish(),
	parentSpanId: z.string().nullish(),
	operationName: z.string().nullish(),
	service: z.string().nullish(),
	remoteService: z.string().nullish(),
	duration: numeric.nullish(),
	startedAt: z.string().nullish(),
	kind: z.string().nullish(),
	tagsJSON: z.string().nullish(),
});
const modelSpanQueryResultSpansResponse = z.object({
	spanPage: z.array(modelSpanQuerySpanData1).nullish(),
	next: z.string().nullish(),
});
const modelSpanQueryRowFacet1 = z.object({
	name: z.string().nullish(),
	cardinality: numeric.nullish(),
	dataType: z.string().nullish(),
	inSchema: z.boolean().nullish(),
});
const modelSpanQueryResultFacetsResponse = z.object({
	facets: z.array(modelSpanQueryRowFacet1).nullish(),
});
const modelSpanQueryAggregateDataSeries2 = z.object({
	queryId: z.string().nullish(),
	name: z.string().nullish(),
	seriesType: z.string().nullish(),
	xAxisKeys: z.array(z.string()).nullish(),
	valueType: z.string().nullish(),
});
const modelSpanQueryAggregateResult1 = z.object({
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	series: z.array(modelSpanQueryAggregateDataSeries2).nullish(),
});
const modelSpanQueryAggregateResponse = z.object({
	result: modelSpanQueryAggregateResult1.nullish(),
});
const modelServiceMapNode1 = z.object({
	serviceName: z.string().nullish(),
	serviceColor: z.string().nullish(),
	lastSeenAt: z.string().nullish(),
	isRemote: z.boolean().nullish(),
	serviceType: z.string().nullish(),
});
const modelServiceMapEdge1 = z.object({
	source: z.string().nullish(),
	target: z.string().nullish(),
	lastSeenAt: z.string().nullish(),
});
const modelServiceMapResponse = z.object({
	nodes: z.array(modelServiceMapNode1).nullish(),
	edges: z.array(modelServiceMapEdge1).nullish(),
});
const modelDatastoreSourceStatusResponse1 = z.object({
	source: z.string().nullish(),
	indicatorCount: numeric.nullish(),
	sumoProvided: z.boolean().nullish(),
	supportsCat: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	health: z.string().nullish(),
	collectionSourceId: z.string().nullish(),
	lastSuccessfulPullAt: z.string().nullish(),
});
const modelDatastoreStatusResponse = z.object({
	indicatorCount: numeric.nullish(),
	indicatorLimit: numeric.nullish(),
	sourceStatus: z.array(modelDatastoreSourceStatusResponse1).nullish(),
});
const modelOTCollector = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: z
		.object({
			currentVersion: z.string().nullish(),
			latestAvailableVersion: z.string().nullish(),
		})
		.nullish(),
	category: z.string().nullish(),
	fleetId: z.string().nullish(),
	healthIncidentsTracker: z
		.object({
			errorsCount: numeric.nullish(),
			warningsCount: numeric.nullish(),
		})
		.nullish(),
	ephemeral: z.boolean().nullish(),
	alive: z.boolean().nullish(),
	isRemotelyManaged: z.boolean().nullish(),
	systemInfo: z
		.object({
			hostName: z.string().nullish(),
			hostOsName: z.string().nullish(),
			hostOsVersion: z.string().nullish(),
			hostIpAddress: z.string().nullish(),
			hostEnv: z.string().nullish(),
		})
		.nullish(),
	timeZone: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	sourceTemplateLinkedCount: numeric.nullish(),
});
const modelOTCollectorCountResponse = z.object({
	totalCount: numeric.nullish(),
});
const modelOTCollector1 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: z
		.object({
			currentVersion: z.string().nullish(),
			latestAvailableVersion: z.string().nullish(),
		})
		.nullish(),
	category: z.string().nullish(),
	fleetId: z.string().nullish(),
	healthIncidentsTracker: z
		.object({
			errorsCount: numeric.nullish(),
			warningsCount: numeric.nullish(),
		})
		.nullish(),
	ephemeral: z.boolean().nullish(),
	alive: z.boolean().nullish(),
	isRemotelyManaged: z.boolean().nullish(),
	systemInfo: z
		.object({
			hostName: z.string().nullish(),
			hostOsName: z.string().nullish(),
			hostOsVersion: z.string().nullish(),
			hostIpAddress: z.string().nullish(),
			hostEnv: z.string().nullish(),
		})
		.nullish(),
	timeZone: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	sourceTemplateLinkedCount: numeric.nullish(),
});
const modelOTCollectorListResponse = z.object({
	data: z.array(modelOTCollector1).nullish(),
});
const modelMonitorsLibraryBaseResponse1 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	permissions: z.array(z.string()).nullish(),
});
const modelMonitorsLibraryFolderResponse = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	permissions: z.array(z.string()).nullish(),
	children: z.array(modelMonitorsLibraryBaseResponse1).nullish(),
});
const modelMonitorsLibraryBaseResponse = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	permissions: z.array(z.string()).nullish(),
});
const modelMonitorsLibraryItemWithPath = z.object({
	item: modelMonitorsLibraryBaseResponse1.nullish(),
	path: z.string().nullish(),
});
const modelPathItem1 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelPath = z.object({
	pathItems: z.array(modelPathItem1).nullish(),
	path: z.string().nullish(),
});
const modelPermissionStatement1 = z.object({
	permissions: z.array(z.string()).nullish(),
	subjectType: z.string().nullish(),
	subjectId: z.string().nullish(),
	targetId: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
});
const modelListPermissionsResponse = z.object({
	permissionStatements: z.array(modelPermissionStatement1).nullish(),
});
const modelPermissionSummaryMeta2 = z.object({
	name: z.string().nullish(),
	isInherited: z.boolean().nullish(),
	isExplicit: z.boolean().nullish(),
	isRevoked: z.boolean().nullish(),
	isRecursive: z.boolean().nullish(),
	isSystemDefined: z.boolean().nullish(),
});
const modelPermissionSummaryBySubjects1 = z.object({
	subjectType: z.string().nullish(),
	subjectId: z.string().nullish(),
	permissionSummaries: z.array(modelPermissionSummaryMeta2).nullish(),
});
const modelPermissionSummariesBySubjects = z.object({
	permissionSummariesBySubjects: z
		.array(modelPermissionSummaryBySubjects1)
		.nullish(),
});
const modelSlosLibraryBaseResponse1 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	permissions: z.array(z.string()).nullish(),
});
const modelSlosLibraryFolderResponse = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	permissions: z.array(z.string()).nullish(),
	children: z.array(modelSlosLibraryBaseResponse1).nullish(),
});
const modelSlosLibraryBaseResponse = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	permissions: z.array(z.string()).nullish(),
});
const modelSlosLibraryItemWithPath = z.object({
	item: modelSlosLibraryBaseResponse1.nullish(),
	path: z.string().nullish(),
});

export const sumologicEndpointInputSchemas = {
	'account.status': z.strictObject({}),
	'apps.listApps': z.strictObject({}),
	'apps.getApp': z.strictObject({ uuid: z.string().min(1) }),
	'apps.getAsyncInstallStatus': z.strictObject({ jobId: z.string().min(1) }),
	'apps.getAsyncInstallAppStatus': z.strictObject({ jobId: z.string().min(1) }),
	'apps.getAsyncUninstallAppStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'apps.getAsyncUpgradeAppStatus': z.strictObject({ jobId: z.string().min(1) }),
	'apps.listAppsV2': z.strictObject({
		name: z.string().min(1).optional(),
		author: z.string().min(1).optional(),
	}),
	'apps.getAppDetails': z.strictObject({
		uuid: z.string().min(1),
		version: z.string().min(1).optional(),
	}),
	'apps.getAppNotificationSubscriptionStatus': z.strictObject({
		uuid: z.string().min(1),
	}),
	'scheduledViews.listScheduledViews': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'scheduledViews.getScheduledView': z.strictObject({ id: z.string().min(1) }),
	'scheduledViews.getScheduledViewsQuota': z.strictObject({}),
	'lookupTables.lookupTableById': z.strictObject({ id: z.string().min(1) }),
	'lookupTables.requestJobStatus': z.strictObject({ jobId: z.string().min(1) }),
	'partitions.listPartitions': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
		viewTypes: z.string().min(1).optional(),
	}),
	'partitions.getPartition': z.strictObject({ id: z.string().min(1) }),
	'partitions.getPartitionsQuota': z.strictObject({}),
	'logsDataForwarding.getRulesAndBuckets': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
	}),
	'logsDataForwarding.getDataForwardingRule': z.strictObject({
		indexId: z.string().min(1),
	}),
	'logSearches.listLogSearches': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
	}),
	'logSearches.getLogSearch': z.strictObject({ id: z.string().min(1) }),
	'extractionRules.listExtractionRules': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'extractionRules.getExtractionRule': z.strictObject({
		id: z.string().min(1),
	}),
	'dynamicParsingRules.listDynamicParsingRules': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'dynamicParsingRules.getDynamicParsingRule': z.strictObject({
		id: z.string().min(1),
	}),
	'fields.listCustomFields': z.strictObject({}),
	'fields.getCustomField': z.strictObject({ id: z.string().min(1) }),
	'fields.listDroppedFields': z.strictObject({}),
	'fields.listBuiltInFields': z.strictObject({}),
	'fields.getBuiltInField': z.strictObject({ id: z.string().min(1) }),
	'fields.getFieldQuota': z.strictObject({}),
	'ingestBudgets.listIngestBudgetsV2': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'ingestBudgets.getIngestBudgetV2': z.strictObject({ id: z.string().min(1) }),
	'users.listUsers': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
		sortBy: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		includeServiceAccounts: z.boolean().optional(),
	}),
	'users.getUser': z.strictObject({ id: z.string().min(1) }),
	'roles.listRoles': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
		sortBy: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
	}),
	'roles.getRole': z.strictObject({ id: z.string().min(1) }),
	'roles.listRolesV2': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
		sortBy: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
	}),
	'roles.getRoleV2': z.strictObject({ id: z.string().min(1) }),
	'account.getAccountOwner': z.strictObject({}),
	'account.getSubdomain': z.strictObject({}),
	'account.getStatusForReport': z.strictObject({ jobId: z.string().min(1) }),
	'account.getUsageForecast': z.strictObject({
		numberOfDays: z.number().optional(),
	}),
	'account.getGranularUsageConfig': z.strictObject({}),
	'policies.getShareDashboardsOutsideOrganizationPolicy': z.strictObject({}),
	'policies.getDataAccessLevelPolicy': z.strictObject({}),
	'policies.getUserConcurrentSessionsLimitPolicy': z.strictObject({}),
	'policies.getMaxUserSessionTimeoutPolicy': z.strictObject({}),
	'policies.getDataDeletionPolicy': z.strictObject({}),
	'policies.getTimestampFormatPolicy': z.strictObject({}),
	'policies.getOAuthCimdPolicy': z.strictObject({}),
	'healthEvents.listAllHealthEvents': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'archive.listArchiveJobsCountPerSource': z.strictObject({}),
	'dashboards.listDashboards': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
		mode: z.string().min(1).optional(),
	}),
	'dashboards.getDashboard': z.strictObject({ id: z.string().min(1) }),
	'dashboards.getAsyncReportGenerationStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'dashboards.getDashboardMigrationStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'dashboards.getDashboardMigrationResult': z.strictObject({
		jobId: z.string().min(1),
	}),
	'dashboards.listReportSchedules': z.strictObject({
		dashboardId: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
	}),
	'dashboards.getReportSchedule': z.strictObject({
		scheduleId: z.string().min(1),
	}),
	'monitors.getMonitorUsageInfo': z.strictObject({}),
	'monitors.getMonitorPlaybooks': z.strictObject({
		playbookType: z.string().min(1).optional(),
	}),
	'monitors.getPlaybooksDetails': z.strictObject({ ids: z.string().min(1) }),
	'slos.getSloUsageInfo': z.strictObject({}),
	'tracing.getTraceQueryStatus': z.strictObject({ queryId: z.string().min(1) }),
	'tracing.getTraceQueryResult': z.strictObject({
		queryId: z.string().min(1),
		rowId: z.string().min(1),
		limit: z.number().int().min(1).max(500).optional(),
		token: z.string().min(1).optional(),
	}),
	'tracing.getMetrics': z.strictObject({}),
	'tracing.getTraceQueryFieldValues': z.strictObject({
		field: z.string().min(1),
		query: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(500).optional(),
		token: z.string().min(1).optional(),
		fieldType: z.string().min(1).optional(),
	}),
	'tracing.getTrace': z.strictObject({ traceId: z.string().min(1) }),
	'tracing.traceExists': z.strictObject({ traceId: z.string().min(1) }),
	'tracing.getSpans': z.strictObject({
		traceId: z.string().min(1),
		limit: z.number().int().min(1).max(500).optional(),
		token: z.string().min(1).optional(),
	}),
	'tracing.getTraceLightEvents': z.strictObject({
		traceId: z.string().min(1),
		limit: z.number().int().min(1).max(500).optional(),
		token: z.string().min(1).optional(),
	}),
	'tracing.getCriticalPath': z.strictObject({
		traceId: z.string().min(1),
		limit: z.number().int().min(1).max(500).optional(),
		token: z.string().min(1).optional(),
	}),
	'tracing.getCriticalPathServiceBreakdown': z.strictObject({
		traceId: z.string().min(1),
	}),
	'tracing.getSpan': z.strictObject({
		traceId: z.string().min(1),
		spanId: z.string().min(1),
	}),
	'tracing.getSpanBillingInfo': z.strictObject({
		traceId: z.string().min(1),
		spanId: z.string().min(1),
	}),
	'tracing.getSpanQueryStatus': z.strictObject({ queryId: z.string().min(1) }),
	'tracing.getSpanQueryResult': z.strictObject({
		queryId: z.string().min(1),
		rowId: z.string().min(1),
		limit: z.number().int().min(1).max(500).optional(),
		token: z.string().min(1).optional(),
	}),
	'tracing.getSpanQueryFacets': z.strictObject({
		queryId: z.string().min(1),
		rowId: z.string().min(1),
	}),
	'tracing.getSpanQueryAggregates': z.strictObject({
		queryId: z.string().min(1),
	}),
	'tracing.getSpanQueryFieldValues': z.strictObject({
		field: z.string().min(1),
		query: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(500).optional(),
		token: z.string().min(1).optional(),
	}),
	'tracing.getServiceMap': z.strictObject({}),
	'threatIntel.datastoreGet': z.strictObject({}),
	'otCollectors.getOTCollector': z.strictObject({ id: z.string().min(1) }),
	'otCollectors.getOTCollectorsCount': z.strictObject({}),
	'otCollectors.getOTCollectorsByNames': z.strictObject({
		names: z.string().min(1),
	}),
	'monitors.getMonitorsLibraryRoot': z.strictObject({}),
	'monitors.monitorsGetByPath': z.strictObject({ path: z.string().min(1) }),
	'monitors.monitorsSearch': z.strictObject({
		query: z.string().min(1),
		limit: z.number().int().max(5000).optional(),
		offset: z.number().int().optional(),
		skipChildren: z.boolean().optional(),
	}),
	'monitors.monitorsReadById': z.strictObject({ id: z.string().min(1) }),
	'monitors.getMonitorsFullPath': z.strictObject({ id: z.string().min(1) }),
	'monitors.monitorsReadPermissionsById': z.strictObject({
		id: z.string().min(1),
	}),
	'monitors.monitorsReadPermissionSummariesByIdGroupBySubjects': z.strictObject(
		{ id: z.string().min(1) },
	),
	'slos.getSlosLibraryRoot': z.strictObject({}),
	'slos.slosGetByPath': z.strictObject({ path: z.string().min(1) }),
	'slos.slosSearch': z.strictObject({
		query: z.string().min(1),
		limit: z.number().int().max(5000).optional(),
		offset: z.number().int().optional(),
		skipChildren: z.boolean().optional(),
	}),
	'slos.slosReadById': z.strictObject({ id: z.string().min(1) }),
	'slos.getSlosFullPath': z.strictObject({ id: z.string().min(1) }),
};
export const sumologicEndpointOutputSchemas = {
	'account.status': modelAccountStatusResponse,
	'apps.listApps': modelListAppsResult,
	'apps.getApp': modelApp,
	'apps.getAsyncInstallStatus': modelAsyncJobStatus,
	'apps.getAsyncInstallAppStatus': modelAsyncInstallAppJobStatus,
	'apps.getAsyncUninstallAppStatus': modelAsyncUninstallAppJobStatus,
	'apps.getAsyncUpgradeAppStatus': modelAsyncUpgradeAppJobStatus,
	'apps.listAppsV2': modelListAppsV2Response,
	'apps.getAppDetails': modelGetAppDetailsResponse,
	'apps.getAppNotificationSubscriptionStatus': modelSubscriptionStatusResponse,
	'scheduledViews.listScheduledViews': modelListScheduledViewsResponse,
	'scheduledViews.getScheduledView': modelScheduledView,
	'scheduledViews.getScheduledViewsQuota': modelScheduledViewsQuotaUsage,
	'lookupTables.lookupTableById': modelLookupTable,
	'lookupTables.requestJobStatus': modelLookupAsyncJobStatus,
	'partitions.listPartitions': modelListPartitionsResponse,
	'partitions.getPartition': modelPartition,
	'partitions.getPartitionsQuota': modelPartitionsQuotaUsage,
	'logsDataForwarding.getRulesAndBuckets': modelGetRulesAndBucketsResult,
	'logsDataForwarding.getDataForwardingRule': modelRuleAndBucketDetail,
	'logSearches.listLogSearches': modelPaginatedLogSearches,
	'logSearches.getLogSearch': modelLogSearch,
	'extractionRules.listExtractionRules': modelListExtractionRulesResponse,
	'extractionRules.getExtractionRule': modelExtractionRule,
	'dynamicParsingRules.listDynamicParsingRules': modelListDynamicRulesResponse,
	'dynamicParsingRules.getDynamicParsingRule': modelDynamicRule,
	'fields.listCustomFields': modelListCustomFieldsResponse,
	'fields.getCustomField': modelCustomField,
	'fields.listDroppedFields': modelListDroppedFieldsResponse,
	'fields.listBuiltInFields': modelListBuiltinFieldsResponse,
	'fields.getBuiltInField': modelBuiltinField,
	'fields.getFieldQuota': modelFieldQuotaUsage,
	'ingestBudgets.listIngestBudgetsV2': modelListIngestBudgetsResponseV2,
	'ingestBudgets.getIngestBudgetV2': modelIngestBudgetV2,
	'users.listUsers': modelListUserModelsResponse,
	'users.getUser': modelUserModel,
	'roles.listRoles': modelListRoleModelsResponse,
	'roles.getRole': modelRoleModel,
	'roles.listRolesV2': modelListRoleModelsResponseV2,
	'roles.getRoleV2': modelGetRoleDefinitionV2,
	'account.getAccountOwner': z.string(),
	'account.getSubdomain': modelSubdomainDefinitionResponse,
	'account.getStatusForReport': modelUsageReportStatusResponse,
	'account.getUsageForecast': modelUsageForecastResponse,
	'account.getGranularUsageConfig': modelGranularUsageConfig,
	'policies.getShareDashboardsOutsideOrganizationPolicy':
		modelShareDashboardsOutsideOrganizationPolicy,
	'policies.getDataAccessLevelPolicy': modelDataAccessLevelPolicy,
	'policies.getUserConcurrentSessionsLimitPolicy':
		modelUserConcurrentSessionsLimitPolicy,
	'policies.getMaxUserSessionTimeoutPolicy': modelMaxUserSessionTimeoutPolicy,
	'policies.getDataDeletionPolicy': modelDataDeletionPolicy,
	'policies.getTimestampFormatPolicy': modelTimestampFormatPolicy,
	'policies.getOAuthCimdPolicy': modelOAuthCimdPolicy,
	'healthEvents.listAllHealthEvents': modelListHealthEventResponse,
	'archive.listArchiveJobsCountPerSource': modelListArchiveJobsCount,
	'dashboards.listDashboards': modelPaginatedDashboards,
	'dashboards.getDashboard': modelDashboard,
	'dashboards.getAsyncReportGenerationStatus': modelAsyncJobStatus,
	'dashboards.getDashboardMigrationStatus': modelAsyncJobStatus,
	'dashboards.getDashboardMigrationResult': modelDashboardMigrationResult,
	'dashboards.listReportSchedules': modelPaginatedReportSchedules,
	'dashboards.getReportSchedule': modelReportSchedule,
	'monitors.getMonitorUsageInfo': z.array(modelMonitorUsage),
	'monitors.getMonitorPlaybooks': z.array(modelMonitorPlaybook),
	'monitors.getPlaybooksDetails': z.array(modelMonitorPlaybook),
	'slos.getSloUsageInfo': z.array(modelSloUsage),
	'tracing.getTraceQueryStatus': modelTraceQueryStatusResponse,
	'tracing.getTraceQueryResult': modelTraceQueryResultResponse,
	'tracing.getMetrics': modelTraceMetricsResponse,
	'tracing.getTraceQueryFieldValues': modelTraceFieldValuesResponse,
	'tracing.getTrace': modelTraceDetail,
	'tracing.traceExists': modelTraceExistsResponse,
	'tracing.getSpans': modelTraceSpansResponse,
	'tracing.getTraceLightEvents': modelTraceLightEventsResponse,
	'tracing.getCriticalPath': modelCriticalPathResponse,
	'tracing.getCriticalPathServiceBreakdown':
		modelCriticalPathServiceBreakdownResponse,
	'tracing.getSpan': modelTraceSpanDetail,
	'tracing.getSpanBillingInfo': modelTraceSpanBillingInfo,
	'tracing.getSpanQueryStatus': modelSpanQueryStatusResponse,
	'tracing.getSpanQueryResult': modelSpanQueryResultSpansResponse,
	'tracing.getSpanQueryFacets': modelSpanQueryResultFacetsResponse,
	'tracing.getSpanQueryAggregates': modelSpanQueryAggregateResponse,
	'tracing.getSpanQueryFieldValues': modelTraceFieldValuesResponse,
	'tracing.getServiceMap': modelServiceMapResponse,
	'threatIntel.datastoreGet': modelDatastoreStatusResponse,
	'otCollectors.getOTCollector': modelOTCollector,
	'otCollectors.getOTCollectorsCount': modelOTCollectorCountResponse,
	'otCollectors.getOTCollectorsByNames': modelOTCollectorListResponse,
	'monitors.getMonitorsLibraryRoot': modelMonitorsLibraryFolderResponse,
	'monitors.monitorsGetByPath': modelMonitorsLibraryBaseResponse,
	'monitors.monitorsSearch': z.array(modelMonitorsLibraryItemWithPath),
	'monitors.monitorsReadById': modelMonitorsLibraryBaseResponse,
	'monitors.getMonitorsFullPath': modelPath,
	'monitors.monitorsReadPermissionsById': modelListPermissionsResponse,
	'monitors.monitorsReadPermissionSummariesByIdGroupBySubjects':
		modelPermissionSummariesBySubjects,
	'slos.getSlosLibraryRoot': modelSlosLibraryFolderResponse,
	'slos.slosGetByPath': modelSlosLibraryBaseResponse,
	'slos.slosSearch': z.array(modelSlosLibraryItemWithPath),
	'slos.slosReadById': modelSlosLibraryBaseResponse,
	'slos.getSlosFullPath': modelPath,
};
