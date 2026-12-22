import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelAccountStatusResponse = z.looseObject({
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
const modelAppDefinition2 = z.looseObject({
	contentId: z.string().nullish(),
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	appVersion: z.string().nullish(),
	preview: z.boolean().nullish(),
	manifestVersion: z.string().nullish(),
});
const modelAppManifest2 = z.looseObject({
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
const modelApp1 = z.looseObject({
	appDefinition: modelAppDefinition2.nullish(),
	appManifest: modelAppManifest2.nullish(),
});
const modelListAppsResult = z.looseObject({
	apps: z.array(modelApp1).nullish(),
});
const modelAppDefinition1 = z.looseObject({
	contentId: z.string().nullish(),
	uuid: z.string().nullish(),
	name: z.string().nullish(),
	appVersion: z.string().nullish(),
	preview: z.boolean().nullish(),
	manifestVersion: z.string().nullish(),
});
const modelServiceManifestDataSourceParameter2 = z.looseObject({
	parameterType: z.string().nullish(),
	parameterId: z.string().nullish(),
	dataSourceType: z.string().nullish(),
	label: z.string().nullish(),
	example: z.string().nullish(),
	hidden: z.boolean().nullish(),
});
const modelAppManifest1 = z.looseObject({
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
const modelApp = z.looseObject({
	appDefinition: modelAppDefinition1.nullish(),
	appManifest: modelAppManifest1.nullish(),
});
const modelErrorDescription1 = z.looseObject({ detail: z.string().nullish() });
const modelAsyncJobStatus = z.looseObject({
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	error: modelErrorDescription1.nullish(),
});
const modelAsyncInstallAppJobStatus = z.looseObject({
	status: z.string().nullish(),
	instanceId: z.string().nullish(),
	path: z.string().nullish(),
	folderId: z.string().nullish(),
	error: modelErrorDescription1.nullish(),
});
const modelAsyncUninstallAppJobStatus = z.looseObject({
	status: z.string().nullish(),
	errors: z.array(modelErrorDescription1).nullish(),
});
const modelAsyncUpgradeAppJobStatus = z.looseObject({
	status: z.string().nullish(),
	instanceId: z.string().nullish(),
	path: z.string().nullish(),
	folderId: z.string().nullish(),
	error: modelErrorDescription1.nullish(),
});
const modelAppV21 = z.looseObject({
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
const modelListAppsV2Response = z.looseObject({
	apps: z.array(modelAppV21).nullish(),
});
const modelGetAppDetailsResponse = z.looseObject({
	uuid: z.string().nullish(),
	version: z.string().nullish(),
	baseUrl: z.string().nullish(),
	manifest: z.string().nullish(),
	readme: z.string().nullish(),
});
const modelSubscriptionStatusResponse = z.looseObject({
	status: z.boolean().nullish(),
});
const modelFilledRange2 = z.looseObject({
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
});
const modelScheduledView1 = z.looseObject({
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
const modelListScheduledViewsResponse = z.looseObject({
	data: z.array(modelScheduledView1).nullish(),
	next: z.string().nullish(),
});
const modelFilledRange1 = z.looseObject({
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
});
const modelScheduledView = z.looseObject({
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
const modelScheduledViewsQuotaUsage = z.looseObject({
	quota: numeric.nullish(),
	remaining: numeric.nullish(),
});
const modelLookupTable = z.looseObject({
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
const modelwarningDescription1 = z.looseObject({ cause: z.string().nullish() });
const modelLookupAsyncJobStatus = z.looseObject({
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
const modelPartition1 = z.looseObject({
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
const modelListPartitionsResponse = z.looseObject({
	data: z.array(modelPartition1).nullish(),
	next: z.string().nullish(),
});
const modelPartition = z.looseObject({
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
const modelPartitionsQuotaUsage = z.looseObject({
	quota: numeric.nullish(),
	remaining: numeric.nullish(),
});
const modelRuleAndBucketDetail1 = z.looseObject({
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
const modelGetRulesAndBucketsResult = z.looseObject({
	data: z.array(modelRuleAndBucketDetail1).nullish(),
	nextToken: z.string().nullish(),
});
const modelRuleAndBucketDetail = z.looseObject({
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
const modelResolvableTimeRange2 = z.looseObject({ type: z.string().nullish() });
const modelLogSearchScheduleSyncDefinition2 = z.looseObject({
	cronExpression: z.string().nullish(),
	displayableTimeRange: z.string().nullish(),
	timeZone: z.string().nullish(),
	scheduleType: z.string().nullish(),
	muteErrorEmails: z.boolean().nullish(),
});
const modelLogSearch1 = z.looseObject({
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
const modelPaginatedLogSearches = z.looseObject({
	logSearches: z.array(modelLogSearch1).nullish(),
	warnings: z.array(z.string()).nullish(),
});
const modelResolvableTimeRange1 = z.looseObject({ type: z.string().nullish() });
const modelLogSearchNotificationThresholdSyncDefinition2 = z.looseObject({
	thresholdType: z.string().nullish(),
	operator: z.string().nullish(),
	count: numeric.nullish(),
});
const modelScheduleNotificationSyncDefinition2 = z.looseObject({
	taskType: z.string().nullish(),
});
const modelScheduleSearchParameterSyncDefinition2 = z.looseObject({
	name: z.string().nullish(),
});
const modelLogSearchScheduleSyncDefinition1 = z.looseObject({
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
const modelLogSearch = z.looseObject({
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
const modelExtractionRule1 = z.looseObject({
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
const modelListExtractionRulesResponse = z.looseObject({
	data: z.array(modelExtractionRule1).nullish(),
	next: z.string().nullish(),
});
const modelExtractionRule = z.looseObject({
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
const modelDynamicRule1 = z.looseObject({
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
const modelListDynamicRulesResponse = z.looseObject({
	data: z.array(modelDynamicRule1).nullish(),
	next: z.string().nullish(),
});
const modelDynamicRule = z.looseObject({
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
const modelCustomField1 = z.looseObject({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelListCustomFieldsResponse = z.looseObject({
	data: z.array(modelCustomField1).nullish(),
});
const modelCustomField = z.looseObject({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelDroppedField1 = z.looseObject({ fieldName: z.string().nullish() });
const modelListDroppedFieldsResponse = z.looseObject({
	data: z.array(modelDroppedField1).nullish(),
});
const modelBuiltinField1 = z.looseObject({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelListBuiltinFieldsResponse = z.looseObject({
	data: z.array(modelBuiltinField1).nullish(),
});
const modelBuiltinField = z.looseObject({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const modelFieldQuotaUsage = z.looseObject({
	quota: numeric.nullish(),
	remaining: numeric.nullish(),
});
const modelIngestBudgetV21 = z.looseObject({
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
const modelListIngestBudgetsResponseV2 = z.looseObject({
	data: z.array(modelIngestBudgetV21).nullish(),
	next: z.string().nullish(),
});
const modelIngestBudgetV2 = z.looseObject({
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
const modelUserModel1 = z.looseObject({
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
const modelListUserModelsResponse = z.looseObject({
	data: z.array(modelUserModel1).nullish(),
	next: z.string().nullish(),
});
const modelUserModel = z.looseObject({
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
const modelRoleModel1 = z.looseObject({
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
const modelListRoleModelsResponse = z.looseObject({
	data: z.array(modelRoleModel1).nullish(),
	next: z.string().nullish(),
});
const modelRoleModel = z.looseObject({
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
const modelGetViewFilterDefinition2 = z.looseObject({
	viewName: z.string().nullish(),
});
const modelGetRoleDefinitionV21 = z.looseObject({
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
const modelListRoleModelsResponseV2 = z.looseObject({
	data: z.array(modelGetRoleDefinitionV21).nullish(),
	next: z.string().nullish(),
});
const modelGetViewFilterDefinition1 = z.looseObject({
	viewName: z.string().nullish(),
});
const modelGetRoleDefinitionV2 = z.looseObject({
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
const modelSubdomainDefinitionResponse = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	subdomain: z.string().nullish(),
});
const modelUsageReportStatusResponse = z.looseObject({
	detail: z.string().nullish(),
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	reportDownloadURL: z.string().nullish(),
});
const modelUsageForecastResponse = z.looseObject({
	averageUsage: numeric.nullish(),
	usagePercentage: numeric.nullish(),
	forecastedUsage: numeric.nullish(),
	forecastedUsagePercentage: numeric.nullish(),
	remainingDays: numeric.nullish(),
});
const modelGuvTag1 = z.looseObject({
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
});
const modelGranularUsageConfig = z.looseObject({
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
const modelShareDashboardsOutsideOrganizationPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
});
const modelDataAccessLevelPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
});
const modelUserConcurrentSessionsLimitPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
	maxConcurrentSessions: numeric.nullish(),
});
const modelMaxUserSessionTimeoutPolicy = z.looseObject({
	maxUserSessionTimeout: z.string().nullish(),
});
const modelDataDeletionPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
});
const modelTimestampFormatPolicy = z.looseObject({
	timestampFormat: z.string().nullish(),
});
const modelOAuthCimdPolicy = z.looseObject({
	oAuthCimdPolicy: z.string().nullish(),
});
const modelResourceIdentity2 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const modelHealthEvent1 = z.looseObject({
	eventId: z.string().nullish(),
	eventName: z.string().nullish(),
	resourceIdentity: modelResourceIdentity2.nullish(),
	eventTime: z.string().nullish(),
	subsystem: z.string().nullish(),
	severityLevel: z.string().nullish(),
});
const modelListHealthEventResponse = z.looseObject({
	data: z.array(modelHealthEvent1).nullish(),
	next: z.string().nullish(),
});
const modelArchiveJobsCount1 = z.looseObject({
	sourceId: z.string().nullish(),
	pending: numeric.nullish(),
	scanning: numeric.nullish(),
	ingesting: numeric.nullish(),
	failed: numeric.nullish(),
	succeeded: numeric.nullish(),
});
const modelListArchiveJobsCount = z.looseObject({
	data: z.array(modelArchiveJobsCount1).nullish(),
});
const modelLayout2 = z.looseObject({ layoutType: z.string().nullish() });
const modelOrganizations2 = z.looseObject({
	defaultOrgIds: z.array(z.string()).nullish(),
});
const modelDashboard1 = z.looseObject({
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
const modelPaginatedDashboards = z.looseObject({
	dashboards: z.array(modelDashboard1).nullish(),
	next: z.string().nullish(),
});
const modelLayoutStructure2 = z.looseObject({
	structure: z.string().nullish(),
});
const modelLayout1 = z.looseObject({
	layoutType: z.string().nullish(),
	layoutStructures: z.array(modelLayoutStructure2).nullish(),
});
const modelOrganizations1 = z.looseObject({
	defaultOrgIds: z.array(z.string()).nullish(),
});
const modelDashboard = z.looseObject({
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
const modelDashboardMigrationStatus1 = z.looseObject({
	successCount: numeric.nullish(),
	failedCount: numeric.nullish(),
	totalCount: numeric.nullish(),
});
const modelDashboardMigrationResult = z.looseObject({
	status: modelDashboardMigrationStatus1.nullish(),
});
const modelEmail2 = z.looseObject({
	connectionType: z.string().nullish(),
	recipients: z.array(z.string()).nullish(),
	subject: z.string().nullish(),
	messageBody: z.string().nullish(),
	timeZone: z.string().nullish(),
	includeQuery: z.boolean().nullish(),
	includeResultSet: z.boolean().nullish(),
});
const modelReportSchedule1 = z.looseObject({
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
const modelPaginatedReportSchedules = z.looseObject({
	reportSchedules: z.array(modelReportSchedule1).nullish(),
	next: z.string().nullish(),
});
const modelEmail1 = z.looseObject({
	connectionType: z.string().nullish(),
	recipients: z.array(z.string()).nullish(),
	subject: z.string().nullish(),
	messageBody: z.string().nullish(),
	timeZone: z.string().nullish(),
	includeQuery: z.boolean().nullish(),
	includeResultSet: z.boolean().nullish(),
});
const modelReportSchedule = z.looseObject({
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
const modelMonitorUsage = z.looseObject({
	monitorType: z.string().nullish(),
	usage: numeric.nullish(),
	limit: numeric.nullish(),
	total: numeric.nullish(),
});
const modelMonitorPlaybook = z.looseObject({
	playbookId: z.string().nullish(),
	name: z.string().nullish(),
	versionId: z.string().nullish(),
	type: z.string().nullish(),
});
const modelSloUsage = z.looseObject({
	sliType: z.string().nullish(),
	usage: numeric.nullish(),
	limit: numeric.nullish(),
});
const modelTraceQueryRowStatus1 = z.looseObject({
	rowId: z.string().nullish(),
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	count: numeric.nullish(),
});
const modelTraceQueryStatusResponse = z.looseObject({
	queryRows: z.array(modelTraceQueryRowStatus1).nullish(),
	status: z.string().nullish(),
});
const modelCriticalPathServiceBreakdownSummary2 = z.looseObject({
	otherServicesDuration: numeric.nullish(),
	idleTime: numeric.nullish(),
});
const modelTraceDetail1 = z.looseObject({
	id: z.string().nullish(),
	rootService: z.string().nullish(),
	rootResource: z.string().nullish(),
	rootOperationName: z.string().nullish(),
	startedAt: z.string().nullish(),
	criticalPathServiceBreakdownSummary:
		modelCriticalPathServiceBreakdownSummary2.nullish(),
});
const modelTraceQueryResultResponse = z.looseObject({
	results: z.array(modelTraceDetail1).nullish(),
	next: z.string().nullish(),
});
const modelTraceMetricDetail1 = z.looseObject({
	metric: z.string().nullish(),
	type: z.string().nullish(),
});
const modelTraceMetricsResponse = z.looseObject({
	metrics: z.array(modelTraceMetricDetail1).nullish(),
});
const modelTraceFieldValuesResponse = z.looseObject({
	totalCount: numeric.nullish(),
	next: z.string().nullish(),
});
const modelCriticalPathServiceBreakdownElementBase2 = z.looseObject({
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	duration: numeric.nullish(),
});
const modelCriticalPathServiceBreakdownSummary1 = z.looseObject({
	elements: z.array(modelCriticalPathServiceBreakdownElementBase2).nullish(),
	otherServicesDuration: numeric.nullish(),
	idleTime: numeric.nullish(),
});
const modelTraceDetail = z.looseObject({
	id: z.string().nullish(),
	rootService: z.string().nullish(),
	rootResource: z.string().nullish(),
	rootOperationName: z.string().nullish(),
	startedAt: z.string().nullish(),
	criticalPathServiceBreakdownSummary:
		modelCriticalPathServiceBreakdownSummary1.nullish(),
});
const modelTraceExistsResponse = z.looseObject({
	exists: z.boolean().nullish(),
});
const modelTraceSpanInfo2 = z.looseObject({ type: z.string().nullish() });
const modelTraceSpan1 = z.looseObject({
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
const modelTraceSpansResponse = z.looseObject({
	spanPage: z.array(modelTraceSpan1).nullish(),
	totalCount: numeric.nullish(),
	next: z.string().nullish(),
});
const modelTraceLightEventsResponse = z.looseObject({
	next: z.string().nullish(),
});
const modelSpanPathSegment1 = z.looseObject({
	spanId: z.string().nullish(),
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	startOffset: numeric.nullish(),
	duration: numeric.nullish(),
	fraction: numeric.nullish(),
});
const modelCriticalPathResponse = z.looseObject({
	segments: z.array(modelSpanPathSegment1).nullish(),
	next: z.string().nullish(),
});
const modelCriticalPathServiceBreakdownElementDetail1 = z.looseObject({
	service: z.string().nullish(),
	serviceColor: z.string().nullish(),
	duration: numeric.nullish(),
	numSpans: numeric.nullish(),
	longestSegmentDuration: numeric.nullish(),
});
const modelCriticalPathServiceBreakdownResponse = z.looseObject({
	elements: z.array(modelCriticalPathServiceBreakdownElementDetail1).nullish(),
	idleTime: numeric.nullish(),
});
const modelTraceSpanInfo1 = z.looseObject({ type: z.string().nullish() });
const modelTraceSpanCriticalPathContribution1 = z.looseObject({
	duration: numeric.nullish(),
	fraction: numeric.nullish(),
});
const modelSpanEvent1 = z.looseObject({
	timestamp: z.string().nullish(),
	name: z.string().nullish(),
});
const modelTraceSpanDetail = z.looseObject({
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
const modelTraceSpanBillingInfo = z.looseObject({
	billedBytes: numeric.nullish(),
	billedFormat: z.string().nullish(),
});
const modelSpanQueryRowStatus1 = z.looseObject({
	rowId: z.string().nullish(),
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	count: numeric.nullish(),
	approximatedFieldCounts: z.boolean().nullish(),
	facetsCompleted: z.boolean().nullish(),
});
const modelSpanQueryStatusResponse = z.looseObject({
	queryRows: z.array(modelSpanQueryRowStatus1).nullish(),
	status: z.string().nullish(),
});
const modelSpanQuerySpanData1 = z.looseObject({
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
const modelSpanQueryResultSpansResponse = z.looseObject({
	spanPage: z.array(modelSpanQuerySpanData1).nullish(),
	next: z.string().nullish(),
});
const modelSpanQueryRowFacet1 = z.looseObject({
	name: z.string().nullish(),
	cardinality: numeric.nullish(),
	dataType: z.string().nullish(),
	inSchema: z.boolean().nullish(),
});
const modelSpanQueryResultFacetsResponse = z.looseObject({
	facets: z.array(modelSpanQueryRowFacet1).nullish(),
});
const modelSpanQueryAggregateDataSeries2 = z.looseObject({
	queryId: z.string().nullish(),
	name: z.string().nullish(),
	seriesType: z.string().nullish(),
	xAxisKeys: z.array(z.string()).nullish(),
	valueType: z.string().nullish(),
});
const modelSpanQueryAggregateResult1 = z.looseObject({
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	series: z.array(modelSpanQueryAggregateDataSeries2).nullish(),
});
const modelSpanQueryAggregateResponse = z.looseObject({
	result: modelSpanQueryAggregateResult1.nullish(),
});
const modelServiceMapNode1 = z.looseObject({
	serviceName: z.string().nullish(),
	serviceColor: z.string().nullish(),
	lastSeenAt: z.string().nullish(),
	isRemote: z.boolean().nullish(),
	serviceType: z.string().nullish(),
});
const modelServiceMapEdge1 = z.looseObject({
	source: z.string().nullish(),
	target: z.string().nullish(),
	lastSeenAt: z.string().nullish(),
});
const modelServiceMapResponse = z.looseObject({
	nodes: z.array(modelServiceMapNode1).nullish(),
	edges: z.array(modelServiceMapEdge1).nullish(),
});
const modelDatastoreSourceStatusResponse1 = z.looseObject({
	source: z.string().nullish(),
	indicatorCount: numeric.nullish(),
	sumoProvided: z.boolean().nullish(),
	supportsCat: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	health: z.string().nullish(),
	collectionSourceId: z.string().nullish(),
	lastSuccessfulPullAt: z.string().nullish(),
});
const modelDatastoreStatusResponse = z.looseObject({
	indicatorCount: numeric.nullish(),
	indicatorLimit: numeric.nullish(),
	sourceStatus: z.array(modelDatastoreSourceStatusResponse1).nullish(),
});
const modelOTCollector = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: z
		.looseObject({
			currentVersion: z.string().nullish(),
			latestAvailableVersion: z.string().nullish(),
		})
		.nullish(),
	category: z.string().nullish(),
	fleetId: z.string().nullish(),
	healthIncidentsTracker: z
		.looseObject({
			errorsCount: numeric.nullish(),
			warningsCount: numeric.nullish(),
		})
		.nullish(),
	ephemeral: z.boolean().nullish(),
	alive: z.boolean().nullish(),
	isRemotelyManaged: z.boolean().nullish(),
	systemInfo: z
		.looseObject({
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
const modelOTCollectorCountResponse = z.looseObject({
	totalCount: numeric.nullish(),
});
const modelOTCollector1 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	version: z
		.looseObject({
			currentVersion: z.string().nullish(),
			latestAvailableVersion: z.string().nullish(),
		})
		.nullish(),
	category: z.string().nullish(),
	fleetId: z.string().nullish(),
	healthIncidentsTracker: z
		.looseObject({
			errorsCount: numeric.nullish(),
			warningsCount: numeric.nullish(),
		})
		.nullish(),
	ephemeral: z.boolean().nullish(),
	alive: z.boolean().nullish(),
	isRemotelyManaged: z.boolean().nullish(),
	systemInfo: z
		.looseObject({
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
const modelOTCollectorListResponse = z.looseObject({
	data: z.array(modelOTCollector1).nullish(),
});
const modelMonitorsLibraryBaseResponse1 = z.looseObject({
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
const modelMonitorsLibraryFolderResponse = z.looseObject({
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
const modelMonitorsLibraryBaseResponse = z.looseObject({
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
const modelMonitorsLibraryItemWithPath = z.looseObject({
	item: modelMonitorsLibraryBaseResponse1.nullish(),
	path: z.string().nullish(),
});
const modelPathItem1 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelPath = z.looseObject({
	pathItems: z.array(modelPathItem1).nullish(),
	path: z.string().nullish(),
});
const modelPermissionStatement1 = z.looseObject({
	permissions: z.array(z.string()).nullish(),
	subjectType: z.string().nullish(),
	subjectId: z.string().nullish(),
	targetId: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
});
const modelListPermissionsResponse = z.looseObject({
	permissionStatements: z.array(modelPermissionStatement1).nullish(),
});
const modelPermissionSummaryMeta2 = z.looseObject({
	name: z.string().nullish(),
	isInherited: z.boolean().nullish(),
	isExplicit: z.boolean().nullish(),
	isRevoked: z.boolean().nullish(),
	isRecursive: z.boolean().nullish(),
	isSystemDefined: z.boolean().nullish(),
});
const modelPermissionSummaryBySubjects1 = z.looseObject({
	subjectType: z.string().nullish(),
	subjectId: z.string().nullish(),
	permissionSummaries: z.array(modelPermissionSummaryMeta2).nullish(),
});
const modelPermissionSummariesBySubjects = z.looseObject({
	permissionSummariesBySubjects: z
		.array(modelPermissionSummaryBySubjects1)
		.nullish(),
});
const modelSlosLibraryBaseResponse1 = z.looseObject({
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
const modelSlosLibraryFolderResponse = z.looseObject({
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
const modelSlosLibraryBaseResponse = z.looseObject({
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
const modelSlosLibraryItemWithPath = z.looseObject({
	item: modelSlosLibraryBaseResponse1.nullish(),
	path: z.string().nullish(),
});

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestAppInstallRequest = z.looseObject({
	name: z.string(),
	description: z.string(),
	destinationFolderId: z.string(),
	dataSourceValues: jsonObject.optional(),
});
const responseBeginAsyncJobResponse = z.looseObject({
	id: z.string().nullish(),
});
const requestAsyncInstallAppRequest = z.looseObject({
	version: z.string().optional(),
	parameters: jsonObject.optional(),
});
const responseBeginAsyncJobResponseV2 = z.looseObject({
	jobId: z.string().nullish(),
});
const requestAsyncUpgradeAppRequest = z.looseObject({
	version: z.string().optional(),
	parameters: jsonObject.optional(),
});
const responseListConnectionsResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestConnectionDefinition = z.looseObject({
	type: z.string(),
	name: z.string(),
	description: z.string().optional(),
});
const responseConnection = z.looseObject({
	type: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
});
const requestGetIncidentTemplatesRequest = z.looseObject({
	url: z.string().optional(),
	authHeader: z.string().optional(),
	connectionId: z.string().optional(),
});
const responseGetIncidentTemplatesResponse = z.looseObject({
	templates: z.array(jsonObject).nullish(),
});
const requestCreateScheduledViewDefinition = z.looseObject({
	query: z.string(),
	indexName: z.string(),
	startTime: z.string(),
	retentionPeriod: z.number().int().optional(),
	dataForwardingId: z.string().optional(),
	parsingMode: z.string().optional(),
	timeZone: z.string().optional(),
	description: z.string().optional(),
});
const responseScheduledView = z.looseObject({
	query: z.string().nullish(),
	indexName: z.string().nullish(),
	startTime: z.string().nullish(),
	retentionPeriod: numeric.nullish(),
	dataForwardingId: z.string().nullish(),
	parsingMode: z.string().nullish(),
	timeZone: z.string().nullish(),
	description: z.string().nullish(),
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
	filledRanges: z.array(jsonObject).nullish(),
	lastAccessedAt: z.string().nullish(),
});
const requestUpdateScheduledViewDefinition = z.looseObject({
	dataForwardingId: z.string().optional(),
	retentionPeriod: z.number().int().optional(),
	reduceRetentionPeriodImmediately: z.boolean().optional(),
	timeZone: z.string().optional(),
	description: z.string().optional(),
});
const requestLookupTableDefinition = z.looseObject({
	description: z.string(),
	fields: z.array(jsonObject),
	primaryKeys: z.array(z.string()),
	ttl: z.number().int().min(0).max(525600).optional(),
	sizeLimitAction: z.string().optional(),
	name: z.string(),
	parentFolderId: z.string(),
});
const responseLookupTable = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	contentPath: z.string().nullish(),
	size: numeric.nullish(),
	columns: z.array(z.array(z.string())).nullish(),
	tableType: z.string().nullish(),
});
const requestLookupUpdateDefinition = z.looseObject({
	ttl: z.number().int().min(0).max(525600),
	description: z.string(),
	sizeLimitAction: z.string().optional(),
});
const responseLookupRequestToken = z.looseObject({ id: z.string().nullish() });
const requestRowUpdateDefinition = z.looseObject({ row: z.array(jsonObject) });
const requestRowDeleteDefinition = z.looseObject({
	primaryKey: z.array(jsonObject),
});
const requestCreatePartitionDefinition = z.looseObject({
	name: z.string(),
	routingExpression: z.string(),
	analyticsTier: z.string().optional(),
	retentionPeriod: z.number().int().optional(),
	isCompliant: z.boolean().optional(),
	isIncludedInDefaultSearch: z.boolean().optional(),
});
const responsePartition = z.looseObject({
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
const requestUpdatePartitionDefinition = z.looseObject({
	retentionPeriod: z.number().int().optional(),
	reduceRetentionPeriodImmediately: z.boolean().optional(),
	isCompliant: z.boolean().optional(),
	isIncludedInDefaultSearch: z.boolean().optional(),
	routingExpression: z.string().optional(),
});
const requestSaveLogSearchRequest = z.looseObject({ parentId: z.string() });
const responseLogSearch = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	parentId: z.string().nullish(),
});
const requestLogSearchDefinition = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	schedule: jsonObject.optional(),
	properties: z.string().optional(),
});
const requestFieldName = z.looseObject({ fieldName: z.string() });
const responseCustomField = z.looseObject({
	fieldName: z.string().nullish(),
	fieldId: z.string().nullish(),
	dataType: z.string().nullish(),
	state: z.string().nullish(),
});
const requestIngestBudgetDefinitionV2 = z.looseObject({
	name: z.string(),
	scope: z.string(),
	capacityBytes: z.number().int().min(1),
	timezone: z.string().optional(),
	resetTime: z.string().optional(),
	description: z.string().optional(),
	action: z.string(),
	auditThreshold: z.number().int().min(1).max(99).optional(),
});
const responseIngestBudgetV2 = z.looseObject({
	name: z.string().nullish(),
	scope: z.string().nullish(),
	capacityBytes: numeric.nullish(),
	timezone: z.string().nullish(),
	resetTime: z.string().nullish(),
	description: z.string().nullish(),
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
const requestCreateUserDefinition = z.looseObject({
	firstName: z.string(),
	lastName: z.string(),
	email: z.string(),
	roleIds: z.array(z.string()),
});
const responseUserModel = z.looseObject({
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	email: z.string().nullish(),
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
const requestUpdateUserDefinition = z.looseObject({
	firstName: z.string(),
	lastName: z.string(),
	isActive: z.boolean().optional(),
	roleIds: z.array(z.string()).optional(),
});
const requestChangeEmailRequest = z.looseObject({ email: z.string() });
const requestCreateRoleDefinition = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	filterPredicate: z.string().optional(),
	users: z.array(z.string()).optional(),
	capabilities: z.array(z.string()).optional(),
	autofillDependencies: z.boolean().optional(),
});
const responseRoleModel = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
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
const requestUpdateRoleDefinition = z.looseObject({
	name: z.string(),
	description: z.string(),
	filterPredicate: z.string(),
	users: z.array(z.string()),
	capabilities: z.array(z.string()),
	autofillDependencies: z.boolean().optional(),
});
const requestCreateRoleDefinitionV2 = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	logAnalyticsFilter: z.string().optional(),
	auditDataFilter: z.string().optional(),
	securityDataFilter: z.string().optional(),
	selectionType: z.string().optional(),
	selectedViews: z.array(jsonObject).optional(),
	users: z.array(z.string()).optional(),
	capabilities: z.array(z.string()).optional(),
	autofillDependencies: z.boolean().optional(),
});
const responseRoleModelV2 = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	logAnalyticsFilter: z.string().nullish(),
	auditDataFilter: z.string().nullish(),
	securityDataFilter: z.string().nullish(),
	selectionType: z.string().nullish(),
	selectedViews: z.array(jsonObject).nullish(),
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
const requestUpdateRoleDefinitionV2 = z.looseObject({
	name: z.string(),
	description: z.string(),
	logAnalyticsFilter: z.string(),
	auditDataFilter: z.string(),
	securityDataFilter: z.string(),
	selectionType: z.string(),
	selectedViews: z.array(jsonObject),
	users: z.array(z.string()),
	capabilities: z.array(z.string()),
	autofillDependencies: z.boolean().optional(),
});
const requestFolderDefinition = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	parentId: z.string(),
});
const responseFolder = z.looseObject({
	description: z.string().nullish(),
	children: z.array(jsonObject).nullish(),
});
const requestUpdateFolderRequest = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
});
const responseAsyncJobStatus = z.looseObject({
	status: z.string().nullish(),
	statusMessage: z.string().nullish(),
	error: jsonObject.nullish(),
});
const responseContentList = z.looseObject({
	data: z.array(jsonObject).nullish(),
});
const responseContentPermissionResult = z.looseObject({
	explicitPermissions: z.array(jsonObject).nullish(),
	implicitPermissions: z.array(jsonObject).nullish(),
});
const requestContentPermissionUpdateRequest = z.looseObject({
	contentPermissionAssignments: z.array(jsonObject),
	notifyRecipients: z.boolean(),
	notificationMessage: z.string(),
});
const responseContent = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
	itemType: z.string().nullish(),
	parentId: z.string().nullish(),
	permissions: z.array(z.string()).nullish(),
	description: z.string().nullish(),
	isScheduled: z.boolean().nullish(),
});
const responseContentPath = z.looseObject({
	path: z.string().nullish(),
	pathItems: z.array(jsonObject).nullish(),
});
const responseContentSyncDefinition = z.looseObject({
	type: z.string().nullish(),
	name: z.string().nullish(),
});
const requestContentSyncDefinition = z.looseObject({
	type: z.string(),
	name: z.string(),
});
const responseImportResult = z.looseObject({
	status: z.string().nullish(),
	summary: jsonObject.nullish(),
	failures: z.array(jsonObject).nullish(),
});
const requestConfigureSubdomainRequest = z.looseObject({
	subdomain: z.string(),
});
const responseSubdomainDefinitionResponse = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	subdomain: z.string().nullish(),
	url: z.string().nullish(),
});
const requestUsageReportRequest = z.looseObject({
	startDate: z.string().optional(),
	endDate: z.string().optional(),
	groupBy: z.string().optional(),
	reportType: z.string().optional(),
	includeDeploymentCharge: z.boolean().optional(),
	productType: z.string().optional(),
});
const responseUsageReportResponse = z.looseObject({
	jobId: z.string().nullish(),
});
const requestGranularUsageConfigUpdateRequest = z.looseObject({
	enabled: z.boolean().optional(),
	customTags: z.array(jsonObject).optional(),
});
const responseGranularUsageConfig = z.looseObject({
	enabled: z.boolean().nullish(),
	dashboardId: z.string().nullish(),
	templateVersion: numeric.nullish(),
	standardTags: z.array(jsonObject).nullish(),
	customTags: z.array(jsonObject).nullish(),
	lookupTableId: z.string().nullish(),
	lookupKeyField: z.string().nullish(),
	lookupColumns: z.array(z.string()).nullish(),
	breakdownByOptions: z.array(z.string()).nullish(),
	enabledAt: z.string().nullish(),
	tagFilters: jsonObject.nullish(),
	tierFilter: z.string().nullish(),
	breakdownBy: z.string().nullish(),
});
const requestGranularUsageProvisionRequest = z.looseObject({
	tagFilters: jsonObject.optional(),
	tierFilter: z.string().optional(),
	breakdownBy: z.string().optional(),
});
const responseGranularUsageProvisionResponse = z.looseObject({
	dashboardId: z.string().nullish(),
	status: z.string().nullish(),
});
const requestSaveMetricsSearchRequest = z.looseObject({
	title: z.string(),
	description: z.string(),
	timeRange: jsonObject,
	logQuery: z.string().optional(),
	metricsQueries: z.array(jsonObject),
	desiredQuantizationInSecs: z.number().int().min(0).optional(),
	properties: z.string().optional(),
	parentId: z.string(),
});
const responseMetricsSearchInstance = z.looseObject({
	title: z.string().nullish(),
	description: z.string().nullish(),
	timeRange: jsonObject.nullish(),
	logQuery: z.string().nullish(),
	metricsQueries: z.array(jsonObject).nullish(),
	desiredQuantizationInSecs: numeric.nullish(),
	properties: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	parentId: z.string().nullish(),
});
const requestMetricsSearchV1 = z.looseObject({
	title: z.string(),
	description: z.string(),
	timeRange: jsonObject,
	logQuery: z.string().optional(),
	metricsQueries: z.array(jsonObject),
	desiredQuantizationInSecs: z.number().int().min(0).optional(),
	properties: z.string().optional(),
});
const responseAuditPolicy = z.looseObject({ enabled: z.boolean().nullish() });
const requestAuditPolicy = z.looseObject({ enabled: z.boolean() });
const responseSearchAuditPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
});
const requestSearchAuditPolicy = z.looseObject({ enabled: z.boolean() });
const requestShareDashboardsOutsideOrganizationPolicy = z.looseObject({
	enabled: z.boolean(),
});
const responseShareDashboardsOutsideOrganizationPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
});
const requestDataAccessLevelPolicy = z.looseObject({ enabled: z.boolean() });
const responseDataAccessLevelPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
});
const requestUserConcurrentSessionsLimitPolicy = z.looseObject({
	enabled: z.boolean(),
	maxConcurrentSessions: z.number().int().min(1).max(100).optional(),
});
const responseUserConcurrentSessionsLimitPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
	maxConcurrentSessions: numeric.nullish(),
});
const requestMaxUserSessionTimeoutPolicy = z.looseObject({
	maxUserSessionTimeout: z.string(),
});
const responseMaxUserSessionTimeoutPolicy = z.looseObject({
	maxUserSessionTimeout: z.string().nullish(),
});
const requestDataDeletionPolicy = z.looseObject({ enabled: z.boolean() });
const responseDataDeletionPolicy = z.looseObject({
	enabled: z.boolean().nullish(),
});
const requestTimestampFormatPolicy = z.looseObject({
	timestampFormat: z.string(),
});
const responseTimestampFormatPolicy = z.looseObject({
	timestampFormat: z.string().nullish(),
});
const requestResourceIdentities = z.looseObject({ data: z.array(jsonObject) });
const responseListHealthEventResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestLogSearchEstimatedUsageRequest = z.looseObject({
	timezone: z.string(),
});
const responseLogSearchEstimatedUsageDefinition = z.looseObject({
	estimatedUsageDetails: jsonObject.nullish(),
});
const requestLogSearchEstimatedUsageRequestV2 = z.looseObject({
	queryString: z.string(),
	timeRange: jsonObject,
	runByReceiptTime: z.boolean().optional(),
	queryParameters: z.array(jsonObject).optional(),
	intervalTimeType: z.string().optional(),
	timezone: z.string(),
});
const responseLogSearchEstimatedUsageByTierDefinition = z.looseObject({
	estimatedUsageDetails: z.array(jsonObject).nullish(),
});
const requestLogSearchEstimatedUsageRequestV3 = z.looseObject({
	timezone: z.string(),
	emulateSearchContext: jsonObject.optional(),
});
const responseLogSearchEstimatedUsageByMeteringTypeDefinition = z.looseObject({
	estimatedUsageDetails: z.array(jsonObject).nullish(),
});
const responseLogSearchEstimatedUsageByViewDefinition = z.looseObject({
	estimatedUsageDetails: z.array(jsonObject).nullish(),
});
const requestDashboardRequest = z.looseObject({
	title: z.string(),
	description: z.string().optional(),
	folderId: z.string().optional(),
	topologyLabelMap: jsonObject.optional(),
	domain: z.string().optional(),
	hierarchies: z.array(z.string()).optional(),
	refreshInterval: z.number().int().optional(),
	timeRange: jsonObject,
	panels: z.array(jsonObject).optional(),
	layout: jsonObject.optional(),
	variables: z.array(jsonObject).optional(),
	theme: z.string().optional(),
	isPublic: z.boolean().optional(),
	highlightViolations: z.boolean().optional(),
	organizations: jsonObject.optional(),
});
const responseDashboard = z.looseObject({
	title: z.string().nullish(),
	description: z.string().nullish(),
	folderId: z.string().nullish(),
	topologyLabelMap: jsonObject.nullish(),
	domain: z.string().nullish(),
	hierarchies: z.array(z.string()).nullish(),
	refreshInterval: numeric.nullish(),
	timeRange: jsonObject.nullish(),
	panels: z.array(jsonObject).nullish(),
	layout: jsonObject.nullish(),
	variables: z.array(jsonObject).nullish(),
	theme: z.string().nullish(),
	isPublic: z.boolean().nullish(),
	highlightViolations: z.boolean().nullish(),
	organizations: jsonObject.nullish(),
	id: z.string().nullish(),
	contentId: z.string().nullish(),
	scheduleId: z.string().nullish(),
	scheduleCount: numeric.nullish(),
});
const requestGenerateReportRequest = z.looseObject({
	action: jsonObject,
	exportFormat: z.string(),
	timezone: z.string(),
	template: jsonObject,
	theme: z.string().optional(),
	exportWidth: z.number().int().min(1500).max(6000).optional(),
});
const requestDashboardMigrationRequest = z.looseObject({
	contentIds: z.array(z.string()),
});
const responseMigrationPreviewResponse = z.looseObject({
	count: numeric.nullish(),
});
const requestReportScheduleRequest = z.looseObject({
	dashboardId: z.string(),
	timeRange: jsonObject.optional(),
	variableValues: jsonObject.optional(),
	reportFormat: z.string(),
	scheduleType: z.string(),
	cronExpression: z.string().optional(),
	timeZone: z.string(),
	emailNotification: jsonObject,
	isActive: z.boolean().optional(),
	theme: z.string().optional(),
	exportWidth: z.number().int().min(1500).max(6000).optional(),
});
const responseReportSchedule = z.looseObject({
	dashboardId: z.string().nullish(),
	timeRange: jsonObject.nullish(),
	variableValues: jsonObject.nullish(),
	reportFormat: z.string().nullish(),
	scheduleType: z.string().nullish(),
	cronExpression: z.string().nullish(),
	timeZone: z.string().nullish(),
	emailNotification: jsonObject.nullish(),
	isActive: z.boolean().nullish(),
	theme: z.string().nullish(),
	exportWidth: numeric.nullish(),
	scheduleId: z.string().nullish(),
});
const responsePaginatedMetricsSearches = z.looseObject({
	metricsSearches: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestMetricsSearchRequest = z.looseObject({
	title: z.string(),
	timeRange: jsonObject,
	description: z.string().optional(),
	queries: z.array(jsonObject),
	visualSettings: z.string().optional(),
	folderId: z.string().optional(),
});
const responseMetricsSearchResponse = z.looseObject({
	id: z.string().nullish(),
});
const requestMetricsQueryRequest = z.looseObject({
	queries: z.array(jsonObject),
	timeRange: jsonObject,
});
const responseMetricsQueryResponse = z.looseObject({
	queryResult: z.array(jsonObject).nullish(),
	errors: jsonObject.nullish(),
});
const requestAsyncTraceQueryRequest = z.looseObject({
	queryRows: z.array(jsonObject),
	timeRange: jsonObject,
});
const responseCreateTraceQueryResponse = z.looseObject({
	queryId: z.string().nullish(),
});
const responseTraceFieldsResponse = z.looseObject({
	fields: z.array(jsonObject).nullish(),
});
const requestSpanQueryRequest = z.looseObject({
	queryRows: z.array(jsonObject),
	timeRange: jsonObject,
	timeZone: z.string().optional(),
});
const responseSpanQueryResponse = z.looseObject({
	queryId: z.string().nullish(),
	queryRows: z.array(jsonObject).nullish(),
	hasErrors: z.boolean().nullish(),
	timeRange: jsonObject.nullish(),
});
const responseSpanQueryFieldsResponse = z.looseObject({
	fields: z.array(jsonObject).nullish(),
});
const responsePipelineMetricsListResponse = z.looseObject({
	orgId: z.string().nullish(),
	interval: jsonObject.nullish(),
	summary: jsonObject.nullish(),
	pipelines: z.array(jsonObject).nullish(),
});
const responseContentSyncResponse = z.looseObject({
	jobId: z.string().nullish(),
});
const requestContentSyncRequest = z.looseObject({
	sourceChildOrgInfo: jsonObject,
	destinationChildOrgInfo: jsonObject,
	contentList: z.array(jsonObject),
});
const responseContentSyncStatusResponse = z.looseObject({
	status: z.string().nullish(),
	progress: numeric.nullish(),
});
const responseContentSyncResult = z.looseObject({
	contentList: z.array(jsonObject).nullish(),
});
const responseContentSyncJobInfo = z.looseObject({
	sourceChildOrgInfo: jsonObject.nullish(),
	destinationChildOrgInfo: jsonObject.nullish(),
	contentList: z.array(jsonObject).nullish(),
});
const requestCreateJobRequest = z.looseObject({
	query: z.string(),
	from: z.string(),
	to: z.string(),
	timezone: z.string(),
	autoParsingMode: z.string().optional(),
	requiresRawMessages: z.string().optional(),
	maxRawRecords: z.string().optional(),
	intervalTimeType: z.string().optional(),
	childOrgIds: z.array(z.string()).optional(),
	includeAllChildOrgs: z.boolean().optional(),
});
const responseCreateJobResponse = z.looseObject({
	warning: z.string().nullish(),
	id: z.string().nullish(),
	link: jsonObject.nullish(),
	isAggregation: z.boolean().nullish(),
	isSummary: z.boolean().nullish(),
	isSortable: z.boolean().nullish(),
	runnableQuery: z.string().nullish(),
	userReferencedFieldsSortable: z.boolean().nullish(),
	operators: z.array(z.string()).nullish(),
	tiersInQuery: z.array(z.string()).nullish(),
});
const requestSchemaFieldsRequest = z.looseObject({
	query: z.string(),
	autoParsingMode: z.string().optional(),
	messagesSchemaFields: z.boolean().optional(),
});
const responseSchemaFieldsResponse = z.looseObject({
	fields: z.array(jsonObject).nullish(),
});
const responseSearchJobStatusResponse = z.looseObject({
	warning: z.string().nullish(),
	state: z.string().nullish(),
	histogramBuckets: z.array(jsonObject).nullish(),
	messageCount: numeric.nullish(),
	recordCount: numeric.nullish(),
	pendingWarnings: z.array(z.string()).nullish(),
	pendingErrors: z.array(z.string()).nullish(),
	usageDetails: jsonObject.nullish(),
	usageDetailsByMeteringType: z.array(jsonObject).nullish(),
	usageDetailsByTier: z.array(jsonObject).nullish(),
	timeElapsed: numeric.nullish(),
	searchedTimeRange: jsonObject.nullish(),
	showLogLevels: z.boolean().nullish(),
	pendingMessageLocatorsAndOffsets: z.array(jsonObject).nullish(),
	jobId: z.string().nullish(),
	userMessages: z.array(jsonObject).nullish(),
	performance: jsonObject.nullish(),
});
const responseSearchJobDeleteResponse = z.looseObject({
	warning: z.string().nullish(),
	jobId: z.string().nullish(),
});
const requestRenameSearchJobRequest = z.looseObject({ name: z.string() });
const responseSearchQueryPaginatedMessages = z.looseObject({
	warning: z.string().nullish(),
	fields: z.array(jsonObject).nullish(),
	messages: z.array(jsonObject).nullish(),
	autoPauseLimitReached: z.boolean().nullish(),
});
const responseSearchQueryPaginatedRecords = z.looseObject({
	warning: z.string().nullish(),
	fields: z.array(jsonObject).nullish(),
	records: z.array(jsonObject).nullish(),
});
const requestMonitorsLibraryBase = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	type: z.string(),
});
const responseMonitorsLibraryBaseResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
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
const requestMonitorsLibraryBaseUpdate = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	version: z.number().int(),
	type: z.string(),
});
const requestContentCopyParams = z.looseObject({
	parentId: z.string(),
	name: z.string().optional(),
	description: z.string().optional(),
});
const responseMonitorsLibraryBaseExport = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
});
const requestMonitorsLibraryBaseExport = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	type: z.string(),
});
const requestPermissionStatementDefinitions = z.looseObject({
	permissionStatementDefinitions: z.array(jsonObject),
});
const responsePermissionStatements = z.looseObject({
	permissionStatements: z.array(jsonObject).nullish(),
});
const requestPermissionIdentifiers = z.looseObject({
	permissionIdentifiers: z.array(jsonObject),
});
const requestSlosLibraryBase = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	type: z.string(),
});
const responseSlosLibraryBaseResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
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
const requestSlosLibraryBaseUpdate = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	version: z.number().int(),
	type: z.string(),
});
const responseSlosLibraryBaseExport = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
});
const requestSlosLibraryBaseExport = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	type: z.string(),
});
const responseGetDataForwardingDestinations = z.looseObject({
	nextToken: z.string().nullish(),
	data: z.array(jsonObject).nullish(),
});
const requestCreateBucketDefinition = z.looseObject({
	destinationName: z.string(),
	description: z.string().optional(),
	authenticationMode: z.string(),
	accessKeyId: z.string().optional(),
	secretAccessKey: z.string().optional(),
	roleArn: z.string().optional(),
	region: z.string().optional(),
	encrypted: z.boolean().optional(),
	enabled: z.boolean().optional(),
	bucketName: z.string(),
});
const responseBucketDefinition = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	invalidatedBySystem: z.boolean().nullish(),
});
const requestUpdateBucketDefinition = z.looseObject({
	destinationName: z.string().optional(),
	description: z.string().optional(),
	authenticationMode: z.string(),
	accessKeyId: z.string().optional(),
	secretAccessKey: z.string().optional(),
	roleArn: z.string().optional(),
	region: z.string().optional(),
	encrypted: z.boolean().optional(),
	enabled: z.boolean().optional(),
});
const requestCreateDataForwardingRule = z.looseObject({
	indexId: z.string(),
	destinationId: z.string(),
	enabled: z.boolean().optional(),
	fileFormat: z.string().optional(),
	payloadSchema: z.string().optional(),
	format: z.string().optional(),
});
const responseDataForwardingRule = z.looseObject({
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
const requestUpdateDataForwardingRule = z.looseObject({
	destinationId: z.string().optional(),
	enabled: z.boolean().optional(),
	fileFormat: z.string().optional(),
	payloadSchema: z.string().optional(),
	format: z.string().optional(),
});
const responseListDeletionRulesResponse = z.looseObject({
	deletionRulesList: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestCreateDeletionRuleRequest = z.looseObject({
	ruleName: z.string(),
	ruleReason: z.string(),
	query: z.string(),
	startMillis: z.number().int(),
	endMillis: z.number().int(),
	byReceiptTime: z.boolean().optional(),
	timezone: z.string().optional(),
	parsingMode: z.string().optional(),
});
const responseDeletionRuleDefinition = z.looseObject({
	ruleName: z.string().nullish(),
	ruleReason: z.string().nullish(),
	query: z.string().nullish(),
	startMillis: numeric.nullish(),
	endMillis: numeric.nullish(),
	byReceiptTime: z.boolean().nullish(),
	timezone: z.string().nullish(),
	parsingMode: z.string().nullish(),
	id: z.string().nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	error: z.string().nullish(),
	status: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	deletedRanges: z.array(jsonObject).nullish(),
});
const responseListDataMaskingRulesResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestDataMaskingRuleDefinition = z.looseObject({
	description: z.string().optional(),
	regexPattern: z.string(),
	maskString: z.string().optional(),
	enabled: z.boolean(),
	name: z.string(),
});
const responseDataMaskingRule = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
});
const requestBaseDataMaskingRuleDefinition = z.looseObject({
	description: z.string().optional(),
	regexPattern: z.string().optional(),
	maskString: z.string().optional(),
	enabled: z.boolean(),
});
const requestDataMaskingEvaluateDefinition = z.looseObject({
	regexPattern: z.string(),
	maskString: z.string().nullable().optional(),
	text: z.string(),
});
const responseDataMaskingEvaluateResponse = z.looseObject({
	maskedText: z.string().nullish(),
	matchCount: numeric.nullish(),
	matchPositions: z.array(jsonObject).nullish(),
});
const requestExtractionRuleDefinition = z.looseObject({
	name: z.string(),
	scope: z.string(),
	parseExpression: z.string(),
	enabled: z.boolean().optional(),
});
const responseExtractionRule = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	fieldNames: z.array(z.string()).nullish(),
});
const requestUpdateExtractionRuleDefinition = z.looseObject({
	name: z.string(),
	scope: z.string(),
	parseExpression: z.string(),
	enabled: z.boolean(),
});
const requestDynamicRuleDefinition = z.looseObject({
	name: z.string(),
	scope: z.string(),
	enabled: z.boolean(),
});
const responseDynamicRule = z.looseObject({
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
const responseTransformationRulesResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestTransformationRuleRequest = z.looseObject({
	ruleDefinition: jsonObject,
	enabled: z.boolean(),
});
const responseTransformationRuleResponse = z.looseObject({
	ruleDefinition: jsonObject.nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
});
const responsePendingUpdateRequest = z.looseObject({
	createdOn: z.string().nullish(),
	plan: jsonObject.nullish(),
});
const requestChildUsageDetailsRequest = z.looseObject({
	startDate: z.string().optional(),
	endDate: z.string().optional(),
});
const responseChildUsageDetailsResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
});
const responseCidrList = z.looseObject({ data: z.array(jsonObject).nullish() });
const requestCidrList = z.looseObject({ data: z.array(jsonObject) });
const responseAllowlistingStatus = z.looseObject({
	contentEnabled: z.boolean().nullish(),
	loginEnabled: z.boolean().nullish(),
});
const responseListArchiveJobsResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestCreateArchiveJobRequest = z.looseObject({
	name: z.string(),
	startTime: z.string(),
	endTime: z.string(),
});
const responseArchiveJob = z.looseObject({
	name: z.string().nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	id: z.string().nullish(),
	totalObjectsScanned: numeric.nullish(),
	totalObjectsIngested: numeric.nullish(),
	totalBytesIngested: numeric.nullish(),
	status: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
});
const responseGetDataArchivingDestinationsResponse = z.looseObject({
	nextToken: z.string().nullish(),
	data: z.array(jsonObject).nullish(),
});
const requestCreateDataArchivingDestinationRequest = z.looseObject({
	destinationName: z.string(),
	destinationConfig: jsonObject,
});
const responseDataArchivingDestination = z.looseObject({
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
});
const requestUpdateDataArchivingDestinationRequest = z.looseObject({
	destinationName: z.string(),
	destinationConfig: jsonObject,
});
const responseParsersLibraryFolderResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isLocked: z.boolean().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	children: z.array(jsonObject).nullish(),
});
const requestParsersLibraryBase = z.looseObject({
	name: z.string(),
	description: z.string(),
	type: z.string(),
	isLocked: z.boolean().optional(),
});
const responseParsersLibraryBaseResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	parentId: z.string().nullish(),
	contentType: z.string().nullish(),
	type: z.string().nullish(),
	isLocked: z.boolean().nullish(),
	isSystem: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
});
const requestParsersLibraryBaseUpdate = z.looseObject({
	name: z.string(),
	description: z.string(),
	version: z.number().int(),
	type: z.string().optional(),
});
const responsePath = z.looseObject({
	pathItems: z.array(jsonObject).nullish(),
	path: z.string().nullish(),
});
const responseParsersLibraryExportBase = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
});
const requestParsersLibraryExportBase = z.looseObject({
	name: z.string(),
	description: z.string(),
	type: z.string(),
});
const responseListServiceAccountModelsResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
});
const requestCreateServiceAccountDefinition = z.looseObject({
	name: z.string(),
	email: z.string(),
	roleIds: z.array(z.string()),
});
const responseServiceAccountModel = z.looseObject({
	name: z.string().nullish(),
	email: z.string().nullish(),
	roleIds: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	id: z.string().nullish(),
	isActive: z.boolean().nullish(),
});
const requestUpdateServiceAccountDefinition = z.looseObject({
	name: z.string().optional(),
	isActive: z.boolean().optional(),
	roleIds: z.array(z.string()).optional(),
	email: z.string().optional(),
});
const responseListSCIMUserModelsResponse = z.looseObject({
	totalResults: numeric.nullish(),
	startIndex: numeric.nullish(),
	itemsPerPage: numeric.nullish(),
	Resources: z.array(jsonObject).nullish(),
});
const requestListSCIMUserModelsResponse = z.looseObject({
	totalResults: z.number().int().optional(),
	startIndex: z.number().int().min(0).optional(),
	itemsPerPage: z.number().int().optional(),
	Resources: z.array(jsonObject).optional(),
});
const responseSCIMUserModel = z.looseObject({
	schemas: z.array(z.string()).nullish(),
	userName: z.string().nullish(),
	name: jsonObject.nullish(),
	emails: z.array(jsonObject).nullish(),
	roles: z.array(jsonValue).nullish(),
	id: z.string().nullish(),
	active: z.boolean().nullish(),
	meta: jsonObject.nullish(),
});
const requestUploadNormalizedIndicatorRequest = z.looseObject({
	indicators: z.array(jsonObject),
});
const requestUploadStixIndicatorsRequest = z.looseObject({
	source: z.string(),
	indicators: z.array(jsonObject),
});
const responseUploadStixIndicatorsResponse = z.looseObject({
	invalidIndicators: z.array(z.string()).nullish(),
});
const requestRemoveIndicatorsRequest = z.looseObject({
	source: z.string(),
	indicatorIds: z.array(z.string()),
});
const requestDataSourceProperties = z.looseObject({
	enabled: z.boolean().optional(),
	description: z.string().optional(),
});
const responseIndicatorListResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
	pagination: jsonObject.nullish(),
});
const requestBulkDeleteRequest = z.looseObject({ ids: z.array(z.string()) });
const responseBulkDeleteResponse = z.looseObject({
	results: z.array(jsonObject).nullish(),
});
const responseIndicatorTypesResponse = z.looseObject({
	totalCount: numeric.nullish(),
	types: z.array(z.string()).nullish(),
});
const responseIndicator = z.looseObject({
	id: z.string().nullish(),
	indicatorId: z.string().nullish(),
	tenantId: z.string().nullish(),
	indicatorValue: z.string().nullish(),
	indicatorType: z.string().nullish(),
	confidence: numeric.nullish(),
	threatType: z.string().nullish(),
	actor: z.string().nullish(),
	validFrom: z.string().nullish(),
	validUntil: z.string().nullish(),
	importedAt: z.string().nullish(),
	threatSourceId: z.string().nullish(),
	source: z.string().nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	fields: z.string().nullish(),
});
const responseUpdateIndicatorAcceptedResponse = z.looseObject({
	id: z.string().nullish(),
	status: z.string().nullish(),
});
const requestPaginatedOTCollectorsRequest = z.looseObject({
	search: z.string().optional(),
	filters: jsonObject.optional(),
	sortBy: z.string().optional(),
	next: z.string().optional(),
	limit: z.number().int().min(1).max(1000).optional(),
	includeCount: z.boolean().nullable().optional(),
});
const responsePaginatedOTCollectorsResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
	count: numeric.nullish(),
});
const responseSourceTemplateListResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
});
const requestSourceTemplateRequest = z.looseObject({
	schemaRef: jsonObject,
	inputJson: jsonObject,
	selector: jsonObject.optional(),
	isEnabled: z.boolean().optional(),
});
const responseSourceTemplateDefinition = z.looseObject({
	schemaRef: jsonObject.nullish(),
	id: z.string().nullish(),
	inputJson: jsonObject.nullish(),
	config: z.string().nullish(),
	selector: jsonObject.nullish(),
	totalCollectorLinked: numeric.nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	status: z.string().nullish(),
	isEnabled: z.boolean().nullish(),
});
const requestSourceTemplateUpdateRequest = z.looseObject({
	schemaRef: jsonObject,
	inputJson: jsonObject,
	selector: jsonObject.optional(),
	isEnabled: z.boolean().optional(),
});
const requestSourceTemplateStatusUpdateRequest = z.looseObject({
	status: z.enum(['enable', 'disable']),
});
const requestSourceTemplateUpgradeRequest = z.looseObject({
	schemaRef: jsonObject,
	inputJson: jsonObject,
});
const requestLinkedSourceTemplatesUpdateRequest = z.looseObject({
	collectorId: z.string(),
	tags: jsonObject.optional(),
	updatedName: z.string().optional(),
});
const responseLinkedSourceTemplatesUpdateResponse = z.looseObject({
	collectorId: z.string().nullish(),
	addedSourceTemplates: z.array(jsonObject).nullish(),
	removedSourceTemplates: z.array(jsonObject).nullish(),
});
const responseListSchemaBaseTypeToVersionsResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
});
const responseListEventExtractionRulesResponse = z.looseObject({
	data: z.array(jsonObject).nullish(),
});
const requestEventExtractionRule = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	query: z.string(),
	correlationExpression: jsonObject.optional(),
	configuration: jsonObject,
});
const responseEventExtractionRuleWithDetails = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	query: z.string().nullish(),
	correlationExpression: jsonObject.nullish(),
	configuration: jsonObject.nullish(),
	id: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
	enabled: z.boolean().nullish(),
	disableReason: z.string().nullish(),
});
const responseEventExtractionRulesQuotaUsage = z.looseObject({
	quota: numeric.nullish(),
	remaining: numeric.nullish(),
});
const responseScanBudgetList = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestScanBudgetDefinition = z.looseObject({
	name: z.string(),
	capacity: z.number().int(),
	unit: z.string(),
	budgetType: z.string(),
	scope: jsonObject,
	window: z.string(),
	applicableOn: z.string(),
	groupBy: z.string(),
	action: z.string(),
	callerModules: z.array(z.string()).optional(),
	status: z.string().optional(),
});
const responseScanBudget = z.looseObject({
	name: z.string().nullish(),
	capacity: numeric.nullish(),
	unit: z.string().nullish(),
	budgetType: z.string().nullish(),
	scope: jsonObject.nullish(),
	window: z.string().nullish(),
	applicableOn: z.string().nullish(),
	groupBy: z.string().nullish(),
	action: z.string().nullish(),
	callerModules: z.array(z.string()).nullish(),
	status: z.string().nullish(),
	id: z.string().nullish(),
	orgId: z.string().nullish(),
	resetTime: z.string().nullish(),
	resetTimeZone: z.string().nullish(),
	resetDayOfWeek: z.string().nullish(),
	resetDateOfMonth: numeric.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.string().nullish(),
});
const responseScanBudgetUsageList = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const responseScanBudgetUsage = z.looseObject({
	budgetId: z.string().nullish(),
	usage: numeric.nullish(),
	usagePercentage: numeric.nullish(),
});
const responsePipelineListResponse = z.looseObject({
	pipelines: z.array(jsonObject).nullish(),
});
const requestPipelineCreateRequest = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	pipelineType: z.enum(['route_based']),
	isEnabled: z.boolean().optional(),
	routeExpression: z.string().optional(),
	nodes: z.array(jsonObject),
});
const responsePipelineDetails = z.looseObject({
	id: z.string().nullish(),
	customerId: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	pipelineType: z.string().nullish(),
	isEnabled: z.boolean().nullish(),
	routeExpression: z.string().nullish(),
	order: numeric.nullish(),
	version: numeric.nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	createdByUserId: z.string().nullish(),
	modifiedByUserId: z.string().nullish(),
	state: z.string().nullish(),
	health: jsonObject.nullish(),
	nodes: z.array(jsonObject).nullish(),
	fieldStorageRulesCreated: z.array(jsonObject).nullish(),
});
const requestPipelineValidateRequest = z.looseObject({
	pipelineId: z.string().optional(),
	metadata: jsonObject.optional(),
	nodes: z.array(jsonObject).optional(),
});
const responsePipelineValidateResponse = z.looseObject({
	isValid: z.boolean().nullish(),
	errors: z.array(jsonObject).nullish(),
});
const requestPipelineUpdateRequest = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	pipelineType: z.enum(['route_based']),
	isEnabled: z.boolean().optional(),
	routeExpression: z.string().optional(),
	nodes: z.array(jsonObject),
	version: z.number().int(),
});
const requestPipelineReorderRequest = z.looseObject({
	pipelines: z.array(jsonObject),
});
const requestPipelineMetadataUpdateRequest = z.looseObject({
	name: z.string().optional(),
	description: z.string().optional(),
});
const requestPipelineSampleTestRequest = z.looseObject({
	pipeline: jsonObject,
	sampleData: z.string(),
	messageSeparator: z.string().optional(),
	metadataFields: jsonObject.optional(),
});
const responsePipelineSampleTestResponse = z.looseObject({
	messages: z.array(jsonObject).nullish(),
});
const responsePaginatedMacros = z.looseObject({
	data: z.array(jsonObject).nullish(),
	next: z.string().nullish(),
});
const requestMacroRequest = z.looseObject({
	description: z.string().optional(),
	definition: z.string(),
	enabled: z.boolean().optional(),
	arguments: z.array(jsonObject).optional(),
	argumentValidations: z.array(jsonObject).optional(),
	name: z.string(),
	macroCreationSuggestionId: z.string().optional(),
});
const responseMacro = z.looseObject({
	id: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
});
const requestBaseMacroRequest = z.looseObject({
	description: z.string().optional(),
	definition: z.string(),
	enabled: z.boolean().optional(),
	arguments: z.array(jsonObject).optional(),
	argumentValidations: z.array(jsonObject).optional(),
});
const responseFeatureSettingsResponse = z.looseObject({
	featureSettings: z.array(jsonObject).nullish(),
});
const requestUpdateFeatureSettingsRequest = z.looseObject({
	featureSettings: z.array(jsonObject),
});
const requestMutingSchedulesLibraryBase = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	type: z.string(),
});
const responseMutingSchedulesLibraryBaseResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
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
const responseMutingSchedulesLibraryFolderResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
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
	children: z.array(jsonObject).nullish(),
});
const requestMutingSchedulesLibraryBaseUpdate = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
	version: z.number().int(),
	type: z.string(),
});

export const sumologicEndpointInputSchemas = {
	'account.status': z.strictObject({}),
	'apps.get': z.strictObject({ uuid: z.string().min(1) }),
	'apps.getAsyncInstallAppStatus': z.strictObject({ jobId: z.string().min(1) }),
	'apps.getAsyncUninstallAppStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'apps.getAsyncUpgradeAppStatus': z.strictObject({ jobId: z.string().min(1) }),
	'apps.list': z.strictObject({
		name: z.string().min(1).optional(),
		author: z.string().min(1).optional(),
	}),
	'apps.getDetails': z.strictObject({
		uuid: z.string().min(1),
		version: z.string().min(1).optional(),
	}),
	'apps.getNotificationSubscriptionStatus': z.strictObject({
		uuid: z.string().min(1),
	}),
	'scheduledViews.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'scheduledViews.get': z.strictObject({ id: z.string().min(1) }),
	'scheduledViews.getQuota': z.strictObject({}),
	'lookupTables.lookupTable': z.strictObject({ id: z.string().min(1) }),
	'lookupTables.requestJobStatus': z.strictObject({ jobId: z.string().min(1) }),
	'partitions.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
		viewTypes: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'partitions.get': z.strictObject({ id: z.string().min(1) }),
	'partitions.getQuota': z.strictObject({}),
	'logsDataForwarding.getRulesAndBuckets': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
	}),
	'logsDataForwarding.getDataForwardingRule': z.strictObject({
		indexId: z.string().min(1),
	}),
	'logSearches.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
	}),
	'logSearches.getLogSearch': z.strictObject({ id: z.string().min(1) }),
	'extractionRules.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'extractionRules.get': z.strictObject({ id: z.string().min(1) }),
	'dynamicParsingRules.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'dynamicParsingRules.get': z.strictObject({ id: z.string().min(1) }),
	'fields.listCustomFields': z.strictObject({}),
	'fields.getCustomField': z.strictObject({ id: z.string().min(1) }),
	'fields.listDroppedFields': z.strictObject({}),
	'fields.listBuiltInFields': z.strictObject({}),
	'fields.getBuiltInField': z.strictObject({ id: z.string().min(1) }),
	'fields.getQuota': z.strictObject({}),
	'ingestBudgets.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
	}),
	'ingestBudgets.get': z.strictObject({ id: z.string().min(1) }),
	'users.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
		sortBy: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		includeServiceAccounts: z.boolean().optional(),
	}),
	'users.get': z.strictObject({ id: z.string().min(1) }),
	'roles.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().min(1).optional(),
		sortBy: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
	}),
	'roles.get': z.strictObject({ id: z.string().min(1) }),
	'account.getOwner': z.strictObject({}),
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
	'archive.listJobsCountPerSource': z.strictObject({}),
	'dashboards.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
		mode: z.string().min(1).optional(),
	}),
	'dashboards.get': z.strictObject({ id: z.string().min(1) }),
	'dashboards.getAsyncReportGenerationStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'dashboards.getMigrationStatus': z.strictObject({ jobId: z.string().min(1) }),
	'dashboards.getMigrationResult': z.strictObject({ jobId: z.string().min(1) }),
	'dashboards.listReportSchedules': z.strictObject({
		dashboardId: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().min(1).optional(),
	}),
	'dashboards.getReportSchedule': z.strictObject({
		scheduleId: z.string().min(1),
	}),
	'monitors.getUsageInfo': z.strictObject({}),
	'monitors.getPlaybooks': z.strictObject({
		playbookType: z.string().min(1).optional(),
	}),
	'monitors.getPlaybooksDetails': z.strictObject({
		ids: z.union([z.string(), z.array(z.string())]),
	}),
	'slos.getUsageInfo': z.strictObject({}),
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
	'otCollectors.getOtCollector': z.strictObject({ id: z.string().min(1) }),
	'otCollectors.getOtCollectorsCount': z.strictObject({}),
	'otCollectors.getOtCollectorsByNames': z.strictObject({
		names: z.union([z.string(), z.array(z.string())]),
	}),
	'monitors.getLibraryRoot': z.strictObject({}),
	'monitors.getByPath': z.strictObject({ path: z.string().min(1) }),
	'monitors.search': z.strictObject({
		query: z.string().min(1),
		limit: z.number().int().max(5000).optional(),
		offset: z.number().int().optional(),
		skipChildren: z.boolean().optional(),
	}),
	'monitors.read': z.strictObject({ id: z.string().min(1) }),
	'monitors.getFullPath': z.strictObject({ id: z.string().min(1) }),
	'monitors.readPermissions': z.strictObject({ id: z.string().min(1) }),
	'monitors.readPermissionSummariesBySubject': z.strictObject({
		id: z.string().min(1),
	}),
	'slos.getLibraryRoot': z.strictObject({}),
	'slos.getByPath': z.strictObject({ path: z.string().min(1) }),
	'slos.search': z.strictObject({
		query: z.string().min(1),
		limit: z.number().int().max(5000).optional(),
		offset: z.number().int().optional(),
		skipChildren: z.boolean().optional(),
	}),
	'slos.read': z.strictObject({ id: z.string().min(1) }),
	'slos.getFullPath': z.strictObject({ id: z.string().min(1) }),
	'apps.asyncInstallApp': z.strictObject({
		uuid: z.string().min(1),
		body: requestAsyncInstallAppRequest,
	}),
	'apps.asyncUninstallApp': z.strictObject({ uuid: z.string().min(1) }),
	'apps.asyncUpgradeApp': z.strictObject({
		uuid: z.string().min(1),
		body: requestAsyncUpgradeAppRequest,
	}),
	'apps.subscribeToAppNotification': z.strictObject({
		uuid: z.string().min(1),
	}),
	'apps.unsubscribeFromAppNotification': z.strictObject({
		uuid: z.string().min(1),
	}),
	'connections.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().optional(),
	}),
	'connections.create': z.strictObject({ body: requestConnectionDefinition }),
	'connections.getIncidentTemplates': z.strictObject({
		body: requestGetIncidentTemplatesRequest,
	}),
	'connections.get': z.strictObject({
		id: z.string().min(1),
		type: z.string().optional(),
	}),
	'connections.update': z.strictObject({
		id: z.string().min(1),
		body: requestConnectionDefinition,
	}),
	'connections.delete': z.strictObject({
		id: z.string().min(1),
		type: z.string(),
	}),
	'scheduledViews.create': z.strictObject({
		body: requestCreateScheduledViewDefinition,
	}),
	'scheduledViews.update': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateScheduledViewDefinition,
	}),
	'scheduledViews.pauseScheduledView': z.strictObject({
		id: z.string().min(1),
	}),
	'scheduledViews.start': z.strictObject({ id: z.string().min(1) }),
	'lookupTables.createTable': z.strictObject({
		body: requestLookupTableDefinition,
	}),
	'lookupTables.updateTable': z.strictObject({
		id: z.string().min(1),
		body: requestLookupUpdateDefinition,
	}),
	'lookupTables.deleteTable': z.strictObject({ id: z.string().min(1) }),
	'lookupTables.truncateTable': z.strictObject({ id: z.string().min(1) }),
	'lookupTables.updateTableRow': z.strictObject({
		id: z.string().min(1),
		body: requestRowUpdateDefinition,
	}),
	'lookupTables.deleteTableRow': z.strictObject({
		id: z.string().min(1),
		body: requestRowDeleteDefinition,
	}),
	'partitions.create': z.strictObject({
		body: requestCreatePartitionDefinition,
	}),
	'partitions.update': z.strictObject({
		id: z.string().min(1),
		body: requestUpdatePartitionDefinition,
	}),
	'partitions.decommissionPartition': z.strictObject({ id: z.string().min(1) }),
	'partitions.cancelRetentionUpdate': z.strictObject({ id: z.string().min(1) }),
	'logSearches.createLogSearch': z.strictObject({
		body: requestSaveLogSearchRequest,
	}),
	'logSearches.updateLogSearch': z.strictObject({
		id: z.string().min(1),
		body: requestLogSearchDefinition,
	}),
	'logSearches.deleteLogSearch': z.strictObject({ id: z.string().min(1) }),
	'fields.create': z.strictObject({ body: requestFieldName }),
	'fields.delete': z.strictObject({ id: z.string().min(1) }),
	'fields.enable': z.strictObject({ id: z.string().min(1) }),
	'ingestBudgets.create': z.strictObject({
		body: requestIngestBudgetDefinitionV2,
	}),
	'ingestBudgets.update': z.strictObject({
		id: z.string().min(1),
		body: requestIngestBudgetDefinitionV2,
	}),
	'ingestBudgets.delete': z.strictObject({ id: z.string().min(1) }),
	'ingestBudgets.resetUsage': z.strictObject({ id: z.string().min(1) }),
	'users.create': z.strictObject({ body: requestCreateUserDefinition }),
	'users.update': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateUserDefinition,
	}),
	'users.delete': z.strictObject({
		id: z.string().min(1),
		transferTo: z.string().optional(),
		deleteContent: z.boolean().optional(),
	}),
	'users.requestChangeEmail': z.strictObject({
		id: z.string().min(1),
		body: requestChangeEmailRequest,
	}),
	'users.unlockUser': z.strictObject({ id: z.string().min(1) }),
	'users.resendWelcomeEmail': z.strictObject({ id: z.string().min(1) }),
	'roles.create': z.strictObject({ body: requestCreateRoleDefinitionV2 }),
	'roles.update': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateRoleDefinitionV2,
	}),
	'roles.delete': z.strictObject({ id: z.string().min(1) }),
	'roles.assignToUser': z.strictObject({
		roleId: z.string().min(1),
		userId: z.string().min(1),
	}),
	'roles.removeFromUser': z.strictObject({
		roleId: z.string().min(1),
		userId: z.string().min(1),
	}),
	'content.createFolder': z.strictObject({ body: requestFolderDefinition }),
	'content.getFolder': z.strictObject({ id: z.string().min(1) }),
	'content.updateFolder': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateFolderRequest,
	}),
	'content.getPersonalFolder': z.strictObject({}),
	'content.getGlobalFolderAsync': z.strictObject({}),
	'content.getGlobalFolderAsyncStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'content.getGlobalFolderAsyncResult': z.strictObject({
		jobId: z.string().min(1),
	}),
	'content.getAdminRecommendedFolderAsync': z.strictObject({}),
	'content.getAdminRecommendedFolderAsyncStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'content.getAdminRecommendedFolderAsyncResult': z.strictObject({
		jobId: z.string().min(1),
	}),
	'content.getInstalledAppsFolderAsync': z.strictObject({}),
	'content.getInstalledAppsFolderAsyncStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'content.getInstalledAppsFolderAsyncResult': z.strictObject({
		jobId: z.string().min(1),
	}),
	'content.getPermissions': z.strictObject({
		id: z.string().min(1),
		explicitOnly: z.boolean().optional(),
	}),
	'content.addPermissions': z.strictObject({
		id: z.string().min(1),
		body: requestContentPermissionUpdateRequest,
	}),
	'content.removePermissions': z.strictObject({
		id: z.string().min(1),
		body: requestContentPermissionUpdateRequest,
	}),
	'content.getItemByPath': z.strictObject({ path: z.string() }),
	'content.getPath': z.strictObject({ contentId: z.string().min(1) }),
	'content.beginAsyncExport': z.strictObject({ id: z.string().min(1) }),
	'content.getAsyncExportStatus': z.strictObject({
		contentId: z.string().min(1),
		jobId: z.string().min(1),
	}),
	'content.getAsyncExportResult': z.strictObject({
		contentId: z.string().min(1),
		jobId: z.string().min(1),
	}),
	'content.beginAsyncImport': z.strictObject({
		folderId: z.string().min(1),
		overwrite: z.boolean().optional(),
		body: requestContentSyncDefinition,
	}),
	'content.getAsyncImportStatus': z.strictObject({
		folderId: z.string().min(1),
		jobId: z.string().min(1),
	}),
	'content.getAsyncImportResult': z.strictObject({
		folderId: z.string().min(1),
		jobId: z.string().min(1),
	}),
	'content.beginAsyncDelete': z.strictObject({ id: z.string().min(1) }),
	'content.getAsyncDeleteStatus': z.strictObject({
		id: z.string().min(1),
		jobId: z.string().min(1),
	}),
	'content.beginAsyncCopy': z.strictObject({
		id: z.string().min(1),
		destinationFolder: z.string(),
	}),
	'content.asyncCopyStatus': z.strictObject({
		id: z.string().min(1),
		jobId: z.string().min(1),
	}),
	'content.moveItem': z.strictObject({
		destinationFolderId: z.string(),
		id: z.string().min(1),
	}),
	'account.updateSubdomain': z.strictObject({
		body: requestConfigureSubdomainRequest,
	}),
	'account.createSubdomain': z.strictObject({
		body: requestConfigureSubdomainRequest,
	}),
	'account.deleteSubdomain': z.strictObject({}),
	'account.recoverSubdomains': z.strictObject({ email: z.string() }),
	'account.exportUsageReport': z.strictObject({
		body: requestUsageReportRequest,
	}),
	'account.updateGranularUsageConfig': z.strictObject({
		body: requestGranularUsageConfigUpdateRequest,
	}),
	'account.provisionGranularUsageDashboard': z.strictObject({
		body: requestGranularUsageProvisionRequest,
	}),
	'policies.getAuditPolicy': z.strictObject({}),
	'policies.setAuditPolicy': z.strictObject({ body: requestAuditPolicy }),
	'policies.getSearchAuditPolicy': z.strictObject({}),
	'policies.setSearchAuditPolicy': z.strictObject({
		body: requestSearchAuditPolicy,
	}),
	'policies.setShareDashboardsOutsideOrganizationPolicy': z.strictObject({
		body: requestShareDashboardsOutsideOrganizationPolicy,
	}),
	'policies.setDataAccessLevelPolicy': z.strictObject({
		body: requestDataAccessLevelPolicy,
	}),
	'policies.setUserConcurrentSessionsLimitPolicy': z.strictObject({
		body: requestUserConcurrentSessionsLimitPolicy,
	}),
	'policies.setMaxUserSessionTimeoutPolicy': z.strictObject({
		body: requestMaxUserSessionTimeoutPolicy,
	}),
	'policies.setDataDeletionPolicy': z.strictObject({
		body: requestDataDeletionPolicy,
	}),
	'policies.setTimestampFormatPolicy': z.strictObject({
		body: requestTimestampFormatPolicy,
	}),
	'healthEvents.listAllHealthEventsForResources': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().optional(),
		body: requestResourceIdentities,
	}),
	'logSearches.getLogSearchEstimatedUsage': z.strictObject({
		body: requestLogSearchEstimatedUsageRequest,
	}),
	'logSearches.getLogSearchEstimatedUsageByTier': z.strictObject({
		body: requestLogSearchEstimatedUsageRequestV2,
	}),
	'logSearches.getLogSearchEstimatedUsageByMeteringType': z.strictObject({
		body: requestLogSearchEstimatedUsageRequestV3,
	}),
	'logSearches.estimatedUsageByView': z.strictObject({
		body: requestLogSearchEstimatedUsageRequestV3,
	}),
	'dashboards.create': z.strictObject({ body: requestDashboardRequest }),
	'dashboards.update': z.strictObject({
		id: z.string().min(1),
		body: requestDashboardRequest,
	}),
	'dashboards.delete': z.strictObject({ id: z.string().min(1) }),
	'dashboards.generateDashboardReport': z.strictObject({
		body: requestGenerateReportRequest,
	}),
	'dashboards.getAsyncReportGenerationResult': z.strictObject({
		jobId: z.string().min(1),
	}),
	'dashboards.migrateReport': z.strictObject({
		body: requestDashboardMigrationRequest,
	}),
	'dashboards.previewMigrateReport': z.strictObject({
		body: requestDashboardMigrationRequest,
	}),
	'dashboards.createScheduleReport': z.strictObject({
		body: requestReportScheduleRequest,
	}),
	'dashboards.updateReportSchedule': z.strictObject({
		scheduleId: z.string().min(1),
		body: requestReportScheduleRequest,
	}),
	'dashboards.deleteReportSchedule': z.strictObject({
		scheduleId: z.string().min(1),
	}),
	'metricsSearches.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().optional(),
		mode: z.string().optional(),
	}),
	'metricsSearches.create': z.strictObject({
		body: requestMetricsSearchRequest,
	}),
	'metricsSearches.get': z.strictObject({ id: z.string().min(1) }),
	'metricsSearches.update': z.strictObject({
		id: z.string().min(1),
		body: requestMetricsSearchRequest,
	}),
	'metricsSearches.delete': z.strictObject({ id: z.string().min(1) }),
	'slos.sli': z.strictObject({ ids: z.array(z.string()) }),
	'parsers.search': z.strictObject({
		query: z.string(),
		limit: z.number().int().optional(),
		offset: z.number().int().optional(),
	}),
	'metricsQueries.runMetricsQueries': z.strictObject({
		body: requestMetricsQueryRequest,
	}),
	'tracing.createTraceQuery': z.strictObject({
		body: requestAsyncTraceQueryRequest,
	}),
	'tracing.cancelTraceQuery': z.strictObject({ queryId: z.string().min(1) }),
	'tracing.getTraceQueryFields': z.strictObject({}),
	'tracing.createSpanQuery': z.strictObject({ body: requestSpanQueryRequest }),
	'tracing.cancelSpanQuery': z.strictObject({ queryId: z.string().min(1) }),
	'tracing.pauseSpanQuery': z.strictObject({ queryId: z.string().min(1) }),
	'tracing.resumeSpanQuery': z.strictObject({ queryId: z.string().min(1) }),
	'tracing.getSpanQueryFields': z.strictObject({}),
	'pipelines.listDataPipelineMetrics': z.strictObject({
		range: z.string().optional(),
		endTime: z.string().optional(),
	}),
	'multiAccountManagement.getContentSyncJobDetails': z.strictObject({}),
	'multiAccountManagement.contentSync': z.strictObject({
		body: requestContentSyncRequest,
	}),
	'multiAccountManagement.contentSyncStatus': z.strictObject({
		jobId: z.string().min(1),
	}),
	'multiAccountManagement.contentSyncRetry': z.strictObject({
		jobId: z.string().min(1),
		retryOptions: z.enum(['ALL_CONTENTS', 'NON_SUCCESS_CONTENTS']).optional(),
	}),
	'multiAccountManagement.contentSyncCancel': z.strictObject({
		jobId: z.string().min(1),
	}),
	'multiAccountManagement.contentSyncResult': z.strictObject({
		jobId: z.string().min(1),
		status: z.string(),
	}),
	'multiAccountManagement.contentSyncJobInfo': z.strictObject({
		jobId: z.string().min(1),
	}),
	'search.createJob': z.strictObject({ body: requestCreateJobRequest }),
	'search.getJobSchemaFields': z.strictObject({
		body: requestSchemaFieldsRequest,
	}),
	'search.getJobStatus': z.strictObject({ jobId: z.string().min(1) }),
	'search.deleteJob': z.strictObject({ jobId: z.string().min(1) }),
	'search.putJobInBackground': z.strictObject({
		jobId: z.string().min(1),
		name: z.string().optional(),
	}),
	'search.renameJob': z.strictObject({
		jobId: z.string().min(1),
		body: requestRenameSearchJobRequest,
	}),
	'search.getJobPaginatedMessages': z.strictObject({
		jobId: z.string().min(1),
		offset: z.number().int(),
		limit: z.number().int().max(10000),
	}),
	'search.getJobPaginatedRecords': z.strictObject({
		jobId: z.string().min(1),
		offset: z.number().int(),
		limit: z.number().int().max(10000),
	}),
	'monitors.readByIds': z.strictObject({
		ids: z.array(z.string()),
		skipChildren: z.boolean().optional(),
	}),
	'monitors.create': z.strictObject({
		parentId: z.string(),
		body: requestMonitorsLibraryBase,
	}),
	'monitors.deleteByIds': z.strictObject({ ids: z.array(z.string()) }),
	'monitors.update': z.strictObject({
		id: z.string().min(1),
		body: requestMonitorsLibraryBaseUpdate,
	}),
	'monitors.delete': z.strictObject({ id: z.string().min(1) }),
	'monitors.move': z.strictObject({
		id: z.string().min(1),
		parentId: z.string(),
	}),
	'monitors.copy': z.strictObject({
		id: z.string().min(1),
		body: requestContentCopyParams,
	}),
	'monitors.exportItem': z.strictObject({ id: z.string().min(1) }),
	'monitors.importItem': z.strictObject({
		parentId: z.string().min(1),
		body: requestMonitorsLibraryBaseExport,
	}),
	'monitors.setPermissions': z.strictObject({
		body: requestPermissionStatementDefinitions,
	}),
	'monitors.revokePermissions': z.strictObject({
		body: requestPermissionIdentifiers,
	}),
	'slos.readByIds': z.strictObject({
		ids: z.array(z.string()),
		skipChildren: z.boolean().optional(),
	}),
	'slos.create': z.strictObject({
		parentId: z.string(),
		body: requestSlosLibraryBase,
	}),
	'slos.deleteByIds': z.strictObject({ ids: z.array(z.string()) }),
	'slos.update': z.strictObject({
		id: z.string().min(1),
		body: requestSlosLibraryBaseUpdate,
	}),
	'slos.delete': z.strictObject({ id: z.string().min(1) }),
	'slos.move': z.strictObject({ id: z.string().min(1), parentId: z.string() }),
	'slos.copy': z.strictObject({
		id: z.string().min(1),
		body: requestContentCopyParams,
	}),
	'slos.exportItem': z.strictObject({ id: z.string().min(1) }),
	'slos.importItem': z.strictObject({
		parentId: z.string().min(1),
		body: requestSlosLibraryBaseExport,
	}),
	'mutingSchedules.search': z.strictObject({
		query: z.string(),
		limit: z.number().int().max(5000).optional(),
		offset: z.number().int().optional(),
		skipChildren: z.boolean().optional(),
	}),
	'logsDataForwarding.getDataForwardingBuckets': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().optional(),
	}),
	'logsDataForwarding.createDataForwardingBucket': z.strictObject({
		body: requestCreateBucketDefinition,
	}),
	'logsDataForwarding.getDataForwardingDestination': z.strictObject({
		id: z.string().min(1),
	}),
	'logsDataForwarding.updateDataForwardingBucket': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateBucketDefinition,
	}),
	'logsDataForwarding.deleteDataForwardingBucket': z.strictObject({
		id: z.string().min(1),
	}),
	'logsDataForwarding.createDataForwardingRule': z.strictObject({
		body: requestCreateDataForwardingRule,
	}),
	'logsDataForwarding.updateDataForwardingRule': z.strictObject({
		indexId: z.string().min(1),
		body: requestUpdateDataForwardingRule,
	}),
	'logsDataForwarding.deleteDataForwardingRule': z.strictObject({
		indexId: z.string().min(1),
	}),
	'dataDeletionRules.listDeletionRules': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().optional(),
	}),
	'dataDeletionRules.create': z.strictObject({
		body: requestCreateDeletionRuleRequest,
	}),
	'dataDeletionRules.get': z.strictObject({ id: z.string().min(1) }),
	'dataDeletionRules.cancel': z.strictObject({ id: z.string().min(1) }),
	'dataDeletionRules.delete': z.strictObject({ id: z.string().min(1) }),
	'dataMaskingRules.list': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().optional(),
	}),
	'dataMaskingRules.create': z.strictObject({
		body: requestDataMaskingRuleDefinition,
	}),
	'dataMaskingRules.get': z.strictObject({ id: z.string().min(1) }),
	'dataMaskingRules.update': z.strictObject({
		id: z.string().min(1),
		body: requestBaseDataMaskingRuleDefinition,
	}),
	'dataMaskingRules.delete': z.strictObject({ id: z.string().min(1) }),
	'dataMaskingRules.evaluateDataMaskingPattern': z.strictObject({
		body: requestDataMaskingEvaluateDefinition,
	}),
	'extractionRules.create': z.strictObject({
		body: requestExtractionRuleDefinition,
	}),
	'extractionRules.update': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateExtractionRuleDefinition,
	}),
	'extractionRules.delete': z.strictObject({ id: z.string().min(1) }),
	'dynamicParsingRules.create': z.strictObject({
		body: requestDynamicRuleDefinition,
	}),
	'dynamicParsingRules.update': z.strictObject({
		id: z.string().min(1),
		body: requestDynamicRuleDefinition,
	}),
	'dynamicParsingRules.delete': z.strictObject({ id: z.string().min(1) }),
	'transformationRules.get': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().optional(),
	}),
	'transformationRules.createRule': z.strictObject({
		body: requestTransformationRuleRequest,
	}),
	'transformationRules.getById': z.strictObject({ id: z.string().min(1) }),
	'transformationRules.update': z.strictObject({
		id: z.string().min(1),
		body: requestTransformationRuleRequest,
	}),
	'transformationRules.deleteRule': z.strictObject({ id: z.string().min(1) }),
	'plan.getPendingUpdateRequest': z.strictObject({}),
	'plan.deletePendingUpdateRequest': z.strictObject({}),
	'organizations.getChildUsages': z.strictObject({
		body: requestChildUsageDetailsRequest,
	}),
	'serviceAllowlist.listAllowlistedCidrs': z.strictObject({}),
	'serviceAllowlist.addAllowlistedCidrs': z.strictObject({
		body: requestCidrList,
	}),
	'serviceAllowlist.deleteAllowlistedCidrs': z.strictObject({
		body: requestCidrList,
	}),
	'serviceAllowlist.enableAllowlisting': z.strictObject({
		allowlistType: z.string(),
	}),
	'serviceAllowlist.getAllowlistingStatus': z.strictObject({}),
	'archive.listJobsBySourceId': z.strictObject({
		sourceId: z.string().min(1),
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().optional(),
	}),
	'archive.createJob': z.strictObject({
		sourceId: z.string().min(1),
		body: requestCreateArchiveJobRequest,
	}),
	'archive.deleteJob': z.strictObject({
		sourceId: z.string().min(1),
		id: z.string().min(1),
	}),
	'dataarchiving.getDataArchivingDestinations': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().optional(),
	}),
	'dataarchiving.createDataArchivingDestination': z.strictObject({
		body: requestCreateDataArchivingDestinationRequest,
	}),
	'dataarchiving.getDataArchivingDestination': z.strictObject({
		id: z.string().min(1),
	}),
	'dataarchiving.updateDataArchivingDestination': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateDataArchivingDestinationRequest,
	}),
	'dataarchiving.deleteDataArchivingDestination': z.strictObject({
		id: z.string().min(1),
	}),
	'parsers.getLibraryRoot': z.strictObject({}),
	'parsers.readByIds': z.strictObject({ ids: z.array(z.string()) }),
	'parsers.create': z.strictObject({
		parentId: z.string(),
		body: requestParsersLibraryBase,
	}),
	'parsers.deleteByIds': z.strictObject({ ids: z.array(z.string()) }),
	'parsers.read': z.strictObject({ id: z.string().min(1) }),
	'parsers.update': z.strictObject({
		id: z.string().min(1),
		body: requestParsersLibraryBaseUpdate,
	}),
	'parsers.delete': z.strictObject({ id: z.string().min(1) }),
	'parsers.getFullPath': z.strictObject({ id: z.string().min(1) }),
	'parsers.lock': z.strictObject({ id: z.string().min(1) }),
	'parsers.unlock': z.strictObject({ id: z.string().min(1) }),
	'parsers.move': z.strictObject({
		id: z.string().min(1),
		parentId: z.string(),
	}),
	'parsers.copy': z.strictObject({
		id: z.string().min(1),
		body: requestContentCopyParams,
	}),
	'parsers.exportItem': z.strictObject({
		id: z.string().min(1),
		preserveLock: z.boolean().optional(),
	}),
	'parsers.importItem': z.strictObject({
		parentId: z.string().min(1),
		body: requestParsersLibraryExportBase,
	}),
	'parsers.getByPath': z.strictObject({ path: z.string() }),
	'system.parsersLock': z.strictObject({ id: z.string().min(1) }),
	'system.parsersUnlock': z.strictObject({ id: z.string().min(1) }),
	'serviceAccounts.list': z.strictObject({}),
	'serviceAccounts.create': z.strictObject({
		body: requestCreateServiceAccountDefinition,
	}),
	'serviceAccounts.get': z.strictObject({ id: z.string().min(1) }),
	'serviceAccounts.update': z.strictObject({
		id: z.string().min(1),
		body: requestUpdateServiceAccountDefinition,
	}),
	'serviceAccounts.delete': z.strictObject({
		id: z.string().min(1),
		transferTo: z.string().optional(),
		deleteContent: z.boolean().optional(),
	}),
	'scim.listScimUsers': z.strictObject({
		startIndex: z.number().int().min(1).optional(),
		count: z.number().int().min(1).max(1000).optional(),
		filter: z.string().optional(),
		sortOrder: z.enum(['ascending', 'descending']).optional(),
		sortBy: z.string().optional(),
	}),
	'scim.createScimUser': z.strictObject({
		body: z.strictObject({
			schemas: z.array(z.string()),
			userName: z.string(),
			name: jsonObject,
			emails: z.array(jsonObject),
			roles: z.array(jsonValue),
		}),
	}),
	'scim.getScimUser': z.strictObject({ id: z.string().min(1) }),
	'scim.deleteScimUser': z.strictObject({ id: z.string().min(1) }),
	'scim.patchScimUser': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			schemas: z.array(z.string()),
			Operations: z.array(jsonObject),
		}),
	}),
	'threatIntel.removeDatastore': z.strictObject({}),
	'threatIntel.uploadNormalizedIndicators': z.strictObject({
		body: requestUploadNormalizedIndicatorRequest,
	}),
	'threatIntel.uploadStixIndicators': z.strictObject({
		body: requestUploadStixIndicatorsRequest,
	}),
	'threatIntel.removeIndicators': z.strictObject({
		body: requestRemoveIndicatorsRequest,
	}),
	'threatIntel.dataSourcePropertiesUpdate': z.strictObject({
		dataSourceName: z.string().min(1),
		body: requestDataSourceProperties,
	}),
	'threatIndicators.listIndicators': z.strictObject({
		q: z.string().optional(),
		indicatorType: z.array(z.string()).optional(),
		source: z.array(z.string()).optional(),
		beginConfidence: z.number().int().min(0).max(100).optional(),
		endConfidence: z.number().int().min(0).max(100).optional(),
		sort: z.string().optional(),
		page: z.number().int().min(0).optional(),
		size: z.number().int().min(1).max(100).optional(),
	}),
	'threatIndicators.bulkDeleteIndicators': z.strictObject({
		body: requestBulkDeleteRequest,
	}),
	'threatIndicators.getIndicatorTypes': z.strictObject({}),
	'threatIndicators.getIndicator': z.strictObject({ id: z.string().min(1) }),
	'threatIndicators.updateIndicator': z.strictObject({
		id: z.string().min(1),
		body: jsonObject,
	}),
	'threatIndicators.deleteIndicator': z.strictObject({ id: z.string().min(1) }),
	'otCollectors.getPaginatedOtCollectors': z.strictObject({
		body: requestPaginatedOTCollectorsRequest,
	}),
	'otCollectors.deleteOtCollector': z.strictObject({ id: z.string().min(1) }),
	'otCollectors.deleteOfflineOtCollectors': z.strictObject({}),
	'sourceTemplates.get': z.strictObject({
		showDisabled: z.boolean().optional(),
		name: z.string().optional(),
		fleetIds: z.array(z.string()).optional(),
		platform: z.string().optional(),
	}),
	'sourceTemplates.create': z.strictObject({
		dryRun: z.boolean().optional(),
		body: requestSourceTemplateRequest,
	}),
	'sourceTemplates.getById': z.strictObject({ id: z.string().min(1) }),
	'sourceTemplates.update': z.strictObject({
		id: z.string().min(1),
		body: requestSourceTemplateUpdateRequest,
	}),
	'sourceTemplates.delete': z.strictObject({ id: z.string().min(1) }),
	'sourceTemplates.updateStatus': z.strictObject({
		id: z.string().min(1),
		body: requestSourceTemplateStatusUpdateRequest,
	}),
	'sourceTemplates.upgradeSourceTemplate': z.strictObject({
		id: z.string().min(1),
		body: requestSourceTemplateUpgradeRequest,
	}),
	'sourceTemplates.getLinkedSourceTemplatesImpact': z.strictObject({
		body: requestLinkedSourceTemplatesUpdateRequest,
	}),
	'sourceTemplate.getLinkedSourceTemplatesUpdate': z.strictObject({
		body: requestLinkedSourceTemplatesUpdateRequest,
	}),
	'schemaIdentitiesGrouped.get': z.strictObject({}),
	'eventExtractionRules.get': z.strictObject({}),
	'eventExtractionRules.create': z.strictObject({
		body: requestEventExtractionRule,
	}),
	'eventExtractionRules.getQuota': z.strictObject({}),
	'eventExtractionRules.getById': z.strictObject({ id: z.string().min(1) }),
	'eventExtractionRules.update': z.strictObject({
		id: z.string().min(1),
		body: requestEventExtractionRule,
	}),
	'eventExtractionRules.delete': z.strictObject({ id: z.string().min(1) }),
	'budgets.get': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().optional(),
	}),
	'budgets.create': z.strictObject({ body: requestScanBudgetDefinition }),
	'budgets.getByBudgetId': z.strictObject({ budgetId: z.string().min(1) }),
	'budgets.update': z.strictObject({
		budgetId: z.string().min(1),
		body: requestScanBudgetDefinition,
	}),
	'budgets.delete': z.strictObject({ budgetId: z.string().min(1) }),
	'budgets.getUsages': z.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		token: z.string().optional(),
	}),
	'budgets.getUsage': z.strictObject({ budgetId: z.string().min(1) }),
	'pipelines.listDataPipelines': z.strictObject({}),
	'pipelines.createDataPipeline': z.strictObject({
		body: requestPipelineCreateRequest,
	}),
	'pipelines.validateDataPipeline': z.strictObject({
		body: requestPipelineValidateRequest,
	}),
	'pipelines.getDataPipeline': z.strictObject({
		pipelineId: z.string().min(1),
	}),
	'pipelines.updateDataPipeline': z.strictObject({
		pipelineId: z.string().min(1),
		body: requestPipelineUpdateRequest,
	}),
	'pipelines.deleteDataPipeline': z.strictObject({
		pipelineId: z.string().min(1),
	}),
	'pipelines.reorderDataPipelines': z.strictObject({
		movedPipelineId: z.string().optional(),
		body: requestPipelineReorderRequest,
	}),
	'pipelines.enableDataPipeline': z.strictObject({
		pipelineId: z.string().min(1),
	}),
	'pipelines.publishDataPipeline': z.strictObject({
		pipelineId: z.string().min(1),
		autoCreateFieldStorageRules: z.boolean().optional(),
	}),
	'pipelines.discardDraftPipeline': z.strictObject({
		pipelineId: z.string().min(1),
	}),
	'pipelines.updateMetadata': z.strictObject({
		pipelineId: z.string().min(1),
		body: requestPipelineMetadataUpdateRequest,
	}),
	'pipelines.sampleTestDataPipeline': z.strictObject({
		body: requestPipelineSampleTestRequest,
	}),
	'macros.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		token: z.string().optional(),
	}),
	'macros.create': z.strictObject({ body: requestMacroRequest }),
	'macros.get': z.strictObject({ id: z.string().min(1) }),
	'macros.editMacro': z.strictObject({
		id: z.string().min(1),
		body: requestBaseMacroRequest,
	}),
	'macros.delete': z.strictObject({ id: z.string().min(1) }),
	'featureSettings.list': z.strictObject({}),
	'featureSettings.update': z.strictObject({
		body: requestUpdateFeatureSettingsRequest,
	}),
	'mutingSchedules.readByIds': z.strictObject({
		ids: z.array(z.string()),
		skipChildren: z.boolean().optional(),
	}),
	'mutingSchedules.create': z.strictObject({
		parentId: z.string(),
		body: requestMutingSchedulesLibraryBase,
	}),
	'mutingSchedules.deleteByIds': z.strictObject({ ids: z.array(z.string()) }),
	'mutingSchedules.getLibraryRoot': z.strictObject({}),
	'mutingSchedules.read': z.strictObject({ id: z.string().min(1) }),
	'mutingSchedules.update': z.strictObject({
		id: z.string().min(1),
		body: requestMutingSchedulesLibraryBaseUpdate,
	}),
};
export const sumologicEndpointOutputSchemas = {
	'account.status': modelAccountStatusResponse,
	'apps.get': modelApp,
	'apps.getAsyncInstallAppStatus': modelAsyncInstallAppJobStatus,
	'apps.getAsyncUninstallAppStatus': modelAsyncUninstallAppJobStatus,
	'apps.getAsyncUpgradeAppStatus': modelAsyncUpgradeAppJobStatus,
	'apps.list': modelListAppsV2Response,
	'apps.getDetails': modelGetAppDetailsResponse,
	'apps.getNotificationSubscriptionStatus': modelSubscriptionStatusResponse,
	'scheduledViews.list': modelListScheduledViewsResponse,
	'scheduledViews.get': modelScheduledView,
	'scheduledViews.getQuota': modelScheduledViewsQuotaUsage,
	'lookupTables.lookupTable': modelLookupTable,
	'lookupTables.requestJobStatus': modelLookupAsyncJobStatus,
	'partitions.list': modelListPartitionsResponse,
	'partitions.get': modelPartition,
	'partitions.getQuota': modelPartitionsQuotaUsage,
	'logsDataForwarding.getRulesAndBuckets': modelGetRulesAndBucketsResult,
	'logsDataForwarding.getDataForwardingRule': modelRuleAndBucketDetail,
	'logSearches.list': modelPaginatedLogSearches,
	'logSearches.getLogSearch': modelLogSearch,
	'extractionRules.list': modelListExtractionRulesResponse,
	'extractionRules.get': modelExtractionRule,
	'dynamicParsingRules.list': modelListDynamicRulesResponse,
	'dynamicParsingRules.get': modelDynamicRule,
	'fields.listCustomFields': modelListCustomFieldsResponse,
	'fields.getCustomField': modelCustomField,
	'fields.listDroppedFields': modelListDroppedFieldsResponse,
	'fields.listBuiltInFields': modelListBuiltinFieldsResponse,
	'fields.getBuiltInField': modelBuiltinField,
	'fields.getQuota': modelFieldQuotaUsage,
	'ingestBudgets.list': modelListIngestBudgetsResponseV2,
	'ingestBudgets.get': modelIngestBudgetV2,
	'users.list': modelListUserModelsResponse,
	'users.get': modelUserModel,
	'roles.list': modelListRoleModelsResponseV2,
	'roles.get': modelGetRoleDefinitionV2,
	'account.getOwner': z.string(),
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
	'archive.listJobsCountPerSource': modelListArchiveJobsCount,
	'dashboards.list': modelPaginatedDashboards,
	'dashboards.get': modelDashboard,
	'dashboards.getAsyncReportGenerationStatus': modelAsyncJobStatus,
	'dashboards.getMigrationStatus': modelAsyncJobStatus,
	'dashboards.getMigrationResult': modelDashboardMigrationResult,
	'dashboards.listReportSchedules': modelPaginatedReportSchedules,
	'dashboards.getReportSchedule': modelReportSchedule,
	'monitors.getUsageInfo': z.array(modelMonitorUsage),
	'monitors.getPlaybooks': z.array(modelMonitorPlaybook),
	'monitors.getPlaybooksDetails': z.array(modelMonitorPlaybook),
	'slos.getUsageInfo': z.array(modelSloUsage),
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
	'otCollectors.getOtCollector': modelOTCollector,
	'otCollectors.getOtCollectorsCount': modelOTCollectorCountResponse,
	'otCollectors.getOtCollectorsByNames': modelOTCollectorListResponse,
	'monitors.getLibraryRoot': modelMonitorsLibraryFolderResponse,
	'monitors.getByPath': modelMonitorsLibraryBaseResponse,
	'monitors.search': z.array(modelMonitorsLibraryItemWithPath),
	'monitors.read': modelMonitorsLibraryBaseResponse,
	'monitors.getFullPath': modelPath,
	'monitors.readPermissions': modelListPermissionsResponse,
	'monitors.readPermissionSummariesBySubject':
		modelPermissionSummariesBySubjects,
	'slos.getLibraryRoot': modelSlosLibraryFolderResponse,
	'slos.getByPath': modelSlosLibraryBaseResponse,
	'slos.search': z.array(modelSlosLibraryItemWithPath),
	'slos.read': modelSlosLibraryBaseResponse,
	'slos.getFullPath': modelPath,
	'apps.asyncInstallApp': responseBeginAsyncJobResponseV2,
	'apps.asyncUninstallApp': responseBeginAsyncJobResponseV2,
	'apps.asyncUpgradeApp': responseBeginAsyncJobResponseV2,
	'apps.subscribeToAppNotification': z.null(),
	'apps.unsubscribeFromAppNotification': z.null(),
	'connections.list': responseListConnectionsResponse,
	'connections.create': responseConnection,
	'connections.getIncidentTemplates': responseGetIncidentTemplatesResponse,
	'connections.get': responseConnection,
	'connections.update': responseConnection,
	'connections.delete': z.null(),
	'scheduledViews.create': responseScheduledView,
	'scheduledViews.update': responseScheduledView,
	'scheduledViews.pauseScheduledView': responseScheduledView,
	'scheduledViews.start': responseScheduledView,
	'lookupTables.createTable': responseLookupTable,
	'lookupTables.updateTable': responseLookupTable,
	'lookupTables.deleteTable': z.null(),
	'lookupTables.truncateTable': responseLookupRequestToken,
	'lookupTables.updateTableRow': z.null(),
	'lookupTables.deleteTableRow': z.null(),
	'partitions.create': responsePartition,
	'partitions.update': responsePartition,
	'partitions.decommissionPartition': z.null(),
	'partitions.cancelRetentionUpdate': z.null(),
	'logSearches.createLogSearch': responseLogSearch,
	'logSearches.updateLogSearch': responseLogSearch,
	'logSearches.deleteLogSearch': z.null(),
	'fields.create': responseCustomField,
	'fields.delete': z.null(),
	'fields.enable': z.null(),
	'ingestBudgets.create': responseIngestBudgetV2,
	'ingestBudgets.update': responseIngestBudgetV2,
	'ingestBudgets.delete': z.null(),
	'ingestBudgets.resetUsage': z.null(),
	'users.create': responseUserModel,
	'users.update': responseUserModel,
	'users.delete': z.null(),
	'users.requestChangeEmail': z.null(),
	'users.unlockUser': z.null(),
	'users.resendWelcomeEmail': z.null(),
	'roles.create': responseRoleModelV2,
	'roles.update': responseRoleModelV2,
	'roles.delete': z.null(),
	'roles.assignToUser': responseRoleModelV2,
	'roles.removeFromUser': z.null(),
	'content.createFolder': responseFolder,
	'content.getFolder': responseFolder,
	'content.updateFolder': responseFolder,
	'content.getPersonalFolder': responseFolder,
	'content.getGlobalFolderAsync': responseBeginAsyncJobResponse,
	'content.getGlobalFolderAsyncStatus': responseAsyncJobStatus,
	'content.getGlobalFolderAsyncResult': responseContentList,
	'content.getAdminRecommendedFolderAsync': responseBeginAsyncJobResponse,
	'content.getAdminRecommendedFolderAsyncStatus': responseAsyncJobStatus,
	'content.getAdminRecommendedFolderAsyncResult': responseFolder,
	'content.getInstalledAppsFolderAsync': responseBeginAsyncJobResponse,
	'content.getInstalledAppsFolderAsyncStatus': responseAsyncJobStatus,
	'content.getInstalledAppsFolderAsyncResult': responseFolder,
	'content.getPermissions': responseContentPermissionResult,
	'content.addPermissions': responseContentPermissionResult,
	'content.removePermissions': responseContentPermissionResult,
	'content.getItemByPath': responseContent,
	'content.getPath': responseContentPath,
	'content.beginAsyncExport': responseBeginAsyncJobResponse,
	'content.getAsyncExportStatus': responseAsyncJobStatus,
	'content.getAsyncExportResult': responseContentSyncDefinition,
	'content.beginAsyncImport': responseBeginAsyncJobResponse,
	'content.getAsyncImportStatus': responseAsyncJobStatus,
	'content.getAsyncImportResult': responseImportResult,
	'content.beginAsyncDelete': responseBeginAsyncJobResponse,
	'content.getAsyncDeleteStatus': responseAsyncJobStatus,
	'content.beginAsyncCopy': responseBeginAsyncJobResponse,
	'content.asyncCopyStatus': responseAsyncJobStatus,
	'content.moveItem': z.null(),
	'account.updateSubdomain': responseSubdomainDefinitionResponse,
	'account.createSubdomain': responseSubdomainDefinitionResponse,
	'account.deleteSubdomain': z.null(),
	'account.recoverSubdomains': z.null(),
	'account.exportUsageReport': responseUsageReportResponse,
	'account.updateGranularUsageConfig': responseGranularUsageConfig,
	'account.provisionGranularUsageDashboard':
		responseGranularUsageProvisionResponse,
	'policies.getAuditPolicy': responseAuditPolicy,
	'policies.setAuditPolicy': responseAuditPolicy,
	'policies.getSearchAuditPolicy': responseSearchAuditPolicy,
	'policies.setSearchAuditPolicy': responseSearchAuditPolicy,
	'policies.setShareDashboardsOutsideOrganizationPolicy':
		responseShareDashboardsOutsideOrganizationPolicy,
	'policies.setDataAccessLevelPolicy': responseDataAccessLevelPolicy,
	'policies.setUserConcurrentSessionsLimitPolicy':
		responseUserConcurrentSessionsLimitPolicy,
	'policies.setMaxUserSessionTimeoutPolicy':
		responseMaxUserSessionTimeoutPolicy,
	'policies.setDataDeletionPolicy': responseDataDeletionPolicy,
	'policies.setTimestampFormatPolicy': responseTimestampFormatPolicy,
	'healthEvents.listAllHealthEventsForResources':
		responseListHealthEventResponse,
	'logSearches.getLogSearchEstimatedUsage':
		responseLogSearchEstimatedUsageDefinition,
	'logSearches.getLogSearchEstimatedUsageByTier':
		responseLogSearchEstimatedUsageByTierDefinition,
	'logSearches.getLogSearchEstimatedUsageByMeteringType':
		responseLogSearchEstimatedUsageByMeteringTypeDefinition,
	'logSearches.estimatedUsageByView':
		responseLogSearchEstimatedUsageByViewDefinition,
	'dashboards.create': responseDashboard,
	'dashboards.update': responseDashboard,
	'dashboards.delete': z.null(),
	'dashboards.generateDashboardReport': responseBeginAsyncJobResponse,
	'dashboards.getAsyncReportGenerationResult': z.looseObject({
		base64: z.string(),
	}),
	'dashboards.migrateReport': responseBeginAsyncJobResponseV2,
	'dashboards.previewMigrateReport': responseMigrationPreviewResponse,
	'dashboards.createScheduleReport': responseReportSchedule,
	'dashboards.updateReportSchedule': responseReportSchedule,
	'dashboards.deleteReportSchedule': z.null(),
	'metricsSearches.list': responsePaginatedMetricsSearches,
	'metricsSearches.create': responseMetricsSearchResponse,
	'metricsSearches.get': responseMetricsSearchResponse,
	'metricsSearches.update': responseMetricsSearchResponse,
	'metricsSearches.delete': z.null(),
	'slos.sli': jsonObject,
	'parsers.search': z.array(jsonObject),
	'metricsQueries.runMetricsQueries': responseMetricsQueryResponse,
	'tracing.createTraceQuery': responseCreateTraceQueryResponse,
	'tracing.cancelTraceQuery': z.null(),
	'tracing.getTraceQueryFields': responseTraceFieldsResponse,
	'tracing.createSpanQuery': responseSpanQueryResponse,
	'tracing.cancelSpanQuery': z.null(),
	'tracing.pauseSpanQuery': z.null(),
	'tracing.resumeSpanQuery': z.null(),
	'tracing.getSpanQueryFields': responseSpanQueryFieldsResponse,
	'pipelines.listDataPipelineMetrics': responsePipelineMetricsListResponse,
	'multiAccountManagement.getContentSyncJobDetails':
		responseContentSyncResponse,
	'multiAccountManagement.contentSync': responseContentSyncResponse,
	'multiAccountManagement.contentSyncStatus': responseContentSyncStatusResponse,
	'multiAccountManagement.contentSyncRetry': responseContentSyncResponse,
	'multiAccountManagement.contentSyncCancel': z.null(),
	'multiAccountManagement.contentSyncResult': responseContentSyncResult,
	'multiAccountManagement.contentSyncJobInfo': responseContentSyncJobInfo,
	'search.createJob': responseCreateJobResponse,
	'search.getJobSchemaFields': responseSchemaFieldsResponse,
	'search.getJobStatus': responseSearchJobStatusResponse,
	'search.deleteJob': responseSearchJobDeleteResponse,
	'search.putJobInBackground': z.null(),
	'search.renameJob': z.null(),
	'search.getJobPaginatedMessages': responseSearchQueryPaginatedMessages,
	'search.getJobPaginatedRecords': responseSearchQueryPaginatedRecords,
	'monitors.readByIds': jsonObject,
	'monitors.create': responseMonitorsLibraryBaseResponse,
	'monitors.deleteByIds': jsonObject,
	'monitors.update': responseMonitorsLibraryBaseResponse,
	'monitors.delete': z.null(),
	'monitors.move': responseMonitorsLibraryBaseResponse,
	'monitors.copy': responseMonitorsLibraryBaseResponse,
	'monitors.exportItem': responseMonitorsLibraryBaseExport,
	'monitors.importItem': responseMonitorsLibraryBaseResponse,
	'monitors.setPermissions': responsePermissionStatements,
	'monitors.revokePermissions': z.null(),
	'slos.readByIds': jsonObject,
	'slos.create': responseSlosLibraryBaseResponse,
	'slos.deleteByIds': jsonObject,
	'slos.update': responseSlosLibraryBaseResponse,
	'slos.delete': z.null(),
	'slos.move': responseSlosLibraryBaseResponse,
	'slos.copy': responseSlosLibraryBaseResponse,
	'slos.exportItem': responseSlosLibraryBaseExport,
	'slos.importItem': responseSlosLibraryBaseResponse,
	'mutingSchedules.search': z.array(jsonObject),
	'logsDataForwarding.getDataForwardingBuckets':
		responseGetDataForwardingDestinations,
	'logsDataForwarding.createDataForwardingBucket': responseBucketDefinition,
	'logsDataForwarding.getDataForwardingDestination': responseBucketDefinition,
	'logsDataForwarding.updateDataForwardingBucket': responseBucketDefinition,
	'logsDataForwarding.deleteDataForwardingBucket': z.null(),
	'logsDataForwarding.createDataForwardingRule': responseDataForwardingRule,
	'logsDataForwarding.updateDataForwardingRule': responseDataForwardingRule,
	'logsDataForwarding.deleteDataForwardingRule': z.null(),
	'dataDeletionRules.listDeletionRules': responseListDeletionRulesResponse,
	'dataDeletionRules.create': responseDeletionRuleDefinition,
	'dataDeletionRules.get': responseDeletionRuleDefinition,
	'dataDeletionRules.cancel': responseDeletionRuleDefinition,
	'dataDeletionRules.delete': z.null(),
	'dataMaskingRules.list': responseListDataMaskingRulesResponse,
	'dataMaskingRules.create': responseDataMaskingRule,
	'dataMaskingRules.get': responseDataMaskingRule,
	'dataMaskingRules.update': responseDataMaskingRule,
	'dataMaskingRules.delete': z.null(),
	'dataMaskingRules.evaluateDataMaskingPattern':
		responseDataMaskingEvaluateResponse,
	'extractionRules.create': responseExtractionRule,
	'extractionRules.update': responseExtractionRule,
	'extractionRules.delete': z.null(),
	'dynamicParsingRules.create': responseDynamicRule,
	'dynamicParsingRules.update': responseDynamicRule,
	'dynamicParsingRules.delete': z.null(),
	'transformationRules.get': responseTransformationRulesResponse,
	'transformationRules.createRule': responseTransformationRuleResponse,
	'transformationRules.getById': responseTransformationRuleResponse,
	'transformationRules.update': responseTransformationRuleResponse,
	'transformationRules.deleteRule': z.null(),
	'plan.getPendingUpdateRequest': responsePendingUpdateRequest,
	'plan.deletePendingUpdateRequest': z.null(),
	'organizations.getChildUsages': responseChildUsageDetailsResponse,
	'serviceAllowlist.listAllowlistedCidrs': responseCidrList,
	'serviceAllowlist.addAllowlistedCidrs': responseCidrList,
	'serviceAllowlist.deleteAllowlistedCidrs': responseCidrList,
	'serviceAllowlist.enableAllowlisting': z.null(),
	'serviceAllowlist.getAllowlistingStatus': responseAllowlistingStatus,
	'archive.listJobsBySourceId': responseListArchiveJobsResponse,
	'archive.createJob': responseArchiveJob,
	'archive.deleteJob': z.null(),
	'dataarchiving.getDataArchivingDestinations':
		responseGetDataArchivingDestinationsResponse,
	'dataarchiving.createDataArchivingDestination':
		responseDataArchivingDestination,
	'dataarchiving.getDataArchivingDestination': responseDataArchivingDestination,
	'dataarchiving.updateDataArchivingDestination':
		responseDataArchivingDestination,
	'dataarchiving.deleteDataArchivingDestination': z.null(),
	'parsers.getLibraryRoot': responseParsersLibraryFolderResponse,
	'parsers.readByIds': jsonObject,
	'parsers.create': responseParsersLibraryBaseResponse,
	'parsers.deleteByIds': jsonObject,
	'parsers.read': responseParsersLibraryBaseResponse,
	'parsers.update': responseParsersLibraryBaseResponse,
	'parsers.delete': z.null(),
	'parsers.getFullPath': responsePath,
	'parsers.lock': responseParsersLibraryBaseResponse,
	'parsers.unlock': responseParsersLibraryBaseResponse,
	'parsers.move': responseParsersLibraryBaseResponse,
	'parsers.copy': responseParsersLibraryBaseResponse,
	'parsers.exportItem': responseParsersLibraryExportBase,
	'parsers.importItem': responseParsersLibraryBaseResponse,
	'parsers.getByPath': responseParsersLibraryBaseResponse,
	'system.parsersLock': responseParsersLibraryBaseResponse,
	'system.parsersUnlock': responseParsersLibraryBaseResponse,
	'serviceAccounts.list': responseListServiceAccountModelsResponse,
	'serviceAccounts.create': responseServiceAccountModel,
	'serviceAccounts.get': responseServiceAccountModel,
	'serviceAccounts.update': responseServiceAccountModel,
	'serviceAccounts.delete': z.null(),
	'scim.listScimUsers': responseListSCIMUserModelsResponse,
	'scim.createScimUser': responseSCIMUserModel,
	'scim.getScimUser': responseSCIMUserModel,
	'scim.deleteScimUser': z.null(),
	'scim.patchScimUser': responseSCIMUserModel,
	'threatIntel.removeDatastore': z.null(),
	'threatIntel.uploadNormalizedIndicators': z.null(),
	'threatIntel.uploadStixIndicators': responseUploadStixIndicatorsResponse,
	'threatIntel.removeIndicators': z.null(),
	'threatIntel.dataSourcePropertiesUpdate': z.null(),
	'threatIndicators.listIndicators': responseIndicatorListResponse,
	'threatIndicators.bulkDeleteIndicators': responseBulkDeleteResponse,
	'threatIndicators.getIndicatorTypes': responseIndicatorTypesResponse,
	'threatIndicators.getIndicator': responseIndicator,
	'threatIndicators.updateIndicator': responseUpdateIndicatorAcceptedResponse,
	'threatIndicators.deleteIndicator': z.null(),
	'otCollectors.getPaginatedOtCollectors':
		responsePaginatedOTCollectorsResponse,
	'otCollectors.deleteOtCollector': z.null(),
	'otCollectors.deleteOfflineOtCollectors': z.null(),
	'sourceTemplates.get': responseSourceTemplateListResponse,
	'sourceTemplates.create': responseSourceTemplateDefinition,
	'sourceTemplates.getById': responseSourceTemplateDefinition,
	'sourceTemplates.update': responseSourceTemplateDefinition,
	'sourceTemplates.delete': z.null(),
	'sourceTemplates.updateStatus': responseSourceTemplateDefinition,
	'sourceTemplates.upgradeSourceTemplate': responseSourceTemplateDefinition,
	'sourceTemplates.getLinkedSourceTemplatesImpact':
		responseLinkedSourceTemplatesUpdateResponse,
	'sourceTemplate.getLinkedSourceTemplatesUpdate':
		responseLinkedSourceTemplatesUpdateResponse,
	'schemaIdentitiesGrouped.get': responseListSchemaBaseTypeToVersionsResponse,
	'eventExtractionRules.get': responseListEventExtractionRulesResponse,
	'eventExtractionRules.create': responseEventExtractionRuleWithDetails,
	'eventExtractionRules.getQuota': responseEventExtractionRulesQuotaUsage,
	'eventExtractionRules.getById': responseEventExtractionRuleWithDetails,
	'eventExtractionRules.update': responseEventExtractionRuleWithDetails,
	'eventExtractionRules.delete': z.null(),
	'budgets.get': responseScanBudgetList,
	'budgets.create': responseScanBudget,
	'budgets.getByBudgetId': responseScanBudget,
	'budgets.update': responseScanBudget,
	'budgets.delete': z.null(),
	'budgets.getUsages': responseScanBudgetUsageList,
	'budgets.getUsage': responseScanBudgetUsage,
	'pipelines.listDataPipelines': responsePipelineListResponse,
	'pipelines.createDataPipeline': responsePipelineDetails,
	'pipelines.validateDataPipeline': responsePipelineValidateResponse,
	'pipelines.getDataPipeline': responsePipelineDetails,
	'pipelines.updateDataPipeline': responsePipelineDetails,
	'pipelines.deleteDataPipeline': responsePipelineListResponse,
	'pipelines.reorderDataPipelines': responsePipelineListResponse,
	'pipelines.enableDataPipeline': z.null(),
	'pipelines.publishDataPipeline': responsePipelineDetails,
	'pipelines.discardDraftPipeline': responsePipelineListResponse,
	'pipelines.updateMetadata': responsePipelineDetails,
	'pipelines.sampleTestDataPipeline': responsePipelineSampleTestResponse,
	'macros.list': responsePaginatedMacros,
	'macros.create': responseMacro,
	'macros.get': responseMacro,
	'macros.editMacro': responseMacro,
	'macros.delete': z.null(),
	'featureSettings.list': responseFeatureSettingsResponse,
	'featureSettings.update': responseFeatureSettingsResponse,
	'mutingSchedules.readByIds': jsonObject,
	'mutingSchedules.create': responseMutingSchedulesLibraryBaseResponse,
	'mutingSchedules.deleteByIds': jsonObject,
	'mutingSchedules.getLibraryRoot':
		responseMutingSchedulesLibraryFolderResponse,
	'mutingSchedules.read': responseMutingSchedulesLibraryBaseResponse,
	'mutingSchedules.update': responseMutingSchedulesLibraryBaseResponse,
};
